# Experiment design and baseline selection

Start with the same game build, levels, actions and move limit. Policies that receive object coordinates and those that receive rendered frames face different inference problems. Report their scores separately unless the input representation is the variable under study.

The minimum record depends on the claim. When evaluating a change in input representation, hold the other conditions fixed and report how the inputs differ.

## A matched 2D and 3D design

Represent the same room twice, once as a tile map and once as a 3D scene. Assign a stable ID to each walkable cell and use four discrete actions. For every cell and action, compare the successor ID, reward and termination flag. For 28 valid cells this requires 112 one-step checks per build. If a door can be open or closed, include its state in the test matrix. Matching images alone cannot verify the transition rules.

First feed both versions the same state observations. Then repeat with rendered frames at a fixed resolution and sampling interval. A difference that emerges only in the second comparison motivates a visibility or perception test. It does not identify which of the two is responsible. Reserve unseen layouts before tuning, following the distinction between training and test levels in [Cobbe et al., ICML 2020](https://proceedings.mlr.press/v119/cobbe20a.html). Report [paired estimates](../evaluation/statistics.md) and collect [player judgements](../evaluation/player-experience.md) independently.

## Write the question before choosing the source

| Evaluation goal | Controlled conditions | Required record |
| --- | --- | --- |
| Compare navigation policies | Identical layouts, observations and action budgets | Observations and actions at each step, plus the termination reason |
| Verify an agent edit | The same starting project and acceptance tests | Patch, build status and results for the new and existing behavior |
| Diagnose an import difference | Identical file and settings across editor versions | File checksum, editor version and pose at a fixed timestamp |

## Locate the record you need

| Research need | Collection | What to retain |
| --- | --- | --- |
| Recover an experimental claim | [Papers][papers] | The task definition, comparator, unit of analysis and reported result |
| Examine an implementation | [Repository research][research] and [pinned source references](../evaluation/source-revisions.md) | A file at a fixed commit, its entry point and the arguments that select the relevant behavior |
| Reconstruct a game or authoring task | [Game examples][examples] and [guides and examples][learning] | The playable build or source project, its controls and the parts needed to reproduce the task |
| Assemble the toolchain | [Tools and platforms][resources] and the [agent toolkit][agents] | Editor version, client, accessible files and engine operations granted to the agent |
| Choose a test input | [Testing library][testing] | A redistributable input or retrieval instructions, plus an observable expected outcome |

## Worked example: simultaneous touch input

Start from the original browser shooter and its mobile adaptation linked in the [Starshake record][starshake]. Inspect the original project's engine version before considering the [Phaser integrations][phaser-agents]. A plugin that requires an engine upgrade changes the scope of the comparison.

On a named phone and browser, hold movement, press fire with a second finger, then slide the first finger off its control and release. Record whether firing continues and whether movement stops after release. Repeat the same sequence on each build, in the same orientation. A successful desktop mouse test establishes little about two simultaneous contacts. For button dimensions and spacing, consult the [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/ensure-interactive-elements-virtual-controls-are-large-and-well-spaced-particularly-on-small-or-touch-screens/).

## Worked example: an animation changes on import

Choose one animated model from the [3D pipeline test sources][pipeline-tests] and save the model's own notice. Import exactly the same file in the two editor versions with the same settings. Compare a named joint at the same timestamp in the same clip. If the source viewer already shows the disputed pose, investigate the export before attributing the difference to the engine. The [asset validation guide](../assets/validation.md) covers the handoff.

## Worked example: selecting a world model

An editor that needs collision surfaces requires a different output from a simulator that predicts the next frame. Inspect the export formats in the [Marble record][marble] and the executable representations in the [WorldCoder record][worldcoder]. Before selecting a comparison, write down what each artifact lets you query after an action. The [world model guide](../ecosystem/world-models.md) explains how representation affects evaluation.

## Record the decision

The following record summarizes the [grid study](../evaluation/playing-policies.md#two-policies-five-layouts). Include the script revision and per-layout outcomes when reporting a reproduction.

| Record | Example |
| --- | --- |
| Supported claim | Both policies see the full map. With 12 moves, the planner clears all five single-opening layouts and the greedy policy clears one. |
| Change one condition | Reduce the limit to 8 moves and the planner clears three layouts. The other two require at least 10 moves. |
| Open question | Neither policy had to recognize walls in an image. A claim about play from pixels requires a new test on the same maps with image input. |

When someone else will repeat the test, put the inputs, expected results and open question in a [work order](../production/work-orders.md).

[resources]: /resources/?collection=tools
[learning]: /resources/?collection=learning
[examples]: /examples/
[agents]: /agents/
[testing]: /testing/
[papers]: /papers/
[research]: /research/
[starshake]: /examples/phaser-starshake/
[phaser-agents]: /agents/?client=codex&engine=phaser
[pipeline-tests]: /testing/?use=pipeline&dimension=3d&terms=open
[marble]: https://www.worldlabs.ai/blog/marble-world-model
[worldcoder]: https://arxiv.org/abs/2402.12275
