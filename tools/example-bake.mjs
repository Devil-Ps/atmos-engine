// Run from the exported kit root after compiling tools/bake.cpp.
import { Batch, finishes } from "../atmos.js";
import { bakeProbes } from "./probes.mjs";
const batch = new Batch();
batch.box([0, -0.1, 0], [8, 0.2, 10], "#bfad91", finishes.plaster);
batch.box([0, 2, -4.9], [8, 4, 0.2], "#425950", finishes.plaster);
batch.box([0, 0.6, 0], [1, 1.2, 1], "#b77a36", finishes.gilt);
bakeProbes({
  geometry: batch.finish(),
  room: [8, 4, 10],
  sun: [-1, 0.72, 0.3],
  size: [9, 5, 11],
  extent: [8, 4, 10],
  samples: 128,
  bounces: 3,
  output: "studio",
});
