// Offline asset compiler. Pack scalar fields into two linear WebGL textures.
// Sources and artist credits are in docs/materials.md. No network calls at runtime.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
const side = 512;
const directory = "public/materials";
mkdirSync(directory, { recursive: true });
function source(id, type = "diff") {
  const url =
    "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/" +
    id +
    "/" +
    id +
    "_" +
    type +
    "_1k.jpg";
  const jpeg = execFileSync(
    "curl",
    [
      "-A",
      "AtmosEngine/0.3 (https://github.com/Devil-Ps/atmos-engine)",
      "-fsSL",
      "--retry",
      "2",
      "--max-time",
      "45",
      url,
    ],
    { maxBuffer: 5e6 },
  );
  const rgb = execFileSync(
    "convert",
    [
      "jpg:-",
      "-filter",
      "Lanczos",
      "-resize",
      side + "x" + side + "!",
      "-depth",
      "8",
      "rgb:-",
    ],
    { input: jpeg, maxBuffer: 4e6 },
  );
  if (rgb.length !== 3 * side * side) throw Error("Invalid source " + id);
  return rgb;
}
function pack(name, channels) {
  const out = new Uint8ClampedArray(side * side * 3);
  for (let i = 0; i < out.length; i += 3) {
    for (let j = 0; j < 3; j++) out[i + j] = channels[j](i);
  }
  execFileSync(
    "convert",
    [
      "-size",
      side + "x" + side,
      "-depth",
      "8",
      "rgb:-",
      "-define",
      "webp:lossless=true",
      directory + "/" + name + ".webp",
    ],
    { input: out },
  );
  for (let j = 0; j < 3; j++) {
    const channel = out.filter((v, i) => i % 3 === j);
    console.log(
      name,
      j,
      Math.round(channel.reduce((a, c) => a + c, 0) / channel.length),
      new Set(channel).size,
    );
  }
}
const stone = source("worn_cracked_plaster");
const relief = source("worn_cracked_plaster", "nor_gl");
const flake = source("peeling_painted_wall");
const oxide = source("rusty_painted_metal", "rough");
const oak = source("weathered_brown_planks");
// Quantize before lossless encoding to limit transfer cost without chroma subsampling.
const q = (x) => Math.round(x / 5) * 5;
pack("relief", [
  (i) => q(relief[i]),
  (i) => q(relief[i + 1]),
  (i) => q(stone[i + 1]),
]);
pack("age", [
  (i) => q(Math.max(0, 1 - (flake[i] - flake[i + 1]) / 39) * 255),
  (i) => q(oxide[i]),
  (i) => q(oak[i]),
]);
