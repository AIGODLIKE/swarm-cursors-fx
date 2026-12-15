"""Capture real Blender panel states in a dedicated foreground process, never the desktop."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile


def launch():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('project', type=Path, help='self-contained, authorized .blend file')
    parser.add_argument('--blender', required=True, help='Blender executable')
    parser.add_argument('--out', type=Path, required=True, help='new folder for private screenshots')
    parser.add_argument('--language', required=True, help='Blender locale ID, e.g. en_US, zh_HANS, ja_JP')
    parser.add_argument('--object', required=True, help='exact name of a visible object')
    parser.add_argument('--panels', nargs='+', default=['OBJECT', 'MODIFIER', 'MATERIAL'])
    args = parser.parse_args()
    if not args.project.is_file() or args.project.suffix.lower() != '.blend':
        parser.error('Provide a local .blend file.')
    if any(not panel.isidentifier() or not panel.isupper() for panel in args.panels):
        parser.error('Expected Blender panel IDs, e.g. OBJECT MODIFIER MATERIAL.')
    out = args.out.resolve()
    out.mkdir()
    with tempfile.TemporaryDirectory(prefix='swarm-capture-') as folder:
        root = Path(folder)
        copy = root / 'capture.blend'
        shutil.copyfile(args.project, copy)
        env = os.environ.copy()
        for key in ('CONFIG', 'SCRIPTS', 'EXTENSIONS', 'DATAFILES'):
            env['BLENDER_USER_' + key] = str(root / key)
        env['SWARM_CAPTURE'] = json.dumps(dict(out=str(out), object=args.object,
                                              panels=args.panels, language=args.language))
        env['TMPDIR'] = env['TEMP'] = env['TMP'] = str(root)
        runner = str(Path(__file__).resolve())
        # Set the recovery folder and suppress startup UI before loading the copy.
        setup = ('import bpy, os; bpy.context.preferences.view.show_splash=False; '
                 'bpy.context.preferences.use_preferences_save=False; '
                 'bpy.context.preferences.filepaths.temporary_directory=os.environ["TMPDIR"]')
        subprocess.run([args.blender, '--factory-startup', '--disable-autoexec', '--window-geometry',
                        '0', '40', '1920', '1080', '--python-exit-code', '1', '--python-expr', setup,
                        str(copy), '--python', runner, '--', 'swarm-capture'], env=env, check=True, timeout=120)
    if not (out / 'capture.json').exists():
        parser.error('Capture incomplete. Review Blender output; do not use partial shots.')
    print(f'Review screenshots and measure controls in {out}')


def capture():
    import bpy
    import traceback
    options = json.loads(os.environ['SWARM_CAPTURE'])
    out = Path(options['out'])
    ctx = bpy.context
    window = ctx.window_manager.windows[0]
    prefs = ctx.preferences.view
    prefs.language = options['language']
    prefs.use_translate_interface = True
    prefs.ui_scale = 1.0
    area = next(a for a in window.screen.areas if a.type == 'PROPERTIES')
    obj = ctx.view_layer.objects.get(options['object'])
    if obj is None or not obj.visible_get() or ctx.mode != 'OBJECT':
        raise ValueError('Choose a visible object and a project saved in Object Mode.')
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    ctx.view_layer.objects.active = obj
    if not obj.select_get():
        raise ValueError('Cannot select this object.')

    def steps():
        shots = []
        for index, panel in enumerate(options['panels']):
            for _ in range(2):
                with ctx.temp_override(area=area):
                    area.spaces.active.context = panel
                    area.tag_redraw()
                yield
            bpy.ops.wm.redraw_timer(type='DRAW_WIN_SWAP', iterations=3)
            if area.spaces.active.context != panel:
                raise ValueError(f'Panel unavailable: {panel}')
            file = f'{index:02d}-{panel}.png'
            if 'FINISHED' not in bpy.ops.screen.screenshot(filepath=str(out / file)):
                raise RuntimeError('Window capture failed')
            shots.append(dict(file=file, panel=panel))
        # Area bounds include headers and overlays. They are not clean artwork slots.
        areas = [dict(type=a.type, bounds=[a.x, window.height-a.y-a.height, a.width, a.height])
                 for a in window.screen.areas]
        result = dict(host=bpy.app.version_string, language=prefs.language, object=obj.name,
                      canvas=[window.width, window.height], areas=areas, shots=shots)
        (out / 'capture.json').write_text(json.dumps(result, indent=2), encoding='utf8')

    sequence = steps()

    def tick():
        try:
            with ctx.temp_override(window=window):
                next(sequence)
            return .45
        except StopIteration:
            pass
        except Exception:
            traceback.print_exc()
        bpy.ops.wm.quit_blender()
        return None

    bpy.app.timers.register(tick, first_interval=1.5)


if __name__ == '__main__':
    if sys.argv[-2:] == ['--', 'swarm-capture'] and os.environ.get('SWARM_CAPTURE'):
        capture()
    else:
        launch()
