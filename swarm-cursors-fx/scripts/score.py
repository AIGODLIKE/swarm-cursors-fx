"""Read a portable, data-only score. Paths may overlap, even within a role."""
import json
import math

from ui_track import unique

DENSITIES = {'minimal': 7, 'classic': 12, 'dense': 18, 'chaos': 32}


def load_score(path, seconds):
    score = json.loads(path.read_text(encoding='utf8'), object_pairs_hook=unique)

    def require(ok, msg):
        if not ok:
            raise ValueError('Score: ' + msg)

    def number(n, limit):
        return type(n) in (float, int) and 0 <= n <= limit and math.isfinite(n)

    require(isinstance(score, dict) and score.get('version') == 1 and
            set(score) <= {'version', 'space', 'end', 'paths', 'beats', 'protect'}, 'expected version 1')
    require(score.get('space', 'art') in ('art', 'canvas'), 'use art or canvas coordinates')
    end = score.setdefault('end', seconds)
    require(number(end, seconds) and end > 0, 'end must be within the movie')
    paths = score.get('paths')
    require(isinstance(paths, list) and paths, 'provide at least one path')
    for i, item in enumerate(paths):
        require(isinstance(item, dict) and set(item) <= {'points', 'role', 'sampled'} and
                isinstance(item.get('role'), str) and item['role'].strip() and
                isinstance(item.get('sampled', False), bool), f'invalid role or fields in path {i}')
        points = item.get('points')
        require(isinstance(points, list) and len(points) >= 2, f'path {i} needs two or more keys')
        last = -1
        for key in points:
            require(isinstance(key, list) and len(key) in (3, 4) and number(key[0], end) and
                    key[0] > last and all(number(x, 1) for x in key[1:3]),
                    f'path {i}: use increasing [seconds, x, y] with normalized coordinates')
            require(len(key) == 3 or key[3] in ('tap', 'pull', 'snap', 'finish', 'release'),
                    f'unknown gesture in path {i}')
            last = key[0]
    beats = score.get('beats', [])
    require(isinstance(beats, list) and all(number(t, seconds) for t in beats) and
            sorted(set(beats)) == beats, 'beats must be increasing timestamps')
    zones = score.get('protect', [])
    require(isinstance(zones, list), 'protect must be a list')
    for zone in zones:
        require(isinstance(zone, list) and len(zone) == 6 and all(number(t, seconds) for t in zone[:2])
                and zone[0] < zone[1] and all(number(v, 1) for v in zone[2:])
                and 0 < zone[4] <= 1-zone[2]+1e-9 and 0 < zone[5] <= 1-zone[3]+1e-9,
                'protect: expected [start, end, x, y, width, height]')
    return score


def load_assembly(path, seconds, count):
    """Validate an ordered stack of aligned, transparent part images."""
    data = json.loads(path.read_text(encoding='utf8'), object_pairs_hook=unique)

    def check(ok, message):
        if not ok:
            raise ValueError('Assembly: ' + message)

    def vector(v, n, low, high):
        return isinstance(v, list) and len(v) == n and all(
            type(x) in (float, int) and low <= x <= high for x in v)

    check(isinstance(data, dict) and data.get('version') == 1 and
          set(data) <= {'version', 'parts', 'camera'}, 'expected version 1')
    parts = data.get('parts')
    check(isinstance(parts, list) and len(parts) == count, 'supply one part per input PNG, back to front')
    for p in parts:
        check(isinstance(p, dict) and set(p) <= {'role', 'span', 'from', 'pivot', 'grips'} and
              isinstance(p.get('role'), str) and p['role'].strip(), 'invalid part or role')
        check(vector(p.get('span'), 2, 0, seconds) and p['span'][1]-p['span'][0] >= .2,
              'span must be [start, landing] at least 0.2 seconds apart')
        check(vector(p.get('from'), 4, -4, 4) and min(p['from'][2:]) >= 0,
              'from must be [dx, dy, scaleX, scaleY] with nonnegative scales')
        check(vector(p.get('pivot'), 2, 0, 1), 'pivot must be normalized [x,y]')
        grips = p.get('grips')
        check(isinstance(grips, list) and len(grips) <= 48 and all(vector(g, 2, 0, 1) for g in grips),
              'grips must be a list of normalized [x,y] points')
    camera = data.get('camera', [])
    check(isinstance(camera, list), 'camera must be a list')
    last = -1
    for key in camera:
        check(vector(key, 4, -2, max(seconds, 4)) and 0 <= key[0] <= seconds and last < key[0]
              and 0 < key[1] <= 4 and max(map(abs, key[2:])) <= 2,
              'camera keys must be increasing [seconds, zoom, dx, dy]')
        last = key[0]
    return data
