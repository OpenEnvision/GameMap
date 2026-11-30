# Choosing a generator for a game asset study

Make the first comparison on an asset with a job in the game. A courier's footsteps have to signal an approaching character. A sprite has to read at gameplay resolution. A model of a chest has to open. Each task calls for a different test, even when every candidate looks convincing in a demo.

## Specify the deliverable

For a static prop, specify dimensions, viewing distance and material slots. For a moving character, add the skeleton and the actions the controller needs. For a sound effect, specify the event, duration and intended mix. Supply one accepted example and one plausible failure. These examples give reviewers a common reference before anyone sees a model name or a result.

A procedural baseline can be especially informative. For a study of terrain materials, save a simple graph and its export settings in [Material Maker](https://github.com/RodZill4/material-maker). Render the procedural and generated candidates on the same mesh under the same two lighting conditions. Count time spent repairing seams or importing maps in both workflows. A preferred thumbnail answers a different question from a material that tiles cleanly under motion.

## Choose an interface that exposes the variables you need

| Research question | Candidate starting point | What to retain |
| --- | --- | --- |
| How often can a shape generator satisfy a strict size and silhouette brief? | [Roblox Cube](https://github.com/Roblox/cube) and a library mesh scaled to the same brief | Dimensions, views, disconnected parts and time to repair. Check which checkpoint the research license covers. |
| Does a different sampler affect sprite readability? | A local [Diffusers pipeline](https://huggingface.co/docs/diffusers/using-diffusers/reusing_seeds) or an inspectable [ComfyUI workflow](https://github.com/Comfy-Org/ComfyUI) | Model revision, sampler settings, starting noise or generator state, package versions and device. Evaluate the imported sprites at game resolution. |
| Can captured motion replace hand-keyed motion in one action? | [DeepMotion](https://www.deepmotion.com/animate-3d), [Rokoko Vision](https://www.rokoko.com/products/vision) or a hand-keyed clip | Source footage with permission, target skeleton, retargeting settings and a reference contact. Measure foot drift during planted frames and record cleanup time. |
| Does a new audio cue remain intelligible in a busy scene? | [AudioCraft](https://github.com/facebookresearch/audiocraft) for generation or a licensed sound library as a baseline | Rendered mix at matched playback level, source file, cue timing and listener responses. Review the checkpoint terms for the intended use. |
| Can a collaborator repeat a hosted generation run? | A documented job interface such as [Replicate Predictions](https://replicate.com/docs/topics/predictions/lifecycle) | Inputs, model identifier, settings, returned files and terminal status. Archive the output while it is accessible. |

## Compare complete attempts

Decide how many briefs, candidates and minutes of human cleanup each workflow receives. Keep all attempts, including missing outputs and candidates that cannot be imported. Have reviewers inspect the usable candidates in shuffled order with method names hidden. Collect their reasons for rejection before discussing preferences together.

Report the fraction of briefs with at least one usable asset, how many candidates were inspected per brief, and the repair time among accepted assets. Several visually distinct candidates from one prompt are observations within the same brief. Independent briefs tell you more about whether the method transfers to another production task. Continue with [asset selection](./selection.md), [generation and delivery](./generation-delivery.md), or [provider and model terms](./api-terms.md).
