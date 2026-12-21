// Run from the standalone kit root.
import { geometry, room, size, suns } from "../terrace.js";
import { finishes } from "../atmos.js";
import { bakeDaylight } from "./probes.mjs";
bakeDaylight({
  geometry: geometry(),
  room,
  extent: room,
  size,
  samples: 96,
  sun: suns[2],
  daylight: { suns, lamps: { [finishes.lamp]: [3.16, 1.62, 0.54] } },
  output: "gi/terrace",
});
