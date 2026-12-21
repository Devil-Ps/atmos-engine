import { createServer } from "vite";
import { execFileSync } from "node:child_process";
import { gzipSync } from "node:zlib";
import { writeFileSync } from "node:fs";
const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { hall } = await server.ssrLoadModule("/src/scene/hall.ts");
  const geometry = hall().toNonIndexed();
  const field = execFileSync("./tools/contact", {
    input: Buffer.from(geometry.attributes.position.array.buffer),
    maxBuffer: 4 * 1024 * 1024,
  });
  if (field.length !== 128 * 64 * 256)
    throw Error("Unexpected visibility field dimensions");
  const payload = gzipSync(field, { level: 9 });
  writeFileSync("public/midi.visibility", payload);
  console.log(
    geometry.attributes.position.count / 3,
    "triangles,",
    payload.length,
    "bytes of cached visibility",
  );
  geometry.dispose();
} finally {
  await server.close();
}
