import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "vite";
import {
  createEnvironment,
  defaultEnvironment,
  sampleSky,
  environments,
  validateEnvironment,
  daylightField,
} from "../web3d-kit/atmos.js";

test("solar coordinates, polar night and spectral extinction", () => {
  const noon = sampleSky({ latitude: 0, hour: 12, day: 81 });
  assert.ok(Math.abs(noon.elevation - 90) < 0.0001);
  assert.ok(sampleSky({ hour: 6 }).sun[0] > 0.999);
  assert.ok(sampleSky({ hour: 18, north: 90 }).sun[2] > 0.999);
  const winter = sampleSky({ hour: 12, latitude: 89, day: 355 });
  assert.deepEqual(winter.solar, [0, 0, 0]);
  const sunset = sampleSky(environments.sunset);
  assert.ok(sunset.solar[0] > sunset.solar[2] * 3);
  const noonMoon = sampleSky({ hour: 12, day: 81 });
  const nightMoon = sampleSky({ ...environments.night, day: 81 });
  assert.ok(nightMoon.lunar[2] > noonMoon.lunar[2]);
  assert.ok(Math.abs(Math.hypot(...nightMoon.moon) - 1) < 1e-8);
  assert.ok([...nightMoon.lunar].every((v) => Number.isFinite(v) && v >= 0));
  assert.ok(sampleSky({ hour: 12, cloud: 1 }).solar[0] < noon.solar[0] * 0.1);
  for (const hour of [0, 5.9, 6, 12, 18, 23, 24]) {
    const sky = sampleSky({ hour });
    assert.ok(Math.abs(Math.hypot(...sky.sun) - 1) < 1e-8);
    assert.ok(
      [...sky.solar, ...sky.sky].every((v) => Number.isFinite(v) && v >= 0),
    );
  }
});

test("standalone environment presets, finite time steps and midnight wrap", () => {
  for (const [name, data] of Object.entries(environments)) {
    const profile = JSON.parse(
      readFileSync("web3d-kit/environments/" + name + ".json", "utf8"),
    );
    assert.deepEqual(validateEnvironment(profile), {
      ...defaultEnvironment,
      ...data,
    });
  }
  const cycle = createEnvironment({ hour: 23.75 });
  let changes = 0;
  const off = cycle.subscribe(() => changes++);
  cycle.play(1);
  assert.equal(cycle.advance(0.05, 5), false);
  assert.equal(cycle.advance(0.45, 5), true);
  assert.equal(cycle.read().hour, 0.25);
  cycle.pause();
  off();
  assert.equal(changes, 3);
  cycle.advance(7);
  assert.equal(cycle.read().hour, 0.25);
  for (const patch of [
    { minEV: 2, maxEV: 1 },
    { hour: Infinity },
    { version: 2 },
    { day: 1.5 },
    { cloud: 2 },
    { autoExposure: "on" },
  ])
    assert.throws(() => cycle.set(patch));
  assert.equal(cycle.read().hour, 0.25);
  cycle.reset();
  assert.equal(cycle.read().hour, 23.75);
  assert.equal(changes, 3);
});

test("daylight GI preserves energy, directional moments and distinct light bases", async (t) => {
  const server = await createServer({
    optimizeDeps: { noDiscovery: true, include: [] },
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  t.after(() => server.close());
  const { mixTransport, sunWeights } = await server.ssrLoadModule(
    "/src/engine/transport.ts",
  );
  const layer = (value, x) => ({
    color: Uint8Array.of(value, value, value, 255),
    moment: Uint8Array.of(x, 128, 128, 255),
  });
  const out = layer(0, 0);
  mixTransport(
    [layer(100, 255), layer(0, 0)],
    [
      [1, 1, 1],
      [1, 1, 1],
    ],
    out,
  );
  assert.equal(out.moment[0], 255);
  mixTransport(
    [layer(200, 255), layer(200, 0)],
    [
      [1, 1, 1],
      [1, 1, 1],
    ],
    out,
  );
  assert.equal(out.moment[0], 128);
  assert.equal(out.color[0], 255);
  const suns = [
    [1, 0, 0],
    [0, 1, 0],
    [-1, 0, 0],
  ];
  assert.ok(sunWeights(suns[2], suns)[2] > 0.999);
  for (const [base, grid] of [
    ["public/midi", [19, 10, 37]],
    ["web3d-kit/gi/terrace", [13, 5, 13]],
  ]) {
    const hall = base === "public/midi";
    const field = daylightField(
      base,
      grid,
      [10, 6, 10],
      hall ? suns.slice(0, 2) : suns,
      hall ? [suns[2]] : [],
    );
    if (hall)
      assert.ok(
        sunWeights(suns[2], [
          ...field.daylight.suns.map((s) => s.sun),
          ...field.daylight.occluded,
        ])[0] < 1e-6,
      );
    const energies = [];
    for (const pair of [field, field.daylight.lamps, ...field.daylight.suns]) {
      const data = readFileSync(pair.url);
      assert.equal(data.length, 4 * grid.reduce((a, b) => a * b));
      assert.equal(data.length, readFileSync(pair.direction).length);
      const energy = data.reduce((s, v, i) => (i % 4 === 3 ? s : s + v), 0);
      assert.ok(energy > 0, pair.url);
      energies.push(energy);
    }
    assert.equal(new Set(energies).size, hall ? 4 : 5);
  }
});
