# Atmos Web3D Kit v0.6

## 快速开始

打开 [日晷展廊](https://devil-ps.github.io/atmos-engine/gallery/) 查看示例。[下载最新独立包](https://devil-ps.github.io/atmos-engine/atmos-web3d-kit.zip)，内含 Three.js、引擎、材质和一个无需泳池、烘焙文件或框架的示例。将整个目录交给静态服务器即可运行。也可在解压后的目录执行 `python3 -m http.server 3000`，然后打开 http://localhost:3000/ 。直接双击 HTML 会受浏览器本地模块权限限制。

从仓库构建时执行 `npm ci` 和 `npm run build:kit`，输出目录为 `web3d-kit`。执行 `npm run build` 还会把示例同步到 `dist/gallery/`。每次构建都会重新生成产物。请在仓库的 `examples/gallery/` 或你自己的项目中修改示例。

## 制作下一个页面

1. 复制 `looks/`、`index.html`、`gallery.js`、`atmos.js`、`materials/` 和 `three-LICENSE.txt`。多个网页可共享同一份引擎和贴图。设置画布宽高和 `touch-action: none`，保留页面其他区域的滚动。
2. 在 `gallery.js` 里用 `Batch.box`、`bar`、`add` 换掉建筑和物件。单位为米，Y 轴向上，地面 Y 为零。地面中心位于原点。颜色按十六进制 sRGB 输入。材质使用 `finishes` 中的属性名。
3. 修改 `materials`、`lighting` 和 `cameras`。贴图路径相对网页地址解析。只使用无水空间时省略 `pool`。下例假设已有一个画布和模块脚本。

```js
import { Batch, finishes, mountSpace } from "./atmos.js";
const b = new Batch();
b.box([0, -0.1, 0], [8, 0.2, 10], "#bfad91", finishes.plaster);
b.box([0, 2, -4.9], [8, 4, 0.2], "#425950", finishes.plaster);
b.box([0, 0.6, 0], [1, 1.2, 1], "#b77a36", finishes.gilt);
const scene = {
  geometry: b.finish(),
  materials: {
    age: "./materials/age.webp", relief: "./materials/relief.webp",
    weathering: 0.25, tileMeters: [0.16, 0.35]
  },
  lighting: {
    room: [8, 4, 10], sun: [-1, 0.72, 0.3],
    sunPower: 3.4, exposure: 1.0, bloom: 0.065, shafts: 0.2
  }
};
const app = await mountSpace(document.querySelector("canvas"), scene,
  [{name: "展台", eye: [2, 1.6, 3], target: [0, 0.8, 0]}]);
```

`app.show(index)` 切换机位，`setExposure(value)` 调曝光，`setQuality("auto" | "eco" | "high")` 调画质。卸载时调用 `app.dispose()`，同时释放传入的几何体与纹理。不要跨实例共享这些 GPU 对象。

## 资源与边界

- `materials` 管理表面纹理、磨损和两种砖的实际边长。可选 `sign` 为带透明度的文字纹理。材质库支持 plain、plaster、tile、deck、metal、glass、lamp、print、wood、skylight、gilt、grate、ring。
- `lighting.room` 是宽高长，`sun` 是指向太阳的方向。可选 `glass` 为窗面纹理，`windows` 为窗距、窗宽、窗台高度、窗高。光照场 `irradiance` 和遮蔽场 `visibility` 可省略。更换几何后请重新烘焙或省略这两项。未烘焙的示例采用解析环境光。未提供 environment 时沿用固定光源。启用昼夜时可以移动太阳，建筑仍按静态处理。
- `mountSpace` 只在转向、切换和累积采样时绘制。需要持续水波和行走时使用 `createRenderer(canvas, scene)`，自行更新相机并调用 `render(dt, changed, interactive)`。参考[泳馆入口](https://github.com/Devil-Ps/atmos-engine/blob/main/src/main.ts)。
- 可选 `pool` 定义以原点为中心的矩形水池，必填 width、length、level、depth，可配置 ior、absorption、lanePitch。需提供封闭的池壁和池底几何。
- 运行要求 WebGL 2。保留 Three.js 许可。打包材质来自 Poly Haven 的 CC0 扫描，详见[资源来源与通道](https://github.com/Devil-Ps/atmos-engine/blob/main/docs/materials.md)。

## 跨项目使用灯光、后期与材质

[打开美术编辑器](https://devil-ps.github.io/atmos-engine/?view=5&studio=1)，在灯光、后期、材质三个面板调节，滚动到面板下方导出 JSON。在另一个项目里，用同一份引擎导入即可。独立包的 `looks/` 下有日光 daylight、金色时刻 golden、阴天 overcast、蓝调时刻 blueHour 四份完整参数。每个页面仅需一份控制器，UI 可选。

在上文示例末尾添加以下代码，并在 HTML 放置一个深色背景的 `<div id="art"></div>`。

```js
import { mountArtEditor, presets, validateProfile } from "./atmos.js";
app.art.set(presets.golden);
app.art.set({
  wetness: 0.6, relief: 1.1,
  materials: { gilt: { tint: "#ffdfae", roughness: 0.08 } }
});
const editor = mountArtEditor(document.querySelector("#art"), app.art);

async function loadProfile(url) {
  const response = await fetch(url);
  if (!response.ok) throw Error("无法加载美术参数");
  app.art.set(validateProfile(await response.json()));
}
// await loadProfile("./looks/blueHour.json");
// 卸载时依次调用 editor.dispose() 和 app.dispose()
```

- `presets` 中的配置只更新光照和后期，保留已有材质。导入完整配置会覆盖材质。`app.art.set(patch)` 浅合并字段，修改单种材质时可先读取 `app.art.read().materials` 再写回。染色为 sRGB 乘色，粗糙度为加法偏移。`app.art.reset()` 恢复创建时的设置。`app.art.subscribe(fn)` 返回取消订阅函数。
- JSON 第 1 版保存光源强度和冷暖、环境光、间接光强度、空气透视、光束、曝光、泛光、饱和度、对比度、磨损、瓷砖湿度、整体凹凸、整体粗糙度和各材质样式。画质档、机位、纹理、太阳方向、烘焙数据和调试开关随场景独立管理。额外的线性 RGB 白平衡可通过 `app.setLook({balance:[1,0.98,0.96]})` 指定，不写入 JSON。
- 创建场景时可指定 `materials.textureMeters` 控制凹凸与磨损贴图周期，`anisotropy` 限定斜视过滤，`reliefStrength`、`roughnessBias`、`wetness` 设置初值。`lighting.skyTint` 为天空线性 RGB，`ambient` 是间接照明的总体倍率。`bounceStrength` 仅影响已加载的探针场。

## 鸟瞰与动态细节

用下列机位替换最小示例中的机位。单指或鼠标拖动环绕，双指捏合或滚轮缩放，双击复位。距离、仰角和阻尼时间的单位分别是米、度和秒。bounds 限制眼点活动范围，场景内部障碍物需要另行避让。

```js
const view = {
  name: "展台俯视", eye: [2, 3, 3], target: [0, 0.8, 0],
  orbit: { distance: [1.2, 5], elevation: [8, 85], damping: 0.12,
           bounds: { min: [-3.8, 0.3, -4.5], max: [3.8, 3.9, 4.5] } }
};
```

`Batch.finish()` 保留各部件的空间范围。规则柱体、球体、圆环和管道支持自动简化。自定义网格可给 `Batch.add` 的第六个参数传入从细到粗的 `[{indices, errorMeters}]`，使用部件局部顶点索引和递增的几何偏差。合并后的几何需直接交给渲染器，克隆或序列化会丢失分级信息。

`scene.detail = {errorPixels: 0.6, cull: true}` 可以覆盖画质档的投影误差预算。用 `app.details.primary` 读取主视图统计，`app.details.reflection` 查看倒影。`app.setDetail(false)` 临时恢复完整几何，便于像素对比。初始化时设置 `detail: false` 则不创建动态索引。静态网页在累积完成或画布离屏时暂停请求新帧。

## 在新项目里烘焙 GI

下载包或运行 `npm run build:kit` 后进入 web3d-kit 目录。以下步骤使用 Node 22.12+ 和 C++17，在 Linux 上验证过。只在制作阶段运行，网页无需编译器。

```sh
g++ -O3 -std=c++17 tools/bake.cpp -o tools/bake
node tools/example-bake.mjs
```

默认示例与上面的展台网格匹配。把下列配置放在创建 app 之前，调整时保持烘焙与渲染的几何、房间、太阳方向、网格数量和空间范围一致。

```js
scene.lighting.irradiance = {
  url: "./studio.rgb", direction: "./studio.dir",
  size: [9, 5, 11], extent: [8, 4, 10]
};
```

实际项目可在浏览器和离线脚本里共用一个无 DOM 依赖的建模函数。在 `tools/example-bake.mjs` 给 `bakeProbes` 传入几何及配置。可按材质编号指定线性反照率 albedos、发光颜色 emitters、可透过直射光的 windows 编号数组。输出目录须已存在。探针场中心在 [0, room[1]/2, 0]。没有方向文件时省略 direction 即可使用无方向探针。

在引擎源码仓库里也可以导出 `probeScene()`，运行 `npm run bake -- /src/scene/my-space.ts`。烘焙处理静态漫反射，编辑器调色不会重新计算遮挡与反弹路径。移动光源、改变开窗或大幅更改材质反照率后请重新烘焙。接触阴影的离线工具仍在源码仓库内单独维护。

## v0.6 环境控制器

打开 [环境光照实验室](https://devil-ps.github.io/atmos-engine/gallery/sky.html)。解压独立包后也可通过本地服务器访问 `sky.html`。切换露台、廊内、鸟瞰和材质近景，拖动时间或点播放。手机上点「收起环境设置」切换机位。示例的 `terrace.js` 只负责建模和空间尺寸，`sky.js` 连接渲染器与控制器，`gi/` 是该网格的光照资源。

### 接入已有项目

沿用上面的 scene 和 canvas。替换原来的 mountSpace 调用，在 HTML 添加深色背景的 `<div id="sky-panel"></div>`。同一画布只挂载一次。

```js
import { environments, mountEnvironmentEditor, validateEnvironment } from "./atmos.js";
scene.environment = { ...environments.sunset, latitude: 43.8, day: 81, north: 0 };
const app = await mountSpace(document.querySelector("canvas"), scene, [
  { name: "展台", eye: [2, 1.6, 3], target: [0, 0.8, 0] }
]);
const skyPanel = mountEnvironmentEditor(document.querySelector("#sky-panel"), app.environment);
app.environment.set({ hour: 16.5, cloud: 0.15, autoExposure: true });
// app.environment.play(0.5);
// app.environment.pause();
async function loadEnvironment(url) {
  const response = await fetch(url);
  if (!response.ok) throw Error("环境文件加载失败");
  const data = validateEnvironment(await response.json());
  app.environment.pause();
  app.environment.set(data);
}
// await loadEnvironment("./environments/marine.json");
// 卸载时依次调用 skyPanel.dispose() 和 app.dispose()
```

|资源|对应条件|
|---|---|
|dawn、coast、afternoon|清晨、晴朗正午、午后斜射光|
|marine、sunset、twilight、night|海雾、日落、暮光、夜晚|

`environments` 预设只修改 hour、cloud、turbidity。下载包 `environments/*.json` 与环境面板导出的是含位置和曝光的完整配置，使用 `validateEnvironment` 校验。v0.5 的 `looks/*.json` 仍由美术编辑器管理，负责材质、光照倍率和后期。独立保存两份文件可以让同一套材质复用不同的天气和时段。

- `hour` 是当地真太阳时，12 为太阳正午。day 是 1 至 365 的日序，latitude 为纬度。默认 +X 向东、+Y 朝上、+Z 向南。north 以度为单位绕 +Y 旋转光照坐标系。cloud 范围 0 至 1，turbidity 范围 1 至 10。
- `minEV` 与 `maxEV` 限制自动补偿的档数，默认 −1.65 至 +1.35。brighten 和 darken 为进入暗处、进入亮处的过渡秒数。美术编辑器里的曝光继续用作手动倍率。跨机位做严格的画质对照时可用 `autoExposure: false` 固定曝光。
- `createEnvironment(options)` 可单独使用。read、set、reset、subscribe 用于读写与订阅。sample 返回太阳方向、高度、光谱近似颜色、环境倍率等。play 接收每秒推进的模拟小时数，默认 0.5。独立驱动时在循环里调用 advance(dt, hz)。mountSpace 与 createRenderer 已内置推进逻辑，避免重复调用。跨午夜循环同一个日序。
- 自建循环使用 `render(dt, changed, interactive, elapsed)`。最后一个参数是自上帧经过的秒数，可在暂停水波时仍推进时钟。使用 `needsRedraw` 判断是否继续调度，并在环境订阅回调中唤醒休眠的页面。引擎还单独导出 sampleSky、skyGLSL、createExposureMeter、adaptationGLSL 和 loadTransport，供自定义渲染流程使用。

密闭室内如果只从玻璃表面显示天空，可以设置 `scene.skyBackground = false` 省去主相机和镜像的背景绘制。露天或有开口的场景保留默认值。

### 多时段 GI 资源

从独立包根目录执行以下命令可以重建测试页资源。

```sh
g++ -O3 -std=c++17 tools/bake.cpp -o tools/bake
node tools/example-daylight.mjs
```

在自己的项目中，共用 `room`、`size`、`extent`、`suns` 和静态几何。参考 `tools/example-daylight.mjs` 调用 `bakeDaylight`。把天空发光面填入 emitters，人工光源填入 daylight.lamps，向量数组 daylight.suns 使用场景坐标。输出前缀例如 `gi/terrace`，目录需存在。

```js
import { daylightField } from "./atmos.js";
// 在 mountSpace 之前配置。只使用和烘焙场景一致的光照文件。
scene.lighting.irradiance = daylightField("./gi/terrace", size, extent, suns);
```

每组提供 .rgb 和 .dir。基础文件是天光，-lamps 是灯具，-sun0、-sun1 等按输入顺序保存各太阳方向的反弹。已验证完全遮挡的方向可放在 daylightField 的第五个数组参数中，只参与权重计算，省去对应文件。更换网格、开窗、发光物体、主材质反照率或方向样本后重新烘焙。未提供探针时仍可使用解析天空、实时直射阴影和自动曝光。旧单组探针随天空颜色缩放，不会自动获得独立灯具与太阳方向数据。
