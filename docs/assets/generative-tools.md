# Compare texture generators with a tiling test

Compare a procedural material with a generated texture on the same stone floor. Give each workflow two candidates and eight minutes of cleanup in total. A workflow passes if at least one candidate imports within budget and shows no visible seams on either camera pass. Record manual work and elapsed time separately.

## Specify the deliverable

Make a six-metre square floor with one material. Repeat a 512 × 512 pixel base colour texture three times in each direction. Keep the same mesh, texture coordinates, roughness, lighting presets and camera path for every run. These sizes are example settings for the exercise.

1. Use both workflows to make a seamless, top-down texture of worn grey stone without borders, text or baked shadows. Save the procedural graph and export settings from [Material Maker](https://github.com/RodZill4/material-maker) alongside the generator prompt and settings.
2. Test the setup with a solid grey texture, then a copy with a bright stripe on one edge. The stripe should repeat along the floor. If it is invisible at gameplay resolution, widen the test stripe and verify the repeat settings before judging either workflow.
3. Import each candidate using the same settings. Record a walk across two joins under diffuse light, then repeat with light coming from the side. Hide the method names and ask a reviewer to mark the first frame where a join becomes visible.

| What the reviewer sees | How to isolate the cause |
| --- | --- |
| A line at every join | Repeat the exported image in a 3 × 3 grid outside the engine. If the line is there too, repair the source edges and count the work. |
| The source grid is clean but the floor has a line | Swap in the solid grey control. If the line persists, inspect the mesh and lighting. Otherwise check texture wrapping and filtering one setting at a time. |
| A distinctive scratch repeats across the room | Record repetition separately from seams. A second tile may break up the pattern, but adds an asset to produce and maintain. |

## Locate a suspect edge before repainting

Compare the intensity step across a wrap with the typical step inside the tile. For a quick diagnostic, use one 8-bit channel of the exported image, represented as rows of ordinary Python integers. Check left to right first, then transpose the grid to check top to bottom. Keep the same color encoding for both candidates.

```python
from statistics import median

def edge_steps(rows):
    if len(rows) < 2 or len(rows[0]) < 2 or any(
        len(row) != len(rows[0]) for row in rows
    ):
        raise ValueError("Expected a rectangular grid of at least 2 x 2")
    wrap = [abs(row[-1] - row[0]) for row in rows]
    inner = [abs(a - b) for row in rows for a, b in zip(row, row[1:])]
    return median(wrap), median(inner)

grid = [[10, 20, 30, 40], [20, 30, 40, 50], [10, 20, 30, 40]]
print(edge_steps(grid))
print(edge_steps(list(zip(*grid))))
```

The horizontal repeat gives `(30, 10)`. The typical change at the join is three times the internal step. The vertical repeat gives `(0.0, 10.0)`. Start the visual inspection at the left and right edges. If the internal median is zero, report the two values without taking a ratio.

This is a diagnostic proposed for the exercise. A mortar line may produce a large step by design, and a short crack may be missed by the median. Inspect all color channels and alpha, then check the moving scene. If the seam appears only after packing several tiles together, use the [atlas bleeding test](sprite-pipeline.md) before spending another generation attempt.

## Choose an interface that exposes the variables you need

| Research question | Candidate starting point | What to retain |
| --- | --- | --- |
| How often can a shape generator satisfy a strict size and silhouette brief? | [Roblox Cube](https://github.com/Roblox/cube) and a library mesh scaled to the same brief | Dimensions, views, disconnected parts and time to repair. Check which checkpoint the research license covers. |
| Does a different sampler affect sprite readability? | A local [Diffusers pipeline](https://huggingface.co/docs/diffusers/using-diffusers/reusing_seeds) or an inspectable [ComfyUI workflow](https://github.com/Comfy-Org/ComfyUI) | Model revision, sampler settings, starting noise or generator state, package versions and device. Evaluate the imported sprites at game resolution. |
| Can captured motion replace hand-keyed motion in one action? | [DeepMotion](https://www.deepmotion.com/animate-3d), [Rokoko Vision](https://www.rokoko.com/products/vision) or a hand-keyed clip | Source footage with permission, target skeleton, retargeting settings and a reference contact. Measure foot drift during planted frames and record cleanup time. |
| Does a new audio cue remain intelligible in a busy scene? | [AudioCraft](https://github.com/facebookresearch/audiocraft) for generation or a licensed sound library as a baseline | Rendered mix at matched playback level, source file, cue timing and listener responses. Review the checkpoint terms for the intended use. |
| Can a collaborator repeat a hosted generation run? | A documented job interface such as [Replicate Predictions](https://replicate.com/docs/topics/predictions/lifecycle) | Inputs, model identifier, settings, returned files and terminal status. Archive the output while it is accessible. |

## Compare complete attempts

Record a row for each candidate, including failed imports and missing outputs. Log queue time, generation or export time, import time and manual repairs. For a visible seam, include the lighting preset and the first frame where it appears.

One usable texture out of two gives a candidate success rate of 50% and satisfies this single assignment. If both workflows pass, compare repair time when staff time is limited, or total elapsed time when a deadline matters. Repeat on independent assignments before applying the result to other materials.

Continue with [selecting a candidate](selection.md), [checking a downloaded asset](generation-delivery.md) or [reviewing distribution terms](api-terms.md).
