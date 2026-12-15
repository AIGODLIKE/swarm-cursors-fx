"""Build a local, self-contained swarm preview using only Python's standard library."""
import argparse
import base64
import json
from pathlib import Path
import re
import secrets
import struct

from ui_track import load_track
from score import DENSITIES, load_assembly, load_score


def jpeg_size(data):
    # Skip metadata/quantization segments up to the first frame header.
    offset = 2
    while offset < len(data) and data[offset] == 0xff:
        while offset < len(data) and data[offset] == 0xff:
            offset += 1
        if offset + 3 > len(data):
            break
        marker = data[offset]
        size = int.from_bytes(data[offset+1:offset+3], 'big')
        if marker in (0xda, 0xd9) or size < 2 or offset + 1 + size > len(data):
            break
        if marker in (0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7,
                      0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf) and size >= 8:
            h, w = struct.unpack_from('>HH', data, offset + 4)
            return w, h
        offset += size + 1
    raise ValueError('Invalid JPEG frame header.')


def image(path):
    data = path.read_bytes()
    if data.startswith(b'\x89PNG\r\n\x1a\n') and len(data) >= 33 and data[12:16] == b'IHDR':
        mime = 'image/png'
        size = struct.unpack_from('>II', data, 16)
    elif data.startswith(b'\xff\xd8\xff'):
        mime = 'image/jpeg'
        size = jpeg_size(data)
    else:
        raise ValueError(f'Expected a PNG or JPEG file: {path}')
    if not all(size):
        raise ValueError(f'Invalid image size: {path}')
    return f'data:{mime};base64,' + base64.b64encode(data).decode('ascii'), size


def rectangle(text):
    if not re.fullmatch(r'\d+,\d+,[1-9]\d*,[1-9]\d*', text):
        raise argparse.ArgumentTypeError('Expected x,y,width,height in source pixels.')
    return [int(value) for value in text.split(',')]


def check_bounds(rect, size, option):
    x, y, w, h = rect
    if x + w > size[0] or y + h > size[1] or (w, h) == size:
        raise ValueError(f'{option} must be inside {size[0]}x{size[1]} and exclude the UI.')


def preflight(args):
    if (args.ui in ('full', 'partial')) != bool(args.viewport):
        raise ValueError('Use --viewport for full or partial UI only; exclude all controls.')
    if bool(args.frame) != bool(args.slot):
        raise ValueError('Provide both --frame and --slot for a reference workspace.')
    if args.ui == 'full' and (args.frame or args.workspace):
        raise ValueError('Full screenshots already have a workspace; do not add another.')
    movie = None
    if args.images[0].suffix.lower() == '.mp4':
        if len(args.images) != 1 or args.seconds is None or args.ui_track:
            raise ValueError('Use one MP4 with --seconds, optionally --score, without --ui-track.')
        raw = args.images[0].read_bytes()
        if raw[4:8] != b'ftyp':
            raise ValueError('Invalid MP4 header.')
        movie = 'data:video/mp4;base64,' + base64.b64encode(raw).decode('ascii')
        sources, sizes = [], []  # Check decoded dimensions and UI in the browser.
    else:
        sources, sizes = zip(*(image(path) for path in args.images))
        w, h = sizes[0]
    if not movie and args.viewport:
        if len(set(sizes)) != 1:
            raise ValueError('Align screenshots to the same size and viewport before previewing.')
        check_bounds(args.viewport, sizes[0], '--viewport')
    elif not movie and any(abs(a * h / (b * w) - 1) > .01 for a, b in sizes):
        raise ValueError('Align the aspect ratios of all stages before previewing.')
    frame, frame_size = None, None
    workspace = 'source' if args.ui == 'full' else args.workspace or 'studio'
    if args.frame:
        frame, frame_size = image(args.frame)
        check_bounds(args.slot, frame_size, '--slot')
        workspace = 'reference'
    return dict(movie=movie, frames=sources, sizes=sizes, inputUI=args.ui, viewport=args.viewport,
                workspace=workspace, frame=frame, frameSize=frame_size, slot=args.slot)


ASSETS = Path(__file__).resolve().parents[1] / 'assets'


def player_ui(language, labels):
    catalog = json.loads((ASSETS / 'ui.json').read_text(encoding='utf8'))
    tag = language.replace('_', '-').lower()
    if labels:
        if not re.fullmatch(r'[a-z]{2,3}(?:-[a-z0-9]{2,8})*', tag):
            raise ValueError('Use an explicit language tag with --labels, e.g. --lang fr.')
        custom = json.loads(labels.read_text(encoding='utf8'))
        if isinstance(custom, dict):
            custom.setdefault('sound', catalog['en']['sound'])  # Older translation packs.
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
    parser.add_argument('images', type=Path, nargs='+', help='ordered PNG/JPEG stages or one clean, browser-decodable MP4')
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--ui', required=True, choices=['none', 'partial', 'full'],
                        help='Inspect every image first: artwork only, cropped UI, or full UI')
    parser.add_argument('--viewport', type=rectangle, help='clean artwork x,y,width,height in each screenshot')
    workspace = parser.add_mutually_exclusive_group()
    workspace.add_argument('--workspace', choices=['studio', 'blender'], help='draw a workspace (default: neutral studio)')
    workspace.add_argument('--frame', type=Path, help='full workspace screenshot to host the artwork')
    parser.add_argument('--slot', type=rectangle, help='destination x,y,width,height in --frame')
    parser.add_argument('--ui-track', type=Path, help='JSON of measured controls, gestures and captured UI states')
    parser.add_argument('--fidelity', choices=['native', 'reference', 'mock'],
                        help='require this declared workspace source; never substitute a mock')
    parser.add_argument('--seed', type=int, help='replayable unsigned 32-bit seed')
    parser.add_argument('--style', choices=['random','sweep','radial','scatter'], default='random')
    parser.add_argument('--position', choices=['top-left','top-right','bottom-left','bottom-right'], default='top-left')
    parser.add_argument('--lang', default='auto', help='UI language: en, zh-CN, zh-TW, ja, ko, or auto (browser)')
    parser.add_argument('--labels', type=Path, help='JSON translations for a custom --lang tag')
    parser.add_argument('--seconds', type=float, help='duration of the entire preview')
    parser.add_argument('--assembly', type=Path, help='part motion and camera JSON for aligned transparent PNG layers')
    parser.add_argument('--score', type=Path, help='overlapping normalized motion paths and sound cues (JSON)')
    parser.add_argument('--density', choices=DENSITIES, default='classic')
    parser.add_argument('--count', type=int, help='override the active cursor budget (1–48)')
    parser.add_argument('--silent', action='store_true', help='disable the synthesized stereo soundtrack')
    args = parser.parse_args()
    count = DENSITIES[args.density] if args.count is None else args.count
    if not 1 <= count <= 48:
        parser.error('Use --count between 1 and 48.')
    seed = secrets.randbits(32) if args.seed is None else args.seed
    if not 0 <= seed < 2**32:
        parser.error('Seed must be between 0 and 4294967295.')
    duration = args.seconds if args.seconds is not None else max(8, len(args.images)*5)
    if args.assembly:
        if (args.ui != 'none' or args.ui_track or args.score or not 2 <= duration <= 300 or
                any(p.suffix.lower() != '.png' for p in args.images)):
            parser.error('Use --assembly with PNG layers, --ui none and 2–300 seconds, without other tracks.')
    elif args.ui_track:
        if args.seconds is None or not (2 <= duration <= 300):
            parser.error('Specify --seconds (2 to 300) for a UI track.')
    elif not (2*len(args.images) <= duration <= 300):
        parser.error('Allow at least two seconds per image and at most 300 seconds total.')
    if args.out.suffix.lower() != '.html':
        parser.error('--out must end in .html')
    try:
        lang, ui = player_ui(args.lang, args.labels)
        data = dict(lang=lang, ui=ui, count=count, sound=not args.silent, seed=seed, style=args.style, position=args.position, seconds=duration,
                    **preflight(args))
        if args.assembly:
            if len(set(data['sizes'])) != 1:
                raise ValueError('Align all assembly layers to the same canvas.')
            data['assembly'] = load_assembly(args.assembly, duration, len(args.images))
        if args.score:
            data['score'] = load_score(args.score, duration)
        if args.ui_track:
            data['track'] = load_track(args.ui_track, data, duration, image)
        captured = data['workspace'] in ('source', 'reference')
        data['fidelity'] = data['track']['source'] if args.ui_track else ('reference' if captured else 'mock')
        if args.fidelity and args.fidelity != data['fidelity']:
            raise ValueError('Workspace source mismatch. For native, supply a native --ui-track with captures.')
        template = (ASSETS / 'player.html').read_text(encoding='utf8')
        for module in ('workspace', 'motion', 'sound', 'assembly'):
            template = template.replace('/*SWARM_' + module.upper() + '*/',
                                        (ASSETS / (module + '.js')).read_text(encoding='utf8'))
        timeline = (ASSETS / 'ui_track.js').read_text(encoding='utf8') if args.ui_track else ''
        template = template.replace('/*SWARM_TRACK*/', timeline)
        config = json.dumps(data, separators=(',', ':')).replace('<', r'\u003c')
        with args.out.open('x', encoding='utf8') as out:
            out.write(template.replace('/*SWARM_CONFIG*/null', config))
    except (OSError, ValueError) as e:
        parser.error(str(e))
    print(f'{args.out} | input UI={args.ui} (declared) | workspace={data["workspace"]} | '
          f'fidelity={data["fidelity"]} (declared) | lang={lang} | seed={seed} | seconds={duration:g} | '
          f'budget={count} | sound={not args.silent}')


if __name__ == '__main__':
    main()
