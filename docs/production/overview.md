# Cost and acceptance of AI-assisted game assets

**Count the time spent on rejected versions.** In this example, the median time for accepted edits is seven minutes with generated models and fourteen with library models. Two timeouts bring the total cost per delivery to 37 minutes for generated assets and 24 for library assets.

Have two artists replace the same switch-operated door. One adapts a library model and the other starts with generated geometry. Start timing when an artist receives the brief. Stop when the new door passes visual review and two players complete the encounter in a fresh build.

Use [Unity Boss Room](work-orders.md#unity-boss-room-a-source-backed-multiplayer-production-chain) for a networked test or [Godot 3D Platformer](work-orders.md#godot-3d-platformer-an-inspectable-scene-to-build-route) to practice saving and exporting a scene. For other setups, see [guides by engine](/resources/?collection=learning).

## Start with one asset handoff

For a solo trial, replace the exit marker in the [Three.js room](../guides/practical-guide.md). Walk six steps right from the start. You can stand on the locked exit with zero fuses and the round continues. Restart, go up four, right six and down four. The bar should disappear on the third pickup and the round should end at the exit. A change to the artwork must preserve both outcomes.

For the two-player trial, record the original encounter first. The [inspected Boss Room door script](https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop/blob/1299ba4fc97d83b634e7d32a86c438ba668d7f9c/Assets/Scripts/Gameplay/GameplayObjects/SwitchedDoor.cs) lets the server decide when to open the door. The animation and the obstacle that governs passage can fail separately. Disable `ForceOpen`, keep other linked switches clear and connect a separate client.

1. Give each artist a copy of the same scene. Allow changes to the visible mesh and materials. Keep the pivot, opening width, switch wiring and collision fixed. Save each export with its textures and import settings using the [asset archive exercise](../assets/generation-delivery.md#run-a-local-archive-gate-before-engine-import).
2. Reopen the saved project and build each candidate. Player A operates the switch. Player B walks the same path on the separate client. Record the server state and B’s view for each step below, first on the original and then on both candidates.
3. Have a reviewer judge the door from the gameplay camera with the workflow name hidden. Keep rejected exports and log editing, waiting and rework separately.

| Action | Expected result | First check if it fails |
| --- | --- | --- |
| B approaches while A stands clear. | The door stays closed and B stops at the original threshold. | If B passes, compare the obstacle and collision layers with the original scene. |
| A holds the switch while B crosses. | The server reports open, B sees the opening and reaches the far side. | If the server stays closed, inspect the switch reference. If B sees an open door but gets stuck, inspect the client obstacle. |
| B moves clear, then A steps off. | The door closes and blocks B's return. A can open it again. | Check the other switches and compare the server state with B's view before adjusting the animation. |

## From a pilot to a research comparison

Suppose each workflow gets four briefs, run one at a time with a 30-minute limit per brief. These are illustrative elapsed times, including failed attempts.

| Workflow | Minutes per brief | Accepted | Median for accepted briefs | Total minutes per accepted door |
| --- | --- | --- | --- | --- |
| Library | 12, 14, 16, 30 (timeout) | 3/4 | 14 | 72 ÷ 3 = 24 |
| Generated | 6, 8, 30 (timeout), 30 (timeout) | 2/4 | 7 | 74 ÷ 2 = 37 |

The median drops from 14 minutes to seven for accepted doors. Once the failed attempts count toward the schedule, the generated workflow costs 13 extra minutes per delivery. For a larger study, give each artist both workflows, vary their order and use several independent briefs to separate practice and experience from tool choice.

### Separate the effect of the tool from the effect of the artist

With one artist per workflow, either artist's familiarity with the engine could explain the difference. Apply the [NIST/SEMATECH guidance on randomized blocks](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm) by grouping assignments by artist. Within each group, pair briefs of similar difficulty, randomly assign one of each pair to each workflow and vary which comes first. Across artists, rotate which workflow gets each brief. Reusing a finished hinge or a solution to the switch logic would give the second attempt an advantage. Start from a clean copy each time.

Keep three quantities separate.

- **Delivery rate** counts accepted briefs out of all assigned briefs. A timeout counts against the rate even if the artist finishes later.
- **Cost per delivery** divides all time spent within the limit by the number accepted. If none pass, report zero deliveries and the total time spent. The ratio is undefined.
- **Staff time** counts active work by all contributors. During an unattended export the schedule advances while the artist may work on another brief. Report queue time separately before estimating staffing needs.

Show paired results by artist and brief. Repeated camera frames help locate a visible defect, but they all belong to one delivery. They do not increase the number of independent trials.

## Find the relevant evidence

| When the pilot fails | Where to investigate |
| --- | --- |
| A candidate arrives without a material or animation | Reconcile the [generation job and downloaded files](../assets/generation-delivery.md), then check [what the importer preserved](../assets/validation.md). |
| The scene looks right until the editor restarts | Trace the [engine operation](engine-operations.md) through save and reopen. The [native operation reference](native-operations.md) identifies the completion signals specific to each tool. |
| An agent promotes a visually plausible but unusable asset | Compare [candidate selection policies](../assets/selection.md) and inspect the [frames available to the reviewer](../assets/visual-feedback.md). |
| A repair breaks a different instance of the prop | Use the [production work orders](work-orders.md) to identify shared resources and scene-local overrides. |
| An improvement appears only on the developer's machine | Reproduce the route under the [debugging protocol](debugging.md), then repeat it in the [release candidate](release-readiness.md). |

Read the [studio case studies](studio-case-studies.md) for larger projects. Riot describes separate builds for fast iteration and merge decisions in its [Runeterra pipeline account](https://www.riotgames.com/en/news/legends-runeterra-cicd-pipeline). State which build your reviewer tested.
