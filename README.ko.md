# swarm-cursors-fx

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **한국어**

> [!WARNING]
> **영상 특수 효과로 다른 사람을 속이는 것은 부끄러운 일입니다.**

![여러 커서가 Blender에서 도시와 캐릭터를 조립한 뒤 회색 모델을 완성된 장면으로 전환하는 모습입니다.](media/blender-demo.webp)

[Blender 전체 데모 · 36초 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/blender-demo.mp4)

프로젝트, 모델 또는 이미지를 바탕으로 여러 색의 커서가 함께 작품을 완성하는 애니메이션을 만듭니다. 화면에 표시할 앱을 직접 지정하거나 에이전트에게 추천을 받을 수 있습니다.

Blender는 한 가지 예시입니다. Maya, Cinema 4D, Houdini, ZBrush, Photoshop, Krita, Nuke 등에서 만든 자료도 사용할 수 있습니다.

위 데모는 완성된 장면에 맞춰 커서의 움직임을 따로 연출한 영상입니다. 실제 작업을 녹화하거나 원래 작업 이력을 복원한 것은 아닙니다. 미리 보기와 내보낸 영상에는 `This is a video effect` 문구가 계속 표시됩니다.

## 한 문장으로 설치하기

GitHub에서 스킬을 설치할 수 있는 에이전트에게 다음 문장을 보내세요. 직접 다운로드하거나 압축을 풀 필요가 없습니다.

```text
다음 GitHub 경로에서 스킬을 설치하고 정상적으로 설치됐는지 확인해 주세요: https://github.com/AIGODLIKE/swarm-cursors-fx/tree/main/swarm-cursors-fx
```

## 첫 애니메이션 만들기

`.blend` 파일을 첨부하고 다음 문장을 보내세요.

```text
이 장면의 모델이 처음부터 단계별로 만들어지는 애니메이션을 제작해 주세요.
웹페이지에 Blender UI의 모습을 1:1로 재현하고, $swarm-cursors-fx로 여러 커서 팀이
각자 다른 부분을 동시에 조립하는 과정을 보여 주세요. 동작에 맞춰 효과음을 넣고
같은 애니메이션을 스테레오 사운드가 포함된 MP4와 오프라인에서 재생할 수 있는
단일 HTML 파일로 만들어 주세요.
```

**결과물은 영상과 오프라인 웹페이지입니다.** 둘 다 작업 화면과 커서의 움직임을 보여 줍니다. 웹페이지에서 재생을 누르면 소리가 납니다.

**1:1은 화면의 모습을 뜻하며 편집 기능을 구현한다는 뜻은 아닙니다.** 특정 버전이나 레이아웃을 원하면 전체 창을 캡처해서 함께 첨부하세요. 내장 모의 화면은 타이밍 확인용입니다.

## 더 많은 아이디어

<details open>
<summary>Godot</summary>

```text
Godot UI를 사용해 주세요. 이 컴퓨터에는 Godot이 설치되어 있지 않으니 웹페이지에 똑같은 UI를 구현해 주세요.
프로그래밍 요소를 넣고 커서 수를 늘려 각 커서에 상태를 표시해 주세요.
흰색 모델에서 시작해 영상과 웹페이지를 만들어 주세요.
```

![재현한 Godot 화면에서 상태가 표시된 커서들이 코드를 작성하고 흰색 모델에서 시작해 Bluecat을 완성하는 모습입니다.](media/godot-demo.webp)

[Godot 전체 데모 · Bluecat · 47초 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/godot-demo.mp4)

</details>

<details open>
<summary>ComfyUI</summary>

```text
이 컴퓨터에는 ComfyUI가 설치되어 있지 않으니 웹페이지를 직접 만들어 주세요.
ComfyUI처럼 노드 기반 워크플로를 사용해 주세요. 모든 구성 요소는 먼저 프롬프트로
이미지를 생성한 다음 그 이미지로 3D 모델을 만들어 주세요.
각 구성 요소는 병렬로 처리해도 됩니다. 마지막에 모두 조립해 주세요.
```

![ComfyUI를 재현한 화면에서 커서들이 여러 노드를 병렬로 연결해 각 구성 요소의 이미지와 3D 모델을 생성한 뒤 Bluecat 장면을 조립하는 모습입니다.](media/comfyui-demo.webp)

[ComfyUI 전체 데모 · Bluecat · 70초 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/comfyui-demo.mp4)

</details>

<details open>
<summary>Modo (개발 종료)</summary>

```text
Modo에 AI 도우미가 있다면 이 작품을 어떻게 만들까요?
$swarm-cursors-fx로 Modo UI를 웹페이지에 1:1로 재현하고 프롬프트 한 줄을 입력하는 장면부터 시작해 주세요.
여러 커서가 윤곽을 그리고 면을 돌출시킨 다음 모서리를 베벨 처리하는 작업을 나눠 맡게 해 주세요.
이어서 Shader Tree로 전환해 각 부품에 재질을 입혀 주세요.
동작에 효과음을 맞추고 소리가 있는 MP4와 오프라인 재생용 HTML로 만들어 주세요.
```

![Modo를 재현한 화면에서 커서들이 Bluecat 장면을 모델링하고 Shader Tree에서 각 부품에 재질을 입히는 모습입니다.](media/modo-demo.webp)

[Modo 전체 데모 · Bluecat · 38초 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/modo-demo.mp4)

</details>

<details open>
<summary>Softimage (개발 종료)</summary>

```text
Softimage의 ICE Tree에 AI 노드가 있다고 상상해 보세요.
$swarm-cursors-fx로 Softimage UI를 웹페이지에 1:1로 재현해 주세요.
한 팀이 화면 아래에서 노드를 연결하는 동안 다른 팀은 뷰포트에서 부품을 배치하고 조정해 주세요.
노드를 연결할 때마다 해당 형상이나 재질, 조명이 바뀌는 모습을 보여 주세요.
노드 연결과 부품 배치에 효과음을 맞추고 소리가 있는 MP4와 오프라인 재생용 HTML로 만들어 주세요.
```

![Softimage를 재현한 화면에서 커서들이 ICE Tree 노드를 연결하면서 흰색 모델이 완성된 Bluecat 장면으로 바뀌는 모습입니다.](media/softimage-demo.webp)

[Softimage 전체 데모 · Bluecat · 38초 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/softimage-demo.mp4)

</details>

<details open>
<summary>trueSpace (개발 종료)</summary>

```text
여러 AI가 trueSpace의 Shared Space에서 함께 모델링한다면 어떤 모습일까요?
$swarm-cursors-fx로 trueSpace UI를 웹페이지에 1:1로 재현하고 4분할 화면에서 시작해 주세요.
커서 팀들이 각 뷰포트에서 서로 다른 부품을 흰색 모델로 동시에 만들고,
오른쪽 라이브러리에서 재질 구체를 끌어와 각 부품에 색을 입히게 해 주세요.
하나의 뷰포트로 전환해 부품을 정렬하고 조립한 뒤 카메라를 뒤로 빼서 완성된 작품을 보여 주세요.
드래그 앤 드롭과 조립에 효과음을 맞추고 소리가 있는 MP4와 오프라인 재생용 HTML로 만들어 주세요.
```

![trueSpace를 재현한 4분할 화면에서 커서들이 각자 부품을 만들고 하나의 뷰포트에서 Bluecat 장면을 조립하는 모습입니다.](media/truespace-demo.webp)

[trueSpace 전체 데모 · Bluecat · 38초 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/truespace-demo.mp4)

</details>

<details>
<summary>영화 같은 카메라 연출</summary>

```text
$swarm-cursors-fx로 Blender UI를 1:1로 재현하고 이 장면이 처음부터 만들어지는 과정을 보여 주세요.
뼈대를 늘리는 팀을 따라가다가 다른 팀이 세부 부품을 끼우는 장면을 가까이서 보여 주세요. 재질과 조명이 들어오면 카메라를 뒤로 빼 주세요.
동작에 효과음을 맞추고 소리가 있는 MP4와 오프라인 HTML로 만들어 주세요.
```

</details>

<details>
<summary>대규모 협업</summary>

```text
$swarm-cursors-fx로 Blender UI를 1:1로 재현해 주세요. 두 팀이 빔을 늘리는 동안 다른 팀은 리벳을 달아 주세요.
건물이 올라갈 때 커서를 최대 18개로 늘리고 마지막에는 모두 퇴장시켜 주세요. 동작에 효과음을 맞추고 소리가 있는 MP4와 오프라인 HTML로 만들어 주세요.
```

</details>

<details>
<summary>무작위 연출</summary>

```text
$swarm-cursors-fx로 원래 앱의 UI를 1:1로 재현하고 이 작품이 만들어지는 과정을 자유롭게 연출해 주세요.
팀별 역할, 등장 방식, 카메라 움직임과 효과음은 알아서 정해 주세요. 완성된 모습은 유지하고 소리가 있는 MP4와 오프라인 HTML, 사용한 시드 값을 주세요.
```

</details>

<details>
<summary>제품 조립 · Cinema 4D</summary>

```text
$swarm-cursors-fx로 Cinema 4D UI를 1:1로 재현해 주세요. 양쪽에서 외장을 닫는 동안 다른 팀은 고정 부품을 배치해 주세요.
회색 모형에서 최종 재질로 전환하고 마지막에 딸깍 소리를 넣어 소리가 있는 MP4와 오프라인 HTML로 만들어 주세요.
```

</details>

<details>
<summary>일러스트 그리기 · Photoshop</summary>

```text
$swarm-cursors-fx로 Photoshop UI를 1:1로 재현하고 이 그림이 스케치부터 완성되는 과정을 보여 주세요.
얼굴을 가리지 않도록 선화, 채색, 하이라이트를 나눠 맡고 붓질에 맞춰 소리를 넣어 MP4와 오프라인 HTML로 만들어 주세요.
```

</details>

<details>
<summary>노드 구성 · Houdini</summary>

```text
$swarm-cursors-fx로 Houdini UI를 1:1로 재현하고 여러 팀이 의존 관계에 따라 노드를 연결해 주세요.
연결할 때마다 짧은 효과음과 함께 뷰포트의 형상이 바뀌는 과정을 소리가 있는 MP4와 오프라인 HTML로 만들어 주세요.
```

</details>

## 다른 자료를 사용할 때

**Blender는 한 가지 예입니다.** 화면에 보여 줄 앱을 지정할 수 있습니다. 새로 그리는 UI는 별도 지정이 없으면 요청한 언어를 따릅니다. 원본 이미지의 글자는 바뀌지 않습니다.

프로젝트를 열 수 없다면 내보낸 파일이나 같은 구도의 단계별 이미지를 제공하세요. 완성 이미지만 있다면 원래 형상이나 레이어를 복구하는 대신 2D로 연출합니다.

| 자료 | 추가 요청 예시 |
|---|---|
| 프로젝트만 있는 경우 | 원래 앱의 작업 화면을 사용하고 실제 부품과 재질에 따라 순서를 정합니다. |
| 프로젝트와 최종 렌더링 | 프로젝트를 바탕으로 단계를 정하고 마지막 장면을 렌더링에 맞춥니다. |
| FBX, OBJ, GLB, USD | 앱을 지정하고 큰 형태부터 잡은 다음 실제로 분리된 부품을 조립합니다. |
| 완성 이미지 한 장 | 윤곽선부터 채색과 하이라이트까지 그리되 얼굴과 글자를 가리지 않습니다. |
| 앱 화면 캡처 | 온전한 화면은 그대로 사용하고 일부만 있다면 전체 창 캡처를 추가합니다. |
| 단계별 이미지 또는 영상 | 순서와 구도를 유지하고 기존 커서와 자막이 없는 원본을 사용합니다. |

## 에이전트 없이 체험하기

한 장의 이미지로 만드는 2D 미리 보기입니다. `final.jpg`를 원하는 이미지로 바꾸고 저장소 루트에서 Python 3로 실행한 다음 브라우저에서 여세요. `--lang`을 생략하면 브라우저 언어를 따릅니다.

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --ui none --workspace blender --lang ko --style sweep --seed 42 --out preview.html
```

`--density minimal|classic|dense|chaos`의 동시 표시 상한은 각각 7, 12(기본값), 18, 32개입니다. `--count 1…48`로 원하는 상한을 지정할 수 있습니다. 무음으로 내보낼 때만 `--silent`를 추가하세요.

커서가 없는 MP4에 `--score`를 적용해 투영 위치를 따라가거나, 정렬된 투명 PNG에 `--assembly`를 적용해 부품과 카메라를 함께 움직입니다. 단계별 PNG/JPEG는 2D로 연출합니다. 프로젝트 자체를 직접 열지는 않습니다. 원본 영상의 오디오는 재생되지 않지만 HTML에는 포함됩니다.

에이전트는 각 이미지를 확인하고 작업 화면을 유지한 채 뷰포트 안에서만 작품을 단계적으로 보여 줍니다. `--ui`는 **입력 이미지의 상태**를 지정합니다. 브라우저에서 도구 모음의 특징을 확인하지만 앱을 식별하거나 영역을 자동으로 측정하지는 않습니다.

- **작품만 있는 경우**: `--ui none`은 기본 작업 화면을 추가합니다. 위 예시는 Blender 레이아웃을 모사합니다.
- **전체 화면 캡처**: `--ui none --workspace blender` 대신 `--ui full --viewport 52,64,1220,704`를 사용하세요. 도구 모음을 제외한 작품 영역을 원본 이미지 왼쪽 위에서부터 `x,y,너비,높이` 순으로 픽셀 단위로 측정하세요.
- **부분 화면 캡처**: `--ui partial --viewport 40,30,800,600`으로 작품만 잘라냅니다. 작품만 있는 경우에도 `--workspace` 대신 `--frame workspace.png --slot 80,90,1200,900`을 사용하면 다른 앱의 전체 화면에 배치할 수 있습니다. 배치 영역은 해당 화면에서 측정하세요.

`preview.html`을 열고 **무작위 생성**을 누르면 다른 연출을 볼 수 있습니다. 같은 이미지, 스타일, 시드 값을 사용하면 같은 움직임을 재현할 수 있습니다. 이미지가 여러 장이라면 구도와 화면 비율을 맞추고 `final.jpg` 대신 `rough.png detail.png final.png`처럼 순서대로 입력하세요.

생성된 HTML에는 원본 이미지가 포함됩니다. 공유하기 전에 내용을 확인하세요.

### 같은 장면을 소리와 함께 내보내기

Node.js, Playwright, 영상을 재생할 수 있는 Chromium, FFmpeg가 필요합니다. 프레임 속도는 원본에 맞추세요.

```sh
node swarm-cursors-fx/scripts/export.cjs preview.html finished.mp4 24
```

[형식 및 예시](swarm-cursors-fx/references/build.md)

### 작업 화면 맞추기

사용 허가를 받은 캡처나 영상을 재사용하세요. 선택 윤곽선, 배열 개수, 셰이딩 전환 등 도구의 반응은 짧게 보여 줍니다. 기본 Blender 모의 화면은 타이밍 확인용입니다. [패널 트랙](swarm-cursors-fx/references/ui-track.md)은 선택 사항이며 다른 커서는 동시에 작업할 수 있습니다.

AI가 Blender를 직접 조작하는 과정을 단계별로 보고 싶다면 [InfHeartOS](https://infheart.tripo3d.ai/)를 사용해 보세요.

## 참고 프로젝트와 라이선스

[Joel Califa의 Swarm](https://califa.github.io/swarm-site/)과 [Dhvanil Patel의 Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors)에서 영감을 받아 독립적으로 구현했습니다. 두 프로젝트의 코드나 미디어는 포함하지 않습니다.

이 프로젝트에서 작성한 코드와 문서에는 [MIT 라이선스](LICENSE)가 적용됩니다. 데모 영상과 움직이는 이미지, 사용자의 작업물 및 제삼자 자료는 적용 대상이 아닙니다. [출처 안내(영어)](swarm-cursors-fx/NOTICE.md)와 [출처 및 라이선스 상세 정보(중국어)](来源与许可.md)를 참고하세요.
