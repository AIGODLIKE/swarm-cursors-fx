# swarm-cursors-fx

[English](README.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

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

## 使用你的作品

附上作品，发送这句话即可：

```text
用 $swarm-cursors-fx 给这个作品做一个构建特效。
```

### 工程文件 + 指定软件

附上工程，告诉 Agent 你想在画面里看到哪个软件。例如，附上 `.blend` 文件后发送：

```text
用 $swarm-cursors-fx 在 Blender 中演示这个场景的构建过程。
```

本地有兼容的软件或读取工具时，Agent 会根据工程里的实际对象、图层和材质安排步骤。若无法打开工程，Agent 会说明原因，请你提供可用的导出文件或图片。

<details>
<summary>只有工程文件</summary>

```text
用 $swarm-cursors-fx 为这个工程选择合适的软件界面，演示构建过程。
```

</details>

<details>
<summary>工程文件 + 最终渲染图</summary>

```text
用 $swarm-cursors-fx 按工程结构安排构建步骤，最后一帧对齐这张渲染图。
```

</details>

<details>
<summary>模型文件（FBX、OBJ、GLB、USD）</summary>

```text
用 $swarm-cursors-fx 在 Maya 中组装这个模型，先搭主体，再补细节。
```

</details>

<details>
<summary>一张成图</summary>

```text
用 $swarm-cursors-fx 在 Photoshop 中画出这张图，从铺色到添加高光。
```

</details>

<details>
<summary>软件界面截图</summary>

```text
用 $swarm-cursors-fx 保留截图中的软件界面，只在视口内演示构建过程。
```

</details>

<details>
<summary>多张阶段图</summary>

```text
用 $swarm-cursors-fx 按顺序演示这些阶段，让光标跟着变化的区域移动。
```

</details>

<details>
<summary>随机发挥</summary>

```text
用 $swarm-cursors-fx 随机设计三种光标分工，保持结尾一致，附上各自的种子。
```

</details>

### 自定义效果

可以补充时长、软件、界面语言、光标数量、风格或输出格式。例如：「用四枚光标，导出 20 秒的 MP4。」

内置脚本只接收 PNG 或 JPEG 图片，生成 HTML 预览，不直接打开工程或模型。导出 MP4 需要浏览器和视频编码器。

## 不用 Agent，直接试试

需要 Python 3 和现代浏览器。在仓库根目录运行，图片路径替换为自己的文件：

新绘制的软件界面和播放器默认跟随你提问的语言，也可以单独指定界面语言。独立使用脚本时，省略 `--lang` 会跟随浏览器语言。原图中已有的文字保持不变。

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --ui none --workspace blender --lang zh-CN --style sweep --seed 42 --out preview.html
```

Agent 会先逐张查看输入，保留完整工作区，只在视口内逐步揭示作品。手动运行时，`--ui` 指的是**输入图里有没有界面**。浏览器会辅助检查控件特征，但不能替你识别软件和测量视口。

- **纯作品**：`--ui none` 默认补上中性工作区，上例指定了模拟 Blender 布局。
- **完整截图**：把 `--ui none --workspace blender` 换成 `--ui full --viewport 52,64,1220,704`。坐标请换成原图实测值，按左上角起算的 `x,y,宽,高` 填写，单位为像素，避开控件。
- **局部截图**：用 `--ui partial --viewport 40,30,800,600` 提取干净作品。局部截图或纯作品都可用 `--frame workspace.png --slot 80,90,1200,900` 代替 `--workspace`，嵌入其他软件的完整截图。目标区域在该截图上测量。

打开 `preview.html`，点击「随机一版」即可改变编排。保持输入、样式和种子不变，即可重放同一方案。输入多张图时如 `rough.png detail.png final.png`，用同一画幅、相同机位，按希望的顺序列出。生成的网页内含原图，分享前请检查素材与隐私。

### 使用软件原生界面

指定软件后，优先使用获准采集的完整窗口画面。没有对应软件时，可提供同一工作区截图和希望演示的面板状态。内置 Blender 布局只用来预览节奏，不是精确复刻。

> 用 $swarm-cursors-fx 在这个工程的真实工作区里演示：一个光标选中外壳，另一个拖动倒角宽度，最后切到渲染视图。让模型形状和面板数值同步变化。

使用完整截图，或用 `--frame` 和 `--slot` 指定工作区，再给 `preview.py` 加上 `--ui-track track.json --seconds 12`。`--fidelity native` 要求轨道声明为实机采集，不会自动鉴别截图真伪。可选脚本 `capture_blender.py` 用独立 Blender 实例打开临时工程副本，采集属性页。其他软件使用各自的截图和相同的轨道格式。[采集流程与 JSON 示例](swarm-cursors-fx/references/ui-track.md)。

## 可以怎么玩

- **手气不错**：`给我三个不同的方向：接力扫过、中心扩散、分区协作；锁定最后一帧，给每版记下种子。`
- **小队接力**：`主光标处理结构，辅助光标只负责细节，最后一枚光标点亮场景。`
- **节点魔术**：`按节点依赖顺序接线，每次连接后只更新对应结果，不随意打乱上下游。`
- **从零上色**：`按我的线稿、平涂、光影和成图顺序分区协作，光标不要挡住人物的脸。`

内置脚本支持接力扫过（`sweep`）、中心扩散（`radial`）和分区协作（`scatter`）。精确操作某个部件或避开人脸，需要 Agent 根据素材额外编排。

想看 AI 在 Blender 里一步一步动手？可以试试 [无限之心 InfHeartOS](https://infheart.tripo3d.ai/)。

## 来源与许可

视觉创意致谢 [Joel Califa · Swarm](https://califa.github.io/swarm-site/) 和 [Dhvanil Patel · Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors)。独立实现，不收录参考项目的源码或媒体。本项目的原创代码和说明使用 [MIT](LICENSE)，详见[来源与许可](来源与许可.md)。演示视频、动图、用户作品和第三方素材不在 MIT 许可范围内。
