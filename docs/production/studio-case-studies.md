# Game studio case studies for production decisions

Choose a case that faced the same constraint as your project. Look for the decision the team made, the result it measured and the cost it accepted. Use those details to design a local test.

[Ubisoft Montréal’s account of Rainbow Six Siege](https://montreal.ubisoft.com/en/value-stream-mapping-applied-to-video-game-production-the-rainbow-six-siege-case/) describes how the team reinvested time saved on elite skins in quality while keeping a three-month schedule. A comparison of release dates alone would miss that benefit.

For a faster asset exporter, measure from the artist’s last edit to the first usable asset in a reopened scene. Separate export time, queue time and repair time. If export takes five minutes less and repair takes five minutes more, delivery time is unchanged. Check whether the revision reduced defects or allowed another creative pass before deciding to adopt it.

## Find a production lesson

Pick one row and compare the linked cases against the check in the last column. Each check is a suggested test for your project.

| Decision | Studio examples | Check in your project |
| --- | --- | --- |
| World edits | [Dead Cells room assembly](#dead-cells-generation-must-preserve-the-authored-experience) · [Far Cry 5 procedural feedback](#far-cry-5-stale-previews-and-excessive-automation-can-invalidate-feedback) · [Spider-Man encounter preservation](#marvels-spider-man-preserve-and-revalidate-authored-encounters-after-world-edits) · [Ghost of Tsushima biome effects and direction cues](#ghost-of-tsushima-biome-changes-must-propagate-into-environmental-effects) · [Phantom Liberty blockouts](#cyberpunk-2077-phantom-liberty-blockouts-preserve-constraints-not-frozen-layouts) · [Tears of the Kingdom construction](#tears-of-the-kingdom-make-construction-rules-readable-without-prescribing-one-solution) · [Siege destructible surfaces](#rainbow-six-siege-author-destruction-as-a-gameplay-surface-with-material-rules) | Replay the original route and inspect an untouched area for unintended changes. |
| Playable builds | [Uncharted early playable iteration](#uncharted-drakes-fortune-early-playable-iteration) · [Editor revision integrity](#editor-revision-integrity-and-team-iteration) · [Destiny 2 asset pipeline](#destiny-2-asset-pipeline-scalability) · [Remedy Northlight composition](#remedy-northlight-an-edit-can-succeed-without-changing-the-composed-world) · [Rainbow Six Siege handoffs](#rainbow-six-siege-map-handoffs-before-optimizing-production) · [Runeterra build gates](#legends-of-runeterra-separate-iteration-success-from-merge-readiness) | Trace one edit through save, preview and packaging. Time queues and repairs. |
| Streaming | [Horizon activation and streaming](#horizon-asset-activation-and-streaming) · [Cyberpunk acoustic graph](#cyberpunk-2077-streamed-data-must-become-a-usable-graph-not-merely-resident-bytes) | Identify the first frame in which a loaded area supports the intended query. |
| Rendering budget | [Fortnite Nanite conditioning](#fortnite-nanite-asset-conditioning) · [Fortnite shadow budgets](#fortnite-shadow-budgeting-and-failure-cases) · [Fortnite lighting and readability](#fortnite-lighting-budget-and-gameplay-readability) · [Ghost of Tsushima lighting](#ghost-of-tsushima-lighting-approximation-costs) · [PSO precaching limits](#pso-precaching-production-limits) | Compare GPU cost, first-use stalls and visibility along the same camera path. |
| Characters and movement | [Horizon Forbidden West machine development](#horizon-forbidden-west-carry-player-opportunities-from-creature-brief-to-in-game-asset) · [Learned Motion Matching](#learned-motion-matching-integration-limits) · [Spider-Man character exports](#marvels-spider-man-engine-validation-and-crowd-budgets) · [Uncharted 4 climbing](#uncharted-4-preserve-feedback-and-authoring-control-across-climbing-contacts) · [Horizon traversal](#horizon-zero-dawn-contact-timing-spatial-correction-and-traversal-authoring-are-separate-problems) | Check contact timing, responsiveness and deformation in a crowd. |
| Narrative changes | [The Division 2 place histories](#the-division-2-author-layered-histories-for-discoverable-places) · [Horizon quest graphs](#horizon-quest-graph-successes-and-rollback-limit) · [Hitman optional approach guidance](#hitman-expose-a-viable-approach-without-requiring-its-guide) · [Mass Effect 2 localization](#mass-effect-2-carry-revision-and-branch-context-through-localization) · [Horizon Remastered conversations](#horizon-zero-dawn-remastered-new-dialogue-motion-invalidates-old-camera-assumptions) | Replay a branch in each locale. Review wording, timing and framing. |
| Accessible feedback | [Forza Motorsport accessibility](#forza-motorsport-co-develop-alternative-feedback-without-removing-player-decisions) · [Far Cry New Dawn accessibility](#far-cry-new-dawn-accessibility-scope-must-include-dependency-maturity-and-testing-time) | Observe whether players learn the alternate cue and can act on it. |
| Test coverage | [League automated-test reliability](#league-automated-testing-reliability) · [League replay determinism](#league-replay-determinism-engineering) · [EA AutoPlayers](#ea-autoplayers-learned-locomotion-inside-controlled-test-scenarios) · [EA SUPERNOVA selection](#ea-supernova-test-selection-has-its-own-cost-and-error-model) · [VALORANT platform load](#valorant-specify-the-workload-behind-a-concurrency-claim) | List omitted tests, simulated components and invalid runs alongside the pass rate. |
| Network feedback | [VALORANT prediction and feedback](#valorant-separate-predicted-views-from-authoritative-results-and-visible-feedback) | Align client prediction, server decisions and the feedback visible to players. |
| Audio priority | [Prototype 2 contextual mix](#prototype-2-consistent-source-assets-still-need-contextual-mix-acceptance) · [Overwatch listener-dependent priority](#overwatch-sound-priority-depends-on-the-listeners-gameplay-situation) | Check whether players hear the intended cue when several sounds overlap. |
| Crash diagnosis | [Bungie distributed crash evidence](#destiny-a-local-symptom-can-require-a-distributed-evidence-set) · [Valve dump provenance](#valve-retain-the-build-artifacts-that-make-a-dump-interpretable) | Match reports to the exact build and symbols before tracing a fault to source. |
| Encounter design | [F.E.A.R. planning and execution](#fear-inspect-the-information-and-constraints-behind-a-characters-plan) · [God of War close-camera combat](#god-of-war-keep-a-readable-mental-map-during-close-camera-combat) · [Left 4 Dead pacing](#left-4-dead-expose-pacing-state-without-treating-it-as-measured-player-emotion) · [Valve playtesting methods](#valve-playtesting-select-evidence-for-the-experience-question-being-asked) | Compare the planned sequence, actual events and player accounts of the encounter. |

Use the [work order](work-orders.md#common-execution-contract) to specify the change and the [evidence checklist](#recommended-evidence-envelope-for-proposed-recipes) to record its effect. The [sample projects](work-orders.md#complete-sample-integration-examples) provide source code and examples of existing tests. The studio accounts describe historical results. The proposed tests below have yet to be run.

## Fortnite Nanite asset conditioning

Source: [Fortnite Nanite asset conditioning](https://www.unrealengine.com/tech-blog/bringing-nanite-to-fortnite-battle-royale-in-chapter-4)
Context: 2023-01-26; UE5.1 Fortnite Chapter 4

**Published evidence.** Epic found opaque geometric foliage faster than masked cards for this content. Wind was baked from Houdini Vellum into textures indexed by branch UV data. Preserve Area addressed disappearing distant canopy; it was intended only for affected foliage. World Position Offset bounds could cause disappearing geometry or excessive culling conservatism.

**Suggested agent task.** Build a foliage conditioning comparison with fixed camera paths, near/far canopy coverage, animated bounds, base-pass and shadow timings. Compare cards and geometry on target hardware. Record source mesh, UV encoding and wind bake revision. Treat the historical optimization as a hypothesis, not a universal rule.

## Fortnite shadow budgeting and failure cases

Source: [Fortnite shadow budgeting and failure cases](https://www.unrealengine.com/tech-blog/virtual-shadow-maps-in-fortnite-battle-royale-chapter-4?lang=en-US)
Context: 2023-01-26; UE5.1 Fortnite Chapter 4

**Published evidence.** Moving sun and animated foliage undermined shadow caching. Throttled invalidation introduced page artifacts; near-camera trees were expensive. Epic budgeted uncached sun shadows and used a diagnostic console variable to identify non-Nanite page-area offenders. Shadow proxy benefits were mainly close-range, not a blanket distant-LOD saving.

**Suggested agent task.** Use traversal scenarios that look upward inside dense trees, change time of day and cross indoor/outdoor lighting. Capture page invalidation, GPU timings and flicker artifacts. Compare cold and stable views. Keep any resolution or cache-policy change reversible and evaluate art direction with the performance delta.

## Fortnite lighting budget and gameplay readability

Source: [Fortnite lighting budget and gameplay readability](https://www.unrealengine.com/tech-blog/lumen-brings-real-time-global-illumination-to-fortnite-battle-royale-chapter-4?lang=en-US)
Context: 2023-01-26; UE5.1 with explicitly identified later fix

**Published evidence.** For its console 60-fps target, Fortnite allocated about four milliseconds to GI and reflections and selected software tracing. Foliage occlusion, water streaking, exposure swings and dark interiors required fixes or art controls. One last-minute water fix was explicitly absent from the public UE5.1 release.

**Suggested agent task.** Record internal resolution separately from display resolution. Evaluate a lighting change across moving-camera water, dense foliage and interior transitions; measure readability and temporal stability alongside GPU cost. Tag engine fork/revision so a shipped-game result does not imply the same feature exists in a nominal public release.

## PSO precaching production limits

Source: [PSO precaching production limits](https://www.unrealengine.com/tech-blog/game-engines-and-shader-stuttering-unreal-engines-solution-to-the-problem)
Context: 2025-02-04; historical UE5.2 introduction and UE5.5 limitations

**Published evidence.** Bundled caches depend on discovered content permutations and can miss dynamic material changes. Load-time precaching narrows the combinations, but driver caches make later runs materially different. The article identifies global graphics shaders as a UE5.5 gap and mobile precache timeouts as another first-use hitch risk.

**Suggested agent task.** Create separately labeled cold-driver-cache and warm-cache performance runs. Exercise skins, material swaps, quality presets and newly streamed objects. Record GPU, driver, RHI, shader content revision, cache state and loading completion. Do not erase user caches as part of an unapproved diagnostic; use an isolated test profile.

## Editor revision integrity and team iteration

Source: [Editor revision integrity and team iteration](https://cdn2.unrealengine.com/workflow-on-fortnite-whitepaper-final-181633758.pdf)
Context: historical Epic whitepaper; exact publication date not established

**Published evidence.** Epic describes mismatched binary modules producing crashes and memory corruption, and old editors discarding unknown serialized properties. Its solution stamps editor build changelists into assets and rejects newer-created assets in older editors. UGS exposes build results and human feedback, replacing a slow promotion bottleneck.

**Suggested agent task.** Before an agent opens or resaves a project, compare editor build identity, modules, plugin revisions and asset provenance. Keep a disposable workspace and write a manifest. Run reopen checks with the intended consuming build. A green compile badge must remain separate from an asset integrity or gameplay acceptance result.

## Destiny 2 asset pipeline scalability

Source: [Destiny 2 asset pipeline scalability](https://media.gdcvault.com/gdc2018/presentations/Moro_Brandon_Bungies_Asset_Pipeline.pdf)
Context: Brandon Moro, Bungie; GDC2018 slides

**Published evidence.** Bungie replaced a highly connected task graph with smaller per-asset graphs, explicit dependencies, asset-level caching and load-time references. Reports explain cache reuse and invalidation causes. Local iteration could deliberately accept stale ambient occlusion or missing audio, demonstrating that preview freshness differs from complete production output.

**Suggested agent task.** Model preview and release-ready builds as different contracts. Store dependency closure, input hashes, cache hit/miss reasons and stale exceptions per asset. Profile graph traversal and packaging separately from transform execution. Reject preview-only relaxed dependencies in release validation; never label cache reuse as a newly executed transform.

## Horizon asset activation and streaming

Source: [Horizon asset activation and streaming](https://d3d3g8mu99pzk9.cloudfront.net/AstridHuntjens/Streaming%20the%20world%20of%20Horizon%20Zero%20Dawn.pdf)
Context: studio-linked talk; listing dated 2023-03-21; Horizon Zero Dawn system

**Published evidence.** Decima separates deserialization, link resolution, initialization and world activation. Content graphs use streaming links to partition dependencies; initialization respects dependency order. Files are reference-counted and shared objects are loaded once. The system moved beyond corridor loading and avoided packing during iteration.

**Suggested agent task.** Expose loaded, initialized and activated as distinct readiness states. Stress streaming with fast travel, reversals and overlapping dependencies; monitor resident bytes and delayed activation. Check that unloading one consumer does not invalidate shared content still used elsewhere. This is a proposed cross-engine test, not a public Decima API binding.

## Horizon quest graph successes and rollback limit

Source: [Horizon quest graph successes and rollback limit](https://www.guerrilla-games.com/media/News/Files/GDC2017_Szczepanski_BuildingNonLinearNarrativesInHorizonZeroDawn.pdf)
Context: Leszek Szczepanski, Guerrilla; GDC2017 slides

**Published evidence.** Quest steps form a cause-and-effect graph with a finite verb vocabulary. Completion opens or closes graph regions, enabling nonlinear paths and repeated-pattern generation. The talk identifies a failure: the story metaphor did not support reversing previously completed events; its verb vocabulary also needed expansion.

**Suggested agent task.** Generate quest tests from typed verbs and reachability, then cover save/reload, abandonment, failure, repeated events and rollback. Keep narrative quality assessment separate from state-machine validity. Report unsupported verbs and irreversible transitions before authoring. This recipe needs a project-specific quest-state adapter.

## Learned Motion Matching integration limits

Source: [Learned Motion Matching integration limits](https://www.ubisoft.com/en-us/studio/laforge/news/6xXL85Q3bF2vEj76xmnmIu/introducing-learned-motion-matching)
Context: Ubisoft La Forge; 2020-07-30 research explanation

**Published evidence.** Motion matching selects from supplied motion, so separate walking and drinking examples do not create walking-while-drinking. Feature and motion databases consume increasing memory. Learned Motion Matching targets replacement of lookup machinery; transition blending, foot locking and IK remain relevant integration steps.

**Suggested agent task.** Build a behavior-coverage matrix before choosing or generating motion. Measure trajectory error, foot sliding, hand contacts, transition discontinuity, memory and runtime cost. Include held-out behavior combinations and mark absent training coverage explicitly. A research demonstration does not prove an accessible production SDK or successful engine integration.

## League automated testing reliability

Source: [League automated testing reliability](https://www.riotgames.com/en/news/automated-testing-league-legends)
Context: Jim Merrill, Riot; 2016-02-26 historical BVS system

**Published evidence.** Riot separated executor, game driver and test scripts, using RPC commands and state queries. Conditional waits replaced sleeps. Tests passed a staging period before blocking builds; deployment-blocking smoke checks were distinct from functional coverage. The reported system complemented manual testing rather than eliminating it.

**Suggested agent task.** Expose explicit observations and predicates instead of arbitrary delays. Separate infrastructure failure, assertion failure, timeout and flaky-test quarantine. Preserve the same scenario locally and in CI, with driver-specific setup. Avoid promoting newly generated tests to build blockers until repeated reliability evidence supports that policy.

### Decide whether a test should block a build

In [Jim Merrill's 2016 account for Riot](https://www.riotgames.com/en/news/automated-testing-league-legends), new tests had to demonstrate stability in staging for at least a week. A quiet week could also describe a test that never detects a broken game. The following experiment adds an explicit sensitivity check. Its counts are illustrative.

Use two builds that differ only in whether a successful pickup credits the inventory. Pair the same initial states and input sequences across the two builds. Randomize which runs first. Check the expected inventory change independently of the test driver. Give both the same timeout and preserve the first failure before any retry.

| Known behavior | Alarm | No alarm | No verdict |
| --- | --- | --- | --- |
| Correct pickup | 1 | 18 | 1 |
| Missing inventory credit | 16 | 2 | 2 |

The test raised an alarm on 16 of 20 injected faults. Among the 18 faulty runs with a verdict, it missed two. It also raised one false alarm in 19 completed runs on the correct build. Report the three missing verdicts separately and inspect whether a common driver fault affected both builds. Treating every timeout as a detected bug would inflate sensitivity.

Compare the old and new tests on the same pairs. Investigate cases where only one detects the defect. A reliable inventory check can still miss duplicate rewards after reconnect. Add a separate [multiplayer replay case](multiplayer.md) before extending its scope.

## League replay determinism engineering

Source: [League replay determinism engineering](https://www.riotgames.com/en/news/determinism-league-legends-implementation)
Context: Riot engineering; 2017-06-20 historical server system

**Published evidence.** Riot targeted gameplay-essential state rather than all memory. It recorded frame inputs and variable delta times, unified clocks and gameplay PRNG use, and isolated network state. Pointer-based ordering and uninitialized values caused divergences. A seed alone was insufficient. The reported server kept gameplay updates effectively single-threaded: delayed workers blocked the main thread deterministically, and game data were preloaded to avoid I/O races.

**Suggested agent task.** Define the state projection and tolerance before calling a run reproducible. Record input order, initial configuration, clock deltas, RNG state, content/build identity and asynchronous completion policy. Compare per-frame hashes and locate the first divergence. Scope claims to tested platforms and builds; visual similarity is not deterministic replay.

## Dead Cells: generation must preserve the authored experience

**Primary source and scope.** Sébastien Benard’s firsthand [The Level Design of Dead Cells](https://deepnight.net/tutorial/the-level-design-of-dead-cells-a-hybrid-approach/) displays **2020-02-15** and republishes an earlier post whose link now redirects. Treat this as a republication date, not a game-build date. His [biography](https://deepnight.net/about/) confirms his Motion Twin lead developer/game-designer role.

**Published account.** Benard reports insufficient capacity for full handcrafting, while a procedural prototype refreshed combat but produced incoherent levels. The hybrid retained fixed world progression, biome-specific handmade rooms and authored graphs specifying paths and special rooms. Candidate rooms had to satisfy graph interfaces and purpose; monster placement added quantity and compatibility constraints. A **2022-09-06 author reply** says the brute-force approach changed because of Switch-port difficulties. It does not specify the revised implementation or release version; do not label it verified Wave Function Collapse.

**Suggested procedure.** Separate visual variety from preservation of design intent. Before assembling rooms, record required progression, room purpose, traversal affordances and encounter constraints. A useful proposed acceptance packet would contain the graph, chosen room IDs, collision/traversal checks and a playable trace with representative views. Evaluate the intended rhythm and biome identity independently of graph validity: a connected map can still be badly paced. Add a contradiction/unsatisfied-room outcome rather than concealing repeated random attempts behind a successful final image.

**Limits.** This is retrospective developer evidence, not a controlled comparison or verified current implementation. An available integration and any AI-creator benefit would need independent evidence.

## Far Cry 5: stale previews and excessive automation can invalidate feedback

**Primary source and scope.** Étienne Carrier, Ubisoft, [Procedural World Generation of Far Cry 5, GDC 2018](https://www.gdcvault.com/play/1025557/Procedural-World-Generation-of-Far), with [145-page primary slide PDF](https://media.gdcvault.com/gdc2018/presentations/ProceduralWorldGeneration.pdf). The event listing establishes **GDC 2018**, not an exact talk day. Findings concern the historical Far Cry 5 pipeline, not a public Houdini/Dunia release. The [SideFX-hosted presentation page](https://www.sidefx.com/community/far-cry-5/) is dated **2018-06-05**.

**Published account, PDF pages 139–143, with nightly rebuilding described on [pages 10–11](https://media.gdcvault.com/gdc2018/presentations/ProceduralWorldGeneration.pdf#page=10).** Gradient biome painting was supported technically but overlapping colors were difficult to debug, and acceptable results did not require gradients. Separately cached terrain data saved some processing but required artists to rebake after terraforming. Missed refreshes made local results differ from the correctly rebuilt nightly world; the team moved terrain-data generation inside consuming tools. Carrier also reports that the art direction’s dense forests obstructed AI and large-animal navigation. The production compromise bounded density by gameplay needs. Artists preferred manually shaping riverbeds despite an available automatic carving feature.

**Supporting design boundary.** Ubisoft’s [2018-03-26 interview with associate level-design directors Alain Greco and Andrejs Verlis](https://news.ubisoft.com/en-us/article/16TjVZmAtD85EWcvHtxHXL/far-cry-5-creating-curiosity-in-a-familiar-world) distinguishes procedural placement of natural assets from the largely handcrafted map. Navigation, player progression and landscape-led wayfinding remained deliberate design concerns.

**Suggested procedure.** Feedback should identify the dependency generation that produced the viewed scene. A proposed regression fixture changes terrain after caching, compares a local preview with a clean rebuild, and verifies that downstream masks, placement and navigation use the intended revision. Preserve before/after views alongside input hashes and rebuild status; do not interpret a visually appealing stale preview as evidence about the final build. Pair density/style judgments with agent-size-specific navigation and route-readability checks. Review artist overrides as desired controls, not automatically as defects to eliminate. Any automation tradeoff should include user-visible complexity and reproducibility, not only transform runtime.

**Limits.** These are explicit production anecdotes without controlled effect sizes. The reviewed materials do not supply the internal tools, a reproducible benchmark or current engine compatibility. Their lessons motivate proposed checks; they do not demonstrate visual-agent or harness improvements.


Reviewed slide-file SHA-256: `6ef919fd07383a56038502a39fb9f73c2c8c7c606da4685958dadac113804c93`. This identifies the inspected document, not an engine build or reproduced workflow.


## EA AutoPlayers: learned locomotion inside controlled test scenarios

**Primary source and scope.** EA/SEED's [CoG 2023 publication page](https://www.ea.com/seed/news/cog23-challenges-deploying-rl-agents-game-testing) identifies a production-integration experiment in Battlefield 2042 and Dead Space (2023). The [paper, arXiv v1 dated 2023-07-19](https://arxiv.org/html/2307.11105v1), describes historical internal systems, not a downloadable GameMap adapter. Checked 2026-10-19.

**Published engineering observations, §§II–V, VII.** Existing scripted AutoPlayers retained test objectives while learned controllers handled helicopter and zero-gravity locomotion. Exported ONNX models were packaged with game data; deployed inference reused training's observation-collection code. Structured state avoided per-agent rendering cost and sensitivity to graphical changes. The authors distinguish prototype, stripped test-range and production environments, explicitly warning that removing visual content changes image-based observations. Accelerating simulation caused parked helicopters to fall through the ground in their experiment. They recommend a stable game revision, continued testing of the training setup as production changes, and retaining scripted control where it already works. These are integration lessons, not a controlled estimate of improved bug yield, coverage or player enjoyment.

**Release and transfer boundary.** The inspected paper and EA publication page do not establish a public release of the in-house trainer, AutoPlayers integration, game projects or trained models. An ONNX output format is not sufficient to reproduce their observation schema, game-side controls or proprietary runtime. No current installation or asset/model entitlement was verified.

**Comparison template.** Compare a scripted baseline with replacement of one explicitly identified controller, keeping scenario objectives and failure oracles fixed. Record game revision, observation/action schema, model identity, timestep and test-range/production differences. Retain structured transitions alongside visual evidence when inspecting generated scenes. Before using stripped assets or faster simulation to reduce evaluation cost, verify the intended visual and collision observations separately; count invalid simulations and retraining costs rather than silently dropping them. Keep route completion, explored behavior, triaged defects and designer/player judgments as separate outcomes. This proposed test design has not been implemented or evaluated.

## Marvel’s Spider-Man: preserve and revalidate authored encounters after world edits

**Primary evidence and scope.** David Santiago’s [SIGGRAPH 2019 paper](https://history.siggraph.org/wp-content/uploads/2022/09/2019-Talks-Santiago_Procedural-System-Assisted-Authoring.pdf) describes Insomniac’s historical PS4 production pipeline. Read §§1–3, especially the second page’s repair and diagnostic workflow.

**Published account.** Street/alley curves and building primitives supplied an initial procedural city; artists subsequently refined it. Encounter placement consumed ground/building geometry, road data, exclusion volumes and occupied locations, applying density, clearance and orientation constraints. An arrest example required at least 150 metres between placements and more than nine metres from crosswalks. City changes could invalidate already-polished encounters. A tagging mechanism distinguished adjusted content: reprocessing could preserve it when critical requirements still held, remove an unusable placement, or flag a repairable one. Inspection outputs included debug-camera coordinates, colored volumes and spatial annotations. Validation could adjust, flag or remove invalid assets and gameplay markup.

**Suggested procedure.** Make regeneration a reviewable change set. A proposed fixture would edit a street or rooftop beside a manually adjusted encounter, then retain the previous artifact, new input revision, preservation decision and reasons. Test clearance and route validity after the edit, and capture a camera view at every flagged location. Require project-specific approval before destructive cleanup; record unresolved placements rather than reporting the remaining valid ones as complete success.

**Limits.** This is an author report, not a downloadable pipeline or measured agent benchmark. The paper does not establish lossless preservation, universally valid placement distances, or autonomous artistic judgment. Its use of “AI” for placement improvements is not evidence of LLM or generative-agent involvement.

## Ghost of Tsushima: biome changes must propagate into environmental effects

**Primary evidence and scope.** Environment Art Lead Joanna Wang’s [July 2020 account](https://blog.playstation.com/2020/07/09/crafting-the-world-of-tsushima/) and Lead VFX Artist Matt Vainio’s [January 2021 breakdown](https://blog.playstation.com/2021/01/12/how-stunning-visual-effects-bring-ghost-of-tsushima-to-life/) describe the original game’s production. They address artistic control and the maintenance cost of a changing world.

**Published account.** Wang describes intentionally restricting foliage variety within biomes and using procedural tools to accommodate later type/density changes. Vainio reports that attaching falling-leaf effects to dense tree instances was too expensive; short activation distances could leave falling leaves unseen while players rode past. Growing separate emitters from masks introduced gaps, while local rule fixes could damage other forests. The replacement sampled a runtime biome map, combined with terrain/material/wind inputs, through a camera-following ambience system. Some effects retained the growth workflow. In both approaches, environmental edits could carry their effects with them rather than requiring wholesale manual replacement.

**Suggested procedure.** Treat a biome edit as a cross-system dependency change. A proposed review would move a forest boundary, regenerate or refresh affected outputs, and inspect both the edited area and untouched reference regions. Include mounted traversal and distant views, recording gaps, biome mismatch and particle cost alongside still images. Keep artistic distribution controls and explicit exceptions; a successful local repair should not silently pass as a world-wide regression check.

**Limits.** The articles provide first-hand failure/recovery narratives, not an open tool implementation or controlled productivity result. The VFX page now displays an additional May 2026 date; no revision history establishes which passages changed. Preserve the original-game context rather than treating it as a current-engine specification.

### Turn an established art motif into a requested direction cue

In the [official May 2020 Q&A](https://blog.playstation.com/2020/05/29/ghost-of-tsushima-your-questions-answered/), Jason Connell says wind and movement were early art-direction goals. A couple of years into production, the team tried making that established wind indicate destinations, then refined it and extended its use to optional collectible searches. Connell's judgment that the idea worked is qualitative, without a reported study. Wang's [environment-art account](https://blog.playstation.com/2020/07/09/crafting-the-world-of-tsushima/) describes player-summoned gusts expressed through foliage, cloth and particles. The production lesson is to reuse a recognizable environmental vocabulary for a player-requested cue, while retaining its atmospheric role.

**Proposed review template.** Start with one reachable destination and define ambient behavior, the player's request and intended directional meaning. Check whether visible carriers agree after a target change and remain legible in sparse and dense environments. Observe noticing the cue, interpreting direction and finding a traversable route separately. Retain the view, target, request time and route; ask what unfamiliar players believed the cue meant. This template has not been run.

The articles were originally published before the original game's launch, but display later dates too: May 29/June 10 and July 9/August 6, 2020. Passage-level revisions are unknown. They establish neither measured comprehension or accessibility gains nor pathfinding/obstacle-handling logic. Collectible assistance does not establish coverage of every item; a direction cue does not by itself identify a traversable route.

## Cyberpunk 2077: Phantom Liberty: blockouts preserve constraints, not frozen layouts

**Primary evidence and scope.** CD PROJEKT RED’s October 2024 designer accounts for [No Easy Way Out](https://www.cyberpunk.net/en/news/50902/blocktober-3-andrzej-gielzak) and [The Killing Moon](https://www.cyberpunk.net/en/news/50935/blocktober-5-sebastian-mcbride-and-mariusz-kubow) include development/final imagery and specific authoring decisions. These are retrospective examples, not current editable project files.

**Published account.** Andrzej Giełzak describes reducing a main-quest location to a smaller minor-quest scope while reusing its district footprint. A central statue was intended to prevent disorientation during spiral ascent. Combat retreat, sequential camera views and jump routes supported that progression; the ripperdoc room remained relatively low-detail pending cinematic requirements, with its gallery connection retained. Separately, Sebastian McBride recalls roughly five substantially different Maglev layouts, prioritizing circulation around a quest-critical booth. Mariusz Kubów describes changing the Viewing Gallery’s fundamental layout late in production and adding a prototyped hanging rocket.

**Suggested procedure.** Store the intended experience beside the blockout: scope, recognizable landmarks, playstyle routes, cinematic dependencies and the questions the draft is meant to answer. After a layout revision, compare matched views and traversal traces for each supported playstyle. Keep provisional spaces visibly provisional. Distinguish approval of narrative/spatial intent from approval of lighting, decoration, collision or final runtime behavior.

**Limits.** The published screenshots are curated artifacts. They do not expose all intermediate variants, source scenes, playtest data or exact game-build revisions. The reports show iteration and scope adaptation, without proving that a particular layout, tool or review method caused the shipped result’s quality.

## Marvel’s Spider-Man: engine validation and crowd budgets

**Primary source and scope.** Noah Alzayer, Insomniac character TD, [GDC March 2019 presentation](https://media.gdcvault.com/gdc2019/presentations/Alzayer_Noah_SuperHumansOf.pdf), about the historical game pipeline.

**Studio report.** External facial-rig deliveries were clean files, while Insomniac preserved its additions separately. A tool converted pose/scan feedback into in-engine comparison videos. Relative skin loading preserved face weights while replacing body weights. Triangulation produced deformation artifacts absent in Maya; custom triangulation improved the silhouette. For open-world civilians and police, even simplified separate facial rigs proved too expensive. Combining heads with body rigs removed per-head joint positioning; most facial joints therefore translated rather than rotated. Generic clavicle weighting also caused clipping. See PDF pages 21–26, 34–49 and 52–64.

**Suggested procedure.** Evaluate exported characters at intended population density. Preserve aligned DCC/runtime views, rig/topology revisions, override provenance and frame/memory measurements. Test whether a second supplier delivery preserves local corrections. Judge silhouette, expression, clipping and crowd cost separately. This requires a project-specific export/capture path.

## Ghost of Tsushima: lighting approximation costs

**Primary source and scope.** Jasmin Patry, Sucker Punch, [Real-Time Samurai Cinema](https://advances.realtimerendering.com/s2021/jpatry_advances2021/index.html), SIGGRAPH 2021; [author-hosted PDF with speaker notes](https://www.glowybits.com/talks/real-time_samurai_cinema/real-time_samurai_cinema.pdf). Historical PS4-era production.

**Studio report.** Dynamic sky lighting reused baked visibility data. A full transfer matrix was rejected for memory and capture cost. Thin-walled interiors exposed light leaks; cone occlusion, planes and low-resolution shadow maps remained unsatisfactory and expensive. The workable compromise classified probes as interior/exterior and used authored surface masks to weight interpolation. The notes explicitly balance runtime overhead against authoring burden. Remaining limits include static bake data, usually excluding movable/destructible objects, inaccurate bounce estimates, and no indirect illumination from local lights. See PDF pages 24–25, 51–60.

**Test template.** Test thin walls, moving objects, local lights and changing skies. Retain mask/probe revisions, before/after views and hardware timings. Separate unsupported contributions from regressions; count manual tagging alongside GPU cost. Keep art-directed acceptance explicit rather than automatically selecting the cheapest approximation.

## Uncharted: Drake’s Fortune: early playable iteration

**Primary source and scope.** Neil Druckmann’s first-hand [Uncharted postmortem](https://www.gamedeveloper.com/design/postmortem-naughty-dog-s-i-uncharted-drake-s-fortune-i-), published 2008-10-08, concerns Naughty Dog’s original 2007 PS3 game. It is a retrospective, not independent evaluation.

**Studio report.** Ambitious general animation/AI systems became too complex; the team switched to focused solutions using layered full-body, partial and additive animation, with inverse kinematics for environmental registration. Separately, an overcomplicated tools effort delayed a pipeline for actually playing levels. Planned interchangeable enemy parts also held up enemy implementation before being abandoned. Subtle enemy designs were difficult to distinguish at gameplay distance, despite their plausibility close up. See the animation/AI discussion and numbered production-failure sections 2–4.

**Suggested procedure.** Require an early playable baseline before expanding authoring scope. Compare character variants from gameplay cameras and close-ups. Record movement/contact behavior and responsiveness alongside presentation. Track implementation delay, rework and iteration time separately from feature count. This does not establish that fewer features universally improve games.

## Rainbow Six Siege: map handoffs before optimizing production

**Primary source and scope.** Ubisoft Montréal's [studio account](https://montreal.ubisoft.com/en/value-stream-mapping-applied-to-video-game-production-the-rainbow-six-siege-case/) credits a Ubisoft Developers Conference 2020 presentation by Gaëlle Robert, Laura Metzlaff and Salomé Jugan. The article's exact publication date is unverified.

**Published observations.** The team mapped operator and elite-skin workflows, including task transfers and ideal versus actual time. Initial mapping took six months. Unprepared managers overestimated task duration; separate managers lacked end-to-end visibility and duplicated work. Elite-skin improvements were reinvested in quality within the existing three-month schedule. For operators, the team selected two similar characters for comparison across a nine-month cycle and reported one delivered with 50% fewer bugs without shortening production. The article does not provide absolute defect counts, severity distribution or a controlled comparison.

**Suggested procedure.** Evaluate an automation proposal against the whole delivery chain. Record active work, queueing, handoff, rework and acceptance time separately, together with the people and artifacts needed at each transition. Prepare participants before collecting estimates and compare sufficiently similar deliverables. Define whether the goal is shorter lead time, more creative iteration or fewer escaped defects before choosing a metric. Preserve the quality/time tradeoff rather than automatically translating saved task time into faster shipping. A proposed agent acceptance packet should identify the blocked dependency and responsible handoff, not merely report that its own transformation completed.

**Boundary.** This account supports a workflow-analysis lesson. It does not establish an accessible Ubisoft production interface or a generalizable defect-reduction effect.

## EA SUPERNOVA: test selection has its own cost and error model

**Primary source and scope.** EA-authored [SUPERNOVA, ICST 2022](https://arxiv.org/html/2203.05566v2); inspected revision **2023-06-28**. The paper describes historical internal SaaS; no public integration was verified.

**Published observations.** Risk-based selection ranked manual and automated tests using probability, impact and time factors with project-tuned weights. Separate commit prediction used gradient boosting and SZZ-derived labels, whose noise the authors discuss. One historical cohort reported 55% fewer testing hours. A different year-over-year planning comparison included 96 onboarding hours and 12 maintenance hours; the authors estimated approximately 75% first-year test-planning savings. Commit-risk results reported 71% precision/77% recall as macro averages, but only 49%/66% for the risky class, with 214 positive versus 1,215 negative test commits. Test generation and learned test selection remained future work.

**Suggested procedure.** Keep selection, execution and acceptance separate. Store the candidate-test population, selected and omitted IDs, risk criteria/weights, history window and human overrides. Evaluate time saved alongside missed regressions, defect severity, false alarms and onboarding/maintenance costs. Retain a protected audit sample outside the prioritizer's choices so that reduced observation is not mistaken for reduced risk. Report class-specific performance and label provenance before using a risk score to block changes; inspect a sample of both flagged and unflagged changes manually. No source result here validates replacing visual or gameplay judgment with that score.

**Boundary.** Observational production comparisons do not isolate causality or guarantee unchanged coverage. Their estimates are not a benchmark for an agent harness or evidence of current external availability.

## Remedy Northlight: an edit can succeed without changing the composed world

**Primary evidence and historical scope.** Vesa Paakkanen's [Building Game Worlds with OpenUSD](https://presentations.remedy.fi/building-game-worlds-with-openusd.ppsx) and Sebastian Eriksson's [Real-Time World Editing Technology in Northlight](https://presentations.remedy.fi/real-time-world-editing-technology-in-northlight.ppsx) are first-hand GDC presentations dated **2024-03-20**. Remedy explicitly [released the presentations publicly on 2024-08-27](https://www.remedygames.com/article/explore-remedys-gdc2024-talks-on-creating-alan-wake-2). Despite that release page's Alan Wake 2 framing, Paakkanen's slide 19 identifies this USD scene pipeline's production users as **Control 2 and Max Payne 1 & 2 Remake**. It does not establish that Alan Wake 2 shipped with the new world editor.

**Studio report.** The old editor's manual-export workflow and inconsistent reuse concepts motivated a replacement. Remedy wrapped references, variants and sublayers into reusable “bundles,” building their layer stacks dynamically to avoid shared Perforce-file conflicts and permit personal layers. Composition introduced another failure surface: a property could be written successfully but remain hidden by a stronger opinion. Renaming nodes could break overrides and relationships. The proposed response included context visualization, stronger-opinion indicators and substantial supporting tooling; reuse did not remove maintenance complexity. See Paakkanen slides 8, 52, 63–64 and 73–82.

Eriksson separates authoring, disk and runtime representations, explicitly focusing on **entities/components rather than asset conversion**. Export-time scene access records dependencies. Opening a scene or exporting on builders performs a complete in-memory export instead of persisting a cache and dependency graph; the team reported roughly seconds for its production-level export and accepted that work to avoid stale disk data. Subsequent edits re-export affected entities and rebuild their ECS components in the running game. See slides 11, 25–38, 44–53. This is a deliberate freshness/complexity tradeoff, not a universal argument against caches.

**Acceptance template.** An editing acceptance record should preserve the requested target layer, authored opinion, strongest composed value, affected dependencies and observed runtime result. A proposed fixture would edit a weaker variant, rename a referenced node and change a dependency outside the visible selection, then compare live-edit results with a clean reopen/export. Treat “write accepted,” “visible change” and “reference integrity preserved” as separate outcomes. Record source-schema and exporter versions independently of runtime layout. Previewing another contributor's layer should include provenance and the intended composition order, with review before destructive cleanup. These checks require a project-specific adapter and do not establish artistic acceptance.

**Availability boundary.** The complete studio-published slide decks are accessible reading material. They do not provide the proprietary editor, live-edit service, schemas, project content or a supported external automation API. Eriksson's future-work slide 78 lists asset-source USD, further DCC interoperability and console workflows. Paakkanen already describes usdFBX and sharing/co-development benefits (slides 42 and 83), so this is unfinished scope rather than evidence that all DCC interoperability was absent.

## Cyberpunk 2077: streamed data must become a usable graph, not merely resident bytes

**Primary evidence and historical scope.** CD PROJEKT RED audio programmer Marek Bielawski's [GDC 2023 session](https://gdcvault.com/play/1029282/Populating-the-World-With-an) and [75-page primary slide deck](https://media.gdcvault.com/gdc2023/Slides/pop_bielawski_marek.pdf) describe the historical acoustic-graph pipeline. The exact game build is unspecified; this is not evidence about later patches or Phantom Liberty.

**Studio report.** Floor-bound navigation data was an insufficient candidate for Night City's vertical sound paths. The chosen approach voxelized geometry offline and packed a separate acoustic graph. Parallel processing of neighboring sectors produced a race that did not crash, yet changed results and broke incremental builds; the stated scheduling constraint excludes simultaneous neighbors. Runtime loading retained packed regional data while constructing nearby graph sectors. Octree insertion and connecting nodes each received a 0.5 ms frame budget, so readiness could span frames. Compact sector identities also had a documented teleport edge case. NPC hearing reused the graph, but its raycast/graph combination required an exception when distant physics was not streamed. See PDF pages 8, 11–16, 30, 35–43 and 64–67. These examples expose correctness and residency assumptions behind a streaming budget.

**Acceptance template.** Proposed acceptance should distinguish bytes loaded, nodes constructed, cross-sector links restored and sound/hearing queries usable. Compare clean and incremental graph builds under varied scheduling; retain structural hashes and mismatched edge locations, even when no crash occurs. Exercise fast travel, stacked floors, sector boundaries and queries outside physics residency. Capture an audio sample and NPC-perception trace alongside the spatial overlay: a visually complete scene can still have wrong acoustic behavior. Report budget exhaustion or unavailable query inputs separately from a genuine blocked sound path. Measure multi-frame activation latency as well as per-frame cost, without silently converting a bounded search failure into world truth.

**Availability boundary.** Public slides support the production account; the inspected sources do not expose the studio's graph builder, streaming controller, game project or reproducible benchmark. No internal-tool access or present-day REDengine compatibility was verified.

## Uncharted 4: preserve feedback and authoring control across climbing contacts

**Primary source and scope.** Naughty Dog's [2022-10-18 climbing retrospective](https://www.naughtydog.com/blog/uncharted_4_climbing_legacy_of_thieves_collection_pc), written by Jonathon Dornbush, directly interviews animation director Jeremy Yates, lead game designer Emilia Schatz and principal programmer Ryan Broner. It discusses Uncharted 4's original PS4-era system and its continuation in The Lost Legacy; the publication date accompanies the later PC collection launch.

**Studio report.** After experimenting with stamina and free climbing, the team reduced complexity to fit climbing within the larger game. Analog reach used rings of possible hand positions, supported by an adjustable mocap wall and many captured combinations. Full-body IK coordinated hands, feet and root, while feet sought supporting edges. Tools allowed handholds to move in real time with automated integration into rock surfaces, enabling less rigid routes. Crucially, directional input produced visible body movement even when no handhold was reachable, helping players adjust their intent. See the article's “Climb Time,” “Reaching Out” and closing developer observations.

**Suggested procedure.** Review interaction feedback separately from successful attachment or traversal. A proposed fixture would vary stick direction/magnitude and handhold spacing, including an unreachable target, then retain input timestamps, handhold revision, body response, contact changes and actual route progress. After an environment edit, inspect both hand and foot support from matched gameplay views. Preserve authored route choices and evaluate feature complexity against the surrounding game, rather than treating additional simulation rules as inherently better. These checks require project-specific instrumentation and human judgment of responsiveness.

**Boundary.** The retrospective provides no public implementation, measured latency or controlled production comparison. Its tools and motion-capture coverage are not downloadable GameMap capabilities or permission to reuse game assets.

## Horizon Zero Dawn: contact timing, spatial correction and traversal authoring are separate problems

**Primary source and scope.** Paul van Grinsven, Guerrilla game programmer, [Player Traversal Mechanics in the Vast World of Horizon Zero Dawn](https://www.guerrilla-games.com/read/player-traversal-mechanics-in-the-vast-world-of-horizon-zero-dawn), studio page dated 2017-03-02; [87-page GDC 2017 presentation](https://www.guerrilla-games.com/media/News/Files/GDC2017_VanGrinsven_PlayerTraversalMechanics.pdf). This describes the historical original-game system.

**Studio report.** Animation events controlled when feet were placed; code supplied positions from game state and collision probes. Terrain probing used the previous frame's results. Floating feet required extra probing and corrections beyond vertical offsets. Vault selection scored obstacle/animation contact differences, while triggers and assets could disable vaulting. Warping supported allowed time windows and authored arrival events; stretching displacement could produce unnatural speeds, addressed through playback-speed adjustment. The postmortem reports that unfinished editor/visualization tools hindered traversal-path authoring and that animation networks became very complex. See PDF pages [28–32](https://www.guerrilla-games.com/media/News/Files/GDC2017_VanGrinsven_PlayerTraversalMechanics.pdf#page=28), 36–39, [48–54](https://www.guerrilla-games.com/media/News/Files/GDC2017_VanGrinsven_PlayerTraversalMechanics.pdf#page=48) and 82–83.

**Suggested procedure.** Preserve probe sampling frame, animation-event time, selected contact, warp window, arrival target and playback rate as separate evidence. A proposed fixture would change obstacle height/depth and uneven foot support, including intentionally disabled interactions, then compare contact quality, speed and response. Give authors an inspectable explanation of rejected transitions and probe sample age. Evaluate how easily designers can construct and revise a playable route alongside runtime results; a working movement algorithm alone does not establish a usable authoring workflow.

**Historical boundary.** Page [84](https://www.guerrilla-games.com/media/News/Files/GDC2017_VanGrinsven_PlayerTraversalMechanics.pdf#page=84) lists motion-matching research, player navigation-mesh investigation and full-body IK as future plans. Do not report them as shipped features of this implementation. The presentation supplies no public Decima adapter or controlled benefit estimate.

## Mass Effect 2: carry revision and branch context through localization

**Primary evidence and scope.** BioWare's Ryan Warden and Chris Christou presented [Localizing Large RPGs at GDC 2010](https://gdcvault.com/play/1012508/Localizing-Large). The public [32-slide deck](https://media.gdcvault.com/gdc10/slides/Christou_Christopher_LocalizingLargeRPGs.pptx), especially slides 8–25, documents the historical Mass Effect pipeline. Their fuller [2011 article with Jenny McKearney](https://revistas.uma.es/index.php/trans/article/download/3194/2944), printed pages 43–51, supplies implementation context. These are developer accounts, not current BioWare interface documentation.

**Published account.** A detailed level-based localization schedule failed under development churn; work instead followed English voice recording. Meaning-changing edits triggered retranslation, while approved minor edits could avoid it. String histories compared major edits against the last export. Conversation deliveries retained branch relationships, speaker/listener context and timing restrictions. The article says ambiguous speaker assignments withheld a conversation from translation. Pre-import checks distinguished missing translations, which could warn, from duplicate translations for one string, which blocked import. Recording scripts retained surrounding dialogue and expected filenames. These gates addressed different failure classes; a structurally acceptable import could still contain untranslated lines.

**Regression template.** A proposed regression packet would pair stable line IDs with source/translation/audio revisions, locale, branch, speaker/listener and timing constraints. Change a line after export, then deliver an older translation alongside a duplicated ID and a missing recording. Require explicit stale, duplicate and incomplete outcomes before testing the selected branch in the target build. Compare actual spoken wording, displayed subtitles and cue timing. Keep import validity, locale completeness and performance quality as separate verdicts. Maintain human review of whether an edit changes meaning, rather than treating punctuation or character-count similarity as a universal semantic oracle.

**Limits.** The historical paper deliberately treats each export as covering all applicable languages; per-locale delivery tracking above is a proposed stronger fixture. No public release of the internal database, previewer or game-side adapter was established. Reported workflow benefits are retrospective, without a controlled productivity or translation-quality comparison.

## Horizon Zero Dawn Remastered: new dialogue motion invalidates old camera assumptions

**Primary evidence and scope.** Nixxes' [2024-10-17 developer article](https://blog.playstation.com/2024/10/17/horizon-zero-dawn-remastered-a-deep-dive-into-its-enhancements/), section **Lively conversations**, contains first-hand accounts from Senior Technical Artist Mark Bazelmans and Animator Alexander Georgiev. It concerns the remaster's historical Nixxes/Guerrilla production.

**Published account.** Their pipeline replaced old conversation animation/events, then let animators load a dialogue option with character references and audio in Maya, edit it and re-export. Maya did not reproduce Decima's automated eye behavior, so aim helpers supported adjustments. Facial replacement also needed an editable conversion pipeline rather than simple overwriting. Batch camera updates proved insufficient: broader new movement often carried speakers outside the frame, requiring a manual camera-layout pass. Shared character lighting supported edits across similar shots while retaining individual exceptions.

**Suggested procedure.** Treat replacement dialogue motion as a dependency change affecting shots and presentation. A proposed fixture would replace a restrained gesture with broader movement, then compare every affected dialogue option using matched camera/time captures in the consuming build. Check framing, gaze, clothing intersections and audio synchronization separately. Retain original and replacement clip IDs, event changes, camera revisions and manual exceptions. Mark DCC helpers as approximations and verify final runtime observations. A successful animation import should leave cinematic acceptance pending until those observations are reviewed.

**Limits.** The account supplies concrete failure/recovery examples, not measurements of error rates or iteration savings. Proprietary formats and internal tools are described; their current external availability and any executable GameMap integration remain unverified.

## Forza Motorsport: co-develop alternative feedback without removing player decisions

**Primary source and scope.** Turn 10 gameplay/accessibility producer Neha Chintala describes the production process in a [2024-04-16 first-hand interview](https://www.digipen.edu/showcase/news/neha-chintala-helps-steer-forza-motorsports-award-winning-blind-driving-assists). Her [2023-04-27 Xbox article](https://news.xbox.com/en-us/2023/04/27/forza-motorsport-accessibility-features-blind-driving/) provides the earlier, pre-release design account. These concern the 2023 Forza Motorsport, not measured current-version behavior.

**Published observations.** Chintala recounts an inclusive-design sprint where interviews with players informed feature pitches and accessibility roadmap work. The audio team subsequently worked with blind consultant Brandon Cole as a recurring collaborator. The 2023 account describes real-time feedback from blind and low-vision players over two years of feature development. Supplemental cues convey track position, orientation, turns and driving actions while retaining the player's decisions. Cue descriptions and previews support learning; the team explicitly warns of a learning curve. Separately, One Touch Driving was developed with Xbox User Research and participants with mobility and stamina disabilities at multiple stages, addressing simultaneous inputs and sustained pressure. These are developer reports, without a controlled efficacy result or participant-level outcome dataset.

**Related method, not evidence of Forza's exact procedure.** Xbox Research's [2024 workshop toolkit](https://developer.microsoft.com/content/dam/microsoftgamedev/product-inclusion/workshop/Game%20Accessibility%20Workshop%20Toolkit%20-%20Activities%20and%20Instructions.pdf) recommends early, multidisciplinary workshops with paid disabled advisors, individual reflection before group synthesis, and explicit discussion of exclusion risks. PDF pages 43–45 ask teams to describe affected sensory/motor/cognitive groups and discuss disagreements about a proposal's feasibility. This later, general guidance must not be retroactively attributed to Turn 10 or treated as a causal explanation of its results.

**Suggested procedure.** Author an intended-decision map before choosing alternative outputs: what must the player notice, understand and decide, and which actions must remain under their control? A proposed fixture couples one driving/navigation decision with individually adjustable cues and input assists. Record cue meaning, timing, competing audio, input concurrency, sustained-input duration, familiarization and configuration. Check onboarding, isolated cues and combined cues separately. Preserve disabled-player feedback alongside technical traces; an emitted sound or reduced button count does not establish understandable, comfortable play. Re-test combinations after camera, audio-mix or control changes.

**Boundary.** The materials establish historical production methods and public reading resources. They do not expose Turn 10's internal authoring/test interfaces, grant rights to game assets or recordings, or validate an external agent adapter. The proposed fixture has not been run.

## Far Cry New Dawn: accessibility scope must include dependency maturity and testing time

**Primary source and scope.** Ubisoft's [2019-08-22 interview with lead gameplay designer Ivan Kulbych](https://news.ubisoft.com/en-us/article/OHSJ5XMqKzlG7Y0Tv8577/making-videogames-accessible-is-easier-and-more-impactful-than-you-think) is a first-hand account of Far Cry New Dawn development. It complements the existing Far Cry 5 procedural-world case with a different production problem.

**Published observations.** The team selected work using Far Cry 5 accessibility feedback and discussions with designers on other titles. Its additions included directional sound visualization, configurable subtitles, control remapping and co-op speech-to-text. Kulbych identifies tight deadlines and missing technology as constraints: the speech-to-text library was still in development. He describes reserving more accessibility-testing time as a planned scheduling improvement, while acknowledging that subtitle wrapping and transcription quality still needed improvement. His 20/80 advice is a personal heuristic, not a measured productivity result.

**Suggested procedure.** Keep a barrier, its proposed alternative, the supporting dependency and its validation state together. For a proposed co-op communication fixture, pair a directional sound with its visual caption and a spoken message with its transcript; record event/message identity, direction, delivery timing, text wrapping, language and dependency revision. Exercise remapped controls while these cues are present. Distinguish missing events, wrong direction, late delivery, transcription errors and unreadable presentation. Schedule representative-player review and fixes before acceptance; a feature checkbox or successful library call cannot establish useful communication. Label dependency gaps and untested settings explicitly.

**Boundary.** The interview does not name the speech-to-text library, quantify defect rates, publish its test protocol or establish current availability. No library identity, current Ubisoft integration, reuse license or validated agent interface should be inferred. The proposed fixture has not been run.

## Prototype 2: consistent source assets still need contextual mix acceptance

**Primary source and scope.** Radical Entertainment audio director Rob Bridgett's [Notes from the Mix: Prototype 2](https://www.gamedeveloper.com/audio/notes-from-the-mix-i-prototype-2-i-), **2012-06-20**, is a first-hand production postmortem, not current tool documentation.

**Published account.** The team combined source-level consistency with in-game contextual balancing. Live sound replacement and tuning supported iteration; three dialogue-ducking strengths addressed different competing sound densities. Overlapping duck snapshots caused bugs, and transitions between snapshot classes produced audible discontinuities. Snapshot proliferation also became a navigation problem. The author describes side-chaining improvements as future work. Earlier single-mix television adjustments had compromised the theater version; this title used separate listening modes. Activision's AV lab supplied additional listening feedback. Meter readings complemented contextual listening rather than replacing it.

**Test case template.** A proposed fixture would carry one mission line through quiet traversal, dense combat, menu entry, and cinematic transitions, with overlapping snapshot activation and release. Retain the content and mix revisions, active snapshot identities, bus routing, event timeline, listening mode and capture provenance. Compare transitions and speech intelligibility separately from measured loudness. Repeat across the project's supported playback modes and retain reviewer observations. A successful asset import or consistent source level should leave contextual acceptance pending. Preserve a failing capture before editing the mix; check the entire transition sequence again after a local fix.

**Boundary.** This retrospective establishes production decisions and reported defects, not defect rates, a standardized listening protocol, universal loudness targets, or accessible proprietary tooling. No proposed fixture has been run.

## Overwatch: sound priority depends on the listener's gameplay situation

**Primary source and scope.** Blizzard's Scott Lawlor and Tomas Neumann presented [The Elusive Goal: Play by Sound at GDC 2016](https://www.gdcvault.com/play/1023010). The [82-page primary deck](https://media.gdcvault.com/gdc2016/Presentations/Lawlor_Neumann_Overwatch_Play_by_Sound.pdf) concerns the original game's **pre-release, six-versus-six beta**, not Overwatch 2.

**Published account.** The threat model considers attention, proximity, attacks and dangerous abilities. Ranked objects enter importance buckets; their indices map into middleware parameters, with weapon examples showing gain, priority and filtering curves. Separate voice examples show different heard/suppressed lines for three listener characters, organized by stimulus, audience and category. The team deliberately limited variation in important cues to support recognition, acknowledging the creative tradeoff. These are documented design choices; the slides do not establish measured reaction-time improvements. [PDF pp. 13, 19–23, 61, 64/66/68 and 71](https://media.gdcvault.com/gdc2016/Presentations/Lawlor_Neumann_Overwatch_Play_by_Sound.pdf#page=13)

**Suggested procedure.** Define the intended audible decision before increasing event density. A proposed fixture would replay one encounter from several listeners, changing threat, team relationship and competing events. Record candidates, scores, bucket assignments, selected/suppressed dialogue, state transitions and captured output on a common observation timeline. Check that required cues remain recognizable and correctly attributed while lower-priority material is suppressed as intended. Treat intentional suppression, missing event delivery, native voice refusal, capture loss and perceptual masking as different outcomes. Review rapid priority changes and cue restoration; generating every event successfully is insufficient evidence that the player receives the needed information.

**Boundary.** The deck does not supply a complete scoring formula, tie-breaking policy, current implementation or executable test interface. Its bucket illustration is not a universal audio-voice budget. The video demonstrations were not auditioned, and no audible A/B result or player-performance improvement was independently verified.

## Destiny: a local symptom can require a distributed evidence set

**Published account.** Adam Pino’s [Bungie Crash Propagator article](https://www.bungie.net/7/en/News/article/50410), published **2021-06-10**, describes internal-build collection across clients and hosts. A separate low-level communication path avoids relying on potentially broken gameplay connections. Propagation packets carry a shared incident identifier and bounded hop count; secondary reports are labeled as induced context rather than independent faults. The collected evidence includes memory dumps and logs. World servers are deliberately excluded because their diagnostic value did not justify disruption. Later, logs-only collection allowed testing to continue, with less evidence. The feature was stripped from retail builds. Bungie reports useful debugging time savings but gives no controlled measurement. [Primary account](https://www.bungie.net/7/en/News/article/50410)

**Failure-report template.** A proposed multiplayer failure packet should list expected participants and actually received artifacts, with process roles and incident linkage. Missing hosts must remain visible. A shared identifier should not imply an atomic snapshot or synchronized clocks. Define approved capture scope and disruption level before a test; never infer permission to terminate connected processes. A repeatable test should deliberately omit one participant and verify that the collector reports incomplete evidence rather than a complete incident.

**Boundary.** The article does not establish symbol retention, build/content identity fields, clock alignment, packet-delivery guarantees or a public collector API. These need project-owned contracts.

## Valve: retain the build artifacts that make a dump interpretable

**Published account.** Elan Ruskin’s [Valve GDC 2011 presentation](https://gdcvault.com/play/1014351/Forensic-Debugging-How-to-Autopsy) describes archiving PS3 executables by binary GUID and joining dumps to that archive. Debugger inputs must match source, executable, symbols and data. Customer reports entered a queue before symbol processing and crash-database insertion. A shader example proposed matching the graphics card/driver for reproduction; it does not demonstrate a completed fix. Caveats include absent physical-allocation pages even in Xbox 360 full dumps. Valve also abandoned a Hadoop-dependent backend because setup and administration were too complex, returning to an older NFS-based version. [Slides and speaker notes](https://media.gdcvault.com/gdc2011/slides/elan_ruskin_programming_forensic_debugging.pdf)

**Suggested procedure.** Treat artifact receipt, provenance matching, symbolization, diagnosis and reproduction as separate gates. Preserve the original dump and report missing or mismatched modules explicitly. A proposed fixture should supply correct symbols, incorrect-build symbols and no symbols as separate cases; matching symbols should be a necessary gate before attempting source-level attribution, not proof that the diagnosis is correct. Keep a suspected cause distinct from a reproduced failure and a verified repair. Compare the same scenario and target configuration before and after a change, with a declared acceptance condition.

**Boundary.** Historical platform tools, server architecture and screenshots are not current compatibility or entitlement claims. An accessible lecture is not an available Valve service, console SDK or runnable adapter.

## VALORANT: specify the workload behind a concurrency claim

**Published evidence.** Keith Gunning’s [2020-12-15 engineering account](https://www.riotgames.com/en/news/scalability-and-load-testing-valorant) reports a successful **two-million simulated-player, three-hour** test against a VALORANT test shard. Go-based simulated clients reproduced background polling and multi-step player operations. A configurable player pool controlled logins and scenario assignment; prelaunch activity rates were estimated using League of Legends data. Mock game servers exercised provisioning and result recording, omitting gameplay logic. Tests started at 1,000 players, with fixes and repeated increases toward the target. Acceptance required every monitored metric to remain within bounds for the entire run, including operation outcomes, execution times, CPU and memory. Passing those bounds does not mean zero errors; the account does not establish that two million players were held constantly for all three hours. [Primary account](https://www.riotgames.com/en/news/scalability-and-load-testing-valorant)

**Load-test template.** A proposed load-test record should preserve workload mix and its evidence, arrival and scenario rates, concurrency over time, duration, environment/build identity, real versus mocked components, generator capacity, acceptance thresholds and failure intervals. Treat a target count, achieved count and completed acceptable run as separate states. Preserve ramp-up and recovery behavior rather than reporting only peak concurrency. Compare changes under the same declared scenario mix and infrastructure configuration. Before reusing a historical workload model, check whether current player behavior invalidates its assumptions.

**Boundary.** This establishes a historical platform-load result, not a full-client or real-game-server soak result. It does not settle overnight stability, gameplay memory leaks or present-day capacity. Public harness availability was not established. GameMap has not reproduced the result.

## F.E.A.R.: inspect the information and constraints behind a character's plan

**Primary source and scope.** Jeff Orkin, Monolith Productions, [Agent Architecture Considerations for Real-Time Planning in Games](https://ojs.aaai.org/index.php/AIIDE/article/view/18724), published **2005-06-01**, AIIDE pp.105–110. This is a pre-release production account. The [publisher-hosted six-page paper](https://ojs.aaai.org/index.php/AIIDE/article/download/18724/18501/22365) is directly accessible.

**Published account.** Attack and AttackFromCover satisfy TargetIsDead; both require WeaponLoaded, while the latter also requires AtNodeType=kNode_Cover. Costs favor cover over immediate firing ([pp.108–109](https://ojs.aaai.org/index.php/AIIDE/article/download/18724/18501/22365#page=4)). Blackboard commands connect decisions to navigation, animation and weapons; destination changes initiate pathfinding on the next subsystem update ([pp.105–106](https://ojs.aaai.org/index.php/AIIDE/article/download/18724/18501/22365#page=1)). Sensors distribute expensive tests and cache results, but limiting each agent update to one sensor delayed reactions ([p.106](https://ojs.aaai.org/index.php/AIIDE/article/download/18724/18501/22365#page=2)). Fixed, agent-relative symbols restrict symbolic preconditions to conjunctions with each symbol used once; richer expressions missed performance requirements. Separate procedural context-precondition checks can run arbitrary code ([pp.107–108](https://ojs.aaai.org/index.php/AIIDE/article/download/18724/18501/22365#page=3)). Blocked-door failures inform replanning. Missing scheduling and compound actions forced designer-required sequences into restrictive preconditions, reducing reuse ([pp.109–110](https://ojs.aaai.org/index.php/AIIDE/article/download/18724/18501/22365#page=5)).

**Test case template.** A proposed debugging fixture should preserve the selected goal, action-set revision, predicates, procedural-check results, observation timestamps, intended costs, rejected candidates, subsystem commands and actual completion events. Deliberately change a route while an action is running; compare failure detection, replanning latency and eventual movement against the intended behavior. Add a designer-required action order and test interruptions at each boundary. Review runtime behavior and the effort needed to author or explain it separately. A valid symbolic plan should leave navigation feasibility, animation completion, stale-input handling and designer intent pending until observed. These are proposed evidence requirements, not a claim about an existing F.E.A.R. debugging tool.

**Boundary.** No controlled authoring-time study, present-day implementation benchmark, executable integration, or LLM compatibility was established. Historical representation restrictions must not be generalized to every GOAP system. The paper's author reports are not independently reproduced results; no proposed fixture has been run.

## Left 4 Dead: expose pacing state without treating it as measured player emotion

**Primary source and scope.** Michael Booth, Valve, [The AI Systems of Left 4 Dead](https://cdn.akamai.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf), **AIIDE 2009**, as identified by [Valve's publication index](https://www.valvesoftware.com/en/publications). This is the historical first game's design account.

**Published account.** Booth estimates each survivor's intensity from damage, incapacitation, ledge displacement and nearby infected deaths; decay pauses during active engagement. The team maximum drives Build Up, Sustain Peak, Peak Fade and Relax. Peak sustain lasts 3–5 seconds; relaxation lasts 30–45 seconds or ends with sufficient progress. Peak Fade protects recovery time from unfinished combat. Existing special infected may attack during relaxation; bosses are exempt. Booth characterizes this as changing encounter frequency rather than difficulty amplitude and acknowledges the intensity estimate is crude. [PDF pp. 79–82 and 92](https://cdn.akamai.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf#page=79)

**Suggested procedure.** Make the intended experience an explicit design input: when should pressure accumulate, when should relief become possible, and which authored events may override it? A proposed fixture would record individual proxy inputs, their aggregation, director state, transitions and reasons, requested threat population, actual active threats, encounter timestamps and player progress on one timeline. Preserve the build, content, controller, difficulty configuration and randomness needed to explain the trace. Include a late-ending encounter, a lingering special threat, a boss interruption, split player condition and rapid forward progress. Assert transition policy and exception handling separately from actual recovery opportunities. Do not silently tune damage, health or aim while reporting a pacing-only comparison. Review the resulting sessions with people rather than assigning enjoyment from the proxy or a completion flag.

**Boundary.** The source describes how this subsystem adjusts pacing and difficulty. The pacing/difficulty distinction applies to this described subsystem. No fixture or player study was run here.

## Valve playtesting: select evidence for the experience question being asked

**Primary source and scope.** Valve experimental psychologist Mike Ambinder's [Valve's Approach to Playtesting: The Application of Empiricism](https://cdn.akamai.steamstatic.com/apps/valve/2009/GDC2009_ValvesApproachToPlaytesting.pdf), **GDC, March 2009**, is a historical methods account with game examples, not a current study protocol.

**Published account.** Ambinder separates enjoyment-focused playtesting from bug testing and balancing. Observation requires interpretation and can be observer-biased; think-aloud can disrupt play; group questioning can introduce anchoring. Aggregates hide extremes and context. The example numbers on p.31 and questions on p.42 are labeled simulated. Skin conductance is presented as an arousal correlate with confounds and no direct input/output relationship; arousal and valence are distinguished. Designs are treated as hypotheses tested through iteration. [PDF pp. 5–6, 16, 20, 24, 31, 35, 42, 46 and 51](https://cdn.akamai.steamstatic.com/apps/valve/2009/GDC2009_ValvesApproachToPlaytesting.pdf#page=5)

**Suggested procedure.** Before changing an encounter, write a specific experience hypothesis and its evidence needs. For example: players should recognize a recovery opportunity after a peak, understand why a later threat appeared and retain a meaningful choice about advancing. Keep four records separate: technical validity; actual player behavior; player-reported understanding/experience; and designer judgment against the brief. Tie observations to the same revision and encounter timeline. Use individual responses before group discussion where a study design calls for both; record prompts, assistance and testing conditions. Retain outlier sessions, failures and early exits. Predeclare comparisons, participant inclusion, experience level, stopping rules and exclusions rather than selecting only successful runs afterward. A controlled policy trace can establish that a director followed its rules; it cannot establish that those rules produced enjoyable, legible or appropriately tense play.

**Boundary.** The deck's methodological cautions do not supply a validated universal fun score, representative participant dataset or causal benefit estimate. This review makes no physiological-measurement recommendation and collected no personal or biometric data. Human acceptance remains a separate, unperformed activity.

## Recommended evidence envelope for proposed recipes

Keep the original scene and its revision, dependency versions, build ID, hardware and driver, settings, camera path and inputs. Record seeds and whether caches were warm. Save output hashes and pair each measurement with a frame or event from the same run. A faster frame can conceal missing geometry.

Report elapsed time, simulation time and GPU time separately. Distinguish a failed quality check from a missing observation, unsupported operation, infrastructure failure, timeout or cancellation.

## Coverage gaps and boundaries

These cases cover specific workloads and historical tool versions. Applying the findings to current consoles, proprietary build farms or private studio tools requires independent verification. For example, the VALORANT load test used simulated components. Sustained multiplayer performance with real gameplay remains a separate test.

For accessibility, localization and audio, validate the result with representative players. For asset conversion, check the appearance and behaviour in the receiving game.

## Tears of the Kingdom: make construction rules readable without prescribing one solution

**Primary source and scope.** Nintendo's developer interview, dated 2023-05-09: [Part 4](https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-9-the-legend-of-zelda-tears-of-the-kingdom-part-4/), “What makes the game ‘The Legend of Zelda-like’,” and [Part 5](https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-9-the-legend-of-zelda-tears-of-the-kingdom-part-5/), “If players think they can do it, they can!” Both full interview texts were inspected. This is Nintendo's English translation of a launch-era production discussion, not a technical physics postmortem.

**Published creative method.** In Part 4, Fujibayashi describes proposing object construction through prototypes assembled from existing mechanisms. Dohta and Takizawa describe designer/programmer adjustment across combinations, including item-specific Fuse work. Visible connecting material and a recurring attachment sound made joining objects understandable and satisfying to the developers. Familiar appliance-like forms helped communicate otherwise supernatural devices. Staff test plays revealed both elaborate inventions and minimum-effort solutions; the team deliberately accommodated both. In Part 5, Fujibayashi describes making formerly fixed crate stacks movable, while marking intentionally immovable objects with ropes or coverings. Dohta describes lids distinguishing unbreakable jars. The method combines a recognizable component vocabulary, readable state changes and visibly signaled exceptions, leaving players room to devise their own solutions.

**Suggested procedure.** Before adding construction pieces or revising a level, record each component's intended use, permitted interactions and visible exceptions. In a proposed player review, ask what an unfamiliar component appears to do, then compare that prediction with observed use. Exercise attachment, detachment and intentionally unavailable interactions; inspect whether feedback distinguishes them. Evaluate both a simple viable solution and a more elaborate construction without requiring either to reproduce the designer's demonstration. Retain component/level revisions, interaction traces and player explanations. An operable assembly and a readable, satisfying construction experience are separate judgments.

**Boundary.** These are developer-reported design choices and qualitative observations. The interview supplies no controlled usability result, exhaustive combination coverage, solver implementation, numerical-stability threshold or performance measurement. It establishes neither runtime determinism nor arbitrary gameplay correctness, agent compatibility or generated-asset quality. The physical-integration and technical-validation gap remains open; Nintendo's game assets and internal tools are not reusable GameMap capabilities.

## The Division 2: author layered histories for discoverable places

Use this case when planning a location’s environmental clues: can players discover traces of a coherent history without needing to follow one fixed narrative sequence?

**Primary source and historical scope.** [Ubisoft’s interview with creative director Julian Gerighty](https://news.ubisoft.com/en-us/article/2V0Yy0NmJsEnp36V4RiVmd/the-division-2-why-massive-chose-washington-dc), by Youssef Maguid, **2018-08-23**, describes pre-release production.

**Reported method.** Gerighty describes dividing the city into districts, assigning themes to streets, and giving mission locations histories for both buildings and occupants. Authors considered each building’s use before the collapse, during it, and seven months afterward, alongside its present mission. A shared world-history document connected important-location timelines and individual stories; monthly city maps recorded faction origins, government responses, and contested landmarks. The team used these histories to distinguish districts and author locally discoverable details. He explains that conventional linear storytelling was difficult and not necessarily desirable for their nonlinear, multiplayer-focused game. Environmental stories were intended to remain available to individuals and squads. His hope that players would form their own interpretations is an intention, not a reported playtest finding.

**Proposed review template.** Create a small location brief with independently editable fields for historical states, present occupants, mission requirements, and candidate environmental clues. Give every clue a reason for existing and an intended inference, while marking which inferences are optional and which affect safe navigation or progression. Keep alternative plausible readings beside the intended one. A clue-placement review should ask whether changing a prop accidentally contradicts another time layer or implies an interaction the game does not support.

For a prototype, preserve the same playable area while comparing two clue arrangements. Use separate first-time groups for the arrangements and collect solo and cooperative observations: clues noticed, explanations volunteered without prompting, missed necessary information, and whether teammates can revisit discoveries. Record route, camera, combat pressure, and prior knowledge. Do not score optional narrative ambiguity as automatic failure or force every player to reconstruct the entire authored history. This test design is our extension; the pre-release interview reports neither these tests nor measured comprehension or post-launch success.

## God of War: keep a readable mental map during close-camera combat

Help players decide whether to continue a combo, switch targets or defend against an unseen attack. Enemy movement and warning cues should support the same spatial expectations.

**Source and scope.** Mihir Sheth's [GDC 2019 presentation](https://www.gdcvault.com/play/1026423/Evolving-Combat-in-God-of), *Evolving Combat in God of War for a New Perspective*, concerns **God of War (2018)**. Page references below identify PDF pages in the [primary deck and speaker notes](https://media.gdcvault.com/gdc2019/presentations/Sheth_Mihir_EvolvingCombat.pdf#page=4).

**Published method.** Early internal testing found that players stopped offensive play when enemies disappeared off-screen. The team replaced weighted positioning with separate position and separation constraints; insufficient navigable space required more lenient zones. An intermediate design gave aggressive enemies a frontal crescent, but newly aggressive unseen enemies then moved into Kratos while seeking that zone. Later assignment preserved on/off-screen membership until player action changed it. Unseen enemies stayed within world-oriented quadrants relative to Kratos' position, rather than camera-relative sectors or frozen coordinates. Becoming aggressive did not itself mean attacking. [PDF pp. 53–72](https://media.gdcvault.com/gdc2019/presentations/Sheth_Mihir_EvolvingCombat.pdf#page=53)

Screen-edge flashes were mistaken for damage indicators. Directional arrows around Kratos instead distinguished incoming attacks from nearby idle enemies, with a separate ranged-attack cue; less positioning churn also made indicators steadier. [PDF pp. 77–84](https://media.gdcvault.com/gdc2019/presentations/Sheth_Mihir_EvolvingCombat.pdf#page=77)

**Reported effect.** Sheth describes playtest participants taking risks and maintaining offense against multiple enemies after the combined improvements. These qualitative observations do not isolate a quadrant or indicator effect; the account supplies no participant counts, controlled comparison or numerical benefit estimate. [PDF pp. 74–76](https://media.gdcvault.com/gdc2019/presentations/Sheth_Mihir_EvolvingCombat.pdf#page=74)

**Proposed workflow template.** Build one encounter with visible attackers and idle enemies behind the player. Compare camera turns, forward attacks and lateral movement in an open arena and a constrained passage, including insufficient-space fallbacks. Preserve enemy mix, resources and difficulty between revisions. Record the player view beside enemy positions, aggression/attack transitions, indicator changes and received damage. Ask unfamiliar players afterward where they expected unseen enemies to be and what each warning meant; keep their answers separate from the designer's interpretation. Check whether a positional revision improves prediction while preserving meaningful defensive decisions. Repeat with supported camera settings and cue alternatives. This project-specific template has not been run; the presentation does not supply its fixture or acceptance thresholds.

## Horizon Forbidden West: carry player opportunities from creature brief to in-game asset

Choose the opportunity a creature should offer before refining its surface detail: observe a state change, approach an exposed part or choose a different attack. Keep that opportunity visible through concept, animation and replacement-asset reviews.

**Published method.** Guerrilla's [November 8, 2021 article](https://blog.playstation.com/2021/11/08/rebuilding-the-awe-inspiring-machines-of-horizon-forbidden-west/) quotes Principal Machine Designer Blake Politeski and Asset Art Lead Maxim Fleury about the then-upcoming game. A brief specifies appearance, interactive parts and attacks. A 3D concept receives art-direction, design, animation and technical-art review. A rigged, animated model checks functionality before detailed modeling; further review precedes replacing the temporary in-game model. Fleury describes lengthy iteration and the challenge of adding functionality while retaining the established design language.

Sunwing's solar-harvesting identity creates a vulnerable harvesting state versus greater idle alertness. The article describes textures indicating interactive parts and sounds distinguishing idling, alerting others and initiating attacks. These are related design intentions, not evidence that audio participated in the enumerated concept-review sequence. The pre-release account supplies no measured comprehension, production savings or numerical exposure windows. [Primary account](https://blog.playstation.com/2021/11/08/rebuilding-the-awe-inspiring-machines-of-horizon-forbidden-west/)

**Proposed workflow template.** Use an original project-owned enemy and record the player decision, relevant states, available actions and observable consequences. Annotate a rough component layout with gameplay functions, then review it in motion from the player camera, including poses that conceal or overlap parts. Have art, design and animation review the same intended opportunity; retain unresolved problems and the revision that changes its exposure or meaning.

After replacing the temporary asset, repeat the same state sequence and approach conditions. Compare the intended opportunity with actual component, motion and sound behavior. Ask unfamiliar players which action they believed was available and why; retain their actions separately from those explanations. Distinguish an unavailable action, missed cue and misunderstood consequence before revising the asset. This template is unrun. The article does not disclose component-placement rules, acceptance thresholds or audio-authoring handoffs; those need project-specific decisions.

## Hitman: expose a viable approach without requiring its guide

Keep the mission's possibilities separate from optional guidance. A player should be able to discover and pursue an approach without first activating its information sequence.

**Published method.** Jacob Mikkelsen and Mette Pødenphant Andersen's [GDC Europe 2016 account](https://gdcvault.com/play/1023849/Level-Design-in-HITMAN-Guiding) covers the 2016 game's prologue and Paris guidance design. The [primary deck](https://media.gdcvault.com/gdceurope2016/presentations/Mette_Poedenphant_GuidingThePlayer.pdf#page=12) reports closed-alpha navigation/overview confusion and perceived emptiness. For a later challenge-handout prototype, the authors report self-chosen goals, experimentation and investigation of NPC reactions. [PDF pp.55–59](https://media.gdcvault.com/gdceurope2016/presentations/Mette_Poedenphant_GuidingThePlayer.pdf#page=55)

The authoring contract requires information not to gate progression, the opportunity to function without its guide, and guidance to end before the kill. [PDF p.105](https://media.gdcvault.com/gdceurope2016/presentations/Mette_Poedenphant_GuidingThePlayer.pdf#page=105) In the model-disguise example, the opportunity is shown as completed on reaching a private audience, before the target is eliminated. [PDF pp.90–91](https://media.gdcvault.com/gdceurope2016/presentations/Mette_Poedenphant_GuidingThePlayer.pdf#page=90)

The shown disposal-before-disguise and discovery/gunfire sequences end in “Opportunity Failed” and “Opportunity Missed”, respectively; the latter also shows target lockdown. These examples do not establish recovery after arbitrary abandonment, guide switching or re-entry. [PDF pp.93–97](https://media.gdcvault.com/gdceurope2016/presentations/Mette_Poedenphant_GuidingThePlayer.pdf#page=93)

**Proposed review template.** Choose a mission with two materially different viable approaches. Record the end goal, actor/item prerequisites, access rules, information cues and guide states separately. Define which changes remove an approach and which affect only player knowledge. Try starting without the hint, discovering it after progress, disabling guidance, removing a prerequisite, causing an alert, switching plans and attempting re-entry. Compare the displayed guide status with remaining world possibilities.

Retain the mission revision, initial state, event order, guide settings and visible messages. Ask unfamiliar players what they intend to try and why; keep those explanations separate from observed actions. Report state consistency, discoverability and player initiative independently. This template is unrun. The deck's prototype observations are qualitative and give no participant count or controlled comparison; its closing replay-success illustration is a press headline, not retention data. The account does not establish current World of Assassination behavior. [PDF p.111](https://media.gdcvault.com/gdceurope2016/presentations/Mette_Poedenphant_GuidingThePlayer.pdf#page=111)

## VALORANT: separate predicted views from authoritative results and visible feedback

**Historical simulation account.** Matt deWet and David Straily's [July 2020 netcode article](https://www.riotgames.com/en/news/peeking-valorants-netcode) describes server authority with local prediction. Buffering smooths uneven movement delivery while delaying observation. Fixed-rate movement/physics updates are separate from rendering; missing moves can trigger server prediction and subsequent client correction. Their blind peeking experiments varied server tick rate, latency, client frame rate and weapons. These developer-reported experiments are not a public benchmark or universal threshold. Ping alone does not describe queueing, simulation and presentation delay.

**Correctness and clarity differ.** Kevin Lee's [August 2020 hit-registration account](https://playvalorant.com/en-gb/news/dev/the-state-of-hit-registration/) distinguishes wrong shot resolution from misleading feedback. Immediate tracer/muzzle feedback appears after firing input; hit confirmation waits for the server. Rewound target positions/poses can differ from those visible when feedback arrives. Moving/crouching targets and delayed impact effects can create misleading overlap. Attaching effects to body parts was an experiment with its own cover-related ambiguity, not a shipped guarantee. The account acknowledges correctness bugs too; a confusing video is neither sufficient proof of a simulation fault nor grounds to dismiss one.

**Tuning is version-specific.** [Patch 6.02, February 2023](https://playvalorant.com/en-gb/news/game-updates/valorant-patch-notes-6-02/) reduced maximum rewind from 200 ms to 140 ms. Riot expected fewer apparent deaths behind cover against high-ping opponents, with possible hit-registration inaccuracy for those opponents. This is a historical fairness tradeoff, not evidence of today's configuration.

**Proposed test.** In a project-owned scenario, retain build, movement/weapon, network impairment, simulation/render rates and timeline uncertainty. Link input, predicted state, server evaluation, correction, result receipt and visible feedback frames. Judge authoritative invariants and feedback clarity separately; incomplete traces remain inconclusive. This unrun fixture complements [transport/application checks](work-orders.md#7-exercise-multiplayer-transport-under-impairment); it does not establish reconnect persistence or long-duration soak reliability.

## Legends of Runeterra: separate iteration success from merge readiness

**Historical production workflow.** [Guy Kisel's May 2021 account](https://www.riotgames.com/en/news/legends-runeterra-cicd-pipeline) distinguishes single-platform Iteration builds, which omitted extra validation, from full Merge Readiness builds required before merging. A successful Iteration run still set a failing commit status to discourage treating its narrower success as readiness.

Branch-specific test environments replaced shared sandboxes where developers could interfere with one another. Logical isolation did not require dedicated servers: servers hosted data for multiple environments. Each branch had its own pipeline. A JSON build plan recorded artifacts, hashes and dirty state to decide what needed rebuilding.

Regex-based failure analysis produced ambiguous false positives. The team moved failure definitions into build scripts, emitting structured JSON at the failure site for telemetry and notifications. These documented practices do not establish present access to Riot's internal systems or general performance gains.

**Proposed test.** Record build mode, revision, platform/game-version scope, omitted validations, logical environment and shared-server identity, artifact hashes and failure provenance. Iteration success must not satisfy an unrun merge gate. Compare source-emitted failure records with raw evidence instead of trusting either a keyword match or a structured label alone. Reuse the [build/artifact workflow](work-orders.md#8-build-a-release-bound-content-update-and-reconstruct-its-patch), with missing required results kept unknown. This synthetic contract is unimplemented; it does not prescribe Riot's branching strategy for GameMap.

## Rainbow Six Siege: author destruction as a gameplay surface with material rules

Make an opening useful and legible without requiring every visible fragment to become an authoritative physical object. Destruction changes the authored environment, so its visual, collision and gameplay representations need deliberate boundaries.

**Historical authoring method.** Julien L’Heureux's [GDC 2016 deck](https://media.gdcvault.com/gdc2016/Presentations/LHeureux_Julien_Art_Of_Destruction.pdf#page=21) describes destruction-ready modeling and artist training. Assets separate parts by physical material. Planar-surface cuts combine impact position, cutter inputs and material parameters; artists can author tiled texture-cutter motifs in UV space. Geometry decorations survive cutting into child surfaces at added CPU, rendering, memory and authoring cost; feature-bound decorations instead disappear when their supporting feature disappears. [PDF pp. 29–47](https://media.gdcvault.com/gdc2016/Presentations/LHeureux_Julien_Art_Of_Destruction.pdf#page=29)

Gameplay needs an explicit interpretation of when an object is broken, alongside navigation, visibility and acoustic updates. Simplified collision removes small holes and reduces hole tessellation, while shooting can use detailed surface geometry. Dynamic debris uses replacements and aggressive recycling rather than procedurally cut moving fragments. Asynchronous work can delay perception relative to destruction state; the deck describes pre-destruction synchronized to an animation's end. These are historical production choices, not universal physics requirements or present-day engine contracts. [PDF pp. 24–27, 52–55, 62–64](https://media.gdcvault.com/gdc2016/Presentations/LHeureux_Julien_Art_Of_Destruction.pdf#page=52)

**Damage is a separate authored consequence.** Ubisoft's [February 2020 Y5S1 announcement](https://www.ubisoft.com/en-gb/game/rainbow-six/siege/news-updates/1QkezaGoRkDWqcQ6duGvtk/dev-blog-explosions-shrapnel-in-y5s1) describes explosion-shape queries, entity-specific raycast points and damage-blocking metadata. Damage and destruction can have different shapes and ranges. The proposed shrapnel change would reduce damage according to the number of intervening destructible objects rather than let them cap its range; holes were intended to communicate damage direction. The article's realism and clarity claims are design goals, not measured improvements or verification of current behavior.

**Proposed workflow template.** Author one original wall assembly with material boundaries, decorative features, intended openings and explicit break-state rules. Preserve its source revision and cutter parameters. Compare repeated impacts and an explosion, recording visible geometry, movement collision, shooting queries, navigation/acoustic readiness and gameplay events separately. Ask whether players can infer which opening permits sight, traversal or damage before interpreting debris as evidence.

Retain the event timeline and distinguish accepted work, geometry completion and dependent-system readiness. Review intended exceptions rather than requiring exact visual/collision equality. Compare authored character with cost and complexity at the same project settings. This unrun template complements [navigation readiness](engine-operations.md#navigation-after-procedural-world-edits); neither source supplies a public RealBlast adapter, reusable game assets or a project-independent acceptance threshold.
