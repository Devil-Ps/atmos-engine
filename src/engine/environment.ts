import type { Point } from "./batch";
import environments from "./environments.json";
export { environments };
export type EnvironmentProfile = {
  version: 1;
  hour: number;
  latitude: number;
  day: number;
  north: number;
  turbidity: number;
  cloud: number;
  autoExposure: boolean;
  minEV: number;
  maxEV: number;
  brighten: number;
  darken: number;
};
export const defaultEnvironment: EnvironmentProfile = {
  version: 1,
  ...environments.afternoon,
  latitude: 43.8,
  day: 81,
  north: 0,
  autoExposure: true,
  minEV: -1.65,
  maxEV: 1.35,
  brighten: 0.55,
  darken: 0.21,
};
const ranges = {
  hour: [0, 24],
  latitude: [-90, 90],
  day: [1, 365],
  north: [-180, 180],
  turbidity: [1, 10],
  cloud: [0, 1],
  minEV: [-4, 4],
  maxEV: [-4, 4],
  brighten: [0.04, 5],
  darken: [0.04, 5],
};
export function validateEnvironment(value: unknown): EnvironmentProfile {
  const v = value as EnvironmentProfile;
  if (
    v?.version !== 1 ||
    typeof v.autoExposure !== "boolean" ||
    v.minEV > v.maxEV ||
    !Number.isInteger(v.day)
  )
    throw Error("环境参数格式错误");
  const profile = {
    version: 1,
    autoExposure: v.autoExposure,
  } as EnvironmentProfile;
  for (const k of Object.keys(ranges) as (keyof typeof ranges)[]) {
    const [min, max] = ranges[k];
    if (!Number.isFinite(v[k]) || v[k] < min || v[k] > max)
      throw Error("环境参数超出范围 " + k);
    profile[k] = v[k];
  }
  return profile;
}
const rad = Math.PI / 180;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}
// Local apparent solar time. East +X, zenith +Y, south +Z, before yaw.
export function sampleSky(options: Partial<EnvironmentProfile> = {}) {
  const p = validateEnvironment({ ...defaultEnvironment, ...options });
  const lat = p.latitude * rad,
    h = (p.hour - 12) * 15 * rad,
    yaw = p.north * rad;
  const d = 23.44 * rad * Math.sin(((p.day - 81) * 2 * Math.PI) / 365);
  const x = -Math.cos(d) * Math.sin(h);
  const y =
    Math.sin(lat) * Math.sin(d) + Math.cos(lat) * Math.cos(d) * Math.cos(h);
  const z =
    Math.sin(lat) * Math.cos(d) * Math.cos(h) - Math.cos(lat) * Math.sin(d);
  const sun: Point = [
    x * Math.cos(yaw) + z * Math.sin(yaw),
    y,
    z * Math.cos(yaw) - x * Math.sin(yaw),
  ];
  const elevation = Math.asin(Math.max(-1, Math.min(1, y))) / rad;
  // Kasten–Young air mass and wavelength-dependent Beer extinction.
  const mass =
    1 /
    (Math.max(0, y) + 0.50572 * (Math.max(0, elevation) + 6.07995) ** -1.6364);
  const aerosol = 0.028 * (p.turbidity - 1);
  const direct = [0.047, 0.109, 0.264].map((tau, i) =>
    Math.exp(-(tau + aerosol * (1 + i * 0.21)) * mass),
  ) as Point;
  const daylight = smooth((elevation + 8) / 18);
  const dusk = Math.exp(-(((elevation - 1) / 6) ** 2));
  const power =
    smooth((elevation + 0.5) / 3.5) * (1 - 0.98 * p.cloud * p.cloud) * 1.23;
  const diffuse =
    (0.024 + 0.976 * daylight * (0.85 + 0.36 * Math.max(0, y))) *
    (1 - 0.22 * p.cloud);
  const sky: Point = [
    diffuse * (0.97 + 0.16 * p.cloud) + 0.34 * dusk,
    diffuse + 0.055 * dusk,
    diffuse * 1.06 + 0.023 * (1 - daylight) + 0.018 * dusk,
  ];
  const lamps = 0.6 + 1.65 * (1 - daylight);
  return {
    sun,
    elevation,
    solar: direct.map((v) => v * power) as Point,
    // A simple lunar model keeps night scenes from collapsing to black. The
    // moon is opposite the sun, with phase and cloud cover controlling its
    // contribution. It is deliberately low energy so it behaves as fill light.
    moon: [-sun[0], -sun[1], -sun[2]] as Point,
    lunar: (() => {
      const moonElevation = Math.asin(Math.max(-1, Math.min(1, -y))) / rad;
      const moonrise = smooth((moonElevation + 6) / 12);
      const night = 1 - smooth((elevation + 6) / 12);
      const phase =
        0.5 + 0.5 * Math.cos(((p.day - 4) * 2 * Math.PI) / 29.53);
      const strength = moonrise * night * (0.16 + 0.84 * phase) * (1 - 0.62 * p.cloud);
      return [0.018, 0.026, 0.055].map((v) => v * strength) as Point;
    })(),
    sky,
    lamps,
    dusk,
    daylight,
    cloud: p.cloud,
    turbidity: p.turbidity,
  };
}
export type SkySample = ReturnType<typeof sampleSky>;

export function createEnvironment(options: Partial<EnvironmentProfile> = {}) {
  const initial = validateEnvironment({ ...defaultEnvironment, ...options });
  let state = initial,
    speed = 0,
    elapsed = 0;
  const listeners = new Set<() => void>();
  function notify() {
    for (const cb of listeners) cb();
  }
  function set(patch: Partial<EnvironmentProfile>) {
    state = validateEnvironment({ ...state, ...patch });
    notify();
  }
  return {
    read: () => ({ ...state }),
    set,
    reset() {
      speed = elapsed = 0;
      set(initial);
    },
    sample: () => sampleSky(state),
    // Playback speed in simulated hours per real second. No background catch-up.
    play(rate = 0.5) {
      if (!Number.isFinite(rate) || rate <= 0 || rate > 24)
        throw Error("无效的播放速度");
      speed = rate;
      elapsed = 0;
      notify();
    },
    pause() {
      speed = elapsed = 0;
      notify();
    },
    get playing() {
      return speed > 0;
    },
    advance(dt: number, hz = 10) {
      if (!speed || !Number.isFinite(dt) || dt <= 0) return false;
      elapsed += dt;
      if (elapsed < 1 / hz) return false;
      const hour = (state.hour + elapsed * speed) % 24;
      elapsed = 0;
      set({ hour });
      return true;
    },
    subscribe(cb: () => void) {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
  };
}
export type EnvironmentController = ReturnType<typeof createEnvironment>;
