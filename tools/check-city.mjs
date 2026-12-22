// Run from the kit or a built checkout. No DOM, GPU, third-party dependencies
// or output files. Only load the engine from this installation.
import { existsSync, readFileSync } from "node:fs";
const root = new URL("../", import.meta.url);
const kit = existsSync(new URL("atmos.js", root))
  ? root
  : new URL("web3d-kit/", root);

async function inspect(plan) {
  const { createTrafficController } = await import(new URL("atmos.js", kit));
  const { createCityScene } = await import(new URL("city-scene.js", kit));
  const { scene, views, quality } = createCityScene(plan);
  const items =
    plan.items ??
    (await import(new URL("district.js", kit))).districtPlan(plan);
  const weights = scene.urban.settings;
  const mesh = scene.geometry;
  const triangles = mesh.index.count / 3;
  mesh.dispose();
  const warnings = [];
  let vehicles = 0,
    vehicleTriangles = 0;
  if (scene.traffic) {
    const config = scene.traffic;
    const controller = createTrafficController(config);
    vehicles = controller.count;
    vehicleTriangles = (vehicles * config.geometry.index.count) / 3;
    config.geometry.dispose();
    if (
      config.signals &&
      !items.some(
        (item) =>
          item.kind === "intersection" &&
          !item.rotation &&
          !item.x &&
          !item.y &&
          !item.z,
      )
    )
      warnings.push(
        "Default lanes need an unrotated intersection at the origin. Set traffic.lanes for other layouts.",
      );
    // Distance from each parked car centre to the finite lane segment.
    for (const [i, item] of items.entries()) {
      if (item.kind !== "vehicle") continue;
      const { x = 0, z = 0 } = item;
      for (const [
        j,
        {
          from: [ax, az],
          to: [bx, bz],
        },
      ] of config.lanes.entries()) {
        const dx = bx - ax,
          dz = bz - az;
        const t = Math.min(
          1,
          Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)),
        );
        if (Math.hypot(x - ax - t * dx, z - az - t * dz) < 2.1)
          warnings.push(
            "Parked items[" +
              i +
              "] is near traffic.lanes[" +
              j +
              "]. Check clearance.",
          );
      }
    }
  }
  return {
    ok: true,
    items: items.length,
    views: views.map((v) => v.name),
    weather: scene.weather.preset,
    quality,
    textures: plan.textures ?? "auto",
    bakedGI: !!scene.lighting.irradiance,
    triangles,
    vehicles,
    vehicleTriangles,
    urban: weights,
    warnings,
  };
}
try {
  const file = process.argv[2] ?? new URL("blocks.json", kit);
  console.log(
    JSON.stringify(await inspect(JSON.parse(readFileSync(file, "utf8")))),
  );
} catch (err) {
  console.log(JSON.stringify({ ok: false, error: err.message }));
  process.exitCode = 1;
}
