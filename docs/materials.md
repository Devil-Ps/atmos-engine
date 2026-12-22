# 材质资源与遮蔽场

## v0.7 通用 PBR 贴图

`public/materials/surface.webp` 为本项目程序化生成的 384 × 384 无损 WebP。使用固定随机种子生成可平铺的周期噪声。RG 通道来自骨料高度的中心差分斜率，B 通道是多尺度蓄水与风化分布。每通道先量化为 64 级，GPU 以非颜色数据读取。贴图重复、mip 和各向异性过滤由引擎配置。改变采样尺度及拉伸方向可复用为拉丝、流痕和金属颗粒。没有使用游戏的模型、贴图或着色器。

使用 Node.js 和支持 WebP 的 ImageMagick `convert`，执行 `npm run materials:pbr` 可重建。独立包附有同一脚本。替换贴图时请保留通道约定及无缝边界。预设源文件为 `src/engine/pbr.json`，构建时分别写入 `pbr/*.json` 和 `pbr/library.json`。各槽位、UV、倒影与薄玻璃的限制见[工作台指南](kit.md#v07-材质工作台)。

## v0.5 贴图与遮蔽场

### 从近景到鸟瞰

同一套贴图使用自动 mip 过滤。墙砖和地砖按屏幕导数估计像素覆盖的砖缝比例，压低亚像素崩边和细碎噪声。表面法线变化越快，镜面粗糙度的补偿越高，减少高光闪点。斜视过滤取硬件上限、材质配置和画质档三者的最小值。节能为 1×，自适应在窄屏或触摸设备为 2×、桌面为 4×，高清上限为 8×。

编辑器中可改磨损、瓷砖湿度、凹凸、粗糙度以及各材质的乘色和粗糙度偏移。大幅改变墙地反照率时应同步更新离线烘焙的 albedos。详见[跨项目应用](kit.md)。

### 资源来源

以下四种材质来自 Poly Haven，均适用 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，见[站点许可说明](https://polyhaven.com/license)。项目只分发打包后的数据贴图。未采用 Afterlight 的场景资源。

|来源与作者|使用方式|
|---|---|
|[Worn Cracked Plaster](https://polyhaven.com/a/worn_cracked_plaster) · Amal Kumar|取 OpenGL 法线的 X、Y 和漫反射的绿色通道，提供灰泥的凹凸和裂痕|
|[Peeling Painted Wall](https://polyhaven.com/a/peeling_painted_wall) · Dimitrios Savva|漫反射红绿通道的色差作为表面脱落的遮罩|
|[Rusty Painted Metal](https://polyhaven.com/a/rusty_painted_metal) · Amal Kumar|粗糙度通道参与氧化和反光强度计算|
|[Weathered Brown Planks](https://polyhaven.com/a/weathered_brown_planks) · Dimitrios Savva 和 Rico Cilliers|用漫反射红色通道保留长椅上的木纹与结疤|

### 打包

`npm run materials` 使用 curl 下载上述资产的 1K JPEG 通道，再通过 ImageMagick 的 convert 读取像素。脚本降采样并量化后写入两张 512 × 512 无损 WebP。使用无损编码可以避免有损色度抽样污染彼此无关的数据通道。运行网页和常规构建均无需执行此命令。

|贴图|R|G|B|文件大小|
|---|---|---|---|---:|
|relief.webp|法线 X|法线 Y|灰泥亮度近似|239,366 字节|
|age.webp|漆皮脱落|金属粗糙度|木纹强度|147,248 字节|

两张均按数值纹理读取，关闭 sRGB 转换，使用平铺和三线性 mip 过滤。按解码为 RGBA8 并生成完整 mip 链估计，共占约 2.67 MiB 显存。材质管线有意保留染色、遮罩和底色的独立性。输出是经艺术调整的近似材质，没有逐项复现原始扫描的全部 PBR 通道。

### 近景检查

从首个机位点左箭头，进入「窗下」。在同一视角切换「表面磨损」，观察木板边缘、砖角、釉面和立柱。关闭后仍有基底纹理。切换「接触阴影」，观察救生圈背面、长椅下方和柱脚的变化。移动到「拱窗」切换「时间抗锯齿 TAA」，观察斜向桁架和弧形窗框。节能档会停用该后处理。

![窗下近景](detail.jpg)

### 遮蔽场

`npm run contact` 通过 Vite 在 Node 端调用 hall() 获取实际网格，读取 35,364 个三角形。C++ 在 256 × 128 × 512 栅格上记录表面占用，再从每个输出采样点沿 72 个球面方向评估约 1 米范围的遮挡。近处遮挡权重更大。输出 128 × 64 × 256 的单通道可见度场，量化为 64 级，按 X、Y、Z 顺序存放，X 变化最快。分发文件为 gzip 数据流。部署时按二进制文件原样提供，不要将其自身标记为 HTTP Content-Encoding: gzip。

WebGL 按几何法线向外偏移约 19.5 cm，再三线性查询 R8 三维纹理，减弱自遮挡。纹理占约 2 MiB。没有 DecompressionStream 的浏览器保留基于距离的基础阴影。场景修改后需重新烘焙。该近似不支持移动物体实时改变遮蔽，细杆的接触区也受栅格间距限制。

## 城市表面数据图

`public/materials/urban.png` 由本仓库的 `tools/urban-map.mjs` 根据固定种子生成，无外部素材。R 为竖向雨痕，G 为多尺度污渍，B 为细裂纹。使用无颜色空间的线性数据采样、重复寻址和 mip 过滤。它只在场景配置 urban 时加载。重新生成可执行 `node tools/urban-map.mjs public/materials/urban.png`。

## v1.0 · 城市表面和树冠

`cityMaterials(urban, textures)` 或场景计划的 `textures` 选择一张无损 WebP。compact 为 384 × 384，hd 为 1024 × 1024。高清图保留 8 位通道，叠加两个更细的周期场模拟骨料和孔洞。RG 编码表面斜率，B 为积水分布和色调变化。数据按线性数值读取并生成 mip 层。以下命令从仓库根目录运行，WebP 生成器使用 ImageMagick 的 convert。

```sh
node tools/surface-maps.mjs public/materials/surface.webp
node tools/surface-maps.mjs public/materials/surface-hd.webp --hd
node tools/canopy-map.mjs public/materials/canopy.png
```

建筑主墙把饰面序号放在 V 坐标的整数区间。砖墙标称 270 × 88 毫米，石灰岩 1.2 × 0.54 米。片元按世界坐标主轴投影，交错砌缝通过像素足迹积分，并在远景衰减。旋转的斜墙会产生投影缩短。窗户的 U 坐标仍保留房间编号。

`urban.canopy` 可选。256 × 256 的 canopy.png 在周期边界上散布 120 簇、每簇 7 片叶子。RGB 存覆盖、亮度和叶面折向。阔叶冠和棕榈主叶片分别以正负 V 区分，叶隙随距离收拢，简化的远景和烘焙使用整体树冠。底层 API 中如果省略这张图，则沿用普通 foliage 材质。
