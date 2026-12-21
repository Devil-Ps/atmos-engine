import * as T from "three";
import type { Point } from "./batch";
import type { SkySample } from "./environment";
import { probes } from "./textures";

export interface ProbePair {
  url: string;
  direction: string;
}
export interface Irradiance {
  size: Point;
  extent: Point;
  url: string;
  direction?: string;
  daylight?: {
    occluded?: Point[];
    lamps: ProbePair;
    suns: (ProbePair & { sun: Point })[];
  };
}
type Layer = { color: Uint8Array; moment: Uint8Array };
export function sunWeights(sun: Point, directions: Point[]) {
  const weights = directions.map((dir) => {
    const length = Math.hypot(...dir);
    if (!length || !Number.isFinite(length)) throw Error("无效的 GI 光线方向");
    const distance =
      1 - (sun[0] * dir[0] + sun[1] * dir[1] + sun[2] * dir[2]) / length;
    return 1 / Math.max(0.0001, distance) ** 2;
  });
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => w / sum);
}
// Accumulate moments weighted by energy, not by time. Do not interpolate
// normalized directions across a dark probe and a bright probe equally.
export function mixTransport(layers: Layer[], weights: Point[], output: Layer) {
  const { color, moment } = output;
  for (let i = 0; i < color.length; i += 4) {
    let r = 0,
      g = 0,
      b = 0,
      x = 0,
      y = 0,
      z = 0,
      total = 0;
    for (let k = 0; k < layers.length; k++) {
      const v = layers[k],
        w = weights[k];
      const cr = v.color[i] * w[0],
        cg = v.color[i + 1] * w[1],
        cb = v.color[i + 2] * w[2];
      const e = 0.2126 * cr + 0.7152 * cg + 0.0722 * cb;
      r += cr;
      g += cg;
      b += cb;
      x += e * v.moment[i];
      y += e * v.moment[i + 1];
      z += e * v.moment[i + 2];
      total += e;
    }
    color[i] = Math.min(255, Math.round(r));
    color[i + 1] = Math.min(255, Math.round(g));
    color[i + 2] = Math.min(255, Math.round(b));
    color[i + 3] = 255;
    moment[i] = total ? Math.round(x / total) : 128;
    moment[i + 1] = total ? Math.round(y / total) : 128;
    moment[i + 2] = total ? Math.round(z / total) : 128;
    moment[i + 3] = 255;
  }
}
export async function loadTransport(field: Irradiance) {
  const cycle = field.daylight;
  if (cycle && (!field.direction || !cycle.suns.length))
    throw Error("昼夜 GI 需要方向探针和太阳采样");
  const load = (path: string) => probes(path, field.size);
  const [bounce, direction, ...extra] = await Promise.all([
    load(field.url),
    field.direction ? load(field.direction) : null,
    ...(cycle
      ? [cycle.lamps, ...cycle.suns].flatMap((f) => [
          load(f.url),
          load(f.direction),
        ])
      : []),
  ] as const);
  const layers: Layer[] = [];
  const bytes = (t: T.Data3DTexture) => t.image.data as Uint8Array;
  if (cycle && direction) {
    layers.push({
      color: bytes(bounce).slice(),
      moment: bytes(direction).slice(),
    });
    for (let i = 0; i < extra.length; i += 2)
      layers.push({ color: bytes(extra[i]), moment: bytes(extra[i + 1]) });
  }
  return {
    bounce,
    direction,
    update(sky: SkySample) {
      if (!cycle || !direction) return;
      const w = sunWeights(sky.sun, [
        ...cycle.suns.map((s) => s.sun),
        ...(cycle.occluded ?? []),
      ]);
      const l = sky.lamps;
      const weights: Point[] = [
        sky.sky,
        [l, l, l],
        ...w
          .slice(0, cycle.suns.length)
          .map((f) => sky.solar.map((c) => f * c) as Point),
      ];
      mixTransport(layers, weights, {
        color: bytes(bounce),
        moment: bytes(direction),
      });
      bounce.needsUpdate = direction.needsUpdate = true;
    },
    dispose() {
      bounce.dispose();
      direction?.dispose();
      for (const t of extra) t.dispose();
    },
  };
}

// Match bakeDaylight's naming scheme without coupling a site to its paths.
export function daylightField(
  base: string,
  size: Point,
  extent: Point,
  suns: Point[],
  occluded: Point[] = [],
): Irradiance {
  const pair = (suffix: string) => ({
    url: base + suffix + ".rgb",
    direction: base + suffix + ".dir",
  });
  return {
    ...pair(""),
    size,
    extent,
    daylight: {
      occluded,
      lamps: pair("-lamps"),
      suns: suns.map((sun, i) => ({ sun, ...pair("-sun" + i) })),
    },
  };
}
