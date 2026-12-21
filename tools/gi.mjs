import { createServer } from "vite";
import { bakeProbes, bakeDaylight } from "./probes.mjs";

const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { probeScene } = await server.ssrLoadModule(
    process.argv[2] ?? "/src/scene/hall.ts",
  );
  const scene = await probeScene();
  (scene.daylight ? bakeDaylight : bakeProbes)(scene);
} finally {
  await server.close();
}
