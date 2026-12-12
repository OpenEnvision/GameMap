# Reproducing browser game behavior from a build and its source

Select a repeatable interaction from a [playable game](/examples/?access=playable). The cases below cover checkpoints, persistent state and collision errors. Record what the current build does, then inspect the matching source revision and development log to explain how it works.

## Control elapsed time and simulation time

Use a local test with one reward scheduled each second. Advance five seconds once with `runFor` and once with `fastForward`, starting from identical states. [Playwright’s clock API](https://playwright.dev/docs/api/class-clock) describes the difference between firing intermediate timers and jumping forward. A counter incremented by a repeating callback can show five awards in the first run and one in the second. A counter derived from elapsed time can show five in both.

Write down the intended background policy first. Compare the simulated case with a physical device after switching tabs. Record visibility changes, the first resumed frame and whether the input remained held. An automated clock isolates timer logic while real tab suspension also exercises browser and device policies.

## Define the case before playing

Record the play URL, build or date, browser, device and precise starting position. For a checkpoint test, compare the reset positions after crossing and bypassing the same gate. Specify the expected positions before running the test.

| Record | First attempt | Repeat with one change |
| --- | --- | --- |
| Starting state | Last gate crossed and next target | Start a fresh run and reach the same gate and target |
| Input | Cross the target, then reset | Miss the target, then reset |
| Observation | Record where the car returns and which target lights up | Record both again, even if neither changes |

Use the table as a plan. Fill in what actually happened. If a hosted build will not start, record the launch issue and leave the outcome open. The [editable Three.js room](practical-guide.md) lets you practice the same comparison locally, change one item and replay a fixed route.

## How MOTHLIGHT became a driving game

On desktop, open the [MOTHLIGHT case](/examples/fable52-mothlight/) and drive through a light gate. Pick out the next gate before accelerating. Use `R` to reset after each attempt in the table. If you miss a turn, note the camera, road or gate cue that helps you rejoin the route. If the two resets appear identical, check whether the next target actually changed when you crossed the gate.

Read the [arcade’s process account](https://aiarcade.games/play/mothlight?tab=prompt). It describes a third instruction converting an existing walking experience into a driving game while keeping the city, rain and reflections. The [creator’s repository](https://github.com/hahaliu1029/fable5.2demo) also covers the earlier walking version. Look in `mothlight/` for the driving controls and the code that updates the checkpoint. Record the file and revision that match the interaction you tested.

## What Papertrails remembers

In the [Papertrails case](/examples/fable52-papertrails/), cross into a different biome, pick up an item and return to a landmark. Watch the paper scenery rise or fold away. Record what helps you recognize the return route and whether the pickup appears in the atlas. Reload in the same browser. Check the landmark and the collection separately.

A familiar village could come from regenerating the same seed. A retained pickup would be a separate clue about saved progress. Compare your notes with the screenshots and look in the [creator’s repository](https://github.com/xikhar/papertrails) for where the game reads the seed and stores collection state. The [arcade entry](https://aiarcade.games/play/papertrails) links the creator-hosted build and credits two models. Attributing a specific feature to either one would require a project record or creator account for that feature.

## How GothicVania fixed a floating enemy

Open the [GothicVania case](/examples/gothicvania-codex/). If you get stuck on the title screen, focus the game and hold Enter briefly so the keypress spans a rendered frame, as described in the [browser verification record](../evaluation/community-cases.md#browser-verification).

Approach a ghoul near a platform edge from each direction. Count how often it reaches the edge. If it steps off, track its feet against the platform over several frames. Does it fall, turn back, or continue sideways at the same height? If it never reaches the edge, the clip gives you no opportunity to test the fall.

The [author’s account](https://github.com/acatovic/gothicvania-codex-demo#the-story) describes spotting the floating enemy during browser testing. The [progress log](https://github.com/acatovic/gothicvania-codex-demo/blob/main/PROGRESS.md) records adding gravity, restricting airborne steering and later replacing pursuit with edge patrol. A ghoul that turns back may never exercise the gravity change. The [credits](https://github.com/acatovic/gothicvania-codex-demo#attribution) distinguish the agent-written code from human-made art, music and the level the author built in Tiled.

## Write one claim that a reader can check

Use this example only if it fits your observations. Replace the counts and attach the build URL, inputs and relevant log entry.

> In three approaches the ghoul reached the edge twice and turned back both times. I saw no fall. The author describes adding gravity and later changing the patrol. These runs show the turn, but leave the behavior after stepping off untested.

To isolate a change, replay the same setup on revisions immediately before and after it. To compare development efficiency, you would also need comparable tasks, the time spent on discarded attempts and human edits, and a comparison workflow. See [evaluating a development agent](../evaluation/development-evaluation.md).
