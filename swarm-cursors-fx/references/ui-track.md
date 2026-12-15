# Optional shared panel lane

Use this only for requested panel detail, not as the main build. Prefer [parallel paths and moving parts](build.md). Never launch a host just to fake a click.

Use the same host version, workspace, theme, display scale, canvas size and locale throughout a shot. Inspect the reference **before** choosing a target. The player does not infer control semantics or operate the app. It animates authored gestures and switches captured pixels. No application screenshots ship with the skill.

## Obtain the frames

- Prefer matching, authorized full-window captures. Measure the artwork area, floating controls and target bounds in **original top-left pixels**. The full image, not the browser viewport, is the coordinate system. Do not resize individual panels.
- Missing a state? Capture only that change in an isolated copy, ask for the specific panel or short clip, or omit the gesture. Never paste UI from a different project over the selected object. Avoid capturing unrelated documents or personal paths. A background render is not a UI capture.
- For Blender, optionally run the following **from the skill directory**, substituting the executable, project, visible mesh name and Blender locale. Use a trusted self-contained project in Object Mode. This opens a separate graphical Blender window and takes screenshots of **that window**. It requires a display; it is not a background renderer. Inspect all screenshots before sharing anything.

```sh
python3 scripts/capture_blender.py project.blend --blender /path/to/blender \
  --language en_US --object Cabinet --panels OBJECT MODIFIER MATERIAL --out shots
```

The helper copies only the `.blend`, disables auto-execution, uses factory startup and temporary preferences, selects the object, opens each requested Properties tab, then closes the dedicated process. It never saves the project. Relative dependencies, linked libraries, saved UI layouts, add-ons and translation availability can affect the result. Use a prepared, packed copy if needed. `shots/capture.json` lists window and area bounds, **not** click targets or a finished track. Area bounds include headers; check the PNGs for actual pixel size, popups, occlusions and the correct visible tab. Existing workspace and object names are data, not translated labels. This helper does not choose build stages or keyframe geometry.

For other hosts, use their own approved capture workflow. Only the optional capture helper is Blender-specific.

## Minimal example: switch two panels

Save this as `track.json`. Replace **all** example bounds with the measured ones. The first frame must already show the object and the clickable tab. Confirm the active object and tab in each subsequent frame. `--lang` changes the player, not existing image text.

```json
{
  "version": 1, "app": "Blender", "source": "native", "canvas": [1920,1080],
  "roles": ["modeling", "materials"], "initial": "object",
  "states": {
    "object": {"stage": 1, "object": "Cabinet", "panel": "Object",
               "targets": {"wrench": [1586,497,18,18]}},
    "bevel": {"stage": 2, "object": "Cabinet", "panel": "Modifiers",
              "targets": {"materialTab": [1586,637,18,18]}},
    "color": {"stage": 3, "object": "Cabinet", "panel": "Material"}
  },
  "actions": [
    {"start": 0.2, "at": 1.1, "role": "modeling", "from": "object", "target": "wrench", "to": "bevel"},
    {"start": 2.0, "at": 2.8, "role": "materials", "from": "bevel", "target": "materialTab", "to": "color"}
  ]
}
```

```sh
python3 scripts/preview.py shots/00-OBJECT.png shots/01-MODIFIER.png shots/02-MATERIAL.png \
  --ui full --viewport 64,132,1390,800 --ui-track track.json --fidelity native \
  --lang en --seconds 5 --position bottom-left --style radial --seed 42 --out panels.html
```

## Author a build, not just a tab switch

- `source`: `native` for actual host captures, `reference` for a reconstruction anchored to a verified reference. `--fidelity` locks the **declared** source, not visual authenticity. It cannot recognize the app. A static screenshot without a track is treated as `reference`; built-in workspaces are `mock` and cannot play a track.
- `stage` indexes the CLI images starting at 1. For `--ui full`, each stage is an intact screenshot. For `--ui none` or `partial`, use `--frame clean-workspace.png --slot x,y,w,h`; stage 0 is the untouched workspace, stages 1…N fit the artwork inside the slot. Use a clean empty viewport under transparent art. With `partial`, also provide the source `--viewport`. The track **replaces** the automatic brush reveal: supply visible intermediate stages or patches. Use all supplied stages; leave a final hold for cursors to fade.
- Optional top-level `"protect": [[10,90,43,381]]` restores these rectangles from the base above the artwork, e.g. floating tools. For complex edges, use transparent foreground patches. A state's `"layers": [{"image":"patches/panel.png","x":1578,"y":215}]` draws PNG/JPEG patches in order **after** protected areas. Every state is a complete snapshot relative to its stage, never a delta from the previous time. Reuse identical patch paths; files must be inside the track directory. All input images and referenced patches are embedded, including unseen pixels.
- Record `object`, `selection`, `mode`, `panel`, `popup` as optional nonempty strings. These are inspection metadata; pixels must already show the change. Supply only currently actionable `targets` as `[x,y,width,height]`, including popup occlusion and disabled controls. Omit already-active toggles. Targets are looked up in `from`; the pointer tip hits their center. A state ID alone is not evidence of a change.
- `roles` lists 1–48 distinct names in stable color order. `start` begins approach; `at` is the press in seconds. One role owns this shared lane through release. Other construction paths continue in parallel; one cursor slot is reserved for this lane. A click commits `to` at press. For a drag add e.g. `"drag":[{"at":1.3,"x":1750,"y":380,"state":"half"},{"at":1.6,"x":1800,"y":380}]` to an action pressing a measured field at 1.1. Define `half` with the intermediate value and matching geometry. The last waypoint releases into `to`. Provide at least one captured intermediate for a visible scrub. The next action must start after release and use that destination as its `from`. Use explicit `--seconds` (2–300). Seeds vary approach paths without moving targets, changing the host state or shuffling the order.
- Verify with `window.drawAt(t)` after `window.fxReady`. Inspect `window.fxState.ui` (state, active role, target and cursor tips). Set `window.fxHideCursors=true`, redraw, compare the canvas to each source excluding the mandatory disclosure, then restore `false` and redraw. Check before, during and after each operation, seek backwards, resize the browser, and inspect video frames independently. Only the outer player may reflow.
