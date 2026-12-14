"""Build a local, self-contained swarm preview using only Python's standard library."""
import argparse
import base64
import json
from pathlib import Path
import re
import secrets


def image_uri(path):
    data = path.read_bytes()
    if data.startswith(b'\x89PNG\r\n\x1a\n'):
        mime = 'image/png'
    elif data.startswith(b'\xff\xd8\xff'):
        mime = 'image/jpeg'
    else:
        raise ValueError(f'Expected a PNG or JPEG file: {path}')
    return f'data:{mime};base64,' + base64.b64encode(data).decode('ascii')


ASSETS = Path(__file__).resolve().parents[1] / 'assets'


def player_ui(language, labels):
    catalog = json.loads((ASSETS / 'ui.json').read_text(encoding='utf8'))
    tag = language.replace('_', '-').lower()
    if labels:
        if not re.fullmatch(r'[a-z]{2,3}(?:-[a-z0-9]{2,8})*', tag):
            raise ValueError('Use an explicit language tag with --labels, e.g. --lang fr.')
        custom = json.loads(labels.read_text(encoding='utf8'))
        if (not isinstance(custom, dict) or custom.keys() != catalog['en'].keys()
                or not all(isinstance(v, str) and v.strip() for v in custom.values())
                or '{n}' not in custom['count']):
            raise ValueError('Match the en object in assets/ui.json, including {n} in count.')
        return tag, {tag: custom}
    if tag == 'auto':
        return tag, catalog
    if not re.fullmatch(r'[a-z]{2,3}(?:-[a-z0-9]{2,8})*', tag):
        raise ValueError('Expected a language tag, e.g. en, zh-CN, ja or ko.')
    parts = tag.split('-')
    code = parts[0]
    if code == 'zh':
        traditional = 'hant' in parts or ('hans' not in parts and bool({'tw','hk','mo'} & set(parts)))
        code = 'zh-Hant' if traditional else 'zh-Hans'
    if code not in catalog:
        raise ValueError(f'Provide --labels for {language} using the en object in assets/ui.json.')
    return code, {code: catalog[code]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('images', type=Path, nargs='+', help='ordered PNG or JPEG stages')
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--seed', type=int, help='replayable unsigned 32-bit seed')
    parser.add_argument('--style', choices=['random','sweep','radial','scatter'], default='random')
    parser.add_argument('--position', choices=['top-left','top-right','bottom-left','bottom-right'], default='top-left')
    parser.add_argument('--lang', default='auto', help='UI language: en, zh-CN, zh-TW, ja, ko, or auto (browser)')
    parser.add_argument('--labels', type=Path, help='JSON translations for a custom --lang tag')
    parser.add_argument('--seconds', type=float, help='duration of the entire preview')
    args = parser.parse_args()
    seed = secrets.randbits(32) if args.seed is None else args.seed
    if not 0 <= seed < 2**32:
        parser.error('Seed must be between 0 and 4294967295.')
    duration = args.seconds if args.seconds is not None else max(8, len(args.images)*5)
    if not (2*len(args.images) <= duration <= 300):
        parser.error('Allow at least two seconds per image and at most 300 seconds total.')
    if args.out.suffix.lower() != '.html':
        parser.error('--out must end in .html')
    try:
        lang, ui = player_ui(args.lang, args.labels)
        data = dict(lang=lang, ui=ui, seed=seed, style=args.style, position=args.position, seconds=duration,
                    frames=[image_uri(i) for i in args.images])
        template = (ASSETS / 'player.html').read_text(encoding='utf8')
        config = json.dumps(data, separators=(',', ':')).replace('<', r'\u003c')
        with args.out.open('x', encoding='utf8') as out:
            out.write(template.replace('/*SWARM_CONFIG*/null', config))
    except (OSError, ValueError) as e:
        parser.error(str(e))
    print(f'{args.out} | lang={lang} | seed={seed} | style={args.style} | seconds={duration:g}')


if __name__ == '__main__':
    main()
