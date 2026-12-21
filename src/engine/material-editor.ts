import {
  pbrLimits,
  surfaceNames,
  validateMaterial,
  validatePBR,
  type MaterialLibrary,
  type PBRProfile,
  type SurfaceName,
  type SurfaceField,
} from "./pbr";

export const surfaceLabels = {
  wetAsphalt: "湿润沥青",
  puddle: "积水",
  carPaint: "汽车漆",
  glass: "玻璃",
  metal: "金属",
  concrete: "混凝土",
  foliage: "植被",
};
export function mountMaterialEditor(
  host: HTMLElement,
  library: MaterialLibrary,
  options: {
    initial?: SurfaceName;
    onSelect?: (name: SurfaceName) => void;
  } = {},
) {
  const root = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  const keys = Object.keys(pbrLimits) as SurfaceField[];
  let current: SurfaceName = options.initial ?? "carPaint";
  const limits: Partial<Record<SurfaceField, SurfaceName[]>> = {
    coverage: ["wetAsphalt", "puddle"],
    transmission: ["glass", "foliage"],
  };
  const label = (key: SurfaceField) => {
    const [name, min, max, step] = pbrLimits[key];
    return `<div class="row"><label for="${key}">${name}</label><input id="${key}" type="range" min="${min}" max="${max}" step="${step}"><input id="${key}-n" aria-label="${name}数值" type="number" min="${min}" max="${max}" step="${step}"></div>`;
  };
  root.innerHTML = `<style>
 :host{display:block;--accent:var(--pbr-accent,#e7ff86);font:13px/1.4 system-ui,sans-serif;color:#ebefeb;color-scheme:dark}
 *{box-sizing:border-box}button,input,select{font:inherit;color:inherit;min-width:0;accent-color:var(--accent)}
 button,select{cursor:pointer}button,input:not([type=range]),select{background:#ffffff08;border:1px solid #ffffff1c;border-radius:7px}
 button,select{min-height:38px;padding:7px 10px}button:hover:not(:disabled){border-color:var(--accent)}
 button:disabled{opacity:.34;cursor:default}select{flex:1;font-size:16px;font-weight:550}
 option{background:#202422}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent)}
 .line,.tools{display:flex;gap:6px;align-items:center}.tools{margin:12px 0}.tools button{flex:1}
 .swatch{width:40px;height:40px;border:1px solid #ffffff30;border-radius:10px;box-shadow:inset 0 1px 4px #fff2}
 label{color:#c3cbc6}input[type=range]{margin:0;width:100%;height:32px;cursor:pointer}
 .row{display:grid;grid-template-columns:5.9em 1fr 54px;align-items:center;gap:10px;min-height:39px}
 input[type=number],input[type=text]{width:100%;font:12px ui-monospace,monospace;text-align:center;padding:6px 2px;appearance:textfield;font-variant-numeric:tabular-nums}
 input::-webkit-inner-spin-button,input::-webkit-outer-spin-button{appearance:none}
 input[type=color]{flex:1;height:32px;padding:1px;cursor:pointer}
 .color label{width:5.9em}input[type=text]{width:82px;text-transform:uppercase;height:32px}
 .section{margin:16px 0 10px;border-top:1px solid #ffffff17;padding-top:14px;display:flex;justify-content:space-between;align-items:center}
 .section b{font-weight:540}.section small{font:10px monospace;letter-spacing:.13em;color:#9aa6a0}
 .save{color:#19221c;background:var(--accent);font-weight:600}
 .upload{margin-top:14px}.upload button{flex:1}
 .status{font-size:12px;color:#bdc8bf;display:block;min-height:20px;padding:7px 0 0}
 [hidden]{display:none!important}
 </style>
 <div class="line"><span class="swatch"></span><select aria-label="当前材质" id="surfaceName">${surfaceNames.map((name) => '<option value="' + name + '">' + surfaceLabels[name] + "</option>").join("")}</select></div>
 <div class="tools"><button id="undo">撤销</button><button id="redo">重做</button><button id="restore">复位</button></div>
 <div class="section"><b>基础外观</b><small>SURFACE</small></div>
 <div class="line color"><label for="baseColor">底色</label><input type="color" id="baseColor"><input type="text" aria-label="十六进制颜色" maxlength="7" id="hex"></div>
 ${keys.slice(0, 4).map(label).join("")}
 <div class="section"><b>表面与光学</b><small>OPTICS</small></div>
 ${keys.slice(4).map(label).join("")}
 <div class="line upload"><button id="load">导入</button><button id="one">导出单项</button><button class="save" id="all">导出整库</button></div>
 <input id="file" hidden type="file" accept=".json,application/json"><small class="status" role="status"></small>`;
  const get = (id: string) => root.querySelector<HTMLInputElement>("#" + id)!;
  const status = root.querySelector(".status")!;
  const undo: PBRProfile[] = [],
    redo: PBRProfile[] = [];
  let start: PBRProfile | undefined;
  function buttons() {
    get("undo").disabled = !undo.length;
    get("redo").disabled = !redo.length;
  }
  function commit() {
    if (!start) return;
    if (JSON.stringify(start) !== JSON.stringify(library.read())) {
      undo.push(start);
      if (undo.length > 40) undo.shift();
      redo.length = 0;
    }
    start = undefined;
    buttons();
  }
  function sync() {
    const value = library.read().surfaces[current];
    get("surfaceName").value = current;
    root.querySelector<HTMLElement>(".swatch")!.style.backgroundColor =
      value.color;
    get("hex").value = get("baseColor").value = value.color;
    for (const k of keys) {
      const bar = get(k);
      bar.parentElement!.hidden =
        (!!limits[k] && !limits[k]!.includes(current)) ||
        (current === "glass" &&
          ["wetness", "coat", "coatRoughness", "metalness"].includes(k));
      bar.value = String(value[k]);
      get(k + "-n").value = String(value[k]);
    }
    buttons();
  }
  function select(name: SurfaceName) {
    if (!surfaceNames.includes(name)) throw Error("未知材质");
    commit();
    current = name;
    sync();
    status.textContent = "";
    options.onSelect?.(name);
  }
  get("surfaceName").onchange = () =>
    select(get("surfaceName").value as SurfaceName);
  function modify(fn: () => void, immediate = true) {
    start ??= library.read();
    try {
      fn();
      status.textContent = "";
    } catch {
      status.textContent = "参数无效，保留当前值";
      sync();
    }
    if (immediate) commit();
  }
  for (const k of keys) {
    const range = get(k),
      number = get(k + "-n");
    range.oninput = () =>
      modify(() => library.set(current, { [k]: range.valueAsNumber }), false);
    range.onchange = commit;
    number.onchange = () =>
      modify(() => library.set(current, { [k]: number.valueAsNumber }));
  }
  get("baseColor").oninput = () =>
    modify(
      () => library.set(current, { color: get("baseColor").value }),
      false,
    );
  get("baseColor").onchange = commit;
  get("hex").onchange = () =>
    modify(() => library.set(current, { color: get("hex").value }));
  get("restore").onclick = () => modify(() => library.reset(current));
  function history(from: PBRProfile[], to: PBRProfile[]) {
    commit();
    const data = from.pop();
    if (data) {
      to.push(library.read());
      library.replace(data);
      status.textContent = "";
    }
  }
  get("undo").onclick = () => history(undo, redo);
  get("redo").onclick = () => history(redo, undo);
  function download(single: boolean) {
    const profile = library.read();
    const data = single
      ? { version: 1, name: current, material: profile.surfaces[current] }
      : profile;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
    );
    a.download = "atmos-" + (single ? current : "pbr") + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  get("one").onclick = () => download(true);
  get("all").onclick = () => download(false);
  get("load").onclick = () => get("file").click();
  get("file").onchange = async () => {
    const file = get("file").files?.[0];
    if (!file) return;
    try {
      if (file.size > 65536) throw Error();
      const data = JSON.parse(await file.text());
      if (data.version === 1 && surfaceNames.includes(data.name)) {
        const v = validateMaterial(data.material);
        modify(() => library.set(data.name, v));
        select(data.name);
      } else {
        const profile = validatePBR(data);
        modify(() => library.replace(profile));
      }
      status.textContent = "已导入材质";
    } catch {
      status.textContent = "材质文件无效，保留当前设置";
    }
    get("file").value = "";
  };
  const unwatch = library.subscribe(sync);
  sync();
  return {
    select,
    get selected() {
      return current;
    },
    dispose() {
      unwatch();
      root.replaceChildren();
    },
  };
}
