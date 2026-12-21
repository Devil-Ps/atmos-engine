import { createServer } from "vite";
import { bakeProbes } from "./probes.mjs";

const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { probeScene } = await server.ssrLoadModule(
    process.argv[2] ?? "/src/scene/hall.ts",
  );
  bakeProbes(await probeScene());
} finally {
  await server.close();
}
