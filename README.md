# Atmos Engine v0.3 · 南岸泳馆

用 TypeScript、Three.js、WebGL 2 和自写 GLSL 构建的建筑漫游原型。首个空间 **Bains du Midi** 为原创程序化建筑。模型、材质噪声、光照和环境音均在本项目生成，纹理细节来自四组 CC0 材质，运行时无需第三方资源服务器。

![泳馆实景](docs/desktop.jpg)

## 体验

[在线体验 · GitHub Pages](https://devil-ps.github.io/atmos-engine/)

推送到 `main` 会触发 [GitHub Actions](https://github.com/Devil-Ps/atmos-engine/actions/workflows/pages.yml)。工作流用 Node 24 构建，成功后将 `dist` 同步到 `gh-pages` 分支，等待 GitHub Pages 发布并核对线上版本。仓库的 Pages 来源应保留为 `gh-pages` 根目录。请在 `main` 修改源码，发布分支由工作流管理。[线上版本](https://devil-ps.github.io/atmos-engine/revision.txt) 记录对应的源码提交。

拖动画面环顾，左右箭头切换五个机位。点「自由漫游」后用 WASD 或左下摇杆沿池边行走。点「返回取景」或按 Esc 回到机位。右上角可开环境声、设置画质和切换全屏。浏览器不支持全屏时会隐藏按钮。

在设置里固定同一个机位，逐个切换「漫反射补光」「体积光」「水面反射」。观察窗边瓷砖的颜色、远端光束和屋架倒影。关掉「水波与浮尘」可以按需重绘，系统开启减少动态效果时默认关闭水波。

[手机竖屏](docs/mobile.jpg) · [拱窗机位](docs/windows.jpg) · [参考站观察和原理](docs/rendering.md)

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

1. 在 src/scene 下新建一个空间，参考 hall.ts 导出几何体、机位和通行区域。把场景调用接入 src/main.ts。
2. 用 Batch 合并静态几何。材质编号 0 为基础色，1 灰泥，2 墙砖，3 地砖，4 金属，5 窗玻璃，6 灯罩，7 文字，8 木纹，9 彩色天窗，10 黄铜，11 格栅，12 救生圈。几何体顶点需包含 position、normal、uv 和 surface 属性。
3. 在 Space 中提供 glass 纹理和 maps 中的 age、relief、visibility 文件地址，可参考 src/scene/glass.ts。通过 createRenderer(canvas, space) 创建渲染器。每帧调用 render(dt, changed, interactive)，dt 以秒计。相机或参数变化时将 changed 设为 true，连续移动时将 interactive 设为 true。静态模式还要检查 needsRedraw。卸载时调用 dispose，并移除页面输入监听。
4. 改动建筑尺寸、开窗或主光后同步修改 tools/bake.cpp 及光照场映射，重跑烘焙。若只调整了小件的位置，单独运行 npm run contact 更新遮蔽场。当前着色器对泳池形状、部分材质和房间尺寸仍有假设，详见原理文档。
5. 以 npm run build 和 npm test 为最低回归检查。更换场景后同步更新视图断言。仓库内的 .agents/skills/atmos-web3d/SKILL.md 提供复用流程。

尚未做通用场景编辑器、任意模型 GI 烘焙器或 npm 发布。后续优先进行 iOS 真机测试和第二个空间的参数化验证。
