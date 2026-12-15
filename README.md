# swarm-cursors-fx

**English** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![Colorful cursors assemble a city and a character in Blender, then switch from a gray model to the finished scene.](media/blender-demo.webp)

[Full Blender demo · 36 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/blender-demo.mp4)

Turn a project, model, or image into a short animation of colorful cursors building your work together. Choose the app you want on screen, or let the agent suggest one.

Blender is one example. You can also work with material from Maya, Cinema 4D, Houdini, ZBrush, Photoshop, Krita, Nuke, and other creative apps.

The agent checks each image before placing cursors. It reuses a complete workspace, crops partial screenshots to the artwork, or places a standalone render inside a workspace. Artwork changes stay inside the viewport; captured UI states can change in sync. The demo uses custom cursor paths. It’s a video effect, not a recording of live editing or a reconstruction of the artist’s actual steps. Previews and exported videos display `This is a video effect` throughout.

## Install with one prompt

Send this to an agent that can install skills from GitHub. No manual download or extraction is needed.

```text
Install the skill from https://github.com/AIGODLIKE/swarm-cursors-fx/tree/main/swarm-cursors-fx and verify the installation.
```

## Use your own work

Attach your files and send:

```text
Use $swarm-cursors-fx to animate cursors building this piece.
```

### Project file + chosen app

Attach the project and name the app you want to see on screen. For example, attach a `.blend` file and send:

```text
Use $swarm-cursors-fx to animate this build in Blender.
```

With a compatible local app or reader, the agent can use actual objects, layers, and materials to plan the sequence. If it cannot open the project, it will tell you and ask for an export or images.

<details>
<summary>Project file only</summary>

```text
Use $swarm-cursors-fx to choose a workspace for this project
and animate the build.
```

</details>

<details>
<summary>Project file + final render</summary>

```text
Use $swarm-cursors-fx to plan the build from this project
and match the final shot to this render.
```

</details>

<details>
<summary>3D model (FBX, OBJ, GLB, USD)</summary>

```text
Use $swarm-cursors-fx to assemble this model in Maya,
starting with the main shapes and adding the details last.
```

</details>

<details>
<summary>One finished image</summary>

```text
Use $swarm-cursors-fx to paint this image in Photoshop,
from broad strokes to highlights.
```

</details>

<details>
<summary>App screenshot</summary>

```text
Use $swarm-cursors-fx to keep this interface intact
and animate the build inside the viewport.
```

</details>

<details>
<summary>Images from different stages</summary>

```text
Use $swarm-cursors-fx to animate these stages in order.
Have the cursors work where each change happens.
```

</details>

<details>
<summary>Random variations</summary>

```text
Use $swarm-cursors-fx to try three different cursor routines.
Keep the same ending and share each seed.
```

</details>

### Customize the effect

Optionally specify duration, app, interface language, cursor count, style, or output format. For example: “Use four cursors and export a 20-second MP4.”

The bundled script takes PNG or JPEG images and produces HTML. It does not open projects or models. MP4 export requires a browser and video encoder.

## Try it without an agent

You need Python 3 and a modern browser. From the repository root, replace `final.jpg` with your image path and run:

New menus and player controls follow the language of your request unless you specify a different UI language. The standalone player uses the browser language if you omit `--lang`. Text already in an image stays unchanged.

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --ui none --workspace blender --lang en --style sweep --seed 42 --out preview.html
```

`--ui` describes the **input**. Inspect each image first. The browser checks for signs of controls and may flag a mismatch; it cannot identify the app or measure the viewport for you.

- **Artwork only:** `--ui none` adds a neutral workspace by default. The example above uses a simulated Blender layout.
- **Complete screenshot:** use `--ui full --viewport 52,64,1220,704` instead of `--ui none --workspace blender`. Measure the actual artwork bounds in source pixels: `x,y,width,height` from the top left, excluding controls.
- **Partial screenshot:** `--ui partial --viewport 40,30,800,600` extracts the artwork. For this or a plain render, use `--frame workspace.png --slot 80,90,1200,900` instead of `--workspace` to place it in a screenshot of another app. Measure the slot in that screenshot.

Open `preview.html` and click **Randomize** to try a new arrangement. Use the same input, style, and seed to replay a result. For multiple stages, replace `final.jpg` with `rough.png detail.png final.png` in that order. Keep the framing and aspect ratio consistent.

The HTML file embeds your original images. Check what’s included before sharing it.

### Use the actual app interface

For a named app, start with authorized full-window captures. If the app is unavailable, supply a matching screenshot and any panel states you want to animate. The built-in Blender layout is a timing mockup, not a replica.

> Use $swarm-cursors-fx with this project’s actual workspace. Have one cursor select the housing, another drag the bevel width, then switch to rendered shading. Keep the geometry and panel values in sync.

`preview.py` accepts `--ui-track track.json --seconds 12` with full screenshots or a measured `--frame` and `--slot`. Use `--fidelity native` to require a track declared as native; this checks the declaration, not the authenticity of a screenshot. The optional `capture_blender.py` opens a separate Blender instance on a temporary project copy to capture Properties tabs. Other apps use the same track format with their own screenshots. [Capture workflow and JSON example](swarm-cursors-fx/references/ui-track.md).

## Prompts to try

- **Compare three styles:** “Try a sweeping relay, a radial reveal, and parallel work across scattered regions. Keep the final frame identical and save each seed.”
- **Divide the work:** “Have the lead cursor block out the main shapes, the others fill in details, and the last one turn on the lights.”
- **Wire a node graph:** “Connect nodes in dependency order. After each connection, update only the affected part of the preview.”
- **Paint in stages:** “Move from line art to flat colors, shadows, and highlights. Keep cursors away from the subject’s face.”

The script includes `sweep`, `radial`, and `scatter`. Object-specific actions and avoiding faces require the agent to plan around your material.

Want to watch AI actually work in Blender, step by step? Try [InfHeartOS](https://infheart.tripo3d.ai/).

## Credits and license

Inspired by [Joel Califa’s Swarm](https://califa.github.io/swarm-site/) and [Dhvanil Patel’s Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors). This is an independent implementation. It includes no code or media from either project.

The original code and documentation are available under the [MIT License](LICENSE). The demo video, animated preview, your artwork, and third-party assets are not covered by this license. See the [attribution notice](swarm-cursors-fx/NOTICE.md).
