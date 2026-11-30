# Awesome AI Game Development

> Pick a tool after checking what it can hand back to your game project.

This catalog lists **143 resources** across engines, assets, coding agents, production, and research. Review dates appear with each entry. Check the source and released version before acting on an integration note.

- [Interactive GameMap website — GitHub Pages](https://openenvision.github.io/GameMap/)
- [A playable Three.js prototype for testing game rules](./docs/guides/practical-guide.md)
- [Production research: interfaces, evidence and generative-service boundaries](./docs/production/overview.md)
- [Game examples: playable builds and creator sources](https://openenvision.github.io/GameMap/examples/)
- [Coding agents: skills, engine bridges, and evaluations](./docs/ecosystem/agents.md)
- [Testing library: games, AI environments, assets, rigs, and motion data](./docs/reference/testing-library.md)
- [Contributing and data maintenance](./CONTRIBUTING.md) · [Structured JSON](./resources.json)

## How to read the map

| Layer | What it addresses | Evidence to look for |
| --- | --- | --- |
| Model / coding agent / harness | Reasoning, code changes, and tool execution | Actual tools, runtime feedback, and supported tasks |
| Skill / MCP / CLI | Domain knowledge and engine editing | Real SKILL.md files, protocols, and editor operations |
| Framework / tool | Organizing generation or completing a production task | Inputs, outputs, project formats, and release status |
| Benchmark | Repeatable development evaluation | Tasks, scoring scripts, environments, and versions |
| Paper / world model | Executable state, neural simulation, or hybrid rendering | World representation, action interface, long-term consistency, and public availability |

**Example.** If you need to replace one rigged character, check the source format, the included textures and animation, and whether your engine can open the exported asset. Use the detail section of a candidate to find its deliverables before trying the demo. For a study of game agents, start from the action interface and the available evaluation artifacts. A world-model recording can show what the renderer produced from a specific input; it leaves scene editing and game-state access to be checked separately.

## Contents

- [1. Agents & engine bridges](#agents) — 21 resources
- [2. Engines & rendering](#engines) — 14 resources
- [3. 2D art & sprites](#2d) — 7 resources
- [4. 3D assets & animation](#3d) — 18 resources
- [5. Audio & voice](#audio) — 15 resources
- [6. Game creation & design](#production) — 19 resources
- [7. Runtime AI & NPCs](#runtime) — 3 resources
- [8. Testing & QA](#testing) — 18 resources
- [9. Publishing](#publishing) — 8 resources
- [10. World models](#world) — 20 resources

<a id="agents"></a>

## Agents & engine bridges

### Agent

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [OpenAI Codex](https://learn.chatgpt.com/docs/codex/cli) | A general-purpose coding agent for reading, editing, running commands, and reviewing code in a local repository. | Tools & platforms | Planning / Coding / Testing / Shipping |
| [Claude Code](https://code.claude.com/docs/en/overview) | A coding agent that reads and edits projects, runs tools, and supports skills, hooks, and MCP through terminal and IDE interfaces. | Tools & platforms | Planning / Coding / Testing / Shipping |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Google's open-source terminal coding agent with file access, shell tools, extensions, and MCP support. | Tools & platforms | Planning / Coding / Testing |
| [OpenCode](https://opencode.ai/docs/) | An open-source coding agent with multiple model providers, Plan / Build modes, and project instructions. | Tools & platforms | Planning / Coding / Testing |
| [Cline](https://github.com/cline/cline) | An open-source coding agent with multiple models, Plan / Act modes, project rules, and MCP support. | Tools & platforms | Planning / Coding / Testing |
| [Aider](https://github.com/Aider-AI/aider) | A terminal AI pair-programming tool built around repository maps, Git changes, and lint and test feedback. | Tools & platforms | Coding / Testing |
| [Cursor](https://cursor.com/docs/agent/overview) | Use Cursor’s editor agent to navigate a game codebase, edit files, and run local builds or tests. | Tools & platforms | Planning / Coding / Testing |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode) | Use IDE agent mode for multi-file game-code changes and terminal-assisted verification. | Tools & platforms | Coding / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[OpenAI Codex](https://learn.chatgpt.com/docs/codex/cli)**

Useful as the main code execution loop for a game project: break down gameplay, maintain scripts, run builds, and inspect failures. Engine integration still requires a CLI, editor bridge, or MCP server; compiling successfully does not establish that a game is playable.

Tags: `CLI` · `General-purpose agent` · `Code review` · `MCP` · `Skills`. Source reviewed: 2026-10-18. Further reading: [Official game workflow](https://learn.chatgpt.com/use-cases/browser-games)

**[Claude Code](https://code.claude.com/docs/en/overview)**

Can develop game scripts, migrate architecture, troubleshoot builds, and connect to Unity, Godot, or UE through community MCP servers. Use CLAUDE.md, skills, and editor state together; one MCP demonstration does not establish complete engine automation.

Tags: `CLI` · `General-purpose agent` · `MCP` · `Skills` · `Hooks`. Source reviewed: 2026-10-18. Further reading: [Official repository and examples](https://github.com/anthropics/claude-code)

**[Gemini CLI](https://github.com/google-gemini/gemini-cli)**

Can help understand game projects, edit scripts, and drive editors through MCP. The official README states that Antigravity CLI replaced Gemini CLI for unpaid-tier and Google One users on June 18, 2026, and that Gemini CLI is not optimized for the latest Gemini models. Check the account-specific migration guidance before choosing this entry point.

Tags: `CLI` · `Google` · `MCP` · `Open source` · `Migration guidance`. Source reviewed: 2026-10-18. Further reading: [Official documentation](https://geminicli.com/docs/)

**[OpenCode](https://opencode.ai/docs/)**

Useful for planning and editing game projects with independently selected providers and models. Pin V1 or V2: the V2 migration guide documents incompatible plugin/server APIs, external-directory access allowed by default, and no running LSP or LSP diagnostics despite accepted configuration. Validate permissions, MCP integrations, and compiler/test feedback for the chosen version; editor and gameplay inspection still require separate tools.

Tags: `CLI` · `Multiple models` · `Plan / Build` · `Open source` · `AGENTS.md`. Source reviewed: 2026-10-18. Further reading: [Source code](https://github.com/anomalyco/opencode) · [V1 to V2 migration boundaries](https://opencode.ai/v2/docs/migrate-v1/)

**[Cline](https://github.com/cline/cline)**

Useful for reviewing and editing game code in an IDE or CLI, with build output and MCP editor tools in the feedback loop. Reuse .clinerules and skills to capture engine conventions; editor operations depend on the specific bridge service.

Tags: `IDE` · `CLI` · `Multiple models` · `MCP` · `Plan / Act`. Source reviewed: 2026-10-18. Further reading: [Documentation](https://docs.cline.bot/)

**[Aider](https://github.com/Aider-AI/aider)**

Useful for changes across files, refactoring, and testable logic in existing game projects, with model options including DeepSeek. It accepts supplied screenshots with a vision-capable model. Its code editing workflow does not directly control Unity, UE, or Blender editors; automated screenshot capture and game interaction need a separate setup.

Tags: `CLI` · `Git` · `Repository map` · `Multiple models` · `Refactoring`. Source reviewed: 2026-10-19. Further reading: [User documentation](https://aider.chat/docs/) · [Screenshot and image input](https://github.com/Aider-AI/aider/blob/5dc9490bb35f9729ef2c95d00a19ccd30c26339c/aider/website/docs/usage/images-urls.md#L11-L27)

**[Cursor](https://cursor.com/docs/agent/overview)**

Use project rules to record the engine version, build commands, and code conventions, then review the file diff and verify gameplay in the engine. Terminal behavior depends on the configured execution mode. Cloud agents have a separate environment and setup.

Tags: `Coding agent` · `IDE` · `Project rules` · `Terminal`. Source reviewed: 2026-11-26. Further reading: [Cursor editor download](https://cursor.com/download) · [Cursor terminal integration](https://cursor.com/help/ai-features/terminal)

**[GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode)**

Copilot can propose edits, suggest terminal commands, and iterate on errors. Use the local engine or build runner to validate scripts, scenes, and gameplay. IDE support, credit limits, and administrator policies affect available features.

Tags: `Coding agent` · `VS Code` · `IDE` · `MCP`. Source reviewed: 2026-11-26. Further reading: [GitHub Copilot plans and availability](https://docs.github.com/en/copilot/get-started/plans) · [Copilot IDE integrations](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide)

</details>

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [OpenHands Software Agent SDK](https://github.com/OpenHands/software-agent-sdk) | A programmable development framework for agents, tools, conversations, workspaces, and server interfaces. | Tools & platforms | Planning / Coding / Testing |
| [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) | Embed Claude Code's tool loop, permissions, sessions, and extensions in Python or TypeScript applications. | Tools & platforms | Planning / Coding / Testing |
| [mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent) | A minimal shell-based coding-agent research baseline designed for modification and trace inspection. | Research & benchmarks | Coding / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[OpenHands Software Agent SDK](https://github.com/OpenHands/software-agent-sdk)**

Useful for wrapping builds, scene inspections, and tests as agent tools. The Python SDK supports local and remote workspaces; the checked TypeScript client is alpha and supports remote conversations through Agent Server only. Pin client/server versions rather than assuming interface parity. Game-specific tools and acceptance checks still need to be supplied.

Tags: `SDK` · `Python` · `TypeScript` · `Workspaces` · `Reproducible experiments`. Source reviewed: 2026-10-19. Further reading: [SDK documentation](https://docs.openhands.dev/sdk) · [TypeScript client scope and stability](https://github.com/OpenHands/software-agent-sdk/blob/3f3294581ebf40f3bbe5b96aec1d28b7fec96226/clients/typescript/README.md#L1-L19)

**[Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)**

Runs the Claude Code binary and tool loop inside a process you operate, with Python or TypeScript APIs for permissions, sessions, hooks, and MCP. It can support game-specific repair and validation services, but domain tools, scoring rules, and runtime environments must be supplied. This differs from a Client SDK for direct model calls; the official overview also specifies Anthropic Commercial Terms and separate authentication constraints.

Tags: `SDK` · `Python` · `TypeScript` · `MCP` · `Hooks`. Source reviewed: 2026-10-18.

**[mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent)**

Useful for isolating model, prompt, and environment effects in game code generation and repair, or wrapping headless engine commands. Its minimal loop executes commands in independent subprocesses rather than a persistent shell, so working-directory and environment setup must be carried into each command or script. It is a general software-engineering baseline; playability, visuals, and physics require additional validation.

Tags: `Research baseline` · `Shell` · `Harness` · `Traces` · `Open source`. Source reviewed: 2026-10-18. Further reading: [Predecessor: SWE-agent](https://github.com/SWE-agent/SWE-agent)

</details>

### Skill

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Unity-MCP Operator Guide](https://github.com/CoplayDev/unity-mcp/blob/main/unity-mcp-skill/SKILL.md) | A practical MCP for Unity skill: inspect editor state, act, wait for compilation and domain reload, then verify results. | Tools & platforms | Coding / Scenes / Testing |
| [Unity Agent Plugin](https://docs.unity.com/en-us/ai/unity-plugin/about-unity-plugin) | Unity-maintained project skills give general coding agents engine-specific context. | Tools & platforms | Planning / Coding / Scenes / Testing / Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Unity-MCP Operator Guide](https://github.com/CoplayDev/unity-mcp/blob/main/unity-mcp-skill/SKILL.md)**

Defines resource-first scene operations and requires checking compilation, domain reload, tool readiness, and blocking reasons before further edits. Script changes are followed by console and screenshot checks. This is a procedure source for MCP for Unity, not an installed or tested integration here; examples and parameters depend on bridge, Unity, UI, and input-system versions.

Tags: `Unity` · `Skills` · `MCP` · `Compilation feedback` · `Skill source`. Source reviewed: 2026-10-18.

**[Unity Agent Plugin](https://docs.unity.com/en-us/ai/unity-plugin/about-unity-plugin)**

Provides Claude Code, Codex, and Grok with skills for 2D, UI, rendering, navigation, physics, multiplayer, and other tasks, connected to Unity CLI and MCP controls. Unity requires version 6.0 or later. The current CLI MCP mode replaces MCP in the older assistant package; follow the documentation for the version in use.

Tags: `Official` · `Agent Skills` · `Unity` · `CLI` · `MCP`. Source reviewed: 2026-10-18. Further reading: [Skill source](https://github.com/Unity-Technologies/unity-agent-plugin/tree/main/skills) · [CLI / MCP migration](https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli)

</details>

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [AGENTS.md](https://agents.md/) | An open Markdown format for giving coding agents build commands, test rules, and project conventions. | Guides & examples | Planning / Coding / Testing / Shipping |
| [Agent Skills](https://agentskills.io/home) | An open format that packages domain workflows as SKILL.md instructions, scripts, and reference materials. | Guides & examples | Planning / Coding / Assets / Scenes / Testing / Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[AGENTS.md](https://agents.md/)**

Game projects can record engine versions, launch commands, directory rules, asset import conventions, and acceptance checks to reduce environment guesswork. This is a project instruction format rather than an agent runtime; discovery and configuration vary by client.

Tags: `Project instructions` · `Project conventions` · `Open format` · `Context`. Source reviewed: 2026-10-18.

**[Agent Skills](https://agentskills.io/home)**

Useful for repeatable game tasks such as sprite normalization, GLB export, scene inspection, and regression testing, with domain knowledge loaded as needed. Skills provide procedures and resources; engine control still requires tools, dependencies, and a compatible client.

Tags: `Skills` · `Open format` · `Workflows` · `Progressive loading`. Source reviewed: 2026-10-18.

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [OpenHands · Agent Canvas](https://github.com/OpenHands/OpenHands) | An open-source development console for managing local, remote, and cloud agent environments. | Tools & platforms | Planning / Coding / Testing / Shipping |
| [MCP for Unity](https://github.com/CoplayDev/unity-mcp) | A community MCP bridge connecting general-purpose coding agents to the Unity Editor. | Tools & platforms | Coding / Assets / Scenes / Testing / Shipping |
| [Godot MCP · Coding-Solo](https://github.com/Coding-Solo/godot-mcp) | A community MCP server for launching Godot, running projects, reading logs, and performing basic scene operations. | Tools & platforms | Coding / Scenes / Testing |
| [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) | A Blender add-on and MCP server for agent-driven modeling, materials, Python execution, and visual feedback. | Tools & platforms | Coding / Assets / Scenes / Testing |
| [Unreal MCP · chongdashu](https://github.com/chongdashu/unreal-mcp) | A Python MCP server and UE C++ plugin connecting agents to Actors, Blueprints, and viewport controls. | Tools & platforms | Coding / Scenes / Testing |
| [MCP Unity Editor](https://github.com/CoderGamester/mcp-unity) | A community MCP bridge for querying, editing, and testing Unity projects. | Tools & platforms | Coding / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[OpenHands · Agent Canvas](https://github.com/OpenHands/OpenHands)**

Can centralize multi-agent tasks, environments, and execution records for game projects. The repository provides the Agent Canvas frontend and orchestration entry point; the core tool loop and Agent Server live in a separate SDK repository. Game automation still requires engine tools.

Tags: `Agent Canvas` · `Environments` · `Multi-agent` · `Open source` · `Orchestration`. Source reviewed: 2026-10-18. Further reading: [Core SDK](https://github.com/OpenHands/software-agent-sdk)

**[MCP for Unity](https://github.com/CoplayDev/unity-mcp)**

Exposes editor operations for scenes, GameObjects, C# scripts, assets, and tests. The checked installation source declares Unity 2021.3 LTS or newer, plus Python 3.10+ and uv. These are declared requirements, not versions tested here. The project is independent of Unity Technologies; pin bridge/editor versions and validate compilation, screenshots, and PlayMode tests.

Tags: `Unity` · `MCP` · `Editor bridge` · `Community project` · `C#`. Source reviewed: 2026-10-19. Further reading: [Installation and tool documentation](https://coplaydev.github.io/unity-mcp/) · [Pinned installation requirements](https://github.com/CoplayDev/unity-mcp/blob/aa5fc638d623f56178d50329d9ad8c541a57fe66/website/docs/getting-started/install.md#L13-L17)

**[Godot MCP · Coding-Solo](https://github.com/Coding-Solo/godot-mcp)**

Supports project execution, debug output capture, scene and node creation, Sprite2D texture loading, and some 3D MeshLibrary operations. It can give agents feedback from real projects; these interfaces do not provide complete visual playtesting or every editor feature. At the checked commit, the server keeps one active project process and sends kill before spawning another without awaiting prior exit. Stop returns after sending a kill request rather than waiting for process exit; natural exit clears the handle used by get_debug_output. Archive output separately for reliable crash evidence.

Tags: `Godot` · `MCP` · `GDScript` · `Runtime logs` · `Scenes`. Source reviewed: 2026-10-18. Further reading: [Pinned implementation and lifecycle limits](https://github.com/Coding-Solo/godot-mcp/blob/1209744fad78f3998f98c7394fd0f6ef50da5281/src/index.ts#L1053-L1215)

**[MCP for Blender](https://github.com/ahujasid/mcp-for-blender)**

Useful for 3D game assets and scene prototypes with viewport feedback. Formerly blender-mcp, this community bridge can execute arbitrary Python inside Blender; use trusted tasks and saved copies. The checked documentation distinguishes default minimal usage telemetry from opt-in creative-content collection; DISABLE_TELEMETRY=true disables both. Review the opt-in data terms before enabling content capture. Validate topology, scale, UVs, collision, and exports separately.

Tags: `Blender` · `MCP` · `Python` · `3D assets` · `Community project`. Source reviewed: 2026-10-19. Further reading: [Telemetry defaults and controls](https://github.com/ahujasid/mcp-for-blender/blob/25e1fe008fc523b1a947c6f3d28510a362a0f06e/README.md#L808-L842) · [Opt-in content and data terms](https://github.com/ahujasid/mcp-for-blender/blob/25e1fe008fc523b1a947c6f3d28510a362a0f06e/TERMS_AND_CONDITIONS.md)

**[Unreal MCP · chongdashu](https://github.com/chongdashu/unreal-mcp)**

Covers Actor transforms, Blueprint classes and components, some node graphs, and editor camera operations. The README declares Unreal Engine 5.5+ and Python 3.12+ and supplies a UE5.5 example; later-version compatibility is not independently tested here. The author marks it experimental and advises against production use. Pin versions and verify supported operations individually.

Tags: `Unreal Engine` · `MCP` · `Blueprint` · `Experimental` · `Editor bridge`. Source reviewed: 2026-10-18. Further reading: [Tool documentation](https://github.com/chongdashu/unreal-mcp/tree/main/Docs)

**[MCP Unity Editor](https://github.com/CoderGamester/mcp-unity)**

Exposes scenes, GameObjects, components, Prefabs, logs, Unity Test Runner, and other editor operations to MCP clients. This community tool is separate from Unity's official plugin. Its README warns that entering Play Mode with domain reload can disconnect the bridge; check the installed version, test configuration, and actual results. Editor automation alone does not establish correct gameplay.

Tags: `Unity` · `MCP` · `Editor automation` · `Community tool`. Source reviewed: 2026-10-18.

</details>

<a id="engines"></a>

## Engines & rendering

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) | A React renderer for Three.js that brings component-based, declarative scenes into the React ecosystem. | Tools & platforms | Planning / Coding / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction)**

Useful for combining web HUDs, application state, and 3D scenes, with pmndrs tools for loading, interaction, and debugging. It does not supply every game system; match React, Fiber, and Three.js versions and define clear boundaries for per-frame simulation.

Tags: `Three.js` · `React` · `R3F` · `pmndrs` · `Declarative scenes`. Source reviewed: 2026-10-18. Further reading: [Source code](https://github.com/pmndrs/react-three-fiber)

</details>

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Three.js · Examples](https://threejs.org/examples/) | Official runnable Three.js graphics examples with their HTML and JavaScript source. | Guides & examples | Coding / Assets / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Three.js · Examples](https://threejs.org/examples/)**

Provides minimal references for loaders, lighting, materials, animation, and rendering techniques to adapt into game scenes. The website and dev branch change continuously; keep source, addons, and runtime on the same release rather than mixing example versions.

Tags: `Three.js` · `Official examples` · `Materials` · `Loaders` · `Runnable source`. Source reviewed: 2026-10-18. Further reading: [Example source](https://github.com/mrdoob/three.js/tree/dev/examples)

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Godot Engine](https://docs.godotengine.org/en/stable/) | An open-source 2D and 3D game engine for creating scenes, gameplay scripts, interfaces, and runnable projects. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Unity](https://docs.unity3d.com/Manual/index.html) | A game engine for building 2D and 3D projects with an editor, C# scripting, rendering, physics, and asset workflows. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Unreal Engine](https://dev.epicgames.com/documentation/en-us/unreal-engine) | A game engine for creating interactive projects with C++, Blueprints, rendering, animation, physics, and packaging workflows. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Three.js](https://github.com/mrdoob/three.js) | A JavaScript 3D rendering library for browsers, with scenes, cameras, materials, and loaders. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Phaser](https://www.phaser.io/oss/docs/phaser/getting-started/installation) | A JavaScript framework for building 2D browser games with scenes, animation, input, and collision systems. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [FastNoise Lite](https://github.com/Auburn/FastNoiseLite) | A portable noise library for procedural terrain and material inputs. | Tools & platforms | Coding / Assets |
| [GDevelop AI & MCP](https://gdevelop.io/features) | A visual 2D and 3D game engine with an integrated AI helper and an official MCP connection for coding agents. | Tools & platforms | Coding / Scenes / Testing / Shipping |
| [Bevy](https://bevy.org/) | Build 2D and 3D games in Rust with Bevy’s entity-component system, renderer, and plugins. | Tools & platforms | Coding / Scenes |
| [GameMaker](https://gamemaker.io/en) | Author 2D games with GameMaker’s room editor, GameMaker Language, and visual scripting. | Tools & platforms | Coding / Scenes / Shipping |
| [Roblox Studio](https://create.roblox.com/docs/studio) | Build and playtest 3D Roblox games in Studio with Luau scripts and device emulation. | Tools & platforms | Coding / Scenes / Testing / Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Godot Engine](https://docs.godotengine.org/en/stable/)**

Provides authoritative context for GDScript, C#, scene, and resource APIs, helping agents connect script changes to running scenes. Pin the engine version and use matching documentation; stable and development branches are not interchangeable.

Tags: `Godot` · `GDScript` · `Scenes and nodes` · `Official documentation` · `Open source`. Source reviewed: 2026-10-18. Further reading: [Engine source](https://github.com/godotengine/godot) · [Official examples](https://github.com/godotengine/godot-demo-projects)

**[Unity](https://docs.unity3d.com/Manual/index.html)**

Provides agents with concrete C# and editor project constraints, plus 2D and 3D workflows and versioned package references. Pin the Editor, render pipeline, and Package Manager versions together; the Unity name alone does not establish API or material compatibility.

Tags: `Unity` · `C#` · `Official documentation` · `Editor` · `Package Manager`. Source reviewed: 2026-10-18. Further reading: [Official example source](https://github.com/Unity-Technologies/2d-techdemos)

**[Unreal Engine](https://dev.epicgames.com/documentation/en-us/unreal-engine)**

Provides authoritative context for UE projects and asset systems, with official samples illustrating complex gameplay architecture. GitHub source access requires linked Epic and GitHub accounts and the relevant authorization steps; Epic also documents a Perforce route for licensees. Source availability does not imply an open-source license.

Tags: `Unreal Engine` · `C++` · `Blueprint` · `Official documentation` · `Authorized source access`. Source reviewed: 2026-10-18. Further reading: [Source access instructions](https://dev.epicgames.com/documentation/en-us/unreal-engine/downloading-source-code-in-unreal-engine) · [Engine source (authorization required)](https://github.com/EpicGames/UnrealEngine)

**[Three.js](https://github.com/mrdoob/three.js)**

Lets agents build browser-testable 3D prototypes directly in TypeScript or JavaScript and inspect APIs through source and examples. Game loops, physics, navigation, saves, and other systems need separate design or integration. Validate WebGL and WebGPU paths individually.

Tags: `Three.js` · `JavaScript` · `WebGL` · `WebGPU` · `Rendering library`. Source reviewed: 2026-10-18. Further reading: [Official manual](https://threejs.org/manual/) · [Official examples](https://threejs.org/examples/)

**[Phaser](https://www.phaser.io/oss/docs/phaser/getting-started/installation)**

Start a 2D browser game with the current Phaser 4 installation guide, then use the matching framework documentation for scenes, input, physics and rendering. Existing Phaser 3 projects can use the versioned tutorial and official migration guide. Confirm input, restart behavior and lifecycle handling in the browser.

Tags: `Phaser` · `2D` · `JavaScript` · `Browser games` · `Arcade Physics`. Source reviewed: 2026-11-26. Further reading: [Framework source](https://github.com/phaserjs/phaser) · [Official documentation](https://docs.phaser.io/) · [Official Phaser 3 tutorial](https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game) · [Phaser 3 to Phaser 4 migration guide](https://phaser.io/news/2026/04/migrating-from-phaser-3-to-phaser-4-what-you-need-to-know)

**[FastNoise Lite](https://github.com/Auburn/FastNoiseLite)**

Provides 2D/3D sampling, fractals and domain warping across multiple languages under MIT. These are generation primitives: meshing, erosion, persistent world state and meaningful level design require additional systems.

Tags: `Procedural generation` · `Noise` · `Terrain`. Source reviewed: 2026-10-18.

**[GDevelop AI & MCP](https://gdevelop.io/features)**

Turn a feature request into editable scenes, objects, behaviors and event logic, then preview the game or ask an agent to run gameplay tests. GDevelop also exports games for web, mobile and desktop. The MCP connection requires the desktop editor to remain open on the same computer; event generation and asset searches use online services and require sign-in. Review and save the changes in the editor before exporting.

Tags: `GDevelop` · `Visual game editor` · `AI-assisted development` · `MCP`. Source reviewed: 2026-11-24. Further reading: [Official MCP setup and workflow](https://wiki.gdevelop.io/gdevelop5/interface/ai/mcp/) · [Engine source](https://github.com/4ian/GDevelop)

**[Bevy](https://bevy.org/)**

Bevy provides 2D and 3D rendering, scene loading, animation, and glTF support. For an existing game, match the examples and migration guides to the Bevy version in Cargo.lock. The engine code is dual-licensed under MIT or Apache-2.0. Check the asset credits before copying example artwork or audio.

Tags: `Rust` · `ECS` · `Game engine` · `Open source` · `WebAssembly`. Source reviewed: 2026-11-26. Further reading: [Bevy engine source](https://github.com/bevyengine/bevy) · [Bevy official examples](https://bevy.org/examples/) · [Bevy sample asset credits](https://github.com/bevyengine/bevy/blob/main/CREDITS.md)

**[GameMaker](https://gamemaker.io/en)**

GameMaker supports code and visual scripting for objects, rooms, and gameplay. Its free edition is for non-commercial use. Commercial releases require a qualifying license, and console export has separate tier and platform requirements.

Tags: `Game engine` · `GML` · `2D` · `Visual scripting`. Source reviewed: 2026-11-26. Further reading: [GameMaker manual](https://manual.gamemaker.io/) · [GameMaker commercial and console licenses](https://gamemaker.io/en/help/articles/how-to-upgrade-your-gamemaker-licence)

**[Roblox Studio](https://create.roblox.com/docs/studio)**

Studio supports scene building, scripting, collaboration, and playtesting before you publish within Roblox. New cloud projects are private by default. Public release depends on the account’s eligibility, publishing settings, and platform requirements.

Tags: `Game engine` · `Luau` · `Roblox` · `Playtesting` · `UGC`. Source reviewed: 2026-11-26. Further reading: [Roblox Studio testing modes](https://create.roblox.com/docs/studio/testing-modes) · [Publish Roblox games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places)

</details>

### Community

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Epic Developer Community · UE](https://dev.epicgames.com/community/unreal-engine) | Epic's UE community hub for author tutorials, learning materials, and version-specific discussions. | Guides & examples | Planning / Coding / Assets / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Epic Developer Community · UE](https://dev.epicgames.com/community/unreal-engine)**

Useful for practical material, animation, Blueprint, and performance troubleshooting beyond official references. Check each contribution's author, date, engine version, and reproducible project; access to the hub does not establish that every post has been verified.

Tags: `Unreal Engine` · `Community` · `Tutorials` · `Practical experience` · `Per-source verification`. Source reviewed: 2026-10-18.

</details>

### Tutorial

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Three.js · Instanced Crowd Engineering](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928) · 2026 | A game author's Three.js forum write-up on a single-draw-call crowd system, instance data, LOD, and staggered updates. | Guides & examples | Coding / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Three.js · Instanced Crowd Engineering](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928)**

Offers explainable performance techniques, with the author's playable demo showing technical and visual tradeoffs. Frame rates are self-reported on the author's hardware, not a benchmark across devices. Measure GPU, CPU, bandwidth, and visual quality after optimization.

Tags: `Three.js` · `Community experience` · `Instancing` · `LOD` · `Performance`. Source reviewed: 2026-10-18. Further reading: [Community forum](https://discourse.threejs.org/)

</details>

<a id="2d"></a>

## 2D art & sprites

### Skill

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) | Combines reference art, generated animation, and deterministic processing into exportable sprites. | Tools & platforms | Assets / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge)**

Generates motion clips from an approved reference image, then performs background removal, alignment, loop selection, timing correction, and atlas packaging. It offers Godot, Aseprite, and web exports. For 0.4.0, the README reports parse-level round trips but no Godot, LDtk, or Aseprite editor-import verification. Import and visual acceptance checks remain necessary.

Tags: `Agent Skill` · `Sprite pipeline` · `Animation` · `Asset QA`. Source reviewed: 2026-10-18.

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [PixelLab AI Agent Toolkit](https://www.pixellab.ai/mcp) | Generates pixel characters, animation, and seamless tilesets through API and MCP tools. | Tools & platforms | Assets / Scenes |
| [Scenario](https://www.scenario.com/) | Builds consistent game art pipelines with custom style models and batch generation. | Tools & platforms | Assets / Scenes |
| [OpenAI Image Generation](https://developers.openai.com/api/docs/guides/image-generation) | Generate and edit raster art using image endpoints or a conversational image-generation tool. | Tools & platforms | Assets |
| [Aseprite](https://aseprite.org/) | Draw and animate pixel art, then export sprite sheets and frame metadata for 2D games. | Tools & platforms | Assets |
| [Spine](https://esotericsoftware.com/) | Rig and animate 2D characters, then play and blend their animations in a game engine. | Tools & platforms | Assets / Scenes |
| [Kenney Game Assets](https://kenney.nl/assets/category:2D) | Download consistent 2D game art for sprites, tiles, interfaces and fast prototypes. | Tools & platforms | Assets / Scenes |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[PixelLab AI Agent Toolkit](https://www.pixellab.ai/mcp)**

Accepts character descriptions, directions, actions, and terrain conditions to produce pixel assets, including four- or eight-direction characters and side-view or top-down tilesets. This is a commercial asset service. MCP connects its asset tools to coding agents; game rules, collision, and asset import still require a project workflow.

Tags: `Pixel art` · `Sprite` · `Tileset` · `MCP` · `Commercial service`. Source reviewed: 2026-10-18. Further reading: [Documentation](https://www.pixellab.ai/docs)

**[Scenario](https://www.scenario.com/)**

Scenario provides hosted image, video, 3D and audio workflows, custom-model training, a REST API and an official beta MCP interface. Inspect each model schema before submission; MCP model_run can return an unfinished job rather than output assets. The documented job_cancel cannot cancel jobs created by model_run or workflow_run. Integration examples do not include the full hosted service or a complete game project.

Tags: `Art direction` · `Style consistency` · `Character consistency` · `Batch assets` · `Commercial service`. Source reviewed: 2026-10-18. Further reading: [API documentation](https://docs.scenario.com/) · [Official beta MCP operations](https://mcp.scenario.com/docs/tools/model-run) · [Job cancellation scope](https://mcp.scenario.com/docs/tools/job-cancel)

- **Demo · interactive:** [Asset generation app](https://app.scenario.com/). Hosted creative tool requiring an account; this is an asset workspace, not a playable game.
- **Source · sdk:** [Unity integration source](https://github.com/scenario-labs/Scenario-Unity). Public Unity integration plugin; hosted model source and a complete game project are not included.
- **Tutorial · tutorial:** [Consistent game asset pipeline](https://docs.scenario.com/get-started/documentation/integrating-with-applications-real-world-scenarios#1-game-asset-pipeline--batch-generation-with-style-consistency). Official walkthrough for custom style training, batch generation, and asset delivery.

**[OpenAI Image Generation](https://developers.openai.com/api/docs/guides/image-generation)**

Generate or edit raster images through the Images API or multi-turn Responses workflows. Save output bytes and request settings; masks guide edits rather than guaranteeing exact boundaries. Sprite consistency and seamless textures need separate checks. The technical guide does not establish output rights or retry billing.

Tags: `asset-generation`. Source reviewed: 2026-10-18.

**[Aseprite](https://aseprite.org/)**

Keep the layered .aseprite source with named animation tags. Export the sheet PNG and a matching JSON manifest from the editor or command line, then test frame order, timing and trimmed sprite placement in your game. The publisher offers paid builds and source under the Aseprite EULA. Its FAQ permits commercial artwork made with the editor and restricts redistribution of the editor itself.

Tags: `Pixel art` · `Sprites` · `Sprite sheets` · `Texture atlas` · `Frame animation` · `CLI`. Source reviewed: 2026-11-26. Further reading: [Sprite sheet export](https://aseprite.org/docs/sprite-sheet/) · [Command-line export options](https://aseprite.org/docs/cli/) · [Editor and artwork licensing FAQ](https://aseprite.org/faq/)

**[Spine](https://esotericsoftware.com/)**

Build a bone hierarchy and animate parts of a character independently. Use the paid editor to export skeleton data and a texture atlas, then load them with a matching Spine Runtime for Unity, Unreal Engine, Godot or a supported web toolkit. Advanced features such as meshes depend on the editor edition. Match editor and runtime versions and read the licenses before integrating a runtime into a distributed game.

Tags: `2D animation` · `Skeletal animation` · `Rigging` · `Texture atlas` · `Unity` · `Unreal Engine` · `Godot` · `Phaser`. Source reviewed: 2026-11-26. Further reading: [Engine runtimes and export formats](https://esotericsoftware.com/spine-runtimes) · [Editor editions and trial limits](https://esotericsoftware.com/spine-purchase) · [Editor and runtime license terms](https://esotericsoftware.com/spine-editor-license)

**[Kenney Game Assets](https://kenney.nl/assets/category:2D)**

Start with the 2D catalog and choose a pack for a small playable level or interface. Keep the pack name, source link and included license file with the project. Kenney says assets from its asset pages are CC0, including for commercial projects, and its site also groups 3D models and sound packs separately. Preserve the art style by choosing related packs and test tile alignment and sprite origins after import.

Tags: `Game assets` · `Sprites` · `Tilesets` · `User interface` · `Asset packs` · `CC0`. Source reviewed: 2026-11-26. Further reading: [All Kenney asset packs](https://kenney.nl/assets) · [Example CC0 pack: RPG Base](https://kenney.nl/assets/rpg-base) · [Official asset license FAQ](https://kenney.nl/support)

</details>

<a id="3d"></a>

## 3D assets & animation

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Infinigen](https://github.com/princeton-vl/infinigen) · 2023 | Procedurally generates natural and indoor Blender scenes and synthetic data. | Tools & platforms | Assets / Scenes / Testing |
| [Holodeck](https://github.com/allenai/Holodeck) · 2023 | Lays out and furnishes interactive 3D indoor environments from text. | Research & benchmarks | Planning / Scenes |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Infinigen](https://github.com/princeton-vl/infinigen)**

Random seeds, parameters, and asset generators produce geometry, materials, scenes, and annotations, with export documentation for OBJ, OpenUSD, and other formats. This is a procedural system rather than a language model. It can provide controllable scenes and data for AI development workflows; real-time games still need optimization, collision, and gameplay integration.

Tags: `Procedural generation` · `Blender` · `Synthetic data` · `Scenes`. Source reviewed: 2026-10-18. Further reading: [Project and paper](https://infinigen.org/)

**[Holodeck](https://github.com/allenai/Holodeck)**

Combines language planning, asset retrieval, and spatial constraints to turn room requirements into AI2-THOR scenes, with instructions for loading them in Unity. Evaluation primarily targets embodied AI environment generation. It offers ideas for scene layout and semantic interaction, but does not establish complete game level design or commercial release readiness.

Tags: `Text-to-scene` · `AI2-THOR` · `Spatial constraints` · `Embodied environments`. Source reviewed: 2026-10-18. Further reading: [Paper](https://arxiv.org/abs/2312.09067)

</details>

### Skill

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Godot MCP 3D Asset Builder](https://github.com/LuigiDeFacci/godot-create-3d-assets) | Builds reusable stylized 3D assets with Godot geometry and validation workflows. | Tools & platforms | Assets / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Godot MCP 3D Asset Builder](https://github.com/LuigiDeFacci/godot-create-3d-assets)**

Takes project style and asset requirements, then uses Godot MCP and deterministic builders to produce PackedScene assets and check grounding, collision, navigation, and screenshots. Designed for Codex and Claude Code, it can reuse existing project resources. It requires compatible MCP capabilities and is not an image-to-mesh generative model.

Tags: `Godot` · `Agent Skill` · `PackedScene` · `Asset QA`. Source reviewed: 2026-10-18.

</details>

### Paper

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Video2Game](https://github.com/video2game/video2game) · 2024 | Reconstructs real-world video into interactive 3D environments for the browser. | Research & benchmarks | Assets / Scenes / World models |
| [BlenderLLM / BlendNet / CADBench](https://github.com/FreedomIntelligence/BlenderLLM) · 2024 | Studies text-to-Blender scripting with a training dataset and modeling benchmark. | Research & benchmarks | Assets / Testing |
| [WonderWorld](https://arxiv.org/abs/2406.09394) · 2024 | Builds an explorable, expandable explicit 3D scene from a single image. | Research & benchmarks | Assets / Scenes / World models |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Video2Game](https://github.com/video2game/video2game)**

Video and camera information pass through reconstruction, mesh extraction, appearance baking, and collision generation into a three.js game environment. The documented UE route recommends fully diffuse baked meshes, with the baking specular dimension set to zero. This is an explicit environment reconstruction approach with remaining manual scene setup and physics integration. It should be distinguished from interactive video world models that predict the next frame.

Tags: `Video-to-3D` · `Reconstruction` · `Three.js` · `Collision`. Source reviewed: 2026-10-19. Further reading: [Paper](https://arxiv.org/abs/2404.09833) · [Pinned engine-handoff recommendations](https://github.com/video2game/video2game/blob/7bcf8ae754240b9fd2de75a154eb73c75a146b79/readme.md#L256-L273)

**[BlenderLLM / BlendNet / CADBench](https://github.com/FreedomIntelligence/BlenderLLM)**

BlenderLLM generates bpy modeling scripts from user instructions. The repository and released dataset documentation report about 12K BlendNet pairs, and CADBench includes synthetic and forum-sourced tasks. Evaluation focuses on basic CAD-style modeling and instruction following. The README identifies limitations in advanced materials, multimodal input, and multi-turn collaboration; this is not a game creation benchmark.

Tags: `Text-to-bpy` · `CADBench` · `Dataset` · `Modeling benchmark`. Source reviewed: 2026-10-19. Further reading: [Paper](https://arxiv.org/abs/2412.14203) · [BlendNet dataset](https://huggingface.co/datasets/FreedomIntelligence/BlendNet) · [CADBench](https://huggingface.co/datasets/FreedomIntelligence/CADBench) · [Pinned release dataset description](https://github.com/FreedomIntelligence/BlenderLLM/blob/f778bfd6992ddd675f7615d0eaf965a8576f2879/README.md#L44-L50)

**[WonderWorld](https://arxiv.org/abs/2406.09394)**

Interactive 3D Scene Generation from a Single Image uses Fast Layered Gaussian Surfels and guided depth diffusion to connect new scenes as the camera moves and prompts change. It provides explicit spatial representation and real-time rendering, primarily addressing geometry and appearance. Interactive gameplay, physics, and persistent dynamic state still require separate implementation.

Tags: `scene-generation` · `explicit-3d` · `Gaussian-surfels` · `camera-control` · `CVPR-2025`. Source reviewed: 2026-10-18. Further reading: [Project](https://kovenyu.com/WonderWorld/)

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Blender](https://github.com/blender/blender) | An open-source 3D creation suite for modeling, materials, rigging, animation, simulation, and rendering. | Tools & platforms | Assets / Scenes / Testing |
| [Khronos · glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO) | Khronos's official Blender glTF 2.0 importer and exporter source, including validation and roundtrip tests. | Tools & platforms | Assets / Scenes / Testing / Shipping |
| [Hunyuan3D 2.0](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) · 2025 | Turns reference images into geometry and textures for 3D asset pipelines. | Tools & platforms | Assets |
| [TRELLIS](https://github.com/microsoft/TRELLIS) · 2024 | Generates meshes, Gaussians, and radiance fields from structured latent representations. | Tools & platforms | Assets |
| [TripoSR](https://github.com/VAST-AI-Research/TripoSR) · 2024 | Quickly reconstructs a 3D object from one image for asset prototyping. | Tools & platforms | Assets |
| [Meshy API](https://docs.meshy.ai/en) | Connects AI model generation, humanoid rigging, and animation export for game asset workflows. | Tools & platforms | Assets / Scenes |
| [HY-Motion 1.0](https://github.com/Tencent-Hunyuan/HY-Motion-1.0) · 2025 | Generates skeletal humanoid motion from text with public inference code and model weights. | Tools & platforms | Assets |
| [Tripo Model Generation API](https://docs.tripo3d.ai/model-generation/text-to-model-v3-0-v3-1.html) | Versioned text-to-model generation with separate geometry and texture seeds. | Tools & platforms | Assets |
| [Adobe Mixamo](https://www.mixamo.com/) | Automatically rigs humanoid characters and transfers motion-library animations to models for game asset workflows. | Tools & platforms | Assets |
| [Blockbench](https://blockbench.net/) | Model, texture and animate low-poly 3D props and characters in a desktop or browser editor. | Tools & platforms | Assets |
| [Poly Haven](https://polyhaven.com/all) | Download CC0 3D models, physically based textures and HDRIs for game environments. | Tools & platforms | Assets / Scenes |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Blender](https://github.com/blender/blender)**

Primarily supports game asset and scene production, with agent-generated Python scripts for repeatable tasks. Blender is not a game runtime engine; verify scale, coordinates, materials, rigs, and animation after importing into Unity, UE, Godot, or a browser.

Tags: `Blender` · `DCC` · `3D assets` · `Animation` · `Open source`. Source reviewed: 2026-10-18. Further reading: [Official main repository](https://projects.blender.org/blender/blender) · [Reference manual](https://docs.blender.org/manual/en/latest/) · [Python API](https://docs.blender.org/api/current/)

**[Khronos · glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO)**

Connects Blender asset production to game runtimes and helps diagnose material, mesh, and animation conversion issues. Match the addon's release branch to the Blender version; main can target an upcoming Blender release. Repository CI validates exports and compares import / export roundtrips. A valid file can still render differently in the target engine, so verify runtime imports.

Tags: `Blender` · `glTF` · `GLB` · `Asset pipeline` · `Roundtrip validation`. Source reviewed: 2026-10-19. Further reading: [Technical notes](https://github.com/KhronosGroup/glTF-Blender-IO/blob/main/Technical.md) · [GameMap: asset validity and runtime fidelity](https://github.com/OpenEnvision/GameMap/blob/main/docs/assets/validation.md#1-validate-a-portable-asset-without-confusing-format-validity-with-fidelity)

**[Hunyuan3D 2.0](https://github.com/Tencent-Hunyuan/Hunyuan3D-2)**

The 2.0 pipeline generates shape with Hunyuan3D-DiT and textures the mesh with Hunyuan3D-Paint. It supports GLB and OBJ export and a Blender addon under a dedicated Tencent Hunyuan 3D 2.0 community license. The separate 2.1 release adds a PBR texture pipeline and training code. Topology, LOD, rigging, collision, runtime performance, and each version's terms still need game-pipeline checks.

Tags: `Image-to-3D` · `Mesh` · `Textures` · `Blender`. Source reviewed: 2026-10-18. Further reading: [2.0 paper](https://arxiv.org/abs/2501.12202) · [2.1 repository](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1) · [2.0 license](https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/main/LICENSE)

**[TRELLIS](https://github.com/microsoft/TRELLIS)**

Decodes image or text inputs into several 3D representations. Official examples support textured GLB export and simplification. Conventional game asset pipelines mainly use its mesh branch; Gaussian and radiance field outputs do not themselves include usable collision, animation, or gameplay logic.

Tags: `Image-to-3D` · `Text-to-3D` · `GLB` · `Structured Latents`. Source reviewed: 2026-10-18. Further reading: [Paper](https://arxiv.org/abs/2412.01506)

**[TripoSR](https://github.com/VAST-AI-Research/TripoSR)**

Uses LRM-style feed-forward reconstruction, with public code, pretrained models, and a demo. An input image becomes an exportable object mesh. It focuses on individual objects; hidden surfaces, topology, and game performance need additional work. It is not a complete scene or playable game generator.

Tags: `Image-to-3D` · `Reconstruction` · `Mesh` · `Prototype assets`. Source reviewed: 2026-10-18.

**[Meshy API](https://docs.meshy.ai/en)**

The official animated-character recipe turns a reference image into a textured, rigged character with idle, jump, and attack clips in GLB and FBX. The animation step applies motions from Meshy's library. API rigging works best with standard textured bipeds with clearly separated limbs. Generated assets still need engine import, collision, controls, and performance checks; the public cookbook supplies asset examples rather than complete gameplay.

Tags: `Image-to-3D` · `Rigging` · `Character animation` · `GLB` · `FBX` · `Commercial service`. Source reviewed: 2026-10-18. Further reading: [Rigging requirements](https://docs.meshy.ai/en/api/rigging)

- **Demo · interactive:** [3D asset workspace](https://www.meshy.ai/workspace). Hosted generation and animation workspace; account access is required to generate assets. This is not a playable game.
- **Source · examples:** [Cookbook example source](https://github.com/meshy-dev/meshy-cookbook). Public asset-generation recipes, not Meshy's model source or a complete game project.
- **Tutorial · tutorial:** [Image to animated character](https://www.meshy.ai/developers/cookbook/recipes/animate-3d-character/). Official guide with reference files, Python and TypeScript examples, and GLB/FBX outputs. API access uses credits.

**[HY-Motion 1.0](https://github.com/Tencent-Hunyuan/HY-Motion-1.0)**

Tencent's text-to-motion models produce human character animation, with CLI inference, local Gradio visualization, and a hosted model demo. Use the generated motion as an animation-pipeline input and retarget it to the target character. The documented limitations include non-humanoid motion, multi-person interaction, seamless loops, and in-place animation. The release provides a motion implementation, not a controllable game character or full game project. Its custom license excludes the EU, UK and South Korea and restricts using the works or outputs to improve other AI models, except HY-Motion and its derivatives. Review the exact license and commercial threshold before adoption.

Tags: `Text-to-motion` · `Skeletal animation` · `Humanoid` · `Model weights` · `Local inference`. Source reviewed: 2026-10-18. Further reading: [Official project](https://hunyuan.tencent.com/motion) · [Model weights](https://huggingface.co/tencent/HY-Motion-1.0) · [HY-Motion community license](https://github.com/Tencent-Hunyuan/HY-Motion-1.0/blob/master/License.txt)

- **Demo · interactive:** [Interactive motion demo](https://huggingface.co/spaces/tencent/HY-Motion-1.0). Official text-to-motion model interface; a motion preview rather than playable gameplay. Hosted availability may vary.
- **Source · model:** [Motion implementation source](https://github.com/Tencent-Hunyuan/HY-Motion-1.0). Public inference and visualization implementation with separately linked weights; no complete game project.
- **Tutorial · tutorial:** [Installation and motion workflow](https://github.com/Tencent-Hunyuan/HY-Motion-1.0/blob/master/README.md). Official setup, CLI inference, local UI, and prompting guidance. Local execution requires the documented GPU resources.

**[Tripo Model Generation API](https://docs.tripo3d.ai/model-generation/text-to-model-v3-0-v3-1.html)**

H3 text-to-model requests (v3.1-20260211 and v3.0-20250812) expose separate geometry and texture seeds plus PBR controls. Persist model_version and task ID, query with the submitting API key, and download successful output files promptly: their URLs expire after five minutes by default. Low-poly generation can fail on complex inputs. Cross-version reproducibility, output rights, cancellation endpoints and retry charges remain unverified.

Tags: `asset-generation`. Source reviewed: 2026-10-19. Further reading: [Tripo task results](https://docs.tripo3d.ai/task-query/get-your-task-result.html)

**[Adobe Mixamo](https://www.mixamo.com/)**

Upload a clean character mesh, fit a humanoid skeleton and choose motion clips, then download the rigged character and animations for your engine pipeline. The auto-rigger and animation library support bipedal humanoids; unusual proportions or extra limbs can fail. An Adobe ID is required, and the official FAQ excludes accounts with a China country code. Save results locally because Mixamo retains only the last used character.

Tags: `Character rigging` · `Skeletal animation` · `Humanoid` · `Animation library`. Source reviewed: 2026-11-24. Further reading: [Official requirements and account restrictions](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)

**[Blockbench](https://blockbench.net/)**

Start a generic model, paint its textures and export glTF or GLB when the target engine supports it. Blockbench also has dedicated formats for games such as Minecraft. Keep the editable project and test materials and animations in the target importer, especially when converting expression-based animation to glTF keyframes. The project publishes its editor code under GPLv3 and distinguishes original user-created models and textures from that code license.

Tags: `Low-poly modeling` · `Pixel textures` · `Animation` · `glTF` · `GLB`. Source reviewed: 2026-11-26. Further reading: [Game-engine export formats](https://blockbench.net/wiki/guides/export-formats/) · [Animation expressions and export behavior](https://blockbench.net/wiki/guides/animation-expressions/) · [Editor source and license](https://github.com/JannisX11/blockbench)

**[Poly Haven](https://polyhaven.com/all)**

Choose a model, texture set or lighting image and download files at a practical resolution for the target platform. Check materials, scale and collision after importing. Poly Haven licenses the assets as CC0. For products using its live API, the publisher separately requires source attribution and a unique User-Agent.

Tags: `Asset library` · `3D models` · `PBR` · `Textures` · `HDRI` · `CC0`. Source reviewed: 2026-11-26. Further reading: [Asset license](https://polyhaven.com/license) · [API access and attribution conditions](https://polyhaven.com/our-api)

</details>

### Tutorial

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Blender Python · API Quickstart](https://github.com/blender/blender/blob/main/doc/python_api/rst/info_quickstart.rst) | Official Blender API tutorial source covering bpy data, context, operators, and Python operations. | Guides & examples | Coding / Assets / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Blender Python · API Quickstart](https://github.com/blender/blender/blob/main/doc/python_api/rst/info_quickstart.rst)**

Provides authoritative guidance for asset scripts, especially the distinction between direct data access and operations that depend on the current mode, selection, or viewport. bpy.ops poll checks can fail because of context; scripts should inspect actual state and verify outputs, beyond syntax checks.

Tags: `Blender` · `Python` · `bpy` · `Context` · `Automation`. Source reviewed: 2026-10-18. Further reading: [API documentation](https://docs.blender.org/api/current/)

</details>

<a id="audio"></a>

## Audio & voice

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [howler.js](https://github.com/goldfire/howler.js) | Add browser-game audio playback, short sound cues, fades, and stereo or spatial effects. | Tools & platforms | Coding / Scenes |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[howler.js](https://github.com/goldfire/howler.js)**

Use audio sprites for many short cues in one file, or play longer background tracks separately. The JavaScript library defaults to Web Audio and falls back to HTML5 Audio. Test playback after user interaction and select formats supported by the target browsers. It plays assets that your project already supplies.

Tags: `Engine integration` · `Web Audio` · `JavaScript` · `Audio sprites` · `Spatial audio`. Source reviewed: 2026-11-26. Further reading: [Live examples](https://howlerjs.com/) · [Mobile playback notes](https://github.com/goldfire/howler.js#mobile-playback)

</details>

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Godot · Game Audio](https://docs.godotengine.org/en/stable/tutorials/audio/audio_buses.html) | Route music, effects, and dialogue through Godot audio buses and configure playback in scenes. | Guides & examples | Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Godot · Game Audio](https://docs.godotengine.org/en/stable/tutorials/audio/audio_buses.html)**

Use Godot’s stable documentation to separate volume groups, route streams, add effects, and check the master mix for clipping. Test browser exports separately. The stable docs note that bus effects are unavailable in the web export’s default Sample playback mode and require Stream mode, which can change latency.

Tags: `Engine integration` · `Godot` · `Audio buses` · `Editing & mixing` · `Web export`. Source reviewed: 2026-11-26. Further reading: [Audio stream guide](https://docs.godotengine.org/en/stable/tutorials/audio/audio_streams.html) · [Audio playback on web exports](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html#audio-playback)

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [ElevenLabs Sound Effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects) | Generates game sound effects, Foley, and looping ambience from text through a web app or API. | Tools & platforms | Assets |
| [Stable Audio Open 1.0](https://huggingface.co/stabilityai/stable-audio-open-1.0) · 2024 | Provides downloadable text-to-audio weights and local tools for sound effects and field recordings. | Tools & platforms | Assets |
| [ElevenLabs Music](https://elevenlabs.io/docs/overview/capabilities/music) | Prompted music generation with composition plans, references and section editing. | Tools & platforms | Assets |
| [ElevenLabs Speech Generation](https://elevenlabs.io/docs/api-reference/text-to-speech/convert) | Voice-conditioned speech synthesis with pronunciation dictionaries and neighboring-request continuity controls. | Tools & platforms | Assets |
| [Suno](https://suno.com/making-a-song-101) | Generate menu music, themes, and soundtrack sketches from text or lyrics in a hosted editor. | Tools & platforms | Assets |
| [Google Lyria 3](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/lyria/lyria-3) | Generate music cues and longer compositions from text or images through Google Cloud. | Tools & platforms | Assets |
| [Kenney Audio Assets](https://kenney.nl/assets/category:Audio) | Download CC0 game audio packs for menus, impacts, voice cues, and short music jingles. | Tools & platforms | Assets |
| [Freesound](https://freesound.org/) | Find recorded sound effects, Foley, and ambience by license for game audio. | Tools & platforms | Assets |
| [Bfxr](https://www.bfxr.net/) | Synthesize jump, pickup, and interface effects in the browser and export WAV. | Tools & platforms | Assets |
| [Audacity](https://www.audacityteam.org/) | Record, trim, clean up, and batch-export dialogue, sound effects, and music loops locally. | Tools & platforms | Assets |
| [Piper TTS](https://github.com/OHF-Voice/piper1-gpl) | Generate placeholder narration and dialogue offline from text with downloadable voice models. | Tools & platforms | Assets |
| [FMOD Studio](https://www.fmod.com/products/studio) | Build adaptive music and event-driven sound effects for Unity and Unreal Engine projects. | Tools & platforms | Assets / Scenes / Shipping |
| [Audiokinetic Wwise](https://info.audiokinetic.com/wwise-product-launcher-introduction) | Implement interactive music, spatial sound, and state-driven mixing in Unity and Unreal Engine. | Tools & platforms | Assets / Scenes / Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[ElevenLabs Sound Effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects)**

Describe footsteps, impacts, UI feedback, or environmental sounds, control duration, and export audio for a game engine. The documentation describes loop-enabled generation for seamless repeat playback and a 30-second maximum per clip. Its overview lists MP3 for all effects and 48 kHz WAV for non-looping effects; API format support and plan requirements should be checked separately. Loop quality still needs validation in the target game. This is a hosted audio service. The public SDK connects to its API and does not release the generation model or a complete game project. ElevenCreative’s sound-effects terms cover use in a larger production such as a game, subject to plan and usage restrictions. Check the separate restrictions on offering isolated files or sound libraries.

Tags: `Sound effects` · `Foley` · `Ambience` · `Audio loops` · `API` · `Commercial service`. Source reviewed: 2026-11-26. Further reading: [Product walkthrough](https://elevenlabs.io/docs/eleven-creative/playground/sound-effects) · [Sound Effects API reference](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert) · [Sound Effects output terms](https://elevenlabs.io/creative-terms)

- **Demo · interactive:** [Sound effects generator](https://elevenlabs.io/sound-effects). Official text-to-audio generator and sound examples; this is an audio tool, not a playable game.
- **Source · sdk:** [Official Python SDK](https://github.com/elevenlabs/elevenlabs-python). API client source only; generation model and complete game source are not included.
- **Tutorial · tutorial:** [Sound Effects quickstart](https://elevenlabs.io/docs/eleven-api/guides/cookbooks/sound-effects). Official API walkthrough with SDK examples; an account and API key are needed for generation.

**[Stable Audio Open 1.0](https://huggingface.co/stabilityai/stable-audio-open-1.0)**

Generates up to 47 seconds of stereo audio at 44.1 kHz, with examples for local inference and WAV export. The official audio-tools repository includes a local Gradio interface. The model works best with English descriptions, is stronger at sound effects and field recordings than music, and cannot produce realistic vocals. Model access requires accepting its terms and sharing contact information with the publisher; this resource is an audio pipeline rather than a complete soundtrack or game generator.

Tags: `Text-to-audio` · `Sound effects` · `Field recordings` · `Model weights` · `Local inference`. Source reviewed: 2026-10-19. Further reading: [Local demo setup](https://github.com/Stability-AI/stable-audio-tools#interface) · [Research paper](https://arxiv.org/abs/2407.14358) · [Stable Audio Open model license](https://huggingface.co/stabilityai/stable-audio-open-1.0/blob/main/LICENSE.md)

- **Demo · local-tool:** [Local audio demo setup](https://github.com/Stability-AI/stable-audio-tools#interface). Download and run the official Gradio audio interface locally; this link is setup guidance, not a hosted playable game.
- **Source · pipeline-source:** [Audio tools source](https://github.com/Stability-AI/stable-audio-tools). MIT-licensed training and inference code; Stable Audio Open 1.0 weights are separately gated and governed by the model's Community License. No complete game project.
- **Tutorial · tutorial:** [Local inference and WAV export](https://huggingface.co/stabilityai/stable-audio-open-1.0#usage). Official model usage examples for stable-audio-tools and Diffusers.

**[ElevenLabs Music](https://elevenlabs.io/docs/overview/capabilities/music)**

Generate music with composition plans, references and section editing. Music-specific terms distinguish Indie and Studio game uses, so paid API access alone does not clear every game release. The October 2026 use policy restricts AI-development/training datasets unless expressly permitted. Reference audio rights and plan eligibility require review.

Tags: `audio-generation`. Source reviewed: 2026-10-18. Further reading: [ElevenLabs Music terms](https://elevenlabs.io/music-terms) · [Prohibited Use Policy (October 2026)](https://elevenlabs.io/use-policy)

**[ElevenLabs Speech Generation](https://elevenlabs.io/docs/api-reference/text-to-speech/convert)**

The speech endpoint accepts versioned pronunciation dictionaries and previous/next text or request context. Zero-retention mode is enterprise-only and disables history-based continuity features; verify model compatibility. October 2026 policy restricts AI-development/training datasets and requires approval for under-18-directed products. These constraints are distinct from ordinary output-commercial rights and free-plan restrictions.

Tags: `speech-generation` · `audio-generation`. Source reviewed: 2026-10-18. Further reading: [Prohibited Use Policy (October 2026)](https://elevenlabs.io/use-policy) · [Non-EEA general terms (October 2026)](https://elevenlabs.io/terms-of-use)

**[Suno](https://suno.com/making-a-song-101)**

Use text, lyrics, or cleared audio as a starting point. Suno’s web workflow supports WAV downloads on paid plans, and Studio supports WAV mixes and stems. Suno’s terms limit commercial use to eligible paid-plan outputs obtained through permitted downloads. Free-tier outputs are personal and noncommercial. Check the plan in effect when creating and downloading each track, and keep its release records.

Tags: `Music generation` · `Soundtracks` · `Lyrics` · `WAV` · `Stems`. Source reviewed: 2026-11-26. Further reading: [Open the music generator](https://suno.com/create) · [Suno terms](https://suno.com/terms) · [Studio export guide](https://help.suno.com/en/articles/13925249)

**[Google Lyria 3](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/lyria/lyria-3)**

Lyria 3 Clip and Pro are hosted preview models documented with an API and cloud studio workflow. Clip produces up to 30 seconds and Pro up to 184 seconds. The current model card lists MP3 output, optional vocals, and SynthID watermarking. Check model availability, billing, and Google Cloud’s pre-GA terms for the intended deployment.

Tags: `Music generation` · `Soundtracks` · `API` · `Preview`. Source reviewed: 2026-11-26. Further reading: [Music generation API guide](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/music/generate-music) · [Google Cloud service terms](https://cloud.google.com/terms/service-terms)

**[Kenney Audio Assets](https://kenney.nl/assets/category:Audio)**

Choose packs for interface feedback, impacts, RPG sounds, voice cues, and jingles. Kenney marks its asset-page downloads CC0. Keep each pack’s source and license with your project, and audition the clips at the volume and format used by your engine.

Tags: `Sound libraries` · `Sound effects` · `Game audio` · `CC0` · `UI sounds`. Source reviewed: 2026-11-26. Further reading: [Interface sounds](https://kenney.nl/assets/interface-sounds) · [Music jingles](https://kenney.nl/assets/music-jingles) · [Kenney asset license FAQ](https://kenney.nl/support)

**[Freesound](https://freesound.org/)**

Use the license filters for game-ready sourcing and record the creator, sound URL, and license for each selection. Individual uploads may use CC0, CC BY, or CC BY-NC, among other legacy terms. The API has separate licensing for commercial access, so check its terms before automating downloads or integrating it in a product.

Tags: `Sound libraries` · `Sound effects` · `Foley` · `Ambience` · `Creative Commons`. Source reviewed: 2026-11-26. Further reading: [Sound license FAQ](https://freesound.org/help/faq/) · [Freesound API terms](https://freesound.org/docs/api/terms_of_use.html)

**[Bfxr](https://www.bfxr.net/)**

Start with a preset, tune the waveform and envelope, and keep the editable parameters alongside exported WAV files. The open-source project also includes additional synthesis tools for footsteps and other effects. Review the repository license if embedding its code in your build.

Tags: `Sound effects` · `Procedural audio` · `Game jams` · `WAV`. Source reviewed: 2026-11-26. Further reading: [Source repository and license](https://github.com/increpare/bfxr2)

**[Audacity](https://www.audacityteam.org/)**

Use the desktop waveform editor to trim silence, adjust fades, mix clips and export assets such as WAV. Macros can apply the same effects and export steps to a batch of files. Listen for clipped effects and seams after importing the edited files into the game.

Tags: `Editing & mixing` · `Audio editing` · `Dialogue` · `Audio loops` · `Batch processing`. Source reviewed: 2026-11-26. Further reading: [Audio editing guide](https://support.audacityteam.org/basics/audacity-editing) · [Batch processing with Macros](https://manual.audacityteam.org/man/macros.html) · [Audacity source](https://github.com/audacity/audacity)

**[Piper TTS](https://github.com/OHF-Voice/piper1-gpl)**

Run local text-to-speech through the CLI or Python, then export WAV for dialogue and localization passes. The engine code is GPL-3.0-or-later. Review the specific voice model card and its training lineage before commercial use or redistribution. Some voices derive from datasets that restrict commercial synthesis.

Tags: `Voice & dialogue` · `Text-to-speech` · `Local inference` · `Offline` · `WAV`. Source reviewed: 2026-11-26. Further reading: [Command-line guide](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md) · [Voice model licensing](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)

**[FMOD Studio](https://www.fmod.com/products/studio)**

Author events, parameters, and music transitions in Studio, then build sound banks to play in-game through FMOD Engine. Match the package to your engine version and verify banks in the shipped build. Commercial games require registration and appropriate distribution terms. Free Indie eligibility depends on the developer’s revenue and the project budget.

Tags: `Engine integration` · `Adaptive audio` · `Audio middleware` · `Unity` · `Unreal Engine`. Source reviewed: 2026-11-26. Further reading: [Unity integration guide](https://www.fmod.com/docs/unity/user-guide.html) · [Unreal integration guide](https://www.fmod.com/docs/2.04/unreal/welcome.html) · [FMOD game licensing](https://www.fmod.com/licensing)

**[Audiokinetic Wwise](https://info.audiokinetic.com/wwise-product-launcher-introduction)**

Build Events, States, real-time parameter controls, and SoundBanks in Wwise Authoring. The official Gyms sample projects show Unity and Unreal workflows. Use the Launcher to install the matching Wwise integration for your engine. Before distributing a game, check which project license applies to its budget and target platforms. Audiokinetic offers an Indie license for eligible small-budget productions.

Tags: `Engine integration` · `Interactive music` · `Audio middleware` · `Spatial audio` · `Unity` · `Unreal Engine`. Source reviewed: 2026-11-26. Further reading: [Official Unity and Unreal samples](https://github.com/audiokinetic/Gyms) · [Game licensing and Indie eligibility](https://www.audiokinetic.com/en/wwise/pricing/for-games/) · [Audiokinetic Indie license overview](https://www.youtube.com/watch?v=IJ_Me34lexE)

</details>

<a id="production"></a>

## Game creation & design

### Agent

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [OpenGame](https://github.com/leigest519/OpenGame) · 2026 | Generates browser game projects with reusable templates and debugging skills. | Tools & platforms | Planning / Coding / Assets / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[OpenGame](https://github.com/leigest519/OpenGame)**

Turns natural-language requirements into web projects using Template Skill and Debug Skill for Canvas, Phaser, three.js, and other templates. The public CLI accepts OpenAI-compatible model endpoints; the paper also introduces GameCoder-27B. Browser execution and visual judging assess build health, usability, and intent alignment. The README still lists the standalone evaluation pipeline as forthcoming; model weights and full evaluation reproducibility are not established by the framework release alone.

Tags: `Browser games` · `Game Skill` · `Browser feedback` · `GameCoder-27B`. Source reviewed: 2026-10-18. Further reading: [Paper](https://arxiv.org/abs/2604.18394)

</details>

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [GAVEL](https://github.com/gdrtodd/gavel) · 2024 | Combines language models and quality-diversity search to create board game rules. | Research & benchmarks | Planning / Coding / Testing |
| [Cardiverse](https://github.com/danruili/Cardiverse) · 2025 | Connects card game design, Python rule code, and playtesting in a prototype pipeline. | Research & benchmarks | Planning / Coding / Testing |
| [3AGameFactory](https://github.com/OpenDCAI/GameFactory-3A) · 2026 | Coordinates game assets, gameplay, and UI through skills, model pipelines, and engine adapters. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing |
| [AutoUE](https://github.com/Pluto156/AutoUE) · 2026 | Coordinates agents to build Unreal scenes, gameplay code, interactions, and playtests. | Research & benchmarks | Planning / Coding / Assets / Scenes / Testing |
| [UniGen](https://github.com/yxwan123/UniGen) · 2025 | Plans Unity prototypes, generates scripts, assembles scenes, and supports iterative debugging. | Research & benchmarks | Planning / Coding / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[GAVEL](https://github.com/gdrtodd/gavel)**

Uses Ludii game description code as its representation. A language model mutates and recombines rules, then simulation and search select games. Code, experiments, and related model and data references are public. The outputs are board games within a rule system; these results do not establish general 2D action game development ability.

Tags: `Game design` · `Ludii` · `Evolutionary search` · `Rule generation`. Source reviewed: 2026-10-18. Further reading: [Paper](https://arxiv.org/abs/2407.09388)

**[Cardiverse](https://github.com/danruili/Cardiverse)**

Uses mechanism graphs and retrieval to generate variants and code from card game descriptions, then iteratively checks rule consistency using generated match records. The repository also includes a gameplay AI arena, but its development contribution centers on rule and code prototypes. Public substitute rule descriptions differ from the original paper inputs, which affects reproducibility.

Tags: `Card games` · `Mechanism graphs` · `Code generation` · `Self-play validation`. Source reviewed: 2026-10-18. Further reading: [Paper](https://arxiv.org/abs/2502.07128)

**[3AGameFactory](https://github.com/OpenDCAI/GameFactory-3A)**

A coding agent routes requirements through image, 3D, motion, audio, and other pipelines to produce assets and engine-native code, with context for UE5, Unity, Godot, Blender, and three.js. Demos mix generated and existing resources. The 3A name is not a verified commercial quality rating. This is a separate project from Kling's GameFactory video world model.

Tags: `Agent Skills` · `Asset pipelines` · `Multiple engines` · `Game generation`. Source reviewed: 2026-10-18. Further reading: [Chinese documentation](https://github.com/OpenDCAI/GameFactory-3A/blob/main/README_zh.md)

**[AutoUE](https://github.com/Pluto156/AutoUE)**

A research pipeline for turning a game description into Unreal Engine scenes and C++ gameplay. Its public implementation includes setup instructions, a demonstration video, and a linked dataset of generated games and assets. Reproduction requires Unreal integrations and external model services. The video demonstrates outputs; it is not a hosted playable game. Static inspection of the pinned evaluation dispatcher shows movement commands skipped and interaction handlers called directly; completion of that script path alone does not establish player navigation success.

Tags: `Unreal Engine` · `Game generation` · `Multi-agent` · `Research prototype`. Source reviewed: 2026-10-19. Further reading: [Paper](https://arxiv.org/abs/2603.07106) · [Generated games and asset dataset](https://huggingface.co/datasets/Pluto156/AutoUE_DataSet) · [Pinned evaluation dispatcher](https://github.com/Pluto156/AutoUE/blob/8686a4d51c19813f2b3368bd73f685a940db7531/PCGGen_UE/Plugins/LLMEditor/Source/LLMEditor/Private/Core/EvaluateExecutor/EvaluateExecutor.cpp#L174-L186)

- **Demo · video:** [Game-generation video](https://github.com/Pluto156/AutoUE/blob/main/assets/show.mp4). Recorded demonstrations of generated Unreal games; no public browser-playable build verified.
- **Source · pipeline-source:** [Pipeline source](https://github.com/Pluto156/AutoUE). Public framework implementation; engine setup, model services, and dataset assets remain separate requirements.
- **Tutorial · tutorial:** [Setup and usage](https://github.com/Pluto156/AutoUE#setup-and-usage). Author instructions for dependencies, service credentials, and running the Unreal generation pipeline.

**[UniGen](https://github.com/yxwan123/UniGen)**

A multi-agent research workflow for Unity game creation from natural-language descriptions. The repository publishes its Python pipeline and model connector, with installation guidance and a recorded demonstration. Unity and a model-service account are required. Public pipeline code is available, but a hosted playable build and complete downloadable versions of the benchmark games were not verified.

Tags: `Unity` · `Game generation` · `Scene assembly` · `Research prototype`. Source reviewed: 2026-10-18. Further reading: [Paper](https://arxiv.org/abs/2509.26161)

- **Demo · video:** [Unity generation video](https://www.youtube.com/watch?v=xyJjFfnxUx0). Author-linked demonstration video, not a browser-playable game.
- **Source · pipeline-source:** [Pipeline source](https://github.com/yxwan123/UniGen). Published generator implementation and prompts; this is not a complete release of every benchmark game.
- **Tutorial · tutorial:** [Installation and usage](https://github.com/yxwan123/UniGen#-installation). README covers prerequisites and the local Unity generation workflow; review paths and project setup before running.

</details>

### Skill

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Level Design Book · unofficial design skill](https://github.com/OpenEnvision/GameMap/tree/main/docs/skills/level-design) · 2026 | An unofficial, agent-neutral adaptation of The Level Design Book for level briefs, blockouts, encounters, wayfinding, and evidence-based playtest reviews. | Tools & platforms | Planning / Scenes / Testing / Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Level Design Book · unofficial design skill](https://github.com/OpenEnvision/GameMap/tree/main/docs/skills/level-design)**

The English skill package reorganizes The Level Design Book into task routing, thirteen topical/source references, and three reusable templates. It is primarily for 3D levels; 2D adaptations must state changed assumptions. The package reports a 2026-10-16 source snapshot and maps 94 indexed source pages, including unfinished sections; GameMap has not independently reproduced that reading exercise, run the workflows, or validated design outcomes. Original writing is attributed to Robert Yang and contributors including Andrew Yoder. This is not an official book edition or a pi-maintainer publication. The adaptation is CC BY-NC-SA 4.0: retain attribution and change notices, observe noncommercial/share-alike conditions, and review separate third-party exceptions. Those terms do not automatically license every game output.

Tags: `level-design` · `skill` · `blockout` · `playtesting` · `agent-neutral` · `CC-BY-NC-SA-4.0` · `noncommercial` · `unofficial-adaptation`. Source reviewed: 2026-10-18. Further reading: [The Level Design Book](https://book.leveldesignbook.com/) · [Original authors and contributors](https://book.leveldesignbook.com/appendix/about) · [Book licensing and third-party exceptions](https://book.leveldesignbook.com/appendix/license) · [CC BY-NC-SA 4.0 legal code](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode)

- **Demo · unavailable:** Instructions and templates, not a runnable demo. No engine plugin, executable level, benchmark result, or validated playtest is supplied.
- **Source · full-source:** [Complete skill package and license](https://github.com/OpenEnvision/GameMap/tree/main/docs/skills/level-design). Text-only package with SKILL.md, LICENSE.md, references, and templates. CC BY-NC-SA 4.0 applies to this adaptation directory, not the whole repository; commercial distribution requires appropriate permission.
- **Tutorial · tutorial:** [Read the original book](https://book.leveldesignbook.com/). The underlying book remains authoritative. The skill reorganizes guidance and templates rather than claiming universal design laws or independently measured outcomes.

</details>

### Paper

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [GameGPT](https://arxiv.org/abs/2310.08067) · 2023 | Studies automated game development through multi-agent planning and code generation. | Research & benchmarks | Planning / Coding / Testing |
| [MarioGPT](https://github.com/shyamsn97/mario-gpt) · 2023 | Generates playable Mario-style level layouts from text with a GPT model. | Research & benchmarks | Planning / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[GameGPT](https://arxiv.org/abs/2310.08067)**

Planning, review, and implementation agents break down game requirements and generate code, with a focus on hallucination and redundancy. This is an early research framework for game development agents. The linked repository contains only the paper and README; it is not a verified, ready-to-deploy product.

Tags: `Multi-agent` · `Task planning` · `Research prototype`. Source reviewed: 2026-10-18. Further reading: [Paper and README repository](https://github.com/leyiwo/GameGPT)

**[MarioGPT](https://github.com/shyamsn97/mario-gpt)**

Descriptions of enemies, pipes, and elevation become character-grid levels and previews, with an interactive simulator or A* checks available. It generates level content within existing rules and supports research on controllable procedural content generation. Its scope does not include game engines, character art, or complete gameplay code.

Tags: `PCG` · `Level generation` · `Text-to-level` · `GPT-2`. Source reviewed: 2026-10-18. Further reading: [Paper](https://arxiv.org/abs/2302.05981)

</details>

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Godot Demo Projects](https://github.com/godotengine/godot-demo-projects) | Official runnable Godot examples covering 2D, 3D, GUI, audio, networking, and rendering. | Guides & examples | Planning / Coding / Scenes / Testing |
| [Unity · 2D Tech Demos](https://github.com/Unity-Technologies/2d-techdemos) | Official Unity 2D example source for Tilemaps, Scripted Tiles, brushes, and runtime map changes. | Guides & examples | Coding / Assets / Scenes / Testing |
| [Lyra Sample Game](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine) | Epic's modular UE5 sample game, with gameplay plugins, abilities, animation, input, and UI. | Guides & examples | Planning / Coding / Scenes / Testing |
| [Phaser · Examples](https://github.com/phaserjs/examples) | Official Phaser example source with runnable references for specific APIs and gameplay components. | Guides & examples | Coding / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Godot Demo Projects](https://github.com/godotengine/godot-demo-projects)**

Useful as minimal reference projects and regression tasks for agents, with concrete examples of scenes, scripts, and resources. The repository states that master targets the development engine; choose a matching branch for a stable release to avoid mistaking version conflicts for generation failures.

Tags: `Godot` · `Official examples` · `Runnable source` · `Version branches` · `Reference projects`. Source reviewed: 2026-10-18.

**[Unity · 2D Tech Demos](https://github.com/Unity-Technologies/2d-techdemos)**

Offers source scenes for tile collision lookup, destructible maps, and palette switching. The inspected project records Unity 6000.3.3f1, URP 17.3.0, and Input System 1.17.0, while the README says 2021.1 onward. Its manifest selects 2d-extras' package_6000.3 Git branch but the committed lockfile records registry 6.0.1; resolve and pin dependencies before testing. Source review did not establish import, playback, or compatibility across Editor versions.

Tags: `Unity` · `2D` · `Tilemap` · `Official examples` · `Runnable source`. Source reviewed: 2026-10-19. Further reading: [Pinned editor baseline](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/ProjectSettings/ProjectVersion.txt#L1-L2) · [Pinned package manifest](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/Packages/manifest.json#L2-L14) · [Pinned package lock](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/Packages/packages-lock.json#L27-L36)

**[Lyra Sample Game](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine)**

Useful for learning how Game Feature Plugins, Experiences, and the Gameplay Ability System work together in a real project. Source and content are distributed through Fab / Epic Launcher and require a matching engine version. Lyra is more complex than a minimal prototype, so study it by module. The official Fab listing marks its content for use only with Unreal Engine-based products.

Tags: `Unreal Engine` · `Official sample` · `GAS` · `Modular design` · `Runnable project`. Source reviewed: 2026-10-19. Further reading: [Official Fab listing](https://www.fab.com/listings/93faede1-4434-47c0-85f1-bf27c0820ad0?lang=en)

**[Phaser · Examples](https://github.com/phaserjs/examples)**

Official examples for animation, cameras, input, physics, and scene transitions. The current README targets Phaser 4, and the labs site defaults to its latest development build; select and pin the version matching your project. The MIT license covers example code, not bundled art assets. Review asset permissions before reuse and test in a real browser.

Tags: `Phaser` · `Official examples` · `Runnable source` · `2D` · `Version scope`. Source reviewed: 2026-10-18.

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Agent Game Forge](https://github.com/0x0funky/agent-game-forge) | A local 2D game IDE with a scene editor for Codex and Claude Code. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Text2Game](https://github.com/boltomli/t2g) | Turns long-form text into world, character, and event data for narrative prototypes. | Research & benchmarks | Planning / Coding / Scenes |
| [Tiled](https://www.mapeditor.org/) | Build 2D levels with tile layers, object placement, terrain rules and reusable templates. | Tools & platforms | Planning / Assets / Scenes |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Agent Game Forge](https://github.com/0x0funky/agent-game-forge)**

Agents, asset workflows, and JSON scene data turn natural-language requests into JS + Canvas games. Users can adjust layout and collision in a visual editor. The README lists web output as the current default, with full Godot and Unity support still on the roadmap. The project describes itself as pre-launch.

Tags: `2D IDE` · `Canvas` · `Scene editing` · `Prototyping`. Source reviewed: 2026-10-18.

**[Text2Game](https://github.com/boltomli/t2g)**

Analyzes text in chunks, merges the results, and generates Twine/Chapbook HTML or Godot visual novel projects. The repository provides a Python pipeline and examples for research on turning narratives into playable prototypes. It offers no general guarantee of generating arbitrary action games.

Tags: `Interactive narrative` · `Twine` · `Godot` · `Visual novels`. Source reviewed: 2026-10-18.

**[Tiled](https://www.mapeditor.org/)**

Draw a map and use object layers and custom properties to mark spawn points, triggers and navigation hints. Export TMX or JSON and map those objects to the target engine’s gameplay code. Verify that your importer supports the map orientation, layer features and property types you use. Tiled is a local open-source editor with command-line export.

Tags: `Level design` · `Tilemap` · `Tileset` · `Isometric` · `TMX` · `JSON`. Source reviewed: 2026-11-26. Further reading: [Supported formats and export options](https://doc.mapeditor.org/en/stable/manual/export/) · [JSON map format](https://doc.mapeditor.org/en/stable/reference/json-map-format/) · [Editor source and component licenses](https://github.com/mapeditor/tiled)

</details>

### Tutorial

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Codex · Create Browser-based Games](https://learn.chatgpt.com/use-cases/browser-games) | OpenAI's browser game workflow covering planning, project instructions, asset generation, and browser iteration. | Guides & examples | Planning / Coding / Assets / Testing / Shipping |
| [GDQuest · First 2D Game](https://www.gdquest.com/library/first_2d_game_godot4_vampire_survivor/) | A GDQuest tutorial for a Godot 2D survival game, with complete scripts, a project, and troubleshooting notes. | Guides & examples | Planning / Coding / Scenes / Testing |
| [Catlike Coding · Surface Contact](https://catlikecoding.com/unity/tutorials/movement/surface-contact/) | Jasper Flick's Unity movement tutorial explains character control through slopes, steps, and contact timing. | Guides & examples | Coding / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Codex · Create Browser-based Games](https://learn.chatgpt.com/use-cases/browser-games)**

Define the player goal, core loop, inputs, and win and loss conditions, then implement with PLAN.md and AGENTS.md. Combine image skills and Playwright for visual and interaction feedback. This is a practical guide, not a performance guarantee for every game genre or a research benchmark.

Tags: `Official workflow` · `Browser games` · `Planning` · `Playwright` · `Asset consistency`. Source reviewed: 2026-10-18.

**[GDQuest · First 2D Game](https://www.gdquest.com/library/first_2d_game_godot4_vampire_survivor/)**

Covers movement, aiming, projectiles, enemy spawning, and failure states as a reference for a complete core loop. The tutorial was made with Godot 4.1 and updated to 4.6. Its troubleshooting explains grounded / floating modes and an enemy count limit. Code uses MIT while art assets use CC BY-NC-SA 4.0; check reuse conditions separately.

Tags: `Godot` · `Community experience` · `Complete core loop` · `Collision debugging` · `2D`. Source reviewed: 2026-10-18. Further reading: [Project source](https://github.com/gdquest-demos/getting-started-with-godot-4) · [Tutorial library](https://www.gdquest.com/library/)

**[Catlike Coding · Surface Contact](https://catlikecoding.com/unity/tutorials/movement/surface-contact/)**

The author uses test scenes to reproduce loss of ground contact, ghost collisions, raycasts, and ground snapping, giving agents causal explanations of physics behavior. The tutorial uses Unity 2019.2.14f1 and ProBuilder; adapt its algorithms, APIs, input, and project configuration to the target version.

Tags: `Unity` · `Community experience` · `Physics` · `Character control` · `Debugging`. Source reviewed: 2026-10-18. Further reading: [Complete movement series](https://catlikecoding.com/unity/tutorials/movement/) · [Shader and project tutorials](https://catlikecoding.com/unity/tutorials/)

</details>

<a id="runtime"></a>

## Runtime AI & NPCs

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Inworld Agent Runtime](https://inworld.ai/gaming-media) | An AI orchestration toolkit with Unity and Unreal SDKs for voice-driven characters, memory and conversational NPCs. | Tools & platforms | Coding / Scenes / Runtime AI |
| [NVIDIA ACE for Games](https://developer.nvidia.com/ace-for-games) | Integrate speech recognition, dialogue, speech synthesis and animation into in-game characters. | Tools & platforms | Coding / Runtime AI |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Inworld Agent Runtime](https://inworld.ai/gaming-media)**

Compose speech recognition, language models, voice synthesis and character knowledge in a runtime graph, then connect character templates to a Unity or Unreal scene. The legacy Character Studio has retired; its workflows now use the Portal and Runtime SDKs. Detailed SDK guides currently require sign-in. Configure the model services and character logic for your project, and measure dialogue latency and behavior in the target game.

Tags: `NPC` · `Dialogue` · `Voice` · `Unity` · `Unreal Engine`. Source reviewed: 2026-11-26. Further reading: [Unity AI Runtime SDK guide (sign-in required)](https://docs.inworld.ai/Unity/runtime/get-started) · [Unreal Agent Runtime SDK guide (sign-in required)](https://docs.inworld.ai/unreal-engine/runtime/overview) · [Unreal AI Runtime SDK announcement](https://inworld.ai/blog/introducing-unreal-ai-runtime-sdk) · [Character Studio migration and runtime templates](https://docs.inworld.ai/character-studio-deprecation)

**[NVIDIA ACE for Games](https://developer.nvidia.com/ace-for-games)**

Choose cloud or on-device components for a game character. NVIDIA provides Unreal Engine 5 plugins for local speech recognition, language generation and TTS, as well as a beta C/C++ Game Agent SDK for custom engines. The game still needs to supply character state, allowable actions and fallback dialogue. Check plugin and model versions, GPU support, VRAM, and the terms of each component before release.

Tags: `NPC` · `Dialogue` · `Local inference` · `ASR` · `TTS` · `Unreal Engine` · `C++`. Source reviewed: 2026-11-26. Further reading: [Unreal Engine plugins and custom engine SDK](https://developer.nvidia.com/blog/build-on-device-ai-companions-with-the-nvidia-ace-game-agent-sdk-and-unreal-engine-5-plugins/)

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Convai](https://convai.com/) | Adds conversational NPCs with speech, memory, emotion, and in-scene actions. | Tools & platforms | Coding / Scenes / Runtime AI |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Convai](https://convai.com/)**

Convai connects game characters to runtime conversation and behavior services through engine integrations. Its Unity guides cover installation, sample scenes, and character setup; public Unreal SDK source is also available. Browser experiences require an account. This provides AI behavior inside an existing game, rather than generating a complete game. Public SDKs do not include the full hosted AI service.

Tags: `Runtime AI` · `NPC dialogue` · `Character actions` · `Unity / Unreal`. Source reviewed: 2026-10-18. Further reading: [Unity SDK documentation](https://docs.convai.com/api-docs/plugins-and-integrations/convai-unity-sdk) · [Unreal SDK source](https://github.com/Conv-AI/Convai-UnrealEngine-SDK-V4) · [Projects and experiences](https://convai.com/gallery)

- **Demo · interactive:** [Try character experiences](https://x.convai.com/). Account-required browser character experiences; these are conversations and role-play, not complete game-generation demos.
- **Source · sdk:** [Unreal engine SDK source](https://github.com/Conv-AI/Convai-UnrealEngine-SDK-V4). Public engine integration source; the complete cloud conversation service is not included.
- **Tutorial · tutorial:** [Build your first AI character](https://docs.convai.com/api-docs/plugins-and-integrations/convai-unity-sdk/getting-started). Official Unity installation, service setup, sample-scene, and custom-character walkthrough.

</details>

<a id="testing"></a>

## Testing & QA

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [GUT · Godot Unit Test](https://github.com/bitwes/Gut) | A community Godot testing framework for GDScript assertions, test doubles, and parameterized cases. | Tools & platforms | Coding / Testing |
| [Unity Test Framework](https://docs.unity3d.com/6000.2/Documentation/Manual/test-framework/test-framework-introduction.html) | Unity's official testing framework, with Edit mode, Play mode, and command-line execution. | Tools & platforms | Coding / Testing / Shipping |
| [Unreal · Automation Test Framework](https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine) | UE's official infrastructure for unit, functional, content stress, and screenshot comparison tests. | Tools & platforms | Coding / Scenes / Testing / Shipping |
| [GameGen-Verifier](https://github.com/NetX-lab/GameGen-Verifier) · 2026 | Verifies generated game behavior through runtime state hooks and focused checks. | Research & benchmarks | Coding / Testing |
| [GameCI](https://game.ci/docs/) | Community-maintained Unity build and test automation for CI, with reusable GitHub Actions and container workflows. | Tools & platforms | Coding / Testing / Shipping |
| [GdUnit4](https://github.com/godot-gdunit-labs/gdUnit4) | A Godot testing framework for GDScript, C# and scenes, with assertions, test doubles, scene inputs and CI reports. | Tools & platforms | Coding / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[GUT · Godot Unit Test](https://github.com/bitwes/Gut)**

Provides a CLI and JUnit XML output for automated regression checks on generated game state, damage, inventory, and other logic. GUT and Godot versions have explicit compatibility requirements; passing logic tests still leaves visuals, controls, and scene integration to check.

Tags: `Godot` · `Unit testing` · `GDScript` · `CLI` · `JUnit`. Source reviewed: 2026-10-18. Further reading: [Author documentation](https://gut.readthedocs.io/)

**[Unity Test Framework](https://docs.unity3d.com/6000.2/Documentation/Manual/test-framework/test-framework-introduction.html)**

Enables ongoing regression checks for generated scripts and scene behavior, using UnityTest across frames to check lifecycles, coroutines, and state changes. Edit mode and Play mode have different execution loops; tests should wait for real frames or conditions rather than only confirming script creation. The separately checked Test Framework 1.4.6 API returns a job GUID and documents multi-frame cancellation cleanup. Active tests become Canceled and remaining tests NotRun; do not equate cancellation with passing or assume compatibility with every Editor package version.

Tags: `Unity` · `Testing` · `Edit mode` · `Play mode` · `CLI`. Source reviewed: 2026-10-18. Further reading: [Package and API documentation](https://docs.unity3d.com/Packages/com.unity.test-framework@latest/) · [Versioned test-job and cancellation API](https://docs.unity3d.com/Packages/com.unity.test-framework@1.4/api/UnityEditor.TestTools.TestRunner.Api.TestRunnerApi.html)

**[Unreal · Automation Test Framework](https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine)**

Can bring Blueprint compilation, level loading, simulated input, and visual regression checks into an agent feedback loop, alongside interfaces such as Functional Testing. Tests require the appropriate plugins and state cleanup; the framework runs within the engine. ResumeRunTest reads an existing JSON report, resumes NotRun tests, and marks interrupted in-progress tests as failures. Preserve the report and distinguish compatible editor and client test contexts.

Tags: `Unreal Engine` · `Automated testing` · `Blueprint` · `Visual regression` · `Content validation`. Source reviewed: 2026-10-18. Further reading: [Command-line reports and interrupted-run resumption](https://dev.epicgames.com/documentation/en-us/unreal-engine/run-automation-tests-in-unreal-engine)

**[GameGen-Verifier](https://github.com/NetX-lab/GameGen-Verifier)**

Breaks game requirements into independently testable checkpoints and checks functionality through browser and runtime adapters. The repository provides GGV-Harness and verifier skills for Codex and Claude. Public code does not include all generated games, run outputs, or private configurations. State hooks also provide observability beyond a purely black-box playtest.

Tags: `Functional verification` · `Playwright` · `Runtime state` · `Verifier Skill`. Source reviewed: 2026-10-18. Further reading: [Paper](https://arxiv.org/abs/2605.07442)

**[GameCI](https://game.ci/docs/)**

Run Unity Edit mode and Play mode tests, archive their reports, and build selected player targets from a repository. Pin the action, exact Editor version, runner OS and target toolchain; Unity activation and CI credentials must be configured separately. The reviewed unity-builder 6.0.0 and unity-test-runner 4.4.0 releases delegate to game-ci/cli, while the documentation still labels its examples v4. Check the release notes before copying an older workflow. Both action repositories declare MIT. That license does not include Unity Editor rights or hosted runner capacity. This community project is not affiliated with Unity Technologies.

Tags: `Unity` · `CI` · `GitHub Actions` · `Build automation` · `Test reports`. Source reviewed: 2026-11-25. Further reading: [Unity build workflow and Editor selection](https://game.ci/docs/github/builder/) · [Unity test reports and activation](https://game.ci/docs/github/test-runner/) · [Builder 6.0.0 release and CLI migration](https://github.com/game-ci/unity-builder/releases/tag/v6.0.0) · [Test runner 4.4.0 release](https://github.com/game-ci/unity-test-runner/releases/tag/v4.4.0) · [Builder source and MIT license](https://github.com/game-ci/unity-builder#licence) · [Test runner source and MIT license](https://github.com/game-ci/unity-test-runner#license)

**[GdUnit4](https://github.com/godot-gdunit-labs/gdUnit4)**

Create a test suite for a gameplay rule or scene, drive its inputs with Scene Runner, and retain assertions and reports from editor or command-line runs. The reviewed 6.2.3 release is MIT-licensed. Its 6.2.x compatibility table lists Godot 4.5 through 4.7.1, while Godot 4.3/4.4 projects use the older 5.x line. Match the framework to the exact Godot version before installing. C# tests require the separately documented .NET setup. Scene assertions cover the conditions you write. They do not replace checking rendered appearance, controls and game feel in the target build.

Tags: `Godot` · `GDScript` · `C#` · `Scene testing` · `CLI` · `JUnit`. Source reviewed: 2026-11-25. Further reading: [GdUnit4 installation and first test](https://godot-gdunit-labs.github.io/gdUnit4/latest/) · [GdUnit4 6.2.3 release](https://github.com/godot-gdunit-labs/gdUnit4/releases/tag/v6.2.3) · [Versioned Godot compatibility table](https://github.com/godot-gdunit-labs/gdUnit4/blob/v6.2.3/README.md#compatibility-overview) · [GdUnit4 6.2.3 MIT license](https://github.com/godot-gdunit-labs/gdUnit4/blob/v6.2.3/LICENSE)

</details>

### Benchmark

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [GameDevBench](https://github.com/waynchi/gamedevbench) · 2026 | Evaluates coding agents on development tasks in existing Godot projects. | Research & benchmarks | Coding / Scenes / Testing |
| [GameXpert-Bench](https://arxiv.org/abs/2608.21833) · 2026 | Benchmarks game creation, bug fixing, and iterative improvement in three tracks. | Research & benchmarks | Planning / Coding / Testing |
| [GameEngineBench](https://arxiv.org/abs/2607.03525) · 2026 | Tests agent-written C++ runtime changes in real Unreal Engine projects. | Research & benchmarks | Coding / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[GameDevBench](https://github.com/waynchi/gamedevbench)**

The repository contains 333 tasks across 2D, 3D, UI, and gameplay logic. Agents receive an existing project and a task, then produce changes that can be checked in the engine. Comparable official runs require Godot 4.4.1 and provide image or video feedback. This measures bounded development tasks, not the quality of commercial games created from scratch.

Tags: `Development benchmark` · `Godot` · `Multimodal` · `Visual feedback`. Source reviewed: 2026-10-18. Further reading: [Paper](https://arxiv.org/abs/2602.11103)

**[GameXpert-Bench](https://arxiv.org/abs/2608.21833)**

The paper introduces GameGen, GameFix, and GameOpt using complete development trajectories to study the lifecycle beyond a single generation. At review, the official repository still said data and evaluation code were being prepared for release. Treat it as a paper and protocol reference, not a ready-to-run benchmark.

Tags: `Development benchmark` · `Bug fixing` · `Iterative improvement` · `Full release pending`. Source reviewed: 2026-10-18. Further reading: [Repository and release status](https://github.com/Kwen-Chen/GameXpert-Bench)

**[GameEngineBench](https://arxiv.org/abs/2607.03525)**

Paper v2 describes 110 scoped C++ tasks from nine Unreal projects. Agents receive a buildable start, allowed files, and behavioral requirements. After compilation and Play-in-Editor listen-server tests, an LLM judge reviews the specification, test evidence, edits, and reference solution to determine success. The paper-linked repository could not be retrieved during review, so runnable-code availability remains unverified. The scope is local C++ implementation, not complete 3D game generation.

Tags: `Development benchmark` · `Unreal Engine` · `C++` · `Behavior tests`. Source reviewed: 2026-10-18. Further reading: [Paper-linked repository (availability unverified)](https://github.com/Nitrode-Research/GameEngineBench) · [Versioned evaluation protocol](https://arxiv.org/html/2607.03525v2)

</details>

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Unreal Engine · Gauntlet](https://dev.epicgames.com/documentation/unreal-engine/gauntlet-automation-framework-overview-in-unreal-engine?lang=en-US) | Orchestrates game test sessions with multiple processes, roles, devices, and collected logs. | Guides & examples | Testing / Shipping |
| [Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines) | Game-specific accessibility guidance for designers, developers and test teams. | Guides & examples | Planning / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Unreal Engine · Gauntlet](https://dev.epicgames.com/documentation/unreal-engine/gauntlet-automation-framework-overview-in-unreal-engine?lang=en-US)**

Gauntlet consumes prepared cooked builds and launches configured game roles through AutomationTool. Game-specific test nodes define assertions and terminal outcomes; launching a client and server alone does not establish scenario success. Build production, device availability, process cleanup, and parallel-session port allocation remain separate responsibilities.

Tags: `Unreal Engine` · `AutomationTool` · `Multi-process testing` · `Cooked builds`. Source reviewed: 2026-10-18.

**[Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines)**

The guidelines cover accessible game experiences and provide criteria for review. They are best-practice guidance, not a legal compliance checklist or certification. Automated scans alone cannot replace manual assessment and testing with disabled players.

Tags: `Accessibility` · `QA` · `Guidelines`. Source reviewed: 2026-10-18.

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Microsoft's browser automation MCP server for exposing page structure, interactions, and browser feedback to agents. | Tools & platforms | Testing / Shipping |
| [Regression Games](https://github.com/Regression-Games/RGUnityBots) | Provides a public Unity SDK for gameplay recording, input replay, and regression-test reference workflows. | Tools & platforms | Testing / Shipping |
| [modl.ai](https://modl.ai/) | Uses visual agents and natural-language tasks to test uploaded game builds. | Tools & platforms | Testing / Shipping |
| [Playwright Test](https://playwright.dev/docs/test-snapshots) | Browser testing with DOM actions, assertions and screenshot comparisons. | Tools & platforms | Coding / Testing |
| [Unreal Insights](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-insights-in-unreal-engine) | Epic's Unreal Engine trace capture and analysis suite for investigating frame time, memory, networking and asset loading. | Tools & platforms | Coding / Testing / Shipping |
| [RenderDoc](https://renderdoc.org/) | Capture and inspect a frame of a game you develop to diagnose incorrect rendering. | Tools & platforms | Testing |
| [Google Cloud Device Run](https://docs.cloud.google.com/developer-device-platform/device-run) | Run prepared Android and iOS tests across Google Cloud’s hosted device configurations. | Tools & platforms | Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Playwright MCP](https://github.com/microsoft/playwright-mcp)**

Useful for browser game menus, HUDs, launch flows, keyboard input, and screenshots. The default interface uses accessibility trees; coordinate-based mouse tools require the optional vision capability. Neither interface automatically exposes internal Canvas or WebGL state, so game debug instrumentation may be needed. The checked README warns that the server is not a security boundary and documents browser_run_code_unsafe as arbitrary JavaScript execution in the Playwright server process. The separate Playwright CLI repository provides a CLI + Skills workflow.

Tags: `Playwright` · `MCP` · `Browser testing` · `HUD` · `Canvas limitations`. Source reviewed: 2026-10-19. Further reading: [Pinned tools and security boundaries](https://github.com/microsoft/playwright-mcp/blob/b8b4183e099f136cbec0388a6088d4aa2f6b9685/README.md#security) · [Companion CLI + Skills](https://github.com/microsoft/playwright-cli)

**[Regression Games](https://github.com/Regression-Games/RGUnityBots)**

The public Unity SDK combines gameplay recording, state inspection, input playback, bot logic, and validation workflows. Its official first-test tutorial and Boss Room UI-testing project remain available in GitHub repositories. Treat this as a reference integration: the old documentation domain was unreachable during review, and current hosted-service availability and maintenance were not confirmed. SDK source is public; check compatibility and service requirements before adopting it.

Tags: `Unity` · `Automated playtesting` · `Input replay` · `Regression testing` · `Reference integration`. Source reviewed: 2026-10-18. Further reading: [Unity SDK](https://github.com/Regression-Games/RGUnityBots) · [Boss Room UI-testing sample](https://github.com/Regression-Games/UITest-BossRoom) · [First-test tutorial repository fallback](https://github.com/Regression-Games/RegressionDocs/blob/main/docs/getting-started/creating-your-first-automated-test.mdx)

- **Demo · examples:** [Runnable Boss Room sample](https://github.com/Regression-Games/UITest-BossRoom). A complete Unity sample project with UI tests; download and open locally rather than playing in a browser.
- **Source · sdk:** [Unity testing SDK source](https://github.com/Regression-Games/RGUnityBots). Public client SDK source; it does not contain the complete hosted dashboard backend.
- **Tutorial · tutorial:** [Your first automated test](https://github.com/Regression-Games/RegressionDocs/blob/main/docs/getting-started/creating-your-first-automated-test.mdx). Official first-test walkthrough preserved in the documentation repository. The former live documentation domain was unreachable during review.

**[modl.ai](https://modl.ai/)**

The current commercial service observes screens and sends simulated inputs without requiring an engine SDK. Teams upload a build, describe test tasks, and review captured sessions and bug reports. Its stated coverage includes Android and desktop; timing-critical gameplay remains limited. The vendor also describes game-specific model training using test-run data; SDK-free does not mean no game-specific preparation. The current product differs from older SDK-based documentation. Public self-service gameplay, complete product source, and an independent hands-on tutorial were not verified.

Tags: `Automated playtesting` · `Visual agents` · `Commercial service` · `Game QA`. Source reviewed: 2026-10-18. Further reading: [Request a product demonstration](https://modl.ai/contact)

- **Demo · service:** [Book a product demo](https://modl.ai/contact). Commercial demonstration by arrangement; this is not a public playable game or instant sandbox.
- **Source · unavailable:** Full product source unavailable. No complete source release for the current hosted testing product was verified; older public samples are not its backend.
- **Tutorial · service:** [Workflow overview](https://modl.ai/). Official upload, task-definition, and reporting overview; detailed onboarding is provided through the service.

**[Playwright Test](https://playwright.dev/docs/test-snapshots)**

Screenshot assertions wait for two matching captures before comparison, but stable pixels do not prove application readiness. Record browser, fonts, viewport and capture options: animation disabling, masks and styles can alter evidence. DOM access is a different observation surface from screenshot-only control or Playwright MCP.

Tags: `Browser testing` · `Visual regression` · `DOM`. Source reviewed: 2026-10-18. Further reading: [Actionability](https://playwright.dev/docs/actionability) · [Screenshot assertion API](https://playwright.dev/docs/api/class-pageassertions)

**[Unreal Insights](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-insights-in-unreal-engine)**

Record a representative game or editor session, preserve its .utrace file with the engine version, build configuration and enabled trace channels, then inspect the relevant timing, memory or loading tracks. The reviewed Epic documentation is labeled Unreal Engine 5.9. Insights ships with binary engine installations or can be built as the UnrealInsights target. Tracing setup and available workflows depend on the engine build and operating system. Engine use and source access follow the Unreal Engine EULA, not a permissive open-source license. A trace identifies measured work in that session. Compare equivalent workloads and hardware before treating a timing change as a regression.

Tags: `Unreal Engine` · `Performance profiling` · `Trace capture` · `Memory` · `Asset loading`. Source reviewed: 2026-11-25. Further reading: [Epic testing and performance tool directory](https://dev.epicgames.com/documentation/en-us/unreal-engine/testing-and-optimizing-your-content) · [Unreal Engine license and source-access terms](https://www.unrealengine.com/eula/unreal)

**[RenderDoc](https://renderdoc.org/)**

Inspect draw calls, render targets, textures, and pipeline state in a frame capture. The project documents Vulkan, Direct3D 11 and 12, OpenGL, and OpenGL ES support across its supported targets. Match the graphics API and target to the capture workflow. Use a separate profiler when you need representative frame-time measurements.

Tags: `Graphics debugging` · `Frame capture` · `Vulkan` · `Direct3D` · `OpenGL`. Source reviewed: 2026-11-26. Further reading: [RenderDoc source and supported graphics APIs](https://github.com/baldurk/renderdoc) · [RenderDoc releases](https://github.com/baldurk/renderdoc/releases)

**[Google Cloud Device Run](https://docs.cloud.google.com/developer-device-platform/device-run)**

The Developer Device Platform preview runs Android instrumentation tests or executables and iOS XCTest suites. Submit a compatible build and tests, then collect logs and reports from Cloud Storage. Game controls and pass criteria belong in the test suite. Google has announced the Firebase Test Lab shutdown for September 30, 2027 and provides migration instructions.

Tags: `Android` · `iOS` · `Mobile` · `Device farm` · `CI` · `Firebase Test Lab`. Source reviewed: 2026-11-26. Further reading: [Developer Device Platform setup](https://docs.cloud.google.com/developer-device-platform/quickstart) · [Migrate from Firebase Test Lab](https://firebase.google.com/docs/test-lab/migrate)

</details>

<a id="publishing"></a>

## Publishing

### Publishing platform

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [CrazyGames](https://developer.crazygames.com/) | Play browser games and prepare web builds for CrazyGames submission, testing, and launch. | Tools & platforms | Shipping |
| [Epic Games Store](https://store.epicgames.com/en-US/distribution) | Browse game releases and prepare store distribution through Epic's self-service developer tools. | Tools & platforms | Shipping |
| [GOG](https://www.gog.com/submit-your-game) | Discover DRM-free desktop releases and submit a game to GOG's curated catalog. | Tools & platforms | Shipping |
| [itch.io](https://itch.io/developers) | Discover independent games and publish project pages with browser builds or downloadable releases. | Tools & platforms | Shipping |
| [Steam](https://partner.steamgames.com/) | Discover desktop games and use Steamworks to prepare store pages, builds, testing, and release. | Tools & platforms | Shipping |
| [Google Play Console](https://developer.android.com/distribute/console) | Manage Android game builds, test tracks, store listings, and Google Play rollouts. | Tools & platforms | Testing / Shipping |
| [App Store Connect](https://developer.apple.com/app-store-connect/) | Distribute game betas through TestFlight, manage store listings, and submit builds for App Review. | Tools & platforms | Testing / Shipping |
| [Poki for Developers](https://developers.poki.com/) | Submit a web game build for Poki playtesting, QA, and curated browser distribution. | Tools & platforms | Testing / Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[CrazyGames](https://developer.crazygames.com/)**

CrazyGames hosts browser games, with a separate developer portal and documentation for submission, technical requirements, SDK integration, and testing. Submissions receive QA review; Basic Launch and Full Launch have different requirements and availability. Supported web technologies span multiple engines. A playable portal build is a distribution artifact, not evidence that the complete game project is public or that AI developed it.

Tags: `Publishing` · `Game discovery` · `Browser games`. Source reviewed: 2026-10-20. Further reading: [Browse games on CrazyGames](https://www.crazygames.com/) · [CrazyGames publishing documentation](https://docs.crazygames.com/) · [CrazyGames submission requirements](https://docs.crazygames.com/requirements/intro/)

- **Demo · service:** [Browse games on CrazyGames](https://www.crazygames.com/). Browser-game portal. Individual titles have their own input, device, and network requirements.
- **Source · unavailable:** Platform listing is not game source. Browser-delivered files are not automatically the complete maintainable project; verify creator-provided source separately.
- **Tutorial · tutorial:** [CrazyGames publishing documentation](https://docs.crazygames.com/). Official requirements, SDK guides, testing tools, and launch workflow for web games.

**[Epic Games Store](https://store.epicgames.com/en-US/distribution)**

Epic Games Store offers a player storefront and publishing tools in the Epic Developer Portal for product pages, builds, offers, and updates. Distribution is engine-agnostic; using Unreal Engine is not a prerequisite. Developers still need account onboarding and must meet the store's content and product requirements. A store listing is distinct from a browser demo, an AI-development claim, or complete source code.

Tags: `Publishing` · `Game discovery` · `Desktop games`. Source reviewed: 2026-10-20. Further reading: [Browse games on Epic Games Store](https://store.epicgames.com/en-US/) · [Epic Developer Portal documentation](https://dev.epicgames.com/docs/dev-portal)

- **Demo · service:** [Browse games on Epic Games Store](https://store.epicgames.com/en-US/). Player storefront. Check each product's release status and supported systems; the store is not a playable project.
- **Source · unavailable:** Platform listing is not game source. Game source and reuse rights must be checked independently of Epic Games Store availability.
- **Tutorial · tutorial:** [Epic Games Store publishing overview](https://store.epicgames.com/en-US/distribution). Official overview and FAQ for self-service distribution, developer setup, and store requirements.

**[GOG](https://www.gog.com/submit-your-game)**

GOG is a curated digital game store with DRM-free releases and an optional desktop client. The official submission form is the developer entry point for proposing a game; submitting it does not guarantee acceptance or immediate publication. Verify each game's supported operating systems, edition, and release status. DRM-free distribution is different from publishing the game's source code.

Tags: `Publishing` · `Game discovery` · `Desktop games`. Source reviewed: 2026-10-20. Further reading: [Browse games on GOG](https://www.gog.com/en/games) · [Submit a game to GOG](https://lp.gog.com/submit-your-game/en)

- **Demo · service:** [Browse games on GOG](https://www.gog.com/en/games). Desktop game catalog. Check the individual product and system requirements rather than assuming browser play.
- **Source · unavailable:** Platform listing is not game source. DRM-free describes distribution restrictions, not whether complete source or reusable assets are available.
- **Tutorial · service:** [Submit a game to GOG](https://www.gog.com/submit-your-game). Official submission page with an embedded developer form. Catalog inclusion requires a separate publishing decision.

**[itch.io](https://itch.io/developers)**

itch.io lets creators manage game pages, screenshots, files, development logs, and updates. HTML5 builds can run in the browser; other releases can be provided as downloads with platform labels. A project's page can also contain a demo or work in development, so inspect the actual uploads and instructions. Publishing a playable build does not automatically make its source public.

Tags: `Publishing` · `Game discovery` · `Browser games` · `Desktop games`. Source reviewed: 2026-10-20. Further reading: [Browse games on itch.io](https://itch.io/games) · [Create your first itch.io page](https://itch.io/docs/creators/getting-started)

- **Demo · service:** [Browse games on itch.io](https://itch.io/games). Independent game catalog with both browser and downloadable games. Availability and license vary by project.
- **Source · unavailable:** Platform listing is not game source. Creators may publish source separately, but a game page or downloadable binary alone is not complete project source.
- **Tutorial · tutorial:** [Create your first itch.io page](https://itch.io/docs/creators/getting-started). Official guide to project information, uploads, classification, publishing, and updates.

**[Steam](https://partner.steamgames.com/)**

Valve's Steam storefront distributes released games; Steamworks is the developer portal for onboarding, store presence, build uploads, testing, and updates. Publishing requires partner setup and review of the store page and build. A Coming Soon page, a demo, and a released game are different states. Steam availability does not establish AI authorship or public game source.

Tags: `Publishing` · `Game discovery` · `Desktop games`. Source reviewed: 2026-10-20. Further reading: [Browse games on Steam](https://store.steampowered.com/) · [Steamworks getting started](https://partner.steamgames.com/doc/gettingstarted)

- **Demo · service:** [Browse games on Steam](https://store.steampowered.com/). Game storefront. Check each product's release status, supported systems, and acquisition requirements; this is not an embedded browser demo.
- **Source · unavailable:** Platform listing is not game source. Complete source must be verified separately for each game; a Steam listing does not supply it.
- **Tutorial · tutorial:** [Steamworks getting started](https://partner.steamgames.com/doc/gettingstarted). Official publishing workflow covering partner setup, builds, store presence, and release review.

**[Google Play Console](https://developer.android.com/distribute/console)**

Upload an Android App Bundle, choose internal, closed, open, or production release tracks, and review the store listing before rollout. The account needs release permissions. Certain personal developer accounts must complete testing requirements before they can request production access.

Tags: `Android` · `Mobile games` · `Publishing` · `Android App Bundle` · `Play testing`. Source reviewed: 2026-11-26. Further reading: [Google Play release workflow](https://support.google.com/googleplay/android-developer/answer/9859348) · [Google Play Console developer portal](https://play.google.com/console/)

**[App Store Connect](https://developer.apple.com/app-store-connect/)**

Create the app record, upload the game build, and assign it to internal or external TestFlight testers. For an App Store release, prepare the listing and submit the selected build for review. Apple Developer Program access and suitable account roles are required.

Tags: `iOS` · `macOS` · `TestFlight` · `Publishing` · `Mobile games`. Source reviewed: 2026-11-26. Further reading: [App Store Connect workflow](https://developer.apple.com/help/app-store-connect/get-started/app-store-connect-workflow/) · [TestFlight beta testing overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/)

**[Poki for Developers](https://developers.poki.com/)**

Prepare a desktop, mobile, and tablet web build. Use the Poki Inspector to check SDK integration and technical requirements before requesting a playtest. The initial moderation checkpoint precedes playtesting, and public release depends on Poki’s QA requirements and selection.

Tags: `Browser games` · `HTML5` · `Publishing` · `Poki SDK` · `Playtesting`. Source reviewed: 2026-11-26. Further reading: [Submit a web game to Poki](https://developers.poki.com/guide/adding-your-game) · [Poki technical and quality requirements](https://developers.poki.com/guide/requirements-quality)

</details>

<a id="world"></a>

## World models

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [StreamRender-H3](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/) · 2026 | A code engine maintains the world while streaming diffusion renders its semantic maps. | Research & benchmarks | Coding / Scenes / World models |
| [Oasis: A Universe in a Transformer](https://oasis-model.github.io/) · 2024 | A neural game research release that predicts Minecraft-style frames from prior frames and actions. | Research & benchmarks | Coding / World models |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[StreamRender-H3](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/)**

NVIDIA Sol-Engine's Interactive Coding Worlds system uses a three.js racing game. The engine handles map, physics, collision, and input, while a two-step streaming MiniMax-H3 model renders semantic video conditioned on a first frame and prompt. Reported training and tests cover that one game and third-person view. Semantic colors identify classes rather than individual objects. Diffusion-render timings use eight GB200 GPUs; the causal decoder is measured separately on one GB200. Independent stage timings do not establish end-to-end input-to-display latency. Runtime source and a weight bundle are public, with component-specific terms.

Tags: `hybrid-renderer` · `executable-state` · `streaming` · `three.js` · `MiniMax-H3` · `NVIDIA`. Source reviewed: 2026-10-19. Further reading: [Sol-Engine](https://nvlabs.github.io/Sana/Sol-Engine/) · [Agent workflow](https://nvlabs.github.io/Sana/Sol-Engine/docs/agent-workflow/) · [Pinned runtime source](https://github.com/NVlabs/Sana/tree/0527465fdcbbf27180a76419a4e73643aa1aac73/models/streamrender_h3) · [Weights and component licenses](https://huggingface.co/Efficient-Large-Model/StreamRender-H3)

**[Oasis: A Universe in a Transformer](https://oasis-model.github.io/)**

Oasis by Decart and Etched uses a Transformer autoencoder and latent diffusion. Its MIT-licensed inference code and 500M checkpoint are a downsized release, separate from the larger hosted demo. Hugging Face currently gates weight downloads behind agreement to share contact information. The public script generates video from an initial frame and action sequence; it does not establish a complete live game interface or training pipeline. The authors identify limits in long-term memory, precise inventory control, generalization, and object consistency.

Tags: `neural-simulator` · `interactive-video` · `transformer` · `Minecraft` · `released-code`. Source reviewed: 2026-10-19. Further reading: [Inference code](https://github.com/etched-ai/open-oasis) · [500M weights, license and access](https://huggingface.co/Etched/oasis-500m)

</details>

### Paper

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [SolarRenderer](https://enderfga.cn/SolarRenderer/) · 2026 | Turns engine- or agent-generated structure videos into styled final visuals. | Research & benchmarks | Coding / Scenes / World models |
| [Code World Model: Coding Agent as World Brain](https://arxiv.org/abs/2608.25927) · 2026 | A coding agent writes executable rules and persistent state to drive a video world. | Research & benchmarks | Planning / Coding / World models |
| [Programmable World Model](https://arxiv.org/abs/2609.10540) · 2026 | Explicit global state and programmable rules preserve entities outside the camera view. | Research & benchmarks | Coding / Testing / World models |
| [CoDeR — Code Plans, Diffusion Renders](https://arxiv.org/abs/2609.26458) · 2026 | Collaborating agents build executable worlds, with diffusion models rendering observations. | Research & benchmarks | Planning / Coding / World models |
| [Magpie: Real-Time World Renderer for Interactive Games](https://arxiv.org/abs/2608.27168) · 2026 | A game engine runs gameplay while a separate Render Server generates final visuals. | Research & benchmarks | Coding / Scenes / World models |
| [SolarWM](https://arxiv.org/abs/2609.02886) · 2026 | An interactive video world model framework for open data, training, and long-horizon inference. | Research & benchmarks | Coding / Scenes / World models |
| [WorldCoder](https://arxiv.org/abs/2402.12275) · 2024 | Induces Python world models from environment interactions, then plans within them. | Research & benchmarks | Planning / Coding / World models |
| [GIF-MCTS / Code World Models Benchmark](https://arxiv.org/abs/2405.15383) · 2024 | Synthesizes runnable environment models through generate, improve, and fix tree search. | Research & benchmarks | Planning / Coding / Testing / World models |
| [Code World Models for General Game Playing](https://arxiv.org/abs/2510.04542) · 2025 | Compiles natural-language game rules into verifiable simulators for MCTS planning. | Research & benchmarks | Planning / Coding / Testing / World models |
| [PoE-World](https://arxiv.org/abs/2505.10819) · 2025 | Combines small programmatic experts to model stochastic world dynamics. | Research & benchmarks | Planning / Coding / World models |
| [FactorSim](https://arxiv.org/abs/2409.17652) · 2024 | Generates simulation and task code from language using factorized state representations. | Research & benchmarks | Planning / Coding / Testing / World models |
| [Genie: Generative Interactive Environments](https://arxiv.org/abs/2402.15391) · 2024 | Learns latent-action-controlled 2D worlds from videos without action labels. | Research & benchmarks | World models |
| [GameNGen — Diffusion Models Are Real-Time Game Engines](https://arxiv.org/abs/2408.14837) · 2024 | Trains an interactive diffusion simulator from DOOM gameplay trajectories. | Research & benchmarks | Testing / World models |
| [DIAMOND — Diffusion for World Modeling](https://arxiv.org/abs/2405.12399) · 2024 | Trains reinforcement learning agents inside diffusion world models that preserve visual detail. | Research & benchmarks | Testing / World models |
| [GameFactory](https://arxiv.org/abs/2501.08325) · 2025 | Combines open-domain video generation with keyboard and mouse action control. | Research & benchmarks | World models |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[SolarRenderer](https://enderfga.cn/SolarRenderer/)**

Few-Step Generative Reference Rendering conditions MiniMax-H3 on semantic maps, grayboxes, skeletons, depth, and other structures, with an optional first frame and text. Control and four-step LoRAs include a block-causal variant. Code is Apache-2.0; weights use the geographically restricted MiniMax H3 Community License, and data has component-specific terms, including noncommercial and research-only portions. Upstream programs must maintain world state and rules. Four-step sampling alone does not establish real-time consumer-hardware interaction.

Tags: `hybrid-renderer` · `structure-conditioning` · `streaming` · `MiniMax-H3` · `LoRA` · `released-code`. Source reviewed: 2026-10-18. Further reading: [Code](https://github.com/Enderfga/SolarRenderer) · [Paper PDF](https://enderfga.cn/data/solarrenderer.pdf) · [Weights](https://huggingface.co/Enderfga/SolarRenderer) · [Data and evaluation](https://huggingface.co/datasets/Enderfga/SolarRenderer-Data) · [Usage guide](https://github.com/Junchao-cs/SolarWM/blob/main/docs/solar_renderer.md)

**[Code World Model: Coding Agent as World Brain](https://arxiv.org/abs/2608.25927)**

Separates world evolution from visual generation. An agent maintains executable state, which is compiled into controls for a fine-tuned MiniMax-H3 renderer. The released inference interface uses an RGB first-frame anchor, per-frame depth and semantic-ID controls, and per-window prompts. Inference code, LoRAs, and examples are public, but the underlying game code that generates proxies cannot be redistributed. The complete agent-to-engine pipeline cannot be reproduced unchanged from those artifacts.

Tags: `code-world-model` · `coding-agent` · `executable-state` · `hybrid-renderer` · `MiniMax-H3` · `partial-release`. Source reviewed: 2026-10-18. Further reading: [Project](https://buaacyw.github.io/cwm/) · [Inference code](https://github.com/buaacyw/code-world-model) · [Reproduction scope](https://github.com/buaacyw/code-world-model/blob/main/ENVIRONMENT.md)

**[Programmable World Model](https://arxiv.org/abs/2609.10540)**

An agent converts instructions into entity states and state-transition programs. A lightweight engine maintains global state, then compiles stateful 3D oriented bounding boxes and camera trajectories into video model controls. The paper introduces CombatStateBench to check entity counts and irreversible states. The public repository currently centers on project documentation, which does not establish that complete inference code and weights are available.

Tags: `code-world-model` · `executable-state` · `hybrid-renderer` · `persistent-state` · `CombatStateBench`. Source reviewed: 2026-10-18. Further reading: [Project and release progress](https://github.com/AlayaLab/pwm)

**[CoDeR — Code Plans, Diffusion Renders](https://arxiv.org/abs/2609.26458)**

Code Plans, Diffusion Renders: Open-Ended Generative World Modeling uses five collaborating roles to turn concepts into rules, code, and observations, allowing entities to keep evolving outside the current view. The paper studies long-term memory, open-ended interaction, and multi-agent worlds. Its abstract says code and weights will be released; distinguish reported results from artifacts already available.

Tags: `code-world-model` · `multi-agent` · `hybrid-renderer` · `persistent-state` · `research`. Source reviewed: 2026-10-18. Further reading: [Project](https://becauseimbatman0.github.io/CoDeR)

**[Magpie: Real-Time World Renderer for Interactive Games](https://arxiv.org/abs/2608.27168)**

Designers define scenes and rules in a conventional game engine. At runtime, the engine processes player actions and maintains state, while a rendering service transforms engine-produced whitebox frames into final visuals. It demonstrates a division between generative rendering and reproducible gameplay, primarily reducing prototype dependence on complete art assets. The paper reports chunk-based interaction delay and remaining visual-consistency limitations; it does not establish a production-ready game renderer.

Tags: `hybrid-renderer` · `executable-state` · `game-engine` · `render-server` · `research`. Source reviewed: 2026-10-19. Further reading: [Paper v1 latency and limitations](https://arxiv.org/html/2608.27168v1)

**[SolarWM](https://arxiv.org/abs/2609.02886)**

Unifies data, training, and inference interfaces for camera-controlled streaming video. The source matrix lists all three stages for Wan2.2-5B and MiniMax-H3, but later stages for Wan2.2-14B and LTX-2.5 remain forthcoming. Backbones require separate runtime environments. The main data release contains annotations and indexes; latent payloads are separate, and the full processed training-video corpus requires reconstruction or approved access. The main Hugging Face dataset and H3 model repositories also require agreement to share contact information. This infrastructure does not provide a code world with queryable entity state.

Tags: `interactive-video` · `training-framework` · `camera-control` · `streaming` · `released-code`. Source reviewed: 2026-10-19. Further reading: [Code and documentation](https://github.com/Junchao-cs/SolarWM) · [Project](https://junchao-cs.github.io/SolarWM-Web/) · [Data access](https://huggingface.co/datasets/junchaoh-cs/SolarWM-Data) · [H3 weights and access](https://huggingface.co/junchaoh-cs/SolarWM-H3-33B)

**[WorldCoder](https://arxiv.org/abs/2402.12275)**

WorldCoder, a Model-Based LLM Agent represents knowledge of a world as executable Python programs. Interaction records constrain those programs, and planning searches for potential rewards. This NeurIPS 2024 work is primarily evaluated on gridworlds and task planning. It supports study of rule discovery and model repair rather than complete visual game generation.

Tags: `code-world-model` · `program-synthesis` · `model-based-planning` · `gridworld` · `NeurIPS-2024`. Source reviewed: 2026-10-18.

**[GIF-MCTS / Code World Models Benchmark](https://arxiv.org/abs/2405.15383)**

Generating Code World Models with Large Language Models Guided by Monte Carlo Tree Search encodes transition, reward, and termination logic in Python. Trajectories and test feedback guide GIF-MCTS search. The paper also releases CWMB, covering 18 reinforcement learning environments, to evaluate model correctness and downstream planning. It is a foundational reading and evaluation reference for code world models.

Tags: `code-world-model` · `program-synthesis` · `MCTS` · `benchmark` · `CWMB` · `NeurIPS-2024`. Source reviewed: 2026-10-18. Further reading: [Code and CWMB](https://github.com/nicoladainese96/code-world-models) · [Project](https://sites.google.com/view/code-world-models/home)

**[Code World Models for General Game Playing](https://arxiv.org/abs/2510.04542)**

Generates Python state-transition, legal-action, and termination functions from rules and game trajectories, plus heuristic value and hidden-state inference functions for planning. The paper evaluates 10 fully or partially observable games, including board and card games. Avoiding illegal actions depends on the synthesized rules being correct, so model validation remains necessary.

Tags: `code-world-model` · `game-rules` · `MCTS` · `formal-simulator` · `imperfect-information`. Source reviewed: 2026-10-18.

**[PoE-World](https://arxiv.org/abs/2505.10819)**

Compositional World Modeling with Products of Programmatic Experts combines LLM-synthesized programs in an exponentially weighted product of experts, learning complex stochastic world models from few observations. The paper connects these models to planners in Pong and Montezuma's Revenge to demonstrate sample efficiency and generalization to new levels. This is programmatic dynamics modeling rather than an art generation tool.

Tags: `code-world-model` · `program-synthesis` · `stochastic-dynamics` · `Atari` · `model-based-planning`. Source reviewed: 2026-10-18. Further reading: [Code](https://github.com/topwasu/poe-world) · [Project](https://topwasu.github.io/poe-world)

**[FactorSim](https://arxiv.org/abs/2409.17652)**

Generative Simulation via Factorized Representation uses a factorized POMDP representation to reduce context per generation step. It generates 2D game simulations for agent training. Its robotics experiments generate task code, including object states and reward structure, within the existing CLIPort framework. The game benchmark covers eight Pygame environments; 3D game generation is future work in the NeurIPS 2024 paper. Robotics experiments retain 3D relevance without establishing generation of a complete physics engine.

Tags: `code-world-model` · `simulation-generation` · `POMDP` · `benchmark` · `NeurIPS-2024`. Source reviewed: 2026-10-19. Further reading: [Project](https://cs.stanford.edu/~sunfanyun/factorsim/) · [Paper v2 scope](https://arxiv.org/html/2409.17652v2)

**[Genie: Generative Interactive Environments](https://arxiv.org/abs/2402.15391)**

Combines a spatiotemporal video tokenizer, autoregressive dynamics, and a latent action model into generative interactive environments. Users can begin with an image or sketch and explore frame by frame. The ICML 2024 contribution centers on learning control without ground-truth action labels. Dynamics remain implicit in the model, without editable or queryable game rule programs.

Tags: `interactive-video` · `latent-actions` · `neural-simulator` · `2D-platformer` · `ICML-2024`. Source reviewed: 2026-10-18.

**[GameNGen — Diffusion Models Are Real-Time Game Engines](https://arxiv.org/abs/2408.14837)**

A reinforcement learning agent first collects game trajectories. A diffusion model then predicts the next frame from visual history and actions, using conditioning noise augmentation to reduce autoregressive error. The paper demonstrates real-time DOOM simulation on a single TPU. This game-specific neural simulation does not automatically provide maintainable general game rules or an asset pipeline.

Tags: `neural-simulator` · `interactive-video` · `diffusion` · `DOOM` · `ICLR-2025`. Source reviewed: 2026-10-18. Further reading: [Project](https://gamengen.github.io/)

**[DIAMOND — Diffusion for World Modeling](https://arxiv.org/abs/2405.12399)**

Visual Details Matter in Atari studies diffusion models as environment models in which agents learn from imagined trajectories, analyzing how visual detail affects policies. Alongside the Atari 100k evaluation, the paper trains a playable neural engine on prerecorded CS:GO gameplay. It is relevant to simulation, control, and accumulated prediction error.

Tags: `neural-simulator` · `interactive-video` · `diffusion` · `Atari` · `reinforcement-learning` · `NeurIPS-2024`. Source reviewed: 2026-10-18. Further reading: [Code and playable models](https://diamond-wm.github.io/)

**[GameFactory](https://arxiv.org/abs/2501.08325)**

Creating New Games with Generative Interactive Videos proposes domain adapters and action-control modules for autoregressive game video. The public GF-Minecraft dataset includes action labels; the checked repository provides dataset documentation and detection/visualization utilities, without establishing a released training/inference pipeline or model weights. Visual generalization should be evaluated separately from rule correctness, item persistence, and exportable game projects.

Tags: `interactive-video` · `neural-simulator` · `action-control` · `Minecraft` · `dataset` · `ICCV-2025`. Source reviewed: 2026-10-18. Further reading: [Dataset tools and documentation](https://github.com/KlingAIResearch/GameFactory) · [GF-Minecraft dataset](https://huggingface.co/datasets/KlingTeam/GameFactory-Dataset)

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Tencent HY-World 2.0](https://github.com/Tencent-Hunyuan/HY-World-2.0) | Create navigable 3D scenes from text or images, or reconstruct scenes from photos and video. | Tools & platforms | Assets / Scenes / World models |
| [Genie 3 / Project Genie](https://labs.google/fx/projectgenie) · 2025 | Generates interactive video worlds from prompts for real-time exploration. | Tools & platforms | Planning / World models |
| [World Labs Atlas](https://worldlabs.ai/atlas) · 2026 | Generates and reconstructs explorable 3D environments, with tools for scene editing and splat-to-mesh conversion. | Tools & platforms | Assets / Scenes / World models |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Tencent HY-World 2.0](https://github.com/Tencent-Hunyuan/HY-World-2.0)**

The published pipeline produces editable meshes and Gaussian splats. World generation and reconstruction have separate workflows. The official world-generation guide recommends at least four GPUs and a separate vision-language model endpoint for trajectory planning. Import, optimize and test the resulting scene before using it as a game level. Tencent’s community license places regional limits on the model and its outputs, including exclusions for the EU, UK and South Korea.

Tags: `Scene generation` · `3D reconstruction` · `Gaussian splats` · `3DGS` · `Meshes` · `World model`. Source reviewed: 2026-11-26. Further reading: [Project overview and scene examples](https://3d-models.hunyuan.tencent.com/world/) · [World generation workflow and GPU requirements](https://github.com/Tencent-Hunyuan/HY-World-2.0/blob/main/hyworld2/worldgen/README.md) · [Community license and territorial limits](https://github.com/Tencent-Hunyuan/HY-World-2.0/blob/main/License.txt)

**[Genie 3 / Project Genie](https://labs.google/fx/projectgenie)**

Explore video-based generated worlds in Google Labs. Google’s help page says experience length depends on the model and experience. Eligible Ultra subscribers have access, and Pro subscribers can join a waitlist. Users must be 18 or older and daily limits apply. The product documents video downloads. Use it to study environment and camera ideas for your own game.

Tags: `interactive-video` · `neural-simulator` · `text-to-world` · `Google-DeepMind` · `hosted`. Source reviewed: 2026-11-26. Further reading: [Original Genie 3 research demonstration](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) · [Project Genie access and limits](https://support.google.com/labs/answer/16875695?hl=en)

**[World Labs Atlas](https://worldlabs.ai/atlas)**

Atlas is the successor to World Labs Marble. Use Chisel for grayboxing, Viewfinder for reconstruction and camera paths, or the Atlas developer API for a scripted workflow. Use exported spatial assets as inputs to an engine pipeline and check scale, collisions and rendering performance in your game. World Labs has announced that Marble and its API will be discontinued on January 8, 2027.

Tags: `scene-generation` · `explicit-3d` · `Gaussian-splatting` · `mesh-export` · `hosted` · `Marble`. Source reviewed: 2026-11-26. Further reading: [Atlas web app](https://atlas.worldlabs.ai/) · [Atlas API quickstart](https://docs.atlas.worldlabs.ai/quickstart) · [Legacy Marble announcement](https://www.worldlabs.ai/blog/marble-world-model)

</details>

## Further reading and practice

- [Agents: models, harnesses, skills, and MCP](./docs/ecosystem/agents.md)
- [Engine ecosystems: documentation, source, tests, and community practice](./docs/ecosystem/engines.md)
- [AI for 2D and 3D: evaluation versions, asset pipelines, and release boundaries](./docs/ecosystem/2d-3d-development.md)
- [World models: code state, hybrid rendering, video simulation, and explicit 3D](./docs/ecosystem/world-models.md)
- [Three.js prototype: replaying a route after a rule change](./docs/guides/practical-guide.md)

## Maintenance

Edit only `data/segments/*.json` for catalog content. Run `npm run build` to regenerate the list and website, and `npm run check` to validate the data and generated outputs. There is no automatic scraping or scheduled updating. Code, weights, data, and services may have different licenses; read the relevant official terms before use. External projects belong to their respective authors.
