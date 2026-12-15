"""Validate a legacy shared-panel state lane and inline its local pixel patches."""
import json
import math
from pathlib import Path


def require(ok, message):
    if not ok:
        raise ValueError('UI track: ' + message)


def fields(obj, required, optional=()):
    require(isinstance(obj, dict) and set(required) <= obj.keys()
            and obj.keys() <= set(required) | set(optional),
            'expected keys ' + ', '.join(required) + '; optional: ' + ', '.join(optional))


def unique(items):
    result = {}
    for key, value in items:
        require(key not in result, f'duplicate key: {key}')
        result[key] = value
    return result


def name(value):
    return isinstance(value, str) and bool(value.strip())


def load_track(path, data, seconds, image):
    spec = json.loads(path.read_text(encoding='utf8'), object_pairs_hook=unique)
    fields(spec, ['version', 'app', 'source', 'canvas', 'roles', 'initial', 'states', 'actions'], ['protect'])
    size = data['frameSize'] or data['sizes'][0]
    require(data['workspace'] in ('source', 'reference'), 'supply --frame and --slot or --ui full with --viewport')
    require(type(spec['version']) is int and spec['version'] == 1, 'expected version 1')
    require(name(spec['app']) and spec['source'] in ('native', 'reference'), 'describe app and source')
    require(spec['canvas'] == list(size) and all(type(i) is int for i in spec['canvas']), 'canvas must match the workspace in source pixels')
    roles, states = spec['roles'], spec['states']
    require(isinstance(roles, list) and 1 <= len(roles) <= 48 and all(map(name, roles))
            and len(set(roles)) == len(roles), 'use 1–48 unique role names')
    require(isinstance(states, dict) and all(map(name, states)), 'expected named states')

    def rect(r):
        require(isinstance(r, list) and len(r) == 4 and all(type(i) is int for i in r), 'expected [x,y,w,h]')
        x, y, w, h = r
        require(min(x, y) >= 0 and min(w, h) > 0 and x+w <= size[0] and y+h <= size[1],
                f'out of bounds: {r}')

    require(isinstance(spec.get('protect', []), list), 'protect must be a list')
    for r in spec.get('protect', []):
        rect(r)
    patches, indexes = [], {}
    for key, state in states.items():
        fields(state, ['stage'], ['object', 'mode', 'panel', 'popup', 'selection', 'targets', 'layers'])
        stage = state['stage']
        require(type(stage) is int and (0 if data['frame'] else 1) <= stage <= len(data['frames']),
                f'{key}: invalid 1-based stage (0 requires a separate frame)')
        for attr in ('object', 'mode', 'panel', 'popup', 'selection'):
            require(attr not in state or name(state[attr]), f'{key}: invalid {attr}')
        targets = state.get('targets', {})
        require(isinstance(targets, dict) and all(map(name, targets)), f'{key}: expected named targets')
        for r in targets.values():
            rect(r)
        require(isinstance(state.get('layers', []), list), f'{key}: expected a list of layers')
        for layer in state.get('layers', []):
            fields(layer, ['image', 'x', 'y'])
            src = layer.pop('image')
            require(name(src) and not Path(src).is_absolute(), 'patch paths must be relative')
            file = (path.parent / src).resolve()
            require(path.parent.resolve() in file.parents, 'keep patches inside the track directory')
            if file not in indexes:
                uri, dims = image(file)
                indexes[file] = len(patches)
                patches.append(dict(uri=uri, size=dims))
            layer['index'] = indexes[file]
            rect([layer['x'], layer['y'], *patches[layer['index']]['size']])
    spec['patches'] = patches

    def timestamp(t):
        require(type(t) in (int, float) and 0 <= t <= seconds and math.isfinite(t), 'invalid action time')
        return t

    current, end = spec['initial'], -1
    require(name(current) and current in states, 'unknown initial state')
    require(isinstance(spec['actions'], list) and spec['actions'], 'expected actions')
    visited = {current}
    for a in spec['actions']:
        fields(a, ['start', 'at', 'role', 'from', 'target', 'to'], ['drag'])
        require(end < timestamp(a['start']) < timestamp(a['at']), 'overlapping focus or unordered times')
        require(a['role'] in roles and a['from'] == current, f'expected a known role and from={current}')
        require(name(a['target']) and a['target'] in states[current].get('targets', {}),
                f'{current}: target not available before press')
        end = a['at']
        if 'drag' in a:
            require(isinstance(a['drag'], list) and a['drag'], 'a drag needs waypoints')
            for point in a['drag']:
                fields(point, ['at', 'x', 'y'], ['state'])
                rect([point['x'], point['y'], 1, 1])
                require(timestamp(point['at']) > end, 'drag times must increase')
                end = point['at']
                if 'state' in point:
                    require(name(point['state']) and point['state'] in states, 'unknown drag state')
                    visited.add(point['state'])
            require('state' not in point or point['state'] == a['to'], 'release state must match to')
        require(name(a['to']) and a['to'] in states and a['to'] != current, 'unknown or unchanged destination')
        current = a['to']
        visited.add(current)
    require(visited == states.keys(), 'remove unreachable states and their images')
    require({states[k]['stage'] for k in visited} >= set(range(1, len(data['frames'])+1)),
            'remove unused stage images')
    return spec
