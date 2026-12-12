import type { LearningPath } from './learningTypes'

export const aiCommunityCases: LearningPath[] = [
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
