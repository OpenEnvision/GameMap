import type { AgentGameResource } from "./agentGameTypes";

// Source review only. Each skill links to the instructions and supporting material.
export const gameAgentSkills: AgentGameResource[] = [
  {
    id: "openai-game-playtest",
    title: "Game Studio · browser playtesting",
    kind: "skill",
    purpose: "create",
    agents: ["codex"],
    engine: "Web · Canvas / WebGL",
    summary:
      "Check a complete run from the first input through pause, failure and restart. Compare screenshots to spot a blocked playfield or a camera that keeps moving behind a menu.",
    sourceUrl:
      "https://github.com/openai/plugins/tree/main/plugins/game-studio",
    codeUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/skills/game-playtest/SKILL.md",
    evidenceUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/references/playtest-checklist.md",
    codeType: "instructions",
    codeScope:
      "The Codex game-playtest skill pairs browser actions with the Game Studio checklist for desktop and mobile. It covers focus changes, pointer lock, viewport changes and 3D collision alignment.",
    limitations:
      "Use a running browser build. Automated checks need Playwright or an equivalent driver. For an unpredictable scene, replay the input manually and keep screenshots of the failure.",
    publisher: "OpenAI",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "gamedev-npc-decisions",
    title: "NPC decisions · behavior trees and utility AI",
    kind: "skill",
    purpose: "create",
    agents: [
      "codex",
      "claude-code",
      "gemini-cli",
      "cursor",
      "copilot",
      "cline",
      "windsurf",
      "kiro",
    ],
    engine: "Engine-neutral · NPC AI",
    summary:
      "Trace why an NPC restarts an action every frame or keeps changing its mind. Test what happens to a running action when a higher priority takes over.",
    sourceUrl: "https://github.com/gamedev-skills/awesome-gamedev-agent-skills",
    codeUrl:
      "https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/ai-behavior-trees-utility-ai/SKILL.md",
    evidenceUrl:
      "https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/ai-behavior-trees-utility-ai/references/behavior-tree-core.md",
    codeType: "instructions",
    codeScope:
      "The ai-behavior-trees-utility-ai skill covers shared state, interruption and response curves. Its C# probe counts ticks and resets, so a test can detect an action that never gets to finish.",
    limitations:
      "Keep the companion references with the skill. Adapt the examples to the project’s test runner and update cadence. Navigation and perception are separate systems.",
    publisher: "gamedev-skills",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "wyrd-interactive-fiction",
    title: "Wyrd AI · natural-language adventures",
    kind: "skill",
    purpose: "create",
    agents: ["codex"],
    engine: "Web · Python / OpenAI API",
    summary:
      "Let players type a command while the story graph controls the outcome. The model can select an allowed action or reply without advancing the scene.",
    sourceUrl: "https://github.com/acatovic/wyrd-ai",
    codeUrl:
      "https://github.com/acatovic/wyrd-ai/blob/main/.agents/skills/interactive-fiction-studio/SKILL.md",
    evidenceUrl: "https://github.com/acatovic/wyrd-ai/blob/main/README.md",
    codeType: "mixed",
    codeScope:
      "The interactive-fiction-studio skill for Codex includes a Python project generator and browser player. Authored actions govern inventory, flags and scene transitions. Audio and illustrations are optional.",
    limitations:
      "Keep the scripts and browser runtime together. Natural-language input needs Python 3.10+ and an OpenAI API key. The model receives scene and transcript context. Generating voice or music needs separate ElevenLabs access.",
    publisher: "acatovic",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "nice-wolf-unity-npc-behavior",
    title: "NPC perception and decisions in Unity",
    kind: "skill",
    purpose: "create",
    agents: ["claude-code"],
    engine: "Unity 6.3 LTS · C#",
    summary:
      "Give two NPCs the same observations but different reactions. A guard and a civilian can share a sensor while choosing their own actions.",
    sourceUrl: "https://github.com/Nice-Wolf-Studio/unity-claude-skills",
    codeUrl:
      "https://github.com/Nice-Wolf-Studio/unity-claude-skills/blob/main/skills/unity-npc-behavior/SKILL.md",
    evidenceUrl:
      "https://github.com/Nice-Wolf-Studio/unity-claude-skills/blob/main/README.md",
    codeType: "instructions",
    codeScope:
      "The C# examples separate perception, decision and execution. Sphere queries use a reusable buffer, and layer masks distinguish possible targets from obstacles.",
    limitations:
      "Targets Unity 6.3 LTS. The skill assumes companion guidance on physics queries, state machines and game architecture. Configure layers and buffer capacity for the scene and test dense groups for missed targets.",
    publisher: "Nice Wolf Studio",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "divergent-godot-navigation",
    title: "Godot · NPC navigation and path recovery",
    kind: "skill",
    purpose: "create",
    agents: [
      "cursor",
      "claude-code",
      "codex",
      "windsurf",
      "gemini-cli",
      "copilot",
      "opencode",
    ],
    engine: "Godot 4.7+ · GDScript",
    summary:
      "Diagnose NPCs that start before the navigation map is ready, jitter near a destination or get stuck around moving obstacles.",
    sourceUrl: "https://github.com/thedivergentai/Game-Dev-Agentic-Skills",
    codeUrl:
      "https://github.com/thedivergentai/Game-Dev-Agentic-Skills/blob/main/skills/godot-navigation-pathfinding/SKILL.md",
    evidenceUrl:
      "https://github.com/thedivergentai/Game-Dev-Agentic-Skills/blob/main/README.md",
    codeType: "instructions",
    codeScope:
      "The navigation skill covers NavigationAgent2D and NavigationAgent3D. It directs different failures to companion GDScript examples for stuck detection, dynamic baking and avoidance.",
    limitations:
      "The repository targets Godot 4.7+ and documents installation by individual skill. Use a compatible skill host and keep the scripts directory. Some examples use 2D APIs, so verify the equivalent 3D nodes, collision sizes and baked map in your scene.",
    publisher: "Divergent AI",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "kaggle-openspiel-games",
    title: "Kaggle · OpenSpiel game environments",
    kind: "skill",
    purpose: "create",
    agents: ["agent-neutral"],
    engine: "OpenSpiel · Kaggle Environments / Python",
    summary:
      "Turn a game into an environment for AI matches. Map observations and legal actions, run a complete random-agent match and test individual turns.",
    sourceUrl: "https://github.com/Kaggle/kaggle-environments",
    codeUrl:
      "https://github.com/Kaggle/kaggle-environments/blob/master/.agents/skills/onboard-open-spiel-game/SKILL.md",
    evidenceUrl:
      "https://github.com/Kaggle/kaggle-environments/blob/master/kaggle_environments/envs/open_spiel_env/open_spiel_env.py",
    codeType: "instructions",
    codeScope:
      "The onboard-open-spiel-game guide covers registration in GAMES_LIST, optional proxies and custom Python games. The linked interpreter shows how Kaggle hosts multiple games with the same wrapper.",
    limitations:
      "Use this repository-specific guide inside a Kaggle Environments checkout with the OpenSpiel dependencies. It assumes the project’s file layout. Clients that require skill front matter may need to open the file manually.",
    publisher: "Kaggle",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "openai-phaser-2d",
    title: "Game Studio · Phaser 2D gameplay",
    kind: "skill",
    purpose: "create",
    agents: ["codex"],
    engine: "Phaser · Web / TypeScript / Vite",
    summary:
      "Build a 2D game in which an input changes the simulation before a Phaser scene updates the sprites, camera and HUD.",
    sourceUrl:
      "https://github.com/openai/plugins/tree/main/plugins/game-studio",
    codeUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/skills/phaser-2d-game/SKILL.md",
    evidenceUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/references/phaser-architecture.md",
    codeType: "instructions",
    codeScope:
      "The phaser-2d-game skill and architecture note show where to keep rules, input bindings, scene transitions and the asset manifest. A reset can then replace the game state without rebuilding the interface.",
    limitations:
      "Use the Phaser track in the Codex Game Studio plugin with TypeScript and Vite. Supply the art and project dependencies, then check input and sprite timing in the browser.",
    publisher: "OpenAI",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "openai-three-webgl",
    title: "Game Studio · Three.js game runtime",
    kind: "skill",
    purpose: "create",
    agents: ["codex"],
    engine: "Three.js · WebGL / Rapier",
    summary:
      "Connect a GLB scene to a controllable camera and a physics world. Keep the simulation independent of drawing so that the same input can be replayed.",
    sourceUrl:
      "https://github.com/openai/plugins/tree/main/plugins/game-studio",
    codeUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/skills/three-webgl-game/SKILL.md",
    evidenceUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/references/three-webgl-architecture.md",
    codeType: "instructions",
    codeScope:
      "The three-webgl-game skill covers loaders, the render loop and WebGL diagnostics. Its reference separates Three.js scene objects from Rapier bodies and colliders.",
    limitations:
      "Designed for direct control in a TypeScript or Vite project. Add Rapier for physics when needed. For React-managed scenes, use the separate React Three Fiber skill.",
    publisher: "OpenAI",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "pxl-pixel-art-skill",
    title: "pxl · editable pixel sprites and tiles",
    kind: "skill",
    purpose: "create",
    agents: ["claude-code", "codex", "cursor"],
    engine: "2D pixel art · Node.js",
    summary:
      "Describe sprites, tiles and palette variants in JavaScript, render them locally and correct individual pixels against a magnified preview.",
    sourceUrl: "https://github.com/crsolver/claude-pxl",
    codeUrl: "https://github.com/crsolver/claude-pxl/blob/main/SKILL.md",
    evidenceUrl: "https://github.com/crsolver/claude-pxl/blob/main/README.md",
    codeType: "mixed",
    codeScope:
      "The pxl-pixel-art skill uses .px.js files and the bundled CLI. It shows selective builds, coordinate-labelled text previews and a live browser viewer. The project exports PNGs, sprite sheets with JSON and animated GIFs.",
    limitations:
      "Requires Node.js 22.18 or newer. Codex and Cursor need explicit paths to the skill and CLI. Use trusted art scripts. Handle import and collisions in the target engine.",
    publisher: "crsolver",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "gamedev-procedural-levels",
    title: "Procedural levels · seeds and reachability",
    kind: "skill",
    purpose: "create",
    agents: [
      "codex",
      "claude-code",
      "gemini-cli",
      "cursor",
      "copilot",
      "cline",
      "windsurf",
      "kiro",
    ],
    engine: "Engine-neutral · Python",
    summary:
      "Generate a dungeon from a seed, check whether the exit is reachable and replay a failing layout after changing the generator.",
    sourceUrl: "https://github.com/gamedev-skills/awesome-gamedev-agent-skills",
    codeUrl:
      "https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/procedural-gen/SKILL.md",
    evidenceUrl:
      "https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/procedural-gen/references/dungeon-generation.md",
    codeType: "instructions",
    codeScope:
      "The procedural-gen skill uses Python examples for room placement, corridors, caves and wave function collapse. It checks connectivity and compares map digests across processes.",
    limitations:
      "Use a stable random number generator for shared seeds. The examples check the grid. Player size, locked doors and movement rules need separate tests in the game.",
    publisher: "gamedev-skills",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "yuki-game-balance",
    title: "Game balance · economy and progression",
    kind: "skill",
    purpose: "create",
    agents: ["agent-neutral"],
    engine: "Engine-neutral",
    summary:
      "Model how long players need to afford an upgrade. Vary the reward rate and price, then compare the results across different ways of playing.",
    sourceUrl: "https://github.com/Yuki001/game-dev-skills",
    codeUrl:
      "https://github.com/Yuki001/game-dev-skills/blob/main/skills/game-balance-analysis/SKILL.md",
    evidenceUrl:
      "https://github.com/Yuki001/game-dev-skills/blob/main/skills/game-balance-analysis/references/simulation-and-tooling.md",
    codeType: "instructions",
    codeScope:
      "The game-balance-analysis skill guides the agent through model design, parameter sweeps and comparisons between proposed changes. Its tooling notes distinguish quick calculations from reusable simulations.",
    limitations:
      "Bring the current rules, targets and player assumptions. The agent builds a model for the project. Check predictions against playtests or telemetry before making a balance change.",
    publisher: "Yuki001",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "gamedev-dialogue-systems",
    title: "NPC dialogue · choices and conditions",
    kind: "skill",
    purpose: "create",
    agents: [
      "codex",
      "claude-code",
      "gemini-cli",
      "cursor",
      "copilot",
      "cline",
      "windsurf",
      "kiro",
    ],
    engine: "Engine-neutral · Ink / Yarn Spinner / JSON",
    summary:
      "Trace a conversation across branches and catch missing destinations or choices that disappear after a variable changes.",
    sourceUrl: "https://github.com/gamedev-skills/awesome-gamedev-agent-skills",
    codeUrl:
      "https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/dialogue-systems/SKILL.md",
    evidenceUrl:
      "https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/dialogue-systems/references/runner.md",
    codeType: "instructions",
    codeScope:
      "The dialogue-systems skill shows how Ink and Yarn Spinner express conditions. Its alternative JSON runner uses a Python example for variable updates, line IDs, localization and graph validation.",
    limitations:
      "Choose the runtime that fits the project and include its companion references. Test paths with saved player state. The developer supplies the dialogue and the in-game interface.",
    publisher: "gamedev-skills",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "openai-sprite-pipeline",
    title: "Game Studio · sprite animation cleanup",
    kind: "skill",
    purpose: "create",
    agents: ["codex"],
    engine: "Web · 2D sprites / Python / Pillow",
    summary:
      "Use one approved pose to produce an animation strip, then align the feet and scale across frames to prevent a character from jumping in place.",
    sourceUrl:
      "https://github.com/openai/plugins/tree/main/plugins/game-studio",
    codeUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/skills/sprite-pipeline/SKILL.md",
    evidenceUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/scripts/normalize_sprite_strip.py",
    codeType: "mixed",
    codeScope:
      "The sprite-pipeline skill includes a Python workflow for preparing the edit canvas, normalizing a horizontal strip and making a preview sheet. The normalizer uses a common scale and bottom-center anchor.",
    limitations:
      "Keep the Game Studio scripts with the skill. Normalization needs Python and Pillow. Generating new frames needs a separate image tool. Inspect the loop in the game before shipping.",
    publisher: "OpenAI",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "tripo-game-asset-skill",
    title: "Tripo · mesh budgets for 3D games",
    kind: "skill",
    purpose: "create",
    agents: ["deepseek-harness"],
    engine: "Tripo · DeepSeek Harness",
    summary:
      "Choose mesh topology and face limits for mobile props or desktop models and plan rig checks for animated characters.",
    sourceUrl: "https://github.com/Tripo-Developer/Tripo3D-Plugin-dsh",
    codeUrl:
      "https://github.com/Tripo-Developer/Tripo3D-Plugin-dsh/blob/master/plugin/skills/tripo-game-asset/SKILL.md",
    evidenceUrl:
      "https://github.com/Tripo-Developer/Tripo3D-Plugin-dsh/blob/master/README.md",
    codeType: "instructions",
    codeScope:
      "The tripo-game-asset skill builds on tripo-3d. Its recipes compare mobile, desktop and animation presets, explain texture options and outline rig checks and motion retargeting.",
    limitations:
      "Requires DeepSeek Harness, shell access, the current tripo-cli and a Tripo account for the selected region. Generation spends credits. Confirm the plan before submission and verify the exported mesh in the target engine.",
    publisher: "Tripo",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "elevenlabs-sound-effects-skill",
    title: "ElevenLabs · game sound effects and ambience",
    kind: "skill",
    purpose: "create",
    agents: ["agent-neutral"],
    engine: "ElevenLabs Sound Effects API",
    summary:
      "Generate a short interface chime or looping environmental audio from text and adjust how closely the result follows the prompt.",
    sourceUrl: "https://github.com/elevenlabs/skills",
    codeUrl:
      "https://github.com/elevenlabs/skills/blob/main/sound-effects/SKILL.md",
    evidenceUrl: "https://github.com/elevenlabs/skills/blob/main/README.md",
    codeType: "instructions",
    codeScope:
      "The sound-effects skill includes Python, JavaScript and CLI examples for the hosted service, with duration, loop and prompt influence controls and examples of API error handling.",
    limitations:
      "Requires internet access, an ElevenLabs API key and a compatible Agent Skills client. Generated audio still needs listening checks for loop seams and volume before integration.",
    publisher: "ElevenLabs",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "yuki-game-design-review",
    title: "Game design review · player choices",
    kind: "skill",
    purpose: "create",
    agents: ["agent-neutral"],
    engine: "Engine-neutral",
    summary:
      "Turn a concern about a mechanic or puzzle into a testable question. Identify which choice matters, why it might fail and what a short playtest should reveal.",
    sourceUrl: "https://github.com/Yuki001/game-dev-skills",
    codeUrl:
      "https://github.com/Yuki001/game-dev-skills/blob/main/skills/game-design-review/SKILL.md",
    evidenceUrl:
      "https://github.com/Yuki001/game-dev-skills/blob/main/README.md",
    codeType: "instructions",
    codeScope:
      "The self-contained game-design-review skill works from a concept, design document, prototype or playtest notes. It asks for evidence, trade-offs and a small experiment to inform the next revision.",
    limitations:
      "Provide a concrete design decision and the intended experience. Treat predicted player reactions as hypotheses until they have been observed.",
    publisher: "Yuki001",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "openai-game-ui",
    title: "Game Studio · HUD and menu design",
    kind: "skill",
    purpose: "create",
    agents: ["codex"],
    engine: "Web · DOM / Canvas / WebGL",
    summary:
      "Decide which indicators must stay visible during play and which can move into a menu. Check that touch controls leave the action visible.",
    sourceUrl:
      "https://github.com/openai/plugins/tree/main/plugins/game-studio",
    codeUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/skills/game-ui-frontend/SKILL.md",
    evidenceUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/references/frontend-prompts.md",
    codeType: "instructions",
    codeScope:
      "The game-ui-frontend skill uses camera position, player actions and screen size to place HUD elements. Its companion prompts cover overlays, menu states and responsive layouts.",
    limitations:
      "Designed for browser interfaces with DOM text over a game canvas. Review actual gameplay at phone and desktop sizes, including input focus when opening and closing overlays.",
    publisher: "OpenAI",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "jrejaud-playtest-recordings",
    title: "Claude Code · playtest recording review",
    kind: "skill",
    purpose: "create",
    agents: ["claude-code"],
    engine: "Engine-neutral · FFmpeg / Whisper",
    summary:
      "Turn a narrated playtest into a list of issues with timestamps and screenshots. Review the list before asking the agent to fix and replay each case.",
    sourceUrl: "https://github.com/jrejaud/claude-game-playtest-skills",
    codeUrl:
      "https://github.com/jrejaud/claude-game-playtest-skills/blob/main/plugins/game-playtest-skills/skills/game-playtest/SKILL.md",
    evidenceUrl:
      "https://github.com/jrejaud/claude-game-playtest-skills/blob/main/README.md",
    codeType: "mixed",
    codeScope:
      "The game-playtest skill pairs a recording ingestion script with a review template. It can align input and state logs with the video and includes examples for Godot and mGBA.",
    limitations:
      "Use the Claude Code plugin with FFmpeg and a Whisper-compatible transcription tool. Supply a recording you can share. The optional recorder targets macOS, and game-specific replay needs a controllable build.",
    publisher: "jrejaud",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "summer-sprite-sheet-skill",
    title: "Summer Engine · character sprite sheets",
    kind: "skill",
    purpose: "create",
    agents: ["cursor", "claude-code", "windsurf", "codex"],
    engine: "Summer Engine · AnimatedSprite2D",
    summary:
      "Turn a reference pose into a walk or idle cycle, slice the sheet into frames and connect the animation to an AnimatedSprite2D node.",
    sourceUrl: "https://github.com/SummerEngine/summer",
    codeUrl:
      "https://github.com/SummerEngine/summer/blob/main/plugins/claude/skills/sprite-sheet/SKILL.md",
    evidenceUrl: "https://github.com/SummerEngine/summer/blob/main/README.md",
    codeType: "instructions",
    codeScope:
      "The sprite-sheet skill compares reference-guided frame generation, automatic grid slicing and hand-drawn frames. It maps the results into a SpriteFrames resource and describes how to attach it to a scene.",
    limitations:
      "Summer cloud generation requires sign-in and uses credits. Local engine setup uses Node.js 22 or newer. Check poses and lighting across frames, since automatic slicing cannot repair inconsistent drawings.",
    publisher: "Summer Engine",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "smanaton-bevy-ecs",
    title: "Bevy · gameplay systems and update order",
    kind: "skill",
    purpose: "create",
    agents: ["claude-code"],
    engine: "Bevy 0.19 · Rust",
    summary:
      "Break a gameplay feature into ECS components and systems, then decide which changes must be visible before the next system runs.",
    sourceUrl: "https://github.com/smanaton/bevy-skill",
    codeUrl: "https://github.com/smanaton/bevy-skill/blob/main/bevy/SKILL.md",
    evidenceUrl: "https://github.com/smanaton/bevy-skill/blob/main/README.md",
    codeType: "instructions",
    codeScope:
      "The skill groups systems into plugins and walks through update dependencies, message handling and the Mesh3d and MeshMaterial3d components. The README documents the /bevy command in Claude Code.",
    limitations:
      "Requires Rust, Cargo and a Bevy project. The reference targets Bevy 0.19. Check message, query and rendering APIs against the version in Cargo.toml before adapting the examples.",
    publisher: "smanaton",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "terminal-skills-babylonjs",
    title: "Babylon.js · 3D scenes and Havok physics",
    kind: "skill",
    purpose: "create",
    agents: ["claude-code", "codex", "gemini-cli", "cursor"],
    engine: "Babylon.js 9 · Web / Havok",
    summary:
      "Build a browser scene with a camera, load a glTF model and give objects physical behavior with Havok.",
    sourceUrl: "https://github.com/TerminalSkills/skills",
    codeUrl:
      "https://github.com/TerminalSkills/skills/blob/main/skills/babylonjs/SKILL.md",
    evidenceUrl: "https://github.com/TerminalSkills/skills/blob/main/README.md",
    codeType: "instructions",
    codeScope:
      "TypeScript examples cover the render loop, model loading, HavokPlugin initialization, PhysicsAggregate bodies and a WebGL fallback when WebGPU is unavailable.",
    limitations:
      "Targets Babylon.js 9 ES modules with a bundler such as Vite. The physics example additionally needs @babylonjs/havok and WebAssembly SIMD. The model files and browser runtime are separate.",
    publisher: "Terminal Skills",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "chrislaupama-threejs-game-studio",
    title: "Three.js Game Studio · browser gameplay loop",
    kind: "skill",
    purpose: "create",
    agents: ["agent-neutral"],
    engine: "Three.js · Web / TypeScript",
    summary:
      "Prototype a browser game with a fixed simulation step, collision proxies, desktop and touch input, and restartable win and loss states.",
    sourceUrl: "https://github.com/chrislaupama/threejs-game-studio",
    codeUrl:
      "https://github.com/chrislaupama/threejs-game-studio/blob/main/SKILL.md",
    evidenceUrl:
      "https://github.com/chrislaupama/threejs-game-studio/blob/main/README.md",
    codeType: "mixed",
    codeScope:
      "The root skill selects WebGL or WebGPU references and specifies the update order. The README documents the starter project, Three.js version probe and Playwright checks.",
    limitations:
      "The author documents the skills CLI and $threejs-game-studio without guaranteeing a particular client. Local checks need npm dependencies and a browser. The starter and Playwright server share port 5188 by default.",
    publisher: "chrislaupama",
    official: false,
    reviewed: "2026-12-12",
  },
  {
    id: "openai-react-three-fiber",
    title: "Game Studio · React Three Fiber scenes",
    kind: "skill",
    purpose: "create",
    agents: ["codex"],
    engine: "Three.js · React Three Fiber / WebGL",
    summary:
      "Keep a React menu and a playable 3D scene in sync while avoiding a full interface update on every animation frame.",
    sourceUrl:
      "https://github.com/openai/plugins/tree/main/plugins/game-studio",
    codeUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/skills/react-three-fiber-game/SKILL.md",
    evidenceUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/references/react-three-fiber-stack.md",
    codeType: "instructions",
    codeScope:
      "The react-three-fiber-game skill assigns ownership of simulation data, scene objects and UI state. The stack reference covers Drei helpers, physics bindings and postprocessing.",
    limitations:
      "For existing React apps using Three.js through React Three Fiber. Install compatible packages and profile the result. A plain Three.js project can use the WebGL runtime skill instead.",
    publisher: "OpenAI",
    official: true,
    reviewed: "2026-12-12",
  },
  {
    id: "openai-web-3d-assets",
    title: "Game Studio · 3D asset delivery",
    kind: "skill",
    purpose: "create",
    agents: ["codex"],
    engine: "Blender · Web / GLB / glTF 2.0",
    summary:
      "Prepare a Blender model for a web game and check scale, collision, texture size and detail levels after export.",
    sourceUrl:
      "https://github.com/openai/plugins/tree/main/plugins/game-studio",
    codeUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/skills/web-3d-asset-pipeline/SKILL.md",
    evidenceUrl:
      "https://github.com/openai/plugins/blob/main/plugins/game-studio/references/web-3d-asset-pipeline.md",
    codeType: "instructions",
    codeScope:
      "The web-3d-asset-pipeline skill follows a model from scene cleanup to GLB packaging, compression and a loading check in the target renderer. It separates render geometry from collision proxies.",
    limitations:
      "Use the referenced export and compression tools separately. Test decoder support and material appearance in the target browser before replacing the original asset.",
    publisher: "OpenAI",
    official: true,
    reviewed: "2026-12-12",
  },
];
