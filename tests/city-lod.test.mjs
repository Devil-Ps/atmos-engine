import { test } from "node:test";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { PerspectiveCamera } from "three";
import { createServer } from "vite";

async function openEngine(t) {
  const server = await createServer({
    optimizeDeps: { noDiscovery: true, include: [] },
    configFile: false,
    resolve: { alias: { "./atmos.js": resolve("src/engine/index.ts") } },
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  t.after(() => server.close());
  return server;
}

test("film controls and local light bounds validate before sampling", async (t) => {
  const server = await openEngine(t);
  const { colorGrade } = await server.ssrLoadModule("/src/engine/hdr.ts");
  const { loadLocalLighting } = await server.ssrLoadModule(
    "/src/engine/local-lighting.ts",
  );
  const grade = colorGrade({ film: "coast", filmIntensity: 0.65 });
  assert.equal(grade.uniforms.filmControls.value.x, 0.65);
  assert.ok(grade.uniforms.filmControls.value.y > 0);
  grade.apply({ film: "neutral" });
  assert.equal(grade.uniforms.filmControls.value.y, 0);
  assert.throws(() => grade.apply({ film: "missing" }));
  for (const value of [1.1, -0.01, NaN, "1"])
    assert.throws(() => grade.apply({ filmIntensity: value }));
  const fallback = await loadLocalLighting();
  assert.deepEqual(fallback.defines, {});
  fallback.dispose();
  await assert.rejects(
    loadLocalLighting({
      radiance: { position: [0, 5, 0], halfSize: [15, -1, 15] },
    }),
    /Invalid radiance/,
  );
  await assert.rejects(
    loadLocalLighting({ groundOcclusion: { span: 0 } }),
    /Invalid contact/,
  );
});

test("Palma uses a smaller triangle budget during portrait touch previews", async (t) => {
  const server = await openEngine(t);
  const { cityViews, districtGeometry } = await server.ssrLoadModule(
    "/examples/gallery/district.js",
  );
  const { detailStream } = await server.ssrLoadModule("/src/engine/lod.ts");
  const mesh = districtGeometry();
  t.after(() => mesh.dispose());
  const stream = detailStream(mesh);
  t.after(() => stream.dispose());
  const camera = new PerspectiveCamera(57, 390 / 844, 0.12, 216);
  const counts = [];
  for (const view of cityViews) {
    camera.position.set(...view.eye);
    camera.lookAt(...view.target);
    const measure = (height, budget) => {
      stream.update(camera, height, budget);
      return stream.stats.triangles;
    };
    const main = measure(844, 0.72);
    const drag = measure(Math.round(844 * 0.73), 0.72);
    const eco = measure(Math.round(844 * 0.66), 1);
    assert.ok(
      eco > 0 && eco <= drag && drag <= main && main < stream.stats.total,
    );
    counts.push({ view: view.name, main, drag, eco });
  }
  console.log("Palma, 390 x 844, DPR 1", counts);
  assert.ok(counts.some((row) => row.drag < row.main));
});
