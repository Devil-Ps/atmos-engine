import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "vite";
import { Vector3, PerspectiveCamera, SphereGeometry } from "three";

test("orbital limits, focus, damping, reset and mobile pinch", async (t) => {
  const server = await createServer({
    optimizeDeps: { noDiscovery: true, include: [] },
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  t.after(() => server.close());
  const { OrbitRig, navigation } = await server.ssrLoadModule(
    "/src/engine/index.ts",
  );
  const camera = new PerspectiveCamera(60, 1, 0.05, 300);
  const target = new Vector3(0, 1, 0);
  const rig = new OrbitRig([0, 5, 5], target.toArray(), {
    distance: [2, 12],
    elevation: [10, 80],
    bounds: { min: [-6, 0, -6], max: [6, 7, 6] },
  });
  rig.step(camera, 0, true);
  rig.rotate(0.84, 1.6);
  rig.zoom(4);
  for (let i = 0; i < 90; i++) {
    rig.step(camera, 1 / 60);
    const p = camera.position;
    assert.ok(p.y <= 7.000001 && p.y > 1);
    assert.ok(
      camera
        .getWorldDirection(new Vector3())
        .dot(target.clone().sub(p).normalize()) > 0.999999,
    );
  }
  assert.equal(rig.step(camera, 0.016), false);
  rig.reset();
  rig.step(camera, 0, true);
  assert.ok(camera.position.distanceTo(new Vector3(0, 5, 5)) < 1e-6);
  const win = new EventTarget();
  win.matchMedia = () => ({ matches: true });
  globalThis.window = win;
  t.after(() => {
    delete globalThis.window;
  });
  const canvas = Object.assign(new EventTarget(), {
    clientHeight: 500,
    clientWidth: 400,
    setPointerCapture() {},
  });
  const nav = navigation(
    camera,
    canvas,
    [{ name: "orbit", eye: [0, 5, 5], target: [0, 1, 0], orbit: {} }],
    () => false,
  );
  const send = (type, id, x) =>
    canvas.dispatchEvent(
      Object.assign(new Event(type), {
        pointerId: id,
        clientX: x,
        clientY: 120,
      }),
    );
  send("pointerdown", 1, 100);
  send("pointerdown", 2, 200);
  send("pointermove", 2, 300);
  nav.step(0.02);
  assert.ok(
    Math.abs(camera.position.distanceTo(target) - Math.sqrt(41) * 0.5) < 1e-5,
  );
  send("pointercancel", 2, 300);
  send("pointermove", 1, 160);
  nav.step(0.02);
  assert.ok(Math.abs(camera.position.x) > 0.1);
  nav.dispose();
});

test("LOD is reversible, keeps source indices, and only uploads on a transition", async (t) => {
  const server = await createServer({
    optimizeDeps: { noDiscovery: true, include: [] },
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  t.after(() => server.close());
  const { Batch } = await server.ssrLoadModule("/src/engine/batch.ts");
  const { detailStream } = await server.ssrLoadModule("/src/engine/lod.ts");
  const batch = new Batch();
  batch.add(new SphereGeometry(1, 48, 32), [0, 0, 0], "#eadfce");
  batch.box([0, 0, 6], [1, 1, 1], "#ffffff");
  const source = batch.finish(),
    base = source.index.array.slice();
  const stream = detailStream(source);
  const c = new PerspectiveCamera(64, 1, 0.05, 500);
  c.position.z = 3;
  stream.update(c, 1000);
  assert.equal(stream.stats.culled, 1);
  const close = stream.stats.triangles;
  c.position.z = 90;
  stream.update(c, 1000);
  assert.ok(stream.stats.triangles < close / 2 && stream.stats.coarse > 0);
  const revision = stream.geometry.index.version;
  assert.equal(stream.update(c, 1000), false);
  assert.equal(stream.geometry.index.version, revision);
  c.position.z = 3;
  stream.update(c, 1000);
  assert.equal(stream.stats.triangles, close);
  stream.update(c, 1000, 0.72, false);
  assert.deepEqual(stream.geometry.index.array, base);
  assert.deepEqual(source.index.array, base);
  stream.dispose();
  source.dispose();
});

test("directional probes match the grid and retain variation on each axis", () => {
  const data = readFileSync("public/midi.dir");
  assert.equal(data.length, 19 * 10 * 37 * 4);
  for (let i = 0; i < 3; i++) {
    const c = data.filter((_, j) => j % 4 === i);
    assert.ok(Math.max(...c) > 150 && Math.min(...c) < 110);
  }
});

test("the downloadable looks import as complete versioned art profiles", async () => {
  const { presets, validateProfile } = await import("../web3d-kit/atmos.js");
  assert.equal(Object.keys(presets).length, 4);
  for (const [name, patch] of Object.entries(presets)) {
    const file = JSON.parse(
      readFileSync("web3d-kit/looks/" + name + ".json", "utf8"),
    );
    assert.deepEqual(validateProfile(file), file);
    for (const [key, expected] of Object.entries(patch))
      assert.equal(file[key], expected);
    assert.throws(() => validateProfile({ ...file, ev: NaN }));
    assert.throws(() =>
      validateProfile({
        ...file,
        materials: { tile: { tint: "#zzzzzz", roughness: 0 } },
      }),
    );
  }
});
