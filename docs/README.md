# GameMap Docs

[中文](zh/README.md) · [Documentation site](https://openenvision.github.io/GameMap/docs/)

Choose a topic below. For a runnable example, start with the [pathfinding experiment](evaluation/playing-policies.md) or download the [Three.js project](guides/practical-guide.md).

## Folders

| Topic | Scope | First guide |
| --- | --- | --- |
| Evaluation methods | Experimental controls, paired statistics, replication and player studies. | [Experiment design](guides/reading-guide.md) |
| Game AI systems | Navigation, NPC decisions, policy learning and generated environments. | [NPC decision-making](ecosystem/decision-making.md) |
| Prototyping and testing | Core loops, movement, cameras, narrative, interface design and playtests. | [Core loops and economies](guides/game-design.md) |
| Production engineering | Engine integration, inference latency, multiplayer state and release criteria. | [Production workflow](production/overview.md) |
| Art and asset pipelines | Sprites, meshes, materials, character animation and visual verification. | [2D sprites and tile seams](assets/sprite-pipeline.md) |
| Skills & practice | Level design methods, playtest reports and review templates. | [Level design skill](skills/level-design/SKILL.md) |
| About GameMap | What GameMap covers and how the collections are organized. | [Project overview](../README.md) |

## Pages

### Evaluation methods

#### Study design and evaluation

- [Experiment design](guides/reading-guide.md) — Define the test conditions, identify comparable baselines and trace a result to its source.
- [Policy comparison](evaluation/playing-policies.md) — Compare greedy movement with breadth-first search on five maps under two move limits.
- [Development agent evaluation](evaluation/development-evaluation.md) — Specify acceptance tests for a repair, check existing behavior and select a suitable evaluation protocol.

#### Inference and replication

- [Paired comparisons](evaluation/statistics.md) — Compute an exact paired test on eight tasks and see why weighting by game changes the estimated effect.
- [Benchmark reproduction](evaluation/benchmarks.md) — Score two agents on matched tasks and check how retries, time limits and judging rules affect the comparison.
- [Player experience research](evaluation/player-experience.md) — Test whether an AI hint improves wayfinding while preserving the player’s sense of autonomy.

### Game AI systems

#### Behaviour and navigation

- [NPC decision-making](ecosystem/decision-making.md) — Use action conditions to compare utility scoring, behavior trees and planning for an NPC.
- [Pathfinding and local avoidance](ecosystem/navigation.md) — Compare 2D grid paths, 3D navigation meshes and local collision avoidance at a narrow passage.
- [Runtime NPC behavior](ecosystem/runtime-npcs.md) — Close a bridge while an NPC prepares a reply and check whether outdated directions reach the player.

#### Training and adaptation

- [Learning and generalization](ecosystem/learning-agents.md) — Compare learning from demonstrations, rewards and self-play on unseen levels and opponents.
- [Dynamic difficulty](ecosystem/adaptation.md) — Estimate jump success from recent attempts and test whether adaptive assistance transfers to a new room.
- [World models](ecosystem/world-models.md) — Return to the same room with and without collecting a key to test a world model’s memory.

#### Generation and integration

- [Procedural level generation](ecosystem/level-generators.md) — Enumerate wall openings to see how a second route changes the distribution of shortest paths.
- [2D and 3D scene generation](ecosystem/2d-3d-development.md) — Trace a generated reward room from the layout to a playtest that checks whether characters can enter.
- [Agents, skills and MCP](ecosystem/agents.md) — Use a locked door to separate the effects of the coding model, agent software, skills and engine interface.

### Prototyping and testing

#### Mechanics and space

- [Core loops and economies](guides/game-design.md) — Balance a courier game by modelling route choice, income per second and time to the first upgrade.
- [2D platform movement](guides/movement-2d.md) — Derive jump parameters from height and timing, then measure the landing margin at three physics rates.
- [3D camera design](guides/camera-3d.md) — Predict the screen height of a landmark and isolate lost visibility caused by framing, characters or camera collision.
- [Level design and playtesting](guides/level-design.md) — Build a graybox relay station and record which exit new players choose before receiving a hint.

#### Interaction and storytelling

- [Branching quests and AI dialogue](guides/narrative.md) — Keep two endings mutually exclusive and check generated dialogue against each character’s knowledge.
- [UI, audio and accessibility](guides/feedback.md) — Trace a switch interaction across the HUD, spatial audio and alternative controls, then test comprehension.

#### Build and test

- [Engine comparison](ecosystem/engines.md) — Compare input timing, collisions and rendered frames as a character approaches a platform edge in different engines.
- [Three.js rule testing](guides/practical-guide.md) — Add a fourth fuse to a Three.js room and replay the same route to test the exit rule.
- [Save states and replays](evaluation/gameplay-state.md) — Interrupt a quest reward and reload the save to check inventory, coins and gate state for inconsistencies.
- [Browser game case studies](guides/browser-game-case-study.md) — Compare browser play with project history to trace a mechanic or explain a bug in three games.

### Production engineering

#### Production planning

- [Production workflow](production/overview.md) — Plan a production study around replacing a door model while preserving the switch that opens it.
- [Tool selection](production/tools.md) — Trace a jittery sprite through source art, export metadata and playback to identify which tool needs adjustment.
- [Task specifications](production/work-orders.md) — Specify what an agent may change, what it must preserve and how to verify Unity and Godot builds.

#### Engine and runtime

- [Engine edit verification](production/engine-operations.md) — Compare manual and agent edits to find why an NPC still stops at a widened doorway.
- [Engine commands and logs](production/native-operations.md) — Use engine commands and logs to verify when imports, builds and input events actually take effect.
- [Runtime AI inference](production/inference.md) — Set decision deadlines for 2D and 3D agents, then test late results, fallback behavior and frame times.
- [Multiplayer AI and synchronization](production/multiplayer.md) — Test authority, state convergence and replay consistency when players and AI compete for the same object.

#### Profiling and delivery

- [Performance diagnostics](production/debugging.md) — Repeat scene transitions and compare frame times and memory use to isolate the cause of a stutter.
- [Release readiness](production/release-readiness.md) — Test a packaged build from a clean install through updates and recovery, then document the release decision.
- [Studio case studies](production/studio-case-studies.md) — Examine how studios measured production costs, rendering budgets and iteration time in projects such as Fortnite.

### Art and asset pipelines

#### Art production

- [2D sprites and tile seams](assets/sprite-pipeline.md) — Turn AI-generated poses into a sprite atlas, check frame timing and pivots, and distinguish tile seams from texture bleeding.
- [Texture generation](assets/generative-tools.md) — Compare texture workflows on a tiled stone floor using visible seams and cleanup time.
- [3D meshes and PBR materials](assets/mesh-materials.md) — Check mesh scale, UVs, material channels and LOD transitions on a hinged chest in glTF.
- [Animation retargeting](assets/character-motion.md) — Inspect skinning, retarget a walk cycle and measure foot sliding and loop discontinuities.

#### Selection and import

- [Asset selection](assets/selection.md) — Compare selection methods on the same set of chest models and count how often they choose one that opens.
- [Asset delivery](assets/generation-delivery.md) — Track each generation request and run a Python check for missing model files or texture maps before import.
- [Asset validation](assets/validation.md) — Verify scale, pivots, animation and collision after importing a model into the game that will use it.

#### Visual quality and rights

- [Frame capture and analysis](assets/visual-evidence.md) — Verify the camera, frame and simulation state behind a screenshot before using it to evaluate an agent.
- [Visual regression testing](assets/visual-feedback.md) — Use footage of a floating enemy to measure frame selection, fault diagnosis and repair success separately.
- [API terms and distribution](assets/api-terms.md) — Check which service terms and licenses apply when sharing generated assets in games, videos or datasets.

### Skills & practice

- [Level design skill](skills/level-design/SKILL.md) — Choose the relevant level design references and connect a design brief to playtest observations and revisions.
- [Attribution and license](skills/level-design/LICENSE.md) — Check attribution and sharing requirements for the adapted level design materials and identify third-party exceptions.

### About GameMap

- [Project overview](../README.md) — Find the right GameMap collection for a project and see how to cite its records.

## Generated pages

Do not edit these files by hand. They are rendered from structured data by the generators in `website/content/generators.config.json`; run `node scripts/build/generate.mjs` after changing the data.

- `reference/catalog.md`, from `data/segments/*.json`
- `reference/testing-library.md` and `reference/logo-sources.md`, from the catalog modules in `website/src/data/`
- `tutorials-and-demos.md`, `coding-agent-game-code.md`, and `cadle-repositories.md`, short notices pointing to Game examples or Repository research

## Writing conventions

- **Placement.** Put a page in the folder that matches its navigation group, and add it to `website/docs.config.json`. List pages used only for direct attribution and source links in `website/content/linked-documents.json` to keep them out of the guide index and search.
- **File names.** Use short, lowercase, hyphenated nouns for the topic, without type suffixes such as `-notes` or `-contracts`. The file path is the public URL. When you move or rename a page, add redirects for `/docs/<old>/`, `/docs/zh/<old>/`, `/zh/docs/<old>/`, and `/zh/docs/zh/<old>/` to `website/content/document-redirects.json`.
- **Title.** Write one H1 in sentence case: capitalize the first word and proper names only. Name the topic; do not add words such as "notes", "research", or "GameMap".
- **Opening paragraph.** Say what the page helps the reader decide or do. Keep review dates, counts, and internal identifiers out of it. Pages under `project/` are maintenance records and may open with a status or verdict after that sentence.
- **Headings.** Use sentence case, and number headings only when the order matters. Keep existing headings stable: other pages and the catalog data link to their anchors.
- **Links.** Link to other pages with relative `.md` paths so the links work both on GitHub and on the website. Link claims to primary sources.
- **Translations.** Every page needs a counterpart at the same path under `zh/` with the same sections, lists, tables, code, and links. Run `npm run check:docs`. After reviewing both versions, update the pair's hashes in `website/content/i18n/docs.zh.sources.json`.
