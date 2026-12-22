# Atmos Engine v1.0.0 · Web 3D 美术工具包

为桌面和手机网页提供可复用的光照、材质、后期、相机和细节分级模块。用 TypeScript、Three.js、WebGL 2 和自写 GLSL 渲染，C++ 在离线阶段烘焙间接光。首个空间 **Bains du Midi** 为原创程序化建筑。模型、材质噪声、光照和环境音均在本项目生成，纹理细节来自四组 CC0 材质，运行时无需第三方资源服务器。

## 给 AI 的入口 / Start here

[AI 接入指南](AI.md) · [模板与资源清单](atmos.json) · [llms.txt](llms.txt) · [AGENTS.md](AGENTS.md) · [下载完整工具包](https://devil-ps.github.io/atmos-engine/atmos-web3d-kit.zip)

让 AI 先读 `AI.md` 和 `atmos.json`，按任务选择 `starter`、`blocks`、`city`、`materials`、`sky` 或 `gallery`。在解压后的 `web3d-kit` 根目录中执行以下命令。源码仓库需要先运行 `npm ci` 和 `npm run build:kit`。

```sh
node tools/scaffold.mjs city ../palma-site
python3 -m http.server 3000 --directory ../palma-site
```

打开 <http://localhost:3000/>。目标目录必须为新目录。命令只复制对应模板及依赖，输出 `index.html`。已有网页可直接嵌入画布，接法见 [AI.md](AI.md)。需要从简单产品展示开始时，将命令中的 `city` 换成 `starter` 并换一个目录。

## v1.0 · 从街景到鸟瞰

[雨后街区](https://devil-ps.github.io/atmos-engine/gallery/city.html) · [雨天路口](https://devil-ps.github.io/atmos-engine/gallery/city.html?view=4&weather=rain) · [晴天俯视](https://devil-ps.github.io/atmos-engine/gallery/city.html?view=2&weather=clear) · [统一接口](examples/gallery/city-scene.js) · [可运行配置](examples/gallery/blocks.json)

![雨天街口的路面反射与酒店立面](docs/city-rain.jpg)

从 `blocks` 模板开始，AI 只需改 `blocks.json` 就能布置道路、建筑、植物、车流、机位和天气。用 `node tools/check-city.mjs ../new-city/blocks.json` 校验。嵌入其他网页可直接使用 `mountCity(canvas, plan)`。要在挂载前调整引擎参数，使用 `createCityScene(plan)`。

- 建筑生成器增加窗框、店面、栏杆和三种表面。榕树、橡树、柏树共用分枝与叶簇模块，近处看得到棕榈羽片间的空隙。
- 四种天气可平滑切换。积水反射周围的静态建筑，近处的遮蔽与颜色反弹根据深度和 HDR 画面估计。Palma 的五层光照、局部探针和接触阴影已随新几何重烘。
- 手机优先加载轻量贴图，拖动时简化光照，停下后恢复。详见[性能预算](docs/performance.md)、[材质生成](docs/materials.md)和[渲染限制](docs/rendering.md)。

## v0.9 · 街区外观和动态交通

[车流鸟瞰](https://devil-ps.github.io/atmos-engine/gallery/city.html?traffic=on) · [酒店窗景](https://devil-ps.github.io/atmos-engine/gallery/city.html?view=3) · [路口日落](https://devil-ps.github.io/atmos-engine/gallery/city.html?view=4&sky=evening&traffic=on) · [静帧](https://devil-ps.github.io/atmos-engine/gallery/city.html?traffic=off)

- `cityMaterials(urban)` 给楼体、湿路和窗格加入雨痕、裂纹、轮迹与室内视差。通过 `app.urban.set({aging:0.85,grime:0.9,interiors:0.92,haze:0.78})` 调整外观。灌木、阔叶树和棕榈可组合成多层植被。
- `cityTraffic(options)` 生成独立车流层。12 辆车按十字路口的时序通行，播放时复用静态场景深度和抗锯齿结果。可暂停、定位和调速。移动端降低车流更新频率，示例默认遵循系统减少动态效果设置。
- 批量开发时直接编辑 `blocks.json` 的 items、urban、traffic。运行 `node tools/check-city.mjs ../new-city/blocks.json` 可预检资源与车道并输出 JSON。新路线示例和控制器用法见 [AI.md](AI.md)。模型为原创程序化资源。窗后房间为着色器模拟，车辆沿直线车道循环。

## v0.8 · 可复用城市资源

[JSON 街区](https://devil-ps.github.io/atmos-engine/gallery/blocks.html) · [可直接修改的清单](examples/gallery/blocks.json) · [资源模块](examples/gallery/city-assets.js) · [琥珀色日落](https://devil-ps.github.io/atmos-engine/gallery/city.html?sky=evening&film=amber)

新项目运行 `node tools/scaffold.mjs blocks ../new-city`。编辑 `blocks.json` 即可布置楼房、酒店、道路、路口、灌木、树木、棕榈、车辆、露台与远景天际线。需要程序化生成时调用 `buildCity(items, {seed:42})`，默认材质由 `cityMaterials()` 提供。参数、尺寸与默认值见 [atmos.json](atmos.json) 的 cityAssets。

## Palma · 棕榈街区

[街区鸟瞰](https://devil-ps.github.io/atmos-engine/gallery/city.html) · [正午俯视](https://devil-ps.github.io/atmos-engine/gallery/city.html?view=2&sky=noon) · [酒店近景](https://devil-ps.github.io/atmos-engine/gallery/city.html?view=3) · [日落路口](https://devil-ps.github.io/atmos-engine/gallery/city.html?view=4&sky=evening) · [最小页面](https://devil-ps.github.io/atmos-engine/gallery/start.html)

![Palma 浏览器鸟瞰截图](docs/city.jpg)

程序化生成的虚构街区，核心为一个十字路口周围的酒店、公寓、沿街店铺和广场。拖动环绕，滚轮或双指缩放，双击复位。可切换四种天气、三个日照时段、三种调色、四个机位和三档画质。分时 GI、局部环境反射和地面接触阴影使用该街区专用的离线数据。[手机竖屏](docs/city-mobile.jpg) · [酒店立面](docs/city-hotel.jpg) · [场景模块](examples/gallery/district.js)

## v0.7 材质库与编辑器

![材质工作台](docs/materials.jpg)

[打开材质工作台](https://devil-ps.github.io/atmos-engine/gallery/materials.html) · [积水倒影](https://devil-ps.github.io/atmos-engine/gallery/materials.html?material=puddle) · [鸟瞰](https://devil-ps.github.io/atmos-engine/gallery/materials.html?view=aerial) · [下载独立包](https://devil-ps.github.io/atmos-engine/atmos-web3d-kit.zip) · [快速接入](docs/kit.md#v07-材质工作台)

七个材质槽涵盖湿润沥青、积水、汽车漆、玻璃、金属、混凝土和植被。选择下方色样进入对应近景，切换天气和机位检查细节。手机可左右滑动色样，点「调参数」展开面板。支持单项或整库 JSON 导入导出、撤销、重做与复位。[手机界面](docs/materials-mobile.jpg)

在自己的网页中用 `pbrIds` 分配材质，给 `mountSpace` 传入 `pbr` 配置，通过 `app.pbr` 更新参数。可选挂载 `mountMaterialEditor`。新材质使用一张程序化生成的打包纹理，纯 PBR 工作台跳过旧贴图下载。支持平面倒影、分层高光和薄玻璃透明混合。详见[限制与光照原理](docs/rendering.md)、[贴图生成](docs/materials.md)和[性能条件](docs/performance.md)。

## 泳馆体验

![泳馆实景](docs/desktop.jpg)


[在线体验](https://devil-ps.github.io/atmos-engine/) · [美术编辑器](https://devil-ps.github.io/atmos-engine/?view=5&studio=1) · [鸟瞰轨道](https://devil-ps.github.io/atmos-engine/?view=5) · [独立示例](https://devil-ps.github.io/atmos-engine/gallery/) · [下载最新独立包](https://devil-ps.github.io/atmos-engine/atmos-web3d-kit.zip) · [复用指南](docs/kit.md)

推送到 `main` 会触发 [GitHub Actions](https://github.com/Devil-Ps/atmos-engine/actions/workflows/pages.yml)。工作流用 Node 24 构建，成功后将 `dist` 同步到 `gh-pages` 分支，等待 GitHub Pages 发布并核对线上版本。仓库的 Pages 来源应保留为 `gh-pages` 根目录。请在 `main` 修改源码，发布分支由工作流管理。[线上版本](https://devil-ps.github.io/atmos-engine/revision.txt) 记录对应的源码提交。

拖动画面环顾，左右箭头切换七个机位。点「自由漫游」后用 WASD 或左下摇杆沿池边行走。点「返回取景」或按 Esc 回到机位。右上角可开环境声、设置画质和切换全屏。浏览器不支持全屏时会隐藏按钮。

在设置里固定同一个机位，逐个切换「漫反射补光」「体积光」「水面反射」。观察窗边瓷砖的颜色、远端光束和屋架倒影。关掉「水波与浮尘」可以按需重绘，系统开启减少动态效果时默认关闭水波。

[手机竖屏](docs/mobile.jpg) · [拱窗机位](docs/windows.jpg) · [参考站观察和原理](docs/rendering.md)

## v0.6 环境照明

[独立光照实验室](https://devil-ps.github.io/atmos-engine/gallery/sky.html) · [室内日落](https://devil-ps.github.io/atmos-engine/?view=5&sky=sunset&environment=1) · [夜间近景](https://devil-ps.github.io/atmos-engine/?view=7&sky=night) · [控制器与烘焙接口](docs/kit.md#v06-环境控制器)

![天空与昼夜](docs/environment.jpg)

- 环境库含破晓、海岸正午、晴朗午后、海雾、日落、暮光、夜晚七套 JSON。点「天空与昼夜」查看太阳高度，拖动时间或播放。场景可传入 `?hour=16.5` 或 `?sky=twilight`，`&environment=1` 自动打开面板。
- 环境控制器按当地太阳时、日序、纬度和朝向计算日照，驱动天空、直射阴影、间接光、空气透视与水面光照。采用大气单次散射近似。模型边界见[渲染说明](docs/rendering.md)。
- 分开烘焙天光、人工照明与各方向太阳的漫反射。合成保留方向信息，GPU 仍读取两张 3D 纹理。自定义项目可在独立包中运行 `tools/example-daylight.mjs`。
- 亮度测量与适应在 GPU 端执行。转换机位时阴影下的曝光缓慢上升，直视亮窗时更快压低曝光。设置里可关掉自动曝光，继续手动控制。
- 复制工具包内的 `sky.html`、`sky.js`、`terrace.js` 和资源目录，即可在其他网站接入独立环境面板，使用时保留引擎与第三方许可。旧的美术编辑器和 JSON 配置仍可用。[手机面板](docs/environment-mobile.jpg) · [性能与测试条件](docs/performance.md)

## v0.5 更新

- 用美术编辑器切换日光、金色时刻、阴天和蓝调时刻，微调环境光、间接光、光束、雾、曝光和色彩。选择木材、瓷砖、黄铜等表面调整染色和粗糙度。导出 JSON 可在另一个页面恢复。[手机界面](docs/editor-mobile.jpg)
- 独立包附四套完整参数、四张通道打包贴图、C++ 探针烘焙器和接入示例。GI 根据实际网格计算漫反射和入射方向。运行时可混合多个已烘焙的太阳方向。修改遮挡或烘焙方向后需重新计算。[技术说明](docs/rendering.md)
- 第五机位支持拖动环绕、滚轮或双指缩放、双击复位。主相机和倒影分别按屏幕误差选择网格细节。画面设置里的「自动细节 LOD」可切换全精度对照。远处砖缝和高光按像素覆盖过滤，保留相同的光照和纹理来源。[实测边界](docs/performance.md)
- 静态网页使用 `mountSpace`，采样收敛后停止请求动画帧，画布离屏时暂停。持续动画和行走项目使用 `createRenderer`。[桌面和手机后续路线](docs/aerial.md)

![美术编辑器](docs/editor.jpg)

## v0.4 更新

- [鸟瞰](https://devil-ps.github.io/atmos-engine/?view=5) 与 [水线](https://devil-ps.github.io/atmos-engine/?view=6) 可直接打开。第五机位从 7.22 米高处俯视，保留平视的画质设置。[移动端鸟瞰](docs/aerial-mobile.jpg) · [后续室外鸟瞰计划](docs/aerial.md)

- 新增第六机位「水线」。从首页点两次左箭头，打开设置切换「水体折射」，观察泳道线、池壁与窗影。可以单独关闭反射和动画。
- 建筑采用有限帧 TAA，静止时自动完成 3、5 或 9 次采样。手机自适应档拖动时不保留历史，节能档停用 TAA。
- 直射光、体积光、泛光、反射与水下照明在线性空间合成，使用半浮点或紧凑编码保存亮部。最终映射到普通 SDR 画面。设置面板标示当前 HDR 缓冲类型。
- 独立模块和 [Web3D Kit](docs/kit.md) 可用于新页面。[日晷展廊](https://devil-ps.github.io/atmos-engine/gallery/) 示例复用了引擎和材质，独立创建了几何、机位、照明与界面。
- [性能对照](docs/performance.md) · [渲染路径和限制](docs/rendering.md)

![水线](docs/water.jpg)

## v0.3 更新

- 新增「窗下」近景。从首页点左箭头，即可查看漆面脱落、木板磨损、瓷砖崩边和潮湿反光。[近景截图](docs/detail.jpg) · [纹理来源与打包脚本](docs/materials.md)
- 使用场景网格预计算近距离环境遮蔽。天窗纳入离线漫反射采样，太阳阴影使用硬件深度比较及过滤。
- 自适应模式停稳后缓存建筑边缘抗锯齿结果。池面反射只绘制可能被水波采样的区域。设置面板可分别切换表面磨损、接触阴影和边缘抗锯齿。
- [性能对照与设备限制](docs/performance.md)

## v0.2 更新

- 日轮和海浪彩窗由 Canvas 路径生成。拱窗与池面透射光共用图案，天窗在泳池中形成波动的倒影。
- 为黄铜、铜绿、湿润瓷砖与排水格栅设计不同表面处理。窗边的浮尘只在阳光照到的位置显现。
- 手机自适应模式在转向和漫游时降低建筑、反射的着色分辨率，停下后恢复。节能档关闭浮尘，高清档保留完整着色分辨率。
- 在「画面设置」查看 FPS 和 P95 帧间隔。[基准测试和测量限制](docs/performance.md)

## 运行

使用 Node 22.12+ 或 24。首次运行只需要 Node 与 npm，仓库已包含烘焙数据。

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run preview
```

部署整个 dist 目录，可托管在子路径。请通过 HTTP 打开，直接双击 HTML 会触发浏览器对模块和光照文件的本地访问限制。

## 验证

```sh
npm run bake
npm run contact
npm run build
npm test
```

仓库附带烘焙产物。前两步只在修改光照或几何时需要，依赖 g++ 和 C++17。重建贴图另见材料文档。测试使用系统 Chromium，可通过 CHROMIUM_PATH 指定其路径。没有系统浏览器时可先运行 npx playwright install chromium。测试读取已构建的 dist，浏览器回归覆盖截图、机位、画质、触控按钮、摇杆和横竖屏切换。截图写到 test-results。软件渲染只验证正确性，不能用来估计手机帧率。

## 下一个项目怎么复用

运行 `npm run build:kit` 后复制 `web3d-kit` 目录，在自己的网页里导入 `atmos.js` 即可。独立包包含引擎、Three.js、贴图、预设、离线工具和双机位示例。静态托管时保留相对目录结构。详见[使用说明和最小代码](docs/kit.md)。

![独立包示例](docs/gallery.jpg)

使用 TypeScript 项目时可以从 `src/engine/index.ts` 导入类型和函数。

1. 在 src/scene 下新建一个空间，参考 hall.ts 导出几何体、机位和通行区域。把场景调用接入 src/main.ts。
2. 用 Batch 合并静态几何。材质编号 0 为基础色，1 灰泥，2 墙砖，3 地砖，4 金属，5 窗玻璃，6 灯罩，7 文字，8 木纹，9 彩色天窗，10 黄铜，11 格栅，12 救生圈。几何体顶点需包含 position、normal、uv 和 surface 属性。
3. 在 Space 里提供 geometry、materials、lighting 和可选的 pool。v0.3 的 maps.age/relief 与 map 分别迁到 materials.age/relief 与 materials.sign。glass、sun、field、maps.visibility 分别迁到 lighting.glass、sun、irradiance、visibility。新增 lighting.room 与 pool.depth。通过 createRenderer(canvas, space) 创建渲染器。每帧调用 render(dt, changed, interactive)，dt 以秒计。相机或参数变化时将 changed 设为 true，连续移动时将 interactive 设为 true。静态模式还要检查 needsRedraw。卸载时调用 dispose，并移除页面输入监听。
4. 在场景模块导出 probeScene()，用同一套几何与主光参数生成间接光。改动建筑尺寸、开窗或主光后同步修改光照场映射，重跑烘焙。泳馆几何改动后另运行 npm run contact 更新遮蔽场。当前着色器对泳池形状、部分材质和房间尺寸仍有假设，详见原理文档。
5. 以 npm run build 和 npm test 为最低回归检查。更换场景后同步更新视图断言。仓库内的 .agents/skills/atmos-web3d/SKILL.md 提供复用流程。

当前编辑器处理美术和环境参数。烘焙输入要求带 surface 属性的三角网格。未发布 npm 包，尚无 iOS 真机数据。
