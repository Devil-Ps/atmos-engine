// From the standalone kit root, compile tools/bake.cpp first (see README.md).
import { probeScene } from "../district.js";
import { bakeDaylight, bakeLocalLighting } from "./probes.mjs";
const scene = probeScene();
bakeDaylight(scene);
bakeLocalLighting(scene);
