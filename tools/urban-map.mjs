// Seamless, deterministic numeric atlas. R runoff, G dirt, B fracture mask.
import { png } from "./probes.mjs";
import { writeFileSync } from "node:fs";
let seed = 809;
const random = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const table = Float32Array.from({ length: 512 * 512 }, random);
const wrap = (x, n) => ((x % n) + n) % n;
const hash = (x, y, w, h, offset = 0) =>
  table[(wrap(x, w) + 512 * wrap(y, h) + offset) % table.length];
const sat = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => x * x * (3 - 2 * x);
function noise(x, y, w, h = w) {
  x *= w;
  y *= h;
  const i = Math.floor(x),
    j = Math.floor(y),
    u = smooth(x - i),
    v = smooth(y - j);
  const row = (k) => hash(i, k, w, h) * (1 - u) + hash(i + 1, k, w, h) * u;
  return row(j) * (1 - v) + row(j + 1) * v;
}
function cracks(u, v) {
  const x = u * 5,
    y = v * 5;
  let a = 10,
    b = 10;
  for (let j = Math.floor(y) - 1; j <= Math.floor(y) + 1; j++)
    for (let i = Math.floor(x) - 1; i <= Math.floor(x) + 1; i++) {
      const d = Math.hypot(
        x - i - hash(i, j, 5, 5, 263),
        y - j - hash(i, j, 5, 5, 504),
      );
      if (d < a) {
        b = a;
        a = d;
      } else if (d < b) b = d;
    }
  return sat(1 - (b - a) * 42);
}
const n = 384,
  bytes = Buffer.alloc(n * n * 3);
for (let j = 0, i = 0; j < n; j++)
  for (let k = 0; k < n; k++) {
    const x = k / n,
      y = j / n;
    const grain = noise(x, y, 256) - 0.5,
      cloud = noise(x, y, 8),
      medium = noise(x, y, 32);
    const u = x + 0.012 * (medium - 0.5) + grain * 0.006,
      v = y + 0.014 * (noise(x, y, 24) - 0.5) + grain * 0.005;
    const streak =
      0.43 * noise(u, y, 126, 6) + 0.35 * noise(x, y, 290, 16) + 0.22 * cloud;
    bytes[i++] = Math.round(
      sat(0.5 + (streak - 0.5) * 1.82 + grain * 0.12) * 255,
    );
    bytes[i++] = Math.round(
      sat(
        0.5 +
          (cloud * 0.42 + medium * 0.22 + noise(x, y, 4) * 0.36 - 0.5) * 1.7 +
          grain * 0.17,
      ) * 255,
    );
    bytes[i++] = Math.round(255 * cracks(u, v) * sat(1.5 - 2 * noise(x, y, 7)));
  }
for (let i = 0; i < bytes.length; i++)
  bytes[i] = Math.round((Math.round((bytes[i] * 31) / 255) * 255) / 31);
writeFileSync(process.argv[2] ?? "materials/urban.png", png(bytes, n, n, 3));
