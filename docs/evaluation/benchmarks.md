# Reproduce game AI benchmarks and score paired tasks

A repair can fix enemy collisions and break the player's jump. Set both acceptance criteria before the first run. Record how many attempts each agent gets, which failures count and when testing stops.

## Separate transfer from a change of viewpoint

Assign every level a parent ID before splitting the dataset. A top-down render, a perspective render and a palette swap of the same room belong to one family. For a generalization test hold out entire families. For a viewpoint test keep the room fixed and pair the renders. Record which family members the agent or the prompt author saw during development.

For example, twelve captures from three rooms offer three independent room identities at most. Use the [paired comparison example](statistics.md) to recompute the estimate with equal weight per room and report both figures if the number of variants varies. Distinguish this split from the original benchmark when publishing the result.

## Score a small paired comparison

In this worked example, agents A and B start from identical project copies and get one attempt per task. Passing requires the requested change and a playable original route. The figures are illustrative.

| Task | A | B |
| --- | --- | --- |
| Correct platform collision | Pass | Pass |
| Restore jump after landing | Pass | Build failed |
| Keep inventory on reload | Items lost | Pass |
| Fix enemy grounding | Jump broken | Pass |

**End-to-end success.** Count all four assigned tasks, including the failed build. A passes 2/4 (50%) and B passes 3/4 (75%). The paired difference is one additional pass for B, or 25 percentage points. B alone passes two tasks, A alone passes one and both pass one.

**Success after launch.** B passes 3/3 among its runnable builds. Comparing that figure with A’s 2/4 would mix different task sets. On the three tasks both agents could launch, A passes 1/3 and B passes 3/3. Report this conditional result separately and identify the omitted task.

Four selected tasks illustrate the calculation. More attempts on these tasks measure run-to-run variation. To study transfer, sample other games and keep related variants in the same split. [Uncertainty in multi-task evaluation](https://arxiv.org/abs/2108.13264)

## Artifact and control matrix

Before rerunning a study, verify three items.

1. **Inputs.** Identify the exact task list, initial project revisions, data split and available assets.
2. **Execution.** Match runtime versions, allowed observations, attempt budget, task order and memory resets. Distinguish the [agent editing the game](development-evaluation.md) from the [policy playing it](playing-policies.md).
3. **Scoring.** Obtain the evaluator, configuration and aggregation rule. Record missing outputs, failed builds and retries before computing rates.

The following checks describe the inspected releases. A missing file in one revision leaves availability elsewhere unresolved. Runtime isolation alone cannot establish what entered model training.

**SWE-Game.** [Paper v3](https://arxiv.org/html/2609.33678v3) covers 41 Godot games in five modes. Of 247 tasks, 83 require repairing injected faults. The [catalogue at `8459c64`](https://github.com/Touchstone-AI-Lab/swe-game-tasks/blob/8459c64cb1839dbaffa9e2c23800363f13078425/tasks.json) covers 156 mod tasks in 12 games. Its connection to the authors remains unverified. Obtain the matching projects, release manifest, evaluator and software licenses. Check code and asset rights separately from the paper’s CC BY 4.0 license. Preserve evaluator-controlled probes, no-input replays and regression checks. Keep related game variants together. For Unity, prohibit copying evaluator evidence or adding hidden shortcuts.

**Play2Code / PlaytestArena.** [Paper v2](https://arxiv.org/html/2605.28258v2) uses 200 prompts and 1,548 criteria, excluding calibration prompts. The [project page](https://continual-game-generation.vercel.app/) and [demo repository at `8c5e167`](https://github.com/RunRiotComeOn/gui-agents-for-continual-game-generation/tree/8c5e1675fc25da0876e48dcbe1da5f5f4e57bed7) document eight demos. The root Apache-2.0 license leaves third-party assets to check. Obtain the complete criteria and both evaluators. The playtester lacks source and rubric access, and the final judge has separate memory. Skills and world memory persist across tasks, so preserve the order, initial memory and reset rules.

**WebGameBench.** [Paper v1](https://arxiv.org/html/2605.17637v1) specifies 111 tasks with one generation attempt each. Preserve the frozen specification, common workspace and deployed build URL. The evaluator sees the specification and URL, lacks a reference implementation and sends no feedback during generation. The functional annotations alone cannot serve as an executable test suite. The inspected paper left the executable evaluator, data release, code revisions and licenses unverified.

**JAMER / JamBench / JamSet.** [Paper v1](https://arxiv.org/html/2606.19830v1) reports 300 benchmark projects, 100 per size tier, and 7,833 training projects. Check related forks and templates before using this split. Generation uses 50 themes. The paper gives conflicting release statements. Confirm the official files, redistribution inventory, framework license and runtime versions.

SCS caps credit for structural counts. BAS compares activity with dataset means for generation or original traces for completion. Neither establishes that a mechanic works. [Version 2, section 4.3 and table 3](https://arxiv.org/html/2606.19830v2) describes seven numeric dimensions plus one set but lists six plus one. Check the implementation when available for the dimension list and treatment of zero values before computing BAS.

**OpenGameEval.** The [repository](https://github.com/Roblox/open-game-eval) publishes tasks, a plugin and a client under the [MIT license](https://github.com/Roblox/open-game-eval/blob/8001cac2fa733aad1e743f00aa701e1f4e426541/LICENSE.txt). Retain the MIT notice and verify service access and asset terms independently. [Appendix A](https://arxiv.org/html/2610.02563v1) compares 46 core tasks with withheld solutions and 38 with public solutions. Use that exact 84-task selection. The [release-log](https://github.com/Roblox/open-game-eval/blob/8001cac2fa733aad1e743f00aa701e1f4e426541/EVAL_RELEASE_LOG.md) lists 47 initial code tasks, 30 debugging tasks from 15 scenarios and 40 later code tasks across releases. Adding those counts changes the denominator.

**GameASG-Bench.** [Paper v1](https://arxiv.org/abs/2609.21293v1) and [release `6427cb6`](https://github.com/areal-project/GameASG-Bench/tree/6427cb6517ce11ff350ec45fcae17b67c5aec245) provide 47 prompts, public interfaces and L2 tests. The pinned tree lacks reference and generated HTML. Pin the image, system and `ws` dependencies, and check third-party terms separately from Apache-2.0. Tests stay outside the generation container. Read-only mounts separate submissions and checkers.

Include every collected task, even those missing summaries. Strict success requires a recorded successful generation and passing all static L1 checks and all applicable Chromium L2 checks at both P0 and P1. Testing existing HTML requires no model key, but a test-only run cannot earn strict success. See [source-level details](development-evaluation.md#6-gameasg-bench-declare-behavioral-testability-before-generation).

**GBQA.** [Paper v1](https://arxiv.org/html/2604.02648v1) measures defect recall across 30 games and 124 annotations. Keep exploration-only runs separate from runs with specifications or source access. The [March 29 tree](https://github.com/camel-ai/GBQA/tree/ca7e3fb652a2e4826d0f14392a9a390522a1f1a7) contains one Dark Castle example and three annotations with no observed license file. The [June 25 revision](https://github.com/camel-ai/GBQA/tree/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc) has three hinted targets and an [Apache-2.0 LICENSE](https://github.com/camel-ai/GBQA/blob/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc/LICENSE). A binary reward for locating one hinted defect cannot reproduce corpus-wide recall. Verify external game versions, the full corpus and matching evaluator. See [protocol boundaries](development-evaluation.md#7-gbqa-keep-defect-discovery-separate-from-generation-and-repair).

## Evidence and revision boundary

The inspected OpenGameEval revision was `8001cac2fa733aad1e743f00aa701e1f4e426541`. This revision identifies the client only. The private runtime and unreleased system prompt still limit exact reproduction. The local plugin does not invoke the assistant. Keep exploration annotations separate from model inputs and grading, and record missing annotations.

Read the [Task 001 checks](https://github.com/Roblox/open-game-eval/blob/8001cac2fa733aad1e743f00aa701e1f4e426541/Evals/001_make_cars_faster.lua) before interpreting “faster cars”. A car can have the requested attributes while an obstacle holds it stationary. To measure speed on a fixed course, add a timed traversal and report it as a separate result.

## Harness selection: statistical independence and adaptive feedback

Selecting the best of twenty prompts on five levels gives those levels a role in tuning. Freeze the winner before testing on reserved games. To measure the reliability of the selection procedure, repeat the entire selection process in independent runs. Rerunning only the winner measures variation for that prompt. [Statistical evaluation of agent performance](https://arxiv.org/abs/2108.13264)

## GEPA execution controls: counts, caches and resumed evidence

Record evaluation requests, fresh runs, cache hits and actual cost separately. Reading a cached score adds no new observation. When resuming a search, include the budget spent before interruption and verify the optimizer version and stopping rule. [GEPA implementation](https://github.com/gepa-ai/gepa)

## Harness composition and evaluation accounting

Log one row per attempt with the task ID, project version, evaluator calls, games played, retries, outcome and cost. One call can run a batch of levels. Use the run count to compare workloads and retain the cost of failed imports.

## Browser-game virtual time: stepping and suspension are different experiments

For a game awarding one coin per second, step through active play and simulate resuming a suspended tab separately. A timer may fire repeatedly in one case and only once in the other. Compare tick counts, coin balances and inputs with the [Playwright clock API](https://playwright.dev/docs/clock).

## Online harness adaptation and change-level audit

Save the previous framework and the observation behind each change. Test both versions on the same reserved tasks and budget. Include a previously passing task. Match every result to its build and input to catch skipped checks and reused screenshots. [Study of changes to agent harnesses](https://arxiv.org/html/2609.00069v1)

## Game-edit loops, reusable players and specification recovery

Replay the repair with a fixed player policy as well as the adapted one. If only the adapted policy succeeds, inspect whether it learned to avoid the defect. For rule reconstruction, test interactions withheld during inference. [GameReplica](https://arxiv.org/html/2609.22308v1)

### GameCraft-Bench: the upstream replay-to-score contract

Record the initial scene, setup and source of the input trace. Distinguish the prescribed replay from a new player recording. A clip starting midway through a game can demonstrate a mechanic. Verify separately that ordinary play reaches that state. [GameCraft-Bench release](https://github.com/FreedomIntelligence/gamecraft-bench/tree/a43347534374df9a0c1a6c001aa9380862783f6d) · [Archived source notes](https://github.com/OpenEnvision/GameMap/blob/ccb5be4738ccb00d04cfa790d8a41e5271211ab8/docs/evaluation/benchmarks.md)
