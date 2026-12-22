// Metres, Y up. A tile is one culling unit. Draw the original mesh for the
// shadow map, then omit subpixel details with a second index list per tile.
import {
  Batch,
  BufferGeometry,
  Float32BufferAttribute,
  pbrIds as id,
  pbrDefaults,
  createMaterialLibrary,
} from "./atmos.js";
const {
  concrete: stone,
  metal,
  carPaint: paint,
  foliage: leaf,
  wetAsphalt: road,
} = id;
const pi = Math.PI,
  tau = 2 * pi,
  sin = Math.sin,
  cos = Math.cos;
const white = "#fff6e6",
  ink = "#202932",
  steel = "#475052",
  glass = "#305264",
  cream = "#ead9bd",
  red = "#ce4b31",
  teal = "#277f7c";
const linear = new Map();
function rgb(hex) {
  if (!linear.has(hex))
    linear.set(
      hex,
      [1, 3, 5].map((i) => {
        const s = parseInt(hex.slice(i, i + 2), 16) / 255;
        return s < 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      }),
    );
  return linear.get(hex);
}

// Local generators emit into a shared Batch. Translation and yaw compose
// with each part's frame, so the same assets can populate unrelated sites.
export function createCityAssets({ seed = 208, trees = true } = {}) {
  if (!Number.isInteger(seed)) throw Error("seed must be an integer");
  let rootX = 0,
    rootY = 0,
    rootZ = 0,
    yaw = 0,
    count = 0,
    done = false;
  const batch = new Batch();
  let state = seed;
  const rand = () =>
    (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296;
  const pick = (list) => list[Math.floor(rand() * list.length)];
  let xyz = [],
    uv = [],
    surface = [],
    indices = [],
    coarse = [],
    fine = false;
  let ox = 0,
    oz = 0,
    c = 1,
    s = 0;
  function frame(x = 0, z = 0, a = 0) {
    ox = rootX + cos(yaw) * x + sin(yaw) * z;
    oz = rootZ - sin(yaw) * x + cos(yaw) * z;
    c = cos(a + yaw);
    s = sin(a + yaw);
  }
  function quad(a, b, d, e, color, k = stone, shade = 1) {
    const [r, g, bl] = rgb(color),
      n = xyz.length / 3;
    for (const [x, y, z, l = 1] of [a, b, d, e]) {
      xyz.push(ox + c * x + s * z, y + rootY, oz - s * x + c * z);
      surface.push(r * l * shade, g * l * shade, bl * l * shade, k);
    }
    if (k === road) {
      const cross =
        Math.abs(b[0] - a[0]) > Math.abs(d[2] - b[2]) * 1.8 &&
        Math.abs(b[0] - a[0]) > 100;
      for (const [x, , z] of [a, b, d, e])
        uv.push(...(cross ? [z, x] : [x, z]));
    } else uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    indices.push(n, n + 1, n + 2);
    if (!fine) coarse.push(n, n + 1, n + 2);
    if (d[0] !== e[0] || d[1] !== e[1] || d[2] !== e[2]) {
      indices.push(n, n + 2, n + 3);
      if (!fine) coarse.push(n, n + 2, n + 3);
    }
  }
  function flush() {
    if (!indices.length) return;
    const g = new BufferGeometry();
    for (const [name, arr, stride] of [
      ["position", xyz, 3],
      ["uv", uv, 2],
      ["surface", surface, 4],
    ])
      g.setAttribute(name, new Float32BufferAttribute(arr, stride));
    g.setIndex(indices);
    g.computeVertexNormals();
    batch.addPacked(
      g,
      coarse.length && coarse.length < indices.length
        ? [{ indices: coarse, errorMeters: 0.024 }]
        : [],
    );
    xyz = [];
    uv = [];
    surface = [];
    indices = [];
    coarse = [];
    fine = false;
  }
  function front(x, y, z, w, h, col, k = stone, base = 0.75) {
    w /= 2;
    h /= 2;
    quad(
      [x - w, y - h, z, base],
      [x + w, y - h, z, base],
      [x + w, y + h, z],
      [x - w, y + h, z],
      col,
      k,
    );
  }
  // Reserve UV.x >= 2 for window bays on the opaque city glass material.
  // The integer pair selects a stable interior, the remainder is pane-local U.
  function windowBay(x, y, z, w, h, tint, shade = 0.75) {
    front(x, y, z, w, h, tint, metal, shade);
    const tag =
      2 + 2 * (Math.abs(Math.round(ox * 37 + oz * 11 + x * 173 + y * 91)) % 97);
    for (let i = uv.length - 8; i < uv.length; i += 2) uv[i] += tag;
  }
  function flat(x, y, z, w, l, col, k = stone, shade = 1) {
    w /= 2;
    l /= 2;
    quad(
      [x - w, y, z + l],
      [x + w, y, z + l],
      [x + w, y, z - l],
      [x - w, y, z - l],
      col,
      k,
      shade,
    );
  }
  function box(x, y, z, w, h, l, col, k = stone, base = 0.77) {
    const a = x - w / 2,
      b = x + w / 2,
      u = y - h / 2,
      v = y + h / 2,
      m = z - l / 2,
      n = z + l / 2;
    front(x, y, n, w, h, col, k, base);
    quad([b, u, n, base], [b, u, m, base], [b, v, m], [b, v, n], col, k);
    quad([b, u, m, base], [a, u, m, base], [a, v, m], [b, v, m], col, k);
    quad([a, u, m, base], [a, u, n, base], [a, v, n], [a, v, m], col, k);
    flat(x, v, z, w, l, col, k);
    if (u > 0.2) quad([a, u, m], [b, u, m], [b, u, n], [a, u, n], col, k, 0.53);
  }
  function cylinder(x, y, z, r, h, col, k = stone, rt = r, N = 10) {
    for (let i = 0; i < N; i++) {
      let a = (tau * i) / N,
        b = (tau * (i + 1)) / N;
      const p = [x + rt * sin(a), y + h, z + rt * cos(a)],
        q = [x + rt * sin(b), y + h, z + rt * cos(b)];
      quad(
        [x + r * sin(a), y, z + r * cos(a), 0.61],
        [x + r * sin(b), y, z + r * cos(b), 0.61],
        q,
        p,
        col,
        k,
      );
      if (rt > 0) quad(p, q, [x, y + h, z], [x, y + h, z], col, k);
    }
  }
  // Each facade uses its own local coordinates, facing positive Z.
  const panes = [
    "#264255",
    "#1d3440",
    "#3a5761",
    "#58717b",
    "#24313a",
    "#416575",
  ];
  // Render shop thresholds and projecting storefront signs at pedestrian scale.
  function shop(x, pitch, style, i) {
    const side = i % 2 ? 1 : -1;
    flat(x, 0.204, 0.34, pitch - 0.24, 0.56, "#9e9383");
    front(x, 0.315, 0.18, pitch - 0.33, 0.21, steel, metal);
    fine = true;
    for (const sign of [-1, 1]) {
      front(x + 0.11 * sign, 1.24, 0.196, 0.034, 0.42, "#c3b287", metal);
      front(
        x + (sign * (pitch - 0.4)) / 2,
        1.68,
        0.133,
        0.055,
        2.58,
        steel,
        metal,
      );
    }
    fine = false;
    if (i % 3 === 1) {
      const sx = x + side * (pitch * 0.5 - 0.15);
      box(sx, 2.96, 0.61, 0.071, 0.085, 1.15, steel, metal);
      box(sx, 2.61, 0.94, 0.145, 0.59, 0.72, style === 1 ? teal : "#783928");
      for (const sign of [-1, 1]) {
        const px = sx + sign * 0.077;
        for (const y of [2.48, 2.6, 2.72]) {
          const a = 0.94 - sign * (y === 2.6 ? 0.16 : 0.245),
            b = 1.88 - a;
          quad(
            [px, y, b],
            [px, y, a],
            [px, y + 0.038, a],
            [px, y + 0.038, b],
            cream,
          );
        }
      }
    }
  }
  function facade(w, h, floors, col, style, detailed) {
    const bays = Math.max(2, Math.round(w / 3)),
      pitch = w / bays;
    const deco = style === 0;
    for (let j = 0; j < floors; j++) {
      const y = 1.85 + j * 3.12;
      if (j && deco) front(0, y, 0.04, w - 0.12, 1.94, ink, metal);
      for (let i = 0; i < bays; i++) {
        const x = -w / 2 + (i + 0.5) * pitch,
          ww = pitch * (deco ? 0.88 : 0.61);
        if (!j) {
          front(x, 1.71, 0.06, pitch - 0.19, 2.8, ink, metal);
          windowBay(x, 1.7, 0.08, pitch - 0.34, 2.51, pick(panes));
          if (detailed) {
            shop(x, pitch, style, i);
            box(x, 1.68, 0.123, 0.065, 2.7, 0.093, cream);
            box(x - pitch / 2 + 0.15, 1.66, 0.16, 0.28, 3, 0.34, col);
            front(x, 2.45, 0.14, pitch - 0.32, 0.08, white);
            front(x, 1.43, 0.15, pitch - 0.29, 0.055, cream);
            if (style !== 0 && i % 3 !== 2) {
              const shade = style === 1 ? red : style === 2 ? teal : "#e89d47";
              for (let u = 0; u < 7; u++) {
                const a = x - ww * 0.69 + u * ww * 0.197,
                  b = a + ww * 0.197;
                quad(
                  [a, 2.54, 1.06],
                  [b, 2.54, 1.06],
                  [b, 3.03, 0.1],
                  [a, 3.03, 0.1],
                  u % 2 ? white : shade,
                );
                front(
                  (a + b) * 0.5,
                  2.44,
                  1.06,
                  b - a,
                  0.2,
                  u % 2 ? white : shade,
                );
              }
            }
          }
          continue;
        }
        if (!deco)
          front(x, y, 0.029, ww + 0.24, 2.16, style === 1 ? cream : ink);
        const tone = pick(panes);
        windowBay(
          x,
          y,
          0.06,
          ww,
          1.92,
          deco ? pick(["#608e94", "#386574", "#577781", "#246076"]) : tone,
          0.35,
        );
        if (deco && detailed) {
          const blind = pick([0.16, 0.46, 0.68, 0.85]);
          front(
            x - ww * 0.245,
            y + 0.89 - blind * 0.5,
            0.085,
            ww * 0.445,
            blind,
            "#adae97",
            stone,
          );
          front(x + ww * 0.23, y + 0.6, 0.087, ww * 0.387, 0.63, tone, metal);
          front(x - ww * 0.37, y, 0.091, 0.156, 1.81, "#93aeaa", metal);
          box(x - ww * 0.49, y, 0.149, 0.109, 1.928, 0.21, teal);
          box(x, y - 0.71, 0.19, ww, 0.072, 0.122, white);
        }
        if (!detailed) continue;
        // Returns at the jamb and a drip edge shade the pane even at low sun.
        fine = true;
        if (!deco)
          for (const side of [-1, 1]) {
            const a = x + side * ww * 0.5;
            quad(
              [a, y - 0.96, 0.064, 0.42],
              [a, y - 0.96, 0.19],
              [a, y + 0.96, 0.19],
              [a, y + 0.96, 0.064, 0.36],
              col,
            );
            front(a, y, 0.19, 0.061, 1.96, cream);
          }
        front(x, y - 0.92, 0.202, ww, 0.052, steel, metal);
        fine = false;
        // Window-mounted air conditioners, drain pipes and flower boxes.
        if (!deco && (j * 3 + i) % 5 === 1) {
          box(x - 0.26, y - 1, 0.34, 1.04, 0.42, 0.56, "#c7bba3", metal);
          front(x - 0.26, y - 1, 0.627, 0.82, 0.29, steel);
          fine = true;
          for (let l = -1; l <= 1; l++)
            front(x - 0.26, y - 1 + l * 0.08, 0.632, 0.8, 0.026, cream);
          fine = false;
        }
        if (trees && deco && (i + j) % 4 === 2) {
          box(x, y - 0.74, 0.31, 1.48, 0.26, 0.43, "#d9ab7c");
          for (let l = -2; l <= 2; l++)
            cylinder(
              x + l * 0.26,
              y - 0.66,
              0.32,
              0.18,
              0.22 + 0.055 * cos(l * 12 + j),
              l % 2 ? "#648943" : "#8ba64a",
              leaf,
              0.12,
              5,
            );
        }
        front(
          x,
          y + 0.7,
          0.078,
          ww,
          0.37,
          pick(["#b2aea0", ink, "#59747c", "#2b4251"]),
          metal,
        );
        front(x, y, 0.095, 0.082, 1.96, deco ? cream : white);
        box(x, y - 0.995, 0.136, ww + 0.25, 0.105, 0.31, white);
        if (style === 1) {
          box(x, y + 1.05, 0.145, ww + 0.34, 0.16, 0.34, cream);
          front(x - ww * 0.28, y, 0.08, ww * 0.25, 1.86, "#838576");
        }
        if (style === 2 && j % 2) {
          box(x, y - 0.99, 0.53, ww + 0.53, 0.145, 1.16, white);
          box(x, y - 0.64, 1.07, ww + 0.48, 0.55, 0.084, glass, metal);
          box(x, y - 0.3, 1.07, ww + 0.49, 0.055, 0.07, steel, metal);
          fine = true;
          for (let rail = -3; rail <= 3; rail++)
            front(
              x + (rail * (ww + 0.4)) / 6,
              y - 0.625,
              1.119,
              0.038,
              0.63,
              steel,
              metal,
            );
          fine = false;
          for (let dx of [-1, 1])
            box(
              x + dx * (ww * 0.5 + 0.21),
              y - 0.57,
              0.56,
              0.052,
              0.75,
              1,
              cream,
            );
        }
        fine = true;
        front(x, y + 0.44, 0.104, ww, 0.049, white);
        front(x + ww * 0.44, y, 0.101, 0.043, 1.92, cream);
        fine = false;
      }
      if ((deco || !j) && detailed) {
        box(0, y + 1.29, 0.32, w + 0.19, 0.23, 0.84, white);
        box(0, y + 1.128, 0.69, w + 0.19, 0.067, 0.1, deco ? teal : steel);
      }
    }
    if (detailed && !deco) {
      cylinder(
        w * 0.5 - 0.32,
        0.22,
        0.304,
        0.069,
        h - 0.32,
        "#716252",
        metal,
        0.069,
        6,
      );
      for (let j = 1; j < floors; j++)
        box(w * 0.5 - 0.32, 3.12 * j, 0.31, 0.207, 0.087, 0.22, steel);
    }
    box(0, h - 0.15, 0.085, w + 0.22, 0.28, 0.29, white);
    if (detailed) {
      box(0, h + 0.31, 0, w, 0.6, 0.21, col);
      box(0, h + 0.63, 0, w + 0.23, 0.1, 0.31, white);
    }
  }
  function hvac(x, z, y) {
    box(x, y + 0.13, z, 2.25, 0.26, 1.72, ink);
    box(x, y + 0.59, z, 2.1, 0.78, 1.57, "#bfbdb0", metal);
    front(x, y + 0.59, z + 0.8, 1.65, 0.48, steel);
    cylinder(x, y + 0.99, z, 0.59, 0.044, ink, metal, 0.59, 12);
    cylinder(x, y + 1.04, z, 0.18, 0.03, "#b3aea4", metal);
    fine = true;
    for (let i = -3; i <= 3; i++)
      flat(
        x,
        y + 1.05,
        z + i * 0.132,
        1 - 0.048 * Math.abs(i),
        0.038,
        "#948d85",
        metal,
      );
    fine = false;
  }
  function building(
    x,
    z,
    w,
    d,
    floors,
    col,
    style,
    detailed = true,
    finish = style === 1 ? "brick" : style === 2 ? "limestone" : "stucco",
  ) {
    const h = 3.25 + (floors - 1) * 3.12;
    frame(x, z);
    const shell = uv.length;
    box(0, h / 2, 0, w, h, d, col, stone, 0.55);
    const tag = ["stucco", "brick", "limestone"].indexOf(finish);
    if (tag < 0) throw Error("Unknown facade finish");
    for (let i = shell + 1; i < uv.length; i += 2) uv[i] += tag * 2;
    flat(0, h + 0.02, 0, w - 0.16, d - 0.16, "#948e82");
    for (const sign of [-1, 1]) {
      frame(x, z + (sign * d) / 2, sign === 1 ? 0 : pi);
      facade(w, h, floors, col, style, detailed);
      frame(x + (sign * w) / 2, z, (sign * pi) / 2);
      facade(d, h, floors, col, style, detailed);
    }
    frame(x, z);
    if (detailed) {
      box(-w * 0.22, h + 1, -d * 0.25, 4.25, 2, 3.3, col);
      box(-w * 0.22, h + 2.08, -d * 0.25, 4.52, 0.18, 3.56, white);
      front(-w * 0.22, h + 0.92, -d * 0.25 + 1.66, 0.98, 1.86, steel);
      hvac(w * 0.19, -d * 0.28, h);
      hvac(w * 0.19 + 2.5, -d * 0.28, h);
      box(0.25, h + 0.21, -d * 0.27, w * 0.4, 0.31, 0.38, "#c8c1b2", metal);
      for (let n = 0; n < 3; n++)
        cylinder(
          -w * 0.38 + n * 0.68,
          h,
          -d * 0.005,
          0.175,
          1.08,
          steel,
          metal,
        );
      if (style !== 0) {
        for (let i = -1; i <= 1; i++) {
          box(w * 0.235 * i, h + 0.23, d * 0.21, w * 0.215, 0.39, 2.6, ink);
          flat(
            w * 0.235 * i,
            h + 0.43,
            d * 0.21,
            w * 0.204,
            2.47,
            glass,
            metal,
          );
          for (let j = -2; j <= 2; j++)
            flat(
              w * 0.235 * i + j * 0.46,
              h + 0.45,
              d * 0.21,
              0.035,
              2.45,
              "#c4c0b4",
              metal,
            );
        }
      }
    } else {
      // Distant roofs still need a parapet, access core and equipment silhouette.
      const side = style % 2 ? -1 : 1;
      box(-side * w * 0.17, h + 0.85, -d * 0.16, 3.9, 1.7, 3.6, col);
      box(-side * w * 0.17, h + 1.73, -d * 0.16, 4.12, 0.12, 3.85, cream);
      for (const s of [-1, 1]) {
        box(0, h + 0.18, s * (d / 2 - 0.094), w, 0.36, 0.17, col);
        box(s * (w / 2 - 0.094), h + 0.18, 0, 0.17, 0.36, d, col);
      }
      for (let i = 0; i < 1 + (style % 3); i++) {
        const x = side * w * 0.23,
          z = -d * 0.23 + i * 2.18;
        box(x, h + 0.52, z, 1.84, 1, 1.62, "#aea998");
        flat(x, h + 1.03, z, 1.28, 1.18, steel, metal);
        front(x, h + 0.54, z + 0.82, 1.3, 0.56, steel, metal);
      }
    }
    flush();
    return h;
  }
  function umbrella(x, y, z, r, col) {
    cylinder(x, y, z, 0.045, 2.12, cream, metal);
    for (let i = 0; i < 12; i++) {
      const a = (i * tau) / 12,
        b = a + tau / 12;
      const p = (t) => [x + r * sin(t), y + 1.93, z + r * cos(t)];
      const q = (t) => [x + 0.21 * r * sin(t), y + 2.35, z + 0.21 * r * cos(t)];
      quad(p(a), p(b), q(b), q(a), i % 2 ? col : white);
      quad(q(a), q(b), [x, y + 2.41, z], [x, y + 2.41, z], col);
    }
    cylinder(x, y + 0.71, z, 0.65, 0.09, "#c09162");
    for (let dx of [-1, 1]) {
      box(x + dx, 0.44 + y, z, 0.49, 0.09, 0.5, col);
      box(x + dx * 1.2, 0.71 + y, z, 0.07, 0.57, 0.5, col);
      box(x + dx, 0.22 + y, z, 0.29, 0.44, 0.3, steel);
    }
  }
  // Roof terrace and a double-sided enamel blade sign at the hotel corner.
  function hotel() {
    const h = building(0, 0, 15, 15, 5, "#f9e5c4", 0);
    frame();
    flat(0, h + 0.04, 3.4, 13.8, 6.3, "#ae7453");
    for (let j = -6; j < 7; j++)
      flat(j, h + 0.052, 3.4, 0.025, 6.28, "#624437");
    for (let x of [-4.6, 0, 4.6]) umbrella(x, h + 0.06, 3.65, 1.78, red);
    for (let i = 0; i < 4; i++) {
      box(-6.85 + i * 0.6, h + 1.05, -5, 0.25, 2.08, 0.29, teal);
    }
    frame(7.54, 7.54, pi / 4);
    box(0, 10, 0.1, 1.89, 16, 1.32, white);
    box(0, 10, 0.82, 1.53, 15.28, 0.23, "#096263");
    for (let u of [-1, 1])
      box(u * 0.72, 10, 0.97, 0.054, 15.28, 0.085, "#ffb567");
    const glyphs = [
      "101101111101101",
      "111101101101111",
      "111010010010010",
      "111100110100111",
      "100100100100111",
    ];
    glyphs.forEach((letter, j) =>
      [...letter].forEach((v, i) => {
        if (v === "1")
          box(
            ((i % 3) - 1) * 0.32,
            15.72 - j * 2.42 - Math.floor(i / 3) * 0.41,
            1.04,
            0.323,
            0.415,
            0.18,
            "#ffdfa6",
            6,
          );
      }),
    );
    for (let i = 0; i < 3; i++)
      box(0, 17.19 + i * 0.34, 0.99, 1.28 - i * 0.3, 0.104, 0.16, "#ff8763");
    for (let x of [-2.2, 2.2]) box(x, 1.98, -0.49, 0.45, 3.81, 0.47, white);
    box(0, 3.86, 0.07, 5.33, 0.43, 2.88, teal);
    box(0, 4.1, 0.07, 5.44, 0.108, 2.96, white);
    flush();
  }
  function intersection() {
    // Projected lanes and curbs. The four approaches share local coordinates.
    frame();
    flat(0, -0.08, 0, 390, 390, "#a29580");
    flat(0, 0, 0, 11.6, 370, "#f4f5f7", road);
    flat(0, -0.003, 0, 370, 11.6, "#f4f5f7", road);
    for (let i = 0; i < 4; i++) {
      const a = (i * pi) / 2;
      frame(0, 0, a);
      box(-33, 0.046, -33, 54.4, 0.208, 54.4, "#9f958a");
      box(-5.91, 0.134, -32.99, 0.244, 0.129, 54.33, "#e9dcd2");
      box(-33, 0.134, -5.91, 54.33, 0.129, 0.244, "#e9dcd2");
      for (let k = 0; k < 29; k++) {
        for (let j = 0; j < 2; j++) {
          const x = -6.9 - j * 1.73,
            z = -6.9 - k * 1.73;
          flat(
            x,
            0.175,
            z,
            1.705,
            1.705,
            pick(["#c9bfb2", "#bfb7ab", "#d0c6ba"]),
          );
          if (k > 1)
            flat(
              z,
              0.175,
              x,
              1.705,
              1.705,
              pick(["#c8bcae", "#c7bcb0", "#bcb4aa"]),
            );
        }
      }
      for (let t = -5; t <= 5; t++)
        flat(
          t * 0.87,
          0.013,
          -6.59,
          0.47,
          2.27,
          white,
          stone,
          0.79 + rand() * 0.2,
        );
      flat(-2.55, 0.01, -8.31, 4.78, 0.32, white);
      for (let x of [-0.134, 0.134])
        flat(x, 0.012, -32.8, 0.133, 49.7, "#f5b953");
      for (let j = 0; j < 10; j++) {
        flat(-3.59, 0.007, -10.78 - 5 * j, 0.112, 2.5, cream);
        flat(4.44, 0.008, -10.15 - 4.9 * j, 1.52, 0.087, white);
      }
      for (let side of [-1, 1]) {
        for (let j = 0; j < 2; j++) {
          const x = (1.21 + j * 1.39) * side;
          quad(
            [x - 0.32, 0.004, -8, 0.96],
            [x + 0.32, 0.004, -8, 0.96],
            [x + 0.32, 0.004, -38],
            [x - 0.32, 0.004, -38],
            "#e3e4e4",
            road,
          );
        }
      }
      cylinder(2.74, 0.004, -13.58, 0.351, 0.012, "#45433d", metal, 0.351, 16);
      for (let j = -2; j <= 2; j++)
        flat(2.74, 0.023, -13.58 + j * 0.095, 0.51, 0.035, ink);
      for (let x of [-5.38, 5.38]) {
        flat(x, 0.006, -29, 0.78, 46, "#b5b2ae", road);
        for (let j = 0; j < 4; j++) {
          flat(x, 0.016, -10 - j * 9, 0.52, 0.91, ink, metal);
          for (let n = -3; n <= 3; n++)
            flat(x, 0.022, -10 - j * 9 + n * 0.108, 0.49, 0.035, steel, metal);
        }
      }
      for (let z of [-10, -24, -39]) {
        cylinder(-6.42, 0.18, z, 0.19, 0.66, steel, metal, 0.13);
        cylinder(-6.42, 0.77, z, 0.082, 5.37, steel, metal, 0.056);
        box(-5.42, 6.12, z, 2.14, 0.11, 0.118, steel, metal);
        box(-4.35, 6.07, z, 0.72, 0.17, 0.32, ink, metal);
        box(-4.35, 5.978, z, 0.62, 0.07, 0.26, white, 6);
        if (z === -10) {
          box(-4.33, 5.33, z, 0.46, 1.28, 0.38, "#de9c29");
          for (let j = 0; j < 3; j++)
            front(
              -4.33,
              5.73 - j * 0.39,
              z + 0.205,
              0.33,
              0.33,
              j === (i % 2) * 2 ? (i % 2 ? "#58e69d" : "#ff4321") : ink,
            );
          box(-6.35, 3.21, z, 1.82, 0.39, 0.11, teal);
          front(-6.35, 3.2, z + 0.067, 1.49, 0.046, white);
        }
      }
      flush();
    }
  }
  function skyline() {
    // A low-detail perimeter closes the streets beyond the playable core.
    for (let i = 0; i < 4; i++) {
      frame(0, 0, (i * pi) / 2);
      for (let row = 0; row < 2; row++) {
        for (let j = -4; j <= 4; j++) {
          const x = j * 18 + (row ? 3 : 0),
            z = -70 - 20 * row,
            h = 7 + Math.floor(rand() * 9) * 3;
          const tone = pick([
            "#a9917e",
            "#e2d7bf",
            "#9cafa9",
            "#ddbc9b",
            "#af8172",
          ]);
          box(x, h * 0.5, z, 17.6, h, 16, tone);
          box(x, h + 0.29, z, 17.8, 0.58, 16.2, white);
          box(x - 3, h + 1.36, z + 2, 4, 2, 5, tone);
          for (let y = 2; y < h - 1; y += 3.15) {
            front(x, y, z + 8.04, 16.56, 1.58, pick(panes), metal);
            front(x, y - 0.91, z + 8.065, 16.85, 0.14, cream);
          }
          const pitch = j % 2 === 0 ? 2.78 : 4.15;
          for (let dx = -8.28; dx < 8.36; dx += pitch)
            front(x + dx, h * 0.5, z + 8.08, 0.21, h, tone);
          // Return glazing along the exposed side wall.
          for (const sign of [-1, 1]) {
            const sx = x + sign * 8.84;
            for (let y = 2; y < h - 1; y += 3.15)
              quad(
                [sx, y - 0.76, z + sign * 7],
                [sx, y - 0.76, z - sign * 7],
                [sx, y + 0.76, z - sign * 7],
                [sx, y + 0.76, z + sign * 7],
                glass,
                metal,
              );
          }
        }
      }
      for (let side of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          const x = side * (18 + k * 16),
            z = -33;
          flat(x, 0.015, z, 1.7, 48, "#7c7b73");
        }
      }
      flush();
    }
  }
  function terrace() {
    // A planted plaza with a cafe and a small pergola.
    frame(-15, -16);
    for (let i = 0; i < 3; i++)
      umbrella(11.5 + i * 4.05, 0.19, 10.64, 1.52, "#de7439");
    for (let i = 0; i < 9; i++)
      box(10.66, 0.196, 13.12 + i * 1.35, 2.37, 0.06, 1.301, "#c3b29b");
    for (let z of [13.5, 22.33])
      for (let x of [9.68, 11.67]) box(x, 1.77, z, 0.156, 3.12, 0.156, steel);
    for (let j = 0; j < 16; j++)
      box(10.67, 3.32, 13.35 + j * 0.613, 2.69, 0.17, 0.196, "#a87950");
    flush();
  }
  // Palms have cut leaflets at full resolution, folded blades at a distance.
  function palm(x, z, height, r) {
    frame(x, z);
    flat(0, 0.195, 0, 1.43, 1.43, "#514a36");
    cylinder(0, 0.18, 0, 0.32, 0.6, "#7b694e", stone, 0.23);
    cylinder(0, 0.77, 0, 0.224, height - 0.77, "#997655", stone, 0.122, 7);
    cylinder(0, height - 0.59, 0, 0.176, 0.735, "#645134", stone, 0.27, 7);
    for (let i = 0; i < 20; i++) {
      const az = i * 2.39996 + 0.38 * rootX + 0.17 * rootZ,
        u = sin(az),
        v = cos(az),
        t = i / 20;
      const len = r * (0.58 + 0.5 * sin(t * 2.5)) * (0.9 + 0.18 * rand());
      const color = pick([
        "#a3b759",
        "#77a251",
        "#437943",
        "#688c41",
        "#b5b363",
      ]);
      function pt(f, w = 0, dy = 0) {
        const rr = f * len;
        return [
          u * rr + v * w,
          height + r * ((1.24 - 0.42 * t) * f - (0.76 + 0.88 * t) * f * f) + dy,
          v * rr - u * w,
          0.42 + 0.58 * f,
        ];
      }
      for (let j = 0; j < 6; j++) {
        const f = j / 6,
          g = (j + 1) / 6;
        const w = 0.028 + len * 0.094 * sin(f * pi) ** 0.6,
          ww = 0.016 + len * 0.094 * sin(g * pi) ** 0.6;
        const a = pt(f, -w, -w * 0.44),
          b = pt(f, w, -w * 0.44),
          d = pt(g, ww, -ww * 0.44),
          e = pt(g, -ww, -ww * 0.44);
        quad(a, e, d, b, color, leaf);
        // Negative V stores the entire frond, so the rib and leaflet pairs
        // continue across all six segments.
        uv.splice(uv.length - 8, 8, 0, -1 - f, 0, -1 - g, 1, -1 - g, 1, -1 - f);
        if (j === 0) continue;
        fine = true;
        for (let side of [-1, 1]) {
          const tip = pt(g + 0.038, w * side * 2.14, -w * 1.05),
            q = pt(f + 0.08, w * side * 0.67, -w * 0.21);
          const start = pt(f, w * side * 0.45, -w * 0.16);
          if (side === 1) quad(start, q, tip, tip, color, leaf);
          else quad(start, tip, q, q, color, leaf);
        }
        fine = false;
      }
    }
    flush();
  }
  // Cars use a tapered beltline, inset glass cabin, wheels, bumpers and lamps.
  function car(x, z, a, col, variant = 0, moving = false) {
    frame(x, z, a);
    if (!moving) flat(0, 0.026, 0, 1.94, 4.26, "#15171a", road);
    const long = variant % 3 === 0,
      roof = long ? 1.53 : 1.38;
    // Horizontal contour rings form the rolled shoulder, bonnet and roof.
    function outline(w, back, fore, y, cut) {
      return [
        [-w + cut, y, fore],
        [w - cut, y, fore],
        [w, y, fore - cut],
        [w, y, back + cut],
        [w - cut, y, back],
        [-w + cut, y, back],
        [-w, y, back + cut],
        [-w, y, fore - cut],
      ];
    }
    let prev = outline(0.79, -2.03, 2.02, 0.22, 0.19);
    function skin(ring, color, k, cover = false) {
      for (let j = 0; j < 8; j++) {
        const n = (j + 1) % 8;
        quad(prev[j], prev[n], ring[n], ring[j], color, k);
        if (cover)
          quad(
            ring[j],
            ring[n],
            [0, ring[0][1], -0.26],
            [0, ring[0][1], -0.26],
            color,
            k,
          );
      }
      prev = ring;
    }
    skin(outline(0.895, -2.13, 2.14, 0.363, 0.18), ink, stone);
    skin(outline(0.937, -2.156, 2.167, 0.65, 0.194), col, paint);
    skin(outline(0.908, -2.08, 2.038, 0.824, 0.21), col, paint);
    skin(outline(0.852, -1.92, 1.89, 0.902, 0.185), col, paint, true);
    const rear = long ? -1.91 : -1.53;
    prev = outline(0.835, rear, 1.31, 0.906, 0.123);
    skin(
      outline(0.699, rear + 0.37, 0.485, roof - 0.068, 0.15),
      "#223746",
      metal,
    );
    skin(outline(0.656, rear + 0.421, 0.43, roof, 0.132), col, paint, true);
    for (let sign of [-1, 1]) {
      const a = [sign * 0.84, 0.904, -0.225],
        b = [sign * 0.84, 0.904, -0.103],
        d = [sign * 0.706, roof - 0.058, -0.103],
        e = [sign * 0.706, roof - 0.058, -0.225];
      if (sign === 1) quad(b, a, e, d, ink);
      else quad(a, b, d, e, ink);
      box(sign * 0.945, 0.943, 0.836, 0.249, 0.107, 0.177, col, paint);
      for (let dz of [-1.357, 1.346]) {
        const point = (i, r, w) => [
          sign * w,
          0.345 + r * cos(i),
          dz + r * sin(i),
        ];
        for (let j = 0; j < 12; j++) {
          const a = (sign * j * tau) / 12,
            b = (sign * (j + 1) * tau) / 12;
          quad(
            point(a, 0.345, 0.765),
            point(b, 0.345, 0.765),
            point(b, 0.345, 0.949),
            point(a, 0.345, 0.949),
            "#171616",
          );
          quad(
            point(a, 0.344, 0.949),
            point(b, 0.344, 0.949),
            point(b, 0.21, 0.95),
            point(a, 0.21, 0.95),
            "#171616",
          );
          quad(
            point(a, 0.21, 0.95),
            point(b, 0.21, 0.95),
            point(b, 0.065, 0.965),
            point(a, 0.065, 0.965),
            j % 2 ? "#656568" : "#c8c4b8",
            metal,
          );
        }
      }
      box(sign * 0.571, 0.691, 2.124, 0.421, 0.113, 0.072, "#fff2cc", 6);
      box(sign * 0.556, 0.725, -2.11, 0.445, 0.129, 0.06, "#f02315", paint);
      fine = true;
      for (let dz of [-0.886, 0.481])
        box(sign * 0.926, 0.774, dz, 0.031, 0.035, 0.174, "#c6c5bb", metal);
      fine = false;
    }
    box(0, 0.495, 2.16, 1.03, 0.187, 0.04, ink);
    box(0, 0.59, -2.162, 0.455, 0.14, 0.029, cream);
    if (variant === 1) flat(0, roof + 0.005, -0.43, 1.065, 1.084, glass, metal);
    for (let side of [-1, 1]) {
      box(side * 0.726, 0.355, 0, 0.292, 0.09, 2.2, ink, metal);
      if (long)
        box(
          side * 0.549,
          roof + 0.042,
          -0.45,
          0.042,
          0.056,
          1.47,
          steel,
          metal,
        );
    }
    if (variant === 9) box(0, roof + 0.08, 0, 0.53, 0.16, 0.26, "#ffd84a");
    flush();
  }

  function boulevard(width, length) {
    frame();
    flat(0, 0, 0, width, length, "#f2f2f2", road);
    for (let sign of [-1, 1]) {
      flat(sign * 0.13, 0.012, 0, 0.105, length, "#e0ac46");
      flat(sign * (width / 2 - 0.36), 0.014, 0, 0.126, length, white);
      box(sign * (width / 2 + 0.99), 0.075, 0, 1.98, 0.15, length, "#b8b0a5");
      for (let z = -length / 2 + 2; z < length / 2 - 1; z += 4.5)
        flat(sign * width * 0.25, 0.014, z, 0.12, 2, cream);
    }
  }
  // Tapered sprays break up the crown silhouette. Keep a central group in LOD.
  function sprays(x, y, z, radius, n) {
    for (let j = 0; j < n; j++) {
      const a = j * 2.399963 + rand() * 0.8,
        dx = sin(a),
        dz = cos(a);
      const l = radius * (0.45 + rand() * 0.62),
        w = 0.14 * radius;
      const h = radius * (0.12 + rand() * 0.56);
      const color = pick([
        "#899b3f",
        "#466638",
        "#607931",
        "#9ea94b",
        "#6c823f",
      ]);
      const base = [x, y, z, 0.35],
        tip = [x + l * dx, y + h, z + l * dz, 1.14];
      const mid = [x + 0.55 * l * dx, y + h * 0.85, z + 0.55 * l * dz, 0.82];
      const side = (k) => [
        mid[0] + dz * w * k,
        mid[1] - 0.083 * radius,
        mid[2] - dx * w * k,
        0.74,
      ];
      fine = j >= 9;
      quad(base, tip, side(1), side(1), color, leaf);
      quad(base, side(-1), tip, tip, color, leaf);
    }
    fine = false;
  }
  function shrub(radius) {
    frame();
    cylinder(
      0,
      0.15,
      0,
      radius * 0.63,
      0.28,
      "#997e64",
      stone,
      0.71 * radius,
      8,
    );
    cylinder(
      0,
      0.43,
      0,
      radius * 0.59,
      0.02,
      "#463928",
      stone,
      0.59 * radius,
      8,
    );
    sprays(0, 0.44, 0, radius, 34);
    sprays(0, 0.53, 0, radius * 0.66, 17);
  }
  // A tapered branch joins two horizontal rings. Each fork bends once
  // before disappearing into a cluster of leaves.
  function limb(a, b, r, t) {
    const point = (p, angle, k) => [
      p[0] + k * sin(angle),
      p[1],
      p[2] + k * cos(angle),
      0.68 + 0.18 * cos(angle),
    ];
    for (let i = 0; i < 5; i++) {
      const u = (tau * i) / 5,
        v = (tau * (i + 1)) / 5;
      quad(
        point(a, u, r),
        point(a, v, r),
        point(b, v, t),
        point(b, u, t),
        "#715139",
      );
    }
  }
  function planting(height, radius, species) {
    frame();
    box(0, 0.33, 0, 1.64, 0.57, 1.64, "#b29476");
    flat(0, 0.63, 0, 1.45, 1.45, "#423128");
    const spreadScale =
      species === "oak" ? 1.22 : species === "cypress" ? 0.56 : 1;
    const colors =
      species === "oak"
        ? ["#43632f", "#739641", "#6b822a", "#53742d", "#91a452"]
        : species === "cypress"
          ? ["#274f36", "#416339", "#345934", "#567647"]
          : ["#376746", "#749435", "#5c8430", "#437634", "#8b9c40"];
    const branchY = species === "cypress" ? 0.26 : 0.47;
    const lean = 0.12 * sin(rootX + rootZ);
    const fork = [lean, height * branchY, 0];
    limb([0, 0.58, 0], fork, 0.16, 0.11);
    limb(fork, [lean * 0.7, height * 0.86, 0.07], 0.112, 0.04);
    for (let b = 0; b < 7; b++) {
      const az = b * 2.39996 + rootZ * 0.11;
      const x = 0.73 * radius * spreadScale * sin(az),
        z = 0.73 * radius * spreadScale * cos(az);
      const joint = [
        x * 0.5 + lean,
        height * (branchY + 0.12 + 0.022 * b),
        z * 0.63,
      ];
      limb(fork, joint, 0.083, 0.052);
      limb(joint, [x, height * (0.7 + 0.028 * b), z], 0.053, 0.019);
    }
    // Interleaved crowns with irregular silhouettes. Remove peripheral shoots at distance.
    for (let i = 0; i < 15; i++) {
      const a = i * 2.39996,
        spread =
          radius *
          spreadScale *
          (i < 5 ? 0.35 : 0.67) *
          (1 + 0.18 * sin(17 * a + rootZ)),
        x = sin(a) * spread,
        z = cos(a) * spread;
      const r = radius * (i < 5 ? 0.62 : 0.465) * (0.84 + rand() * 0.32);
      const ry = Math.min(r, height * 0.23) * (species === "oak" ? 0.84 : 1);
      const y =
        species === "cypress"
          ? height * (0.92 - 0.039 * i)
          : height - ry * (i < 5 ? 0.96 : 1.55) - rand() * 0.41;
      const color = pick(colors);
      fine = i >= 12;
      for (let j = 0; j < 6; j++) {
        const p = (l, k, h) => [
          x + sin(l) * k * r * spreadScale,
          y + h * ry,
          z + cos(l) * k * r * spreadScale,
          0.78 + h * 0.46,
        ];
        const t = a + (j * pi) / 3,
          u = t + pi / 3;
        const l = p(t, 0.98, rand() * 0.2),
          m = p(u, 0.98, rand() * 0.2),
          top = p(t, 0, 1.16),
          low = p(t, 0, -1.05);
        const first = uv.length;
        quad(l, m, top, top, color, leaf);
        quad(m, l, low, low, color, leaf);
        if (j % 2 === 0) {
          fine = true;
          const tip = p((t + u) * 0.5, 1.43, 0.3 + 0.37 * cos(i + j));
          quad(l, m, tip, tip, color, leaf);
          quad(m, l, tip, tip, color, leaf, 0.87);
          fine = i >= 12;
        }
        for (let k = first + 1; k < uv.length; k += 2) uv[k] += 2;
      }
    }
    fine = false;
    for (let j = 0; j < 8; j++) {
      const a = 2.39996 * j;
      sprays(
        0.76 * radius * spreadScale * sin(a),
        height - Math.min(radius, height * 0.31) * (1.38 + rand() * 0.4),
        0.76 * radius * spreadScale * cos(a),
        radius * 0.54 * spreadScale,
        15,
      );
    }
  }
  const validate = (value, min, max, key) => {
    if (!Number.isFinite(value) || value < min || value > max)
      throw RangeError(key + " out of range");
    return value;
  };
  function add(item) {
    if (done) throw Error("Builder already finished");
    const {
      kind,
      x = 0,
      y = 0,
      z = 0,
      rotation = 0,
      color = "#d6c8b2",
      width,
      depth,
      floors = 4,
      style = 1,
      detail = true,
      height,
      radius,
      model = "sedan",
      length = 32,
    } = item;
    if (typeof color !== "string" || !/^#[0-9a-f]{6}$/i.test(color))
      throw Error("Expected #rrggbb");
    if (![x, y, z, rotation].every(Number.isFinite))
      throw Error("Invalid transform");
    rootX = x;
    rootY = y;
    rootZ = z;
    yaw = (rotation * pi) / 180;
    switch (kind) {
      case "building":
        if (
          !Number.isInteger(floors) ||
          !Number.isInteger(style) ||
          typeof detail !== "boolean"
        )
          throw Error("Invalid building");
        building(
          0,
          0,
          validate(width ?? 15, 12, 60, "width"),
          validate(depth ?? 15, 12, 60, "depth"),
          validate(floors, 1, 24, "floors"),
          color,
          validate(style, 0, 3, "style"),
          detail,
          item.finish,
        );
        break;
      case "hotel":
        hotel();
        break;
      case "road":
        boulevard(
          validate(width ?? 11.6, 6, 32, "width"),
          validate(length, 5, 300, "length"),
        );
        break;
      case "intersection":
        intersection();
        break;
      case "palm":
        palm(
          0,
          0,
          validate(height ?? 6, 2, 22, "height"),
          validate(radius ?? 2.5, 0.5, 6, "radius"),
        );
        break;
      case "shrub":
        shrub(validate(radius ?? 0.84, 0.4, 2, "radius"));
        break;
      case "tree":
        if (!["oak", "ficus", "cypress"].includes(item.species ?? "ficus"))
          throw Error("Unknown tree species");
        planting(
          validate(height ?? 5, 3, 15, "height"),
          validate(radius ?? 1.83, 0.6, 4, "radius"),
          item.species ?? "ficus",
        );
        break;
      case "vehicle": {
        const models = { sedan: 1, estate: 0, taxi: 9 };
        if (!Object.hasOwn(models, model)) throw Error("Unknown vehicle");
        car(
          0,
          0,
          0,
          item.color ?? (model === "taxi" ? "#ffc341" : "#156583"),
          models[model],
          item.moving === true,
        );
        break;
      }
      case "terrace":
        terrace();
        break;
      case "skyline":
        skyline();
        break;
      default:
        throw Error("Unknown city asset " + kind);
    }
    flush();
    count++;
    return api;
  }
  const api = {
    add,
    finish() {
      if (!count || done) throw Error("Expected an unfinished non-empty city");
      done = true;
      return batch.finish();
    },
  };
  return api;
}
export function buildCity(items, options) {
  const builder = createCityAssets(options);
  for (const [i, item] of items.entries()) {
    try {
      builder.add(item);
    } catch (error) {
      throw Error("items[" + i + "]: " + error.message);
    }
  }
  return builder.finish();
}
export function cityMaterials(settings = {}, textures = "auto") {
  if (!["auto", "compact", "hd"].includes(textures))
    throw Error("Invalid texture resolution");
  const hd =
    textures === "hd" ||
    (textures === "auto" &&
      typeof matchMedia === "function" &&
      !matchMedia("(pointer:coarse), (max-width:699px)").matches);
  const library = createMaterialLibrary({ version: 1, surfaces: pbrDefaults });
  library.set("concrete", {
    color: "#fff9f2",
    relief: 0.32,
    scale: 3.5,
    weathering: 0.33,
  });
  library.set("carPaint", { color: "#ffffff", metalness: 0.41 });
  library.set("metal", {
    color: "#f3fbff",
    roughness: 0.215,
    weathering: 0.032,
    metalness: 0.74,
  });
  library.set("wetAsphalt", {
    color: "#4b494a",
    wetness: 0.66,
    coverage: 0.49,
    scale: 6.25,
    relief: 0.47,
  });
  library.set("foliage", {
    color: "#d6ed9b",
    weathering: 0.09,
    transmission: 0.4,
  });

  const path = (file) =>
    new URL("materials/" + file + ".webp", import.meta.url).href;
  return {
    urban: {
      map: new URL("materials/urban.png", import.meta.url).href,
      canopy: new URL("materials/canopy.png", import.meta.url).href,
      settings,
    },
    materials: { age: path("age"), relief: path("relief") },
    pbr: { map: path(hd ? "surface-hd" : "surface"), profile: library.read() },
  };
}

// Four straight approaches share one 16 s cycle. The cross street is offset
// by half a cycle. The wrap points are outside the intended camera envelope.
export function crossingLanes() {
  const paint = [
    "#fbbe28",
    "#e5ede7",
    "#085980",
    "#ad3019",
    "#555e67",
    "#daceb8",
  ];
  return Array.from({ length: 4 }, (_, i) => {
    const dx = [0, 1, 0, -1][i],
      dz = [1, 0, -1, 0][i];
    const point = (d) => [d * dx - 1.87 * dz, d * dz + 1.87 * dx];
    return {
      from: point(-68),
      to: point(68),
      passes: [0, 1.45, 3.14].map((s, j) => ({
        at: (i % 2) * 8 + s + (i > 1 ? 0.52 : 0),
        color: paint[(i * 2 + j) % paint.length],
      })),
    };
  });
}
export function cityTraffic({
  lanes,
  period = 16,
  speed = 1,
  playing = true,
  model = "sedan",
} = {}) {
  return {
    geometry: buildCity([
      { kind: "vehicle", moving: true, color: "#ffffff", model },
    ]),
    lanes:
      lanes ??
      crossingLanes().map((lane) => ({
        ...lane,
        passes: lane.passes.map((pass) => ({
          ...pass,
          at: (pass.at * period) / 16,
        })),
      })),
    period,
    speed,
    playing,
    signals: lanes === undefined,
  };
}
