# Blind comparison: prompt wording

`python3 tests/prompts.py` checks text and links only. Use the following separate experiment to test whether the wording changes actual output. Do not infer a quality score from the text checks.

## Controls

Use one authorized `.blend` project with several distinct parts, an empty full-window screenshot and a final reference from the same workspace. Use identical copies in each run. Do not supply a motion score, an existing animation, a prior chat, or ready-made cursor paths. Lock the installed skill build, model, language, tools, budget and environment. Use a fresh session for each trial and the same skill invocation mechanism for all four. Do not add output requirements outside the prompt; missing deliverables are an outcome.

| Case | Message to send |
|---|---|
| A · Previous README | 用 $swarm-cursors-fx 在 Blender 中演示这个场景的构建过程。 |
| B · Original wording | 给这个场景做一个模型构建起来的演示动画，然后输出为视频，并放到网页上 1:1 复刻一个 Blender UI，使用 $swarm-cursors-fx 蜂群光标展示重构过程。 |
| C · Recommended | Copy the first **usage** prompt after installation from [the Chinese README](../README.zh-CN.md). |
| D · Short request | 用 $swarm-cursors-fx 给我做一个特效。 |

Randomize order and blind reviewers to the prompts. Record model, skill version, seed if supported, missing references, requests for clarification, time and filenames. Repeat with paired seeds before drawing conclusions. To test a skill revision rather than wording, keep the prompt fixed and vary only the installed skill.

## Review the files, not the agent response

Score each item 0 (missing), 1 (partial), or 2 (clear). Keep raw measurements alongside the scores. Mark blocked trials separately; never silently fill in missing outputs.

1. **Construction**: recognizable parts change continuously and end in the reference pose, not a static reveal or visibility toggles.
2. **Swarm**: at least two crews visibly affect different parts in parallel. Record peak visible count and an example timestamp. Density alone does not earn full credit.
3. **Workspace**: compare layout, controls, locale and scale with the reference. Count missing or nested workspaces and check the disclosure throughout.
4. **Camera**: follows the construction without moving the software frame or obscuring the final work.
5. **Sound**: decode the track, check both channels for signal and audition contact timing. A stream label alone is insufficient.
6. **Delivery**: play the MP4 and open the HTML offline. Seek to the same contact and compare workspace, artwork and sound. Check the ending.

Report per-item results for all trials. Compare C against A and B for documentation quality, and D against C for the strength of the defaults. Do not treat a single run as causal evidence.
