# swarm-cursors-fx

[English](README.md) · **简体中文**

**作者：** [@Yorha4D](https://github.com/Yorha4D) · DeepSeek（AI）

**一个作品，一群光标，一场看得见分工的重构表演。**

把已有作品、截图或阶段图交给 Agent，编排多光标协作的视频特效。Blender 只是演示范例，也可使用 Maya、Cinema 4D、Houdini、ZBrush、Substance 3D Painter、Photoshop、Krita、After Effects 或 Nuke 的画面。**通用支持指 PNG / JPEG 画面级输入，不代表能直接打开所有原生工程。** 这不是 AI 实操录像，也不恢复作者的历史步骤。

> 想看 AI 在 Blender 里一步一步动手，而不是视频特效？试试 [无限之心 InfHeartOS](https://infheart.tripo3d.ai/)。

预览和导出的视频会全程显示英文标注 `This is a video effect`。

## 一句话安装

把下面这句话发给支持从 GitHub 安装 Skill 的 Agent，无需手动下载或解压：

```text
请从 https://github.com/Yorha4D/swarm-cursors-fx/tree/main/swarm-cursors-fx 安装此 Skill，并验证安装结果。
```

## 一句话使用

安装后，附上一张成图或按顺序排列的阶段图，再发送：

```text
用 $swarm-cursors-fx 把这些图做成一段 15 秒的多光标协作重构特效，先给我三种随机预览和各自的种子，选好后再导出 MP4。
```

只有单图时推荐分区揭示；有阶段图时演示前后变化；若要光标准确拖动某个模型部件，需提供可读取的工程、对象投影或遮罩。视频导出依赖本地浏览器与编码器，内置轻量脚本只生成 HTML。

## 不用 Agent，直接试试

需要 Python 3 和现代浏览器。在仓库根目录运行，图片路径替换为自己的文件：

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --style random --seed 42 --out preview.html
```

打开 `preview.html`，点击「随机一版」即可改变编排。保持输入、样式和种子不变，即可重放同一方案。输入多张图时如 `rough.png detail.png final.png`，用同一画幅、相同机位，按希望的顺序列出。生成的网页内含原图，分享前请检查素材与隐私。

## 可以怎么玩

- **手气不错**：`给我三个不同的方向：接力扫过、中心扩散、分区协作；锁定最后一帧，给每版记下种子。`
- **小队接力**：`主光标处理结构，辅助光标只负责细节，最后一枚光标点亮场景。`
- **节点魔术**：`按节点依赖顺序接线，每次连接后只更新对应结果，不随意打乱上下游。`
- **从零上色**：`按我的线稿、平涂、光影和成图顺序分区协作，光标不要挡住人物的脸。`

接力扫过、中心扩散、分区协作有脚本支持；语义动作和避让需要 Agent 根据素材额外编排，不是所有原生 DCC 的一键功能。

## 来源与许可

视觉创意致谢 [Joel Califa · Swarm](https://califa.github.io/swarm-site/) 和 [Dhvanil Patel · Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors)。独立实现，不收录参考项目的源码或媒体。本项目的原创代码和说明使用 [MIT](LICENSE)，详见[来源与许可](来源与许可.md)。样片和第三方素材另计。
