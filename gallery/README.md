# Atmos Web3D Kit v0.4

## 快速开始

打开 [日晷展廊](https://devil-ps.github.io/atmos-engine/gallery/) 查看示例。下载的独立包已包含 Three.js、引擎、材质和一个无需泳池、烘焙文件或框架的示例。将整个目录交给静态服务器即可运行。也可在解压后的目录执行 `python3 -m http.server 3000`，然后打开 http://localhost:3000/ 。直接双击 HTML 会受浏览器本地模块权限限制。

从仓库构建时执行 `npm ci` 和 `npm run build:kit`，输出目录为 `web3d-kit`。执行 `npm run build` 还会把示例同步到 `dist/gallery/`。每次构建都会重新生成产物。请在仓库的 `examples/gallery/` 或你自己的项目中修改示例。

## 制作下一个页面

1. 复制 `index.html`、`gallery.js`、`atmos.js`、`materials/` 和 `three-LICENSE.txt`。多个网页可共享同一份引擎和贴图。设置画布宽高和 `touch-action: none`，保留页面其他区域的滚动。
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
- `lighting.room` 是宽高长，`sun` 是指向太阳的方向。可选 `glass` 为窗面纹理，`windows` 为窗距、窗宽、窗台高度、窗高。光照场 `irradiance` 和遮蔽场 `visibility` 可省略。更换几何后请重新烘焙或省略这两项。未烘焙的示例采用解析环境光。引擎假设光源和建筑静止。
- `mountSpace` 只在转向、切换和累积采样时绘制。需要持续水波和行走时使用 `createRenderer(canvas, scene)`，自行更新相机并调用 `render(dt, changed, interactive)`。参考[泳馆入口](https://github.com/Devil-Ps/atmos-engine/blob/main/src/main.ts)。
- 可选 `pool` 定义以原点为中心的矩形水池，必填 width、length、level、depth，可配置 ior、absorption、lanePitch。需提供封闭的池壁和池底几何。
- 运行要求 WebGL 2。保留 Three.js 许可。打包材质来自 Poly Haven 的 CC0 扫描，详见[资源来源与通道](https://github.com/Devil-Ps/atmos-engine/blob/main/docs/materials.md)。
