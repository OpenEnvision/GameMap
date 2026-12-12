# State persistence tests for action-conditioned world models

Test whether an earlier action changes both the rendered scene and the behavior available after a return visit. The procedure below uses one key, a locked door and two runs from the same checkpoint. It measures the effect of collecting the key while controlling the camera view and elapsed time.

## Design two histories with a common viewpoint

Use a scene where the key unlocks the door and remains collected after leaving the room. In run A collect it. In run B walk past it. Leave the key’s location out of view for the same interval, return to the same viewpoint and issue the same door interaction. Record any mismatch in timing or camera position.

| Observation | Run A, key collected | Run B, key untouched |
| --- | --- | --- |
| Floor on return | Key absent | Key present |
| Inventory before door interaction | One key | No key |
| Result of attempting entry | Door opens and the player passes | Door remains locked |

If the system renders an engine trajectory, score its depiction of the event and test the rule in the engine. The [GameNGen project](https://gamengen.github.io/) evaluates next-frame quality and the perception of short clips. This paired test instead measures the effect of a recorded action over a specified interval.

## Four distinct approaches

| Approach | Authoritative world representation | How actions take effect | Value for game development | Boundaries to validate |
| --- | --- | --- | --- | --- |
| Code worlds / `code-world-model` | Executable state, rules, transitions, and reward functions | Program execution updates state | Debuggable gameplay, rule discovery, search, and counterfactual testing | Whether generated code covers the rules; observation error and hidden state |
| Hybrid rendering / `hybrid-renderer` | An engine or program maintains state; a video model maintains visual context | The engine handles player input and converts it into structural conditioning | High-quality visuals from grayboxes and fast style exploration | Control deviation, identity preservation, end-to-end latency, GPU memory, and training data |
| Neural simulation / `neural-simulator`, `interactive-video` | A history of pixels, video tokens, or latents | A neural network predicts the next observation from actions and history | Interactive imagination, training environments, and experience exploration | Repeatable rules, counting, inventory, collision, and long-term drift |
| Explicit 3D scenes / `scene-generation` | Spatial assets such as splats, surfels, and meshes | Camera movement or scene editing; gameplay is implemented separately | Scene assets, level concepts, spatial exploration, and engine export | Mesh quality, walkability, collision, animation, and dynamic interaction |

Here, Coding World Model mainly means representing an external world in code. Meta FAIR's [CWM: An Open-Weights LLM for Research on Code Generation with World Models](https://arxiv.org/abs/2510.02387) instead learns how code and commands affect Python or container environment state. It is an execution-aware coding model. The meanings are related but should not be classified as the same game world generation architecture. Another easily confused example is [Code2World](https://arxiv.org/abs/2602.09856), which generates renderable code to predict the next GUI state. It is a GUI world model and is not included here as a game world paper.

## Test the claim with a return journey

Run the paired test in a project-owned scene with a documented reset procedure. For stochastic systems, sample multiple continuations from each history. Save the input sequence, checkpoint, return interval, screenshots and exposed state for each run.

| Result | Interpretation |
| --- | --- |
| Inventory is correct but the key reappears | Visual inconsistency |
| The player can enter without a key | Rule violation in the component responsible for entry |
| The model has no inventory readout | Inventory is unobserved. Report the visible key and door response separately |
| The system cannot restore the initial state | The paired comparison is unsupported. Record the reset limitation |

Repeat after reopening the scene to verify reset behavior. GameNGen’s [v1 discussion](https://arxiv.org/html/2408.14837v1#S7) identifies limited history and unvisited interactions as limitations. The tests above are proposed checks. No result for an individual model is implied.

## Measure both outcomes in each pair

[Valevski and colleagues](https://arxiv.org/abs/2408.14837) report a next-frame peak signal-to-noise ratio of 29.4 for GameNGen on DOOM. An image similarity score can remain high when a small key icon disappears. To measure the consequence for gameplay, score entry after the same input sequence in both histories. Count entry only if the character crosses the threshold.

Suppose 10 matched trials produce the following outcomes. These counts illustrate the calculation.

| Entry after pickup (A) | Entry without pickup (B) | Pairs | Meaning |
| --- | --- | --- | --- |
| Yes | No | 6 | Expected distinction |
| Yes | Yes | 2 | Entry allowed without the key |
| No | No | 1 | Entry denied even with the key |
| No | Yes | 1 | Reversed behavior |

After pickup, entry succeeds in `8/10` trials. Without pickup it succeeds in `3/10`. The difference is `8/10 − 3/10 = 0.5`. Counting each run independently gives `(8 + 7) / 20 = 75%` correct decisions. Only `6/10` pairs preserve both sides of the rule. An always-locked door would get half of the individual decisions right and no pair right.

Repeat the table with an immediate return, then after progressively longer absences. If the immediate condition already fails, inspect the pickup event and reset before blaming memory. To isolate visual cues, repeat with the inventory overlay hidden from the model when the interface permits. Record whether the key was still visible in any input. Successful entry with a visible inventory icon can be explained by the current frame alone.

For stochastic rollouts, state how continuations are paired. Pairing independent draws and reusing the same random stream answer different questions about joint success. Keep that choice fixed across delays and report missing observations separately.

## Suggested reading order

1. **Rules and planning:** WorldCoder → GIF-MCTS / CWMB → Code World Models for General Game Playing. Start with why programmatic world models need checks for transitions, legal actions, termination, and rewards.
2. **Modularity and uncertainty:** FactorSim → PoE-World. The former studies factorization when generating complete simulators from descriptions; the latter combines small programmatic experts to model stochastic dynamics.
3. **Persistent visual worlds:** Code World Model: Coding Agent as World Brain → Programmable World Model → CoDeR. Compare who maintains state, how events outside the camera view are handled, and how state becomes rendering controls.
4. **Deployable hybrid rendering interfaces:** Magpie → SolarRenderer → StreamRender-H3. Record input structure, first-frame and prompt requirements, chunks, history caches, hardware, and interaction latency.
5. **Comparisons:** Genie, GameNGen, DIAMOND, GameFactory, Oasis, and Genie 3. They help explain visual dynamics and action control, without automatically providing editable code worlds.
6. **Exportable spatial assets:** WonderWorld and Marble. Assess the mesh, collision, and interaction work needed for pipelines in Blender, Three.js, Unity, UE, and other tools. For splat-based delivery, inspect [source-pinned edit/export/import boundaries](../assets/validation.md#gaussian-splat-editing-and-delivery): preserved project state, baked transforms, actual format versions and separate collision acceptance.

## Research results versus released artifacts

The following release information comes from documentation and source snapshots. No model or engine was executed. The [coverage ledger](../evaluation/review-coverage.md) lists abstract-only reviews and unavailable sources.

- **CWM / World Brain:** the official [environment notes](https://github.com/buaacyw/code-world-model/blob/17fa82ba2fb8168aa0d30fc51a1d1d0ebbc9180b/ENVIRONMENT.md) explicitly list MiniMax-H3 Ref2VA inference components, LoRAs, and proxy examples as public. The underlying game code that creates proxies cannot be redistributed. It should not be described as a fully open-source agent world engine.
- **Programmable World Model:** the [inspected repository roadmap](https://github.com/AlayaLab/PWM/blob/0286dc7a193a99f84c29f8d25fc67976311d0833/README.md#L29-L34) leaves inference code and pretrained weights unchecked; its snapshot tree contains a README and teaser asset. The catalog labels it a paper rather than a fully released framework.
- **CoDeR:** the [paper v1 abstract](https://arxiv.org/abs/2609.26458v1) states that code and model weights will be made publicly available. This establishes a release plan, not a completed release.
- **SolarRenderer:** [code at a2371eae](https://github.com/Enderfga/SolarRenderer/tree/a2371eaecff9a8ab378b5ec36199c5863d138074) is Apache-2.0, but [LoRA weights](https://huggingface.co/Enderfga/SolarRenderer/blob/main/LICENSE) use the MiniMax H3 Community License, whose territory excludes the EU, UK, Republic of Korea, and US. The [dataset](https://huggingface.co/datasets/Enderfga/SolarRenderer-Data) mixes licenses: UnrealZoo clips are CC BY-NC 4.0 and held-out engine recordings are research-only. Read component terms before reuse. Control/four-step LoRAs include causal variants; the [usage guide](https://github.com/Junchao-cs/SolarWM/blob/552cea30c8b1406c1f2c36c37dc233588d623306/docs/solar_renderer.md) specifies separate environments and GPU requirements.
- **SolarWM:** the [stage matrix at 552cea30](https://github.com/Junchao-cs/SolarWM/blob/552cea30c8b1406c1f2c36c37dc233588d623306/README.md) lists all three stages for Wan2.2-5B and MiniMax-H3; Wan2.2-14B and LTX-2.5 later stages are forthcoming. Backbones require separate runtimes. The main data repository contains annotations and indexes, with latent payloads in separate repositories and the full processed training-video corpus obtained by reconstruction or approved access. Unified interfaces do not imply stage parity, a bundled raw corpus, or common licenses. The [main dataset](https://huggingface.co/datasets/junchaoh-cs/SolarWM-Data) and [H3 weight repository](https://huggingface.co/junchaoh-cs/SolarWM-H3-33B) currently require agreement to share contact information; these access gates are separate from component licenses.
- **GameFactory:** the [inspected repository](https://github.com/KlingAIResearch/GameFactory/tree/0f2a38fede2d42251d6a6269d6c882b23cd0adbe) contains GF-Minecraft documentation and detection/visualization utilities. The paper describes action-control modules, but the checked release does not establish a full training/inference pipeline or model weights.
- **Oasis:** the [project](https://oasis-model.github.io/) distinguishes its larger hosted demo from the MIT-licensed [500M checkpoint](https://huggingface.co/Etched/oasis-500m) and [inference code](https://github.com/etched-ai/open-oasis/tree/f59deef2c019c212bd0c5a3a5b986a51f3701847). The [current weight-access page](https://huggingface.co/Etched/oasis-500m) requires agreement to share contact information; this access gate is separate from the MIT license. The [pinned generation script](https://github.com/etched-ai/open-oasis/blob/f59deef2c019c212bd0c5a3a5b986a51f3701847/generate.py#L56-L63) uses an initial frame and action sequence; it is not evidence that the complete live demo interface or training pipeline is released.
- **Marble:** the [official introduction](https://www.worldlabs.ai/blog/marble-world-model) supports splat, visual mesh, and collision mesh export. This provides spatial assets, without establishing that complete rules or quest systems have been generated. The [web-app mesh guide](https://docs.worldlabs.ai/marble/export/mesh) associates collider export with Standard and high-quality textured GLB export with Pro; [web-app and World API billing](https://docs.worldlabs.ai/marble/support/account-billing) are separate. These documented tiers do not establish account eligibility, actual export or API entitlement.

**Access and reuse.** The 2026-10-19 review could confirm only CoDeR’s release plan. GameFactory’s data and code terms remained unclear. The reviewers did not accept access conditions or download the gated Oasis or SolarWM files.

**Latency.** StreamRender-H3’s [pinned measurements](https://github.com/NVlabs/Sana/blob/33bfd79c500aee1ff3cb3e24068fe6728761a0e6/Sol-Engine/StreamRender-H3/assets/streaming_render_latency_v6.json) and [pinned hardware descriptions](https://github.com/NVlabs/Sana/blob/33bfd79c500aee1ff3cb3e24068fe6728761a0e6/Sol-Engine/StreamRender-H3/index.html#L248-L252) describe diffusion rendering on eight GB200s and decoding on one GB200. Separate stage medians cannot establish input-to-display latency. The [runtime README](https://github.com/NVlabs/Sana/blob/0527465fdcbbf27180a76419a4e73643aa1aac73/models/streamrender_h3/README.md) and [weight card](https://huggingface.co/Efficient-Large-Model/StreamRender-H3) list MiniMax terms for H3-derived weights, Apache-2.0 for Qwen and MIT for TAE. Engine and asset notices apply separately.

**Experimental scope.** [FactorSim v2](https://arxiv.org/html/2409.17652v2) evaluates eight 2D Pygame games and generates task code for object state and rewards in CLIPort. [Magpie v1](https://arxiv.org/html/2608.27168v1) reports about 620 ms per 20-frame chunk for a 5B renderer at 1280 × 768 on one H100, excluding the initial 17-frame chunk. Its 32.2 compute FPS after warm-up and estimated 1.55 seconds from action to generated feedback in the 24 FPS pipeline measure different properties.

**Session limits.** Genie 3’s [August 2025 research announcement](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) discusses persistence over several minutes. At review, [current Project Genie help](https://support.google.com/labs/answer/16875695?hl=en) specified 60-second exploration sessions for eligible adult Google AI Ultra users with personal accounts in supported regions. A video download provides no editable level. Check access conditions before planning a test.

## Choose a world representation

Select the representation by the artifact the receiving project needs. For example, a town with persistent quests requires a component that saves inventory and quest flags. A generated environment can supply the streets and buildings while the game owns these transitions.

| Required output | Acceptance check |
| --- | --- |
| Playable game | Save, reload and replay a quest. Inspect entity identities, collision, item use and irreversible events |
| Interactive video | Repeat camera moves after occlusion. Measure input-to-display latency, first-frame time, chunk throughput, concurrency and memory under stated hardware and buffering conditions |
| Editable scene | Reopen the export in the target engine. Check scale, transforms, visible surfaces and walkable openings |
| Simulator for planning | Compare legal actions, transitions and rewards with reference traces. Record whether rules can be changed without retraining |

For Marble, the [mesh-export guide](https://docs.worldlabs.ai/marble/export/mesh) distinguishes the simplified collider from the visual mesh. Keep the original export, test passage through each opening and record any mesh repairs. CWMB, CombatStateBench and SolarRenderer address different aspects of evaluation, respectively dynamics and planning, entity state and structural fidelity.

## Classification of the current 20 entries

| Subcategory | Count | Entries |
| --- | ---: | --- |
| Code state and program induction | 8 | CWM / World Brain, Programmable World Model, CoDeR, WorldCoder, GIF-MCTS, General Game Playing, PoE-World, FactorSim |
| Standalone hybrid renderers | 3 | SolarRenderer, StreamRender-H3, Magpie |
| Interactive video and neural simulation | 7 | SolarWM, Genie, Genie 3, GameNGen, DIAMOND, GameFactory, Oasis |
| Explicit 3D scene generation | 2 | WonderWorld, Marble |

Counts follow each entry's main research contribution. Tags can span categories: CWM / World Brain, for example, is a code world that also uses hybrid rendering.
