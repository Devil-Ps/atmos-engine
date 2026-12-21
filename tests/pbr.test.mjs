import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  surfaceNames,
  pbrDefaults,
  pbrAlbedos,
  pbrIds,
  createMaterialLibrary,
  validatePBR,
  validateMaterial,
} from "../web3d-kit/atmos.js";
import { specimens } from "../web3d-kit/specimens.js";
const json = (name) =>
  JSON.parse(readFileSync("web3d-kit/pbr/" + name + ".json", "utf8"));
test("portable PBR assets cover all seven slots in the gallery", () => {
  const pack = validatePBR(json("library"));
  assert.deepEqual(pack.surfaces, pbrDefaults);
  assert.deepEqual(Object.values(pbrIds), [13, 14, 15, 16, 17, 18, 19]);
  const mesh = specimens(),
    a = mesh.attributes.surface,
    ids = new Set();
  for (let i = 0; i < a.count; i++) ids.add(a.getW(i));
  for (const name of surfaceNames) {
    const single = json(name);
    assert.equal(single.name, name);
    assert.equal(single.version, 1);
    assert.deepEqual(validateMaterial(single.material), pack.surfaces[name]);
    assert.ok(ids.has(pbrIds[name]));
  }
  mesh.dispose();
  const data = readFileSync("web3d-kit/materials/surface.webp");
  assert.equal(data.toString("ascii", 8, 16), "WEBPVP8L");
  const size = data.readUInt32LE(21);
  assert.equal((size & 16383) + 1, 384);
  assert.equal(((size >>> 14) & 16383) + 1, 384);
  assert.ok(data.length < 256 * 1024);
});
test("PBR updates preserve uniforms, validate atomically and stay local", () => {
  const a = createMaterialLibrary(),
    b = createMaterialLibrary();
  const before = a.read(),
    slot = a.uniforms.pbrBase.value[2];
  let changes = 0;
  const stop = a.subscribe(() => changes++);
  a.set("carPaint", { roughness: 0.61, color: "#ffffff", ior: 1.5, scale: 4 });
  assert.equal(a.uniforms.pbrBase.value[2], slot);
  assert.deepEqual(slot.toArray(), [1, 1, 1, 0.61]);
  assert.equal(a.uniforms.pbrSurface.value[2].y, 0.25);
  assert.ok(Math.abs(a.uniforms.pbrOptics.value[2].y - 0.04) < 1e-6);
  assert.deepEqual(b.read(), before);
  const invalid = a.read();
  invalid.surfaces.foliage.color = "red";
  assert.throws(() => a.replace(invalid));
  assert.throws(() => a.set("puddle", { roughness: NaN }));
  assert.throws(() => a.set("glass", { ior: 0 }));
  assert.throws(() => a.set("carPaint", { scale: 0 }));
  assert.throws(() => a.replace({ ...before, version: 0 }));
  assert.equal(changes, 1);
  assert.equal(a.read().surfaces.carPaint.roughness, 0.61);
  assert.deepEqual(a.read().surfaces.foliage, before.surfaces.foliage);
  stop();
  a.reset("carPaint");
  assert.deepEqual(a.read(), before);
  assert.equal(changes, 1);
});
test("baked diffuse reflectance follows the versioned material library", () => {
  const profile = json("library");
  profile.surfaces.carPaint.color = "#ffffff";
  profile.surfaces.carPaint.metalness = 0.5;
  const values = pbrAlbedos(profile);
  assert.deepEqual(values[15], [0.5, 0.5, 0.5]);
  assert.ok(values[17][0] < 0.04);
  assert.ok(values[16][2] < 0.22);
  assert.ok(values[18][0] > values[18][2]);
});
