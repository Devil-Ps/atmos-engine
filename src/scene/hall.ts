import { daylightField } from "../engine/transport";
import { finishes } from "../engine/materials";
import type { Space } from "../engine/renderer";
import { glassPanel } from "./glass";
import * as T from "three";
import { Batch, type Point } from "../engine/batch";
const ivory = "#e6d8ba",
  paint = "#d7c8a3",
  blue = "#29706e",
  deep = "#143a3c",
  steel = "#39534f",
  brass = "#b67943",
  rust = "#9a4727",
  black = "#121e21",
  red = "#ea5623";
const {
  plaster,
  tile,
  deck,
  metal,
  glass,
  lamp,
  print,
  wood,
  skylight,
  gilt,
  grate,
  ring,
} = finishes;
const PI = Math.PI;
export function hall() {
  const b = new Batch(),
    box = b.box.bind(b),
    bar = b.bar.bind(b);
  // recessed pool, tiled promenade and drainage slots
  box([0, -1.7, 0], [18, 0.1, 36], blue, tile);
  for (const s of [-1, 1]) {
    box([s * 7.3, -0.87, 0], [3.4, 1.74, 36], ivory, deck);
    box([0, -0.87, s * 16], [11.2, 1.74, 4], ivory, deck);
    box([s * 5.7, 0.03, 0], [0.28, 0.06, 28.4], ivory, tile);
    box([0, 0.03, s * 14.1], [11.2, 0.06, 0.3], ivory, tile);
    box([s * 6.12, 0.003, 0], [0.16, 0.01, 28.5], deep, 4);
    box([s * 6.12, 0.011, 0], [0.18, 0.012, 28.1], steel, grate);
    box([s * 5.885, 0.006, 0], [0.062, 0.01, 28.4], brass, gilt);
    box([0, 0.006, s * 14.37], [11.86, 0.01, 0.062], brass, gilt);
    for (const x of [-8.99, 8.99]) {
      box([x, 1, s * 9], [0.18, 2, 18], blue, tile);
    }
    box([0, 1, s * 18], [18, 2, 0.22], blue, tile);
    box([0, 5.5, s * 18], [18, 7, 0.22], ivory, plaster);
    for (const y of [0.14, 1.78, 2.01, 6.6, 8.45]) {
      const col = y === 1.78 ? ivory : y < 2.1 ? deep : paint;
      box([0, y, s * 17.84], [18, 0.105, 0.17], col);
      for (const x of [-8.84, 8.84])
        if (y < 2.1 || y > 8) box([x, y, s * 9], [0.16, 0.105, 18], col);
    }
    // Both ends have a clock, doors and a painted name
    for (const x of [-6.7, -4.7, 4.7, 6.7]) {
      box([x, 1.28, s * 17.72], [1.65, 2.56, 0.32], paint);
      box([x, 1.23, s * 17.53], [1.36, 2.46, 0.1], black);
      box([x, 1.19, s * 17.46], [1.24, 2.36, 0.085], steel, wood);
      for (let j = 0; j < 8; j++)
        box([x, 1.51 + j * 0.078, s * 17.4], [0.96, 0.044, 0.07], deep);
      box([x + 0.45, 1.04, s * 17.37], [0.16, 0.04, 0.14], brass, metal);
    }
    box([0, 3.6, s * 17.845], [8.6, 1.6, 0.01], deep, print);
    bar([0, 5.53, s * 17.86], [0, 5.53, s * 17.62], 0.81, steel, metal, 48);
    bar([0, 5.53, s * 17.62], [0, 5.53, s * 17.6], 0.742, ivory, 0, 48);
    for (let j = 0; j < 12; j++) {
      const q = (j * PI) / 6;
      bar(
        [0.56 * Math.sin(q), 5.53 + 0.56 * Math.cos(q), s * 17.56],
        [0.67 * Math.sin(q), 5.53 + 0.67 * Math.cos(q), s * 17.56],
        0.029,
        black,
      );
    }
    bar([0, 5.53, s * 17.54], [-0.42, 5.86, s * 17.54], 0.031, black);
    bar([0, 5.53, s * 17.54], [0.27, 5.77, s * 17.54], 0.05, black);
    for (let x = -8; x <= 8; x += 2)
      box([x, 7.5, s * 17.83], [1.51, 1.27, 0.12], deep, 8);
  }
  box([0, 9.17, 0], [18, 0.34, 36], paint, plaster);
  for (const s of [-1, 1]) {
    for (let x = 4.8; x <= 8; x += 1.2)
      box([s * x, 8.9, 0], [0.12, 0.24, 36], steel);
    box([s * 4, 8.65, 0], [0.38, 0.55, 36], deep);
    box([s * 4, 8.35, 0], [0.49, 0.08, 36], brass, gilt);
    box([s * 4, 8.45, 0], [0.56, 0.044, 36], brass, gilt);
  }
  box([9, 5.5, 0], [0.22, 7, 36], ivory, plaster);
  // Arcade and sun-facing windows
  for (let z = -15; z <= 15; z += 6) {
    box([0, 8.81, z], [7.76, 0.1, 5.86], ivory, skylight);
    for (const s of [-1, 1]) {
      box([0, 8.705, z + s * 2.85], [7.8, 0.085, 0.08], brass, gilt);
      box([s * 3.71, 8.705, z], [0.07, 0.085, 5.7], brass, gilt);
    }
    box([-9, 5.5, z], [0.09, 7, 6], ivory, glass);
    for (const s of [-1, 1]) {
      let x = s * 8.77;
      box([x, 2.1, z], [0.47, 0.21, 5.28], paint);
      for (const dz of [-2.635, 2.635])
        box([x, 5.5, z + dz], [0.52, 7, 0.75], ivory, plaster);
      box([x, 8.65, z], [0.59, 0.71, 5.2], ivory, plaster);
      // Infill over a semicircle
      const path = new T.Shape();
      path.moveTo(-2.25, 5.9);
      path.absarc(0, 5.9, 2.25, PI, 0, true);
      path.lineTo(2.25, 8.4);
      path.lineTo(-2.25, 8.4);
      path.closePath();
      b.add(
        new T.ExtrudeGeometry(path, { depth: 0.4, bevelEnabled: false }),
        [x - 0.2, 0, z],
        ivory,
        plaster,
        [0, PI / 2, 0],
      );
      b.add(
        new T.TorusGeometry(2.25, 0.117, 6, 32, PI),
        [x - s * 0.24, 5.9, z],
        paint,
        0,
        [0, PI / 2, 0],
      );
      for (const dz of [-2.25, 2.25])
        box([x - s * 0.24, 4, z + dz], [0.18, 3.83, 0.18], paint);
      b.add(
        new T.TorusGeometry(2.24, 0.044, 5, 32, PI),
        [x - s * 0.353, 5.9, z],
        brass,
        gilt,
        [0, PI / 2, 0],
      );
      for (const dz of [-2.24, 2.24])
        box([x - s * 0.353, 4, z + dz], [0.07, 3.82, 0.075], brass, gilt);
      box([x - s * 0.14, 2.005, z], [0.34, 0.046, 5.39], brass, gilt);
      if (s === -1) {
        for (let i = -3; i <= 3; i++) {
          let u = i * 0.5625,
            h = 3.8 + Math.sqrt(2.25 ** 2 - u * u);
          box(
            [-8.81, 2.1 + h / 2, z + u],
            [0.105, h, i % 2 ? 0.032 : 0.065],
            steel,
            metal,
          );
        }
        for (let y = 2.85; y < 8.1; y += 0.76)
          box(
            [-8.81, y, z],
            [
              0.095,
              Math.abs(y - 5.9) < 0.1 ? 0.1 : 0.04,
              2 * Math.sqrt(2.25 ** 2 - Math.max(0, y - 5.9) ** 2),
            ],
            steel,
            metal,
          );
      } else {
        box([8.86, 4, z], [0.04, 3.7, 4.4], blue, tile);
        for (let i = -2; i <= 2; i++)
          box([8.81, 4, z + i * 0.84], [0.06, 3.7, 0.076], deep);
        for (let i = -4; i <= 4; i++) {
          const length = 2.04 - Math.abs(i) * 0.078;
          const theta = i * 0.324;
          bar(
            [8.69, 5.9, z],
            [
              8.69,
              5.9 + length * Math.cos(theta),
              z + length * Math.sin(theta),
            ],
            0.034,
            brass,
            gilt,
            5,
          );
        }
        bar([8.78, 5.9, z], [8.62, 5.9, z], 0.46, brass, gilt, 20);
        bar([8.62, 5.9, z], [8.6, 5.9, z], 0.37, deep, metal, 20);
        box([8.72, 5.81, z], [0.15, 0.13, 4.52], brass, gilt);
        for (let i = 0; i < 4; i++)
          box([8.8, 2.55 + i * 0.99, z], [0.12, 0.036, 4.37], brass, gilt);
      }
      // benches, anchors and wall lamps
      for (let j = 0; j < 3; j++) {
        box(
          [s * (8.04 + j * 0.155), 0.48, z],
          [0.141, 0.065, 3.66],
          rust,
          wood,
        );
        box([s * 8.39, 0.72 + 0.16 * j, z], [0.065, 0.135, 3.66], rust, wood);
      }
      for (let dz of [-1.54, 1.54]) {
        for (let xx of [8.04, 8.34])
          box([s * xx, 0.24, z + dz], [0.062, 0.48, 0.07], deep);
        box([s * 8.18, 0.425, z + dz], [0.56, 0.06, 0.07], deep);
      }
    }
    for (const x of [-5.9, 0, 5.9]) {
      bar([x, 8.89, z], [x, 6.8, z], 0.018, black);
      b.add(
        new T.CylinderGeometry(0.09, 0.38, 0.29, 14),
        [x, 6.7, z],
        steel,
        metal,
      );
      bar([x, 6.55, z], [x, 6.51, z], 0.34, ivory, lamp, 14);
    }
  }
  // Cast-iron lattice trusses, columns and pipe runs
  for (let z = -17.78; z <= 18; z += 5.92) {
    for (const s of [-1, 1]) {
      box([s * 8.29, 4.5, z], [0.48, 9, 0.53], paint, plaster);
      box([s * 8.29, 1, z], [0.61, 2, 0.64], blue, tile);
      for (let y of [0.17, 1.95, 6.54, 6.78, 8.51])
        box([s * 8.29, y, z], [0.75, 0.15, 0.72], y === 1.95 ? deep : ivory);
      bar([s * 8, 5.5, z], [s * 5.71, 7.47, z], 0.083, steel, metal);
      bar([s * 7.97, 6.25, z], [s * 6.43, 7.5, z], 0.044, steel, metal);
    }
    for (let y of [7.51, 8.55])
      box([0, y, z], [16.5, 0.155, 0.18], steel, metal);
    for (let j = 0; j < 20; j++) {
      const x = -8 + j * 0.8;
      bar(
        [x, 7.51 + (j % 2), z],
        [x + 0.8, 8.51 - (j % 2), z],
        0.043,
        steel,
        metal,
      );
      if (j % 2 === 0) box([x, 8.04, z], [0.067, 1, 0.07], steel);
    }
  }
  for (let x of [-7.6, 7.6, 7.8])
    bar([x, 7.21, -18], [x, 7.21, 18], 0.074, rust, metal);
  // life rings with linen bindings
  for (const [x, z] of [
    [-7.9, -5.94],
    [7.9, 5.91],
    [7.9, -11.84],
    [-7.9, 11.83],
    [7.9, 0],
  ]) {
    // Reflective tape shares the buoy's UVs to avoid intersecting white shells.
    b.add(new T.TorusGeometry(0.44, 0.097, 8, 32), [x, 1.47, z], red, ring, [
      0,
      PI / 2,
      0,
    ]);
    const rope: T.Vector3[] = [];
    for (let i = 0; i < 32; i++) {
      const theta = (2 * PI * i) / 32,
        loose = Math.sin(2 * theta) ** 2;
      const r = 0.531 + 0.078 * loose;
      rope.push(
        new T.Vector3(
          -Math.sign(x) * 0.019,
          r * Math.sin(theta) - loose * 0.037,
          r * Math.cos(theta),
        ),
      );
    }
    b.add(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(rope, true),
        32,
        0.012,
        4,
        true,
      ),
      [x, 1.47, z],
      ivory,
    );
    box([x + Math.sign(x) * 0.062, 1.85, z], [0.15, 0.26, 0.11], steel, metal);
    box([x, 1.8, z], [0.25, 0.035, 0.11], steel, metal);
  }
  // Pool ladders
  for (const [s, z] of [
    [-1, 10.4],
    [1, 6.5],
    [-1, -7],
    [1, -12],
  ]) {
    for (const dz of [-0.34, 0.34]) {
      const pts: Point[] = [
        [5.29, -1, z + dz],
        [5.29, 0.43, z + dz],
        [5.4, 0.69, z + dz],
        [5.71, 0.74, z + dz],
        [5.91, 0.59, z + dz],
        [5.94, 0.0, z + dz],
      ];
      b.add(
        new T.TubeGeometry(
          new T.CatmullRomCurve3(
            pts.map(([x, y, u]) => new T.Vector3(s * x, y, u)),
          ),
          21,
          0.037,
          8,
          false,
        ),
        [0, 0, 0],
        "#b7cecb",
        metal,
      );
      bar([s * 5.94, 0, z + dz], [s * 5.94, 0.08, z + dz], 0.1, steel, metal);
    }
    for (const y of [0.03, -0.29, -0.61])
      box([s * 5.29, y, z], [0.13, 0.046, 0.7], steel, metal);
  }
  // Diving blocks, striped edges
  for (let x = -4.2; x < 5; x += 2.8) {
    box([x, 0.28, -14.64], [0.38, 0.56, 0.53], ivory, tile);
    box([x, 0.615, -14.5], [0.83, 0.12, 0.98], paint);
    box([x, 0.692, -14.5], [0.78, 0.04, 0.92], blue);
    bar([x - 0.29, 0.48, -14.05], [x + 0.29, 0.48, -14.05], 0.03, steel, metal);
  }
  // sagging rope with fabric pennants
  for (const z of [-9.5, 8.6]) {
    function rope(x: number): Point {
      return [x, 3.32 + x * x * 0.017, z];
    }
    for (let i = -14; i <= 14; i++) {
      const x = i * 0.55;
      bar(rope(x - 0.275), rope(x + 0.275), 0.011, black);
      const [a, y, c] = rope(x);
      const g = new T.BufferGeometry();
      g.setAttribute(
        "position",
        new T.Float32BufferAttribute(
          [
            a - 0.225,
            y - 0.008 * x,
            c,
            a,
            y - 0.53,
            c + 0.075 * Math.sin(i),
            a + 0.225,
            y + 0.008 * x,
            c,
          ],
          3,
        ),
      );
      g.setAttribute(
        "uv",
        new T.Float32BufferAttribute([0, 1, 0.5, 0, 1, 1], 2),
      );
      g.computeVertexNormals();
      g.setIndex([0, 1, 2, 2, 1, 0]);
      b.add(g, [0, 0, 0], [red, ivory, blue, ivory][(i + 16) % 4]);
    }
  }
  return b.finish();
}

// No direct light enters the sealed east wall or the roof above the frosted panels.
const occluded: Point[] = [
  [1, 0.49, 0.55],
  [0, 1, 0.96],
];
const suns: Point[] = [
  [-1, 0.49, 0.55],
  [-0.5, 0.625, 0.6],
];

export function midi(): Space {
  const label = document.createElement("canvas");
  label.width = 1536;
  label.height = 288;
  const c = label.getContext("2d")!;
  c.fillStyle = "#fff";
  c.font = "bold 128px Georgia,serif";
  c.textAlign = "center";
  c.fillText("B A I N S   D U   M I D I", 768, 182);
  for (const y of [39, 226]) c.fillRect(135, y, 1266, 5);
  return {
    geometry: hall(),
    environment: {},
    skyBackground: false,
    materials: {
      sign: new T.CanvasTexture(label),
      age: import.meta.env.BASE_URL + "materials/age.webp",
      relief: import.meta.env.BASE_URL + "materials/relief.webp",
    },
    lighting: {
      room: [18, 9, 36],
      visibility: import.meta.env.BASE_URL + "midi.visibility",
      glass: glassPanel(),
      windows: [6, 4.6, 2.1, 6.08],
      irradiance: daylightField(
        import.meta.env.BASE_URL + "midi",
        [19, 10, 37],
        [18.43, 9.445, 36.445],
        suns,
        occluded,
      ),
      sun: [-1, 0.49, 0.55] as Point,
    },
    pool: { depth: 1.46, width: 11.2, length: 28, level: -0.19 },
  };
}

export const views: import("../engine/navigation").View[] = [
  { name: "池畔", eye: [-3.72, 1.58, 15.94], target: [1.2, 1.92, -5] },
  { name: "拱窗", eye: [6.83, 1.64, 9.8], target: [-6.8, 3.4, 0.1] },
  { name: "浅水端", eye: [1.35, 1.42, -15.8], target: [-1, 1.96, 3] },
  { name: "长廊", eye: [-6.88, 1.62, -11.2], target: [-4.2, 1.85, 1] },
  {
    name: "鸟瞰",
    eye: [5.08, 7.22, 7.15],
    target: [-1.65, 0, -2.5],
    walkFrom: 0,
    orbit: {
      distance: [2.6, 15],
      elevation: [9, 87],
      bounds: { min: [-7.35, -0.1, -16.6], max: [7.35, 7.25, 16.6] },
    },
  },
  { name: "水线", eye: [-1.06, 1.12, 14.53], target: [-0.58, -0.46, 11.7] },
  { name: "窗下", eye: [-6.53, 1.24, 13.77], target: [-8.78, 1.5, 10.88] },
];
export function walkable(p: T.Vector3) {
  const x = Math.abs(p.x),
    z = Math.abs(p.z);
  if (x > 7.49 || z > 17.04) return false;
  if (x < 6.36 && z < 14.46) return false;
  if (p.z < -14 && p.z > -15.55 && x < 5.05) return false;
  return true;
}

// Offline mesh-lighting preset. No DOM, canvas or textures needed by the baker.
export function probeScene() {
  return {
    geometry: hall(),
    room: [18, 9, 36],
    sun: [-1, 0.49, 0.55],
    size: [19, 10, 37],
    extent: [18.43, 9.445, 36.445],
    samples: 160,
    emitters: {
      [glass]: [1.7, 2.05, 2.25],
      [skylight]: [0.74, 1.12, 1.2],
    },
    daylight: {
      suns,
      lamps: { [lamp]: [3.16, 1.62, 0.54] },
    },
    albedos: { [deck]: [0.39, 0.35, 0.27], [tile]: [0.098, 0.295, 0.31] },
    output: "public/midi",
  };
}
