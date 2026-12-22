# Atmos AI 快速接入 / AI quick start

> WebGL 2 · ES modules · Three.js 已内置 · 米制 · Y 向上。先读本页和 [atmos.json](atmos.json)，按任务选择一个模板。只在修改引擎时阅读 TypeScript 与 GLSL。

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
| 城市鸟瞰、园区、地块 | `city` | `district.js` 管模型和机位，`city.js` 管交互，`city.css` 管样式 | [街区](https://devil-ps.github.io/atmos-engine/gallery/city.html) |
| 材质调试、导出参数 | `materials` | `specimens.js` 换样品，`materials.js` 接编辑器 | [材质](https://devil-ps.github.io/atmos-engine/gallery/materials.html) |
| 天空、昼夜、GI、水面 | `sky` | `terrace.js` 和 `sky.js` | [光照](https://devil-ps.github.io/atmos-engine/gallery/sky.html) |
| 普通建筑展廊 | `gallery` | `gallery.js` | [展廊](https://devil-ps.github.io/atmos-engine/gallery/) |

## 嵌入已有页面 / Embed a city

将 city 模板生成到独立的静态目录。不需要示例 UI 时，在该目录新建 `embed.js`，在目标页面用模块脚本加载它。给 canvas 设非零 CSS 高度和 `touch-action: none`。这里的贴图与 GI 相对于 `district.js` 解析，支持子路径部署。

```js
import { mountSpace } from "./atmos.js";
import { createDistrict, cityViews, cityLight } from "./district.js";

export async function mountCity(canvas) {
  const scene = createDistrict({ gi: true });
  const app = await mountSpace(canvas, scene, cityViews, "auto");
  return {
    overhead: () => app.show(1),
    afternoon: () => app.environment.set(cityLight.afternoon),
    reset: () => app.orbit?.reset(),
    dispose: () => app.dispose()
  };
}
```

应用挂载后调用 `const city = await mountCity(canvas)`。组件卸载时执行 `city.dispose()`。同一画布只挂载一次。若需要多个画布，为每个画布创建新场景。引擎会释放几何和纹理。

## 修改范围 / Edit map

- **镜头**　`cityViews` 含眼睛位置 eye、目标 target、轨道距离和仰角范围。页面 `?view=1` 至 `4`，API `app.show(0)` 至 `app.show(3)`。镜头可拖动、双指或滚轮缩放、双击复位。角度单位为度。街区和俯视允许整周环绕，酒店与路口用 azimuth 限制水平角，避免进入建筑。零度朝 +Z，正角指向 +X。远裁面按米计，近裁面为 far / 1800。
- **街区**　`createDistrict({ seed: 208, cars: true, trees: true, gi: false })` 可改随机种子、隐藏车辆和树木。核心建筑见 `hotel()` 与 `building(x,z,width,depth,floors,color,style)`。修改布局时先关闭 `gi`。换地块后旧的街区探针不再匹配。示例为静态虚构街区，窗户为不透明反光面，车辆不模拟交通。
- **日照**　`?sky=noon`、`afternoon`、`evening`。太阳、天空和阴影实时更新。示例的间接光基于午后静态烘焙，随天光调色。需要分时光照时参考 sky 模板。
- **性能**　`?quality=auto`、`eco`、`high`。默认自适应。静态页面复用 `mountSpace` 的按需渲染，不需要再开逐帧循环。
- **材质**　`Batch.box(center,size,"#ffffff",pbrIds.concrete)` 的白色保留预设原色。运行时可用 `app.pbr.set("concrete",{ roughness: 0.72 })`。启用 PBR 需要 `scene.pbr`。混用旧材质时补齐清单中的 `legacyMaps`。积水平面反射和 pool 互斥。需要外部预设时另复制清单中的 profiles 文件。
- **资源路径**　普通模板贴图相对于 HTML 地址，改成跨目录引用时用 `new URL("./materials/surface.webp", import.meta.url).href`。生成器仅复制运行所需文件。烘焙器和文档留在独立包。

## 重烘焙 / Rebake

在完整工具包根目录中编辑 `district.js` 并使 `probeScene()` 与最终几何、材质和日照一致。使用 C++17 编译器和 Node 执行以下命令。把更新后的模块和 `gi/district.rgb`、`gi/district.dir` 一起复制回项目，恢复 `gi: true`。

```sh
g++ -std=c++17 -O3 tools/bake.cpp -o tools/bake
node tools/example-district.mjs
```

源码仓库的持久修改放在 `examples/gallery/`。从那里修改模板后重新构建工具包。在导出目录重烘后，将两个探针文件复制回 `examples/gallery/gi/` 再构建。勿把 `web3d-kit/` 或 `dist/` 当成源码。

## 验收 / Verify

加载后检查资源请求、浏览器控制台和非空画面。对 city 与 starter 可等待 `body[data-ready="true"]` 再等时间采样稳定。用 390 × 844 竖屏与桌面分别切换视角，测试缩放与复位。仓库内的 `npm run build && npm test` 需要 Chromium。API 细节见[完整使用手册](https://devil-ps.github.io/atmos-engine/gallery/README.md)。

## 给其他 AI 的提示词 / Prompt

> 先读 https://github.com/Devil-Ps/atmos-engine 的 AI.md 和 atmos.json。下载独立工具包，用 city 模板生成新目录，复用内置渲染器、灯光、材质和控制器。保留近景与鸟瞰、手机触摸操作。将场景改成我的项目需要的街区，改变布局后关闭旧 GI 或重烘。验证桌面和手机宽度，列出改动文件与实测限制。
