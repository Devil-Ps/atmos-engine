import {
  environments,
  sampleSky,
  validateEnvironment,
  type EnvironmentController,
} from "./environment";

const labels = {
  dawn: "破晓",
  coast: "海岸正午",
  afternoon: "晴朗午后",
  marine: "海雾",
  sunset: "日落",
  twilight: "暮光",
  night: "夜晚",
};
const fields = {
  hour: ["当地太阳时", 0, 24, 1 / 60],
  cloud: ["云量", 0, 1, 0.01],
  turbidity: ["浑浊度", 1, 10, 0.1],
  latitude: ["纬度", -90, 90, 0.1],
  day: ["年内日序", 1, 365, 1],
  north: ["朝向", -180, 180, 1],
  brighten: ["暗处适应 · 秒", 0.04, 5, 0.01],
  darken: ["亮处适应 · 秒", 0.04, 5, 0.01],
} as const;
const keys = Object.keys(fields) as (keyof typeof fields)[];
export function mountEnvironmentEditor(
  host: HTMLElement,
  environment: EnvironmentController,
) {
  const root = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>
 :host{display:block;font:13px/1.4 system-ui;color:#fff9ea;--lit:#f0c588}
 *{box-sizing:border-box}
 input,button,select{font:inherit;accent-color:var(--lit);color:inherit;cursor:pointer;min-width:0}
 button,select{background:#1f3939;border:1px solid #fff3;border-radius:8px;padding:6px 9px;min-height:38px}
 button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--lit)}
 label,header,footer{display:flex;align-items:center;gap:7px;justify-content:space-between;min-height:42px}
 footer{margin-top:8px}footer button{flex:1}
 input[type=range]{width:40%;height:30px;margin:0}
 input[type=checkbox]{width:20px;height:20px}
 span{flex:1}
 output{font:12px monospace;color:var(--lit);text-align:right;width:42px}
 svg{display:block;width:100%;margin:8px 0 2px}
 summary{padding:10px 0;cursor:pointer;color:#ddd7c9}
 small{color:#ccdad2} #play{background:var(--lit);color:#152825}
 </style>
 <header><select aria-label="环境预设" id="climate"><option value="">自定义</option>${Object.entries(
   labels,
 )
   .map(([id, label]) => '<option value="' + id + '">' + label + "</option>")
   .join("")}</select>
 <small id="angle"></small><button id="play">播放</button></header>
 <svg viewBox="0 0 288 68" role="img" aria-label="太阳高度与昼夜">
 <rect width="288" height="68" rx="8" fill="#14242b"/>
 <path d="M0 38H288" stroke="#fffb" stroke-dasharray="2 4"/>
 <path id="arc" fill="none" stroke="#f0c588" stroke-width="1.5"/>
 <circle id="sun" r="4.5" fill="#ffda96"/>
 <g fill="#fff9" font-family="monospace" font-size="9"><text x="8" y="62">00</text><text x="66" y="62">06</text><text x="138" y="62">12</text><text x="210" y="62">18</text><text x="269" y="62">24</text></g></svg>
 ${keys
   .map((key, i) => {
     const [name, min, max, step] = fields[key];
     return (
       (i === 3
         ? '<label>自动曝光<input id="auto" type="checkbox"></label><details><summary>位置与适应速度</summary>'
         : "") +
       `<label><span>${name}</span><input type="range" id="${key}" min="${min}" max="${max}" step="${step}"><output></output></label>`
     );
   })
   .join("")}</details>
 <footer><button id="original">复位</button><button id="open">导入</button><button id="save">导出</button></footer>
 <input type="file" hidden accept=".json,application/json" id="profile"><small role="status"></small>`;
  const get = (id: string) => root.querySelector<HTMLInputElement>("#" + id)!;
  const status = root.querySelector("small[role]")!;
  const named = Object.entries(environments);
  let path = "";
  const y = (a: number) =>
    38 - (a > 0 ? 32 : 14) * Math.sin((a * Math.PI) / 180);
  function refresh() {
    const p = environment.read(),
      a = environment.sample().elevation;
    get("angle").textContent = "太阳 " + a.toFixed(1) + "°";
    get("climate").value =
      named.find(
        ([, v]) =>
          v.hour === p.hour &&
          v.cloud === p.cloud &&
          v.turbidity === p.turbidity,
      )?.[0] ?? "";
    get("play").textContent = environment.playing ? "暂停" : "播放";
    get("auto").checked = p.autoExposure;
    for (const k of keys) {
      const el = get(k);
      el.value = String(p[k]);
      const minutes = Math.round(p.hour * 60);
      el.nextElementSibling!.textContent =
        k === "hour"
          ? [Math.floor(minutes / 60), minutes % 60]
              .map((t) => String(t).padStart(2, "0"))
              .join(":")
          : String(p[k]);
    }
    const id = p.latitude + "-" + p.day;
    if (path !== id) {
      get("arc").setAttribute(
        "d",
        Array.from(
          { length: 97 },
          (_, i) =>
            (i ? "L" : "M") +
            (6 + i * 2.875) +
            " " +
            y(sampleSky({ ...p, hour: i / 4 }).elevation).toFixed(2),
        ).join(" "),
      );
      path = id;
    }
    get("sun").setAttribute("cx", String(6 + p.hour * 11.5));
    get("sun").setAttribute("cy", String(y(a)));
    get("sun").setAttribute("fill", a < 0 ? "#96caff" : "#ffda96");
  }
  get("play").onclick = () =>
    environment.playing ? environment.pause() : environment.play(0.5);
  get("climate").onchange = () => {
    const name = get("climate").value as keyof typeof environments;
    if (name) {
      environment.pause();
      environment.set(environments[name]);
    }
  };
  get("auto").oninput = () =>
    environment.set({ autoExposure: get("auto").checked });
  for (const k of keys)
    get(k).oninput = () => {
      const v = Number(get(k).value);
      if (k === "hour" && environment.playing) environment.pause();
      environment.set({ [k]: k === "hour" ? Math.min(24, v) : v });
    };
  get("original").onclick = () => {
    environment.reset();
    status.textContent = "";
  };
  get("open").onclick = () => get("profile").click();
  get("profile").onchange = async () => {
    const file = get("profile").files?.[0];
    if (!file) return;
    try {
      if (file.size > 65536) throw Error();
      const p = validateEnvironment(JSON.parse(await file.text()));
      environment.pause();
      environment.set(p);
      status.textContent = "已导入环境";
    } catch {
      status.textContent = "环境参数无效，保留当前设置";
    }
    get("profile").value = "";
  };
  get("save").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(environment.read(), null, 2)], {
        type: "application/json",
      }),
    );
    a.download = "atmos-environment.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const unsubscribe = environment.subscribe(refresh);
  refresh();
  return {
    dispose() {
      unsubscribe();
      root.replaceChildren();
    },
  };
}
