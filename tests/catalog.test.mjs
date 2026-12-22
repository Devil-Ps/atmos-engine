import { PerspectiveCamera } from "three";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  readFileSync,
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
