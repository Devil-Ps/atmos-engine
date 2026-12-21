import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

export function bakeProbes(scene, executable = "./tools/bake") {
  const {
    geometry,
    room,
    sun,
    size,
    extent,
    samples = 128,
    bounces = 3,
    power = [3.9, 2.94, 1.8],
    sky = [0.68, 0.85, 1],
    emitters = {},
    windows = [5, 16],
    albedos = {},
    output,
  } = scene;
  if (
    size.length !== 3 ||
    !size.every((n) => Number.isInteger(n) && n > 0 && n <= 256) ||
    size.reduce((a, b) => a * b) > 1e6 ||
    !Number.isInteger(samples) ||
    samples < 1 ||
    !Number.isInteger(bounces) ||
    bounces < 1 ||
    bounces > 12 ||
    ![room, sun, extent, power, sky].every(
      (v) => v.length === 3 && v.every(Number.isFinite),
    )
  )
    throw Error("Invalid probe grid or light parameters");
  const mesh = geometry.index ? geometry.toNonIndexed() : geometry;
  const { position, surface } = mesh.attributes;
  if (
    !position ||
    !surface ||
    position.count % 3 ||
    position.count !== surface.count
  )
    throw Error(
      "A triangle mesh with Batch position and surface attributes is required",
    );
  if (
    room.some((x) => x <= 0) ||
    extent.some((x) => x <= 0) ||
    sun.every((x) => x === 0)
  )
    throw Error("Invalid room, field or sun");
  const packed = new Float32Array((position.count / 3) * 16);
  for (let i = 0, j = 0; i < position.count; i += 3, j += 16) {
    const k = surface.getW(i);
    packed.set(position.array.subarray(i * 3, i * 3 + 9), j);
    packed.set(albedos[k] ?? surface.array.subarray(i * 4, i * 4 + 3), j + 9);
    packed.set(emitters[k] ?? [0, 0, 0], j + 12);
    packed[j + 15] = Number(windows.includes(k));
  }
  const bytes = size.reduce((a, b) => a * b) * 4;
  const data = execFileSync(
    executable,
    [
      ...size,
      samples,
      bounces,
      0,
      room[1] / 2,
      0,
      ...extent,
      ...sun,
      ...power,
      ...sky,
    ].map(String),
    { input: packed, maxBuffer: bytes * 2 + 1024 },
  );
  if (data.length !== bytes * 2) throw Error("Invalid probe data");
  writeFileSync(output + ".rgb", data.subarray(0, bytes));
  writeFileSync(output + ".dir", data.subarray(bytes));
  console.log(
    output,
    position.count / 3,
    "triangles",
    size.join("×"),
    "probes",
    samples,
    "paths/probe",
    data.length,
    "bytes",
  );
}

// Independent linear light transport bases. Unlit emissive surfaces still
// terminate paths (tiny values round to zero in the RGBA8 output).
export function bakeDaylight(scene, executable) {
  const { daylight, output, emitters = {} } = scene;
  const off = [0, 0, 0];
  const dark = Object.fromEntries(
    Object.keys({ ...emitters, ...daylight.lamps }).map((id) => [
      id,
      [1e-12, 0, 0],
    ]),
  );
  const bake = (suffix, overrides) =>
    bakeProbes(
      {
        ...scene,
        power: off,
        sky: off,
        emitters: dark,
        ...overrides,
        output: output + suffix,
      },
      executable,
    );
  bake("", { sky: scene.sky, emitters: { ...dark, ...emitters } });
  bake("-lamps", { emitters: { ...dark, ...daylight.lamps } });
  for (const [index, sun] of daylight.suns.entries())
    bake("-sun" + index, { sun, power: daylight.power ?? [3.9, 2.94, 1.8] });
}
