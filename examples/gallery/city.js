import { mountSpace, filmLooks, weatherPresets } from "./atmos.js";
import { createCityScene } from "./city-scene.js";
import { cityViews, cityLight } from "./district.js";
const el = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const nav = document.querySelector("nav");
try {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const motion = params.get("traffic");
  for (const [id, key, values] of [
    ["sun", "sky", cityLight],
    ["weather", "weather", weatherPresets],
    ["film", "film", filmLooks],
    ["quality", "quality", { auto: 1, eco: 1, high: 1 }],
  ]) {
    const value = params.get(key);
    if (Object.hasOwn(values, value)) el(id).value = value;
  }
  const { scene, views, quality } = createCityScene({
    version: 1,
    preset: "palma",
    sky: el("sun").value,
    weather: el("weather").value,
    quality: el("quality").value,
    film: el("film").value,
    animated: !reduced.matches,
    traffic: {
      playing: motion === "on" || (!reduced.matches && motion !== "off"),
    },
  });
  const app = await mountSpace(
    document.querySelector("canvas"),
    scene,
    views,
    quality,
  );
  const traffic = app.traffic;
  const button = el("traffic");
  function reflectPlayback() {
    button.setAttribute("aria-pressed", String(traffic.playing));
    button.setAttribute(
      "aria-label",
      traffic.playing ? "暂停车流" : "播放车流",
    );
    button.title = button.getAttribute("aria-label");
    document.body.dataset.traffic = traffic.playing ? "on" : "off";
  }
  button.onclick = () => (traffic.playing ? traffic.pause() : traffic.play());
  const stop = traffic.subscribe(reflectPlayback);
  const onMotion = () => {
    if (reduced.matches) traffic.pause();
    app.weather.setAnimated(!reduced.matches);
  };
  reduced.addEventListener("change", onMotion);
  reflectPlayback();
  function show(index) {
    const shot = app.show(index);
    for (const [i, button] of Array.from(nav.children).entries())
      button.setAttribute("aria-pressed", String(shot.index === i));
    document.body.dataset.view = String(shot.index + 1);
  }
  cityViews.forEach(({ name }, i) => {
    const button = document.createElement("button");
    button.textContent = name;
    button.onclick = () => show(i);
    nav.append(button);
  });
  show(
    Math.min(
      cityViews.length,
      Math.max(1, parseInt(params.get("view"), 10) || 1),
    ) - 1,
  );
  el("sun").onchange = (e) =>
    app.environment.set({ hour: cityLight[e.target.value].hour });
  el("weather").onchange = (e) => app.weather.set(e.target.value);
  el("film").onchange = (e) => app.setLook({ film: e.target.value });
  el("quality").onchange = (e) => app.setQuality(e.target.value);
  el("plus").onclick = () => app.orbit.zoom(0.79);
  el("minus").onclick = () => app.orbit.zoom(1 / 0.79);
  el("reset").onclick = () => app.orbit.reset();
  el("state").hidden = true;
  document.body.dataset.ready = "true";
  window.addEventListener("pagehide", (e) => {
    if (!e.persisted) {
      reduced.removeEventListener("change", onMotion);
      stop();
      app.dispose();
    }
  });
} catch (error) {
  el("state").textContent = "无法加载街区，请检查 WebGL 2 支持与资源路径。";
  console.error(error);
}
