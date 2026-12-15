# swarm-cursors-fx

[English](README.md) · [简体中文](README.zh-CN.md) · **日本語** · [한국어](README.ko.md)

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

## 自分の作品で試す

作品を添付して、次のように依頼します。

```text
$swarm-cursors-fx で、この作品ができていく様子を演出して。
```

### プロジェクトファイルとアプリの指定

プロジェクトを添付し、画面に映したいアプリを指定します。例えば `.blend` ファイルなら、次のように依頼できます。

```text
$swarm-cursors-fx で、このシーンを Blender で組み立てる様子を見せて。
```

手元に対応するアプリや読み込みツールがあれば、エージェントは実際のオブジェクト、レイヤー、マテリアルをもとに手順を組み立てます。開けない場合は理由を伝え、別形式のファイルや画像の提供をお願いします。

<details>
<summary>プロジェクトファイルのみ</summary>

```text
$swarm-cursors-fx で、作品に合う作業画面を選んで制作過程を見せて。
```

</details>

<details>
<summary>プロジェクトファイルと完成レンダー</summary>

```text
$swarm-cursors-fx で、プロジェクトの構成に沿って組み立てて、
最後のカットをこのレンダーに合わせて。
```

</details>

<details>
<summary>3D モデル（FBX、OBJ、GLB、USD）</summary>

```text
$swarm-cursors-fx で、Maya の画面でこのモデルを組み立てて。
大まかな形から始めて、最後に細部を仕上げて。
```

</details>

<details>
<summary>完成画像 1 枚</summary>

```text
$swarm-cursors-fx で、Photoshop でこの絵を描く様子を見せて。
下塗りから始めて、最後にハイライトを入れて。
```

</details>

<details>
<summary>アプリのスクリーンショット</summary>

```text
$swarm-cursors-fx で、この画面を保ったまま、
ビューポート内だけで制作過程を見せて。
```

</details>

<details>
<summary>制作途中の画像が複数ある場合</summary>

```text
$swarm-cursors-fx で、画像の順に制作過程を見せて。
変化する場所に合わせてカーソルを動かして。
```

</details>

<details>
<summary>ランダムなバリエーション</summary>

```text
$swarm-cursors-fx で、同じ結末になる演出をランダムに 3 案作って。
各案のシード値も教えて。
```

</details>

### 演出を調整する

長さ、アプリ、表示言語、カーソルの数、スタイル、出力形式は任意で指定できます。例：「カーソルを 4 つ使って、20 秒の MP4 に書き出して。」

付属スクリプトは PNG または JPEG から HTML プレビューを作成します。プロジェクトやモデルは直接開けません。MP4 への書き出しにはブラウザと動画エンコーダーが必要です。

## エージェントを使わずに試す

Python 3 と新しいブラウザを用意します。リポジトリのルートで `final.jpg` を自分の画像のパスに置き換えて実行してください。

新しく描画するメニューとプレーヤーの表示言語は、指定がなければ依頼文の言語に合わせます。スクリプト単体では `--lang` を省略するとブラウザの言語を使います。元画像の文字は変更しません。

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --ui none --workspace blender --lang ja --style sweep --seed 42 --out preview.html
```

エージェントは各画像を確認し、作業画面を残したままビューポート内だけに作品を表示していきます。`--ui` は**入力画像の状態**を指定します。ブラウザは操作部の特徴を確認しますが、アプリの特定や範囲の測定はできません。

- **作品のみ**：`--ui none` は標準の作業画面を追加します。上の例では Blender 風のレイアウトを指定しています。
- **画面全体**：`--ui none --workspace blender` を `--ui full --viewport 52,64,1220,704` に置き換えます。操作部を除いた作品の範囲を、元画像の左上から `x,y,幅,高さ` の順にピクセル単位で測ってください。
- **画面の一部**：`--ui partial --viewport 40,30,800,600` で作品を切り出します。作品のみの場合も含め、`--workspace` の代わりに `--frame workspace.png --slot 80,90,1200,900` を指定すると、別のアプリの画面に配置できます。配置先の範囲はその画像で測ります。

`preview.html` を開き、**ランダム生成**を押すと別の演出を試せます。同じ画像、スタイル、シード値を指定すると、同じ動きを再現できます。複数の画像を使う場合は、画角と縦横比をそろえ、`final.jpg` の代わりに `rough.png detail.png final.png` のように順番に指定します。

生成した HTML には元画像が埋め込まれます。共有前に内容を確認してください。

### 実際のアプリ画面を使う

アプリを指定した場合は、使用許可のあるウィンドウ全体のキャプチャを優先します。アプリが手元にない場合は、同じ作業画面と操作前後のパネル画像をご用意ください。内蔵の Blender 風レイアウトはタイミング確認用です。

> $swarm-cursors-fx で、このプロジェクトの実際の画面を使ってください。ひとつのカーソルで外装を選択し、別のカーソルでベベル幅をドラッグして、最後にレンダー表示に切り替えてください。形状とパネルの数値を連動させてください。

画面全体の画像、または `--frame` と `--slot` を指定し、`preview.py` に `--ui-track track.json --seconds 12` を追加します。`--fidelity native` は実機キャプチャという指定を確認しますが、画像の真偽は判定しません。任意の `capture_blender.py` は一時コピーを別の Blender プロセスで開き、プロパティの各タブを撮影します。他のアプリでも専用の画像と共通のトラック形式を使えます。[撮影手順と JSON の例](swarm-cursors-fx/references/ui-track.md)。

## 演出のアイデア

- **3 つの動きを比較する**：「横方向のリレー、中心からの広がり、エリアごとの同時進行を試して。最後のフレームはそろえて、各案のシード値を残して。」
- **役割を分ける**：「主役のカーソルが大きな形を作り、ほかのカーソルが細部を仕上げ、最後の 1 つが照明をつけるようにして。」
- **ノードをつなぐ**：「上流から順に接続し、その接続で変わる部分だけをプレビューに反映して。」
- **色を重ねる**：「線画、下塗り、陰影、ハイライトの順に進めて。カーソルで顔を隠さないで。」

スクリプトには `sweep`、`radial`、`scatter` の 3 種類の動きが含まれます。特定のパーツの操作や顔を避ける動きは、素材に合わせてエージェントが個別に設計します。

Blender で AI が実際に操作する様子を一歩ずつ見たい方は、[InfHeartOS](https://infheart.tripo3d.ai/) をお試しください。

## 参考プロジェクトとライセンス

[Joel Califa の Swarm](https://califa.github.io/swarm-site/) と [Dhvanil Patel の Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors) から着想を得て、独自に実装しました。両プロジェクトのコードやメディアは含まれていません。

独自のコードとドキュメントには [MIT ライセンス](LICENSE) が適用されます。デモ動画とアニメーション画像、ユーザーの作品、第三者の素材は対象外です。[クレジット（英語）](swarm-cursors-fx/NOTICE.md) と [出典とライセンスの詳細（中国語）](来源与许可.md) もご覧ください。
