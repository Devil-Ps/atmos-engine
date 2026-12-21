// Shared by the offline baker and the browser. X points east.
import { Batch, finishes as f, SphereGeometry } from "./atmos.js";
export const room = [22, 6, 20],
  size = [13, 5, 13],
  suns = [
    [1, 0.49, 0.55],
    [0, 1, 0.96],
    [-1, 0.49, 0.55],
  ];
export function geometry() {
  const g = new Batch(),
    sand = "#d4ac85",
    chalk = "#f0dbc5",
    slate = "#395254";
  const box = (p, d, c, k = f.plaster) => g.box(p, d, c, k);
  box([0, -0.83, 0], [22, 0.2, 20], slate);
  for (const sign of [-1, 1]) {
    box([sign * 8, -0.4, 0], [6, 0.8, 20], sand, f.deck);
    box([0, -0.4, sign * 8], [10, 0.8, 4], sand, f.deck);
    box([sign * 5.12, 0.015, 0], [0.24, 0.03, 12], chalk);
    box([0, 0.015, sign * 6.12], [10.48, 0.03, 0.24], chalk);
  }
  // Deep shade on the east side and a sunlit row of stone fins.
  box([8, 4.6, 0], [6, 0.44, 20], sand);
  box([10.9, 2.2, 0], [0.2, 4.4, 20], slate);
  for (const z of [-9.8, 9.8]) box([8, 2.2, z], [6, 4.4, 0.35], slate);
  for (let z = -9; z <= 9; z += 3) {
    box([5.5, 2.2, z], [0.6, 4.4, 0.52], chalk);
    box([10.65, 2.15, z], [0.18, 2.1, 0.06], "#ffe1ae", f.lamp);
  }
  for (let i = 0; i < 11; i++) {
    box([-9 + i * 1.25, 1.85, -7.4], [0.45, 3.7, 1.5], chalk);
  }
  box([-2.75, 3.8, -7.4], [13.1, 0.3, 1.6], sand);
  for (let i = 0; i < 4; i++) {
    const z = -4 + i * 2.6;
    box([-6.7, 0.49, z], [1.38, 0.98, 1.38], slate);
    g.add(
      new SphereGeometry(0.59, 40, 24),
      [-6.7, 1.58, z],
      ["#c98b48", "#eddfc3", "#aa593d", "#5d7678"][i],
      [f.gilt, f.plaster, f.plain, f.metal][i],
    );
  }
  return g.finish();
}
