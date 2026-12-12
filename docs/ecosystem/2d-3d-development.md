# Acceptance criteria for generated 2D levels and 3D scenes

An optional reward room requires two playable routes. One must reach the exit without entering the room. The other must allow the player to enter, collect the reward and finish the level. Use the same generated layout for both tests and retain the first failing step.

## Categories and evidence

| Stage | Check | Evidence to retain |
| --- | --- | --- |
| Request | Locate the entrance, reward and exit. Convert qualitative constraints such as fewer enemies into explicit bounds before sampling. | Original request, limits and raw layout |
| Reachability | Search over position and inventory. A key behind its own lock invalidates the detour even when the rooms are connected. | Both valid paths or the first unmet prerequisite |
| Runtime | Replay both paths through the actual controller. Check jump distance and clearance under the arch. Directly assigning a position bypasses these constraints. | Inputs, collision events, pickup and exit status |
| Discovery | Observe a first-time player without indicating the detour. | First turn, missed entrance and any hints required |

**Example verdict.** If the solver finds both routes but the character hits an invisible collider, record a traversal failure. If the character can enter but a player misses the doorway, retain the successful traversal and report the discovery observation separately.

Sébastien Bénard describes assembling rooms with defined roles into biomes under explicit constraints. Match room roles and movement abilities before using an authored set as a baseline. [Dead Cells design account](https://deepnight.net/tutorial/the-level-design-of-dead-cells-a-hybrid-approach/) · [Comparing level generators](level-generators.md)

## Count levels that meet both design and runtime requirements

For the reward room, specify two separate checks before generating levels. The design check requires exactly one side room containing a reward and no enemies. The runtime check requires both a direct finish and a finish after collecting the reward. Each route starts from a fresh copy of the same layout with a fixed input budget. A room containing an enemy can fail the design check while both routes still work.

Suppose a batch of 20 layouts produces these illustrative results. Preserve one row per layout in the raw records, even if the controller needs several attempts.

| Design check | Both routes work | At least one route fails | Total |
| --- | --- | --- | --- |
| Pass | 13 | 3 | 16 |
| Fail | 2 | 2 | 4 |
| Total | 15 | 5 | 20 |

The observed joint yield is `13/20 = 65%`. Given only the totals, at least `16 + 15 − 20 = 11` layouts must pass both and at most `min(16, 15) = 15` can pass both. Multiplying the two rates gives `0.8 × 0.75 = 0.6` under an independence assumption. Geometry can affect both outcomes, so retain the paired results.

### Diagnose a failed detour

For one of the 3 layouts that satisfy the design check but fail in play, save the last reachable position and the first rejected input. Use a known working version of the obstacle as a control.

- In 2D, record the takeoff position, horizontal speed and landing contact. If the solver treats every adjacent platform as reachable, replay its proposed jump with the actual acceleration and jump duration. Remove an impossible transition from the search graph.
- In 3D, inspect the rendered arch, collision shape and [baked navigation mesh](navigation.md) separately. If a player can walk through the arch but the agent cannot plan through it, compare the bake radius with the controller radius. If both collide, inspect the collider before rebaking.

After changing the obstacle, replay the direct route too. Widening an arch can accidentally make the reward room part of the direct route. Keep the original yield separate from the yield after repair.

## Versions and release status

| Resource | Primary evidence | Qualification to preserve |
| --- | --- | --- |
| [GameDevBench](https://github.com/waynchi/gamedevbench) | [README at 54589a47](https://github.com/waynchi/gamedevbench/blob/54589a477d6c1a15255707a861db6b01126797aa/README.md#L57-L70): Overview and Prerequisites | The repository and [paper v2, 2026-06-30](https://arxiv.org/abs/2602.11103v2) describe 333 tasks; [paper v1, 2026-02-11](https://arxiv.org/abs/2602.11103v1) describes 132. Official validation and leaderboard runs require Godot 4.4.1. Dataset sizes and leaderboard results from different versions should not be mixed. |
| [GameEngineBench](https://arxiv.org/html/2607.03525v2) | Paper v2 abstract and evaluation protocol | Nine real UE projects and 110 local C++ tasks. Compilation and Play-in-Editor listen-server tests supply evidence to an LLM judge, whose behavioral-correctness decision defines pass@1. The paper-linked Nitrode-Research repository returned 404 during this review; runnable-code availability remains unverified, and the paper is the primary entry point. |
| [OpenGame](https://github.com/leigest519/OpenGame) | [README at c9bea377](https://github.com/leigest519/OpenGame/blob/c9bea37786af524bf3bbe802f2b67d23816fa5c0/README.md): Game Skill and OpenGame-Bench | The agent framework is public and its CLI supports configurable OpenAI-compatible endpoints. GameCoder-27B is described in the paper; the framework release alone does not verify model-weight availability. The standalone evaluation pipeline is still described as forthcoming. |
| [GameXpert-Bench](https://github.com/Kwen-Chen/GameXpert-Bench) | [README at 90d41e31](https://github.com/Kwen-Chen/GameXpert-Bench/blob/90d41e31d0c97c13981e65c3ba4a76a3c82add53/README.md), [snapshot tree](https://github.com/Kwen-Chen/GameXpert-Bench/tree/90d41e31d0c97c13981e65c3ba4a76a3c82add53) | At review, the repository was a project-page scaffold, with data, code, and models being prepared for release. The paper protocol can be cited; a downloaded, runnable benchmark cannot be assumed. |
| [GameGPT](https://arxiv.org/abs/2310.08067) | Paper abstract and [tree at 5516598c](https://github.com/leyiwo/GameGPT/tree/5516598c9865a1d44684aedb0c04e5b6a0e5ad97) | The inspected repository snapshot contains only a PDF and README. This entry describes the research architecture, without promising a complete implementation. |
| [GameGen-Verifier](https://github.com/NetX-lab/GameGen-Verifier) | [README at 2604b6b7](https://github.com/NetX-lab/GameGen-Verifier/blob/2604b6b7330ca93c2e9fcb1036daf8cdf660aade/README.md), [snapshot tree](https://github.com/NetX-lab/GameGen-Verifier/tree/2604b6b7330ca93c2e9fcb1036daf8cdf660aade) | The harness, verifier skills, and scripts are public. Generated games, caches, screenshots, and complete run logs are not all distributed with the code. README-described example/discovery paths differ from the inspected tree; local setup and runnable completeness remain unverified. |
| [Agent Game Forge](https://github.com/0x0funky/agent-game-forge) | [README at 96c8e15e](https://github.com/0x0funky/agent-game-forge/blob/96c8e15e450fc6fa4c96c60d1ddef41b0df43276/README.md#L190-L224): Project status | JS + Canvas is the default. The README says existing Godot projects still load and edit, while first-class Godot support and Unity remain on the roadmap. The project is marked pre-launch. |
| [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) | [README at 5324342f](https://github.com/0x0funky/agent-sprite-forge/blob/5324342fdfab72430f4e9604f3fe427009f8596d/README.md#L253-L268), [known limitations](https://github.com/0x0funky/agent-sprite-forge/blob/5324342fdfab72430f4e9604f3fe427009f8596d/docs/known-limitations.md#engines-and-players) | For 0.4.0, the authors report parse-level round trips, but no Godot, LDtk or Aseprite editor-import checks. Tiled re-render checks use a built-in reader and pytiled-parser, not the Tiled GUI. |

The release notes refer to the revisions inspected on 2026-10-19. The review covered source files and documentation only. For GameGen-Verifier, the checked tree stores descriptions in `VeriGame/` while the README and [pipeline guide](https://github.com/NetX-lab/GameGen-Verifier/blob/2604b6b7330ca93c2e9fcb1036daf8cdf660aade/docs/pipeline.md) refer to `descriptions_example/`. The [skills guide](https://github.com/NetX-lab/GameGen-Verifier/blob/2604b6b7330ca93c2e9fcb1036daf8cdf660aade/docs/skills.md) explains how to recreate links. Verify the input directory, backend and paths `.codex/skills` and `.claude-plugin/plugin.json` before running. The last two paths were absent from the inspected tree.

## 2D: Contributions at different stages

- [MarioGPT](https://github.com/shyamsn97/mario-gpt): language conditions become character-grid levels. `play()` and `run_astar()` launch simulation; the inspected wrapper returns no structured playability verdict. See [requested constraints and evaluator boundaries](#mariogpt-requested-constraints-and-executable-verdicts). The code is marked MIT; a code license does not grant rights to original game assets.
- [GAVEL](https://github.com/gdrtodd/gavel): Ludii rule code passes through language-model mutation and quality-diversity search. The [paper](https://arxiv.org/abs/2407.09388) studies novel board game rules. It fits planning and rule-design stages, without replacing real-time action game playtesting.
- [Cardiverse](https://github.com/danruili/Cardiverse): mechanism graphs, retrieval, and match records connect design to Python prototypes. The repository is marked MIT. Its [Replicability Notice at 7968de99](https://github.com/danruili/Cardiverse/blob/7968de994f8e1e82ad269a30816c2599c2eee1b6/README.md#L384-L401) says the paper used Bicycle game descriptions, while public descriptions were manually written with ChatGPT assistance; these substitute inputs can change generated agents and results.
- [Text2Game](https://github.com/boltomli/t2g): long-form text extraction and merged world, character, and event data lead to Twine HTML or Godot visual novels. Its scope is narrative prototyping, not general game generation.
- [PixelLab MCP](https://www.pixellab.ai/mcp): a commercial asset service with documented tools for character directions, animation, and tilesets. API/MCP output, engine collision, animation events, and import configuration are separate tasks.
- [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge): a skill and deterministic asset-processing chain, with code marked MIT. Generation depends on external image or video capabilities. Record the provider route, version, reference image, frame order, anchors, and export checks.

## 3D: Execution interfaces, models, and environment systems

| Resource | Output or use | License or limitation supported by primary material |
| --- | --- | --- |
| [3AGameFactory](https://github.com/OpenDCAI/GameFactory-3A) | Multimodal asset pipelines, skills, and engine-native code adapters | Apache-2.0. External models, engines, and assets retain their own terms. README demos mix generative models, Mixamo, and existing scenes. The 3A name is not a quality rating. |
| [Unity Agent Plugin](https://docs.unity.com/en-us/ai/unity-plugin/about-unity-plugin) | Unity-maintained agent context for 2D, UI, rendering, physics, and other tasks; Unity 6.0+ | Check the [official source](https://github.com/Unity-Technologies/unity-agent-plugin/tree/main/skills) and product setup separately. |
| [MCP Unity Editor](https://github.com/CoderGamester/mcp-unity) | Scene, component, Prefab, console, and Test Runner operations | README marked MIT. Community maintained and separate from Unity's official tools. Its FAQ warns Play Mode domain reload can break the bridge connection; verify actual test completion and configuration. |
| [MCP for Blender](https://github.com/ahujasid/blender-mcp) | Blender Python, objects, materials, and multi-angle visual feedback | MIT. The README identifies it as a third-party project. Its package name is now `mcp-for-blender`. |
| [Unreal MCP](https://github.com/chongdashu/unreal-mcp) | Actor, Blueprint graph, and viewport operations | README marked MIT, UE 5.5+, and Experimental. |
| [Godot 3D Asset Builder](https://github.com/LuigiDeFacci/godot-create-3d-assets) | Native geometry and existing resources become PackedScene assets, followed by collision, navigation, and visual checks | MIT. Requires compatible Godot MCP capabilities; this is not a generative model. |
| [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) | Image to mesh to texture, with GLB/OBJ and Blender addon support | The repository uses a dedicated license. Open model availability does not imply MIT terms. Versions 2.0, 2.1, and 2.5 are distinct. |
| [TRELLIS](https://github.com/microsoft/TRELLIS) | Image or text to SLAT, then mesh, Gaussian, or radiance field; meshes can export to GLB | Models and most code are MIT. The README notes other licenses for some rendering and geometry submodules. |
| [TripoSR](https://github.com/VAST-AI-Research/TripoSR) | Feed-forward 3D reconstruction from one image | README states MIT for code and pretrained models. Topology, collision, and performance still need checks after export. |
| [Infinigen](https://github.com/princeton-vl/infinigen) | Parameterized procedural rules produce Blender scenes, geometry, materials, and annotations | Repository marked BSD-3-Clause, with some subsequent procedural code derived from CC0 sources. It is not a language model. The existing [legacy generation/export contract](../production/tools.md#infinigen-staged-generation-and-export-acceptance) distinguishes legacy and V2-preview interfaces, code licensing and output rights. |
| [Holodeck](https://github.com/allenai/Holodeck) | Text to layout and asset composition in AI2-THOR, with Unity loading documented in [README at 362b8ed9](https://github.com/allenai/Holodeck/blob/362b8ed948b867b69a72f1f9491f4caa88419bfc/README.md#L30-L68) | Repository marked Apache-2.0. Its main target is embodied AI environment generation. The paper first appeared on arXiv on 2023-12-14, before its CVPR 2024 publication. The [Unity bridge](https://github.com/allenai/Holodeck/blob/362b8ed948b867b69a72f1f9491f4caa88419bfc/connect_to_unity.py#L23-L51) loads scene JSON through AI2-THOR with an external asset directory; it does not establish a self-contained generic Unity export. Track external assets separately. |
| [Video2Game](https://github.com/video2game/video2game) | Real-world video to mesh, appearance, and collision in three.js / UE environments | Repository marked MIT. [README at 7bcf8ae7](https://github.com/video2game/video2game/blob/7bcf8ae754240b9fd2de75a154eb73c75a146b79/readme.md#L238-L273) recommends fully diffuse meshes for UE (`--baking_specular_dim=0`) and warns that Cannon.js physics integration is laborious. Its [checklist](https://github.com/video2game/video2game/blob/7bcf8ae754240b9fd2de75a154eb73c75a146b79/readme.md#L24-L31) leaves Baking Finetune Module and GPT-4 Query unchecked; this does not prove absence elsewhere or runtime incompatibility. Reconstructed environments are not complete games. |
| [BlenderLLM](https://github.com/FreedomIntelligence/BlenderLLM) | Instructions to bpy modeling scripts, with BlendNet and CADBench | The [release README at f778bfd6](https://github.com/FreedomIntelligence/BlenderLLM/blob/f778bfd6992ddd675f7615d0eaf965a8576f2879/README.md#L44-L50) reports 12K BlendNet pairs, while [paper v1 §3.1.3](https://arxiv.org/html/2412.14203v1#S3.SS1.SSS3) describes 8K. Scope remains basic modeling, with multi-turn and advanced-material limitations. Check model and dataset cards separately rather than assuming one shared license. |

**BlenderLLM licensing.** The paper’s [Ethics Statement](https://arxiv.org/html/2412.14203v1) names CC BY 4.0 for data and models, while the [model card](https://huggingface.co/FreedomIntelligence/BlenderLLM/blob/095b8f8cdc606b59afa3128805aea233c1ba77b0/README.md), [CADBench card](https://huggingface.co/datasets/FreedomIntelligence/CADBench/blob/62ab9da214eb305d41229a69c91df75b9d4f543e/README.md) and [rolling BlendNet card](https://huggingface.co/datasets/FreedomIntelligence/BlendNet) list Apache-2.0. Verify terms for the exact artifact before reuse. The conflicting records do not establish precedence.

**AutoUE navigation.** The [paper v1 §3.7](https://arxiv.org/html/2603.07106v1#S3.SS7) describes moving to a target before interaction. At [source pin 8686a4d5](https://github.com/Pluto156/AutoUE/blob/8686a4d51c19813f2b3368bd73f685a940db7531/PCGGen_UE/Plugins/LLMEditor/Source/LLMEditor/Private/Core/EvaluateExecutor/EvaluateExecutor.cpp#L174-L186) the dispatcher skips movement and the [interaction path](https://github.com/Pluto156/AutoUE/blob/8686a4d51c19813f2b3368bd73f685a940db7531/PCGGen_UE/Plugins/LLMEditor/Source/LLMEditor/Private/Core/EvaluateExecutor/EvaluateExecutor.cpp#L383-L431) calls handlers directly. A successful handler call leaves physical traversal untested. This finding is limited to the inspected source.

**Unity integration.** The [official migration guide](https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli) deprecates the MCP server bundled with `com.unity.ai.assistant`. The CLI command `unity mcp` remains supported in that guide. Third-party bridges have their own release cycles.

## MarioGPT requested constraints and executable verdicts

Sudhakaran and colleagues report that Baumgarten’s A* controller completed 88.4% of 250 generated levels within five attempts per level. They measured prompt adherence on 1,000 samples. Multiplying these rates cannot recover the observed proportion meeting both requirements. [MarioGPT, sections 3 and 4](https://arxiv.org/html/2302.05981v3)

For each generated level, retain the original prompt, raw grid and outcome of each attempt. Count a joint success only when the grid satisfies the request and the controller finishes within the budget. The [Sampler](https://github.com/shyamsn97/mario-gpt/blob/e62bb2b0106a00734e724e272ba94fb179ad959a/mario_gpt/sampler.py) derives its returned description from the output grid. Use the original prompt for comparison. The [Simulator wrapper](https://github.com/shyamsn97/mario-gpt/blob/e62bb2b0106a00734e724e272ba94fb179ad959a/mario_gpt/simulator/simulator.py) launches a Java player without returning a structured verdict, so collect the actual game outcome.

## GAVEL: rule-design search and verdict boundaries

GAVEL searches over rules expressed in Ludii. A candidate has to compile before it can be played. Some games may terminate immediately or reach a move limit. Retain the number generated, the number compiled, the number admitted to play and the outcomes of those games. A high score among retained games can coexist with a generator that produces few usable candidates per hour. State the player policies and move limit when interpreting balance or completion. [GAVEL paper](https://arxiv.org/html/2407.09388v2) · [Inspected release](https://github.com/gdrtodd/gavel/tree/1a849c3ba00c3ecb1194c202451a617ef0556b60)

## Designer-facing playtest evidence

A simulated player can reveal a trade-off that a binary completion check misses. Compare a policy that values collecting treasure with one that values reaching the exit quickly. If only the first enters the reward room, inspect how the detour changes distance, danger and reward under each policy. The difference depends on the objectives supplied to the policies. A claim about what human players enjoy requires observations from people. [MiniDungeons project](https://antoniosliapis.com/projects/project_minidungeons.php)

### Sonic trajectory visualization: comparing training populations

Overlaying position traces from different generations of agents can show that later policies concentrate on one path. Inspect failed episodes as well. A short cluster of points before a pit might mean repeated deaths, an episode timeout, or brief visits by successful players. Trace endpoints and episode outcomes distinguish them. Do not infer human difficulty solely from the density of visits. [Sonic trajectory study](https://ieee-cog.org/2020/papers/paper_205.pdf)

### SuSketch: interactive surrogate feedback, with a separate evidence boundary

SuSketch gives designers estimates of how a changed map may play. To evaluate such a predictor on your own layouts, freeze its proposed outcomes before running the playtests. Compare predicted and observed changes across edits, including ones the predictor judged unpromising. Testing only its preferred suggestions would reveal little about the alternatives it dismissed. [SuSketch project](https://antoniosliapis.com/projects/project_susketch.php) · [Archived source and artifact notes](https://github.com/OpenEnvision/GameMap/blob/ccb5be4738ccb00d04cfa790d8a41e5271211ab8/docs/ecosystem/2d-3d-development.md)
