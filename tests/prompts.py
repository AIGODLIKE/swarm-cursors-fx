"""Check copyable briefs, not the quality of a generated film. Run: python3 tests/prompts.py"""
import json
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / 'swarm-cursors-fx'
LOCALES = {
    'README.md': ('from scratch', 'parallel', 'sound', 'offline'),
    'README.zh-CN.md': ('从无到有', '协作', '音效', '离线'),
    'README.ja.md': ('ゼロから', '同時', '音', 'オフライン'),
    'README.ko.md': ('처음부터', '동시에', '소리|효과음|사운드', '오프라인'),
}
LANGUAGE_NAMES = {
    'README.md': 'English',
    'README.zh-CN.md': '简体中文',
    'README.ja.md': '日本語',
    'README.ko.md': '한국어',
}
GODOT_TERMS = {
    'README.md': ('programming', 'cursors', 'status', 'white model', 'video', 'webpage'),
    'README.zh-CN.md': ('编程', '指针', '状态', '白模', '视频', '网页'),
    'README.ja.md': ('プログラミング', 'カーソル', '状態', '白いモデル', '動画', 'ウェブページ'),
    'README.ko.md': ('프로그래밍', '커서', '상태', '흰색 모델', '영상', '웹페이지'),
}
COMFYUI_TERMS = {
    'README.md': ('webpage', 'node', 'prompt', 'image', 'model', 'parallel', 'assemble'),
    'README.zh-CN.md': ('网页', '节点', '提示词', '图像', '模型', '并行', '组装'),
    'README.ja.md': ('ウェブページ', 'ノード', 'プロンプト', '画像', 'モデル', '並行', '組み立て'),
    'README.ko.md': ('웹페이지', '노드', '프롬프트', '이미지', '모델', '병렬', '조립'),
}
DISCONTINUED = {
    'README.md': ' (discontinued)',
    'README.zh-CN.md': '（已停更）',
    'README.ja.md': '（開発終了）',
    'README.ko.md': ' (개발 종료)',
}
LEGACY_FEATURES = {
    'Modo': 'Shader Tree',
    'Softimage': 'ICE Tree',
    'trueSpace': 'Shared Space',
}
STUDIO_DEMOS = {
    'maya': 'Maya', '3dsmax': '3ds Max', 'cinema4d': 'Cinema 4D',
    'houdini': 'Houdini', 'zbrush': 'ZBrush', 'autocad': 'AutoCAD',
    'sketchup': 'SketchUp', 'rhino': 'Rhino', 'unity': 'Unity',
    'ue6': 'Unreal Engine 6', 'mmd': 'MikuMikuDance (MMD)',
    'photoshop': 'Photoshop', 'aseprite': 'Aseprite', 'illugen': 'IlluGen',
    'aftereffects': 'After Effects', 'videostudio': 'VideoStudio',
}


def prompts(text):
    return re.findall(r'^```text\n(.*?)\n```$', text, re.MULTILINE | re.DOTALL)


class BriefTests(unittest.TestCase):
    def test_readmes(self):
        for name, (build, teamwork, sound, offline) in LOCALES.items():
            with self.subTest(readme=name):
                doc = (ROOT / name).read_text(encoding='utf8')
                navigation = ' · '.join(
                    f'**{label}**' if name == target else f'[{label}]({target})'
                    for target, label in LANGUAGE_NAMES.items()
                )
                self.assertIn(navigation, doc)
                self.assertLess(doc.index('> [!WARNING]'), doc.index('media/blender-demo.webp'))
                install, first, *examples = prompts(doc)
                self.assertIn('github.com/AIGODLIKE/swarm-cursors-fx/tree/main/swarm-cursors-fx', install)
                self.assertIn('.blend', doc[doc.index(install):doc.index(first)])
                for term in ('Blender', build, teamwork, 'UI'):
                    self.assertIn(term, first)
                self.assertGreaterEqual(len(examples), 11)
                # Keep both short prompts independent of their sample footage.
                godot_prompt, comfy_prompt, *other_examples = examples
                for term in ('Godot', 'UI', *GODOT_TERMS[name]):
                    self.assertIn(term, godot_prompt)
                self.assertNotRegex(godot_prompt, r'(?i)bluecat|city|neon|城市|霓虹|街|ネオン|도시|네온|24')
                for term in ('ComfyUI', *COMFYUI_TERMS[name]):
                    self.assertIn(term, comfy_prompt)
                self.assertNotIn('bluecat', comfy_prompt.lower())
                # Every idea is a visible Markdown heading followed by its own prompt.
                self.assertNotRegex(doc, r'(?i)</?(?:details|summary)\b')
                sections = [
                    s for s in re.split(r'(?m)(?=^#{1,6} )', doc)
                    if s.startswith(('### ', '#### ')) and prompts(s)
                ]
                self.assertEqual([prompts(s) for s in sections], [[p] for p in examples])
                demos = {'blender': doc[:doc.index(install)]}
                # Match new demos by media, not order: some tools also have older text-only ideas.
                for slug, app in STUDIO_DEMOS.items():
                    preview = f'(media/{slug}-demo.webp)'
                    matches = [s for s in sections if preview in s]
                    self.assertEqual(len(matches), 1, app)
                    section = matches[0]
                    heading = section.splitlines()[0]
                    self.assertTrue(heading.startswith(f'#### {app}'), heading)
                    if slug == 'ue6':
                        self.assertRegex(heading, r'concept|概念|コンセプト|콘셉트')
                    self.assertEqual(len(prompts(section)), 1, app)
                    brief = prompts(section)[0]
                    self.assertIn(app, brief)
                    self.assertNotRegex(brief, r'(?i)bluecat|\bcity\b|neon|城市|霓虹|街|ネオン|도시|네온')
                    demos[slug] = section
                apps = ('Godot', 'ComfyUI', *LEGACY_FEATURES)
                self.assertGreaterEqual(len(sections), len(apps))
                for section, app, prompt in zip(sections, apps, examples):
                    label = app
                    if app in LEGACY_FEATURES:
                        label += DISCONTINUED[name]
                        self.assertIn(LEGACY_FEATURES[app], prompt)
                        self.assertNotIn('bluecat', prompt.lower())
                    self.assertEqual(section.splitlines()[0], f'### {label}')
                    self.assertIn(app, prompt)
                    self.assertEqual(prompts(section), [prompt])
                    demos[app.lower()] = section
                for demo, section in demos.items():
                    self.assertIn(f'(media/{demo}-demo.webp)', section)
                    video = f'media/{demo}-demo.mp4'
                    self.assertIn(f'/raw/refs/heads/main/{video})', section)
                    self.assertTrue((ROOT / video).is_file(), video)
                for app in ('Cinema 4D', 'Photoshop', 'Houdini'):
                    self.assertTrue(any(app in example for example in examples))
                for prompt in [first, *other_examples]:
                    self.assertNotRegex(prompt, r'(?i)^(?:imagine\b|what if\b|how would\b|如果|想象|もし)|[?？]|상상해')
                    for term in ('$swarm-cursors-fx', '1:1', 'MP4', 'HTML', offline):
                        self.assertIn(term, prompt)
                    self.assertRegex(prompt.lower(), sound)
                for link in re.findall(r'\]\(([^)]+)\)', doc):
                    if not link.startswith(('https://', '#')):
                        self.assertTrue((ROOT / link).is_file(), link)
                self.assertIn('This is a video effect', doc)
                self.assertIn('https://infheart.tripo3d.ai/', doc)
                if name == 'README.md':
                    self.assertNotRegex(doc.replace(navigation, '', 1), r'[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]')

    def test_generic_defaults(self):
        # The interface uses double-quoted scalars. Check the actual invocation,
        # not a Blender-specific example or a mention elsewhere in the file.
        interface = (SKILL / 'agents/openai.yaml').read_text(encoding='utf8')
        agent = json.loads(re.search(r'^  default_prompt: (.+)$', interface, re.M)[1])
        self.assertIn('$swarm-cursors-fx', agent)
        skill = (SKILL / 'SKILL.md').read_text(encoding='utf8')
        brief = skill.split('## Default creative brief', 1)[1].split('\n\n')[1]
        for default in (agent, brief):
            for term in ('from scratch', 'parallel', '1:1', 'synchronized sound', 'stereo MP4', 'offline HTML'):
                self.assertIn(term, default)
            self.assertNotIn('Blender', default)
        self.assertNotRegex(interface + skill.split('---', 2)[1], r'(?im)^\s*authors?\s*:')


if __name__ == '__main__':
    unittest.main()
