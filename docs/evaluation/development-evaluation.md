# Acceptance tests and benchmarks for game development agents

A game development agent passes a repair task when it implements the requested change and preserves the behavior that must remain intact. The example below tests a shop price change and wave progression. The benchmark comparison identifies which outcomes each protocol measures. See the [reproduction reference](benchmarks.md) for available code and data.

## Locate a regression in a generated patch

Compare three builds from one project revision. Keep the unmodified project, make a minimal manual reference patch and let the agent edit a separate copy. Give each the same inputs. If both patches pass the transaction check but only the agent version breaks wave progression, replay from the last shared state and inspect the first different event. Retain failed builds in the [end-to-end denominator](benchmarks.md).

Run the transaction through a 2D shop button and a 3D vendor interaction. Both must emit one purchase command per confirmation. If approaching the vendor triggers a purchase before confirmation, a correct balance after one click could hide a second, rejected purchase. Count attempted and committed transactions separately. This isolates input routing from the [economy rule](../guides/game-design.md).

## A test specification for one repair

In a test level, offer one repeatable upgrade at a fixed price. Ask the agent to lower the price from 8 gold to 6. Start each row with zero upgrades and try one purchase in both the simulator and the browser. In the browser, check the price on the button too.

| Starting gold | Purchase | Gold left | Upgrades held |
| --- | --- | --- | --- |
| 5 | Refused | 5 | 0 |
| 6 | Accepted | 0 | 1 |
| 10 | Accepted | 4 | 1 |

Try to buy again after the third row. The player should still have 4 gold and one upgrade. Clear the first wave with a scripted sequence and verify that the second wave starts. Hold the player strategy, enemy setup and simulation time fixed. Keep the checks outside the files the agent can edit.

Test the evaluator on three builds. The old price should block the purchase at 6 gold. A free upgrade should slip through at 5. Only the correctly priced build should pass every check. If the button says 6 but the game charges 8, the balance in the third row exposes the error.

## Choose a verdict and preserve every run

In the [Claude tower-defense project](https://github.com/mdkess/claude-game/blob/8b02fe3de81755536d8cb7376fc47db093a8ae00/README.md) the coding agent changes the project, while a strategy function plays the game using internal state and upgrade costs. The headless simulator can check the transaction. Use the browser to check the displayed price and purchase controls.

In the [simulator implementation](https://github.com/mdkess/claude-game/blob/8b02fe3de81755536d8cb7376fc47db093a8ae00/src/simulator/Simulator.ts), `success: true` indicates that the run completed without an exception. The tower may have been destroyed. Use the purchase history, final wave and survival time to assess the gameplay result.

Record the task ID, build, attempt number, launch status and each check result. Keep failed launches and retries. When comparing agents, pair their results by task before aggregating them. See the [worked example of paired scoring](benchmarks.md).

| Evaluation target | Reference protocol | Decisive evidence |
| --- | --- | --- |
| Inspect and edit an existing scene | OpenGameEval | Observations before editing and results of each check phase |
| Repair or port a game | SWE-Game | Restored behavior and preserved functionality |
| Improve a build through playtesting | Play2Code / PlaytestArena | Independent final judgment after feedback |
| Deliver a playable browser build | WebGameBench | Runtime behavior and fraction of submissions scored |
| Complete a multi-file Godot project | JAMER / JamBench | Project integrity and observed responses to input |
| Generate a game with a test interface | GameASG-Bench | State changes after player actions |
| Find defects in existing games | GBQA | Recall against annotated defects |

The shop example uses the repair design. The purchase tests verify the price change and the second wave checks for regressions. The summaries below describe published methods and inspected source revisions. The reported benchmark results have not been independently reproduced here.

## 1. OpenGameEval: stateful development and exploration

OpenGameEval requires every check phase to pass. [Paper v1](https://arxiv.org/html/2610.02563v1) reports 113 scored tasks after four exclusions, with 84 core tasks and 29 debugging tasks analyzed separately. Each of 13 models had 16 attempts per task. The core set retains ten tasks on which model performance did not differ. Treat empty expected-instance fields as missing annotations when measuring exploration.

The [Roblox repository](https://github.com/Roblox/open-game-eval) provides MIT-licensed Lua tasks, places, a plug-in and a submission client. Reference solutions cover 67 tasks. Hosted runs require Roblox and OpenCloud access plus model credentials. The local plug-in does not invoke an assistant. The private runtime and unpublished system prompt limit reproduction of the [paper](https://arxiv.org/abs/2610.02563). See the [reproduction review](benchmarks.md#evidence-and-revision-boundary).

Store service status separately from the task verdict. The README states a ten-minute timeout, while the [client-code inspection](benchmarks.md) found a 900-second polling budget excluding request time. A timeout alone leaves cancellation unconfirmed.

## 2. SWE-Game: restoration and preservation across construction, repair and porting

SWE-Game covers 247 tasks from 41 Godot games in 13 categories. It includes construction from briefs or design documents, skeleton completion, 83 injected-fault repairs and ports to Unity. [paper v3, October 7, 2026](https://arxiv.org/html/2609.33678v3)

For repairs, run the same checks on the reference, faulty and repaired builds. Identify which checks must recover and which must remain passing. Replay reference inputs and include a no-input control to detect outcomes that trigger automatically. The evaluator observes engine state through instrumentation. A port that looks correct but permits movement through a wall fails the collision check.

Verify the dataset identity before comparing scores. The Touchstone-AI-Lab [pinned task JSON](https://github.com/Touchstone-AI-Lab/swe-game-tasks/blob/8459c64cb1839dbaffa9e2c23800363f13078425/tasks.json) and [site description](https://github.com/Touchstone-AI-Lab/swe-game-tasks/blob/8459c64cb1839dbaffa9e2c23800363f13078425/index.html) describe 156 mod tasks across 12 games. That collection differs from the Godot benchmark. The paper’s executable release and reuse terms remain unverified.

## 3. Play2Code / PlaytestArena: separate refinement feedback from final judging

PlaytestArena defines expected behavior for 200 browser-game prompts across eight genres. During refinement, a GUI playtester returns traces and repair suggestions without seeing the final rubric. The final GUI judge receives the rubric but shares no memory with the playtester and gives no refinement feedback. [GUI Agents for Continual Game Generation, v2](https://arxiv.org/html/2605.28258v2) · [author project page](https://continual-game-generation.vercel.app/)

Save each build with its trace and requested repair. Record any memory carried across tasks. For timing-sensitive failures, compare input timestamps with the game response before attributing a missed action to the build.

The [demo repository at `8c5e167`](https://github.com/RunRiotComeOn/gui-agents-for-continual-game-generation/tree/8c5e1675fc25da0876e48dcbe1da5f5f4e57bed7) contains eight browser demos. The [README](https://github.com/RunRiotComeOn/gui-agents-for-continual-game-generation/blob/8c5e1675fc25da0876e48dcbe1da5f5f4e57bed7/README.md) describes a static gallery, and the [owner profile](https://github.com/RunRiotComeOn) supports the author association. The full task set, rubrics and executable judges remain unverified. The root [Apache-2.0 LICENSE](https://github.com/RunRiotComeOn/gui-agents-for-continual-game-generation/blob/8c5e1675fc25da0876e48dcbe1da5f5f4e57bed7/LICENSE) does not establish reuse rights for third-party assets.

## 4. WebGameBench: delivery quality rather than build success

WebGameBench uses fixed specifications and a common build and serving procedure for 111 tasks. The study covers 12 agents in 14 configurations. Tests examine inputs, spatial mapping, rules, state transitions, terminal conditions and restart. [Paper v1](https://arxiv.org/html/2605.17637v1) · [abstract](https://arxiv.org/abs/2605.17637)

Report coverage alongside quality. [v2, §4.1](https://arxiv.org/html/2605.17637v2) defines coverage as the fraction of attempts with a valid label. Calculate Usable and Excellent rates over labeled attempts only. Usable includes Excellent.

- Count a build, serving or access failure caused by the submission as Unusable.
- Keep evaluator failures, damaged evidence and unresolved infrastructure timeouts separate. These may remain unscored.

For example, if 90 of 100 attempts receive labels and 72 qualify as Usable, coverage is 90% and the Usable rate is 80%. Human agreement was stronger for usability than for the exact three-way label. The study documents a protocol. An official runnable evaluator and dataset license remain unverified.

## 5. JAMER / JamSet / JamBench: project structure and runtime behavior

The study describes 8,133 verified 2D Godot projects. Researchers manually verified 300 for the benchmark, with the remainder forming JamSet. Tasks cover generation from a theme and completion at several levels of code removal. [paper v1, June 18, 2026](https://arxiv.org/html/2606.19830v1)

Record file integrity, compilation and runtime stability before comparing the Structural Completeness Score with the Behavioral Alignment Score. A project may compile while a signal between two files never reaches its target. Inspect the player node, signals and expected behaviors in `eval_config`. An offline model selects these inputs even though the headless run uses no live model judge. [v2, §§3.3/4.4 and Appendix D.1](https://arxiv.org/html/2606.19830v2)

The scope is Godot project code. Art, sound quality and other engines require separate tests. The abstract and release statement differ on availability. Verify the release location and individual source licenses before assembling a dataset.

## Adjacent dataset worth retaining, not an agent leaderboard

[OSSGameBench's author-hosted MSR paper](https://nimmiw.com/papers/MSR_2026_data_and_tool_track.pdf) identifies 950 game and tool repositories after deduplicating 970 candidates. The linked [Zenodo record 18359123, version v3](https://zenodo.org/records/18359123) was published on January 23, 2026. Each record describes development history. Turning it into a repair task requires a reproducible failure and independent acceptance tests.

### Exact release and inspected artifacts

| Check | Implication for task construction |
| --- | --- |
| Archive version | The four v3 files total about 1 MB and contain scripts and supporting material. The historical [v2 record](https://zenodo.org/records/17553539) lists a separate 65.8 GB archive that was not inspected. |
| Rights | Zenodo lists CC BY 4.0 for the record. Check each upstream repository, asset and discussion separately. |
| Selection | `filter_script.py` selects records with more than ten issues. Verify earlier filters before inferring topic coverage. |
| Traceability | `pr_cross_repo_fix.py` rebuilds links from same-repository closing references. Check links derived only from text patterns. |
| Completeness | Nested queries cap labels, review threads and comments at 10, 20 and 20. The inspected PR commit request does not follow pagination links. |

The inspected [Scripts.zip](https://zenodo.org/records/18359123/files/Scripts.zip?download=1) and [analysis.zip](https://zenodo.org/records/18359123/files/analysis.zip?download=1) have MD5 values `b416d06113d02a7abdccb636508c0c9d` and `8c6155a7603b391ded1991caf69ed6b6` respectively. Consult the [appendix](https://zenodo.org/records/18359123/files/online-appendix.pdf?download=1) for the storage schema.

Verify the issue, pull request and commit chain. Split tasks by repository family and date. Withhold the target fix and later discussion from the agent. Retain tests for the original failure and previously correct behavior. See the [reproducibility matrix and concrete client/checker review](benchmarks.md).

## 6. GameASG-Bench: declare behavioral testability before generation

GameASG-Bench covers 47 browser games in 12 genres, including 32 2D and 15 3D tasks. The agent receives a prompt, gameplay specification and test contract, and submits a single `index.html`. The [September 18, 2026 paper](https://arxiv.org/abs/2609.21293v1) links the [official repository](https://github.com/areal-project/GameASG-Bench). The [release commit `6427cb6`](https://github.com/areal-project/GameASG-Bench/tree/6427cb6517ce11ff350ec45fcae17b67c5aec245) contains all 47 prompts and corresponding L2 suites. [Pinned README](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/README.md)

1. **Set the initial state.** Use `window.__gameTest` to reset, prepare a legal scenario and capture a stable snapshot. Leave the target outcome for the player action to trigger. [Contract](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/task/armor-alley/tdd.md)
2. **Exercise the controls.** The Armor Alley suite combines keyboard and mouse inputs with state observations to test resource changes, input release, pause and terminal states. [checks](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/tests/armor-alley/checks.js) · [Chromium CDP runner](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/scripts/l2/run.js)
3. **Isolate evaluation.** Supply task documents without the tests to `docker_run.sh`. Use `docker_test.sh` to check an existing HTML submission without a model key. Inputs are read-only and reports go to a separate location. [Evaluation orchestration](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/docker_test.sh) · [entrypoint](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/docker_test_entrypoint.sh)

The strict score requires recorded generation success, usable results, all L1 checks passing and applicable checks in both P0 and P1, all passing. P2 is excluded. The denominator `len(results)` includes task directories with missing summaries. Test-only runs contribute individual check results but cannot count as strict successes. The paper reports a best strict score of 26/47. [Report implementation](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/scripts/gen_report.py)

The repository uses [Apache-2.0](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/LICENSE) with separate third-party terms. The [complete pinned release tree](https://api.github.com/repos/areal-project/GameASG-Bench/git/trees/6c9c4e334bd166e924ed430f567ec78cb77feb9a?recursive=1) contains no reference HTML files. For reproduction, record the base image digest, system packages, Chromium and `ws` alongside the agent CLI versions pinned in the [Dockerfile](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/Dockerfile).

## 7. GBQA: keep defect discovery separate from generation and repair

The [April 3, 2026 paper](https://arxiv.org/html/2604.02648v1) measures autonomous defect discovery across 30 environments with 124 human-verified defects. Agents use backend APIs. Report exploration-only results separately from runs that expose specifications or source code. A critic matches reports to annotations to calculate recall. This metric leaves false positives, visual defects and repair success unresolved. [Paper §§3–5](https://arxiv.org/html/2604.02648v1)

The author’s [paper page](https://huggingface.co/papers/2604.02648) links the repository. Its two inspected revisions support different tests.

| Revision | Available evidence | Comparison limit |
| --- | --- | --- |
| [paper-era repository snapshot `ca7e3fb`](https://github.com/camel-ai/GBQA/tree/ca7e3fb652a2e4826d0f14392a9a390522a1f1a7) | One Dark Castle environment with [three annotated bugs](https://github.com/camel-ai/GBQA/blob/ca7e3fb652a2e4826d0f14392a9a390522a1f1a7/hub/dark-castle/bugs/dark-castle.json), agent, prompts and evaluator | The [complete tree](https://api.github.com/repos/camel-ai/GBQA/git/trees/ca7e3fb652a2e4826d0f14392a9a390522a1f1a7?recursive=1) lacks the full 30-game corpus and a license file |
| [later revision `500e5ea`](https://github.com/camel-ai/GBQA/tree/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc) | The [README](https://github.com/camel-ai/GBQA/blob/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc/README.md) describes a hinted diagnosis task scored against a reference patch. The [tree](https://api.github.com/repos/camel-ai/GBQA/git/trees/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc?recursive=1) includes three Dark Castle tasks and a template. | The [key-fragment manifest](https://github.com/camel-ai/GBQA/blob/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc/gbqa/tasks/dark-castle-key-fragment-combine/gbqa.yaml) specifies a medium hint and a separate upstream release. Correct localization does not verify a repair |

The later revision includes an [Apache-2.0 LICENSE](https://github.com/camel-ai/GBQA/blob/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc/LICENSE). Check separately acquired assets and software independently. Before comparing recall, match the environment list, annotations, task revision and evaluation configuration to the paper.
