# Atmos AI 快速接入 / AI quick start

> WebGL 2 · ES modules · Three.js 已内置 · 米制 · Y 向上。先读本页和 [atmos.json](atmos.json)，按任务选择一个模板。修改引擎时再阅读 TypeScript 与 GLSL。

**For AI coding agents** — Download the [kit](https://devil-ps.github.io/atmos-engine/atmos-web3d-kit.zip), unzip and run the command below from the folder containing `atmos.js`. In a source checkout run `npm ci && npm run build:kit` first. Use a new directory. Serve the output over HTTP. Edit the file reported by the command. No runtime npm dependency, account or API key is required. Keep the bundled Three.js license.

```sh
node tools/scaffold.mjs city ../palma-site
python3 -m http.server 3000 --directory ../palma-site
```

打开 <http://localhost:3000/>。命令用 Node 内置模块复制清单中的文件，将模板入口改名为 `index.html`，并输出一行 JSON。目标目录已存在时停止，避免覆盖现有项目。没有 Node 时，手动复制 `sharedFiles` 与 `templates.<name>.files`，保持子目录结构，改名入口即可。不要用 file:// 直接双击 HTML。

## 先选模板 / Choose one

| 任务 | 模板 | 生成后优先改 | 在线样例 |
| --- | --- | --- | --- |
| 最小页面、产品展示 | `starter` | `index.html` 内的几何和机位 | [起步](https://devil-ps.github.io/atmos-engine/gallery/start.html) |
| 新街区、园区、批量生成 | `blocks` | `blocks.json` 的 items 数组 | [清单模板](https://devil-ps.github.io/atmos-engine/gallery/blocks.html) |
| Palma 鸟瞰与烘焙光照 | `city` | `district.js` 管模型和机位，`city.js` 管交互，`city.css` 管样式 | [街区](https://devil-ps.github.io/atmos-engine/gallery/city.html) |
| 材质调试、导出参数 | `materials` | `specimens.js` 换样品，`materials.js` 接编辑器 | [材质](https://devil-ps.github.io/atmos-engine/gallery/materials.html) |
| 天空、昼夜、GI、水面 | `sky` | `terrace.js` 和 `sky.js` | [光照](https://devil-ps.github.io/atmos-engine/gallery/sky.html) |
| 普通建筑展廊 | `gallery` | `gallery.js` | [展廊](https://devil-ps.github.io/atmos-engine/gallery/) |

## v1.0 · 一份 JSON 生成一座街区 / City scene API

**Start with `city-scene.js`.** Choose **blocks** for new streets or **city** for the prelit Palma sample. Keep the exported files together. `createCityScene(plan)` compiles plain data into `{scene, views, quality}` without WebGL. `await mountCity(canvas, plan)` compiles and mounts the same plan in a browser. Use one call per canvas. A model can write the JSON offline. No AI service runs in the page.

从工具包根目录执行以下命令。把下面的 JSON 存到新项目的 `blocks.json`，然后校验并启动静态服务。

```sh
node tools/scaffold.mjs blocks ../new-city
# 编辑 ../new-city/blocks.json 后继续
node tools/check-city.mjs ../new-city/blocks.json
python3 -m http.server 3000 --directory ../new-city
```

```json
{
  "version": 1, "seed": 42,
  "items": [
    {"kind":"intersection"},
    {"kind":"building","x":-17,"z":-17,"floors":5,"style":1,"finish":"brick"},
    {"kind":"building","x":17,"z":-17,"floors":3,"style":2,"finish":"limestone"},
    {"kind":"tree","x":-7.3,"z":-13,"species":"oak","height":6.5},
    {"kind":"palm","x":7.4,"z":-18,"height":7}
  ],
  "views": [
    {"name":"鸟瞰","eye":[19,32,26],"target":[0,4,-10],"orbit":{"distance":[20,60]}},
    {"name":"街口","eye":[2,2.4,6],"target":[-2,2,-14],"orbit":{"distance":[12,26],"elevation":[0,55]}}
  ],
  "weather":"afterRain","sky":"afternoon","film":"coast",
  "textures":"auto","quality":"auto","reflections":true,
  "screenLight":{"occlusion":0.52,"bounce":0.18,"radius":2.6},
  "traffic":{"speed":0.83}
}
```

模板自带挂载逻辑。嵌入已有网页时，在同目录的模块脚本里使用以下代码，并给画布设置非零宽高和 `touch-action: none`。

```js
import { mountCity } from "./city-scene.js";
const response = await fetch(new URL("./blocks.json", import.meta.url));
if (!response.ok) throw Error("Cannot load the city plan");
const app = await mountCity(document.querySelector("canvas"), await response.json());
app.show(1); // 机位索引从 0 开始
app.weather.set("rain", 2); // 2 秒内过渡至降雨
app.setScreenLight({bounce: 0.22});
window.addEventListener("pagehide", e => { if (!e.persisted) app.dispose() });
```

| 参数 | 选择与限制 |
| --- | --- |
| 布局 | `items` 与 `preset:"palma"` 二选一。后者需要 city 模板的 GI 文件。默认种子 208，改种子后自动跳过旧烘焙。修改 Palma 的几何或基色时传 `gi:false` 直到重烘完成。新街区使用实时天空、阴影、屏幕空间补光，不套用 Palma 烘焙。 |
| 建筑与树 | `building.finish` 取 `stucco`、`brick`、`limestone`。默认样式 1 为砖，2 为石灰岩，其余为灰泥。`tree.species` 取 `ficus`、`oak`、`cypress`。棕榈单用 `kind:"palm"`。 |
| 机位 | `views` 可省略。自定义时提供非空数组，每项有名字和三维坐标 `eye`、`target`。加入 `orbit:{}` 开启环绕，距离单位为米，仰角单位为度。 |
| 环境 | `sky` 取 noon、afternoon、evening。`weather` 取 clear、afterRain、overcast、rain。天气控制云量、浑浊度、道路湿度、积水和雨丝。`app.weather.read()` 返回当前插值，`set(name,0)` 立即切换。设 `animated:false` 可静止雨丝并取消过渡。交通用 `traffic:false` 移除。 |
| 光照 | `screenLight` 的 occlusion 和 bounce 为 0–1，radius 为 0.1–10 米。设为 false 会移除采样代码，此时不要调用 setScreenLight。反射面固定在 y=0，宽深 116 米，支持静态街区。用 `reflections:false` 回退到环境反射。 |
| 预算 | `quality` 为 auto、eco、high。`textures` 为 auto、compact、hd，挂载时决定，切换画质不会重新下载。auto 在小屏、粗指针或初始 eco 选择 384 图，其他浏览器选择 1024 图。eco 关闭屏幕采样与城市镜面。 |
| 复用 | 需要改灯光或镜头参数时，先 `const {scene,views,quality}=createCityScene(plan)`，再从 `./atmos.js` 导入并调用 `await mountSpace(canvas,scene,views,quality)`。只用低层 API 时请自行响应减少动态效果偏好。 |

[雨天街口](https://devil-ps.github.io/atmos-engine/gallery/city.html?view=4&weather=rain) · [晴天俯视](https://devil-ps.github.io/atmos-engine/gallery/city.html?view=2&weather=clear) · [可直接编辑的 JSON](https://devil-ps.github.io/atmos-engine/gallery/blocks.json)

### 街区兼容模式

打开 [静态预览](https://devil-ps.github.io/atmos-engine/gallery/blocks.html?mode=preview) 可以先看两个机位，不会初始化 WebGL 或请求引擎。点击“启动轻量 3D”或直接打开 [轻量模式](https://devil-ps.github.io/atmos-engine/gallery/blocks.html?mode=lite) 会采用 eco 和 compact，停用交通、镜像、屏幕补光和天气动画。完整模式仍按 blocks.json 渲染。若浏览器禁用 WebGL 2 或加载外部文件失败，页面显示示例静态图和错误提示。

自定义街区发布前请替换 blocks-street.jpg 和 blocks-overhead.jpg，分别用自己的街区与鸟瞰截图。静态图不会随 JSON 自动更新。网络无法连接到 GitHub Pages 时，以上模式都无法从服务器获取页面。

## 用清单搭街区 / Build from data

For a new site run `node tools/scaffold.mjs blocks ../new-city`. Edit `blocks.json` only. Keep the top-level `seed` integer and `items` nonempty. Each item needs a `kind`. See `atmos.json → cityAssets.kinds` for defaults and inclusive limits. Use `city` for the prelit Palma demo. Its baked data is layout-specific.

每个资源都支持米制 `x,y,z` 和绕 Y 轴的 `rotation`，默认全为零。正角从 +Z 转向 +X，单位为度。固定种子和数组顺序可重现几何。按地块中心定位，自行留出路宽、行车间距和退界。资源不会避让或自动寻路。

| kind | 使用方法 |
| --- | --- |
| `building`、`hotel` | 楼房宽深各 12–60 米，层数 1–24，外立面样式 0–3，`color` 为 #rrggbb。远楼设 `detail:false`。酒店是 15 × 15 米的转角建筑。 |
| `road`、`intersection` | 直路沿 Z 轴，长 5–300 米，宽 6–32 米，两侧另有各 1.98 米人行道。路口自带场地、四条进路和信号灯，单个街区放一次即可。 |
| `tree`、`palm` | 用 `height` 与 `radius` 控制树高和冠幅半径。另可选 `shrub`，半径 0.4–2 米。 |
| `vehicle` | `model` 取 sedan、estate 或 taxi。车头默认朝 +Z，可改车漆 `color`。 |
| `terrace`、`skyline` | 露天咖啡座、街区外围远楼。 |

把下面的数组作为 `blocks.json` 的 `items`，或从脚本传给 `buildCity`。完整可运行页面在 [blocks.html](https://devil-ps.github.io/atmos-engine/gallery/blocks.html)。

```js
import { buildCity, cityMaterials } from "./city-assets.js";
const items = [
  {kind:"intersection"},
  {kind:"building", x:-17, z:-17, floors:4, style:2, color:"#e4b588"},
  {kind:"palm", x:-7, z:-14, height:6},
  {kind:"vehicle", x:2, z:-11, rotation:180, model:"taxi"}
];
const geometry = buildCity(items, {seed:42});
const surfaces = cityMaterials(); // { materials, pbr, urban }
```

也可从同一模块导入 `createCityAssets`，用 `createCityAssets({seed:42}).add(item).add(next).finish()` 生成一份可剔除、分级的索引网格。每个构建器只调用一次 finish。将 geometry 和展开的 surfaces 传给场景，沿用模板的 lighting、environment 和机位。需要整个 Palma 清单时，从 city 模板的 `district.js` 导入 `districtPlan()`，将返回值写入 blocks 的 items。保持内侧车道畅通。

## v0.9 写实街区与车流 / Urban effects and traffic

The **blocks** template accepts `{seed,items,urban,traffic}` in blocks.json. Leave traffic out for static scenes. The preconfigured four lanes and lights assume one unrotated intersection at the origin. For custom roads provide lanes in world XZ metres. Keep parked vehicles outside the travel lanes. Only static geometry enters the baker.

从完整工具包或已构建的仓库执行 `node tools/check-city.mjs ../new-city/blocks.json`。命令输出一行 JSON，列出静态三角形数、行驶车辆数、车辆三角形数及权重。参数错误返回非零退出码和错误信息。warnings 提示默认路口放置问题或停车中心距行车线不足 2.1 米。此检查不会启动浏览器，也不做完整碰撞检测。省略路径可检查随包模板。

将下面的 JSON 作为 `blocks.json` 可生成一条带双向车流的直街。把路的端点放在镜头范围外，车辆到达终点后会循环回起点。这个例子不需要 Palma 的光照文件。

```json
{
  "seed": 42,
  "items": [
    {"kind":"road","length":140},
    {"kind":"building","x":-15,"z":-9,"floors":4,"style":1},
    {"kind":"building","x":15,"z":-9,"floors":3,"style":2},
    {"kind":"palm","x":-6.8,"z":-9},
    {"kind":"shrub","x":-6.8,"z":-12}
  ],
  "urban": {"aging":0.85,"grime":0.9,"interiors":0.92,"haze":0.78},
  "traffic": {
    "period":16, "speed":1, "playing":true, "model":"sedan",
    "lanes":[
      {"from":[-1.8,-68],"to":[-1.8,68],"passes":[{"at":0,"color":"#c43822"},{"at":2,"color":"#e4d8bf"}]},
      {"from":[1.8,68],"to":[1.8,-68],"passes":[{"at":1,"color":"#146583"}]}
    ]
  }
}
```

- **外观**　`cityMaterials(urban)` 返回 materials、pbr、urban。四个权重均为 0–1，分别控制墙面老化、路面污渍、窗后室内视差和空气透视。0 保留基础材质与雾。生成器会为窗格和道路写入特殊 UV，切勿重新展开这些 UV。植被可组合 shrub、tree 与 palm。
- **交通**　`cityTraffic({speed:0.9})` 返回场景所需的 traffic 配置。省略 lanes 时采用模板十字路口及信号灯。自定义 lanes 使用直线循环，地面 y=0，period 是一圈秒数，at 是这辆车经过车道中点的秒数。速度倍率范围 0.1–3，车辆总数 1–128。自定义路线要自行安排相位和间距。车流共用一种车型，可选 sedan、estate、taxi。
- **播放**　Palma 页面 `?traffic=off` 保留暂停的车辆，`?traffic=on` 显式播放。默认尊重系统减少动态效果的设置。API 中省略 traffic 即不创建行驶车辆。`createDistrict({cars:false})` 同时隐藏停放和行驶车辆，停用对应烘焙。仅修改车流时间或颜色无需重烘。

在已有页面中，从 blocks 模板复用以下工厂。这里沿用模板的 lighting、environment、lens、views 和已有的 canvas。

```js
import { mountSpace } from "./atmos.js";
import { buildCity, cityMaterials, cityTraffic } from "./city-assets.js";

export async function mountBlocks(canvas, plan, lighting, environment, lens, views) {
  const scene = {
    ...cityMaterials(plan.urban),
    geometry: buildCity(plan.items, {seed:plan.seed}),
    lighting, environment, lens,
    traffic: plan.traffic ? cityTraffic({
      ...plan.traffic,
      playing: !matchMedia("(prefers-reduced-motion: reduce)").matches &&
               plan.traffic.playing !== false
    }) : undefined
  };
  const app = await mountSpace(canvas, scene, views, "auto");
  app.urban.set({haze:0.52, interiors:0.85});
  app.traffic?.setSpeed(0.85);
  return app;
}
```

用 `app.urban.read()` 读取当前权重，`app.urban.reset()` 恢复引擎默认值。用 `app.traffic.pause()`、`seek(3.2)`、`play()` 控制车流。批量做静帧时先暂停再定位时间。卸载页面时调用 `app.dispose()`。独立时间轴可用 `createTrafficController(cityTrafficConfig)` 的 advance(dt) 与 pose(i)，返回 x、z 及绕 Y 轴的弧度角。挂载后的时间由引擎驱动。

## 嵌入已有页面 / Embed a city

将 city 模板生成到独立的静态目录。不需要示例 UI 时，在该目录新建 `embed.js`，在目标页面用模块脚本加载它。给 canvas 设非零 CSS 高度和 `touch-action: none`。这里的贴图与 GI 相对于 `district.js` 解析，支持子路径部署。

```js
import { mountSpace } from "./atmos.js";
import { createDistrict, cityViews, cityLight } from "./district.js";

export async function mountCity(canvas) {
  const scene = createDistrict({ gi:true, traffic:{playing:!matchMedia("(prefers-reduced-motion: reduce)").matches} });
  const app = await mountSpace(canvas, scene, cityViews, "auto");
  return {
    overhead: () => app.show(1),
    afternoon: () => app.environment.set(cityLight.afternoon),
    amber: () => app.setLook({film:"amber", filmIntensity:0.7}),
    reset: () => app.orbit?.reset(),
    dispose: () => app.dispose()
  };
}
```

应用挂载后调用 `const city = await mountCity(canvas)`。组件卸载时执行 `city.dispose()`。同一画布只挂载一次。若需要多个画布，为每个画布创建新场景。引擎会释放几何和纹理。

## 修改范围 / Edit map

- **镜头**　`cityViews` 含眼睛位置 eye、目标 target、轨道距离和仰角范围。页面 `?view=1` 至 `4`，API `app.show(0)` 至 `app.show(3)`。镜头可拖动、双指或滚轮缩放、双击复位。角度单位为度。街区和俯视允许整周环绕，酒店与路口用 azimuth 限制水平角，避免进入建筑。零度朝 +Z，正角指向 +X。远裁面按米计，近裁面为 far / 1800。
- **街区**　`createDistrict({ seed: 208, cars: true, trees: true, gi: false })` 可改随机种子、隐藏车辆和树木。在 `districtPlan()` 编辑布局，在 `city-assets.js` 修改构件。非默认种子、隐藏车辆或树木时自动跳过 Palma 烘焙。手改布局或反照率时须自行关闭 `gi`，重烘后再开启。示例窗后使用虚拟房间，车流沿给定轨迹循环。
- **日照**　`?sky=noon`、`afternoon`、`evening`。太阳、天空和阴影实时更新。间接光按太阳方向混合天空、灯具和三个时段的太阳贡献。局部倒影使用固定午后环境图，随天空亮度和颜色变化。
- **调色**　`?film=coast`、`amber`、`neutral`。通过 `app.setLook({film:"coast",filmIntensity:0.8})` 动态调整，强度 0–1。原色档保留场景基础对比度和饱和度。
- **性能**　`?quality=auto`、`eco`、`high`。默认自适应。静态页面复用 `mountSpace` 的按需渲染，不需要再开逐帧循环。
- **材质**　`Batch.box(center,size,"#ffffff",pbrIds.concrete)` 的白色保留预设原色。运行时可用 `app.pbr.set("concrete",{ roughness: 0.72 })`。启用 PBR 需要 `scene.pbr`。混用旧材质时补齐清单中的 `legacyMaps`。积水平面反射和 pool 互斥。需要外部预设时另复制清单中的 profiles 文件。
- **资源路径**　普通模板贴图相对于 HTML 地址，改成跨目录引用时用 `new URL("./materials/surface.webp", import.meta.url).href`。生成器仅复制运行所需文件。烘焙器和文档留在独立包。

## 重烘焙 / Rebake

在完整工具包根目录中编辑 `district.js` 并使 `probeScene()` 与最终几何、材质和日照一致。使用 C++17 编译器和 Node 24 执行以下命令。把更新后的场景模块与 `gi/district*` 的 12 个文件一起复制回项目，恢复 `gi: true`。

```sh
g++ -std=c++17 -O3 tools/bake.cpp -o tools/bake
node tools/example-district.mjs
```

源码仓库的持久修改放在 `examples/gallery/`。从那里修改模板后重新构建工具包。在导出目录重烘后，将 5 对 .rgb/.dir、-radiance.png 和 -contact.png 复制回 `examples/gallery/gi/` 再构建。勿把 `web3d-kit/` 或 `dist/` 当成源码。

## 验收 / Verify

加载后检查资源请求、浏览器控制台和非空画面。对 city、blocks 与 starter 可等待 `body[data-ready="true"]` 再等时间采样稳定。用 390 × 844 竖屏与桌面分别切换视角，测试缩放与复位。仓库内的 `npm run build && npm test` 需要 Chromium。API 细节见[完整使用手册](https://devil-ps.github.io/atmos-engine/gallery/README.md)。

## 给其他 AI 的提示词 / Prompt

> 先读 https://github.com/Devil-Ps/atmos-engine 的 AI.md 和 atmos.json。下载独立工具包，用 blocks 模板生成新目录并编辑 blocks.json，用 city-scene.js 的统一接口设置机位、材质档位、天气和光照。复用内置渲染器、灯光、材质和控制器。保留近景与鸟瞰、手机触摸操作。根据我的项目需求填写 items、urban 和 traffic，自定义道路时设置相应的 lanes。需要 Palma 分时光照时改用 city 模板，改变布局后关闭旧 GI 或重烘。验证桌面和手机宽度，列出改动文件与实测限制。
