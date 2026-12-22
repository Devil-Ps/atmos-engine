import { deflateSync, crc32 } from "node:zlib";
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
  if (
    room.some((x) => x <= 0) ||
    extent.some((x) => x <= 0) ||
    sun.every((x) => x === 0)
  )
    throw Error("Invalid room, field or sun");
  const packed = packTriangles(geometry, albedos, emitters, windows);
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
    packed.length / 16,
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

function packTriangles(geometry, albedos, emitters, windows) {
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
  const packed = new Float32Array((position.count / 3) * 16);
  for (let i = 0, j = 0; i < position.count; i += 3, j += 16) {
    const k = surface.getW(i);
    packed.set(position.array.subarray(i * 3, i * 3 + 9), j);
    packed.set(albedos[k] ?? surface.array.subarray(i * 4, i * 4 + 3), j + 9);
    packed.set(emitters[k] ?? [0, 0, 0], j + 12);
    packed[j + 15] = Number(windows.includes(k));
  }
  return packed;
}

// Raw numerical PNG, no gamma or colour profile. Avoid image codec dependencies.
export function png(bytes, w, h, channels) {
  const uint = (n) => {
    const b = Buffer.alloc(4);
    b.writeUInt32BE(n);
    return b;
  };
  function chunk(name, data) {
    const body = Buffer.concat([Buffer.from(name), data]);
    return Buffer.concat([uint(data.length), body, uint(crc32(body))]);
  }
  const stride = w * channels,
    rows = Buffer.alloc((stride + 1) * h);
  for (let y = 0; y < h; y++)
    bytes.copy(rows, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  return Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"),
    chunk(
      "IHDR",
      Buffer.concat([
        uint(w),
        uint(h),
        Buffer.from([8, channels === 1 ? 0 : 2, 0, 0, 0]),
      ]),
    ),
    chunk("IDAT", deflateSync(rows)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
export function bakeLocalLighting(
  scene,
  { position = [0, 5, 0], span = 64 } = {},
  executable = "./tools/bake",
) {
  const { sun, power = [3.9, 2.94, 1.8], sky = [0.68, 0.85, 1] } = scene;
  if (
    ![position, sun, power, sky].every(
      (v) => v?.length === 3 && v.every(Number.isFinite),
    ) ||
    sun.every((n) => n === 0) ||
    !(span > 0 && Number.isFinite(span))
  )
    throw Error("Invalid local probe");
  const packed = packTriangles(
    scene.geometry,
    scene.albedos ?? {},
    scene.daylight?.lamps ?? scene.emitters ?? {},
    scene.windows ?? [5, 16],
  );
  for (const [mode, w, h, channels] of [
    ["radiance", 384, 192, 3],
    ["contact", 512, 512, 1],
  ]) {
    const bytes = execFileSync(
      executable,
      [
        w,
        h,
        1,
        16,
        1,
        ...position,
        span,
        1,
        span,
        ...sun,
        ...power,
        ...sky,
        mode,
      ].map(String),
      { input: packed },
    );
    if (bytes.length !== w * h * channels)
      throw Error("Invalid " + mode + " data");
    if (channels === 1) {
      const src = Buffer.from(bytes);
      for (let y = 1; y < h - 1; y++)
        for (let x = 1; x < w - 1; x++) {
          const i = x + w * y;
          bytes[i] = Math.round(
            (src[i] * 4 + src[i - 1] + src[i + 1] + src[i - w] + src[i + w]) /
              8,
          );
        }
    }
    const result = png(bytes, w, h, channels);
    writeFileSync(scene.output + "-" + mode + ".png", result);
    console.log(mode, w, h, result.length);
  }
}
