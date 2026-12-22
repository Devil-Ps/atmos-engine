import { PerspectiveCamera } from "three";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  readFileSync,
  writeFileSync,
  existsSync,
  mkdtempSync,
  rmSync,
  readdirSync,
  statSync,
} from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { resolve } from "node:path";
import * as district from "../web3d-kit/district.js";
import * as engine from "../web3d-kit/atmos.js";
import {
  createDistrict,
  districtGeometry,
  cityViews,
  cityLight,
} from "../web3d-kit/district.js";
const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const manifest = json("atmos.json");
const kit = "web3d-kit/";
test("AI entry points and template files agree with the exported renderer", (t) => {
  const tmp = mkdtempSync(resolve("web3d-kit-test-"));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  assert.equal(manifest.engineVersion, json("package.json").version);
  assert.deepEqual(manifest.pbrIds, engine.pbrIds);
  for (const key of manifest.symbols) assert.ok(key in engine, key);
  for (const file of ["AI.md", "llms.txt", "AGENTS.md", "atmos.json"])
    assert.deepEqual(readFileSync(file), readFileSync(kit + file));
  for (const file of Object.values(manifest.profiles))
    assert.equal(json(kit + file).version, 1);
  for (const [name, entry] of Object.entries(manifest.templates)) {
    const path = resolve(tmp, name);
    assert.ok(existsSync(manifest.sourceRoot + entry.edit));
    const args = [kit + "tools/scaffold.mjs", name, path];
    const report = JSON.parse(
      execFileSync(process.execPath, args, { encoding: "utf8" }),
    );
    assert.ok(existsSync(resolve(path, report.edit)));
    assert.equal(
      report.files,
      entry.files.length + manifest.sharedFiles.length,
    );
    for (const f of [...manifest.sharedFiles, ...entry.files]) {
      const target = resolve(path, f === entry.page ? "index.html" : f);
      assert.deepEqual(readFileSync(kit + f), readFileSync(target));
    }
    assert.notEqual(spawnSync(process.execPath, args).status, 0);
  }
  assert.notEqual(
    spawnSync(process.execPath, [
      "tools/scaffold.mjs",
      "unknown",
      tmp + "/unknown",
    ]).status,
    0,
  );
  assert.ok(!readdirSync(tmp).includes("unknown"));
});
test("city has deterministic optional geometry, valid cameras and matching GI", () => {
  const city = createDistrict({ gi: true });
  const config = manifest.templates.city;
  for (const name of config.module.exports) assert.ok(name in district);
  assert.deepEqual(
    cityViews.map((v) => v.name),
    config.views,
  );
  assert.deepEqual(Object.keys(cityLight), config.query.sky);
  for (const view of cityViews)
    assert.doesNotThrow(
      () => new engine.OrbitRig(view.eye, view.target, view.orbit),
    );
  const gi = city.lighting.irradiance;
  for (const path of [gi.url, gi.direction]) {
    const asset = new URL(path);
    assert.equal(
      statSync(asset).size,
      gi.size.reduce((a, b) => a * b, 4),
    );
    assert.ok(new Set(readFileSync(asset)).size > 24);
  }
  const mesh = city.geometry,
    a = mesh.attributes.surface;
  assert.ok(mesh.index.count / 3 < 100000);
  const kinds = new Set();
  for (let i = 0; i < a.count; i++) kinds.add(a.getW(i));
  assert.ok(
    kinds.has(engine.pbrIds.carPaint) && kinds.has(engine.pbrIds.foliage),
  );
  for (const [name, id] of [
    ["trees", engine.pbrIds.foliage],
    ["cars", engine.pbrIds.carPaint],
  ]) {
    const small = districtGeometry({ [name]: false });
    const data = small.attributes.surface;
    for (let i = 0; i < data.count; i++)
      if (data.getW(i) === id) assert.fail("unexpected " + name);
    assert.ok(small.index.count < mesh.index.count);
    small.dispose();
  }
  const same = districtGeometry({ seed: 208 });
  assert.deepEqual(
    mesh.attributes.position.array,
    same.attributes.position.array,
  );
  same.dispose();
  mesh.dispose();
});
test("packed city chunks reject invalid layout and bounds before merging", () => {
  const g = new engine.PlaneGeometry();
  assert.throws(() => new engine.Batch().addPacked(g));
  g.setAttribute(
    "surface",
    new engine.Float32BufferAttribute(new Float32Array(16), 4),
  );
  g.index.setX(0, 12);
  assert.throws(() => new engine.Batch().addPacked(g));
  g.dispose();
});
test("bounded close-up azimuth clamps at both ends and resets", () => {
  const rig = new engine.OrbitRig([0, 2, 4], [0, 0, 0], {
    azimuth: [-12, 31],
    damping: 0,
  });
  const camera = new PerspectiveCamera();
  for (const [angle, target] of [
    [10, -12],
    [-10, 31],
    [0, 0],
  ]) {
    if (angle) rig.rotate(angle, 0);
    else rig.reset();
    rig.step(camera, 0.016, true);
    assert.ok(
      Math.abs(
        (Math.atan2(camera.position.x, camera.position.z) * 180) / Math.PI -
          target,
      ) < 1e-5,
    );
  }
  assert.throws(
    () => new engine.OrbitRig([1, 1, 1], [0, 0, 0], { azimuth: [50, 10] }),
  );
});

import * as assets from "../web3d-kit/city-assets.js";
test("JSON city resources match the catalog and transform around local origins", () => {
  const spec = manifest.cityAssets;
  for (const key of spec.exports) assert.equal(typeof assets[key], "function");
  const { items, seed } = json(kit + spec.input);
  const a = assets.buildCity(items, { seed });
  const b = assets.createCityAssets({ seed });
  for (const item of items) b.add(item);
  const merged = b.finish();
  assert.deepEqual(
    a.attributes.position.array,
    merged.attributes.position.array,
  );
  assert.throws(() => b.add({ kind: "road" }));
  assert.throws(() => b.finish());
  a.dispose();
  merged.dispose();
  for (const kind of Object.keys(spec.kinds)) {
    const g = assets.buildCity([{ kind }]);
    assert.ok(g.index.count > 0);
    g.computeBoundingSphere();
    assert.ok(Number.isFinite(g.boundingSphere.radius));
    g.dispose();
  }
  const road = assets.buildCity([
    { kind: "road", width: 10, length: 40, x: 3, y: 7, z: -2, rotation: 90 },
  ]);
  road.computeBoundingBox();
  assert.equal(road.boundingBox.min.x, -17);
  assert.equal(road.boundingBox.max.x, 23);
  assert.ok(Math.abs(road.boundingBox.max.z - 4.98) < 1e-4);
  assert.equal(road.boundingBox.min.y, 7);
  road.dispose();
  for (const item of [
    { kind: "car" },
    { kind: "vehicle", model: "van" },
    { kind: "building", floors: 2.4 },
    { kind: "road", width: 45 },
    { kind: "palm", rotation: NaN },
    { kind: "tree", height: -4 },
    { kind: "vehicle", color: "red" },
  ])
    assert.throws(() => assets.buildCity([item]));
});
test("city lighting layers, local maps and film presets ship with matching geometry", () => {
  const city = createDistrict({ gi: true });
  assert.deepEqual(
    Object.keys(engine.filmLooks),
    manifest.templates.city.query.film,
  );
  for (const file of manifest.templates.city.files.filter((x) =>
    /\.(dir|rgb)$/.test(x),
  ))
    assert.equal(statSync(kit + file).size, 32448);
  for (const [map, w, h] of [
    [city.pbr.radiance, 384, 192],
    [city.pbr.groundOcclusion, 512, 512],
  ]) {
    const data = readFileSync(new URL(map.url));
    assert.equal(data.readUInt32BE(16), w);
    assert.equal(data.readUInt32BE(20), h);
  }
  city.geometry.dispose();
  for (const overrides of [
    { gi: false },
    { trees: false },
    { cars: false },
    { seed: 9 },
  ]) {
    const custom = createDistrict({ gi: true, ...overrides });
    assert.equal(custom.lighting.irradiance, undefined);
    assert.equal(custom.pbr.radiance, undefined);
    assert.equal(custom.pbr.groundOcclusion, undefined);
    custom.geometry.dispose();
  }
});

test("exported baker can regenerate a small daylight field and both local maps", async (t) => {
  if (spawnSync("g++", ["--version"]).status !== 0)
    return t.skip("requires g++");
  const dir = mkdtempSync(resolve("web3d-kit-test-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const binary = resolve(dir, "bake"),
    output = resolve(dir, "mini");
  execFileSync("g++", [
    "-O2",
    "-std=c++17",
    kit + "tools/bake.cpp",
    "-o",
    binary,
  ]);
  const { bakeDaylight, bakeLocalLighting } =
    await import("../web3d-kit/tools/probes.mjs");
  const sun = [0, 1, 0];
  const scene = {
    geometry: assets.buildCity([{ kind: "road" }, { kind: "vehicle" }]),
    output,
    room: [10, 6, 10],
    size: [2, 2, 2],
    extent: [10, 6, 10],
    sun,
    power: [1, 1, 1],
    sky: [0.3, 0.4, 0.5],
    samples: 8,
    daylight: { suns: [sun], lamps: { 6: [1, 1, 1] } },
  };
  bakeDaylight(scene, binary);
  bakeLocalLighting(scene, { span: 10 }, binary);
  for (const name of ["", "-sun0", "-lamps"])
    for (const ext of [".dir", ".rgb"])
      assert.equal(statSync(output + name + ext).size, 32);
  for (const name of ["radiance", "contact"])
    assert.ok(statSync(output + "-" + name + ".png").size > 500);
  scene.geometry.dispose();
});

test("urban atlas, controllers and pane tags agree with the portable manifest", () => {
  const lib = manifest.cityAssets;
  assert.deepEqual(lib.urban.defaults, engine.urbanDefaults);
  const ctrl = engine.createUrbanController();
  let updates = 0;
  const stop = ctrl.subscribe(() => updates++);
  ctrl.set({ haze: 0.26, grime: 0 });
  const before = ctrl.read();
  for (const patch of [
    { haze: 2, grime: 1 },
    { interiors: NaN },
    { weather: 0 },
    { aging: -1 },
  ])
    assert.throws(() => ctrl.set(patch));
  assert.deepEqual(ctrl.read(), before);
  assert.equal(updates, 1);
  stop();
  ctrl.reset();
  assert.deepEqual(ctrl.read(), lib.urban.defaults);
  const map = readFileSync(kit + lib.urban.asset);
  assert.equal(map.readUInt32BE(16), 384);
  assert.ok(map.length < 225000);
  const g = assets.buildCity([{ kind: "building", rotation: 37 }]);
  const { uv, surface } = g.attributes;
  let panes = 0;
  for (let i = 0; i < uv.count; i++)
    if (uv.getX(i) >= 2) {
      panes++;
      assert.equal(surface.getW(i), engine.pbrIds.metal);
    }
  assert.ok(panes > 32);
  g.dispose();
});
test("traffic path phase, pause, variable speed, custom lanes and separation", () => {
  const traffic = assets.cityTraffic();
  const fleet = engine.createTrafficController(traffic);
  assert.equal(fleet.count, 12);
  assert.equal(fleet.pose(0).z, 0);
  fleet.advance(1);
  assert.equal(fleet.pose(0).z, 8.5);
  fleet.pause();
  fleet.advance(3);
  assert.equal(fleet.seconds, 1);
  fleet.setSpeed(2);
  fleet.play();
  fleet.advance(0.5);
  assert.equal(fleet.seconds, 2);
  fleet.seek(-1);
  assert.equal(fleet.seconds, 15);
  assert.throws(() => fleet.setSpeed(0));
  assert.throws(() => fleet.seek(NaN));
  for (let frame = 0; frame < 480; frame++) {
    fleet.seek(frame / 30);
    const boxes = Array.from({ length: fleet.count }, (_, i) => {
      const { x, z, angle } = fleet.pose(i);
      const horizontal = Math.abs(Math.sin(angle)) > 0.5;
      return { x, z, w: horizontal ? 2.2 : 1.08, d: horizontal ? 1.08 : 2.2 };
    });
    for (const [i, a] of boxes.entries())
      for (const b of boxes.slice(i + 1))
        assert.ok(
          Math.abs(a.x - b.x) > a.w + b.w || Math.abs(a.z - b.z) > a.d + b.d,
        );
  }
  traffic.geometry.dispose();
  const custom = assets.cityTraffic(manifest.cityAssets.traffic.example);
  assert.equal(custom.signals, false);
  assert.equal(engine.createTrafficController(custom).count, 2);
  custom.geometry.dispose();
  assert.throws(() => engine.createTrafficController({ lanes: [], period: 1 }));
  const scene = createDistrict({ traffic: true, cars: false });
  assert.equal(scene.traffic, undefined);
  scene.geometry.dispose();
});

test("offline city check reports costs, lane conflicts and the invalid item index", (t) => {
  const tmp = mkdtempSync(resolve("web3d-kit-test-"));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  const run = (...args) =>
    spawnSync(process.execPath, [kit + "tools/check-city.mjs", ...args], {
      encoding: "utf8",
    });
  const demo = JSON.parse(run().stdout);
  assert.ok(
    demo.ok &&
      demo.vehicles === 12 &&
      demo.vehicleTriangles > 0 &&
      demo.triangles > 0,
  );
  assert.deepEqual(demo.warnings, []);
  const file = resolve(tmp, "blocks.json");
  const sample = {
    items: [{ kind: "road" }, { kind: "vehicle", x: -1.8 }],
    traffic: manifest.cityAssets.traffic.example,
  };
  writeFileSync(file, JSON.stringify(sample));
  assert.equal(JSON.parse(run(file).stdout).warnings.length, 1);
  sample.items[1].kind = "unrecognized";
  writeFileSync(file, JSON.stringify(sample));
  const error = run(file);
  assert.equal(error.status, 1);
  assert.match(JSON.parse(error.stdout).error, /items\[1\]/);
});

import * as scenes from "../web3d-kit/city-scene.js";
test("v1 scene plans select camera, material, GI and reflection resources in isolation", () => {
  for (const name of manifest.cityScene.exports)
    assert.equal(typeof scenes[name], "function");
  const plan = json(kit + "blocks.json");
  const views = [
    { name: "street", eye: [2, 1.7, 6], target: [0, 1.5, 0], orbit: {} },
  ];
  const a = scenes.createCityScene({
    ...plan,
    views,
    textures: "hd",
    weather: "rain",
  });
  const b = scenes.createCityScene({
    ...plan,
    quality: "eco",
    traffic: false,
    reflections: false,
    screenLight: false,
  });
  assert.deepEqual(a.views, views);
  assert.ok(a.scene.pbr.map.endsWith("surface-hd.webp"));
  assert.ok(b.scene.pbr.map.endsWith("/surface.webp"));
  assert.equal(b.scene.traffic, undefined);
  const tile = readFileSync(new URL(a.scene.urban.canopy));
  assert.equal(tile.readUInt32BE(16), 256);
  assert.equal(tile.readUInt32BE(20), 256);
  assert.ok(tile.length < 100000);
  assert.equal(b.scene.screenLight, undefined);
  assert.equal(b.scene.pbr.reflection, undefined);
  assert.equal(a.scene.weather.preset, "rain");
  assert.equal(a.scene.pbr.reflection.level, 0);
  assert.equal(a.scene.lighting.irradiance, undefined);
  const c = scenes.createCityScene({ preset: "palma", traffic: false });
  assert.ok(c.scene.lighting.irradiance);
  for (const { scene } of [a, b, c]) {
    scene.geometry.dispose();
    scene.traffic?.geometry.dispose();
  }
  for (const patch of [
    { version: 2 },
    { views: [] },
    { views: null },
    { urban: "bad" },
    { views: [{ ...views[0], orbit: { damping: -1 } }] },
    { views: [{ ...views[0], eye: [1, NaN, 0] }] },
    { preset: "palma" },
    { weather: "hail" },
    { textures: "8k" },
    { screenLight: { radius: 0 } },
    { screenLight: { bounce: 2 } },
    { quality: "tiny" },
    { gi: true },
    { items: [{ kind: "building", finish: "bad" }] },
    { items: [{ kind: "tree", species: "bad" }] },
  ])
    assert.throws(() => scenes.createCityScene({ ...plan, ...patch }));
});
test("weather interpolates, retargets continuously and respects reduced motion", () => {
  const w = engine.createWeatherController({ preset: "clear" });
  assert.deepEqual(
    Object.keys(engine.weatherPresets),
    manifest.templates.city.query.weather,
  );
  let calls = 0;
  const stop = w.subscribe(() => calls++);
  w.set("rain", 2);
  w.advance(1);
  assert.equal(w.read().rain, 0.5);
  assert.ok(w.raining && w.transitioning);
  const previous = w.read();
  w.set("afterRain", 1);
  assert.deepEqual(w.read(), previous);
  w.advance(5);
  assert.deepEqual(w.read(), engine.weatherPresets.afterRain);
  assert.ok(!w.transitioning && !w.raining);
  assert.equal(calls, 4);
  stop();
  w.setAnimated(false);
  w.set("rain");
  assert.ok(!w.raining && !w.transitioning);
  assert.deepEqual(w.read(), engine.weatherPresets.rain);
  assert.equal(calls, 4);
  assert.throws(() => w.set("rain", -1));
  assert.throws(() => w.set("snow"));
});
