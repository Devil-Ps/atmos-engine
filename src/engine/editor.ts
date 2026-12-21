import {
  presets,
  sliders,
  validateProfile,
  type Setting,
  type FinishName,
  type ArtController,
} from "./art";
const titles = {
  daylight: "日光",
  golden: "金色时刻",
  overcast: "阴天",
  blueHour: "蓝调时刻",
};
const surfaces: Partial<Record<FinishName, string>> = {
  plaster: "灰泥",
  tile: "墙砖",
  deck: "地砖",
  wood: "木材",
  metal: "金属",
  gilt: "黄铜",
  plain: "基础材质",
  grate: "格栅",
  ring: "织物",
};

// Optional UI. The controller can also be driven by another site's own controls.
export function mountArtEditor(host: HTMLElement, art: ArtController) {
  const root = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>
 :host{display:block;font:13px/1.4 system-ui;color:#fffbef;--accent:#ebc388}
 *{box-sizing:border-box}button,input,select{font:inherit;accent-color:var(--accent)}
 button,select,.file{border:1px solid #fff3;background:#1c3735;color:inherit;border-radius:7px;min-height:38px;padding:7px;cursor:pointer;text-align:center}
 .tools,nav{display:flex;gap:5px}nav button,.tools>*{flex:1}button[aria-selected=true]{background:var(--accent);color:#162b2b}
 label{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:43px}
 input[type=range]{min-width:0;width:41%;margin:0;height:32px}
 input[type=color]{width:45px;height:33px;border:0;background:none}
 b{font-weight:400;flex:1}output{min-width:38px;text-align:right;font:11px monospace;color:var(--accent)}
 nav,.tools{margin:11px 0}select{max-width:64%;padding-right:12px}
 small{display:block;color:#fffc;margin-top:6px} [hidden]{display:none}
 button:focus-visible,input:focus-visible{outline:2px solid var(--accent)}
 </style>
 <label>光色预设<select id="presets"><option value="">自定义</option>${Object.entries(
   titles,
 )
   .map(([k, v]) => '<option value="' + k + '">' + v + "</option>")
   .join("")}</select></label>
 <nav role="tablist"><button role="tab">灯光</button><button role="tab">后期</button><button role="tab">材质</button></nav>
 <section></section><section></section><section><label>材质<select id="surface">${Object.entries(
   surfaces,
 )
   .map(([k, v]) => '<option value="' + k + '">' + v + "</option>")
   .join("")}</select></label>
 <label>染色<input id="tint" type="color" value="#ffffff"></label>
 <label><b>粗糙度偏移</b><input id="offset" type="range" min="-.5" max=".5" step=".01"><output></output></label></section>
 <div class="tools"><button id="reset">复位</button><button id="import">导入</button><button id="export">导出</button></div>
 <input hidden type="file" id="file" accept=".json,application/json"><small role="status"></small>`;
  const get = <E extends HTMLElement = HTMLInputElement>(id: string) =>
    root.querySelector<E>("#" + id)!;
  const panels = root.querySelectorAll("section");
  const tabs = root.querySelectorAll("nav button");
  const status = root.querySelector("small")!;
  function select(i: number) {
    panels.forEach((p, j) => {
      p.hidden = i !== j;
      tabs[j].setAttribute("aria-selected", String(i === j));
    });
  }
  tabs.forEach((t, i) => t.addEventListener("click", () => select(i)));
  select(0);
  const keys = Object.keys(sliders) as Setting[];
  const custom = () => {
    get("presets").value = "";
    status.textContent = "";
  };
  for (const [i, k] of keys.entries()) {
    const [name, min, max, step] = sliders[k];
    const line = document.createElement("label");
    line.innerHTML = `<b>${name}</b><input type="range" id="art-${k}" min="${min}" max="${max}" step="${step}"><output></output>`;
    panels[i < 6 ? 0 : i < 10 ? 1 : 2].append(line);
    get("art-" + k).oninput = () => {
      custom();
      art.set({ [k]: Number(get("art-" + k).value) });
    };
  }
  function sync() {
    const value = art.read();
    for (const k of keys) {
      const input = get("art-" + k);
      input.value = String(value[k]);
      input.nextElementSibling!.textContent = String(value[k]);
    }
    const style = value.materials[get("surface").value as FinishName];
    get("tint").value = style?.tint ?? "#ffffff";
    const offset = get("offset");
    offset.value = String(style?.roughness ?? 0);
    offset.nextElementSibling!.textContent = offset.value;
  }
  get("tint").oninput = get("offset").oninput = () => {
    custom();
    const materials = art.read().materials;
    materials[get("surface").value as FinishName] = {
      tint: get("tint").value,
      roughness: Number(get("offset").value),
    };
    art.set({ materials });
  };
  get("surface").onchange = sync;
  get("presets").onchange = () => {
    const preset = get("presets").value as keyof typeof presets;
    if (preset) art.set(presets[preset]);
    status.textContent = "";
  };
  get("reset").onclick = () => {
    custom();
    art.reset();
  };
  get("import").onclick = () => get("file").click();
  get("file").onchange = async () => {
    const file = get("file").files?.[0];
    if (!file) return;
    try {
      if (file.size > 65536) throw Error("参数文件过大");
      art.set(validateProfile(JSON.parse(await file.text())));
      custom();
      status.textContent = "已应用参数";
    } catch {
      status.textContent = "无法读取，请使用 Atmos 导出的 JSON 文件";
    }
    get("file").value = "";
  };
  get("export").onclick = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(art.read(), null, 2)], {
        type: "application/json",
      }),
    );
    link.download = "atmos-look.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  const unsubscribe = art.subscribe(sync);
  sync();
  return {
    sync,
    dispose() {
      unsubscribe();
      root.replaceChildren();
    },
  };
}
