# Selecting evidence for a game AI experiment

Suppose a paper reports that an agent solved a game. Can you use its result as the baseline for a study of play from pixels? First find out what the agent could observe. A policy given object coordinates and a policy given only rendered frames face different inference problems, even in the same build.

## Write the question before choosing the source

Specify the game and version, the decision the agent makes, the information available at decision time, and the outcome you intend to measure. For a development agent, the object under study is the change it makes to the project. For a playing agent, it is the sequence of decisions within an episode. These tasks need different records.

## Locate the record you need

| Research need | Collection | What to retain |
| --- | --- | --- |
| Recover an experimental claim | [Papers][papers] and [research resources][resource-research] | The task definition, comparator, unit of analysis and reported result |
| Examine an implementation | [Repository research][research] and [technical references][reference] | A file at a fixed commit, its entry point and the arguments that select the relevant behavior |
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

Keep a short note alongside the experiment. Cite the original paper section or file revision, state which claim it supports, and describe what you inspected or ran yourself. End with the unresolved question that affects your decision. For example, “The original desktop game accepts keyboard movement. The adaptation still needs the two-contact release test on the target phone.” Use the [work order](../production/work-orders.md) when another contributor will implement or test the change.

[resources]: /resources/?collection=tools
[learning]: /resources/?collection=learning
[reference]: /resources/?collection=reference
[examples]: /examples/
[agents]: /agents/
[testing]: /testing/
[papers]: /papers/?scope=research
[resource-research]: /resources/?collection=research
[research]: /research/
[starshake]: /examples/phaser-starshake/
[phaser-agents]: /agents/?client=codex&engine=phaser
[pipeline-tests]: /testing/?use=pipeline&dimension=3d&terms=open
[marble]: /resources/marble/
[worldcoder]: /resources/worldcoder/
