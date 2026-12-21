import {
  environments,
  mountSpace,
  mountMaterialEditor,
  surfaceLabels,
  surfaceNames,
} from "./atmos.js";
import { specimens } from "./specimens.js";
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const initial = surfaceNames.includes(params.get("material"))
  ? params.get("material")
  : "carPaint";
const scene = {
  geometry: specimens(),
  environment: environments.afternoon,
  materials: { age: "materials/age.webp", relief: "materials/relief.webp" },
  pbr: {
    map: "materials/surface.webp",
    studio: 0.94,
    reflection: { level: 0, width: 24, length: 22 },
  },
  lighting: {
    sun: [-1, 0.49, 0.55],
    room: [24, 8, 22],
    sunPower: 3.15,
    ambient: 0.83,
    bloom: 0.085,
    shafts: 0.06,
    fogDensity: 0.004,
  },
};
const shots = {
  wide: [
    [0.47, 1.54, 3.84],
    [0, 1.06, 0],
  ],
  aerial: [
    [2.2, 7.65, 3.25],
    [0, 0.36, -0.58],
  ],
  wetAsphalt: [
    [-0.4, 0.56, -0.82],
    [-0.32, 0.025, -2.43],
  ],
  puddle: [
    [-0.23, 0.39, 3.12],
    [0.23, 0.06, 1.37],
  ],
  carPaint: [
    [0.52, 1.72, 2.01],
    [0, 1.33, 0],
  ],
  glass: [
    [2.52, 1.87, 0.35],
    [2, 1.6, -1.9],
  ],
  metal: [
    [2.92, 1.1, 1],
    [1.9, 0.66, -0.57],
  ],
  concrete: [
    [-0.34, 0.84, 1.99],
    [0, 0.24, 0.97],
  ],
  foliage: [
    [-1.56, 1.72, 1.04],
    [-1.84, 1.22, -0.71],
  ],
};
const views = Object.entries(shots).map(([name, [eye, target]]) => ({
  name,
  eye,
  target,
  orbit: { distance: [0.34, 17], elevation: [3, 86] },
}));
function panel(open) {
  document.body.classList.toggle("open", open);
  $("edit").setAttribute("aria-expanded", String(open));
}
$("edit").onclick = () => panel(!document.body.classList.contains("open"));
$("close").onclick = () => panel(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") panel(false);
});
try {
  const app = await mountSpace($("viewport"), scene, views);
  const buttons = new Map();
  let mode =
    params.get("view") === "aerial"
      ? "aerial"
      : params.get("view") === "close" || params.has("material")
        ? "macro"
        : "wide";
  function show(next) {
    mode = next;
    app.show(
      views.findIndex(
        (v) => v.name === (mode === "macro" ? editor.selected : mode),
      ),
    );
    for (const item of $("cameras").children)
      item.setAttribute("aria-pressed", String(item.id === mode));
  }
  function highlight(name) {
    for (const [key, item] of buttons)
      item.setAttribute("aria-pressed", String(key === name));
    buttons.get(name).scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  const editor = mountMaterialEditor($("editor"), app.pbr, {
    initial,
    onSelect(name) {
      highlight(name);
      show("macro");
    },
  });
  for (const name of surfaceNames) {
    const btn = document.createElement("button");
    btn.innerHTML = "<i></i>" + surfaceLabels[name];
    btn.dataset.material = name;
    btn.onclick = () => editor.select(name);
    $("strip").append(btn);
    buttons.set(name, btn);
  }
  function update() {
    for (const [name, s] of Object.entries(app.pbr.read().surfaces))
      buttons.get(name).style.setProperty("--tint", s.color);
  }
  update();
  const stop = app.pbr.subscribe(update);
  highlight(initial);
  show(mode);
  for (const item of $("cameras").children) item.onclick = () => show(item.id);
  $("quality").onchange = (e) => app.setQuality(e.target.value);
  $("sky").onchange = (e) => app.environment.set(environments[e.target.value]);
  $("loadState").hidden = true;
  document.body.dataset.ready = "true";
  window.addEventListener("pagehide", (e) => {
    if (!e.persisted) {
      stop();
      editor.dispose();
      app.dispose();
    }
  });
} catch (e) {
  $("loadState").textContent = "载入失败，请检查资源和 WebGL 2 支持";
  console.error(e);
}
