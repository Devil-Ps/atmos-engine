import {
  Batch,
  finishes,
  mountSpace,
  TorusGeometry,
  SphereGeometry,
} from "./atmos.js";

const g = new Batch();
const { plaster, wood, gilt, metal, glass } = finishes;
const brass = "#c99048",
  stone = "#ead6b2",
  dark = "#253b36";
g.box([0, -0.1, 0], [10, 0.2, 16], "#cbb698", plaster);
g.box([0, 6.1, 0], [10, 0.2, 16], stone, plaster);
g.box([0, 3, -8], [10, 6, 0.16], dark, plaster);
g.box([0, 3, 8], [10, 6, 0.16], stone, plaster);
g.box([5, 3, 0], [0.16, 6, 16], stone, plaster);
g.box([-5, 3, 0], [0.12, 6, 16], "#ffeabf", glass);
for (let z = -8; z <= 8; z += 2) {
  g.box([-4.64, 3, z], [0.74, 6, 0.45], stone, plaster);
  g.box([0, 5.76, z], [10, 0.48, 0.22], "#643723", wood);
  g.box([4.76, 3, z], [0.42, 6, 0.27], stone, plaster);
}
for (let x = -4; x <= 4; x += 0.5) {
  g.box([x, 3, -7.85], [0.064, 6, 0.12], brass, gilt);
}
for (const side of [-1, 1]) {
  g.box([side * 2.15, 0.004, 0], [0.024, 0.01, 16], brass, gilt);
  g.box([side * 3.35, 0.42, -4.5], [1.15, 0.84, 1.15], dark, metal);
  g.add(
    new SphereGeometry(0.43, 40, 24),
    [side * 3.35, 1.27, -4.5],
    brass,
    gilt,
  );
}
g.box([0, 0.35, -1], [2.3, 0.7, 2.3], dark, plaster);
g.box([0, 0.72, -1], [2.35, 0.05, 2.35], brass, gilt);
for (let i = 0; i < 5; i++) {
  g.add(
    new TorusGeometry(1.51 - i * 0.19, 0.068, 12, 96),
    [0, 2.25, -1],
    brass,
    gilt,
    [i * 0.34, i * 0.48, i * 0.22],
  );
}
g.add(new SphereGeometry(0.37, 48, 32), [0, 2.25, -1], "#98351e", metal);

const space = {
  geometry: g.finish(),
  materials: {
    age: "./materials/age.webp",
    relief: "./materials/relief.webp",
    weathering: 0.28,
  },
  lighting: {
    room: [10, 6, 16],
    sun: [-1, 0.68, 0.52],
    shafts: 0.29,
    sunPower: 3.6,
    exposure: 1.13,
  },
};
const cameras = [
  { name: "正厅", eye: [1.6, 1.75, 6.6], target: [0, 2.04, -1] },
  { name: "侧廊", eye: [-2.25, 1.53, 2.06], target: [0.08, 2.22, -0.8] },
];
const button = document.querySelector("button");
try {
  const gallery = await mountSpace(
    document.querySelector("canvas"),
    space,
    cameras,
  );
  let current = 0;
  button.disabled = false;
  button.textContent = "切换视角 ↗";
  button.onclick = () => {
    current = gallery.show(current + 1).index;
    document.querySelector("#count").textContent =
      "0" + (current + 1) + " / 02";
  };
  window.addEventListener("pagehide", (e) => {
    if (!e.persisted) gallery.dispose();
  });
} catch (error) {
  button.textContent = "请检查 WebGL 2 和资源路径";
  console.error(error);
}
