import { Vector4 } from "three";
import { packedTexture } from "./textures";

export const urbanDefaults = Object.freeze({
  aging: 0.85,
  grime: 0.9,
  interiors: 0.92,
  haze: 0.78,
});
export type UrbanSettings = Record<keyof typeof urbanDefaults, number>;
export interface UrbanConfig {
  map: string;
  canopy?: string;
  settings?: Partial<UrbanSettings>;
}
export function createUrbanController(initial: Partial<UrbanSettings> = {}) {
  const state = { ...urbanDefaults } as UrbanSettings;
  const weights = new Vector4();
  const listeners = new Set<() => void>();
  function set(patch: Partial<UrbanSettings>) {
    for (const [key, v] of Object.entries(patch)) {
      if (!Object.hasOwn(state, key) || !Number.isFinite(v) || v < 0 || v > 1)
        throw Error("Invalid urban parameter " + key);
    }
    Object.assign(state, patch);
    weights.set(state.aging, state.grime, state.interiors, state.haze);
    for (const fn of listeners) fn();
  }
  set(initial);
  return {
    read: () => ({ ...state }),
    set,
    reset: () => set(urbanDefaults),
    weights,
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
export async function loadUrban(config?: UrbanConfig) {
  const controls = config ? createUrbanController(config.settings) : undefined;
  const [map, canopy] = await Promise.all([
    config ? packedTexture(config.map) : null,
    config?.canopy ? packedTexture(config.canopy) : null,
  ]);
  const defines: Record<string, number> = {};
  if (config) defines.URBAN = 1;
  if (canopy) defines.CANOPY = 1;
  return {
    controls,
    defines,
    uniforms: {
      urbanMap: { value: map },
      canopyMap: { value: canopy },
      urbanWeights: { value: controls?.weights ?? new Vector4() },
    },
    dispose() {
      map?.dispose();
      canopy?.dispose();
    },
  };
}
