# swarm-cursors-fx

**English** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![Colorful cursors assemble a city and a character in Blender, then switch from a gray model to the finished scene.](media/blender-demo.webp)

[Full Blender demo · 36 seconds · MP4](https://github.com/AIGODLIKE/swarm-cursors-fx/raw/refs/heads/main/media/blender-demo.mp4)

Turn a finished piece into a short animation where a team of colorful cursors appears to build it together. Give the agent one image to reveal region by region, or a sequence of images to show how the work progressed.

Blender is one example. You can also use PNG or JPEG images from Maya, Cinema 4D, Houdini, ZBrush, Substance 3D Painter, Photoshop, Krita, After Effects, Nuke, or another creative app. The included preview tool works with images, not native project files.

The demo above uses custom cursor paths for a finished 3D scene. It’s a video effect, not a recording of live editing or a reconstruction of the artist’s actual steps. Previews and exported videos display `This is a video effect` throughout.

## Install with one prompt

Send this to an agent that can install skills from GitHub. No manual download or extraction is needed.

```text
Install the skill from https://github.com/AIGODLIKE/swarm-cursors-fx/tree/main/swarm-cursors-fx and verify the installation.
```

## Use it with one prompt

Attach a finished image or a sequence of stage images in order, then send:

```text
Use $swarm-cursors-fx to make a 15-second animation of multiple cursors building this artwork together. Show me three different randomized previews with their seeds, then export my pick as an MP4.
```

To make a cursor drag a specific model part, provide a readable project, screen-space object coordinates, or a mask. The bundled script generates HTML only. MP4 export requires a browser and a video encoder in the agent’s environment.

## Try it without an agent

You need Python 3 and a modern browser. From the repository root, replace `final.jpg` with your image path and run:

New menus and player controls follow the language of your request unless you specify a different UI language. The standalone player uses the browser language if you omit `--lang`. Text already in an image stays unchanged.

```sh
python3 swarm-cursors-fx/scripts/preview.py final.jpg --lang en --style random --seed 42 --out preview.html
```

Open `preview.html` and click **Randomize** to try a new arrangement. Use the same input, style, and seed to replay a result. For multiple stages, replace `final.jpg` with `rough.png detail.png final.png` in that order. Keep the framing and aspect ratio consistent.

The HTML file embeds your original images. Check what’s included before sharing it.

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
