import {
  Batch,
  BufferGeometry,
  Float32BufferAttribute,
  CylinderGeometry,
  SphereGeometry,
  TorusGeometry,
  pbrIds as id,
  finishes,
} from "./atmos.js";

// A folded blade, with distinct front/back normals and a continuous rib UV.
function rosette(size, count) {
  const positions = [],
    uv = [],
    index = [];
  for (let i = 0; i < count; i++) {
    const a = i * 2.39996,
      s = Math.sin(a),
      c = Math.cos(a),
      t = (i + 0.5) / count;
    const spread = (0.2 + t * 0.91) * size,
      height = (1.4 - 0.46 * t + 0.13 * s) * size;
    for (let side = 0; side < 2; side++) {
      for (let j = 0; j <= 8; j++) {
        const u = j / 8,
          r = (0.05 + 0.95 * u * u) * spread;
        for (let k = -1; k <= 1; k++) {
          const w =
            (0.013 + 0.092 * Math.sin(u * Math.PI) ** 0.7) *
            Math.max(0.02, 1 - u ** 7) *
            size;
          const y =
            height * (1.76 * u - (0.78 + 0.65 * t) * u * u) +
            Math.abs(k) * w * 0.46;
          const n = positions.length / 3;
          positions.push(c * r - s * k * w, y, s * r + c * k * w);
          uv.push((k + 1) * 0.5, u);
          if (j && k > -1)
            index.push(
              ...(side
                ? [n - 4, n - 3, n, n - 4, n, n - 1]
                : [n - 4, n, n - 3, n - 4, n - 1, n]),
            );
        }
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export function specimens() {
  const b = new Batch(),
    white = "#ffffff";
  const box = (p, size, kind, tint = white) => b.box(p, size, tint, kind);
  const disc = (p, r, h, kind, tint = white, base = r) =>
    b.add(new CylinderGeometry(r, base, h, 96), p, tint, kind);
  const ring = (y, r, w, kind, tint = white) =>
    b.add(new TorusGeometry(r, w, 12, 128), [0, y, 0], tint, kind, [
      Math.PI / 2,
      0,
      0,
    ]);
  box([0, -0.1, 4.75], [24, 0.2, 12.5], id.puddle);
  box([0, -0.1, -6.25], [24, 0.2, 9.5], id.wetAsphalt);
  // Cast panels with recessed joints, form ties and vertical fins.
  for (let i = -6; i <= 5; i++) {
    const x = i * 1.28 + 0.64;
    for (let j = 0; j < 3; j++) {
      const y = 0.8 + j * 1.6;
      box(
        [x, y, -4.45],
        [1.271, 1.59, 0.25],
        id.concrete,
        i % 3 ? "#bebbb6" : "#cbc7c3",
      );
      for (const dx of [-0.43, 0.43])
        for (const dy of [-0.52, 0.52])
          b.add(
            new CylinderGeometry(0.025, 0.025, 0.012, 12),
            [x + dx, y + dy, -4.325],
            "#635f59",
            id.concrete,
            [Math.PI / 2, 0, 0],
          );
    }
  }
  box([0, 2.4, -4.62], [15.4, 4.8, 0.1], id.concrete, "#3a3935");
  for (let i = 0; i < 18; i++)
    box(
      [0.67 + i * 0.24, 2.43, -4.04],
      [0.09, 4.86, 0.53],
      id.metal,
      "#98856e",
    );
  for (let i = 0; i < 6; i++)
    box([-5 + i * 0.78, 3.95, -1.14], [0.23, 0.38, 6.2], id.concrete);
  box([-0.5, 0.055, -4.03], [13, 0.11, 0.38], id.metal, "#625846");
  box([-0.5, 0.12, -3.88], [13, 0.034, 0.06], finishes.lamp, "#ffe2bc");
  // Glass test panes in front of the fins.
  for (let x of [1.65, 2.82]) {
    box([x, 1.53, -1.9], [1.15, 3.06, 0.036], id.glass);
    for (let dx of [-0.57, 0.57])
      box([x + dx, 1.54, -1.9], [0.024, 3.08, 0.054], id.metal);
    box([x, 3.075, -1.9], [1.165, 0.035, 0.054], id.metal);
    box([x, 0.055, -1.9], [1.17, 0.11, 0.16], id.metal);
  }
  // Turned plinth and a lacquer sample, with separate brushed trim.
  disc([0, 0.058, 0], 1.06, 0.116, id.metal, "#443e3b");
  disc([0, 0.224, 0], 1.155, 0.244, id.concrete);
  disc([0, 0.36, 0], 1.139, 0.028, id.metal);
  ring(0.34, 1.134, 0.021, id.metal);
  disc([0, 0.395, 0], 1.11, 0.047, id.metal, "#5c5955");
  disc([0, 0.459, 0], 0.47, 0.08, id.metal, "#343032", 0.56);
  ring(0.49, 0.395, 0.038, id.metal);
  b.add(new SphereGeometry(0.92, 128, 80), [0, 1.326, 0], white, id.carPaint);
  for (let i = 0; i < 3; i++)
    b.add(
      new TorusGeometry(0.53, 0.107, 28, 96),
      [1.77 + i * 0.16, 0.66, -0.46 - i * 0.14],
      i === 1 ? "#c49e73" : white,
      id.metal,
      [0, -0.56, 0],
    );
  disc([1.93, 0.042, -0.6], 0.72, 0.084, id.metal, "#353336");
  for (const [x, z, r] of [
    [-1.87, -0.71, 0.97],
    [-3.15, -2, 1.24],
    [-2.12, -2.46, 1.35],
    [3.84, -1.7, 1.15],
    [4.73, -0.44, 0.98],
    [-3.37, 0.35, 0.75],
  ]) {
    disc(
      [x, 0.33 * r, z],
      r * 0.46,
      0.66 * r,
      id.concrete,
      "#77726d",
      0.33 * r,
    );
    disc([x, 0.67 * r, z], r * 0.42, 0.02 * r, id.concrete, "#302621");
    b.add(
      rosette(r, 28),
      [x, 0.66 * r, z],
      x < -2 ? "#b6c67b" : white,
      id.foliage,
      [0, x, 0],
    );
  }
  return b.finish();
}
