---
name: atmos-web3d
description: 基于本仓库的 Atmos WebGL2 渲染器制作或迭代可漫游建筑网页，复用光照、材质、手势和移动端优化。
---

先读 README.md、docs/kit.md 和 docs/rendering.md。检查 src/engine/renderer.ts 的 Space 接口与 src/scene/hall.ts 的工厂示例。

- 新场景保存在 src/scene。几何按米计、Y 轴朝上。使用 Batch 构建静态网格并提供可通行机位。保留旧场景以便回归。
- 公共能力放在 src/engine。新增材质时记录 surface 编号、UV 约定和阴影投射规则。新场景导出 probeScene()，在同一模块复用几何、探针范围、透光材质和主光方向。使用 npm run bake -- /src/scene/my-space.ts，核对 rgb 和 dir 两个文件。接触阴影脚本仍需按场景适配。
- 场景、输入和界面保持独立。灯光、视角、画质改变时触发缓存重绘。对减少动态效果和窄屏单独检查。
- 泳馆改动几何后执行 npm run contact，改动间接光源后执行 npm run bake。贴图来源和通道见 docs/materials.md。重新烘焙后运行 npm run build 和 npm test。检查桌面、竖屏、第二机位、鸟瞰横竖屏、水线、窗下近景与独立包展廊截图。需要性能结论时标明设备及实测方式，软件渲染截图仅用于画面检查。

- 新网页可用 npm run build:kit 导出独立引擎。参考 examples/gallery，改源码后运行 npm run build 与 npm test。不要在 dist 或 web3d-kit 中直接修改生成文件。
- 为新空间规划地面和高位机位，配置 orbit 和 detail，统一画质设置，按 docs/aerial.md 对照全精度截图。灯光、后期、材质优先通过 art 控制器与版本化配置共享，检查 JSON 往返。

- 需要环境照明时，参照 examples/gallery/sky.js 与 tools/example-daylight.mjs，复用 environment 控制器和环境 JSON。检查太阳时间、北向、方向样本、灯具分组和 GI 数据是否与建筑匹配。使用已有场景时不要复用其他网格的探针。分别验收室内和室外曝光过渡，锁定曝光后对照远近细节。

- 制作街景、产品或植被时，从 docs/kit.md 的 v0.7 接入示例和 examples/gallery/materials.js 开始。用 pbrIds 分配 13 至 19 号材质，保存 pbr 配置和原始 JSON。平面倒影与 pool 两者选一。植被按叶脉 UV 建模，薄玻璃保留透光编号。调整大面积反照率时可用 pbrAlbedos(profile) 更新烘焙输入。检查工作台与混合材质测试和手机端收起面板后的画面。

- v1.0 城市项目先读 AI.md 和 atmos.json 的 cityScene、cityAssets。优先从 city-scene.js 调用 mountCity(canvas, plan)，或用 createCityScene(plan) 生成配置。用版本 1 的 JSON 指定机位、天气、树种、外墙和屏幕光照。检查移动端加载 compact、晴雨切换与减少动态效果。用 blocks 模板编辑 blocks.json，或从 city-assets.js 调用 buildCity 与 cityMaterials。Palma 模板用 districtPlan 布置资源。几何或反照率变动后关闭旧 GI，在完整导出包里编译 tools/bake.cpp 后运行 node tools/example-district.mjs，替换 12 个 gi/district* 文件。npm run contact 用于泳馆。运行 tests/catalog.test.mjs、tests/city-lod.test.mjs 与 tests/city.test.mjs 检查清单、烘焙、分级及触控。

- 组合底层模块时复用 cityMaterials(urban)、buildCity(items) 和可选的 cityTraffic(options)。保留玻璃及道路 UV，停放和行驶车辆分开。默认车道和交通灯对应世界原点的十字路口，其他场景请使用 lanes。车流时间、速度和外观控制器使用方法见 AI.md。检查移动端的播放、暂停以及静态街区缓存命中。
