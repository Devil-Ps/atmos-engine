# Atmos Web3D Kit v1.0.0

## AI 与城市模板

先读 [AI 接入指南](https://devil-ps.github.io/atmos-engine/AI.md) 和 [资源清单](https://devil-ps.github.io/atmos-engine/atmos.json)，独立包根目录也有相同的 AI.md 和 atmos.json。执行 `node tools/scaffold.mjs city ../palma-site`，将生成目录交给静态服务器。模板名换成 `starter` 可生成最小产品页。现有目录不会被覆盖。

[棕榈街区](https://devil-ps.github.io/atmos-engine/gallery/city.html) 的 `district.js` 同时供浏览器和离线脚本调用。默认 `createDistrict()` 不加载 GI，示例页显式使用 `createDistrict({gi:true})` 加载对应的 26 × 12 × 26 探针场。改动几何或材质后请查看 AI.md 的重烘说明。间接光混合天空、灯具与三个太阳方向的贡献，街区反射与地面接触遮蔽采用离线图。建筑窗格、车辆和棕榈树以鸟瞰展示为目标，窗户支持室内视差，行驶车辆按车道时间表循环。

`Space.lens` 可选配置 `{fov:41, portraitFov:57, far:216}`，单位为度与米。宽高比低于 0.75 时使用竖屏角度。远近裁面比例保持 1800。近景可传 `orbit.azimuth: [2, 88]`，相机相对于焦点的水平角从 +Z 向 +X 增加，范围 −180 到 180 度。省略时可连续绕行。批量生成街区时可使用 `Batch.addPacked(geometry, levels)`，传入索引网格及 Float32 的 position、normal、uv、surface 属性，最后一项为线性 RGB 乘色及材质编号。按街区切块有利于视锥剔除。表面编号在同一三角形内保持一致。

## 快速开始

打开 [日晷展廊](https://devil-ps.github.io/atmos-engine/gallery/) 查看示例。[下载最新独立包](https://devil-ps.github.io/atmos-engine/atmos-web3d-kit.zip)，内含 Three.js、引擎、材质和一个无需泳池、烘焙文件或框架的示例。将整个目录交给静态服务器即可运行。也可在解压后的目录执行 `python3 -m http.server 3000`，然后打开 http://localhost:3000/ 。直接双击 HTML 会受浏览器本地模块权限限制。

从仓库构建时执行 `npm ci` 和 `npm run build:kit`，输出目录为 `web3d-kit`。执行 `npm run build` 还会把示例同步到 `dist/gallery/`。每次构建都会重新生成产物。请在仓库的 `examples/gallery/` 或你自己的项目中修改示例。

## v1.0 场景接口

新项目用 blocks 模板。按 [完整示例](AI.md) 填写 version、items、views、weather、quality、textures、screenLight 和 traffic。从 city-scene.js 导入 mountCity，调用 `const app=await mountCity(canvas,plan)`，切换天气用 `app.weather.set("rain",2)`。卸载时调用 `app.dispose()`。离线校验和运行页面均经过 createCityScene。只有 city 模板携带 Palma 的预烘焙光照。

默认手机加载 384 像素表面图，电脑加载 1024 像素版本。保留两个版本、urban.png 和 canopy.png。工具包根目录运行 `node tools/canopy-map.mjs` 重新生成叶簇，运行 `node tools/surface-maps.mjs materials/surface-hd.webp --hd` 用 ImageMagick 生成高清表面。

## v0.9 城市控制器

`cityMaterials({aging:0.8,grime:0.9,interiors:1,haze:0.7})` 返回可展开至场景的 materials、pbr、urban。配置只影响当前画布。用 `app.urban.set({aging:0.65})` 修改单项，`read()` 获取快照，`reset()` 恢复默认。四项都是 0–1，越界或未知字段会让整个修改失败。交付时保留 materials/urban.png 与 materials/surface.webp。需要重新生成雨痕、污渍和裂纹通道时在工具包根目录运行 `node tools/urban-map.mjs`。

`cityTraffic({playing:false,model:"estate",speed:0.85})` 返回一个 traffic 配置，赋给 scene.traffic 后挂载。默认十字路口位于原点。交通层需要 PBR，读取静态场景深度，独立绘制行驶车辆、近似投影和信号灯。通过 `app.traffic.play()` 和 `pause()` 控制，`seek(4)` 跳到第 4 秒。自定义直线路线与 blocks.json 的完整示例见 AI.md。每条路线在端点循环，给端点留出镜头外空间。移动的车辆不写入烘焙贴图，无法在这些贴图中投射动态反射。

默认城市示例跟随减少动态效果偏好，`?traffic=off` 从暂停状态启动。用 `createDistrict({gi:true,traffic:true})` 加载带车流的 Palma。省略 traffic 时没有动态层。仿真交通和控制器只对创建它们的画布有效，卸载时调用 app.dispose()。

## v0.8 城市与调色

运行 `node tools/scaffold.mjs blocks ../new-city`。用 `blocks.json` 的 items 布置场景，`city-assets.js` 提供 `buildCity`、`createCityAssets` 与 `cityMaterials`。坐标单位为米，绕 Y 轴旋转用度。查看 atmos.json 的 cityAssets 以获取十类资源的范围与默认值。新布局默认独立于 Palma 烘焙。

`app.setLook({film:"coast",filmIntensity:0.8})` 控制阴影与亮部色调、高光压缩和暗角。film 可选 neutral、coast、amber，强度 0–1。直接给 `scene.look` 传入同样字段可指定首帧效果。

若有对应烘焙，在 `scene.pbr` 上配置 `radiance:{url,position:[0,5,0],halfSize:[18,17,18],strength:0.86}` 和 `groundOcclusion:{url,span:64,strength:1}`。两项可独立省略，strength 为 0–1。position 是探针位置和校正盒中心，halfSize 是半边长。地面图覆盖世界原点周围 span 米见方的 XZ 平面。用 `bakeLocalLighting(scene,{position:[0,5,0],span:64})` 生成两张匹配的图，参数与文件格式见 tools/probes.mjs。脚本用 Node 24 运行。

## v0.7 材质工作台

[打开编辑器](https://devil-ps.github.io/atmos-engine/gallery/materials.html) · [鸟瞰](https://devil-ps.github.io/atmos-engine/gallery/materials.html?view=aerial) · [积水近景](https://devil-ps.github.io/atmos-engine/gallery/materials.html?material=puddle)

在独立包的静态服务器打开 `materials.html`。点击下方色样切换材质和近景，再切到全景或鸟瞰查看它在环境里的表现。横向滑动可看全七项。手机点「调参数」展开面板。顶部可切七种环境和三档画质。导入或导出 JSON 时仅操作本地文件，刷新页面前请导出要保留的修改。用「复位」恢复当前材质的初始参数，撤销与重做最多保留 40 步。

只要一个渲染视口时，复制 `atmos.js`、`materials/`、`three-LICENSE.txt`，保留版本化预设时另带 `pbr/`。使用现成界面时再复制 `materials.html`、`materials.js`、`materials.css`、`specimens.js`。生产页面可以完全省略编辑器。下面的模块脚本假定页面有一个设好尺寸和 `touch-action: none` 的 canvas 及一个空的 div#editor。

```js
import { Batch, SphereGeometry, pbrIds, environments, mountSpace,
  mountMaterialEditor } from "./atmos.js";

const b = new Batch();
b.box([0, -0.1, 0], [12, 0.2, 12], "#ffffff", pbrIds.puddle);
b.add(new SphereGeometry(0.85, 96, 48), [0, 0.85, 0], "#ffffff", pbrIds.carPaint);
const app = await mountSpace(document.querySelector("canvas"), {
  geometry: b.finish(),
  materials: { age: "materials/age.webp", relief: "materials/relief.webp" },
  pbr: {
    map: "materials/surface.webp",
    studio: 0.65,
    reflection: { width: 12, length: 12, level: 0 },
  },
  environment: environments.afternoon,
  lighting: { room: [12, 6, 12], sun: [-1, 0.48, 0.4], sunPower: 3.2 },
}, [
  { name: "近景", eye: [0, 1.3, 3], target: [0, 0.8, 0], orbit: {distance:[1.3,10]} },
  { name: "鸟瞰", eye: [2, 6, 2], target: [0, 0, 0], orbit: {distance:[2,12]} },
]);

const editor = mountMaterialEditor(document.querySelector("#editor"), app.pbr,
  { initial: "carPaint" });
app.pbr.set("carPaint", { color: "#94251a", coat: 0.96 });
app.pbr.set("puddle", { coverage: 0.55, wetness: 0.9 });
// app.show(1)
// 在组件卸载时依次调用 editor.dispose() 和 app.dispose()
```

独立包附生成脚本和现成的贴图。需要重新生成时，在安装 Node.js 与 ImageMagick 的环境里，从独立包根目录运行 `node tools/surface-maps.mjs materials/surface.webp`。此操作会覆盖原图。

每个实例有自己的参数。给 `pbr.profile` 传入完整库可更改复位起点。挂载后也可读取整库 `app.pbr.read()`，再用 `app.pbr.replace(profile)` 恢复。单项文件结构为 `{version:1,name,material}`，整库为 `{version:1,surfaces}`。校验会拒绝缺少字段、颜色错误或参数越界的配置。面板接受最大 64 KiB 的 JSON。旧的美术面板和环境面板使用独立格式。

```js
// 复用美术人员导出的整库或单项
import { validateMaterial, surfaceNames } from "./atmos.js";
const preset = await (await fetch("pbr/library.json")).json();
app.pbr.replace(preset);
const item = await (await fetch("pbr/metal.json")).json();
if (item.version === 1 && surfaceNames.includes(item.name))
  app.pbr.set(item.name, validateMaterial(item.material));
```

| 材质槽 | 表现和建模约定 |
| --- | --- |
| 13 wetAsphalt | 湿润沥青的坑蚀、法线和水膜由打包图驱动。湿润度控制整体变暗，覆盖率控制积水区域。 |
| 14 puddle | 使用相同湿地模型，预设更光滑的水膜和更高的覆盖率。倒影需配置水平反射面。 |
| 15 carPaint | 金属底色、细颗粒和透明清漆高光。用光滑顶点法线，曲面保留足够分段。 |
| 16 glass | 薄玻璃按折射率计算菲涅耳反射，透射率控制透明混合。推荐薄盒。无厚度折射，多层交叉未逐片排序。 |
| 17 metal | 拉丝、氧化变色与局部粗糙度。金属度影响镜面颜色与漫反射占比。 |
| 18 concrete | 孔洞、骨料与纵向水渍。调整风化、贴图周期和凹凸强度。 |
| 19 foliage | 叶脉、逆光透射与枯黄叶尖。UV 的 U 横穿中脉，V 从根部 0 到叶尖 1。使用有轮廓的双面几何，反面独立法线。 |

材质按顶点颜色相乘，白色保留预设原色。每个三角形只使用一个整数编号。每个槽在同一实例中共享一组参数。通用纹理按世界坐标主轴投影，周期单位为米。复杂曲面可能出现投影接缝。只用上述材质和灯带时显式提供 `pbr.map` 就可跳过旧贴图请求。新旧材质混搭时保留两张旧图。不开启 `pbr` 的页面沿用原渲染路径。

`studio` 为附加柔光箱反射的强度，默认 0，户外环境可保持关闭。地面倒影只支持一个以 XZ 原点为中心的水平矩形，尺寸应覆盖湿地。平面顶面须在 level 上下 3.5 厘米内且接近朝上。它与 `pool` 共用一次镜像渲染，二者不能同时配置。省略 reflection 仍有解析天空和地面反射。湿度归零会停用相应湿地倒影。

离线烘焙脚本可以从 `atmos.js` 导入 `pbrAlbedos`，在 `bakeProbes` 的配置中传入 `albedos: pbrAlbedos(profile)`。这是按槽估算的线性漫反射率，未计入每个物件的顶点染色和局部风化。玻璃默认作为透光窗口处理，若自定义 windows 列表请保留 16。材质修改会立即刷新着色与反射，已烘焙的间接光需要按需重烘。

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

下载包或运行 `npm run build:kit` 后进入 web3d-kit 目录。以下步骤使用 Node 24 和 C++17，在 Linux 上验证过。只在制作阶段运行，网页无需编译器。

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

在引擎源码仓库里也可以导出 `probeScene()`，运行 `npm run bake -- /src/scene/my-space.ts`。烘焙处理静态漫反射，编辑器调色不会重新计算遮挡与反弹路径。移动光源、改变开窗或大幅更改材质反照率后请重新烘焙。城市地面接触阴影由独立包的 bakeLocalLighting 生成。泳馆的三维遮蔽场工具在源码仓库内维护。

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
