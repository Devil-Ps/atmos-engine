import * as T from "three";

export const weatherPresets = {
  clear: { cloud: 0.035, turbidity: 2.25, wetness: 0, coverage: 0, rain: 0 },
  afterRain: {
    cloud: 0.19,
    turbidity: 3.1,
    wetness: 0.89,
    coverage: 0.53,
    rain: 0,
  },
  overcast: {
    cloud: 0.83,
    turbidity: 4.2,
    wetness: 0.21,
    coverage: 0.08,
    rain: 0,
  },
  rain: { cloud: 0.93, turbidity: 5.8, wetness: 1, coverage: 0.69, rain: 1 },
} as const;
export type WeatherName = keyof typeof weatherPresets;
type WeatherState = Record<keyof typeof weatherPresets.clear, number>;
export type WeatherConfig = { preset?: WeatherName; animated?: boolean };
function preset(name: WeatherName) {
  if (!Object.hasOwn(weatherPresets, name))
    throw Error("Unknown weather preset");
  return { ...weatherPresets[name] };
}
export function createWeatherController({
  preset: initial = "afterRain",
  animated = true,
}: WeatherConfig = {}) {
  if (typeof animated !== "boolean")
    throw Error("Invalid weather animation flag");
  let target = initial,
    current: WeatherState = preset(initial),
    start = current,
    elapsed = 0,
    duration = 0;
  const listeners = new Set<() => void>();
  function notify() {
    listeners.forEach((fn) => fn());
  }
  function set(name: WeatherName, seconds = 1.6) {
    const end = preset(name);
    if (!Number.isFinite(seconds) || seconds < 0)
      throw Error("Invalid weather duration");
    target = name;
    start = current;
    elapsed = 0;
    duration = animated ? seconds : 0;
    if (!duration) current = end;
    notify();
  }
  return {
    set,
    read: () => ({ ...current }),
    get target() {
      return target;
    },
    get transitioning() {
      return elapsed < duration;
    },
    get raining() {
      return animated && current.rain > 0.01;
    },
    setAnimated(value: boolean) {
      animated = value;
      set(target, 0);
    },
    advance(seconds: number) {
      if (elapsed >= duration || seconds <= 0 || !Number.isFinite(seconds))
        return;
      elapsed = Math.min(duration, elapsed + seconds);
      const t = elapsed / duration,
        f = t * t * (3 - 2 * t),
        end = preset(target);
      const result: WeatherState = { ...end };
      if (t < 1)
        for (const key of Object.keys(result) as (keyof WeatherState)[])
          result[key] = start[key] + (end[key] - start[key]) * f;
      current = result;
      notify();
    },
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

// A camera-centred volume, rebased in world space so drops do not follow pans.
export function rainLayer(
  screen: T.Scene,
  shared: Record<string, T.IUniform>,
  small: boolean,
) {
  const count = small ? 900 : 2600;
  const points = new Float32Array(count * 6);
  let seed = 102;
  for (let i = 0; i < count; i++)
    for (let k = 0; k < 3; k++) {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      points[6 * i + k] = points[6 * i + k + 3] = seed / 4294967296;
    }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(points, 3));
  const clock = { value: 0 },
    strength = { value: 0 };
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      clock,
      strength,
      resolution: shared.resolution,
      viewScale: shared.viewScale,
      backdropDepth: shared.backdropDepth,
    },
    vertexShader: `
   uniform float clock;
   varying float alpha;
   void main(){
     vec3 wind=vec3(2.,-12.,0.);
     vec3 p=mod(position*20.+wind*clock-cameraPosition+10.,20.)-10.;
     alpha=(1.-smoothstep(7.,10.,length(p)))*smoothstep(.5,2.,length(p));
     p+=float(gl_VertexID%2)*wind*.016;
     gl_Position=projectionMatrix*viewMatrix*vec4(p+cameraPosition,1.);
   }`,
    fragmentShader: `
   uniform float strength;
   uniform vec2 resolution,viewScale;
   uniform sampler2D backdropDepth;
   varying float alpha;
   void main(){
     if(texture2D(backdropDepth,viewScale*gl_FragCoord.xy/resolution).r<gl_FragCoord.z)discard;
     gl_FragColor=vec4(.82,.89,.95,.35*strength*alpha);
   }`,
  });
  const lines = new T.LineSegments(geometry, material);
  lines.frustumCulled = false;
  lines.renderOrder = 5;
  screen.add(lines);
  return {
    sync(rate: number, time: number, eco: boolean) {
      lines.visible = rate > 0.01;
      clock.value = time % 10;
      strength.value = rate;
      geometry.setDrawRange(0, 2 * Math.ceil(count * (eco ? 0.42 : 1) * rate));
    },
    dispose() {
      screen.remove(lines);
      geometry.dispose();
      material.dispose();
    },
  };
}
