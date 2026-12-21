import {
  daylightField,
  environments,
  mountSpace,
  mountEnvironmentEditor,
} from "./atmos.js";
import { geometry, size, room, suns } from "./terrace.js";
const params = new URLSearchParams(location.search),
  preset = params.get("sky");
const scene = {
  geometry: geometry(),
  materials: {
    age: "materials/age.webp",
    relief: "materials/relief.webp",
    weathering: 0.34,
  },
  lighting: {
    sun: suns[2],
    room,
    irradiance: daylightField("gi/terrace", size, room, suns),
    shafts: 0.09,
    bloom: 0.085,
    exposure: 1,
  },
  environment: Object.hasOwn(environments, preset)
    ? environments[preset]
    : environments.sunset,
  pool: { width: 10, length: 12, depth: 0.68, level: -0.05 },
};
const views = [
  { name: "露台", eye: [5.06, 1.4, -1.56], target: [-5, 1.1, -3.42] },
  { name: "廊内", eye: [8.75, 1.7, 6.4], target: [8.7, 1.8, -6] },
  {
    name: "鸟瞰",
    eye: [-8, 14, 11],
    target: [0, 0, 0],
    orbit: { distance: [4, 26], elevation: [12, 86] },
  },
  { name: "材质近景", eye: [-5.35, 1.7, -5], target: [-6.7, 1.42, -3.1] },
];
const el = (id) => document.getElementById(id),
  panel = document.querySelector("aside");
function showPanel(open) {
  panel.hidden = !open;
  el("toggle").textContent = open ? "收起环境设置" : "环境设置";
  el("toggle").setAttribute("aria-expanded", String(open));
}
showPanel(params.get("controls") !== "0");
el("toggle").onclick = () => showPanel(panel.hidden);
try {
  const app = await mountSpace(document.querySelector("canvas"), scene, views);
  const editor = mountEnvironmentEditor(el("editor"), app.environment);
  let i = 0;
  function show(index) {
    i = app.show(index).index;
    el("status").textContent = "0" + (i + 1) + " / 04　" + views[i].name;
  }
  show(
    Math.max(0, Math.min(3, Number.parseInt(params.get("view"), 10) - 1 || 0)),
  );
  el("view").disabled = false;
  el("view").onclick = () => show(i + 1);
  window.addEventListener("pagehide", (e) => {
    if (!e.persisted) {
      editor.dispose();
      app.dispose();
    }
  });
} catch (e) {
  el("status").textContent = "光照载入失败，请检查资源与 WebGL 2";
  console.error(e);
}
