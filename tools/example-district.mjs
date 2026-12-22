// From the standalone kit root, compile tools/bake.cpp first (see README.md).
import { probeScene } from "../district.js";
import { bakeProbes } from "./probes.mjs";
bakeProbes(probeScene());
