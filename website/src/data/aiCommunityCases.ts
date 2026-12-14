import type { LearningPath } from './learningTypes'

export const aiCommunityCases: LearningPath[] = [
  {
    "id": "shift-change",
    "title": "Shift Change",
    "description": "Deliver crates with warehouse robots that replay their earlier shifts. Time each route so one robot holds a gate open for the next.",
    "engine": "HTML5 Canvas · JavaScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Jerrykimo credits Claude Code with programming, level design, and text. This entry uses a gameplay frame, not the generated store artwork.",
    "steps": [
      "Start First Day in the browser and move the crate toward the truck.",
      "Try a later puzzle and use an earlier robot's replay to hold a door open.",
      "Read the project notes for the shift rules and audio credits."
    ],
    "tutorial": {
      "label": "Read the creator’s project notes",
      "url": "https://github.com/jerrykimo/shift-change/blob/089b10ee67543cea810eeb0b003a968650133962/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Shift Change",
      "url": "https://jerrykimo.itch.io/shift-change",
      "kind": "playable",
      "note": "Author-hosted itch.io build rendered in a sandboxed cloud browser on 2026-12-14. Started First Day and reached the Delivered result after three effective Right inputs."
    },
    "source": {
      "label": "Open the project repository",
      "url": "https://github.com/jerrykimo/shift-change",
      "scope": "complete-project",
      "note": "MIT-licensed code. The author lists separate terms for the music and sound effects."
    },
    "evidence": {
      "label": "Read the creator’s AI disclosure",
      "url": "https://jerrykimo.itch.io/shift-change",
      "note": "The itch.io page contains an explicit disclosure from the creator."
    },
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "midnight-switchline",
    "title": "Midnight Switchline",
    "description": "Drive a night mail train, switch tracks, and line up with stops to make deliveries.",
    "engine": "HTML5 · JavaScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "The creator credits Codex for development assistance and separately discloses an ImageGen store cover. The preview is a gameplay screenshot, not the cover.",
    "steps": [
      "Open the browser build and select Depart.",
      "Use Shift to change tracks and watch how the route aligns with the stops.",
      "Read the project notes for the controls and author disclosures."
    ],
    "tutorial": {
      "label": "Read the creator’s project notes",
      "url": "https://github.com/Eric-wen-uu/midnight-switchline/blob/93577155294e2db6ec3833dbe3b94ddd48ced1cf/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Midnight Switchline",
      "url": "https://wutongye.itch.io/midnight-switchline",
      "kind": "playable",
      "note": "Author-hosted itch.io build rendered in a sandboxed cloud browser on 2026-12-14. Departed in the first district and used Shift to move the train from the lower rail to the upper rail. Delivery was not completed during this check."
    },
    "source": {
      "label": "Open the project repository",
      "url": "https://github.com/Eric-wen-uu/midnight-switchline",
      "scope": "complete-project",
      "note": "Public project repository. No code or asset reuse license was confirmed."
    },
    "evidence": {
      "label": "Read the creator’s AI disclosure",
      "url": "https://wutongye.itch.io/midnight-switchline",
      "note": "The itch.io page contains an explicit disclosure from the creator."
    },
    "resourceIds": [
      "codex"
    ]
  },
  {
    "id": "angkat-rumah",
    "title": "Angkat Rumah",
    "description": "Guide neighbours carrying a stilt house through a village. The raised floor clears low obstacles, but the carriers need firm ground or a footbridge.",
    "engine": "HTML5 Canvas · TypeScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Aiman Malib credits Claude with code, procedural drawings, level layouts, and text, under his direction. No AI runs during play.",
    "steps": [
      "Open Level 1 and move the house four spaces onto the golden markers.",
      "Open Level 7 to see how the buffalo changes the route. Use Undo to experiment.",
      "Read the pinned project notes for the source tradition, solver, and asset credits."
    ],
    "tutorial": {
      "label": "Read the creator’s project notes",
      "url": "https://github.com/aimanmalib/angkat-rumah/blob/d351ce41309a98be84ceb4398ab511096050ae1e/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Angkat Rumah",
      "url": "https://aimanmalib.itch.io/angkat-rumah",
      "kind": "playable",
      "note": "Author-hosted itch.io build rendered in a sandboxed cloud browser on 2026-12-14. Completed Level 1 with four Right inputs at par, then opened Level 7 and observed its buffalo. No full playthrough."
    },
    "source": {
      "label": "Open the project repository",
      "url": "https://github.com/aimanmalib/angkat-rumah",
      "scope": "complete-project",
      "note": "MIT-licensed source; the author separately credits Kenney CC0 sound effects and the Young Serif font under the SIL Open Font License."
    },
    "evidence": {
      "label": "Read the creator’s AI disclosure",
      "url": "https://aimanmalib.itch.io/angkat-rumah",
      "note": "The itch.io page contains an explicit disclosure from the creator."
    },
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "shift-phase-walker",
    "title": "SHIFT · Phase Walker",
    "description": "Switch between two overlapping worlds and use a replay of your past movement to open timed gates in a platform puzzle.",
    "engine": "HTML5 Canvas · Godot",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Alaneve541 credits Qoder with programming, level iteration, and testing assistance. The browser game's visuals are procedural; the native Windows edition separately discloses an AI-generated menu illustration.",
    "steps": [
      "Open the browser version and start the WAIT FOR ME journey.",
      "Walk right and press Shift to switch worlds and leave a moving echo. Try holding the pressure plate before switching.",
      "Compare how the Canvas and Godot source projects implement replay and door timing."
    ],
    "tutorial": { "label": "Read the cross-engine project notes", "url": "https://github.com/Alaneve541/shift-phase-walker#readme", "kind": "tutorial" },
    "demo": {
      "label": "Play SHIFT · Phase Walker",
      "url": "https://alaneve541.itch.io/shift-phase-walker",
      "kind": "playable",
      "note": "Author-hosted itch.io build. The first WAIT FOR ME chapter rendered and accepted movement and a phase switch in a cloud browser on 2026-12-14. Native build not run."
    },
    "source": {
      "label": "Open the complete project",
      "url": "https://github.com/Alaneve541/shift-phase-walker",
      "scope": "complete-project",
      "note": "MIT-licensed project with a standalone browser version and a separate Godot implementation."
    },
    "evidence": {
      "label": "Read the creator's AI disclosure",
      "url": "https://alaneve541.itch.io/shift-phase-walker",
      "note": "The creator names Qoder and identifies the separate native menu art in the disclosure."
    },
    "resourceIds": ["qoder"]
  },
  {
    "id": "night-shift-exe",
    "title": "NIGHT_SHIFT.EXE",
    "description": "Keep a failing mainframe online and solve bit-shift puzzles inside a 1990s desktop simulation. A scripted intern fills in when no AI agent is connected.",
    "engine": "HTML · CSS · JavaScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Simon credits GitHub Copilot agents with implementation, tests, and documentation under his direction and review. An optional local MCP connection lets an external agent play the intern; it is not required for the browser game.",
    "steps": [
      "Open the browser game, clock in, and double-click PAYROLL.DAT to start a Bit Rot puzzle.",
      "Compare the current and target bit patterns, noting which puzzle operations are local and which are delegated.",
      "Read the source to see how the scripted intern provides a fallback without a model connection."
    ],
    "tutorial": { "label": "Read the creator’s gameplay and implementation guide", "url": "https://github.com/kwacky1/night-shift#readme", "kind": "tutorial" },
    "demo": {
      "label": "Play NIGHT_SHIFT.EXE",
      "url": "https://goosey-games.itch.io/night-shift",
      "kind": "playable",
      "note": "Author-hosted itch.io build. Clocked in and opened the first Bit Rot puzzle in a cloud browser on 2026-12-14, without connecting an external agent."
    },
    "source": {
      "label": "Open the complete project",
      "url": "https://github.com/kwacky1/night-shift",
      "scope": "complete-project",
      "note": "MIT-licensed repository contains the browser game and the separate optional Node MCP server."
    },
    "evidence": {
      "label": "Read the creator's AI disclosure",
      "url": "https://goosey-games.itch.io/night-shift",
      "note": "The creator describes the Copilot development workflow and human review in the itch.io disclosure."
    },
    "resourceIds": [
      "github-copilot"
    ]
  },
  {
    id: "otherlife-life-crossroads",
    title: "Otherlife",
    description:
      "Start a life from a randomly assigned birthplace. Make choices about school, work, and relationships, then return to a decision to follow a different timeline.",
    engine: "JavaScript · Canvas · Node.js",
    track: "2d",
    category: "ai-assisted",
    aiUse:
      "LancerLSY credits Codex with most implementation under the creator’s direction. The browser release uses its local story engine. An optional DeepSeek connection in the self-hosted edition adds dialogue and narration, while simulation rules still resolve major outcomes.",
    steps: [
      "Start a life in the browser and follow an early event through to a choice.",
      "Revisit a decision and compare the two timeline branches.",
      "Read the creator’s account of using Codex and trace where a story event is resolved in the local rules.",
    ],
    tutorial: {
      label: "Read the developer’s AI workflow notes",
      url: "https://github.com/LancerLSY/life-crossroads/blob/main/docs/ai-assisted-development.md",
      kind: "build-log",
    },
    demo: {
      label: "Play Otherlife",
      url: "https://lancerlsy.github.io/life-crossroads/",
      kind: "playable",
      note: "Simplified Chinese browser build. The hosted game saves progress in this browser and requires no model key.",
    },
    source: {
      label: "Open the complete Otherlife project",
      url: "https://github.com/LancerLSY/life-crossroads",
      scope: "complete-project",
      note: "Includes the browser game and local Node.js server. The MIT grant covers original materials the author can license. See NOTICE for third-party terms.",
    },
    evidence: {
      label: "Read the creator’s game and model disclosures",
      url: "https://github.com/LancerLSY/life-crossroads#readme",
      note: "The README identifies Codex development, the local story engine in the hosted build, and the optional DeepSeek features for self-hosting.",
    },
    resourceIds: ["codex"],
  },
  {
    id: "nomad-space-shooter",
    title: "Space Shooter (Nomad Worker Studio)",
    description:
      "Fly through three waves of enemy formations and boss fights in a compact Canvas shooter with keyboard and gamepad support.",
    engine: "JavaScript · Canvas · Web Audio",
    track: "2d",
    category: "ai-assisted",
    aiUse:
      "Nomad Worker Studio describes directing Claude Code in Japanese to plan, implement, and publish the game, then asking it for targeted changes such as keyboard pause.",
    steps: [
      "Start a round and test movement, fire, and pause.",
      "Compare the author’s design notes with the enemy formation and input logic in the single HTML file.",
    ],
    tutorial: {
      label: "Read the creator’s Japanese build log",
      url: "https://note.com/nwstudio/n/n8173cc917f46",
      kind: "build-log",
    },
    demo: {
      label: "Play Space Shooter",
      url: "https://nomad-worker-studio.github.io/space-shooter/",
      kind: "playable",
      note: "Press Enter to start. Use the arrow keys to move, Space to fire, and Esc to pause.",
    },
    source: {
      label: "Open the Space Shooter project",
      url: "https://github.com/nomad-worker-studio/space-shooter",
      scope: "complete-project",
      note: "The repository includes the self-contained game, design brief, and specification. The README declares the game public domain.",
    },
    evidence: {
      label: "Read Nomad Worker Studio’s Claude Code attribution",
      url: "https://note.com/nwstudio/n/n8173cc917f46",
      note: "The author’s article links to the browser build and credits Claude Code, including for revisions and publication.",
    },
    resourceIds: ["claude-code"],
  },
  {
    id: 'claude-agent-team-tetris',
    title: 'Tetris built by an AI agent team',
    description: 'A complete browser game with a published account of how three Claude Code teammates divided the rules, rendering, and controls.',
    engine: 'HTML Canvas · JavaScript',
    track: '2d',
    category: 'ai-assisted',
    aiUse: 'The author documents a Claude Opus 4.6 agent team, shared scaffolding, separate file ownership, and the exact prompts assigned to each teammate.',
    steps: [
      'Play the finished game and test rotation, hard drop, pause, and restart.',
      'Read the original team prompt and the separate engine, renderer, and UI assignments.',
      'Compare the shared state and event contract with each teammate’s completed module.',
      'Review the coordination notes to see how parallel work was assigned and integrated.',
    ],
    tutorial: {
      label: 'Read the agent-team build log',
      url: 'https://github.com/caiguanhao/tetris#built-with-claude-code-agent-teams',
      kind: 'build-log',
    },
    demo: {
      label: 'Play Tetris',
      url: 'https://caiguanhao.github.io/tetris/',
      kind: 'playable',
      note: 'Browser game with keyboard and touch controls. Press Enter or tap to start.',
    },
    source: {
      label: 'Open the complete game source',
      url: 'https://github.com/caiguanhao/tetris',
      note: 'Complete HTML, CSS, and JavaScript game, including rules, rendering, controls, procedural music, and sound effects.',
      scope: 'complete-project',
    },
    evidence: {
      label: 'See the original agent prompts',
      url: 'https://github.com/caiguanhao/tetris#the-prompt-used-to-spawn-the-team',
      note: 'The author publishes the team prompt, individual assignments, model name, and coordination sequence. This is a documented AI-assisted build.',
    },
    resourceIds: ['claude-code'],
  },
  {
    id: 'tower-of-time-ai-build',
    title: 'Tower of Time: prompting a rewind mechanic',
    description: 'A finished tower-defense game with time reversal and an extensive author-published prompt log covering mechanics, debugging, and polish.',
    engine: 'Phaser 3 · TypeScript',
    track: '2d',
    category: 'ai-assisted',
    aiUse: 'The author used Augment Code and Cursor agents, mainly with Claude Sonnet 4, while also editing code and arranging scenes in Phaser Editor.',
    steps: [
      'Play the game and try building defenses, surviving waves, and rewinding time.',
      'Read the Rewindable Sprite prompts and the follow-up reports that refine the mechanic.',
      'Trace how the author supplied file context, documentation, and observed errors to the agents.',
      'Compare the prompt history with the complete project, including scenes, gameplay systems, and assets.',
    ],
    tutorial: {
      label: 'Read the author’s prompt log',
      url: 'https://github.com/maciej-trebacz/tower-of-time-game/blob/main/PROMPTS.md',
      kind: 'prompt',
    },
    demo: {
      label: 'Play Tower of Time',
      url: 'https://m4v3k.itch.io/tower-of-time',
      kind: 'playable',
      note: 'Choose Run game, then Start. Use arrow keys to move, Space for actions, and Backspace to rewind; gamepad controls are also available.',
    },
    source: {
      label: 'Open the complete game project',
      url: 'https://github.com/maciej-trebacz/tower-of-time-game',
      note: 'Complete Phaser and TypeScript project with scenes, gameplay systems, image assets, music, sound effects, font files, and asset credits.',
      scope: 'complete-project',
    },
    evidence: {
      label: 'Read the AI contribution disclosure',
      url: 'https://github.com/maciej-trebacz/tower-of-time-game#vibe-coding-proof-of-concept',
      note: 'The author describes the AI tools used; the prompt log explicitly discloses manual code edits and scene work in Phaser Editor.',
    },
    resourceIds: ['phaser', 'phaser-examples'],
  },
]
