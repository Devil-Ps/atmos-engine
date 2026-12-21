import { mountEnvironmentEditor } from "./engine/environment-editor";
import { environments } from "./engine/environment";
import { mountArtEditor } from "./engine/editor";
import "./style.css";
import { createRenderer, type Quality } from "./engine/renderer";
import { navigation } from "./engine/navigation";
import { ambience } from "./engine/audio";
import { midi, views, walkable } from "./scene/hall";

const $ = <E extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<E>(s)!;
const canvas = $<HTMLCanvasElement>("canvas");
const input = (id: string) => $<HTMLInputElement>("#" + id);
async function init() {
  const scene = midi();
  const params = new URLSearchParams(location.search);
  const climate = params.get("sky") as keyof typeof environments;
  if (Object.hasOwn(environments, climate))
    scene.environment = environments[climate];
  if (params.has("hour")) {
    const hour = Number(params.get("hour"));
    if (Number.isFinite(hour) && hour >= 0 && hour <= 24)
      scene.environment = { ...scene.environment, hour };
  }
  const engine = await createRenderer(canvas, scene);
  const nav = navigation(engine.camera, canvas, views, walkable);
  const audio = ambience();
  const panel = $("aside"),
    joy = $("#joystick"),
    hint = $("#hint");
  let dirty = true,
    running = true,
    first = true;
  const hdr = $("#hdr");
  hdr.textContent = engine.hdrFormat;
  const motion = input("motion");
  motion.checked = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  function switchView(delta: number) {
    if (nav.walking) return;
    dirty = true;
    const { index, name } = nav.show(nav.index + delta);
    $("#counter").textContent = String(index + 1).padStart(2, "0");
    $("#caption").textContent = name;
    hint.textContent = nav.orbit ? "拖动环绕 · 滚轮或双指缩放" : "拖动环顾";
    canvas.setAttribute("aria-label", name + "，" + hint.textContent);
    document.body.classList.toggle("orbit", !!nav.orbit);
    $(".track span").style.width = ((index + 1) / views.length) * 100 + "%";
  }
  $("#count").textContent = String(views.length).padStart(2, "0");
  const view = Number(new URLSearchParams(location.search).get("view"));
  switchView(
    Number.isInteger(view) && view >= 1 && view <= views.length ? view - 1 : 0,
  );
  $("#prev").onclick = () => switchView(-1);
  $("#next").onclick = () => switchView(1);
  let lastDetail = -1;
  function showDetail() {
    const d = engine.details.primary;
    if (!d || d.triangles === lastDetail) return;
    lastDetail = d.triangles;
    $("#detail").textContent =
      "LOD · " +
      d.triangles.toLocaleString() +
      " / " +
      d.total.toLocaleString() +
      " 三角形";
  }
  input("lod").oninput = () => {
    engine.setDetail(input("lod").checked);
    dirty = true;
  };
  function togglePanel(open: boolean) {
    panel.hidden = !open;
    if (open) showDetail();
    $("#tune").setAttribute("aria-expanded", String(open));
  }
  mountEnvironmentEditor($("#environment"), engine.environment);
  if (params.get("environment") === "1") {
    $<HTMLDetailsElement>("#daylight").open = true;
    togglePanel(true);
  }
  const editor = mountArtEditor($("#controls"), engine.art);
  engine.art.subscribe(() => {
    input("ev").value = String(engine.u.ev.value);
    for (const name of ["air", "bloom", "weather"] as const)
      input(name).checked = engine.u[name].value > 0;
    dirty = true;
  });
  const studio = $<HTMLDetailsElement>("#studio");
  if (new URLSearchParams(location.search).get("studio") === "1") {
    studio.open = true;
    togglePanel(true);
  }
  $("#tune").onclick = () => togglePanel(panel.hidden);
  $("#close").onclick = () => togglePanel(false);
  canvas.addEventListener("pointerdown", () => togglePanel(false));
  for (const id of [
    "ev",
    "air",
    "gi",
    "reflections",
    "refraction",
    "bloom",
    "weather",
    "occlusion",
    "aa",
  ] as const) {
    const el = input(id);
    el.oninput = () => {
      engine.u[id].value =
        id === "ev"
          ? Number(el.value)
          : el.checked
            ? id === "bloom"
              ? 0.085
              : id === "air"
                ? 0.45
                : 1
            : 0;
      editor.sync();
      dirty = true;
    };
  }
  input("quality").onchange = () => {
    const quality = input("quality").value as Quality;
    input("aa").disabled = quality === "eco";
    $("#aa-label").textContent =
      quality === "eco" ? "抗锯齿（节能档关闭）" : "时间抗锯齿 TAA";
    engine.setQuality(quality);
    hdr.textContent = engine.hdrFormat;
    dirty = true;
  };
  $("#audio").onclick = async () => {
    $("#audio").setAttribute("aria-pressed", String(await audio.toggle()));
  };
  $("#screen").hidden = !document.fullscreenEnabled;
  $("#screen").onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  };
  const touch = matchMedia("(any-pointer: coarse)").matches;
  let pointer: number | undefined;
  function release() {
    pointer = undefined;
    nav.stick(0, 0);
    $("#joystick div").style.transform = "";
  }
  function walk() {
    nav.setWalk(!nav.walking);
    dirty = true;
    const on = nav.walking;
    release();
    document.body.classList.toggle("walking", on);
    joy.hidden = !on;
    $("#walk span").textContent = on ? "返回取景" : "自由漫游";
    document.body.classList.toggle("orbit", !!nav.orbit);
    hint.textContent = !on
      ? nav.orbit
        ? "拖动环绕 · 滚轮或双指缩放"
        : "拖动环顾"
      : touch
        ? "左侧移动 · 右侧环顾"
        : "W A S D 移动 · 拖动环顾";
  }
  $("#walk").onclick = walk;
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!panel.hidden) togglePanel(false);
      else if (nav.walking) walk();
    }
    if (panel.hidden && e.key === "ArrowLeft") switchView(-1);
    if (panel.hidden && e.key === "ArrowRight") switchView(1);
  });
  joy.onpointerdown = (e) => {
    if (pointer !== undefined) return;
    pointer = e.pointerId;
    joy.setPointerCapture(pointer);
    stick(e);
  };
  function stick(e: PointerEvent) {
    if (pointer !== e.pointerId) return;
    const rect = joy.getBoundingClientRect();
    let x = e.clientX - rect.left - rect.width / 2,
      y = e.clientY - rect.top - rect.height / 2;
    const mag = Math.max(1, Math.hypot(x, y) / 34);
    x /= mag;
    y /= mag;
    nav.stick(x / 34, y / 34);
    $("#joystick div").style.transform = "translate(" + x + "px," + y + "px)";
  }
  joy.onpointermove = stick;
  joy.onlostpointercapture = (e) => {
    if (e.pointerId === pointer) release();
  };
  window.addEventListener("blur", release);
  let last = performance.now();
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    audio.background();
    engine.resetStats();
    last = performance.now();
    dirty = true;
  });
  window.addEventListener("resize", () => (dirty = true));
  canvas.addEventListener("webglcontextrestored", () => (dirty = true));
  function frame(now: number) {
    const dt = (now - last) / 1000;
    last = now;
    if (running) {
      const moving = nav.step(dt);
      if (motion.checked || dirty || moving || engine.needsRedraw) {
        const stats = engine.render(
          motion.checked ? dt : 0,
          dirty || moving,
          moving && !dirty,
          dt,
        );
        if (!panel.hidden) showDetail();
        if (!motion.checked) $("#stats").textContent = "静态按需渲染";
        else if (stats) {
          $("#stats").textContent =
            stats.fps +
            " FPS · P95 " +
            stats.p95.toFixed(1) +
            " ms\n建筑 " +
            stats.shaded.join("×") +
            " · " +
            stats.calls +
            " 次绘制";
        }
        const state = engine.needsRedraw ? "sampling" : "ready";
        if (canvas.dataset.state !== state) canvas.dataset.state = state;
        dirty = false;
        if (first) {
          first = false;
          $("#loading").hidden = true;
        }
      }
    }
    requestAnimationFrame(frame);
  }
  motion.onchange = () => {
    dirty = true;
    engine.resetStats();
    if (motion.checked) $("#stats").textContent = "正在采样…";
  };
  requestAnimationFrame(frame);
}
init().catch((error) => {
  console.error(error);
  $("#loading span").textContent =
    "无法启动三维场景，请确认浏览器已启用 WebGL 2，刷新后重试。";
});
