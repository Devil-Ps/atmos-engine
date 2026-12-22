import * as T from "three";
import library from "./pbr.json";

export const pbrIds = Object.freeze({
  wetAsphalt: 13,
  puddle: 14,
  carPaint: 15,
  glass: 16,
  metal: 17,
  concrete: 18,
  foliage: 19,
});
export type SurfaceName = keyof typeof pbrIds;
export type SurfaceParameters = typeof library.wetAsphalt;
export type PBRProfile = {
  version: 1;
  surfaces: Record<SurfaceName, SurfaceParameters>;
};
export interface PBRConfig {
  radiance?: {
    url: string;
    position: [number, number, number];
    halfSize: [number, number, number];
    strength?: number;
  };
  groundOcclusion?: { url: string; span: number; strength?: number };
  map?: string;
  studio?: number;
  profile?: PBRProfile;
  // A single horizontal plane centred on the origin; visible bounds in metres.
  reflection?: { width: number; length: number; level: number };
}
export const surfaceNames = Object.freeze(Object.keys(pbrIds) as SurfaceName[]);
export const pbrDefaults: Readonly<PBRProfile["surfaces"]> =
  Object.freeze(library);
for (const surface of surfaceNames) Object.freeze(pbrDefaults[surface]);
export const pbrLimits = {
  roughness: ["粗糙度", 0.04, 1, 0.01],
  metalness: ["金属度", 0, 1, 0.01],
  scale: ["贴图周期 · 米", 0.1, 12, 0.01],
  relief: ["法线强度", 0, 2, 0.01],
  wetness: ["湿润度", 0, 1, 0.01],
  coverage: ["积水覆盖", 0, 1, 0.01],
  coat: ["清漆强度", 0, 1, 0.01],
  coatRoughness: ["清漆粗糙度", 0.04, 1, 0.005],
  transmission: ["透射率", 0, 1, 0.01],
  ior: ["折射率", 1, 2.5, 0.001],
  weathering: ["风化", 0, 1, 0.01],
} as const;
export type SurfaceField = keyof typeof pbrLimits;
export function validateMaterial(data: unknown): SurfaceParameters {
  const value = data as SurfaceParameters;
  if (typeof value?.color !== "string" || !/^#[a-f0-9]{6}$/i.test(value.color))
    throw Error("无效的 sRGB 颜色");
  const clean = { color: value.color } as SurfaceParameters;
  for (const key of Object.keys(pbrLimits) as SurfaceField[]) {
    const [label, lo, hi] = pbrLimits[key],
      n = value[key];
    if (!Number.isFinite(n) || n < lo || n > hi)
      throw Error(label + "超出范围");
    clean[key] = n;
  }
  return clean;
}
export function validatePBR(data: unknown): PBRProfile {
  const value = data as PBRProfile;
  if (
    value?.version !== 1 ||
    !value.surfaces ||
    Object.keys(value.surfaces).length !== surfaceNames.length
  )
    throw Error("需要完整的 Atmos 材质库");
  const surfaces = {} as PBRProfile["surfaces"];
  for (const name of surfaceNames)
    surfaces[name] = validateMaterial(value.surfaces[name]);
  return { version: 1, surfaces };
}
export function createMaterialLibrary(
  initial: PBRProfile = { version: 1, surfaces: pbrDefaults },
) {
  const origin = validatePBR(initial);
  let profile = structuredClone(origin);
  const listeners = new Set<() => void>();
  const vectors = () => surfaceNames.map(() => new T.Vector4());
  const base = vectors(),
    surface = vectors(),
    layer = vectors(),
    optics = vectors();
  const color = new T.Color();
  function sync() {
    for (const name of surfaceNames) {
      const v = profile.surfaces[name],
        i = pbrIds[name] - 13;
      color.set(v.color);
      base[i].set(color.r, color.g, color.b, v.roughness);
      surface[i].set(v.metalness, 1 / v.scale, v.relief, v.weathering);
      layer[i].set(v.wetness, v.coverage, v.coat, v.coatRoughness);
      optics[i].set(v.transmission, ((v.ior - 1) / (v.ior + 1)) ** 2, v.ior, 0);
    }
    for (const fn of listeners) fn();
  }
  sync();
  function set(name: SurfaceName, values: Partial<SurfaceParameters>) {
    if (!Object.hasOwn(pbrIds, name)) throw Error("未知材质");
    profile.surfaces[name] = validateMaterial({
      ...profile.surfaces[name],
      ...values,
    });
    sync();
  }
  return {
    uniforms: {
      pbrBase: { value: base },
      pbrSurface: { value: surface },
      pbrLayer: { value: layer },
      pbrOptics: { value: optics },
    },
    read: () => structuredClone(profile),
    set,
    replace(data: unknown) {
      profile = validatePBR(data);
      sync();
    },
    reset(name?: SurfaceName) {
      if (name) set(name, origin.surfaces[name]);
      else {
        profile = structuredClone(origin);
        sync();
      }
    },
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
export type MaterialLibrary = ReturnType<typeof createMaterialLibrary>;

// Extract only thin transparent surfaces. The opaque shader rejects the same
// ID. Keep shared attributes and original indices for shadows and GI.
export function glazingGeometry(g: T.BufferGeometry) {
  const ids = g.attributes.surface,
    idx = g.index;
  const indices: number[] = [];
  for (let i = 0; i < (idx?.count ?? ids.count); i += 3) {
    const a = idx ? idx.getX(i) : i;
    if (ids.getW(a) === pbrIds.glass)
      indices.push(
        a,
        idx ? idx.getX(i + 1) : i + 1,
        idx ? idx.getX(i + 2) : i + 2,
      );
  }
  if (!indices.length) return;
  const pane = new T.BufferGeometry();
  for (const [key, a] of Object.entries(g.attributes))
    pane.setAttribute(key, a);
  pane.setIndex(indices);
  return pane;
}

// Approximate diffuse reflectance for offline bakes, before vertex tint.
// Metals return little diffuse energy. Glass is passed as a window separately.
export function pbrAlbedos(
  profile: PBRProfile = { version: 1, surfaces: pbrDefaults },
) {
  const { surfaces } = validatePBR(profile);
  const result: Record<number, [number, number, number]> = {};
  for (const name of surfaceNames) {
    const s = surfaces[name];
    const diffuse =
      (1 - s.metalness) *
      (1 - 0.49 * s.wetness) *
      (name === "glass" ? 1 - s.transmission : 1);
    const c = new T.Color(s.color).multiplyScalar(diffuse);
    result[pbrIds[name]] = [c.r, c.g, c.b];
  }
  return result;
}
