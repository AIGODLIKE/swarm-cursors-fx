"""Build a local, self-contained swarm preview using only Python's standard library."""
import argparse
import base64
import json
from pathlib import Path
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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('images', type=Path, nargs='+', help='ordered PNG or JPEG stages')
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--seed', type=int, help='replayable unsigned 32-bit seed')
    parser.add_argument('--style', choices=['random','sweep','radial','scatter'], default='random')
    parser.add_argument('--position', choices=['top-left','top-right','bottom-left','bottom-right'], default='top-left')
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
        data = dict(seed=seed, style=args.style, position=args.position, seconds=duration,
                    frames=[image_uri(i) for i in args.images])
        template = (Path(__file__).resolve().parents[1] / 'assets' / 'player.html').read_text(encoding='utf8')
        with args.out.open('x', encoding='utf8') as out:
            out.write(template.replace('/*SWARM_CONFIG*/null', json.dumps(data, separators=(',',':'))))
    except (OSError, ValueError) as e:
        parser.error(str(e))
    print(f'{args.out} | seed={seed} | style={args.style} | seconds={duration:g}')


if __name__ == '__main__':
    main()
