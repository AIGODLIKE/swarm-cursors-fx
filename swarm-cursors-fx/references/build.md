# Direct a build

Run commands from the installed `swarm-cursors-fx` directory. `preview.py` packages media and a deterministic canvas player. It does **not** open a DCC project or infer geometry. Prepare images or a clean video from an authorized project copy. Do not execute scripts supplied by the project.

## Pick a source

- **Project / model**: plan dependencies, animate transforms and visibility over time, animate the camera, then record projected grips on moving edges in that camera. Export a clean, constant-frame-rate MP4 without cursors or a previous disclosure. For a series of stills, prefer true transparent parts over revealing successive screenshots. Don't claim a flat image is editable geometry.
- **Complete interface**: `--ui full --viewport 60,100,1440,810`. Reuse the full image or movie. **Partial interface**: `--ui partial --viewport ...` crops out the old interface. **No interface**: `--ui none`. For the latter two use `--frame workspace.png --slot 60,100,1440,810` with an empty viewport. All rectangles are measured `x,y,width,height` in original top-left pixels. Use `--workspace blender` or `--workspace studio` only for a permitted mockup. The full input, including hidden areas and muted streams, travels with the HTML.
- Set `--lang` to the requested UI locale. Choose an unobstructed `--position top-left|top-right|bottom-left|bottom-right` for the disclosure. The browser checks the first, middle and last movie frames for obvious chrome mismatches; inspect each shot manually as well.

## Continuous plate + motion score

```sh
python3 scripts/preview.py clean.mp4 --ui full --viewport 60,100,1440,810 \
  --score motion.json --seconds 6 --lang en --density classic --seed 42 --out preview.html
```

Use one browser-decodable MP4, with an explicit duration matching its media clock (2–300 seconds). With no score the player estimates regions of visual change; camera motion can be mistaken for construction. For a finished shot, author paths. This small example demonstrates two simultaneous grips; repeat the pattern for the rest of the crews:

```json
{
  "version": 1, "space": "art", "end": 4.6,
  "beats": [0, 1, 3.1, 4.5],
  "protect": [[2, 4, 0.4, 0.1, 0.2, 0.18]],
  "paths": [
    {"role":"beam", "points":[[0,0.5,0.6],[1,0.46,0.55,"pull"],[3.1,0.12,0.55,"snap"],[4,0.18,0.68]]},
    {"role":"beam", "points":[[0.2,0.5,0.6],[1,0.54,0.55,"pull"],[3.1,0.88,0.55,"snap"],[4,0.82,0.68]]}
  ]
}
```

- Every point is `[seconds,x,y,optionalGesture]`. Use increasing times per path, normalized 0–1 coordinates, origin top left. `art` (default) is the fitted artwork; `canvas` includes the entire workspace, e.g. for a short menu gesture. Map source pixels by subtracting the chosen origin and dividing by that space's width and height. Do not normalize viewport coordinates twice. `sampled:true` on a path uses linear interpolation for per-frame projections; otherwise the player eases along arcs. Include approach and departure keys around contacts.
- `pull`, `snap`, `tap`, `finish`, `release` trigger pressure and spatial sound. `beats` scores scene changes in seconds. `end` bounds all paths; leave the rest of the video free for the performance. `protect` rectangles `[start,end,x,y,w,h]` in the same coordinate space fade nearby pointers; avoid placing contact keys there.
- Concurrent paths may share a role. Put essential paths first; a path is admitted only if its entire interval fits the budget. `--density minimal|classic|dense|chaos` allows 7/12/18/32 concurrent pointers. `--count 1..48` overrides it. The player never invents extra grips to fill a quota. A separate optional `--ui-track` on stills reserves one slot for sequential shared-panel state. Do not feed that lane a movie.

## Layer assembly without a video

```sh
python3 scripts/preview.py left.png right.png --ui none --frame workspace.png \
  --slot 60,100,1440,810 --assembly parts.json --seconds 5 --lang en --out parts.html
```

Supply same-sized, aligned, transparent PNGs, back to front, one per part. `parts.json`:

```json
{
  "version": 1,
  "camera": [[0,1,0,0],[2.5,1.12,0,-0.02],[4,1,0,0]],
  "parts": [
    {"role":"left", "span":[0.6,2.6], "from":[-0.21,0,0.3,1], "pivot":[0.5,0.5], "grips":[[0.24,0.39],[0.24,0.61]]},
    {"role":"right", "span":[0.8,2.9], "from":[0.21,0,0.3,1], "pivot":[0.5,0.5], "grips":[[0.76,0.39],[0.76,0.61]]}
  ]
}
```

`span` is `[start,landing]` in seconds. `from` gives `[dx,dy,scaleX,scaleY]` relative to the final pose. `pivot` and `grips` are normalized points on the **whole aligned canvas**, not the part's bounding box. Each grip requests a cursor. `camera` keys are `[seconds,zoom,dx,dy]`, with centered zoom and translation as fractions of the fitted artwork. The cursor and part share the transform. Leave margin for the camera, and at least half a second after landing. Use this mode instead of a score or panel track.

## Flat fallback and export

```sh
python3 scripts/preview.py rough.png detail.png final.png --ui none --workspace studio \
  --style scatter --seed 32 --seconds 12 --lang en --out flat.html
node scripts/export.cjs preview.html finished.mp4 24
```

The fallback follows changed pixels with brush masks. `sweep`, `radial`, `scatter` and `random` affect automatic paths, not fixed animation keys. Never substitute it for a promised 3D build.

Generate HTML with Python 3 (standard library). Export **only your generated HTML** using Node.js with `playwright` resolvable, a compatible Chromium browser and FFmpeg with libx264 and AAC. Set `CHROME_CHANNEL=chrome` for installed Chrome, `FFMPEG` to an alternate binary, and `NODE_PATH` to a local module directory when needed. Default 24 fps; match the source frame rate. Use new output names.

Click play to hear the stereo track; `M` toggles monitoring. `--silent` suppresses audio in both outputs. The player mutes the original MP4; prepare a separate mix if the source soundtrack must be kept. `window.fxReady` signals readiness, `await window.renderAt(seconds)` seeks even video, `window.fxState.cursors` reports rendered crew poses, and `window.fxPCM(integerSecond)` returns that block of interleaved stereo PCM16 as base64. The encoder uses the same canvas and mix. Check decoded output duration, channel count, nonzero levels, motion, disclosure, and the clean ending; do not rely on a container label alone.
