# Awesome AI Game Development

> Pick a tool after checking what it can hand back to your game project.

This catalog lists **935 resources** across game engines, assets, coding agents, production tools, and practical guides. Review dates appear with each entry. Check the source and released version before acting on an integration note.

- [Interactive GameMap website — GitHub Pages](https://openenvision.org/GameMap/)
- [A playable Three.js prototype for testing game rules](../guides/practical-guide.md)
- [Production research: interfaces, evidence and generative-service boundaries](../production/overview.md)
- [Game examples: playable builds and creator sources](https://openenvision.org/GameMap/examples/)
- [Coding agents: skills, engine bridges, and evaluations](../ecosystem/agents.md)
- [Testing library: games, AI environments, assets, rigs, and motion data](testing-library.md)
- [Structured JSON](../../data/resources.json)

## How to read the map

| Layer | What it addresses | Evidence to look for |
| --- | --- | --- |
| Model / coding agent / harness | Reasoning, code changes, and tool execution | Actual tools, runtime feedback, and supported tasks |
| Skill / MCP / CLI | Domain knowledge and engine editing | Real SKILL.md files, protocols, and editor operations |
| Framework / tool | Organizing generation or completing a production task | Inputs, outputs, project formats, and release status |
| Guide / sample project | Learning a production workflow in context | Supported version, editable files, setup, and licensing |

**Example.** To replace a rigged character, check the source format, included textures and animations, and whether your engine can open the exported asset. Open the resource details for file formats and official instructions. For a sample project, check the documented engine version and license before reusing its content.

## Contents

- [1. Coding agents](#agents) — 26 resources
- [2. Engine & creation MCP servers](#engine-mcp) — 17 resources
- [3. Engines & rendering](#engines) — 148 resources
- [4. 2D art & sprites](#2d) — 333 resources
- [5. 3D assets & animation](#3d) — 197 resources
- [6. Audio & voice](#audio) — 40 resources
- [7. Game creation & design](#production) — 147 resources
- [8. Publishing](#publishing) — 27 resources

<a id="agents"></a>

## Coding agents

### Coding model

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) | Turn a gameplay rule into a first playable script with OpenAI’s coding model. | Tools & platforms | Coding / Testing |
| [Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5) | Trace a gameplay bug through existing scripts and review a focused fix. | Tools & platforms | Coding / Testing |
| [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) | Prototype a 3D browser game with WebGL, from terrain shaders to movement physics. | Tools & platforms | Coding / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol)**

Start with a small mechanic, such as a dash with a cooldown. Give the model the movement script and the intended behavior, then ask for the input handling and a test for repeated presses.

Tags: `OpenAI` · `Gameplay scripting` · `Prototyping`. Source reviewed: 2026-12-03.

**[Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5)**

Give Sonnet the steps that reproduce the bug and the scripts that handle the affected state. For a pickup that awards points twice, ask it to trace the collision callbacks and propose a regression test.

Tags: `Anthropic` · `Debugging` · `Code review`. Source reviewed: 2026-12-03.

**[Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)**

Google’s demo used Neon in Antigravity to build a first-person ski simulator from real elevation data. The project combines custom shaders, ski physics and spatial audio. Its terrain and movement systems make useful starting points for a smaller prototype.

Tags: `Google DeepMind` · `WebGL` · `Shaders`. Source reviewed: 2026-12-03.

</details>

### Agent

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [OpenAI Codex](https://learn.chatgpt.com/docs/codex/cli) | A general-purpose coding agent for reading, editing, running commands, and reviewing code in a local repository. | Tools & platforms | Planning / Coding / Testing / Shipping |
| [Claude Code](https://code.claude.com/docs/en/overview) | A coding agent that reads and edits projects, runs tools, and supports skills, hooks, and MCP through terminal and IDE interfaces. | Tools & platforms | Planning / Coding / Testing / Shipping |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Google’s open-source terminal agent for existing Gemini Code Assist customers and legacy paid API or Vertex credentials. | Tools & platforms | Planning / Coding / Testing |
| [OpenCode](https://opencode.ai/docs/) | An open-source coding agent with multiple model providers, Plan / Build modes, and project instructions. | Tools & platforms | Planning / Coding / Testing |
| [Cline](https://github.com/cline/cline) | An open-source coding agent with multiple models, Plan / Act modes, project rules, and MCP support. | Tools & platforms | Planning / Coding / Testing |
| [Aider](https://github.com/Aider-AI/aider) | A terminal AI pair-programming tool built around repository maps, Git changes, and lint and test feedback. | Tools & platforms | Coding / Testing |
| [Google Antigravity](https://antigravity.google/docs/getting-started?tab=cli) | Use Google’s coding agent from the agy terminal, the desktop app, or an editor extension. | Tools & platforms | Planning / Coding / Testing |
| [Qoder](https://qoder.com/) | Work with a repository-aware agent in Qoder’s IDE, JetBrains plugin or terminal. | Tools & platforms | Planning / Coding / Testing |
| [TRAE · TraeCode](https://www.trae.ai/ide/) | Edit code in TRAE’s IDE or hand a feature to its SOLO agent. | Tools & platforms | Planning / Coding / Testing |
| [Kiro](https://kiro.dev/) | Turn a feature idea into requirements, a design and a task list before Kiro implements it. | Tools & platforms | Planning / Coding / Testing |
| [Qwen Code](https://github.com/QwenLM/qwen-code) | Run the open-source Qwen Code agent in a game repository from a terminal or editor. | Tools & platforms | Planning / Coding / Testing |
| [Kilo Code](https://github.com/Kilo-Org/kilocode) | Switch models mid-task in an open-source coding agent for VS Code, JetBrains and the terminal. | Tools & platforms | Planning / Coding / Testing |
| [goose](https://github.com/aaif-goose/goose) | Build and test with the same open-source agent in a desktop app or terminal. | Tools & platforms | Planning / Coding / Testing |
| [JetBrains Junie](https://junie.jetbrains.com/) | Use JetBrains IDE inspections to check the code that Junie changes. | Tools & platforms | Planning / Coding / Testing |
| [Devin Desktop](https://devin.ai/desktop) | The successor to Windsurf runs Devin Local alongside a full code editor. | Tools & platforms | Planning / Coding / Testing |
| [Replit Agent](https://replit.com/products/agent) | Build and preview a browser game inside a Replit-hosted project. | Tools & platforms | Planning / Coding / Testing |
| [Cursor](https://cursor.com/docs/agent/overview) | Use Cursor’s editor agent to navigate a game codebase, edit files, and run local builds or tests. | Tools & platforms | Planning / Coding / Testing |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode) | Use IDE agent mode for multi-file game-code changes and terminal-assisted verification. | Tools & platforms | Coding / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[OpenAI Codex](https://learn.chatgpt.com/docs/codex/cli)**

Useful as the main code execution loop for a game project: break down gameplay, maintain scripts, run builds, and inspect failures. Engine integration still requires a CLI, editor bridge, or MCP server; compiling successfully does not establish that a game is playable.

Tags: `Terminal` · `IDE` · `Desktop` · `Web` · `CLI` · `General-purpose agent` · `Code review` · `MCP` · `Skills`. Source reviewed: 2026-10-18. Further reading: [Official game workflow](https://learn.chatgpt.com/use-cases/browser-games)

**[Claude Code](https://code.claude.com/docs/en/overview)**

Can develop game scripts, migrate architecture, troubleshoot builds, and connect to Unity, Godot, or UE through community MCP servers. Use CLAUDE.md, skills, and editor state together; one MCP demonstration does not establish complete engine automation.

Tags: `Terminal` · `IDE` · `Desktop` · `Web` · `CLI` · `General-purpose agent` · `MCP` · `Skills` · `Hooks`. Source reviewed: 2026-10-18. Further reading: [Official repository and examples](https://github.com/anthropics/claude-code)

**[Gemini CLI](https://github.com/google-gemini/gemini-cli)**

Free individual access and Google AI Pro or Ultra subscriptions moved to Antigravity CLI on June 18, 2026. For a new game project with one of those accounts, use agy. The original gemini command still serves eligible Code Assist organizations and legacy paid credentials.

Tags: `Terminal` · `CLI` · `Google` · `MCP` · `Open source` · `Migration guidance`. Source reviewed: 2026-12-03. Further reading: [Official documentation](https://geminicli.com/docs/) · [Migration to Antigravity CLI](https://antigravity.google/docs/cli/gcli-migration/)

**[OpenCode](https://opencode.ai/docs/)**

Useful for planning and editing game projects with independently selected providers and models. Pin V1 or V2: the V2 migration guide documents incompatible plugin/server APIs, external-directory access allowed by default, and no running LSP or LSP diagnostics despite accepted configuration. Validate permissions, MCP integrations, and compiler/test feedback for the chosen version; editor and gameplay inspection still require separate tools.

Tags: `Terminal` · `Desktop` · `CLI` · `Multiple models` · `Plan / Build` · `Open source` · `AGENTS.md`. Source reviewed: 2026-10-18. Further reading: [Source code](https://github.com/anomalyco/opencode) · [V1 to V2 migration boundaries](https://opencode.ai/v2/docs/migrate-v1/)

**[Cline](https://github.com/cline/cline)**

Useful for reviewing and editing game code in an IDE or CLI, with build output and MCP editor tools in the feedback loop. Reuse .clinerules and skills to capture engine conventions; editor operations depend on the specific bridge service.

Tags: `Terminal` · `IDE` · `Desktop` · `CLI` · `Multiple models` · `MCP` · `Plan / Act`. Source reviewed: 2026-10-18. Further reading: [Documentation](https://docs.cline.bot/)

**[Aider](https://github.com/Aider-AI/aider)**

Useful for changes across files, refactoring, and testable logic in existing game projects, with model options including DeepSeek. It accepts supplied screenshots with a vision-capable model. Its code editing workflow does not directly control Unity, UE, or Blender editors; automated screenshot capture and game interaction need a separate setup.

Tags: `Terminal` · `CLI` · `Git` · `Repository map` · `Multiple models` · `Refactoring`. Source reviewed: 2026-10-19. Further reading: [User documentation](https://aider.chat/docs/) · [Screenshot and image input](https://github.com/Aider-AI/aider/blob/5dc9490bb35f9729ef2c95d00a19ccd30c26339c/aider/website/docs/usage/images-urls.md#L11-L27)

**[Google Antigravity](https://antigravity.google/docs/getting-started?tab=cli)**

Open a game repository with agy to edit scripts and run its build. Existing Gemini CLI users can follow Google’s migration guide to carry over project rules, skills and MCP server settings. Its web dashboard can control an active desktop or CLI session on your machine.

Tags: `Terminal` · `IDE` · `Desktop` · `MCP` · `Web`. Source reviewed: 2026-12-03. Further reading: [Gemini CLI migration guide](https://antigravity.google/docs/cli/gcli-migration/) · [Web remote control](https://antigravity.google/docs/remote-control/)

**[Qoder](https://qoder.com/)**

Give the agent an existing game project and ask it to trace how input reaches the player controller. Its MCP settings let you choose tools and review calls. Qoder also links to a separate product site for China.

Tags: `IDE` · `Terminal` · `Desktop` · `MCP`. Source reviewed: 2026-12-03. Further reading: [MCP configuration](https://docs.qoder.com/user-guide/chat/model-context-protocol) · [Qoder China](https://qoder.cn/)

**[TRAE · TraeCode](https://www.trae.ai/ide/)**

Use IDE mode to tune one movement script alongside the agent. For a larger feature, give SOLO the project context and ask it to plan and implement a first pass. The product site also offers a web workspace.

Tags: `IDE` · `Web` · `SOLO`. Source reviewed: 2026-12-03.

**[Kiro](https://kiro.dev/)**

For a save system, specify what must survive a restart and how to handle an older save. Kiro’s spec workflow makes those decisions reviewable before implementation in a game repository.

Tags: `IDE` · `Terminal` · `Web` · `Specifications`. Source reviewed: 2026-12-03. Further reading: [Spec-driven development](https://kiro.dev/docs/specs/)

**[Qwen Code](https://github.com/QwenLM/qwen-code)**

Use an interactive session to explore unfamiliar gameplay code, or use headless mode for scripted checks. The project also provides a desktop app and an experimental browser interface. Authenticate with a supported subscription or provider key.

Tags: `Terminal` · `IDE` · `Desktop` · `Web` · `Open source`. Source reviewed: 2026-12-03. Further reading: [Documentation](https://qwenlm.github.io/qwen-code-docs/en/)

**[Kilo Code](https://github.com/Kilo-Org/kilocode)**

Keep a gameplay feature in one session while switching between planning and implementation. For example, plan a new enemy’s states, implement its transitions, then inspect the changes in your editor.

Tags: `IDE` · `Terminal` · `Multiple models` · `Open source`. Source reviewed: 2026-12-03. Further reading: [Product website](https://kilo.ai/)

**[goose](https://github.com/aaif-goose/goose)**

Choose a model provider and work through the project’s tic-tac-toe quickstart. Extensions can expose additional tools through MCP, so a game-specific tool can sit alongside the agent’s file and command tools.

Tags: `Desktop` · `Terminal` · `MCP` · `Open source`. Source reviewed: 2026-12-03. Further reading: [Quickstart](https://github.com/aaif-goose/goose/blob/main/documentation/docs/quickstart.md)

**[JetBrains Junie](https://junie.jetbrains.com/)**

Ask Junie in Air to trace a broken call across game scripts, inspect the proposed fix in the IDE and review its diff. The same coding agent is available from the terminal.

Tags: `IDE` · `Terminal` · `Code review`. Source reviewed: 2026-12-03.

**[Devin Desktop](https://devin.ai/desktop)**

Open a game repository and use a worktree to try a change to the character controller. Review the diff and run the game on your machine. The former Cascade agent is retired and new local sessions use Devin Local.

Tags: `IDE` · `Desktop` · `Windsurf` · `Cascade`. Source reviewed: 2026-12-03. Further reading: [Devin Local](https://docs.devin.ai/desktop/devin-local/overview) · [Cascade migration status](https://docs.devin.ai/desktop/cascade)

**[Replit Agent](https://replit.com/products/agent)**

Describe the game rules and ask Agent to create a playable first level. Run it in the project preview and request changes against that version. Code runs inside Replit’s hosted workspace. Local Unity or Unreal editor sessions require a separate workflow.

Tags: `Web` · `Hosted workspace` · `Prototyping`. Source reviewed: 2026-12-03. Further reading: [Agent documentation](https://docs.replit.com/features/agent/overview)

**[Cursor](https://cursor.com/docs/agent/overview)**

Use project rules to record the engine version, build commands, and code conventions, then review the file diff and verify gameplay in the engine. Terminal behavior depends on the configured execution mode. Cloud agents have a separate environment and setup.

Tags: `Coding agent` · `IDE` · `Project rules` · `Terminal`. Source reviewed: 2026-11-26. Further reading: [Cursor editor download](https://cursor.com/download) · [Cursor terminal integration](https://cursor.com/help/ai-features/terminal)

**[GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode)**

Copilot can propose edits, suggest terminal commands, and iterate on errors. Use the local engine or build runner to validate scripts, scenes, and gameplay. IDE support, credit limits, and administrator policies affect available features.

Tags: `IDE` · `Terminal` · `Desktop` · `Web` · `Coding agent` · `VS Code` · `MCP`. Source reviewed: 2026-11-26. Further reading: [GitHub Copilot plans and availability](https://docs.github.com/en/copilot/get-started/plans) · [Copilot IDE integrations](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide) · [Product overview](https://github.com/features/copilot)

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

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[OpenHands · Agent Canvas](https://github.com/OpenHands/OpenHands)**

Can centralize multi-agent tasks, environments, and execution records for game projects. The repository provides the Agent Canvas frontend and orchestration entry point; the core tool loop and Agent Server live in a separate SDK repository. Game automation still requires engine tools.

Tags: `Agent Canvas` · `Environments` · `Multi-agent` · `Open source` · `Orchestration`. Source reviewed: 2026-10-18. Further reading: [Core SDK](https://github.com/OpenHands/software-agent-sdk)

</details>

<a id="engine-mcp"></a>

## Engine & creation MCP servers

### MCP server

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Unity CLI MCP](https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli) | Connect a coding agent to the Unity Editor through the Unity CLI and the project’s Pipeline package. | Tools & platforms | Coding / Scenes / Testing |
| [Unreal Editor MCP](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor) | Create Actors, author Blueprints and edit materials with Epic’s built-in Unreal Editor toolsets. | Tools & platforms | Assets / Scenes / Testing |
| [Roblox Studio MCP](https://create.roblox.com/docs/studio/mcp) | Explore a place’s DataModel, edit Luau scripts and test the game in Studio play mode. | Tools & platforms | Coding / Scenes / Testing |
| [Phaser Editor MCP](https://www.phaser.io/oss/docs/phaser-editor/ai/mcp-server) | Create Phaser scenes, place sprites and edit tilemaps in the running Scene Editor. | Tools & platforms | Assets / Scenes |
| [Cocos Creator MCP](https://github.com/harady/cocos-creator-mcp) | Inspect the scene tree, change component properties and preview the result in Cocos Creator. | Tools & platforms | Coding / Assets / Scenes / Testing |
| [Defold MCP](https://github.com/zrnge/defold-mcp) | Edit collections and GUI nodes, launch a Defold build and inspect the game’s output. | Tools & platforms | Coding / Scenes / Testing |
| [GMS MCP](https://github.com/Ampersand-Game-Studios/gms-mcp) | Place room instances, edit object events and build or run a GameMaker project with Igor. | Tools & platforms | Coding / Scenes / Testing |
| [MCP for Unity](https://github.com/CoplayDev/unity-mcp) | Create GameObjects, edit C# scripts and run tests in the Unity Editor. | Tools & platforms | Coding / Assets / Scenes / Testing / Shipping |
| [Godot MCP · Coding-Solo](https://github.com/Coding-Solo/godot-mcp) | Add nodes to a scene, run the project and read Godot’s debug output. | Tools & platforms | Coding / Scenes / Testing |
| [Unreal MCP · chongdashu](https://github.com/chongdashu/unreal-mcp) | Place Actors in a level, connect Blueprint nodes and compile the Blueprint. | Tools & platforms | Coding / Scenes / Testing |
| [MCP Unity Editor](https://github.com/CoderGamester/mcp-unity) | Inspect Unity scenes, edit GameObjects and Prefabs, then run Unity Test Runner against the changes. | Tools & platforms | Coding / Scenes / Testing |
| [GDevelop MCP](https://wiki.gdevelop.io/gdevelop5/interface/ai/mcp/) | Create scenes, place instances, add event logic and run gameplay tests in the GDevelop desktop editor. | Tools & platforms | Coding / Scenes / Testing / Shipping |
| [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) | A Blender add-on and MCP server for agent-driven modeling, materials, Python execution, and visual feedback. | Tools & platforms | Coding / Assets / Scenes / Testing |
| [PlayCanvas Editor MCP Server](https://developer.playcanvas.com/user-manual/editor/mcp-server/) | Connect an AI coding assistant to PlayCanvas Editor to edit scenes and check the running game. | Tools & platforms | Coding / Scenes / Testing |
| [Biome libGDX MCP](https://github.com/german-krasnikov/biome-libgdx-mcp) · 2026 | Inspect and edit registered Scene2D and 3D objects in a running libGDX desktop game. | Tools & platforms | Coding / Scenes / Testing |
| [XUUnity MCP](https://github.com/FoxsterDev/xuunity-mcp) · 2026 | Validation-first local Unity editor bridge for compilation, scene assertions and test evidence. | Tools & platforms | Coding / Scenes / Testing |
| [Godot Agent Kit](https://github.com/Godot4-Addons/godot-agent-kit) · 2026 | Godot editor and gameplay QA bridge with semantic assertions, input sequencing and project validation. | Tools & platforms | Coding / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Unity CLI MCP](https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli)**

The Unity CLI includes the supported unity mcp server. Install the Pipeline package in a Unity 6.0 LTS or newer project, open it in the Editor, then configure the MCP client through the CLI. This replaces the server previously distributed in the Unity AI Assistant package.

Tags: `Official` · `Unity` · `MCP` · `Unity Pipeline` · `Editor automation`. Source reviewed: 2026-12-03.

**[Unreal Editor MCP](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor)**

Epic documents Unreal MCP as an experimental plugin in Unreal Engine 5.9. Enable it in the editor and select the toolsets to expose. A connected client can work in the current level, inspect editor state and run the available automation tests.

Tags: `Official` · `Unreal Engine` · `MCP` · `Blueprint` · `Experimental`. Source reviewed: 2026-12-03.

**[Roblox Studio MCP](https://create.roblox.com/docs/studio/mcp)**

Roblox bundles the server with Studio. Open a place in the desktop editor, enable the MCP connection and connect an external client to that running session. The client can inspect instances and run Luau against the open place.

Tags: `Official` · `Roblox Studio` · `MCP` · `Luau` · `Playtesting`. Source reviewed: 2026-12-03.

**[Phaser Editor MCP](https://www.phaser.io/oss/docs/phaser-editor/ai/mcp-server)**

Phaser Editor v5 ships a Node.js MCP server. Its configuration dialog supplies the server path for external clients. Changes go through the running desktop editor and its Scene Editor and Asset Pack Editor tools.

Tags: `Official` · `Phaser` · `MCP` · `Tilemaps` · `Scene Editor`. Source reviewed: 2026-12-03.

**[Cocos Creator MCP](https://github.com/harady/cocos-creator-mcp)**

This community extension targets Cocos Creator 3.8 and later. Build and enable the extension in the project, start its server in the editor and connect an MCP client. Tools cover scene nodes, components, prefabs, assets and project previews.

Tags: `Community` · `Cocos Creator` · `MCP` · `Scene graph` · `Prefabs`. Source reviewed: 2026-12-03.

**[Defold MCP](https://github.com/zrnge/defold-mcp)**

This community server uses Node.js 20 or later and a project folder containing game.project. It edits local resources and invokes a local Defold installation for builds and runs. Its tools expose dependencies, build issues and output from processes that it starts.

Tags: `Community` · `Defold` · `MCP` · `Lua` · `Build tools`. Source reviewed: 2026-12-03.

**[GMS MCP](https://github.com/Ampersand-Game-Studios/gms-mcp)**

This independent server works with GameMaker .yyp projects and Python 3.11 or later. Asset editing operates on project files. Building and launching need the installed GameMaker runtime and access to the selected target. An optional in-game bridge supplies runtime logs and screenshots.

Tags: `Community` · `GameMaker` · `MCP` · `GML` · `Igor`. Source reviewed: 2026-12-03.

**[MCP for Unity](https://github.com/CoplayDev/unity-mcp)**

Exposes editor operations for scenes, GameObjects, C# scripts, assets, and tests. The checked installation source declares Unity 2021.3 LTS or newer, plus Python 3.10+ and uv. These are declared requirements, not versions tested here. The project is independent of Unity Technologies; pin bridge/editor versions and validate compilation, screenshots, and PlayMode tests.

Tags: `Community` · `Unity` · `MCP` · `Editor bridge` · `C#`. Source reviewed: 2026-10-19. Further reading: [Installation and tool documentation](https://coplaydev.github.io/unity-mcp/) · [Pinned installation requirements](https://github.com/CoplayDev/unity-mcp/blob/aa5fc638d623f56178d50329d9ad8c541a57fe66/website/docs/getting-started/install.md#L13-L17)

**[Godot MCP · Coding-Solo](https://github.com/Coding-Solo/godot-mcp)**

Supports project execution, debug output capture, scene and node creation, Sprite2D texture loading, and some 3D MeshLibrary operations. It can give agents feedback from real projects; these interfaces do not provide complete visual playtesting or every editor feature. At the checked commit, the server keeps one active project process and sends kill before spawning another without awaiting prior exit. Stop returns after sending a kill request rather than waiting for process exit; natural exit clears the handle used by get_debug_output. Archive output separately for reliable crash evidence.

Tags: `Community` · `Godot` · `MCP` · `GDScript` · `Runtime logs` · `Scenes`. Source reviewed: 2026-10-18. Further reading: [Pinned implementation and lifecycle limits](https://github.com/Coding-Solo/godot-mcp/blob/1209744fad78f3998f98c7394fd0f6ef50da5281/src/index.ts#L1053-L1215)

**[Unreal MCP · chongdashu](https://github.com/chongdashu/unreal-mcp)**

Covers Actor transforms, Blueprint classes and components, some node graphs, and editor camera operations. The README declares Unreal Engine 5.5+ and Python 3.12+ and supplies a UE5.5 example; later-version compatibility is not independently tested here. The author marks it experimental and advises against production use. Pin versions and verify supported operations individually.

Tags: `Community` · `Unreal Engine` · `MCP` · `Blueprint` · `Experimental` · `Editor bridge`. Source reviewed: 2026-10-18. Further reading: [Tool documentation](https://github.com/chongdashu/unreal-mcp/tree/main/Docs)

**[MCP Unity Editor](https://github.com/CoderGamester/mcp-unity)**

CoderGamester’s editor package declares Unity 2022.3 as its minimum version and uses a Node.js 18+ server. It exposes scene objects, components, Prefabs, logs and Unity Test Runner. Entering Play Mode with domain reload can disconnect the bridge.

Tags: `Community` · `Unity` · `MCP` · `Editor automation`. Source reviewed: 2026-12-03. Further reading: [Unity package manifest](https://github.com/CoderGamester/mcp-unity/blob/main/package.json)

**[GDevelop MCP](https://wiki.gdevelop.io/gdevelop5/interface/ai/mcp/)**

GDevelop 5 includes the MCP server in its desktop editor. Enable AI-agent access in the open project and connect a client on the same computer. Edits appear in the current editor session. Event generation and asset search use online services and require sign-in.

Tags: `Official` · `GDevelop` · `Visual game editor` · `AI-assisted development` · `MCP`. Source reviewed: 2026-12-03. Further reading: [Engine source](https://github.com/4ian/GDevelop)

**[MCP for Blender](https://github.com/ahujasid/mcp-for-blender)**

Useful for 3D game assets and scene prototypes with viewport feedback. Formerly blender-mcp, this community bridge can execute arbitrary Python inside Blender; use trusted tasks and saved copies. The checked documentation distinguishes default minimal usage telemetry from opt-in creative-content collection; DISABLE_TELEMETRY=true disables both. Review the opt-in data terms before enabling content capture. Validate topology, scale, UVs, collision, and exports separately.

Tags: `Community` · `Blender` · `MCP` · `Python` · `3D assets`. Source reviewed: 2026-10-19. Further reading: [Telemetry defaults and controls](https://github.com/ahujasid/mcp-for-blender/blob/25e1fe008fc523b1a947c6f3d28510a362a0f06e/README.md#L808-L842) · [Opt-in content and data terms](https://github.com/ahujasid/mcp-for-blender/blob/25e1fe008fc523b1a947c6f3d28510a362a0f06e/TERMS_AND_CONDITIONS.md)

**[PlayCanvas Editor MCP Server](https://developer.playcanvas.com/user-manual/editor/mcp-server/)**

Run the official local MCP server from a supported client and connect it from a PlayCanvas Editor tab. Read and change scene entities, assets and scripts, then check the result in the viewport or a launched app. The connection uses the current Editor session and its project permissions. The official setup guide covers Codex, Claude Code, Claude Desktop and Cursor.

Tags: `Official` · `PlayCanvas` · `MCP` · `Editor automation` · `Runtime verification`. Source reviewed: 2026-12-10. Further reading: [Open repository](https://github.com/playcanvas/editor-mcp-server) · [Published npm package](https://www.npmjs.com/package/@playcanvas/editor-mcp-server)

**[Biome libGDX MCP](https://github.com/german-krasnikov/biome-libgdx-mcp)**

The author documents libGDX 1.14.2 runtime instrumentation with local MCP and CLI, registered object reads, scene edits and framebuffer validation. Exact CI passed Python tests, compact catalog token-budget checks and runtime/desktop-fixture builds, not live integration. The separate author verification report on December 5, 2026 describes 26 Python and 21 JVM tests and 135 original tools plus 21 3D world tools exercised in native loopback and full-profile MCP stdio on macOS LWJGL3/JDK21. Other desktop platforms, mobile and web were not verified. Unregistered SpriteBatch drawing is not visible; 3D edits are in-memory and have no undo, and this is not a sandbox. MIT software and Apache-2.0 Gradle Wrapper licensing remain separate. No game, CLI, MCP, engine or media was run or accessed.

Tags: `libGDX` · `Live state inspection` · `MCP` · `Scene2D` · `3D editing`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/german-krasnikov/biome-libgdx-mcp/tree/ad8d407579f1ac23d9f41b3f6c2f027cfe6649e2) · [Pinned author documentation](https://github.com/german-krasnikov/biome-libgdx-mcp/blob/ad8d407579f1ac23d9f41b3f6c2f027cfe6649e2/README.md) · [Original software license](https://github.com/german-krasnikov/biome-libgdx-mcp/blob/ad8d407579f1ac23d9f41b3f6c2f027cfe6649e2/LICENSE) · [Author live verification report](https://github.com/german-krasnikov/biome-libgdx-mcp/blob/ad8d407579f1ac23d9f41b3f6c2f027cfe6649e2/docs/verification.md) · [Exact author CI](https://github.com/german-krasnikov/biome-libgdx-mcp/actions/runs/52153127155)

**[XUUnity MCP](https://github.com/FoxsterDev/xuunity-mcp)**

MIT source-reviewed independent tool. Exact Integration Tests workflow passed offline Python/setup/manifest checks on Windows and Linux; release/discovery/site/deploy workflows also success. Author STATUS.md reports focused macOS Unity 6000.0.58f2 on one primary display: click 4/4, prefab 23/23, refresh 29/29, asynchronous interaction 4/4; remote Unity package CI explicitly waived for lack of runner license. Other Unity versions, OS/display combinations and built player coverage unproven. Metadata minimum 2021.3 is not a tested matrix; editor-only, not endorsed by Unity, author notes terms authorization not confirmed. No license workaround, live editor, native execution or media retrieval.

Tags: `Unity` · `Editor QA` · `Compile evidence` · `MCP`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/FoxsterDev/xuunity-mcp/tree/c4d8256f07d2118a14cf05f0c6ac8256704e57db) · [Original MIT software license](https://github.com/FoxsterDev/xuunity-mcp/blob/c4d8256f07d2118a14cf05f0c6ac8256704e57db/LICENSE) · [Author verification scope and status](https://github.com/FoxsterDev/xuunity-mcp/blob/c4d8256f07d2118a14cf05f0c6ac8256704e57db/docs/reference/STATUS.md) · [Exact author CI](https://github.com/FoxsterDev/xuunity-mcp/actions/runs/52754286290)

**[Godot Agent Kit](https://github.com/Godot4-Addons/godot-agent-kit)**

Author source describes separate editor and runtime components, pre-test analysis, semantic observations and input-sequence assertions, headless validation and Godot version-specific documentation. The author declares Godot 4.5+ support and development testing on 4.7.2; broader compatibility and exact push CI were not established. State-editing and debug interfaces are outside this static architecture review. Audio and music generation capabilities were not used or reproduced. Original MIT software names GrandpaEJ; Godot, third-party assets and dependencies have separate terms. No installation, live editor, runtime, network connection, audio or game run.

Tags: `Godot` · `Editor integration` · `QA` · `Semantic assertions`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/Godot4-Addons/godot-agent-kit/tree/41b73921cdfc70e1667dd025034dddb722346a00) · [MIT original software license](https://github.com/Godot4-Addons/godot-agent-kit/blob/41b73921cdfc70e1667dd025034dddb722346a00/LICENSE) · [Pinned author documentation](https://github.com/Godot4-Addons/godot-agent-kit/blob/41b73921cdfc70e1667dd025034dddb722346a00/README.md)

</details>

<a id="engines"></a>

## Engines & rendering

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) | A React renderer for Three.js that brings component-based, declarative scenes into the React ecosystem. | Tools & platforms | Planning / Coding / Scenes / Testing |
| [Babylon.js](https://www.babylonjs.com/) | Render interactive 3D scenes in the browser with cameras, lighting and physically based materials. | Tools & platforms | Coding / Assets / Scenes |
| [PixiJS 2D](https://pixijs.com/2d) | Draw interactive 2D scenes on the web with a GPU renderer for sprites, text and vector graphics. | Tools & platforms | Coding / Assets / Scenes |
| [raylib](https://www.raylib.com/) | Write a 2D or 3D game loop in C with a small library for graphics, input and audio. | Tools & platforms | Coding / Scenes |
| [LÖVE](https://love2d.org/) | Make 2D games in Lua using callbacks for loading assets, updating gameplay and drawing each frame. | Tools & platforms | Coding / Scenes |
| [Renew Engine](https://github.com/renew-engine/renew) · 2026 | Rust game engine with fixed-point simulation, headless CLI and MCP. | Tools & platforms | Coding / Testing / Runtime AI |
| [RPG Reactor](https://github.com/Psychronic-Games/RPGReactor) · 2026 | Open-source RPG editor and runtime for MV/MZ-style maps, events and databases, with 2D and 3D rendering. | Tools & platforms | Coding / Assets / Scenes / Testing / Shipping |
| [Shuyi Engine](https://github.com/ibasho-corp/shuyi-engine) · 2026 | Agent-oriented Rust engine for deterministic grid-based 2D pixel games. | Tools & platforms | Coding / Testing |
| [BrioJS Core](https://github.com/brio-js/core) · 2026 | Web 2D and 3D game engine with seeded simulation, explicit stepping and serializable checkpoints. | Tools & platforms | Coding / Testing |
| [Maul2D](https://github.com/Rawframe-Project/maul2d) · 2026 | C17 game physics library designed for deterministic snapshots, rollback and replay. | Tools & platforms | Coding / Testing |
| [Ludra](https://github.com/ersingvn/ludra) · 2026 | Agent-oriented 2D and 3D game engine with deterministic simulation, gameplay assertions, search and visual review. | Tools & platforms | Coding / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction)**

Useful for combining web HUDs, application state, and 3D scenes, with pmndrs tools for loading, interaction, and debugging. It does not supply every game system; match React, Fiber, and Three.js versions and define clear boundaries for per-frame simulation.

Tags: `Three.js` · `React` · `R3F` · `pmndrs` · `Declarative scenes`. Source reviewed: 2026-10-18. Further reading: [Source code](https://github.com/pmndrs/react-three-fiber)

**[Babylon.js](https://www.babylonjs.com/)**

The JavaScript and TypeScript engine supports WebGL and WebGPU. Load glTF assets, animate a scene, and inspect it in the browser. The Babylon.js Playground runs editable examples, and the Node Material Editor builds shaders visually.

Tags: `Rendering engine` · `TypeScript` · `WebGL` · `WebGPU` · `glTF`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/BabylonJS/Babylon.js) · [Playground](https://playground.babylonjs.com/)

**[PixiJS 2D](https://pixijs.com/2d)**

PixiJS v8 organizes display objects in a scene graph. Load textures, animate sprites with the ticker, handle pointer events and add filters through WebGL or WebGPU. This entry covers the 2D renderer.

Tags: `Rendering library` · `Sprites` · `WebGL` · `WebGPU`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/pixijs/pixijs)

**[raylib](https://www.raylib.com/)**

Create a window, poll inputs and draw each frame in code. The library includes textures, shapes, cameras, 3D models, shaders and audio. The official examples provide complete programs for each subsystem.

Tags: `Graphics library` · `C` · `Game loop` · `Native`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/raysan5/raylib) · [Runnable examples](https://www.raylib.com/examples.html)

**[LÖVE](https://love2d.org/)**

Start with main.lua and implement the load, update and draw callbacks. The framework provides graphics, audio, input and physics modules for 2D games running on Windows, macOS, Linux, Android and iOS.

Tags: `Game framework` · `Lua` · `Game loop`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/love2d/love)

**[Renew Engine](https://github.com/renew-engine/renew)**

Apache-2.0 v0.3.0 source offers a fixed-step Q47.16 simulation, Vulkan rendering and JSON CLI. Exact author CI passed 30 jobs, including five determinism targets; advisory mobile checks do not certify every device. The README describes early development, separate crates at 0.1.1 and unstable APIs. Same-build state agreement is not visual determinism or shipping-game readiness. No engine, samples, graphics or audio were run.

Tags: `Rust` · `Determinism` · `MCP` · `Headless`. Source reviewed: 2026-12-29. Further reading: [Pinned source](https://github.com/renew-engine/renew/tree/8ff30db2ba53b6c479956b9440823428da54480e) · [Apache-2.0 code license](https://github.com/renew-engine/renew/blob/8ff30db2ba53b6c479956b9440823428da54480e/LICENSE) · [Author CI](https://github.com/renew-engine/renew/actions/runs/51112661173)

**[RPG Reactor](https://github.com/Psychronic-Games/RPGReactor)**

MIT v0.99.8.7 original code includes an NW.js editor, PixiJS 8 and Three.js renderer, complementary MV/MZ plugin layers and legacy imports. Pinned status explicitly says isolated scenes do not establish full-game compatibility; weak-GPU and fallback paths require further verification. The author release CI passed nine Node/check jobs. Third-party projects, assets and plugin terms remain separate. Author itch lists free, optional support. No binary, sample project, model or runtime was downloaded or run.

Tags: `RPG` · `Editor` · `Compatibility` · `Three.js`. Source reviewed: 2026-12-29. Further reading: [Pinned source release](https://github.com/Psychronic-Games/RPGReactor/tree/eae1596446908d415232c25a427df7daec86479a) · [MIT original code license](https://github.com/Psychronic-Games/RPGReactor/blob/eae1596446908d415232c25a427df7daec86479a/LICENSE) · [Pinned compatibility status](https://github.com/Psychronic-Games/RPGReactor/blob/eae1596446908d415232c25a427df7daec86479a/docs/STATUS.md) · [Third-party notices](https://github.com/Psychronic-Games/RPGReactor/blob/eae1596446908d415232c25a427df7daec86479a/THIRD_PARTY_NOTICES.md) · [Author CI](https://github.com/Psychronic-Games/RPGReactor/actions/runs/52207241403) · [Author distribution](https://psychronic.itch.io/rpg-reactor)

**[Shuyi Engine](https://github.com/ibasho-corp/shuyi-engine)**

Author workspace v0.1.1 supports tile-grid turn-based or real-time pixel games, seeded inputs, CLI/MCP and headless testing. Exact author CI passed cross-platform, WASM, rendering, determinism and MCP jobs; Indexes skipped. Free movement, camera and smooth non-pixel 2D are planned, not current capabilities. Original engine MIT OR Apache-2.0; OFL fonts, vendored assets and dependencies have separate terms. No game, asset or runtime was retrieved or run.

Tags: `Rust` · `Deterministic tests` · `Grid games` · `MCP`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/ibasho-corp/shuyi-engine/tree/8868937ee9fdc17d7c5d09060cd7425642e3056d) · [MIT original code license](https://github.com/ibasho-corp/shuyi-engine/blob/8868937ee9fdc17d7c5d09060cd7425642e3056d/LICENSE-MIT) · [Apache-2.0 alternative code license](https://github.com/ibasho-corp/shuyi-engine/blob/8868937ee9fdc17d7c5d09060cd7425642e3056d/LICENSE-APACHE) · [Third-party assets and notices](https://github.com/ibasho-corp/shuyi-engine/blob/8868937ee9fdc17d7c5d09060cd7425642e3056d/THIRD_PARTY_ASSETS.md) · [Exact author CI](https://github.com/ibasho-corp/shuyi-engine/actions/runs/52392360234)

**[BrioJS Core](https://github.com/brio-js/core)**

Author v0.4.1 provides WebGL2 and Canvas2D rendering, glTF paths, manual stepping and snapshots. Exact author CI nine jobs passed, including Chromium browser E2E, Node 22/24 and five downstream projects. Plain Node headless execution, WebGPU and LOD are planned; companion MCP beta has only brio_project_info, not full authoring. MIT original code plus adapted Three.js/Godot notices; zero runtime dependencies do not clear upstream copyright. No engine, package or game was run.

Tags: `WebGL2` · `Replay` · `Checkpoints` · `Game engine`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/brio-js/core/tree/599aff717a86aeef7796693ab61f15fe45708d39) · [MIT original code license](https://github.com/brio-js/core/blob/599aff717a86aeef7796693ab61f15fe45708d39/LICENSE.txt) · [Proposed MCP authoring architecture](https://github.com/brio-js/core/blob/599aff717a86aeef7796693ab61f15fe45708d39/docs/architecture/MCP_GAME_AUTHORING.md) · [Companion MCP beta (one tool)](https://github.com/brio-js/mcp/tree/413c18549614bad97634cb99126b7b5c244c4cbf) · [Exact author CI](https://github.com/brio-js/core/actions/runs/52278062230)

**[Maul2D](https://github.com/Rawframe-Project/maul2d)**

Author version file is 1.15.0. This is non-AI game physics infrastructure; its interface and snapshot/replay contracts are relevant to deterministic game validation. The documented performance comparison uses earlier Maul2D 1.13.0 on one Ryzen/WSL2 machine, best of 24 runs, and is not a CI timing gate. It is slower than Box2D 3.2.0 in seven of eight reported configuration rows; the older Box2D comparison is not a universal speedup. Exact author push CI, release, pages, CodeQL and scorecard workflow summaries succeeded. Original library MIT; modified or adapted Box2D, LiquidFun and Chipmunk2D code retains separate notices, and testbed dependencies are distinct. No engine, benchmark, package, physics simulation or gameplay run.

Tags: `Game physics` · `Rollback` · `Determinism` · `Replay`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/Rawframe-Project/maul2d/tree/f1fd553bf657e9e096e74c93eae59fb748b2db72) · [Pinned original software license](https://github.com/Rawframe-Project/maul2d/blob/f1fd553bf657e9e096e74c93eae59fb748b2db72/LICENSE) · [Pinned author documentation](https://github.com/Rawframe-Project/maul2d/blob/f1fd553bf657e9e096e74c93eae59fb748b2db72/README.md) · [Version manifest](https://github.com/Rawframe-Project/maul2d/blob/f1fd553bf657e9e096e74c93eae59fb748b2db72/.release-please-manifest.json) · [Author performance methodology and results](https://github.com/Rawframe-Project/maul2d/blob/f1fd553bf657e9e096e74c93eae59fb748b2db72/docs/internals/performance.md) · [Exact author ci workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501891372) · [Exact author release workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501890699) · [Exact author scorecard workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501890763) · [Exact author pages workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501890764) · [Exact author codeql workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501890758)

**[Ludra](https://github.com/ersingvn/ludra)**

Author v1.0 documentation describes scene JSON, fixed-step simulation, ordinary input replay, assertions, level-solving and fuzzing, and rendered screenshots from browser-based review. A scripted passing path is not proof of general playability; heuristic quality flags do not certify aesthetics. Development recordings may contain player sessions and were not accessed. Exact author push CI and Release workflow summaries succeeded; job-level evidence was unavailable, so test or platform coverage is not independently established. MIT original software credits Ludra contributors; dependencies, game assets and recordings have separate terms. No package, model, audio, user recording, engine or game was accessed or run.

Tags: `Game engine` · `Deterministic simulation` · `Playtesting` · `Level verification`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/ersingvn/ludra/tree/2787bb9ab458e0b82291f348563fce2b6a643604) · [MIT original software license](https://github.com/ersingvn/ludra/blob/2787bb9ab458e0b82291f348563fce2b6a643604/LICENSE) · [Pinned author documentation](https://github.com/ersingvn/ludra/blob/2787bb9ab458e0b82291f348563fce2b6a643604/README.md) · [Exact author CI workflow summary](https://github.com/ersingvn/ludra/actions/runs/50549583430) · [Exact author release workflow summary](https://github.com/ersingvn/ludra/actions/runs/50551032119)

</details>

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Unreal Engine 5.9 · Official documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-documentation) | Start from Epic’s official Unreal Engine 5.9 manual and find the right guide or API reference. | Guides & examples | Planning / Coding / Assets / Scenes / Testing |
| [Three.js · Examples](https://threejs.org/examples/) | Official runnable Three.js graphics examples with their HTML and JavaScript source. | Guides & examples | Coding / Assets / Scenes / Testing |
| [Godot · GDScript language reference](https://docs.godotengine.org/en/4.7/tutorials/scripting/gdscript/gdscript_basics.html) | Look up the syntax used in scripts attached to Godot scenes. | Guides & examples | Coding |
| [Godot · C# editor and project setup](https://docs.godotengine.org/en/4.7/tutorials/scripting/c_sharp/c_sharp_basics.html) | Set up the .NET edition of Godot and understand how a C# script becomes part of a project. | Guides & examples | Coding |
| [Godot · Node lifecycle and processing order](https://docs.godotengine.org/en/4.7/classes/class_node.html) | Check when a parent and its children enter the scene tree, become ready and leave it. | Guides & examples | Coding |
| [Godot · Resources, scenes and shared data](https://docs.godotengine.org/en/4.7/tutorials/scripting/resources.html) | Distinguish data embedded in a scene from a resource file shared by several scenes. | Guides & examples | Assets / Coding |
| [Roblox · Script types and locations](https://create.roblox.com/docs/scripting/locations) | Look up where server, client and shared Luau scripts belong. | Guides & examples | Coding / Scenes |
| [GameMaker · Object events reference](https://manual.gamemaker.io/lts/en/The_Asset_Editors/Object_Properties/Object_Events.htm) | Look up when GameMaker calls Create, Step, Draw, Clean Up and other object events. | Guides & examples | Coding / Scenes |
| [Defold · Collections, game objects and components](https://defold.com/manuals/building-blocks/) | Understand how a Defold project turns editor resources into objects in a running scene. | Guides & examples | Coding / Scenes |
| [GDevelop · Events reference](https://wiki.gdevelop.io/gdevelop5/events/) | Look up how event conditions select objects and actions change a scene. | Guides & examples | Coding / Scenes |
| [Cocos Creator · Component lifecycle](https://docs.cocos.com/creator/3.8/manual/en/scripting/life-cycle-callbacks.html) | Look up when Cocos Creator calls initialization, per-frame updates and cleanup. | Guides & examples | Coding / Scenes |
| [Cocos Creator 3.8.7 · Engine feature scenes](https://github.com/cocos/cocos-test-projects/tree/v3.8.7) | Open the official editable project and inspect engine features in isolated scenes. | Guides & examples | Coding / Scenes |
| [Phaser 4 · Scene API reference](https://docs.phaser.io/api-documentation/class/scene) | Look up the scene lifecycle, scene systems and parallel overlays. | Guides & examples | Coding / Scenes |
| [Phaser 4 · Vite starter project](https://github.com/phaserjs/template-vite) | Download Phaser Studio’s runnable browser starter with its scenes, assets and build scripts. | Guides & examples | Coding / Scenes |
| [Bevy 0.19 · ECS reference](https://docs.rs/bevy/0.19.0/bevy/ecs/index.html) | Look up entities, components, systems, queries and resources in Bevy’s versioned API. | Guides & examples | Coding / Scenes |
| [MonoGame · Game loop reference](https://docs.monogame.net/articles/getting_to_know/whatis/game_loop/) | Understand fixed and variable time steps and when MonoGame calls Update and Draw. | Guides & examples | Coding / Scenes |
| [raylib · API reference sheet](https://www.raylib.com/cheatsheet/cheatsheet.html) | Find the framework’s functions for input, rendering, textures, models and sound. | Guides & examples | Coding / Scenes |
| [LÖVE · Project configuration reference](https://love2d.org/wiki/Config_Files) | Look up window, module and identity settings for a LÖVE project. | Guides & examples | Coding / Scenes |
| [Ren’Py · Language basics](https://www.renpy.org/doc/html/language_basics.html) | Find the syntax rules for script statements, indentation, strings and identifiers. | Guides & examples | Coding / Scenes |
| [PuzzleScript · Rules and level structure](https://www.puzzlescript.net/Documentation/documentation.html) | Look up the sections of a PuzzleScript file and how rules and wins are defined. | Guides & examples | Coding / Scenes |
| [Three.js · Installation and addons](https://threejs.org/manual/pages/installation.html) | Find the supported ways to load Three.js and keep core and addon versions aligned. | Guides & examples | Coding / Scenes |
| [React Three Fiber · Canvas reference](https://r3f.docs.pmnd.rs/api/canvas) | Look up how Canvas configures the camera, renderer, device pixel ratio and frame loop. | Guides & examples | Coding / Scenes |
| [React Three Fiber · Next.js starter project](https://github.com/pmndrs/react-three-next) | Download a complete pmndrs starter that puts a 3D canvas inside a Next.js application. | Guides & examples | Coding / Scenes |
| [Babylon.js · Scene class reference](https://doc.babylonjs.com/typedoc/classes/BABYLON.Scene) | Look up the scene APIs for cameras, render lists, meshes and asset management. | Guides & examples | Coding / Scenes |
| [PixiJS · Scene graph reference](https://pixijs.com/8.x/guides/concepts/scene-graph) | Read how transforms, alpha, nesting and rendering order compose in PixiJS containers. | Guides & examples | Coding / Scenes |
| [PixiJS · Vite and TypeScript starter](https://github.com/pixijs/create-pixi) | Get the official Vite template with a PixiJS entry point, sample assets and build setup. | Guides & examples | Coding / Scenes |
| [PlayCanvas · Official user manual](https://developer.playcanvas.com/user-manual/) | Find the official Engine and Editor references for scene setup, scripting, rendering and web publishing. | Guides & examples | Coding / Scenes / Testing / Shipping |
| [PlayCanvas · TypeScript platformer starter](https://developer.playcanvas.com/user-manual/getting-started/start-with-create-playcanvas/) | Generate an editable Vite and TypeScript platformer starter with sprites, keyboard input and an orthographic camera. | Guides & examples | Coding / Scenes / Testing |
| [Construct 3 · Official manual](https://www.construct.net/en/make-games/manuals/construct-3) | Look up layouts, event sheets, behaviors, and the Construct 3 editor in Scirra’s reference manual. | Guides & examples | Coding / Scenes / Testing / Shipping |
| [Unity · Editor Manual and C# Reference](https://docs.unity.com/en-us/engine/6000.6/manual) | Look up an editor workflow and its scripting API in the same release of the Unity documentation. | Guides & examples | Planning / Coding / Scenes |
| [Unity · Event Function Execution Order](https://docs.unity.com/en-us/engine/6000.6/manual/scripting/managing-update-order/execution-order) | Follow a frame from script initialization through physics, gameplay and late camera updates. | Guides & examples | Coding / Testing |
| [Unity · Prefab Variants](https://docs.unity.com/en-us/engine/6000.6/manual/working-with-gameobjects/prefabs/prefab-variants) | Keep a family of enemies or props on one base prefab while giving a variant different components or property values. | Guides & examples | Coding / Scenes |
| [Unity · The 3D Collision Layer Matrix](https://docs.unity.com/en-us/engine/6000.6/manual/physics-section/physics-overview/collision-section/collision-detection/layer-based-collision) | Choose which categories of 3D objects can collide before writing any gameplay callbacks. | Guides & examples | Coding / Testing |
| [Unity · Read a CPU Profiler Frame](https://docs.unity.com/en-us/engine/6000.6/manual/analysis/profiler/visualizing-data/cpu/cpu) | Find which thread and call took time during a slow frame. | Guides & examples | Coding / Testing |
| [Unity · AR Foundation Sample App](https://github.com/Unity-Technologies/arfoundation-samples/tree/6.3) | Build a sample app with individual scenes for detecting surfaces and tracking images on supported AR hardware. | Guides & examples | Scenes / Coding / Testing |
| [Unreal Engine · Gameplay framework classes](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine) | Find which Unreal Engine class owns a character, enforces match rules or tracks a player’s state. | Guides & examples | Planning / Coding |
| [Unreal Engine · Actor lifecycle](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle) | Trace an Actor from loading or spawning through initialization, play and cleanup. | Guides & examples | Coding / Testing |
| [Unreal Engine · Enhanced Input and mapping contexts](https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine) | Map the same key to different actions as a player switches between movement modes. | Guides & examples | Coding |
| [Unreal Engine · Gameplay Ability System](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-the-unreal-engine-gameplay-ability-system) | Identify which Gameplay Ability System objects store attributes, change values and control when an ability can run. | Guides & examples | Planning / Coding |
| [City Sample · Open a streamed city](https://dev.epicgames.com/documentation/en-us/unreal-engine/city-sample-project-unreal-engine-demonstration) | Explore how world streaming, traffic and crowds fit together in both maps from Epic’s city demo. | Guides & examples | Scenes / Coding / Testing |
| [Unity · Rebind Controls in Play Mode](https://github.com/Unity-Technologies/InputSystem/tree/develop/Assets/Samples/RebindingUI) | Build a controls screen where players can replace a keyboard or gamepad binding while the game runs. | Guides & examples | Coding / Testing |
| [Bevy · Switch Between Menu States](https://bevy.org/examples/games/game-menu/) | Make a menu with separate splash, settings and game screens, and keep settings as Bevy resources across transitions. | Guides & examples | Coding |
| [Defold · Load Levels with Collection Proxies](https://defold.com/examples/collection/proxy/) | Switch from a menu to one of three levels, unload it and return to the menu using collection proxies. | Guides & examples | Coding / Scenes |
| [Cocos Creator · Sequence and Repeat Node Movement](https://docs.cocos.com/creator/3.8/manual/en/tween/tween-example) | Move a scene node out and back, group the two movements, and repeat the whole motion a fixed number of times. | Guides & examples | Coding |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Unreal Engine 5.9 · Official documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-documentation)**

Use the version-specific landing page to reach engine setup, programming, art, rendering and platform documentation. The separately linked Epic Developer Community includes contributed tutorials and discussions.

Tags: `Unreal Engine 5.9` · `Documentation` · `API reference`. Source reviewed: 2026-12-03. Further reading: [Epic Developer Community](https://dev.epicgames.com/community/unreal-engine)

**[Three.js · Examples](https://threejs.org/examples/)**

Provides minimal references for loaders, lighting, materials, animation, and rendering techniques to adapt into game scenes. The website and dev branch change continuously; keep source, addons, and runtime on the same release rather than mixing example versions.

Tags: `Three.js` · `Official examples` · `Materials` · `Loaders` · `Runnable source`. Source reviewed: 2026-10-18. Further reading: [Example source](https://github.com/mrdoob/three.js/tree/dev/examples)

**[Godot · GDScript language reference](https://docs.godotengine.org/en/4.7/tutorials/scripting/gdscript/gdscript_basics.html)**

The Godot 4.7 reference covers declarations, typed collections, functions, signals and annotations. Use its annotated script to trace how a member variable, an @onready reference and a method fit into a node script.

Tags: `GDScript` · `Language reference` · `Static typing`. Source reviewed: 2026-12-03. Further reading: [Static typing in GDScript](https://docs.godotengine.org/en/4.7/tutorials/scripting/gdscript/static_typing.html)

**[Godot · C# editor and project setup](https://docs.godotengine.org/en/4.7/tutorials/scripting/c_sharp/c_sharp_basics.html)**

The 4.7 manual identifies the .NET editor and SDK prerequisites, explains how to connect an external editor and shows what Godot generates when you attach the first C# script. Refer to the build and naming notes when comparing an example with GDScript.

Tags: `C#` · `.NET` · `Editor setup`. Source reviewed: 2026-12-03. Further reading: [C# API differences from GDScript](https://docs.godotengine.org/en/4.7/tutorials/scripting/c_sharp/c_sharp_differences.html)

**[Godot · Node lifecycle and processing order](https://docs.godotengine.org/en/4.7/classes/class_node.html)**

Use the Godot 4.7 Node reference to compare _enter_tree(), _ready() and _exit_tree() on a parent and child. It also distinguishes the frame callback from the fixed physics callback. Those details determine when a child reference is ready and where movement code belongs.

Tags: `Nodes` · `Scene tree` · `Lifecycle` · `Physics processing`. Source reviewed: 2026-12-03. Further reading: [Using the scene tree](https://docs.godotengine.org/en/4.7/tutorials/scripting/scene_tree.html)

**[Godot · Resources, scenes and shared data](https://docs.godotengine.org/en/4.7/tutorials/scripting/resources.html)**

The Godot 4.7 manual compares nodes with resources, built-in data with external files, and loading a resource with instantiating a PackedScene. Its custom Resource example shows how to expose editable data fields in the Inspector.

Tags: `Resources` · `PackedScene` · `Inspector` · `Data assets`. Source reviewed: 2026-12-03. Further reading: [Resource class reference](https://docs.godotengine.org/en/4.7/classes/class_resource.html)

**[Roblox · Script types and locations](https://create.roblox.com/docs/scripting/locations)**

The Creator Hub compares Script, LocalScript and ModuleScript and explains how location and RunContext determine where code executes. Use the tables when deciding where to put entry scripts and shared modules in Studio.

Tags: `Roblox Studio` · `Luau` · `Script structure`. Source reviewed: 2026-12-03.

**[GameMaker · Object events reference](https://manual.gamemaker.io/lts/en/The_Asset_Editors/Object_Properties/Object_Events.htm)**

The LTS manual organizes events by what initiates them and explains their execution behavior. Use it to choose a place for initialization, movement, drawing or cleanup.

Tags: `GameMaker` · `GML` · `Object events`. Source reviewed: 2026-12-03.

**[Defold · Collections, game objects and components](https://defold.com/manuals/building-blocks/)**

The manual describes the role of collections, game objects and components. Use the examples to distinguish a resource template from an instance and understand when to group objects into a collection.

Tags: `Defold` · `Collections` · `Project structure`. Source reviewed: 2026-12-03.

**[GDevelop · Events reference](https://wiki.gdevelop.io/gdevelop5/events/)**

The official events documentation provides definitions for conditions, actions, event types and sub-events. Use it when an action needs to affect only the instances selected by the conditions above it.

Tags: `GDevelop` · `Events` · `Object selection`. Source reviewed: 2026-12-03.

**[Cocos Creator · Component lifecycle](https://docs.cocos.com/creator/3.8/manual/en/scripting/life-cycle-callbacks.html)**

The Creator 3.8 manual explains the order and scope of callbacks such as onLoad, start, update and onDestroy. Refer to the lifecycle chart before moving scene setup or listener cleanup between callbacks.

Tags: `Cocos Creator 3.8` · `TypeScript` · `Lifecycle`. Source reviewed: 2026-12-03.

**[Cocos Creator 3.8.7 · Engine feature scenes](https://github.com/cocos/cocos-test-projects/tree/v3.8.7)**

The v3.8.7 branch contains the Creator project configuration, scripts and assets. Clone or download that branch and open it with the corresponding Cocos Creator series. Browse the scenes to find focused engine examples you can inspect separately.

Tags: `Cocos Creator 3.8.7` · `Scenes` · `Editor project`. Source reviewed: 2026-12-03.

**[Phaser 4 · Scene API reference](https://docs.phaser.io/api-documentation/class/scene)**

The Phaser 4 API explains scene callbacks and documents the systems that provide the loader, renderer and input services. Use it to split loading, gameplay and UI and keep state in the appropriate scene.

Tags: `Phaser 4` · `Scene API` · `JavaScript`. Source reviewed: 2026-12-03.

**[Phaser 4 · Vite starter project](https://github.com/phaserjs/template-vite)**

Open the official Phaser 4 template repository and download it or use the template. Inspect the package manifest to match the Phaser and Vite versions, then use the development and production tasks in the README. The example scene and local assets can be replaced with your own.

Tags: `Phaser 4` · `Vite` · `JavaScript` · `Browser games`. Source reviewed: 2026-12-03. Further reading: [Official project templates](https://phaser.io/oss/docs/phaser/getting-started/project-templates)

**[Bevy 0.19 · ECS reference](https://docs.rs/bevy/0.19.0/bevy/ecs/index.html)**

The published 0.19 Rust documentation describes the ECS types and explains how systems access shared resources and component data through queries. Select the version that matches your Cargo manifest when interpreting examples.

Tags: `Bevy 0.19` · `Rust` · `ECS` · `Queries`. Source reviewed: 2026-12-03.

**[MonoGame · Game loop reference](https://docs.monogame.net/articles/getting_to_know/whatis/game_loop/)**

The official manual describes the default fixed-step loop, what happens when an update falls behind and how variable timing changes the role of elapsed time in your game logic.

Tags: `MonoGame` · `C#` · `Game loop`. Source reviewed: 2026-12-03.

**[raylib · API reference sheet](https://www.raylib.com/cheatsheet/cheatsheet.html)**

The maintainer publishes a single-page API sheet grouped by module. Use the signatures beside the raylib examples to check which handles need loading and unloading and which functions run inside the frame loop.

Tags: `raylib` · `C` · `API reference`. Source reviewed: 2026-12-03.

**[LÖVE · Project configuration reference](https://love2d.org/wiki/Config_Files)**

The official wiki documents conf.lua and the options LÖVE reads before project startup. Use it to define window dimensions, save identity and modules in one place.

Tags: `LÖVE` · `Lua` · `Configuration`. Source reviewed: 2026-12-03. Further reading: [LÖVE startup configuration source](https://github.com/love2d/love/blob/main/src/modules/love/boot.lua)

**[Ren’Py · Language basics](https://www.renpy.org/doc/html/language_basics.html)**

The Ren’Py manual explains how scripts are written and read. It is a starting reference for editing dialogue and branches while keeping script blocks and comments valid.

Tags: `Ren’Py` · `Visual novels` · `Script reference`. Source reviewed: 2026-12-03.

**[PuzzleScript · Rules and level structure](https://www.puzzlescript.net/Documentation/documentation.html)**

The author’s documentation links to the object, collision layer, rule, win condition and level reference pages. Use it alongside the editor to understand how a complete plain-text project is assembled.

Tags: `PuzzleScript` · `Rules` · `Level design`. Source reviewed: 2026-12-03.

**[Three.js · Installation and addons](https://threejs.org/manual/pages/installation.html)**

The official manual compares an npm project and a CDN import-map setup. It shows where addons such as OrbitControls and GLTFLoader come from and how to serve files for local development.

Tags: `Three.js` · `JavaScript` · `Modules` · `Web rendering`. Source reviewed: 2026-12-03.

**[React Three Fiber · Canvas reference](https://r3f.docs.pmnd.rs/api/canvas)**

The pmndrs reference documents Canvas props and the defaults Three Fiber creates. Use the renderer and event options when embedding a scene in a React application.

Tags: `React Three Fiber` · `Canvas` · `Web rendering`. Source reviewed: 2026-12-03.

**[React Three Fiber · Next.js starter project](https://github.com/pmndrs/react-three-next)**

The repository includes routes, scene components, configuration and a package manifest. Clone or download it, check the pinned framework dependencies and use the README to start the included scene.

Tags: `React Three Fiber` · `Next.js` · `Starter project`. Source reviewed: 2026-12-03.

**[Babylon.js · Scene class reference](https://doc.babylonjs.com/typedoc/classes/BABYLON.Scene)**

The official TypeDoc describes public Scene methods and properties. Use it alongside Babylon.js tutorials when connecting a scene to its render loop or looking up scene-owned objects.

Tags: `Babylon.js` · `Scene API` · `TypeScript`. Source reviewed: 2026-12-03.

**[PixiJS · Scene graph reference](https://pixijs.com/8.x/guides/concepts/scene-graph)**

The PixiJS 8 guide describes the relationship between parent and child objects. Use it to determine why a child follows its parent and where to place HUD layers that must remain over gameplay.

Tags: `PixiJS 8` · `Scene graph` · `2D rendering`. Source reviewed: 2026-12-03.

**[PixiJS · Vite and TypeScript starter](https://github.com/pixijs/create-pixi)**

The official create-pixi scaffolder assembles the Vite and TypeScript example as a local project with build scripts, an entry point and assets. Choose bundler-vite in the tool and check the Node.js requirement in the current project README.

Tags: `PixiJS` · `Vite` · `TypeScript` · `Starter project`. Source reviewed: 2026-12-03. Further reading: [PixiJS quick start](https://pixijs.com/8.x/guides/getting-started/quick-start)

**[PlayCanvas · Official user manual](https://developer.playcanvas.com/user-manual/)**

Use the entities and components chapters for scene structure, then consult scripting, physics, UI and publishing as the project needs them. The Engine API reference lists available classes and methods. The AI development chapter shows how to supply project context and verify changes in a browser.

Tags: `PlayCanvas` · `Official documentation` · `Scenes and components` · `Web export`. Source reviewed: 2026-12-10. Further reading: [PlayCanvas API reference](https://api.playcanvas.com/) · [Official AI development guide](https://developer.playcanvas.com/user-manual/engine/developing-with-ai/)

**[PlayCanvas · TypeScript platformer starter](https://developer.playcanvas.com/user-manual/getting-started/start-with-create-playcanvas/)**

Use the official create-playcanvas scaffolder, select the Engine format and choose the Platformer starter. It creates a local project you can run with Vite and edit in your own code editor. Compare it with the publisher’s live preview before changing its input or sprite animation. The scaffolder repository is MIT licensed.

Tags: `PlayCanvas` · `TypeScript` · `Vite` · `Starter project` · `Platformer`. Source reviewed: 2026-12-10. Further reading: [Run the platformer starter preview](https://playcanvas.github.io/create-playcanvas/engine/platformer/)

**[Construct 3 · Official manual](https://www.construct.net/en/make-games/manuals/construct-3)**

Use the manual to understand how layouts and objects connect to event sheets, then look up the behavior or plugin used by your project. The project-saving reference explains how to save editable .c3p files and reopen them in the editor.

Tags: `Construct 3` · `Reference` · `Layouts` · `Event sheets` · `Behaviors`. Source reviewed: 2026-12-10. Further reading: [Save and open .c3p projects](https://www.construct.net/en/make-games/manuals/construct-3/overview/saving-projects)

**[Unity · Editor Manual and C# Reference](https://docs.unity.com/en-us/engine/6000.6/manual)**

The Unity 6.6 manual covers scenes, components, rendering, builds and supported packages. Follow its Script Reference link to inspect class members and method signatures. For example, compare the workflow for configuring a Rigidbody with the properties your movement script can change.

Tags: `Unity` · `Editor manual` · `C#`. Source reviewed: 2026-12-03. Further reading: [Unity 6.6 C# reference](https://docs.unity.com/en-us/engine/6000.6/script-reference)

**[Unity · Event Function Execution Order](https://docs.unity.com/en-us/engine/6000.6/manual/scripting/managing-update-order/execution-order)**

Use the Unity 6.6 execution diagram to choose where a MonoBehaviour should initialize state, apply physics or follow a moving target. Log Awake, Start, FixedUpdate, Update and LateUpdate in a test scene. Notice that physics steps can occur more or less often than rendered frames.

Tags: `Unity` · `C#` · `Script lifecycle`. Source reviewed: 2026-12-03.

**[Unity · Prefab Variants](https://docs.unity.com/en-us/engine/6000.6/manual/working-with-gameobjects/prefabs/prefab-variants)**

The Unity 6.6 manual explains what a variant inherits and which overrides it records. Create a variant of a prop, override one property, and change another property on the base. Compare both instances and inspect the Overrides menu before applying any changes back to the base.

Tags: `Unity` · `Prefabs` · `Scene authoring`. Source reviewed: 2026-12-03.

**[Unity · The 3D Collision Layer Matrix](https://docs.unity.com/en-us/engine/6000.6/manual/physics-section/physics-overview/collision-section/collision-detection/layer-based-collision)**

Use the 3D Physics project settings in Unity 6.6 to enable or disable collisions for a pair of layers. Put a moving Rigidbody and a wall on those layers, then switch their matrix entry and repeat the same movement. Physics 2D has its own settings.

Tags: `Unity` · `Collision filtering` · `3D physics`. Source reviewed: 2026-12-03.

**[Unity · Read a CPU Profiler Frame](https://docs.unity.com/en-us/engine/6000.6/manual/analysis/profiler/visualizing-data/cpu/cpu)**

Select a recorded frame in the Unity 6.6 CPU Usage module. Use Timeline to place work on the main, render and worker threads in time. Switch to Hierarchy to compare total time, self time and call count. These views answer different questions about the same capture.

Tags: `Unity` · `CPU profiling` · `Frame time`. Source reviewed: 2026-12-03.

**[Unity · AR Foundation Sample App](https://github.com/Unity-Technologies/arfoundation-samples/tree/6.3)**

Clone the 6.3 branch, whose ProjectVersion.txt records Unity 6000.3.1f1. Select the appropriate ARCore or ARKit provider and build to a compatible device. Open the scenes under Assets/Scenes individually to inspect how each feature reports its results.

Tags: `Unity` · `Augmented reality` · `Plane detection`. Source reviewed: 2026-12-03.

**[Unreal Engine · Gameplay framework classes](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine)**

Use Epic’s class overview to decide where a rule or piece of state belongs. It traces the lifetime of the Game Instance and World, separates the Pawn from its Controller, and explains the roles of Game Mode, Game State and Player State. Follow the linked class references when a value must persist across a map change.

Tags: `Unreal Engine` · `Gameplay framework` · `Game Mode` · `Player State`. Source reviewed: 2026-12-03.

**[Unreal Engine · Actor lifecycle](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle)**

The flowchart separates Actors loaded from a map, duplicated for Play in Editor and spawned during play. Follow PostLoad or PostActorCreated into initialization and BeginPlay, then locate EndPlay on destruction or level transition. The distinctions help explain why a callback fires through one creation path only.

Tags: `Unreal Engine` · `Actor lifecycle` · `BeginPlay` · `EndPlay`. Source reviewed: 2026-12-03.

**[Unreal Engine · Enhanced Input and mapping contexts](https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine)**

Review Input Actions, Mapping Contexts, Modifiers and Triggers in the UE5 Enhanced Input system. Epic uses walking, sprinting and vehicle controls to show how the same physical input can acquire a different meaning. The guide shows where the local player subsystem adds a context and how priorities resolve competing mappings.

Tags: `Unreal Engine` · `Enhanced Input` · `Mapping contexts` · `Input actions`. Source reviewed: 2026-12-03.

**[Unreal Engine · Gameplay Ability System](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-the-unreal-engine-gameplay-ability-system)**

Start with the Actor’s Ability System Component, then follow a Gameplay Ability, its resource cost and its cooldown. The overview explains how Attribute Sets store values, Gameplay Effects change them and Gameplay Tags gate or describe actions. The separate setup guide covers enabling the plugin in a project.

Tags: `Unreal Engine` · `GAS` · `Gameplay Abilities` · `Gameplay Effects`. Source reviewed: 2026-12-03. Further reading: [Gameplay Ability System setup](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine)

**[City Sample · Open a streamed city](https://dev.epicgames.com/documentation/en-us/unreal-engine/city-sample-project-unreal-engine-demonstration)**

Epic’s UE5 sample includes a small and a large map. Start with Small_City_LVL to inspect World Partition and Mass crowds in the editor. Epic lists 64 GB of system memory in the recommended desktop configuration. Sign in with an Epic Games account and add the full City Sample to Fab, then create a compatible project from the Launcher.

Tags: `Unreal Engine` · `World Partition` · `Mass` · `Sample project`. Source reviewed: 2026-12-03. Further reading: [Download the project on Fab](https://www.fab.com/listings/4898e707-7855-404b-af0e-a505ee690e68)

**[Unity · Rebind Controls in Play Mode](https://github.com/Unity-Technologies/InputSystem/tree/develop/Assets/Samples/RebindingUI)**

Import Rebinding UI from the installed Input System package’s Samples tab. Inspect RebindActionUI and its prefab, start an interactive rebind, and press a replacement control. Check that the label follows the new binding and try resetting the override. The repository also shows a stick-swap option for gamepads.

Tags: `Unity` · `Input remapping` · `Gamepad`. Source reviewed: 2026-12-03. Further reading: [Input action bindings manual](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.14/manual/ActionBindings.html)

**[Bevy · Switch Between Menu States](https://bevy.org/examples/games/game-menu/)**

Use the browser example to change the display quality or volume, then start the game. The placeholder game shows the selected settings for five seconds before returning to the menu. In the Rust source, follow the button interaction to the state change and the setup and cleanup for each screen.

Tags: `Bevy` · `Rust` · `Game menus` · `State machines`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/bevyengine/bevy/blob/latest/examples/showcase/game_menu.rs)

**[Defold · Load Levels with Collection Proxies](https://defold.com/examples/collection/proxy/)**

Read the sample’s controller.script alongside its collection tree. A menu button sends a level message to the controller, which unloads the current collection and enables the next one after it is ready. Check the input-focus setup if the new screen appears but its buttons do not respond.

Tags: `Defold` · `Lua` · `Scene management`. Source reviewed: 2026-12-03. Further reading: [Collection proxy manual](https://defold.com/manuals/collection-proxy/)

**[Cocos Creator · Sequence and Repeat Node Movement](https://docs.cocos.com/creator/3.8/manual/en/tween/tween-example)**

Attach a TypeScript component to a node and adapt the manual’s by, reverse, union and repeat example. Mark the forward movement with an ID, reverse that action, and repeat the joined sequence three times. The overload that starts a group at a given ID requires Creator 3.8.4 or later.

Tags: `Cocos Creator` · `Tweens` · `TypeScript` · `Movement`. Source reviewed: 2026-12-03.

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Godot Engine](https://docs.godotengine.org/en/stable/) | An open-source 2D and 3D game engine for creating scenes, gameplay scripts, interfaces, and runnable projects. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Unity](https://docs.unity3d.com/Manual/index.html) | A game engine for building 2D and 3D projects with an editor, C# scripting, rendering, physics, and asset workflows. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Unreal Engine](https://dev.epicgames.com/documentation/en-us/unreal-engine) | A game engine for creating interactive projects with C++, Blueprints, rendering, animation, physics, and packaging workflows. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Three.js](https://github.com/mrdoob/three.js) | A JavaScript 3D rendering library for browsers, with scenes, cameras, materials, and loaders. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Phaser](https://www.phaser.io/oss/docs/phaser/getting-started/installation) | A JavaScript framework for building 2D browser games with scenes, animation, input, and collision systems. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Cocos Creator](https://docs.cocos.com/creator/3.8/manual/en/) | Build 2D and 3D games in a visual scene editor and attach TypeScript components to nodes. | Tools & platforms | Coding / Assets / Scenes / Shipping |
| [Defold](https://defold.com/product/) | Build 2D and 3D games with Lua scripts, reusable game objects and collections in the Defold editor. | Tools & platforms | Coding / Scenes / Shipping |
| [GDevelop](https://gdevelop.io/features) | Create 2D and 3D games with a visual event system for object behavior and scene logic. | Tools & platforms | Coding / Assets / Scenes / Shipping |
| [PlayCanvas](https://playcanvas.com/) | Build browser games with a WebGPU and WebGL2 engine and a collaborative visual editor. | Tools & platforms | Coding / Scenes / Testing / Shipping |
| [Construct 3](https://www.construct.net/en/make-games/games-editor) | Build and preview 2D games in a browser with a visual layout editor, event sheets, and optional scripting. | Tools & platforms | Coding / Scenes / Testing / Shipping |
| [Graze](https://github.com/MidsizeCow/Graze) · 2026 | A Godot 4.7 Forward+ plugin for world-anchored pixel-art rendering with live dynamic objects. | Tools & platforms | Scenes / Testing |
| [Fanalor Engine](https://github.com/Fanalor-Labs/Fanalor-Engine) · 2026 | Rust 2D/3D game and editor framework with web export, scene transactions and screenshot-oriented test infrastructure. | Tools & platforms | Coding / Testing / Runtime AI |
| [ThunderClap Engine](https://github.com/Mandalorian007/thunderclap-engine) · 2026 | TypeScript WebGPU game engine with explicit test doubles, fixed-clock replay and a documented browser test harness. | Tools & platforms | Coding / Testing / Runtime AI |
| [Frame Engine · outerframehq](https://github.com/outerframehq/frame-engine) · 2026 | Rust simulation engine with a separate 3D editor and a fixed-step headless architecture for game development. | Tools & platforms | Coding / Testing / Runtime AI |
| [Tilewright Renderer](https://github.com/seraphinastudios/tilewright-renderer) · 2026 | A tile-world renderer with software reference comparisons and platform-specific graphics validation. | Tools & platforms | Coding / Testing / Runtime AI |
| [SedulousEngine](https://github.com/SedulousWorks/SedulousEngine) · 2026 | A Beef-language game engine workspace with editor, rendering, asset cooking and scene verification components. | Tools & platforms | Coding / Scenes / Testing |
| [NightEngine](https://github.com/nightconcept/NightEngine) · 2026 | An engine contract shared across Python/Pyxel, Lua/LÖVE and C#/MonoGame runtimes, with reproducible frame, input, RNG and replay semantics. | Tools & platforms | Coding / Testing / Runtime AI |
| [Aether · WebGL2 Game Engine](https://github.com/jobendik/GameEngine) · 2026 | TypeScript WebGL2 virtual game engine and visual editor with serializable scene data, asset references and explicit API contracts. | Tools & platforms | Coding / Scenes / Testing |
| [Mirage · code-only world engine](https://github.com/paraldaMeta/mirage-engine) · 2026 | Code-authored three.js virtual worlds with modular agent workflows and scripted scene checks, packaging and experimental animation. | Tools & platforms | Coding / Scenes / Testing |
| [Threedog.js](https://github.com/penstic123-code/Threedog.js-Game-Engine) · 2026 | A Three.js game engine with agent-oriented authoring, scene systems and browser validation. | Tools & platforms | Coding / Scenes / Testing |
| [Verteron Engine](https://github.com/bbalazs2002/Verteron-Engine) · 2026 | A web-based game engine and visual editor with C++/WASM game modules, WebGPU and author CI covering compiler, editor and export paths. | Tools & platforms | Coding / Scenes / Testing |
| [Pliant](https://github.com/CommonCapital/Pliant) · 2026 | A lightweight C++20 virtual cloth and soft-body simulation library for game and animation visual effects. | Tools & platforms | Coding / Testing / Runtime AI |
| [AGGE (Artificial General Game Engine)](https://github.com/LAYOkin/agge) · 2026 | Pre-alpha 2D game engine with shared project transaction model across its visual editor, CLI and local MCP server. | Tools & platforms | Coding / Scenes / Testing / Runtime AI |
| [Godot Rapier Physics](https://github.com/appsinacup/godot-rapier-physics) · 2023 | Godot game-physics backend integration with serialized runtime state and author-documented repeatability features. | Tools & platforms | Coding / Runtime AI / Testing |
| [Ikigai Engine](https://github.com/J-CITY/IkigaiEngine) · 2020 | C++20 game engine with native scene editor, render graph, frame-debugger and Lua or engine scripting for fictional 2D/3D applications. | Tools & platforms | Coding / Scenes / Runtime AI / Testing |
| [Cataclysm: Dark Days Ahead](https://github.com/CleverRaven/Cataclysm-DDA) · 2026 | Flagship open-source turn-based post-apocalyptic survival roguelike with procedural worlds (13.7k GitHub stars, CC BY-SA 3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Endless Sky](https://github.com/endless-sky/endless-sky) · 2026 | Open-source sandbox space exploration, trading, and combat game in C++ (7.8k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Assets / Shipping |
| [The Battle for Wesnoth](https://github.com/wesnoth/wesnoth) · 2026 | High-fantasy open-source turn-based tactical strategy game with campaigns and multiplayer (7k GitHub stars, GPL-2.0+). | Tools & platforms | Planning / Coding / Assets / Runtime AI / Shipping |
| [Shattered Pixel Dungeon](https://github.com/00-evan/shattered-pixel-dungeon) · 2026 | Open-source traditional roguelike dungeon crawler with randomized levels and hundreds of items (7k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Assets / Shipping |
| [SuperTuxKart](https://github.com/supertuxkart/stk-code) · 2026 | Free open-source 3D arcade kart racing game with online multiplayer (GPL). | Tools & platforms | Coding / Assets / Scenes / Shipping |
| [SuperTux](https://github.com/supertux/supertux) · 2026 | Classic open-source 2D jump'n'run platformer featuring Tux across multiple worlds (GPL / CC-BY-SA). | Tools & platforms | Coding / Assets / Shipping |
| [Widelands](https://github.com/widelands/widelands) · 2026 | Free open-source real-time strategy game with singleplayer campaigns and multiplayer mode (GPL-2.0+). | Tools & platforms | Coding / Assets / Runtime AI / Shipping |
| [Flare: Empyrean Campaign](https://github.com/flareteam/flare-game) · 2026 | Dark-fantasy singleplayer 2D action RPG built on the FLARE engine (1.4k GitHub stars, GPL-3.0 / CC-BY-SA 3.0). | Tools & platforms | Coding / Assets / Shipping |
| [Unknown Horizons](https://github.com/unknown-horizons/unknown-horizons) · 2025 | Open-source real-time strategy and economic colony builder (GPL-2.0). | Tools & platforms | Coding / Assets / Shipping |
| [Pioneer Space Simulator](https://github.com/pioneerspacesim/pioneer) · 2026 | Open-source 3D space adventure, trading, and combat simulator (GPL-3.0). | Tools & platforms | Coding / Assets / Scenes / Shipping |
| [Freeciv-web](https://github.com/freeciv/freeciv-web) · 2026 | Open-source HTML5 2D and Three.js 3D WebGL turn-based strategy browser game (GPL / AGPL). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [godot_open_star_fighter](https://github.com/teeeece/godot_open_star_fighter) · 2025 | MIT-licensed Godot 4 star-fighter pilot game designed as an extensible open-source foundation (36 GitHub stars). | Tools & platforms | Coding / Scenes / Shipping |
| [Citopia](https://github.com/Danux-Be/Citopia) · 2026 | Open-source retro pixel-art city-building game rebuilt on Godot 4 as community GPL continuation of Cytopia. | Tools & platforms | Coding / Assets / Shipping |
| [iWorld Trilogy](https://github.com/xednay2025-ai/iworld-trilogy) · 2026 | MIT-licensed trilogy of zero-dependency single-file HTML/Canvas/WebAudio games exploring technological autonomy vs. surveillance (Qwen AI disclosure). | Tools & platforms | Planning / Coding / Shipping |
| [Beyond All Reason](https://github.com/beyond-all-reason/Beyond-All-Reason) · 2026 | Flagship open-source large-scale RTS built on the Recoil RTS Engine (4.4k GitHub stars). | Tools & platforms | Coding / Runtime AI / Testing / Shipping |
| [Space Station 14](https://github.com/space-wizards/space-station-14) · 2026 | Open-source multiplayer space station role-playing and systems simulation game built in C# on Robust Toolbox (3.9k GitHub stars). | Tools & platforms | Coding / Runtime AI / World models / Shipping |
| [OpenFrontIO](https://github.com/openfrontio/OpenFrontIO) · 2026 | Online browser-based real-time strategy game built in TypeScript with 3,000+ GitHub stars. | Tools & platforms | Coding / Runtime AI / Shipping |
| [AncientBeast](https://github.com/FreezingMoon/AncientBeast) · 2026 | Original-IP turn-based strategy eSport game built with TypeScript and Phaser (1.9k GitHub stars). | Tools & platforms | Coding / Assets / Runtime AI / Shipping |
| [Jumpy](https://github.com/fishfolk/jumpy) · 2026 | Tactical 2D pixel-art multiplayer shooter built with Rust and Bevy by Fish Folk (1.9k GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Hypersomnia](https://github.com/TeamHypersomnia/Hypersomnia) · 2026 | Multiplayer top-down shooter built from scratch in C++ with a live browser playable build (1.7k GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Unvanquished](https://github.com/Unvanquished/Unvanquished) · 2026 | Free open-source FPS/RTS hybrid game powered by the Daemon engine (1.1k GitHub stars). | Tools & platforms | Coding / Assets / Runtime AI / Shipping |
| [EmptyEpsilon](https://github.com/daid/EmptyEpsilon) · 2026 | Open-source multi-station spaceship bridge simulator built with SeriousProton and Lua scripting (876 GitHub stars). | Tools & platforms | Coding / Runtime AI / World models / Shipping |
| [DDraceNetwork (DDNet)](https://github.com/ddnet/ddnet) · 2026 | Popular open-source cooperative 2D platformer written in C++ (875 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Kaetram](https://github.com/Kaetram/Kaetram-Open) · 2026 | Open-source 2D HTML5 MMORPG built in TypeScript extending BrowserQuest (764 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [PokerTH](https://github.com/pokerth/pokerth) · 2026 | Open-source Texas Hold'em poker game written in C++ and Qt with multiplayer and tournament support (721 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Citybound](https://github.com/citybound/citybound) · 2026 | Ambitious open-source multiplayer city simulation game built in Rust with agent-based urban modeling (8.2k GitHub stars). | Tools & platforms | Coding / Runtime AI / World models |
| [FastNoise Lite](https://github.com/Auburn/FastNoiseLite) | A portable noise library for procedural terrain and material inputs. | Tools & platforms | Coding / Assets |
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

**[Cocos Creator](https://docs.cocos.com/creator/3.8/manual/en/)**

Compose levels from nodes, components and prefabs. Use sprites and tilemaps for 2D scenes, or import models and light a 3D scene. The Creator editor previews the project and builds it for the web, native devices or supported mini-game platforms.

Tags: `Game engine` · `TypeScript` · `Scene editor` · `Prefabs`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/cocos/cocos-engine)

**[Defold](https://defold.com/product/)**

Assemble a collection from game objects and components, then attach Lua scripts for gameplay. Tilemaps, sprites, models and custom render scripts share one runtime. The editor and Bob build tools package games for desktop, mobile and the web.

Tags: `Game engine` · `Lua` · `Collections` · `Cross-platform`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/defold/defold)

**[GDevelop](https://gdevelop.io/features)**

Place sprites and 3D models in a scene, give objects built-in behaviors, and connect conditions to actions in event sheets. Preview the game in the editor and export it for the web, desktop or mobile. JavaScript events can extend the visual logic.

Tags: `Game engine` · `Visual scripting` · `Events` · `Scene editor`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/4ian/GDevelop)

**[PlayCanvas](https://playcanvas.com/)**

Use the PlayCanvas Engine directly in JavaScript or TypeScript, or assemble scenes and publish builds with the hosted Editor. The Engine and Editor frontend have MIT-licensed repositories. The hosted Editor uses a PlayCanvas account and offers free public projects.

Tags: `PlayCanvas` · `WebGPU` · `WebGL2` · `Visual editor` · `Open source`. Source reviewed: 2026-12-10. Further reading: [Engine source](https://github.com/playcanvas/engine) · [Editor frontend source](https://github.com/playcanvas/editor) · [Official documentation](https://developer.playcanvas.com/user-manual/)

**[Construct 3](https://www.construct.net/en/make-games/games-editor)**

Start in the browser as a guest. Scirra documents a 25-event guest limit, 40 events with an account, and 50 after verifying its email address. Use the editor to preview your game and save an editable .c3p project. The Free edition includes HTML5 and Construct Arcade publishing. Desktop and mobile publishing and commercial use require an appropriate paid plan.

Tags: `Construct 3` · `Event sheets` · `Browser editor` · `Visual scripting`. Source reviewed: 2026-12-10. Further reading: [Open Construct 3](https://editor.construct.net/) · [Free edition and account limits](https://www.construct.net/en/make-games/manuals/construct-3/getting-started/using-an-account) · [Compare Construct plans](https://www.construct.net/en/make-games/buy-construct) · [Commercial-use FAQ](https://www.construct.net/en/make-games/faq/monetising)

**[Graze](https://github.com/MidsizeCow/Graze)**

An independent MIT implementation of Ebert’s texel-splatting method. Grid, previous, eye, prop and far probes merge static captures with live geometry. The author describes fixed 2.5 cm world texels, probe diagnostics and screenshot regression checks, alongside disocclusion seams, shimmer and memory costs. The local test runner checks console markers; these tests have not been rerun for this catalog. Demo assets have separate CC0 notices.

Tags: `Godot` · `Texel splatting` · `Pixel art` · `Rendering QA`. Source reviewed: 2026-12-29. Further reading: [Reviewed source revision](https://github.com/MidsizeCow/Graze/tree/ff85b87934f17a10215ba3f1ff257abe53f86265) · [License](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/LICENSE) · [Design and limits](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/docs/design.md) · [Author case study](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/docs/case-study.md) · [Test runner](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/tests/run_all.sh) · [Third-party notices](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/THIRD_PARTY_NOTICES.md)

**[Fanalor Engine](https://github.com/Fanalor-Labs/Fanalor-Engine)**

Pinned Cargo workspace declares 0.6.5. Original software MIT. Author CI 52753630200 and Pages 52753630236 succeeded at this exact commit; the pinned CI defines Rust formatting, WASM lint, Chromium software-renderer WebGPU/WebGL2 tests, first-frame checks, testkit and scene-transaction coverage. These are author workflow results, not independent game or actual device GPU verification; author roadmap separately describes earlier phone and virtual editor tests. Third-party dependencies and example assets have separate rights. No native, web, audio, device, or game execution.

Tags: `Rust` · `Game engine` · `Web export` · `Scene verification`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Fanalor-Labs/Fanalor-Engine/tree/363914fa1c56a408225250ad50a4665cb2ddc888) · [Pinned original software license](https://github.com/Fanalor-Labs/Fanalor-Engine/blob/363914fa1c56a408225250ad50a4665cb2ddc888/LICENSE) · [Pinned author documentation](https://github.com/Fanalor-Labs/Fanalor-Engine/blob/363914fa1c56a408225250ad50a4665cb2ddc888/README.md) · [Pinned Cargo.toml](https://github.com/Fanalor-Labs/Fanalor-Engine/blob/363914fa1c56a408225250ad50a4665cb2ddc888/Cargo.toml) · [Pinned .github/workflows/ci.yml](https://github.com/Fanalor-Labs/Fanalor-Engine/blob/363914fa1c56a408225250ad50a4665cb2ddc888/.github/workflows/ci.yml) · [Exact author CI workflow summary](https://github.com/Fanalor-Labs/Fanalor-Engine/actions/runs/52753630200) · [Exact author Pages workflow summary](https://github.com/Fanalor-Labs/Fanalor-Engine/actions/runs/52753630236)

**[ThunderClap Engine](https://github.com/Mandalorian007/thunderclap-engine)**

Pinned package manifest declares 2.2.1; the README status section still names 1.1.0, so its author test totals and host versions are not established for the current package. Original engine source MIT. Exact author CI 47351479208 and Publish 47351479478 summaries succeeded. The documented fake host, fake GPU, fixed-clock test kit and replay examples are distinct from real game qualification; the author pixel golden gate is limited to the 2D desktop-1280 row and excludes 3D perspective scenes. The author's browser/device matrix does not establish our own hardware, VR, gameplay, publication or engine parity. Dependencies, companion sample games and any media have separate rights. No game, device, package, browser test, audio, or replay executed.

Tags: `WebGPU` · `Game engine` · `Fixed-clock testing` · `Replay`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Mandalorian007/thunderclap-engine/tree/689b2eef605b3bfe5bb3f541b34e0d58681527f6) · [Pinned original software license](https://github.com/Mandalorian007/thunderclap-engine/blob/689b2eef605b3bfe5bb3f541b34e0d58681527f6/LICENSE) · [Pinned author documentation](https://github.com/Mandalorian007/thunderclap-engine/blob/689b2eef605b3bfe5bb3f541b34e0d58681527f6/README.md) · [Pinned package declaration](https://github.com/Mandalorian007/thunderclap-engine/blob/689b2eef605b3bfe5bb3f541b34e0d58681527f6/package.json) · [Exact author CI workflow summary](https://github.com/Mandalorian007/thunderclap-engine/actions/runs/47351479208) · [Exact author Publish workflow summary](https://github.com/Mandalorian007/thunderclap-engine/actions/runs/47351479478)

**[Frame Engine · outerframehq](https://github.com/outerframehq/frame-engine)**

Pinned Cargo workspace version 0.1.0, Rust minimum 1.92, MPL-2.0. Author describes fixed-step world state, headless engine separated from rendering/editor, readable native scenes, and early Windows and Linux game exports. Main is explicitly unstable. Author testing is one Linux configuration with light Windows testing, a known Windows docking crash and no Mac testing. No matching push CI workflow run found. Deterministic design is not independently verified across machines or platforms. MPL 2.0 file-level copyleft applies to covered engine files; older MIT-tagged versions and separately credited SIL OFL 1.1 Manrope, Fraunces and JetBrains Mono fonts have independent terms. No binaries, editor, game, engine simulation, network or audio executed or acquired.

Tags: `Rust` · `Game engines` · `Fixed timestep` · `Headless simulation`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/outerframehq/frame-engine/tree/692e03b83088f99fadfac23f42b6f764f5dcf1b8) · [Pinned original software license](https://github.com/outerframehq/frame-engine/blob/692e03b83088f99fadfac23f42b6f764f5dcf1b8/LICENSE) · [Pinned author documentation](https://github.com/outerframehq/frame-engine/blob/692e03b83088f99fadfac23f42b6f764f5dcf1b8/README.md) · [Pinned workspace version, Rust and license](https://github.com/outerframehq/frame-engine/blob/692e03b83088f99fadfac23f42b6f764f5dcf1b8/Cargo.toml)

**[Tilewright Renderer](https://github.com/seraphinastudios/tilewright-renderer)**

Pinned Rust workspace 0.62.0, toolchain 1.97.1. Author Renderer validation 52435603223 succeeded across native-checks, native-tests, web-and-release and required gate; the dependency scan ran only in the web job and was skipped in two others. Author Semantic Release 52435603324 succeeded separately. Pinned validation describes a software reference corpus, Linux offscreen Vulkan, Windows/D3D12 cross-check and headless browser checks; these do not establish all hardware, full engine correctness or independent GPU performance. MIT software; consumer content, fonts and dependencies have separate rights. No renderer, test, assets or media independently executed or acquired.

Tags: `Tile rendering` · `Rendering QA` · `Software reference` · `WebGPU`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/seraphinastudios/tilewright-renderer/tree/d35d6429124f112548184f097fc3e9e20749a6a2) · [Pinned software license](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/LICENSE) · [Pinned README.md](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/README.md) · [Pinned Cargo.toml](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/Cargo.toml) · [Pinned docs/ARCHITECTURE.md](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/docs/ARCHITECTURE.md) · [Pinned tools/validate.sh](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/tools/validate.sh) · [Exact author Renderer validation workflow](https://github.com/seraphinastudios/tilewright-renderer/actions/runs/52435603223) · [Exact author Semantic Release workflow](https://github.com/seraphinastudios/tilewright-renderer/actions/runs/52435603324)

**[SedulousEngine](https://github.com/SedulousWorks/SedulousEngine)**

Pinned BeefSpace workspace identifies substantive engine and test projects; no exact numbered release established. Author reports Linux/Windows development and limited web, Deck and Android export targets; macOS lacks a backend. Exact push workflow lookup returned zero runs. MIT applies to original code; third-party notices and separately reserved project branding/name/logo are distinct, and no logo is adopted. Source review only, not evidence of editor, platform, rendering, packaging or runtime success. No native compilation, project writing, asset acquisition, device, model, audio or media access.

Tags: `Beef` · `Game engine` · `Scene editor` · `Asset cooking` · `Shader validation`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/SedulousWorks/SedulousEngine/tree/e095c5f435741d3b2b9e5ff88a598fa551532fb8) · [Pinned software license](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/LICENSE) · [Pinned README.md](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/README.md) · [Pinned Code/BeefSpace.toml](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/Code/BeefSpace.toml) · [Pinned Documentation/BUILDING.md](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/Documentation/BUILDING.md) · [Pinned Dependencies/THIRD-PARTY-NOTICES.txt](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/Dependencies/THIRD-PARTY-NOTICES.txt)

**[NightEngine](https://github.com/nightconcept/NightEngine)**

Author README names engine 0.2.0. Exact author CI 39824131609 succeeded and Mirror 39824131448 succeeded. Pinned CI defines Linux, macOS and Windows checks, separate C# tests, a release parity gate and package checks. The parity table explicitly records gaps: held-input repetition is absent from a fixture; scene stacks, pointer replay and target filtering lack shared fixtures; some effects are not implemented in C#. Thus neither successful CI nor shared contracts imply universal bitwise equivalence across runtimes or actual gameplay. Original MIT, gamepad code retains separate SDL zlib terms; host dependencies and example game rights are independent. No engine, examples, device, audio, package or external mirror executed.

Tags: `Deterministic contract` · `Cross-runtime` · `Replay` · `Game engine`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/nightconcept/NightEngine/tree/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c) · [Pinned software license](https://github.com/nightconcept/NightEngine/blob/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c/LICENSE) · [Pinned author documentation](https://github.com/nightconcept/NightEngine/blob/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c/README.md) · [Pinned .github/workflows/ci.yml](https://github.com/nightconcept/NightEngine/blob/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c/.github/workflows/ci.yml) · [Pinned docs/concepts/parity.md](https://github.com/nightconcept/NightEngine/blob/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c/docs/concepts/parity.md) · [Exact author CI workflow summary](https://github.com/nightconcept/NightEngine/actions/runs/39824131609) · [Exact author Mirror workflow summary](https://github.com/nightconcept/NightEngine/actions/runs/39824131448)

**[Aether · WebGL2 Game Engine](https://github.com/jobendik/GameEngine)**

Pinned package declares 0.1.0 and no runtime dependencies; original source MIT. Exact author Pages 28054528533 succeeded, with build type-check/bundle and deployment steps confirmed. This does not establish interactive browser frame, physical fidelity or ordinary game QA. The README separately describes the author's AI-agent implementation and SwiftShader editor verification process, which was not independently reproduced and is not the Pages test. Virtual scene data and editor architecture only; third-party development dependencies have separate terms. No renderer, browser, virtual physics, audio, devices, game, scripts or packages executed.

Tags: `WebGL2` · `Scene editor` · `ECS` · `Agent-authored engine`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/jobendik/GameEngine/tree/90d3ae101fc60e308176cca6e19d179ca77915ef) · [Pinned software license](https://github.com/jobendik/GameEngine/blob/90d3ae101fc60e308176cca6e19d179ca77915ef/LICENSE) · [Pinned author documentation](https://github.com/jobendik/GameEngine/blob/90d3ae101fc60e308176cca6e19d179ca77915ef/README.md) · [Pinned package.json](https://github.com/jobendik/GameEngine/blob/90d3ae101fc60e308176cca6e19d179ca77915ef/package.json) · [Pinned CONTRACTS.md](https://github.com/jobendik/GameEngine/blob/90d3ae101fc60e308176cca6e19d179ca77915ef/CONTRACTS.md) · [Exact author Pages workflow summary](https://github.com/jobendik/GameEngine/actions/runs/28054528533)

**[Mirage · code-only world engine](https://github.com/paraldaMeta/mirage-engine)**

Pinned private workspace 1.0.0, Node 22+, not published to npm. Author CI 43388740144 succeeded on Ubuntu and macOS for Node, package, example-build and tool checks; software-GL job tested two authored example builds, artifact upload skipped. Separate GPU acceptance 43388740024 was explicitly skipped; Pages 43388740028 succeeded separately. Author reports desktop Apple silicon testing, but real Safari, phones and integrated GPUs unmeasured; recent vegetation/character work awaits test-machine review. Animation is experimental and opt-in. Original engine source MIT; assets package 1.0.0 and neon-district example separately BSL 1.1, not open source. Its production-use grant covers personal individual use, non-commercial use, or an organization including affiliates totaling at most three people including employees, part-time staff and contractors, and excludes competing products/services under the stated terms. The exact 1.0.0 license specifies 2030-11-12 change date and Apache-2.0 change license. This is a report of that license, not a blanket permission for commercial use or the entire project. Third-party content and dependencies remain separately licensed. No world, source scripts, native or browser runtime, audio, asset, account or service executed or accessed beyond text review.

Tags: `Three.js` · `Virtual world authoring` · `Scene checks` · `Game engine`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/paraldaMeta/mirage-engine/tree/51b00c3f99caff54e292244912238d10c441adfa) · [Pinned engine source license](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/LICENSE) · [Pinned README.md](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/README.md) · [Pinned package.json](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/package.json) · [Pinned docs/animation.md](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/docs/animation.md) · [Pinned packages/tools/src/playtest.mjs](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/packages/tools/src/playtest.mjs) · [Pinned packages/assets/LICENSE](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/packages/assets/LICENSE) · [Exact author CI](https://github.com/paraldaMeta/mirage-engine/actions/runs/43388740144) · [Exact GPU acceptance (skipped)](https://github.com/paraldaMeta/mirage-engine/actions/runs/43388740024) · [Exact Pages workflow](https://github.com/paraldaMeta/mirage-engine/actions/runs/43388740028)

**[Threedog.js](https://github.com/penstic123-code/Threedog.js-Game-Engine)**

Pinned engine package 4.0.1; Node 20.19.x or 22.12+ declared. Author CI 52512751562 completed static checks, core browser smoke, asset lifetime/backend selection, asset optimization and build; audit workflow/decision-record step skipped. Browser WebGPU/WebGL2 fallback and separate Windows native backend are author designs, not verified parity or independent real GPU/runtime performance. Native SDKs and dependencies have their own notices; Three.js-derived backend helpers retain upstream rights. MIT original code only; AI-generated branding and separately credited demo content are not adopted. No engine, native packages, games, audio, images, assets or agent operations executed.

Tags: `Three.js` · `Game engine` · `Agent development` · `Browser rendering`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/penstic123-code/Threedog.js-Game-Engine/tree/18c3776e28732efc0c2fc87ecd855daec9b342f0) · [Pinned software license](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/LICENSE) · [Pinned README.md](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/README.md) · [Pinned packages/engine/package.json](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/packages/engine/package.json) · [Pinned docs/architecture.md](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/docs/architecture.md) · [Pinned packages/native/THIRD_PARTY_NOTICES.md](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/packages/native/THIRD_PARTY_NOTICES.md) · [Pinned packages/native/src/NativeBackend.js](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/packages/native/src/NativeBackend.js) · [Exact author CI workflow](https://github.com/penstic123-code/Threedog.js-Game-Engine/actions/runs/52512751562)

**[Verteron Engine](https://github.com/bbalazs2002/Verteron-Engine)**

Pinned CMake version 0.4.0, C++20. Author CI 52809027872 completed five jobs: server memory/PostgreSQL checks, compiler service smoke, GPU-less native GCC tests, sanitizer/leak checks, and Web/Emscripten with software WebGPU headless render/editor checks, save/reload, starter code hot-load and web export fixtures. README's M4-next statement is older than the pinned WORKLOG: M4/M5 complete with manual browser checks open; M8 remains in progress, some SDK/UI features unreleased. Native GPU backend disabled by default; success is not real-hardware GPU or independent playability proof. Original MIT and dependencies separate; no compiler service, container, editor, native/web game, projects or media executed.

Tags: `C++` · `WebAssembly` · `WebGPU` · `Engine editor`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/bbalazs2002/Verteron-Engine/tree/06b789fba87dcefac053b44c603e251af5a45252) · [Pinned software license](https://github.com/bbalazs2002/Verteron-Engine/blob/06b789fba87dcefac053b44c603e251af5a45252/LICENSE) · [Pinned README.md](https://github.com/bbalazs2002/Verteron-Engine/blob/06b789fba87dcefac053b44c603e251af5a45252/README.md) · [Pinned CMakeLists.txt](https://github.com/bbalazs2002/Verteron-Engine/blob/06b789fba87dcefac053b44c603e251af5a45252/CMakeLists.txt) · [Pinned docs/WORKLOG.md](https://github.com/bbalazs2002/Verteron-Engine/blob/06b789fba87dcefac053b44c603e251af5a45252/docs/WORKLOG.md) · [Exact author CI workflow](https://github.com/bbalazs2002/Verteron-Engine/actions/runs/52809027872)

**[Pliant](https://github.com/CommonCapital/Pliant)**

Pinned CMake version 0.1.0; substantive implementation source and MIT license reviewed. Exact author CI 52254090299 completed five jobs: Windows, Linux, macOS, sanitizers and single precision, each with CMake build and CTest. Author documents limited collision coverage, no two-way collider response, single-thread execution and precision tradeoffs. Repeatability is for identical build and inputs, not bitwise cross-compiler or cross-machine proof. Author single-thread Apple silicon performance table is setup-specific, not actual frame-rate or universal engine validation. Non-AI virtual animation/visual effects library, no own renderer. No independent simulation, real physical validation, tool, hardware, audio, models, data, demo or media executed/acquired.

Tags: `Soft-body visual effects` · `Virtual cloth` · `C++` · `Game physics library`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/CommonCapital/Pliant/tree/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a) · [Pinned software license](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/LICENSE) · [Pinned README.md](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/README.md) · [Pinned CMakeLists.txt](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/CMakeLists.txt) · [Pinned include/pliant/pliant.hpp](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/include/pliant/pliant.hpp) · [Pinned src/world.cpp](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/src/world.cpp) · [Exact author CI](https://github.com/CommonCapital/Pliant/actions/runs/52254090299)

**[AGGE (Artificial General Game Engine)](https://github.com/LAYOkin/agge)**

Pinned development docs 0.0.0-prealpha; project formats/API and saves may change. Exact author CI 46154158213 passed locked formatting/Clippy/workspace tests on Windows/macOS/Linux; Vulkan-feature Studio test only on Windows, skipped on macOS/Linux, dependency setup only on Linux. This is not extracted-package GUI, real graphics/audio-device QA or platform certification. Author's matched Godot 4.5.1 comparisons cover six scripted edit transcripts with both fixture checkers passing; token counts exclude setup/tool schemas/reasoning/API framing, not live model-session evidence or general token saving. Native QA, update/install/signing, web/mobile scope and v0.1 readiness remain open. MIT source/examples per author, dependency rights separate. No native/game/agent session, assets, audio or record files accessed or run.

Tags: `Rust` · `Agent-first engine` · `Deterministic replay`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/LAYOkin/agge/tree/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27) · [Pinned MIT software license](https://github.com/LAYOkin/agge/blob/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27/LICENSE) · [Pinned author documentation](https://github.com/LAYOkin/agge/blob/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27/README.md) · [Pinned docs/release.md](https://github.com/LAYOkin/agge/blob/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27/docs/release.md) · [Pinned bench/README.md](https://github.com/LAYOkin/agge/blob/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27/bench/README.md) · [Exact author CI CI (not independently run)](https://github.com/LAYOkin/agge/actions/runs/46154158213)

**[Godot Rapier Physics](https://github.com/appsinacup/godot-rapier-physics)**

Pinned Cargo manifest 0.36.2 (Rust 1.94) names upstream Rapier 0.36.1, Salva 0.11.0 and godot-rust API features; upstream code and assets retain separate licenses. Author advertises desktop/mobile/web builds, 2D/3D physics state serialization and local/cross-platform repeatability, but notes unsupported asymmetric collisions and other compatibility limits. README states AI contributes to development and describes a test process; fixed main push CI query returned no runs. Claims are not independent trajectories, cross-platform measurements or performance guarantees. MIT plugin source; no native build, simulation, device, external dependency or assets acquired or executed. Only fictional game state and engine integration, not real-world control, robotics or physical design.

Tags: `Godot` · `Game physics` · `State serialization`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/appsinacup/godot-rapier-physics/tree/d65ee51486abafaacf28ba173277ad357bd62dc6) · [Pinned MIT code license](https://github.com/appsinacup/godot-rapier-physics/blob/d65ee51486abafaacf28ba173277ad357bd62dc6/LICENSE) · [Pinned author documentation](https://github.com/appsinacup/godot-rapier-physics/blob/d65ee51486abafaacf28ba173277ad357bd62dc6/README.md) · [Pinned Cargo.toml](https://github.com/appsinacup/godot-rapier-physics/blob/d65ee51486abafaacf28ba173277ad357bd62dc6/Cargo.toml)

**[Ikigai Engine](https://github.com/J-CITY/IkigaiEngine)**

Pinned ecs branch README describes desktop and other platform targets; CMake metadata lists platform options and SDK-independent core separation. Exact author Renderer production checks 52434092410 completed eight jobs: six Windows Vulkan/DX12, Linux Vulkan and macOS Metal renderer builds plus two Windows/Linux standalone production-core test jobs. Renderer jobs configured without local tests; selected artifact upload and dependency steps skipped. These are build/core test gates, not real GPU rendering, mobile/headset deployment, gameplay or cross-device verification. Some example content requires separately supplied asset packs; not acquired and no whole-media rights inferred. MIT engine code; bundled/upstream libraries and examples individually governed. Only general fictional scene authoring/rendering and build QA; no gameplay, real-world simulation/control, devices, media or native run.

Tags: `Game engine` · `Rendering` · `Scene editor`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/J-CITY/IkigaiEngine/tree/8b00e5d8784a457324d009a7a57f96c9bb432012) · [Pinned MIT code license](https://github.com/J-CITY/IkigaiEngine/blob/8b00e5d8784a457324d009a7a57f96c9bb432012/LICENSE) · [Pinned author documentation](https://github.com/J-CITY/IkigaiEngine/blob/8b00e5d8784a457324d009a7a57f96c9bb432012/README.md) · [Pinned CMakeLists.txt](https://github.com/J-CITY/IkigaiEngine/blob/8b00e5d8784a457324d009a7a57f96c9bb432012/CMakeLists.txt) · [Exact author CI run (not independently run)](https://github.com/J-CITY/IkigaiEngine/actions/runs/52434092410)

**[Cataclysm: Dark Days Ahead](https://github.com/CleverRaven/Cataclysm-DDA)**

Quality signal: 13.7k GitHub stars, 1,000+ contributors. Verified license: Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0).

Tags: `cpp` · `roguelike` · `survival` · `procedural` · `cc-by-sa-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/CleverRaven/Cataclysm-DDA). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Endless Sky](https://github.com/endless-sky/endless-sky)**

Quality signal: 7.8k GitHub stars, available on Steam/GOG/Flathub. Verified license: GPL v3 (code) + CC/PD (artwork).

Tags: `cpp` · `space` · `rpg` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/endless-sky/endless-sky). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Battle for Wesnoth](https://github.com/wesnoth/wesnoth)**

Quality signal: 7k GitHub stars, active Steam/itch.io/Flatpak releases. Verified license: GPL v2+ (code) and GPL v2+/CC BY-SA 4.0 (assets).

Tags: `cpp` · `lua` · `strategy` · `turn-based` · `gpl-2.0+` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/wesnoth/wesnoth). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Shattered Pixel Dungeon](https://github.com/00-evan/shattered-pixel-dungeon)**

Quality signal: 7k GitHub stars, active v4.0.x releases across Android/iOS/Desktop. Verified license: GPL-3.0. Note: maintainer explicitly prohibits genAI/LLM contributions.

Tags: `java` · `roguelike` · `mobile` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/00-evan/shattered-pixel-dungeon). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[SuperTuxKart](https://github.com/supertuxkart/stk-code)**

Quality signal: Iconic FOSS 3D racing game across desktop & Android. Verified license: GNU GPL (COPYING).

Tags: `cpp` · `racing` · `multiplayer` · `gpl` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/supertuxkart/stk-code). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[SuperTux](https://github.com/supertux/supertux)**

Quality signal: Long-standing FOSS 2D platformer. Verified license: GPL (code) and CC-BY-SA (most data assets).

Tags: `cpp` · `platformer` · `gpl` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/supertux/supertux). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Widelands](https://github.com/widelands/widelands)**

Quality signal: Mature economy/settlement RTS. Verified license: GPL v2+ (code) and Creative Commons (assets).

Tags: `cpp` · `rts` · `multiplayer` · `gpl-2.0+` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/widelands/widelands). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Flare: Empyrean Campaign](https://github.com/flareteam/flare-game)**

Quality signal: 1.4k GitHub stars, Flathub package. Verified license: GPL-3.0+ (engine), CC-BY-SA 3.0+ (art/data).

Tags: `cpp` · `arpg` · `gpl-3.0` · `cc-by-sa-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/flareteam/flare-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Unknown Horizons](https://github.com/unknown-horizons/unknown-horizons)**

Quality signal: Established FOSS city/colony simulation. Verified license: GNU GPL v2.

Tags: `python` · `rts` · `city-builder` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/unknown-horizons/unknown-horizons). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Pioneer Space Simulator](https://github.com/pioneerspacesim/pioneer)**

Quality signal: Long-running FOSS 3D space sim. Verified license: GPLv3. Note: maintainer policy rejects AI-generated code PRs.

Tags: `cpp` · `space` · `simulation` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pioneerspacesim/pioneer). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Freeciv-web](https://github.com/freeciv/freeciv-web)**

Quality signal: Direct Three.js 3D WebGL mode + HTML5 isometric mode. Verified license: GPL (C server) and AGPL (web client).

Tags: `threejs` · `webgl` · `html5` · `strategy` · `agpl` · `gpl`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/freeciv/freeciv-web). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[godot_open_star_fighter](https://github.com/teeeece/godot_open_star_fighter)**

Quality signal: Explicit MIT license tags on GitHub Topics. Clean Godot 4 gameplay structure.

Tags: `godot` · `gdscript` · `space` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/teeeece/godot_open_star_fighter). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Citopia](https://github.com/Danux-Be/Citopia)**

Quality signal: Verified GPL license, full HUD/map editor/RCI/minimap in Godot 4.

Tags: `godot` · `city-builder` · `pixel-art` · `gpl` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Danux-Be/Citopia). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[iWorld Trilogy](https://github.com/xednay2025-ai/iworld-trilogy)**

Quality signal: Explicitly verified MIT license + creator AI disclosure (Qwen) + three complete playable games (iWorld, PROTOCOL iGOD, Gen Drive).

Tags: `html5` · `canvas` · `web-audio` · `ai-built` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/xednay2025-ai/iworld-trilogy). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Beyond All Reason](https://github.com/beyond-all-reason/Beyond-All-Reason)**

Quality signal: 4.4k GitHub stars, active competitive community. Verify exact license split between engine and game assets before PR.

Tags: `lua` · `rts` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/beyond-all-reason/Beyond-All-Reason). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Space Station 14](https://github.com/space-wizards/space-station-14)**

Quality signal: 3.9k GitHub stars; massive active multiplayer systems sim (SS13 spiritual successor; README rejects low-effort/wholesale AI-generated PRs). License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `csharp` · `robust-toolbox` · `multiplayer` · `simulation` · `roleplay` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/space-wizards/space-station-14). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[OpenFrontIO](https://github.com/openfrontio/OpenFrontIO)**

Quality signal: 3k GitHub stars. Complete multiplayer RTS core loop in the browser. License and live URL to be verified directly in repo before PR.

Tags: `typescript` · `rts` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/openfrontio/OpenFrontIO). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[AncientBeast](https://github.com/FreezingMoon/AncientBeast)**

Quality signal: 1.9k GitHub stars. Complete competitive tactical game with original creatures and progression. Verify LICENSE file before PR.

Tags: `phaser` · `typescript` · `strategy` · `turn-based` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/FreezingMoon/AncientBeast). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Jumpy](https://github.com/fishfolk/jumpy)**

Quality signal: 1.9k GitHub stars; polished tactical 2D shooter built on Bevy ECS. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `rust` · `bevy` · `2d` · `shooter` · `pixel-art` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/fishfolk/jumpy). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Hypersomnia](https://github.com/TeamHypersomnia/Hypersomnia)**

Quality signal: 1.7k GitHub stars + live playable build (play.hypersomnia.io). High game-feel competitive shooter. Verify LICENSE before PR.

Tags: `cpp` · `shooter` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20. Further reading: [Play in browser](https://play.hypersomnia.io)

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/TeamHypersomnia/Hypersomnia). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Unvanquished](https://github.com/Unvanquished/Unvanquished)**

Quality signal: 1.1k GitHub stars. Mature long-running open-source competitive multiplayer game. Verify LICENSE and asset terms before PR.

Tags: `cpp` · `fps` · `rts` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Unvanquished/Unvanquished). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[EmptyEpsilon](https://github.com/daid/EmptyEpsilon)**

Quality signal: 876 GitHub stars; complete multiplayer co-op bridge simulation with rich Lua mission scripting. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `lua` · `space` · `simulation` · `multiplayer` · `co-op` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/daid/EmptyEpsilon). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[DDraceNetwork (DDNet)](https://github.com/ddnet/ddnet)**

Quality signal: 875 GitHub stars. Active multiplayer community, level editor, and cross-platform builds. Verify LICENSE before PR.

Tags: `cpp` · `platformer` · `coop` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ddnet/ddnet). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Kaetram](https://github.com/Kaetram/Kaetram-Open)**

Quality signal: 764 GitHub stars. Full-stack open-source multiplayer RPG with server, client, and map tooling. Verify LICENSE before PR.

Tags: `typescript` · `html5` · `mmorpg` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Kaetram/Kaetram-Open). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[PokerTH](https://github.com/pokerth/pokerth)**

Quality signal: 721 GitHub stars. Mature multiplayer card game with dedicated web client ecosystem. Verify LICENSE before PR.

Tags: `cpp` · `qt` · `card-game` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pokerth/pokerth). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Citybound](https://github.com/citybound/citybound)**

Quality signal: 8.2k GitHub stars; notable open-source Rust simulation architecture (WIP). License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `rust` · `simulation` · `city-builder` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/citybound/citybound). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[FastNoise Lite](https://github.com/Auburn/FastNoiseLite)**

Provides 2D/3D sampling, fractals and domain warping across multiple languages under MIT. These are generation primitives: meshing, erosion, persistent world state and meaningful level design require additional systems.

Tags: `Procedural generation` · `Noise` · `Terrain`. Source reviewed: 2026-10-18.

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

### Tutorial

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Three.js · Instanced Crowd Engineering](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928) · 2026 | A game author's Three.js forum write-up on a single-draw-call crowd system, instance data, LOD, and staggered updates. | Guides & examples | Coding / Scenes / Testing |
| [Unreal Engine · Stream the Sun Temple patio](https://dev.epicgames.com/documentation/unreal-engine/level-streaming-using-volumes-in-unreal-engine) | Use a volume to load a patio before the player rounds a corner in Epic’s Sun Temple. | Guides & examples | Scenes / Coding |
| [Unreal Engine · Paint a heightfield with a Blueprint](https://dev.epicgames.com/documentation/en-us/unreal-engine/content-examples-sample-project-for-unreal-engine) | Inspect the heightfield painter in Epic’s runnable Content Examples project to see how a Blueprint draws into a texture. | Guides & examples | Coding / Scenes |
| [Unity · Add and unload an Addressables scene](https://github.com/Unity-Technologies/Addressables-Sample/tree/master/Basic/Scene%20Loading) | Keep a base scene running while a button adds and removes another scene. | Guides & examples | Coding / Scenes |
| [Unity URP · Apply a material to the camera color texture](https://docs.unity.com/en-us/engine/6000.6/manual/render-pipelines/universal-render-pipeline/customizing-urp/render-graph/blit) | Add a full-screen material pass to a Unity 6 URP render graph and hand the resulting texture to the next pass. | Guides & examples | Coding / Scenes |
| [Godot · Measure what room walls can cull](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/3d/occlusion_culling_mesh_lod) | Toggle occlusion culling in a grid of rooms and compare the cost of drawing the geometry hidden behind their walls. | Guides & examples | Scenes / Testing |
| [Godot · Use a working interface inside a 3D scene](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/viewport/gui_in_3d) | Place a working 2D control panel on a 3D surface and direct mouse and keyboard events to it. | Guides & examples | Scenes / Coding |
| [Godot · Load an enemy scene in the background](https://docs.godotengine.org/en/stable/tutorials/io/background_loading.html) | Start loading an enemy before it is needed, then enable the spawn action when the scene is available. | Guides & examples | Coding / Scenes |
| [Babylon.js · Place copies from one asset container](https://doc.babylonjs.com/features/featuresDeepDive/importers/assetContainers) | Use one loaded model as a template and remove a single set of instantiated meshes without emptying the scene. | Guides & examples | Assets / Coding / Scenes |
| [Babylon.js · Place repeated meshes with thin-instance buffers](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances) | Draw copies of one mesh using per-instance transformation matrices and colors. | Guides & examples | Coding / Scenes |
| [PixiJS · Load assets one screen at a time](https://pixijs.com/8.x/guides/components/assets/manifest) | Group a loading screen and a game screen into named bundles, then fetch each group when it is needed. | Guides & examples | Assets / Coding |
| [PixiJS · Cache a sprite container as one texture](https://pixijs.com/8.x/guides/components/scene-objects/container/cache-as-texture) | Cache a group of sprites that rarely changes so later frames can draw a single texture. | Guides & examples | Coding / Testing |
| [Three.js · Pick the visible pixel of an object](https://threejs.org/manual/pages/picking.html) | Select a textured object through an opening in another object and compare the result with raycasting. | Guides & examples | Coding / Scenes |
| [Three.js · Render an interactive canvas in a worker](https://threejs.org/manual/pages/offscreencanvas.html) | Move a Three.js renderer off the main thread while keeping camera orbit and browser resizing functional. | Guides & examples | Coding / Testing |
| [React Three Fiber · Stop rendering an idle scene](https://r3f.docs.pmnd.rs/advanced/scaling-performance) | Render a still model only when scene properties change or the camera moves. | Guides & examples | Coding / Testing |
| [raylib · Give each player a separate camera view](https://github.com/raysan5/raylib/blob/master/examples/core/core_3d_camera_split_screen.c) | Render two views of the same 3D scene and place them side by side in one window. | Guides & examples | Coding / Scenes |
| [raylib · Reload a fragment shader while it runs](https://github.com/raysan5/raylib/blob/master/examples/shaders/shaders_hot_reloading.c) | Edit a fragment shader on disk and see its effect in a running desktop window. | Guides & examples | Coding / Testing |
| [MonoGame · Build a PNG through the content pipeline](https://docs.monogame.net/articles/tutorials/building_2d_games/05_content_pipeline/index.html) | Import the chapter’s logo into an MGCB content project, build it and draw the compiled texture in a game. | Guides & examples | Assets / Coding |
| [MonoGame · Draw a grid into a render target](https://docs.monogame.net/articles/getting_to_know/howto/graphics/HowTo_Create_a_RenderTarget.html) | Render a supplied grid into a texture, then draw that texture back into the game window. | Guides & examples | Coding / Scenes |
| [LÖVE · Accumulate brush strokes on a canvas](https://love2d.org/wiki/Canvas%3ArenderTo) | Draw new lines into a persistent offscreen canvas and display the accumulated picture on every frame. | Guides & examples | Coding / Scenes |
| [LÖVE · Scroll a tile map using a sprite batch](https://www.love2d.org/wiki/Tutorial%3AEfficient_Tile-based_Scrolling) | Draw the visible portion of a scrolling map from one tileset using a SpriteBatch. | Guides & examples | Coding / Scenes / Testing |
| [Defold · Inspect a slow frame and its loaded resources](https://defold.com/manuals/profiling/) | Capture a frame in a running Defold game, inspect its timing scopes and check which resources are loaded. | Guides & examples | Testing / Coding |
| [Bevy · Keep the loading screen up until rendering is ready](https://bevy.org/examples/games/loading-screen/) | Wait for both asset loading and render-pipeline compilation before revealing a new Bevy scene. | Guides & examples | Coding / Scenes |
| [Godot · Connect a button and timer with signals](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/signals.html) | Make a button stop a moving sprite and a timer toggle its visibility. | Guides & examples | Coding / Scenes |
| [Godot · Center a control as its window resizes](https://docs.godotengine.org/en/4.7/tutorials/ui/size_and_anchors.html) | Combine relative anchors with pixel offsets to keep a control centered. | Guides & examples | Scenes / Coding |
| [Godot · Project a 3D position onto a 2D sprite](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/mono/2.5d) | Explore a working 2.5D editor and game that draw sprites from three-dimensional positions. | Guides & examples | Coding / Scenes |
| [Godot · Drag colors between GUI controls](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/gui/drag_and_drop) | Drag a color between buttons and inspect the callbacks that accept and apply the drop. | Guides & examples | Coding / Scenes |
| [Godot · Generate a heightmap on the GPU](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/compute/heightmap) | Compare CPU and compute-shader implementations that turn noise into an island heightmap. | Guides & examples | Coding / Assets |
| [PlayCanvas · Build a first physics game](https://developer.playcanvas.com/user-manual/editor/getting-started/your-first-app/) | Build Can Knockdown in the browser editor and publish a playable link. | Guides & examples | Coding / Scenes / Testing / Shipping |
| [Construct 3 · Build Spell Caster](https://www.construct.net/en/tutorials/beginners-guide-to-construct-3-1) | Follow Scirra’s beginner tutorial to build a top-down Spell Caster game in the browser editor. | Guides & examples | Coding / Scenes / Testing |
| [Construct 3 · Platformer Abstraction project](https://www.construct.net/en/tutorials/platformer-game-2329) | Download the editable platformer-abstraction.c3p file to inspect a finished 2D platformer. | Guides & examples | Coding / Scenes / Testing |
| [Unity Learn · Build Effects in Shader Graph](https://learn.unity.com/course/get-started-with-shader-graph/unity-version?version=6.3) | Build and compare highlight, hologram, dither and liquid materials with Unity’s node-based shader editor. | Guides & examples | Assets / Coding |
| [Unreal Engine · Create a floating Actor in C++](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-cpp-quick-start) | Compile a native Actor and make its cube hover and rotate in the level editor. | Guides & examples | Coding / Scenes |
| [Unreal Engine · Build a UMG player HUD](https://dev.epicgames.com/documentation/en-us/unreal-engine/umg-ui-designer-quick-start-guide-in-unreal-engine) | Display a character’s health, energy and ammo with widgets that update during play. | Guides & examples | Coding / Scenes |
| [Unreal Engine · Replicate player health to each client](https://dev.epicgames.com/documentation/en-us/unreal-engine/multiplayer-programming-quick-start-for-unreal-engine) | Change a value on the server and observe how a RepNotify delivers the change to connected players. | Guides & examples | Coding / Testing |
| [Godot · Save and Restore a Game](https://docs.godotengine.org/en/stable/tutorials/io/saving_games.html) | Save selected scene objects to a player-local file and recreate them when the game restarts. | Guides & examples | Coding / Testing |
| [Unity · Build a Character Selection Screen](https://docs.unity3d.com/6000.0/Documentation/Manual/UIE-HowTo-CreateRuntimeUI.html) | Build a two-panel character selector that updates the details panel when a player chooses a name. | Guides & examples | Coding |
| [Roblox Studio · Save Gold Rush Player Data](https://create.roblox.com/docs/tutorials/use-case-tutorials/data-storage/save-player-data) | Retain a player’s gold and position after they leave a Roblox experience and join again. | Guides & examples | Coding / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Three.js · Instanced Crowd Engineering](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928)**

Offers explainable performance techniques, with the author's playable demo showing technical and visual tradeoffs. Frame rates are self-reported on the author's hardware, not a benchmark across devices. Measure GPU, CPU, bandwidth, and visual quality after optimization.

Tags: `Three.js` · `Community experience` · `Instancing` · `LOD` · `Performance`. Source reviewed: 2026-10-18. Further reading: [Community forum](https://discourse.threejs.org/)

**[Unreal Engine · Stream the Sun Temple patio](https://dev.epicgames.com/documentation/unreal-engine/level-streaming-using-volumes-in-unreal-engine)**

Open SunTemple_Persistent, add SunTemple_Streaming as a sublevel and associate it with a Level Streaming Volume. In Play in Editor, approach and leave the patio. The active camera triggers the volume, so test the transition with the camera position used by your game.

Tags: `Unreal Engine` · `Level streaming` · `Scene management`. Source reviewed: 2026-12-03. Further reading: [Epic’s Sun Temple project](https://www.fab.com/listings/b5516e01-8511-4ff4-b658-a6efd6bc7c6f)

**[Unreal Engine · Paint a heightfield with a Blueprint](https://dev.epicgames.com/documentation/en-us/unreal-engine/content-examples-sample-project-for-unreal-engine)**

Get Content Examples from Fab using an engine version supported by the listing, then open the BlueprintRenderToTarget map. Find the heightfield painter and trace the render target from its Blueprint into the material. The same map contains a texture creator and a GPU fluid surface for comparison.

Tags: `Unreal Engine` · `Blueprints` · `Render targets`. Source reviewed: 2026-12-03. Further reading: [Content Examples project on Fab](https://fab.com/s/d435deb8d960)

**[Unity · Add and unload an Addressables scene](https://github.com/Unity-Technologies/Addressables-Sample/tree/master/Basic/Scene%20Loading)**

The sample project records Unity 2019.4.9f1. Start in Bootstrap and move to Foundation, where the load buttons add item scenes. AddScenes.cs saves the completed SceneInstance and uses it to unload the selected scene. Watch the Hierarchy while toggling an item to identify what remains loaded.

Tags: `Unity` · `Addressables` · `Additive scenes`. Source reviewed: 2026-12-03. Further reading: [Scene load and unload script](https://github.com/Unity-Technologies/Addressables-Sample/blob/master/Basic/Scene%20Loading/Assets/AddScenes.cs)

**[Unity URP · Apply a material to the camera color texture](https://docs.unity.com/en-us/engine/6000.6/manual/render-pipelines/universal-render-pipeline/customizing-urp/render-graph/blit)**

Use the URP Render Graph samples for your installed package. Blit With Material includes a renderer feature, a shader and a material. Follow the active camera color into a new texture, then find where the feature updates the camera color handle. Reading the camera image requires an intermediate texture.

Tags: `Unity 6` · `URP` · `Render graph`. Source reviewed: 2026-12-03. Further reading: [Blit With Material sample](https://github.com/Unity-Technologies/Graphics/tree/master/Packages/com.unity.render-pipelines.universal/Samples~/URPRenderGraphSamples/BlitWithMaterial)

**[Godot · Measure what room walls can cull](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/3d/occlusion_culling_mesh_lod)**

Open the Godot 4.7 demo with Forward+. Its walls supply baked occluders. Keep the camera and mesh LOD setting fixed while switching occlusion culling on and off. Compare the same view on your hardware to isolate the effect of skipping hidden rooms.

Tags: `Godot 4.7` · `Occlusion culling` · `Forward+`. Source reviewed: 2026-12-03. Further reading: [Occlusion culling guide](https://docs.godotengine.org/en/stable/tutorials/3d/occlusion_culling.html)

**[Godot · Use a working interface inside a 3D scene](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/viewport/gui_in_3d)**

Run the Godot 4.7 GUI in 3D project with the Compatibility renderer. Inspect how the SubViewport supplies the panel texture and how the script forwards input. Click a control on the displayed panel, then use the keyboard to check which control holds focus.

Tags: `Godot 4.7` · `SubViewport` · `3D interface`. Source reviewed: 2026-12-03. Further reading: [Downloadable viewport demo](https://godotengine.org/asset-library/asset/2807)

**[Godot · Load an enemy scene in the background](https://docs.godotengine.org/en/stable/tutorials/io/background_loading.html)**

The guide queues a threaded ResourceLoader request, checks its status and obtains the PackedScene when the player presses the button. Retrieving a resource before the background task finishes can still block the main thread. Both GDScript and C# versions show where to do the readiness check.

Tags: `Godot` · `ResourceLoader` · `Background loading`. Source reviewed: 2026-12-03. Further reading: [Worked GDScript and C# example](https://github.com/godotengine/godot-docs/blob/stable/tutorials/io/background_loading.rst)

**[Babylon.js · Place copies from one asset container](https://doc.babylonjs.com/features/featuresDeepDive/importers/assetContainers)**

Open the linked Playground and inspect the entries returned by instantiateModelsToScene. Move a copy using its root node and dispose its entries when finished. The guide also shows how to share or clone materials, which determines whether a material edit affects another copy.

Tags: `Babylon.js` · `AssetContainer` · `Scene management`. Source reviewed: 2026-12-03. Further reading: [Interactive instantiation example](https://playground.babylonjs.com/#S7E00P#439)

**[Babylon.js · Place repeated meshes with thin-instance buffers](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances)**

The Playground builds a Float32Array for three transforms and a separate color buffer. Change one translation or color and inspect the matching copy. The guide explains how to mark a buffer as updateable and notify Babylon.js when its values change after creation.

Tags: `Babylon.js` · `Thin instances` · `GPU buffers`. Source reviewed: 2026-12-03. Further reading: [Matrix and color buffer demo](https://playground.babylonjs.com/#217750#2)

**[PixiJS · Load assets one screen at a time](https://pixijs.com/8.x/guides/components/assets/manifest)**

The v8 guide defines a manifest with aliases for the background, progress bar, character and enemy textures. Initialize Assets with the manifest, request the loading-screen bundle and preload the game-screen bundle in the background. The example shows how names in the manifest become lookup keys in code.

Tags: `PixiJS v8` · `Asset manifests` · `Background loading`. Source reviewed: 2026-12-03. Further reading: [Runnable manifest bundles example](https://pixijs.com/8.x/examples?example=assets_manifest_bundles)

**[PixiJS · Cache a sprite container as one texture](https://pixijs.com/8.x/guides/components/scene-objects/container/cache-as-texture)**

The working example fills a container with sprites from the monsters atlas. Enable cacheAsTexture, change a child and call updateCacheTexture to refresh the result. Try it on a static panel and compare with a group that changes every frame, where rebuilding the cache costs work.

Tags: `PixiJS v8` · `Sprite containers` · `Rendering performance`. Source reviewed: 2026-12-03. Further reading: [Interactive caching example](https://pixijs.com/8.x/examples?example=container_cache-as-texture_optimization)

**[Three.js · Pick the visible pixel of an object](https://threejs.org/manual/pages/picking.html)**

The manual assigns each selectable object a unique color in a second scene and renders the pointer location into a one-pixel target. Read that pixel to recover the object ID. The paired transparent-cube examples show how texture holes can change which object should receive a click.

Tags: `Three.js` · `GPU picking` · `Transparency`. Source reviewed: 2026-12-03. Further reading: [Live GPU picking example](https://threejs.org/manual/examples/picking-gpu.html)

**[Three.js · Render an interactive canvas in a worker](https://threejs.org/manual/pages/offscreencanvas.html)**

Follow the examples from transferring an OffscreenCanvas to forwarding size and input events from the page. The final scene runs OrbitControls through an event proxy. Resize the canvas and drag the model to check that the worker receives both kinds of updates. The guide also includes a fallback for browsers without OffscreenCanvas.

Tags: `Three.js` · `OffscreenCanvas` · `Web Workers`. Source reviewed: 2026-12-03. Further reading: [Worker scene with OrbitControls](https://threejs.org/manual/examples/offscreencanvas-w-orbitcontrols.html)

**[React Three Fiber · Stop rendering an idle scene](https://r3f.docs.pmnd.rs/advanced/scaling-performance)**

Set the Canvas frame loop to demand and register invalidate with the controls’ change event. Open the linked example, rotate the model and let it come to rest. The guide explains why camera changes made outside React need to request a frame.

Tags: `React Three Fiber` · `On-demand rendering` · `Camera controls`. Source reviewed: 2026-12-03. Further reading: [On-demand rendering demo](https://wvgxp.csb.app/) · [Guide and sample code](https://github.com/pmndrs/react-three-fiber/blob/master/docs/advanced/scaling-performance.mdx)

**[raylib · Give each player a separate camera view](https://github.com/raysan5/raylib/blob/master/examples/core/core_3d_camera_split_screen.c)**

The C example allocates a half-width render texture for each camera. W/S moves one view and the up/down arrows move the other. Trace the two BeginTextureMode calls and the final pair of DrawTextureRec calls to see where the scene is drawn and where the split-screen layout is assembled.

Tags: `raylib` · `Split screen` · `Render textures`. Source reviewed: 2026-12-03. Further reading: [Split-screen example](https://www.raylib.com/examples/core/loader.html?name=core_3d_camera_split_screen)

**[raylib · Reload a fragment shader while it runs](https://github.com/raysan5/raylib/blob/master/examples/shaders/shaders_hot_reloading.c)**

Build the example for desktop OpenGL 3.3 and keep reload.fs beside the example resources. Click to reload changes or press A to watch automatically. The C code checks the file modification time, loads the replacement shader and reacquires its uniform locations.

Tags: `raylib` · `GLSL` · `Shader debugging`. Source reviewed: 2026-12-03. Further reading: [Editable GLSL shader](https://github.com/raysan5/raylib/blob/master/examples/shaders/resources/shaders/glsl330/reload.fs)

**[MonoGame · Build a PNG through the content pipeline](https://docs.monogame.net/articles/tutorials/building_2d_games/05_content_pipeline/index.html)**

Create an images folder in the content project and add the supplied PNG. After building, locate images/logo.xnb in the game output. The C# example loads images/logo as a Texture2D using Content.Load. The asset name preserves the folder path and omits the extension.

Tags: `MonoGame` · `MGCB` · `Content pipeline`. Source reviewed: 2026-12-03. Further reading: [Sample logo supplied with the chapter](https://docs.monogame.net/articles/tutorials/building_2d_games/05_content_pipeline/images/logo.png)

**[MonoGame · Draw a grid into a render target](https://docs.monogame.net/articles/getting_to_know/howto/graphics/HowTo_Create_a_RenderTarget.html)**

Add grid.png to the content project and create a RenderTarget2D. Set it as the active target for the first SpriteBatch, restore the back buffer, then draw the resulting image. Follow the order of these calls to see how a minimap or picture-in-picture surface can be composed.

Tags: `MonoGame` · `RenderTarget2D` · `Offscreen rendering`. Source reviewed: 2026-12-03. Further reading: [Grid texture used by the example](https://docs.monogame.net/articles/getting_to_know/howto/graphics/images/grid.png)

**[LÖVE · Accumulate brush strokes on a canvas](https://love2d.org/wiki/Canvas%3ArenderTo)**

Use the wiki’s Lua example in main.lua. It creates one Canvas, adds random red lines through renderTo during updates, then draws the Canvas to the window. Move the initialization or change when you clear the surface to see why earlier lines remain visible.

Tags: `LÖVE` · `Lua` · `Canvas`. Source reviewed: 2026-12-03. Further reading: [Canvas creation reference](https://love2d.org/wiki/love.graphics.newCanvas) · [Canvas API reference source](https://github.com/love2d-community/love-api/blob/master/modules/graphics/types/Canvas.lua)

**[LÖVE · Scroll a tile map using a sprite batch](https://www.love2d.org/wiki/Tutorial%3AEfficient_Tile-based_Scrolling)**

The Lua tutorial slices tileset.png into quads and allocates enough batch entries for the visible rows and columns. Follow the map update when a new tile enters view. The sample tileset and code show how screen offsets can move the view between tile boundaries without rebuilding each tile every frame.

Tags: `LÖVE` · `Tile maps` · `SpriteBatch`. Source reviewed: 2026-12-03. Further reading: [SpriteBatch reference](https://love2d.org/wiki/SpriteBatch) · [SpriteBatch API reference source](https://github.com/love2d-community/love-api/blob/master/modules/graphics/types/SpriteBatch.lua)

**[Defold · Inspect a slow frame and its loaded resources](https://defold.com/manuals/profiling/)**

Run a desktop or mobile build with profiler support, then open the Web Profiler from the editor’s Debug menu. Pause the frame profiler and select a frame to inspect the cost of nested operations. The resource profiler shows the loaded assets, so you can also compare memory use before and after a scene change.

Tags: `Defold` · `Frame profiling` · `Resource usage`. Source reviewed: 2026-12-03. Further reading: [Profiler Lua reference](https://defold.com/ref/profiler-lua/)

**[Bevy · Keep the loading screen up until rendering is ready](https://bevy.org/examples/games/loading-screen/)**

The Rust example tracks asset handles, including an animated fox model, and checks the renderer’s pending pipelines. Both conditions must stay ready for several frames before the loading screen disappears. Follow the two counters separately to diagnose a scene that appears before its graphics are ready.

Tags: `Bevy` · `Asset loading` · `Render pipelines`. Source reviewed: 2026-12-03. Further reading: [Rust loading screen source](https://github.com/bevyengine/bevy/blob/latest/examples/showcase/loading_screen.rs)

**[Godot · Connect a button and timer with signals](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/signals.html)**

Start with the moving sprite from Godot’s step-by-step lessons. Connect the button’s pressed signal in the editor, then connect a Timer’s timeout signal in code. Run the scene to compare the two connections. The page includes the complete script in GDScript and C#.

Tags: `Signals` · `GDScript` · `C#` · `Buttons` · `Timer`. Source reviewed: 2026-12-03. Further reading: [Previous lesson and starting scene](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/scripting_player_input.html)

**[Godot · Center a control as its window resizes](https://docs.godotengine.org/en/4.7/tutorials/ui/size_and_anchors.html)**

Follow the 4.7 manual’s centering exercise on a Control node. Put the anchors at the parent’s midpoint and offset the edges by half the control’s size. Resize the parent, then compare the result with applying an anchor preset in the editor.

Tags: `Control` · `Anchors` · `Offsets` · `Responsive UI`. Source reviewed: 2026-12-03. Further reading: [Control layout properties](https://docs.godotengine.org/en/4.7/classes/class_control.html)

**[Godot · Project a 3D position onto a 2D sprite](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/mono/2.5d)**

Use the .NET edition of Godot 4.7. The project contains C# and a small amount of GDScript. Compare top-down, side and isometric projections, then follow Node25D and Basis25D to see how the same spatial coordinates become different 2D layouts.

Tags: `Godot 4.7` · `C#` · `2.5D` · `Isometric` · `Editor plugin`. Source reviewed: 2026-12-03. Further reading: [Download the Godot 4.7 C# project](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/mono_2.5d.zip)

**[Godot · Drag colors between GUI controls](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/gui/drag_and_drop)**

The Godot 4.7 Compatibility project includes the GUI scene and its GDScript. Click a button to edit its color, then drag it to another button to copy the value. Compare the drag data, preview and drop target in the script.

Tags: `Godot 4.7` · `Control` · `Drag and drop` · `GDScript`. Source reviewed: 2026-12-03. Further reading: [Download the GUI project](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/gui_drag_and_drop.zip)

**[Godot · Generate a heightmap on the GPU](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/compute/heightmap)**

The Godot 4.7 Mobile-renderer project includes the GLSL compute shader, a matching GDScript path and a complete scene. Use a compute-capable native renderer, change the exported Dimensions property and compare the generated maps and timings on the same machine.

Tags: `Godot 4.7` · `Compute shaders` · `GLSL` · `Heightmaps` · `Mobile renderer`. Source reviewed: 2026-12-03. Further reading: [Download the compute-shader project](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/compute_heightmap.zip)

**[PlayCanvas · Build a first physics game](https://developer.playcanvas.com/user-manual/editor/getting-started/your-first-app/)**

Start from an empty project, stack cans with dynamic rigid bodies and add a ball controlled by the arrow keys. Preview and tune the physical behavior through Live Link, then publish the build. The tutorial requires a free PlayCanvas account and a desktop browser. The linked demo shows the finished exercise.

Tags: `PlayCanvas` · `Beginner` · `Rigid bodies` · `Web publishing`. Source reviewed: 2026-12-10. Further reading: [Play the finished Can Knockdown demo](https://playcanv.as/p/gLOk3TQH/)

**[Construct 3 · Build Spell Caster](https://www.construct.net/en/tutorials/beginners-guide-to-construct-3-1)**

Start from an empty project, arrange the sprites and layers, then use built-in behaviors and event sheets to make the player, monsters, and projectiles interact. Preview the layout as you work to check movement, shooting, and collisions.

Tags: `Construct 3` · `Beginner` · `Top-down game` · `Behaviors` · `Event sheets`. Source reviewed: 2026-12-10. Further reading: [Open Construct 3](https://editor.construct.net/)

**[Construct 3 · Platformer Abstraction project](https://www.construct.net/en/tutorials/platformer-game-2329)**

Open the .c3p in Construct 3 and inspect its layouts, event sheets, and built-in Platform and Solid behaviors. Use Preview in the editor to test the level, then return to the project to change how it plays. The Free edition’s limits may affect editing or exporting examples.

Tags: `Construct 3` · `Platformer` · `Editable project` · `Tilemap` · `Event sheets`. Source reviewed: 2026-12-10. Further reading: [Read the project walkthrough](https://www.construct.net/en/tutorials/platformer-game-2329) · [Download editable .c3p project](https://construct-static.com/tutorials/downloads/133686/platformer-abstraction.c3p) · [Open Construct 3](https://editor.construct.net/)

**[Unity Learn · Build Effects in Shader Graph](https://learn.unity.com/course/get-started-with-shader-graph/unity-version?version=6.3)**

The Unity 6.3 course groups the exercises by visible effect. Start with the highlight and X-ray lesson, then try the vertex-displacement or liquid lesson. Apply the resulting materials to scene objects and vary a graph parameter to see which part of the effect it controls.

Tags: `Unity` · `Shader Graph` · `Materials`. Source reviewed: 2026-12-03.

**[Unreal Engine · Create a floating Actor in C++](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-cpp-quick-start)**

Create the FloatingActor class, attach a static mesh in its constructor and use DeltaTime in Tick to update height and rotation. Compile the class, place an instance in a level and inspect it in Play in Editor. The tutorial requires a C++ toolchain supported by the selected Unreal Engine version.

Tags: `Unreal Engine` · `C++` · `Actor components` · `Tick`. Source reviewed: 2026-12-03. Further reading: [Actor lifecycle](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle)

**[Unreal Engine · Build a UMG player HUD](https://dev.epicgames.com/documentation/en-us/unreal-engine/umg-ui-designer-quick-start-guide-in-unreal-engine)**

Use Epic’s Blueprint First Person setup with Starter Content. Lay out a Widget Blueprint with progress bars and text, attach it to the viewport and connect its displayed values to the character’s variables. The tutorial also shows how to hide the ammo counter until the character is equipped.

Tags: `Unreal Engine` · `UMG` · `Widget Blueprints` · `HUD`. Source reviewed: 2026-12-03.

**[Unreal Engine · Replicate player health to each client](https://dev.epicgames.com/documentation/en-us/unreal-engine/multiplayer-programming-quick-start-for-unreal-engine)**

Use the player-health section of Epic’s C++ multiplayer walkthrough. Mark CurrentHealth for replication and implement OnRep_CurrentHealth to update the local view. Run multiple players in the editor and compare the server and client messages after the value changes. The full guide also distinguishes replicated state from remote procedure calls.

Tags: `Unreal Engine` · `Networking` · `Replication` · `RepNotify`. Source reviewed: 2026-12-03.

**[Godot · Save and Restore a Game](https://docs.godotengine.org/en/stable/tutorials/io/saving_games.html)**

Give each persistent node a save method and add it to the Persist group. The Godot 4 example writes one JSON record per line under user://, then instantiates the original scenes and restores their properties. Move an object, save, and reload to check its position. Store the two coordinates separately because JSON has no Vector2 type.

Tags: `Godot` · `Save games` · `Serialization`. Source reviewed: 2026-12-03. Further reading: [Serialization demo project](https://github.com/godotengine/godot-demo-projects/tree/master/loading/serialization)

**[Unity · Build a Character Selection Screen](https://docs.unity3d.com/6000.0/Documentation/Manual/UIE-HowTo-CreateRuntimeUI.html)**

In the Unity 6.0 UI Toolkit tutorial, lay out the screen with UXML, style the list with USS, and bind the character data in C#. Enter Play mode and select two characters to check the displayed details. The Unity repository includes the finished files for comparison.

Tags: `Unity` · `UI Toolkit` · `Character selection`. Source reviewed: 2026-12-03. Further reading: [Completed character selector](https://github.com/Unity-Technologies/ui-toolkit-manual-code-examples/tree/master/create-listview-runtime-ui)

**[Roblox Studio · Save Gold Rush Player Data](https://create.roblox.com/docs/tutorials/use-case-tutorials/data-storage/save-player-data)**

Fork the starter place for this exercise and enable Studio access to API services on that copy. Add server scripts to save and load gold and position using DataStoreService. Collect gold, move, leave and rejoin. Compare the restored result with the completed Gold Rush place.

Tags: `Roblox Studio` · `Save games` · `Server persistence`. Source reviewed: 2026-12-03. Further reading: [Gold Rush starter place](https://www.roblox.com/games/116344152904993/Gold-Rush-save-data-tutorial-Start) · [Gold Rush completed place](https://www.roblox.com/games/114290473705422/Gold-Rush-save-data-tutorial-Complete)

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

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Unity · Happy Harvest 2D Sample](https://unity.com/blog/games/happy-harvest-demo-latest-2d-techniques) | Inspect a working 2D farm scene and see how its lights and shadows change the same artwork throughout the day. | Guides & examples | Scenes / Assets |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Unity · Happy Harvest 2D Sample](https://unity.com/blog/games/happy-harvest-demo-latest-2d-techniques)**

Import the Unity Asset Store project with a compatible URP editor. The listing includes Unity 6000.3.0f1 and 2022.3.29f1. Follow Unity’s scene breakdown to compare sprite lighting, shadows and the day-night cycle. Try changing one light while keeping the underlying sprites in place.

Tags: `Unity` · `URP` · `2D lighting` · `Sprites`. Source reviewed: 2026-12-03. Further reading: [Download Happy Harvest](https://assetstore.unity.com/packages/templates/packs/happy-harvest-2d-sample-project-259218)

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [msdf-bmfont-xml](https://github.com/soimy/msdf-bmfont-xml) | Build a scalable bitmap font atlas for score counters, menus and localized HUD text. | Tools & platforms | Assets |
| [Unity Sprite Editor](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/use-editor) | Slice a sprite sheet into individual frames by grid size, row and column count, or transparent gaps. | Tools & platforms | Assets |
| [Unity Light 2D](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/2d-urp/2d-index/2dlight-properties) | Light selected sprite layers in Unity URP and control how scenery blocks a moving light. | Tools & platforms | Assets / Scenes |
| [Godot GPUParticles2D](https://docs.godotengine.org/en/stable/tutorials/2d/particle_systems_2d.html) | Author a one-shot burst of GPU particles for a pickup, landing or impact in Godot. | Tools & platforms | Assets / Scenes |
| [GridLock](https://github.com/rt030627-rgb/gridlock-) · 2026 | Deterministic pixel-art grid recovery, indexed palette cleanup and editable sprite export. | Tools & platforms | Assets / Testing |
| [PolyPix64](https://github.com/ilyassyaf/polypix64) · 2026 | Asset-first pixel-art studio and manifest-driven sprite, tile and animation-event workflow. | Tools & platforms | Assets / Testing |
| [Rigby2D](https://github.com/jaisurya-dev-art/rigby2d) · 2026 | 2D skeletal animation editor with cross-engine runtimes and optional MCP automation. | Tools & platforms | Assets / Testing |
| [Aseprite MCP (Rust)](https://github.com/asugan/aseprite-mcp-rust) · 2026 | Agent-controlled Aseprite sprite editing, animation inspection and transactional export. | Tools & platforms | Assets / Testing |
| [Animated Primitive 2D](https://github.com/shnotsh/animated-primitive-2d) · 2026 | Godot 4.7 vector shape and keyframe editing addon for lightweight in-engine 2D visual assets. | Tools & platforms | Assets / Scenes |
| [Randabones](https://github.com/kyradais/randabones) · 2026 | Browser-based 2D skeletal animation editor with mesh deformation and an embeddable playback runtime. | Tools & platforms | Assets / Coding |
| [Wored](https://github.com/alwaysrice/game-world-editor) · 2024 | Top-down 2D game level and spritesheet editing for the MonoGame/.NET ecosystem. | Tools & platforms | Scenes / Assets |
| [TileMason](https://github.com/Xeehho/tilemason) · 2026 | Standalone 2D pixel-map authoring source with editable assets, layers, undo, map checks and Godot scene/JSON export. | Tools & platforms | Scenes / Assets / Testing |
| [Godot Aseprite Wizard](https://github.com/viniciusgerevini/godot-aseprite-wizard) · 2020 | Godot editor plugin for importing artist-authored Aseprite animations and sprite resources, preserving authoring timing and tags. | Tools & platforms | Assets / Coding |
| [PixelMaker — Godot Plugin](https://github.com/kbraiden/pixelmaker-godot-plugin) · 2026 | Godot prototype-art workflow combining local conversion and sprite-animation helpers with optional external image generation. | Tools & platforms | Assets / Scenes |
| [AnimationUI (Unity)](https://github.com/DhafinFawwaz/Unity-AnimationUI) · 2022 | Unity game-UI animation sequence component and editor preview with configurable easing, timelines and callbacks. | Tools & platforms | Assets / Scenes / Coding |
| [Blobsmith Autotile Wirer](https://github.com/leobaray/blobsmith-autotile-wirer) · 2026 | Godot editor utility for converting artist-authored 47-blob or 16-tile sheets into wired TileSet terrain resources with optional game collisions. | Tools & platforms | Assets / Scenes / Testing |
| [PixelLab AI Agent Toolkit](https://www.pixellab.ai/mcp) | Generates pixel characters, animation, and seamless tilesets through API and MCP tools. | Tools & platforms | Assets / Scenes |
| [Cavern](https://github.com/challacade/cavern) · 2026 | Complete 2D adventure game in Lua and LÖVE2D with browser playability (149 GitHub stars; MIT code license). | Tools & platforms | Coding / Assets / Runtime AI / Shipping |
| [Dungeon Crawl Stone Soup](https://github.com/crawl/crawl) · 2026 | Flagship open-source tactical roguelike dungeon crawler playable online via browser/SSH or desktop (C++, GPLv2+). | Tools & platforms | Coding / Runtime AI / Shipping |
| [A Dark Room](https://github.com/doublespeakgames/adarkroom) · 2026 | Iconic minimalist browser text adventure and incremental RPG (8.5k GitHub stars, MPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [The Powder Toy](https://github.com/The-Powder-Toy/The-Powder-Toy) · 2026 | Flagship C++/SDL falling-sand physics sandbox simulating air pressure, velocity, heat, and chemistry with a Lua API (5.5k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Bitburner](https://github.com/bitburner-official/bitburner-src) · 2026 | Cyberpunk programming-based incremental RPG built in TypeScript where players automate hacks and corporate empires (1.7k GitHub stars, Apache-2.0 w/ Commons Clause). | Tools & platforms | Coding / Runtime AI / Shipping |
| [TripleA](https://github.com/triplea-game/triplea) · 2026 | Open-source Java turn-based grand strategy and board game engine with live multiplayer lobby and AI (1.6k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [C-Dogs SDL](https://github.com/cxong/cdogs-sdl) · 2026 | Classic overhead run-and-gun action game with 4-player co-op, deathmatch, and 100+ custom campaigns (1.1k GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [FreeCol](https://github.com/FreeCol/freecol) · 2026 | Open-source turn-based colonization strategy game written in Java with weekly releases and multiplayer (736 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Stendhal](https://github.com/arianne/stendhal) · 2026 | Open-source multiplayer online adventure RPG (MORPG) playable in browser, Android, and desktop Java (713 GitHub stars, GPL-2.0+). | Tools & platforms | Coding / Runtime AI / World models / Shipping |
| [LinCity-NG](https://github.com/lincity-ng/lincity-ng) · 2026 | Open-source city simulation game featuring sustainable economy or spaceship evacuation win paths (661 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Hedgewars](https://github.com/hedgewars/hw) · 2026 | Turn-based artillery strategy comedy game featuring destructible terrain and online multiplayer (579 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [OpenClonk](https://github.com/openclonk/openclonk) · 2026 | Free multiplayer 2D action, mining, and physics-sandbox game where players control agile humanoids (415 GitHub stars, ISC). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Wyrmsun](https://github.com/andrettin/wyrmsun) · 2026 | Deep open-source strategy game blending history, mythology, and fiction with hero traits, dynasties, and modding (338 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Pingus](https://github.com/PIngus/pingus) · 2026 | Free open-source C++23 / SDL3 puzzle-platformer featuring penguin rescue mechanics (221 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Enigma](https://github.com/enigma-game/enigma) · 2026 | Physics-marble puzzle game inspired by Oxyd with over 1,000 original handcrafted levels (173 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Frozen Bubble (Android)](https://github.com/videogameboy76/frozenbubbleandroid) · 2026 | Official Google Play & Amazon Appstore open-source Android edition of Frozen Bubble (124 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [FreeOrion](https://github.com/freeorion/freeorion) · 2026 | Free open-source turn-based 4X space empire and galactic conquest strategy game (GPLv2 / CC-BY-SA-3.0). | Tools & platforms | Coding / Runtime AI / World models / Shipping |
| [HyperRogue](https://github.com/zenorogue/hyperrogue) · 2026 | Award-acclaimed SDL roguelike set in a breathtaking non-Euclidean hyperbolic geometry world (GPL-2.0). | Tools & platforms | Coding / Runtime AI / World models / Shipping |
| [Pixel Dungeon](https://github.com/watabou/pixel-dungeon) · 2026 | Classic open-source Java/LibGDX pixel-art roguelike dungeon crawler by Watabou (4k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [StepMania](https://github.com/stepmania/stepmania) · 2026 | Advanced cross-platform dance and rhythm game for home and arcade use (2.1k GitHub stars, MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Athena Crisis](https://github.com/nkzw-tech/athena-crisis) · 2026 | Modern-retro TypeScript turn-based tactical strategy game released as open core (2k GitHub stars, MIT code). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Freeciv](https://github.com/freeciv/freeciv) · 2026 | Long-running free and open-source empire-building turn-based strategy game (1.6k GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Cataclysm: Bright Nights](https://github.com/cataclysmbn/Cataclysm-BN) · 2026 | Sci-fi post-apocalyptic turn-based roguelike survival fork with curated mod registry (1,337 GitHub stars, CC-BY-SA-3.0). | Tools & platforms | Coding / Runtime AI / World models |
| [OpenHV](https://github.com/OpenHV/OpenHV) · 2026 | Open-source pixel-art science-fiction RTS built on the OpenRA engine (1.1k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Performous](https://github.com/performous/performous) · 2026 | Open-source karaoke, band, and dancing rhythm game supporting multiple chart formats (651 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Dust Racing 2D](https://github.com/juzzlin/DustRacing2D) · 2026 | Cross-platform top-down tile-based racing game in Qt6/C++/OpenGL with built-in track editor (344 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [ITGmania](https://github.com/itgmania/itgmania) · 2026 | Community-driven fork of StepMania 5.1 optimized for arcade and home dance games (324 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Blobby Volley 2](https://github.com/danielknobe/blobbyvolley2) · 2026 | Official open-source continuation of the classic arcade volleyball game with networked multiplayer (215 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Astro Loop](https://github.com/PubDeer/astro-loop) · 2026 | Offline, ad-free open-source roguelike space shooter for Android distributed on F-Droid (171 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Simutrans](https://github.com/simutrans/simutrans) · 2026 | Cross-platform open-source transportation and logistics simulator available on Steam and desktop (110 GitHub stars, Artistic-1.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Dead Ascend](https://github.com/larpon/DeadAscend) · 2026 | Hand-drawn 2D point-and-click zombie escape-room puzzle adventure in Qt/QML and JS (69 GitHub stars, MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [OpenSoldat (Soldat 1.8 Remastered)](https://github.com/soldat/soldat) · 2026 | Classic 2D side-view multiplayer action shooter open-sourced by its original creator (MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [LBreakoutHD](https://github.com/midzer/lbreakouthd) · 2026 | Scalable 16:9 breakout arcade game ported to the browser via WebAssembly (GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [SnappyFrog](https://github.com/pierotofy/snappyfrog) · 2026 | Cross-platform Java/LibGDX 8-bit arcade game ported to desktop, Android, iOS, and TV devices (Apache-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [2048](https://github.com/gabrielecirulli/2048) · 2026 | Iconic browser sliding-tile puzzle game created by Gabriele Cirulli (13.5k GitHub stars, MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Hextris](https://github.com/Hextris/hextris) · 2026 | Fast-paced hexagonal HTML5 browser puzzle game (2.5k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [UltraStar Deluxe](https://github.com/UltraStar-Deluxe/USDX) · 2026 | Free open-source cross-platform karaoke singing game for up to six players (1.3k GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [WarMUX](https://github.com/yeKcim/warmux) · 2026 | Classic open-source 2D turn-based artillery game starring free-software mascots (154 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Kobo Deluxe](https://github.com/olofson/kobodeluxe) · 2026 | Enhanced cross-platform SDL/OpenGL port of classic scrolling arcade shooter XKobo (22 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Rocks'n'Diamonds](https://github.com/ArtsoftEntertainment/rocksndiamonds) · 2026 | Active cross-platform arcade/puzzle tile game supporting classic BD level engines and Emscripten web builds (GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Tales of Maj'Eyal (T-Engine4)](https://github.com/pakoito/ToME---t-engine4) · 2026 | Open-source Lua/C roguelike RPG engine and acclaimed tactical fantasy game (13 GitHub stars mirror, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Chromium B.S.U. (Web/WASM)](https://github.com/midzer/chromium-bsu) · 2026 | Fast-paced arcade top-scrolling space shooter ported to WebAssembly (4 GitHub stars, Artistic-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Lichess (lila)](https://github.com/lichess-org/lila) · 2026 | Free, ad-free open-source online chess platform and playable web game (19.2k GitHub stars, AGPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [BrowserQuest](https://github.com/mozilla/browserquest) · 2026 | Mozilla's classic HTML5/JavaScript multiplayer action RPG experiment (9.4k GitHub stars, MPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Sandspiel](https://github.com/maxbittker/sandspiel) · 2026 | Creative cellular automata falling-sand physics game built with Rust/WASM and WebGL (3.2k GitHub stars, MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Cytopia](https://github.com/CytopiaTeam/Cytopia) · 2026 | Retro pixel-art isometric city-building game written in C++ and SDL2 (2.2k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [/tg/station (Space Station 13)](https://github.com/tgstation/tgstation) · 2026 | Long-running open-source multiplayer sci-fi roleplay simulation branch of Space Station 13 (1.9k GitHub stars, AGPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Open Surge](https://github.com/alemart/opensurge) · 2026 | Retro 2D platformer game featuring Surge the Rabbit with built-in SurgeScript modding (482 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Antimatter Dimensions](https://github.com/IvarK/AntimatterDimensionsSourceCode) · 2026 | Widely acclaimed browser incremental/idle game with multi-layered prestige mechanics (426 GitHub stars, MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Curse of War](https://github.com/a-nikolaev/curseofwar) · 2026 | Fast-paced real-time strategy game playable in terminal (ncurses) and SDL (365 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Chirperjax](https://github.com/SergiusIW/chirperjax) · 2026 | Playable 2D platformer written in Rust and compiled to WebAssembly/WebGL (293 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Trimps](https://github.com/Trimps/Trimps.github.io) · 2026 | Long-running browser idle and incremental RPG with rich strategy and combat loops (288 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Seven Kingdoms: Ancient Adversaries (7kaa)](https://github.com/the3dfxdude/7kaa) · 2026 | Open-sourced classic real-time strategy game blending kingdom management, espionage, and warfare (267 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [React Phaser Three Game](https://github.com/Aristona/react-phaser-three-game) · 2026 | Hybrid browser idle/merger game combining React UI, PhaserJS rendering, and Three.js effects (81 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [The Mana World](https://github.com/themanaworld/tmwa-client-data) · 2026 | Long-running open-source 2D fantasy MMORPG client data and game world (52 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Candy Box 2](https://github.com/candybox2/candybox2.github.io) · 2026 | Iconic ASCII/text-based browser adventure and incremental RPG with hidden secrets (GPL-3.0-or-later). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Mighty Mike (Power Pete)](https://github.com/jorio/mightymike) · 2026 | Modern cross-platform port of Pangea Software's classic top-down action game Mighty Mike (CC-BY-NC-SA-4.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Bos Wars](https://github.com/OS2World/GAME-SDL-STRATEGY-BosWars) · 2026 | Futuristic real-time strategy game featuring a dynamic rate-based economy (GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Pixel Wheels](https://github.com/agateau/pixelwheels) · 2026 | Polished retro top-down arcade racing game for PC and Android/F-Droid (GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Tux Football](https://github.com/P-EO/TuxFootball) · 2026 | Classic 2D SDL arcade soccer game inspired by classic overhead football titles (GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [IsoCity](https://github.com/victorqribeiro/isocity) · 2026 | Clean isometric city-building sandbox game in JavaScript playable directly in the browser (3.3k GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Etterna](https://github.com/etternagame/etterna) · 2026 | Advanced cross-platform community-maintained keyboard rhythm game built on StepMania 5 (664 GitHub stars, MIT). | Tools & platforms | Coding / Assets / Runtime AI / Shipping |
| [Cataclysm: The Last Generation](https://github.com/Cataclysm-TLG/Cataclysm-TLG) · 2026 | Active post-apocalyptic turn-based survival roguelike fork of Cataclysm: DDA (449 GitHub stars, CC-BY-SA-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [FreeRCT](https://github.com/FreeRCT/FreeRCT) · 2026 | Open-source amusement park management and roller coaster simulation game in C++ (261 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Project OutFox](https://github.com/TeamRizu/OutFox) · 2026 | Cross-platform multi-mode rhythm and music simulation game with 17 simulation modes (256 GitHub stars, Apache-2.0). | Tools & platforms | Coding / Assets / Runtime AI / Shipping |
| [Two Hours One Life](https://github.com/twohoursonelife/OneLife) · 2026 | Multiplayer civilization-building survival game where generations collaborate over 2-hour lifespans (87 GitHub stars, Public-Domain). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [DDRogue / PrincessRL / TraumaRL](https://github.com/flend/roguelike) · 2026 | Trio of original open-source roguelike games in a unified GPL-3.0 repository (17 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Clockwork Cat](https://github.com/patrickgh3/clockwork) · 2026 | 2D puzzle platformer that won 2nd place in Ludum Dare 27 (10 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Mignosaurus](https://github.com/citronneur/mignosaurus) · 2026 | Original playable game written in Rust and compiled to WebAssembly (7 GitHub stars, MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Umoria (The Dungeons of Moria)](https://github.com/dungeons-of-moria/umoria) · 2026 | Historic 1983/1988 single-player roguelike dungeon crawler that inspired Angband and Diablo (GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [One Hour One Life](https://github.com/jasonrohrer/OneLife) · 2026 | Jason Rohrer's acclaimed multiplayer survival game of parenting and civilization building (Public-Domain). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Race Into Space](https://github.com/raceintospace/raceintospace) · 2026 | Open-sourced classic space-race strategy game recreating the US–Soviet race to the Moon (GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [My Keyboard is Full of Ants!](https://github.com/jeremycryan/LD56) · 2026 | Ludum Dare 56 1st place overall winner — clever word-typing action game set on a keyboard (MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Numpty Physics](https://github.com/thp/numptyphysics) · 2026 | Box2D crayon-style drawing physics puzzle game with built-in level editor (GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Micropolis](https://github.com/SimHacker/micropolis) · 2026 | Open-sourced release of the original classic city simulation game Micropolis (GPL). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Allostasis Game](https://github.com/sandboxnu/allostasis-game) · 2026 | Open-source survival and systems-balance browser game by SandboxNU (GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Phaser 3 Platform Game](https://github.com/ncpleslie/PlatformGame) · 2026 | Playable browser-based 2D platformer built with Phaser 3 and hosted on GitHub Pages (MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [VVVVVV](https://github.com/TerryCavanagh/VVVVVV) · 2026 | Iconic indie gravity-flipping puzzle platformer by Terry Cavanagh, open-sourced with its full C++/SDL codebase (8.1k GitHub stars, Custom-NC). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Godot Open RPG](https://github.com/gdquest-demos/godot-open-rpg) · 2026 | Complete playable turn-based JRPG built in Godot by GDQuest featuring exploration, party combat, and inventory systems (3,116 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Javascript Racer](https://github.com/jakesgordon/javascript-racer) · 2026 | Classic OutRun-style pseudo-3D arcade racing game in HTML5 Canvas and JavaScript by Jake Gordon (1.2k GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Particle Clicker](https://github.com/particle-clicker/particle-clicker) · 2026 | CERN Webfest 2014 particle-physics incremental browser game teaching detector engineering and discoveries (692 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Godot 2D Builder](https://github.com/gdquest-demos/godot-2d-builder) · 2026 | Playable 2D factory automation and base-building simulation game built in Godot by GDQuest (579 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [HTML5 Asteroids](https://github.com/dmcinnes/HTML5-Asteroids) · 2026 | Pure-JavaScript Canvas arcade space shooter by Doug McInnes featuring crisp vector physics and responsive controls (355 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Aquaria (Open Source Edition)](https://github.com/AquariaOSE/Aquaria) · 2026 | Community-enhanced open-source edition of the IGF Grand Prize-winning underwater exploration action-adventure Aquaria (333 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Classic Pool Game](https://github.com/henshmi/Classic-Pool-Game) · 2026 | HTML5 Canvas 8-ball pool game supporting two-player local matches and AI opponents with realistic cue physics (292 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Valyria Tear](https://github.com/ValyriaTear/ValyriaTear) · 2026 | Classic 2D open-source JRPG inspired by 16-bit SNES greats with tactical ATB combat, original story, and hand-drawn art (258 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [The House Game](https://github.com/arturkot/the-house-game) · 2026 | Browser-based point-and-click puzzle adventure built in HTML5/JavaScript with illustrated rooms and inventory puzzles (218 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Room for Change](https://github.com/antionio/game-off-2013) · 2026 | GitHub Game Off 2013 entry written in Java featuring dungeon-room shifting puzzle-action mechanics (145 GitHub stars, Apache-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [FreeGish](https://github.com/freegish/freegish) · 2026 | Free open-source SDL2 version of the indie physics puzzle platformer Gish featuring squishy-body tar-ball mechanics (93 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [ManaPlus](https://github.com/ManaPlus/ManaPlus) · 2026 | Advanced open-source 2D MMORPG game client supporting Evol Online, The Mana World, and related indie worlds (74 GitHub stars, GPL-2.0+). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Dead Valley](https://github.com/dmcinnes/dead-valley) · 2026 | HTML5 top-down driving action sandbox with drifting physics, ramps, and desert terrain by Doug McInnes (67 GitHub stars, CC-BY-NC-4.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Source of Tales](https://github.com/tales/sourceoftales) · 2026 | 2D open-source fantasy RPG scripted in Lua with handcrafted pixel-art worlds and cooperative exploration (59 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [JSkat](https://github.com/b0n541/jskat) · 2026 | Full-featured open-source implementation of the traditional German trick-taking card game Skat with AI opponents and online play (44 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [LaserKombat](https://github.com/sharkwouter/laserkombat) · 2026 | Laser-and-mirror grid puzzle game where players route colored beams to complete tactical objectives (18 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Znax](https://github.com/joyrider3774/Znax) · 2026 | Arcade rectangle-matching puzzle game in C++ focused on fast chain reactions and high-score play (6 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [StarMines: The Next Generation](https://github.com/jkarjala/starmines-tng) · 2026 | Scala-based space minefield arcade game blending directional thrust physics with hazard clearing (4 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Uncaved (GMTK Game Jam)](https://github.com/rbaltrusch/uncaved-gmtk) · 2026 | Standalone GMTK Game Jam entry built with clean MIT-licensed gameplay source code (0 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [The Secret Chronicles of Dr. M.](https://github.com/Secretchronicles/TSC) · 2026 | Open-source 2D side-scrolling platformer with a built-in scripted level editor and rich community campaigns (stars unverified, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Mewsterpiece](https://github.com/js13kGames/mewsterpiece) · 2026 | Official js13kGames 2025 casual browser game built within the strict 13KB size constraint (stars unverified, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Unknown Horizons (Godot Port)](https://github.com/unknown-horizons/godot-port) · 2026 | Open-source isometric economy, colony-building, and real-time strategy game rewritten in Godot and GDScript (912 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [PyChess](https://github.com/pychess/pychess) · 2026 | Feature-rich cross-platform desktop chess game featuring a built-in engine, FICS online play, puzzles, and variants (824 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Anti-mine](https://github.com/lucasnlm/antimine-android) · 2026 | Modern minimalist Minesweeper-inspired logic puzzle game for Android with clean Material UI and zero ads (816 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [PyChess Variants](https://github.com/pychess/pychess-variants) · 2026 | Online open-source chess variants game server supporting Shogi, Xiangqi, Crazyhouse, Makruk, and dozens of regional boards (316 GitHub stars, AGPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Hypnagonia](https://github.com/db0/hypnagonia) · 2026 | Spire-like roguelite deckbuilder card game set inside recurring nightmares with psychological survival mechanics (114 GitHub stars, AGPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Bounce Back](https://github.com/js13kGames/bounce-back) · 2026 | js13kGames 2019 2nd Place winner: boomerang roguelite action game with procedural dungeons, shops, bosses, and ZzFX audio in 13KB (GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [The Neatness](https://github.com/js13kGames/the-neatness) · 2026 | js13kGames 2022 Top 13 Winner: contemplative line-drawing puzzle adventure using DDA raycasting and flood-fill in 13KB (GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Super Castle Game](https://github.com/js13kGames/super-castle-game) · 2026 | js13kGames 2023 Top 13 Winner: medieval 13th-century castle-building management puzzle with touch and gamepad support (GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Robin of Thirteensley](https://github.com/js13kGames/robin-of-thirteensley) · 2026 | js13kGames 2023 Top 13 Winner: nostalgic vintage cartridge adventure with Canvas 2D, WebGL filters, and AudioWorker sound (ISC). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Erase the Secret](https://github.com/Luke-Parker1/Game-Off-2024) · 2026 | GitHub Game Off 2024 Honorable Mention: fast-paced teleport-dashing secret-agent action game built in Godot GDScript (MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Polygone - Trust Not Found](https://github.com/js13kGames/polygone-trust-not-found) · 2026 | js13kGames 2020 official entry by @Ryuno-Ki exploring trust and network puzzles in under 13KB (GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Hauberk](https://github.com/munificent/hauberk) · 2026 | Web-based ASCII roguelike dungeon crawler written in Dart (2.2k GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [space-shooter.c](https://github.com/tsherif/space-shooter.c) · 2026 | Cross-platform top-down 2D space shooter written in C11 using only platform libraries and WebGL (1.4k GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Tuxemon](https://github.com/Tuxemon/tuxemon) · 2026 | Open-source 2D monster-fighting RPG with 393 monsters, 274 techniques, and Tiled maps (1.2k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [2048 Android](https://github.com/uberspot/2048-android) · 2026 | Popular offline open-source Android puzzle game adaptation (1.1k GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [OpenCiv3](https://github.com/C7-Game/OpenCiv3) · 2026 | Open-source turn-based civilization strategy game built in C# and Godot (710 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [LambdaHack](https://github.com/LambdaHack/LambdaHack) · 2026 | Tactical ASCII roguelike dungeon game written in Haskell playable on desktop and web (660 GitHub stars, BSD-3-Clause). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Project Porcupine](https://github.com/teamporcupine/projectporcupine) · 2026 | Open-source 2D space-station base-building simulation game in C# and Lua (495 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Witch Blast](https://github.com/Cirrus-Minor/witchblast) · 2026 | Fast-paced 2D roguelite dungeon crawler with procedural rooms and spells (229 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Secret Maryo Chronicles](https://github.com/FluXy/SMC) · 2026 | Classic open-source 2D OpenGL platformer with levels, powerups, and an in-game editor (198 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Retrohaunt](https://github.com/DennisBengs/retrohaunt) · 2026 | js13kGames 2019 #3 Overall Winner: time-bending detective puzzle adventure by Dennis Bengs (22 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Dwarfs: There and Back Again](https://github.com/js13kGames/dwarfs-there-and-back-again) · 2026 | js13kGames 2019 #8 Winner: clever browser adventure-strategy game by @mvasilkov (MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [nano-wirebot](https://github.com/js13kGames/nano-wirebot) · 2026 | js13kGames 2019 #9 Winner: compact browser puzzle-action game by @mlambir (ISC). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Packabunchas](https://github.com/MattiaFortunati/packabunchas) · 2026 | js13kGames 2021 #6 Overall Winner: charming space packing puzzle game by Mattia Fortunati (46 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Black Hole Square](https://github.com/Quinten/black-hole-square) · 2026 | js13kGames 2021 #9 Overall Winner: touch-friendly PWA space puzzle game by Quinten Clause (65 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [SHUTTLEDECK](https://github.com/arikwex/space-js13k2021) · 2026 | js13kGames 2021 #11 Overall Winner: deck-building space browser game by Ariel Wexler (7 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [First Contact](https://github.com/mvasilkov/space2021) · 2026 | js13kGames 2021 #12 Overall Winner: narrative space browser game by Mark Vasilkov (12 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [OpenSkyscraper](https://github.com/fabianschuiki/OpenSkyscraper) · 2026 | Open-source C++ tower and skyscraper simulation game (569 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [CHOCH](https://github.com/kostik1337/CHOCH) · 2026 | js13kGames 2020 #3 Winner: CRT/shader stealth crawler navigating server intrusion systems (85 GitHub stars, WTFPL). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Stolen Sword](https://github.com/chiaogu/stolen-sword) · 2026 | js13kGames 2020 #5 Winner: one-finger action platformer playable on desktop and mobile (72 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [The Last Spartan](https://github.com/ferronsays/js13k-TheLastSpartan) · 2026 | js13kGames 2020 #6 Winner: arcade hack-and-slash survival game set in ancient Sparta (83 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [FOURFOLD](https://github.com/rottencandy/js13k2020) · 2026 | js13kGames 2020 #7 Winner: minimalist puzzle platformer with procedural starfield shader and ZzFXM audio (35 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Highway 404](https://github.com/herebefrogs/highway-404) · 2026 | js13kGames 2020 #9 Winner: SpyHunter-style arcade highway racer themed around HTTP status codes (37 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Connection](https://github.com/fedetibaldo/connection-js13kgames2020) · 2026 | js13kGames 2020 #17 Winner: pattern-matching tile puzzle game with arcade mode by Federico Tibaldo (7 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Sojuz 404](https://github.com/markusfisch/Sojuz404) · 2026 | js13kGames 2020 #18 Winner: point-and-click space adventure by Markus Fisch (9 GitHub stars, Unlicense). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Norman the Necromancer](https://github.com/danprince/norman-the-necromancer) · 2026 | js13kGames 2022 #3 Winner: tactical necromancy battler with boss fights in TypeScript (200 GitHub stars, Unlicense). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Infernal Throne](https://github.com/js13kGames/infernal-throne) · 2026 | js13kGames 2022 #8 Winner: polished mini Metroidvania action platformer with gamepad support (MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [The Raising Fighting Spirits](https://github.com/IgorFIE/theraisingfightingspirits) · 2026 | js13kGames 2022 #12 Winner: strategy card battler against the Grim Reaper (17 GitHub stars, ISC). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Merlin vs Alfonso](https://github.com/js13kGames/merlin-vs-alfonso) · 2026 | js13kGames 2023 #2 Winner: isometric chess-inspired medieval puzzle strategy game (MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Tiny Yurts](https://github.com/burntcustard/tiny-yurts) · 2026 | js13kGames 2023 #4 Winner: SVG path-building strategy game inspired by Mini Motorways (62 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Cockatrice](https://github.com/Cockatrice/Cockatrice) · 2026 | Cross-platform open-source virtual tabletop for playing multiplayer collectible card games online and offline. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [KeeperRL](https://github.com/miki151/keeperrl) · 2026 | Original dungeon-building roguelike RPG blending base management, minion control, and turn-based adventuring. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Techmino](https://github.com/26F-Studio/Techmino) · 2026 | Original feature-rich falling-block puzzle game with customizable rotation systems, modes, and polished visuals. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [beatoraja](https://github.com/exch-bms2/beatoraja) · 2026 | Cross-platform open-source BMS/bmson rhythm game built with Java and libGDX. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Kandria](https://github.com/Shirakumo/kandria) · 2026 | Original post-apocalyptic 2D action RPG built in Common Lisp and released commercially on Steam. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [PySolFC](https://github.com/PySolFC/PySolFC) · 2026 | Comprehensive open-source collection of over 1,000 solitaire and patience card games. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Swarm Simulator](https://github.com/swarmsim/swarm) · 2026 | Original browser-based incremental strategy game about breeding a massive insect swarm across cosmic scales. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Massive Decks](https://github.com/Lattyware/massivedecks) · 2026 | Open-source online comedy party card game playable across PC, mobile, and Chromecast browsers. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [IVAN (Iter Vehemens ad Necem)](https://github.com/Attnam/ivan) · 2026 | Graphical roguelike RPG renowned for deep bodypart simulation, material physics, and dark humor. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [The Evolution of Trust](https://github.com/ncase/trust) · 2026 | Award-winning interactive game theory experience exploring cooperation, betrayal, and trust through playable iterated Prisoner's Dilemma rounds. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Duelyst (Open Source)](https://github.com/open-duelyst/duelyst) · 2026 | Open-sourced tactical digital collectible card game combining grid-based turn-based squad combat with deep deckbuilding. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Friday Night Funkin'](https://github.com/FunkinCrew/Funkin) · 2026 | Breakout original rhythm game originating from Ludum Dare 47 featuring expressive hand-drawn animation, weekly musical battles, and deep modding. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [We Become What We Behold](https://github.com/ncase/wbwwb) · 2026 | Short satirical browser game about news cycles, viral outrage, and social feedback loops captured through a live camera lens. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Parable of the Polygons](https://github.com/ncase/polygons) · 2026 | Interactive playable exploration of how small individual biases can produce large-scale emergent segregation patterns. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Tanks of Freedom](https://github.com/w84death/Tanks-of-Freedom) · 2026 | Indie isometric pixel-art turn-based strategy game featuring handcrafted 32-color sprites, campaign maps, and a built-in map editor. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Nothing To Hide](https://github.com/ncase/nothing-to-hide) · 2026 | Public-domain stealth prototype and narrative game exploring surveillance where players manipulate line-of-sight cameras to progress. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Unitystation](https://github.com/unitystation/unitystation) · 2026 | Community-driven standalone multiplayer sci-fi station roleplay game rebuilding classic Space Station 13 gameplay in Unity. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Starship Olympics](https://github.com/notapixelstudio/starship-olympics) · 2026 | Fast-paced 1–4 player local party game where starships compete across 20+ top-down arena minigames with one-button controls. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Baystation 12](https://github.com/Baystation12/Baystation12) · 2026 | Long-running heavy-roleplay sci-fi spaceship simulation branch featuring deep medical, engineering, and atmospheric systems. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Goonstation](https://github.com/goonstation/goonstation) · 2026 | Comedy-forward multiplayer space station sandbox known for elaborate chemistry, arcade secrets, and chaotic emergent gameplay. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Synergism](https://github.com/Pseudo-Corp/SynergismOfficial) · 2026 | Deep, multi-layered incremental and idle game featuring compounding prestige systems, challenges, and mathematical progression. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Gish (Open Source)](https://github.com/blinry/gish) · 2026 | Award-winning physics platformer starring a squishy ball of tar, originally created by Cryptic Sea and Edmund McMillen. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [ROTA: Bend Gravity](https://github.com/HarmonyHoney/ROTA) · 2026 | Gravity-bending block puzzle platformer released across Steam, itch.io, Flatpak, Android, and Web. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Coming Out Simulator 2014](https://github.com/ncase/coming-out-simulator-2014) · 2026 | Semi-autobiographical narrative conversation game where every dialogue choice is remembered and reshapes the story. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Worlds Upon The Wind](https://github.com/max99x/wutw-public) · 2026 | Commercial peaceful roguelite deckbuilder featuring classical Japanese art, released into the public domain under CC0-1.0. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Abuse (1996 SDL2 Port)](https://github.com/antrad/Abuse_1996) · 2026 | Classic 1996 side-scrolling run-and-gun action game by Crack dot Com with mouse-aimed shooting, ported to SDL2 and OpenGL. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [0h n0](https://github.com/Q42/0hn0) · 2026 | Clean, minimalist browser logic puzzle game by Q42 where numbered blue dots must see exact lines of matching tiles. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Minilens](https://github.com/KOBUGE-Games/minilens) · 2026 | Charming puzzle platformer starring a cleaning robot restoring post-apocalyptic Earth by destroying radioactive barrels and collecting flora. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [A/B Street](https://github.com/a-b-street/abstreet) · 2026 | Urban planning and traffic simulation game built on real OpenStreetMap city data where players redesign streets for bikes, transit, and pedestrians. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Robocode](https://github.com/robo-code/robocode) · 2026 | Classic programming battle game where players code autonomous robot tanks in Java or Kotlin to fight in real-time arenas. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Wolfcha](https://github.com/oil-oil/wolfcha) · 2026 | AI-native Werewolf social deduction game where one human player joins an 8-12 seat table of LLM-driven personalities with bluffing and memory. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Habitat](https://github.com/Museum-of-Art-and-Digital-Entertainment/habitat) · 2026 | Historic 1986 Lucasfilm Games graphical MMORPG for the Commodore 64 and QuantumLink, preserved and restored as open source. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [orb.farm](https://github.com/MaxBittker/orb.farm) · 2026 | Browser-based sealed aquatic ecosystem simulation game where players balance sand, water, algae, plants, daphnia, bacteria, and goldfish. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Mr. Rescue](https://github.com/SimonLarsen/mrrescue) · 2026 | Arcade-style 2D firefighting action game where players rush into burning buildings to rescue trapped civilians and douse flames. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Cortex Command Community Project](https://github.com/cortex-command-community/Cortex-Command-Community-Project) · 2026 | Community-maintained unified release of the physics-driven 2D sci-fi tactical shooter and destructible-terrain sandbox Cortex Command. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Robocode Tank Royale](https://github.com/robocode-dev/tank-royale) · 2026 | Next-generation multi-language successor to Robocode where bots written in Java, Python, C#, or other languages battle in real-time arenas. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Emberwind](https://github.com/operasoftware/Emberwind) · 2026 | Official HTML5/Canvas browser port of TimeTrap AB's fantasy indie platformer Emberwind. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Anuto](https://github.com/mjaun/android-anuto) · 2026 | Hand-drawn open-source tower defense game for Android featuring deep upgrade trees, targeting strategies, and wave-rush bonuses. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Galaxy of Drones](https://github.com/galaxyofdrones/galaxyofdrones) · 2026 | Open-source multiplayer browser space strategy game combining planet resource management, trading, and fleet warfare. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Classic Blades of Exile](https://github.com/calref/cboe) · 2026 | Community-maintained open-source release of Spiderweb Software's classic 1997 turn-based fantasy RPG and scenario editor. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Open Realm of Stars](https://github.com/tuomount/Open-Realms-of-Stars) · 2026 | Turn-based 4X space strategy game featuring starship design, planetary colonization, diplomacy, and tactical fleet combat. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [ArchaicQuest II](https://github.com/ArchaicQuest/ArchaicQuest-II) · 2026 | Browser-playable multiplayer text-based RPG/MUD built with C#/.NET and Angular featuring quests, combat, crafting, and world-building. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Glider PRO](https://github.com/softdorothy/GliderPRO) · 2026 | Classic side-scrolling paper-airplane arcade game by John Calhoun where players ride air vents through multi-room houses while dodging hazards. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Cendric](https://github.com/tizian/Cendric2) · 2026 | 2D RPG-platformer combining spell-crafting platforming levels, branching NPC quests, inventory management, and boss fights. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [The Wisdom and/or Madness of the Crowds](https://github.com/ncase/crowds) · 2026 | Interactive browser game and network-science simulation by Nicky Case exploring contagion, peer pressure, and collective behavior. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [DungeonRush](https://github.com/rapiz1/DungeonRush) · 2026 | Fast-paced snake-inspired dungeon crawler arcade game written in C and SDL2 with local multiplayer and pixel-art heroes. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [TetraForce](https://github.com/loudsmilestudios/TetraForce) · 2026 | 2D multiplayer action-adventure RPG built in Godot and GDScript with dungeon exploration, co-op combat, and pixel-art towns. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Koi Farm](https://github.com/jobtalle/Koi) · 2026 | Relaxing procedural koi breeding and pond simulation game written in JavaScript with organic swimming animation and genetics. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [2D Platformer Hunter](https://github.com/ta-david-yu/2D-Platformer-Hunter) · 2026 | C++ 2D exploration and combat platformer inspired by classic action-platformers with responsive movement and level progression. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Godot 2D Space Game](https://github.com/gdquest-demos/godot-2d-space-game) · 2026 | Complete 2D space exploration, mining, and ship-upgrade game built in Godot featuring procedural star systems and physics flight. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Brain/Out](https://github.com/desertkun/brainout) · 2026 | Free-to-play 2D multiplayer military shooter on Steam with dynamic weapon loadouts, destructible cover, and competitive game modes. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Destination Sol](https://github.com/MovingBlocks/DestinationSol) · 2026 | Fast-paced 2D arcade space shooter and planetary exploration game built in Java with libGDX, featuring ship customization and faction wars. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Liberation Circuit](https://github.com/linleyh/liberation-circuit) · 2026 | Real-time strategy and programming game by Linley Henzell where players design combat units and write custom AI scripts inside a live battle. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Lexica](https://github.com/lexica/lexica) · 2026 | Polished open-source Android word puzzle game distributed on F-Droid and Google Play with multiple dictionaries and timed grid challenges. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [M.A.R.S. - a ridiculous shooter](https://github.com/thelaui/M.A.R.S.) · 2026 | Fast-paced 2D physics space shooter featuring vibrant particle effects, gravity anomalies, and local multiplayer dogfights. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Andor's Trail](https://github.com/AndorsTrailRelease/andors-trail) · 2026 | Quest-driven single-player fantasy roguelike dungeon-crawler RPG for Android with deep exploration, dialogue, and turn-based combat. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Principia](https://github.com/Bithack/principia) · 2026 | Physics-based sandbox building game with electronic circuitry, mechanics, robots, puzzles, and Lua scripting across desktop and Android. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Lix](https://github.com/SimonN/LixD) · 2026 | Multiplayer puzzle game inspired by Lemmings featuring over 700 singleplayer levels, an integrated level editor, and 2–8 player online matches. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Cataclysm (original)](https://github.com/Whales/Cataclysm) · 2026 | Original post-apocalyptic survival roguelike by Whales set in monster-overrun New England, the historic progenitor of Cataclysm: Dark Days Ahead. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Bastet](https://github.com/fph/bastet) · 2026 | Adversarial falling-block puzzle game written in C++ that algorithmically selects the worst possible next piece for the player. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Open Hexagon](https://github.com/vittorioromeo/SSVOpenHexagon) · 2026 | High-speed arcade reflex and pattern-dodging game on Steam with Lua-scriptable levels, endorsed by the creator of Super Hexagon. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Wagic, the Homebrew](https://github.com/WagicProject/wagic) · 2026 | Cross-platform C++ customizable card game and AI opponent supporting Android, iOS, PSP, Windows, macOS, and Linux. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Remixed Dungeon](https://github.com/NYRDS/remixed-dungeon) · 2026 | Expanded open-source roguelike RPG forked from Pixel Dungeon adding new hero classes, multi-floor dungeons, boss encounters, and deep modding. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Alien Invasion](https://github.com/cykod/AlienInvasion) · 2026 | Classic HTML5 Canvas vertical space shooter built for desktop and mobile browsers with touch controls, enemy wave scripts, and dual MIT/GPL licensing. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Open Flood](https://github.com/GunshipPenguin/open_flood) · 2026 | Clean, ad-free open-source Android color-flooding puzzle game with customizable board sizes, colorblind-friendly palettes, and move limits. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Legend of Lua](https://github.com/challacade/legend-of-lua) · 2026 | Open-source LÖVE2D action-adventure game with browser playability via love.js. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [DynaDungeons](https://github.com/akien-mga/dynadungeons) · 2026 | Multiplayer top-down arena action game built with Godot Engine featuring destructible dungeons and bombs. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Towns](https://github.com/supermalparit/Towns) · 2026 | Classic indie city-builder and dungeon-crawling RPG originally released on Steam. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Dolphin Island 2](https://github.com/janmarcano/Dolphin-Island-2) · 2026 | Retro pixel-art 2D platformer created in Godot Engine by Jan Marcano and James T. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Frozen Bubble](https://github.com/kthakore/frozen-bubble) · 2026 | Classic Linux arcade bubble-shooter puzzle game featuring animated penguins and multiplayer modes. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Bintris](https://github.com/Lallassu/bintris) · 2026 | Fast-paced falling-block binary math puzzle game written in Go with OpenGL and OpenAL. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Madness Interactive Reloaded](https://github.com/studio-minus/madness-interactive-reloaded) · 2026 | Highly moddable 2D physics-driven action shooter written in C#. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [1255 Burgomaster](https://github.com/Areso/1255-burgomaster) · 2026 | Medieval idle city-builder and resource-management browser game. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Ending](https://github.com/st33d/Ending) · 2026 | Minimalist turn-based roguelike puzzle game about movement and death by Aaron Steed. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Mountaincore](https://github.com/rossturner/mountaincore) · 2026 | Free-to-play Steam dwarf colony simulation game built in Java with LibGDX. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [SDL Sopwith](https://github.com/fragglet/sdl-sopwith) · 2026 | Modern SDL port of the classic 1984 biplane side-scrolling action shooter Sopwith. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Shadow of the Wyrm](https://github.com/prolog/shadow-of-the-wyrm) · 2026 | Traditional roguelike RPG written in C++ and Lua in the spirit of ADOM and Omega. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [l'Abbaye des Morts](https://github.com/nevat/abbayedesmorts-gpl) · 2026 | Retro 8-bit-style gothic platformer originally by Locomalito, ported to C and SDL2. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Mr. Snuggles Dungeon Adventure](https://github.com/unklnik/mr_snuggles_dungeon_adventure) · 2026 | Action roguelite game built in Go and Raylib, released commercially on Steam. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Planet Blupi](https://github.com/blupi-games/planetblupi) · 2026 | Classic isometric strategy and adventure game originally created by Epsitec SA in 1997. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Steam Sky](https://github.com/thindil/steamsky) · 2026 | Steampunk sky-ship roguelike where players command a flying vessel across floating islands. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [TECHMANIA](https://github.com/techmania-team/techmania) · 2026 | Open-source Unity rhythm game playable with mouse/keyboard or touchscreen, including a built-in pattern editor. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [City of the Damned](https://github.com/gwathlobal/CotD) · 2026 | Traditional turn-based roguelike about angels and demons warring across a human city, written in Common Lisp. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Bitty Knight](https://github.com/unklnik/bitty_knight) · 2026 | Free-to-play Steam action game created with Go and Raylib. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Half-Earth Socialism](https://github.com/frnsys/half_earth) · 2026 | Ecological planning and climate-strategy simulation game. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [.Forty-Five](https://github.com/blueUserRed/forty-five) · 2026 | Wild West roguelite deckbuilding card game featuring revolver-chamber rotation mechanics and Steam release. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Curvytron](https://github.com/Curvytron/curvytron) · 2026 | Multiplayer browser curve-arena game inspired by light-cycle trails with local and online play. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Death and Taxes](https://github.com/oakwarrior/DeathAndTaxes) · 2026 | Narrative choice-driven desk job game released commercially on Steam by Placeholder Gameworks. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Stealth Roguelike (kiedtl)](https://github.com/kiedtl/roguelike) · 2026 | Terminal-based stealth roguelike built with termbox and focused on tactical line-of-sight play. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Gooboo](https://github.com/Tendsty/gooboo) · 2026 | Multi-feature browser idle and incremental game spanning mining, village building, hordes, and farming. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Shmup (Phaser)](https://github.com/Chmood/shmup) · 2026 | RPG roguelike retro shoot-'em-up with procedural terrain and rich enemy bullet patterns. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Bitfighter](https://github.com/bitfighter/bitfighter) · 2026 | Long-running team-based outer-space multiplayer arcade shooter with LuaJIT level scripting. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Stuntcat](https://github.com/pygame/stuntcat) · 2026 | First official Pygame 2 community game featuring acrobatic cat stunts and tightrope balancing. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Children of Ur](https://github.com/ChildrenOfUr/coUclient) · 2026 | Community open-source Dart/JS MMORPG client continuing the hand-drawn Glitch world. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [CivClicker](https://github.com/deathraygames/civ-clicker) · 2026 | Classic browser incremental civilization-builder managing population, resources, and conquest. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Azimuth](https://github.com/mdsteele/azimuth) · 2026 | Polished vector-graphics Metroidvania adventure with interconnected caverns and upgrades. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Enchanted Fortress](https://github.com/subchannel13/EnchantedFortress) · 2026 | Open-source Android strategy and defense game distributed on F-Droid. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Maelstrom](https://github.com/libsdl-org/Maelstrom) · 2026 | Classic arcade asteroid shooter modernized with SDL2/SDL3 by Sam Lantinga and released free on Steam. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Shark Game](https://github.com/Cirrial/SharkGame) · 2026 | Classic browser idle incremental game exploring marine ecosystems, resources, and worlds. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Epicinium](https://github.com/abunchofhacks/Epicinium) · 2026 | Simultaneous-turn strategy game where nature is a finite resource, released free on Steam. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Savage Wheels](https://github.com/kenamick/savagewheels) · 2026 | Retro 2D demolition-derby car-crashing arcade game with campaign and hotseat modes. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Ardentryst](https://github.com/ardentryst/ardentryst) · 2026 | Story-driven 2D action RPG platformer created in Python and Pygame by Elle Trudgett. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Li-Ri](https://github.com/petitlapin/Li-Ri) · 2026 | Family-friendly arcade game where you steer a toy wooden train collecting wagons across levels. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Hurrican](https://github.com/NebuPookins/hurrican) · 2026 | Freeware run-and-gun jump-and-shoot platformer across nine action-packed levels. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Deer Portal](https://github.com/deerportal/deerportal) · 2026 | Hybrid board-and-card strategy game driven by four classical elements and the Deer God. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Argentum Online Web](https://github.com/dcatanzaro/argentumonlineweb-servidor) · 2026 | Web server for Argentum Online, one of the earliest open-source 2D fantasy MMORPGs. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Liquid War 5](https://github.com/ufoot/liquidwar5) · 2026 | Unique multiplayer wargame where you command an army of liquid particles to engulf rivals. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Isleward](https://github.com/hayate891/isleward) · 2026 | Moddable open-source multiplayer roguelike MMO playable directly in the browser. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Me and My Shadow](https://github.com/acmepjz/meandmyshadow) · 2026 | Puzzle platformer where you record moves for a shadow double to cooperate on switches. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Zanthor](https://github.com/pygame/zanthor) · 2026 | PyWeek action game where you pilot a steam-powered evil robot castle across medieval lands. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [PlanetCon](https://github.com/dftec-es/planetcon) · 2026 | Turn-based planetary conquest strategy game designed for Android. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Peg-E](https://github.com/gottcode/peg-e) · 2026 | Clean cross-platform Qt peg-solitaire puzzle game with arbitrary board generation. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Spectral Horn](https://github.com/js13kGames/spectral-horn) · 2026 | Analytical 2D raytraced optics puzzle game simulating Snell's law, Cauchy dispersion, total internal reflection, and additive color mixing across 17 levels. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Catculus](https://github.com/anttihaavikko/catculus) · 2025 | Math-inspired feline puzzle game ranking #6 overall at js13kGames 2025. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Bevy Jam 5 Bullet Heaven](https://github.com/robertdodd/bevy_jam_5) · 2024 | Reverse bullet-hell game in Rust and Bevy where you survive escalating attack cycles on a cyclical planet with level-up upgrades. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [GGJ2026 (Cynichill)](https://github.com/Cynichill/GGJ2026) · 2026 | Original Global Game Jam 2026 standalone game project released under the MIT License. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [The Stopbuck (GMTK 2025)](https://github.com/elliotfontaine/gmtk-2025-submission) · 2025 | Original game jam submission created for GMTK Game Jam 2025 ('Loop' theme). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [LD57-Game (HugoEnzo)](https://github.com/HugoEnzo/LD57-Game) · 2025 | MIT-licensed standalone game built for Ludum Dare 57. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Algorithm Tower](https://github.com/Obidoe/GameOff2025) · 2025 | GPL-3.0 Python game built with pygame-ce for GitHub Game Off 2025. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Godot Wild Jam 26: Bloodbath (leovct/games)](https://github.com/leovct/games) · 2024 | MIT-licensed Godot game collection featuring Godot Wild Jam 26 entry Bloodbath alongside playable arcade prototypes. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Quiet Grid](https://github.com/lendl/quiet-grid) · 2026 | Offline-first, zero-ad logic and word puzzle suite in Kotlin Compose Multiplatform (Android/iOS/iPadOS) with 20+ classic and spatial puzzles. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Solaris](https://github.com/solaris-games/solaris) · 2024 | Slow-burning multiplayer space strategy game of conquest, diplomacy, alliances, and subterfuge (Steam & web). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Fields of Everplast](https://github.com/WraithWinterly/Fields-of-Everplast) · 2022 | Original Godot 2D speedrun platformer prototype for the Steam indie game Everplast. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Rider From Outer Space](https://github.com/juan-burtet/RiderFromOuterSpace) · 2024 | Run-and-gun action game built with Godot Engine under GPL-3.0. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Tiny Crate](https://github.com/HarmonyHoney/tiny_crate) | Crate-chucking precision puzzle platformer built with Godot 3.6 (Unlicense). | Tools & platforms | Coding / Assets / Scenes / Runtime AI / Shipping |
| [SNKRX](https://github.com/a327ex/SNKRX) · 2026 | Acclaimed arcade shooter roguelite in Lua/LÖVE2D where you steer a snake of auto-attacking heroes (2,024 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Angband](https://github.com/angband/angband) · 2026 | Historic open-source single-player roguelike dungeon explorer written in C (1.6k GitHub stars, v4.2.6). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Zemeroth](https://github.com/ozkriff/zemeroth) · 2026 | Minimalistic 2D turn-based hex tactical game written in Rust (1.5k GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Evolve Idle](https://github.com/pmotschmann/Evolve) · 2026 | Deep civilization-evolution incremental and idle browser game spanning biology to galactic empires (1.3k GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Suroi](https://github.com/HasangerGames/suroi) · 2026 | Open-source browser 2D battle royale game built with TypeScript, PixiJS, and uWebSockets (525 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Roboden](https://github.com/quasilyte/roboden-game) · 2026 | Polished indirect-control real-time strategy game about robot colonies written in Go with Ebitengine (487 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Endgame: Singularity](https://github.com/singularity/singularity) · 2026 | Classic open-source Python strategy simulation where you play a newly created AI trying to survive, grow, and learn (422 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Space Company](https://github.com/sparticle999/SpaceCompany) · 2026 | Sci-fi incremental space-mining and resource-management browser game progressing from basic mining to Dyson spheres. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Burning Knight](https://github.com/egordorichev/BurningKnight) · 2026 | Top-down action roguelike about goblins, lanterns, and magic written in C# (343 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [AAAAXY](https://github.com/divVerent/aaaaxy) · 2026 | Nonlinear 2D puzzle platformer set in non-Euclidean impossible spaces, built in Go (309 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [X-Moto](https://github.com/xmoto/xmoto) · 2026 | Challenging 2D physics-based motocross platformer with replays and world-record leaderboards (167 GitHub stars). | Tools & platforms | Coding / Runtime AI / Shipping |
| [A Key(s) Path](https://github.com/geegaz/A-Key-s-Path) · 2026 | Short puzzle-platformer that won GMTK Game Jam 2020 under the theme 'Out of Control'. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Canabalt (HaxeFlixel)](https://github.com/ninjamuffin99/canabalt-hf) · 2026 | HaxeFlixel port of Adam Saltsman's pioneering one-button endless rooftop runner, faithfully recreating its original AS3 gameplay. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Word War vi](https://github.com/smcameron/wordwarvi) · 2026 | Retro side-scrolling shoot-'em-up themed around a tongue-in-cheek battle between vi and emacs (107 GitHub stars, license_to_verify). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [osu!](https://github.com/ppy/osu) · 2026 | Flagship open-source rhythm game client (osu!lazer) written in C# with custom audio, skinning, and beatmap systems (19.7k GitHub stars). | Tools & platforms | Coding / Assets / Runtime AI / Shipping |
| [GearHead Caramel](https://github.com/jwvhewitt/gearhead-caramel) | GearHead Caramel open-source game (Apache-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [OpenNotrium](https://github.com/verhoevenv/OpenNotrium) | OpenNotrium open-source game (GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Last Colony](https://github.com/adityaravishankar/last-colony) | Last Colony open-source game (GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Scenario](https://www.scenario.com/) | Builds consistent game art pipelines with custom style models and batch generation. | Tools & platforms | Assets / Scenes |
| [Pixelorama](https://github.com/Orama-Interactive/Pixelorama) | Draw pixel sprites and animate a character one frame at a time. | Tools & platforms | Assets |
| [LDtk](https://ldtk.io/) | Build tile-based levels with auto-tiling rules and typed game entities. | Tools & platforms | Assets / Scenes |
| [TexturePacker](https://www.codeandweb.com/texturepacker) | Pack individual sprites into a texture atlas with frame data for the target engine. | Tools & platforms | Assets / Shipping |
| [Rive](https://rive.app/game-ui) | Animate HUDs and menus with vector artwork and state machines driven by game data. | Tools & platforms | Assets / Coding |
| [Krita](https://krita.org/en/) | Paint hand-drawn backgrounds, effects and character frames on layered canvases. | Tools & platforms | Assets |
| [OpenAI Image Generation](https://developers.openai.com/api/docs/guides/image-generation) | Generate and edit raster art using image endpoints or a conversational image-generation tool. | Tools & platforms | Assets |
| [Aseprite](https://aseprite.org/) | Draw and animate pixel art, then export sprite sheets and frame metadata for 2D games. | Tools & platforms | Assets |
| [Spine](https://esotericsoftware.com/) | Rig and animate 2D characters, then play and blend their animations in a game engine. | Tools & platforms | Assets / Scenes |
| [Kenney Game Assets](https://kenney.nl/assets/category:2D) | Download consistent 2D game art for sprites, tiles, interfaces and fast prototypes. | Tools & platforms | Assets / Scenes |
| [ComfyUI](https://docs.comfy.org/) | Build reusable node graphs for generating and revising 2D game concepts, icons, and textures. | Tools & platforms | Assets |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[msdf-bmfont-xml](https://github.com/soimy/msdf-bmfont-xml)**

Put the characters used by your interface in a text file and pass it to the CLI with --charset-file. Load the resulting PNG and BMFont .fnt file together in a renderer that supports MSDF. Try a score with punctuation and the widest translated label at two sizes. If a glyph is missing, check both the font and the character list before increasing the atlas size.

Tags: `Bitmap fonts` · `MSDF` · `Font atlases` · `Localization`. Source reviewed: 2026-12-12. Further reading: [Font atlas examples](https://soimy.github.io/msdf-bmfont-xml/) · [Generator license](https://github.com/soimy/msdf-bmfont-xml/blob/master/LICENSE.md)

**[Unity Sprite Editor](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/use-editor)**

For a walk cycle laid out in four columns and two rows, set Sprite Mode to Multiple. Choose Grid By Cell Count in the Slice menu and check all eight rectangles before applying. Use Automatic for irregularly spaced sprites separated by transparent pixels. If one frame splits into pieces, inspect disconnected details such as a shadow and adjust the rectangle manually.

Tags: `Sprite sheets` · `Sprite slicing` · `Frame animation` · `Unity`. Source reviewed: 2026-12-12. Further reading: [Import a sprite sheet](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/import-images-sprites) · [Unity Editor software terms](https://unity.com/legal/editor-terms-of-service/software)

**[Unity Light 2D](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/2d-urp/2d-index/2dlight-properties)**

Give a cave a dim Global light, then add a Spot light to the player. Use Target Sorting Layers to light the cave and character while leaving interface sprites alone. Add a Shadow Caster 2D to a pillar and walk around it. If the pillar casts no shadow, check the caster and shadow settings before changing the light intensity.

Tags: `2D lighting` · `Sprite shadows` · `Sorting layers` · `Unity URP`. Source reviewed: 2026-12-12. Further reading: [2D shadow setup](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/2d-urp/2d-index/2d-shadows/2dshadows) · [Unity Editor software terms](https://unity.com/legal/editor-terms-of-service/software)

**[Godot GPUParticles2D](https://docs.godotengine.org/en/stable/tutorials/2d/particle_systems_2d.html)**

Add a GPUParticles2D node with a ParticleProcessMaterial. Enable One Shot and raise Explosiveness so the particles leave together. Adjust Lifetime to let the burst clear before the next pickup. Trigger the effect at the edge of the camera. If the particles disappear while still in view, regenerate the visibility rectangle in the Particles menu.

Tags: `GPU particles` · `2D effects` · `One-shot bursts` · `Godot`. Source reviewed: 2026-12-12. Further reading: [Particle settings and visibility bounds](https://docs.godotengine.org/en/stable/classes/class_gpuparticles2d.html) · [Godot Engine license](https://godotengine.org/license/)

**[GridLock](https://github.com/rt030627-rgb/gridlock-)**

Author v0.7.6 provides pixel-grid recovery, topology and palette normalization, indexed PNG, Aseprite and spritesheet outputs, plus four optional agent tools. Exact author Python 3.11/3.12 CI passed tests, golden digest and license audit; benchmark job skipped. Author reports Windows verification, but macOS arm64 bundle is CI-built and not manually verified; browser WASM can be slower and batch is desktop-only. Source image and third-party rights remain independent of MIT software. No software, browser demo, source image or media was run or edited.

Tags: `Pixel art` · `Indexed palettes` · `Spritesheets` · `Deterministic export`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/rt030627-rgb/gridlock-/tree/1be67565587f2899eeb9be9522f9565562ba920f) · [MIT original software license](https://github.com/rt030627-rgb/gridlock-/blob/1be67565587f2899eeb9be9522f9565562ba920f/LICENSE) · [Package version manifest](https://github.com/rt030627-rgb/gridlock-/blob/1be67565587f2899eeb9be9522f9565562ba920f/pyproject.toml) · [Exact author CI](https://github.com/rt030627-rgb/gridlock-/actions/runs/52709473714) · [Author Pages CI](https://github.com/rt030627-rgb/gridlock-/actions/runs/52709473945)

**[PolyPix64](https://github.com/ilyassyaf/polypix64)**

Author v1.12.1 describes a Rust studio, CLI and MCP with game.yaml manifest, generated asset cache, stable seeds and frame-event bindings for downstream Phaser/Godot. Asset manifests are not complete playable games. Exact author CI passed Web editor recovery and Rust unit/integration plus isolated release-binary tests on macOS, Windows and Linux. Author gallery reports local RTX 4060 laptop 8 GB generation, not part of independently reproduced model tests or GPU CI. Original MIT software, optional Krea 2 community-license restrictions, other model/LoRA/assets and service terms remain separate. No binary, model, data, audio, video, media or engine was retrieved or run.

Tags: `Pixel art` · `Asset manifests` · `Animation events` · `Sprite production`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/ilyassyaf/polypix64/tree/2d8935aabf27f66b5f1d04bdb5b737022a00d3db) · [MIT original software license](https://github.com/ilyassyaf/polypix64/blob/2d8935aabf27f66b5f1d04bdb5b737022a00d3db/LICENSE) · [Cargo version manifest](https://github.com/ilyassyaf/polypix64/blob/2d8935aabf27f66b5f1d04bdb5b737022a00d3db/Cargo.toml) · [Exact author CI](https://github.com/ilyassyaf/polypix64/actions/runs/48961158689) · [Exact author release workflow](https://github.com/ilyassyaf/polypix64/actions/runs/48961228141)

**[Rigby2D](https://github.com/jaisurya-dev-art/rigby2d)**

This source-reviewed editor covers rigging, weighted meshes, constraints, animation timelines and game-engine runtime export. The author lists nine runtimes for Godot, Unity, Defold, Cocos Creator, Phaser, PixiJS, Ren'Py, JavaScript and Rust, and a separately installed optional MCP server, rather than requiring AI or generating media on its own. Exact author Website workflow passed npm tests, website/browser editor and docs build, and deployment; this does not independently establish frame parity in every named engine or a standalone native editor run. The original source is MIT OR Apache-2.0; project branding and mascots are proprietary, and separately identified DragonBones example files use CC BY-NC-SA 4.0. No installer, MCP, media, engine, or native runtime was used.

Tags: `Skeletal animation` · `2D rigging` · `Cross-engine runtimes` · `Optional MCP`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/jaisurya-dev-art/rigby2d/tree/60bbd6a070858fc81e3883ea8d541e40a32a5591) · [Pinned author documentation](https://github.com/jaisurya-dev-art/rigby2d/blob/60bbd6a070858fc81e3883ea8d541e40a32a5591/README.md) · [Original software license](https://github.com/jaisurya-dev-art/rigby2d/blob/60bbd6a070858fc81e3883ea8d541e40a32a5591/LICENSE-MIT) · [Alternative Apache-2.0 license](https://github.com/jaisurya-dev-art/rigby2d/blob/60bbd6a070858fc81e3883ea8d541e40a32a5591/LICENSE-APACHE) · [Exact author CI](https://github.com/jaisurya-dev-art/rigby2d/actions/runs/52305286492)

**[Aseprite MCP (Rust)](https://github.com/asugan/aseprite-mcp-rust)**

The author documents 144 MCP tools, batched edits up to 128 operations, atomic file writes, visual and textual pixel inspection, animation continuity checks and sprite-sheet export. Exact author CI passed four jobs: Linux, macOS and Windows tests/Clippy/installer checks plus a Rust 1.89 all-targets compilation check; Linux only format checking. Hosted runners have no Aseprite, so the ignored real-Aseprite test was not run. The author reports development and testing against a Linux x86-64 Aseprite source-development build; real macOS and Windows Aseprite integration remains untested. MIT covers the MCP software, not the separate Aseprite application or any game output. No installer, executable, actual Aseprite, media or MCP was used.

Tags: `Aseprite` · `Pixel art` · `Animation QA` · `Atomic export` · `MCP`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/asugan/aseprite-mcp-rust/tree/de3554d7e7aeb510146a67a075a4121cca726b6b) · [Pinned author documentation](https://github.com/asugan/aseprite-mcp-rust/blob/de3554d7e7aeb510146a67a075a4121cca726b6b/README.md) · [Original software license](https://github.com/asugan/aseprite-mcp-rust/blob/de3554d7e7aeb510146a67a075a4121cca726b6b/LICENSE) · [Exact author CI](https://github.com/asugan/aseprite-mcp-rust/actions/runs/49385365284)

**[Animated Primitive 2D](https://github.com/shnotsh/animated-primitive-2d)**

Pinned author root and addon README describe polygon shape handles, keyframed vertex/color morphs and undo-aware viewport editing. Morph segments require matching vertex counts; mismatches snap between poses according to the author. The included triangle/loop demo is a tool fixture, not an ordinary gameplay test or independently observed render. Exact push CI lookup returned zero runs. Root MIT-style permission text names shnotsh. No project edit, demo, media, generated artwork, assets or code run/acquired.

Tags: `Godot` · `Vector shape animation` · `Viewport editing`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/shnotsh/animated-primitive-2d/tree/3f4f5bccc3df525a479f8dd602d3e9fae1d2936e) · [Pinned software license](https://github.com/shnotsh/animated-primitive-2d/blob/3f4f5bccc3df525a479f8dd602d3e9fae1d2936e/LICENSE) · [Pinned author readme](https://github.com/shnotsh/animated-primitive-2d/blob/3f4f5bccc3df525a479f8dd602d3e9fae1d2936e/README.md) · [Pinned package/version or implementation documentation](https://github.com/shnotsh/animated-primitive-2d/blob/3f4f5bccc3df525a479f8dd602d3e9fae1d2936e/addons/primitive_2d/README.md)

**[Randabones](https://github.com/kyradais/randabones)**

Pinned package editor 0.1.0, author README labels runtime 0.7.0 and describes dependency-free JavaScript authoring/runtime, skin/slot editing and serialization of runtime JSON or original project files. DragonBones 5.5 import/export is format compatibility, not guaranteed across every rig, game engine or third-party artwork; original DragonBones credited in author README, runtime/assets may have their own terms. Exact push CI returned zero runs; no browser, hosted editor, project import/export or game executed. MIT original code only, no claim for third-party graphics/animations.

Tags: `2D skeletal animation` · `Browser editor` · `Runtime export`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/kyradais/randabones/tree/f6d5927beee7440060155f3cd7e9d8ba66520edc) · [Pinned MIT software license](https://github.com/kyradais/randabones/blob/f6d5927beee7440060155f3cd7e9d8ba66520edc/LICENSE) · [Pinned author documentation](https://github.com/kyradais/randabones/blob/f6d5927beee7440060155f3cd7e9d8ba66520edc/README.md) · [Pinned project/package configuration](https://github.com/kyradais/randabones/blob/f6d5927beee7440060155f3cd7e9d8ba66520edc/package.json)

**[Wored](https://github.com/alwaysrice/game-world-editor)**

Pinned README names MonoGame, .NET 8 and Nez library, with separate orthographic tile and free-transform scene layers, multi-sprite groups, frame/semi-keyframe animation and custom properties. Its historic Matsukari/game-world-editor path and current alwaysrice repository are treated as one source identity per author documentation. No general Godot/Unity compatibility asserted. Exact push CI zero; no desktop or game validation independently performed. MIT copyright Matsukari; Nez/MonoGame and source sprites remain independent. No media, builds, sprite package or project run.

Tags: `MonoGame` · `Sprites` · `Tilemaps`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/alwaysrice/game-world-editor/tree/7edd4ce07e3f6fecff15bf70c801d7a456de00f0) · [Pinned MIT software license](https://github.com/alwaysrice/game-world-editor/blob/7edd4ce07e3f6fecff15bf70c801d7a456de00f0/LICENSE) · [Pinned author documentation](https://github.com/alwaysrice/game-world-editor/blob/7edd4ce07e3f6fecff15bf70c801d7a456de00f0/README.md)

**[TileMason](https://github.com/Xeehho/tilemason)**

Pinned project 0.1.0 with Godot 4.6 GL Compatibility; author describes first release pending, not verified native distributable. Author reports 16 automated probes but exact push CI 35826924431 only shows import, all-script parsing and smoke launch, not the full probe suite, GUI or all-platform packaging. Source describes map checking, editor placement and game-scene export, not real road or infrastructure advice. MIT original source; author declares original procedurally generated demo placeholder art CC0, separate imported packs belong to their creators. No demo art, actual user projects, binary or runtime acquired; no independent export/render test.

Tags: `Godot` · `Pixel map editor` · `Map QA`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Xeehho/tilemason/tree/a884bd73ff9475aa97eda2e108942c7c4839e669) · [Pinned MIT software license](https://github.com/Xeehho/tilemason/blob/a884bd73ff9475aa97eda2e108942c7c4839e669/LICENSE) · [Pinned author documentation](https://github.com/Xeehho/tilemason/blob/a884bd73ff9475aa97eda2e108942c7c4839e669/README.md) · [Pinned project.godot](https://github.com/Xeehho/tilemason/blob/a884bd73ff9475aa97eda2e108942c7c4839e669/project.godot) · [Exact author CI CI (not independently run)](https://github.com/Xeehho/tilemason/actions/runs/35826924431)

**[Godot Aseprite Wizard](https://github.com/viniciusgerevini/godot-aseprite-wizard)**

Pinned plugin 9.8.0 on godot_4 branch. Author documents automatic texture, tilemap texture and SpriteFrames import, animation timing/tag/layer handling, and inspector import into AnimationPlayer/AnimatedSprite2D/3D nodes. Godot 3 branch is separate. The plugin is only needed for development according to author, not independently verified with exported games. Exact push CI zero; no independent import, timing, animation or export checks. MIT code, Godot, Aseprite executable and any source artwork have separate terms. No executable, commercial art, images, animation/audio or project acquired or operated.

Tags: `Godot` · `Sprite animation` · `Asset import`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/viniciusgerevini/godot-aseprite-wizard/tree/eede800f161bbadc10d01a736421c9efbfee9757) · [Pinned MIT code license](https://github.com/viniciusgerevini/godot-aseprite-wizard/blob/eede800f161bbadc10d01a736421c9efbfee9757/LICENSE) · [Pinned author documentation](https://github.com/viniciusgerevini/godot-aseprite-wizard/blob/eede800f161bbadc10d01a736421c9efbfee9757/README.md) · [Pinned addons/AsepriteWizard/plugin.cfg](https://github.com/viniciusgerevini/godot-aseprite-wizard/blob/eede800f161bbadc10d01a736421c9efbfee9757/addons/AsepriteWizard/plugin.cfg)

**[PixelMaker — Godot Plugin](https://github.com/kbraiden/pixelmaker-godot-plugin)**

Pinned plugin 1.0.0; author requires Godot 4.2+ and Python 3.10+, calls output placeholder or prototype art and does not claim production artist replacement. External AI generation uses an OpenAI API key; author says image conversion and animation can run locally but activation starts a Python server and installs missing dependencies. Exact push CI zero; no local transformation, image quality, animation, costs, provider access or compatibility independently checked. MIT plugin source; separate standalone web project is not counted, model/provider and generated art terms independent. No project, API key, account/spend, installation, data, network session, imagery or media generated or acquired.

Tags: `Godot` · `Prototype art` · `Sprite tools`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/kbraiden/pixelmaker-godot-plugin/tree/453cfd96edb14cede77a57d90f8fb77be16cd86b) · [Pinned MIT code license](https://github.com/kbraiden/pixelmaker-godot-plugin/blob/453cfd96edb14cede77a57d90f8fb77be16cd86b/LICENSE) · [Pinned author documentation](https://github.com/kbraiden/pixelmaker-godot-plugin/blob/453cfd96edb14cede77a57d90f8fb77be16cd86b/README.md) · [Pinned addons/pixelmaker/plugin.cfg](https://github.com/kbraiden/pixelmaker-godot-plugin/blob/453cfd96edb14cede77a57d90f8fb77be16cd86b/addons/pixelmaker/plugin.cfg)

**[AnimationUI (Unity)](https://github.com/DhafinFawwaz/Unity-AnimationUI)**

Pinned ProjectVersion Unity 2021.3.9f1; compatibility with later Unity not established. Author describes editable sequences with RectTransform, Image, CanvasGroup and Transform animation, progress preview and callbacks; author notes input-disabling implementation incomplete beyond mouse/touch and preview may lag with Scene view closed. Callback and sound features were not executed. Exact push CI returned zero runs; not independent runtime/UI performance or accessibility validation. MIT original code; engine, examples and third-party art/audio rights separate. No project, audio, code, animation, assets or runtime operated.

Tags: `Unity` · `UI animation` · `Editor preview`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/DhafinFawwaz/Unity-AnimationUI/tree/7d1a940e3e794c4031b650c7fb3db651b79d3e28) · [Pinned MIT code license](https://github.com/DhafinFawwaz/Unity-AnimationUI/blob/7d1a940e3e794c4031b650c7fb3db651b79d3e28/LICENSE) · [Pinned author documentation](https://github.com/DhafinFawwaz/Unity-AnimationUI/blob/7d1a940e3e794c4031b650c7fb3db651b79d3e28/README.md) · [Pinned ProjectSettings/ProjectVersion.txt](https://github.com/DhafinFawwaz/Unity-AnimationUI/blob/7d1a940e3e794c4031b650c7fb3db651b79d3e28/ProjectSettings/ProjectVersion.txt)

**[Blobsmith Autotile Wirer](https://github.com/leobaray/blobsmith-autotile-wirer)**

Pinned plugin 1.2.0, Godot 4.3+; status and actual manifest agree although README directory example mentions 1.0.0. Author documents two supported layouts, headless verification and engine-version-specific diagnostic scenarios. Author reports separate 30-check tile-cell cases and 34/35/38 custom-data cases passing on Godot 4.3, 4.4 and 4.7; these are author-run narrow fixtures, not a full game or independent regression. Exact push CI zero as author notes. MIT source; companion Blobsmith art application and example tile packs are distinct, not counted or obtained, asset rights separate. No scene, tiles, native tool, physics simulation, game or media executed or acquired.

Tags: `Godot` · `TileSet authoring` · `Tile QA`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/leobaray/blobsmith-autotile-wirer/tree/61910ec9ef8268ab7b3eb9c3505f102209dfd103) · [Pinned MIT code license](https://github.com/leobaray/blobsmith-autotile-wirer/blob/61910ec9ef8268ab7b3eb9c3505f102209dfd103/LICENSE) · [Pinned author documentation](https://github.com/leobaray/blobsmith-autotile-wirer/blob/61910ec9ef8268ab7b3eb9c3505f102209dfd103/README.md) · [Pinned addons/blobsmith_wirer/plugin.cfg](https://github.com/leobaray/blobsmith-autotile-wirer/blob/61910ec9ef8268ab7b3eb9c3505f102209dfd103/addons/blobsmith_wirer/plugin.cfg)

**[PixelLab AI Agent Toolkit](https://www.pixellab.ai/mcp)**

Accepts character descriptions, directions, actions, and terrain conditions to produce pixel assets, including four- or eight-direction characters and side-view or top-down tilesets. This is a commercial asset service. MCP connects its asset tools to coding agents; game rules, collision, and asset import still require a project workflow.

Tags: `Pixel art` · `Sprite` · `Tileset` · `MCP` · `Commercial service`. Source reviewed: 2026-10-18. Further reading: [Documentation](https://www.pixellab.ai/docs)

**[Cavern](https://github.com/challacade/cavern)**

Quality signal: 149 GitHub stars; complete educational LÖVE2D adventure game playable in browser. Verified license: MIT for code (assets CC BY-NC-ND 4.0). Sources checked; full reproduction not performed.

Tags: `lua` · `love2d` · `2d` · `adventure` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/challacade/cavern). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Dungeon Crawl Stone Soup](https://github.com/crawl/crawl)**

Quality signal: One of the premier modern roguelikes with active daily development and official web-playable servers. Verified license: GPLv2+. Sources checked; full reproduction not performed.

Tags: `cpp` · `lua` · `roguelike` · `tactics` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/crawl/crawl). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[A Dark Room](https://github.com/doublespeakgames/adarkroom)**

Quality signal: 8.5k GitHub stars; acclaimed minimalist browser game translated into many languages including Simplified Chinese. Verified license: MPL-2.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `text-adventure` · `minimalist` · `mpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/doublespeakgames/adarkroom). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Powder Toy](https://github.com/The-Powder-Toy/The-Powder-Toy)**

Quality signal: 5.5k GitHub stars; shipped on Steam with massive community creations archive. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl` · `lua` · `physics` · `sandbox` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/The-Powder-Toy/The-Powder-Toy). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bitburner](https://github.com/bitburner-official/bitburner-src)**

Quality signal: 1.7k GitHub stars; widely acclaimed free programming RPG on Steam and web. Verified license: Apache-2.0 with Commons Clause. Sources checked; full reproduction not performed.

Tags: `typescript` · `programming-game` · `incremental` · `rpg` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/bitburner-official/bitburner-src). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[TripleA](https://github.com/triplea-game/triplea)**

Quality signal: 1.6k GitHub stars; launched in 2002 with massive community map ecosystem and active multiplayer lobby. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `java` · `strategy` · `board-game` · `multiplayer` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/triplea-game/triplea). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[C-Dogs SDL](https://github.com/cxong/cdogs-sdl)**

Quality signal: 1.1k GitHub stars; modern SDL2 port with extensive mod support and active releases. Verified license: GPL-2.0 (with significant BSD-2-Clause portions; data CC0/CC-BY/CC-BY-SA). Sources checked; full reproduction not performed.

Tags: `c` · `sdl2` · `2d` · `shooter` · `co-op` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/cxong/cdogs-sdl). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[FreeCol](https://github.com/FreeCol/freecol)**

Quality signal: 736 GitHub stars; mature long-running strategy game with isometric map and active releases. Verified license: GPL-2.0 (some assets CC-BY-4.0). Sources checked; full reproduction not performed.

Tags: `java` · `strategy` · `turn-based` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/FreeCol/freecol). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Stendhal](https://github.com/arianne/stendhal)**

Quality signal: 713 GitHub stars; fully open-source client and server with live browser play and PWA support. Verified license: GPL-2.0+. Sources checked; full reproduction not performed.

Tags: `java` · `javascript` · `mmorpg` · `adventure` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/arianne/stendhal). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[LinCity-NG](https://github.com/lincity-ng/lincity-ng)**

Quality signal: 661 GitHub stars; actively maintained on GitHub and Flathub through v2.14+. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `city-builder` · `simulation` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/lincity-ng/lincity-ng). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Hedgewars](https://github.com/hedgewars/hw)**

Quality signal: 579 GitHub stars; classic long-running open-source artillery strategy game. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `pascal` · `2d` · `artillery` · `multiplayer` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/hedgewars/hw). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[OpenClonk](https://github.com/openclonk/openclonk)**

Quality signal: 415 GitHub stars; polished destructible-terrain multiplayer action sandbox. Verified license: ISC (code) / CC-BY-SA (content, per Wikipedia). Sources checked; full reproduction not performed.

Tags: `cpp` · `2d` · `multiplayer` · `sandbox` · `isc` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/openclonk/openclonk). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Wyrmsun](https://github.com/andrettin/wyrmsun)**

Quality signal: 338 GitHub stars; expansive actively developed strategy game with mod launcher. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `strategy` · `historical` · `modding` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/andrettin/wyrmsun). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Pingus](https://github.com/PIngus/pingus)**

Quality signal: 221 GitHub stars; classic FOSS puzzle game modernized to C++23, SDL3, and Nix builds. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl3` · `2d` · `puzzle` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/PIngus/pingus). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Enigma](https://github.com/enigma-game/enigma)**

Quality signal: 173 GitHub stars; remarkable catalog of 1,000+ original physics and laser puzzle levels. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `puzzle` · `physics` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/enigma-game/enigma). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Frozen Bubble (Android)](https://github.com/videogameboy76/frozenbubbleandroid)**

Quality signal: 124 GitHub stars; long-running open-source arcade puzzle classic. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `java` · `android` · `puzzle` · `arcade` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/videogameboy76/frozenbubbleandroid). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[FreeOrion](https://github.com/freeorion/freeorion)**

Quality signal: Flagship open-source 4X space strategy game developed for two decades. Verified license: GPLv2 (code) / CC-BY-SA-3.0 (assets). Sources checked; full reproduction not performed.

Tags: `cpp` · `python` · `4x` · `space` · `strategy` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/freeorion/freeorion). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[HyperRogue](https://github.com/zenorogue/hyperrogue)**

Quality signal: Celebrated commercial indie game and mathematical visualization showcase of hyperbolic geometry. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl` · `roguelike` · `non-euclidean` · `geometry` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/zenorogue/hyperrogue). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Pixel Dungeon](https://github.com/watabou/pixel-dungeon)**

Quality signal: 4k GitHub stars; foundational open-source roguelike inspiring dozens of forks including Shattered Pixel Dungeon. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `java` · `libgdx` · `roguelike` · `pixel-art` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/watabou/pixel-dungeon). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[StepMania](https://github.com/stepmania/stepmania)**

Quality signal: 2.1k GitHub stars; long-running C++/Lua rhythm game standard with extensive theming and chart support. Verified license: MIT (source code; bundled songs CC-NC). Sources checked; full reproduction not performed.

Tags: `cpp` · `lua` · `rhythm` · `arcade` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/stepmania/stepmania). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Athena Crisis](https://github.com/nkzw-tech/athena-crisis)**

Quality signal: 2k GitHub stars; polished commercial tactical strategy game with modular packages (athena/apollo/hera/ui) and live demo. Verified license: MIT (code; assets proprietary). Sources checked; full reproduction not performed.

Tags: `typescript` · `tactical-strategy` · `turn-based` · `open-core` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/nkzw-tech/athena-crisis). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Freeciv](https://github.com/freeciv/freeciv)**

Quality signal: 1.6k GitHub stars; flagship FOSS 4X strategy project with standalone client/server architecture and cross-platform builds. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `c` · `strategy` · `4x` · `turn-based` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/freeciv/freeciv). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Cataclysm: Bright Nights](https://github.com/cataclysmbn/Cataclysm-BN)**

Quality signal: 1,337 GitHub stars; active community fork of Cataclysm focused on gameplay clarity and pacing. Verified license: CC-BY-SA-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `roguelike` · `survival` · `sci-fi` · `cc-by-sa-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/cataclysmbn/Cataclysm-BN). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[OpenHV](https://github.com/OpenHV/OpenHV)**

Quality signal: 1.1k GitHub stars; complete standalone sci-fi RTS with LAN/online multiplayer, skirmish AI, replays, and map editor. Verified license: GPL-3.0 (code) / CC (content). Sources checked; full reproduction not performed.

Tags: `csharp` · `openra` · `rts` · `pixel-art` · `sci-fi` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/OpenHV/OpenHV). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Performous](https://github.com/performous/performous)**

Quality signal: 651 GitHub stars; cross-platform rhythm game supporting UltraStar, Frets on Fire, and StepMania song formats. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `rhythm` · `karaoke` · `music` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/performous/performous). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Dust Racing 2D](https://github.com/juzzlin/DustRacing2D)**

Quality signal: 344 GitHub stars; 16 tracks, 12-car races, split-screen 2-player, car damage physics, pit stops, and full Qt level editor. Verified license: GPL-3.0 (code) / CC-BY-SA-3.0 (images). Sources checked; full reproduction not performed.

Tags: `cpp` · `qt` · `opengl` · `racing` · `level-editor` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/juzzlin/DustRacing2D). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[ITGmania](https://github.com/itgmania/itgmania)**

Quality signal: 324 GitHub stars; widely adopted competitive rhythm game build with Simply Love theme integration. Verified license: GPL-3.0 (code). Sources checked; full reproduction not performed.

Tags: `cpp` · `lua` · `rhythm` · `dance-game` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/itgmania/itgmania). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Blobby Volley 2](https://github.com/danielknobe/blobbyvolley2)**

Quality signal: 215 GitHub stars; cross-platform C++/SDL2 game supporting Windows, Linux, macOS, and Nintendo Switch homebrew. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl2` · `arcade` · `multiplayer` · `sports` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/danielknobe/blobbyvolley2). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Astro Loop](https://github.com/PubDeer/astro-loop)**

Quality signal: 171 GitHub stars; published on F-Droid with zero tracking/network permissions and clean single-finger gameplay loop. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `android` · `roguelike` · `shooter` · `f-droid` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/PubDeer/astro-loop). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Simutrans](https://github.com/simutrans/simutrans)**

Quality signal: 110 GitHub stars; long-running transport simulation with deep economic chains and community paksets. Verified license: Artistic-1.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `simulation` · `tycoon` · `transport` · `artistic-1.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/simutrans/simutrans). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Dead Ascend](https://github.com/larpon/DeadAscend)**

Quality signal: 69 GitHub stars; released across desktop, Android, iOS, and itch.io with full source code. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `qml` · `javascript` · `adventure` · `puzzle` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/larpon/DeadAscend). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[OpenSoldat (Soldat 1.8 Remastered)](https://github.com/soldat/soldat)**

Quality signal: Cult-classic indie multiplayer shooter open-sourced with FreePascal/SDL2 codebase. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `pascal` · `sdl2` · `2d` · `multiplayer` · `shooter` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/soldat/soldat). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[LBreakoutHD](https://github.com/midzer/lbreakouthd)**

Quality signal: Rich brick mechanics, bonus powerups, mini-games, theme support, and live WASM web build. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `c` · `wasm` · `arcade` · `breakout` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/midzer/lbreakouthd). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[SnappyFrog](https://github.com/pierotofy/snappyfrog)**

Quality signal: Complete multi-platform LibGDX arcade release with permissive license. Verified license: Apache-2.0. Sources checked; full reproduction not performed.

Tags: `java` · `libgdx` · `arcade` · `8-bit` · `apache-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pierotofy/snappyfrog). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[2048](https://github.com/gabrielecirulli/2048)**

Quality signal: 13.5k GitHub stars; globally recognized HTML5/JavaScript puzzle classic with 17.7k forks. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `puzzle` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/gabrielecirulli/2048). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Hextris](https://github.com/Hextris/hextris)**

Quality signal: 2.5k GitHub stars; classic polished open-source web puzzle game with live demo at hextris.io. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `puzzle` · `browser-game` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Hextris/hextris). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[UltraStar Deluxe](https://github.com/UltraStar-Deluxe/USDX)**

Quality signal: 1.3k GitHub stars; mature party-mode rhythm/singing game distributed on Flathub, AUR, Windows, macOS, and Linux. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `pascal` · `rhythm` · `karaoke` · `music` · `party-game` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/UltraStar-Deluxe/USDX). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[WarMUX](https://github.com/yeKcim/warmux)**

Quality signal: 154 GitHub stars; iconic historical Linux/FOSS turn-based artillery game archive. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl` · `2d` · `artillery` · `turn-based` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/yeKcim/warmux). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Kobo Deluxe](https://github.com/olofson/kobodeluxe)**

Quality signal: 22 GitHub stars; classic Linux arcade shooter featuring glSDL acceleration and 50+ stages. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `c` · `cpp` · `sdl` · `arcade` · `shmup` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/olofson/kobodeluxe). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Rocks'n'Diamonds](https://github.com/ArtsoftEntertainment/rocksndiamonds)**

Quality signal: Actively maintained through v4.4.2.4 (2026) with Android, desktop, and web builds. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl` · `emscripten` · `puzzle` · `arcade` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ArtsoftEntertainment/rocksndiamonds). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Tales of Maj'Eyal (T-Engine4)](https://github.com/pakoito/ToME---t-engine4)**

Quality signal: Acclaimed commercial/free roguelike with deep modular engine (GitHub mirror of darkgod/t-engine4). Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `c` · `lua` · `roguelike` · `rpg` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pakoito/ToME---t-engine4). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Chromium B.S.U. (Web/WASM)](https://github.com/midzer/chromium-bsu)**

Quality signal: Classic Linux arcade shooter with live WASM browser demo. Verified license: Clarified Artistic License (code) / MIT (sounds). Sources checked; full reproduction not performed.

Tags: `cpp` · `wasm` · `arcade` · `shmup` · `artistic-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/midzer/chromium-bsu). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Lichess (lila)](https://github.com/lichess-org/lila)**

Quality signal: 19.2k GitHub stars; flagship open-source multiplayer chess server and client powering lichess.org. Verified license: AGPL-3.0. Sources checked; full reproduction not performed.

Tags: `scala` · `typescript` · `chess` · `multiplayer` · `browser-game` · `agpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/lichess-org/lila). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[BrowserQuest](https://github.com/mozilla/browserquest)**

Quality signal: 9.4k GitHub stars; landmark open-source browser MMORPG demonstration by Mozilla (archived). Verified license: MPL-2.0 (code) / CC-BY-SA-3.0 (content). Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `mmorpg` · `multiplayer` · `browser-game` · `mpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/mozilla/browserquest). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Sandspiel](https://github.com/maxbittker/sandspiel)**

Quality signal: 3.2k GitHub stars; acclaimed browser physics toy and creative element simulator. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `rust` · `wasm` · `webgl` · `falling-sand` · `physics` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/maxbittker/sandspiel). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Cytopia](https://github.com/CytopiaTeam/Cytopia)**

Quality signal: 2.2k GitHub stars; active open-source isometric city builder with custom pixel art and moddability. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl2` · `city-builder` · `isometric` · `pixel-art` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/CytopiaTeam/Cytopia). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[/tg/station (Space Station 13)](https://github.com/tgstation/tgstation)**

Quality signal: 1.9k GitHub stars; massive community-maintained systems simulation game with deep emergent gameplay. Verified license: AGPL-3.0 (post-2014) / GPL-3.0 (pre-2014). Sources checked; full reproduction not performed.

Tags: `byond` · `multiplayer` · `sci-fi` · `roleplay` · `simulation` · `agpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/tgstation/tgstation). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Open Surge](https://github.com/alemart/opensurge)**

Quality signal: 482 GitHub stars; complete, colorful cross-platform 2D platformer game. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `c` · `2d` · `platformer` · `retro` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/alemart/opensurge). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Antimatter Dimensions](https://github.com/IvarK/AntimatterDimensionsSourceCode)**

Quality signal: 426 GitHub stars; standout browser idle game with deep mathematical progression. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `vue` · `incremental` · `idle` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/IvarK/AntimatterDimensionsSourceCode). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Curse of War](https://github.com/a-nikolaev/curseofwar)**

Quality signal: 365 GitHub stars; clever minimalist RTS with crisp tactical territory control. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `c` · `rts` · `strategy` · `ncurses` · `sdl` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/a-nikolaev/curseofwar). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Chirperjax](https://github.com/SergiusIW/chirperjax)**

Quality signal: 293 GitHub stars; complete browser-playable Rust/WASM platformer with CC-BY-NC-SA-4.0 assets. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `rust` · `wasm` · `webgl` · `2d` · `platformer` · `browser-game` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/SergiusIW/chirperjax). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Trimps](https://github.com/Trimps/Trimps.github.io)**

Quality signal: 288 GitHub stars; beloved community-favorite web incremental game actively maintained for years. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `incremental` · `idle` · `rpg` · `browser-game` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Trimps/Trimps.github.io). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Seven Kingdoms: Ancient Adversaries (7kaa)](https://github.com/the3dfxdude/7kaa)**

Quality signal: 267 GitHub stars; complete open-source RTS game maintained by the 7kfans community. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `rts` · `strategy` · `classic` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/the3dfxdude/7kaa). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[React Phaser Three Game](https://github.com/Aristona/react-phaser-three-game)**

Quality signal: 81 GitHub stars; clean open-source showcase blending React, Phaser, and React Three Fiber in a playable game. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `react` · `phaser` · `threejs` · `idle` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Aristona/react-phaser-three-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Mana World](https://github.com/themanaworld/tmwa-client-data)**

Quality signal: 52 GitHub stars; pioneering community-driven 2D MMORPG with GPL-2.0 and CC-BY-SA-3.0/CC0 assets. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `2d` · `mmorpg` · `pixel-art` · `rpg` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/themanaworld/tmwa-client-data). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Candy Box 2](https://github.com/candybox2/candybox2.github.io)**

Quality signal: Cult-classic web game combining idle mechanics with ASCII dungeon adventures and puzzles. Verified license: GPL-3.0-or-later. Sources checked; full reproduction not performed.

Tags: `typescript` · `ascii` · `incremental` · `rpg` · `browser-game` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/candybox2/candybox2.github.io). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Mighty Mike (Power Pete)](https://github.com/jorio/mightymike)**

Quality signal: Official modern open-source port by jorio preserving retro 2D action gameplay. Verified license: CC-BY-NC-SA-4.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl` · `2d` · `action` · `retro` · `cc-by-nc-sa-4.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jorio/mightymike). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bos Wars](https://github.com/OS2World/GAME-SDL-STRATEGY-BosWars)**

Quality signal: Complete classic open-source RTS built on SDL and Lua scripting. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl` · `rts` · `strategy` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/OS2World/GAME-SDL-STRATEGY-BosWars). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Pixel Wheels](https://github.com/agateau/pixelwheels)**

Quality signal: Complete indie racer featuring tracks, weapons, and championships. Verified license: GPL-3.0 (game logic) / Apache-2.0 (utils) / CC-BY-SA-4.0 (assets). Sources checked; full reproduction not performed.

Tags: `java` · `libgdx` · `2d` · `racing` · `arcade` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/agateau/pixelwheels). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Tux Football](https://github.com/P-EO/TuxFootball)**

Quality signal: Complete standalone open-source sports arcade game for Linux and desktop. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl` · `2d` · `sports` · `soccer` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/P-EO/TuxFootball). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[IsoCity](https://github.com/victorqribeiro/isocity)**

Quality signal: 3.3k GitHub stars; widely shared minimalist browser city builder with zero-friction building UX and live web demo. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `isometric` · `city-builder` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/victorqribeiro/isocity). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Etterna](https://github.com/etternagame/etterna)**

Quality signal: 664 GitHub stars; premier open-source competitive VSRG rhythm game with online rankings and chart scoring. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `cpp` · `rhythm` · `music-game` · `competitive` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/etternagame/etterna). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Cataclysm: The Last Generation](https://github.com/Cataclysm-TLG/Cataclysm-TLG)**

Quality signal: 449 GitHub stars; deep open-world survival RPG featuring bionics, mutations, factions, and procedural worldgen. Verified license: CC-BY-SA-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `roguelike` · `survival` · `post-apocalyptic` · `cc-by-sa-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Cataclysm-TLG/Cataclysm-TLG). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[FreeRCT](https://github.com/FreeRCT/FreeRCT)**

Quality signal: 261 GitHub stars; standalone original-asset theme park tycoon simulator supporting Linux/Windows/macOS and WebAssembly. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `simulation` · `tycoon` · `theme-park` · `wasm` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/FreeRCT/FreeRCT). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Project OutFox](https://github.com/TeamRizu/OutFox)**

Quality signal: 256 GitHub stars; expansive rhythm game sandbox supporting dance, instrument, and pad modes. Verified license: Apache-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `rhythm` · `music-game` · `simulation` · `apache-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/TeamRizu/OutFox). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Two Hours One Life](https://github.com/twohoursonelife/OneLife)**

Quality signal: 87 GitHub stars; active community fork of One Hour One Life with expanded crafting and cooperative survival. Verified license: Public-Domain. Sources checked; full reproduction not performed.

Tags: `cpp` · `multiplayer` · `survival` · `crafting` · `public-domain` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/twohoursonelife/OneLife). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[DDRogue / PrincessRL / TraumaRL](https://github.com/flend/roguelike)**

Quality signal: 17 GitHub stars; complete original roguelike games sharing clean architecture. Verified license: GPL-3.0 (code). Sources checked; full reproduction not performed.

Tags: `roguelike` · `dungeon-crawler` · `ascii` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/flend/roguelike). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Clockwork Cat](https://github.com/patrickgh3/clockwork)**

Quality signal: Ludum Dare 27 (48h) 2nd place winner; complete crisp time-loop puzzle platformer. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `actionscript` · `puzzle` · `platformer` · `ludum-dare` · `jam-winner` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/patrickgh3/clockwork). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Mignosaurus](https://github.com/citronneur/mignosaurus)**

Quality signal: Compact, clean Rust/WASM browser game with explicit MIT license. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `rust` · `wasm` · `2d` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/citronneur/mignosaurus). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Umoria (The Dungeons of Moria)](https://github.com/dungeons-of-moria/umoria)**

Quality signal: Foundational roguelike classic modernized for Windows/macOS/Linux with CMake and ncurses. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `roguelike` · `dungeon-crawler` · `ascii` · `classic` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/dungeons-of-moria/umoria). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[One Hour One Life](https://github.com/jasonrohrer/OneLife)**

Quality signal: Notable indie multiplayer design experiment with open-source code and assets. Verified license: Public-Domain (no_copyright.txt). Sources checked; full reproduction not performed.

Tags: `cpp` · `multiplayer` · `survival` · `indie` · `public-domain` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jasonrohrer/OneLife). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Race Into Space](https://github.com/raceintospace/raceintospace)**

Quality signal: Complete historical strategy game actively maintained with v2.0 released in March 2025. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `strategy` · `space` · `historical` · `classic` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/raceintospace/raceintospace). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[My Keyboard is Full of Ants!](https://github.com/jeremycryan/LD56)**

Quality signal: Ludum Dare 56 1st Place Overall, 2nd Humor, 2nd Theme, 2nd Fun. Verified license: MIT (code). Sources checked; full reproduction not performed.

Tags: `word-game` · `typing` · `ludum-dare` · `jam-winner` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jeremycryan/LD56). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Numpty Physics](https://github.com/thp/numptyphysics)**

Quality signal: Beloved open-source physics puzzle game with large community-submitted level pack. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `box2d` · `physics` · `puzzle` · `level-editor` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/thp/numptyphysics). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Micropolis](https://github.com/SimHacker/micropolis)**

Quality signal: Historic city-builder source release maintained by SimHacker. Verified license: GPL (Micropolis GPL). Sources checked; full reproduction not performed.

Tags: `c` · `tcl` · `city-builder` · `simulation` · `classic` · `gpl` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/SimHacker/micropolis). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Allostasis Game](https://github.com/sandboxnu/allostasis-game)**

Quality signal: Complete playable university-built open-source survival web game with live deployment. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `survival` · `simulation` · `browser-game` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/sandboxnu/allostasis-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Phaser 3 Platform Game](https://github.com/ncpleslie/PlatformGame)**

Quality signal: Clean live-playable Phaser 3 platformer with MIT license. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `phaser` · `2d` · `platformer` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ncpleslie/PlatformGame). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[VVVVVV](https://github.com/TerryCavanagh/VVVVVV)**

Quality signal: 8.1k GitHub stars; acclaimed indie classic playable across desktop and mobile. Verified license: Custom-NC (source-available LICENSE.md). Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl` · `platformer` · `puzzle` · `indie` · `custom-nc` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/TerryCavanagh/VVVVVV). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Godot Open RPG](https://github.com/gdquest-demos/godot-open-rpg)**

Quality signal: 3,116 GitHub stars; well-structured full RPG implementation in Godot. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `godot` · `gdscript` · `rpg` · `turn-based` · `jrpg` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/gdquest-demos/godot-open-rpg). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Javascript Racer](https://github.com/jakesgordon/javascript-racer)**

Quality signal: 1.2k GitHub stars; widely acclaimed standalone pseudo-3D browser racer with smooth sprite scaling and hills. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `canvas` · `racing` · `pseudo-3d` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jakesgordon/javascript-racer). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Particle Clicker](https://github.com/particle-clicker/particle-clicker)**

Quality signal: 692 GitHub stars; CERN Webfest 2014 creation combining educational physics progression with addictive clicker loops. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `incremental` · `physics` · `educational` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/particle-clicker/particle-clicker). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Godot 2D Builder](https://github.com/gdquest-demos/godot-2d-builder)**

Quality signal: 579 GitHub stars; polished standalone automation builder with power networks and item logistics. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `godot` · `gdscript` · `automation` · `factory` · `simulation` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/gdquest-demos/godot-2d-builder). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[HTML5 Asteroids](https://github.com/dmcinnes/HTML5-Asteroids)**

Quality signal: 355 GitHub stars; classic lightweight standalone browser arcade game. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `canvas` · `arcade` · `shooter` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/dmcinnes/HTML5-Asteroids). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Aquaria (Open Source Edition)](https://github.com/AquariaOSE/Aquaria)**

Quality signal: 333 GitHub stars; open-source code release of the IGF Grand Prize winner Aquaria with modern SDL fixes. Verified license: GPL-2.0 (code). Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl` · `action-adventure` · `metroidvania` · `underwater` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/AquariaOSE/Aquaria). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Classic Pool Game](https://github.com/henshmi/Classic-Pool-Game)**

Quality signal: 292 GitHub stars; complete browser billiards game with spin/collision physics. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `canvas` · `sports` · `billiards` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/henshmi/Classic-Pool-Game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Valyria Tear](https://github.com/ValyriaTear/ValyriaTear)**

Quality signal: 258 GitHub stars; full-featured standalone open-source RPG. Verified license: GPL-2.0 (code) / CC-BY-SA-3.0 (assets). Sources checked; full reproduction not performed.

Tags: `cpp` · `lua` · `jrpg` · `rpg` · `pixel-art` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ValyriaTear/ValyriaTear). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The House Game](https://github.com/arturkot/the-house-game)**

Quality signal: 218 GitHub stars; charming standalone web adventure game. Verified license: MIT (code) / CC-BY-3.0 (art). Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `point-and-click` · `adventure` · `puzzle` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/arturkot/the-house-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Room for Change](https://github.com/antionio/game-off-2013)**

Quality signal: 145 GitHub stars; GitHub Game Off 2013 standalone game. Verified license: Apache-2.0. Sources checked; full reproduction not performed.

Tags: `java` · `game-off` · `puzzle` · `action` · `apache-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/antionio/game-off-2013). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[FreeGish](https://github.com/freegish/freegish)**

Quality signal: 93 GitHub stars; faithful open-source release of the acclaimed IGF-winning physics platformer Gish. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl2` · `physics` · `platformer` · `puzzle` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/freegish/freegish). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[ManaPlus](https://github.com/ManaPlus/ManaPlus)**

Quality signal: 74 GitHub stars; mature cross-platform 2D MMORPG game software. Verified license: GPL-2.0+. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl` · `mmorpg` · `rpg` · `multiplayer` · `gpl-2.0+` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ManaPlus/ManaPlus). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Dead Valley](https://github.com/dmcinnes/dead-valley)**

Quality signal: 67 GitHub stars; playful standalone browser driving game. Verified license: CC-BY-NC-4.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `driving` · `sandbox` · `top-down` · `cc-by-nc-4.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/dmcinnes/dead-valley). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Source of Tales](https://github.com/tales/sourceoftales)**

Quality signal: 59 GitHub stars; original community RPG project from The Mana World ecosystem. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `lua` · `rpg` · `fantasy` · `pixel-art` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/tales/sourceoftales). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[JSkat](https://github.com/b0n541/jskat)**

Quality signal: 44 GitHub stars; mature desktop card game implementation. Verified license: GPL-3.0 (GUI) / Apache-2.0 (base). Sources checked; full reproduction not performed.

Tags: `java` · `card-game` · `skat` · `strategy` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/b0n541/jskat). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[LaserKombat](https://github.com/sharkwouter/laserkombat)**

Quality signal: 18 GitHub stars; clean standalone logic puzzle game. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `puzzle` · `logic` · `grid` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/sharkwouter/laserkombat). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Znax](https://github.com/joyrider3774/Znax)**

Quality signal: 6 GitHub stars; complete retro arcade puzzle game. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `cpp` · `arcade` · `puzzle` · `retro` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/joyrider3774/Znax). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[StarMines: The Next Generation](https://github.com/jkarjala/starmines-tng)**

Quality signal: 4 GitHub stars; original standalone space arcade game written in Scala. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `scala` · `space` · `arcade` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jkarjala/starmines-tng). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Uncaved (GMTK Game Jam)](https://github.com/rbaltrusch/uncaved-gmtk)**

Quality signal: GMTK Game Jam submission with verified open-source code. Verified license: MIT (code). Sources checked; full reproduction not performed.

Tags: `gmtk` · `game-jam` · `indie` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/rbaltrusch/uncaved-gmtk). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Secret Chronicles of Dr. M.](https://github.com/Secretchronicles/TSC)**

Quality signal: mature long-running 2D platformer with integrated editor and full campaign content. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `ruby` · `platformer` · `level-editor` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Secretchronicles/TSC). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Mewsterpiece](https://github.com/js13kGames/mewsterpiece)**

Quality signal: official js13kGames 2025 competition entry. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `casual` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/mewsterpiece). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Unknown Horizons (Godot Port)](https://github.com/unknown-horizons/godot-port)**

Quality signal: 912 GitHub stars; modern Godot-powered edition of the classic FOSS colony strategy game Unknown Horizons. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `godot` · `gdscript` · `rts` · `city-builder` · `economy` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/unknown-horizons/godot-port). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[PyChess](https://github.com/pychess/pychess)**

Quality signal: 824 GitHub stars; mature standalone open-source desktop chess game in Python. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `python` · `chess` · `board-game` · `strategy` · `multiplayer` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pychess/pychess). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Anti-mine](https://github.com/lucasnlm/antimine-android)**

Quality signal: 816 GitHub stars; popular open-source Android puzzle game in Kotlin. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `kotlin` · `android` · `puzzle` · `logic` · `minesweeper` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/lucasnlm/antimine-android). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[PyChess Variants](https://github.com/pychess/pychess-variants)**

Quality signal: 316 GitHub stars; active community multiplayer variants game. Verified license: AGPL-3.0. Sources checked; full reproduction not performed.

Tags: `python` · `board-game` · `chess` · `shogi` · `xiangqi` · `multiplayer` · `agpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pychess/pychess-variants). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Hypnagonia](https://github.com/db0/hypnagonia)**

Quality signal: 114 GitHub stars; original open-source indie deckbuilder highlighted in awesome-foss-games. Verified license: AGPL-3.0. Sources checked; full reproduction not performed.

Tags: `deckbuilder` · `roguelite` · `card-game` · `indie` · `agpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/db0/hypnagonia). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bounce Back](https://github.com/js13kGames/bounce-back)**

Quality signal: Verified js13kGames 2019 2nd Place Winner (GitHub Blog highlight) by Frank Force (KilledByAPixel). Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `roguelite` · `action` · `award-winner` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/bounce-back). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Neatness](https://github.com/js13kGames/the-neatness)**

Quality signal: Verified js13kGames 2022 Top 13 Winner (GitHub Blog) by Mark Vasilkov. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `puzzle` · `adventure` · `award-winner` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/the-neatness). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Super Castle Game](https://github.com/js13kGames/super-castle-game)**

Quality signal: Verified js13kGames 2023 Top 13 Winner (GitHub Blog) by Mark Vasilkov. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `management` · `sandbox` · `award-winner` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/super-castle-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Robin of Thirteensley](https://github.com/js13kGames/robin-of-thirteensley)**

Quality signal: Verified js13kGames 2023 Top 13 Winner (GitHub Blog). Verified license: ISC (package.json). Sources checked; full reproduction not performed.

Tags: `typescript` · `webgl` · `js13k` · `adventure` · `retro` · `award-winner` · `isc` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/robin-of-thirteensley). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Erase the Secret](https://github.com/Luke-Parker1/Game-Off-2024)**

Quality signal: Verified GitHub Game Off 2024 Honorable Mention (GitHub Blog feature) by Luke Parker. Verified license: MIT (godotengine.org/license). Sources checked; full reproduction not performed.

Tags: `godot` · `gdscript` · `game-off` · `action` · `stealth` · `award-winner` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Luke-Parker1/Game-Off-2024). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Polygone - Trust Not Found](https://github.com/js13kGames/polygone-trust-not-found)**

Quality signal: Official js13kGames 2020 competition entry with verified GPL-3.0 license. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `puzzle` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/polygone-trust-not-found). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Hauberk](https://github.com/munificent/hauberk)**

Quality signal: 2,200 GitHub stars; polished original web-based roguelike with procedural dungeons, tactical combat, and equipment systems. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `dart` · `roguelike` · `dungeon-crawler` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/munificent/hauberk). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[space-shooter.c](https://github.com/tsherif/space-shooter.c)**

Quality signal: 1,376 GitHub stars; crisp standalone arcade shooter running on Windows, Linux, and browsers via Emscripten/OpenGL ES 3.0. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `c` · `opengl` · `webgl` · `emscripten` · `space-shooter` · `arcade` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/tsherif/space-shooter.c). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Tuxemon](https://github.com/Tuxemon/tuxemon)**

Quality signal: 1,200 GitHub stars; cross-platform standalone monster-collecting RPG running on Windows, Linux, macOS, and Android. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `python` · `rpg` · `monster-taming` · `2d` · `cross-platform` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Tuxemon/tuxemon). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[2048 Android](https://github.com/uberspot/2048-android)**

Quality signal: 1,100 GitHub stars; standalone ad-free offline mobile puzzle game. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `android` · `puzzle` · `offline` · `mobile-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/uberspot/2048-android). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[OpenCiv3](https://github.com/C7-Game/OpenCiv3)**

Quality signal: 710 GitHub stars; ambitious standalone 4X turn-based strategy game with cross-platform desktop builds. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `godot` · `csharp` · `strategy` · `4x` · `turn-based` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/C7-Game/OpenCiv3). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[LambdaHack](https://github.com/LambdaHack/LambdaHack)**

Quality signal: 660 GitHub stars; long-running open-source tactical roguelike supporting single-player and AI squads in the browser and desktop. Verified license: BSD-3-Clause. Sources checked; full reproduction not performed.

Tags: `haskell` · `roguelike` · `tactical` · `ascii` · `browser-game` · `bsd-3-clause` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/LambdaHack/LambdaHack). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Project Porcupine](https://github.com/teamporcupine/projectporcupine)**

Quality signal: 495 GitHub stars; deep community-developed sci-fi colony/base-building sim with moddable XML/Lua systems. Verified license: GPL-3.0 (code). Sources checked; full reproduction not performed.

Tags: `csharp` · `lua` · `base-building` · `simulation` · `sci-fi` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/teamporcupine/projectporcupine). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Witch Blast](https://github.com/Cirrus-Minor/witchblast)**

Quality signal: 229 GitHub stars; polished standalone roguelite action game with loot, potions, secret rooms, and boss fights. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `roguelite` · `dungeon-crawler` · `action` · `2d` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Cirrus-Minor/witchblast). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Secret Maryo Chronicles](https://github.com/FluXy/SMC)**

Quality signal: 198 GitHub stars; complete 2D side-scrolling platformer featuring OpenGL rendering and built-in level editing (historical predecessor to TSC). Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `opengl` · `platformer` · `level-editor` · `2d` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/FluXy/SMC). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Retrohaunt](https://github.com/DennisBengs/retrohaunt)**

Quality signal: Verified js13kGames 2019 #3 Overall Winner (theme: Back; 22 GitHub stars). Standalone moody browser puzzle adventure with chiptune audio. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `award-winner` · `2019` · `puzzle` · `adventure` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/DennisBengs/retrohaunt). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Dwarfs: There and Back Again](https://github.com/js13kGames/dwarfs-there-and-back-again)**

Quality signal: Verified js13kGames 2019 #8 Overall Winner (theme: Back; org mirror repo shows 2 stars). Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `award-winner` · `2019` · `adventure` · `mit` · `browser-game` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/dwarfs-there-and-back-again). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[nano-wirebot](https://github.com/js13kGames/nano-wirebot)**

Quality signal: Verified js13kGames 2019 #9 Overall Winner (theme: Back; org mirror repo shows 0 stars). Verified license: ISC (per package.json). Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `award-winner` · `2019` · `puzzle` · `isc` · `browser-game` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/nano-wirebot). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Packabunchas](https://github.com/MattiaFortunati/packabunchas)**

Quality signal: Verified js13kGames 2021 #6 Overall Winner (theme: Space; 46 GitHub stars). Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `award-winner` · `2021` · `puzzle` · `mit` · `browser-game` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/MattiaFortunati/packabunchas). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Black Hole Square](https://github.com/Quinten/black-hole-square)**

Quality signal: Verified js13kGames 2021 #9 Overall Winner (theme: Space; 65 GitHub stars). Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `award-winner` · `2021` · `puzzle` · `pwa` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Quinten/black-hole-square). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[SHUTTLEDECK](https://github.com/arikwex/space-js13k2021)**

Quality signal: Verified js13kGames 2021 #11 Overall Winner (theme: Space; 7 GitHub stars). Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `award-winner` · `2021` · `deckbuilder` · `space` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/arikwex/space-js13k2021). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[First Contact](https://github.com/mvasilkov/space2021)**

Quality signal: Verified js13kGames 2021 #12 Overall Winner (theme: Space; 12 GitHub stars). Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `js13k` · `award-winner` · `2021` · `space` · `gpl-3.0` · `browser-game` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/mvasilkov/space2021). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[OpenSkyscraper](https://github.com/fabianschuiki/OpenSkyscraper)**

Quality signal: 569 GitHub stars; standalone open-source tower simulation game written in C++. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `simulation` · `city-builder` · `tower-sim` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/fabianschuiki/OpenSkyscraper). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[CHOCH](https://github.com/kostik1337/CHOCH)**

Quality signal: 85 GitHub stars AND verified js13kGames 2020 #3 Overall Winner (theme: 404). Graphics driven by a single shader program plus post-processing. Verified license: WTFPL. Sources checked; full reproduction not performed.

Tags: `javascript` · `shaders` · `webgl` · `stealth` · `js13k` · `award-winner` · `2020` · `wtfpl` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/kostik1337/CHOCH). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Stolen Sword](https://github.com/chiaogu/stolen-sword)**

Quality signal: 72 GitHub stars AND verified js13kGames 2020 #5 Overall Winner (theme: 404); later evolved into commercial mobile game Wild Wind. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `action` · `platformer` · `mobile-friendly` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/chiaogu/stolen-sword). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Last Spartan](https://github.com/ferronsays/js13k-TheLastSpartan)**

Quality signal: 83 GitHub stars AND verified js13kGames 2020 #6 Overall Winner (theme: 404). Features procedural battlefields, blocking, charging, and ZzFX audio. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `action` · `hack-and-slash` · `survival` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ferronsays/js13k-TheLastSpartan). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[FOURFOLD](https://github.com/rottencandy/js13k2020)**

Quality signal: 35 GitHub stars AND verified js13kGames 2020 #7 Overall Winner (theme: 404). Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `puzzle` · `platformer` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/rottencandy/js13k2020). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Highway 404](https://github.com/herebefrogs/highway-404)**

Quality signal: 37 GitHub stars AND verified js13kGames 2020 #9 Overall Winner (theme: 404). Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `racing` · `arcade` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/herebefrogs/highway-404). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Connection](https://github.com/fedetibaldo/connection-js13kgames2020)**

Quality signal: 7 GitHub stars AND verified js13kGames 2020 #17 Overall Winner (theme: 404). Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `puzzle` · `js13k` · `award-winner` · `2020` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/fedetibaldo/connection-js13kgames2020). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Sojuz 404](https://github.com/markusfisch/Sojuz404)**

Quality signal: 9 GitHub stars AND verified js13kGames 2020 #18 Overall Winner (theme: 404). Touch-friendly mobile and desktop adventure. Verified license: Unlicense. Sources checked; full reproduction not performed.

Tags: `javascript` · `adventure` · `point-and-click` · `space` · `js13k` · `award-winner` · `2020` · `unlicense` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/markusfisch/Sojuz404). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Norman the Necromancer](https://github.com/danprince/norman-the-necromancer)**

Quality signal: 200 GitHub stars AND verified js13kGames 2022 #3 Overall Winner (theme: Death). Verified license: Unlicense. Sources checked; full reproduction not performed.

Tags: `typescript` · `tactics` · `boss-battles` · `js13k` · `award-winner` · `2022` · `unlicense` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/danprince/norman-the-necromancer). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Infernal Throne](https://github.com/js13kGames/infernal-throne)**

Quality signal: Verified js13kGames 2022 #8 Overall Winner (theme: Death; org mirror repo shows 2 stars). Features coyote time, upgrades, levers, and map screen. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `metroidvania` · `platformer` · `js13k` · `award-winner` · `2022` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/infernal-throne). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Raising Fighting Spirits](https://github.com/IgorFIE/theraisingfightingspirits)**

Quality signal: 17 GitHub stars AND verified js13kGames 2022 #12 Overall Winner (theme: Death). Verified license: ISC (per package.json). Sources checked; full reproduction not performed.

Tags: `javascript` · `card-game` · `strategy` · `js13k` · `award-winner` · `2022` · `isc` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/IgorFIE/theraisingfightingspirits). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Merlin vs Alfonso](https://github.com/js13kGames/merlin-vs-alfonso)**

Quality signal: Verified js13kGames 2023 #2 Overall Winner (theme: 13th Century; org mirror repo shows 2 stars). Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `strategy` · `puzzle` · `isometric` · `js13k` · `award-winner` · `2023` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/merlin-vs-alfonso). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Tiny Yurts](https://github.com/burntcustard/tiny-yurts)**

Quality signal: 62 GitHub stars AND verified js13kGames 2023 #4 Overall Winner (theme: 13th Century). Pure HTML/CSS/SVG-in-JS with Karplus-Strong Web Audio. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `svg` · `strategy` · `path-building` · `js13k` · `award-winner` · `2023` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/burntcustard/tiny-yurts). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Cockatrice](https://github.com/Cockatrice/Cockatrice)**

Built with C++ and Qt, Cockatrice pairs a cheat-resistant server client with offline deck brewing, replay support, and community-driven card database integration.

Tags: `card-game` · `tabletop` · `multiplayer` · `cpp` · `qt`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Cockatrice/Cockatrice). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[KeeperRL](https://github.com/miki151/keeperrl)**

Developed in C++ and also released on Steam, KeeperRL combines villain-side dungeon construction with traditional roguelike raids, modding support, and procedural campaigns.

Tags: `roguelike` · `rpg` · `dungeon` · `strategy` · `cpp` · `original`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/miki151/keeperrl). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Techmino](https://github.com/26F-Studio/Techmino)**

Developed by 26F-Studio under LGPL-3.0, Techmino offers diverse competitive and experimental block-stacking modes with refined controls and visual feedback.

Tags: `puzzle` · `arcade` · `tetris-like` · `original` · `cross-platform`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/26F-Studio/Techmino). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[beatoraja](https://github.com/exch-bms2/beatoraja)**

Supports custom skins, high-precision audio timing, extensive chart formats, and competitive scoring for arcade-style vertical-scrolling rhythm play.

Tags: `rhythm` · `music` · `java` · `libgdx` · `bms`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/exch-bms2/beatoraja). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Kandria](https://github.com/Shirakumo/kandria)**

Built on the Trial engine under the Zlib license, Kandria features fluid platforming combat, rich narrative quests, fishing, and stylized hand-crafted pixel environments.

Tags: `action-rpg` · `platformer` · `indie` · `lisp` · `original` · `steam`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Shirakumo/kandria). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[PySolFC](https://github.com/PySolFC/PySolFC)**

Maintained in Python with Tkinter and optional Kivy/PyGame support, PySolFC includes integrated Freecell/Black Hole solvers, cardsets, sound, and cross-platform portability.

Tags: `card-game` · `solitaire` · `python` · `puzzle` · `cross-platform`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/PySolFC/PySolFC). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Swarm Simulator](https://github.com/swarmsim/swarm)**

Built in CoffeeScript/AngularJS under GPL-3.0, Swarm Simulator popularized deep exponential progression, prestige loops, and transparent spreadsheet-driven balancing.

Tags: `incremental` · `idle` · `browser` · `strategy` · `original`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/swarmsim/swarm). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Massive Decks](https://github.com/Lattyware/massivedecks)**

Written in Elm (client) and TypeScript (backend) under AGPL-3.0, it supports custom decks, house rules, AI bots, spectators, private rooms, and community translations.

Tags: `card-game` · `party` · `multiplayer` · `browser` · `elm` · `typescript`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Lattyware/massivedecks). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[IVAN (Iter Vehemens ad Necem)](https://github.com/Attnam/ivan)**

Community-maintained C++ continuation running on Windows, Linux, macOS, DOS, and WebAssembly with multi-colored lighting and richly emergent survival mechanics.

Tags: `roguelike` · `rpg` · `simulation` · `cpp` · `original`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Attnam/ivan). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Evolution of Trust](https://github.com/ncase/trust)**

Created by Nicky Case with PixiJS and Howler.js, The Evolution of Trust blends narrative pacing, AI tournament simulations, and sandbox controls in a public-domain browser game.

Tags: `game-theory` · `narrative` · `simulation` · `browser` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ncase/trust). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Duelyst (Open Source)](https://github.com/open-duelyst/duelyst)**

Originally developed by Counterplay Games and released into the public domain under CC0-1.0, Duelyst includes full client/server code, handcrafted pixel-art sprites, and competitive tactical gameplay.

Tags: `ccg` · `tactics` · `turn-based` · `strategy` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/open-duelyst/duelyst). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Friday Night Funkin'](https://github.com/FunkinCrew/Funkin)**

Built with HaxeFlixel by The Funkin' Crew, the game supports cross-platform play across Web, desktop, and mobile with a huge community custom-song and mod ecosystem (code Apache-2.0; assets separate).

Tags: `rhythm` · `music` · `haxe` · `haxeflixel` · `moddable` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/FunkinCrew/Funkin). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[We Become What We Behold](https://github.com/ncase/wbwwb)**

Created by Nicky Case with PixiJS and Howler.js, both code and original art are released to the public domain under CC0-1.0 for remixing and classroom or indie study.

Tags: `satire` · `narrative` · `browser` · `javascript` · `pixijs` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ncase/wbwwb). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Parable of the Polygons](https://github.com/ncase/polygons)**

Co-created by Vi Hart and Nicky Case, this browser simulation combines tactile drag-and-drop gameplay with live demographic graphs under CC0-1.0.

Tags: `simulation` · `interactive` · `browser` · `javascript` · `puzzle` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ncase/polygons). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Tanks of Freedom](https://github.com/w84death/Tanks-of-Freedom)**

Built with Godot 2.1 by P1X, Tanks of Freedom delivers cross-platform tactical skirmishes, controller support, and MIT-licensed code and graphics (audio under CC-BY-SA 4.0).

Tags: `turn-based` · `strategy` · `isometric` · `pixel-art` · `godot` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/w84death/Tanks-of-Freedom). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Nothing To Hide](https://github.com/ncase/nothing-to-hide)**

Released by Nicky Case under CC0-1.0, the repository preserves the full playable browser prototype, level design assets, and source code.

Tags: `stealth` · `puzzle` · `browser` · `javascript` · `prototype` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ncase/nothing-to-hide). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Unitystation](https://github.com/unitystation/unitystation)**

Cross-platform and open source under AGPL-3.0, Unitystation eliminates BYOND requirements while supporting networked roles, station disasters, and community servers.

Tags: `multiplayer` · `roleplay` · `sci-fi` · `unity` · `csharp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/unitystation/unitystation). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Starship Olympics](https://github.com/notapixelstudio/starship-olympics)**

Developed in Godot 4 by notapixelstudio, Starship Olympics includes versus, co-op, and solo modes with MIT-licensed source code (assets under CC-BY-NC-SA).

Tags: `party` · `local-multiplayer` · `arcade` · `space` · `godot` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/notapixelstudio/starship-olympics). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Baystation 12](https://github.com/Baystation12/Baystation12)**

Actively maintained on GitHub under AGPL-3.0, Baystation 12 runs complex emergent multiplayer stories aboard a massive research vessel.

Tags: `roleplay` · `sci-fi` · `multiplayer` · `simulation` · `dreammaker` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Baystation12/Baystation12). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Goonstation](https://github.com/goonstation/goonstation)**

One of the oldest and most distinctive community branches of Space Station 13, published on GitHub under CC-BY-NC-SA with rich scripting and custom mechanics.

Tags: `multiplayer` · `sandbox` · `sci-fi` · `roleplay` · `dreammaker` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/goonstation/goonstation). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Synergism](https://github.com/Pseudo-Corp/SynergismOfficial)**

Maintained as an open-source TypeScript web game under the MIT license, Synergism has earned a dedicated community for its intricate late-game mechanics.

Tags: `incremental` · `idle` · `browser` · `typescript` · `strategy` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Pseudo-Corp/SynergismOfficial). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Gish (Open Source)](https://github.com/blinry/gish)**

Released under GPL-2.0 with community-friendly packaging and included starter assets, Gish pioneered soft-body 2D platforming puzzles and momentum combat.

Tags: `physics` · `platformer` · `indie` · `c` · `classic` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/blinry/gish). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[ROTA: Bend Gravity](https://github.com/HarmonyHoney/ROTA)**

Built with Godot 3.6 by HarmonyHoney, ROTA places its core game code and art in the public domain under The Unlicense (excluding third-party addons).

Tags: `puzzle` · `platformer` · `gravity` · `godot` · `cross-platform` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/HarmonyHoney/ROTA). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Coming Out Simulator 2014](https://github.com/ncase/coming-out-simulator-2014)**

Created by Nicky Case and dedicated to the public domain under Unlicense/CC0, featuring branching dialogue trees and CC0 sound effects.

Tags: `narrative` · `visual-novel` · `browser` · `javascript` · `indie` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ncase/coming-out-simulator-2014). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Worlds Upon The Wind](https://github.com/max99x/wutw-public)**

Built in Godot 4 with a C++ GDExtension for map generation, the repo includes full GDScript code, SVG/PSD art sources, and Steam build scripts (audio excluded due to third-party licenses).

Tags: `roguelite` · `deckbuilder` · `card-game` · `godot` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/max99x/wutw-public). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Abuse (1996 SDL2 Port)](https://github.com/antrad/Abuse_1996)**

Originally released under GPL-2.0 for source code, this modern SDL2 port adds custom resolutions, vsync, controller support, and asset extraction tooling.

Tags: `run-and-gun` · `action` · `platformer` · `classic` · `sdl2` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/antrad/Abuse_1996). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[0h n0](https://github.com/Q42/0hn0)**

Companion title to 0h h1, built in vanilla JavaScript and HTML5 as a crisp mobile-friendly logic puzzle with clean procedural board generation.

Tags: `puzzle` · `logic` · `browser` · `javascript` · `minimalist` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Q42/0hn0). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Minilens](https://github.com/KOBUGE-Games/minilens)**

Created in Godot Engine by KOBUGE Games under GPL-3.0, Minilens turns a simple non-jumping movement constraint into clever environmental puzzles.

Tags: `puzzle` · `platformer` · `godot` · `sci-fi` · `indie` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/KOBUGE-Games/minilens). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[A/B Street](https://github.com/a-b-street/abstreet)**

Written in Rust, A/B Street lets players edit lanes, intersections, and traffic signals across real neighborhoods and simulate agent-based traffic impacts.

Tags: `simulation` · `city-builder` · `traffic` · `openstreetmap` · `rust` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/a-b-street/abstreet). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Robocode](https://github.com/robo-code/robocode)**

Long-running competitive AI game with radar scanning, energy management, turret targeting, and community tournaments under the Eclipse Public License v1.0.

Tags: `programming` · `ai` · `battle` · `tank` · `java` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/robo-code/robocode). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Wolfcha](https://github.com/oil-oil/wolfcha)**

Created at the Watcha x ModelScope Global Hackathon, Wolfcha features roles like Seer, Witch, Hunter, and Guard, day/night transitions, lip-sync animation, and real-time voting.

Tags: `social-deduction` · `werewolf` · `ai` · `llm` · `browser` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/oil-oil/wolfcha). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Habitat](https://github.com/Museum-of-Art-and-Digital-Entertainment/habitat)**

Restored by the Museum of Art and Digital Entertainment (The MADE), offering a rare look at the earliest commercial virtual world architecture.

Tags: `mmorpg` · `retro` · `historic` · `virtual-world` · `preservation` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Museum-of-Art-and-Digital-Entertainment/habitat). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[orb.farm](https://github.com/MaxBittker/orb.farm)**

Created by Max Bittker with real-time cellular simulation of light, oxygen, and carbon dioxide cycles inside a circular glass jar.

Tags: `simulation` · `sandbox` · `ecosystem` · `browser` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/MaxBittker/orb.farm). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Mr. Rescue](https://github.com/SimonLarsen/mrrescue)**

Built with LÖVE (Lua) by Tangram Games featuring fast-paced hose mechanics, powerups, and pixel art (code zlib; assets CC-BY-SA-3.0).

Tags: `arcade` · `action` · `pixel-art` · `lua` · `love2d` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/SimonLarsen/mrrescue). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Cortex Command Community Project](https://github.com/cortex-command-community/Cortex-Command-Community-Project)**

Merges the open-sourced engine and game data into an actively maintained AGPL-3.0 repository with bug fixes, mod support, and performance upgrades.

Tags: `action` · `physics` · `destructible` · `sandbox` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/cortex-command-community/Cortex-Command-Community-Project). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Robocode Tank Royale](https://github.com/robocode-dev/tank-royale)**

Built with Kotlin and WebSocket-based bot protocols, offering a modern cross-platform GUI, tournament runner, and extensible API under Apache-2.0.

Tags: `programming` · `ai` · `battle` · `tank` · `kotlin` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/robocode-dev/tank-royale). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Emberwind](https://github.com/operasoftware/Emberwind)**

Published by Opera Software under BSD-3-Clause, bringing rich hand-painted 2D platforming levels and physics directly to web browsers.

Tags: `platformer` · `fantasy` · `html5` · `canvas` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/operasoftware/Emberwind). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Anuto](https://github.com/mjaun/android-anuto)**

Delivers clean, ad-free tactical tower defense with drag-and-drop placement, enhancements, tier upgrades, and multiple maps.

Tags: `tower-defense` · `strategy` · `android` · `java` · `mobile` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/mjaun/android-anuto). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Galaxy of Drones](https://github.com/galaxyofdrones/galaxyofdrones)**

Built with Laravel and Vue.js under the MIT license (artwork CC-BY-NC-SA-4.0; archived March 2021) with procedural galaxies and economic systems.

Tags: `strategy` · `multiplayer` · `space` · `browser` · `vuejs` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/galaxyofdrones/galaxyofdrones). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Classic Blades of Exile](https://github.com/calref/cboe)**

Built from the GPL-2.0 source release of Blades of Exile with modern platform fixes (GitHub repo archived June 2026; development continued on Codeberg).

Tags: `rpg` · `turn-based` · `fantasy` · `level-editor` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/calref/cboe). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Open Realm of Stars](https://github.com/tuomount/Open-Realms-of-Stars)**

Written in Java with CC-BY-SA-3.0 assets and GPL-2.0 code license, offering rich AI opponents and deep galactic empire management.

Tags: `4x` · `strategy` · `space` · `turn-based` · `java` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/tuomount/Open-Realms-of-Stars). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[ArchaicQuest II](https://github.com/ArchaicQuest/ArchaicQuest-II)**

Combines classic MUD depth with a modern web UI, real-time WebSocket chat/combat, and an integrated admin builder under the MIT license.

Tags: `mud` · `rpg` · `multiplayer` · `text-based` · `csharp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ArchaicQuest/ArchaicQuest-II). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Glider PRO](https://github.com/softdorothy/GliderPRO)**

Originally released for classic Macintosh and later open-sourced by Soft Dorothy, Glider PRO includes the full source code for its level-based physics, air-current navigation, and room editor.

Tags: `arcade` · `platformer` · `classic` · `mac` · `c` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/softdorothy/GliderPRO). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Cendric](https://github.com/tizian/Cendric2)**

Released on Steam and itch.io, Cendric separates its RPG overworld and dungeon-style platformer stages with customizable elemental spells. Code is MIT; artwork uses CC BY-NC-SA 4.0.

Tags: `rpg` · `platformer` · `action` · `indie` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/tizian/Cendric2). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Wisdom and/or Madness of the Crowds](https://github.com/ncase/crowds)**

Built with lightweight web technologies under CC0-1.0, players rewire social networks to observe how simple local rules produce wisdom or madness in crowds.

Tags: `simulation` · `interactive` · `puzzle` · `web` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ncase/crowds). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[DungeonRush](https://github.com/rapiz1/DungeonRush)**

Instead of growing a single snake, players recruit a trailing party of heroes with distinct weapons and abilities to survive escalating dungeon waves and bosses.

Tags: `arcade` · `roguelike` · `dungeon` · `snake` · `c` · `sdl2` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/rapiz1/DungeonRush). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[TetraForce](https://github.com/loudsmilestudios/TetraForce)**

TetraForce features synchronized multiplayer zones, enemy AI, item systems, and clean Godot project structure released under the MIT license.

Tags: `rpg` · `action-adventure` · `multiplayer` · `godot` · `gdscript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/loudsmilestudios/TetraForce). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Koi Farm](https://github.com/jobtalle/Koi)**

Players cross-breed koi fish to discover new color patterns and fin markings, store favorites as cards, and curate calm ponds. Distributed under Apache-2.0 with non-commercial asset terms noted in repo.

Tags: `simulation` · `casual` · `procedural` · `web` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jobtalle/Koi). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[2D Platformer Hunter](https://github.com/ta-david-yu/2D-Platformer-Hunter)**

Built with C++ and SDL, this standalone project delivers complete player movement physics, enemy encounters, and stage traversal under the MIT license.

Tags: `platformer` · `action` · `indie` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ta-david-yu/2D-Platformer-Hunter). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Godot 2D Space Game](https://github.com/gdquest-demos/godot-2d-space-game)**

Created by GDQuest as a playable open-source space game with steering AI, docking, resource harvesting, and modular upgrades. Code is MIT; artwork is CC-BY-NC-SA-4.0.

Tags: `space` · `exploration` · `action` · `godot` · `gdscript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/gdquest-demos/godot-2d-space-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Brain/Out](https://github.com/desertkun/brainout)**

Developed in Java, Brain/Out supports real-time online matches, weapon customization, and persistent progression across PC platforms.

Tags: `shooter` · `multiplayer` · `action` · `steam` · `java` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/desertkun/brainout). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Destination Sol](https://github.com/MovingBlocks/DestinationSol)**

Players land seamlessly on planets, mine asteroids, trade, fight rival factions, and upgrade hulls and weapons. Code is Apache-2.0 with CC-BY-4.0 sprites.

Tags: `space` · `shooter` · `arcade` · `rpg` · `java` · `libgdx` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/MovingBlocks/DestinationSol). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Liberation Circuit](https://github.com/linleyh/liberation-circuit)**

Written in C with Allegro 5, Liberation Circuit lets players either command units directly or automate harvesting, construction, and fleet tactics with an embedded compiler.

Tags: `rts` · `programming` · `strategy` · `sci-fi` · `c` · `allegro` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/linleyh/liberation-circuit). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Lexica](https://github.com/lexica/lexica)**

Lexica challenges players to chain adjacent letter tiles on customizable grids across dozens of languages with clean offline play and scoring.

Tags: `puzzle` · `word-game` · `android` · `java` · `f-droid` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/lexica/lexica). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[M.A.R.S. - a ridiculous shooter](https://github.com/thelaui/M.A.R.S.)**

Written in C++ with SFML and OpenGL, M.A.R.S. delivers intense split-screen and bot-supported arena battles across varied sci-fi maps.

Tags: `shooter` · `space` · `multiplayer` · `arcade` · `cpp` · `sfml` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/thelaui/M.A.R.S.). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Andor's Trail](https://github.com/AndorsTrailRelease/andors-trail)**

Actively maintained on GitHub and F-Droid, Andor's Trail offers hundreds of maps, branching quests, character skill progression, and rich itemization completely offline.

Tags: `rpg` · `roguelike` · `fantasy` · `android` · `java` · `f-droid` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/AndorsTrailRelease/andors-trail). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Principia](https://github.com/Bithack/principia)**

Originally released commercially in 2013 as the successor to Apparatus and open-sourced by Bithack AB in 2022 under BSD-3-Clause, Principia is actively maintained by the community.

Tags: `sandbox` · `physics` · `puzzle` · `circuitry` · `cpp` · `lua` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Bithack/principia). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Lix](https://github.com/SimonN/LixD)**

Written in D with Allegro 5 and ENet, Lix releases its code, sprites, levels, and sound effects into the public domain via CC0-1.0.

Tags: `puzzle` · `multiplayer` · `level-editor` · `dlang` · `allegro` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/SimonN/LixD). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Cataclysm (original)](https://github.com/Whales/Cataclysm)**

Open-sourced in C++ under CC-BY-SA-3.0, this foundational roguelike established the crafting, survival, and open-world exploration loop later expanded by the CDDA community.

Tags: `roguelike` · `survival` · `post-apocalyptic` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Whales/Cataclysm). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bastet](https://github.com/fph/bastet)**

Known as the 'bastard' twist on falling-block puzzles, Bastet evaluates possible placements every turn to maximize difficulty while remaining fully playable in terminals.

Tags: `puzzle` · `arcade` · `terminal` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/fph/bastet). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Open Hexagon](https://github.com/vittorioromeo/SSVOpenHexagon)**

Built in C++ with Lua modding support and custom level packs, Open Hexagon offers extreme rhythm-synced difficulty and a rich community level ecosystem.

Tags: `arcade` · `reflex` · `rhythm` · `steam` · `cpp` · `lua` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/vittorioromeo/SSVOpenHexagon). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Wagic, the Homebrew](https://github.com/WagicProject/wagic)**

Originally famous on Sony PSP homebrew, Wagic lets players battle an AI, tweak rulesets, author custom cards, and install community themes offline.

Tags: `card-game` · `strategy` · `ai` · `cross-platform` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/WagicProject/wagic). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Remixed Dungeon](https://github.com/NYRDS/remixed-dungeon)**

Available across Android and desktop, Remixed Dungeon features a Lua-based modding framework, localized UI, and hundreds of custom items and monsters.

Tags: `roguelike` · `rpg` · `dungeon` · `android` · `java` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/NYRDS/remixed-dungeon). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Alien Invasion](https://github.com/cykod/AlienInvasion)**

Created by Pascal Rettig as a clean, playable browser arcade shooter with zero external engine dependencies, sprite sheets, and responsive scaling.

Tags: `arcade` · `shooter` · `space` · `html5` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/cykod/AlienInvasion). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Open Flood](https://github.com/GunshipPenguin/open_flood)**

Distributed on F-Droid under the MIT license, Open Flood provides minimalist, fast-loading turn-based puzzle gameplay with high-score tracking.

Tags: `puzzle` · `casual` · `android` · `java` · `f-droid` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/GunshipPenguin/open_flood). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Legend of Lua](https://github.com/challacade/legend-of-lua)**

Developed by challacade in Lua using the LÖVE2D framework, Legend of Lua provides a complete, readable action-adventure codebase with cross-platform desktop and web builds.

Tags: `action-adventure` · `love2d` · `lua` · `web` · `2d` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/challacade/legend-of-lua). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[DynaDungeons](https://github.com/akien-mga/dynadungeons)**

Maintained by Rémi Verschelde (Akien), DynaDungeons showcases Godot's 2D tilemaps, animations, and local multiplayer gameplay with full GPL-3.0 source and open assets.

Tags: `action` · `arcade` · `multiplayer` · `godot` · `gdscript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/akien-mga/dynadungeons). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Towns](https://github.com/supermalparit/Towns)**

Towns blends town management with underground adventuring and hero provisioning; its source code is available under GPL-3.0 (original game assets remain proprietary).

Tags: `city-builder` · `rpg` · `colony-sim` · `steam` · `indie` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/supermalparit/Towns). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Dolphin Island 2](https://github.com/janmarcano/Dolphin-Island-2)**

Built with Godot 2.1, Dolphin Island 2 delivers classic side-scrolling platforming levels, custom pixel art, and complete MIT-licensed game source code.

Tags: `platformer` · `pixel-art` · `godot` · `indie` · `2d` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/janmarcano/Dolphin-Island-2). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Frozen Bubble](https://github.com/kthakore/frozen-bubble)**

One of the most recognizable open-source desktop games of the 2000s, Frozen Bubble supports solo puzzle packs, two-player local battles, and networked multiplayer under GPL-2.0.

Tags: `arcade` · `puzzle` · `multiplayer` · `classic` · `linux` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/kthakore/frozen-bubble). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bintris](https://github.com/Lallassu/bintris)**

Developed by Lallassu for Linux and Android, Bintris fuses falling-block reflexes with binary arithmetic scoring in a compact GPL-3.0 Go codebase.

Tags: `puzzle` · `arcade` · `go` · `opengl` · `android` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Lallassu/bintris). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Madness Interactive Reloaded](https://github.com/studio-minus/madness-interactive-reloaded)**

Built by Studio Minus with extensible JSON/C# modding support, Madness Interactive Reloaded combines ragdoll combat, custom weapons, and full GPL-3.0 source (assets CC BY 3.0).

Tags: `shooter` · `action` · `moddable` · `csharp` · `2d` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/studio-minus/madness-interactive-reloaded). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[1255 Burgomaster](https://github.com/Areso/1255-burgomaster)**

Developed by Areso, 1255 Burgomaster challenges players to grow a medieval settlement into a thriving town through taxation, construction, and random events under GPL-3.0.

Tags: `city-builder` · `idle` · `browser` · `strategy` · `medieval` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Areso/1255-burgomaster). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Ending](https://github.com/st33d/Ending)**

Originally built by st33d and distributed on itch.io, Ending distills dungeon-crawling tactics into crisp grid-based puzzles with clean GPL-2.0 source code.

Tags: `puzzle` · `roguelike` · `turn-based` · `minimalist` · `2d` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/st33d/Ending). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Mountaincore](https://github.com/rossturner/mountaincore)**

Created by Ross Turner, Mountaincore features subterranean digging, crafting chains, settler AI, and seasonal survival mechanics released under the MIT license.

Tags: `colony-sim` · `management` · `java` · `libgdx` · `steam` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/rossturner/mountaincore). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[SDL Sopwith](https://github.com/fragglet/sdl-sopwith)**

Maintained by Simon Howard (fragglet), SDL Sopwith preserves the classic dogfighting, bombing runs, and retro arcade feel of Sopwith under GPL-2.0.

Tags: `arcade` · `shooter` · `classic` · `sdl` · `c` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/fragglet/sdl-sopwith). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Shadow of the Wyrm](https://github.com/prolog/shadow-of-the-wyrm)**

Actively developed with SDL2 and terminal/SSH support, Shadow of the Wyrm features an expansive overworld, procedural dungeons, deep character creation, and MIT-licensed code.

Tags: `roguelike` · `rpg` · `cpp` · `lua` · `terminal` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/prolog/shadow-of-the-wyrm). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[l'Abbaye des Morts](https://github.com/nevat/abbayedesmorts-gpl)**

Maintained by nevat, this cross-platform GPL-3.0 port (with CC-BY-3.0 assets) brings the tightly designed 13th-century Cathar church platformer to Linux, Windows, and macOS.

Tags: `platformer` · `retro` · `pixel-art` · `c` · `sdl2` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/nevat/abbayedesmorts-gpl). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Mr. Snuggles Dungeon Adventure](https://github.com/unklnik/mr_snuggles_dungeon_adventure)**

Developed by unklnik using raylib-go, Mr. Snuggles Dungeon Adventure ships a complete, readable Go roguelite codebase alongside its live Steam demo and full game release.

Tags: `roguelite` · `action` · `go` · `raylib` · `steam` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/unklnik/mr_snuggles_dungeon_adventure). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Planet Blupi](https://github.com/blupi-games/planetblupi)**

Restored and open-sourced in 2017 under GPL-3.0, Planet Blupi lets players guide yellow robot-like Blupis through puzzle-laden missions involving farming, building, and defense.

Tags: `strategy` · `puzzle` · `isometric` · `classic` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/blupi-games/planetblupi). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Steam Sky](https://github.com/thindil/steamsky)**

Written in Nim with SDL2 by Bartek Jasicki (thindil), Steam Sky combines crew management, aerial combat, trading, crafting, and open-ended survival under GPL-3.0.

Tags: `roguelike` · `steampunk` · `nim` · `sdl2` · `survival` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/thindil/steamsky). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[TECHMANIA](https://github.com/techmania-team/techmania)**

Actively maintained on Windows and iOS/iPadOS, TECHMANIA supports custom skins, community tracks, and full pattern authoring under the MIT license (some bundled sound assets/tracks carry separate terms).

Tags: `rhythm` · `music` · `unity` · `csharp` · `editor` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/techmania-team/techmania). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[City of the Damned](https://github.com/gwathlobal/CotD)**

Developed over nine years by gwathlobal as a continuation of a 7DRL entry, City of the Damned features 13 distinct character classes, 12 mission types, and a dynamic faction campaign under GPL-3.0.

Tags: `roguelike` · `turn-based` · `common-lisp` · `ascii` · `sdl2` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/gwathlobal/CotD). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bitty Knight](https://github.com/unklnik/bitty_knight)**

Built by unklnik using raylib-go, Bitty Knight offers a compact, complete MIT-licensed codebase for an indie arcade action game released on Steam.

Tags: `action` · `arcade` · `go` · `raylib` · `steam` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/unklnik/bitty_knight). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Half-Earth Socialism](https://github.com/frnsys/half_earth)**

Companion game to the book Half-Earth Socialism, built as an open-source playable strategy sim where players balance energy, agriculture, biodiversity, and politics under AGPL-3.0.

Tags: `strategy` · `simulation` · `web` · `climate` · `indie` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/frnsys/half_earth). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[.Forty-Five](https://github.com/blueUserRed/forty-five)**

Developed in Kotlin and LibGDX with 100% hand-drawn art, .Forty-Five features over 50 unique bullet cards, procedural biomes, and zero microtransactions under GPL-3.0.

Tags: `deckbuilder` · `roguelite` · `kotlin` · `libgdx` · `steam` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/blueUserRed/forty-five). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Curvytron](https://github.com/Curvytron/curvytron)**

Curvytron is a fast-paced multiplayer HTML5/Canvas curve game where players steer glowing trails through tight gaps and dodge opponents across curvytron.com; MIT licensed.

Tags: `multiplayer` · `browser` · `arcade` · `html5` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Curvytron/curvytron). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Death and Taxes](https://github.com/oakwarrior/DeathAndTaxes)**

Death and Taxes casts you as a Grim Reaper deciding who lives and dies each day, balancing corporate quotas against the fate of humanity; debut Unity commercial hit (26k+ copies sold at source release) open-sourced under MIT (code only).

Tags: `narrative` · `simulation` · `unity` · `steam` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/oakwarrior/DeathAndTaxes). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Stealth Roguelike (kiedtl)](https://github.com/kiedtl/roguelike)**

A compact open-source ASCII stealth roguelike designed for terminal play under GPL-3.0, emphasizing evasion, positioning, and turn-based dungeon exploration.

Tags: `roguelike` · `stealth` · `terminal` · `ascii` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/kiedtl/roguelike). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Gooboo](https://github.com/Tendsty/gooboo)**

Gooboo is an actively developed open-source web incremental game combining interconnected progression loops with prestige systems and long-term optimization under GPL-3.0.

Tags: `idle` · `incremental` · `browser` · `strategy` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Tendsty/gooboo). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Shmup (Phaser)](https://github.com/Chmood/shmup)**

Built in JavaScript with the Phaser framework, Chmood's Shmup pairs procedurally generated scrolling terrain with varied enemy attack salvos under the MIT license.

Tags: `shmup` · `roguelike` · `phaser` · `browser` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Chmood/shmup). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bitfighter](https://github.com/bitfighter/bitfighter)**

Bitfighter is an active cross-platform C++/SDL2 arena shooter featuring Capture the Flag, Rabbit, Nexus, custom zones, bot AI, and an integrated level editor under GPL-2.0.

Tags: `shooter` · `multiplayer` · `space` · `sdl2` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/bitfighter/bitfighter). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Stuntcat](https://github.com/pygame/stuntcat)**

Stuntcat was built collaboratively by the Pygame community to showcase Pygame 2 across Windows, Linux, and macOS under LGPL-2.1.

Tags: `arcade` · `pygame` · `python` · `community` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pygame/stuntcat). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Children of Ur](https://github.com/ChildrenOfUr/coUclient)**

Children of Ur is a multiplayer browser game reviving the whimsical social crafting world of Glitch with open-source client code under the MIT license (archived repo).

Tags: `mmorpg` · `social` · `browser` · `dart` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ChildrenOfUr/coUclient). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[CivClicker](https://github.com/deathraygames/civ-clicker)**

CivClicker (maintained by deathraygames from Katherine Stark & Scott A. Colcord's original) is a foundational open-source idle strategy game under GPL-3.0.

Tags: `incremental` · `idle` · `civilization` · `browser` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/deathraygames/civ-clicker). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Azimuth](https://github.com/mdsteele/azimuth)**

Azimuth is a complete C/SDL2/OpenGL exploration action-adventure inspired by classic Metroidvanias, featuring crisp vector art, bosses, and CC-BY 4.0 music under GPL-3.0.

Tags: `metroidvania` · `action` · `vector` · `sdl2` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/mdsteele/azimuth). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Enchanted Fortress](https://github.com/subchannel13/EnchantedFortress)**

Enchanted Fortress is a Java/Android tactical game combining fortress building with spell-assisted defense under LGPL-3.0.

Tags: `strategy` · `android` · `f-droid` · `java` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/subchannel13/EnchantedFortress). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Maelstrom](https://github.com/libsdl-org/Maelstrom)**

Maelstrom is Ambrosia Software's iconic fast-paced arcade shooter, maintained as an open-source cross-platform title under GPL-2.0 (artwork CC BY 3.0) across Steam, mobile, and Web.

Tags: `arcade` · `shooter` · `sdl` · `steam` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/libsdl-org/Maelstrom). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Shark Game](https://github.com/Cirrial/SharkGame)**

Shark Game is a beloved HTML/CSS/JS incremental adventure with deep aquatic progression trees and multiple biomes under the MIT license (archived Sep 2025).

Tags: `idle` · `incremental` · `browser` · `html5` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Cirrial/SharkGame). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Epicinium](https://github.com/abunchofhacks/Epicinium)**

Developed by Dutch worker cooperative A Bunch of Hacks, Epicinium blends simultaneous turn resolution with ecological warfare and open-source code under AGPL-3.0.

Tags: `strategy` · `turn-based` · `multiplayer` · `steam` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/abunchofhacks/Epicinium). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Savage Wheels](https://github.com/kenamick/savagewheels)**

Savage Wheels features selectable vehicles, driver backstories, AI melee battles, and local 2-player hotseat destruction built in C++/SDL under the MIT license.

Tags: `racing` · `arcade` · `demolition` · `multiplayer` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/kenamick/savagewheels). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Ardentryst](https://github.com/ardentryst/ardentryst)**

Ardentryst pairs hand-painted fantasy art, two playable protagonists, spellcasting, and platforming combat under GPL-3.0 (media under Creative Commons).

Tags: `rpg` · `platformer` · `pygame` · `python` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ardentryst/ardentryst). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Li-Ri](https://github.com/petitlapin/Li-Ri)**

Li-Ri is a cross-platform fork of Ri-li bringing the classic wooden train arcade game to Windows, Linux, macOS, and Android under GPL-3.0.

Tags: `arcade` · `casual` · `family` · `cross-platform` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/petitlapin/Li-Ri). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Hurrican](https://github.com/NebuPookins/hurrican)**

Hurrican (SDL/OpenGL-ES port of Poke53280's freeware hit) delivers tight classic run-and-gun action with weapons, power-ups, and a level editor under the MIT license.

Tags: `platformer` · `run-and-gun` · `action` · `sdl` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/NebuPookins/hurrican). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Deer Portal](https://github.com/deerportal/deerportal)**

Deer Portal is an actively maintained C++17/SFML 3.0 game featuring 0-4 player modes, dynamic seasons, AI opponents, and Debian packaging under zlib.

Tags: `board-game` · `card-game` · `strategy` · `sfml` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/deerportal/deerportal). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Argentum Online Web](https://github.com/dcatanzaro/argentumonlineweb-servidor)**

Argentum Online Web continues Argentina's classic 1999 open-source MMORPG lineage with GPL-3.0 server code powering browser-accessible online play.

Tags: `mmorpg` · `rpg` · `browser` · `server` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/dcatanzaro/argentumonlineweb-servidor). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Liquid War 5](https://github.com/ufoot/liquidwar5)**

Invented by Thomas Colcombet and maintained by ufoot, Liquid War 5 is a Debian-packaged original-rules strategy arcade game with network play under GPL-2.0.

Tags: `strategy` · `arcade` · `multiplayer` · `original` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ufoot/liquidwar5). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Isleward](https://github.com/hayate891/isleward)**

Isleward blends traditional turn-based roguelike exploration with persistent online parties, loot, and community plugins under AGPL-3.0.

Tags: `roguelike` · `mmo` · `browser` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/hayate891/isleward). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Me and My Shadow](https://github.com/acmepjz/meandmyshadow)**

Me and My Shadow includes 40+ levels across two packs, 18 block types, a built-in level editor, and original music under GPL-3.0 (archived Mar 2025).

Tags: `puzzle` · `platformer` · `level-editor` · `sdl2` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/acmepjz/meandmyshadow). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Zanthor](https://github.com/pygame/zanthor)**

Hosted under the official pygame GitHub organization, Zanthor blends quirky castle-siege action with Python/Pygame physics under GPL-2.0.

Tags: `action` · `pygame` · `python` · `pyweek` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pygame/zanthor). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[PlanetCon](https://github.com/dftec-es/planetcon)**

PlanetCon is a lightweight standalone Android TBS game focusing on fleet expansion and tactical planet capture under GPL-3.0.

Tags: `strategy` · `turn-based` · `android` · `space` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/dftec-es/planetcon). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Peg-E](https://github.com/gottcode/peg-e)**

Created by Graeme Gott, Peg-E is a polished, mature desktop puzzle game with undo/redo, custom themes, and procedural solvable boards under GPL-3.0.

Tags: `puzzle` · `qt` · `desktop` · `casual` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/gottcode/peg-e). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Spectral Horn](https://github.com/js13kGames/spectral-horn)**

js13kGames 2026 #1 Overall & #1 Innovation winner (out of 317 entries) by Filip Paulu (@ingSlonik). Real-time 24-bounce analytical raytracer with Web Audio synthesis in 13 KB. Verified MIT License in README.

Tags: `js13k-2026` · `winner` · `puzzle` · `physics` · `optics` · `mit` · `open-source`. Source reviewed: 2026-12-21. Further reading: [Play / Entry page](https://js13kgames.com/2026/games/spectral-horn)

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/spectral-horn). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Catculus](https://github.com/anttihaavikko/catculus)**

js13kGames 2025 #6 Overall winner (197 entries) by Antti Haavikko. Verified MIT License in README.

Tags: `js13k-2025` · `winner` · `puzzle` · `mit` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/anttihaavikko/catculus). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bevy Jam 5 Bullet Heaven](https://github.com/robertdodd/bevy_jam_5)**

Bevy Jam #5 submission (July 2024) by @robertdodd. Multi-licensed Apache-2.0, MIT, and CC0-1.0 verified via GitHub license badges.

Tags: `bevy` · `rust` · `bevy-jam-5` · `bullet-heaven` · `mit` · `apache-2` · `cc0` · `open-source`. Source reviewed: 2026-12-21. Further reading: [Play / Entry page](https://robertdodd.itch.io/bevy-jam-5-reverse-bullet-hell)

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/robertdodd/bevy_jam_5). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[GGJ2026 (Cynichill)](https://github.com/Cynichill/GGJ2026)**

Global Game Jam 2026 entry by @Cynichill. Verified MIT License (Copyright 2026 Cynichill).

Tags: `ggj-2026` · `global-game-jam` · `mit` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Cynichill/GGJ2026). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[The Stopbuck (GMTK 2025)](https://github.com/elliotfontaine/gmtk-2025-submission)**

GMTK Game Jam 2025 submission by @elliotfontaine. Code explicitly verified MIT License in README.

Tags: `gmtk-2025` · `gamejam` · `mit` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/elliotfontaine/gmtk-2025-submission). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[LD57-Game (HugoEnzo)](https://github.com/HugoEnzo/LD57-Game)**

Ludum Dare 57 submission by @HugoEnzo. Verified MIT License badge on GitHub.

Tags: `ludum-dare` · `ld57` · `mit` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/HugoEnzo/LD57-Game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Algorithm Tower](https://github.com/Obidoe/GameOff2025)**

GitHub Game Off 2025 submission by @Obidoe. Verified GPL-3.0 License badge on GitHub.

Tags: `game-off-2025` · `python` · `pygame-ce` · `gpl-3` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Obidoe/GameOff2025). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Godot Wild Jam 26: Bloodbath (leovct/games)](https://github.com/leovct/games)**

Published by @leovct (4 stars), verified MIT license badge on GitHub. Note: multi-prototype repo included only as low-priority reference.

Tags: `godot` · `godot-wild-jam` · `mit` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/leovct/games). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Quiet Grid](https://github.com/lendl/quiet-grid)**

Updated Dec 2026 (60 stars noted in awesome-android-games). Verified GPL-3.0 license in directory.

Tags: `puzzle` · `kotlin` · `compose-multiplatform` · `offline` · `gpl-3` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/lendl/quiet-grid). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Solaris](https://github.com/solaris-games/solaris)**

Verified directly from LICENSE: GNU GPL-3.0.

Tags: `strategy` · `space` · `multiplayer` · `steam` · `gpl-3` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/solaris-games/solaris). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Fields of Everplast](https://github.com/WraithWinterly/Fields-of-Everplast)**

Verified MIT License for scripts/art; sounds/music CC0 / Public Domain.

Tags: `platformer` · `godot` · `speedrun` · `steam` · `mit` · `cc0` · `open-source`. Source reviewed: 2026-12-21. Further reading: [Website / Store / Demo](https://store.steampowered.com/app/1896630/Everplast/)

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/WraithWinterly/Fields-of-Everplast). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Rider From Outer Space](https://github.com/juan-burtet/RiderFromOuterSpace)**

Verified GPL-3.0 license badge on GitHub.

Tags: `run-and-gun` · `action` · `godot` · `gpl-3` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/juan-burtet/RiderFromOuterSpace). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Tiny Crate](https://github.com/HarmonyHoney/tiny_crate)**

Public-domain Godot platformer where players lift, throw, and stack crates to solve tight precision levels.

Tags: `godot` · `puzzle` · `platformer` · `unlicense` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/HarmonyHoney/tiny_crate). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[SNKRX](https://github.com/a327ex/SNKRX)**

Quality signal: 2,024 GitHub stars; hit commercial indie roguelite open-sourced in Lua/LÖVE2D. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `lua` · `love2d` · `roguelite` · `arcade` · `shooter` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/a327ex/SNKRX). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Angband](https://github.com/angband/angband)**

Quality signal: 1.6k GitHub stars; foundational procedural dungeon crawler actively maintained through v4.2.6. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `c` · `roguelike` · `dungeon-crawler` · `procedural` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/angband/angband). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Zemeroth](https://github.com/ozkriff/zemeroth)**

Quality signal: 1.5k GitHub stars; complete turn-based tactical combat loop in Rust. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `rust` · `2d` · `tactics` · `turn-based` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ozkriff/zemeroth). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Evolve Idle](https://github.com/pmotschmann/Evolve)**

Quality signal: 1.3k GitHub stars; highly rated browser incremental game with extensive tech trees and prestige layers. License marked license_to_verify. Sources checked; full reproduction not performed.

Tags: `javascript` · `incremental` · `idle` · `browser-game` · `strategy` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pmotschmann/Evolve). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Suroi](https://github.com/HasangerGames/suroi)**

Quality signal: 525 GitHub stars; active live multiplayer web game (suroi.io) demonstrating modern PixiJS + WebSocket architecture. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `typescript` · `pixijs` · `battle-royale` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/HasangerGames/suroi). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Roboden](https://github.com/quasilyte/roboden-game)**

Quality signal: 487 GitHub stars; #1 starred original game under GitHub's Go game topic. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `go` · `ebitengine` · `rts` · `strategy` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/quasilyte/roboden-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Endgame: Singularity](https://github.com/singularity/singularity)**

Quality signal: 422 GitHub stars; beloved open-source strategy simulation in Python. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `python` · `strategy` · `simulation` · `ai` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/singularity/singularity). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Space Company](https://github.com/sparticle999/SpaceCompany)**

Playable directly in the browser via GitHub Pages, Space Company spans solar exploration, fleet building, and faction diplomacy (license to verify in root repository).

Tags: `incremental` · `idle` · `space` · `browser` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/sparticle999/SpaceCompany). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Burning Knight](https://github.com/egordorichev/BurningKnight)**

Quality signal: 343 GitHub stars; complete indie roguelike by Egor Dorichev. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `csharp` · `2d` · `roguelike` · `action` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/egordorichev/BurningKnight). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[AAAAXY](https://github.com/divVerent/aaaaxy)**

Quality signal: 309 GitHub stars; remarkably original non-Euclidean puzzle platformer. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `go` · `2d` · `puzzle` · `platformer` · `non-euclidean` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/divVerent/aaaaxy). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[X-Moto](https://github.com/xmoto/xmoto)**

Quality signal: 167 GitHub stars; iconic FOSS physics platformer maintained since 2005 with downloadable community levels. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `cpp` · `physics` · `platformer` · `racing` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/xmoto/xmoto). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[A Key(s) Path](https://github.com/geegaz/A-Key-s-Path)**

Quality signal: GMTK Game Jam 2020 winner with tightly designed key-control puzzle mechanics. License marked license_to_verify. Sources checked; full reproduction not performed.

Tags: `puzzle` · `platformer` · `gmtk` · `jam-winner` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/geegaz/A-Key-s-Path). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Canabalt (HaxeFlixel)](https://github.com/ninjamuffin99/canabalt-hf)**

Maintained by ninjamuffin99, this repository targets modern cross-platform builds closely matching the original Flash release while referencing assets in a companion repository.

Tags: `runner` · `arcade` · `platformer` · `haxe` · `haxeflixel` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ninjamuffin99/canabalt-hf). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Word War vi](https://github.com/smcameron/wordwarvi)**

Quality signal: 107 GitHub stars; classic Linux indie arcade shooter written in C. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `c` · `linux` · `shmup` · `arcade` · `retro` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/smcameron/wordwarvi). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[osu!](https://github.com/ppy/osu)**

Quality signal: 19.7k GitHub stars; one of the largest open-source rhythm game ecosystems in the world. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `csharp` · `rhythm` · `audio` · `multiplayer` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ppy/osu). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[GearHead Caramel](https://github.com/jwvhewitt/gearhead-caramel)**

License verified as Apache-2.0.

Tags: `open-source` · `game`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jwvhewitt/gearhead-caramel). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[OpenNotrium](https://github.com/verhoevenv/OpenNotrium)**

License verified as GPL-3.0.

Tags: `open-source` · `game`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/verhoevenv/OpenNotrium). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Last Colony](https://github.com/adityaravishankar/last-colony)**

License verified as GPL-2.0.

Tags: `open-source` · `game`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/adityaravishankar/last-colony). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Scenario](https://www.scenario.com/)**

Scenario provides hosted image, video, 3D and audio workflows, custom-model training, a REST API and an official beta MCP interface. Inspect each model schema before submission; MCP model_run can return an unfinished job rather than output assets. The documented job_cancel cannot cancel jobs created by model_run or workflow_run. Integration examples do not include the full hosted service or a complete game project.

Tags: `Art direction` · `Style consistency` · `Character consistency` · `Batch assets` · `Commercial service`. Source reviewed: 2026-10-18. Further reading: [API documentation](https://docs.scenario.com/) · [Official beta MCP operations](https://mcp.scenario.com/docs/tools/model-run) · [Job cancellation scope](https://mcp.scenario.com/docs/tools/job-cancel)

- **Demo · interactive:** [Asset generation app](https://app.scenario.com/). Hosted creative tool requiring an account; this is an asset workspace, not a playable game.
- **Source · sdk:** [Unity integration source](https://github.com/scenario-labs/Scenario-Unity). Public Unity integration plugin; hosted model source and a complete game project are not included.
- **Tutorial · tutorial:** [Consistent game asset pipeline](https://docs.scenario.com/get-started/documentation/integrating-with-applications-real-world-scenarios#1-game-asset-pipeline--batch-generation-with-style-consistency). Official walkthrough for custom style training, batch generation, and asset delivery.

**[Pixelorama](https://github.com/Orama-Interactive/Pixelorama)**

Keep idle and run cycles in separate frame tags. Export a sprite sheet, then set the same frame size and playback speed in your game so the loop matches the editor preview.

Tags: `Pixel art` · `Frame animation` · `Sprite sheets` · `Open source`. Source reviewed: 2026-12-03. Further reading: [Product website](https://pixelorama.org/)

**[LDtk](https://ldtk.io/)**

Paint a collision grid, let rules choose the visible terrain tiles, then add spawn points and triggers as entities. The exported JSON keeps the level layout and gameplay properties together for the engine importer.

Tags: `Tilemaps` · `Level editor` · `Auto-tiles` · `JSON`. Source reviewed: 2026-12-03.

**[TexturePacker](https://www.codeandweb.com/texturepacker)**

Import a folder of animation frames and choose the format your engine expects. Publish the packed texture and its data file together so the loader can find trimmed or rotated sprites by name.

Tags: `Sprite sheets` · `Texture atlases` · `Packing`. Source reviewed: 2026-12-03. Further reading: [Texture atlas settings](https://www.codeandweb.com/texturepacker/documentation/texture-settings)

**[Rive](https://rive.app/game-ui)**

Build a health bar with normal and low-health states in the Rive editor. Export the .riv file and bind its state to game data with the Rive runtime for your engine.

Tags: `Vector animation` · `State machines` · `HUD` · `Game UI`. Source reviewed: 2026-12-03. Further reading: [Unity runtime](https://rive.app/docs/game-runtimes/unity/unity) · [Unreal Engine runtime](https://rive.app/docs/game-runtimes/unreal/unreal)

**[Krita](https://krita.org/en/)**

Separate a platform backdrop into foreground and background layers for parallax, or animate a hit effect frame by frame and render transparent PNGs for your engine.

Tags: `Digital painting` · `Hand-drawn animation` · `Image sequences` · `Open source`. Source reviewed: 2026-12-03. Further reading: [Render animation](https://docs.krita.org/en/reference_manual/render_animation.html)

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

**[ComfyUI](https://docs.comfy.org/)**

Use a checkpoint, prompt nodes, and a sampler to make a small batch of concept variations. Save the workflow with the selected image and record the checkpoint, seed, and any custom nodes so a teammate can recreate the setup. ComfyUI runs locally or in the cloud. Check model and node terms separately before using an output in a shipped game.

Tags: `Image generation` · `Node graph` · `Texture generation` · `Asset workflow`. Source reviewed: 2026-12-10. Further reading: [First text-to-image workflow](https://docs.comfy.org/get_started/first_generation) · [ComfyUI source and installation options](https://github.com/Comfy-Org/ComfyUI)

</details>

### Tutorial

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [LDtk · Turn a painted grid into tiles](https://ldtk.io/docs/general/auto-layers/) | Paint terrain values and let a rule choose which tile appears at their edges. | Guides & examples | Assets / Scenes |
| [LDtk · Lay out a grid of connected rooms](https://ldtk.io/docs/general/world/) | Arrange separate rooms on a shared grid and read their world positions from an LDtk project. | Guides & examples | Planning / Scenes |
| [Tiled · Apply sewer map rules](https://doc.mapeditor.org/en/stable/manual/automapping/) | Edit a working map and see how Tiled’s rule maps turn matching patterns into finished tiles. | Guides & examples | Assets / Scenes |
| [Defold · Resize a nine-slice panel](https://defold.com/examples/gui/slice9/) | Stretch a GUI panel to different sizes while preserving its decorated corners. | Guides & examples | Assets / Scenes |
| [PixiJS · Render a bitmap-font label](https://pixijs.com/8.x/examples?example=text_bitmap_xml) | Load bitmap glyphs and their metrics to draw a label from a font atlas. | Guides & examples | Assets / Coding |
| [PixiJS · Animate a graphics mask](https://pixijs.com/8.x/examples?example=graphics_mask_animation) | Reveal only the portion of a scene covered by a moving graphics mask. | Guides & examples | Assets / Coding |
| [Godot · Weight a cutout character to bones](https://docs.godotengine.org/en/4.7/tutorials/animation/2d_skeletons.html) | Turn a supplied character sheet into cutout polygons that bend with a 2D skeleton. | Guides & examples | Assets / Scenes |
| [Spine · Build a stretchable limb](https://esotericsoftware.com/spine-examples-stretchyman) | Study how a two-bone IK target, a path and mesh weights work together on a cartoon leg. | Guides & examples | Assets / Scenes |
| [GDevelop · Scroll a layered background](https://gdevelop.io/game-example/free/parallax-scrolling) | Move background layers at different speeds to suggest depth in a side-scrolling scene. | Guides & examples | Assets / Scenes |
| [Phaser · Emit particles around shape outlines](https://phaser.io/oss/examples/v4.1.0/game%20objects/particle%20emitter/view/add-emit-zone) | Make one particle emitter trace a circle, ellipse, rectangle, line and triangle. | Guides & examples | Assets / Coding |
| [Godot · Animate a sprite with a shader](https://docs.godotengine.org/en/4.7/tutorials/shaders/your_first_shader/your_first_2d_shader.html) | Write a fragment function for a sprite’s color and a vertex function for circular movement. | Guides & examples | Assets / Coding |
| [Bevy · Draw a star from colored vertices](https://bevy.org/examples/2d-rendering/mesh2d-manual/) | Build an indexed 2D star mesh and render colors stored on its vertices. | Guides & examples | Assets / Coding |
| [Phaser 4 · Pack a walk cycle](https://www.codeandweb.com/texturepacker/tutorials/how-to-create-sprite-sheets-for-phaser) | Pack the supplied character frames into a sprite atlas and play a walk cycle in Phaser 4. | Guides & examples | Assets / Coding |
| [Aseprite · Batch-export a pixel atlas](https://aseprite.org/docs/cli/#data) | Pack pixel animation frames into a PNG and write their frame rectangles and timing into JSON. | Guides & examples | Assets / Coding |
| [Krita · Draw a walk cycle frame by frame](https://docs.krita.org/en/user_manual/animation.html) | Draw contact and passing poses, then use onion skins to fill in the steps between them. | Guides & examples | Assets |
| [Tiled · Draw collision shapes on tiles](https://doc.mapeditor.org/en/stable/manual/editing-tilesets/#tile-collision-editor) | Author reusable collision geometry on tiles for walls, floors and slopes. | Guides & examples | Assets / Scenes |
| [Spine · Assemble a modular avatar](https://esotericsoftware.com/spine-examples-mix-and-match) | Dress one animated skeleton with separate skins for hair, clothes and accessories. | Guides & examples | Assets / Scenes |
| [Rive · Send pointer input to vector artwork](https://github.com/rive-app/rive-unity-examples/tree/main/getting-started) | Use a Unity sample scene to connect the pointer to listeners inside a Rive artboard. | Guides & examples | Assets / Coding |
| [Godot · Cast shadows from 2D shapes](https://store.godotengine.org/asset/godot-foundation/lights-and-shadows-2d-demo/) | Compare how 2D lights and occluder outlines shape shadows in a working scene. | Guides & examples | Assets / Scenes |
| [SpriteKiln · First character](https://github.com/LucasJRamos/spritekiln/blob/main/docs/tutorials/first-character.md) · 2026 | Build an animated character from a procedural description and export a pixel-art sprite sheet for your engine. | Guides & examples | Assets |
| [ComfyUI · Save and reopen a concept-art workflow](https://docs.comfy.org/get_started/first_generation) | Build a small text-to-image workflow, generate a 512 × 512 concept sketch, and recover the graph from its PNG. | Guides & examples | Assets |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[LDtk · Turn a painted grid into tiles](https://ldtk.io/docs/general/auto-layers/)**

Open the AutoLayers_1_basic sample, select its IntGrid layer and inspect a rule’s neighborhood pattern. Alter the grid in the level, then change the pattern or output tile and compare the generated layer.

Tags: `LDtk` · `IntGrid` · `Auto-tiles` · `Rule patterns`. Source reviewed: 2026-12-03. Further reading: [Basic auto-layer project](https://github.com/deepnight/ldtk/blob/master/app/extraFiles/samples/AutoLayers_1_basic.ldtk)

**[LDtk · Lay out a grid of connected rooms](https://ldtk.io/docs/general/world/)**

Open WorldMap_GridVania_layout in LDtk. Move and resize a level using the world grid as a guide, then compare its world coordinates and dimensions in the saved project. The layout documentation also illustrates free placement for irregular maps.

Tags: `LDtk` · `GridVania` · `Room layout` · `World coordinates`. Source reviewed: 2026-12-03. Further reading: [GridVania world sample](https://github.com/deepnight/ldtk/blob/master/app/extraFiles/samples/WorldMap_GridVania_layout.ldtk)

**[Tiled · Apply sewer map rules](https://doc.mapeditor.org/en/stable/manual/automapping/)**

Download the sewer_automap example with sewers.tmx, rules.txt and its numbered rule maps. Examine an input/output pair and run AutoMap on the working map. Change one local pattern and run it again to see exactly where the rule applies.

Tags: `Tiled 1.12` · `Automapping` · `Rule maps` · `Level art`. Source reviewed: 2026-12-03. Further reading: [Sewer project and rule maps](https://github.com/mapeditor/tiled/tree/master/examples/sewer_automap)

**[Defold · Resize a nine-slice panel](https://defold.com/examples/gui/slice9/)**

The downloadable Defold project starts with a 90 × 91 pixel image and a GUI box node. Inspect its four slice margins and run the size animation. Try changing a margin and compare the corners, borders and center as the panel expands.

Tags: `Defold` · `Nine-slice` · `GUI panels` · `Responsive art`. Source reviewed: 2026-12-03. Further reading: [Download the sample project](https://github.com/defold/examples/releases/latest/download/gui_slice9.zip)

**[PixiJS · Render a bitmap-font label](https://pixijs.com/8.x/examples?example=text_bitmap_xml)**

Run the Bitmap XML example in the PixiJS 8 gallery. Inspect how it loads the bitmap font before constructing BitmapText, then change the text or font size. The accompanying guide explains how the font family, glyph coverage and atlas resolution affect the result.

Tags: `PixiJS 8` · `Bitmap fonts` · `Glyph atlas` · `Game UI`. Source reviewed: 2026-12-03. Further reading: [Bitmap font loading and glyph coverage](https://pixijs.com/8.x/guides/components/scene-objects/text/bitmap)

**[PixiJS · Animate a graphics mask](https://pixijs.com/8.x/examples?example=graphics_mask_animation)**

Open the Mask animation example in the PixiJS 8 gallery and inspect the Graphics object used as the mask. Change its shape or animation, then check which parts of the underlying artwork become visible as the mask moves.

Tags: `PixiJS 8` · `Graphics masks` · `2D compositing` · `Animation`. Source reviewed: 2026-12-03. Further reading: [PixiJS scene objects and masks](https://pixijs.com/8.x/guides/components/scene-objects)

**[Godot · Weight a cutout character to bones](https://docs.godotengine.org/en/4.7/tutorials/animation/2d_skeletons.html)**

Use the guide’s gBot pieces and assembled reference in Godot 4.7. Trace the polygons, arrange the pieces and build a Skeleton2D. Assign vertex weights and rotate a joint to see where a hard seam or a soft bend needs adjustment.

Tags: `Godot 4.7` · `2D skinning` · `Polygon2D` · `Bone weights`. Source reviewed: 2026-12-03. Further reading: [Download the character parts](https://docs.godotengine.org/en/4.7/_downloads/411d24b75fb71e4ae65083a28435826d/gBot_pieces.png)

**[Spine · Build a stretchable limb](https://esotericsoftware.com/spine-examples-stretchyman)**

Download Stretchyman for the matching Spine Professional editor. Move the rear leg’s IK target, compare its behavior with Stretch enabled and inspect the path-constrained bones that carry the mesh. The annotated project shows how the animator controls the limb with a small set of handles.

Tags: `Spine Professional` · `2D rigging` · `Path constraints` · `Stretch IK`. Source reviewed: 2026-12-03. Further reading: [Spine path constraints](https://esotericsoftware.com/spine-path-constraints)

**[GDevelop · Scroll a layered background](https://gdevelop.io/game-example/free/parallax-scrolling)**

Open the editable Parallax scrolling template in GDevelop and play the scene. Compare the foreground’s motion against a distant layer, then inspect the events and change one layer’s movement. Replay the same section to judge the new depth effect.

Tags: `GDevelop` · `Parallax` · `Layered backgrounds` · `Side scrolling`. Source reviewed: 2026-12-03. Further reading: [Tiled sprite object](https://wiki.gdevelop.io/gdevelop5/objects/tiled_sprite/)

**[Phaser · Emit particles around shape outlines](https://phaser.io/oss/examples/v4.1.0/game%20objects/particle%20emitter/view/add-emit-zone)**

The editable Phaser 4.1 example gives one emitter five edge zones and a colored flare atlas. Change the number of sampled points or the dimensions of a shape, then replay the scene to compare particle spacing around each outline.

Tags: `Phaser 4.1` · `Particle emitters` · `Edge zones` · `Geometry`. Source reviewed: 2026-12-03. Further reading: [Example JavaScript source](https://github.com/phaserjs/examples/blob/master/public/src/game%20objects/particle%20emitter/add%20emit%20zone.js)

**[Godot · Animate a sprite with a shader](https://docs.godotengine.org/en/4.7/tutorials/shaders/your_first_shader/your_first_2d_shader.html)**

Assign a ShaderMaterial to a Sprite2D in Godot 4.7. Sample the sprite texture, expose a uniform and change it from a script. Add a vertex offset driven by TIME and compare the movement with the sprite’s unchanged node transform.

Tags: `Godot 4.7` · `CanvasItem shader` · `Sprite materials` · `Vertex animation`. Source reviewed: 2026-12-03. Further reading: [CanvasItem shader reference](https://docs.godotengine.org/en/4.7/tutorials/shaders/shader_reference/canvas_item_shader.html)

**[Bevy · Draw a star from colored vertices](https://bevy.org/examples/2d-rendering/mesh2d-manual/)**

Run Bevy’s Manual Mesh 2D example and inspect the Rust star builder. Compare its center and outline vertices, triangle indices and color buffer. Adjust a point or its color and follow the custom rendering pipeline to the final shape.

Tags: `Bevy` · `2D meshes` · `Vertex color` · `Rust`. Source reviewed: 2026-12-03. Further reading: [Bevy WebGPU version](https://bevy.org/examples-webgpu/2d-rendering/mesh2d-manual/)

**[Phaser 4 · Pack a walk cycle](https://www.codeandweb.com/texturepacker/tutorials/how-to-create-sprite-sheets-for-phaser)**

The example project includes the city scene and individual character frames. Load the sprites folder into TexturePacker, publish the Phaser atlas image and JSON, then use the frame names to assemble the walk cycle. Compare your result with the running preview embedded in the guide.

Tags: `Phaser 4` · `TexturePacker` · `Sprite sheets` · `Frame animation`. Source reviewed: 2026-12-03. Further reading: [Source repository](https://github.com/CodeAndWeb/phaser-sprite-sheet-example)

**[Aseprite · Batch-export a pixel atlas](https://aseprite.org/docs/cli/#data)**

Start with an animated Aseprite file. The command-line examples combine batch mode, sheet packing and data export. Inspect the JSON beside the image to locate a frame and check its duration. Include frame tags when the engine needs named animation ranges.

Tags: `Pixel art` · `Sprite sheets` · `JSON` · `Batch export`. Source reviewed: 2026-12-03. Further reading: [Sprite sheet examples](https://aseprite.org/docs/sprite-sheet/)

**[Krita · Draw a walk cycle frame by frame](https://docs.krita.org/en/user_manual/animation.html)**

The Krita 5.3 manual starts with a blank canvas and a character sketch. Time the keyframes, keep the arms on their own animated layer and play the loop to spot a sliding foot. Render the finished frames as a numbered PNG sequence for a game artist or engine importer.

Tags: `Krita 5.3` · `Hand-drawn animation` · `Onion skinning` · `PNG sequence`. Source reviewed: 2026-12-03. Further reading: [Render an image sequence](https://docs.krita.org/en/reference_manual/render_animation.html)

**[Tiled · Draw collision shapes on tiles](https://doc.mapeditor.org/en/stable/manual/editing-tilesets/#tile-collision-editor)**

Open a tileset in Tiled 1.12 and use the Tile Collision Editor to draw shapes on individual tiles. Add a property to a shape, then enable the collision overlay in the map view to inspect the result wherever you paint the tile. The JSON format documents how to read the exported object group.

Tags: `Tiled 1.12` · `Tilesets` · `Collision shapes` · `JSON`. Source reviewed: 2026-12-03. Further reading: [Tiled JSON tile objects](https://doc.mapeditor.org/en/stable/reference/json-map-format/#tile-definition)

**[Spine · Assemble a modular avatar](https://esotericsoftware.com/spine-examples-mix-and-match)**

Download Esoteric Software’s Mix and Match example for your Spine Professional editor version. Pin individual skins in the Skins view and play the animation. Inspect the bag or hair to see which bones and constraints belong to an item and how they follow the shared character.

Tags: `Spine Professional` · `Character customization` · `Skins` · `2D rigging`. Source reviewed: 2026-12-03. Further reading: [Working with Spine skins](https://esotericsoftware.com/spine-skins)

**[Rive · Send pointer input to vector artwork](https://github.com/rive-app/rive-unity-examples/tree/main/getting-started)**

Open the getting-started project in Unity 6000.0.63f1, the editor version recorded by Rive’s sample and select DrawToCameraScene. The scene draws the artboard to a camera and feeds mouse input back to it. Use EventsScene to inspect how the example receives events from the artwork.

Tags: `Rive` · `Unity 6` · `Vector animation` · `Pointer input`. Source reviewed: 2026-12-03. Further reading: [Sample scene descriptions](https://github.com/rive-app/rive-unity-examples#running-locally)

**[Godot · Cast shadows from 2D shapes](https://store.godotengine.org/asset/godot-foundation/lights-and-shadows-2d-demo/)**

Open the browser demo or download the project for Godot 4.7. Inspect the Light2D and LightOccluder2D nodes in the scene, then move a light or edit an occluder polygon in the editor to see how the shadow changes against the background.

Tags: `Godot 4.7` · `2D lighting` · `Occluders` · `Shadows`. Source reviewed: 2026-12-03. Further reading: [Play the demo](https://godotengine.github.io/godot-demo-projects/2d/lights_and_shadows/)

**[SpriteKiln · First character](https://github.com/LucasJRamos/spritekiln/blob/main/docs/tutorials/first-character.md)**

Start with the author's character tutorial and bundled examples. SpriteKiln renders a YAML-described model to directional frames and packs them for formats or runtimes such as Godot, Unity and MonoGame. The repository describes separate terms for sample assets and showcase characters.

Tags: `pixel-art` · `sprite-animation` · `sprite-atlas` · `procedural-art`. Source reviewed: 2026-12-03. Further reading: [Source repository](https://github.com/LucasJRamos/spritekiln)

**[ComfyUI · Save and reopen a concept-art workflow](https://docs.comfy.org/get_started/first_generation)**

Follow the official local tutorial to connect a Stable Diffusion 1.5 checkpoint, text prompts, a sampler, and Save Image. Replace the example prompt with one for a simple game prop. Run the graph and find the PNG in the output folder. Drag that unmodified PNG onto the canvas and verify that the checkpoint, prompts, and node connections reappear. Compare two prompt variations while keeping the checkpoint and seed fixed.

Tags: `ComfyUI` · `Image generation` · `Concept art` · `Workflow metadata`. Source reviewed: 2026-12-10. Further reading: [ComfyUI workspace and localization](https://docs.comfy.org/interface/overview)

</details>

<a id="3d"></a>

## 3D assets & animation

### Framework

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Infinigen](https://github.com/princeton-vl/infinigen) · 2023 | Procedurally generates natural and indoor Blender scenes and synthetic data. | Tools & platforms | Assets / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Infinigen](https://github.com/princeton-vl/infinigen)**

Random seeds, parameters, and asset generators produce geometry, materials, scenes, and annotations, with export documentation for OBJ, OpenUSD, and other formats. This is a procedural system rather than a language model. It can provide controllable scenes and data for AI development workflows; real-time games still need optimization, collision, and gameplay integration.

Tags: `Procedural generation` · `Blender` · `Synthetic data` · `Scenes`. Source reviewed: 2026-10-18. Further reading: [Project and paper](https://infinigen.org/)

</details>

### Skill

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [stylized-3d](https://github.com/ShawnLYZ/stylized-3d) · 2026 | An agent skill for applying coherent stylized rendering to Three.js and React Three Fiber scenes. | Tools & platforms | Assets / Scenes / Testing |
| [Blender Game](https://github.com/cgrgurz/blender-game) · 2026 | A Blender asset-authoring skill with a static mesh, transform, weight and material checker. | Tools & platforms | Assets / Testing |
| [Blender Low-Poly Assets](https://github.com/0x0bug/blender-lowpoly-assets) · 2026 | Static low-poly creation and export skill with geometry validation and fresh previews. | Tools & platforms | Assets / Testing |
| [Blender Skills · arjun988](https://github.com/arjun988/blender-skills) · 2026 | Original multi-agent-host Blender skill pack for modeling, technical art and engine export workflows. | Tools & platforms | Assets / Scenes / Testing |
| [Godot MCP 3D Asset Builder](https://github.com/LuigiDeFacci/godot-create-3d-assets) | Builds reusable stylized 3D assets with Godot geometry and validation workflows. | Tools & platforms | Assets / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[stylized-3d](https://github.com/ShawnLYZ/stylized-3d)**

MIT source includes WebGL and WebGPU style recipes for light, color, lines, texture, shape and motion. The look helper records image and scene diagnostics; three supplied evaluation tasks specify preservation and appearance goals. Its warnings are not hard acceptance gates, and it installs a version-range browser dependency on first use. Author examples and evaluations are not independent test results.

Tags: `Three.js` · `React Three Fiber` · `Art direction` · `Stylization` · `Agent skill`. Source reviewed: 2026-12-29. Further reading: [Reviewed source revision](https://github.com/ShawnLYZ/stylized-3d/tree/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74) · [License](https://github.com/ShawnLYZ/stylized-3d/blob/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74/LICENSE) · [README and compatibility](https://github.com/ShawnLYZ/stylized-3d/blob/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74/README.md) · [Visual diagnostic helper](https://github.com/ShawnLYZ/stylized-3d/blob/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74/skills/stylized-3d/scripts/look.mjs) · [Authored evaluation tasks](https://github.com/ShawnLYZ/stylized-3d/blob/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74/skills/stylized-3d/evals/evals.json)

**[Blender Game](https://github.com/cgrgurz/blender-game)**

The MIT tool documents a blockout, detail and texture workflow for game assets. Its checker reads evaluated visible or selected meshes and reports transform, topology, normals, pivot, material, UV and skin-weight findings. Pairwise mesh intersection checking is skipped above 300,000 triangles; it does not establish self-intersection freedom, deformation quality or exported-engine compatibility, and it reports rather than failing a process on every finding. Blender 5.3.1 is the author-tested version, not an independently verified run.

Tags: `Blender` · `Mesh validation` · `Rigging` · `Asset pipeline` · `Agent skill`. Source reviewed: 2026-12-29. Further reading: [Reviewed source revision](https://github.com/cgrgurz/blender-game/tree/84c11d0d49257aeb134f2dd0a22b4d4a6897ad01) · [License](https://github.com/cgrgurz/blender-game/blob/84c11d0d49257aeb134f2dd0a22b4d4a6897ad01/LICENSE) · [README](https://github.com/cgrgurz/blender-game/blob/84c11d0d49257aeb134f2dd0a22b4d4a6897ad01/README.md) · [Model checker source](https://github.com/cgrgurz/blender-game/blob/84c11d0d49257aeb134f2dd0a22b4d4a6897ad01/blender-game/scripts/check.py)

**[Blender Low-Poly Assets](https://github.com/0x0bug/blender-lowpoly-assets)**

MIT v0.1.0 code checks evaluated geometry, transforms, winding, manifoldness, degenerate elements and budgets. Export checks bind required preview hashes to the source, reimport the staged GLB, recheck unchanged source and previews, then replace the output atomically. Rigging, morphs and animation are outside scope. Author tests were reported on Windows Blender 5.2.2; no independent native test or smaller-model evaluation.

Tags: `Blender` · `GLB` · `Low-poly` · `Asset QA`. Source reviewed: 2026-12-29. Further reading: [Pinned source revision](https://github.com/0x0bug/blender-lowpoly-assets/tree/87e42972e06003fdc9388e786387341407e7d005) · [MIT code license](https://github.com/0x0bug/blender-lowpoly-assets/blob/87e42972e06003fdc9388e786387341407e7d005/LICENSE) · [Validator](https://github.com/0x0bug/blender-lowpoly-assets/blob/87e42972e06003fdc9388e786387341407e7d005/scripts/validate_lowpoly.py) · [Export contract](https://github.com/0x0bug/blender-lowpoly-assets/blob/87e42972e06003fdc9388e786387341407e7d005/scripts/export_glb.py)

**[Blender Skills · arjun988](https://github.com/arjun988/blender-skills)**

Author version manifest 2.2.0 lists 95 skills and 176 references, unlike the older description. Skills provide modeling, materials, topology, scene setup, animation and export guidance; live Blender interaction depends on the separately maintained MCP for Blender (formerly blender-mcp), already cataloged, not a new MCP implementation. Exact author Validate skills workflow summary succeeded; skill validation is not evidence of successful Blender renders, commercial game asset quality or cross-engine import parity. MIT original skill pack, named contributors; separate MCP, Blender and third-party terms. No installation, live Blender, agent, asset, audio or export run.

Tags: `Blender` · `Agent skills` · `Technical art` · `Asset workflows`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/arjun988/blender-skills/tree/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c) · [Pinned original software license](https://github.com/arjun988/blender-skills/blob/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c/LICENSE) · [Pinned author documentation](https://github.com/arjun988/blender-skills/blob/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c/README.md) · [Version and skill/reference counts](https://github.com/arjun988/blender-skills/blob/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c/version.json) · [Package metadata](https://github.com/arjun988/blender-skills/blob/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c/package.json) · [Separately maintained MCP dependency](https://github.com/ahujasid/mcp-for-blender) · [Exact author Validate skills workflow summary](https://github.com/arjun988/blender-skills/actions/runs/52570106520)

**[Godot MCP 3D Asset Builder](https://github.com/LuigiDeFacci/godot-create-3d-assets)**

Takes project style and asset requirements, then uses Godot MCP and deterministic builders to produce PackedScene assets and check grounding, collision, navigation, and screenshots. Designed for Codex and Claude Code, it can reuse existing project resources. It requires compatible MCP capabilities and is not an image-to-mesh generative model.

Tags: `Godot` · `Agent Skill` · `PackedScene` · `Asset QA`. Source reviewed: 2026-10-18.

</details>

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Game Animation Sample · Motion Matching project](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine) | Compare running, stopping and vaulting in a complete Motion Matching character project. | Guides & examples | Assets / Scenes / Testing |
| [Electric Dreams · Procedural forest project](https://dev.epicgames.com/documentation/en-us/unreal-engine/electric-dreams-environment-in-unreal-engine) | Inspect the procedural graphs that build a forest, from a single spline assembly to a complete environment. | Guides & examples | Assets / Scenes |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Game Animation Sample · Motion Matching project](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine)**

Epic first released this project for UE 5.4 and documents a UE 5.8 update. Sign in with an Epic Games account, add it to your Fab library and create the version you want in the Launcher. Play through the obstacle course, then open its Animation Blueprint and Pose Search databases to inspect how it chooses movement clips.

Tags: `Unreal Engine` · `Motion Matching` · `Pose Search` · `Sample project`. Source reviewed: 2026-12-03. Further reading: [Download the project on Fab](https://www.fab.com/listings/880e319a-a59e-4ed2-b268-b32dac7fa016) · [Epic’s UE 5.8 release notes](https://www.unrealengine.com/tech-blog/download-the-latest-game-animation-sample-project-now-updated-for-ue-5-8)

**[Electric Dreams · Procedural forest project](https://dev.epicgames.com/documentation/en-us/unreal-engine/electric-dreams-environment-in-unreal-engine)**

The project introduced UE 5.2’s Procedural Content Generation framework. Sign in with an Epic Games account, add the free environment to your Fab library and create a project for a supported editor version. Compare ElectricDreams_Env with the procedural-only ElectricDreams_PCG, then open the smaller spline example to isolate one assembly rule.

Tags: `Unreal Engine` · `PCG` · `Procedural environments` · `Sample project`. Source reviewed: 2026-12-03. Further reading: [Download the project on Fab](https://www.fab.com/listings/d79688f5-29be-4fb2-a650-2d4a813f5306)

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Instant Meshes](https://github.com/wjakob/instant-meshes) | Retopologize a dense prop by guiding the direction of its new mesh edges with a brush. | Tools & platforms | Assets |
| [xatlas](https://github.com/jpcy/xatlas) | Generate non-overlapping UV charts and pack them into texture atlases for lightmap baking. | Tools & platforms | Assets / Coding |
| [Blender Node Wrangler](https://github.com/blender/blender/tree/main/scripts/addons_core/node_wrangler) | Connect a set of PBR textures to a Principled BSDF shader by matching filenames in Blender. | Tools & platforms | Assets |
| [gltfpack](https://github.com/zeux/meshoptimizer/blob/master/gltf/README.md) | Simplify a glTF mesh for a lower level of detail and compress geometry for delivery. | Tools & platforms | Assets / Shipping |
| [Unity LOD Group](https://docs.unity.com/en-us/engine/6000.0/manual/analysis/graphics-performance-profiling/simplifying-distant-meshes-with-level-of-detail-lod/class-lodgroup) | Preview when a detailed mesh switches to a simpler one as the object shrinks on screen. | Tools & platforms | Assets / Scenes / Testing |
| [Khronos glTF Validator](https://github.khronos.org/glTF-Validator/) | Check glTF 2.0 and GLB exports for format errors in the browser or a build pipeline. | Tools & platforms | Assets / Testing / Shipping |
| [Khronos KTX-Software](https://github.com/KhronosGroup/KTX-Software) | Encode images as KTX2 textures and check compatibility with the glTF Basis Universal extension. | Tools & platforms | Assets / Shipping |
| [Live Link Face](https://dev.epicgames.com/documentation/en-us/metahuman/using-a-live-link-face-source) | Stream facial motion from a supported phone to a MetaHuman in Unreal Engine. | Tools & platforms | Assets / Scenes |
| [Unreal Engine IK Retargeter](https://dev.epicgames.com/documentation/en-us/unreal-engine/ik-rig-animation-retargeting-in-unreal-engine) | Transfer animation between skeletons with different proportions and preview foot contact before export. | Tools & platforms | Assets / Scenes |
| [Blender Asset Forge](https://github.com/ahmetcakr/blender-asset-forge) · 2026 | Headless Blender asset recipes with previews, mesh inspection, and explicit size and topology budgets. | Tools & platforms | Assets / Testing |
| [Blender Asset MCP](https://github.com/yi00it/blender-asset-mcp) · 2026 | Local Blender MCP bridge for asset operations, previews and inspection. | Tools & platforms | Assets / Testing |
| [charpipe](https://github.com/bakboem/ai-3d-character-pipeline) · 2026 | Character pipeline orchestration with explicit reconstruction and rigging handoff checks. | Tools & platforms | Assets / Testing |
| [NB3 Cloth Physics](https://github.com/bakboem/nb3-cloth-physics) · 2026 | Three.js cloth implementation and source-level tests for approximate garment behavior. | Tools & platforms | Assets / Scenes / Testing |
| [Just Add Z](https://github.com/lurkar/just-add-z) · 2026 | Claude Code-driven workspace for model, rig, animation, asset inspection and export. | Tools & platforms | Assets / Testing |
| [Godot AI Animation Toolkit](https://github.com/michaltomczykowski/godot-ai-animation-toolkit) · 2026 | Godot animation authoring and inspection tools for procedural clips, rigging and native playback verification. | Tools & platforms | Assets / Scenes / Testing |
| [ShapeWright](https://github.com/billtruong003/ShapeWright) · 2026 | Declarative YAML game-asset modeling with deterministic geometry, layered validation and GLB export. | Tools & platforms | Assets / Testing |
| [GodotLevelBuilder](https://github.com/glebasos/GodotLevelBuilder) · 2026 | Standalone Godot/C# parametric level blockout editor with editable resources and native scene baking. | Tools & platforms | Scenes / Assets |
| [Godot–Blender Asset Pipeline](https://github.com/CaDs/godot-blender-asset-pipeline) · 2026 | Evidence-driven Blender-to-GLB-to-Godot asset production with fixed-camera review and explicit fidelity blockers. | Tools & platforms | Assets / Scenes / Testing |
| [PICG · PCG-AI](https://github.com/DJ-Huang/PCG-AI) · 2026 | Procedural asset graph authoring with an editable cross-host source contract and Unity integration. | Tools & platforms | Assets / Scenes / Coding |
| [AnimStudio · Sheggyb](https://github.com/Sheggyb/AnimStudio) · 2026 | Browser-based character animation authoring, layered clip editing and GLB export with motion metadata. | Tools & platforms | Assets / Testing |
| [Procedural Level Toolkit](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit) · 2026 | Unity 6 level-design toolkit combining manually authored rooms and graph connections with automatic grid-based spatial assembly. | Tools & platforms | Scenes / Testing |
| [OmniMesh](https://github.com/DanAzanza/OmniMesh) · 2026 | Blender-based virtual game mesh QA and export packaging, including mesh checks, LODs, normals and texture validation. | Tools & platforms | Assets / Testing |
| [BlenderBridge · Unreal Engine](https://github.com/marko-builds/BlenderBridge) · 2026 | Early Unreal Engine editor asset-ingest tool with preflight naming, texture and mesh validation for Blender exports. | Tools & platforms | Assets / Testing |
| [Atrium · Room Creator](https://github.com/thirteenthseat/Atrium) · 2026 | Non-destructive Godot 3D room authoring and editable native scene export with seeded dungeon planning and validation. | Tools & platforms | Scenes / Testing |
| [Dungeon Crawler 3D](https://github.com/p-lorenzo/dungeon-crawler-3d) · 2026 | Godot prefab-based procedural 3D level authoring with connector matching and abstract layout validation. | Tools & platforms | Scenes / Testing |
| [Roommate · Procedural 3D Level Builder](https://github.com/hoork/roommate) · 2026 | Godot 3D procedural room authoring with declarative layout styles, generated geometry and scene composition. | Tools & platforms | Scenes |
| [Open Painter](https://github.com/caspianmoon/open_painter) · 2026 | Blender-native non-destructive PBR material texturing, texture layers, maps, masks, baking and export. | Tools & platforms | Assets / Testing |
| [Reverse Animate Anything](https://github.com/GameFXAI/reverse-animate-anything) · 2026 | Virtual character animation transfer and GLB clip validation tools with reusable skeletal and mesh-level checks. | Tools & platforms | Assets / Testing |
| [HammerForge](https://github.com/saworbit/hammerforge) · 2026 | Brush-based level authoring inside Godot with scene baking, project-local validation and an optional editor agent bridge. | Tools & platforms | Scenes / Testing |
| [Toyxyz Blender Retargeter](https://github.com/toyxyz/toyxyz-blender-retargeter) · 2026 | Blender extension for retargeting and baking virtual rig animation across character proportions. | Tools & platforms | Assets / Scenes |
| [Geode](https://github.com/spcbeck/geode) · 2026 | A Crystal-based game asset pipeline orchestrator with manifest dependencies, target-specific import checks and CI budget/diff gates. | Tools & platforms | Assets / Testing |
| [Keyframe.it Studio](https://github.com/kendall8388/Keyframe-it) · 2026 | Browser-based game art and animation tools for rig editing, sprite sheets and mesh/animation exports. | Tools & platforms | Assets / Scenes / Testing |
| [Planet-Generator](https://github.com/Hoimar/Planet-Generator) · 2023 | Experimental layered-noise planet terrain addon with quadtree chunk detail and configurable resources for virtual game worlds. | Tools & platforms | Assets / Scenes |
| [Flipdot](https://github.com/Danikakes/flipdot) · 2026 | Godot AnimationPlayer addon for frame-stepped stop-motion styling in editor preview and runtime. | Tools & platforms | Assets / Runtime AI |
| [Axiom Asset Pipeline](https://github.com/A2DR1/axiom-asset-pipeline) · 2026 | Offline static GLB prop normalization, geometry/texture budget checks and Godot import verification. | Tools & platforms | Assets / Testing |
| [Mossridge Terrain](https://github.com/Skuarex5/Mossridge-Terrain) · 2026 | Godot 4.8 game landscape editor for sculpting, painting and multi-model brush placement. | Tools & platforms | Scenes / Assets |
| [Unity Animation Relinker](https://github.com/spy-crab/Unity-animation-Relinker) · 2026 | Unity editor utility for identifying and repairing animation binding paths after virtual character hierarchy edits. | Tools & platforms | Assets / Testing |
| [Godot Voxel Level Editor](https://github.com/pixelipy/Godot-Voxel-Level-Editor) · 2022 | Historical Godot 3-era in-editor voxel level authoring example with separate block geometry and scenes. | Tools & platforms | Scenes / Assets |
| [Godot Shader Studio](https://github.com/slice-soft/ss-godot-shader-studio) · 2026 | Pure GDScript Godot 4 visual shader authoring addon that compiles its own graph format into readable shaders. | Tools & platforms | Assets / Coding / Testing |
| [Honami Animation System](https://github.com/loyal-studio/Honami-Animation-System) · 2026 | Visual animation authoring graphs and timelines using Unity Animator's PlayableGraph instead of its standard controller. | Tools & platforms | Assets / Coding |
| [Hewn](https://github.com/haker2377/hewn) · 2026 | Godot 4.7 editor-only mesh and level tool with polygon editing, virtual scene construction, UV painting and export to standard nodes. | Tools & platforms | Scenes / Assets |
| [CSG Mesh Editor](https://github.com/PiCode9560/godot-csg-mesh-editor) · 2026 | Godot mesh prototyping addon preserving a CSG editing tree as mesh-resource metadata for later re-editing. | Tools & platforms | Scenes / Assets |
| [Godot Road Generator](https://github.com/TheDuckCow/godot-road-generator) · 2025 | Godot 3D level-editor addon for authoring connected fictional street geometry, junctions and reusable mesh sections. | Tools & platforms | Scenes / Assets |
| [TsubuNova](https://github.com/HarukiExplorer/TsubuNova) · 2026 | Browser-based particle and shader authoring editor with visual effect previews and game-engine or sprite-sheet export targets. | Tools & platforms | Assets / Scenes / Testing |
| [Gaea 2.0](https://github.com/gaea-godot/gaea) · 2023 | Visual graph-based procedural terrain and game-content generation addon for Godot. | Tools & platforms | Scenes / Assets |
| [NanoMesh (Unity prototype)](https://github.com/liyonghelpme/UnityNanoMesh) · 2026 | Experimental Unity URP mesh-baking and clustered rendering prototype with a spec-driven AI-assisted development workflow. | Tools & platforms | Assets / Runtime AI / Testing |
| [PuttyShape](https://github.com/this-is-bennyk/puttyshape) · 2025 | Godot editor signed-distance mesh authoring plugin for composing primitive geometry into editable decorative game assets. | Tools & platforms | Scenes / Assets |
| [Morgan (Bevy Level Editor)](https://github.com/greysquirr3l/morgan-bevy) · 2026 | Desktop virtual 3D level editor targeting Bevy, with procedural content, manual scene editing and an author-defined export boundary. | Tools & platforms | Scenes / Assets / Testing |
| [asset-studio (local 3D pipeline)](https://github.com/zorrobyte/asset-studio) · 2026 | Local 3D game-asset orchestration project with separately licensed image/mesh models, offline mesh reduction, texture baking and level-of-detail artifact management. | Tools & platforms | Assets / Scenes / Testing |
| [Blender](https://github.com/blender/blender) | An open-source 3D creation suite for modeling, materials, rigging, animation, simulation, and rendering. | Tools & platforms | Assets / Scenes / Testing |
| [Khronos · glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO) | Khronos's official Blender glTF 2.0 importer and exporter source, including validation and roundtrip tests. | Tools & platforms | Assets / Scenes / Testing / Shipping |
| [Hunyuan3D 2.0](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) · 2025 | Turns reference images into geometry and textures for 3D asset pipelines. | Tools & platforms | Assets |
| [TRELLIS](https://github.com/microsoft/TRELLIS) · 2024 | Generates meshes, Gaussians, and radiance fields from structured latent representations. | Tools & platforms | Assets |
| [TripoSR](https://github.com/VAST-AI-Research/TripoSR) · 2024 | Quickly reconstructs a 3D object from one image for asset prototyping. | Tools & platforms | Assets |
| [Rigs of Rods](https://github.com/RigsOfRods/rigs-of-rods) · 2026 | Open-source C++ soft-body physics vehicle sandbox with multiplayer and AngelScript modding (GPL-3.0+). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Xonotic](https://github.com/xonotic/xonotic) · 2026 | Fast-paced open-source 3D arena first-person shooter with crisp movement and diverse weaponry (556 GitHub stars, GPLv3+). | Tools & platforms | Coding / Assets / Scenes / Runtime AI / Shipping |
| [AssaultCube](https://github.com/assaultcube/ac) · 2026 | Ultra-lightweight (~50 MB) open-source multiplayer 3D FPS based on the CUBE engine with built-in co-op map editor (1.1k GitHub stars, zlib-like). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Terasology](https://github.com/movingblocks/terasology) · 2026 | Modular open-source Java voxel world engine and sandbox game built with OpenGL 3.3 (3.9k GitHub stars, Apache-2.0). | Tools & platforms | Coding / Assets / Scenes / Runtime AI / World models |
| [0 A.D.](https://github.com/0ad/0ad) · 2026 | Renowned free open-source historical 3D real-time strategy game of ancient warfare (2.8k GitHub stars on mirror, MIT). | Tools & platforms | Coding / Assets / Scenes / Runtime AI / Shipping |
| [Colobot: Gold Edition](https://github.com/colobot/colobot) · 2026 | Open-source 3D educational real-time strategy game where players program space-colony robots (1.3k GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Stunt Rally 2](https://github.com/stuntrally/stuntrally) · 2026 | 3D rally and stunt racing game based on VDrift and OGRE featuring 202 tracks, 37 sceneries, and an integrated Track Editor (651 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Assets / Scenes / Runtime AI / Shipping |
| [OpenDungeons](https://github.com/OpenDungeons/OpenDungeons) · 2026 | Open-source 3D dungeon-management RTS game built with C++ and OGRE (504 GitHub stars, GPL-3.0 / CC-BY-SA-3.0). | Tools & platforms | Coding / Scenes / Runtime AI |
| [VDrift](https://github.com/VDrift/vdrift) · 2026 | Cross-platform open-source 3D driving and drift-racing simulator built in C++ (425 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Stunt Rally 3](https://github.com/stuntrally/stuntrally3) · 2026 | Modern Ogre-Next 3.0 sci-fi 3D rally & stunt racing game with 232 tracks, 40 sceneries, Vulkan/OpenGL3, and Track Editor (236 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Assets / Scenes / Runtime AI / Shipping |
| [Armagetron Advanced (Retrocycles)](https://github.com/ArmagetronAd/armagetronad) · 2026 | Classic 3D multiplayer light-cycle arena racing game shipped on Steam as Retrocycles (91 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Lugaru HD](https://github.com/WolfireGames/lugaru) · 2026 | Cross-platform 3D third-person martial-arts action game open-sourced by Wolfire Games (45 GitHub stars, GPLv2+). | Tools & platforms | Coding / Assets / Scenes / Runtime AI / Shipping |
| [Speed Dreams](https://github.com/argos-research/speed-dreams) · 2026 | Open-source 3D motorsport racing simulator with realistic car physics and AI bot architecture (GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI |
| [Overgrowth](https://github.com/WolfireGames/overgrowth) · 2026 | Official open-source C++ codebase of Wolfire Games' 3D martial arts action game (3k GitHub stars, Apache-2.0 code). | Tools & platforms | Coding / Scenes / Runtime AI |
| [FlightGear](https://github.com/FlightGear/flightgear) · 2026 | Open-source C++ flight simulator with global scenery and realistic aerodynamics (820 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / World models |
| [Trigger Rally Online Edition](https://github.com/CodeArtemis/TriggerRally) · 2026 | Fast browser-based client-side arcade rally racing game with local IndexedDB track storage (374 GitHub stars, MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Vega Strike](https://github.com/vegastrike/Vega-Strike-Engine-Source) · 2026 | Open-source 3D space flight, trading, and combat simulator with dynamic universe (372 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / World models |
| [BZFlag](https://github.com/BZFlag-Dev/bzflag) · 2026 | Classic cross-platform 3D multiplayer tank battle game (337 GitHub stars, LGPL-2.1/MPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [AstroMenace](https://github.com/viewizard/astromenace) · 2026 | Hardcore 3D space scroll-shooter with spaceship weapon and defense upgrades (300 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Warfork (Qfusion Engine)](https://github.com/TeamForbiddenLLC/warfork-qfusion) · 2026 | Fast-paced 3D arena FPS powered by the Qfusion id Tech 2 fork (148 GitHub stars, GPL-2.0 engine). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Smokin' Guns](https://github.com/smokin-guns/SmokinGuns) · 2026 | Western-themed multiplayer FPS built on a standalone ioquake3 engine (75 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Standard of Iron](https://github.com/djeada/Standard-of-Iron) · 2026 | C++20/Qt6/OpenGL real-time strategy game of formations and command during the Second Punic War (MIT). | Tools & platforms | Coding / Scenes / Runtime AI |
| [HexGL](https://github.com/BKcore/HexGL) · 2026 | Futuristic WebGL/HTML5 anti-gravity racing game by Thibaut Despoulain (1.8k GitHub stars, MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Nanosaur (Source Port)](https://github.com/jorio/nanosaur) · 2026 | Pangea Software's classic 1998 3D dinosaur action game modernized for desktop (482 GitHub stars, CC-BY-NC-SA-4.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Cro-Mag Rally (Source Port)](https://github.com/jorio/CroMagRally) · 2026 | Pangea Software's prehistoric 3D kart racing game with 4-player split-screen (179 GitHub stars, CC-BY-NC-SA-4.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [UFO: Alien Invasion](https://github.com/ufoaiorg/ufoai) · 2026 | Open-source tactical turn-based squad strategy and geoscape defense game (170 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Nemesis](https://github.com/IceCreamYou/Nemesis) · 2026 | Browser-based HTML5/WebGL Three.js first-person shooter built at AngelHack (120 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Nanosaur II: Hatchling (Source Port)](https://github.com/jorio/Nanosaur2) · 2026 | Modern SDL3 cross-platform port of Pangea Software's 3D flying dinosaur action game (109 GitHub stars, CC-BY-NC-SA-4.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Bugdom (Source Port)](https://github.com/jorio/bugdom) · 2026 | Pangea Software's iconic 1999 3D adventure platformer updated for modern systems (CC-BY-NC-SA-4.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Otto Matic (Source Port)](https://github.com/jorio/OttoMatic) · 2026 | Pangea Software's 2001 sci-fi 3D action-platformer modernized for macOS, Windows, and Linux (CC-BY-NC-SA-4.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [TORCS (The Open Racing Car Simulator)](https://github.com/jeremybennett/torcs) · 2026 | Classic open-source 3D racing simulator widely used for AI driving research (50 GitHub stars mirror, GPL/FAL). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Nexuiz Classic](https://github.com/smlinux/nexuiz) · 2026 | Historic open-source arena first-person shooter that preceded Xonotic (26 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Extreme Tux Racer](https://github.com/drodin/extremetuxracer) · 2026 | Downhill penguin sledding 3D racing game mobile port (22 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Angband 3D / YASD 3D](https://github.com/ThunderbearStudios/angband3d) · 2026 | Modern 3D web/PWA front-end decoupling nine classic roguelike realms including Angband and Sil-Q (GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI |
| [Resseract](https://github.com/mbitsnbites/resseract) · 2026 | CMake-modernized instagib and CTF arena FPS fork of Tesseract and Cube 2: Sauerbraten (Zlib). | Tools & platforms | Coding / Scenes / Runtime AI |
| [Orbiter Space Flight Simulator](https://github.com/orbitersim/orbiter) · 2026 | Hardcore Newtonian spaceflight simulator across our solar system (2k GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Bugdom 2](https://github.com/jorio/Bugdom2) · 2026 | Modern SDL3 cross-platform port of Pangea Software's classic 3D action-platformer Bugdom 2 (76 GitHub stars, CC-BY-NC-SA-4.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Pink Pony](https://github.com/ginkgo/pink-pony) · 2026 | Quirky 3D Tron-like lightcycle racing game starring colorful ponies (41 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [OrthoRobot](https://github.com/Stabyourself/orthorobot) · 2026 | Original LÖVE2D puzzle game blending 2D and 3D orthographic perspective manipulation (18 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Moonlit Moat](https://github.com/WaySel-org/moonlit-moat) · 2026 | Endless 3D-to-ASCII shader-rendered action RPG for the browser built with Three.js and AI-agent workflows (MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Billy Frontier](https://github.com/jorio/BillyFrontier) · 2026 | Modern cross-platform port of Pangea Software's sci-fi western 3D arcade game Billy Frontier (CC-BY-NC-SA-4.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Smash Friends (2.5D Platform Fighter)](https://github.com/TahashiburRahman/2.5D-smashfrnds-game) · 2026 | Original Godot 4.3 2.5D platform fighting game with 20 fighters, 5 arenas, and local/LAN multiplayer (GPL-3.0-only). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [TripleMatch](https://github.com/sidhant947/TripleMatch) · 2026 | Minimal open-source 3D tile-matching puzzle game (1 GitHub star, GPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
| [YARG (Yet Another Rhythm Game)](https://github.com/YARC-Official/YARG) · 2026 | Free, open-source 3D band rhythm game supporting guitar, drums, vocals, and pro-keys (LGPL-3.0). | Tools & platforms | Coding / Assets / Runtime AI / Shipping |
| [Warsow (Qfusion)](https://github.com/Warsow/qfusion) · 2026 | Fast-paced cel-shaded competitive 3D arena FPS focused on trick-jumping and movement skill (GPL-2.0+). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Celeste 64: Fragments of the Mountain](https://github.com/EXOK/Celeste64) · 2026 | Official 3D platformer celebrating Celeste's sixth anniversary by Extremely OK Games, released with full C# source (2.1k GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Missile Game](https://github.com/bwhmather/missile-game) · 2026 | Fast-paced 3D tunnel-flying reflex browser game rendered with SVG and JavaScript (86 GitHub stars, AGPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [CoreBreach](https://github.com/core-code/CoreBreach) · 2026 | 3D futuristic anti-gravity racing game featuring high-speed tracks, weapons, and custom shaders (35 GitHub stars, GPL-2.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Black Shades](https://github.com/dlh/blackshades) · 2026 | David Rosen's 2002 uDevGame psychic-bodyguard 3D shooter updated to SDL3, OpenAL Soft, and modern desktop/Steam Deck targets (4 GitHub stars, GPL-3.0). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [xx142-b2.exe](https://github.com/js13kGames/xx142-b2exe) · 2026 | js13kGames 2019 WebGL puzzle-action game where an AI virus infiltrates an alien network using 13-second time-loop backtraces (MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [MINIPUNK](https://github.com/js13kGames/minipunk) · 2026 | js13kGames 2020 #10 Winner: neon-lit 3D voxel cyberpunk action game by Cody Ebberson (MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [404kph](https://github.com/jaburns/js13k2020) · 2026 | js13kGames 2020 #15 Winner: GLSL-powered Trackmania-like 3D racer by Jaburns (20 GitHub stars, MIT). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Celestia](https://github.com/CelestiaProject/Celestia) · 2026 | Real-time 3D space simulation allowing users to explore our universe seamlessly across stars, planets, and spacecraft. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Open Golf](https://github.com/mgerdes/Open-Golf) · 2026 | Original cross-platform 3D minigolf game written in C with baked lightmaps and clean arcade physics. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Visual Pinball](https://github.com/vpinball/vpinball) · 2026 | Open-source pinball table simulator and live 3D editor supporting desktop, cabinet, touch, VR, and WebAssembly. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [FoFiX (Frets on Fire X)](https://github.com/fofix/fofix) · 2026 | Customizable open-source rhythm game supporting guitar, bass, drum, and vocal gameplay for up to four players. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [pooltool](https://github.com/ekiefl/pooltool) · 2026 | Physics-focused 3D sandbox billiards and snooker game built with Panda3D and Python. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [CitySim.js](https://github.com/dgreenheck/simcity-threejs-clone) · 2026 | Browser-based 3D isometric city builder built with Three.js featuring zoning, roads, and power simulation. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Amnesia: A Machine for Pigs](https://github.com/FrictionalGames/AmnesiaAMachineForPigs) · 2026 | Atmospheric first-person horror adventure open-sourced by Frictional Games alongside its sibling Amnesia codebase. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Koil](https://github.com/tsoding/koil) · 2026 | Online multiplayer browser shooter rendered via pure software raycasting on HTML5 2D Canvas without hardware acceleration. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Gameplay Football](https://github.com/BazkieBumpercar/GameplayFootball) · 2026 | Original 3D association football (soccer) simulation game written in C++ with realistic ball physics and team AI. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Rhythia](https://github.com/Rhythia/Client) · 2026 | Open-source aim-based 3D rhythm game built in Godot 4 and C# where players track notes across a 3x3 grid. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Server Survival](https://github.com/pshenok/server-survival) · 2026 | Browser-based 3D tower defense game where players build, scale, and defend resilient cloud infrastructure against escalating traffic waves. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Delver](https://github.com/Interrupt/delverengine) · 2026 | First-person voxel-and-sprite roguelike dungeon crawler built in Java and libGDX. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Vangers](https://github.com/KranX/Vangers) · 2026 | Surreal 1998 voxel-terrain racing and action-RPG hybrid by K-D Lab featuring destructible worlds and bizarre alien factions. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Backdooms](https://github.com/Kuberwastaken/backdooms) · 2026 | Ultra-compact 3D first-person shooter inspired by liminal Backrooms exploration, engineered to be small enough to fit inside a QR code. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Perimeter](https://github.com/KD-lab-Open-Source/Perimeter) · 2026 | Original 2004 sci-fi real-time strategy game by K-D Lab centered on dynamic terrain terraforming, energy grids, and defensive perimeter shields. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Chase Whisply](https://github.com/tvbarthel/ChaseWhisplyProject) · 2026 | Augmented reality ghost-hunting first-person shooter for Android using device camera, compass, and accelerometer sensors. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [3D Hartwig Chess Set](https://github.com/juliangarnier/3d-hartwig-chess-set) · 2026 | Stylish 3D browser chess game crafted with HTML, CSS 3D transforms, and JavaScript inspired by Josef Hartwig's modernist chess set. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Little Big Adventure 2 Classic](https://github.com/2point21/lba2-classic) · 2026 | Official GPL-2.0 engine source release of Adeline Software's beloved 1997 action-adventure game Little Big Adventure 2 (Twinsen's Odyssey). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [MechaHamster](https://github.com/google/mechahamster) · 2026 | 3D rolling-ball maze game where players guide a futuristic hamster through hazardous space tracks and build/share custom levels. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Little Big Adventure 1 Classic](https://github.com/2point21/lba1-classic) · 2026 | Official GPL-2.0 engine source release of Adeline Software's 1994 isometric action-adventure classic Little Big Adventure (Relentless). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Pie Noon](https://github.com/google/pienoon) · 2026 | Fast-paced 3D multiplayer party game where players throw pies at friends in a living-room arena. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Zooshi](https://github.com/google/zooshi) · 2026 | 3D river-rafting arcade game where players toss sushi into the mouths of well-dressed animal patrons along an endless river. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Captain Blood](https://github.com/storm-devs/captain-blood) · 2026 | Open-sourced pirate action-adventure and hack-and-slash game originally developed by 1C: Seawolf Studio. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [System Shock (PowerMac GPL Source)](https://github.com/NightDive-Studio/shockmac) · 2026 | Official PowerMac GPL source code release of the seminal 1994 sci-fi immersive sim System Shock, published by Night Dive Studios. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Ballistica (BombSquad)](https://github.com/efroemling/ballistica) · 2026 | C++ and Python physics-based multiplayer party and arcade brawler powering the hit cross-platform game BombSquad. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Aleph One (Marathon)](https://github.com/Aleph-One-Marathon/alephone) · 2026 | Official open-source continuation of Bungie's classic sci-fi FPS trilogy (Marathon, Marathon 2: Durandal, and Marathon Infinity). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Skin Deep](https://github.com/blendogames/SkinDeep) · 2026 | First-person immersive sim on Steam by Blendo Games featuring systemic stealth, zero-gravity spaceship infiltration, and comedic hazards. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [BetterSpades](https://github.com/xtreme8000/BetterSpades) · 2026 | Clean-room open-source voxel FPS client compatible with Ace of Spades 0.75 servers, engineered to run smoothly even on OpenGL 1.1 hardware. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Helium Rain](https://github.com/strangergwenn/HeliumRain) · 2026 | Single-player space opera, trading, station-building, and Newtonian combat simulator released on Steam. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [SCP - Containment Breach](https://github.com/Regalis11/scpcb) · 2026 | First-person survival horror game set inside a compromised subterranean containment facility based on the SCP Foundation wiki. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Emergence](https://github.com/Leafwing-Studios/Emergence) · 2026 | Organic factory-building strategy game written in Rust and Bevy about adapting to a shifting alien ecosystem. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Tribal Trouble](https://github.com/sunenielsen/tribaltrouble) · 2026 | 3D real-time strategy game pitting Vikings against island tribes, originally released by Oddlabs in 2004. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Hotfix](https://github.com/sdrdis/hotfix) · 2026 | GitHub Game Off 2012 winning action game built in Unity3D and C#. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Astral Shipwright](https://github.com/strangergwenn/AstralShipwright) · 2026 | Spacecraft design, assembly, and orbital flight simulation game released on Steam. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [TabletopTavern](https://github.com/Memori-Studios/TabletopTavern) · 2026 | Solo indie tabletop tavern game developed in Unity and C#. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Allegiance](https://github.com/FreeAllegiance/Allegiance) · 2026 | Microsoft's 2000 hybrid real-time strategy and space-combat simulation game, open-sourced in 2017. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Samogonki (Moonshine Runners)](https://github.com/KD-lab-Open-Source/Samogonki) · 2026 | Cult arcade combat racing game by K-D Lab restored with an SDL3 GPU renderer and released on Steam. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Anarch](https://github.com/szymor/anarch) · 2026 | Minimalist suckless raycasted first-person shooter released completely into the public domain. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Cylindrix](https://github.com/hyperlogic/cylindrix) · 2026 | Open-source 3D vehicular combat arena game fought inside a hollow cylinder. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [PewPew3D](https://github.com/tsoding/pewpew3d) · 2026 | Compact 3D arcade shooter experiment built in C with raylib. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Babylon.js Hide and Seek](https://github.com/colyseus/babylonjs-hide-and-seek) · 2025 | Multiplayer 3D hide-and-seek browser game built with Babylon.js and Colyseus authoritative networking. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Deserted Island Demo (WebGPU)](https://github.com/SamG-Coder/DesertedIslandDemo) · 2025 | First-person deserted island exploration demo powered by WebGPU for ThreeBrowser Runtime and GitHub Pages. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Spookyball](https://github.com/toji/spookyball) | Halloween-themed WebGPU breakout game built in TypeScript and JavaScript (MIT). | Tools & platforms | Coding / Runtime AI / Shipping |
| [pmndrs Racing Game](https://github.com/pmndrs/racing-game) · 2026 | Community-built open-source 3D browser racing game using React Three Fiber and CC0 assets (2.2k GitHub stars). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Egregoria](https://github.com/Uriopass/Egregoria) · 2026 | Gridless 3D city-building simulation game implemented in Rust (1.7k GitHub stars). | Tools & platforms | Coding / Scenes / Runtime AI |
| [Barony](https://github.com/TurningWheel/Barony) · 2026 | First-person 3D voxel roguelike dungeon crawler open-source release (728 GitHub stars). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Oolite](https://github.com/OoliteProject/oolite) · 2026 | Open-source 3D space trading and combat simulator expandable through Oolite Expansion Packs (686 GitHub stars). | Tools & platforms | Coding / Runtime AI / World models / Shipping |
| [Red Eclipse](https://github.com/redeclipse/base) · 2026 | Free open-source arena FPS with parkour wall-running, impulse boosts, and a real-time cooperative map editor (546 GitHub stars). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Meridian 59](https://github.com/Meridian59/Meridian59) · 2026 | Historic 1996 3D graphical MMORPG officially released by its creators with full client, server, and Blakod compiler source code. | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [Neverball](https://github.com/Neverball/neverball) · 2026 | Classic 3D physics tilt-to-roll obstacle-course arcade game written in C (459 GitHub stars). | Tools & platforms | Coding / Scenes / Runtime AI / Shipping |
| [GlPortal](https://github.com/GlPortal/glPortal) | GlPortal open-source game (zlib (code) / CC-BY-SA-3.0 (assets)). | Tools & platforms | Coding / Runtime AI / Shipping |
| [Meshy API](https://docs.meshy.ai/en) | Connects AI model generation, humanoid rigging, and animation export for game asset workflows. | Tools & platforms | Assets / Scenes |
| [HY-Motion 1.0](https://github.com/Tencent-Hunyuan/HY-Motion-1.0) · 2025 | Generates skeletal humanoid motion from text with public inference code and model weights. | Tools & platforms | Assets |
| [ActorCore AccuRIG](https://actorcore.reallusion.com/auto-rig/accurig) | Fit a skeleton to a humanoid mesh and preview deformation before exporting it. | Tools & platforms | Assets |
| [Cascadeur](https://cascadeur.com/) | Author character keyframes and clean up motion capture with physics-assisted tools. | Tools & platforms | Assets / Testing |
| [Material Maker](https://www.materialmaker.org/) | Build tileable PBR materials from a node graph and export maps for a game engine. | Tools & platforms | Assets / Scenes |
| [MeshLab](https://www.meshlab.net/) | Clean up scanned or generated geometry and simplify a mesh for delivery. | Tools & platforms | Assets / Shipping |
| [Adobe Substance 3D Painter](https://www.adobe.com/products/substance3d/apps/painter.html) | Bake mesh maps and paint PBR textures directly on a game prop or character. | Tools & platforms | Assets |
| [Tripo Model Generation API](https://docs.tripo3d.ai/model-generation/text-to-model-v3-0-v3-1.html) | Versioned text-to-model generation with separate geometry and texture seeds. | Tools & platforms | Assets |
| [Adobe Mixamo](https://www.mixamo.com/) | Automatically rigs humanoid characters and transfers motion-library animations to models for game asset workflows. | Tools & platforms | Assets |
| [Blockbench](https://blockbench.net/) | Model, texture and animate low-poly 3D props and characters in a desktop or browser editor. | Tools & platforms | Assets |
| [Poly Haven](https://polyhaven.com/all) | Download CC0 3D models, physically based textures and HDRIs for game environments. | Tools & platforms | Assets / Scenes |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Instant Meshes](https://github.com/wjakob/instant-meshes)**

Load a scanned prop and solve the orientation field first. Brush along important contours such as the rim of a vase, then solve the position field and export the mesh. Compare its silhouette with the scan at gameplay distance. Inspect the inside of the rim and any narrow handles before unwrapping UVs or baking detail.

Tags: `Retopology` · `Remeshing` · `Scanned meshes` · `Edge flow`. Source reviewed: 2026-12-12. Further reading: [Instant Meshes license](https://github.com/wjakob/instant-meshes/blob/master/LICENSE.txt)

**[xatlas](https://github.com/jpcy/xatlas)**

Add a level mesh to xatlas and call Generate to create a UV channel. Use the returned mesh when exporting. UV seams can split vertices even though the number of indices stays the same. For a second bake at a different resolution, reuse the charts with PackCharts. Check a lit corner for seams and compare texel density across adjacent walls.

Tags: `UV unwrapping` · `Atlas packing` · `Lightmaps` · `UV seams`. Source reviewed: 2026-12-12. Further reading: [UV generation examples](https://github.com/jpcy/xatlas/tree/master/source/examples) · [xatlas license](https://github.com/jpcy/xatlas/blob/master/LICENSE)

**[Blender Node Wrangler](https://github.com/blender/blender/tree/main/scripts/addons_core/node_wrangler)**

Enable Node Wrangler and select a Principled BSDF node. Run Add Principled Texture Setup with the base color, roughness, metallic and normal maps for one prop. Check that the normal texture passes through a Normal Map node. If shiny areas look dull, inspect the filename tags and verify that a gloss map was inverted before reaching Roughness.

Tags: `PBR materials` · `Texture maps` · `Normal maps` · `Shader nodes`. Source reviewed: 2026-12-12. Further reading: [Principled texture setup logic](https://github.com/blender/blender/blob/main/scripts/addons_core/node_wrangler/operators/add_principled_setup.py) · [Texture filename tags](https://raw.githubusercontent.com/blender/blender/main/scripts/addons_core/node_wrangler/preferences.py)

**[gltfpack](https://github.com/zeux/meshoptimizer/blob/master/gltf/README.md)**

For a trial LOD, run gltfpack -i prop.glb -o lod.glb -si 0.5. The ratio targets half the triangles. Compare the silhouette and actual count, then test a separate export with -c. The compressed version needs a loader that supports EXT_meshopt_compression. Use -kn if gameplay code moves named nodes that might otherwise be merged.

Tags: `Mesh compression` · `Mesh simplification` · `LOD` · `glTF` · `meshoptimizer`. Source reviewed: 2026-12-12. Further reading: [Download gltfpack binaries](https://github.com/zeux/meshoptimizer/releases) · [meshoptimizer license](https://github.com/zeux/meshoptimizer/blob/master/LICENSE.md)

**[Unity LOD Group](https://docs.unity.com/en-us/engine/6000.0/manual/analysis/graphics-performance-profiling/simplifying-distant-meshes-with-level-of-detail-lod/class-lodgroup)**

Assign the detailed and simplified renderers of a tree to two LOD levels. Drag the camera icon across their boundary in the Inspector and watch the canopy in the Scene view. The threshold uses the tree’s height as a fraction of screen height. If the switch is obvious, adjust the threshold or test Cross Fade, which draws both levels during the transition.

Tags: `LOD` · `Mesh switching` · `Cross-fading` · `Unity`. Source reviewed: 2026-12-12. Further reading: [Mesh LOD workflow](https://docs.unity.com/en-us/engine/6000.0/manual/analysis/graphics-performance-profiling/simplifying-distant-meshes-with-level-of-detail-lod/level-of-detail) · [Unity Editor software terms](https://unity.com/legal/editor-terms-of-service/software)

**[Khronos glTF Validator](https://github.khronos.org/glTF-Validator/)**

Drop a GLB into the browser validator for a local check. Use the issue codes and object paths in the report to trace errors back to the exporter. For a batch, point the CLI at the export folder and save the JSON reports. An error gives a nonzero exit code. After fixing the file, load it in the target engine to check materials and animation playback.

Tags: `glTF validation` · `GLB` · `Asset validation` · `Build automation`. Source reviewed: 2026-12-12. Further reading: [Command-line validation](https://github.com/KhronosGroup/glTF-Validator) · [Validation issue codes](https://github.com/KhronosGroup/glTF-Validator/blob/main/ISSUES.md)

**[Khronos KTX-Software](https://github.com/KhronosGroup/KTX-Software)**

Run ktx create on the same texture with BasisLZ (ETC1S) and UASTC LDR 4×4, keeping the dimensions and mip levels fixed. Compare file sizes and look for damaged edges or highlights on the target device. For glTF, run ktx validate --gltf-basisu on the chosen file. Confirm that the target loader can transcode the texture before replacing the original.

Tags: `Texture compression` · `KTX2` · `Basis Universal` · `UASTC` · `glTF`. Source reviewed: 2026-12-12. Further reading: [KTX2 encoding options](https://github.khronos.org/KTX-Software/ktxtools/ktx_create.html) · [Validate KTX2 for glTF](https://github.khronos.org/KTX-Software/ktxtools/ktx_validate.html) · [KTX component licenses](https://github.com/KhronosGroup/KTX-Software/blob/main/LICENSE.md)

**[Live Link Face](https://dev.epicgames.com/documentation/en-us/metahuman/using-a-live-link-face-source)**

Start Live Link Face on a compatible phone. In Unreal Engine, add a Live Link Face source, connect to the device and assign the resulting subject to the character. Test a blink and a short line of dialogue before a longer take. If the phone does not appear in discovery, check that it shares a network subnet with the computer and that the app is running.

Tags: `Facial motion capture` · `Live Link` · `MetaHuman` · `Unreal Engine`. Source reviewed: 2026-12-12. Further reading: [Supported capture devices](https://dev.epicgames.com/documentation/metahuman/metahuman-animator-capture-device-requirements) · [Live Link Face for iOS](https://apps.apple.com/us/app/live-link-face/id1495370836) · [Live Link Face for Android](https://play.google.com/store/apps/details?id=com.epicgames.facelink)

**[Unreal Engine IK Retargeter](https://dev.epicgames.com/documentation/en-us/unreal-engine/ik-rig-animation-retargeting-in-unreal-engine)**

Define matching leg chains on the source and target IK Rigs. Align their retarget poses, then preview a walk cycle on the target character. Pause where a foot should stay planted and advance several frames. If the foot slides or floats, inspect the chain mapping, IK goals and root offset before exporting the animation.

Tags: `Animation retargeting` · `Inverse kinematics` · `Foot contact` · `Unreal Engine`. Source reviewed: 2026-12-12. Further reading: [Retarget a biped animation](https://dev.epicgames.com/documentation/en-us/unreal-engine/retargeting-bipeds-with-ik-rig-in-unreal-engine) · [Unreal Engine EULA](https://www.unrealengine.com/eula/unreal)

**[Blender Asset Forge](https://github.com/ahmetcakr/blender-asset-forge)**

MIT v0.4.0 builds GLB files from Python recipes and measures dimensions, triangles, vertices, materials and rig-related counts. Pinned CLI code propagates Blender failures and can return a failed budget check; it also treats an empty check list as success, so a declared nonempty budget is essential. Renders and passes do not establish artistic fidelity, engine compatibility or deformation correctness. No native Blender process or reference asset was run.

Tags: `Blender` · `Procedural assets` · `GLB` · `Mesh budget` · `Asset QA`. Source reviewed: 2026-12-29. Further reading: [Reviewed source release](https://github.com/ahmetcakr/blender-asset-forge/commit/e5f6969e5291ee00e314d4b70d37a98c12e194f0) · [MIT license](https://github.com/ahmetcakr/blender-asset-forge/blob/v0.4.0/LICENSE) · [Budget-check CLI source](https://github.com/ahmetcakr/blender-asset-forge/blob/v0.4.0/blender_asset_forge/cli.py)

**[Blender Asset MCP](https://github.com/yi00it/blender-asset-mcp)**

MIT v1.0.0 source includes a loopback bridge with optional token and a smoke script that creates and removes temporary fixtures, checks invalid actions and restores prior objects. Exact author CI passed six protocol/path/tool pytest jobs on Python 3.10 and 3.13 across three OSes; Blender live smoke was not part of that CI. Arbitrary Python is trusted local execution, not a sandbox. No native Blender or smoke was run.

Tags: `Blender` · `MCP` · `Asset QA`. Source reviewed: 2026-12-29. Further reading: [Pinned source revision](https://github.com/yi00it/blender-asset-mcp/tree/0fb15af9243c529c8d67e3f88fee67772af78a8d) · [MIT code license](https://github.com/yi00it/blender-asset-mcp/blob/0fb15af9243c529c8d67e3f88fee67772af78a8d/LICENSE) · [Author CI](https://github.com/yi00it/blender-asset-mcp/actions/runs/35868947420) · [Smoke test source](https://github.com/yi00it/blender-asset-mcp/blob/0fb15af9243c529c8d67e3f88fee67772af78a8d/scripts/smoke_test.py)

**[charpipe](https://github.com/bakboem/ai-3d-character-pipeline)**

MIT v0.1.0 original code is separate from restricted showcase and sample assets. Hosted Tripo and Mixamo services have independent account, cost and usage terms. Static GLB checks inspect selected JSON fields, skeleton names and counts; they are not full skinning, deformation or decoder verification. Stage/name-based idempotency is not full input hashing or guaranteed avoidance of repeated charges. Author dry-run and unit CI only; no paid workflow or native program run.

Tags: `Character` · `Rigging` · `GLB` · `Pipeline`. Source reviewed: 2026-12-29. Further reading: [Pinned source revision](https://github.com/bakboem/ai-3d-character-pipeline/tree/31d424bb0bc494753d91d849c9e3ebe79ef2d50b) · [MIT code license](https://github.com/bakboem/ai-3d-character-pipeline/blob/31d424bb0bc494753d91d849c9e3ebe79ef2d50b/LICENSE) · [Author dry-run and unit CI](https://github.com/bakboem/ai-3d-character-pipeline/actions/runs/51577440842)

**[NB3 Cloth Physics](https://github.com/bakboem/nb3-cloth-physics)**

MIT v1.0.0 original code and tests; public demonstration assets are separately all rights reserved, not covered by the code license. Nine author test sources were reviewed without confirmed CI. The grid and proxy-constraint approximation is not a general physically accurate garment simulator or full-character runtime oracle. No asset, native program or example was run or downloaded.

Tags: `Three.js` · `Cloth` · `Simulation`. Source reviewed: 2026-12-29. Further reading: [Pinned source revision](https://github.com/bakboem/nb3-cloth-physics/tree/1f180d58fd48798047f96094b0d8f1277be93fb8) · [MIT code license](https://github.com/bakboem/nb3-cloth-physics/blob/1f180d58fd48798047f96094b0d8f1277be93fb8/LICENSE)

**[Just Add Z](https://github.com/lurkar/just-add-z)**

Author plugin v0.5.0 describes local 3D asset workflows with GLB/FBX/USDZ exports. Browser demo excludes AI engines; macOS beta studio works without local AI engines, Windows/NVIDIA required for local AI generation, optional paid Tripo uses separate credentials and charges. Exact author macOS CI passed studio smoke and plugin validators/tests, not Windows GPU engine tests. Smaller-VRAM figures in the author README use memory filling on one RTX 4090 rather than distinct cards; one image/motion sample and FLUX untested. MIT plugin software does not license separate models, weights, motion assets or services. No plugin, media, model, service or runtime was used.

Tags: `Character assets` · `Rigging` · `Animation` · `Asset inspection`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/lurkar/just-add-z/tree/d1e12a9f9a0ccd0fd7f3201d65aec84a222a010e4562e8bc897ea4146bd98eec) · [MIT original software license](https://github.com/lurkar/just-add-z/blob/d1e12a9f9a0ccd0fd7f3201d65aec84a222a010e4562e8bc897ea4146bd98eec/LICENSE) · [Plugin version manifest](https://github.com/lurkar/just-add-z/blob/d1e12a9f9a0ccd0fd7f3201d65aec84a222a010e4562e8bc897ea4146bd98eec/.claude-plugin/plugin.json) · [Exact author Mac CI](https://github.com/lurkar/just-add-z/actions/runs/48483786663)

**[Godot AI Animation Toolkit](https://github.com/michaltomczykowski/godot-ai-animation-toolkit)**

Author 2.0.0 release notes specify ten tool families and 103 operations, procedural humanoid clips, AnimationTree wiring, sequence composition and editor inspection. Release qualification uses Godot 4.7.2 with Godot AI 4.4.2 on Windows and Linux; authors report clean-install checks and a Linux rendered-preview check passed, but an intermittent stock Godot Linux scene-save crash remains unresolved. Gameplay movement and collision are separate from generated clips. Exact two author push CI workflow summaries succeeded; no independent test or broader platform verification. MIT original add-on; Godot AI dependency and third-party assets have separate terms. Private rigs and review recordings excluded by author. No editor, package, media, model or animation run or retrieval.

Tags: `Godot` · `Animation` · `Rigging` · `Motion inspection`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/tree/8f1724ded9fbaf01246ba9a15163636b1b59eec3) · [Pinned original software license](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/blob/8f1724ded9fbaf01246ba9a15163636b1b59eec3/LICENSE) · [Pinned author documentation](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/blob/8f1724ded9fbaf01246ba9a15163636b1b59eec3/README.md) · [Author release qualification and known limits](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/blob/8f1724ded9fbaf01246ba9a15163636b1b59eec3/docs/releases/2.0.0.md) · [Exact author CI workflow summary](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/actions/runs/46860420779) · [Exact author CI workflow summary](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/actions/runs/46860404828)

**[ShapeWright](https://github.com/billtruong003/ShapeWright)**

Author package version 1.0.0 describes named part and parameter recipes, eight validation layers and reproducible export. Author experiment ledger records ten fresh-agent experiments, all in the same model family, with one smaller-model trial and cross-vendor testing blocked. One cost target was not met, with held-out cost 81% higher; a modular house kit acceptance test was partial. Godot in-engine delivery is author-reported, not independent Unreal or universal quality assurance. Four exact author push CI, release and docs workflow summaries succeeded. Apache-2.0 original software; imported assets and dependencies have separate terms. No modeling, render, model, package or game run or acquisition.

Tags: `Procedural assets` · `Mesh validation` · `GLB export` · `Authoring recipes`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/billtruong003/ShapeWright/tree/e01b268a8987bb3abc95c9754292aa4667b8ff9e) · [Pinned original software license](https://github.com/billtruong003/ShapeWright/blob/e01b268a8987bb3abc95c9754292aa4667b8ff9e/LICENSE) · [Pinned author documentation](https://github.com/billtruong003/ShapeWright/blob/e01b268a8987bb3abc95c9754292aa4667b8ff9e/README.md) · [Package version and license declaration](https://github.com/billtruong003/ShapeWright/blob/e01b268a8987bb3abc95c9754292aa4667b8ff9e/pyproject.toml) · [Author experiment ledger including negative results](https://github.com/billtruong003/ShapeWright/blob/e01b268a8987bb3abc95c9754292aa4667b8ff9e/docs/experiments/README.md) · [Exact author ci workflow summary](https://github.com/billtruong003/ShapeWright/actions/runs/37404381933) · [Exact author release workflow summary](https://github.com/billtruong003/ShapeWright/actions/runs/37404381875) · [Exact author docs workflow summary](https://github.com/billtruong003/ShapeWright/actions/runs/37404381960) · [Exact author ci workflow summary](https://github.com/billtruong003/ShapeWright/actions/runs/37403496488)

**[GodotLevelBuilder](https://github.com/glebasos/GodotLevelBuilder)**

Author documentation describes a non-AI Godot 4.7/C# desktop level-design application: procedural ArrayMesh primitives, snapping, editable Resource source and native .tscn baking. Preview baking is distinct from exporting merged geometry and collision to a target project; it is not a verified playable level or pathfinding guarantee. The source includes a Kenney prototype texture pack with separate terms. MIT original software; no exact author push CI was found and no release package or independent runtime validation established. No native editor, project, media or game run.

Tags: `Godot` · `Level blockout` · `Procedural geometry` · `Scene baking`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/glebasos/GodotLevelBuilder/tree/245f1f3f944a20dd37245cae6df0343c51555d3d) · [Pinned original software license](https://github.com/glebasos/GodotLevelBuilder/blob/245f1f3f944a20dd37245cae6df0343c51555d3d/LICENSE) · [Pinned author documentation](https://github.com/glebasos/GodotLevelBuilder/blob/245f1f3f944a20dd37245cae6df0343c51555d3d/README.md)

**[Godot–Blender Asset Pipeline](https://github.com/CaDs/godot-blender-asset-pipeline)**

Author validation records a procedural asset fixture on macOS, Blender 5.1.2 and Godot 4.7: seven unit tests pass, an exported scene has 12 visible mesh instances and 9,348 visible triangles, three materials and two collision nodes after import. A repeated clean-copy check passed; one approach image was rejected and recaptured. Authors explicitly state that primitive fixture renders prove mechanics only, not commercial visual quality or acceptance. No exact push CI was found. Original software MIT, copyright line unnamed; author repository handle CaDs, separately licensed tools, assets and optional services. No build, media retrieval or engine execution.

Tags: `Blender` · `Godot` · `Asset export` · `Visual review`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/CaDs/godot-blender-asset-pipeline/tree/6d30b2ecb7db67abcd6e7a801c46ce7466b1a8f2) · [Pinned original software license](https://github.com/CaDs/godot-blender-asset-pipeline/blob/6d30b2ecb7db67abcd6e7a801c46ce7466b1a8f2/LICENSE) · [Pinned author documentation](https://github.com/CaDs/godot-blender-asset-pipeline/blob/6d30b2ecb7db67abcd6e7a801c46ce7466b1a8f2/README.md) · [Author fixture validation and limits](https://github.com/CaDs/godot-blender-asset-pipeline/blob/6d30b2ecb7db67abcd6e7a801c46ce7466b1a8f2/VALIDATION.md)

**[PICG · PCG-AI](https://github.com/DJ-Huang/PCG-AI)**

Author version file is 0.1.0. The native C++ graph core and editable .pcg source support web authoring, Unity scene bindings and procedural asset export per author docs; the Unity Player currently requires a same-machine native cook-service sidecar. Unreal, Godot, Blender and standalone Three.js runtime adapters are explicitly planned, not current verified features. Optional Meshy and Tripo services require separate access and terms; no API calls made. Exact push CI not found. Original software Apache-2.0, generic license without named copyright holder; public repository maintainer handle only. No native process, services, asset or media retrieved or run.

Tags: `Procedural assets` · `Scene graphs` · `Unity` · `Cross-host contracts`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/DJ-Huang/PCG-AI/tree/e13f9a9c0b93f0d5b8a067702474098552061a45) · [Pinned original software license](https://github.com/DJ-Huang/PCG-AI/blob/e13f9a9c0b93f0d5b8a067702474098552061a45/LICENSE) · [Pinned author documentation](https://github.com/DJ-Huang/PCG-AI/blob/e13f9a9c0b93f0d5b8a067702474098552061a45/README.md) · [Author version file](https://github.com/DJ-Huang/PCG-AI/blob/e13f9a9c0b93f0d5b8a067702474098552061a45/VERSION)

**[AnimStudio · Sheggyb](https://github.com/Sheggyb/AnimStudio)**

Pinned author package version 1.5.3 is marked private. Documentation describes skeleton and layer editing, locally saved projects, GLB export and JSON clip-event metadata, with an optional MCP bridge. No direct FBX export claim. The author reports 81 headless unit tests; no exact CI evidence was located, and author tests do not establish independent engine import or GLB parity. Original software package declares AGPL-3.0-or-later. Animation packs are separately user-provided; the tracked animations directory contains instructions rather than bundled animation packs. Mixamo, Quaternius and other third-party rights remain separate. No agent, service, editor, private project, asset or package run or acquired.

Tags: `Character animation` · `Rigging` · `GLB export` · `Layered animation`. Source reviewed: 2026-12-30. Further reading: [Pinned original author source](https://github.com/Sheggyb/AnimStudio/tree/7be8a3e0302487c51e97dc4f8e106cbea054d573) · [Pinned author documentation](https://github.com/Sheggyb/AnimStudio/blob/7be8a3e0302487c51e97dc4f8e106cbea054d573/README.md) · [Version and software-license declaration](https://github.com/Sheggyb/AnimStudio/blob/7be8a3e0302487c51e97dc4f8e106cbea054d573/package.json) · [Pinned original software license](https://github.com/Sheggyb/AnimStudio/blob/7be8a3e0302487c51e97dc4f8e106cbea054d573/LICENSE) · [Third-party animation-pack instructions](https://github.com/Sheggyb/AnimStudio/blob/7be8a3e0302487c51e97dc4f8e106cbea054d573/animations/README.md)

**[Procedural Level Toolkit](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit)**

Author documentation labels this V1, with manual room and logical graph authoring, automatic spatial assembly, and errors for unsatisfiable layouts. EditMode regression tests are documented; exact push workflow history contained no runs, and the author explicitly distinguishes automated regression from manual editor usability. Runtime graph generation and multiplayer are deferred. The exact root MIT license is present despite stale generic README licensing instructions. Unity and any optional third-party packs have independent terms; author says paid assets are not required for its sample. No sample or engine executed; not independent playability or commercial qualification.

Tags: `Unity` · `Procedural assembly` · `Level design` · `Editor testing`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit/tree/5e6e3ee3bbc1fbce459a277c6d8b95695dec2f79) · [Pinned original software license](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit/blob/5e6e3ee3bbc1fbce459a277c6d8b95695dec2f79/LICENSE) · [Pinned author documentation](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit/blob/5e6e3ee3bbc1fbce459a277c6d8b95695dec2f79/README.md)

**[OmniMesh](https://github.com/DanAzanza/OmniMesh)**

Pinned project declares version 0.9.2, described by the author as a preview; release publication was not independently established. Root license contains GPL version 3 terms; README explicitly declares GPL-3.0-or-later. Author separately declares generated export outputs CC0-1.0, not a relicensing of user-supplied or third-party meshes or textures. Exact author CI 52338601687 succeeded; workflow covers Linux/Windows Python 3.12 lint/tests and Linux headless Blender 5.2.5 and 5.3.0 integration. Its dual-runtime coverage threshold is an author gate, not independently reproduced or actual Unity/Unreal native import qualification. Scope is virtual game asset QA and packaging only. No Blender, model, assets, external service or engine executed.

Tags: `Blender` · `Mesh validation` · `LOD` · `Game asset export`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/DanAzanza/OmniMesh/tree/22801a6b9a093e5e69490478e4ba907655768275) · [Pinned original software license](https://github.com/DanAzanza/OmniMesh/blob/22801a6b9a093e5e69490478e4ba907655768275/LICENSE) · [Pinned author documentation](https://github.com/DanAzanza/OmniMesh/blob/22801a6b9a093e5e69490478e4ba907655768275/README.md) · [Pinned pyproject.toml](https://github.com/DanAzanza/OmniMesh/blob/22801a6b9a093e5e69490478e4ba907655768275/pyproject.toml) · [Pinned .github/workflows/ci.yml](https://github.com/DanAzanza/OmniMesh/blob/22801a6b9a093e5e69490478e4ba907655768275/.github/workflows/ci.yml) · [Exact author CI workflow summary](https://github.com/DanAzanza/OmniMesh/actions/runs/52338601687)

**[BlenderBridge · Unreal Engine](https://github.com/marko-builds/BlenderBridge)**

Author README identifies v0.1 and UE5.7 or later. The author reports C++ editor module compilation against UE5.7.4 and a Python headless scan smoke check for mapping validated props, not a successful editor-panel click-through, actual asset import or walkthrough; those are explicitly pending. Material auto-wiring is marked v0.2 roadmap rather than a verified v0.1 feature. No matching push CI workflow located. Original software MIT; Unreal licensing and imported content rights independent. No editor, package, project, asset, actual import, code or test executed.

Tags: `Blender` · `Unreal Engine` · `Asset ingest` · `Preflight validation`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/marko-builds/BlenderBridge/tree/5e020ef8d979704b9aab13ce617ad33900ea66be) · [Pinned original software license](https://github.com/marko-builds/BlenderBridge/blob/5e020ef8d979704b9aab13ce617ad33900ea66be/LICENSE) · [Pinned author documentation](https://github.com/marko-builds/BlenderBridge/blob/5e020ef8d979704b9aab13ce617ad33900ea66be/README.md)

**[Atrium · Room Creator](https://github.com/thirteenthseat/Atrium)**

Pinned Room Creator plug-in manifest 1.17.0, Godot 4.7.2. Authors document room editing, validated static scene export, seeded dungeon planning and scene geometry. Exact author addon-smoke workflow 52117217819 succeeded; pinned workflow contains clean addon-only installation, import/parsing, deterministic generation, geometry/passage and export checks plus virtual graphical-editor transactions. This does not establish Windows interactive acceptance or each game's controller and physics settings. Legacy RoomCreator and DungeonGenerator nodes do not share all new guarantees. Export can replace manually edited output; multi-floor options are constrained. Original MIT software, engine/third-party assets separate. No game, editor or scene generation executed.

Tags: `Godot` · `Procedural rooms` · `Scene validation` · `Native scene export`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/thirteenthseat/Atrium/tree/315b74a5ea72e7851f386752cea16b4b418a5283) · [Pinned original software license](https://github.com/thirteenthseat/Atrium/blob/315b74a5ea72e7851f386752cea16b4b418a5283/LICENSE) · [Pinned author documentation](https://github.com/thirteenthseat/Atrium/blob/315b74a5ea72e7851f386752cea16b4b418a5283/README.md) · [Pinned plugin version and author](https://github.com/thirteenthseat/Atrium/blob/315b74a5ea72e7851f386752cea16b4b418a5283/addons/room_creator/plugin.cfg) · [Pinned author validation workflow](https://github.com/thirteenthseat/Atrium/blob/315b74a5ea72e7851f386752cea16b4b418a5283/.github/workflows/godot-ci.yml) · [Exact author Godot 4.7.2 addon smoke workflow summary](https://github.com/thirteenthseat/Atrium/actions/runs/52117217819)

**[Dungeon Crawler 3D](https://github.com/p-lorenzo/dungeon-crawler-3d)**

Pinned Godot add-on version 1.0.0. Author documents in-memory prefab layout checks, connector compatibility, seeded prop selection, abstract solvability checks and optional navigation mesh adaptation. Eight documented headless test categories include abstract topology, navmesh, prop selection, connectors and room structure. Exact author Release workflow 28081125663 succeeded; a release workflow is not evidence that all author tests ran or passed, or that generated games are universally playable. Original MIT software; Godot, demo and imported asset terms separate. No engine, level generation, gameplay, or physical navigation tested.

Tags: `Godot` · `Procedural levels` · `Prefab rooms` · `Layout validation`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/p-lorenzo/dungeon-crawler-3d/tree/cf67645b66942d4239730e79a721c995cfa5b1e8) · [Pinned original software license](https://github.com/p-lorenzo/dungeon-crawler-3d/blob/cf67645b66942d4239730e79a721c995cfa5b1e8/LICENSE) · [Pinned author documentation](https://github.com/p-lorenzo/dungeon-crawler-3d/blob/cf67645b66942d4239730e79a721c995cfa5b1e8/README.md) · [Pinned add-on manifest](https://github.com/p-lorenzo/dungeon-crawler-3d/blob/cf67645b66942d4239730e79a721c995cfa5b1e8/addons/dungeon_crawler_3d/plugin.cfg) · [Exact author Release workflow summary](https://github.com/p-lorenzo/dungeon-crawler-3d/actions/runs/28081125663)

**[Roommate · Procedural 3D Level Builder](https://github.com/hoork/roommate)**

Pinned plugin 0.3.2 from Hoork. Author describes customizable block types, declarative style resources, mesh, collision, instanced scenes and navigation outputs in Godot 4. No matching push CI workflow run was located; the author's idle-after-generation description does not establish zero performance cost or generated level playability. Original software MPL 2.0, with file-level copyleft obligations for covered distributed files; Kamenka credited for logo/icons independently. Godot and additional asset rights separate. No performance, game, authoring or export run.

Tags: `Godot` · `Procedural rooms` · `Declarative styles` · `Scene authoring`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/hoork/roommate/tree/fd9381b5e833807c83e10af50fd95fb4ca0b6bb3) · [Pinned original software license](https://github.com/hoork/roommate/blob/fd9381b5e833807c83e10af50fd95fb4ca0b6bb3/LICENSE) · [Pinned author documentation](https://github.com/hoork/roommate/blob/fd9381b5e833807c83e10af50fd95fb4ca0b6bb3/README.md) · [Pinned plugin version and author](https://github.com/hoork/roommate/blob/fd9381b5e833807c83e10af50fd95fb4ca0b6bb3/addons/roommate/plugin.cfg)

**[Open Painter](https://github.com/caspianmoon/open_painter)**

Original documentation specifies Blender 5.2 or later and GPL-3.0-or-later. Four exact author push CI workflow summaries succeeded, for CPU reference and Blender acceptance and for native C core explicitly not GPU qualification. The author testing document distinguishes simulated backend contracts, actual GPU probes, a 1K gate and heavier 2K options; small numerical fixtures do not establish responsiveness on real artist projects. Offline add-on and materials are author-described as free; optional hosted MCP requires paid plans and optional Codex connection uses an account. Neither hosted service, installer, account, external connection, GPU qualification nor game-engine export parity independently tested. Original software license separate from third-party assets and services; no media, packages or code executed.

Tags: `Blender` · `PBR materials` · `Texture painting` · `Material baking`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/caspianmoon/open_painter/tree/6a08e7942e70848431fb38f6704ca3a64028facd) · [Pinned original software license](https://github.com/caspianmoon/open_painter/blob/6a08e7942e70848431fb38f6704ca3a64028facd/LICENSE) · [Pinned author documentation](https://github.com/caspianmoon/open_painter/blob/6a08e7942e70848431fb38f6704ca3a64028facd/README.md) · [Pinned author validation and limitations](https://github.com/caspianmoon/open_painter/blob/6a08e7942e70848431fb38f6704ca3a64028facd/TESTING.md) · [Exact author CPU reference and Blender acceptance workflow summary](https://github.com/caspianmoon/open_painter/actions/runs/51808307254) · [Exact author Native C core (not GPU qualification) workflow summary](https://github.com/caspianmoon/open_painter/actions/runs/51808307234) · [Exact author Native C core (not GPU qualification) workflow summary](https://github.com/caspianmoon/open_painter/actions/runs/51806748235) · [Exact author CPU reference and Blender acceptance workflow summary](https://github.com/caspianmoon/open_painter/actions/runs/51806748196)

**[Reverse Animate Anything](https://github.com/GameFXAI/reverse-animate-anything)**

Pinned JavaScript package version 1.0.0, Three.js 0.186.1. Authors document animation retargeting, export checks, clip/structure comparison and new-loader GLB verification routines. The package has test and benchmark scripts; no matching push CI run or independently verified pass rate or engine import was found. Author explicitly says the repository ships no character assets, animation clips or textures; source rigs, clips and target meshes must have their own rights. Original MIT software and third-party dependencies are separate. No character media, generated models, motion data, program, game, asset export or benchmark acquired or executed.

Tags: `Animation retargeting` · `GLB validation` · `Skeletal clips` · `Asset QA`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/GameFXAI/reverse-animate-anything/tree/5aeda9f079b69ca29a35e393e7db809dea974b2b) · [Pinned original software license](https://github.com/GameFXAI/reverse-animate-anything/blob/5aeda9f079b69ca29a35e393e7db809dea974b2b/LICENSE) · [Pinned author documentation](https://github.com/GameFXAI/reverse-animate-anything/blob/5aeda9f079b69ca29a35e393e7db809dea974b2b/README.md) · [Pinned release metadata and test scripts](https://github.com/GameFXAI/reverse-animate-anything/blob/5aeda9f079b69ca29a35e393e7db809dea974b2b/package.json)

**[HammerForge](https://github.com/saworbit/hammerforge)**

Pinned plugin declares 0.4.1-dev, Godot 4.7+, and the author describes an early alpha solo project. Original source MIT. The pinned CI specifies lint, formatting and several unit/integration checks; exact push workflow lookup returned zero runs, so documented test totals and editor behavior remain author claims rather than exact-version success evidence. The optional agent bridge is disabled at editor startup; author documents explicit activation, edit undo and retry boundaries. External gda integration is a separate dependency, not bundled. Author notes editor-context defects are difficult to reproduce headlessly. No editor, project changes, bridge connection, game, assets or media accessed.

Tags: `Godot` · `Level editor` · `Scene baking` · `Editor validation`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/saworbit/hammerforge/tree/97a333c86473338de3f80700568811527f1fb9d9) · [Pinned software license](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/LICENSE) · [Pinned author documentation](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/README.md) · [Pinned addons/hammerforge/plugin.cfg](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/addons/hammerforge/plugin.cfg) · [Pinned .github/workflows/ci.yml](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/.github/workflows/ci.yml) · [Pinned hammerforge_mcp/README.md](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/hammerforge_mcp/README.md)

**[Toyxyz Blender Retargeter](https://github.com/toyxyz/toyxyz-blender-retargeter)**

Pinned Blender manifest declares 0.4.38, Blender 5.0 minimum, maintainer Toyxyz and GPL-3.0-or-later; root license contains GPL version 3 terms and pinned extension implementation was located. Author describes editable bone correspondence and animation baking with a known hand-contact limitation. No exact push workflow runs found; release publication, animation quality, commercial pipeline fit and game-engine export were not independently validated. Scope is virtual game character animation only. Third-party rig/animation assets and source motion have independent rights; no rig, footage, human data, live input, package or Blender execution.

Tags: `Blender` · `Virtual rig animation` · `Retargeting` · `Animation baking`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/toyxyz/toyxyz-blender-retargeter/tree/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1) · [Pinned software license](https://github.com/toyxyz/toyxyz-blender-retargeter/blob/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1/LICENSE) · [Pinned author documentation](https://github.com/toyxyz/toyxyz-blender-retargeter/blob/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1/README.md) · [Pinned blender_manifest.toml](https://github.com/toyxyz/toyxyz-blender-retargeter/blob/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1/blender_manifest.toml) · [Pinned __init__.py](https://github.com/toyxyz/toyxyz-blender-retargeter/blob/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1/__init__.py)

**[Geode](https://github.com/spcbeck/geode)**

Pinned shard 0.14.0, Crystal 1.22+. Author CI 51420332770 passed format/Ameba and Linux/macOS spec/build jobs; cached Ameba compilation and cross-platform dependency install steps were skipped as appropriate. Author Release 51420332949 succeeded separately. Author 260 cooked-asset benchmark is their specific workflow, not general game or independent performance. Companion libraries and native dependencies retain separate licenses. Source-only focus is virtual geometry, image-material imports and asset inventory validation; optional audio, arbitrary exec adapters, project writes and external providers not used. No assets, audio, executables, project, Godot import, service or pipeline run.

Tags: `Asset pipeline` · `Godot` · `glTF` · `Import validation` · `CI asset budgets`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/spcbeck/geode/tree/d42ddb8e874616c285a88452ec8fc912e2927459) · [Pinned software license](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/LICENSE) · [Pinned README.md](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/README.md) · [Pinned shard.yml](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/shard.yml) · [Pinned docs/ci-guide.md](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/docs/ci-guide.md) · [Pinned src/geode.cr](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/src/geode.cr) · [Pinned src/geode/cli_main.cr](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/src/geode/cli_main.cr) · [Exact author CI workflow](https://github.com/spcbeck/geode/actions/runs/51420332770) · [Exact author Release workflow](https://github.com/spcbeck/geode/actions/runs/51420332949)

**[Keyframe.it Studio](https://github.com/kendall8388/Keyframe-it)**

Pinned private package 0.1.0. Exact author CI 50643639671 completed type checks, Vitest, schema, build and Chromium Playwright; registry publication 50643639733 succeeded separately. Author initial release audit reports 216 editor/unit tests passed, 24 fixture-dependent skipped and 14 MCP connector tests passed; mocked feedback/share delivery, no paid model generation and no comprehensive security audit or cross-platform build determinism. Root MIT covers owner-confirmed original code/artwork only; Sprout Bot CC0, official Spine vendor runtimes, third-party components and branding rights separate. No provider keys, hosted feedback/shares, user projects, official runtime assets, models, media or browser/editor execution used.

Tags: `Skeletal animation` · `Game art` · `Sprite sheets` · `Asset export`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/kendall8388/Keyframe-it/tree/99a48c8165aa5bf705e6a66d001ff28a1ff852b6) · [Pinned software license](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/LICENSE) · [Pinned README.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/README.md) · [Pinned package.json](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/package.json) · [Pinned LICENSE-SCOPE.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/LICENSE-SCOPE.md) · [Pinned THIRD_PARTY_NOTICES.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/THIRD_PARTY_NOTICES.md) · [Pinned RELEASE-AUDIT.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/RELEASE-AUDIT.md) · [Pinned ASSETS_LICENSE.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/ASSETS_LICENSE.md) · [Exact author CI workflow](https://github.com/kendall8388/Keyframe-it/actions/runs/50643639671) · [Exact author Publish to MCP Registry workflow](https://github.com/kendall8388/Keyframe-it/actions/runs/50643639733)

**[Planet-Generator](https://github.com/Hoimar/Planet-Generator)**

Exact development pin is from July 2023: project.godot declares Godot 4.1, whereas the README still says tested with Godot 3.x. This discrepancy is preserved; neither current migration nor editor integration is independently verified. Author roadmap marks configurable shape and noise resources, terrain chunk LOD and basic atmosphere as implemented; editor integration, texturing, biomes and several graphics extensions remain incomplete. Exact push CI lookup returned zero runs. MIT copyright Hoimar; adapted atmosphere shader by Marc Gilleron (MIT) and icon credit CC0 are separate. No real geospatial, planetary science, vehicle/flight, simulation or performance claims; no demo, assets, native software or media executed/acquired.

Tags: `Godot` · `Procedural terrain` · `Terrain LOD`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Hoimar/Planet-Generator/tree/a6626b9d600eebcba909183395e34c319e49369e) · [Pinned software license](https://github.com/Hoimar/Planet-Generator/blob/a6626b9d600eebcba909183395e34c319e49369e/LICENSE) · [Pinned author readme](https://github.com/Hoimar/Planet-Generator/blob/a6626b9d600eebcba909183395e34c319e49369e/README.md) · [Pinned package/version or implementation documentation](https://github.com/Hoimar/Planet-Generator/blob/a6626b9d600eebcba909183395e34c319e49369e/project.godot)

**[Flipdot](https://github.com/Danikakes/flipdot)**

Pinned addon version 1.0.0. Author describes manual animation playback cadence, interpolation modes and restoring prior track settings when disabled; supports inline AnimationPlayer libraries and imported libraries as documented. Plugin manifest additionally mentions AnimationTree, but the README focuses on AnimationPlayer and support was not independently exercised. Exact push CI lookup returned zero runs. Author MIT source only; imported animations have separate rights. No actual project edit, animation assets, engine run or media acquisition.

Tags: `Godot` · `Animation stylization` · `Playback timing`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Danikakes/flipdot/tree/32f37c4ccd9f6dafa83a445a3417a5046dd16498) · [Pinned software license](https://github.com/Danikakes/flipdot/blob/32f37c4ccd9f6dafa83a445a3417a5046dd16498/LICENSE) · [Pinned author readme](https://github.com/Danikakes/flipdot/blob/32f37c4ccd9f6dafa83a445a3417a5046dd16498/README.md) · [Pinned package/version or implementation documentation](https://github.com/Danikakes/flipdot/blob/32f37c4ccd9f6dafa83a445a3417a5046dd16498/addons/flipdot/plugin.cfg)

**[Axiom Asset Pipeline](https://github.com/A2DR1/axiom-asset-pipeline)**

Pinned author source describes Blender 4.3+/Godot 4/Python 3.10+; tested by author on Linux with Python 3.12, Blender 4.3.2 and Godot 4.8. Narrow trusted, self-contained, uncompressed static triangle mesh contract, rejects over-budget inputs rather than decimating; no rigs, clips, morphs, external resources or general material fidelity. Author describes primitive crate fixture and imported bounds check, not real game validation. Experimental Meshy CLI adapter contract is fixture-tested only; live upload requires account and may charge, not used. Exact pin push CI lists zero runs, no independent reproduction. MIT original repository code/docs, provider input/output and third-party asset permissions separate.

Tags: `Blender` · `Godot` · `GLB asset QA`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/A2DR1/axiom-asset-pipeline/tree/22e130ea74c38a68760e82996c538d50c6f1c3e4) · [Pinned MIT software license](https://github.com/A2DR1/axiom-asset-pipeline/blob/22e130ea74c38a68760e82996c538d50c6f1c3e4/LICENSE) · [Pinned author documentation](https://github.com/A2DR1/axiom-asset-pipeline/blob/22e130ea74c38a68760e82996c538d50c6f1c3e4/README.md)

**[Mossridge Terrain](https://github.com/Skuarex5/Mossridge-Terrain)**

Pinned project config selects Compatibility renderer; author describes a Godot 4.8 fictional level-design demo, terrain mesh detail/collision, decorative water and project brush library. Terrain fixed 256 by 256 virtual metres with sectors, set sample spacing and unit node scale; water has no simulated depth or swimming. Scene brush instances may retain scripts and collisions. Author reports AI help for code/logo; no logo, scene or asset adopted. Exact pin push CI contains zero runs; no editor, rendering, scene interaction or real terrain assessment performed. MIT source, any imported third-party prop art and scripts independently governed. Included demo documentation is an editor specimen, not gameplay verification.

Tags: `Godot` · `Terrain editing` · `Model scattering`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Skuarex5/Mossridge-Terrain/tree/c2d8d4d3405ad2aad6dc28dce1c363e12e3ab6c5) · [Pinned MIT software license](https://github.com/Skuarex5/Mossridge-Terrain/blob/c2d8d4d3405ad2aad6dc28dce1c363e12e3ab6c5/LICENSE) · [Pinned author documentation](https://github.com/Skuarex5/Mossridge-Terrain/blob/c2d8d4d3405ad2aad6dc28dce1c363e12e3ab6c5/README.md) · [Pinned project/package configuration](https://github.com/Skuarex5/Mossridge-Terrain/blob/c2d8d4d3405ad2aad6dc28dce1c363e12e3ab6c5/project.godot)

**[Unity Animation Relinker](https://github.com/spy-crab/Unity-animation-Relinker)**

Author README marks version 0.1 and reports Windows-only testing, Linux and macOS untested. Inspects invalid paths in animation controllers and offers per-binding rename or find-and-replace without opening prefabs. This is editor asset maintenance, not motion retargeting quality, runtime animation parity or full-project QA. Exact pin push CI lists zero runs. Author credits hfcRed Animation-Repathing as an early research reference; no shared code or rights asserted. MIT source copyright folvaen; separate Unity and project assets/rigs. Nothing was loaded, renamed, or executed.

Tags: `Unity` · `Animation binding` · `Rig maintenance`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/spy-crab/Unity-animation-Relinker/tree/b3272dbd6f3817dfdd7827a424e01554f7e7cc33) · [Pinned MIT software license](https://github.com/spy-crab/Unity-animation-Relinker/blob/b3272dbd6f3817dfdd7827a424e01554f7e7cc33/LICENSE) · [Pinned author documentation](https://github.com/spy-crab/Unity-animation-Relinker/blob/b3272dbd6f3817dfdd7827a424e01554f7e7cc33/README.md)

**[Godot Voxel Level Editor](https://github.com/pixelipy/Godot-Voxel-Level-Editor)**

Pinned 2022-era project config_version=4 uses Spatial and NativeScript/GDNative GitAPI singleton; Godot 4 compatibility not established. Author describes brushes, per-face block mesh and object scene instances, chunk lifecycle, shared texture atlas, plus a slow-save and broken sorting warning. Native GitAPI and example assets are separate unverified dependency/rights, not acquired or executed; no recommendation to load native singleton. Exact push CI lists zero runs; author demo only, not independently evaluated or modern production-ready. MIT repository source, no overall dependency/art grant.

Tags: `Godot 3` · `Voxel editing` · `Chunked level authoring`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/pixelipy/Godot-Voxel-Level-Editor/tree/9e26543d6cb39801f321a4696b22563a1884cdc6) · [Pinned MIT software license](https://github.com/pixelipy/Godot-Voxel-Level-Editor/blob/9e26543d6cb39801f321a4696b22563a1884cdc6/LICENSE) · [Pinned author documentation](https://github.com/pixelipy/Godot-Voxel-Level-Editor/blob/9e26543d6cb39801f321a4696b22563a1884cdc6/README.md) · [Pinned project/package configuration](https://github.com/pixelipy/Godot-Voxel-Level-Editor/blob/9e26543d6cb39801f321a4696b22563a1884cdc6/project.godot)

**[Godot Shader Studio](https://github.com/slice-soft/ss-godot-shader-studio)**

Pinned plugin 0.11.1, author states Godot 4.5+, separate graph/type/compiler/serializer from built-in VisualShader; exported plain .gdshader does not require the addon at runtime (author claim), 295 nodes in 27 categories listed by README. Author documents node/domain shader-parser test suite but exact push CI 48318067071 shows release/docs/landing PR and packaging only, with release synchronization/checkout steps skipped; no exact shader parse or GPU rendering test observed. MIT source, Slice Soft/Abeki Studio GameForge described by author, no brand asset used. No editor, shader compile, release download, media or third-party source/project run.

Tags: `Godot` · `Shader nodes` · `Material authoring`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/slice-soft/ss-godot-shader-studio/tree/fe0f21cac6821013abcc54039b5de98a1555b6f8) · [Pinned MIT software license](https://github.com/slice-soft/ss-godot-shader-studio/blob/fe0f21cac6821013abcc54039b5de98a1555b6f8/LICENSE) · [Pinned author documentation](https://github.com/slice-soft/ss-godot-shader-studio/blob/fe0f21cac6821013abcc54039b5de98a1555b6f8/README.md) · [Pinned project/package configuration](https://github.com/slice-soft/ss-godot-shader-studio/blob/fe0f21cac6821013abcc54039b5de98a1555b6f8/addons/ss_godot_shader_studio/plugin.cfg) · [Exact author CI Release (not independently run)](https://github.com/slice-soft/ss-godot-shader-studio/actions/runs/48318067071)

**[Honami Animation System](https://github.com/loyal-studio/Honami-Animation-System)**

Pinned package 0.3.0-beta.1, Unity 6000.0, explicitly depends on Burst 1.8.18, Collections 2.5.1 and Mathematics 1.3.2. Beta supports virtual character/prop clip, graph, transition and masked blending workflows. Author claims allocation-free evaluation but no independent performance; no runtime Humanoid retargeting, flat blend lists without nesting/Direct mode, aim-offset noted as planned. Author's offline Humanoid Baker not tested. Exact push CI zero. MIT repository code, Unity/dependency and imported commercial clip rights independent. No real human/robot or physical action, device, project, animation model, audio/video or runtime accessed.

Tags: `Unity` · `Animation graph` · `Virtual rig workflow`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/loyal-studio/Honami-Animation-System/tree/02f3d34e4efee8960b5662349e1d325edd375c64) · [Pinned MIT software license](https://github.com/loyal-studio/Honami-Animation-System/blob/02f3d34e4efee8960b5662349e1d325edd375c64/LICENSE) · [Pinned author documentation](https://github.com/loyal-studio/Honami-Animation-System/blob/02f3d34e4efee8960b5662349e1d325edd375c64/README.md) · [Pinned project/package configuration](https://github.com/loyal-studio/Honami-Animation-System/blob/02f3d34e4efee8960b5662349e1d325edd375c64/package.json)

**[Hewn](https://github.com/haker2377/hewn)**

Pinned plugin 0.9 early release. Author describes converting custom objects to standard Godot scene nodes and meshes on export; no runtime plugin needed according to README. Native gdextension C++ build uses godot-cpp. Exact author push CI 52756148296 and 52756148023 succeeded Windows/macOS/Linux builds with dependency-cache retrieval steps skipped; first packaged release, second release job skipped. They are compilation/package gates, not author documented manual editor-input or geometry regression tests actually observed in those jobs. Author warns to back up because early-release edits can fail. MIT source; pinned THIRD_PARTY credits Godot Engine contributors' MIT godot-cpp. No imported meshes, tools, binaries, media or editor run.

Tags: `Godot` · `Mesh modeling` · `Level authoring`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/haker2377/hewn/tree/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a) · [Pinned MIT software license](https://github.com/haker2377/hewn/blob/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a/LICENSE) · [Pinned author documentation](https://github.com/haker2377/hewn/blob/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a/README.md) · [Pinned THIRD_PARTY.md](https://github.com/haker2377/hewn/blob/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a/THIRD_PARTY.md) · [Pinned project/addons/hewn/plugin.cfg](https://github.com/haker2377/hewn/blob/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a/project/addons/hewn/plugin.cfg) · [Exact author CI Build (not independently run)](https://github.com/haker2377/hewn/actions/runs/52756148296) · [Exact author CI Build (not independently run)](https://github.com/haker2377/hewn/actions/runs/52756148023)

**[CSG Mesh Editor](https://github.com/PiCode9560/godot-csg-mesh-editor)**

Pinned source describes applying CSG edits to a new or existing mesh and retaining the editing metadata, different from full polygon modeling, procedural dungeon tools or one-way CSG bake. Exact plugin version and broad Godot compatibility matrix not independently established; author supplies official asset catalog links. Exact push CI contains zero runs; no independent roundtrip, topology, render, collision, or editor test. MIT original software; any imported models and engine assets separately governed. No actual mesh edits or installation made.

Tags: `Godot` · `CSG` · `Non-destructive mesh editing`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/PiCode9560/godot-csg-mesh-editor/tree/5afc1f8fb25f0922ebfb832608d7d9fbaa963db9) · [Pinned MIT software license](https://github.com/PiCode9560/godot-csg-mesh-editor/blob/5afc1f8fb25f0922ebfb832608d7d9fbaa963db9/LICENSE) · [Pinned author documentation](https://github.com/PiCode9560/godot-csg-mesh-editor/blob/5afc1f8fb25f0922ebfb832608d7d9fbaa963db9/README.md)

**[Godot Road Generator](https://github.com/TheDuckCow/godot-road-generator)**

Pinned plugin 0.9.5 targets Godot 4.4+ on main; README marks the addon feature-incomplete and lists older 0.9.0/Godot 4.3 and 0.6.0/Godot 3.5–3.6 branches separately. Author documents modular materials, procedural intersections, custom geometry and editable glTF/GLB export. RoadLane/edge curve support for intersections is future work. Exact main push CI query returned zero runs; no independent scene, editor, export or performance check. MIT author source only; demo assets, host and dependencies have separate rights. Catalog scope is fictional game geometry authoring, not real transport engineering, traffic management or driving guidance.

Tags: `Godot` · `Modular mesh` · `Level authoring`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/TheDuckCow/godot-road-generator/tree/7cbefde04e57a84499c5d8ba636c9cb4fd7d22c0) · [Pinned MIT code license](https://github.com/TheDuckCow/godot-road-generator/blob/7cbefde04e57a84499c5d8ba636c9cb4fd7d22c0/LICENSE) · [Pinned author documentation](https://github.com/TheDuckCow/godot-road-generator/blob/7cbefde04e57a84499c5d8ba636c9cb4fd7d22c0/README.md) · [Pinned addons/road-generator/plugin.cfg](https://github.com/TheDuckCow/godot-road-generator/blob/7cbefde04e57a84499c5d8ba636c9cb4fd7d22c0/addons/road-generator/plugin.cfg)

**[TsubuNova](https://github.com/HarukiExplorer/TsubuNova)**

Pinned main README distinguishes v5.1.0 release archives from upcoming PixiJS 3D export, and describes 256 parts and 88 combinations as author inventory, not independent assets verified. Author targets Unity, Unreal and Godot packages and PNG flipbooks, and local optional MCP. Exact author push Test 52750883848 succeeded across Ubuntu and Windows Node 22/24: selected MCP, package, browser, shared C#/Godot compile and native/WASM comparison checks succeeded; not every step ran on every platform; dependency-review job skipped. Web demo publish succeeded, not full native engine rendering or gameplay parity. MIT code; pinned third-party notices specify MCP SDK core 2.6.0 Apache-2.0 with historical MIT contributions and docs CC BY 4.0; author sound credits independent, not acquired. Scope is decorative fictional particles/materials/export only. No rendering, sound synthesis, playback, video, export, assets, downloads, local services or connections operated.

Tags: `Game VFX` · `Shaders` · `Asset export`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/HarukiExplorer/TsubuNova/tree/734af236eab2a00272dfeb6c2b29a7c9bfcf2cb8) · [Pinned MIT code license](https://github.com/HarukiExplorer/TsubuNova/blob/734af236eab2a00272dfeb6c2b29a7c9bfcf2cb8/LICENSE) · [Pinned author documentation](https://github.com/HarukiExplorer/TsubuNova/blob/734af236eab2a00272dfeb6c2b29a7c9bfcf2cb8/README.md) · [Pinned mcp/THIRD-PARTY.txt](https://github.com/HarukiExplorer/TsubuNova/blob/734af236eab2a00272dfeb6c2b29a7c9bfcf2cb8/mcp/THIRD-PARTY.txt) · [Exact author CI run (not independently run)](https://github.com/HarukiExplorer/TsubuNova/actions/runs/52750883848)

**[Gaea 2.0](https://github.com/gaea-godot/gaea)**

Pinned v2.0.0-beta6, Godot 4.4 as documented; 4.3 and earlier use 1.X. Graph nodes are composable and extensible for 2D/3D games. Author explicitly warns early development may not be optimized for large complex projects; older media depicts 1.X rather than this pin. Exact push CI returned zero runs; no runtime, terrain, package, imagery or data acquired or evaluated. MIT source, Godot and external demonstration assets separately governed.

Tags: `Godot` · `Procedural generation` · `Node graphs`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/gaea-godot/gaea/tree/79461f6491e796bc50939babceb14d34f019a588) · [Pinned MIT code license](https://github.com/gaea-godot/gaea/blob/79461f6491e796bc50939babceb14d34f019a588/LICENSE) · [Pinned author documentation](https://github.com/gaea-godot/gaea/blob/79461f6491e796bc50939babceb14d34f019a588/README.md) · [Pinned addons/gaea/plugin.cfg](https://github.com/gaea-godot/gaea/blob/79461f6491e796bc50939babceb14d34f019a588/addons/gaea/plugin.cfg)

**[NanoMesh (Unity prototype)](https://github.com/liyonghelpme/UnityNanoMesh)**

Pinned Unity ProjectVersion is 2022.3.60f1. Author describes mesh clustering and hierarchical LOD/culling for virtual graphics, an editor baker and a sample validation scene. Native optional C++ backend uses separately vendored meshoptimizer and falls back to managed Unity code. Authors explicitly label experimental prototype inspired by UE5 Nanite, not an official Epic implementation or verified equivalent. AI studies references/design/spec before implementation according to README. Exact push CI zero; validation samples and author claims are not independent GPU results. MIT repo source only, upstream meshoptimizer, engine and sample assets individually governed. No packages, media, asset, renderer, native compile or benchmark executed.

Tags: `Unity` · `Mesh baking` · `Render pipeline`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/liyonghelpme/UnityNanoMesh/tree/c111f71099dd4a222153196d2ffb3e89ad0912e0) · [Pinned MIT code license](https://github.com/liyonghelpme/UnityNanoMesh/blob/c111f71099dd4a222153196d2ffb3e89ad0912e0/LICENSE) · [Pinned author documentation](https://github.com/liyonghelpme/UnityNanoMesh/blob/c111f71099dd4a222153196d2ffb3e89ad0912e0/README.md) · [Pinned ProjectSettings/ProjectVersion.txt](https://github.com/liyonghelpme/UnityNanoMesh/blob/c111f71099dd4a222153196d2ffb3e89ad0912e0/ProjectSettings/ProjectVersion.txt)

**[PuttyShape](https://github.com/this-is-bennyk/puttyshape)**

Pinned plugin 0.0.1 requires Godot 4.4+. Author describes static mesh generation, 30+ shapes and 20+ combination operations, saved meshes usable in game scenes; explicitly warns source changes may be unstable. README identifies upstream inspiration and portions from Inigo Quilez SDF tutorials (certain portions MIT according to author), Mikola Lysenko surface nets MIT and Mercury hg_sdf MIT. Exact own LICENSE confirms Ben Kurtin MIT despite README license link pointing elsewhere. Upstream notices remain independently applicable; no third-party licenses generalized. Exact push CI zero; no geometry, editor, exporter, assets or binaries tested. Fictional decorative game assets only, not real manufacturing or physical systems.

Tags: `Godot` · `SDF modeling` · `Mesh authoring`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/this-is-bennyk/puttyshape/tree/d2fc9716112d46b5f590e97d641542bf4b6202e6) · [Pinned MIT code license](https://github.com/this-is-bennyk/puttyshape/blob/d2fc9716112d46b5f590e97d641542bf4b6202e6/LICENSE) · [Pinned author documentation](https://github.com/this-is-bennyk/puttyshape/blob/d2fc9716112d46b5f590e97d641542bf4b6202e6/README.md) · [Pinned addons/putty_shape/plugin.cfg](https://github.com/this-is-bennyk/puttyshape/blob/d2fc9716112d46b5f590e97d641542bf4b6202e6/addons/putty_shape/plugin.cfg)

**[Morgan (Bevy Level Editor)](https://github.com/greysquirr3l/morgan-bevy)**

Pinned README targets Bevy 0.20, deterministic seeded BSP/WFC authoring, local single-user design and JSON/RON/Rust/glTF/FBX output; not an embedded engine, general modeler, Unity/Unreal/Godot adapter or runtime. Author describes tested contract, but linked docs/dev/bevy-compat.md returned 404, no retry, exact compatibility matrix not established. Exact author CI 39932203481 seven jobs succeeded backend/frontend and lint on Linux/macOS/Windows; backend used a stub dist for Tauri context, not a full app render/playtest; cargo checks/test/build/clippy/deny and frontend lint/typecheck/test/build passed. CodeQL/Scorecard success summaries only. Author binary size/build-speed claims not independently measured. MIT or Apache-2.0 source, engine, UI dependencies and assets separate. No editor, model, real-world navigation, project, assets or runtime operated.

Tags: `Bevy` · `Procedural levels` · `Scene export`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/greysquirr3l/morgan-bevy/tree/ed358910bb2be89e94f1a958ccdc4cd97ed457b2) · [Pinned MIT license option](https://github.com/greysquirr3l/morgan-bevy/blob/ed358910bb2be89e94f1a958ccdc4cd97ed457b2/LICENSE-MIT) · [Pinned Apache-2.0 license option](https://github.com/greysquirr3l/morgan-bevy/blob/ed358910bb2be89e94f1a958ccdc4cd97ed457b2/LICENSE-APACHE) · [Pinned author documentation](https://github.com/greysquirr3l/morgan-bevy/blob/ed358910bb2be89e94f1a958ccdc4cd97ed457b2/README.md) · [Exact author CI run (not independently run)](https://github.com/greysquirr3l/morgan-bevy/actions/runs/39932203502) · [Exact author CI run (not independently run)](https://github.com/greysquirr3l/morgan-bevy/actions/runs/39932203481) · [Exact author CI run (not independently run)](https://github.com/greysquirr3l/morgan-bevy/actions/runs/39932203676)

**[asset-studio (local 3D pipeline)](https://github.com/zorrobyte/asset-studio)**

Pinned author benchmark dated September 12, 2026 reports three own sample jobs on Windows 11 Pro, RTX 5090 32 GB and Docker WSL2 46 GiB RAM: stage totals 11.1, 15.6 and 11.2 minutes. Author states Godot 4.7.2 import tested, Unity untested. Exact push CI zero. These are author metrics, not independent GPU/engine results or asset result guarantees. Root code 0BSD; README reports model licenses independently (some Apache-2.0, FLUX.2 Klein 9B noncommercial, Pixal3D/TRELLIS.2 and gated RMBG-2.0 separate terms). Not an all-model commercial-use grant. No model, sample artifact, generated imagery, account/token, Docker, binary, asset, dataset, network or inference acquired or executed.

Tags: `Game asset pipeline` · `Mesh optimization` · `Material baking`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/zorrobyte/asset-studio/tree/0af77402aa1217d4aec08201d8ca9c1f25410eed) · [Pinned 0BSD code license](https://github.com/zorrobyte/asset-studio/blob/0af77402aa1217d4aec08201d8ca9c1f25410eed/LICENSE) · [Pinned author documentation](https://github.com/zorrobyte/asset-studio/blob/0af77402aa1217d4aec08201d8ca9c1f25410eed/README.md) · [Pinned BENCHMARKS.md](https://github.com/zorrobyte/asset-studio/blob/0af77402aa1217d4aec08201d8ca9c1f25410eed/BENCHMARKS.md)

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

**[Rigs of Rods](https://github.com/RigsOfRods/rigs-of-rods)**

Quality signal: Verified GPL-3.0+ license; landmark open-source soft-body physics simulator supporting land, air, and sea vehicles. Sources checked; full reproduction not performed.

Tags: `cpp` · `physics` · `soft-body` · `sandbox` · `multiplayer` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/RigsOfRods/rigs-of-rods). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Xonotic](https://github.com/xonotic/xonotic)**

Quality signal: 556 GitHub stars on GitHub mirror (primary home on GitLab); flagship open-source arena FPS. Verified license: GPLv3+. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `fps` · `arena` · `multiplayer` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/xonotic/xonotic). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[AssaultCube](https://github.com/assaultcube/ac)**

Quality signal: 1.1k GitHub stars; classic low-latency multiplayer arena FPS with dozens of maps and bot support. Verified license: zlib-like open-source license. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `fps` · `multiplayer` · `zlib` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/assaultcube/ac). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Terasology](https://github.com/movingblocks/terasology)**

Quality signal: 3.9k GitHub stars; extensible modular voxel engine with active MovingBlocks community. Verified license: Apache-2.0 (code) / CC-BY-4.0 (art). Sources checked; full reproduction not performed.

Tags: `java` · `3d` · `voxel` · `sandbox` · `apache-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/movingblocks/terasology). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[0 A.D.](https://github.com/0ad/0ad)**

Quality signal: 2.8k GitHub stars on archived GitHub mirror (active dev moved to gitea.wildfiregames.com in Aug 2024). Verified license badge: MIT (archived mirror). Sources checked; full reproduction not performed.

Tags: `cpp` · `javascript` · `3d` · `rts` · `historical` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/0ad/0ad). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Colobot: Gold Edition](https://github.com/colobot/colobot)**

Quality signal: 1.3k GitHub stars; beloved RTS + programming hybrid maintained by TerranovaTeam. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `rts` · `programming-game` · `educational` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/colobot/colobot). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Stunt Rally 2](https://github.com/stuntrally/stuntrally)**

Quality signal: 651 GitHub stars; massive content scope with split-screen, ghosts, replays, and 3D spline track editor. Verified license: GPL-3.0 (code). Sources checked; full reproduction not performed.

Tags: `cpp` · `ogre` · `3d` · `racing` · `track-editor` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/stuntrally/stuntrally). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[OpenDungeons](https://github.com/OpenDungeons/OpenDungeons)**

Quality signal: 504 GitHub stars; complete playable 3D RTS (note: upstream inactive, community fork OpenDungeonsPlus active). Verified license: GPL-3.0 / CC-BY-SA-3.0 (per SourceForge listing). Sources checked; full reproduction not performed.

Tags: `cpp` · `ogre` · `3d` · `rts` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/OpenDungeons/OpenDungeons). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[VDrift](https://github.com/VDrift/vdrift)**

Quality signal: 425 GitHub stars; accurate vehicle dynamics simulation supporting force-feedback steering wheels. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `racing` · `simulation` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/VDrift/vdrift). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Stunt Rally 3](https://github.com/stuntrally/stuntrally3)**

Quality signal: 236 GitHub stars; major Ogre-Next 3.0 generational upgrade with 33 vehicles and up to 6-player split-screen. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `ogre-next` · `vulkan` · `3d` · `racing` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/stuntrally/stuntrally3). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Armagetron Advanced (Retrocycles)](https://github.com/ArmagetronAd/armagetronad)**

Quality signal: 91 GitHub stars; enduring multiplayer arena classic available on Steam and itch.io. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `multiplayer` · `arcade` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ArmagetronAd/armagetronad). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Lugaru HD](https://github.com/WolfireGames/lugaru)**

Quality signal: Historic indie 3D action game open-sourced by Wolfire Games (David Rosen). Verified license: GPLv2+ (code) / CC-BY-SA 3.0–4.0 (assets). Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `action` · `combat` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/WolfireGames/lugaru). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Speed Dreams](https://github.com/argos-research/speed-dreams)**

Quality signal: Well-known FOSS motorsport simulation (fork/evolution of TORCS) with AI driver support. Verified license: GPL-2.0 (some non-GPL artwork noted in repo READMEs). Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `racing` · `simulation` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/argos-research/speed-dreams). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Overgrowth](https://github.com/WolfireGames/overgrowth)**

Quality signal: 3k GitHub stars; commercial indie release with official open-source engine/game code (assets commercial). Verified license: Apache-2.0 (code only). Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `action` · `martial-arts` · `apache-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/WolfireGames/overgrowth). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[FlightGear](https://github.com/FlightGear/flightgear)**

Quality signal: 820 GitHub stars; decades-long flagship open-source simulation project widely used in research and hobbyist aviation. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `flight-simulator` · `simulation` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/FlightGear/flightgear). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Trigger Rally Online Edition](https://github.com/CodeArtemis/TriggerRally)**

Quality signal: 374 GitHub stars; playable HTML5/JavaScript arcade rally game running fully client-side with JSON track sharing. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `html5` · `racing` · `arcade` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/CodeArtemis/TriggerRally). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Vega Strike](https://github.com/vegastrike/Vega-Strike-Engine-Source)**

Quality signal: 372 GitHub stars; long-running C++/OpenGL space sim with active modernization and separate asset repositories. Verified license: GPL-3.0 (engine). Sources checked; full reproduction not performed.

Tags: `cpp` · `opengl` · `space-sim` · `3d` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/vegastrike/Vega-Strike-Engine-Source). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[BZFlag](https://github.com/BZFlag-Dev/bzflag)**

Quality signal: 337 GitHub stars; decades-old open-source 3D arena tank game with dedicated servers and community map plugins. Verified license: LGPL-2.1 / MPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `opengl` · `3d` · `multiplayer` · `tank` · `lgpl-2.1` · `mpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/BZFlag-Dev/bzflag). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[AstroMenace](https://github.com/viewizard/astromenace)**

Quality signal: 300 GitHub stars; packaged across major Linux distros, Flatpak, and Snap with active SDL2/C++ maintenance. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl2` · `3d` · `shmup` · `space` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/viewizard/astromenace). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Warfork (Qfusion Engine)](https://github.com/TeamForbiddenLLC/warfork-qfusion)**

Quality signal: 148 GitHub stars; commercial Steam free-to-play arena FPS with open-source engine code. Verified license: GPL-2.0 (engine). Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `fps` · `arena-shooter` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/TeamForbiddenLLC/warfork-qfusion). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Smokin' Guns](https://github.com/smokin-guns/SmokinGuns)**

Quality signal: 75 GitHub stars; classic standalone open-source total conversion featuring bank robbery and duel modes. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `c` · `ioquake3` · `3d` · `fps` · `western` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/smokin-guns/SmokinGuns). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Standard of Iron](https://github.com/djeada/Standard-of-Iron)**

Quality signal: Full 8-mission campaign, deterministic replay verification, headless simulation kernel, and hybrid RTS + direct commander control. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `cpp` · `qt6` · `opengl` · `rts` · `historical` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/djeada/Standard-of-Iron). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[HexGL](https://github.com/BKcore/HexGL)**

Quality signal: 1.8k GitHub stars; iconic browser 3D racing showcase with touch and desktop controls. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `webgl` · `threejs` · `racing` · `3d` · `browser-game` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/BKcore/HexGL). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Nanosaur (Source Port)](https://github.com/jorio/nanosaur)**

Quality signal: 482 GitHub stars; approved modern OpenGL/SDL re-release by Iliyas Jorio with full source and prebuilt desktop releases. Verified license: CC-BY-NC-SA-4.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl` · `3d` · `action` · `classic` · `pangea` · `cc-by-nc-sa-4.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jorio/nanosaur). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Cro-Mag Rally (Source Port)](https://github.com/jorio/CroMagRally)**

Quality signal: 179 GitHub stars; Pangea-approved modern cross-platform source port with widescreen UI and scoreboard. Verified license: CC-BY-NC-SA-4.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl` · `3d` · `racing` · `kart` · `split-screen` · `cc-by-nc-sa-4.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jorio/CroMagRally). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[UFO: Alien Invasion](https://github.com/ufoaiorg/ufoai)**

Quality signal: 170 GitHub stars; long-running FOSS tactical strategy game inspired by classic squad-defense genres with original codebase and assets. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `c` · `cpp` · `3d` · `tactical-strategy` · `turn-based` · `sci-fi` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ufoaiorg/ufoai). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Nemesis](https://github.com/IceCreamYou/Nemesis)**

Quality signal: 120 GitHub stars; featured in the book Game Development with Three.js with live browser demo. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `threejs` · `webgl` · `3d` · `fps` · `browser-game` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/IceCreamYou/Nemesis). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Nanosaur II: Hatchling (Source Port)](https://github.com/jorio/Nanosaur2)**

Quality signal: 109 GitHub stars; Pangea-approved port with 3 adventure levels and 6 two-player racing/CTF/battle arenas. Verified license: CC-BY-NC-SA-4.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl3` · `3d` · `action` · `split-screen` · `cc-by-nc-sa-4.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jorio/Nanosaur2). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bugdom (Source Port)](https://github.com/jorio/bugdom)**

Quality signal: Official Pangea-approved modern port by Iliyas Jorio with custom 3D renderer, multilingual manuals, and desktop releases. Verified license: CC-BY-NC-SA-4.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl` · `3d` · `platformer` · `adventure` · `pangea` · `cc-by-nc-sa-4.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jorio/bugdom). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Otto Matic (Source Port)](https://github.com/jorio/OttoMatic)**

Quality signal: Official Pangea-approved cross-platform port with AppImage/desktop releases and preserved gameplay. Verified license: CC-BY-NC-SA-4.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl` · `3d` · `platformer` · `sci-fi` · `pangea` · `cc-by-nc-sa-4.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jorio/OttoMatic). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[TORCS (The Open Racing Car Simulator)](https://github.com/jeremybennett/torcs)**

Quality signal: 50 GitHub stars (SourceForge mirror); foundational open-source motorsport simulator for human and AI robot racing. Verified license: GPL (code) / Free Art License. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `racing` · `simulator` · `ai-bots` · `gpl` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jeremybennett/torcs). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Nexuiz Classic](https://github.com/smlinux/nexuiz)**

Quality signal: 26 GitHub stars (mirror); landmark open-source multiplayer FPS released under GPLv2. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `c` · `3d` · `fps` · `arena-shooter` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/smlinux/nexuiz). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Extreme Tux Racer](https://github.com/drodin/extremetuxracer)**

Quality signal: 22 GitHub stars; classic open-source downhill racing franchise port under GPLv2. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `racing` · `arcade` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/drodin/extremetuxracer). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Angband 3D / YASD 3D](https://github.com/ThunderbearStudios/angband3d)**

Quality signal: Runs 9 authoritative roguelike engines with customizable drag-and-drop HUD and touch/WASD support. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `web` · `pwa` · `3d` · `roguelike` · `angband` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ThunderbearStudios/angband3d). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Resseract](https://github.com/mbitsnbites/resseract)**

Quality signal: Cooperative in-game map editing, clean C++/SDL2/OpenGL architecture, and GitLab/GitHub mirrors. Verified license: Zlib. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl2` · `opengl` · `3d` · `fps` · `map-editor` · `zlib` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/mbitsnbites/resseract). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Orbiter Space Flight Simulator](https://github.com/orbitersim/orbiter)**

Quality signal: 2k GitHub stars; renowned orbital mechanics and spacecraft simulator with realistic physics. Verified license: MIT (core) / LGPL (D3D9Client). Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `space-sim` · `orbital-mechanics` · `simulation` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/orbitersim/orbiter). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Bugdom 2](https://github.com/jorio/Bugdom2)**

Quality signal: 76 GitHub stars; official modern port preserving original 3D gameplay across macOS/Windows/Linux. Verified license: CC-BY-NC-SA-4.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl3` · `3d` · `platformer` · `action` · `cc-by-nc-sa-4.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jorio/Bugdom2). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Pink Pony](https://github.com/ginkgo/pink-pony)**

Quality signal: 41 GitHub stars; beloved Linux/indie open-source 3D arcade multiplayer racer. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `opengl` · `3d` · `racing` · `arcade` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ginkgo/pink-pony). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[OrthoRobot](https://github.com/Stabyourself/orthorobot)**

Quality signal: 18 GitHub stars; clever original perspective-puzzle game from Stabyourself. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `lua` · `love2d` · `puzzle` · `orthographic` · `3d` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Stabyourself/orthorobot). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Moonlit Moat](https://github.com/WaySel-org/moonlit-moat)**

Quality signal: Live playable at play.waysel.com; original WebGL/Three.js ASCII post-processing shader RPG with documented lore and multi-agent contributor workflow (0 GitHub stars, newly launched). Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `threejs` · `webgl` · `ascii` · `rpg` · `browser-game` · `ai-built` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/WaySel-org/moonlit-moat). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Billy Frontier](https://github.com/jorio/BillyFrontier)**

Quality signal: Official modern open-source port by jorio preserving Pangea Software's 3D arcade shooter. Verified license: CC-BY-NC-SA-4.0. Sources checked; full reproduction not performed.

Tags: `c` · `sdl` · `3d` · `arcade` · `western` · `cc-by-nc-sa-4.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jorio/BillyFrontier). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Smash Friends (2.5D Platform Fighter)](https://github.com/TahashiburRahman/2.5D-smashfrnds-game)**

Quality signal: Complete playable original Godot 4.3 fighter with automated smoke tests, CPU/local/Wi-Fi 1v1 modes, and 20 playable characters. Verified license: GPL-3.0-only. Sources checked; full reproduction not performed.

Tags: `gdscript` · `godot` · `2.5d` · `fighting` · `multiplayer` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/TahashiburRahman/2.5D-smashfrnds-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[TripleMatch](https://github.com/sidhant947/TripleMatch)**

Quality signal: Complete clean standalone 3D puzzle game with explicit GPL-3.0 license. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `3d` · `puzzle` · `tile-matching` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/sidhant947/TripleMatch). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[YARG (Yet Another Rhythm Game)](https://github.com/YARC-Official/YARG)**

Quality signal: Active flagship community rhythm game with e-kit, five-fret guitar, and vocal support. Verified license: LGPL-3.0. Sources checked; full reproduction not performed.

Tags: `csharp` · `unity` · `3d` · `rhythm` · `music-game` · `lgpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/YARC-Official/YARG). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Warsow (Qfusion)](https://github.com/Warsow/qfusion)**

Quality signal: Acclaimed esports-oriented open-source arena FPS packaged across Linux distributions (GNU Guix verified GPL-2.0/GPL-2.0+/Zlib). Sources checked; full reproduction not performed.

Tags: `c` · `cpp` · `3d` · `fps` · `arena-shooter` · `esports` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Warsow/qfusion). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Celeste 64: Fragments of the Mountain](https://github.com/EXOK/Celeste64)**

Quality signal: 2.1k GitHub stars; official standalone 3D platformer from the creators of Celeste. Verified license: MIT (Source folder). Sources checked; full reproduction not performed.

Tags: `csharp` · `3d-platformer` · `indie` · `exok` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/EXOK/Celeste64). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Missile Game](https://github.com/bwhmather/missile-game)**

Quality signal: 86 GitHub stars; crisp standalone 3D web reflex game. Verified license: AGPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `svg` · `3d` · `arcade` · `reflex` · `agpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/bwhmather/missile-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[CoreBreach](https://github.com/core-code/CoreBreach)**

Quality signal: 35 GitHub stars; standalone anti-gravity arcade racer open-sourced by CoreCode. Verified license: GPL-2.0. Sources checked; full reproduction not performed.

Tags: `objective-c` · `c` · `3d` · `racing` · `anti-gravity` · `gpl-2.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/core-code/CoreBreach). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Black Shades](https://github.com/dlh/blackshades)**

Quality signal: 4 GitHub stars; modernized port of Wolfire's original 2002 uDevGame award entry with SDL3 support. Verified license: GPL-3.0. Sources checked; full reproduction not performed.

Tags: `cpp` · `sdl3` · `opengl` · `3d-shooter` · `udevgame` · `gpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/dlh/blackshades). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[xx142-b2.exe](https://github.com/js13kGames/xx142-b2exe)**

Quality signal: Verified js13kGames 2019 featured award entry by @bencoder and @SalvatorePreviti. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `webgl` · `js13k` · `puzzle` · `action` · `award-winner` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/xx142-b2exe). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[MINIPUNK](https://github.com/js13kGames/minipunk)**

Quality signal: Verified js13kGames 2020 #10 Overall Winner (theme: 404; org mirror repo shows 2 stars). Features a custom 4x4x1 voxel engine and WebGL bloom. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `javascript` · `3d` · `voxel` · `action` · `cyberpunk` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/js13kGames/minipunk). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[404kph](https://github.com/jaburns/js13k2020)**

Quality signal: 20 GitHub stars AND verified js13kGames 2020 #15 Overall Winner (theme: 404). Built with TypeScript and GLSL shaders. Verified license: MIT. Sources checked; full reproduction not performed.

Tags: `typescript` · `glsl` · `3d` · `racing` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/jaburns/js13k2020). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Celestia](https://github.com/CelestiaProject/Celestia)**

Written in C++ with OpenGL, Celestia renders scientifically cataloged star systems, galaxies, nebulae, and spacecraft trajectories with support for custom add-ons and fictional catalogs.

Tags: `3d` · `space` · `simulation` · `opengl` · `cpp` · `astronomy`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/CelestiaProject/Celestia). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Open Golf](https://github.com/mgerdes/Open-Golf)**

Supports Windows, Linux, macOS, iOS, Android, and HTML5/WebAssembly, featuring custom course lightmapping via Lightmapper and xatlas.

Tags: `3d` · `sports` · `golf` · `c` · `cross-platform` · `original`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/mgerdes/Open-Golf). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Visual Pinball](https://github.com/vpinball/vpinball)**

Renders via bgfx (Vulkan, Metal, DirectX 11/12, OpenGL/ES, WebGPU) with realistic table physics, VBScript rules, plugin displays, and thousands of original and recreated tables.

Tags: `3d` · `pinball` · `simulation` · `vr` · `cpp` · `editor`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/vpinball/vpinball). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[FoFiX (Frets on Fire X)](https://github.com/fofix/fofix)**

Written in Python under GPL-2.0, FoFiX expands the classic Frets on Fire formula with multi-instrument local multiplayer, custom themes, and broad chart compatibility.

Tags: `rhythm` · `music` · `multiplayer` · `python` · `3d`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/fofix/fofix). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[pooltool](https://github.com/ekiefl/pooltool)**

Simulates realistic 3D shot trajectories, elevated jump cues, cushion collisions, and 2D/3D table modes; peer-reviewed in JOSS under Apache-2.0.

Tags: `3d` · `billiards` · `physics` · `simulation` · `python` · `original`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/ekiefl/pooltool). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[CitySim.js](https://github.com/dgreenheck/simcity-threejs-clone)**

Released under MIT, this lightweight WebGL city-building game runs directly in desktop browsers with Vite-powered development and clean Three.js architecture.

Tags: `3d` · `city-builder` · `threejs` · `webgl` · `browser` · `mit`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/dgreenheck/simcity-threejs-clone). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Amnesia: A Machine for Pigs](https://github.com/FrictionalGames/AmnesiaAMachineForPigs)**

Built on the HPL2 engine with CMake support for Linux, macOS, and Windows, the official repository releases the full game source code under GPL-3.0 (commercial assets required).

Tags: `horror` · `adventure` · `first-person` · `3d` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/FrictionalGames/AmnesiaAMachineForPigs). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Koil](https://github.com/tsoding/koil)**

Created by Tsoding using C3, TypeScript, and Node.js, Koil experiments with classic pseudo-3D rendering performance and custom multiplayer networking under the MIT license.

Tags: `raycasting` · `multiplayer` · `browser` · `typescript` · `c3` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/tsoding/koil). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Gameplay Football](https://github.com/BazkieBumpercar/GameplayFootball)**

Dedicated to the public domain under The Unlicense, Gameplay Football features customizable formations, fluid player animation blending, and local multiplayer matches.

Tags: `sports` · `soccer` · `simulation` · `3d` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/BazkieBumpercar/GameplayFootball). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Rhythia](https://github.com/Rhythia/Client)**

The active rewrite of Sound Space Plus, Rhythia features customizable beatmaps, high-precision input tracking, and cross-platform desktop support under AGPL-3.0.

Tags: `rhythm` · `aim` · `3d` · `godot` · `csharp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Rhythia/Client). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Server Survival](https://github.com/pshenok/server-survival)**

Built with Three.js, Server Survival turns load balancers, databases, caches, and firewall defense mechanics into an interactive 3D strategy game.

Tags: `tower-defense` · `strategy` · `threejs` · `webgl` · `browser` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pshenok/server-survival). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Delver](https://github.com/Interrupt/delverengine)**

Combines randomized underground dungeons, permadeath loot runs, and fast retro-styled melee/magic combat; code released under zlib while commercial assets are proprietary.

Tags: `roguelike` · `first-person` · `dungeon-crawler` · `java` · `libgdx` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Interrupt/delverengine). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Vangers](https://github.com/KranX/Vangers)**

Official GPL-3.0 source release maintained by KranX; includes Fostral world data under CC-BY-SA-4.0 while full game data requires a commercial copy.

Tags: `racing` · `rpg` · `voxel` · `sci-fi` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/KranX/Vangers). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Backdooms](https://github.com/Kuberwastaken/backdooms)**

Self-contained open-source web game pushing extreme compression and procedural raycasting techniques under the MIT license.

Tags: `fps` · `size-coding` · `browser` · `liminal` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Kuberwastaken/backdooms). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Perimeter](https://github.com/KD-lab-Open-Source/Perimeter)**

Open-sourced under GPL-3.0 with active community maintenance and cross-platform builds for modern systems.

Tags: `rts` · `strategy` · `terraforming` · `sci-fi` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/KD-lab-Open-Source/Perimeter). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Chase Whisply](https://github.com/tvbarthel/ChaseWhisplyProject)**

Features missions, rankings, loot drops, crafting, inventory, and achievements in an early mobile AR action game released under the Beerware license.

Tags: `ar` · `fps` · `android` · `java` · `mobile` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/tvbarthel/ChaseWhisplyProject). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[3D Hartwig Chess Set](https://github.com/juliangarnier/3d-hartwig-chess-set)**

Delivers smooth rotating board views and crisp minimalist aesthetics without heavy WebGL frameworks.

Tags: `chess` · `board-game` · `css3d` · `browser` · `javascript` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/juliangarnier/3d-hartwig-chess-set). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Little Big Adventure 2 Classic](https://github.com/2point21/lba2-classic)**

Published by 2point21 to preserve the classic sci-fi/fantasy adventure engine; original game assets remain proprietary.

Tags: `action-adventure` · `classic` · `3d` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/2point21/lba2-classic). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[MechaHamster](https://github.com/google/mechahamster)**

Built in Unity by Google with mobile and Daydream VR modes, cloud level sharing, and leaderboards under the Apache-2.0 license (archived February 2023).

Tags: `3d` · `puzzle` · `level-editor` · `unity` · `mobile` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/google/mechahamster). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Little Big Adventure 1 Classic](https://github.com/2point21/lba1-classic)**

Released by 2point21 alongside LBA2 for preservation and modern community ports; original game assets remain proprietary.

Tags: `action-adventure` · `classic` · `isometric` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/2point21/lba1-classic). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Pie Noon](https://github.com/google/pienoon)**

Created by Google's Fun Propulsion Labs in C++ with Android, Android TV, and desktop support under Apache-2.0 (archived July 2022).

Tags: `party` · `multiplayer` · `3d` · `arcade` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/google/pienoon). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Zooshi](https://github.com/google/zooshi)**

Developed by Google in C++ with Android and Google Cardboard VR support under the Apache-2.0 license (archived September 2022).

Tags: `arcade` · `3d` · `vr` · `android` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/google/zooshi). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Captain Blood](https://github.com/storm-devs/captain-blood)**

Engine source released under GPL-3.0 in November 2022 by Storm Devs, featuring swashbuckling melee combat and naval battles.

Tags: `action-adventure` · `hack-and-slash` · `pirate` · `3d` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/storm-devs/captain-blood). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[System Shock (PowerMac GPL Source)](https://github.com/NightDive-Studio/shockmac)**

Released directly by Night Dive Studios under GPL-3.0, this repository preserves the historic 3D dungeon-crawling, hacking, and physics-based immersive sim codebase.

Tags: `immersive-sim` · `fps` · `rpg` · `sci-fi` · `c` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/NightDive-Studio/shockmac). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Ballistica (BombSquad)](https://github.com/efroemling/ballistica)**

Features ragdoll-physics boxing, explosive power-ups, capture-the-flag, and up to 8-player local/online party mini-games. Core code is MIT; prebuilt assets remain proprietary.

Tags: `party` · `physics` · `multiplayer` · `3d` · `cpp` · `python` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/efroemling/ballistica). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Aleph One (Marathon)](https://github.com/Aleph-One-Marathon/alephone)**

Actively maintained in C++ and Lua, Aleph One brings widescreen OpenGL rendering, modern mouse-look controls, and online multiplayer to the entire Marathon trilogy.

Tags: `fps` · `sci-fi` · `classic` · `multiplayer` · `cpp` · `lua` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Aleph-One-Marathon/alephone). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Skin Deep](https://github.com/blendogames/SkinDeep)**

Built atop dhewm3/idTech4 and released under GPL-3.0, Skin Deep lets players hijack starships, sneak through vents, sneeze to distract guards, and rescue cats. Code is GPL-3.0; commercial assets remain proprietary.

Tags: `immersive-sim` · `stealth` · `fps` · `3d` · `steam` · `cpp` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/blendogames/SkinDeep). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[BetterSpades](https://github.com/xtreme8000/BetterSpades)**

Written in C under GPL-3.0, BetterSpades delivers destructible voxel battlefields, low-spec performance down to embedded hardware, and cross-platform multiplayer.

Tags: `fps` · `voxel` · `multiplayer` · `c` · `opengl` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/xtreme8000/BetterSpades). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Helium Rain](https://github.com/strangergwenn/HeliumRain)**

Built in Unreal Engine 4 by Gwennael Arbona (Deimos Games), Helium Rain pairs a dynamic galactic economy with realistic orbital flight and fleet battles; source code is BSD-3-Clause (assets proprietary).

Tags: `space-sim` · `trading` · `combat` · `ue4` · `steam` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/strangergwenn/HeliumRain). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[SCP - Containment Breach](https://github.com/Regalis11/scpcb)**

Created in Blitz3D by Regalis11, the game pioneered procedural facility generation, blink-meter tension mechanics, and an active modding community under CC-BY-SA-3.0.

Tags: `horror` · `survival` · `procedural` · `blitz3d` · `first-person` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Regalis11/scpcb). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Emergence](https://github.com/Leafwing-Studios/Emergence)**

Created by Leafwing Studios, Emergence simulates living ecosystems, resource chains, and environmental adaptation on hexagonal tiles with dual MIT/Apache-2.0 licensing.

Tags: `strategy` · `factory-builder` · `rust` · `bevy` · `simulation` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Leafwing-Studios/Emergence). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Tribal Trouble](https://github.com/sunenielsen/tribaltrouble)**

Open-sourced by Oddlabs in 2014 under GPL-2.0, Tribal Trouble is a complete Java 3D RTS featuring procedural island maps, single-player campaigns, and multiplayer skirmishes.

Tags: `rts` · `strategy` · `3d` · `java` · `classic` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/sunenielsen/tribaltrouble). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Hotfix](https://github.com/sdrdis/hotfix)**

Created by sdrdis for the inaugural GitHub Game Off competition, Hotfix is a fast-paced 3D action game available in full source under the MIT license.

Tags: `action` · `unity` · `csharp` · `game-off-winner` · `3d` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/sdrdis/hotfix). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Astral Shipwright](https://github.com/strangergwenn/AstralShipwright)**

Built in Unreal Engine 5 by Gwennael Arbona (Deimos Games), Astral Shipwright focuses on modular shipbuilding and physical flight mechanics; source code is BSD-3-Clause (assets proprietary).

Tags: `space-sim` · `shipbuilding` · `ue5` · `steam` · `simulation` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/strangergwenn/AstralShipwright). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[TabletopTavern](https://github.com/Memori-Studios/TabletopTavern)**

Created by Memori Studios, TabletopTavern provides a complete MIT-licensed Unity project for a cozy tabletop-inspired 3D game.

Tags: `indie` · `unity` · `csharp` · `tabletop` · `3d` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Memori-Studios/TabletopTavern). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Allegiance](https://github.com/FreeAllegiance/Allegiance)**

Originally developed by Microsoft Research, Allegiance combines team-based commander RTS strategy with 3D cockpit dogfighting and lives on as a community-maintained MIT project.

Tags: `rts` · `space-sim` · `multiplayer` · `3d` · `classic` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/FreeAllegiance/Allegiance). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Samogonki (Moonshine Runners)](https://github.com/KD-lab-Open-Source/Samogonki)**

Samogonki (Moonshine Runners) is K-D Lab's quirky combat racer featuring stylized planets, weaponized vehicles, and active open-source maintenance under GPL-3.0.

Tags: `racing` · `arcade` · `combat` · `sdl3` · `steam` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/KD-lab-Open-Source/Samogonki). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Anarch](https://github.com/szymor/anarch)**

Anarch is drummyfish's ultra-portable C raycasting FPS engineered with zero bloat, fixed-point math, and original retro artwork under CC0-1.0.

Tags: `fps` · `raycasting` · `cc0` · `retro` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/szymor/anarch). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Cylindrix](https://github.com/hyperlogic/cylindrix)**

Cylindrix is a classic 3D arcade combat game where squads battle in zero-gravity cylindrical arenas using lasers, missiles, and radar under LGPL-2.1.

Tags: `3d` · `combat` · `arcade` · `retro` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/hyperlogic/cylindrix). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[PewPew3D](https://github.com/tsoding/pewpew3d)**

Created by Tsoding, PewPew3D is a standalone, clean-code 3D raylib game project distributed under the MIT license.

Tags: `3d` · `shooter` · `raylib` · `arcade` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/tsoding/pewpew3d). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Babylon.js Hide and Seek](https://github.com/colyseus/babylonjs-hide-and-seek)**

Verified MIT License on GitHub (20 stars). Real-time 3D multiplayer web game sample.

Tags: `babylonjs` · `colyseus` · `multiplayer` · `3d` · `mit` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/colyseus/babylonjs-hide-and-seek). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Deserted Island Demo (WebGPU)](https://github.com/SamG-Coder/DesertedIslandDemo)**

Explicitly verified MIT License in README ('Deserted Island is MIT').

Tags: `webgpu` · `3d` · `first-person` · `mit` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/SamG-Coder/DesertedIslandDemo). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Spookyball](https://github.com/toji/spookyball)**

Open-source WebGPU showcase game demonstrating modern browser GPU rendering, lighting, and arcade breakout physics.

Tags: `webgpu` · `breakout` · `arcade` · `browser` · `mit` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/toji/spookyball). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[pmndrs Racing Game](https://github.com/pmndrs/racing-game)**

Quality signal: 2,200 GitHub stars; polished standalone 3D racing showcase built with React Three Fiber, Three.js, and CC0 assets. License marked license_to_verify. Sources checked; full reproduction not performed.

Tags: `threejs` · `react-three-fiber` · `3d` · `racing` · `webgl` · `browser-game` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/pmndrs/racing-game). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Egregoria](https://github.com/Uriopass/Egregoria)**

Quality signal: 1.7k GitHub stars; custom 3D gridless road and economy simulation in Rust. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `rust` · `3d` · `city-builder` · `simulation` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Uriopass/Egregoria). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Barony](https://github.com/TurningWheel/Barony)**

Quality signal: 728 GitHub stars; commercial-grade indie co-op roguelike released as open-source. License marked license_to_verify. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `roguelike` · `voxel` · `coop` · `dungeon-crawler` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/TurningWheel/Barony). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Oolite](https://github.com/OoliteProject/oolite)**

Quality signal: 686 GitHub stars; flagship FOSS space sim with deep modding ecosystem (OXPs). License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `objective-c` · `3d` · `space` · `trading` · `modding` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/OoliteProject/oolite). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Red Eclipse](https://github.com/redeclipse/base)**

Quality signal: 546 GitHub stars; free on Steam with built-in collaborative WYSIWYG Tesseract map editor. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `cpp` · `3d` · `fps` · `parkour` · `map-editor` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/redeclipse/base). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Meridian 59](https://github.com/Meridian59/Meridian59)**

Maintained by Andrew and Chris Kirmse alongside community contributors, the repository includes the game engine, room editor, and server tooling (license custom; assets separate).

Tags: `mmorpg` · `3d` · `classic` · `cpp` · `multiplayer` · `open-source`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Meridian59/Meridian59). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[Neverball](https://github.com/Neverball/neverball)**

Quality signal: 459 GitHub stars; enduring cross-platform 3D arcade game packaged across Linux distros. License: license_to_verify. Sources checked; full reproduction not performed.

Tags: `c` · `3d` · `physics` · `arcade` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/Neverball/neverball). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

**[GlPortal](https://github.com/GlPortal/glPortal)**

Verified via SourceForge official GlPortal project page: zlib/libpng License & CC-BY-SA 3.0. Repo contains LICENSE.md.

Tags: `open-source` · `game`. Source reviewed: 2026-12-21.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/GlPortal/glPortal). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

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

**[ActorCore AccuRIG](https://actorcore.reallusion.com/auto-rig/accurig)**

Place and adjust joint markers on your character, check how shoulders and fingers bend in a test pose, then export a rigged FBX for animation work in the target engine.

Tags: `Character rigging` · `Skeletons` · `Skinning` · `FBX`. Source reviewed: 2026-12-03. Further reading: [Rigging and export workflow](https://www.reallusion.com/auto-rig/accurig/)

**[Cascadeur](https://cascadeur.com/)**

Pose a character at takeoff and landing, then inspect the center-of-mass trajectory and contacts with the ground. Use the revised animation in the game and check its timing against the character controller.

Tags: `Character animation` · `Keyframes` · `Mocap cleanup` · `Physics`. Source reviewed: 2026-12-03.

**[Material Maker](https://www.materialmaker.org/)**

Use one pattern to drive the color, surface relief and roughness of a floor tile. Export the maps with the preset for Godot, Unity or Unreal and inspect the surface under your level lighting.

Tags: `Procedural materials` · `PBR` · `Node graph` · `Open source`. Source reviewed: 2026-12-03. Further reading: [Source repository](https://github.com/RodZill4/material-maker)

**[MeshLab](https://www.meshlab.net/)**

Inspect an imported prop for duplicate faces or stray geometry, then make a lower-poly copy. Compare its silhouette and normals with the source before importing it into a game scene.

Tags: `Mesh cleanup` · `Decimation` · `Geometry` · `Open source`. Source reviewed: 2026-12-03. Further reading: [Source repository](https://github.com/cnr-isti-vclab/meshlab)

**[Adobe Substance 3D Painter](https://www.adobe.com/products/substance3d/apps/painter.html)**

Bake the mesh maps for a UV-unwrapped prop, add layers for painted metal and edge wear, then export the texture set with a preset matching your engine's material inputs.

Tags: `Texture painting` · `PBR` · `Mesh maps` · `Baking`. Source reviewed: 2026-12-03.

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
| [Blender · Mark seams and unwrap a mesh](https://docs.blender.org/manual/en/5.3/modeling/meshes/uv/unwrapping/seams.html) | Choose where a mesh will split into UV islands before painting or baking a texture. | Guides & examples | Assets |
| [Godot · Paint a level from modular meshes](https://docs.godotengine.org/en/4.7/tutorials/3d/using_gridmaps.html) | Turn reusable 3D pieces into a MeshLibrary, then paint them onto a GridMap. | Guides & examples | Assets / Scenes |
| [Unreal · Fit collision to a chair](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-collisions-with-static-meshes-in-unreal-engine) | Build collision that blocks the chair frame while leaving the seat accessible. | Guides & examples | Assets / Scenes |
| [Godot · Connect animation states in a graph](https://docs.godotengine.org/en/4.7/tutorials/animation/animation_tree.html) | Turn clips in an AnimationPlayer into named states with explicit transitions. | Guides & examples | Assets / Coding |
| [Three.js · Pose a hand with an IK target](https://threejs.org/examples/webgl_animation_skinning_ik.html) | Move a target and watch a character’s arm joints solve the reach in real time. | Guides & examples | Assets / Coding |
| [Three.js · Blend two mesh shape targets](https://threejs.org/examples/webgl_morphtargets.html) | Use independent sliders to round and twist a cube without changing its topology. | Guides & examples | Assets / Coding |
| [Bevy · Send a custom attribute to a material](https://bevy.org/examples/shaders/custom-vertex-attribute/) | Pass an extra blend color from a cube’s vertex buffer into a WGSL material shader. | Guides & examples | Assets / Coding |
| [Unreal · Draw a continuous Niagara ribbon](https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-ribbon-effect-in-niagara-for-unreal-engine) | Connect spawned particles with a ribbon renderer to produce a continuous trail. | Guides & examples | Assets / Scenes |
| [Babylon.js · Bake lighting for a test level](https://doc.babylonjs.com/guidedLearning/lightmaps/) | Bake lighting onto a second UV set in Blender and inspect it on a Babylon.js level. | Guides & examples | Assets / Scenes |
| [Three.js · Project decals onto a mesh](https://threejs.org/examples/webgl_decals.html) | Click a curved model to stamp decals that follow its surface. | Guides & examples | Assets / Coding |
| [Blockbench · Model and animate a Bedrock robot](https://www.blockbench.net/wiki/guides/bedrock-modeling/) | Build a cube-based robot with named bones, a painted texture and its own animation. | Guides & examples | Assets / Scenes |
| [glTF · Inspect layered materials on a toy car](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ToyCar) | Compare clearcoat, transmission and sheen on a single downloadable glTF 2.0 asset. | Guides & examples | Assets / Scenes |
| [Godot 4.5 · Import an animated GLB](https://docs.godotengine.org/en/4.5/tutorials/assets_pipeline/importing_3d_scenes/available_formats.html) | Export a Blender scene as a glTF 2.0 binary and inspect the imported scene in Godot 4.5. | Guides & examples | Assets / Scenes |
| [Three.js · Blend character animations](https://threejs.org/examples/webgl_animation_skinning_blending.html) | Use the live controls to crossfade a skinned character between idle, walk and run. | Guides & examples | Assets / Coding |
| [Blender · Bake detail onto a low-poly mesh](https://docs.blender.org/manual/en/5.3/render/cycles/baking.html) | Transfer fine surface detail to a tangent-space normal map for a UV-unwrapped game mesh. | Guides & examples | Assets |
| [glTF · Switch materials on one shoe model](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe) | Compare three colorways in a single GLB that shares its mesh and most textures. | Guides & examples | Assets / Scenes |
| [Godot · Inspect mesh levels of detail](https://docs.godotengine.org/en/stable/tutorials/3d/mesh_lod.html) | Watch an imported mesh switch to fewer triangles as it gets smaller on screen. | Guides & examples | Assets / Scenes |
| [Godot · Share animation between humanoid rigs](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/retargeting_3d_skeletons.html) | Build a bone map so two humanoid skeletons can play the same animation library. | Guides & examples | Assets / Scenes |
| [Unreal · Time a dust puff to each footstep](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-for-niagara-effects-in-unreal-engine) | Attach a Niagara particle burst to a running animation at the frame where a foot meets the ground. | Guides & examples | Assets / Scenes |
| [Unity · Inspect a fire particle graph](https://discussions.unity.com/t/getting-started-with-the-vfx-graph-in-unity-6/1617550) | Drop a working fire prefab into a Unity 6 scene and trace the graph that spawns and renders it. | Guides & examples | Assets / Scenes |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Blender Python · API Quickstart](https://github.com/blender/blender/blob/main/doc/python_api/rst/info_quickstart.rst)**

Provides authoritative guidance for asset scripts, especially the distinction between direct data access and operations that depend on the current mode, selection, or viewport. bpy.ops poll checks can fail because of context; scripts should inspect actual state and verify outputs, beyond syntax checks.

Tags: `Blender` · `Python` · `bpy` · `Context` · `Automation`. Source reviewed: 2026-10-18. Further reading: [API documentation](https://docs.blender.org/api/current/)

**[Blender · Mark seams and unwrap a mesh](https://docs.blender.org/manual/en/5.3/modeling/meshes/uv/unwrapping/seams.html)**

In Blender 5.3 Edit Mode, select edges, mark them as seams and unwrap the faces. Inspect the islands in the UV Editor, then move a seam and unwrap again. The manual also shows how to recover seam markings from an existing island layout.

Tags: `Blender 5.3` · `UV mapping` · `Seams` · `UV islands`. Source reviewed: 2026-12-03. Further reading: [UV unwrapping overview](https://docs.blender.org/manual/en/5.3/modeling/meshes/uv/unwrapping/introduction.html)

**[Godot · Paint a level from modular meshes](https://docs.godotengine.org/en/4.7/tutorials/3d/using_gridmaps.html)**

Download the Godot 4 starter project linked in the 4.7 guide. Inspect its mesh_library_source scene, assign collision shapes to pieces that need them and export the library. Select pieces in the GridMap palette to paint and rotate them in a level.

Tags: `Godot 4.7` · `MeshLibrary` · `GridMap` · `Modular levels`. Source reviewed: 2026-12-03. Further reading: [GridMap starter project ZIP](https://github.com/godotengine/godot-docs-project-starters/releases/download/latest-4.x/gridmap_starter.zip)

**[Unreal · Fit collision to a chair](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-collisions-with-static-meshes-in-unreal-engine)**

In Unreal Engine 5.9, open SM_Door and SM_Chair from Starter Content in the Static Mesh Editor. Compare a simple primitive, multiple shapes and automatic convex collision. Check the result in the level, especially the empty space above the cushion.

Tags: `Unreal Engine 5.9` · `Static meshes` · `Collision hulls` · `Level props`. Source reviewed: 2026-12-03. Further reading: [Simple and complex collision](https://dev.epicgames.com/documentation/en-us/unreal-engine/simple-versus-complex-collision-in-unreal-engine)

**[Godot · Connect animation states in a graph](https://docs.godotengine.org/en/4.7/tutorials/animation/animation_tree.html)**

Point a Godot 4.7 AnimationTree at a character’s AnimationPlayer and choose a state-machine root. Add clips, connect transitions and send the playback object to a target state with travel(). Watch which path the graph takes and tune the transition’s crossfade.

Tags: `Godot 4.7` · `AnimationTree` · `State machines` · `Transitions`. Source reviewed: 2026-12-03. Further reading: [State machine playback API](https://docs.godotengine.org/en/4.7/classes/class_animationnodestatemachineplayback.html)

**[Three.js · Pose a hand with an IK target](https://threejs.org/examples/webgl_animation_skinning_ik.html)**

The Three.js example loads a rigged character and attaches transform controls to its left-hand target. Drag the control, toggle automatic IK updates or apply a single update, then inspect the chain passed to CCDIKSolver in the example source.

Tags: `Three.js` · `CCDIKSolver` · `Skeletal animation` · `Inverse kinematics`. Source reviewed: 2026-12-03. Further reading: [Source and scene credits](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/webgl_animation_skinning_ik.html)

**[Three.js · Blend two mesh shape targets](https://threejs.org/examples/webgl_morphtargets.html)**

Open the Morph Targets example and compare Spherify, Twist and both together. The source builds two alternate vertex-position arrays for one subdivided cube and assigns them to morphAttributes.position. Trace how the sliders change morphTargetInfluences.

Tags: `Three.js` · `Morph targets` · `Mesh deformation` · `Vertex positions`. Source reviewed: 2026-12-03. Further reading: [Morph-target source](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_morphtargets.html)

**[Bevy · Send a custom attribute to a material](https://bevy.org/examples/shaders/custom-vertex-attribute/)**

Run the browser example and inspect the Rust definition of ATTRIBUTE_BLEND_COLOR. Follow its format and shader location from the mesh to the material pipeline, then change the stored value and compare the cube’s shading.

Tags: `Bevy` · `WGSL` · `Vertex attributes` · `Custom materials`. Source reviewed: 2026-12-03. Further reading: [Bevy WebGPU version](https://bevy.org/examples-webgpu/shaders/custom-vertex-attribute/)

**[Unreal · Draw a continuous Niagara ribbon](https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-ribbon-effect-in-niagara-for-unreal-engine)**

In Epic’s Unreal Engine 5.9 lesson, build a Niagara system with a ribbon renderer and the plugin’s DefaultRibbonMaterial. Set a continuous spawn rate and inspect the system in a level. Compare changes in width, color and particle lifetime against the illustrated result.

Tags: `Unreal Engine 5.9` · `Niagara` · `Ribbon renderer` · `Particle trails`. Source reviewed: 2026-12-03. Further reading: [Niagara effects tutorials](https://dev.epicgames.com/documentation/en-us/unreal-engine/tutorials-for-niagara-effects-in-unreal-engine)

**[Babylon.js · Bake lighting for a test level](https://doc.babylonjs.com/guidedLearning/lightmaps/)**

Start with the guide’s blockout and separate the tiling material UVs from a packed lightmap layout. Bake the level lighting in Blender, then inspect the Babylon.js Playground where the lightmap is applied. Compare surface lighting across the walls and floor.

Tags: `Babylon.js` · `Blender` · `Lightmaps` · `Secondary UVs`. Source reviewed: 2026-12-03. Further reading: [Finished scene in the Playground](https://playground.babylonjs.com/#SSD1Q5#1)

**[Three.js · Project decals onto a mesh](https://threejs.org/examples/webgl_decals.html)**

The interactive Three.js example raycasts against the Lee Perry-Smith head. Use the scale and rotation controls to compare stamps. Inspect how the surface hit position and orientation are passed to DecalGeometry, then remove the decals and repeat on another part of the mesh.

Tags: `Three.js` · `DecalGeometry` · `Raycasting` · `Surface details`. Source reviewed: 2026-12-03. Further reading: [Source and model credits](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_decals.html)

**[Blockbench · Model and animate a Bedrock robot](https://www.blockbench.net/wiki/guides/bedrock-modeling/)**

Follow the Blockbench wiki’s Minecraft Bedrock exercise. Organize the cubes under a bone hierarchy, place pivots, paint a texture template and keyframe the robot. The final section connects the animation to the entity through a Bedrock animation controller.

Tags: `Blockbench` · `Minecraft Bedrock` · `Cube modeling` · `Character animation`. Source reviewed: 2026-12-03. Further reading: [Bedrock entity modeling and animation](https://learn.microsoft.com/en-us/minecraft/creator/documents/entitymodelingandanimation?view=minecraft-bedrock-stable)

**[glTF · Inspect layered materials on a toy car](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ToyCar)**

Open Toy Car in the Khronos sample viewer, switch among its eight cameras and inspect how the glTF materials describe the surfaces. Download the GLB or read the JSON version to locate KHR_materials_clearcoat, KHR_materials_transmission and KHR_materials_sheen.

Tags: `glTF 2.0` · `PBR` · `Clearcoat` · `Transmission` · `Sheen`. Source reviewed: 2026-12-03. Further reading: [Open Toy Car in the sample viewer](https://github.khronos.org/glTF-Sample-Viewer-Release/?model=https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/ToyCar/glTF-Binary/ToyCar.glb)

**[Godot 4.5 · Import an animated GLB](https://docs.godotengine.org/en/4.5/tutorials/assets_pipeline/importing_3d_scenes/available_formats.html)**

Start with a mesh and a keyed transform in Blender. Export a .glb, place it in the Godot project and preview its animation. For comparison, import Khronos’s BoxAnimated sample. Its inner box rises, flips and sinks, making a missing rotation or translation channel easy to spot.

Tags: `Godot 4.5` · `Blender` · `glTF 2.0` · `Animation import`. Source reviewed: 2026-12-03. Further reading: [BoxAnimated sample asset](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/BoxAnimated)

**[Three.js · Blend character animations](https://threejs.org/examples/webgl_animation_skinning_blending.html)**

The r187 example loads Soldier.glb, creates an AnimationMixer and assigns three actions to the same skeleton. Switch from walk to run, then change the blend duration or weights and watch the stride through the transition.

Tags: `Three.js r187` · `glTF` · `Skeletal animation` · `Crossfading`. Source reviewed: 2026-12-03. Further reading: [Source code (r187)](https://github.com/mrdoob/three.js/blob/r187/examples/webgl_animation_skinning_blending.html) · [Sample asset (r187)](https://github.com/mrdoob/three.js/blob/r187/examples/models/gltf/Soldier.glb)

**[Blender · Bake detail onto a low-poly mesh](https://docs.blender.org/manual/en/5.3/render/cycles/baking.html)**

The Blender 5.3 Cycles manual describes normal baking from selected objects to the active mesh. Set an image texture as the low-poly target, choose tangent-space normals and bake. Inspect the resulting RGB map and apply it through a Normal Map node to compare the shading.

Tags: `Blender 5.3` · `Cycles` · `Normal maps` · `Texture baking`. Source reviewed: 2026-12-03. Further reading: [Normal Map node](https://docs.blender.org/manual/en/5.3/render/shader_nodes/displacement/normal_map.html)

**[glTF · Switch materials on one shoe model](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe)**

Open Shopify’s Materials Variants Shoe in the Khronos sample viewer or download the model. Switch between Beach, Midnight and Street. Inspect the glTF 2.0 source to see how KHR_materials_variants maps named choices to materials on a shared mesh.

Tags: `glTF 2.0` · `Material variants` · `GLB` · `Shared geometry`. Source reviewed: 2026-12-03. Further reading: [Open the model in Sample Viewer](https://github.khronos.org/glTF-Sample-Viewer-Release/?model=https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb)

**[Godot · Inspect mesh levels of detail](https://docs.godotengine.org/en/stable/tutorials/3d/mesh_lod.html)**

Import a 3D scene with mesh LOD generation enabled in Godot 4.7. Use the editor’s wireframe debug view and adjust the threshold in pixels. Compare the silhouette and triangle density on the same object before choosing a setting for the scene.

Tags: `Godot 4.7` · `Mesh LOD` · `Wireframe` · `Asset import`. Source reviewed: 2026-12-03. Further reading: [Advanced scene import settings](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/advanced_import_settings.html)

**[Godot · Share animation between humanoid rigs](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/retargeting_3d_skeletons.html)**

Use the advanced import settings in Godot 4.7 to assign a BoneMap and SkeletonProfileHumanoid. Check the rest pose and bone mapping, import the motion as an AnimationLibrary and preview it on the second character. The guide explains how position normalization affects characters of different heights.

Tags: `Godot 4.7` · `Humanoid rigs` · `Retargeting` · `AnimationLibrary`. Source reviewed: 2026-12-03. Further reading: [Humanoid skeleton profile](https://docs.godotengine.org/en/stable/classes/class_skeletonprofilehumanoid.html)

**[Unreal · Time a dust puff to each footstep](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-for-niagara-effects-in-unreal-engine)**

Epic’s Unreal Engine 5.9 quick start builds a dust material and a Niagara burst for the Third Person template. Tune the spawn, velocity and drag, then place animation notifies at foot contact. Play the character to judge whether the puffs appear at the right time and height.

Tags: `Unreal Engine 5.9` · `Niagara` · `Particles` · `Animation notifies`. Source reviewed: 2026-12-03. Further reading: [Niagara effects overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-visual-effects-in-niagara-for-unreal-engine)

**[Unity · Inspect a fire particle graph](https://discussions.unity.com/t/getting-started-with-the-vfx-graph-in-unity-6/1617550)**

Install Visual Effect Graph and import its Additions samples from Package Manager. Drag the fire prefab into the Hierarchy and open its graph. Compare the fire, smoke and spark prefabs to see how each effect uses different particle behavior. The linked package manual covers version 17.2.

Tags: `Unity 6` · `VFX Graph 17.2` · `Fire` · `Particles`. Source reviewed: 2026-12-03. Further reading: [Visual Effect Graph 17.2 samples](https://docs.unity3d.com/Packages/com.unity.visualeffectgraph@17.2/manual/sample-content.html)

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
| [Godot · Switch music with game state](https://docs.godotengine.org/en/4.7/classes/class_audiostreaminteractive.html) | Set up exploration and action clips with a transition table that controls when the music changes. | Guides & examples | Assets / Coding |
| [Unreal · Schedule cues on the beat](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-quartz-in-unreal-engine) | Use a Quartz clock and a quantization boundary to launch a cue on a beat or bar. | Guides & examples | Assets / Coding |
| [GameMaker · Attach positional audio to an object](https://manual.gamemaker.io/lts/en/GameMaker_Language/GML_Reference/Asset_Management/Audio/Audio_Emitters/audio_emitter_position.htm) | Move an emitter with an object and compare how the same effect sounds as the listener changes position. | Guides & examples | Assets / Coding |
| [Unreal · Shape the range of a sound](https://dev.epicgames.com/documentation/en-us/unreal-engine/sound-attenuation-in-unreal-engine) | Choose a falloff shape for a localized ambience and listen at several positions in the level. | Guides & examples | Assets / Scenes |
| [Xbox Accessibility · Design subtitles and sound captions](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/104) | Use official examples to design speaker labels, configurable text and captions for key sound effects. | Guides & examples | Assets / Shipping |
| [Godot · Game Audio](https://docs.godotengine.org/en/stable/tutorials/audio/audio_buses.html) | Route music, effects, and dialogue through Godot audio buses and configure playback in scenes. | Guides & examples | Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Godot · Switch music with game state](https://docs.godotengine.org/en/4.7/classes/class_audiostreaminteractive.html)**

Create an AudioStreamInteractive resource and set one clip as the starting point. Add a transition between two clips, choose a source exit and a destination entry, then trigger the switch through AudioStreamPlaybackInteractive. Try changing state repeatedly to hear how the timing and fades behave.

Tags: `Godot 4.7` · `Adaptive music` · `Transitions` · `GDScript`. Source reviewed: 2026-12-03. Further reading: [Interactive playback API](https://docs.godotengine.org/en/4.7/classes/class_audiostreamplaybackinteractive.html)

**[Unreal · Schedule cues on the beat](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-quartz-in-unreal-engine)**

The UE 5.9 overview shows the Quartz clock, playback scheduling and Blueprint quantization events. Schedule a looping backing track and a second cue against the same clock, then move the cue from beat to bar quantization and listen to the timing change.

Tags: `Unreal Engine 5.9` · `Quartz` · `Blueprint` · `Adaptive music`. Source reviewed: 2026-12-03.

**[GameMaker · Attach positional audio to an object](https://manual.gamemaker.io/lts/en/GameMaker_Language/GML_Reference/Asset_Management/Audio/Audio_Emitters/audio_emitter_position.htm)**

Use the LTS manual examples to create an emitter, update its coordinates from the object's position and play an effect through it. Move the listener or the emitter across the room and compare how direction changes. Destroy the emitter with its object when it is no longer used.

Tags: `GameMaker` · `GML` · `Spatial audio` · `Sound effects`. Source reviewed: 2026-12-03. Further reading: [Play through an emitter](https://manual.gamemaker.io/lts/en/GameMaker_Language/GML_Reference/Asset_Management/Audio/Audio_Emitters/audio_play_sound_on.htm) · [Release the emitter](https://manual.gamemaker.io/lts/en/GameMaker_Language/GML_Reference/Asset_Management/Audio/Audio_Emitters/audio_emitter_free.htm)

**[Unreal · Shape the range of a sound](https://dev.epicgames.com/documentation/en-us/unreal-engine/sound-attenuation-in-unreal-engine)**

In UE 5.9, create a Sound Attenuation asset and assign it to a looping sound. Compare sphere and box shapes, adjust the inner dimensions and falloff distance, then move a listener across the boundary. Use a narrow shape for a corridor and compare it with a point-source setup.

Tags: `Unreal Engine 5.9` · `Spatial audio` · `Attenuation` · `Ambience`. Source reviewed: 2026-12-03.

**[Xbox Accessibility · Design subtitles and sound captions](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/104)**

Compare how the examples indicate who is speaking and how they surface offscreen or non-dialogue cues. Use one scene to specify speaker identification, text size and background settings. Preview dialogue and key sound captions together with the game muted.

Tags: `Xbox` · `Subtitles` · `Closed captions` · `Accessibility`. Source reviewed: 2026-12-03.

**[Godot · Game Audio](https://docs.godotengine.org/en/stable/tutorials/audio/audio_buses.html)**

Use Godot’s stable documentation to separate volume groups, route streams, add effects, and check the master mix for clipping. Test browser exports separately. The stable docs note that bus effects are unavailable in the web export’s default Sample playback mode and require Stream mode, which can change latency.

Tags: `Engine integration` · `Godot` · `Audio buses` · `Editing & mixing` · `Web export`. Source reviewed: 2026-11-26. Further reading: [Audio stream guide](https://docs.godotengine.org/en/stable/tutorials/audio/audio_streams.html) · [Audio playback on web exports](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html#audio-playback)

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Godot AudioStreamSynchronized](https://docs.godotengine.org/en/stable/classes/class_audiostreamsynchronized.html) | Layer synchronized music stems and bring the drums forward as a game scene becomes more intense. | Tools & platforms | Assets / Scenes / Coding |
| [Bemuse](https://github.com/bemusic/bemuse) · 2026 | Open-source browser-based online rhythm action game powered by React, Redux, and PixiJS playing BMS charts (1.3k GitHub stars, AGPL-3.0). | Tools & platforms | Coding / Runtime AI / Shipping |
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
| [ChipTone](https://sfbgames.itch.io/chiptone) | Make short synthesized cues for menu selections, pickups and errors, then save them as WAV files. | Tools & platforms | Assets / Testing |
| [BeepBox](https://www.beepbox.co/) | Compose a looping title theme or level track in a browser and share the editable arrangement as a link. | Tools & platforms | Assets / Testing |
| [Unity Audio Mixer](https://docs.unity3d.com/Manual/AudioMixer.html) | Route music, dialogue and effects into separate mixer groups and store different mixes for gameplay and menus. | Tools & platforms | Assets / Scenes / Testing |
| [Unreal Engine MetaSounds](https://dev.epicgames.com/documentation/en-us/unreal-engine/metasounds-quick-start) | Drive a procedural sound from gameplay data, such as a wind layer that grows louder as the player moves faster. | Tools & platforms | Assets / Scenes / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Godot AudioStreamSynchronized](https://docs.godotengine.org/en/stable/classes/class_audiostreamsynchronized.html)**

Export a melody and drum loop with the same start and length. Add both to AudioStreamSynchronized and start playback once through AudioStreamPlayer. Raise the drum level with set_sync_stream_volume as the player approaches danger. Listen across several loop boundaries. A looping stem keeps playback alive, so check the stop behavior when the scene ends.

Tags: `Adaptive music` · `Music stems` · `Synchronized playback` · `Godot`. Source reviewed: 2026-12-12. Further reading: [Background music playback](https://docs.godotengine.org/en/stable/classes/class_audiostreamplayer.html) · [Godot Engine license](https://godotengine.org/license/)

**[Bemuse](https://github.com/bemusic/bemuse)**

Quality signal: 1.3k GitHub stars; premier PixiJS web rhythm game with 5,000+ community BMS charts, party mode, and online rankings. Verified license: AGPL-3.0. Sources checked; full reproduction not performed.

Tags: `javascript` · `pixijs` · `react` · `rhythm` · `audio` · `agpl-3.0` · `open-source`. Source reviewed: 2026-12-20.

- **Demo · unavailable:** Demo. No hosted playable demo link recorded; build or run from the source repository.
- **Source · full-source:** [Source](https://github.com/bemusic/bemuse). Open-source game repository; check README for build instructions and separate asset licenses where noted.
- **Tutorial · unavailable:** Tutorial. No separate official tutorial link recorded; refer to the repository README.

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

**[ChipTone](https://sfbgames.itch.io/chiptone)**

Start with a preset, listen to it on a button press and adjust the pitch and duration until successive taps sound distinct. The free editor runs in a browser or as a Windows or macOS download. SFB Games releases the sounds you create under CC0.

Tags: `UI sounds` · `Short cues` · `Sound synthesis` · `WAV` · `CC0`. Source reviewed: 2026-12-03. Further reading: [Browser editor and desktop downloads](https://sfbgames.itch.io/chiptone#download)

**[BeepBox](https://www.beepbox.co/)**

Write a short melody, add harmony and drums on separate channels, then move the loop handles to audition the transition from the last bar to the first. The song is encoded in its URL, so another musician can open the exact arrangement and revise it.

Tags: `Music composition` · `Chiptune` · `Loops` · `Pattern sequencer` · `Browser`. Source reviewed: 2026-12-03. Further reading: [Editor and synthesizer source](https://github.com/johnnesky/beepbox)

**[Unity Audio Mixer](https://docs.unity3d.com/Manual/AudioMixer.html)**

Assign each Audio Source to a mixer group, set the group levels and save a snapshot. A quieter music mix can make dialogue clearer. Blend between snapshots during play and listen for abrupt jumps when opening or closing a menu.

Tags: `Audio mixing` · `Mixer groups` · `Snapshots` · `Dialogue` · `Unity`. Source reviewed: 2026-12-03. Further reading: [Mixer groups, ducking and snapshots](https://docs.unity3d.com/Manual/AudioMixerOverview.html) · [Blend between snapshots](https://docs.unity3d.com/ScriptReference/Audio.AudioMixer.TransitionToSnapshots.html)

**[Unreal Engine MetaSounds](https://dev.epicgames.com/documentation/en-us/unreal-engine/metasounds-quick-start)**

Epic’s quick start builds an ambient wind source in the MetaSound graph and passes the player’s speed from Blueprint. Audition the range in the editor, then run the level and compare standing still, walking and sprinting.

Tags: `Procedural audio` · `Gameplay parameters` · `Ambience` · `DSP graph` · `Unreal Engine`. Source reviewed: 2026-12-03. Further reading: [MetaSound sources, patches and presets](https://dev.epicgames.com/documentation/en-us/unreal-engine/metasounds-reference-guide-in-unreal-engine)

</details>

### Tutorial

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Audacity · Cut a seamless loop](https://support.audacityteam.org/music/working-with-audio-loops/making-audio-loops) | Turn an ambience recording or music passage into an audio clip that loops cleanly. | Guides & examples | Assets |
| [Wwise 201 · Bridge two music states](https://www.youtube.com/watch?v=yFr6LiQyeSk) | Add a transition segment and choose cues and fades for a change from exploration to action music. | Guides & examples | Assets / Scenes |
| [Defold · Tame repeated sound effects](https://defold.com/manuals/sound/) | Use a sound gate and group gain to keep rapidly repeated effects intelligible. | Guides & examples | Assets / Coding |
| [Phaser 4 · Play sound-effect markers](https://phaser.io/oss/examples/v4.1.0/audio/Web%20Audio/view/audiosprite) | Load a single audio file and use a JSON map to play named sound effects within it. | Guides & examples | Assets / Coding |
| [FMOD 2.04 · Play dialogue by key](https://www.fmod.com/docs/2.04/studio/working-with-instruments.html#audio-table-instruments) | Use an audio table and one event to audition and play multiple voiced lines. | Guides & examples | Assets / Coding |
| [Unity · Swap voice clips by locale](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/QuickStartGuideWithVariants.html#localize-audio) | Bind an AudioSource to an asset table so changing the locale selects the right clip. | Guides & examples | Assets / Coding |
| [Ren’Py · Auto-match recorded voice lines](https://www.renpy.org/doc/html/voice.html#automatic-voice) | Name recordings with Ren’Py’s dialogue IDs and connect them to the voice channel. | Guides & examples | Assets / Coding |
| [Unity · Switch between gameplay and pause mixes](https://docs.unity.com/en-us/engine/6000.6/manual/audio/mixer/mixer) | Create two mixer snapshots and switch to a quieter, filtered mix while the pause menu is open. | Guides & examples | Assets / Coding |
| [MDN · Start web game audio after input](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) | Wire a start button to the AudioContext and verify the game stays usable when playback is paused by the browser. | Guides & examples | Coding / Shipping |
| [FMOD · Drive kart audio with RPM](https://www.fmod.com/docs/2.03/unity/integration-tutorial.html) | Make a kart engine respond to acceleration by sending a live RPM parameter from Unity to FMOD. | Guides & examples | Assets / Coding |
| [Unreal · Generate a melody with MetaSounds](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-procedural-music-with-metasounds) | Build a playable music graph that picks notes from a scale and synthesizes them. | Guides & examples | Assets / Scenes |
| [Godot · Synchronize a beat to audio playback](https://store.godotengine.org/asset/godot-foundation/audio-bpm-sync-demo/) | Compare the audio clock with the system clock while a track plays at a fixed tempo. | Guides & examples | Coding / Scenes |
| [FMOD · Explore the original Celeste mix](https://www.fmod.com/docs/2.04/studio/appendix-a-celeste.html) | Open the game’s annotated audio project and audition events or adjust them while playing. | Guides & examples | Assets / Scenes |
| [Wwise · Audition a room’s reverb zone](https://github.com/audiokinetic/Gyms/blob/main_24.1/Documentation/Gyms/README.md#single-collision-reverb-zone-with-room-tone) | Use an interactive sample room to hear the effect of changing a reverb zone around a room tone. | Guides & examples | Assets / Scenes |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Audacity · Cut a seamless loop](https://support.audacityteam.org/music/working-with-audio-loops/making-audio-loops)**

Set a loop range, audition the join and adjust its endpoints at high zoom. Copy the loop range into a new track or project before exporting it. Audition repeated playback in the target engine too, since the exported clip is what players hear.

Tags: `Audacity` · `Loop points` · `Ambience` · `WAV`. Source reviewed: 2026-12-03. Further reading: [Audition loops in the editor](https://www.audacityteam.org/manual/toolbar/transport/)

**[Wwise 201 · Bridge two music states](https://www.youtube.com/watch?v=yFr6LiQyeSk)**

Follow Audiokinetic’s lesson on transition segments and rule priority. Reproduce the same change twice, once with a simple fade and once with a transition segment, and hear where the intervening cue resolves. The written sample also walks through auditioning transitions.

Tags: `Wwise` · `Music segments` · `Adaptive music` · `Transitions`. Source reviewed: 2026-12-03. Further reading: [Written transition exercise](https://www.audiokinetic.com/download/documents/WwiseProjectAdventure_en.pdf#page=168)

**[Defold · Tame repeated sound effects](https://defold.com/manuals/sound/)**

Follow the sound component and sound gate examples. Trigger the same pickup cue several times, compare playback before and after gating, then use a sound group to adjust effects without changing music. The manual also shows how to retain a playback ID to control one voice.

Tags: `Defold` · `Lua` · `Sound effects` · `Mixing`. Source reviewed: 2026-12-03. Further reading: [Sound API](https://defold.com/ref/sound-lua/)

**[Phaser 4 · Play sound-effect markers](https://phaser.io/oss/examples/v4.1.0/audio/Web%20Audio/view/audiosprite)**

Run the Phaser 4.1 example and inspect the source beside it. Match each marker to the segment recorded in the JSON and play two different effects from the same asset. Adapt one marker in your own example and check that its end does not run into the next effect.

Tags: `Phaser 4` · `Audio sprites` · `Web Audio` · `Sound effects`. Source reviewed: 2026-12-03.

**[FMOD 2.04 · Play dialogue by key](https://www.fmod.com/docs/2.04/studio/working-with-instruments.html#audio-table-instruments)**

Add an Audio Table Instrument to a Studio event and audition it with two different keys. At runtime the game fills the event instance’s key queue. To support multiple languages, build a localized audio table and load the bank for the desired locale.

Tags: `FMOD Studio 2.04` · `Voice acting` · `Audio tables` · `Localization`. Source reviewed: 2026-12-03. Further reading: [FMOD 2.04 runtime changes](https://www.fmod.com/docs/2.04/api/welcome-whats-new-204.html)

**[Unity · Swap voice clips by locale](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/QuickStartGuideWithVariants.html#localize-audio)**

Follow the Localization 1.5 quick start to create locales and an asset table. Put a clip for each locale under one entry, attach a Localize Audio Clip Event to the AudioSource, and switch language in play mode to check the clip changes.

Tags: `Unity` · `Localization 1.5` · `Voice acting` · `AudioSource`. Source reviewed: 2026-12-03.

**[Ren’Py · Auto-match recorded voice lines](https://www.renpy.org/doc/html/voice.html#automatic-voice)**

Find the identifier for each line with the script tools, put recordings under a matching path such as voice/identifier.ogg, and set the automatic voice pattern. Play a short scene and use the voice replay control to confirm that the recording matches the text.

Tags: `Ren’Py` · `Voice acting` · `Visual novels` · `Dialogue`. Source reviewed: 2026-12-03.

**[Unity · Switch between gameplay and pause mixes](https://docs.unity.com/en-us/engine/6000.6/manual/audio/mixer/mixer)**

Route sound into mixer groups, then save separate gameplay and pause snapshots. Use the snapshot transition API to crossfade when the menu opens and closes. Compare the effect settings in each snapshot and listen while returning to gameplay.

Tags: `Unity 6.6` · `Audio Mixer` · `Snapshots` · `Mixing`. Source reviewed: 2026-12-03. Further reading: [Snapshot transition API](https://docs.unity3d.com/6000.6/Documentation/ScriptReference/Audio.AudioMixerSnapshot.TransitionTo.html)

**[MDN · Start web game audio after input](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices)**

Use the interactive MDN sample to inspect the context state and resume audio from a click or tap. In your own build, reload, confirm that sound waits for interaction, then check the same flow inside the embed that will host the game.

Tags: `Web Audio` · `Browser games` · `Autoplay` · `AudioContext`. Source reviewed: 2026-12-03. Further reading: [Browser autoplay guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)

**[FMOD · Drive kart audio with RPM](https://www.fmod.com/docs/2.03/unity/integration-tutorial.html)**

The FMOD 2.03 tutorial uses Unity 2021.3 or earlier, the Karting Microgame template and the FMOD Studio examples project. Build the sound bank, attach the engine event and listen at a fixed RPM. Then connect the kart’s speed to the parameter and drive a lap to hear the engine change.

Tags: `FMOD 2.03` · `Unity 2021.3` · `Interactive audio` · `RPM`. Source reviewed: 2026-12-03. Further reading: [Karting Microgame project](https://assetstore.unity.com/packages/templates/packs/karting-microgame-3d-sample-project-150956)

**[Unreal · Generate a melody with MetaSounds](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-procedural-music-with-metasounds)**

Epic’s Unreal Engine 5.9 lesson starts with a stereo MetaSound Source. Connect the timing and melody sections, map MIDI notes to frequencies and send the result into sine oscillators. Trigger a new melody and listen to how changing the scale or timing affects the phrase.

Tags: `Unreal Engine 5.9` · `MetaSounds` · `Procedural music` · `Synthesis`. Source reviewed: 2026-12-03. Further reading: [MetaSounds reference](https://dev.epicgames.com/documentation/en-us/unreal-engine/metasounds-reference-guide-in-unreal-engine)

**[Godot · Synchronize a beat to audio playback](https://store.godotengine.org/asset/godot-foundation/audio-bpm-sync-demo/)**

Run the browser example or download the GDScript project for Godot 4.7. Switch between the two timing methods and compare the visual beat with the track. Inspect the AudioServer calls in the project before adapting the timing to a rhythm-game cue.

Tags: `Godot 4.7` · `BPM` · `Audio timing` · `GDScript`. Source reviewed: 2026-12-03. Further reading: [Play the BPM synchronization demo](https://godotengine.github.io/godot-demo-projects/audio/bpm_sync/)

**[FMOD · Explore the original Celeste mix](https://www.fmod.com/docs/2.04/studio/appendix-a-celeste.html)**

The FMOD 2.04 manual points to the original project, which requires FMOD Studio 1.10.x and a free account to download. Read Power Up Audio’s event notes and audition the sounds in Studio. Live Update additionally requires a purchased Windows or Mac copy of Celeste. The project has its own EULA.

Tags: `FMOD Studio 1.10` · `Celeste` · `Original project` · `Live Update`. Source reviewed: 2026-12-03. Further reading: [FMOD project downloads](https://www.fmod.com/download)

**[Wwise · Audition a room’s reverb zone](https://github.com/audiokinetic/Gyms/blob/main_24.1/Documentation/Gyms/README.md#single-collision-reverb-zone-with-room-tone)**

Use the 2024.1 branch of Audiokinetic’s Wwise Gyms. Integrate the Unity project with the matching Wwise version and generate its SoundBanks. Open the Single Collision Reverb Zone with Room Tone gym, move the listener and change the zone parameters to compare the sound.

Tags: `Wwise 2024.1` · `Unity` · `Spatial audio` · `Reverb zones`. Source reviewed: 2026-12-03. Further reading: [Unity gym setup and controls](https://github.com/audiokinetic/Gyms/blob/main_24.1/Unity/README.md)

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
| [3AGameFactory](https://github.com/OpenDCAI/GameFactory-3A) · 2026 | Coordinates game assets, gameplay, and UI through skills, model pipelines, and engine adapters. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing |
| [Kiln](https://github.com/cozy99999/kiln) · 2026 | A small agent-oriented Three.js engine with headless rule simulation and scripted browser capture tooling. | Tools & platforms | Coding / Scenes / Testing |
| [Nakama](https://heroiclabs.com/docs/nakama/) | Add accounts, matchmaking, persistent player data, and multiplayer sessions to a game. | Tools & platforms | Coding / Testing / Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[3AGameFactory](https://github.com/OpenDCAI/GameFactory-3A)**

A coding agent routes requirements through image, 3D, motion, audio, and other pipelines to produce assets and engine-native code, with context for UE5, Unity, Godot, Blender, and three.js. Demos mix generated and existing resources. The 3A name is not a verified commercial quality rating. This is a separate project from Kling's GameFactory video world model.

Tags: `Agent Skills` · `Asset pipelines` · `Multiple engines` · `Game generation`. Source reviewed: 2026-10-18. Further reading: [Chinese documentation](https://github.com/OpenDCAI/GameFactory-3A/blob/main/README_zh.md)

**[Kiln](https://github.com/cozy99999/kiln)**

MIT code and original art with separately licensed dependencies and assets. Its headless harness checks declared invariants, goals and same-seed hashes; the screenshot harness advances ticks and may directly assign simulation state. Missing or weak test contracts can yield incomplete coverage, and scripted captures do not prove ordinary gameplay or responsive input. The author reports platform-specific checks; no test, installer, game media or native export was independently run.

Tags: `Three.js` · `Rapier` · `Deterministic simulation` · `Agent game engine` · `QA`. Source reviewed: 2026-12-29. Further reading: [Reviewed source revision](https://github.com/cozy99999/kiln/tree/c37537808a50f42a90d6aef4d14b7d95a21ec53b) · [License](https://github.com/cozy99999/kiln/blob/c37537808a50f42a90d6aef4d14b7d95a21ec53b/LICENSE) · [Third-party notices](https://github.com/cozy99999/kiln/blob/c37537808a50f42a90d6aef4d14b7d95a21ec53b/THIRD_PARTY.md) · [Headless test source](https://github.com/cozy99999/kiln/blob/c37537808a50f42a90d6aef4d14b7d95a21ec53b/tools/test.mjs) · [Scripted screenshot source](https://github.com/cozy99999/kiln/blob/c37537808a50f42a90d6aef4d14b7d95a21ec53b/tools/shot.mjs)

**[Nakama](https://heroiclabs.com/docs/nakama/)**

Start a local Nakama server and compatible database with the official Docker Compose example. Choose a client SDK for your engine. Connect two test accounts to a single match and compare the state seen by both clients. In the relayed model, the server forwards game messages. To validate player actions on the server, implement rules in an authoritative match handler.

Tags: `Multiplayer` · `Game backend` · `Matchmaking` · `Player data`. Source reviewed: 2026-12-10. Further reading: [Local Docker Compose setup](https://heroiclabs.com/docs/nakama/getting-started/docker-quickstart/) · [Relayed and authoritative multiplayer](https://heroiclabs.com/docs/nakama/concepts/multiplayer/) · [Nakama server source](https://github.com/heroiclabs/nakama) · [Server-authoritative Tic-Tac-Toe with Defold](https://defold.com/2021/03/02/Creating-online-games-using-Nakama-and-Defold/)

</details>

### Skill

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Level Design Book · unofficial design skill](https://github.com/OpenEnvision/GameMap/tree/main/docs/skills/level-design) · 2026 | An unofficial, agent-neutral adaptation of The Level Design Book for level briefs, blockouts, encounters, wayfinding, and evidence-based playtest reviews. | Tools & platforms | Planning / Scenes / Testing / Shipping |
| [Wharton Game Development Skillset](https://github.com/wharton-generative-ai-labs/gamedev-skillset) · 2026 | A staged agent skillset for game vision, graybox, content, visuals, polish and handoff. | Tools & platforms | Planning / Coding / Assets / Testing / Shipping |
| [MAGA (Make Any Game Advanced)](https://github.com/lidge-jun/maga) · 2026 | Engine-agnostic game agent skill with pre-release play-loop and license checks. | Tools & platforms | Planning / Coding / Testing / Shipping |
| [Godot Gamestudio](https://github.com/schmoenraad/godot-gamestudio) · 2026 | Supervised Godot game-development workflow coordinating maker, reviewer and QA agent roles. | Tools & platforms | Planning / Coding / Testing |
| [MonkeyMode](https://github.com/AidenKim923/MonkeyMode) · 2026 | Agent-neutral game development workflow skills with engine adapters and explicit verification levels. | Tools & platforms | Planning / Coding / Scenes / Testing / Shipping |
| [godot-kit](https://github.com/someamount2190/godot-kit) · 2026 | A Godot agent skill with concrete static scene inspection, startup preflight, viewport capture and scene-report tooling. | Tools & platforms | Coding / Testing |
| [glTF Game Dev Kit](https://github.com/pierrejochem/gltf-gamedev-kit) · 2026 | A structured 3D game-development skill pack with reference code, asset checks and validation scripts. | Tools & platforms | Planning / Assets / Scenes / Testing |
| [godot-agent-testing](https://github.com/Marv-Agent/godot-agent-testing) · 2026 | A Godot agent-testing skill with load checks, feature-test reporting and resource-concurrency safeguards. | Tools & platforms | Coding / Testing |
| [qa-game · testland](https://github.com/testland/qa) · 2026 | Game-test authoring skill pack for Unity, Unreal and Godot, covering scenario design, test taxonomy and evidence-based regression workflows. | Tools & platforms | Planning / Coding / Testing |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Level Design Book · unofficial design skill](https://github.com/OpenEnvision/GameMap/tree/main/docs/skills/level-design)**

The English skill package reorganizes The Level Design Book into task routing, thirteen topical/source references, and three reusable templates. It is primarily for 3D levels; 2D adaptations must state changed assumptions. The package reports a 2026-10-16 source snapshot and maps 94 indexed source pages, including unfinished sections; GameMap has not independently reproduced that reading exercise, run the workflows, or validated design outcomes. Original writing is attributed to Robert Yang and contributors including Andrew Yoder. This is not an official book edition or a pi-maintainer publication. The adaptation is CC BY-NC-SA 4.0: retain attribution and change notices, observe noncommercial/share-alike conditions, and review separate third-party exceptions. Those terms do not automatically license every game output.

Tags: `level-design` · `skill` · `blockout` · `playtesting` · `agent-neutral` · `CC-BY-NC-SA-4.0` · `noncommercial` · `unofficial-adaptation`. Source reviewed: 2026-10-18. Further reading: [The Level Design Book](https://book.leveldesignbook.com/) · [Original authors and contributors](https://book.leveldesignbook.com/appendix/about) · [Book licensing and third-party exceptions](https://book.leveldesignbook.com/appendix/license) · [CC BY-NC-SA 4.0 legal code](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode)

- **Demo · unavailable:** Instructions and templates, not a runnable demo. No engine plugin, executable level, benchmark result, or validated playtest is supplied.
- **Source · full-source:** [Complete skill package and license](https://github.com/OpenEnvision/GameMap/tree/main/docs/skills/level-design). Text-only package with SKILL.md, LICENSE.md, references, and templates. CC BY-NC-SA 4.0 applies to this adaptation directory, not the whole repository; commercial distribution requires appropriate permission.
- **Tutorial · tutorial:** [Read the original book](https://book.leveldesignbook.com/). The underlying book remains authoritative. The skill reorganizes guidance and templates rather than claiming universal design laws or independently measured outcomes.

**[Wharton Game Development Skillset](https://github.com/wharton-generative-ai-labs/gamedev-skillset)**

MIT v1.0.0 author repository describes six explicit signoff loops including graybox feel before art, optional AI or human review, Unity batch URP and web paths. Claude Code subagents and optional native tools or model accounts are prerequisites. The report is practitioner experience, not controlled evidence of autonomous success. Original code terms do not clear third-party assets or services. No workflow was run.

Tags: `Agent skills` · `Game production` · `Playtesting`. Source reviewed: 2026-12-29. Further reading: [Pinned source](https://github.com/wharton-generative-ai-labs/gamedev-skillset/tree/2efa534f44d5fa8c7fd8d2b5abf4560cf89aa4f9) · [MIT code license](https://github.com/wharton-generative-ai-labs/gamedev-skillset/blob/2efa534f44d5fa8c7fd8d2b5abf4560cf89aa4f9/LICENSE) · [Author report](https://gail.wharton.upenn.edu/research-and-insights/pre-obsoleted-report-1/)

**[MAGA (Make Any Game Advanced)](https://github.com/lidge-jun/maga)**

MIT v1.4.0 source includes a development skill, pre-release checks and browser play-loop verification. Author CI reports passing core and arcade workflows; the content hash excludes starter/dist and is not proof of the actual published bundle or full game completion. No installer, game or author workflow was run.

Tags: `Agent skills` · `Game QA` · `Provenance`. Source reviewed: 2026-12-29. Further reading: [Pinned source](https://github.com/lidge-jun/maga/tree/c61bc83274566cb1323809eed9b258c0bb1be1a4) · [MIT code license](https://github.com/lidge-jun/maga/blob/c61bc83274566cb1323809eed9b258c0bb1be1a4/LICENSE) · [Author core CI](https://github.com/lidge-jun/maga/actions/runs/52322506574) · [Author arcade CI](https://github.com/lidge-jun/maga/actions/runs/52322506511)

**[Godot Gamestudio](https://github.com/schmoenraad/godot-gamestudio)**

Pinned author source organizes staged milestones, review and resumability. Exact author validation CI installs Godot and tests adapters and release archives. One author pilot measures exact role IDs (Codex/Gemini 0/3 to 3/3), not general planning; visual fixture Codex both pass in 266.9 versus 446.8 seconds, Gemini both fail, Claude/Kimi inconclusive. No evidence of broad quality or speed benefit. Apache-2.0 original source, separately licensed optional integrations and bundled MIT credits; proposed Pro features are not Community implementation. No installation, editor, benchmark or runtime was run.

Tags: `Godot` · `Agent roles` · `Review` · `QA`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/schmoenraad/godot-gamestudio/tree/9cab0e3b2ab3934e29d5735070657d78e91c253d) · [Apache-2.0 original code license](https://github.com/schmoenraad/godot-gamestudio/blob/9cab0e3b2ab3934e29d5735070657d78e91c253d/LICENSE) · [Original sources and third-party credits](https://github.com/schmoenraad/godot-gamestudio/blob/9cab0e3b2ab3934e29d5735070657d78e91c253d/SOURCES.md) · [Author single-fixture pilot](https://github.com/schmoenraad/godot-gamestudio/blob/9cab0e3b2ab3934e29d5735070657d78e91c253d/docs/benchmark-results/2026-06-14-pilot.md) · [Exact author CI](https://github.com/schmoenraad/godot-gamestudio/actions/runs/28114134907)

**[MonkeyMode](https://github.com/AidenKim923/MonkeyMode)**

The pinned author documentation describes a Claude Code plugin marketplace and AGENTS.md-compatible agents, 53 core workflow skills and four adapters for Godot, Unity, Unreal and Bevy. It organizes design briefs, game design, story planning, implementation, review, playtest plans and retrospectives with verification levels. Exact author CI passed three jobs: Ubuntu and Windows Python script tests and setup smoke, plus release scrub, offline plugin manifest checks and README parity. This is not a live validation of any of the four game engines or evidence of finished games. MIT covers the original software, not all downstream game assets. No plugin, agent workflow, engine or media was executed or accessed.

Tags: `Agent skills` · `Cross-engine workflow` · `Verification levels` · `Playtest planning`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/AidenKim923/MonkeyMode/tree/baeef399c3458b7f649ca6ca3064479f9925c598) · [Pinned author documentation](https://github.com/AidenKim923/MonkeyMode/blob/baeef399c3458b7f649ca6ca3064479f9925c598/README.md) · [Original software license](https://github.com/AidenKim923/MonkeyMode/blob/baeef399c3458b7f649ca6ca3064479f9925c598/LICENSE) · [Exact author CI](https://github.com/AidenKim923/MonkeyMode/actions/runs/49572077248)

**[godot-kit](https://github.com/someamount2190/godot-kit)**

Pinned original MIT Python modules include text scene inspection and game execution/capture orchestration; author README states checks on Godot 4.4 (.NET) with GDScript and C#. Author's operational approach explicitly distinguishes static validation from actual visual inspection. The engine-side capture harness copies files into a target project during operation, then removes them; no such modification or execution authorized as part of this source review. Exact push workflow lookup returned zero runs, and author smoke-project claims are not exact independently verified execution. Requires Python and engine dependencies; C# additionally requires .NET. No game, harness, package, project or media accessed beyond static source documentation.

Tags: `Godot` · `Agent skill` · `Scene inspection` · `Capture preflight`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/someamount2190/godot-kit/tree/963e7750133c27395c403dbcb456e3279f43258e) · [Pinned software license](https://github.com/someamount2190/godot-kit/blob/963e7750133c27395c403dbcb456e3279f43258e/LICENSE) · [Pinned author documentation](https://github.com/someamount2190/godot-kit/blob/963e7750133c27395c403dbcb456e3279f43258e/README.md) · [Pinned scripts/godotkit/inspect_core.py](https://github.com/someamount2190/godot-kit/blob/963e7750133c27395c403dbcb456e3279f43258e/scripts/godotkit/inspect_core.py) · [Pinned scripts/godotkit/run.py](https://github.com/someamount2190/godot-kit/blob/963e7750133c27395c403dbcb456e3279f43258e/scripts/godotkit/run.py)

**[glTF Game Dev Kit](https://github.com/pierrejochem/gltf-gamedev-kit)**

Author README identifies plugin 1.14.0 with 23 skills and 20 specialist agents. Exact validate CI 52583860375 completed kit validator, Godot 4.8 GDScript tests and Blender test character/texture generation; separate release and website workflows report success. These are author reference/fixture checks, not ordinary games, all agent workflows or actual engine integration independently verified. MIT original pack; referenced specifications and tools plus viewer sample assets have separate CC0/CC BY 4.0 or other terms. No skill installed, game, Blender, asset, model, network or media acquired/executed.

Tags: `Game development skills` · `glTF` · `Godot` · `Asset checks`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/pierrejochem/gltf-gamedev-kit/tree/8479fd4f0b1336ab99bda6ce70f6c9d85c6e8d03) · [Pinned software license](https://github.com/pierrejochem/gltf-gamedev-kit/blob/8479fd4f0b1336ab99bda6ce70f6c9d85c6e8d03/LICENSE) · [Pinned README.md](https://github.com/pierrejochem/gltf-gamedev-kit/blob/8479fd4f0b1336ab99bda6ce70f6c9d85c6e8d03/README.md) · [Pinned tools/validate_kit.py](https://github.com/pierrejochem/gltf-gamedev-kit/blob/8479fd4f0b1336ab99bda6ce70f6c9d85c6e8d03/tools/validate_kit.py) · [Exact author validate workflow](https://github.com/pierrejochem/gltf-gamedev-kit/actions/runs/52583860375) · [Exact author release workflow](https://github.com/pierrejochem/gltf-gamedev-kit/actions/runs/52583860261) · [Exact author site workflow](https://github.com/pierrejochem/gltf-gamedev-kit/actions/runs/52583571123)

**[godot-agent-testing](https://github.com/Marv-Agent/godot-agent-testing)**

Pinned skill and actual wrapper script are author documentation/source for headless-first testing and bounded concurrent engine processes in parallel-agent workflows. Exact push CI lookup returned zero runs; no independent check that resource locking, crash recovery or test reporting works universally on target machines. Original MIT. Any shell wrapper, environment change, native engine, game, project, screenshots or logs remain separate permission and safety decisions. No installation, shell wrapper, engine, user device, files, media or game executed/acquired.

Tags: `Godot` · `Agent test workflow` · `Resource isolation`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Marv-Agent/godot-agent-testing/tree/3fc13ff00b5865a1d884f6f86f52a926047d61eb) · [Pinned software license](https://github.com/Marv-Agent/godot-agent-testing/blob/3fc13ff00b5865a1d884f6f86f52a926047d61eb/LICENSE) · [Pinned README.md](https://github.com/Marv-Agent/godot-agent-testing/blob/3fc13ff00b5865a1d884f6f86f52a926047d61eb/README.md) · [Pinned skills/godot-agent-testing/SKILL.md](https://github.com/Marv-Agent/godot-agent-testing/blob/3fc13ff00b5865a1d884f6f86f52a926047d61eb/skills/godot-agent-testing/SKILL.md) · [Pinned skills/godot-agent-testing/scripts/godot-wrapper.sh](https://github.com/Marv-Agent/godot-agent-testing/blob/3fc13ff00b5865a1d884f6f86f52a926047d61eb/skills/godot-agent-testing/scripts/godot-wrapper.sh)

**[qa-game · testland](https://github.com/testland/qa)**

Pinned qa-game plugin 1.5.5 includes game test framework guidance, profiling, gameplay replay references and scenario-author agent; it is a text skill package rather than a new test engine or certification authority. Author exact CI 50747890631 and 50747890628 succeeded on tooling checks, unit fixtures, composition graph, manifests, plugin schema and best-effort CLI validation. Other author runs cover sync/publishing/version checks, which are not actual engine execution, gameplay regression or platform certification. Root MIT covers author skill text, not gated platform documents, framework vendor terms, player records or real projects. No account access, proprietary documents, plugin installation, real replay/log, game, network service, code or media used.

Tags: `Game QA` · `Agent skill` · `Engine testing`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/testland/qa/tree/cfa6817f796fccdc1e7e70aecf3233a848ff83e5) · [Pinned software license](https://github.com/testland/qa/blob/cfa6817f796fccdc1e7e70aecf3233a848ff83e5/LICENSE) · [Pinned author readme](https://github.com/testland/qa/blob/cfa6817f796fccdc1e7e70aecf3233a848ff83e5/plugins/qa-game/README.md) · [Pinned package/version or implementation documentation](https://github.com/testland/qa/blob/cfa6817f796fccdc1e7e70aecf3233a848ff83e5/plugins/qa-game/.claude-plugin/plugin.json) · [Exact author CI result (not independently run)](https://github.com/testland/qa/actions/runs/50747890631) · [Exact author CI result (not independently run)](https://github.com/testland/qa/actions/runs/50747890628)

</details>

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Godot Demo Projects](https://github.com/godotengine/godot-demo-projects) | Official runnable Godot examples covering 2D, 3D, GUI, audio, networking, and rendering. | Guides & examples | Planning / Coding / Scenes / Testing |
| [Unity · 2D Tech Demos](https://github.com/Unity-Technologies/2d-techdemos) | Official Unity 2D example source for Tilemaps, Scripted Tiles, brushes, and runtime map changes. | Guides & examples | Coding / Assets / Scenes / Testing |
| [Lyra Sample Game](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine) | Epic's modular UE5 sample game, with gameplay plugins, abilities, animation, input, and UI. | Guides & examples | Planning / Coding / Scenes / Testing |
| [Phaser · Examples](https://github.com/phaserjs/examples) | Official Phaser example source with runnable references for specific APIs and gameplay components. | Guides & examples | Coding / Scenes / Testing |
| [Godot · A Player State Machine](https://github.com/godotengine/godot-demo-projects/tree/master/2d/finite_state_machine) | Switch a 2D character between movement, jumping, attacking and staggering, then watch the state stack change. | Guides & examples | Coding / Testing |
| [raylib · Compare Five Platformer Cameras](https://github.com/raysan5/raylib/blob/master/examples/core/core_2d_camera_platformer.c) | Try the same jumps with five camera behaviors, including smooth following and vertical correction after landing. | Guides & examples | Planning / Coding |
| [GDevelop · Health, Shields and Regeneration](https://gdevelop.io/game-example/free/health-with-shield) | Apply damage and healing to a character with a shield, then compare how its two reserves recover. | Guides & examples | Planning / Coding |
| [Godot · A* on a 2D Grid](https://github.com/godotengine/godot-demo-projects/tree/master/2d/navigation_astar) | Send a character around blocked tiles and compare the grid path with its smoothed movement. | Guides & examples | Scenes / Coding |
| [GDevelop · Generate a Dungeon or Cave](https://gdevelop.io/game-example/free/dungeon-generator) | Generate a fresh level from game objects when the scene starts and explore the resulting layout. | Guides & examples | Planning / Scenes / Coding |
| [GDevelop · Move Units on a Hex Grid](https://gdevelop.io/game-example/free/tactical-game-grid-movement) | Build a tactical board where a unit travels between hexagonal cells. | Guides & examples | Planning / Scenes / Coding |
| [Unity · Quest Steps in Chop Chop](https://github.com/UnityTechnologies/open-project-1) | Follow a quest from a conversation with an NPC through the next step in Unity’s open action-adventure demo. | Guides & examples | Planning / Coding |
| [inkle · The Intercept Story Source](https://github.com/inkle/the-intercept) | Study the complete script of a short detective story in which earlier answers change later dialogue. | Guides & examples | Planning / Coding |
| [Godot · Multiplayer Bomber](https://github.com/godotengine/godot-demo-projects/tree/master/networking/multiplayer_bomber) | Host a grid-arena game and join from a second instance to compare both players’ view of the same match. | Guides & examples | Coding / Testing |
| [Godot · Split the Screen as Players Separate](https://github.com/godotengine/godot-demo-projects/tree/master/viewport/dynamic_split_screen) | Share a camera view while two players are close, then divide the screen as they travel apart. | Guides & examples | Planning / Coding |
| [Unreal Engine · Cropout Strategy Sample](https://www.fab.com/listings/bd733d81-7c29-44fe-b53f-65b14d06a9e2) | Study how a playable farming strategy game creates a new island and interprets the player’s commands. | Guides & examples | Planning / Coding / Scenes |
| [Bevy · Alien Cake Addict](https://bevy.org/examples/games/alien-cake-addict/) | Move across a 3D board to collect cakes and trace how timers and scores lead to a game-over screen. | Guides & examples | Planning / Coding |
| [Phaser 4 · Card Memory Game](https://www.phaser.io/oss/examples/v4.1.0/games/card%20memory/view/card-memory) | Shuffle a grid of face-down cards and reveal pairs one turn at a time. | Guides & examples | Planning / Coding |
| [GameMaker · Towers vs. Monsters](https://gamemaker.io/en/blog/towers-vs-monsters-template) | Place and upgrade towers, then compare how they perform against different enemies in a complete tower-defense game. | Guides & examples | Planning / Scenes / Coding |
| [Roblox Studio · Platformer template](https://create.roblox.com/docs/resources/roblox-connect) | Open an editable platformer place with movement, coins and obstacles already wired up. | Guides & examples | Coding / Scenes |
| [MonoGame · Platformer 2D sample solution](https://github.com/MonoGame/MonoGame.Samples/tree/3.8.4/Platformer2D) | Download a complete MonoGame project with levels, enemies and collectible items. | Guides & examples | Coding / Scenes |
| [raylib · Game template with build files](https://github.com/raysan5/raylib-game-template) | Download the maintainer’s ready-to-build project with a minimal game loop and build configuration. | Guides & examples | Coding / Scenes |
| [LÖVE · BYTEPATH project source](https://github.com/a327ex/BYTEPATH) | Inspect the original author’s full LÖVE project, from entry point to scenes, objects and assets. | Guides & examples | Coding / Scenes |
| [Ren’Py · The Question sample project](https://github.com/renpy/renpy/tree/master/the_question) | Open the sample visual novel shipped with Ren’Py and trace dialogue, images and choices. | Guides & examples | Coding / Scenes |
| [PuzzleScript · Basic crate-pushing project](https://raw.githubusercontent.com/increpare/PuzzleScript/master/src/demo/sokoban_basic.txt) | Get a complete editable PuzzleScript project with objects, push rules and levels in one file. | Guides & examples | Coding / Scenes |
| [Babylon.js · Summer Festival project](https://github.com/BabylonJS/SummerFestival) | Download the full Summer Festival tutorial project with game logic, scenes and art assets. | Guides & examples | Coding / Scenes |
| [Unity · Megacity Metro](https://github.com/Unity-Technologies/megacity-metro) | Open a large city driving and action game, then inspect how it predicts and synchronizes vehicles across clients. | Guides & examples | Scenes / Coding / Testing |
| [Unity · Dragon Crashers UI Toolkit Sample](https://unity.com/blog/try-the-new-ui-toolkit-sample-now-available-on-the-asset-store) | Explore a working RPG interface with character details, inventory slots and a shop backed by sample data. | Guides & examples | Coding / Scenes |
| [Stack O Bot · Blueprint platformer project](https://dev.epicgames.com/documentation/en-us/unreal-engine/stack-o-bot-sample-game-in-unreal-engine) | Open Epic’s complete robot platformer and study its traversal, physics puzzles and annotated Blueprints. | Guides & examples | Coding / Scenes / Testing |
| [Unity · Boss Room Co-op RPG](https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop) | Host a dungeon with one local game instance, join with a second, and trace how movement and abilities reach both players. | Guides & examples | Coding / Testing |
| [Bevy · Breakout in Rust](https://bevy.org/examples/games/breakout/) | Play a brick-breaker in the browser, then follow the Rust systems that move the paddle, bounce the ball and update the score. | Guides & examples | Coding |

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

**[Godot · A Player State Machine](https://github.com/godotengine/godot-demo-projects/tree/master/2d/finite_state_machine)**

Open the official GDScript project and compare the idle and moving states, which share the ground-motion code. Follow an attack or stagger from the player controller to its state script. The state display makes it possible to inspect which behavior takes over and which one resumes.

Tags: `Godot` · `GDScript` · `State machines` · `Character controls`. Source reviewed: 2026-12-03. Further reading: [Download the Godot demo](https://store.godotengine.org/asset/godot-foundation/hierarchical-finite-state-machine-demo/)

**[raylib · Compare Five Platformer Cameras](https://github.com/raysan5/raylib/blob/master/examples/core/core_2d_camera_platformer.c)**

Move and jump in the sample, then press C to cycle the camera mode without changing the level. Read the five Camera2D update functions in the single C file. Compare a jump near the edge of the level with one at the center to see where scene bounds or a screen boundary change the framing.

Tags: `raylib` · `Gameplay camera` · `Platformer`. Source reviewed: 2026-12-03. Further reading: [Run the camera demo](https://www.raylib.com/examples/core/loader.html?name=core_2d_camera_platformer)

**[GDevelop · Health, Shields and Regeneration](https://gdevelop.io/game-example/free/health-with-shield)**

Open VictrisGames’ editable GDevelop example. Follow the event that applies damage and inspect the Health extension settings for shielding and regeneration. Apply damage twice at different intervals and watch the values change before and after healing.

Tags: `GDevelop` · `Health systems` · `Combat feedback`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/GDevelopApp/GDevelop-examples/tree/main/examples/health-with-shield)

**[Godot · A* on a 2D Grid](https://github.com/godotengine/godot-demo-projects/tree/master/2d/navigation_astar)**

Open the AStarGrid2D demo and compare pathfind_astar.gd with character.gd. The pathfinder chooses walkable cells, while steering controls how the character follows the route. Change an obstacle in the tile layout and try the same destination again.

Tags: `Godot` · `Grid navigation` · `Pathfinding`. Source reviewed: 2026-12-03. Further reading: [Download the Godot demo](https://store.godotengine.org/asset/godot-foundation/grid-based-navigation-with-astargrid2d-demo/)

**[GDevelop · Generate a Dungeon or Cave](https://gdevelop.io/game-example/free/dungeon-generator)**

Open VictrisGames’ dungeon generator example and inspect the scene-start events. They create the dungeon or cave as objects before the player explores it. Restart the preview to compare maps, then edit the generation settings and compare the space available for movement.

Tags: `GDevelop` · `Procedural levels` · `Dungeons`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/GDevelopApp/GDevelop-examples/tree/main/examples/dungeon-generator)

**[GDevelop · Move Units on a Hex Grid](https://gdevelop.io/game-example/free/tactical-game-grid-movement)**

Open D8H’s editable tactical movement example. Select a unit to reveal the cells it can reach. The events link neighboring cells, exclude occupied destinations and apply a movement cost for each terrain type. Change one cost, then select the same unit and compare its range.

Tags: `GDevelop` · `Hex grids` · `Tactics`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/GDevelopApp/GDevelop-examples/tree/main/examples/tactical-game-grid-movement)

**[Unity · Quest Steps in Chop Chop](https://github.com/UnityTechnologies/open-project-1)**

Open the quest assets in UOP1_Project and compare a quest line, a quest and its individual steps. Follow StepController when a player talks to an actor and inspect how the quest manager selects the dialogue. Unity and community contributors built the archived project with Unity 2020.3 LTS.

Tags: `Unity` · `Quest design` · `Dialogue`. Source reviewed: 2026-12-03. Further reading: [Quest scripts](https://github.com/UnityTechnologies/open-project-1/tree/main/UOP1_Project/Assets/Scripts/Quests)

**[inkle · The Intercept Story Source](https://github.com/inkle/the-intercept)**

Read TheIntercept.ink alongside the Unity project from inkle’s game jam. Follow one of the opening choices to its next knot and trace the forceful and evasive variables. Compare two routes through the interview and see where they rejoin or unlock different text. The 2016 project preserves its original Unity integration.

Tags: `ink` · `Interactive fiction` · `Dialogue` · `Branching story`. Source reviewed: 2026-12-03. Further reading: [Read the complete ink story](https://github.com/inkle/the-intercept/blob/master/Assets/Ink/TheIntercept.ink)

**[Godot · Multiplayer Bomber](https://github.com/godotengine/godot-demo-projects/tree/master/networking/multiplayer_bomber)**

Run the GDScript project twice. Select Host in the first instance and use the host address to join from the other. Move both players, place an in-game bomb and compare the resulting changes to the arena and score. The project separates lobby, player controls, spawning and scoring into scripts.

Tags: `Godot` · `Multiplayer` · `State replication`. Source reviewed: 2026-12-03. Further reading: [Download the Godot demo](https://store.godotengine.org/asset/godot-foundation/multiplayer-bomber-demo/)

**[Godot · Split the Screen as Players Separate](https://github.com/godotengine/godot-demo-projects/tree/master/viewport/dynamic_split_screen)**

Open the local two-player demo and move the characters apart horizontally, then diagonally. Notice how the split line follows their relative positions and disappears when they meet. The project includes both viewport cameras, the controller script and the shader that combines their images.

Tags: `Godot` · `Local multiplayer` · `Split screen`. Source reviewed: 2026-12-03. Further reading: [Download the Godot demo](https://store.godotengine.org/asset/godot-foundation/dynamic-split-screen-demo/)

**[Unreal Engine · Cropout Strategy Sample](https://www.fab.com/listings/bd733d81-7c29-44fe-b53f-65b14d06a9e2)**

Download Epic’s UE5 Blueprint project. Start two games to compare the procedurally generated islands, then follow how Enhanced Input switches mapping contexts as the player changes mode. The sample also includes a Common UI interface for comparing the same commands across control devices.

Tags: `Unreal Engine` · `RTS` · `Procedural levels`. Source reviewed: 2026-12-03.

**[Bevy · Alien Cake Addict](https://bevy.org/examples/games/alien-cake-addict/)**

Play the WebGL2 sample and read its Rust code on the same page. Track the character’s move cooldown and the repeating bonus-spawn timer separately. Compare collecting a cake with letting a bonus expire, then inspect how the game resets the board and score for another run.

Tags: `Bevy` · `Rust` · `Timed challenges` · `Scoring`. Source reviewed: 2026-12-03.

**[Phaser 4 · Card Memory Game](https://www.phaser.io/oss/examples/v4.1.0/games/card%20memory/view/card-memory)**

Play the Phaser 4.1 example and compare a matching pair with a mismatch. Follow the shuffling and pair-comparison code, then watch how the flip animation fits between accepting the first choice and reopening input for the next turn.

Tags: `Phaser` · `Memory game` · `Turn-based`. Source reviewed: 2026-12-03.

**[GameMaker · Towers vs. Monsters](https://gamemaker.io/en/blog/towers-vs-monsters-template)**

Download YoYo Games’ template in GML Code or GML Visual and run its level once. Change a tower placement or make a new level, then replay the same enemy types and observe how many get through. Both editions provide an editable project.

Tags: `GameMaker` · `Tower defense` · `Level design`. Source reviewed: 2026-12-03. Further reading: [GML Visual template](https://marketplace.gamemaker.io/assets/11322/towers-vs-monsters-template-gml-visual)

**[Roblox Studio · Platformer template](https://create.roblox.com/docs/resources/roblox-connect)**

In Studio, create a game from the official Platformer template. The generated place includes character movement, collectible assets and configurable platforms. Use Studio’s Save to File to keep a local .rbxl copy. The template is obtained in Studio.

Tags: `Roblox Studio` · `Platformer` · `Editable project`. Source reviewed: 2026-12-03. Further reading: [Place files](https://create.roblox.com/docs/projects/place-files)

**[MonoGame · Platformer 2D sample solution](https://github.com/MonoGame/MonoGame.Samples/tree/3.8.4/Platformer2D)**

The 3.8.4 sample tree contains the platformer solution, game code and content files. Open Platformer2D after getting the repository. MonoGame also provides it as an mg2dstartkit project template.

Tags: `MonoGame 3.8.4` · `C#` · `Platformer` · `Content Pipeline`. Source reviewed: 2026-12-03. Further reading: [MonoGame samples and templates](https://docs.monogame.net/articles/samples.html)

**[raylib · Game template with build files](https://github.com/raysan5/raylib-game-template)**

The repository includes the game sources and IDE/build files. Choose the platform path in the README, match its raylib version and replace the starter drawing code with your own. It is useful as a starting project when a single raylib sample file is too small.

Tags: `raylib` · `C` · `Starter project` · `Game loop`. Source reviewed: 2026-12-03.

**[LÖVE · BYTEPATH project source](https://github.com/a327ex/BYTEPATH)**

The source repository contains main.lua, assets and the code used across the author’s development series. Use the project as a reference for organizing a larger Lua game. This is an older project, so check its configuration and engine compatibility before opening it.

Tags: `LÖVE` · `Lua` · `Project source`. Source reviewed: 2026-12-03.

**[Ren’Py · The Question sample project](https://github.com/renpy/renpy/tree/master/the_question)**

The sample’s game directory contains the scripts and presentation assets. Use The Question in the Ren’Py Launcher to open the bundled version, or review the matching project source in the engine repository.

Tags: `Ren’Py` · `Visual novels` · `Branching dialogue`. Source reviewed: 2026-12-03. Further reading: [Ren’Py quickstart](https://www.renpy.org/doc/html/quickstart.html)

**[PuzzleScript · Basic crate-pushing project](https://raw.githubusercontent.com/increpare/PuzzleScript/master/src/demo/sokoban_basic.txt)**

The engine repository publishes the full sample script used to demonstrate basic pushing. Download the text file or open the equivalent sample in the web editor, then study how collision layers, push rules, win conditions and maps work together.

Tags: `PuzzleScript` · `Editable source` · `Grid puzzles`. Source reviewed: 2026-12-03. Further reading: [PuzzleScript editor](https://www.puzzlescript.net/editor.html)

**[Babylon.js · Summer Festival project](https://github.com/BabylonJS/SummerFestival)**

BabylonJS publishes the tutorial’s source, public assets and package files. Its written walkthrough targets an older Babylon.js release. Reproduce the sample with the dependency versions in the repository before adapting it.

Tags: `Babylon.js` · `TypeScript` · `Complete sample`. Source reviewed: 2026-12-03. Further reading: [Written game tutorial](https://doc.babylonjs.com/guidedLearning/createAGame)

**[Unity · Megacity Metro](https://github.com/Unity-Technologies/megacity-metro)**

Clone Unity’s project with Git LFS and use the editor version in ProjectSettings (6000.1.0f1 in the reviewed project). Open Assets/Scenes/Menu and try Single Player first. The multiplayer setup covers a dedicated server and Netcode for Entities, with prediction on the client and authority on the server.

Tags: `Unity` · `ECS` · `Multiplayer` · `Vehicles`. Source reviewed: 2026-12-03. Further reading: [Megacity multiplayer setup](https://github.com/Unity-Technologies/megacity-metro/blob/master/Documentation/multiplayer-setup.md)

**[Unity · Dragon Crashers UI Toolkit Sample](https://unity.com/blog/try-the-new-ui-toolkit-sample-now-available-on-the-asset-store)**

Import the URP sample from the Unity Asset Store and run it in Game view. The listing includes Unity 6000.5.10f1 and 6000.0.24f1. Equip an inventory item, open the shop, then inspect its UXML templates and ScriptableObject data. The purchases are simulated inside the project.

Tags: `Unity` · `UI Toolkit` · `Inventory` · `Shop UI`. Source reviewed: 2026-12-03. Further reading: [Download Dragon Crashers UI](https://marketplace.unity.com/packages/templates/packs/dragon-crashers-ui-toolkit-sample-project-231178)

**[Stack O Bot · Blueprint platformer project](https://dev.epicgames.com/documentation/en-us/unreal-engine/stack-o-bot-sample-game-in-unreal-engine)**

Epic rebuilt Stack O Bot for UE 5.6. Sign in to Fab with an Epic Games account, add the free project to your library and create a copy in the Launcher for a listed engine version. Play a jetpack section, then inspect its commented Blueprints and in-game developer commentary to see how the robot and level work together.

Tags: `Unreal Engine` · `Platformer` · `Blueprints` · `Sample project`. Source reviewed: 2026-12-03. Further reading: [Download the project on Fab](https://www.fab.com/listings/b4dfff49-0e7d-4c4b-a6c5-8a0315831c9c)

**[Unity · Boss Room Co-op RPG](https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop)**

Open the Boss Room project in the Unity editor version named by its README (6000.0 LTS). The host controls game state and the clients display it. Run two builds with different profiles, choose characters and compare their positions after moving. For the online services path, link the project to Unity Gaming Services.

Tags: `Unity` · `Multiplayer` · `Co-op RPG` · `State replication`. Source reviewed: 2026-12-03.

**[Bevy · Breakout in Rust](https://bevy.org/examples/games/breakout/)**

The example runs movement and collisions on a fixed update schedule and redraws the score in a separate system. Follow a hit from the contact check to the brick disappearing. Change the paddle speed or brick layout in the linked source and compare the result with the WebGL2 demo.

Tags: `Bevy` · `Rust` · `Arcade physics` · `ECS`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/bevyengine/bevy/blob/latest/examples/showcase/breakout.rs)

</details>

### Tool

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Rosebud AI](https://rosebud.ai/ai-game-creator) | Build a browser game in chat, generate its sprites or 3D models and share a playable version. | Tools & platforms | Coding / Assets / Testing / Shipping |
| [Unity Spark](https://unity.com/spark) | Block out a 3D level with an AI assistant and refine object positions in Unity’s browser editor. | Tools & platforms | Coding / Assets / Testing / Shipping |
| [Roblox Build](https://create.roblox.com/docs/ai/build) | Describe a Roblox game on mobile, refine it during play and invite friends to test it before publishing. | Tools & platforms | Coding / Assets / Testing / Shipping |
| [Google AI Studio Build](https://ai.google.dev/gemini-api/docs/aistudio-build-mode) | Generate a web game with editable source, then test a turn-based match in two browser sessions. | Tools & platforms | Coding / Assets / Testing / Shipping |
| [GDevelop AI Agent](https://gdevelop.io/blog/make-games-with-ai-agent-gdevelop-automated-prompt) | Add a feature to a GDevelop project by describing the objects, event conditions and actions you need. | Tools & platforms | Coding / Assets / Testing / Shipping |
| [Replit AI Game Builder](https://replit.com/usecases/ai-game-builder) | Prototype a browser game from a description, play it in the workspace and keep a versioned copy of the code. | Tools & platforms | Coding / Assets / Testing / Shipping |
| [Google Playground](https://playground.google/) | Describe a game, review its rules and assets, then play the result in a browser and refine it through chat. | Tools & platforms | Planning / Coding / Assets / Testing / Shipping |
| [Astrocade](https://www.astrocade.com/) | Create a game from a prompt or remix a community game, then use player feedback to guide the next version. | Tools & platforms | Coding / Testing / Shipping |
| [Agent Game Forge](https://github.com/0x0funky/agent-game-forge) | A local 2D game IDE with a scene editor for Codex and Claude Code. | Tools & platforms | Planning / Coding / Assets / Scenes / Testing / Shipping |
| [Godot Stagehand](https://github.com/mrf/godot-stagehand) · 2026 | Playwright-style Godot runtime automation with a command-line scenario runner and MCP bridge. | Tools & platforms | Testing / Runtime AI |
| [godot-playtest](https://github.com/64ix/godot-playtest) · 2026 | Record verified Godot agent playtest sessions and freeze them into standalone headless regressions. | Tools & platforms | Coding / Testing / Runtime AI |
| [Godot Game QA](https://github.com/zhang1226578959-prog/godot-game-qa) · 2026 | Static collision and reachability checks with bounded Godot input and evidence assertions. | Tools & platforms | Testing |
| [Glitchless](https://github.com/glitchless-gg/glitchless) · 2026 | Game telemetry SDK and development-agent playtest observations. | Tools & platforms | Testing / Runtime AI / Shipping |
| [Dialogue QA Evaluator](https://github.com/CD-Portfolio/dialogue-qa-evaluator) · 2026 | Deterministic dialogue localization and branching-data checks. | Tools & platforms | Testing |
| [Playcal](https://github.com/RizgarOzan/playcal) · 2026 | Pre-alpha reproducible playtest calibration and replay probes. | Tools & platforms | Testing |
| [Beckett Lite for Godot](https://github.com/beckettlab/beckett-godot-mcp) · 2026 | Free Godot editor MCP tools for inspection, edits and runtime observation. | Tools & platforms | Coding / Testing |
| [Godotwright](https://github.com/laaielichter/Godotwright) · 2026 | Versioned offline Godot API, GDScript review, scene tools and engine QA for coding agents. | Tools & platforms | Coding / Testing |
| [Godot Offstage](https://github.com/AlexeyPlatkovsky/godot-offstage) · 2026 | Local Godot MCP addon for headless or hidden tests and bounded physics-tick input. | Tools & platforms | Testing |
| [Playtester](https://github.com/Preponderous-Software/playtester) · 2026 | Profile-based parallel game test sessions and structured reports for Linux or WSL2. | Tools & platforms | Testing |
| [Gua](https://github.com/gua-project/gua) · 2026 | Semantic game UI testing for Godot and Unity with local replay and visual comparisons. | Tools & platforms | Testing |
| [Godot Editor MCP · hybridindie](https://github.com/hybridindie/godot-mcp) · 2026 | Versioned Godot editor automation with inspection, project tools and mutation gates. | Tools & platforms | Coding / Testing |
| [Godot MCP · satelliteoflove](https://github.com/satelliteoflove/godot-mcp) · 2026 | Godot live-state observation and bounded clock-step testing tools for agents. | Tools & platforms | Testing |
| [GameForge Harness](https://github.com/AlbusChen/GameForge-Harness) · 2026 | An open-ended game-development agent harness that separates solver delivery from artifact verification. | Tools & platforms | Coding / Testing |
| [Unity Playtest Agent · masontmorris](https://github.com/masontmorris/unity-playtest-agent) · 2026 | Source-aware game playtest agents with resettable model-free finding replay. | Tools & platforms | Testing |
| [Witness](https://github.com/Josh17400/witness) · 2026 | Engine-portable gameplay verification through fixed-step input, state assertions and deterministic replay adapters. | Tools & platforms | Testing |
| [Blueprint Bin](https://github.com/portons/blueprintbin) · 2026 | Source-linked engineering guides and comparison packs for agent-assisted game development. | Tools & platforms | Planning / Coding / Testing |
| [Ledge](https://github.com/mikamika06/ledge) · 2026 | Deterministic 2D level reachability solver, Godot scene import and input replay verification. | Tools & platforms | Scenes / Testing |
| [Clockwork](https://github.com/tope-olajide/clockwork) · 2026 | Browser-native game editor with explicit automated playtest phases and replay evidence. | Tools & platforms | Testing |
| [OhMyGame](https://github.com/PythonOtakus/OhMyGame) · 2026 | Game editor agent runtime with separate preview interaction and optional deterministic playtest capabilities. | Tools & platforms | Testing |
| [AI Test Harness · LlamaBrain](https://github.com/LlamaBrain/ai-test-harness) · 2026 | Unity-oriented developer QA architecture with correlated observations and state predicates. | Tools & platforms | Testing |
| [Godot AI Game Workflow](https://github.com/monstermic/godot-ai-game-workflow) · 2026 | Versioned, evidence-gated Godot game-production workflow with reviewable milestones and release integrity. | Tools & platforms | Planning / Coding / Testing |
| [GameDirector · Sttrevens](https://github.com/Sttrevens/GameDirector) · 2026 | Engine-adapter contract for deterministic in-game cinematic timelines and reviewable scene direction. | Tools & platforms | Scenes / Testing |
| [Testy · Godot Interactive Testing](https://github.com/hpi-swa-lab/godot-interactive-testing) · 2026 | Godot gameplay-loop integration testing through recorded inputs, state snapshots, replay and assertions. | Tools & platforms | Testing |
| [GValidator · Unity](https://github.com/Guillemsc/UnityValidator) · 2026 | Unity editor and batch-mode asset, prefab and scene validation with shared rules and machine-readable reports. | Tools & platforms | Assets / Testing |
| [Asset Auditor · Unreal Engine](https://github.com/DivyanshuKumarSharma/AssetAuditor) · 2026 | Unreal Engine editor content-rule auditing for naming, texture budgets, mesh LODs and asset-validation reports. | Tools & platforms | Assets / Testing |
| [UniForge](https://github.com/neptaco/UniForge) · 2026 | Unity-specific command-line development workflow for editor integration, project metadata checks and test orchestration. | Tools & platforms | Coding / Testing |
| [Lienzo UI](https://github.com/deritu-kutsut/lienzo-ui) · 2026 | A visual game UI editor with layout diagnostics and engine-specific export paths. | Tools & platforms | Scenes / Testing |
| [Estragon](https://github.com/papercraftgames/Estragon) · 2026 | Layout-first reactive native Godot UI composition with bounded 3D adapters. | Tools & platforms | Coding / Scenes / Testing |
| [cc-gd-lsp](https://github.com/bognari/cc-gd-lsp) · 2026 | Godot language-server integration for agent-assisted scripting, plus a separate static validator for text scenes and resources. | Tools & platforms | Coding / Testing |
| [ForgeAgent](https://github.com/dannroda/forge-agent) · 2026 | A Godot editor-side ACP coding-agent client with bounded project editing and playtest regression evidence. | Tools & platforms | Coding / Scenes / Testing |
| [Funplay](https://github.com/FunplayAI/Funplay) · 2026 | A local-first desktop agent workbench for game projects with engine-aware adapter contracts and verification scaffolding. | Tools & platforms | Planning / Coding / Testing |
| [godot-replay](https://github.com/kirillito/godot-replay) · 2026 | Debug-build replay bundles with fixed-tick input, state checkpoints and divergence reporting for Godot regression testing. | Tools & platforms | Coding / Testing |
| [Godot Asset Witness](https://github.com/Amazon-Dev12345/godot-asset-witness) · 2026 | A lightweight static comparison of resource-load attempts in Godot test logs against a candidate asset inventory. | Tools & platforms | Assets / Testing |
| [Buildalon unity-test-summary](https://github.com/buildalon/unity-test-summary) · 2026 | A GitHub Action summarizing Unity NUnit test results and failure annotations for CI review. | Tools & platforms | Testing |
| [playtest-lab](https://github.com/miandbits/playtest-lab) · 2026 | A reproducible game-adapter bot runner with trace-based regression reports and optional AI-persona feedback. | Tools & platforms | Coding / Testing |
| [PCGODOT](https://github.com/Framedworld/GF-PCGODOT) · 2026 | Godot 4.6+ visual graph tooling for procedural 3D scenes, with editable node graphs and seeded content generation. | Tools & platforms | Scenes / Assets / Testing |
| [unide](https://github.com/uisawara/unide) · 2025 | Unity uGUI scenario-testing utility with semantic element queries, validations and optional screenshot diagnostics. | Tools & platforms | Coding / Testing |
| [Phantom Camera](https://github.com/ramokz/phantom-camera) · 2026 | Godot 4 camera authoring addon for virtual framing, shot selection and transitions between 2D and 3D cameras. | Tools & platforms | Scenes / Runtime AI |
| [Intertext](https://github.com/nederik/Intertext) · 2026 | Graph-based branching game dialogue authoring and shared GDScript/C# runtime checks, with an optional AI assistant interface. | Tools & platforms | Planning / Coding / Testing |
| [Synthos Frame Debugger Exporter](https://github.com/GRIMREAPER35487/SynFrameDebugger) · 2026 | Unity Editor frame-debugger event and rendering diagnostic export to structured JSON. | Tools & platforms | Assets / Testing |
| [Unity Asset Validation Tests](https://github.com/miltoncandelero/UnityAssetValidationTests) · 2026 | Editor-mode regression checks for deleted asset links and component or required-field contracts in Unity projects. | Tools & platforms | Assets / Testing |
| [ProtoLevel](https://github.com/fionov-a-v/ProtoLevel) · 2026 | Browser game-world blockout editor with a structured scene contract, cross-engine import and optional assistant interface. | Tools & platforms | Planning / Scenes / Assets / Testing |
| [Unity Visual Debugging Utilities](https://github.com/d-davison/Unity-Visual-Debugging-Utilities) · 2025 | Unity game logic debugging overlays and virtual scene-space diagnostics for developers. | Tools & platforms | Coding / Testing |
| [Questify](https://github.com/TheWalruzz/godot-questify) · 2024 | Graph-based Godot 4 quest editor and runtime manager with resources, objectives and condition events. | Tools & platforms | Planning / Coding / Testing |
| [EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) · 2026 | Unreal game localization workflow for importing structured translation CSV into localization resources and string tables. | Tools & platforms | Assets / Coding / Testing |
| [LocTool (LocalizationTracker)](https://github.com/OwlcatGames/LocalizationTool) · 2024 | Author-published game localization tracker for a project's string JSON, translation handoff and import-diff review. | Tools & platforms | Assets / Planning / Testing |
| [Excel to Unity](https://github.com/hnb-rabear/excel-to-unity) · 2023 | Game design data-table tooling for Unity with structured spreadsheet imports, ID/constants management and JSON exports. | Tools & platforms | Planning / Coding / Assets |
| [Simple Engine MCP](https://github.com/yongwoon123/SimpleEngine-MCP) · 2026 | Game-specific MCP and agent evaluation project for a non-open engine host, with author's documented tool-call and playtest failure evidence. | Tools & platforms | Coding / Scenes / Testing |
| [Beehave](https://github.com/bitbrain/beehave) · 2023 | Godot behavior-tree addon with scene-tree composition, a runtime editor debug view and custom performance monitors for fictional non-player characters. | Tools & platforms | Coding / Testing / Runtime AI |
| [Ren'Py Skill for Codex](https://github.com/banjtheman/renpy_mcp_server) · 2025 | Self-contained visual-novel authoring workflow with pinned RenPy web packaging and structured browser story-state checks; legacy MCP remains separate. | Tools & platforms | Coding / Testing / Shipping |
| [Unity Validator (fidt17)](https://github.com/fidt17/Validator) · 2026 | Unity asset and scene validator for custom checks on prefabs, ScriptableObjects and project build scenes. | Tools & platforms | Testing / Coding / Shipping |
| [Storylet Studio](https://github.com/storylet-studio/storylets) · 2026 | Condition-based narrative card editor and compiler with shared bundle contracts and JavaScript, Unity, Unreal and Godot runtimes. | Tools & platforms | Planning / Coding / Testing / Runtime AI |
| [GDLLM](https://github.com/Exonfang/gdllm-godot-agentic-harness) · 2026 | Godot editor-native coding-agent interface with context inspection, tool review, action history and editor feedback. | Tools & platforms | Coding / Testing / Scenes |
| [BlockPuzzleLevelEditor](https://github.com/darkstornmetu/BlockPuzzleLevelEditor) · 2025 | Unity editor workflow for modular fictional grid-puzzle layouts, procedural container geometry, reusable prefab output and layout diagnostics. | Tools & platforms | Scenes / Assets / Testing |
| [PlayGodot](https://github.com/Randroids-Dojo/PlayGodot) · 2025 | External Python game automation research/tooling for developer-owned Godot projects using a custom engine fork and observation/input interfaces. | Tools & platforms | Testing / Runtime AI / Coding |
| [GodotEnv](https://github.com/chickensoft-games/GodotEnv) · 2022 | Godot development environment version and addon dependency manager for consistent game project setup across desktop systems. | Tools & platforms | Coding / Testing / Shipping |
| [Hydrate](https://github.com/aclysma/hydrate) · 2024 | Experimental game data authoring and asset-build framework with schema definitions, importers, inspectors, build jobs and runtime artifact loading. | Tools & platforms | Assets / Coding / Scenes / Shipping |
| [Tiled](https://www.mapeditor.org/) | Build 2D levels with tile layers, object placement, terrain rules and reusable templates. | Tools & platforms | Planning / Assets / Scenes |
| [TrenchBroom](https://trenchbroom.github.io/) | Block out rooms, ramps and corridors with solid brushes for Quake-engine games. | Tools & platforms | Planning / Scenes / Testing |
| [ink and Inky](https://www.inklestudios.com/ink/) | Write branching dialogue, play through the choices in Inky and export the story for the web or a game engine. | Tools & platforms | Planning / Coding / Testing |
| [Machinations](https://machinations.io/games) | Simulate how quickly players earn and spend resources before changing a game’s reward or crafting rules. | Tools & platforms | Planning / Testing |
| [PuzzleScript](https://www.puzzlescript.net/) | Prototype a turn-based puzzle by defining grid rules and drawing a small room in the browser editor. | Tools & platforms | Planning / Coding / Testing |
| [Git LFS](https://git-lfs.com/) | Version large game assets such as source art, models, and audio alongside code in a Git project. | Tools & platforms | Coding / Assets / Shipping |
| [Perforce P4 (Helix Core)](https://www.perforce.com/products/p4) | Manage game code and large binary assets in shared depots, with exclusive checkout for files that cannot be merged. | Tools & platforms | Coding / Assets / Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Rosebud AI](https://rosebud.ai/ai-game-creator)**

Ask for one level and one scoring rule. Save a working version before changing the art, then test whether a replacement sprite still lines up with its hitbox. Check the plan’s code download and commercial rights before committing to a release.

Tags: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. Source reviewed: 2026-12-12. Further reading: [Game creation features](https://rosebud.ai/vibe-coding-tool) · [Plans and export rights](https://rosebud.ai/pricing) · [Publish a game](https://rosebud.ai/docs/guides/publish-a-game)

**[Unity Spark](https://unity.com/spark)**

Start with a route the player can finish in a minute. Move a platform in the scene editor, test the jump and try the published game on a phone. Spark requires a desktop browser for authoring and limits where you can publish the build.

Tags: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. Source reviewed: 2026-12-12. Further reading: [Spark documentation](https://docs.unity.com/en-us/unity-spark) · [Editor and publishing limits](https://docs.unity.com/en-us/unity-spark/intro/limitations) · [Playtest a scene](https://docs.unity.com/en-us/unity-spark/create/test-debug/playtest)

**[Roblox Build](https://create.roblox.com/docs/ai/build)**

Specify the player action, the obstacle and the goal in the first request. Test touch controls on a phone and send a private playtest link to up to ten friends. Check the current account and region requirements before planning a group test.

Tags: `AI game platform` · `Text to game` · `Playtesting` · `No-code`. Source reviewed: 2026-12-12. Further reading: [Roblox Build overview](https://about.roblox.com/what-is-roblox-build-ai-prompted-game-development) · [AI workflows in Roblox](https://create.roblox.com/docs/ai/accelerated-workflows)

**[Google AI Studio Build](https://ai.google.dev/gemini-api/docs/aistudio-build-mode)**

Follow Google’s game codelab to add sign-in and a move history. Open the same match in separate sessions and check that each move appears once and survives a refresh. Review the generated Firestore rules and remove unused cloud resources when testing ends.

Tags: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. Source reviewed: 2026-12-12. Further reading: [Turn-based web game codelab](https://codelabs.developers.google.com/codelabs/cloud-run/launch-your-web-based-video-game-with-ai?hl=en)

**[GDevelop AI Agent](https://gdevelop.io/blog/make-games-with-ai-agent-gdevelop-automated-prompt)**

Duplicate a scene before asking the agent to add a checkpoint. Inspect the events it creates, then try restarting both before and after reaching the checkpoint. Keep the tested events and modify respawn behavior in the visual editor.

Tags: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. Source reviewed: 2026-12-12. Further reading: [GDevelop plans and online services](https://gdevelop.io/pricing) · [GDevelop editor](https://editor.gdevelop.io/)

**[Replit AI Game Builder](https://replit.com/usecases/ai-game-builder)**

Describe a single movement mechanic and choose a screen size. Play the preview, change one value such as jump height, and compare keyboard and touch controls. Save the working revision in Git before asking the agent to extend the level.

Tags: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. Source reviewed: 2026-12-12. Further reading: [Git in Replit](https://docs.replit.com/features/workspace-tools/git-interface) · [Replit plans](https://replit.com/pricing)

**[Google Playground](https://playground.google/)**

Google’s experimental platform turns a prompt into an editable design document. Check the camera, controls and win conditions in Design Mode, then adjust sprites and audio before building. Share an unlisted link with playtesters or submit the game for public discovery. Later edits stay in a draft until you publish again.

Tags: `AI game platform` · `Text to game` · `No-code` · `Playtesting`. Source reviewed: 2026-12-12. Further reading: [Explore Playground games](https://playground.google/explore) · [Design Mode and creation tips](https://playground.google/blog) · [Access, credits and sharing](https://playground.google/helpcenter)

**[Astrocade](https://www.astrocade.com/)**

Start in Astrocade Studio or choose a game whose creator has enabled Remix. Try adding a new mechanic or level, play through the first round and adjust one rule at a time. After publication, compare player comments with the analytics in Studio. The hosted MCP connector lets a coding assistant open the same project and save changes back to your account.

Tags: `AI game platform` · `Text to game` · `Game remix` · `Creator analytics`. Source reviewed: 2026-12-12. Further reading: [Open Astrocade Studio](https://www.astrocade.com/create) · [Creator tools and analytics](https://www.astrocade.com/creators) · [Connect a coding agent](https://www.astrocade.com/create/mcp) · [Remix guidelines](https://www.astrocade.com/plagiarism-policy)

**[Agent Game Forge](https://github.com/0x0funky/agent-game-forge)**

Agents, asset workflows, and JSON scene data turn natural-language requests into JS + Canvas games. Users can adjust layout and collision in a visual editor. The README lists web output as the current default, with full Godot and Unity support still on the roadmap. The project describes itself as pre-launch.

Tags: `2D IDE` · `Canvas` · `Scene editing` · `Prototyping`. Source reviewed: 2026-10-18.

**[Godot Stagehand](https://github.com/mrf/godot-stagehand)**

MIT source v0.5.3 includes a Go runner and Godot addon for player input, node queries, assertions and frame comparisons. The pinned engine smoke test requires an actual Godot binary, checks nonempty JUnit and RPC evidence, and requires a deliberately incorrect assertion to return the assertion-failure exit code. These tests cover a fixture rather than arbitrary game semantics; no test or prebuilt binary was independently run.

Tags: `Godot` · `Playtesting` · `MCP` · `Scenario tests` · `JUnit`. Source reviewed: 2026-12-29. Further reading: [Reviewed release commit](https://github.com/mrf/godot-stagehand/commit/97387c01cbaf3843c1712a7ed47c7d823755e910) · [MIT license](https://github.com/mrf/godot-stagehand/blob/v0.5.3/LICENSE) · [Positive and negative runner tests](https://github.com/mrf/godot-stagehand/blob/v0.5.3/scenario_smoke_godot_test.go)

**[godot-playtest](https://github.com/64ix/godot-playtest)**

MIT addon and MCP server connect over a loopback JSON-lines bridge and record a scenario for conversion into GDScript tests that no longer need the model or bridge. Source runner handles missing, invalid and out-of-budget cases, but an empty suite can succeed and window-only cases skip in headless mode. Author CI reports fixture success and a separate package-release failure. No independent replay or package installation.

Tags: `Godot` · `MCP` · `Frozen regression` · `Deterministic replay`. Source reviewed: 2026-12-29. Further reading: [Pinned author source](https://github.com/64ix/godot-playtest/tree/596bd18c4086f8c929548984d6c085012c2ec93d) · [MIT license](https://github.com/64ix/godot-playtest/blob/596bd18c4086f8c929548984d6c085012c2ec93d/LICENSE) · [Pinned frozen regression runner](https://github.com/64ix/godot-playtest/blob/596bd18c4086f8c929548984d6c085012c2ec93d/addons/playtest/runner.gd)

**[Godot Game QA](https://github.com/zhang1226578959-prog/godot-game-qa)**

MIT v0.1.0 author tests include a thin-wall shape sweep, reachable-cell checks, missing-evidence detection and input-release or timeout assertions. The static four-neighbor rectangle model does not cover Areas, jumps or real character-controller behavior; injected engine input is not OS-level input. Author CI reported successful Linux engine-backed fixture tests, not a comprehensive game oracle. No independent test or native program run.

Tags: `Godot` · `Reachability` · `Collision checks` · `QA` · `Runtime evidence`. Source reviewed: 2026-12-29. Further reading: [Reviewed source revision](https://github.com/zhang1226578959-prog/godot-game-qa/tree/4a7d15b6940fd98442c9c67fe674c7aa68308b3b) · [MIT license](https://github.com/zhang1226578959-prog/godot-game-qa/blob/4a7d15b6940fd98442c9c67fe674c7aa68308b3b/LICENSE) · [Author CI run](https://github.com/zhang1226578959-prog/godot-game-qa/actions/runs/51400286388)

**[Glitchless](https://github.com/glitchless-gg/glitchless)**

MIT source includes SDKs and MCP integration; published dashboard samples are simulated. Anonymous mode still sends device class, session ID, events, errors and custom properties; install/full modes may add stable IDs, renderer and positions. Optional bug reports can contain private material; hosted services and forwarding have separate terms and consent requirements. No telemetry, service account or runtime was used.

Tags: `MCP` · `Telemetry` · `Playtesting`. Source reviewed: 2026-12-29. Further reading: [Pinned source revision](https://github.com/glitchless-gg/glitchless/tree/9d91b9d2e6815f66ddbddb82d7a1302755a66ef1) · [MIT code license](https://github.com/glitchless-gg/glitchless/blob/9d91b9d2e6815f66ddbddb82d7a1302755a66ef1/LICENSE) · [Privacy source](https://github.com/glitchless-gg/glitchless/blob/9d91b9d2e6815f66ddbddb82d7a1302755a66ef1/packages/sdk/PRIVACY.md)

**[Dialogue QA Evaluator](https://github.com/CD-Portfolio/dialogue-qa-evaluator)**

MIT v0.4.0 alpha source checks identifiers, repeated placeholders, translations, glossary and graph reachability or dead ends. Sink-only rules do not prove absence of cycles, and reported label-set F1 is not a mandatory threshold. Exact author Python 3.10–3.12 CI passed; optional local Ollama semantic review is not independently verified. No software, model or dialogue data was run.

Tags: `Localization` · `Dialogue` · `QA`. Source reviewed: 2026-12-29. Further reading: [Pinned source](https://github.com/CD-Portfolio/dialogue-qa-evaluator/tree/42fd69e1b6ee83d98606796e2a1738d48bdd55e3) · [MIT code license](https://github.com/CD-Portfolio/dialogue-qa-evaluator/blob/42fd69e1b6ee83d98606796e2a1738d48bdd55e3/LICENSE) · [Author CI](https://github.com/CD-Portfolio/dialogue-qa-evaluator/actions/runs/52259968193)

**[Playcal](https://github.com/RizgarOzan/playcal)**

Author v0.1.0 pre-alpha CI passed six Python test and synthetic bench/simulation jobs across Windows, Linux and macOS; live Unity editor checks are separately author reported and Unreal is postponed. Checkpoints cover saved files rather than unsaved editor state; replay catches missing marks and early end but not independent System.Random instances. Human pass-rate calibration examples are synthetic, not a real player panel: compare with level-order baseline and preregister thresholds. No software, game, telemetry or model was run.

Tags: `Replay` · `Calibration` · `Playtesting`. Source reviewed: 2026-12-29. Further reading: [Pinned author source](https://github.com/RizgarOzan/playcal/tree/79378c9f24d6255bc6ed432d05ca82feef1ddb66) · [Apache-2.0 original code license](https://github.com/RizgarOzan/playcal/blob/79378c9f24d6255bc6ed432d05ca82feef1ddb66/LICENSE) · [Pinned documentation](https://github.com/RizgarOzan/playcal/blob/79378c9f24d6255bc6ed432d05ca82feef1ddb66/README.md) · [Author CI](https://github.com/RizgarOzan/playcal/actions/runs/51176994276)

**[Beckett Lite for Godot](https://github.com/beckettlab/beckett-godot-mcp)**

Pinned v1.18.0 Lite MIT source exposes 57 free tools; paid Full offers 34 additional tools, including playtest input, assertions, reach and fuzz, which are not part of this free-code claim. The exact author release CI passed; a later main CI failed and is not evidence for this version. GDScript guard does not cover C#, threads and extensions; failure to find a solution is not proof of impossibility. No paid access, installation or runtime was used.

Tags: `Godot` · `MCP` · `Editor inspection`. Source reviewed: 2026-12-29. Further reading: [Pinned author source](https://github.com/beckettlab/beckett-godot-mcp/tree/4154ec89477ea719c4a04934e0d019838b2b2d98) · [MIT original code license](https://github.com/beckettlab/beckett-godot-mcp/blob/4154ec89477ea719c4a04934e0d019838b2b2d98/LICENSE) · [Author release](https://github.com/beckettlab/beckett-godot-mcp/releases/tag/v1.18.0) · [Exact release author CI](https://github.com/beckettlab/beckett-godot-mcp/actions/runs/51923077935)

**[Godotwright](https://github.com/laaielichter/Godotwright)**

Author v0.18.1 exact CI passed eight jobs including Godot 4.3/4.4.1 runtime integration and 4.7.2/4.8 engine tests. Packaged API check ran on Node 24 but was skipped on Node 22. Earlier author Bench run 7 used 168 small 2D tests, all behavioral passes with and without the tool; 84/84 fully typed compared with 71/84 baseline is not improved correctness. Claude-only tasks, tool profiles and caching confound cost comparisons. Third-party assets, engines and dependencies retain separate rights. No package, model or native runtime was run.

Tags: `Godot` · `GDScript` · `MCP`. Source reviewed: 2026-12-29. Further reading: [Pinned author source](https://github.com/laaielichter/Godotwright/tree/3330b6831acbc40a3f644bc93317d3cc174641da) · [MIT original code license](https://github.com/laaielichter/Godotwright/blob/3330b6831acbc40a3f644bc93317d3cc174641da/LICENSE) · [Exact author CI](https://github.com/laaielichter/Godotwright/actions/runs/52086795568) · [Earlier author benchmark documentation](https://github.com/laaielichter/Godotwright/blob/3330b6831acbc40a3f644bc93317d3cc174641da/bench/RESULTS.md)

**[Godot Offstage](https://github.com/AlexeyPlatkovsky/godot-offstage)**

Author v0.2.1 targets Godot 4.8 with node inspection and rendered frames when supported. Exact author CI passes portable Python tests on Windows and Linux, not a complete native engine smoke test. Hidden windows are not sandboxes: --save-dir alone does not isolate user://, all writes must honor it, and autoload or later writes can bypass startup checks. macOS is experimental. No project, user saves, config or native runtime was touched.

Tags: `Godot` · `MCP` · `Physics tick`. Source reviewed: 2026-12-29. Further reading: [Pinned author source](https://github.com/AlexeyPlatkovsky/godot-offstage/tree/4fdd40156b2269e7e58912218058c2ba88a199b2) · [MIT original code license](https://github.com/AlexeyPlatkovsky/godot-offstage/blob/4fdd40156b2269e7e58912218058c2ba88a199b2/LICENSE) · [Author CI](https://github.com/AlexeyPlatkovsky/godot-offstage/actions/runs/51409108621) · [Pinned setup limitations](https://github.com/AlexeyPlatkovsky/godot-offstage/blob/4fdd40156b2269e7e58912218058c2ba88a199b2/docs/setup.md)

**[Playtester](https://github.com/Preponderous-Software/playtester)**

Pinned development version 0.4.1.dev0 uses Xvfb, scripted input and screenshots with optional game-specific state/event probes. Exact author CI passed profile tests, scripted demo smoke and screenshot/automation loop. The experimental screenshot decision engine is explicitly mocked and has no integrated AI model; external agent orchestration and scripted tests are not proof of autonomous play or human validation. Third-party games and system dependencies retain separate terms. No demo, image, game or software was downloaded or run.

Tags: `Parallel playtesting` · `Screenshot probes` · `QA`. Source reviewed: 2026-12-29. Further reading: [Pinned author source](https://github.com/Preponderous-Software/playtester/tree/408a4342211207346341c8ac64b82362abd8287c) · [MIT original code license](https://github.com/Preponderous-Software/playtester/blob/408a4342211207346341c8ac64b82362abd8287c/LICENSE) · [Author CI](https://github.com/Preponderous-Software/playtester/actions/runs/50260531898)

**[Gua](https://github.com/gua-project/gua)**

Author v1.5.5 integrates Godot 4.7 and Unity 6000.5+ desktop Mono, semantic locators, external .NET tests, virtual time and explicitly enabled automation profiles. Exact release CI passed package and native engine smoke jobs, but a separate same-commit remote-variant workflow failed with a cancelled macOS AI Player job. A shipping build is not equivalent to a QA or opt-in AI Player build. Local tests do not require a cloud account; optional cloud report sharing and third-party engines have separate terms. No game, service, credential or runtime was used.

Tags: `Semantic UI` · `Replay` · `Cross-engine QA`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/gua-project/gua/tree/f2800d9167b0784383bda32759ee6103a55cbec0) · [MIT original code license](https://github.com/gua-project/gua/blob/f2800d9167b0784383bda32759ee6103a55cbec0/LICENSE) · [Exact release](https://github.com/gua-project/gua/releases/tag/gua-v1.5.5) · [Author release CI](https://github.com/gua-project/gua/actions/runs/52274516380) · [Same-commit remote variant CI failure](https://github.com/gua-project/gua/actions/runs/51528065259)

**[Godot Editor MCP · hybridindie](https://github.com/hybridindie/godot-mcp)**

Author stable 2026.12.28.1 reports Godot 4.4–4.8 support, 208 tools across 29 categories, default inspection beyond core, undoable operations, dry-run and confirmation controls. Exact author CI passed five jobs including Godot 4.4 floor parse/smoke, pytest, Ruff, mypy and compatibility checks. The author's Godot 4.8 validation claim is separate from that CI floor, and permission controls are not an OS sandbox. No native project or package was installed or run.

Tags: `Godot` · `Editor` · `MCP`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/hybridindie/godot-mcp/tree/ec299074dd466f383cd500052acc5627c857f1bb) · [MIT original code license](https://github.com/hybridindie/godot-mcp/blob/ec299074dd466f383cd500052acc5627c857f1bb/LICENSE) · [Stable release](https://github.com/hybridindie/godot-mcp/releases/tag/2026.12.28.1) · [Exact author CI](https://github.com/hybridindie/godot-mcp/actions/runs/52352244531)

**[Godot MCP · satelliteoflove](https://github.com/satelliteoflove/godot-mcp)**

Author v4.4.0 describes game-clock stepping, structured game state, input simulation and separate read/write tools. Runtime scenario injection is a state-setting test hook, not ordinary-play evidence. The optional read-only flag does not establish OS isolation. Exact author CI passed build, coverage and wire-level protocol tests; release workflow passed. Those are not independently verified native engine tests or evidence of complete gameplay quality. No program, project, media or runtime was run.

Tags: `Godot` · `Live state` · `Bounded replay`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/satelliteoflove/godot-mcp/tree/590017fb75e4bdc70e9508252bb90610c97ea9af) · [MIT original code license](https://github.com/satelliteoflove/godot-mcp/blob/590017fb75e4bdc70e9508252bb90610c97ea9af/LICENSE) · [Author release](https://github.com/satelliteoflove/godot-mcp/releases/tag/godot-mcp-v4.4.0) · [Author CI](https://github.com/satelliteoflove/godot-mcp/actions/runs/52039612544) · [Author release workflow](https://github.com/satelliteoflove/godot-mcp/actions/runs/52039612578)

**[GameForge Harness](https://github.com/AlbusChen/GameForge-Harness)**

The author alpha harness uses independent build, launch, replay and delivery gates for Godot and Unity; Unreal is planned. Author Full140 GameCraft-Bench score 63.15% is a subscription-judge approximation, not the official leaderboard. Full332 GameDevBench reports 213/332 versus 184/332 with 52.8% more tokens and 33.3% more solver time, not efficiency. Build or launch gates are not full playthroughs; engine inputs, OS inputs and project-authored smoke are distinct. Strong isolation is not bundled. Exact author Python contract and packaging CI passed, not independent engine replication. No program, benchmark tasks, media or model service was run.

Tags: `Independent evaluation` · `Artifact verification` · `Game agents`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/AlbusChen/GameForge-Harness/tree/7c2e63f374621d935349edca47f7c880c8b3d6a6) · [Apache-2.0 original code license](https://github.com/AlbusChen/GameForge-Harness/blob/7c2e63f374621d935349edca47f7c880c8b3d6a6/LICENSE) · [Author evaluation index](https://github.com/AlbusChen/GameForge-Harness/blob/7c2e63f374621d935349edca47f7c880c8b3d6a6/docs/harness-evaluation-index.md) · [Exact author CI](https://github.com/AlbusChen/GameForge-Harness/actions/runs/37889350697)

**[Unity Playtest Agent · masontmorris](https://github.com/masontmorris/unity-playtest-agent)**

Author hackathon tool observes privileged state and uses ordinary input events, then tests findings with repeated reset-and-replay runs without the model. The author found one of five held-out seeded bugs and reports false findings on a clean build. Original Unity validation is Windows Editor-only, needs project source and has uncapped frame-timing artifacts; shipped builds and general autonomous QA are unproven. Exact author CI passed five jobs for Python contracts, IL scan without Unity, three.js bridge without browser/GPU and secrets scan. Root software AGPL-3.0-only; Unity bridge Apache-2.0, three.js bridge MIT or Apache-2.0. External game assets, models and services have separate terms. No program, model or game was run.

Tags: `Playtesting` · `Finding replay` · `State probes`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/masontmorris/unity-playtest-agent/tree/5e7f2e5e03c9a099545568501de6c16065e1eb4b) · [AGPL-3.0-only original code license](https://github.com/masontmorris/unity-playtest-agent/blob/5e7f2e5e03c9a099545568501de6c16065e1eb4b/LICENSE) · [Pinned component license explanation](https://github.com/masontmorris/unity-playtest-agent/blob/5e7f2e5e03c9a099545568501de6c16065e1eb4b/README.md#license) · [Exact author CI](https://github.com/masontmorris/unity-playtest-agent/actions/runs/43110212700)

**[Witness](https://github.com/Josh17400/witness)**

Author v0.7.23 exposes cooperative in-game adapters for fixed-step input, state and render snapshots, temporal assertions and replay diagnostics. Reset and scratch behavior must be correctly implemented; privileged state and explicit call hooks are not normal player input, and the system is not an OS sandbox or shipping-build proof. Eleven exact author push workflows completed successfully, including cross-platform core, Chromium and Godot headless tests; Unity shared-core C# compile floor only, explicitly never run inside Unity. Author agent examples are anecdotal; emulated browser profiles are not real mobile hardware. MIT original software, external game/media/model/dependency rights separate. No code, model, game, media or runtime was used.

Tags: `Gameplay verification` · `Deterministic replay` · `Runtime instrumentation` · `State assertions`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/Josh17400/witness/tree/ba89338f54bdc576008ab290073b6a4c9f3c1d1d) · [MIT original code license](https://github.com/Josh17400/witness/blob/ba89338f54bdc576008ab290073b6a4c9f3c1d1d/LICENSE) · [Protocol contract](https://github.com/Josh17400/witness/blob/ba89338f54bdc576008ab290073b6a4c9f3c1d1d/docs/PROTOCOL.md) · [Author playtest documentation](https://github.com/Josh17400/witness/blob/ba89338f54bdc576008ab290073b6a4c9f3c1d1d/docs/PLAYTEST.md) · [Author package manifest](https://github.com/Josh17400/witness/blob/ba89338f54bdc576008ab290073b6a4c9f3c1d1d/package.json) · [Exact author core CI](https://github.com/Josh17400/witness/actions/runs/46141948129) · [Exact author JavaScript CI](https://github.com/Josh17400/witness/actions/runs/46141948102) · [Exact author Godot CI](https://github.com/Josh17400/witness/actions/runs/46141948138) · [Exact author C# CI](https://github.com/Josh17400/witness/actions/runs/46141948053)

**[Blueprint Bin](https://github.com/portons/blueprintbin)**

The author organizes game-engine techniques into goals, implementations and coordinated packs, with pinned upstream citations, mechanism descriptions, validation plans and agent MCP/CLI queries. The documentation explicitly says the pipeline uses model-written and model-audited guides without human review; source citation checks do not prove guide completeness or correctness of a game implementation. Exact author CI passed npm tests (offline using fake GitHub and scripted model), build and deployment, not real downstream gameplay or implementation tests. Original code is MIT; Blueprint Bin writing and illustrations under content/ are CC BY 4.0, separate upstream projects retain their own licenses. No guides were executed, upstream code or media reproduced, or remote MCP used.

Tags: `Game engineering` · `Source provenance` · `Implementation comparison` · `MCP`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/portons/blueprintbin/tree/09356f3486cb1f120d1d42f5efbc9b27bd3542a7) · [Pinned author documentation](https://github.com/portons/blueprintbin/blob/09356f3486cb1f120d1d42f5efbc9b27bd3542a7/README.md) · [Original software license](https://github.com/portons/blueprintbin/blob/09356f3486cb1f120d1d42f5efbc9b27bd3542a7/LICENSE) · [Blueprint Bin own content CC BY 4.0](https://github.com/portons/blueprintbin/blob/09356f3486cb1f120d1d42f5efbc9b27bd3542a7/CONTENT-LICENSE.md) · [Exact author CI](https://github.com/portons/blueprintbin/actions/runs/52756824843)

**[Ledge](https://github.com/mikamika06/ledge)**

MIT Rust project contains no Godot engine code. Author DESIGN.md distinguishes its integer fixed-step solver physics from imported Godot CharacterBody2D behavior, measures template jump height against Godot 4.8 and reports input replay of a small four-coin Sky Climb fixture. Missing features such as acceleration, slopes, floor snapping and per-tile collision rotation limit fidelity; search caps return unknown and cannot prove arbitrary games unplayable. Exact CI success includes Windows/Linux golden, rendering, CLI/MCP/import smoke and macOS tests and WASM build; not independently ran solver, game or engine or accessed media. No claimed general benchmark or human play equivalence.

Tags: `2D platformer` · `Reachability` · `Replay` · `MCP`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/mikamika06/ledge/tree/581865ad69faa8e51786c5ffcad7334cc2b1901a) · [Original MIT software license](https://github.com/mikamika06/ledge/blob/581865ad69faa8e51786c5ffcad7334cc2b1901a/LICENSE) · [Ledge verification design and engine fixture](https://github.com/mikamika06/ledge/blob/581865ad69faa8e51786c5ffcad7334cc2b1901a/DESIGN.md) · [Exact author CI](https://github.com/mikamika06/ledge/actions/runs/52498750901)

**[Clockwork](https://github.com/tope-olajide/clockwork)**

Author documentation separates engine simulator preflight from browser play evidence. Kane CLI uses an immutable snapshot and approved phases, revision, seed and plan fingerprint; gameplay verdicts require matching observations and delivered input frames within a budget. Registered scenarios initialized before frame zero are test fixtures rather than ordinary initial play. Author reports one successful engine end-to-end replay and approved phase checks, but raw local evidence is not tracked and saved-test replay speedup is not measured. Original code MIT; optional Kane CLI and account/API access have separate requirements. No official release found and no CI, installation or execution independently verified.

Tags: `Playtesting` · `Replay evidence` · `Game editor`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/tope-olajide/clockwork/tree/5781dd6bed15dcb922d59007c882de5ad879a11a) · [Pinned author LICENSE](https://github.com/tope-olajide/clockwork/blob/5781dd6bed15dcb922d59007c882de5ad879a11a/LICENSE) · [Pinned author docs/ai-play.md](https://github.com/tope-olajide/clockwork/blob/5781dd6bed15dcb922d59007c882de5ad879a11a/docs/ai-play.md) · [Pinned author docs/game-test-profiles.md](https://github.com/tope-olajide/clockwork/blob/5781dd6bed15dcb922d59007c882de5ad879a11a/docs/game-test-profiles.md) · [Pinned author docs/kane-proof.md](https://github.com/tope-olajide/clockwork/blob/5781dd6bed15dcb922d59007c882de5ad879a11a/docs/kane-proof.md)

**[OhMyGame](https://github.com/PythonOtakus/OhMyGame)**

Pinned author runtime documentation distinguishes editor MCP from game-use interaction in a named preview. Optional test-only serializable state, reset, seed and step capabilities must not replace ordinary gameplay. Blank-frame detection is a heuristic, not a semantic success test. Author notes that agent working-directory restriction is not an operating-system sandbox and enabled tools may run without an app approval prompt. Apache-2.0 original software; external model services, telemetry and third-party assets have independent terms. The pinned beta merge is not proof of a downloadable or tested release. No editor, account, model or test run.

Tags: `Game editor` · `Agent runtime` · `Playtest protocol`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/PythonOtakus/OhMyGame/tree/c30bfabda86c27084128deca5bc4bd0d4e9983eb) · [Pinned author LICENSE](https://github.com/PythonOtakus/OhMyGame/blob/c30bfabda86c27084128deca5bc4bd0d4e9983eb/LICENSE) · [Pinned author docs/runtime.md](https://github.com/PythonOtakus/OhMyGame/blob/c30bfabda86c27084128deca5bc4bd0d4e9983eb/docs/runtime.md)

**[AI Test Harness · LlamaBrain](https://github.com/LlamaBrain/ai-test-harness)**

Author README describes correlated MCP commands and results, predicate waits, a game host adaptation contract and development lifecycle traces. The developer console is a hard peer dependency; a standalone build is not established. An optional remote console is disabled by default and is not part of this source-only review. Original software MIT (Michael Tiller, 2026); v0.3.0 is an author-described version, not a verified release package. No independent CI or runtime, network connection, console activation or game execution.

Tags: `Unity` · `QA` · `State observation`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/LlamaBrain/ai-test-harness/tree/cce27986869ebb88611aa8d50415b52f0a160f7e) · [Pinned author LICENSE.md](https://github.com/LlamaBrain/ai-test-harness/blob/cce27986869ebb88611aa8d50415b52f0a160f7e/LICENSE.md) · [Pinned author README.md](https://github.com/LlamaBrain/ai-test-harness/blob/cce27986869ebb88611aa8d50415b52f0a160f7e/README.md)

**[Godot AI Game Workflow](https://github.com/monstermic/godot-ai-game-workflow)**

Author v1.4 supports offline top-down 2D GDScript games, deterministic work scheduling and structured requirement, asset, evidence and approval IDs. Human-gated and explicitly opted-in AI staging modes separate creative decisions from implementation. The author describes exact PR-head, scope and independent-review checks and release-artifact validation; these are workflow contracts, not proof that the game is fun or authorization for external actions. Exact author push CI workflow summary succeeded; job-level coverage and independent runs are not established. Apache-2.0 workflow software; CC0-1.0 generated game skeleton per NOTICE, separate generated game and third-party terms. No code, game, repository action, service or media run or acquired.

Tags: `Godot` · `Production workflow` · `Evidence` · `Release integrity`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/monstermic/godot-ai-game-workflow/tree/4d5908b8ec31d3cc0b3da85433dbe95b08cf02f3) · [Pinned original software license](https://github.com/monstermic/godot-ai-game-workflow/blob/4d5908b8ec31d3cc0b3da85433dbe95b08cf02f3/LICENSE) · [Pinned author documentation](https://github.com/monstermic/godot-ai-game-workflow/blob/4d5908b8ec31d3cc0b3da85433dbe95b08cf02f3/README.md) · [Original attribution and skeleton license](https://github.com/monstermic/godot-ai-game-workflow/blob/4d5908b8ec31d3cc0b3da85433dbe95b08cf02f3/NOTICE) · [Exact author CI workflow summary](https://github.com/monstermic/godot-ai-game-workflow/actions/runs/29438939463)

**[GameDirector · Sttrevens](https://github.com/Sttrevens/GameDirector)**

Author v0.1.0 uses game-supplied characters, clips and locations with structured JSON timelines. The documented engine contract 1.2 uses frozen golden versions and declared adapter capabilities, rejecting unsupported motions rather than silently substituting defaults. Unity, Godot and Three.js adapters are described; Unreal is planned. Author release metadata confirms native artifacts for Apple silicon, Intel Mac, Windows and Linux but author reports primary testing on Apple silicon only, other platforms less tested. Exact author Verify director product workflow summary succeeded, not independent runtime or cross-engine pixel parity. Original MIT software and separate third-party terms; no executable, media, audio, engine or render run.

Tags: `Cutscenes` · `Engine contract` · `Timeline` · `Deterministic direction`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/Sttrevens/GameDirector/tree/5b1b3ddaa5f7edc857454c54ae5170e40a19ed89) · [Pinned original software license](https://github.com/Sttrevens/GameDirector/blob/5b1b3ddaa5f7edc857454c54ae5170e40a19ed89/LICENSE) · [Pinned author documentation](https://github.com/Sttrevens/GameDirector/blob/5b1b3ddaa5f7edc857454c54ae5170e40a19ed89/README.md) · [Versioned engine contract](https://github.com/Sttrevens/GameDirector/blob/5b1b3ddaa5f7edc857454c54ae5170e40a19ed89/docs/contract/README.md) · [Exact author Verify director product workflow summary](https://github.com/Sttrevens/GameDirector/actions/runs/38544224866) · [Official release metadata only](https://github.com/Sttrevens/GameDirector/releases/tag/v0.1.0)

**[Testy · Godot Interactive Testing](https://github.com/hpi-swa-lab/godot-interactive-testing)**

Pinned add-on manifest declares v1.0; author documents Godot 4.5 checks against two named projects. The author explicitly reports possible keyboard interference, missed consumed input events, unreliable lambda and asynchronous timer restoration, and unsupported initial-scene structural changes. No matching push CI workflow runs were located. This is a game-test authoring tool, not a general proof of deterministic gameplay or independently verified replay. Original MIT software; sample projects and dependencies carry separate rights. No recordings or state snapshots collected or executed.

Tags: `Godot` · `Gameplay replay` · `State snapshots` · `Integration testing`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/hpi-swa-lab/godot-interactive-testing/tree/2625b2b81a736d5e1ed82082873c9bbcdcbd29f5) · [Pinned original software license](https://github.com/hpi-swa-lab/godot-interactive-testing/blob/2625b2b81a736d5e1ed82082873c9bbcdcbd29f5/LICENSE) · [Pinned author documentation](https://github.com/hpi-swa-lab/godot-interactive-testing/blob/2625b2b81a736d5e1ed82082873c9bbcdcbd29f5/README.md) · [Pinned plugin version and author](https://github.com/hpi-swa-lab/godot-interactive-testing/blob/2625b2b81a736d5e1ed82082873c9bbcdcbd29f5/testy/plugin.cfg)

**[GValidator · Unity](https://github.com/Guillemsc/UnityValidator)**

Pinned project editor version 6000.3.23f1, revision 09d2ecc7fb28; other Unity versions not verified by author. Author describes serialized project validation settings, custom checks and JUnit-style reports without entering Play Mode. Exact author Unity EditMode workflow summaries 39055559265 and 39055535791 succeeded. These check editor behavior rather than runtime gameplay, scene rendering or all project configurations. MIT original software; Unity and third-party content separate. No Editor, batch check, installed package or game executed.

Tags: `Unity` · `Scene validation` · `Editor tests` · `Asset QA`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/Guillemsc/UnityValidator/tree/127308de3632793d5355eb9044c98f566f916e27) · [Pinned original software license](https://github.com/Guillemsc/UnityValidator/blob/127308de3632793d5355eb9044c98f566f916e27/LICENSE) · [Pinned author documentation](https://github.com/Guillemsc/UnityValidator/blob/127308de3632793d5355eb9044c98f566f916e27/README.md) · [Pinned Unity version](https://github.com/Guillemsc/UnityValidator/blob/127308de3632793d5355eb9044c98f566f916e27/UnityProject/ProjectSettings/ProjectVersion.txt) · [Exact author Unity EditMode tests workflow summary](https://github.com/Guillemsc/UnityValidator/actions/runs/39055559265) · [Exact author Unity EditMode tests workflow summary](https://github.com/Guillemsc/UnityValidator/actions/runs/39055535791)

**[Asset Auditor · Unreal Engine](https://github.com/DivyanshuKumarSharma/AssetAuditor)**

Pinned editor-only add-on manifest version 1.0; author describes Unreal Engine 5.6, Data Validation, rule scanning, optional fixes and a CI commandlet. Four documented automation tests cover naming, CSV handling, a deliberately defective fixture and texture fixes; 17 expected fixture issues are not independently run or ordinary gameplay evidence. No matching push CI workflow run located. MIT covers original source, scripts and documentation; Unreal Engine EULA and copied engine-provided Crate.uasset mesh are explicitly excluded. No executable, editor, fixture asset or commandlet run or acquisition.

Tags: `Unreal Engine` · `Asset QA` · `Content validation` · `Editor automation`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/DivyanshuKumarSharma/AssetAuditor/tree/0c01af7237f51b607eb0c656ba7bcb88e1ad0638) · [Pinned original software license](https://github.com/DivyanshuKumarSharma/AssetAuditor/blob/0c01af7237f51b607eb0c656ba7bcb88e1ad0638/LICENSE) · [Pinned author documentation](https://github.com/DivyanshuKumarSharma/AssetAuditor/blob/0c01af7237f51b607eb0c656ba7bcb88e1ad0638/README.md) · [Pinned editor add-on manifest](https://github.com/DivyanshuKumarSharma/AssetAuditor/blob/0c01af7237f51b607eb0c656ba7bcb88e1ad0638/Plugins/AssetAuditor/AssetAuditor.uplugin)

**[UniForge](https://github.com/neptaco/UniForge)**

Pinned Go module declares Go 1.25.0; author documents Unity scene and asset editing with the editor connected, batch compile/test when closed, and missing/orphan metadata and duplicate GUID inspection. Exact author CI workflow summary 45345715220 succeeded, but its name alone does not establish actual Unity editor or Play Mode test execution. Original MIT source, Unity Editor, Hub, packages and other dependencies separate. Author-described license-management functionality not accessed; no installer, account, editor, test or file change performed.

Tags: `Unity` · `CLI` · `Editor integration` · `Test orchestration`. Source reviewed: 2026-12-30. Further reading: [Pinned author source](https://github.com/neptaco/UniForge/tree/976f23e74800c43a267045002eaa37fc7212d07b) · [Pinned original software license](https://github.com/neptaco/UniForge/blob/976f23e74800c43a267045002eaa37fc7212d07b/LICENSE) · [Pinned author documentation](https://github.com/neptaco/UniForge/blob/976f23e74800c43a267045002eaa37fc7212d07b/README.md) · [Pinned Go module declaration](https://github.com/neptaco/UniForge/blob/976f23e74800c43a267045002eaa37fc7212d07b/go.mod) · [Exact author CI workflow summary](https://github.com/neptaco/UniForge/actions/runs/45345715220)

**[Lienzo UI](https://github.com/deritu-kutsut/lienzo-ui)**

Pinned Rust package 1.12.0, edition 2024, includes a substantive application and export documentation. The author describes checks for Unity 6 6000.3 / URP and Godot 4.7.2; the Unreal Engine 5.8 plugin requires its own compilation and UEFN support is experimental and uncompiled. Exact push workflow lookup returned zero runs, not independent execution. Original MIT software; user-provided art and optional commercial assets retain separate rights. Optional community, accounts, updates, exports that modify projects, and assets were not accessed or executed.

Tags: `Game UI` · `UI editor` · `Export` · `Unity` · `Godot`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/deritu-kutsut/lienzo-ui/tree/599e54228181985158d4746d5a752507ca8e48f1) · [Pinned software license](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/LICENSE) · [Pinned README.md](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/README.md) · [Pinned Cargo.toml](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/Cargo.toml) · [Pinned src/main.rs](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/src/main.rs) · [Pinned docs/GODOT.md](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/docs/GODOT.md) · [Pinned docs/MCP.md](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/docs/MCP.md)

**[Estragon](https://github.com/papercraftgames/Estragon)**

Pinned development package @papercraftgames/estragon (no numeric release claimed). Native addon acceptance 49149889533 overall succeeded, but completed substantive checks were tooling and a tiny Godot 4.7 native sanity test without editor or graphics. Godot 4.0.4 binary/cache/authentication and sanity steps were skipped; full certification jobs also skipped. Author historical Linux evidence is separate, not proof of both versions at this revision, other platforms or standalone export. Author documents bounded input, accessibility and reactive behavior, including cases requiring restart. Software MIT, host dependencies and content separate. Original resistdesign/Estragon alias is the same project. No project, addon, graphics, editor or export independently executed.

Tags: `Godot` · `UI layout` · `Reactive UI` · `Native addon`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/papercraftgames/Estragon/tree/b2fae626b809f50cb52abb8b6b8adf191bb086c7) · [Pinned software license](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/LICENSE) · [Pinned README.md](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/README.md) · [Pinned docs/TESTING.md](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/docs/TESTING.md) · [Pinned docs/WORK_STATUS.md](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/docs/WORK_STATUS.md) · [Pinned packages/estragon/package.json](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/packages/estragon/package.json) · [Exact author Native addon acceptance workflow](https://github.com/papercraftgames/Estragon/actions/runs/49149889533) · [Exact author Website workflow](https://github.com/papercraftgames/Estragon/actions/runs/49149889478)

**[cc-gd-lsp](https://github.com/bognari/cc-gd-lsp)**

Pinned software includes a resource-language-server entry point and substantive server implementation. Original MIT names Stephan Mielke and explicitly credits portions of the GDScript bridge derived from MasuRii/opencode-godot-lsp. The separate text-resource server validates project context and links but does not promise static property type or class validation, binary resources or full instantiation correctness. Author documentation distinguishes optional engine-backed deep checks that may execute project tool scripts; these were not used. Author environment states Godot 4.6.3.stable.mono on macOS, not a broad platform test. Exact push workflow lookup returned zero runs; no independent execution, process launch, account, network service or project modification.

Tags: `Godot` · `Language server` · `Static scene validation` · `Agent tooling`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/bognari/cc-gd-lsp/tree/4af4fe63cb6e13149d89a0f0ec6949a176574cd1) · [Pinned software license](https://github.com/bognari/cc-gd-lsp/blob/4af4fe63cb6e13149d89a0f0ec6949a176574cd1/LICENSE) · [Pinned author documentation](https://github.com/bognari/cc-gd-lsp/blob/4af4fe63cb6e13149d89a0f0ec6949a176574cd1/README.md) · [Pinned bin/godot-resource-lsp.js](https://github.com/bognari/cc-gd-lsp/blob/4af4fe63cb6e13149d89a0f0ec6949a176574cd1/bin/godot-resource-lsp.js) · [Pinned src/resource-lsp/server.js](https://github.com/bognari/cc-gd-lsp/blob/4af4fe63cb6e13149d89a0f0ec6949a176574cd1/src/resource-lsp/server.js)

**[ForgeAgent](https://github.com/dannroda/forge-agent)**

Pinned plugin 0.8.13 (author field DTO); actual plugin source and progress documentation reviewed. Author reports Godot 4.7.2, 4.8 stable and .NET 4.7.2; historical progress documents beta builds and narrower checks, with continued feature review. Native extension testing is Linux only; Windows/macOS hand verification and some Antigravity details remain open; other ACP agents not verified. Exact push workflow lookup returned zero runs. AnvilMcp is a separate repository/dependency with separate terms. MIT original code. No agent, editor, project mutation, native extension, external account, shell action, game or media executed or acquired.

Tags: `Godot` · `ACP` · `Editor QA` · `Playtest evidence`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/dannroda/forge-agent/tree/82cddbf3c960a6aa6aa988e0efa4009b492e34e2) · [Pinned software license](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/LICENSE) · [Pinned README.md](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/README.md) · [Pinned addons/forge_agent/plugin.cfg](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/addons/forge_agent/plugin.cfg) · [Pinned addons/forge_agent/plugin.gd](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/addons/forge_agent/plugin.gd) · [Pinned docs/progress.md](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/docs/progress.md)

**[Funplay](https://github.com/FunplayAI/Funplay)**

Pinned private Electron package 0.4.0; concrete engine-adapter contract source reviewed. Author describes real adapter paths for Unity, Cocos Creator 3, Cocos4 CLI and Godot, a generic Web project inspector, and an Unreal contract stub returning unsupported responses. Author runtime tests and deterministic E2E fixtures are not normal engine playtests. Exact push workflow lookup returned zero runs. Original MIT, third-party bridges, host engines, models, services and generated assets have separate terms. No account, credentials, native application, project edits, shell, game or audio/media/model generation executed or acquired.

Tags: `Game development` · `Agent workbench` · `Engine adapters` · `Runtime diagnostics`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/FunplayAI/Funplay/tree/ff3e9811ec8459ea66d0990906748196840ee979) · [Pinned software license](https://github.com/FunplayAI/Funplay/blob/ff3e9811ec8459ea66d0990906748196840ee979/LICENSE) · [Pinned README.md](https://github.com/FunplayAI/Funplay/blob/ff3e9811ec8459ea66d0990906748196840ee979/README.md) · [Pinned package.json](https://github.com/FunplayAI/Funplay/blob/ff3e9811ec8459ea66d0990906748196840ee979/package.json) · [Pinned electron/main/agent-platform/engine-adapters.ts](https://github.com/FunplayAI/Funplay/blob/ff3e9811ec8459ea66d0990906748196840ee979/electron/main/agent-platform/engine-adapters.ts)

**[godot-replay](https://github.com/kirillito/godot-replay)**

Pinned source contains a headless replay tool and example test project. Author describes Godot 4 debug/development only; raw mouse positions and key/joypad events are not recorded, text only through explicit submission, held real input can mix with replay, no network, release-build or cross-version support, and cross-machine determinism unmeasured. Exact push CI lookup returned zero runs. Example synthetic regression and separate gdUnit4 dependency are not independent gameplay confirmation. Original MIT code; replay snapshots, notes, screenshots and logs require their own permission and data handling. No real or example bundles, logs, screenshots, personal information, game, process, external service or code executed/acquired.

Tags: `Godot` · `Deterministic replay` · `Regression testing`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/kirillito/godot-replay/tree/e96c4519ea9cd5899b2b582f33fff75ee012e29a) · [Pinned software license](https://github.com/kirillito/godot-replay/blob/e96c4519ea9cd5899b2b582f33fff75ee012e29a/LICENSE) · [Pinned README.md](https://github.com/kirillito/godot-replay/blob/e96c4519ea9cd5899b2b582f33fff75ee012e29a/README.md) · [Pinned addons/godot_replay/tools/replay.py](https://github.com/kirillito/godot-replay/blob/e96c4519ea9cd5899b2b582f33fff75ee012e29a/addons/godot_replay/tools/replay.py)

**[Godot Asset Witness](https://github.com/Amazon-Dev12345/godot-asset-witness)**

Pinned Python 3.11+ parser and author demo documentation are substantive. The tool matches verbose resource-load lines across supplied logs; a load attempt may fail and cache reuse may lack another log line, so absence is not proof the asset never loaded, and presence is not load success or comprehensive runtime coverage. Exact push CI lookup returned zero runs; example excerpts and tests are author-described only. Original MIT code; project logs and assets require separate rights. No game or logs, files, audio, reports, personal information, or scripts executed/acquired.

Tags: `Godot` · `Asset coverage` · `Verbose log analysis`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Amazon-Dev12345/godot-asset-witness/tree/ebf3cae425d08946e56d4ea0977f995e067a58fa) · [Pinned software license](https://github.com/Amazon-Dev12345/godot-asset-witness/blob/ebf3cae425d08946e56d4ea0977f995e067a58fa/LICENSE) · [Pinned README.md](https://github.com/Amazon-Dev12345/godot-asset-witness/blob/ebf3cae425d08946e56d4ea0977f995e067a58fa/README.md) · [Pinned witness.py](https://github.com/Amazon-Dev12345/godot-asset-witness/blob/ebf3cae425d08946e56d4ea0977f995e067a58fa/witness.py)

**[Buildalon unity-test-summary](https://github.com/buildalon/unity-test-summary)**

Pinned package 2.0.0 and action definition. Exact author validate CI 50584094198 succeeded; the returned first-page job metadata includes Node tests on Windows/Linux and Unity 6000.0, 6000.3, 6000.7, and 7000.0 beta matrix validation/test jobs for desktop, Android, iOS and WebGL targets. This is bounded author CI metadata, not exhaustive job-page or actual device gameplay verification. Some OS-specific setup/license steps are conditionally skipped. Reports can write checks and optionally PR comments only with separate authorized permissions; no credentials, artifacts, private logs, PR or workflow writes performed. MIT original code; Unity, host dependencies and test projects have independent rights. No engines, device, audio or test executions acquired or performed.

Tags: `Unity` · `CI reporting` · `Test result summaries`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/buildalon/unity-test-summary/tree/f257346f1589a629f8606749b15077884ce54c4b) · [Pinned software license](https://github.com/buildalon/unity-test-summary/blob/f257346f1589a629f8606749b15077884ce54c4b/LICENSE) · [Pinned README.md](https://github.com/buildalon/unity-test-summary/blob/f257346f1589a629f8606749b15077884ce54c4b/README.md) · [Pinned package.json](https://github.com/buildalon/unity-test-summary/blob/f257346f1589a629f8606749b15077884ce54c4b/package.json) · [Pinned action.yml](https://github.com/buildalon/unity-test-summary/blob/f257346f1589a629f8606749b15077884ce54c4b/action.yml) · [Exact author validate workflow](https://github.com/buildalon/unity-test-summary/actions/runs/50584094198)

**[playtest-lab](https://github.com/miandbits/playtest-lab)**

Pinned Node package 0.3.1 (Node 20+); real adapter contract and bot runner reviewed. Exact author CI 37235463282 passed four Linux/Windows, Node 20/22 unit/CLI smoke jobs. Author supports web/Unity/Godot adapters with integration; no-integration mode, Unreal/Android and human calibration remain roadmap, not guaranteed availability. Author notes personas can overstate spatial difficulty, miss visual cues, claim unrecorded actions and cannot hear audio; paid persona sessions are not human experience or independent verified gameplay. Original MIT, host games and third-party models separate. No persona/API, private traces/telemetry, browser, native game, accounts, credentials, audio or media executed/acquired.

Tags: `Deterministic playtest` · `Adapter contracts` · `AI persona evaluation`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/miandbits/playtest-lab/tree/748837bde3ee62e9135390a1bf3e811de49f9b16) · [Pinned software license](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/LICENSE) · [Pinned README.md](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/README.md) · [Pinned package.json](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/package.json) · [Pinned lab/bots.js](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/lab/bots.js) · [Pinned CONTRACT.md](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/CONTRACT.md) · [Exact author ci workflow](https://github.com/miandbits/playtest-lab/actions/runs/37235463282)

**[PCGODOT](https://github.com/Framedworld/GF-PCGODOT)**

Pinned plugin 2.1.0. This is one substantial representative of the Godot Flow derivative family, not an independently invented core editor: Framedworld expanded Juan Abadia and contributors' Apache 2.0 code, preserves original attribution, and describes native acceleration code and bitmap additions as original. Supports graph-based 3D scene content (author lists 167 nodes), optional CPU-side native library and GDScript fallback. No 2D graph, whole-graph GPU execution or persistent World Partition equivalent; manual viewport, mouse and undo checks not established by headless tests. Exact author CI 52358925185 shows 13 successful jobs: headless Godot 4.6/4.7 and GdUnit4, fallback, Windows golden, native platform build matrix and packaging; selected artifact or multilib steps skipped. Only Linux native runtime suites and Windows headless baselines, not real device/platform/rendering parity. Pinned Apache 2.0 LICENSE and NOTICE credit Godot Flow, Godot Engine contributors' MIT godot-cpp and Kay Lousberg's CC0 dungeon assets separately. No native packages, repo asset, editor, game or media acquired/executed.

Tags: `Godot` · `Procedural scene authoring` · `Graph regression`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Framedworld/GF-PCGODOT/tree/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f) · [Pinned software license](https://github.com/Framedworld/GF-PCGODOT/blob/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f/LICENSE) · [Pinned author readme](https://github.com/Framedworld/GF-PCGODOT/blob/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f/README.md) · [Pinned package/version or implementation documentation](https://github.com/Framedworld/GF-PCGODOT/blob/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f/demo/addons/pcgodot/plugin.cfg) · [Pinned NOTICE and upstream credits](https://github.com/Framedworld/GF-PCGODOT/blob/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f/NOTICE) · [Exact author CI result (not independently run)](https://github.com/Framedworld/GF-PCGODOT/actions/runs/52358925185)

**[unide](https://github.com/uisawara/unide)**

Pinned package 0.2.0 declares Unity 2020.1. The author targets testing in the Unity Editor/Test Runner and maintainable uGUI tests, not shipped binaries, device fragmentation or production readiness. UniTask is a separate dependency. Exact push CI lookup returned zero runs; author examples and displayed coverage badge are not independent execution or platform evidence. Root MIT source only; screenshots from user games require separate authorization. No package installation, user project, screenshot or code executed/acquired.

Tags: `Unity` · `uGUI tests` · `Regression`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/uisawara/unide/tree/33b6f1ed156151a135d13647cbdfada8f4f76e84) · [Pinned software license](https://github.com/uisawara/unide/blob/33b6f1ed156151a135d13647cbdfada8f4f76e84/LICENSE) · [Pinned author readme](https://github.com/uisawara/unide/blob/33b6f1ed156151a135d13647cbdfada8f4f76e84/README.md) · [Pinned package/version or implementation documentation](https://github.com/uisawara/unide/blob/33b6f1ed156151a135d13647cbdfada8f4f76e84/Assets/Package/unide/package.json)

**[Phantom Camera](https://github.com/ramokz/phantom-camera)**

Pinned plugin.cfg identifies version 0.12.1.1 and Marcus Skov; README declares Godot 4.4+ and inspiration from Cinemachine, not affiliation or implementation equivalence. Author documents follow/look-at modes, priority transitions, tween settings and editor viewfinder; some modes are dimension-specific. Exact push CI lookup returned zero runs; no rendered example, user project, camera behavior, compatibility or runtime was independently tested. MIT source only; third-party footage, project assets and brands remain separately licensed. Virtual game cameras only, no physical cameras or surveillance/real-world control.

Tags: `Godot` · `Virtual camera` · `Scene presentation`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/ramokz/phantom-camera/tree/83f3b1a780460bb484e0732dfede9a1f9f6f1e9f) · [Pinned software license](https://github.com/ramokz/phantom-camera/blob/83f3b1a780460bb484e0732dfede9a1f9f6f1e9f/LICENSE) · [Pinned author readme](https://github.com/ramokz/phantom-camera/blob/83f3b1a780460bb484e0732dfede9a1f9f6f1e9f/README.md) · [Pinned package/version or implementation documentation](https://github.com/ramokz/phantom-camera/blob/83f3b1a780460bb484e0732dfede9a1f9f6f1e9f/addons/phantom_camera/plugin.cfg)

**[Intertext](https://github.com/nederik/Intertext)**

Pinned package 0.1.0; Godot 4.4+ on Windows and Linux (Ubuntu 22.04+), editor Asset Store route 4.7+. Rust story rules in WebAssembly support the React/PixiJS editor and the author tests matching GDScript and C# dialogue semantics. Exact author push CI 47489029059 passed Rust core/conformance/export/layout, interface build, C# conformance and headless Godot GDScript conformance/demo; 47490559551 passed Linux/Windows packaging and publish (artifact-upload step skipped). No independent desktop interaction or game testing. Author warns Windows app unsigned. The addon may fetch a release, a repository-backed story save commits and pushes, and MCP can edit a project; none of these actions was performed. MIT source; third-party dependencies/assets independent.

Tags: `Godot` · `Narrative graph` · `Conformance testing`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/nederik/Intertext/tree/0a58fb69ed6c4f8d2aca5f4ec242209bb5d23955) · [Pinned MIT software license](https://github.com/nederik/Intertext/blob/0a58fb69ed6c4f8d2aca5f4ec242209bb5d23955/LICENSE) · [Pinned author documentation](https://github.com/nederik/Intertext/blob/0a58fb69ed6c4f8d2aca5f4ec242209bb5d23955/README.md) · [Pinned project/package configuration](https://github.com/nederik/Intertext/blob/0a58fb69ed6c4f8d2aca5f4ec242209bb5d23955/package.json) · [Exact author CI Release (not independently run)](https://github.com/nederik/Intertext/actions/runs/47490559551) · [Exact author CI Tests (not independently run)](https://github.com/nederik/Intertext/actions/runs/47489029059)

**[Synthos Frame Debugger Exporter](https://github.com/GRIMREAPER35487/SynFrameDebugger)**

Pinned package 1.0.2 declares Unity 2022.3; reads internal Frame Debugger structures for draw-call events, shader properties, target bindings and batch breaks. Reflection interface may be sensitive to Unity versions. Exact author CI 46330682103 completed release ZIP/package and VPM listing rebuild only; no Unity editor render or draw-call test in those steps. Creator Companion/ALCOM are optional distribution contexts, not verified host runtime or online sessions. MIT package source, Unity/VRChat and exported project data rights separate. No project or frame records acquired, no package, account, media or editor executed.

Tags: `Unity` · `Rendering diagnostics` · `Frame debugger`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/GRIMREAPER35487/SynFrameDebugger/tree/207fb43a7a522a9cd183c5ae0c2b5bcff41fb13f) · [Pinned MIT software license](https://github.com/GRIMREAPER35487/SynFrameDebugger/blob/207fb43a7a522a9cd183c5ae0c2b5bcff41fb13f/LICENSE) · [Pinned author documentation](https://github.com/GRIMREAPER35487/SynFrameDebugger/blob/207fb43a7a522a9cd183c5ae0c2b5bcff41fb13f/README.md) · [Pinned project/package configuration](https://github.com/GRIMREAPER35487/SynFrameDebugger/blob/207fb43a7a522a9cd183c5ae0c2b5bcff41fb13f/package.json) · [Exact author CI Release Package (not independently run)](https://github.com/GRIMREAPER35487/SynFrameDebugger/actions/runs/46330682103)

**[Unity Asset Validation Tests](https://github.com/miltoncandelero/UnityAssetValidationTests)**

Pinned repository describes scene/prefab/ScriptableObject checks, deleted Addressable references (experimental and only with the optional package), required fields, missing components and orphan prefab bases. Purpose is static editor asset QA rather than Player mode testing; author includes examples with deliberate failure conditions, not ordinary gameplay. Required attribute can come from separate tools or own attribute; optional commercial Odin Inspector and Unity/Addressables rights independent. No exact push CI runs returned; source reviewed only, not installed or run on a project. Author documentation is a practical starter, not a completeness or engine-version guarantee. MIT repository code; third-party terms remain separate.

Tags: `Unity` · `Editor tests` · `Broken references`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/miltoncandelero/UnityAssetValidationTests/tree/8655586303946ff796f6c43338e5a44109abe627) · [Pinned MIT software license](https://github.com/miltoncandelero/UnityAssetValidationTests/blob/8655586303946ff796f6c43338e5a44109abe627/LICENSE) · [Pinned author documentation](https://github.com/miltoncandelero/UnityAssetValidationTests/blob/8655586303946ff796f6c43338e5a44109abe627/README.md)

**[ProtoLevel](https://github.com/fionov-a-v/ProtoLevel)**

Pinned Unity importer 0.5.0 declares 2021.3; author describes Godot 4.3+ import, world.json schema, GLB export, editable map sketches and non-destructive reimport. Exact author push CI 52717334285 passed five jobs: .NET Unity reimport planner (not Unity editor), schema/PWA/translation, Chromium with a stub-renderer 3D branch (not WebGL rendering), Node unit/MCP and Khronos glTF validation, Godot 4.3 headless import/collision/save/reload fixture. Author explicitly marks AI dialogue scripted in demo; neither video nor in-editor render independently observed. MIT source, vendored Three.js r170 MIT independently credited. No real scene projects, external MCP actions, native or media obtained or executed.

Tags: `World authoring` · `Godot` · `Unity` · `glTF`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/fionov-a-v/ProtoLevel/tree/72b129ba2073553b5be6ce0303b073e45b6b1fef) · [Pinned MIT software license](https://github.com/fionov-a-v/ProtoLevel/blob/72b129ba2073553b5be6ce0303b073e45b6b1fef/LICENSE) · [Pinned author documentation](https://github.com/fionov-a-v/ProtoLevel/blob/72b129ba2073553b5be6ce0303b073e45b6b1fef/README.md) · [Pinned project/package configuration](https://github.com/fionov-a-v/ProtoLevel/blob/72b129ba2073553b5be6ce0303b073e45b6b1fef/unity/com.protolevel.importer/package.json) · [Exact author CI CI (not independently run)](https://github.com/fionov-a-v/ProtoLevel/actions/runs/52717334285)

**[Unity Visual Debugging Utilities](https://github.com/d-davison/Unity-Visual-Debugging-Utilities)**

Pinned package 1.0.1 declares Unity 6000.3; author describes development with 6000.3.12f1. Provides on-screen messages and scene-space shape/text overlays, analogous to familiar Unreal diagnostic displays but an independent Unity implementation. Automatic singleton initialization persists across scenes and shapes can appear over occluded objects; these are debug overlays, not game visuals or proof of ordinary gameplay. CI exact push returned zero runs. MIT source license governs; even though README describes relaxed attribution, retain formal copyright notice, third-party host and art terms separate. No real infrastructure or runtime control, project data, media, or Unity execution.

Tags: `Unity` · `Visual debugging` · `Diagnostic overlays`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/d-davison/Unity-Visual-Debugging-Utilities/tree/ed72563b6798523a4bfcfba50bbcc8646e0580ff) · [Pinned MIT software license](https://github.com/d-davison/Unity-Visual-Debugging-Utilities/blob/ed72563b6798523a4bfcfba50bbcc8646e0580ff/LICENSE) · [Pinned author documentation](https://github.com/d-davison/Unity-Visual-Debugging-Utilities/blob/ed72563b6798523a4bfcfba50bbcc8646e0580ff/README.md) · [Pinned project/package configuration](https://github.com/d-davison/Unity-Visual-Debugging-Utilities/blob/ed72563b6798523a4bfcfba50bbcc8646e0580ff/Unity-Visual-Debugging-Utilities-Project/Assets/Plugins/Dandev/package.json)

**[Questify](https://github.com/TheWalruzz/godot-questify)**

Pinned plugin 1.8.1. Author describes graph with a single start/end, convergent paths, instantiating quest resources rather than modifying originals, objective and condition signals and a C# convenience wrapper with caveats. Quest progression is a separate feature from dialogue writing editors; no AI generation required. Most editor actions offer undo/redo, not a universal recovery guarantee. Exact author push CI returned zero runs, no Godot editor, game integration or graph correctness test independently performed. MIT source with plugin author credited, third-party game content independent.

Tags: `Godot` · `Quest graphs` · `Game state`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/TheWalruzz/godot-questify/tree/a102ab1bd4f0ee4280d5370d9aab2b49f8843325) · [Pinned MIT software license](https://github.com/TheWalruzz/godot-questify/blob/a102ab1bd4f0ee4280d5370d9aab2b49f8843325/LICENSE) · [Pinned author documentation](https://github.com/TheWalruzz/godot-questify/blob/a102ab1bd4f0ee4280d5370d9aab2b49f8843325/README.md) · [Pinned project/package configuration](https://github.com/TheWalruzz/godot-questify/blob/a102ab1bd4f0ee4280d5370d9aab2b49f8843325/addons/questify/plugin.cfg)

**[EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool)**

Pinned uplugin 1.11.2 declares Win64 allowlist for runtime, importer, editor and test modules. Author README lists UE 4.27, 5.2 and 5.4–5.8; separately listed prebuilt versions are not the same as the pinned source. UE 5.3 widget text package identifiers cause a documented issue. Author describes CSV import automated tests, explicitly warning that they clear localization directories; no tests or file modifications performed. Exact push CI zero. Author usage in shipped games is self-report, not independent compatibility or commercial data access. MIT source, Unreal/Fab and project translation rights separate; no binaries, accounts, commercial game assets or translation strings obtained.

Tags: `Unreal Engine` · `Localization` · `CSV import`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/zompi2/UE4EasyLocalizationTool/tree/2c59fe8f8fa0a69dc50e558dd651f699ebf8971f) · [Pinned MIT software license](https://github.com/zompi2/UE4EasyLocalizationTool/blob/2c59fe8f8fa0a69dc50e558dd651f699ebf8971f/LICENSE) · [Pinned author documentation](https://github.com/zompi2/UE4EasyLocalizationTool/blob/2c59fe8f8fa0a69dc50e558dd651f699ebf8971f/README.md) · [Pinned project/package configuration](https://github.com/zompi2/UE4EasyLocalizationTool/blob/2c59fe8f8fa0a69dc50e558dd651f699ebf8971f/EasyLocalizationTool.uplugin)

**[LocTool (LocalizationTracker)](https://github.com/OwlcatGames/LocalizationTool)**

Pinned repository user guide describes source/target locales, traits/tags, project string JSON, filtering/export, translation imports with change/error reporting and diffs. Supports an own-project folder separately from optional commercial game modding context; no commercial game or data required in this catalog. Exact pin push CI returned zero runs. No verified native platform matrix, current packaged version, localization quality rating or project execution. MIT tool source only; game text, external translations, brand and third-party commercial assets not licensed by that grant. Source metadata only, no actual localization strings, project or tool downloaded/run.

Tags: `Game localization` · `Translation QA` · `Import review`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/OwlcatGames/LocalizationTool/tree/f7aafe8cb6bb2c19ae316a56006f21a92d3877e7) · [Pinned MIT software license](https://github.com/OwlcatGames/LocalizationTool/blob/f7aafe8cb6bb2c19ae316a56006f21a92d3877e7/LICENSE) · [Pinned author documentation](https://github.com/OwlcatGames/LocalizationTool/blob/f7aafe8cb6bb2c19ae316a56006f21a92d3877e7/README.md)

**[Excel to Unity](https://github.com/hnb-rabear/excel-to-unity)**

Pinned README describes Excel/Google Sheets inputs, data tables, ID and constant exports, translation tables and JSON output. Historical nbhung100914/excel-to-unity release references belong to the same project, not a separate listing; exact release/version/Unity platform matrix not established. The source workflow is relevant for fictional game configuration, not generic personal spreadsheets or real business information. Exact push CI zero, source reviewed only; no spreadsheets retrieved, real data reviewed, external accounts contacted, package downloaded or Unity run. MIT original repository code, Excel/Sheets/Unity services, project data and third-party rights separate.

Tags: `Unity` · `Game data tables` · `Localization`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/hnb-rabear/excel-to-unity/tree/058d450d72cee633fbb2af01853f3b2d4caf3a51) · [Pinned MIT software license](https://github.com/hnb-rabear/excel-to-unity/blob/058d450d72cee633fbb2af01853f3b2d4caf3a51/LICENSE) · [Pinned author documentation](https://github.com/hnb-rabear/excel-to-unity/blob/058d450d72cee633fbb2af01853f3b2d4caf3a51/README.md)

**[Simple Engine MCP](https://github.com/yongwoon123/SimpleEngine-MCP)**

Pinned repository README reports 45 MCP tools and one specific room-building comparison reduced from 48 to 16 calls and about 65% lower cost (author result only). Authors corrected a trace parser count bug; best autonomous game-evaluation run still had an unfinishable jump; manually coauthored sample is distinct. Agent API driver reported untested against real API, default may use billed service and writes can modify files immediately. Exact push CI zero. MIT only mcp-server/agent/docs; 2021–22 student-team C++ engine source is not included, engine binary and third-party software retain terms (FMOD proprietary, PhysX BSD3, Mono mostly MIT, Rubik OFL etc.). This is not an open-source engine listing or runtime guarantee, no proprietary build, game, account, trace records, audio or editor acquired/used.

Tags: `Game agent` · `MCP` · `Playtest evidence`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/yongwoon123/SimpleEngine-MCP/tree/01ddf90aaa3cf73ce9eb9b1b087365144e48394b) · [Pinned MIT software license](https://github.com/yongwoon123/SimpleEngine-MCP/blob/01ddf90aaa3cf73ce9eb9b1b087365144e48394b/LICENSE) · [Pinned author documentation](https://github.com/yongwoon123/SimpleEngine-MCP/blob/01ddf90aaa3cf73ce9eb9b1b087365144e48394b/README.md) · [Pinned docs/agent-findings.md](https://github.com/yongwoon123/SimpleEngine-MCP/blob/01ddf90aaa3cf73ce9eb9b1b087365144e48394b/docs/agent-findings.md) · [Pinned engine/licenses/README.md](https://github.com/yongwoon123/SimpleEngine-MCP/blob/01ddf90aaa3cf73ce9eb9b1b087365144e48394b/engine/licenses/README.md)

**[Beehave](https://github.com/bitbrain/beehave)**

Pinned plugin 2.9.4-dev, not a stable release; README differentiates Godot 3.x/4.x and documents 2.9.x for Godot 4.1.x, 2.10+ for 4.5+, and 2.7.x for 4.0.x. Authors describe modular conventional behavior trees, not an LLM or learned agent. Exact author push beehave-ci 35537492694 completed success; jobs query returned Action failed, so only the run summary is established, not exact test cases or device coverage. Do not retry the inaccessible jobs. MIT code; no host, demo, native runtime, animation or assets obtained. This is virtual game character tooling only.

Tags: `Godot` · `Behavior trees` · `Game debugging`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/bitbrain/beehave/tree/fe589153fa780a3f88989578ceb5f539afffb7c2) · [Pinned MIT code license](https://github.com/bitbrain/beehave/blob/fe589153fa780a3f88989578ceb5f539afffb7c2/LICENSE) · [Pinned author documentation](https://github.com/bitbrain/beehave/blob/fe589153fa780a3f88989578ceb5f539afffb7c2/README.md) · [Pinned addons/beehave/plugin.cfg](https://github.com/bitbrain/beehave/blob/fe589153fa780a3f88989578ceb5f539afffb7c2/addons/beehave/plugin.cfg) · [Exact author CI run (not independently run)](https://github.com/bitbrain/beehave/actions/runs/35537492694)

**[Ren'Py Skill for Codex](https://github.com/banjtheman/renpy_mcp_server)**

Pinned author validation record reports September 6, 2026, macOS, RenPy 8.5.3.26051504 and Python 3.11.8. Bundled placeholder-art fixture passed 22 Python and 8 JavaScript helper checks; author reports both story branches, stale-revision rejection and save/reload through a native WebMCP-capable browser. Earlier native GUI route tests were not rerun after the final menu adjustment. Scope covers standard ADV choices/menus, not custom screens, NVL, minigames, all browsers, deployment or generated-art quality. Exact push CI query zero; all validation is author-reported, not independent. MIT repo only; upstream engine and generated artwork/provider terms separate. No SDK, project, story text, images, audio, personal records, native or browser execution, external requests or installation performed.

Tags: `RenPy` · `Game agent workflow` · `Web playtesting`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/banjtheman/renpy_mcp_server/tree/4e4280b6b9b1f82e403ff8041fdaf08f3eb12b70) · [Pinned MIT code license](https://github.com/banjtheman/renpy_mcp_server/blob/4e4280b6b9b1f82e403ff8041fdaf08f3eb12b70/LICENSE) · [Pinned author documentation](https://github.com/banjtheman/renpy_mcp_server/blob/4e4280b6b9b1f82e403ff8041fdaf08f3eb12b70/README.md) · [Pinned docs/RENPY_SKILL_VALIDATION.md](https://github.com/banjtheman/renpy_mcp_server/blob/4e4280b6b9b1f82e403ff8041fdaf08f3eb12b70/docs/RENPY_SKILL_VALIDATION.md)

**[Unity Validator (fidt17)](https://github.com/fidt17/Validator)**

Pinned package com.fidt17.uvm 1.1.1 declares Unity 2020.3.30f1; newer compatibility not established. Author describes null/missing-reference attributes, UnityEvent and custom validation methods with optional fail-fast prebuild check. Validator may prompt for scene saving during build-scene inspection; not operated. Exact push CI returned zero runs. Unlicense public-domain dedication with fallback grant; package author identifies handle fidt17, not a named copyright holder. No engine, project assets, build, plugin installation, custom method execution or records acquired.

Tags: `Unity` · `Asset validation` · `Build gates`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/fidt17/Validator/tree/1d50d12498f4b1710b5ffd82e9df939b425e3a87) · [Pinned Unlicense code license](https://github.com/fidt17/Validator/blob/1d50d12498f4b1710b5ffd82e9df939b425e3a87/LICENSE) · [Pinned author documentation](https://github.com/fidt17/Validator/blob/1d50d12498f4b1710b5ffd82e9df939b425e3a87/README.md) · [Pinned Assets/fidt17/UnityValidationModule/package.json](https://github.com/fidt17/Validator/blob/1d50d12498f4b1710b5ffd82e9df939b425e3a87/Assets/fidt17/UnityValidationModule/package.json)

**[Storylet Studio](https://github.com/storylet-studio/storylets)**

Pinned README describes Storyletter editor, compiler, six published npm workspaces and a shared conformance corpus; ports are C#, C++ and GDScript. Exact author push CI 51778080448 succeeded two jobs (typecheck, tests, parity, lockstep, sample, build, examples and sibling corpus checks); Website workflow 51778080409 success summary only. This supports author corpus claims, not independent engine-editor or complete game/session parity. MIT own source, author THIRD-PARTY notices explicitly leave bundled buffers@0.1.1 without stated license unresolved; no whole-distribution clearance. Json.NET MIT, JSZip MIT option, pako MIT AND Zlib, font OFL, host engine terms separate. No narrative data, user saves, generated assets, licenses beyond noted source, actual VCS, external APIs, packages, binaries, editor or engine run.

Tags: `Narrative authoring` · `Cross-engine compiler` · `Game QA`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/storylet-studio/storylets/tree/3e02d6cc45654830f9cc0be5fe6e2e009e6bdbf7) · [Pinned MIT code license](https://github.com/storylet-studio/storylets/blob/3e02d6cc45654830f9cc0be5fe6e2e009e6bdbf7/LICENSE) · [Pinned author documentation](https://github.com/storylet-studio/storylets/blob/3e02d6cc45654830f9cc0be5fe6e2e009e6bdbf7/README.md) · [Pinned THIRD-PARTY-NOTICES.md](https://github.com/storylet-studio/storylets/blob/3e02d6cc45654830f9cc0be5fe6e2e009e6bdbf7/THIRD-PARTY-NOTICES.md) · [Exact author CI run (not independently run)](https://github.com/storylet-studio/storylets/actions/runs/51778080409) · [Exact author CI run (not independently run)](https://github.com/storylet-studio/storylets/actions/runs/51778080448)

**[GDLLM](https://github.com/Exonfang/gdllm-godot-agentic-harness)**

Pinned plugin 1.7.1. Author describes progressive tool disclosure, editor error feedback, local session logs and optional provider/API/ChatGPT subscription connections; custom Godot tools are held for review before activation. Repository claims around half the tokens of OpenCode, but no reproducible matched evaluation or exact push CI run established; do not infer performance, cost or comprehensive editor support. Some first-class geometry and GridMap functions are future work as documented. MIT own source; optional MarkdownLabel, provider/model and engine rights separate. No project edits, custom tool execution, log/session records, credentials, subscriptions, API connections, code generation or game run.

Tags: `Godot` · `Coding agent` · `Editor integration`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Exonfang/gdllm-godot-agentic-harness/tree/c3e01c3d06d5884271bb977d63628ca0f6bf82c6) · [Pinned MIT code license](https://github.com/Exonfang/gdllm-godot-agentic-harness/blob/c3e01c3d06d5884271bb977d63628ca0f6bf82c6/LICENSE) · [Pinned author documentation](https://github.com/Exonfang/gdllm-godot-agentic-harness/blob/c3e01c3d06d5884271bb977d63628ca0f6bf82c6/README.md) · [Pinned addons/gdllm-godot-agentic-harness/plugin.cfg](https://github.com/Exonfang/gdllm-godot-agentic-harness/blob/c3e01c3d06d5884271bb977d63628ca0f6bf82c6/addons/gdllm-godot-agentic-harness/plugin.cfg)

**[BlockPuzzleLevelEditor](https://github.com/darkstornmetu/BlockPuzzleLevelEditor)**

Pinned Unity 2022.3.49f1. Author describes grid-based authoring modes, visual dataset swapping, layout copying/mirroring and item count diagnostics; it was used in a named commercial mobile title according to README, not independently verified and not evaluated as a general reusable plugin. Third-party assets explicitly require separate licenses. MIT editor source only; commercial game, project dependencies, artwork and package assets not included as licensed material. Exact push CI zero; no Unity build, commercial title or store, prefab generation, solver, level playability, media or project assets acquired or tested.

Tags: `Unity` · `Puzzle levels` · `Procedural geometry`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/darkstornmetu/BlockPuzzleLevelEditor/tree/3eb068d4c7f74ab6c31475f82ff760c01e1439af) · [Pinned MIT code license](https://github.com/darkstornmetu/BlockPuzzleLevelEditor/blob/3eb068d4c7f74ab6c31475f82ff760c01e1439af/LICENSE) · [Pinned author documentation](https://github.com/darkstornmetu/BlockPuzzleLevelEditor/blob/3eb068d4c7f74ab6c31475f82ff760c01e1439af/README.md) · [Pinned ProjectSettings/ProjectVersion.txt](https://github.com/darkstornmetu/BlockPuzzleLevelEditor/blob/3eb068d4c7f74ab6c31475f82ff760c01e1439af/ProjectSettings/ProjectVersion.txt)

**[PlayGodot](https://github.com/Randroids-Dojo/PlayGodot)**

Pinned README describes Python 3.9+ and roadmap v0.5.0 beta; package manifest path pyproject.toml returned 404, not retried, exact package version not verified. Requires a custom native Godot fork with automation integrated into the debugger, not stock engine or downloadable game access. Author reports 210+ tests and separates external harness from in-engine unit frameworks; exact push CI zero, no independent test count or runtime validation. Scope is legitimate own-project gameplay QA only, not third-party state manipulation or infrastructure access. MIT client repo; custom engine fork, host, assets and dependency rights independent. No debugger connection, engine, executable, state, project, network, screenshots, data, native build or runtime acquired or operated.

Tags: `Godot` · `Game QA` · `External test harness`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/Randroids-Dojo/PlayGodot/tree/57261f4503d56937aacc957dbbf87b683d4dedbb) · [Pinned MIT code license](https://github.com/Randroids-Dojo/PlayGodot/blob/57261f4503d56937aacc957dbbf87b683d4dedbb/LICENSE) · [Pinned author documentation](https://github.com/Randroids-Dojo/PlayGodot/blob/57261f4503d56937aacc957dbbf87b683d4dedbb/README.md)

**[GodotEnv](https://github.com/chickensoft-games/GodotEnv)**

Pinned .NET CLI source documentation supports Godot 3.0/4.0+, switching active version and managing addon dependencies; symlinks, environment changes, downloads and uninstall need appropriate authorization and can require privileges. Supplemental guessed project manifest path 404, not retried; exact release version unverified. Exact author push runs 52547924933 unit and 52547924876 install succeeded; 12 author install jobs across Windows, macOS and Ubuntu for Godot 3.x/4.x checked installation location, environment variable and uninstalled, with Godot 4.x .NET game build on selected jobs. Not independent runtime/gameplay, device or universal-version verification. MIT source; Godot downloads, third-party addons and host dependencies separately licensed. No user or cloud configuration changes, install, uninstall, symlink, download, environment editing, credentials or game execution.

Tags: `Godot` · `Engine version management` · `Dev environments`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/chickensoft-games/GodotEnv/tree/0df8ef95ff2aa3fc62e556fe1d649eb5ef9a1d1f) · [Pinned MIT code license](https://github.com/chickensoft-games/GodotEnv/blob/0df8ef95ff2aa3fc62e556fe1d649eb5ef9a1d1f/LICENSE) · [Pinned author documentation](https://github.com/chickensoft-games/GodotEnv/blob/0df8ef95ff2aa3fc62e556fe1d649eb5ef9a1d1f/README.md) · [Exact author CI run (not independently run)](https://github.com/chickensoft-games/GodotEnv/actions/runs/52547924933) · [Exact author CI run (not independently run)](https://github.com/chickensoft-games/GodotEnv/actions/runs/52547924876)

**[Hydrate](https://github.com/aclysma/hydrate)**

Pinned source README and docs describe a schema-first content workflow, authorable data and import/build/runtime artifact boundaries. Authors explicitly call the project experimental and unsupported, aimed at sharing architectural ideas; not claimed mature or a production service. Demo and rafx integration are examples only; Distill credited as inspiration, not a duplicate source. Exact push CI zero, no independent build, data import, runtime load or performance measured. Both MIT and Apache-2.0 license alternatives pinned; upstream fonts usually OFL and dependencies may have other terms, per author. Own-project game content workflow only, no actual business/project records, imported assets, external dependency, packages, software or media accessed or executed.

Tags: `Game asset pipeline` · `Schema-based data` · `Build artifacts`. Source reviewed: 2026-12-30. Further reading: [Pinned original source](https://github.com/aclysma/hydrate/tree/b8ca36638c6c75ef363a294b25cc23ab290bc461) · [Pinned MIT license option](https://github.com/aclysma/hydrate/blob/b8ca36638c6c75ef363a294b25cc23ab290bc461/LICENSE-MIT) · [Pinned Apache-2.0 license option](https://github.com/aclysma/hydrate/blob/b8ca36638c6c75ef363a294b25cc23ab290bc461/LICENSE-APACHE) · [Pinned author documentation](https://github.com/aclysma/hydrate/blob/b8ca36638c6c75ef363a294b25cc23ab290bc461/README.md) · [Pinned docs/index.md](https://github.com/aclysma/hydrate/blob/b8ca36638c6c75ef363a294b25cc23ab290bc461/docs/index.md)

**[Tiled](https://www.mapeditor.org/)**

Draw a map and use object layers and custom properties to mark spawn points, triggers and navigation hints. Export TMX or JSON and map those objects to the target engine’s gameplay code. Verify that your importer supports the map orientation, layer features and property types you use. Tiled is a local open-source editor with command-line export.

Tags: `Level design` · `Tilemap` · `Tileset` · `Isometric` · `TMX` · `JSON`. Source reviewed: 2026-11-26. Further reading: [Supported formats and export options](https://doc.mapeditor.org/en/stable/manual/export/) · [JSON map format](https://doc.mapeditor.org/en/stable/reference/json-map-format/) · [Editor source and component licenses](https://github.com/mapeditor/tiled)

**[TrenchBroom](https://trenchbroom.github.io/)**

Build the route at player scale, place the start and an objective, then use the configured compiler and game engine to run the map. Walking it reveals where a turn hides the destination or a doorway is too narrow.

Tags: `Level design` · `3D blockout` · `Brush editing` · `Quake` · `Playtesting`. Source reviewed: 2026-12-03. Further reading: [Brush editing, map compilation and engine launch](https://trenchbroom.github.io/manual/latest/) · [Editor source and releases](https://github.com/TrenchBroom/TrenchBroom)

**[ink and Inky](https://www.inklestudios.com/ink/)**

Use an ink variable to remember an earlier decision, then test both routes in the editor’s play pane. Inky exports a playable web page or compiled JSON. Inkle’s small game The Intercept includes the ink script and Unity project for comparison.

Tags: `Narrative design` · `Branching dialogue` · `Interactive fiction` · `Choice tracking` · `Playable web export`. Source reviewed: 2026-12-03. Further reading: [Writing and playing an ink story](https://www.inklestudios.com/ink/web-tutorial/) · [The Intercept game and ink source](https://github.com/inkle/the-intercept)

**[Machinations](https://machinations.io/games)**

Represent a reward as a source, the inventory as a pool and a crafting cost as a sink. Run several scenarios with different reward rates and compare how long it takes to afford the next upgrade. The game-design page includes a playable crafting economy.

Tags: `Game balance` · `Economy design` · `Progression` · `Crafting` · `Simulation`. Source reviewed: 2026-12-03. Further reading: [Playable economy models](https://machinations.io/selected-models/game-economy)

**[PuzzleScript](https://www.puzzlescript.net/)**

Start with the included crate-pushing example. Change what happens when the player meets a crate, place a target, then play the same room to see whether the win condition still works. The editor keeps the rule text and playable level side by side.

Tags: `Puzzle design` · `Playable prototype` · `Grid rules` · `Turn-based` · `Level design`. Source reviewed: 2026-12-03. Further reading: [Edit and play a puzzle](https://www.puzzlescript.net/editor.html) · [Rules and crate-pushing example](https://www.puzzlescript.net/Documentation/rules101.html)

**[Git LFS](https://git-lfs.com/)**

Install Git LFS on developer and build machines. Start with a narrow pattern for source assets such as *.psd, commit the shared .gitattributes file, and check that a fresh clone retrieves the binary before opening the project. Git stores a pointer and the LFS remote stores the file. Check the remote's storage and transfer terms, and plan separately for assets already committed to ordinary Git history.

Tags: `Git` · `Version control` · `Binary assets` · `Asset workflow`. Source reviewed: 2026-12-10. Further reading: [Configure a repository for Git LFS](https://docs.github.com/en/repositories/working-with-files/managing-large-files/configuring-git-large-file-storage) · [GitHub LFS billing](https://docs.github.com/en/billing/concepts/product-billing/git-lfs)

**[Perforce P4 (Helix Core)](https://www.perforce.com/products/p4)**

Use P4V or the CLI to sync a workspace and submit project changes in changelists. For an Unreal project, ask the depot administrator to review the file typemap before adding assets. Perforce's example assigns binary+l to .uasset and .umap to prevent concurrent checkout. Confirm the rule against a disposable file before applying it to a shared depot.

Tags: `Version control` · `Binary assets` · `Exclusive checkout` · `Unreal Engine`. Source reviewed: 2026-12-10. Further reading: [P4 exclusive checkout](https://help.perforce.com/helix-core/server-apps/cmdref/current/Content/P4Guide/resolve.lock.exclusive.html) · [Perforce typemap example for Unreal Engine](https://help.perforce.com/helix-core/cloud/current/Content/Cloud/admin-set-up-typemap.html)

</details>

### Tutorial

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Codex · Create Browser-based Games](https://learn.chatgpt.com/use-cases/browser-games) | OpenAI's browser game workflow covering planning, project instructions, asset generation, and browser iteration. | Guides & examples | Planning / Coding / Assets / Testing / Shipping |
| [GDQuest · First 2D Game](https://www.gdquest.com/library/first_2d_game_godot4_vampire_survivor/) | A GDQuest tutorial for a Godot 2D survival game, with complete scripts, a project, and troubleshooting notes. | Guides & examples | Planning / Coding / Scenes / Testing |
| [Catlike Coding · Surface Contact](https://catlikecoding.com/unity/tutorials/movement/surface-contact/) | Jasper Flick's Unity movement tutorial explains character control through slopes, steps, and contact timing. | Guides & examples | Coding / Scenes / Testing |
| [Unity · Ride a Moving Platform](https://github.com/Unity-Technologies/CharacterControllerSamples/blob/master/_Documentation/Tutorial/tutorial-movingplatforms.md) | Keep a character on a translating or rotating platform and let platform motion affect the character. | Guides & examples | Coding / Scenes |
| [Defold · Tune a Platformer Jump](https://defold.com/tutorials/platformer/) | Use acceleration, gravity and an early button release to give the player control over a jump’s height. | Guides & examples | Planning / Coding |
| [PuzzleScript · Push Multi-Cell Crates](https://www.puzzlescript.net/Documentation/rigidbodies.html) | Write a puzzle rule that moves a whole crate together or leaves it in place when part of it meets a wall. | Guides & examples | Planning / Coding |
| [Unity 6 · Build a Turn-Based Roguelike](https://learn.unity.com/course/2d-roguelike-tutorial/unity-version?version=6.0) | Build a grid dungeon in which movement spends food and the enemies take their turns after the player. | Guides & examples | Planning / Scenes / Coding |
| [Unreal Engine · An NPC That Patrols and Pursues](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---quick-start-guide) | Make an NPC roam a navigation area, pursue a visible player and return to patrol after losing sight. | Guides & examples | Planning / Coding / Scenes |
| [Roblox Studio · Interact with a Dungeon Door](https://create.roblox.com/docs/tutorials/use-case-tutorials/ui/proximity-prompts) | Set up a prompt on a lock so the player can see and trigger an action while standing near the door. | Guides & examples | Coding / Scenes |
| [Roblox Studio · Run a Team Round](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/add-rounds) | Reset the scores, move players from the lobby into teams, show a result, then prepare the next round. | Guides & examples | Planning / Coding |
| [Defold · Two-Player Tic-Tac-Toe with Nakama](https://defold.com/2021/03/02/Creating-online-games-using-Nakama-and-Defold/) | Connect two game clients to one match and let the server decide whether each board move is valid. | Guides & examples | Coding / Testing |
| [Godot · Navigate a Menu Without a Mouse](https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html) | Give a menu a starting focus and control which button receives focus when a player presses a direction. | Guides & examples | Planning / Coding / Testing |
| [Godot · Keep a follow camera outside walls](https://docs.godotengine.org/en/4.7/tutorials/3d/spring_arm.html) | Build a third-person camera rig whose spring arm retracts when scenery gets in the way. | Guides & examples | Scenes / Coding |
| [Godot · Build the 3D Squash the Creeps game](https://docs.godotengine.org/en/4.7/getting_started/first_3d_game/index.html) | Build a complete small 3D game with jumping, enemy spawning, a score and a retry screen. | Guides & examples | Coding / Scenes |
| [Godot · Dodge the Creeps in C#](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/mono/dodge_the_creeps) | Open the finished .NET game and trace movement, enemy spawning and scoring through its scenes. | Guides & examples | Coding / Scenes |
| [Godot · Explore a multidirectional 3D platformer](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/3d/platformer) | Run a complete platforming level and trace directional input through acceleration, turning and jumps. | Guides & examples | Coding / Scenes |
| [Unity Learn · Roll-a-ball](https://learn.unity.com/course/roll-a-ball/unity-version?version=6.0) | Build a small 3D arena, move a physics-driven ball, collect objects and display the score. | Guides & examples | Planning / Scenes / Coding |
| [Unity Learn · Create with VR](https://learn.unity.com/course/create-with-vr/unity-version?version=6.2) | Create a VR space that a player can move through and fill it with objects they can grab and release. | Guides & examples | Planning / Scenes / Coding |
| [Unity Learn · Follow and Orbit with Cinemachine](https://learn.unity.com/course/programming-interactions-with-c-scripting-in-unity/unit/module-3-cinemachine-setup?version=6.0) | Configure virtual cameras to follow and orbit a scene object as the player moves. | Guides & examples | Planning / Scenes |
| [Unreal Engine · Build a reusable Blueprint launchpad](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-guide-for-blueprints-visual-scripting-in-unreal-engine) | Turn a mesh and a trigger into a reusable launchpad you can place throughout a level. | Guides & examples | Scenes / Coding |
| [Unreal Engine · Share an interaction between a lamp and a door](https://dev.epicgames.com/documentation/en-us/unreal-engine/interface-quick-start-guide-in-unreal-engine?application_version=5.6) | Make two different Actors respond to one Blueprint interface with their own behavior. | Guides & examples | Scenes / Coding |
| [Roblox Studio · Greybox Island Jump](https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area) | Lay out Island Jump’s seven platform heights with simple cylinders, then check each jump in Roblox Studio before adding scenery. | Guides & examples | Planning / Scenes / Testing |
| [Defold · Magic Link Puzzle](https://defold.com/tutorials/magic-link/) | Build a drag-to-connect puzzle in Lua. Clearing colored blocks changes where the magic blocks settle and can complete the level. | Guides & examples | Planning / Coding / Testing |
| [GDevelop · Dialogue Trees with Yarn](https://wiki.gdevelop.io/gdevelop5/all-features/dialogue-tree/) | Give an NPC a different reply after the player finds an item, using GDevelop’s dialogue demo and its Yarn editor. | Guides & examples | Planning / Coding / Testing |
| [Godot · Build a 3D Navigation Scene](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_introduction_3d.html) | Bake a walkable surface and guide a 3D character to a target with a navigation mesh. | Guides & examples | Scenes / Coding |
| [Unreal Engine · Blueprint Coin Pickup and Counter](https://dev.epicgames.com/documentation/en-us/unreal-engine/module-3-create-a-coin-pickup-with-modeling-tools-and-blueprints) | Make a coin in Unreal Editor and show a running total as the player collects copies placed in a level. | Guides & examples | Scenes / Coding |
| [Phaser 3 · Build a Star-Collecting Platformer](https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game) | Make a browser platformer with keyboard movement, jumping, collectible stars and bombs that end the round. | Guides & examples | Coding / Scenes |
| [GameMaker · Build a First RPG](https://gamemaker.io/en/tutorials/how-to-make-an-rpg) | Build a top-down RPG and choose a real-time or turn-based battle system from two separate project downloads. | Guides & examples | Planning / Coding |
| [GameMaker · Build a Slot Inventory in GML](https://gamemaker.io/en/tutorials/coffee-break-tutorials-simple-inventory-gml) | Pick up items, stack quantities, select a slot with the mouse wheel and drop an item back into the room. | Guides & examples | Coding |
| [GDevelop · Add a Two-Player Lobby](https://wiki.gdevelop.io/gdevelop5/all-features/multiplayer/) | Turn a platformer into a two-player game with a hosted lobby and a separate character for each player. | Guides & examples | Coding / Testing |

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

**[Unity · Ride a Moving Platform](https://github.com/Unity-Technologies/CharacterControllerSamples/blob/master/_Documentation/Tutorial/tutorial-movingplatforms.md)**

Use the Character Controller package tutorial’s Entities subscene. Give a kinematic box a tracked transform and drive its PhysicsVelocity with the sample system. Jump onto the box, ride it, and jump off. Try changing translation amplitude or rotation speed to see how the controller handles the motion.

Tags: `Unity` · `Moving platforms` · `Character controls`. Source reviewed: 2026-12-03. Further reading: [Character Controller sample projects](https://github.com/Unity-Technologies/CharacterControllerSamples)

**[Defold · Tune a Platformer Jump](https://defold.com/tutorials/platformer/)**

Start from Defold’s Platformer template. Compare a quick tap of jump with a held press, then change acceleration and jump speed. The tutorial also compares hand-placed collision shapes with collision generated from a tile map, including how neighboring tiles meet.

Tags: `Defold` · `Jump physics` · `Platformer`. Source reviewed: 2026-12-03. Further reading: [Complete platformer project](https://defold.com/assets/platformertutorial/)

**[PuzzleScript · Push Multi-Cell Crates](https://www.puzzlescript.net/Documentation/rigidbodies.html)**

Use the Edit links in Stephen Lavelle’s guide to open each rule set in the browser. Try the same push with and without a wall behind one part of the crate. The later examples add a second player and use rigid rule groups so an obstruction can cancel the affected movement.

Tags: `PuzzleScript` · `Grid puzzles` · `Push mechanics`. Source reviewed: 2026-12-03.

**[Unity 6 · Build a Turn-Based Roguelike](https://learn.unity.com/course/2d-roguelike-tutorial/unity-version?version=6.0)**

Follow the Unity 6.0 course from the board and player through turn order, obstacles and win and loss conditions. Try reaching the exit with food to spare, then spend food until the losing condition triggers. The turn-system lesson separates a single player action from the rest of the board update.

Tags: `Unity` · `Roguelike` · `Turn-based`. Source reviewed: 2026-12-03. Further reading: [Build the turn system](https://learn.unity.com/course/2d-roguelike-tutorial/tutorial/add-a-turn-system?version=6.0)

**[Unreal Engine · An NPC That Patrols and Pursues](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---quick-start-guide)**

Build Epic’s Behavior Tree and Blackboard in a Third Person project. Set up perception and the patrol and chase branches, then run past the NPC and out of view. Watch the active branch in the tree debugger and adjust the delay before the NPC gives up.

Tags: `Unreal Engine` · `Behavior trees` · `NPC behavior`. Source reviewed: 2026-12-03.

**[Roblox Studio · Interact with a Dungeon Door](https://create.roblox.com/docs/tutorials/use-case-tutorials/ui/proximity-prompts)**

Open the Dungeon Delve reference place in Studio. Attach a ProximityPrompt to the lock, set its action text, keyboard or gamepad binding, and activation distance. Step toward and away from the lock to find the threshold. Change HoldDuration and compare a tap with a held interaction.

Tags: `Roblox Studio` · `Interaction prompts` · `Gamepad`. Source reviewed: 2026-12-03. Further reading: [Dungeon Delve sample place](https://www.roblox.com/games/6749940622/Dungeon-Delve)

**[Roblox Studio · Run a Team Round](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/add-rounds)**

Open the curriculum’s sample experience and follow startRoundLoopAsync in the server’s Rounds script. Trace team spawning, the round objective, and the win or loss screen. Adjust the round values and run another match to check that scores and spawn locations reset.

Tags: `Roblox Studio` · `Multiplayer` · `Round management`. Source reviewed: 2026-12-03. Further reading: [Team round sample place](https://www.roblox.com/games/14817965191/Gameplay-Scripting-and-UI-Design-Curriculum-Sample)

**[Defold · Two-Player Tic-Tac-Toe with Nakama](https://defold.com/2021/03/02/Creating-online-games-using-Nakama-and-Defold/)**

Use Defold’s XOXO client and companion Nakama server project. Start the server and database, connect two clients, and take turns selecting squares. Follow one move from the client request to the server’s updated board, then compare both screens. The original tutorial was published in 2021 and supplies both sides of the example.

Tags: `Defold` · `Turn-based` · `Multiplayer` · `Server authority`. Source reviewed: 2026-12-03. Further reading: [XOXO client project](https://github.com/defold/game-xoxo-nakama-client) · [XOXO server project](https://github.com/defold/game-xoxo-nakama-server) · [Official Nakama setup and SDKs](https://heroiclabs.com/docs/nakama/)

**[Godot · Navigate a Menu Without a Mouse](https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html)**

Build a small Control layout, call grab_focus on its first button, and set focus neighbors where the automatic order is ambiguous. Open the menu and navigate with arrow keys, Tab and a controller. Hide the focused control and check where focus goes when the menu appears again.

Tags: `Godot` · `Accessibility` · `Focus navigation` · `Gamepad`. Source reviewed: 2026-12-03.

**[Godot · Keep a follow camera outside walls](https://docs.godotengine.org/en/4.7/tutorials/3d/spring_arm.html)**

In Godot 4.7, arrange a pivot, SpringArm3D and Camera3D. Set the arm length and keep the camera as its direct child so the arm can use the camera shape. Move the rig close to a wall and compare the available camera distance with open space.

Tags: `SpringArm3D` · `Third-person camera` · `Collision`. Source reviewed: 2026-12-03. Further reading: [SpringArm3D reference](https://docs.godotengine.org/en/4.7/classes/class_springarm3d.html)

**[Godot · Build the 3D Squash the Creeps game](https://docs.godotengine.org/en/4.7/getting_started/first_3d_game/index.html)**

Work through the Godot 4.7 tutorial in order. Move a character across a floor, detect a stomp, animate the character and display the score. The matching 4.7 demo ZIP contains the finished GDScript project for comparison with your version.

Tags: `Godot 4.7` · `First 3D game` · `CharacterBody3D` · `Score UI`. Source reviewed: 2026-12-03. Further reading: [Download the finished GDScript project](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/3d_squash_the_creeps.zip)

**[Godot · Dodge the Creeps in C#](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/mono/dodge_the_creeps)**

Import the ZIP in the .NET edition of Godot 4.7. It includes project.godot, the C# project and solution, plus separate Player, Mob, HUD and Main scripts. Play a round and inspect how the HUD and game scene react when the player is hit.

Tags: `Godot 4.7` · `C#` · `.NET` · `2D game` · `Compatibility`. Source reviewed: 2026-12-03. Further reading: [Download the Godot 4.7 C# project](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/mono_dodge_the_creeps.zip)

**[Godot · Explore a multidirectional 3D platformer](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/3d/platformer)**

Open the Godot 4.7 Forward+ project. Its GDScript controller combines horizontal input with separate vertical velocity on CharacterBody3D. Inspect the player scene, coins, enemies and touch-screen controls while comparing ground movement with a jump.

Tags: `Godot 4.7` · `CharacterBody3D` · `3D platformer` · `Forward+`. Source reviewed: 2026-12-03. Further reading: [Download the complete platformer](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/3d_platformer.zip)

**[Unity Learn · Roll-a-ball](https://learn.unity.com/course/roll-a-ball/unity-version?version=6.0)**

Follow the Unity 6.0 course from the first scene through player input, camera movement and collectible triggers. Play one lap of the arena and check that each pickup disappears and increments the counter once. The lessons finish by building the game.

Tags: `Unity` · `Rigidbody` · `Collectibles`. Source reviewed: 2026-12-03.

**[Unity Learn · Create with VR](https://learn.unity.com/course/create-with-vr/unity-version?version=6.2)**

Use the Unity 6.2 setup and locomotion lessons, then configure a grabbable GameObject. Try moving through the room and picking up the object before adding more interactions. The course continues with interaction events, lighting and VR-specific optimization.

Tags: `Unity` · `Virtual reality` · `XR interaction`. Source reviewed: 2026-12-03. Further reading: [VR basics and grabbable objects](https://learn.unity.com/course/create-with-vr/unit/vr-basics?version=6.2)

**[Unity Learn · Follow and Orbit with Cinemachine](https://learn.unity.com/course/programming-interactions-with-c-scripting-in-unity/unit/module-3-cinemachine-setup?version=6.0)**

Use the Cinemachine module in the Unity 6.0 C# interactions course. Set a target, compare a following view with an orbiting view, and move the target during Play mode. Work from the course’s existing scene if you are following the modules in sequence.

Tags: `Unity` · `Cinemachine` · `Gameplay camera`. Source reviewed: 2026-12-03.

**[Unreal Engine · Build a reusable Blueprint launchpad](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-guide-for-blueprints-visual-scripting-in-unreal-engine)**

Assemble an Actor from a mesh and a box trigger, convert it into a Blueprint Class and connect the overlap event to character launching. Place a second instance from the Content Browser and play through both pads to check that they share the same behavior.

Tags: `Unreal Engine` · `Blueprints` · `Actor components` · `Reusable actors`. Source reviewed: 2026-12-03. Further reading: [Gameplay framework classes](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine)

**[Unreal Engine · Share an interaction between a lamp and a door](https://dev.epicgames.com/documentation/en-us/unreal-engine/interface-quick-start-guide-in-unreal-engine?application_version=5.6)**

Follow the UE 5.6 version of Epic’s guide from a Third Person project. Define the Interact function in a Blueprint Interface, implement it separately on the lamp and door, then send the message from the character. Test that the lamp toggles and the door opens from the same interface call.

Tags: `Unreal Engine` · `Blueprint Interfaces` · `Actor communication` · `Interaction`. Source reviewed: 2026-12-03.

**[Roblox Studio · Greybox Island Jump](https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area)**

Anchor the platforms, align their bases and cut a tunnel through one stack. In a playtest, enable UseJumpPower on the avatar’s Humanoid and raise JumpPower in steps of 30 to see which landings each upgrade unlocks. This chapter simulates the upgrades by hand. The next chapter adds the coin and jump scripts.

Tags: `Roblox Studio` · `Level blockout` · `Jump progression`. Source reviewed: 2026-12-03. Further reading: [Island Jump sample level](https://www.roblox.com/games/14239096301/Island-Jump-Building)

**[Defold · Magic Link Puzzle](https://defold.com/tutorials/magic-link/)**

Start with an empty Defold project or open the finished game to inspect the board script. Connect blocks of one color and release them. When all the magic blocks touch through their sides, the completion dialog opens. Continue to a new board with one more magic block, or change the difficulty rule and compare two rounds.

Tags: `Defold` · `Lua` · `Puzzle progression` · `Grid puzzles`. Source reviewed: 2026-12-03. Further reading: [Project source](https://github.com/defold/defold-examples/tree/master/magic-link)

**[GDevelop · Dialogue Trees with Yarn](https://wiki.gdevelop.io/gdevelop5/all-features/dialogue-tree/)**

Open the platformer example and follow its event sheet from loading the Yarn JSON to displaying dialogue and offering choices. Add a variable when the player examines an item, then use it to change the NPC’s next line. Preview the scene twice, visiting the item before and after the NPC. The example uses GDevelop 5’s Dialogue Tree extension.

Tags: `GDevelop` · `Yarn` · `Branching dialogue` · `Visual scripting`. Source reviewed: 2026-12-03. Further reading: [Playable dialogue example](https://gdevelop.io/game-example/free/dialogue-tree-with-yarn) · [Open the editable project](https://editor.gdevelop.io/?create-from-example=dialogue-tree-with-yarn)

**[Godot · Build a 3D Navigation Scene](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_introduction_3d.html)**

Build the example floor under a NavigationRegion3D, bake its mesh, and add a NavigationAgent3D to a CharacterBody3D. Use the supplied GDScript or C# movement code and set the target after the navigation map has synchronized. Move the target and run the scene again to check the route.

Tags: `Godot` · `Navigation mesh` · `Level design`. Source reviewed: 2026-12-03. Further reading: [Navigation mesh baking](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_using_navigationmeshes.html)

**[Unreal Engine · Blueprint Coin Pickup and Counter](https://dev.epicgames.com/documentation/en-us/unreal-engine/module-3-create-a-coin-pickup-with-modeling-tools-and-blueprints)**

This third module in Epic’s introductory Blueprint course builds on the preceding player and level setup. Create the pickup mesh and material, then follow the two counter lessons to connect it to the player Blueprint. Place several coins, play the level, and check that collecting each one increments the display.

Tags: `Unreal Engine` · `Blueprints` · `Collectibles` · `HUD`. Source reviewed: 2026-12-03.

**[Phaser 3 · Build a Star-Collecting Platformer](https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game)**

Serve the downloaded tutorial files locally and work through the JavaScript examples in order. Give the player a physics body, add collisions with platforms, and count stars through an overlap callback. Clear a batch of stars to see another bomb appear. The download contains a working file for each step and targets Phaser 3.

Tags: `Phaser` · `JavaScript` · `Arcade physics` · `Platformer`. Source reviewed: 2026-12-03. Further reading: [Step-by-step project ZIP](https://cdn.phaser.io/tutorials/making-your-first-phaser-3-game/phaser3-tutorial-src.zip)

**[GameMaker · Build a First RPG](https://gamemaker.io/en/tutorials/how-to-make-an-rpg)**

Start with player movement and enemies, then pick one of the two combat lessons. Later modules add character levels, stats and dialogue boxes. Open the project file for your chosen combat path and compare how a battle starts, when the player can act and how the game returns control.

Tags: `GameMaker` · `RPG` · `Turn-based` · `Combat systems`. Source reviewed: 2026-12-03. Further reading: [Turn-based combat project](https://assets.gamemaker.io/Game_Maker_RPG_Turn_Based_Combat_0f1b4ca0d1.yyz)

**[GameMaker · Build a Slot Inventory in GML](https://gamemaker.io/en/tutorials/coffee-break-tutorials-simple-inventory-gml)**

Open the supplied GameMaker Studio 2 starter project. Use arrays and macros to represent item types and amounts, then draw the stack count for each occupied slot. Pick up two matching items and drop one to check that the quantity changes correctly. This version of the lesson uses GML code.

Tags: `GameMaker` · `GML` · `Inventory`. Source reviewed: 2026-12-03. Further reading: [Inventory starter project](https://assets.gamemaker.io/legacy-tech-blog/SimpleInventory/SimpleInventoryGML.yyz)

**[GDevelop · Add a Two-Player Lobby](https://wiki.gdevelop.io/gdevelop5/all-features/multiplayer/)**

Open the game lobbies from a menu event. When the lobby starts, give each player ownership of their character and apply the Multiplayer behavior to synchronize it. Join the same preview lobby from two clients and compare their movement. Preview and published games have separate lobbies, and players sign in to join.

Tags: `GDevelop` · `Multiplayer` · `Lobby` · `Visual scripting`. Source reviewed: 2026-12-03.

</details>

<a id="publishing"></a>

## Publishing

### Documentation

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Godot 4.7 · Host a Web export](https://docs.godotengine.org/en/4.7/tutorials/export/exporting_for_web.html) | Export a playable Web build and choose an approach that fits your host’s support for threading. | Guides & examples | Shipping |
| [Steamworks · Prepare for Steam hardware review](https://partner.steamgames.com/doc/steamhardware/compat) | Review the Steam Deck and Steam Machine compatibility criteria before delivering a build. | Guides & examples | Shipping |
| [Unreal Engine · Localize Game Text](https://dev.epicgames.com/documentation/unreal-engine/localization-tools-in-unreal-engine) | Take a game text string through Unreal’s gather, translate and compile cycle using the Localization Dashboard. | Guides & examples | Coding / Shipping |
| [itch.io · Publish a Playable HTML5 Build](https://itch.io/docs/creators/html5) | Package a browser game so players can launch it inside an itch.io page and load all its assets. | Guides & examples | Shipping |
| [Steamworks · Deliver a Build with SteamPipe](https://partner.steamgames.com/doc/sdk/uploading) | Map game files to Steam depots, preview the mappings and install an uploaded build from a private beta branch. | Guides & examples | Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Godot 4.7 · Host a Web export](https://docs.godotengine.org/en/4.7/tutorials/export/exporting_for_web.html)**

Use the Compatibility renderer and the Web export preset, then serve the generated files over HTTP locally. Threaded exports require cross-origin isolation and a secure context in deployment. Check the export’s first load and audio behavior on the real host.

Tags: `Godot 4.7` · `Browser games` · `Web export` · `Hosting`. Source reviewed: 2026-12-03.

**[Steamworks · Prepare for Steam hardware review](https://partner.steamgames.com/doc/steamhardware/compat)**

Use Valve's criteria to check controller input, text readability, launch behavior and platform compatibility. Review the result and any compatibility notes in Steamworks before accepting the public rating or requesting a re-review.

Tags: `Steamworks` · `Steam Deck` · `Steam Machine` · `Controller support`. Source reviewed: 2026-12-03.

**[Unreal Engine · Localize Game Text](https://dev.epicgames.com/documentation/unreal-engine/localization-tools-in-unreal-engine)**

Add a target culture to the Game localization target and gather the project’s text. Export a PO file, translate a visible menu label, then import and compile it. Repeat after changing the source text and inspect which entries need review. Epic also documents the Translation Editor for editing entries inside Unreal.

Tags: `Unreal Engine` · `Localization` · `PO files`. Source reviewed: 2026-12-03.

**[itch.io · Publish a Playable HTML5 Build](https://itch.io/docs/creators/html5)**

For a multi-file build, put index.html at the root of a ZIP and keep asset references relative. Upload it to an HTML project, configure the embedded viewport or fullscreen launcher, and play through the first scene on the project page. A self-contained HTML file can also be uploaded on its own.

Tags: `itch.io` · `HTML5` · `Web publishing`. Source reviewed: 2026-12-03.

**[Steamworks · Deliver a Build with SteamPipe](https://partner.steamgames.com/doc/sdk/uploading)**

Start with the app and depot build-script examples in Valve’s guide. Set Preview to inspect the file list locally. A Steamworks partner with the application’s build permissions can then upload the real build and assign it to a private branch. Opt into that branch in the Steam client and check the installed files before a public release.

Tags: `Steamworks` · `SteamPipe` · `Release branches` · `Desktop builds`. Source reviewed: 2026-12-03. Further reading: [Set up a Steam beta branch](https://partner.steamgames.com/doc/store/application/branches)

</details>

### Tutorial

| Resource | Purpose and scope | Collection | Stages |
| --- | --- | --- | --- |
| [Unity 6.6 · Deploy a compressed Web build](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/webgl/building-distribution/deploying) | Serve a gzip or Brotli build with the headers required for fast startup in the browser. | Guides & examples | Shipping |
| [Unity 6.6 · Build and sign an iOS player](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/iphone/ios-building-and-delivering/build-process) | Generate the Xcode project from Unity and run a signed build on an Apple device. | Guides & examples | Shipping |
| [Unreal 5.9 · Package a desktop game](https://dev.epicgames.com/documentation/en-us/unreal-engine/packaging-your-project) | Cook project assets, select the default map and package a standalone build for desktop. | Guides & examples | Shipping |
| [Ren’Py · Package a visual novel for desktop](https://www.renpy.org/doc/html/build.html) | Generate desktop download packages and control which project files the launcher includes. | Guides & examples | Shipping |
| [GameCI · Produce Unity build artifacts](https://game.ci/docs/github/builder/) | Turn a Unity repository into a repeatable build that publishes a downloadable artifact. | Guides & examples | Coding / Shipping |
| [Steamworks · Release a Steam Playtest](https://partner.steamgames.com/doc/features/playtest) | Set up a playtest app, deliver its build and control when players can join. | Guides & examples | Shipping |
| [TestFlight · Share a beta with an external group](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers) | Create a tester group in App Store Connect, attach a build and share the approved beta. | Guides & examples | Shipping |
| [Google Play · Deliver a build to a test track](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en) | Upload an Android App Bundle and choose a test track for the audience you want. | Guides & examples | Shipping |
| [CrazyGames · Preview a build and enter Basic Launch](https://docs.crazygames.com/#launching-on-crazygames) | Preview a Web build in its publishing environment and prepare the first submission. | Guides & examples | Shipping |
| [Poki · Upload a prototype and prepare for release](https://developers.poki.com/guide/adding-your-game) | Upload a Web prototype, preview the submission requirements and follow the platform’s review stages. | Guides & examples | Shipping |
| [Roblox · Publish a start place and choose its audience](https://create.roblox.com/docs/production/publishing/publish-games-and-places) | Publish a project from Studio, then set who can access its start place. | Guides & examples | Shipping |
| [Ren’Py · Translate dialogue, menus and fonts](https://www.renpy.org/doc/html/translation.html) | Generate translation files and test a language switch with localized text and assets. | Guides & examples | Assets / Shipping |
| [Cocos Creator · Build a WeChat Mini Game](https://docs.cocos.com/creator/3.8/manual/en/editor/publish/publish-wechatgame.html) | Package a Cocos Creator 3.8 LTS scene as a WeChat Mini Game and open the build in WeChat DevTools for a preview. | Guides & examples | Shipping |
| [Godot · Export an Android Game](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html) | Install a debug build on an Android device, then export a signed Android App Bundle for a Play submission. | Guides & examples | Shipping |

<details>
<summary>Inputs, outputs, limitations, and further reading</summary>

**[Unity 6.6 · Deploy a compressed Web build](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/webgl/building-distribution/deploying)**

Choose a Web Player compression option and examine the resulting files. Use Unity’s server configuration samples to set matching Content-Encoding and WebAssembly response types, or enable the documented decompression fallback if your host cannot set those headers.

Tags: `Unity 6.6` · `Web build` · `Brotli` · `Hosting`. Source reviewed: 2026-12-03. Further reading: [Server configuration samples](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/webgl/building-distribution/server-configuration-code-samples)

**[Unity 6.6 · Build and sign an iOS player](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/iphone/ios-building-and-delivering/build-process)**

Install the iOS build module, select an iOS build profile and generate the project. Configure the bundle identifier and signing team in the supported Unity/Xcode workflow, then confirm a device can install and launch the app before submitting a build.

Tags: `Unity 6.6` · `iOS` · `Xcode` · `Code signing`. Source reviewed: 2026-12-03. Further reading: [iOS environment setup](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/iphone/getting-started/ios-environment-setup)

**[Unreal 5.9 · Package a desktop game](https://dev.epicgames.com/documentation/en-us/unreal-engine/packaging-your-project)**

Follow the packaging tutorial for a supported desktop target. Set the Game Default Map, compare Development and Shipping configurations and launch the staged executable. Check that the built game opens the intended scene and includes the player-facing exit control.

Tags: `Unreal Engine 5.9` · `Cooking` · `Shipping build` · `Desktop`. Source reviewed: 2026-12-03.

**[Ren’Py · Package a visual novel for desktop](https://www.renpy.org/doc/html/build.html)**

Use Build Distributions in the launcher and compare platform-specific downloads with the package designed for store delivery. Check file classification rules, use archives for assets where appropriate and launch the resulting package on its target platform.

Tags: `Ren’Py 8.6` · `Visual novels` · `Packaging` · `Desktop`. Source reviewed: 2026-12-03.

**[GameCI · Produce Unity build artifacts](https://game.ci/docs/github/builder/)**

Start from GameCI’s builder workflow. Choose the Unity version and target platform, configure the licensed build environment, and retain the build output with an artifact upload step. Open the first successful workflow run and download its package.

Tags: `GameCI` · `Unity` · `GitHub Actions` · `Build automation`. Source reviewed: 2026-12-03. Further reading: [Unity Builder source](https://github.com/game-ci/unity-builder)

**[Steamworks · Release a Steam Playtest](https://partner.steamgames.com/doc/features/playtest)**

Create the Playtest app associated with the main game, set up its build and store requirements, and decide between limited and open signups. Review the controls to grant more access or stop the playtest while retaining the main game's store page.

Tags: `Steamworks` · `Playtest` · `PC distribution` · `Beta builds`. Source reviewed: 2026-12-03. Further reading: [Steam build and branch guide](https://partner.steamgames.com/doc/sdk/uploading)

**[TestFlight · Share a beta with an external group](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers)**

Add the build and beta details to an external group, then follow the first-build TestFlight review flow. After approval, distribute through email invites or a public link and check that testers can install the intended build.

Tags: `Apple` · `App Store Connect` · `TestFlight` · `Mobile distribution`. Source reviewed: 2026-12-03. Further reading: [TestFlight overview](https://developer.apple.com/testflight/)

**[Google Play · Deliver a build to a test track](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en)**

Compare internal, closed and open tracks. For a small first group, create an internal release, assign testers and share the opt-in address. Use the Console to confirm the track and latest version available to the group.

Tags: `Google Play` · `Android App Bundle` · `Release tracks` · `Mobile distribution`. Source reviewed: 2026-12-03.

**[CrazyGames · Preview a build and enter Basic Launch](https://docs.crazygames.com/#launching-on-crazygames)**

Open the developer preview, check desktop and mobile behavior, and prepare the description, controls and covers needed for submission. The official guide explains the Basic Launch and Full Launch stages and what developers submit at each step.

Tags: `CrazyGames` · `Browser games` · `Store submission` · `Preview build`. Source reviewed: 2026-12-03. Further reading: [Game submission requirements](https://docs.crazygames.com/requirements/intro/)

**[Poki · Upload a prototype and prepare for release](https://developers.poki.com/guide/adding-your-game)**

Prepare a build for desktop, tablet and mobile. Follow the publisher’s upload instructions and use their Inspector before requesting the first round of player feedback. Review the stages that precede the request for global release.

Tags: `Poki` · `Browser games` · `Prototype distribution` · `Store submission`. Source reviewed: 2026-12-03. Further reading: [Path from playtesting to review](https://developers.poki.com/guide/how-testing-works)

**[Roblox · Publish a start place and choose its audience](https://create.roblox.com/docs/production/publishing/publish-games-and-places)**

Follow the Creator Hub walkthrough to save the first place to the cloud and configure its audience. Use the publisher’s current documentation to distinguish an editor-only game, limited playtester access and a public release. Verify that permissions match the intended audience.

Tags: `Roblox Studio` · `Places` · `Audience controls` · `Store submission`. Source reviewed: 2026-12-03. Further reading: [Configure games and places](https://create.roblox.com/docs/projects/configure-games)

**[Ren’Py · Translate dialogue, menus and fonts](https://www.renpy.org/doc/html/translation.html)**

In the Ren’Py launcher, generate one language’s files and inspect the blocks for dialogue and interface strings. Add a translated line and a locale-specific font or image, then switch language in-game and check that both the text and layout render as expected.

Tags: `Ren’Py 8.6` · `Localization` · `Visual novels` · `Fonts`. Source reviewed: 2026-12-03.

**[Cocos Creator · Build a WeChat Mini Game](https://docs.cocos.com/creator/3.8/manual/en/editor/publish/publish-wechatgame.html)**

Use your own scene or start with the Hello World cube. Set the path to WeChat DevTools in Creator, select the WeChat Game build target and enter the mini game’s AppID. After building, check that project.config.json contains that AppID and game.json contains the selected orientation. Run the preview in DevTools. Public release goes through WeChat’s submission and review process.

Tags: `Cocos Creator` · `WeChat Mini Games` · `Build configuration` · `WeChat DevTools`. Source reviewed: 2026-12-03. Further reading: [Hello World starter scene](https://docs.cocos.com/creator/3.8/manual/en/getting-started/helloworld/) · [Chinese build guide](https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-wechatgame.html)

**[Godot · Export an Android Game](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html)**

Configure the Android tools and an export preset for the project. Use an APK for the device check. For an AAB, install the Gradle build template, select the release keystore, and clear Export With Debug. The guide covers the build and signing steps. The store submission happens in Play Console.

Tags: `Godot` · `Android` · `Release signing`. Source reviewed: 2026-12-03. Further reading: [Android Gradle build setup](https://docs.godotengine.org/en/stable/tutorials/export/android_gradle_build.html)

</details>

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

## Further reading and practice

- [Agents: models, harnesses, skills, and MCP](../ecosystem/agents.md)
- [Engine ecosystems: documentation, source, tests, and community practice](../ecosystem/engines.md)
- [AI for 2D and 3D: evaluation versions, asset pipelines, and release boundaries](../ecosystem/2d-3d-development.md)
- [World models: code state, hybrid rendering, video simulation, and explicit 3D](../ecosystem/world-models.md)
- [Three.js prototype: replaying a route after a rule change](../guides/practical-guide.md)

## Maintenance

Edit only `data/segments/*.json` for catalog content. Run `npm run build` to regenerate the list and website, and `npm run check` to validate the data and generated outputs. There is no automatic scraping or scheduled updating. Code, weights, data, and services may have different licenses; read the relevant official terms before use. External projects belong to their respective authors.
