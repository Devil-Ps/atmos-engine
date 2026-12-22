// Tileable broadleaf clusters. R density, G brightness, B signed leaf fold.
import { writeFileSync } from "node:fs";
import { png } from "./probes.mjs";
const side = 256;
let seed = 887;
const random = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
const texture = Buffer.alloc(side * side * 3);
for (let i = 0; i < side * side; i++) texture[3 * i + 2] = 128;
for (let cluster = 0; cluster < 120; cluster++) {
  const cx = random() * side,
    cy = random() * side,
    angle = random() * Math.PI * 2;
  for (let j = 0; j < 7; j++) {
    const a = angle + j * 2.4 + random() * 0.3,
      c = Math.cos(a),
      s = Math.sin(a);
    const r = 5 + random() * 8,
      w = r * (0.32 + random() * 0.25),
      tint = 90 + 110 * random();
    const x0 = Math.round(cx + c * r),
      y0 = Math.round(cy + s * r);
    for (let y = -14; y <= 14; y++)
      for (let x = -14; x <= 14; x++) {
        const u = (x * c + y * s) / r,
          v = (y * c - x * s) / w;
        if (Math.abs(u) > 1) continue;
        const edge = 1 - u * u - Math.abs(v);
        if (edge < 0) continue;
        const k =
          3 * (((x + x0 + side) % side) + side * ((y + y0 + side) % side));
        texture[k] = Math.min(255, Math.round(102 + edge * 360));
        texture[k + 1] = Math.min(
          255,
          Math.round(
            tint * (0.85 + 0.1 * u + 0.14 * Math.sign(v)) +
              (Math.abs(v) < 0.09 ? 32 : 0),
          ),
        );
        texture[k + 2] = v > 0 ? 185 : 68;
      }
  }
}
writeFileSync(
  process.argv[2] ?? "materials/canopy.png",
  png(texture, side, side, 3),
);
