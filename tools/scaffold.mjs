// Node built-ins only. Works from both the repository and the unzipped kit.
import { existsSync } from "node:fs";
import { access, copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const kit = existsSync(resolve(root, "atmos.js"))
  ? root
  : resolve(root, "web3d-kit");
const manifest = JSON.parse(
  await readFile(resolve(root, "atmos.json"), "utf8"),
);
const [name, dir] = process.argv.slice(2);
if (!dir || !Object.hasOwn(manifest.templates, name)) {
  console.error(
    "Usage: node tools/scaffold.mjs <" +
      Object.keys(manifest.templates).join("|") +
      "> <new-directory>",
  );
  process.exitCode = 1;
} else {
  const entry = manifest.templates[name];
  const files = [...manifest.sharedFiles, ...entry.files];
  if (!existsSync(resolve(kit, "atmos.js")))
    throw Error("Run npm run build:kit from the repository root first.");
  const out = resolve(dir);
  const tasks = files.map((file) => {
    if (
      !/^[a-zA-Z0-9_.\/-]+$/.test(file) ||
      file.startsWith("/") ||
      file.split("/").includes("..")
    )
      throw Error("Invalid template path");
    return [
      resolve(kit, file),
      resolve(out, file === entry.page ? "index.html" : file),
    ];
  });
  for (const [source] of tasks) await access(source);
  await mkdir(dirname(out), { recursive: true });
  // Refuse existing directories, including empty ones, to avoid overwriting user files.
  await mkdir(out);
  for (const [source, target] of tasks) {
    await mkdir(dirname(target), { recursive: true });
    await copyFile(source, target);
  }
  console.log(
    JSON.stringify({
      template: name,
      root: out,
      entry: "index.html",
      edit: entry.edit === entry.page ? "index.html" : entry.edit,
      files: tasks.length,
    }),
  );
}
