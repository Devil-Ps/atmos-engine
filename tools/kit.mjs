import { build } from "vite";
import { cp, copyFile } from "node:fs/promises";
const outDir = "web3d-kit";
await build({
  configFile: false,
  publicDir: false,
  build: {
    outDir,
    lib: {
      entry: "src/engine/index.ts",
      formats: ["es"],
      fileName: () => "atmos.js",
    },
  },
});
await cp("public/materials", outDir + "/materials", { recursive: true });
await cp("examples/gallery", outDir, { recursive: true });
await copyFile("public/three-LICENSE.txt", outDir + "/three-LICENSE.txt");
await copyFile("docs/kit.md", outDir + "/README.md");
if (process.argv.includes("--deploy")) {
  await cp(outDir, "dist/gallery", { recursive: true });
}
