# swarm-cursors-fx

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **한국어**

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

## 내 작품으로 시작하기

작품을 첨부하고 다음과 같이 요청하세요.

```text
$swarm-cursors-fx로 이 작품이 완성되는 과정을 연출해 주세요.
```

### 프로젝트 파일과 앱 지정

프로젝트를 첨부하고 화면에 표시할 앱을 지정하세요. 예를 들어 `.blend` 파일을 첨부한 뒤 이렇게 요청할 수 있습니다.

```text
$swarm-cursors-fx로 Blender에서 이 장면이 만들어지는 과정을 보여 주세요.
```

로컬 환경에 호환되는 앱이나 읽기 도구가 있으면 에이전트가 실제 오브젝트, 레이어, 재질을 바탕으로 순서를 정합니다. 프로젝트를 열 수 없으면 이유를 설명하고 다른 형식으로 내보낸 파일이나 이미지를 요청합니다.

<details>
<summary>프로젝트 파일만 있는 경우</summary>

```text
$swarm-cursors-fx로 이 프로젝트에 맞는 작업 화면을 골라
제작 과정을 보여 주세요.
```

</details>

<details>
<summary>프로젝트 파일과 최종 렌더링 이미지</summary>

```text
$swarm-cursors-fx로 프로젝트 구조에 맞춰 작업 순서를 정하고
마지막 장면을 이 렌더링 이미지에 맞춰 주세요.
```

</details>

<details>
<summary>3D 모델 파일(FBX, OBJ, GLB, USD)</summary>

```text
$swarm-cursors-fx로 Maya에서 이 모델을 조립해 주세요.
큰 형태부터 잡고 세부 요소를 추가해 주세요.
```

</details>

<details>
<summary>완성 이미지 한 장</summary>

```text
$swarm-cursors-fx로 Photoshop에서 이 그림을 그리는 과정을
밑색부터 하이라이트까지 보여 주세요.
```

</details>

<details>
<summary>앱 화면 캡처</summary>

```text
$swarm-cursors-fx로 기존 인터페이스를 유지하고
뷰포트 안에서만 제작 과정을 보여 주세요.
```

</details>

<details>
<summary>단계별 이미지 여러 장</summary>

```text
$swarm-cursors-fx로 이미지 순서대로 작업 단계를 보여 주세요.
변화가 생기는 곳으로 커서를 움직여 주세요.
```

</details>

<details>
<summary>무작위 변형</summary>

```text
$swarm-cursors-fx로 결말은 같게 유지하고 세 가지 연출을
무작위로 만들어 주세요. 각 시드 값도 알려 주세요.
```

</details>

### 효과 맞춤 설정

길이, 앱, 인터페이스 언어, 커서 수, 스타일, 출력 형식은 필요할 때만 지정하세요. 예: “커서 네 개를 사용해 20초짜리 MP4로 내보내 주세요.”

기본 스크립트는 PNG 또는 JPEG 이미지로 HTML 미리 보기를 만듭니다. 프로젝트나 모델 파일을 직접 열지는 않습니다. MP4로 내보내려면 브라우저와 비디오 인코더가 필요합니다.

## 에이전트 없이 체험하기

Python 3와 최신 브라우저가 필요합니다. 저장소의 최상위 폴더에서 `final.jpg`를 원하는 이미지 경로로 바꾸고 실행하세요.

새로 그리는 메뉴와 플레이어는 별도 지정이 없으면 요청에 사용한 언어로 표시됩니다. 스크립트를 단독으로 실행할 때 `--lang`을 생략하면 브라우저 언어를 따릅니다. 원본 이미지 속 글자는 바꾸지 않습니다.

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --ui none --workspace blender --lang ko --style sweep --seed 42 --out preview.html
```

에이전트는 각 이미지를 확인하고 작업 화면을 유지한 채 뷰포트 안에서만 작품을 단계적으로 보여 줍니다. `--ui`는 **입력 이미지의 상태**를 지정합니다. 브라우저에서 도구 모음의 특징을 확인하지만 앱을 식별하거나 영역을 자동으로 측정하지는 않습니다.

- **작품만 있는 경우**: `--ui none`은 기본 작업 화면을 추가합니다. 위 예시는 Blender 레이아웃을 모사합니다.
- **전체 화면 캡처**: `--ui none --workspace blender` 대신 `--ui full --viewport 52,64,1220,704`를 사용하세요. 도구 모음을 제외한 작품 영역을 원본 이미지 왼쪽 위에서부터 `x,y,너비,높이` 순으로 픽셀 단위로 측정하세요.
- **부분 화면 캡처**: `--ui partial --viewport 40,30,800,600`으로 작품만 잘라냅니다. 작품만 있는 경우에도 `--workspace` 대신 `--frame workspace.png --slot 80,90,1200,900`을 사용하면 다른 앱의 전체 화면에 배치할 수 있습니다. 배치 영역은 해당 화면에서 측정하세요.

`preview.html`을 열고 **무작위 생성**을 누르면 다른 연출을 볼 수 있습니다. 같은 이미지, 스타일, 시드 값을 사용하면 같은 움직임을 재현할 수 있습니다. 이미지가 여러 장이라면 구도와 화면 비율을 맞추고 `final.jpg` 대신 `rough.png detail.png final.png`처럼 순서대로 입력하세요.

생성된 HTML에는 원본 이미지가 포함됩니다. 공유하기 전에 내용을 확인하세요.

### 실제 앱 화면 사용하기

앱을 지정하면 사용 허가를 받은 전체 창 캡처를 우선 사용합니다. 해당 앱이 없다면 같은 작업 공간의 화면과 조작 전후의 패널 이미지를 제공하세요. 기본 Blender 모의 화면은 타이밍 확인용입니다.

> $swarm-cursors-fx로 이 프로젝트의 실제 화면을 사용해 주세요. 한 커서가 외장을 선택하고 다른 커서가 베벨 너비를 드래그한 다음 렌더링 보기로 전환해 주세요. 모델 형태와 패널 수치가 함께 바뀌도록 해 주세요.

전체 화면 캡처 또는 `--frame`과 `--slot`을 지정하고 `preview.py`에 `--ui-track track.json --seconds 12`를 추가하세요. `--fidelity native`는 실제 캡처로 선언했는지 확인하지만 이미지의 진위를 판별하지 않습니다. 선택 도구인 `capture_blender.py`는 별도의 Blender 프로세스에서 프로젝트 임시 복사본을 열어 속성 탭을 캡처합니다. 다른 앱도 해당 앱의 캡처와 같은 트랙 형식을 사용할 수 있습니다. [캡처 절차와 JSON 예시](swarm-cursors-fx/references/ui-track.md).

## 이런 연출도 시도해 보세요

- **세 가지 방식 비교하기:** “옆으로 이어 가기, 중앙에서 퍼지기, 구역별 동시 작업을 각각 보여 줘. 마지막 프레임은 동일하게 유지하고 각 시드 값을 기록해 줘.”
- **역할 나누기:** “메인 커서가 큰 형태를 잡고 나머지 커서가 세부를 다듬은 뒤 마지막 커서가 조명을 켜게 해 줘.”
- **노드 연결하기:** “입력 쪽부터 순서대로 노드를 연결하고, 연결할 때마다 영향을 받는 부분만 미리 보기에 반영해 줘.”
- **단계별로 채색하기:** “선화, 밑색, 명암, 하이라이트 순으로 진행해 줘. 커서가 인물의 얼굴을 가리지 않게 해 줘.”

스크립트는 `sweep`, `radial`, `scatter` 세 가지 방식을 지원합니다. 특정 부품을 조작하거나 얼굴을 피하는 동작은 에이전트가 작업물에 맞게 따로 설계해야 합니다.

AI가 Blender를 직접 조작하는 과정을 단계별로 보고 싶다면 [InfHeartOS](https://infheart.tripo3d.ai/)를 사용해 보세요.

## 참고 프로젝트와 라이선스

[Joel Califa의 Swarm](https://califa.github.io/swarm-site/)과 [Dhvanil Patel의 Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors)에서 영감을 받아 독립적으로 구현했습니다. 두 프로젝트의 코드나 미디어는 포함하지 않습니다.

이 프로젝트에서 작성한 코드와 문서에는 [MIT 라이선스](LICENSE)가 적용됩니다. 데모 영상과 움직이는 이미지, 사용자의 작업물 및 제삼자 자료는 적용 대상이 아닙니다. [출처 안내(영어)](swarm-cursors-fx/NOTICE.md)와 [출처 및 라이선스 상세 정보(중국어)](来源与许可.md)를 참고하세요.
