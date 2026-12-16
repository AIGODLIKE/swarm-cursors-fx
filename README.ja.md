# swarm-cursors-fx

[English](README.md) · [简体中文](README.zh-CN.md) · **日本語** · [한국어](README.ko.md)

> [!WARNING]
> **映像効果を使って人を欺くのは恥ずべき行為です。**

![複数のカーソルが Blender で街とキャラクターを組み立て、グレーのモデルから完成画面に切り替える様子。](media/blender-demo.webp)

[Blender デモ全編 · 36 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/blender-demo.mp4)

プロジェクト、モデル、画像をもとに、色とりどりのカーソルが手分けして作品を仕上げるアニメーションを作ります。画面に映すアプリを指定することも、素材に合うものをエージェントに選んでもらうこともできます。

Blender は一例です。Maya、Cinema 4D、Houdini、ZBrush、Photoshop、Krita、Nuke などで作成した素材も使えます。

上のデモは完成済みのシーンをもとに、カーソルの動きを個別に演出したものです。実際の操作を録画したものでも、制作履歴を復元したものでもありません。プレビューと書き出した動画には、常に `This is a video effect` と表示されます。

## ひとことでインストール

GitHub からスキルをインストールできるエージェントに、次の一文を送ってください。手動でダウンロードしたり、解凍したりする必要はありません。

```text
https://github.com/AIGODLIKE/swarm-cursors-fx/tree/main/swarm-cursors-fx からこのスキルをインストールし、正しく使える状態か確認してください。
```

## 最初のアニメーションを作る

`.blend` ファイルを添付して、次の文を送ってください。

```text
このシーンのモデルがゼロから少しずつ組み上がるアニメーションを作ってください。
Blender の UI をウェブページ上に見た目どおり 1:1 で再現し、$swarm-cursors-fx を使って
複数のカーソルチームが手分けして同時に組み立てる様子を見せてください。
動きに合わせて効果音を付け、同じ映像をステレオ音声付きの MP4 と、
オフラインで再生できる単一の HTML ファイルで出力してください。
```

**完成品は動画とオフラインのウェブページです。** どちらにも作業画面とカーソルの動きが入ります。ページの再生ボタンを押すと音が出ます。

**1:1 は画面の見た目を指し、編集機能の再実装ではありません。** 特定のバージョンやレイアウトを再現したい場合は、ウィンドウ全体のスクリーンショットも添付してください。内蔵の簡易画面はタイミングの確認用です。

## ほかのアイデア

<details open>
<summary>Godot</summary>

```text
Godot の UI を使ってください。この PC には Godot が入っていないので、ウェブページ上に同じ UI を再現してください。
プログラミングの要素も入れて、カーソルの数を増やし、それぞれに状態を表示してください。
白いモデルから始めて、動画とウェブページを作成してください。
```

![再現した Godot の画面で、状態を表示したカーソルがコードを書き、白いモデルから Bluecat が完成するまでの様子。](media/godot-demo.webp)

[Godot デモ全編 · Bluecat · 47 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/godot-demo.mp4)

</details>

<details open>
<summary>ComfyUI</summary>

```text
この PC には ComfyUI が入っていないので、ウェブページを自作してください。
ComfyUI と同じように、ノードを使ったワークフローにしてください。
すべてのパーツについて、まずプロンプトから画像を生成し、その画像から 3D モデルを作ってください。
各パーツの処理は並行して進めても構いません。最後にそれらを組み立ててください。
```

![ComfyUI を再現した画面で、カーソルが複数のノードを並行してつなぎ、各パーツの画像と 3D モデルを生成して Bluecat のシーンを組み立てる様子。](media/comfyui-demo.webp)

[ComfyUI デモ全編 · Bluecat · 70 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/comfyui-demo.mp4)

</details>

<details open>
<summary>Modo（開発終了）</summary>

```text
$swarm-cursors-fx で Modo の UI をウェブ上に 1:1 で再現し、モデリングの過程を見せてください。
カーソルが手分けして輪郭を描き、押し出しで立体にし、エッジを面取りします。
次に Shader Tree に切り替え、パーツごとにマテリアルを割り当ててください。
動きに効果音を合わせ、音声付き MP4 とオフラインで再生できる HTML にしてください。
```

![Modo を再現した画面で、カーソルが Bluecat のシーンをモデリングし、Shader Tree でマテリアルを割り当てる様子。](media/modo-demo.webp)

[Modo デモ全編 · Bluecat · 38 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/modo-demo.mp4)

</details>

<details open>
<summary>Softimage（開発終了）</summary>

```text
$swarm-cursors-fx で Softimage の UI をウェブ上に 1:1 で再現してください。
一方のチームがICE Tree でノードをつなぐ間に、もう一方がビューポートでパーツを配置、調整します。
線をつなぐたびに、対応する形状やマテリアル、照明が変化するようにしてください。
接続や配置に効果音を合わせ、音声付き MP4 とオフラインで再生できる HTML にしてください。
```

![Softimage を再現した画面で、カーソルが ICE Tree のノードをつなぎ、白いモデルから Bluecat のシーンを仕上げる様子。](media/softimage-demo.webp)

[Softimage デモ全編 · Bluecat · 38 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/softimage-demo.mp4)

</details>

<details open>
<summary>trueSpace（開発終了）</summary>

```text
$swarm-cursors-fx で trueSpace の Shared Space をウェブ上に 1:1 で再現し、4 分割の画面から始めてください。
カーソルが手分けして各ビューで別々のパーツを白いモデルから作り、右側のライブラリから
マテリアルの球をドラッグして、それぞれのパーツに色を付けます。
画面を 1 つに戻し、パーツの位置を合わせて組み立てたら、カメラを引いて完成した作品を見せてください。
ドラッグ＆ドロップや組み立てに効果音を合わせ、音声付き MP4 とオフラインで再生できる HTML にしてください。
```

![trueSpace を再現した 4 分割画面でカーソルが別々のパーツを作り、1 つのビューで Bluecat のシーンを組み立てる様子。](media/truespace-demo.webp)

[trueSpace デモ全編 · Bluecat · 38 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/truespace-demo.mp4)

</details>

### モデリングとスカルプト

<details>
<summary>Maya</summary>

```text
$swarm-cursors-fx で Maya の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
一方のカーソル群がアウトライナでパーツを選び、もう一方がビュー内で所定の位置にスナップさせます。
回転中はピボットを表示し、最後にハンドルを隠して完成形を見せてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![Maya を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/maya-demo.webp)

[Maya デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/maya-demo.mp4)

</details>

<details>
<summary>3ds Max</summary>

```text
$swarm-cursors-fx で 3ds Max の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
カーソルが分担して各パーツを形作り、別のチームがモディファイヤスタックで値を調整します。
各モディファイヤを一度オフにしてからオンに戻し、変化を見せて完成形で締めてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![3ds Max を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/3dsmax-demo.webp)

[3ds Max デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/3dsmax-demo.mp4)

</details>

<details>
<summary>Cinema 4D</summary>

```text
$swarm-cursors-fx で Cinema 4D の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
一方のカーソル群がオブジェクトマネージャで階層を整理し、ほかのカーソルがビューで配置を整えます。
マテリアルを各オブジェクトにドラッグし、ドロップと同時に表面が変わる様子を見せてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![Cinema 4D を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/cinema4d-demo.webp)

[Cinema 4D デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/cinema4d-demo.mp4)

</details>

<details>
<summary>Houdini</summary>

```text
$swarm-cursors-fx で Houdini の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
カーソルが分担してジオメトリのノード網を枝ごとに組み、表示フラグを切り替えて順に確認します。
最後に各枝を Merge ノードにつなぎ、統合した形全体がビューに収まるようにしてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![Houdini を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/houdini-demo.webp)

[Houdini デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/houdini-demo.mp4)

</details>

<details>
<summary>ZBrush</summary>

```text
$swarm-cursors-fx で ZBrush の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
カーソルが分担して SubTool を選び、大きなブラシで全体のシルエットを整えます。
別のチームが輪郭に沿ってマスクを描き、細部を彫り込みます。最後にマスクを外してモデルを回してください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![ZBrush を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/zbrush-demo.webp)

[ZBrush デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/zbrush-demo.mp4)

</details>

### 製図と曲面

<details>
<summary>AutoCAD</summary>

```text
$swarm-cursors-fx で AutoCAD の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
カーソルが分担してポリラインで輪郭を引き、別のチームがオブジェクトスナップで端点を合わせます。
コマンドラインも連動させ、画層を一つずつ見せてから図面全体を表示してください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![AutoCAD を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/autocad-demo.webp)

[AutoCAD デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/autocad-demo.mp4)

</details>

<details>
<summary>SketchUp</summary>

```text
$swarm-cursors-fx で SketchUp の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
カーソルが分担して輪郭を閉じ、できた面をプッシュ／プルで立体にします。
推定機能のガイドに沿ってグループをそろえ、最後に視点を回してつなぎ目を見せてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![SketchUp を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/sketchup-demo.webp)

[SketchUp デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/sketchup-demo.mp4)

</details>

<details>
<summary>Rhino</summary>

```text
$swarm-cursors-fx で Rhino の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
複数のビューでカーソルが分担して断面曲線を描き、制御点を調整します。
曲線を順に選択して Loft で面を張り、ワイヤフレームからシェーディングに切り替えて曲面を見せてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![Rhino を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/rhino-demo.webp)

[Rhino デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/rhino-demo.mp4)

</details>

### シーンとアニメーション

<details>
<summary>Unity</summary>

```text
$swarm-cursors-fx で Unity の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
一方のカーソル群が Project から Scene ビューに素材をドラッグし、別のチームが Inspector で Transform を調整します。
変更のたびに Hierarchy の該当項目を強調し、最後に再生して Game ビューを見せてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![Unity を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/unity-demo.webp)

[Unity デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/unity-demo.mp4)

</details>

<details>
<summary>Unreal Engine 6（コンセプト UI）</summary>

```text
$swarm-cursors-fx で Unreal Engine 6 のコンセプト UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
カーソルがコンテンツブラウザからレベルにアセットを配置し、別のチームが詳細パネルで位置を調整します。
選択中の項目をアウトライナーで強調し、最後にライティングなしの表示からありの表示に切り替えてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![Unreal Engine 6 のコンセプト UI を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/ue6-demo.webp)

[Unreal Engine 6（コンセプト UI） デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/ue6-demo.mp4)

</details>

<details>
<summary>MikuMikuDance (MMD)</summary>

```text
$swarm-cursors-fx で MikuMikuDance (MMD) の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
カーソルが分担してポーズを決め、同時にカメラと照明のキーフレームを登録します。
補間曲線を調整し、フレームを前後に動かしてつながりを確認してから、ガイドを隠して再生してください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![MikuMikuDance (MMD) を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/mmd-demo.webp)

[MikuMikuDance (MMD) デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/mmd-demo.mp4)

</details>

### 作画・エフェクト・編集

<details>
<summary>Photoshop</summary>

```text
$swarm-cursors-fx で Photoshop の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
カーソルが別々のレイヤーマスクを塗り、作品を少しずつ浮かび上がらせます。
筆の動きに合わせてマスクのサムネイルを更新し、調整レイヤーの表示を切り替えて色の変化を見せてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![Photoshop を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/photoshop-demo.webp)

[Photoshop デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/photoshop-demo.mp4)

</details>

<details>
<summary>Aseprite</summary>

```text
$swarm-cursors-fx で Aseprite の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
ピクセルグリッドまで拡大し、カーソルがパレットでの色選び、塗り分け、輪郭の修正を分担します。
タイムラインで編集中のセルを強調し、最後に等倍に戻してドット絵全体を見せてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![Aseprite を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/aseprite-demo.webp)

[Aseprite デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/aseprite-demo.mp4)

</details>

<details>
<summary>IlluGen</summary>

```text
$swarm-cursors-fx で IlluGen の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
一方のカーソル群がノイズとマスクのノードをつなぎ、別のチームがグラデーションと合成の強さを調整します。
接続のたびにテクスチャのプレビューを更新し、最後に元の素材に効果を重ねてください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![IlluGen を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/illugen-demo.webp)

[IlluGen デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/illugen-demo.mp4)

</details>

<details>
<summary>After Effects</summary>

```text
$swarm-cursors-fx で After Effects の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
一方のカーソル群がタイムラインでレイヤーの開始位置をずらし、別のチームが位置と不透明度にキーフレームを打ちます。
グラフエディターで緩急をつけ、最後にコンポジションを通して再生してください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![After Effects を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/aftereffects-demo.webp)

[After Effects デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/aftereffects-demo.mp4)

</details>

<details>
<summary>VideoStudio</summary>

```text
$swarm-cursors-fx で VideoStudio の UI をウェブ上に 1:1 で再現し、カーソルの群れで私の作品の制作過程を見せてください。
カーソルが分担してライブラリの素材を別々のトラックに置き、前後をトリミングしてカット位置をそろえます。
音声波形に合わせてタイミングを調整し、最後にプレビュー画面で通して再生してください。
操作に効果音を合わせ、ステレオ音声付きの MP4 とオフライン再生できる単一の HTML ファイルを書き出してください。
```

![VideoStudio を再現した画面でカーソルが分担して Bluecat を仕上げる様子。](media/videostudio-demo.webp)

[VideoStudio デモ全編 · Bluecat · 25 秒 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/videostudio-demo.mp4)

</details>

### 演出のバリエーション

<details>
<summary>映画のようなカメラワーク</summary>

```text
$swarm-cursors-fx で Blender の UI を 1:1 で再現し、シーンがゼロから組み上がる様子を見せてください。
骨組みを伸ばすチームを追い、別のチームが細部を取り付ける手元に寄ってから、材質と照明が切り替わる瞬間に引いてください。
動きに合わせて効果音を付け、音声付き MP4 とオフライン HTML にしてください。
```

</details>

<details>
<summary>大勢のカーソルで街を作る</summary>

```text
$swarm-cursors-fx で Blender の UI を 1:1 で再現してください。2 チームで梁を伸ばし、別のチームがリベットを打ちます。
ビルが立ち上がる場面でカーソルを最大 18 個に増やし、最後は全員退場。動きに効果音を合わせて、音声付き MP4 とオフライン HTML にしてください。
```

</details>

<details>
<summary>おまかせの演出</summary>

```text
$swarm-cursors-fx で元のアプリの UI を 1:1 で再現し、作品の組み立て方を自由に演出してください。
分担、登場の仕方、カメラワーク、効果音はおまかせします。完成形は変えず、音声付き MP4 とオフライン HTML にしてシード値も教えてください。
```

</details>

<details>
<summary>製品の組み立て · Cinema 4D</summary>

```text
$swarm-cursors-fx で Cinema 4D の UI を 1:1 で再現してください。左右から外装を閉じながら、別のチームが留め具を並べます。
グレーのモデルから最終的な材質に切り替え、最後にはまる音を付けて、音声付き MP4 とオフライン HTML にしてください。
```

</details>

<details>
<summary>イラスト制作 · Photoshop</summary>

```text
$swarm-cursors-fx で Photoshop の UI を 1:1 で再現し、この絵が下描きから完成するまでを見せてください。
顔を隠さないように線画、下塗り、ハイライトを分担し、筆の動きに音を合わせて、音声付き MP4 とオフライン HTML にしてください。
```

</details>

<details>
<summary>ノードの構築 · Houdini</summary>

```text
$swarm-cursors-fx で Houdini の UI を 1:1 で再現し、複数のチームで依存関係に沿ってノードをつないでください。
接続のたびに短い音を鳴らし、ビューポートの形状が変化する様子を音声付き MP4 とオフライン HTML にしてください。
```

</details>

## 素材に合わせた指示の例

**Blender は一例です。** 画面に映したいアプリを指定できます。新しく描く UI は、指定がなければ依頼文の言語に合わせます。画像内の文字はそのままです。

プロジェクトを開けない場合は、書き出したファイルか、同じ構図の段階画像を用意してください。完成画像しかない場合は、元の形状やレイヤーを復元せず、2D で演出します。

| 素材 | 追加する指示 |
|---|---|
| プロジェクトのみ | 元のアプリの作業画面で、実際のパーツや材質に合わせて工程を組み立てる。 |
| プロジェクトと完成レンダー | プロジェクトから工程を決め、最後のカットをレンダーに合わせる。 |
| FBX、OBJ、GLB、USD | 表示するアプリを指定し、全体の形から実際に分かれているパーツへ進む。 |
| 完成画像 1 枚 | 輪郭を描き、色を塗り、ハイライトを入れる。顔や文字を隠さない。 |
| スクリーンショット | 作業画面全体があればそのまま使い、一部分なら別途ウィンドウ全体の画像を添える。 |
| 段階画像や動画 | 順番と構図を保ち、カーソルや字幕を重ねる前の素材を使う。 |

## エージェントを使わずに試す

画像 1 枚で試す 2D プレビューです。`final.jpg` を手元の画像に置き換え、リポジトリのルートで Python 3 を使って実行し、ブラウザーで開きます。`--lang` を省略するとブラウザーの言語を使います。

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --ui none --workspace blender --lang ja --style sweep --seed 42 --out preview.html
```

`--density minimal|classic|dense|chaos` の同時表示上限は 7、12（既定）、18、32 個です。`--count 1…48` で上限を指定できます。無音で出力する場合だけ `--silent` を付けます。

カーソルを重ねる前の MP4 と `--score` で投影位置を追跡し、位置をそろえた透明 PNG と `--assembly` でパーツとカメラを連動させます。PNG/JPEG の段階画像には平面的な演出を使います。プロジェクトは直接開けません。元動画の音声は消音されますが、HTML には含まれます。

エージェントは各画像を確認し、作業画面を残したままビューポート内だけに作品を表示していきます。`--ui` は**入力画像の状態**を指定します。ブラウザは操作部の特徴を確認しますが、アプリの特定や範囲の測定はできません。

- **作品のみ**：`--ui none` は標準の作業画面を追加します。上の例では Blender 風のレイアウトを指定しています。
- **画面全体**：`--ui none --workspace blender` を `--ui full --viewport 52,64,1220,704` に置き換えます。操作部を除いた作品の範囲を、元画像の左上から `x,y,幅,高さ` の順にピクセル単位で測ってください。
- **画面の一部**：`--ui partial --viewport 40,30,800,600` で作品を切り出します。作品のみの場合も含め、`--workspace` の代わりに `--frame workspace.png --slot 80,90,1200,900` を指定すると、別のアプリの画面に配置できます。配置先の範囲はその画像で測ります。

`preview.html` を開き、**ランダム生成**を押すと別の演出を試せます。同じ画像、スタイル、シード値を指定すると、同じ動きを再現できます。複数の画像を使う場合は、画角と縦横比をそろえ、`final.jpg` の代わりに `rough.png detail.png final.png` のように順番に指定します。

生成した HTML には元画像が埋め込まれます。共有前に内容を確認してください。

### 同じシーンを音声付きで書き出す

Node.js、Playwright、素材を再生できる Chromium、FFmpeg が必要です。フレームレートは素材に合わせます。

```sh
node swarm-cursors-fx/scripts/export.cjs preview.html finished.mp4 24
```

[形式とサンプル](swarm-cursors-fx/references/build.md)

### 作業画面を合わせる

使用許可のある画面や動画を再利用します。選択の輪郭、配列数、シェーディングの変化などを短く見せます。内蔵の Blender 風レイアウトはタイミング確認用です。[パネルのトラック](swarm-cursors-fx/references/ui-track.md) は任意で、他のカーソルは並行して動けます。

Blender で AI が実際に操作する様子を一歩ずつ見たい方は、[InfHeartOS](https://infheart.tripo3d.ai/) をお試しください。

## 参考プロジェクトとライセンス

[Joel Califa の Swarm](https://califa.github.io/swarm-site/) と [Dhvanil Patel の Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors) から着想を得て、独自に実装しました。両プロジェクトのコードやメディアは含まれていません。

独自のコードとドキュメントには [MIT ライセンス](LICENSE) が適用されます。デモ動画とアニメーション画像、ユーザーの作品、第三者の素材は対象外です。[クレジット（英語）](swarm-cursors-fx/NOTICE.md) と [出典とライセンスの詳細（中国語）](来源与许可.md) もご覧ください。
