# A case study from browser play and project history

When a creator credits a coding agent, the current build can show how one game behaves. Establishing how a particular feature was produced takes different evidence. In this exercise, choose one mechanic, observe a successful and a failed interaction, then look for a change in the development record that could explain the difference. [Playable cases](/examples/?access=playable)

## Define the case before playing

Write down the build URL, date, device and a starting condition another person can reach. Decide what would count as a counterexample. For an enemy that should remain on its platform, the counterexample might be a ghoul moving horizontally through empty space after walking beyond the edge. Deliberately approach the edge from both directions. If the behavior never occurs, report how many opportunities the trial supplied. A brief uneventful clip may have supplied none.

## How MOTHLIGHT became a driving game

Open the [MOTHLIGHT case](/examples/fable52-mothlight/) on desktop and drive through one light gate. Before accelerating, identify the next target. Miss a turn, then press `R` to return to the previous gate. Note which camera, route or gate cues help you resume the course.

Compare that experience with the [arcade's process account](https://aiarcade.games/play/mothlight?tab=prompt) and the [creator's repository](https://github.com/hahaliu1029/fable5.2demo). The published account describes a third instruction changing an existing walking experience into a driving game, reusing its city, rain and reflections. In the repository's `mothlight/` directory, look for the vehicle controls and gate logic that serve the new design.

## What Papertrails remembers

Use the [Papertrails case](/examples/fable52-papertrails/) to reach a biome transition, collect something and revisit a familiar location. Watch when paper scenery appears or folds away, whether you can recognize the return route, and what persists after reloading.

The arcade entry links an author-hosted game and describes how it was made. Compare your notes with the screenshots and implementation in the creator's repository. Look for what gets stored for the seed you played. The arcade credits two models, so look to project files and author notes for any feature-level attribution. [Arcade entry](https://aiarcade.games/play/papertrails) · [Creator's repository](https://github.com/xikhar/papertrails)

## How GothicVania fixed a floating enemy

Open the [GothicVania case](/examples/gothicvania-codex/), approach a ghoul and watch its movement near a platform edge. If it leaves the ground, track its position against the platform as the animation plays.

The author describes how feedback from the browser revealed a floating enemy. The progress log records adding gravity and restricting airborne steering, followed by a switch from chasing to edge patrol. Compare that sequence with the current behavior. The credits also identify contributions beyond the agent-written code, including human-made art and music and a level the author built in Tiled. [Build account](https://github.com/acatovic/gothicvania-codex-demo#the-story) · [Progress log](https://github.com/acatovic/gothicvania-codex-demo/blob/main/PROGRESS.md) · [Credits](https://github.com/acatovic/gothicvania-codex-demo#attribution)

## Write one claim that a reader can check

A compact case note identifies the observed behavior, the creator's account and what remains unresolved. For the ghoul, write down the inputs and whether a fall occurred. Cite the progress entry that describes the change. If you can run both the earlier revision and the modified one, replay the same setup in each. If only today's hosted build is available, the evidence supports a description of current behavior and an attributed account of the fix. It cannot establish the effect of the change in isolation.

For a claim about development efficiency, a finished game and a prompt history leave the comparison unfinished. You would also need task selection, time spent on discarded attempts, human editing time and a comparable development condition. These case studies can motivate such a study without supplying those measurements. [Evaluating a development agent](../evaluation/development-evaluation.md)
