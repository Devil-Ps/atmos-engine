import { build } from "vite";
import { cp, copyFile, readFile, mkdir, writeFile } from "node:fs/promises";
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
for (const file of ["AI.md", "AGENTS.md", "llms.txt", "atmos.json"]) {
  await copyFile(file, outDir + "/" + file);
  if (process.argv.includes("--deploy") && file !== "AGENTS.md")
    await copyFile(file, "dist/" + file);
}
const looks = JSON.parse(await readFile("src/engine/presets.json", "utf8"));
await mkdir(outDir + "/looks", { recursive: true });
for (const [name, patch] of Object.entries(looks)) {
  const profile = {
    version: 1,
    materials: {},
    weather: 1,
    wetness: 1,
    relief: 1,
    roughness: 0,
    ...patch,
  };
  await writeFile(
    outDir + "/looks/" + name + ".json",
    JSON.stringify(profile, null, 2) + "\n",
  );
}
const { environments, defaultEnvironment, pbrDefaults } =
  await import("../web3d-kit/atmos.js");
await mkdir(outDir + "/environments", { recursive: true });
for (const [name, patch] of Object.entries(environments)) {
  await writeFile(
    outDir + "/environments/" + name + ".json",
    JSON.stringify({ ...defaultEnvironment, ...patch }, null, 2) + "\n",
  );
}
await mkdir(outDir + "/pbr", { recursive: true });
for (const [name, material] of Object.entries(pbrDefaults)) {
  await writeFile(
    outDir + "/pbr/" + name + ".json",
    JSON.stringify({ version: 1, name, material }, null, 2) + "\n",
  );
}
await writeFile(
  outDir + "/pbr/library.json",
  JSON.stringify({ version: 1, surfaces: pbrDefaults }, null, 2) + "\n",
);
if (process.argv.includes("--deploy")) {
  await cp(outDir, "dist/gallery", { recursive: true });
}
// Offline production tools are only included in the downloadable kit.
for (const file of [
  "scaffold.mjs",
  "check-city.mjs",
  "bake.cpp",
  "probes.mjs",
  "example-bake.mjs",
  "example-district.mjs",
  "example-daylight.mjs",
  "surface-maps.mjs",
  "urban-map.mjs",
  "canopy-map.mjs",
]) {
  await cp("tools/" + file, outDir + "/tools/" + file);
}
