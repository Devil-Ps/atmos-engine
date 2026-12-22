// Periodic scalar fields, sampled at texel centres. No input images or network.
import { execFileSync } from "node:child_process";
const hd = process.argv.includes("--hd");
const N = hd ? 1024 : 384,
  data = new Uint8Array(N * N * 3),
  height = new Float32Array(N * N);
let seed = 135731;
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const mix = (a, b, f) => a + (b - a) * f;
const fade = (x) => x * x * (3 - 2 * x);
const field = (period) => {
  const lattice = Float32Array.from({ length: period ** 2 }, random);
  const at = (x, y) => lattice[(x % period) + period * (y % period)];
  return (x, y) => {
    x *= period / N;
    y *= period / N;
    const i = Math.floor(x),
      j = Math.floor(y),
      u = fade(x - i),
      v = fade(y - j);
    return mix(
      mix(at(i, j), at(i + 1, j), u),
      mix(at(i, j + 1), at(i + 1, j + 1), u),
      v,
    );
  };
};
const octaves = [3, 6, 12, 24, 48, 96, 192].map(field);
const pores = hd ? field(384) : null,
  grit = hd ? field(512) : null;
const byte = hd
  ? (x) => Math.round(255 * Math.min(1, Math.max(0, x)))
  : (x) => Math.min(255, Math.max(0, Math.round(x * 63) * 4));
for (let y = 0; y < N; y++)
  for (let x = 0; x < N; x++) {
    const i = x + N * y;
    const [a, b, c, d, e, f, g] = octaves.map((fn) => fn(x, y));
    // Fine mineral aggregate and a low-frequency water retention field.
    height[i] =
      0.15 * e +
      0.28 * f +
      0.39 * g +
      0.18 * random() -
      0.34 * Number(g < 0.21);
    if (hd) {
      const pore = pores(x, y),
        grain = grit(x, y);
      // Porous patches accumulate small pits, harder inclusions stand proud.
      height[i] =
        height[i] * 0.75 +
        0.32 * (pore - 0.5) +
        0.19 * (grain - 0.5) -
        0.36 * Number(pore < 0.12 + 0.16 * b) +
        0.24 * Number(grain > 0.84);
    }
    data[3 * i + 2] = byte(
      0.5 +
        1.32 *
          (0.39 * a +
            0.26 * b +
            0.16 * c +
            0.09 * d +
            0.05 * e +
            0.03 * f +
            0.02 * g -
            0.5),
    );
  }
const h = (x, y) => height[((x + N) % N) + N * ((y + N) % N)];
for (let y = 0; y < N; y++)
  for (let x = 0; x < N; x++) {
    const i = 3 * (x + N * y),
      u = (h(x - 1, y) - h(x + 1, y)) * 1.55,
      v = (h(x, y - 1) - h(x, y + 1)) * 1.55;
    const len = Math.hypot(u, v, 1);
    data[i] = byte(0.5 + (0.5 * u) / len);
    data[i + 1] = byte(0.5 + (0.5 * v) / len);
  }
execFileSync(
  "convert",
  [
    "-size",
    N + "x" + N,
    "-depth",
    "8",
    "rgb:-",
    "-define",
    "webp:lossless=true",
    process.argv[2] ?? "public/materials/surface.webp",
  ],
  { input: data },
);
