# swarm-cursors-fx

[English](README.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

> [!WARNING]
> **用视频特效去欺骗他人是可耻的。**

![彩色光标在 Blender 中依次搭建城市、装配角色，再从灰模切换到完成画面。](media/blender-demo.webp)

[Blender 完整演示 · 36 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/blender-demo.mp4)

把工程、模型或图片交给 Agent，让一群彩色光标在软件界面里协作完成你的作品。你可以指定画面中出现的软件，也可以让 Agent 根据素材推荐。

Blender 只是一个例子。你也可以使用来自 Maya、Cinema 4D、Houdini、ZBrush、Photoshop、Krita、Nuke 等创作软件的素材。

上方样片根据已完成的 3D 场景单独编排了光标轨迹，不是实操录像，也不还原真实制作历史。预览和导出的视频会全程显示英文标注 `This is a video effect`。

## 一句话安装

把下面这句话发给支持从 GitHub 安装 Skill 的 Agent，无需手动下载或解压：

```text
请从 https://github.com/AIGODLIKE/swarm-cursors-fx/tree/main/swarm-cursors-fx 安装此 Skill，并验证安装结果。
```

## 制作第一条动画

附上 `.blend` 工程，把下面这段话发给 Agent：

```text
给这个场景做一段演示动画，让模型从无到有一步步搭建起来。
在网页上 1:1 复刻 Blender 的 UI，用 $swarm-cursors-fx 让蜂群光标分组协作，
同时搭建不同的部件，展示整个重构过程。配上与构建动作同步的音效，
把同一段动画输出为带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

**交付内容：** 一条视频和一个离线网页。两者都能看到完整的软件界面和蜂群构建过程，点击网页的播放按钮即可听到音效。

**1:1 指视觉还原，不是重写 Blender。** 想匹配某个版本或布局，可以附上一张对应的全窗口截图。内置的模拟布局只用于预览节奏。

## 更多 idea

<details open>
<summary>Godot</summary>

```text
UI 使用 Godot（本机没装 Godot，用网页写一个一模一样的 UI），并加入编程元素。
增加指针数量，并在指针上标记状态。
过程要从白模开始，然后生成视频和网页。
```

![带状态标签的指针在复刻的 Godot 界面中编写脚本，展示 Bluecat 从白模到成品的过程。](media/godot-demo.webp)

[Godot 完整演示 · Bluecat · 47 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/godot-demo.mp4)

</details>

<details open>
<summary>ComfyUI</summary>

```text
本机没有装comfyui所以你需要自己写网页搞定，但注意这里要采用的是节点工作流，
所有的组件都要从提示词开始生成图像，然后再到模型，可以并行，然后组装起来，就像ComfyUI里一样。
```

![蜂群光标在模拟的 ComfyUI 节点工作流中并行生成各组件的图像和模型，再组装出完整的 Bluecat 场景。](media/comfyui-demo.webp)

[ComfyUI 完整演示 · Bluecat · 70 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/comfyui-demo.mp4)

</details>

<details open>
<summary>Modo（已停更）</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Modo 的 UI，演示这个模型的制作过程。
让蜂群光标分组拉出轮廓、挤出成形、给边缘倒角，再切到 Shader Tree，逐件赋予材质。
配上同步音效，输出有声 MP4 和离线 HTML 网页。
```

![在模拟的 Modo 界面中，蜂群光标从轮廓开始建模，再通过 Shader Tree 为 Bluecat 场景添加材质。](media/modo-demo.webp)

[Modo 完整演示 · Bluecat · 38 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/modo-demo.mp4)

</details>

<details open>
<summary>Softimage（已停更）</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Softimage 的 UI，让一组光标在 ICE Tree 中连接节点，
另一组在视口里摆放和调整部件。每接通一条线，就让对应的模型、材质或灯光发生变化。
给连线和部件落位配上同步音效，输出有声 MP4 和离线 HTML 网页。
```

![在模拟的 Softimage 界面中，蜂群光标连接 ICE Tree 节点，视口里的 Bluecat 场景从白模逐步变为成品。](media/softimage-demo.webp)

[Softimage 完整演示 · Bluecat · 38 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/softimage-demo.mp4)

</details>

<details open>
<summary>trueSpace（已停更）</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 trueSpace 的 Shared Space 界面，从四视口布局开始。
让蜂群光标分组，同时搭建不同部件的白模，再从右侧材质库拖出材质球，给各自的部件上色。
切回单视口，让各组把部件对齐、拼合，最后拉远镜头展示完整作品。
给拖放和拼合配上同步音效，输出有声 MP4 和离线 HTML 网页。
```

![蜂群光标在模拟的 trueSpace 四个视口里分别制作部件，再回到同一视口组装出完整的 Bluecat 场景。](media/truespace-demo.webp)

[trueSpace 完整演示 · Bluecat · 38 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/truespace-demo.mp4)

</details>

### 建模与雕刻

<details>
<summary>Maya</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Maya 的界面，让蜂群光标分步还原我提供的作品。
一组光标在大纲视图里选取部件，另一组在视口里把它们吸附到位。
转动部件时显示轴心，最后收起操纵柄，展示完整作品。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 Maya 界面中分步还原 Bluecat 作品。](media/maya-demo.webp)

[Maya 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/maya-demo.mp4)

</details>

<details>
<summary>3ds Max</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 3ds Max 的界面，让蜂群光标分步还原我提供的作品。
让几组光标分别调整不同部件的形体，另一组在修改器堆栈里调参数。
依次关掉再打开各个修改器，让人看清每一步改变了哪里，最后展示成品。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 3ds Max 界面中分步还原 Bluecat 作品。](media/3dsmax-demo.webp)

[3ds Max 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/3dsmax-demo.mp4)

</details>

<details>
<summary>Cinema 4D</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Cinema 4D 的界面，让蜂群光标分步还原我提供的作品。
让一组光标在对象管理器里整理层级，其他光标同时在视口里摆放对象。
把材质球拖到对应对象上，松开鼠标的瞬间，让表面显出材质。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 Cinema 4D 界面中分步还原 Bluecat 作品。](media/cinema4d-demo.webp)

[Cinema 4D 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/cinema4d-demo.mp4)

</details>

<details>
<summary>Houdini</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Houdini 的界面，让蜂群光标分步还原我提供的作品。
让几组光标并行搭建几何节点网络的不同分支，切换显示标记，逐支预览。
最后把各分支接入 Merge 节点，调整视角，让合并后的完整结果正好填满视口。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 Houdini 界面中分步还原 Bluecat 作品。](media/houdini-demo.webp)

[Houdini 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/houdini-demo.mp4)

</details>

<details>
<summary>ZBrush</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 ZBrush 的界面，让蜂群光标分步还原我提供的作品。
让光标分组选取 SubTool，先用大笔刷推拉出整体轮廓。
另一组沿边缘画遮罩、刻出细节，最后清除遮罩，转动模型展示成品。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 ZBrush 界面中分步还原 Bluecat 作品。](media/zbrush-demo.webp)

[ZBrush 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/zbrush-demo.mp4)

</details>

### 制图与曲面

<details>
<summary>AutoCAD</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 AutoCAD 的界面，让蜂群光标分步还原我提供的作品。
让光标分组用多段线勾出主要轮廓，另一组开启对象捕捉，对齐端点。
命令行同步显示当前命令，再逐层单独显示，最后合起来展示整张图。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 AutoCAD 界面中分步还原 Bluecat 作品。](media/autocad-demo.webp)

[AutoCAD 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/autocad-demo.mp4)

</details>

<details>
<summary>SketchUp</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 SketchUp 的界面，让蜂群光标分步还原我提供的作品。
让几组光标同时勾出闭合轮廓，形成面后用推拉工具拉出体积。
沿推断辅助线对齐各组，最后环绕模型，让人看清它们如何衔接。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 SketchUp 界面中分步还原 Bluecat 作品。](media/sketchup-demo.webp)

[SketchUp 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/sketchup-demo.mp4)

</details>

<details>
<summary>Rhino</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Rhino 的界面，让蜂群光标分步还原我提供的作品。
让多组光标在不同视图里画截面曲线、调控制点。
按顺序选中曲线，用 Loft 放样出曲面，再从线框切到着色视图查看曲面走势。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 Rhino 界面中分步还原 Bluecat 作品。](media/rhino-demo.webp)

[Rhino 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/rhino-demo.mp4)

</details>

### 场景与动画

<details>
<summary>Unity</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Unity 的界面，让蜂群光标分步还原我提供的作品。
让一组光标从 Project 窗口拖入素材，另一组在 Inspector 里调位置、旋转和缩放。
每次调整都在 Hierarchy 里高亮对应对象，最后按下播放键，切到 Game 视图。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 Unity 界面中分步还原 Bluecat 作品。](media/unity-demo.webp)

[Unity 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/unity-demo.mp4)

</details>

<details>
<summary>Unreal Engine 6（概念界面）</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Unreal Engine 6 的概念界面，让蜂群光标分步还原我提供的作品。
让光标从内容浏览器拖入资源，另一组同时在细节面板里调整它们在关卡中的位置。
选中的对象在大纲里同步高亮，最后从无光照视图切换到光照视图，展示成品。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在Unreal Engine 6 的概念界面中分步还原 Bluecat 作品。](media/ue6-demo.webp)

[Unreal Engine 6 概念界面完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/ue6-demo.mp4)

</details>

<details>
<summary>MikuMikuDance (MMD)</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 MikuMikuDance (MMD) 的界面，让蜂群光标分步还原我提供的作品。
让一组光标摆出关键姿势，另一组同时为镜头和灯光登记关键帧。
拖动插值曲线调整节奏，来回拖动时间轴检查过渡，再隐藏辅助线播放整段动作。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 MikuMikuDance (MMD) 界面中分步还原 Bluecat 作品。](media/mmd-demo.webp)

[MikuMikuDance (MMD) 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/mmd-demo.mp4)

</details>

### 绘制、特效与剪辑

<details>
<summary>Photoshop</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Photoshop 的界面，让蜂群光标分步还原我提供的作品。
让光标分组在各自的图层蒙版上涂抹，逐区显出画面。
蒙版缩略图随笔触同步更新，最后切换调整图层的可见性，对比调色前后的效果。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 Photoshop 界面中分步还原 Bluecat 作品。](media/photoshop-demo.webp)

[Photoshop 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/photoshop-demo.mp4)

</details>

<details>
<summary>Aseprite</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Aseprite 的界面，让蜂群光标分步还原我提供的作品。
放大到能看清像素网格，让一组光标从调色板选色，其他光标分区铺色、修整边缘。
时间轴上同步高亮当前帧的对应格子，最后回到原始大小展示像素画。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 Aseprite 界面中分步还原 Bluecat 作品。](media/aseprite-demo.webp)

[Aseprite 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/aseprite-demo.mp4)

</details>

<details>
<summary>IlluGen</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 IlluGen 的界面，让蜂群光标分步还原我提供的作品。
让几组光标在节点图里连接噪声和遮罩，另一组同时调整渐变颜色与混合强度。
每接通一个节点就更新纹理预览，最后把效果叠到我提供的素材上。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 IlluGen 界面中分步还原 Bluecat 作品。](media/illugen-demo.webp)

[IlluGen 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/illugen-demo.mp4)

</details>

<details>
<summary>After Effects</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 After Effects 的界面，让蜂群光标分步还原我提供的作品。
让一组光标在时间轴上错开各图层的入场时间，另一组给位置和不透明度打关键帧。
在图表编辑器里拉动曲线手柄调节缓动，最后完整播放一次合成。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 After Effects 界面中分步还原 Bluecat 作品。](media/aftereffects-demo.webp)

[After Effects 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/aftereffects-demo.mp4)

</details>

<details>
<summary>VideoStudio</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 VideoStudio 的界面，让蜂群光标分步还原我提供的作品。
让几组光标从素材库拖出片段，分别放上不同轨道，裁掉多余部分并对齐剪切点。
跟着音频波形调整剪辑节奏，最后在预览窗口连贯播放剪好的片段。
配上与操作同步的音效，输出带立体声的 MP4 和可离线播放的单文件 HTML 网页。
```

![蜂群光标在模拟的 VideoStudio 界面中分步还原 Bluecat 作品。](media/videostudio-demo.webp)

[VideoStudio 完整演示 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/videostudio-demo.mp4)

</details>

### 更多演出方式

<details>
<summary>电影感构建</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Blender UI，演示这个场景从无到有的过程。
镜头跟着一队光标拉出主体结构，切到另一队装配细节的特写，再拉远，看材质和灯光依次亮起。
每次落位都配上同步音效，输出有声 MP4 和离线 HTML 网页。
```

</details>

<details>
<summary>大规模蜂群协作</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Blender UI，让这座城市从零开始生长。
两队光标拉开钢梁，另一队沿边装铆钉。楼群拔起时增援到 18 枚，最后让光标全部退场。
配上同步音效，输出有声 MP4 和离线 HTML 网页。
```

</details>

<details>
<summary>随机发挥</summary>

```text
用 $swarm-cursors-fx 为这个作品随机设计一场构建表演，1:1 还原对应软件的界面。
光标如何分工、从哪里入场、镜头怎么走、音效怎么配，都给我一点惊喜。保留作品最终的样子，
输出有声 MP4 和离线 HTML 网页，并附上这次的随机种子。
```

</details>

<details>
<summary>产品装配 · Cinema 4D</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Cinema 4D 的 UI，演示这个产品逐件装配的过程。
让两队光标从两侧合拢外壳，另一队沿边排布紧固件。灰模切换到最终材质，用清脆的落锁音效收尾。
输出有声 MP4 和离线 HTML 网页。
```

</details>

<details>
<summary>插画绘制 · Photoshop</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Photoshop 的 UI，演示这张插画从草稿到完成的过程。
让几组光标分别勾线、铺色和添加高光，避开人物的脸。配上与笔触同步的轻柔音效，输出有声 MP4 和离线 HTML 网页。
```

</details>

<details>
<summary>节点构建 · Houdini</summary>

```text
用 $swarm-cursors-fx 在网页上 1:1 复刻 Houdini 的 UI，让多组光标按依赖关系搭建这个节点网络。
一组拉线，另一组调整参数，视口里的几何体随连接逐步长出来。让每次接通都有短促的音效，输出有声 MP4 和离线 HTML 网页。
```

</details>

## 换一种素材怎么说

**Blender 只是范例。** 也可以直接指定画面中出现的软件。新绘制的界面默认跟随提问语言，另有指定时按指定语言制作，原截图中的文字保持不变。

工程无法读取时，可以提供导出文件或同机位阶段图。只有成图时做二维演绎，不声称恢复了原始几何或图层。

| 素材 | 可以补充的要求 |
|---|---|
| 只有工程文件 | 沿用工程对应的软件界面，根据实际部件和材质安排顺序。 |
| 工程 + 最终渲染图 | 按工程结构编排，最后一个镜头对齐渲染图。 |
| FBX、OBJ、GLB 或 USD | 指定展示软件，先搭出轮廓，再装配实际存在的分件。 |
| 一张成图 | 沿轮廓描绘、分区铺色、补高光，避开人脸和文字。 |
| 软件截图 | 保留已有的完整界面；局部截图可另附匹配的全窗口参考。 |
| 阶段图或视频 | 保持给定顺序与画幅，提供没有旧光标或字幕的干净底片。 |

## 不用 Agent，直接试试

下面是单图二维预览。用 Python 3 在仓库根目录运行，换成自己的图片，再用现代浏览器打开网页。省略 `--lang` 时跟随浏览器语言。

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --ui none --workspace blender --lang zh-CN --style sweep --seed 42 --out preview.html
```

`--density minimal|classic|dense|chaos` 对应峰值 7、12（默认）、18、32 枚；也可用 `--count 1…48` 指定上限。只在需要无声输出时加 `--silent`。

已有连续构建底片，用 MP4 配 `--score` 跟随投影；有对齐的透明 PNG 分件，用 `--assembly` 联动部件和镜头；普通 PNG/JPEG 阶段图可做二维描绘。脚本不直接读取工程。底片原声在播放器中静音，但仍包含在网页文件内。

Agent 会先逐张查看输入，保留完整工作区，只在视口内逐步揭示作品。手动运行时，`--ui` 指的是**输入图里有没有界面**。浏览器会辅助检查控件特征，但不能替你识别软件和测量视口。

- **纯作品**：`--ui none` 默认补上中性工作区，上例指定了模拟 Blender 布局。
- **完整截图**：把 `--ui none --workspace blender` 换成 `--ui full --viewport 52,64,1220,704`。坐标请换成原图实测值，按左上角起算的 `x,y,宽,高` 填写，单位为像素，避开控件。
- **局部截图**：用 `--ui partial --viewport 40,30,800,600` 提取干净作品。局部截图或纯作品都可用 `--frame workspace.png --slot 80,90,1200,900` 代替 `--workspace`，嵌入其他软件的完整截图。目标区域在该截图上测量。

打开 `preview.html`，点击「随机一版」即可改变编排。保持输入、样式和种子不变，即可重放同一方案。输入多张图时如 `rough.png detail.png final.png`，用同一画幅、相同机位，按希望的顺序列出。生成的网页内含原图，分享前请检查素材与隐私。

### 将同一场景导出为有声视频

需要 Node.js、Playwright、可解码素材的 Chromium 和 FFmpeg。帧率按实际素材调整。

```sh
node swarm-cursors-fx/scripts/export.cjs preview.html finished.mp4 24
```

[编排格式与示例](swarm-cursors-fx/references/build.md)

### 复用匹配的工作区

优先复用获准使用的截图或视频。选中轮廓、阵列数量或着色切换就能点出工具的作用。内置 Blender 布局仅用于节奏预览。[面板轨道](swarm-cursors-fx/references/ui-track.md)是可选辅助，不用让整群光标等一次点击。

想看 AI 在 Blender 里一步一步动手？可以试试 [无限之心 InfHeartOS](https://infheart.tripo3d.ai/)。

## 来源与许可

视觉创意致谢 [Joel Califa · Swarm](https://califa.github.io/swarm-site/) 和 [Dhvanil Patel · Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors)。独立实现，不收录参考项目的源码或媒体。本项目的原创代码和说明使用 [MIT](LICENSE)，详见[来源与许可](来源与许可.md)。演示视频、动图、用户作品和第三方素材不在 MIT 许可范围内。
