# swarm-cursors-fx

**English** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

> [!WARNING]
> **Using video effects to deceive others is shameful.**

![Colorful cursors assemble a city and a character in Blender, then switch from a gray model to the finished scene.](media/blender-demo.webp)

[Full Blender demo · 36 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/blender-demo.mp4)

Turn a project, model, or image into a short animation of colorful cursors building your work together. Choose the app you want on screen, or let the agent suggest one.

Blender is one example. You can also work with material from Maya, Cinema 4D, Houdini, ZBrush, Photoshop, Krita, Nuke, and other creative apps.

The demo uses custom cursor paths. It’s a video effect, not a recording of live editing or a reconstruction of the artist’s actual steps. Previews and exported videos display `This is a video effect` throughout.

## Install with one prompt

Send this to an agent that can install skills from GitHub. No manual download or extraction is needed.

```text
Install the skill from https://github.com/AIGODLIKE/swarm-cursors-fx/tree/main/swarm-cursors-fx and verify the installation.
```

## Make your first animation

Attach a `.blend` file and send this prompt:

```text
Show this scene taking shape from scratch, step by step.
Create a webpage with a 1:1 visual recreation of Blender’s UI.
Use $swarm-cursors-fx to animate cursor teams building different parts in parallel.
Add synchronized sound effects and deliver the same animation as a stereo MP4
and a standalone offline HTML page.
```

**What you get:** a video and an offline webpage showing the same build, including the workspace, the cursor swarm and the sound. Click Play on the page to hear it.

**1:1 means visual fidelity, not a functioning editor.** If you want a specific layout, attach a full-window screenshot of that version of Blender. The built-in mockup is only for timing previews.

## More ideas

<details open>
<summary>Godot</summary>

```text
Use the Godot UI. I don’t have Godot installed, so recreate the same UI on a webpage.
Include programming elements. Use more cursors and label each one with its status.
Start with a white model, then generate a video and a webpage.
```

![Cursors with status labels write code in a recreation of the Godot UI as Bluecat goes from a white model to the finished scene.](media/godot-demo.webp)

[Full Godot demo · Bluecat · 47 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/godot-demo.mp4)

</details>

<details open>
<summary>ComfyUI</summary>

```text
ComfyUI isn’t installed on this computer, so build the webpage yourself.
Use a node-based workflow, just like in ComfyUI. For each component, start with a prompt,
generate an image, then turn that image into a 3D model. You can work on the components
in parallel, then assemble them.
```

![Cursors follow parallel branches in a simulated ComfyUI workflow, turning prompts into images and 3D models before assembling the Bluecat scene.](media/comfyui-demo.webp)

[Full ComfyUI demo · Bluecat · 70 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/comfyui-demo.mp4)

</details>

<details open>
<summary>Modo (discontinued)</summary>

```text
Use $swarm-cursors-fx to recreate Modo’s UI 1:1 on a webpage.
Have cursor teams trace outlines, extrude shapes and bevel edges. Then switch to the
Shader Tree and assign materials one part at a time. Sync the sound effects to the
animation and export it as a stereo MP4 and offline HTML.
```

![Cursor teams model the Bluecat scene and apply materials in the Shader Tree in a recreation of Modo’s UI.](media/modo-demo.webp)

[Full Modo demo · Bluecat · 38 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/modo-demo.mp4)

</details>

<details open>
<summary>Softimage (discontinued)</summary>

```text
Use $swarm-cursors-fx to recreate Softimage’s UI 1:1 on a webpage. Have one cursor team
wire nodes in the ICE Tree while another positions and adjusts parts in the viewport.
With each connection, show a change in the geometry, materials or lighting.
Sync sound effects to the connections and placements. Export a stereo MP4 and offline HTML.
```

![In a recreation of Softimage, cursors connect ICE Tree nodes as the white model in the viewport becomes the finished Bluecat scene.](media/softimage-demo.webp)

[Full Softimage demo · Bluecat · 38 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/softimage-demo.mp4)

</details>

<details open>
<summary>trueSpace (discontinued)</summary>

```text
Use $swarm-cursors-fx to recreate trueSpace’s Shared Space UI 1:1 on a webpage. Start with four
viewports. Have cursor teams model different parts in parallel, starting in plain white.
Drag material spheres from the library on the right onto the parts. Switch to a single
viewport, align the pieces and snap them together. Pull back to show the finished work.
Sync sound effects to each drop and snap. Export a stereo MP4 and offline HTML.
```

![Cursor teams build parts in four simulated trueSpace viewports, then assemble the Bluecat scene in one viewport.](media/truespace-demo.webp)

[Full trueSpace demo · Bluecat · 38 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/truespace-demo.mp4)

</details>

### Modeling and sculpting

<details>
<summary>Maya</summary>

```text
Use $swarm-cursors-fx to recreate the Maya UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have one cursor team pick parts in the
Outliner while another snaps them into place. Show each pivot as the part turns, then
hide the handles to reveal the result.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated Maya workspace.](media/maya-demo.webp)

[Full Maya demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/maya-demo.mp4)

</details>

<details>
<summary>3ds Max</summary>

```text
Use $swarm-cursors-fx to recreate the 3ds Max UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have cursor teams shape separate parts
while others adjust the modifier stack. Toggle each modifier off and on so its effect is
clear before showing the final model.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated 3ds Max workspace.](media/3dsmax-demo.webp)

[Full 3ds Max demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/3dsmax-demo.mp4)

</details>

<details>
<summary>Cinema 4D</summary>

```text
Use $swarm-cursors-fx to recreate the Cinema 4D UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have one team arrange objects in the Object
Manager while others place them in the viewport. Drag material swatches onto the objects
and show each surface change on contact.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated Cinema 4D workspace.](media/cinema4d-demo.webp)

[Full Cinema 4D demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/cinema4d-demo.mp4)

</details>

<details>
<summary>Houdini</summary>

```text
Use $swarm-cursors-fx to recreate the Houdini UI 1:1 on a webpage.
Show a swarm of cursors building my project. Let teams build separate branches of a
geometry network and preview each with its display flag. Have the cursors wire them into
a Merge node and frame the combined result.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated Houdini workspace.](media/houdini-demo.webp)

[Full Houdini demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/houdini-demo.mp4)

</details>

<details>
<summary>ZBrush</summary>

```text
Use $swarm-cursors-fx to recreate the ZBrush UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have cursors select SubTools and use broad
brush strokes to establish the silhouette. Let other teams mask edges and refine the
forms. Clear the masks for the final turntable.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated ZBrush workspace.](media/zbrush-demo.webp)

[Full ZBrush demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/zbrush-demo.mp4)

</details>

### CAD and surfaces

<details>
<summary>AutoCAD</summary>

```text
Use $swarm-cursors-fx to recreate the AutoCAD UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have cursors trace the main outlines as
polylines while others snap the endpoints together. Show the active command on the
command line and isolate each layer before revealing the drawing.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated AutoCAD workspace.](media/autocad-demo.webp)

[Full AutoCAD demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/autocad-demo.mp4)

</details>

<details>
<summary>SketchUp</summary>

```text
Use $swarm-cursors-fx to recreate the SketchUp UI 1:1 on a webpage.
Show a swarm of cursors building my project. Let cursor teams close outlines into faces,
then pull them into shape with Push/Pull. Use inference guides to line up groups and
orbit the view to check the fit.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated SketchUp workspace.](media/sketchup-demo.webp)

[Full SketchUp demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/sketchup-demo.mp4)

</details>

<details>
<summary>Rhino</summary>

```text
Use $swarm-cursors-fx to recreate the Rhino UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have cursor teams draw section curves and
adjust control points in different views. Loft through the curves in order, then switch
from wireframe to shaded view to inspect the surface.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated Rhino workspace.](media/rhino-demo.webp)

[Full Rhino demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/rhino-demo.mp4)

</details>

### Scene layout and animation

<details>
<summary>Unity</summary>

```text
Use $swarm-cursors-fx to recreate the Unity UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have one cursor team drag assets from
Project into the Scene view while another edits Transforms in the Inspector. Highlight
the matching Hierarchy entry for each change, then press Play to show the Game view.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated Unity workspace.](media/unity-demo.webp)

[Full Unity demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/unity-demo.mp4)

</details>

<details>
<summary>Unreal Engine 6 (concept UI)</summary>

```text
Use $swarm-cursors-fx to recreate the Unreal Engine 6 concept UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have cursors drag assets from the Content
Browser into the level while another team positions them in Details. Highlight each
selection in the Outliner and switch from unlit to lit view for the reveal.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a concept workspace for Unreal Engine 6.](media/ue6-demo.webp)

[Full Unreal Engine 6 (concept UI) demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/ue6-demo.mp4)

</details>

<details>
<summary>MikuMikuDance (MMD)</summary>

```text
Use $swarm-cursors-fx to recreate the MikuMikuDance (MMD) UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have one team of cursors set key poses
while others register camera and lighting keyframes. Adjust the interpolation curves,
scrub between poses, then play the motion without overlays.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated MikuMikuDance (MMD) workspace.](media/mmd-demo.webp)

[Full MikuMikuDance (MMD) demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/mmd-demo.mp4)

</details>

### Drawing, effects and editing

<details>
<summary>Photoshop</summary>

```text
Use $swarm-cursors-fx to recreate the Photoshop UI 1:1 on a webpage.
Show a swarm of cursors building my project. Let cursor teams reveal different parts of
the artwork by painting on layer masks. Show each mask thumbnail changing with the
strokes. Toggle the adjustment layers to compare the colors.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated Photoshop workspace.](media/photoshop-demo.webp)

[Full Photoshop demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/photoshop-demo.mp4)

</details>

<details>
<summary>Aseprite</summary>

```text
Use $swarm-cursors-fx to recreate the Aseprite UI 1:1 on a webpage.
Show a swarm of cursors building my project. Zoom in to the pixel grid. Have one team
pick palette colors as others block in shapes and refine edges. Show the active cel on
the timeline, then zoom back to actual size to reveal the pixel art.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated Aseprite workspace.](media/aseprite-demo.webp)

[Full Aseprite demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/aseprite-demo.mp4)

</details>

<details>
<summary>IlluGen</summary>

```text
Use $swarm-cursors-fx to recreate the IlluGen UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have cursor teams connect Noise and Mask
nodes while others tune the Gradient and Blend settings. Update the texture preview with
each connection, then show the result on the supplied artwork.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated IlluGen workspace.](media/illugen-demo.webp)

[Full IlluGen demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/illugen-demo.mp4)

</details>

<details>
<summary>After Effects</summary>

```text
Use $swarm-cursors-fx to recreate the After Effects UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have one team stagger layers in the
timeline while others keyframe position and opacity. Shape the easing in the Graph
Editor and let the composition play through once without stopping.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated After Effects workspace.](media/aftereffects-demo.webp)

[Full After Effects demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/aftereffects-demo.mp4)

</details>

<details>
<summary>VideoStudio</summary>

```text
Use $swarm-cursors-fx to recreate the VideoStudio UI 1:1 on a webpage.
Show a swarm of cursors building my project. Have cursor teams drag media from the
library onto separate tracks, trim the clips and line up the cuts. Use the audio
waveform to time the edits, then play the sequence in the preview window.
Sync sound to the actions. Export a stereo MP4 and a single offline HTML file.
```

![A swarm of cursors builds Bluecat in a simulated VideoStudio workspace.](media/videostudio-demo.webp)

[Full VideoStudio demo · Bluecat · 25 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/videostudio-demo.mp4)

</details>

### More ways to stage the build

<details>
<summary>Cinematic reveal</summary>

```text
Use $swarm-cursors-fx to build this scene inside a 1:1 visual recreation of Blender’s UI.
Follow one team as it pulls the structure into place. Cut close to another fitting details,
then pull back as the materials and lights come on. Sync sound to each landing.
Deliver the same shot as a stereo MP4 and offline HTML.
```

</details>

<details>
<summary>A larger swarm</summary>

```text
Use $swarm-cursors-fx to recreate Blender’s UI 1:1 and animate this city taking shape.
Let two crews stretch the beams while another sets the bolts. Bring in up to 18 cursors
as the skyline rises, then clear the finished shot. Sync the sound effects and export
both a stereo MP4 and offline HTML.
```

</details>

<details>
<summary>Surprise me</summary>

```text
Use $swarm-cursors-fx to invent a build sequence for this piece. Match its app’s UI 1:1.
Surprise me with the team roles, entrances, camera moves and sound cues.
Keep the finished work intact. Give me a stereo MP4, offline HTML and the seed.
```

</details>

<details>
<summary>Product assembly · Cinema 4D</summary>

```text
Use $swarm-cursors-fx to assemble this product in a 1:1 visual recreation of Cinema 4D.
Slide the casing in from both sides while another team arrays the fasteners.
Switch from clay to the final materials. Time a crisp locking sound to the last snap.
Deliver a stereo MP4 and offline HTML.
```

</details>

<details>
<summary>Painting · Photoshop</summary>

```text
Use $swarm-cursors-fx to recreate Photoshop’s UI 1:1 and animate this illustration
from rough lines to color and highlights. Split the painting across cursor teams,
keep the face clear, and sync soft brush sounds. Export a stereo MP4 and offline HTML.
```

</details>

<details>
<summary>Node graph · Houdini</summary>

```text
Use $swarm-cursors-fx to recreate Houdini’s UI 1:1. Have cursor teams wire this graph
in dependency order while the geometry grows in the viewport. Sync a short sound to each
connection and deliver the sequence as a stereo MP4 and offline HTML.
```

</details>

## Working with other files

**Blender is one example.** Name the app you want on screen. New UI text follows your request language unless you specify another. Existing text in a screenshot stays as captured.

If the agent can’t open the project, provide an export or aligned stages. A finished image supports a 2D interpretation, not recovery of the original geometry or layers.

| Source | How to adapt the prompt |
|---|---|
| Project only | Use the project’s native workspace. Follow the actual parts and materials, not file order. |
| Project + final render | Plan the build from the project. Match the last shot to the render. |
| FBX, OBJ, GLB or USD | Name the target app. Start with the silhouette, then assemble the available parts. |
| One finished image | Trace contours, fill regions and add highlights. Keep faces and lettering clear. |
| App screenshot | Keep a complete interface intact. For cropped panels, supply a matching full workspace. |
| Stages or video | Keep the order and framing. Use a clean plate without existing cursors or captions. |

## Try it without an agent

For a quick 2D preview, run this from the repository root with Python 3, then open the file in a modern browser. Replace `final.jpg` with your own image. Without `--lang`, the player uses the browser language.

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --ui none --workspace blender --lang en --style sweep --seed 42 --out preview.html
```

Use `--density minimal|classic|dense|chaos` for 7, 12 (default), 18 or 32 concurrent cursors, or `--count 1…48` for a custom limit. Use `--silent` only for silent output.

The player accepts a clean MP4 with `--score` for projected paths, aligned transparent PNGs with `--assembly` for moving parts and camera cues, or ordered PNG/JPEG images for a flat reveal. It does not open project files directly. The embedded movie’s own audio is muted, not removed.

`--ui` describes the **input**. Inspect each image first. The browser checks for signs of controls and may flag a mismatch; it cannot identify the app or measure the viewport for you.

- **Artwork only:** `--ui none` adds a neutral workspace by default. The example above uses a simulated Blender layout.
- **Complete screenshot:** use `--ui full --viewport 52,64,1220,704` instead of `--ui none --workspace blender`. Measure the actual artwork bounds in source pixels: `x,y,width,height` from the top left, excluding controls.
- **Partial screenshot:** `--ui partial --viewport 40,30,800,600` extracts the artwork. For this or a plain render, use `--frame workspace.png --slot 80,90,1200,900` instead of `--workspace` to place it in a screenshot of another app. Measure the slot in that screenshot.

Open `preview.html` and click **Randomize** to try a new arrangement. Use the same input, style, and seed to replay a result. For multiple stages, replace `final.jpg` with `rough.png detail.png final.png` in that order. Keep the framing and aspect ratio consistent.

The HTML file embeds your original images. Check what’s included before sharing it.

### Export the same scene with sound

Use Node.js, Playwright, a compatible Chromium browser and FFmpeg. Adjust the frame rate to match the source.

```sh
node swarm-cursors-fx/scripts/export.cjs preview.html finished.mp4 24
```

[Build formats and examples](swarm-cursors-fx/references/build.md)

### Use a matching workspace

Reuse an authorized screenshot or video. Keep tool feedback brief: a selection outline, array count, or shading change is often enough. The built-in Blender layout is only a timing mockup. A [captured panel track](swarm-cursors-fx/references/ui-track.md) is optional; it never needs to drive the entire swarm.

Want to watch AI actually work in Blender, step by step? Try [InfHeartOS](https://infheart.tripo3d.ai/).

## Credits and license

Inspired by [Joel Califa’s Swarm](https://califa.github.io/swarm-site/) and [Dhvanil Patel’s Swarm Rebuild](https://github.com/DhvanilPatel/swarm-cursors). This is an independent implementation. It includes no code or media from either project.

The original code and documentation are available under the [MIT License](LICENSE). Demo videos, animated previews, your artwork, and third-party assets are not covered by this license. See the [attribution notice](swarm-cursors-fx/NOTICE.md).
