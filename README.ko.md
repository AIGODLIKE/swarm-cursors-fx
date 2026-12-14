# swarm-cursors-fx

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **한국어**

![여러 커서가 Blender에서 도시와 캐릭터를 조립한 뒤 회색 모델을 완성된 장면으로 전환하는 모습입니다.](media/blender-demo.webp)

[Blender 전체 데모 · 36초 · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/blender-demo.mp4)

여러 색의 커서가 역할을 나눠 작품을 조립하는 듯한 애니메이션을 만드는 에이전트 스킬입니다. 완성 이미지 한 장으로는 영역별로 그림이 드러나는 효과를 만들 수 있고, 작업 단계별 이미지가 있으면 작품이 완성되는 과정을 순서대로 보여 줄 수 있습니다.

Blender는 한 가지 예시입니다. Maya, Cinema 4D, Houdini, ZBrush, Substance 3D Painter, Photoshop, Krita, After Effects, Nuke 등에서 내보낸 PNG 또는 JPEG 이미지도 사용할 수 있습니다. 기본 미리 보기 도구는 각 프로그램의 프로젝트 파일을 직접 여는 대신 이미지를 사용합니다.

위 데모는 완성된 장면에 맞춰 커서의 움직임을 따로 연출한 영상입니다. 실제 작업을 녹화하거나 원래 작업 이력을 복원한 것은 아닙니다. 미리 보기와 내보낸 영상에는 `This is a video effect` 문구가 계속 표시됩니다.

## 한 문장으로 설치하기

GitHub에서 스킬을 설치할 수 있는 에이전트에게 다음 문장을 보내세요. 직접 다운로드하거나 압축을 풀 필요가 없습니다.

```text
다음 GitHub 경로에서 스킬을 설치하고 정상적으로 설치됐는지 확인해 주세요: https://github.com/AIGODLIKE/swarm-cursors-fx/tree/main/swarm-cursors-fx
```

## 한 문장으로 사용하기

완성 이미지 한 장이나 작업 순서대로 정리한 단계별 이미지를 첨부한 뒤 다음과 같이 요청하세요.

```text
$swarm-cursors-fx 스킬로 여러 커서가 함께 이 작품을 조립하는 15초 애니메이션을 만들어 주세요. 먼저 서로 다른 연출 세 가지를 무작위로 생성해 미리 보기와 각 시드 값을 보여 주고, 제가 고른 버전을 MP4로 내보내 주세요.
```

커서가 모델의 특정 부품을 정확히 드래그하는 모습을 연출하려면 열 수 있는 프로젝트 파일, 부품의 화면 좌표 또는 마스크가 필요합니다. 기본 스크립트는 HTML만 생성합니다. MP4로 내보내려면 에이전트의 실행 환경에 브라우저와 비디오 인코더가 있어야 합니다.

## 에이전트 없이 체험하기

Python 3와 최신 브라우저가 필요합니다. 저장소의 최상위 폴더에서 `final.jpg`를 원하는 이미지 경로로 바꾸고 실행하세요.

새로 그리는 메뉴와 플레이어는 별도 지정이 없으면 요청에 사용한 언어로 표시됩니다. 스크립트를 단독으로 실행할 때 `--lang`을 생략하면 브라우저 언어를 따릅니다. 원본 이미지 속 글자는 바꾸지 않습니다.

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --lang ko --style random --seed 42 --out preview.html
```

`preview.html`을 열고 **무작위 생성**을 누르면 다른 연출을 볼 수 있습니다. 같은 이미지, 스타일, 시드 값을 사용하면 같은 움직임을 재현할 수 있습니다. 이미지가 여러 장이라면 구도와 화면 비율을 맞추고 `final.jpg` 대신 `rough.png detail.png final.png`처럼 순서대로 입력하세요.

생성된 HTML에는 원본 이미지가 포함됩니다. 공유하기 전에 내용을 확인하세요.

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
