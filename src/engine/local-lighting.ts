import * as T from "three";
import type { PBRConfig } from "./pbr";
import { packedTexture } from "./textures";

// Camera-independent local light. Only the opted-in shaders use these samplers.
export async function loadLocalLighting(config: PBRConfig = {}) {
  const { radiance: r, groundOcclusion: g } = config;
  const gain = (n = 1) => Number.isFinite(n) && n >= 0 && n <= 1;
  if (
    r &&
    (!gain(r.strength) ||
      r.position.length !== 3 ||
      r.halfSize.length !== 3 ||
      !r.position.every(Number.isFinite) ||
      !r.halfSize.every((n) => Number.isFinite(n) && n > 0))
  )
    throw Error("Invalid radiance probe");
  if (g && (!gain(g.strength) || !(g.span > 0 && Number.isFinite(g.span))))
    throw Error("Invalid contact field");
  async function load(url: string, wrap: boolean) {
    const map = await packedTexture(url);
    map.flipY = false;
    map.wrapT = T.ClampToEdgeWrapping;
    if (!wrap) map.wrapS = T.ClampToEdgeWrapping;
    return map;
  }
  const [env, ground] = await Promise.all([
    r ? load(r.url, true) : null,
    g ? load(g.url, false) : null,
  ]);
  const defines: Record<string, number> = {};
  if (r) defines.LOCAL_RADIANCE = 1;
  if (g) defines.GROUND_CONTACT = 1;
  return {
    defines,
    uniforms: {
      localProbe: { value: env },
      probeOrigin: { value: new T.Vector3(...(r?.position ?? [0, 0, 0])) },
      probeRadius: { value: new T.Vector3(...(r?.halfSize ?? [1, 1, 1])) },
      localGain: { value: r?.strength ?? 1 },
      contactMap: { value: ground },
      contactSettings: {
        value: new T.Vector2(1 / (g?.span ?? 1), g?.strength ?? 1),
      },
    },
    dispose() {
      env?.dispose();
      ground?.dispose();
    },
  };
}
