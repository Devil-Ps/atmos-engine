import { Vector4, type IUniform } from "three";
import { finishes } from "./materials";
import presets from "./presets.json";
export { presets };

// A versioned, portable set of artistic controls. No scene references or GPU
// handles enter the file. Colours are sRGB multipliers, applied in linear space.
export const sliders = {
  sunPower: ["日光强度", 0, 12, 0.05],
  warmth: ["冷暖", -1, 1, 0.01],
  ambient: ["环境光", 0, 2.5, 0.01],
  bounceStrength: ["间接光", 0, 1, 0.01],
  fogDensity: ["空气透视", 0, 0.04, 0.0005],
  air: ["光束", 0, 1, 0.01],
  ev: ["曝光", 0.45, 1.9, 0.01],
  bloom: ["泛光", 0, 0.35, 0.005],
  saturation: ["饱和度", 0, 2, 0.01],
  contrast: ["对比度", 0.65, 1.5, 0.01],
  weather: ["整体磨损", 0, 1, 0.01],
  wetness: ["瓷砖湿度", 0, 2, 0.01],
  relief: ["表面凹凸", 0, 2, 0.01],
  roughness: ["整体粗糙度偏移", -0.35, 0.35, 0.01],
} as const;
export type Setting = keyof typeof sliders;
export type FinishName = keyof typeof finishes;
export type FinishStyle = { tint: string; roughness: number };
export type ArtProfile = Record<Setting, number> & {
  version: 1;
  materials: Partial<Record<FinishName, FinishStyle>>;
};
const fields = Object.keys(sliders) as Setting[];
const swatches = Object.keys(finishes) as FinishName[];

export function validateProfile(input: unknown): ArtProfile {
  if (!input || typeof input !== "object") throw Error("需要 JSON 对象");
  const value = input as ArtProfile;
  if (
    value.version !== 1 ||
    !value.materials ||
    typeof value.materials !== "object" ||
    Array.isArray(value.materials)
  )
    throw Error("不支持的参数格式");
  const profile = { version: 1, materials: {} } as ArtProfile;
  for (const k of fields) {
    const [, min, max] = sliders[k];
    const v = value[k];
    if (!Number.isFinite(v) || v < min || v > max)
      throw Error("参数超出范围 · " + k);
    profile[k] = v;
  }
  for (const name of Object.keys(value.materials) as FinishName[]) {
    const style = value.materials[name];
    if (
      !swatches.includes(name) ||
      !style ||
      typeof style.tint !== "string" ||
      !/^#[0-9a-f]{6}$/i.test(style.tint) ||
      !Number.isFinite(style.roughness) ||
      Math.abs(style.roughness) > 0.5
    )
      throw Error("材质参数无效 · " + name);
    profile.materials[name] = { tint: style.tint, roughness: style.roughness };
  }
  return profile;
}
export function createArtController(
  u: Record<string, IUniform>,
  invalidate: () => void,
) {
  const subscriptions = new Set<() => void>();
  let materials: ArtProfile["materials"] = {};
  const read = (): ArtProfile => ({
    version: 1,
    materials: structuredClone(materials),
    sunPower: u.sunPower.value,
    warmth: u.warmth.value,
    ambient: u.ambient.value,
    fogDensity: u.fogDensity.value,
    air: u.air.value,
    bounceStrength: u.bounceStrength.value,
    ev: u.ev.value,
    bloom: u.bloom.value,
    saturation: u.grade.value.y,
    contrast: u.grade.value.x,
    weather: u.weather.value,
    wetness: u.finishControls.value.x,
    relief: u.finishControls.value.y,
    roughness: u.finishControls.value.z,
  });
  const original = read();
  function set(patch: Partial<ArtProfile>) {
    const data = validateProfile({ ...read(), ...patch });
    for (const k of [
      "ev",
      "sunPower",
      "warmth",
      "ambient",
      "air",
      "fogDensity",
      "bounceStrength",
      "bloom",
      "weather",
    ] as const)
      u[k].value = data[k];
    u.grade.value.set(data.contrast, data.saturation);
    u.finishControls.value.set(data.wetness, data.relief, data.roughness);
    materials = data.materials;
    for (const name of swatches) {
      const style = materials[name];
      const vector: Vector4 = u.finishStyles.value[finishes[name]];
      if (!style) {
        vector.set(1, 1, 1, 0);
        continue;
      }
      const c = parseInt(style.tint.slice(1), 16);
      const linear = (x: number) => {
        x = (x & 255) / 255;
        return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
      };
      vector.set(linear(c >> 16), linear(c >> 8), linear(c), style.roughness);
    }
    invalidate();
    for (const fn of subscriptions) fn();
  }
  return {
    read,
    set,
    reset: () => set(original),
    subscribe(fn: () => void) {
      subscriptions.add(fn);
      return () => subscriptions.delete(fn);
    },
  };
}
export type ArtController = ReturnType<typeof createArtController>;
