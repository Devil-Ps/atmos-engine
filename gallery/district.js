import { sampleSky, daylightField, pbrAlbedos } from "./atmos.js";
import { buildCity, cityMaterials, cityTraffic } from "./city-assets.js";
const pi = Math.PI,
  cos = Math.cos,
  sin = Math.sin;
export function districtPlan({ seed = 208, trees = true, cars = true } = {}) {
  let state = seed;
  const rand = () =>
    (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296;
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const items = [{ kind: "intersection" }, { kind: "hotel", x: -17, z: -17 }];
  function building(x, z, width, depth, floors, color, style, detail = true) {
    items.push({
      kind: "building",
      x,
      z,
      width,
      depth,
      floors,
      color,
      style,
      detail,
    });
  }
  building(17.5, -16.5, 16, 14, 4, "#c67958", 1);
  building(-16.5, 16.5, 14, 14, 3, "#ecc284", 2);
  building(19, 20, 14, 14, 2, "#e7d2ba", 3);
  for (let i = 0; i < 4; i++) {
    const a = (i * pi) / 2;
    const site = (x, z, w, d, n, style, detail) =>
      building(
        x * cos(a) + z * sin(a),
        z * cos(a) - x * sin(a),
        i % 2 ? d : w,
        i % 2 ? w : d,
        n,
        pick(["#b97954", "#e1dac1", "#a4b7ae", "#e5b58f", "#dbccad"]),
        style,
        detail,
      );
    site(-17, -33.8, 15, 13, 3 + (i % 3), (i + 1) % 3, i === 0);
    site(-33.8, -17, 13, 15, 4 + (i % 2), 2, i === 0);
    site(-34, -34, 14, 14, 5 + (i % 3), 1, false);
    for (let k = 0; k < 3; k++) {
      site(-17 - 17 * k, -51, 15, 15, 3 + Math.floor(rand() * 5), 2, false);
      if (k !== 2)
        site(-51, -17 - 17 * k, 15, 15, 4 + Math.floor(rand() * 4), 0, false);
    }
  }

  items.push({ kind: "skyline" }, { kind: "terrace", x: 15, z: 16 });
  if (trees) {
    for (const [x, z] of [
      [-8, -18.9],
      [-17.9, -8],
      [8, -20.7],
      [-8, 20.7],
      [7.8, 15.6],
      [7.8, 20.8],
      [20.4, 7.9],
      [13.2, 7.9],
      [-19, 7.8],
      [-8, 9],
    ]) {
      items.push({
        kind: "tree",
        x,
        z,
        species: x < 0 ? "oak" : "ficus",
        height: 4.9 + rand() * 1.9,
        radius: 1.58 + rand() * 0.49,
      });
    }
  }
  function palm(x, z, height, radius) {
    items.push({ kind: "palm", x, z, height, radius });
  }
  function car(x, z, angle, color, variant) {
    items.push({
      kind: "vehicle",
      x,
      z,
      rotation: (angle * 180) / pi,
      color,
      model: variant === 9 ? "taxi" : variant % 3 ? "sedan" : "estate",
    });
  }
  if (trees)
    for (let i = 0; i < 4; i++) {
      const a = (i * pi) / 2;
      for (const [x, z] of [
        [-7, -13.9],
        [-6.99, -23],
        [-6.98, -32],
        [-14.2, -7],
        [-23.8, -7],
        [-35, -7],
      ]) {
        palm(
          x * cos(a) + z * sin(a),
          z * cos(a) - x * sin(a),
          5.23 + rand() * 3.31,
          2.07 + rand() * 0.86,
        );
      }
    }
  if (cars) {
    const colors = [
      "#d74127",
      "#e9dfc8",
      "#126c84",
      "#33383e",
      "#c2c8bf",
      "#eea32a",
    ];
    for (let i = 0; i < 4; i++) {
      const a = (i * pi) / 2;
      const drive = (x, z, angle, col) =>
        car(
          cos(a) * x + sin(a) * z,
          cos(a) * z - sin(a) * x,
          a + angle,
          col,
          i,
        );
      // Reserve both inner lanes for the runtime traffic stream.
      for (let j = 0; j < 4; j++)
        drive(-4.435, -14.21 - j * 6.54, 0, pick(colors));
    }
  }

  if (trees) {
    for (let i = 0; i < 4; i++) {
      const a = (i * pi) / 2;
      for (const k of [11.2, 16.55, 27.7, 36, 38.2]) {
        items.push({
          kind: "shrub",
          x: -7.14 * cos(a) - k * sin(a),
          z: 7.14 * sin(a) - k * cos(a),
          radius: 0.75 + 0.2 * rand(),
        });
      }
    }
    for (const [x, z] of [
      [-7, -41],
      [-7, -47],
      [7, -43],
      [7, -49],
      [-42, -7],
      [-46, 7],
      [42, -7],
      [47, 7],
    ]) {
      items.push({
        kind: "tree",
        x,
        z,
        species: x > 0 ? "cypress" : "oak",
        height: 7.4 + rand() * 2,
        radius: 2.14 + rand() * 0.55,
      });
    }
  }
  return items;
}
export function districtGeometry(options) {
  return buildCity(districtPlan(options), options);
}
export const cityViews = [
  {
    name: "街区",
    eye: [24, 35, 32],
    target: [-4, 7, -5],
    orbit: { distance: [27, 65], elevation: [30, 84] },
  },
  {
    name: "俯视",
    eye: [1.5, 51, 6.1],
    target: [0, 0, 0],
    orbit: { distance: [26, 65], elevation: [52, 89] },
  },
  {
    name: "酒店",
    eye: [6.94, 20.34, 7.89],
    target: [-10.4, 9.77, -10.4],
    orbit: { distance: [10, 34], elevation: [16, 79], azimuth: [2, 88] },
  },
  {
    name: "路口",
    eye: [2.2, 10.84, 16.4],
    target: [-4.8, 1.84, -4.8],
    orbit: { distance: [9, 27], elevation: [17, 74], azimuth: [-7, 39] },
  },
];
export const cityLight = {
  noon: { hour: 12.2, turbidity: 2.1, cloud: 0.06 },
  afternoon: { hour: 16.03, turbidity: 2.9, cloud: 0.09 },
  evening: { hour: 17.58, turbidity: 3.4, cloud: 0.08 },
};
const room = [96, 27, 96],
  size = [26, 12, 26],
  extent = [58, 27, 58];

const defaults = { day: 127, latitude: 31, north: 12, autoExposure: false };
const suns = Object.values(cityLight).map(
  (p) => sampleSky({ ...defaults, ...p }).sun,
);
export function createDistrict(options = {}) {
  const environment = { ...defaults, ...cityLight.afternoon };
  const { materials, pbr, urban } = cityMaterials(
    options.urban,
    options.textures,
  );
  const base = new URL("gi/district", import.meta.url).href;
  const baked =
    options.gi === true &&
    options.trees !== false &&
    options.cars !== false &&
    (options.seed ?? 208) === 208;
  if (baked) {
    pbr.radiance = {
      url: base + "-radiance.png",
      position: [0, 5, 0],
      halfSize: [18, 17, 18],
      strength: 0.86,
    };
    pbr.groundOcclusion = { url: base + "-contact.png", span: 64, strength: 1 };
  }
  return {
    geometry: districtGeometry(options),
    traffic:
      options.traffic && options.cars !== false
        ? cityTraffic(options.traffic === true ? {} : options.traffic)
        : undefined,
    materials,
    urban,
    pbr,
    lens: { fov: 41, portraitFov: 57, far: 216 },
    environment,
    look: { contrast: 1.06, saturation: 1.04, film: "coast" },
    lighting: {
      room,
      sun: sampleSky(environment).sun,
      sunPower: 2.43,
      ambient: 0.74,
      exposure: 0.81,
      bloom: 0.112,
      shafts: 0.054,
      fogDensity: 0.00185,
      shadowRadius: 0.67,
      bounceStrength: 0.43,
      irradiance: baked ? daylightField(base, size, extent, suns) : undefined,
    },
  };
}
export function probeScene() {
  const scene = createDistrict();
  const surface = scene.geometry.attributes.surface;
  const slots = pbrAlbedos(scene.pbr.profile);
  for (let i = 0; i < surface.count; i++) {
    const [r, g, b] = slots[surface.getW(i)] ?? [0, 0, 0];
    surface.setXYZ(
      i,
      surface.getX(i) * r,
      surface.getY(i) * g,
      surface.getZ(i) * b,
    );
  }
  return {
    geometry: scene.geometry,
    room,
    sun: scene.lighting.sun,
    size,
    extent,

    sky: [0.18, 0.23, 0.32],
    power: [2.1, 1.84, 1.43],
    samples: 64,
    bounces: 3,
    output: "gi/district",
    daylight: {
      suns,
      power: [1.34, 1.18, 1.03],
      lamps: { 6: [3.1, 1.48, 0.43] },
    },
  };
}
