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
  {
    id: 'inkline-town',
    title: 'Inkline Town',
    description:
      'Lay roads, house settlers, and connect production chains to grow an island hamlet into a city within a single mayoral term, rendered live in thin 3D ink line art.',
    engine: 'Three.js · Ritmo ECS · TypeScript',
    track: '3d',
    category: 'ai-assisted',
    aiUse:
      'Sandro Maglione states that Claude Code (Claude Opus 5.5) and Codex wrote the codebase and Blender model scripts while the creator directed design and playtesting. Repository history includes Claude Opus 5.5 co-authored commits.',
    steps: [
      'Open the browser build and place roads, homes, and starter supply buildings on the island grid.',
      'Watch approval, settler counts, and supply chain indicators evolve as you govern through the term.',
      'Read the How to Play guide and inspect how Ritmo ECS structures the simulation separately from the Three.js ink renderer.',
    ],
    tutorial: {
      label: 'Read the gameplay and architecture guide',
      url: 'https://github.com/SandroMaglione/inkline-town/blob/a25c36de142457239a856753424bc0f6af2c95a3/docs/how-to-play.md',
      kind: 'tutorial',
    },
    demo: {
      label: 'Play Inkline Town',
      url: 'https://inkline.typeonce.games/',
      kind: 'playable',
      note: 'Hosted browser build checked for availability over HTTPS on 2026-12-21; saves locally in the browser with no account required.',
    },
    source: {
      label: 'View the Inkline Town repository',
      url: 'https://github.com/SandroMaglione/inkline-town',
      scope: 'unverified-project',
      note: 'Public TypeScript and Three.js project under the Apache 2.0 license with a NOTICE file; local build not run during review.',
    },
    evidence: {
      label: 'Read the creator’s AI submission and commit history',
      url: 'https://github.com/lappemic/awesome-ai-built-games/issues/106',
      note: 'Submitted by Sandro Maglione detailing Claude Code and Codex authorship, corroborated by Claude Opus 5.5 co-authored commits in the repository.',
    },
    resourceIds: ['claude-code', 'codex', 'threejs'],
  },
  {
    id: 'sakura-fantasy',
    title: 'Sakura Fantasy',
    description:
      'Glide by wooden boat down a misty Japanese river valley across four changing seasons, from spring blossoms to winter lantern nights, rendered in plain Three.js and WebGL2.',
    engine: 'Three.js · WebGL2 · Blender',
    track: '3d',
    category: 'ai-assisted',
    aiUse:
      'Bill Chan credits Claude Code with writing the JavaScript scene code, shaders, procedural audio, and Blender asset scripts while the creator set art direction and reviewed every pass from screenshots and real-GPU frame timings.',
    steps: [
      'Launch the river journey in the browser and watch the valley transition across seasons and bridges.',
      'Take control of the camera to inspect water reflections, foliage, and lantern lighting along the banks.',
      'Read the repository technical notes to see how ~10,000 lines of plain Three.js run without an external engine.',
    ],
    tutorial: {
      label: 'Read the technical breakdown and Claude Code notes',
      url: 'https://github.com/billpwchan/sakura-fantasy/blob/57637ed30997937e84e785c13b3e8e7dc72fbaed/README.md',
      kind: 'build-log',
    },
    demo: {
      label: 'Play Sakura Fantasy',
      url: 'https://sakura.billpwchan.art/',
      kind: 'playable',
      note: 'Hosted WebGL2 browser build checked for availability over HTTPS on 2026-12-21.',
    },
    source: {
      label: 'View the Sakura Fantasy repository',
      url: 'https://github.com/billpwchan/sakura-fantasy',
      scope: 'unverified-project',
      note: 'Source code is under the MIT license; third-party assets retain their own terms listed in CREDITS.md. Local build not run during review.',
    },
    evidence: {
      label: 'Read the Made with Claude Code disclosure',
      url: 'https://github.com/billpwchan/sakura-fantasy/blob/57637ed30997937e84e785c13b3e8e7dc72fbaed/README.md#made-with-claude-code',
      note: 'The README explicitly documents Claude Code authorship alongside human direction and GPU frame-timing review.',
    },
    resourceIds: ['claude-code', 'threejs', 'blender'],
  },
  {
    id: 'halcyon-atoll',
    title: 'Halcyon',
    description:
      'Walk, swim, sail, and fly across a 3D tropical atoll from first light to bioluminescent night, featuring an FFT ocean breaking on the reef and live Web Audio ambience.',
    engine: 'Three.js · WebGL2 · GLSL',
    track: '3d',
    category: 'ai-assisted',
    aiUse:
      'Bill Chan discloses that Claude Code running Claude Opus 5.5 wrote the JavaScript, custom GLSL shaders, and asset pipeline scripts under the creator’s visual direction and frame-time benchmarking.',
    steps: [
      'Open the tropical atoll build and switch between walking on the beach, sailing the lagoon, and flying over the peak.',
      'Advance the time of day to compare sunlit turquoise reef water with night lighting.',
      'Inspect the README performance notes, resolution governor, and shader pipeline.',
    ],
    tutorial: {
      label: 'Read how Halcyon was built',
      url: 'https://github.com/billpwchan/halcyon/blob/d06d15dec5c768d45397845dc627915f17f7150b/README.md#how-it-was-made',
      kind: 'build-log',
    },
    demo: {
      label: 'Explore Halcyon',
      url: 'https://halcyon.billpwchan.art/',
      kind: 'playable',
      note: 'Hosted Three.js WebGL2 build checked for availability over HTTPS on 2026-12-21.',
    },
    source: {
      label: 'View the Halcyon repository',
      url: 'https://github.com/billpwchan/halcyon',
      scope: 'unverified-project',
      note: 'Source code is under the MIT license; 3D models, surfaces, and USGS elevation data keep their own licenses in CREDITS.md. Local build not run during review.',
    },
    evidence: {
      label: 'Read the Claude Code disclosure',
      url: 'https://github.com/billpwchan/halcyon/blob/d06d15dec5c768d45397845dc627915f17f7150b/README.md#how-it-was-made',
      note: 'The creator credits Claude Code (Claude Opus 5.5) for code, GLSL shaders, and asset scripts in the project README.',
    },
    resourceIds: ['claude-code', 'threejs'],
  },
  {
    id: 'felt-world',
    title: 'Felt World',
    description:
      'Drive through a knitted town, fly as a felt bird, and dive underwater in a single-file 3D needle-felted open world with zero external image or audio files.',
    engine: 'Three.js · HTML5 Canvas · Web Audio',
    track: '3d',
    category: 'ai-generated',
    aiUse:
      'The creator discloses that Claude Code with the Opus 5.5 model wrote all of the code, drawing every felt and yarn texture procedurally on canvas and synthesizing all sound via Web Audio.',
    steps: [
      'Click Start in the browser and press H to view driving, flying, and underwater controls.',
      'Switch between driving in Buttonbury, soaring as the felt bird, and diving to the sea floor.',
      'Review the companion tech-stack and physics-test page to see how procedural materials and collisions are verified.',
    ],
    tutorial: {
      label: 'Inspect the tech stack and physics tests',
      url: 'https://az9713.github.io/opus-5.5-open-world-game/tech-stack.html',
      kind: 'build-log',
    },
    demo: {
      label: 'Play Felt World',
      url: 'https://az9713.github.io/opus-5.5-open-world-game/feltworld/',
      kind: 'playable',
      note: 'Hosted single-file browser build checked for availability over HTTPS on 2026-12-21; loads Three.js and fonts from CDNs at startup.',
    },
    source: {
      label: 'View the Felt World repository',
      url: 'https://github.com/az9713/opus-5.5-open-world-game',
      scope: 'unverified-project',
      note: 'MIT-licensed public repository containing the single-file game, screenshots, and technical test pages; local build not run during review.',
    },
    evidence: {
      label: 'Read the creator’s Claude Code disclosure',
      url: 'https://github.com/az9713/opus-5.5-open-world-game/blob/53adf4f7be44d0ccc653f7e43b162dfdfcf079bf/README.md',
      note: 'The README explicitly attributes all code, procedural canvas textures, and Web Audio sound to Claude Code with Opus 5.5.',
    },
    resourceIds: ['claude-code', 'threejs'],
  },
  {
    id: 'pusula-arena',
    title: 'Pusula Arena',
    description:
      'Pick a pirate captain and fight through six harbor raid waves or challenge a friend to a best-of-three local duel on a cel-shaded 3D wooden pier.',
    engine: 'Three.js · WebGL2 · Blender',
    track: '3d',
    category: 'ai-assisted',
    aiUse:
      'Creator cxkki directed features and playtesting while OpenAI Codex and ChatGPT assisted throughout development, writing JavaScript combat code, Blender Python generators, SVG art, translations, tests, and docs.',
    steps: [
      'Select a pirate captain and enter Raid mode or a two-player local Duel on one keyboard.',
      'Combine movement, jumps, dashes, and special abilities (Q, E, R) to clear enemy waves in the harbor.',
      'Read MAKING-OF.md to see how multiple Codex agents handled combat timing, Blender generators, and automated checks.',
    ],
    tutorial: {
      label: 'Read the MAKING-OF build log',
      url: 'https://github.com/cxkki/pusula-arena/blob/a94172ad9b7af03514f4b98086a5ff42a5bbbf8d/MAKING-OF.md',
      kind: 'build-log',
    },
    demo: {
      label: 'Play Pusula Arena',
      url: 'https://cxkki.github.io/pusula-arena/',
      kind: 'playable',
      note: 'Hosted GitHub Pages WebGL2 build checked for availability over HTTPS on 2026-12-21.',
    },
    source: {
      label: 'View the Pusula Arena repository',
      url: 'https://github.com/cxkki/pusula-arena',
      scope: 'unverified-project',
      note: 'MIT-licensed repository including Three.js source, Blender generators, and recording credits; local build not run during review.',
    },
    evidence: {
      label: 'Read the People and AI tools disclosure',
      url: 'https://github.com/cxkki/pusula-arena/blob/a94172ad9b7af03514f4b98086a5ff42a5bbbf8d/MAKING-OF.md#people-and-ai-tools',
      note: 'MAKING-OF.md explicitly credits OpenAI Codex and ChatGPT alongside the creator’s direction and playtesting.',
    },
    resourceIds: ['codex', 'threejs', 'blender'],
  },
  {
    id: 'paper-generals',
    title: 'Paper Generals',
    description:
      'Play Chess and Xiangqi on a hand-drawn 3D or 2D notebook-paper board against built-in engines or friends via link, with 820 daily puzzles and a custom piece drawing workshop.',
    engine: 'Three.js · React · TypeScript',
    track: '3d',
    category: 'ai-assisted',
    aiUse:
      'The creator discloses that much of the site code, colored-pencil piece drawing code, stickers, and history illustrations were built with AI assistance (Claude, Gemini, and Codex) and curated by hand.',
    steps: [
      'Start a Chess or Xiangqi match against the built-in Web Worker engine on the 3D notebook board.',
      'Switch between 3D and 2D views or open the Piece Workshop to try the 12 character sets and drawing canvas.',
      'Check the repository README for the Apache 2.0 engine split and CC BY 4.0 Forest Friends SVG piece pack.',
    ],
    tutorial: {
      label: 'Read the project architecture and feature guide',
      url: 'https://github.com/hehehai/papergenerals/blob/dfb35056e587b1394fb12d0cf1b22920dbe74859/README.md',
      kind: 'tutorial',
    },
    demo: {
      label: 'Play Paper Generals',
      url: 'https://papergenerals.com/',
      kind: 'playable',
      note: 'Hosted bilingual (English and Chinese) web app checked for availability over HTTPS on 2026-12-21.',
    },
    source: {
      label: 'View the Paper Generals repository',
      url: 'https://github.com/hehehai/papergenerals',
      scope: 'unverified-project',
      note: 'Source code is under Apache 2.0 and the Forest Friends SVG pack is under CC BY 4.0; other asset terms are detailed in the README. Local build not run during review.',
    },
    evidence: {
      label: 'Read the AI-assisted creation disclosure',
      url: 'https://github.com/hehehai/papergenerals/blob/dfb35056e587b1394fb12d0cf1b22920dbe74859/README.md#license--asset-rights',
      note: 'The README and the creator’s submission explicitly disclose AI-assisted code and piece art using Claude, Gemini, and Codex.',
    },
    resourceIds: ['codex', 'threejs'],
  },
  {
    id: 'moth-hour',
    title: 'Moth Hour',
    description:
      'Guide a luminous moth from lantern to lantern in a Babylon.js bullet hell, grazing enemy light patterns to fill the moon and trigger a bullet-clearing eclipse.',
    engine: 'Babylon.js · TypeScript',
    track: '3d',
    category: 'ai-assisted',
    aiUse:
      'Creator Lukas (oryn-dev) states the game was built with Oryn, an AI game-making platform on top of Babylon.js, with AI generating the game code and assets.',
    steps: [
      'Launch Moth Hour in the browser and weave through the opening lantern bullet patterns.',
      'Graze close to glowing bullets to charge the moon gauge, then press Space to turn nearby bullets to dust.',
      'Browse the repository source to inspect the Babylon.js scene setup, input handling, and bullet pattern modules.',
    ],
    tutorial: {
      label: 'Read the Babylon.js project quickstart',
      url: 'https://github.com/oryn-dev/babylonjs-bullet-hell/blob/2bc7a8f09ac9fc4cab55a541c0b23077395d1f0f/README.md',
      kind: 'quickstart',
    },
    demo: {
      label: 'Play Moth Hour',
      url: 'https://oryn.dev/games/moth-hour',
      kind: 'playable',
      note: 'Hosted browser build checked for availability over HTTPS on 2026-12-21; supports desktop and mobile browsers.',
    },
    source: {
      label: 'View the Moth Hour repository',
      url: 'https://github.com/oryn-dev/babylonjs-bullet-hell',
      scope: 'unverified-project',
      note: 'Code and first-party assets are under the MIT license; third-party assets are listed in ASSETS.md. Local build not run during review.',
    },
    evidence: {
      label: 'Read the creator’s AI disclosure',
      url: 'https://github.com/lappemic/awesome-ai-built-games/issues/190',
      note: 'Creator submission by oryn-dev explicitly discloses AI code and asset generation via Oryn on Babylon.js.',
    },
    resourceIds: ['babylonjs'],
  },
  {
    id: 'skill-lines-roguematcher',
    title: 'Skill Lines',
    description:
      'Move nut pieces across a 9x9 board to align five or more of the same color, drafting from 32 roguelite skills as stage score targets and board pressure climb.',
    engine: 'Godot 4.7 · GDScript',
    track: '2d',
    category: 'ai-assisted',
    aiUse:
      'Li Game Academy publishes Skill Lines as an open-source AI-assisted vibe-coding tutorial project built through human-directed design, implementation, testing, and iteration with Cursor, OpenAI Codex, and ChatGPT.',
    steps: [
      'Start a Stage Challenge or Classic Endless run on itch.io and complete a five-in-a-row line.',
      'Draft from the three-card skill offer to build combos like Row Sweeper and Blast Core.',
      'Explore the Godot 4.7 repository, automated test suite, and visual acceptance notes.',
    ],
    tutorial: {
      label: 'Read the Godot tutorial README and release notes',
      url: 'https://github.com/LiGameAcademy/GodotRogueMatcher/blob/1d526f1b4258bf0c3c646c51e9ece7f6628ed7d8/README.md',
      kind: 'tutorial',
    },
    demo: {
      label: 'Play Skill Lines',
      url: 'https://godot-li.itch.io/roguematcher',
      kind: 'playable',
      note: 'Author-hosted itch.io WebGL build checked for availability over HTTPS on 2026-12-21; supports English and Simplified Chinese.',
    },
    source: {
      label: 'View the Skill Lines Godot repository',
      url: 'https://github.com/LiGameAcademy/GodotRogueMatcher',
      scope: 'unverified-project',
      note: 'Program source is under the MIT license; game name, original art, text, and balance numbers remain reserved per LICENSING.md. Local build not run during review.',
    },
    evidence: {
      label: 'Read the AI-assisted tutorial disclosure',
      url: 'https://github.com/LiGameAcademy/GodotRogueMatcher/blob/1d526f1b4258bf0c3c646c51e9ece7f6628ed7d8/README.md',
      note: 'The project README explicitly credits human-directed development with Cursor, OpenAI Codex, and ChatGPT.',
    },
    resourceIds: ['cursor', 'codex', 'godot-engine'],
  },
  {
    id: 'next-please-clinic',
    title: 'Next, Please!',
    description:
      'Run a 1983 occupational health clinic desk, checking patient referrals against shifting regulations before stamping fitness-for-work certificates under bureaucratic pressure.',
    engine: 'HTML5 Canvas · TypeScript · Howler.js',
    track: '2d',
    category: 'ai-assisted',
    aiUse:
      'Robert Chaba discloses that all original project code was generated with OpenAI Codex under the creator’s direction, alongside documented artwork prompts and Suno music provenance in docs/devlog.md.',
    steps: [
      'Open the clinic desk in a desktop browser and call in the first patient with the desk bell.',
      'Cross-check referral fields against clinic regulations before stamping the certificate FIT or UNFIT.',
      'Read docs/devlog.md to trace the full Codex commit history, art direction rules, and audio provenance.',
    ],
    tutorial: {
      label: 'Read the development log and AI-use record',
      url: 'https://github.com/robertchaba/next-please/blob/2f04bda15f0dfbe008bac9b33df3d5ec807939fa/docs/devlog.md',
      kind: 'build-log',
    },
    demo: {
      label: 'Play Next, Please!',
      url: 'https://robertchaba.github.io/next-please/',
      kind: 'playable',
      note: 'Hosted GitHub Pages build checked for availability over HTTPS on 2026-12-21; supports English and Polish on desktop browsers.',
    },
    source: {
      label: 'View the Next, Please! repository',
      url: 'https://github.com/robertchaba/next-please',
      scope: 'unverified-project',
      note: 'Public source repository for inspection; no open-source license file was found in the repository root. Local build not run during review.',
    },
    evidence: {
      label: 'Read the Codex and asset provenance disclosure',
      url: 'https://github.com/robertchaba/next-please/blob/2f04bda15f0dfbe008bac9b33df3d5ec807939fa/README.md',
      note: 'The README and docs/devlog.md explicitly credit OpenAI Codex for code generation and document artwork and Suno audio provenance.',
    },
    resourceIds: ['codex', 'howler-js', 'suno'],
  },
  {
    id: '18-floors-of-mayhem',
    title: '18 Floors of Mayhem',
    description:
      'Descend an endless pixel-art shaft dodging traps and grabbing items before transitioning into side-scrolling boss fights, playable solo, against bots, or online with friends.',
    engine: 'HTML5 Canvas · Node.js · WebSocket',
    track: '2d',
    category: 'ai-assisted',
    aiUse:
      'Creator Andy Hu states the game was iteratively built with Codex and Combos CLI, and includes the art-generation prompt records, asset credits, and development history in the repository.',
    steps: [
      'Launch the browser build and pick a character to start a solo, bot, or multiplayer descent.',
      'Drop down moving platforms while dodging hazards until reaching the side-scrolling boss encounter.',
      'Inspect docs/DEVELOPMENT_HISTORY.md, shared room rules, and art-jobs/ prompt records in the repository.',
    ],
    tutorial: {
      label: 'Read the development history and architecture notes',
      url: 'https://github.com/andyhuo520/18-floors-of-mayhem/blob/99d7215966762a13b17b54d36f9ae3e3b96f98df/docs/DEVELOPMENT_HISTORY.md',
      kind: 'build-log',
    },
    demo: {
      label: 'Play 18 Floors of Mayhem',
      url: 'https://combos.game/play?post_id=09d6a46e602dfeffd3f77178a6091f8c',
      kind: 'playable',
      note: 'Simplified Chinese browser build hosted on Combos; checked for availability over HTTPS on 2026-12-21.',
    },
    source: {
      label: 'View the 18 Floors of Mayhem repository',
      url: 'https://github.com/andyhuo520/18-floors-of-mayhem',
      scope: 'unverified-project',
      note: 'Source code is under the MIT license; images, audio, fonts, and video assets carry separate terms detailed in ASSET_CREDITS.md. Local build not run during review.',
    },
    evidence: {
      label: 'Read the creator’s Codex disclosure',
      url: 'https://github.com/andyhuo520/18-floors-of-mayhem/blob/99d7215966762a13b17b54d36f9ae3e3b96f98df/README.md',
      note: 'The README explicitly describes iterative development with Codex and links to art-jobs/ prompt inputs and ASSET_CREDITS.md.',
    },
    resourceIds: ['codex'],
  },
  {
    id: 'schichtwechsel',
    title: 'Schichtwechsel',
    description:
      'Work an eerie night shift in a semiconductor chip fab on Lago Maggiore, pressing Shift to phase between your bright cleanroom and the decayed shift before while processing lot 4471.',
    engine: 'HTML5 Canvas · JavaScript · Web Audio',
    track: '2d',
    category: 'ai-assisted',
    aiUse:
      'Maurizio Odenwaeller discloses that code, level design, texts, procedural pixel art, and synthesized sound were created with Claude (Anthropic) through Claude Code under the creator’s direction.',
    steps: [
      'Start the 22:00 Handover floor on itch.io and pick up wafer lot 4471.',
      'Press Shift to phase past cleanroom walls while avoiding the patrolling shadows of the previous shift.',
      'Read the README process table to see how all eight fab layers map onto real semiconductor physics.',
    ],
    tutorial: {
      label: 'Read the project notes and semiconductor process guide',
      url: 'https://github.com/MauiPi82/schichtwechsel/blob/4dc9e83e0f7d76e6049e9ad15001ca425f1d6e58/README.md',
      kind: 'tutorial',
    },
    demo: {
      label: 'Play Schichtwechsel',
      url: 'https://mauipi.itch.io/schichtwechsel',
      kind: 'playable',
      note: 'GitHub Game Off 2026 browser build hosted on itch.io; checked for availability over HTTPS on 2026-12-21.',
    },
    source: {
      label: 'View the Schichtwechsel repository',
      url: 'https://github.com/MauiPi82/schichtwechsel',
      scope: 'unverified-project',
      note: 'Code, levels, and text are under the MIT license; bundled fonts carry the SIL Open Font License. Local build not run during review.',
    },
    evidence: {
      label: 'Read the Claude Code disclosure',
      url: 'https://github.com/MauiPi82/schichtwechsel/blob/4dc9e83e0f7d76e6049e9ad15001ca425f1d6e58/README.md#credits',
      note: 'The Credits section discloses that Claude Code generated code, levels, texts, pixel art, and procedural audio under the author’s direction.',
    },
    resourceIds: ['claude-code'],
  },
  {
    id: 'astral-jump',
    title: 'Astral Jump',
    description:
      'Hold Shift to leave your physical body behind in a silent bell tower, slowing time and phasing through stone walls as a tethered spirit across 13 pixel-art platforming rooms.',
    engine: 'Phaser · TypeScript · Vite',
    track: '2d',
    category: 'ai-assisted',
    aiUse:
      'David7ce discloses that the code, procedural pixel art, and synthesized audio were built with OpenCode and Claude Code (using DeepSeek, GPT, and Claude models) guided by the creator’s art direction and palettes.',
    steps: [
      'Play the opening interactive tutorial on itch.io and hold Shift to project out of your body.',
      'Double-tap Jump while projected to perform an astral jump across gaps before your energy bar drains.',
      'Inspect the Phaser TypeScript modules in the repository to see how pure state systems separate from scene rendering.',
    ],
    tutorial: {
      label: 'Read the controls and codebase structure',
      url: 'https://github.com/David7ce/astral-jump/blob/9019e4eb7f1687cfea5cf7e2b12bfdd0a1a526a2/README.md',
      kind: 'tutorial',
    },
    demo: {
      label: 'Play Astral Jump',
      url: 'https://david7ce.itch.io/astral-jump',
      kind: 'playable',
      note: 'GitHub Game Off 2026 browser build hosted on itch.io; checked for availability over HTTPS on 2026-12-21.',
    },
    source: {
      label: 'View the Astral Jump repository',
      url: 'https://github.com/David7ce/astral-jump',
      scope: 'unverified-project',
      note: 'Source-available for reading and learning under the PolyForm Strict License 1.0.0; not open source for publishing copies or builds. Local build not run during review.',
    },
    evidence: {
      label: 'Read the OpenCode and Claude Code disclosure',
      url: 'https://github.com/David7ce/astral-jump/blob/9019e4eb7f1687cfea5cf7e2b12bfdd0a1a526a2/README.md',
      note: 'The README explicitly discloses OpenCode and Claude Code usage for code, procedural art, and synthesized audio.',
    },
    resourceIds: ['opencode', 'claude-code', 'phaser'],
  },
  {
    id: 'navigate-me',
    title: 'Navigate Me',
    description:
      'Steer a ship through thick harbor fog without touching the helm: shift the phase between two radio beacons so constructive wave interference draws a bright lane past rocks and storms.',
    engine: 'Defold 1.14 · Lua',
    track: '2d',
    category: 'ai-assisted',
    aiUse:
      'Adrian Jaworek credits Claude Code and Cursor with programming and discloses AI-assisted additional artwork alongside human game design in the repository credits.',
    steps: [
      'Start a night shift on itch.io and use A/D, arrow keys, or the mouse wheel to shift radio beacon phase.',
      'Keep the ship aligned with the bright constructive-interference lane to clear rocks, whirlpools, and currents.',
      'Read docs/GENERATOR.md to see how the pure-Lua coastline generator tests route fairness with a simulated pilot.',
    ],
    tutorial: {
      label: 'Read the procedural coastline generator guide',
      url: 'https://github.com/KolegaLiterat/navigate-me/blob/f1b6bbfd5271e6eb0f66e07fc50436f68209cd3f/docs/GENERATOR.md',
      kind: 'build-log',
    },
    demo: {
      label: 'Play Navigate Me',
      url: 'https://kolegaliterat.itch.io/navigate-me',
      kind: 'playable',
      note: 'GitHub Game Off 2026 browser build hosted on itch.io; checked for availability over HTTPS on 2026-12-21.',
    },
    source: {
      label: 'View the Navigate Me code repository',
      url: 'https://github.com/KolegaLiterat/navigate-me',
      scope: 'unverified-project',
      note: 'MIT-licensed code-only repository containing Lua game logic, Defold shaders, and simulator tests; third-party art, audio, and fonts are excluded so it does not build standalone.',
    },
    evidence: {
      label: 'Read the Claude Code and Cursor credits',
      url: 'https://github.com/KolegaLiterat/navigate-me/blob/f1b6bbfd5271e6eb0f66e07fc50436f68209cd3f/README.md#credits',
      note: 'The Credits section names Claude Code and Cursor for programming and discloses AI-assisted additional art.',
    },
    resourceIds: ['claude-code', 'cursor', 'defold'],
  },
  {
    "id": "fable-cities",
    "title": "Fable Cities",
    "description": "Build a coastal metropolis with roads, zoning, civic services, and live demand gauges in a browser-based 3D city builder running directly on Three.js and WebGL2.",
    "engine": "Three.js · WebGL2 · JavaScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "The repository discloses that Fable Cities was built with Claude Code using a team of AI agents that build and critique their own work on plain Three.js and CC0 assets.",
    "steps": [
      "Open the live browser build and lay starter roads along the coast and river basin.",
      "Zone residential, commercial, and industrial districts and monitor demand, cashflow, and population.",
      "Browse the repository source to see how simulation grids and Three.js rendering run without an external engine."
    ],
    "tutorial": {
      "label": "Read the project overview and architecture notes",
      "url": "https://github.com/rawprogress/fable-cities/blob/aea8b1035030952555395de0c1de14ba693a1427/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Fable Cities",
      "url": "https://fablecities.rawscollections.com",
      "kind": "playable",
      "note": "Hosted WebGL2 browser build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Fable Cities repository",
      "url": "https://github.com/rawprogress/fable-cities",
      "scope": "unverified-project",
      "note": "Public Three.js repository using CC0 assets; inspect the LICENSE file for reuse terms. Local build not run during review."
    },
    "evidence": {
      "label": "Read the Built with Claude Code disclosure",
      "url": "https://github.com/rawprogress/fable-cities/blob/aea8b1035030952555395de0c1de14ba693a1427/README.md",
      "note": "The README explicitly credits Claude Code and a multi-agent build-and-critique workflow."
    },
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "utsuroi",
    "title": "Utsuroi",
    "description": "Walk through a traditional Kyoto wooden house and garden from before dawn to dusk across fourteen chapters, where scrolling advances the sun and seasons in Three.js WebGL2.",
    "engine": "Three.js · WebGL2 · JavaScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Bill Chan discloses that Claude Code running Claude Opus 5.5 wrote the Three.js scene code and shaders while the creator set direction and reviewed each pass from screenshots and GPU timings.",
    "steps": [
      "Enter the Kyoto residence in the browser and scroll to move through the garden path, corridors, and rooms.",
      "Switch seasons or advance the clock to watch light shift across tatami mats, dry rock gardens, and cedar baths.",
      "Read the README to inspect the custom MeshStandardMaterial patches and scanned material pipeline."
    ],
    "tutorial": {
      "label": "Read the technical notes and Claude Code section",
      "url": "https://github.com/billpwchan/utsuroi/blob/4d8754dbb023508fa0b7c20de758ce928477d19c/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Explore Utsuroi",
      "url": "https://utsuroi.billpwchan.art/",
      "kind": "playable",
      "note": "Hosted Three.js WebGL2 experience checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Utsuroi repository",
      "url": "https://github.com/billpwchan/utsuroi",
      "scope": "unverified-project",
      "note": "Source code is MIT-licensed; scanned materials and models keep separate licenses listed in CREDITS.md. Local build not run during review."
    },
    "evidence": {
      "label": "Read the Made with Claude Code section",
      "url": "https://github.com/billpwchan/utsuroi/blob/4d8754dbb023508fa0b7c20de758ce928477d19c/README.md#made-with-claude-code",
      "note": "The README credits Claude Code (Claude Opus 5.5) alongside human art direction and real-GPU timing review."
    },
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "ponpoko-kart",
    "title": "Ponpoko Kart",
    "description": "Race animal drivers through Japanese countryside circuits in a 3D kart racer where terrain, karts, characters, and Web Audio sound are generated purely in Three.js code.",
    "engine": "Three.js · WebGL · Web Audio",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator tanuu5 discloses building the entire game in one prompt session (~1h 55m) with Claude Code and Claude Opus 5.5, with zero external image or audio files and published token usage notes.",
    "steps": [
      "Open the GitHub Pages build, select a racer, and launch off the red torii starting grid.",
      "Drift around countryside corners, use boosts, and test gliding sections against rival karts.",
      "Inspect the MIT repository and production notes documenting prompt workflow and token usage."
    ],
    "tutorial": {
      "label": "Read the Japanese production notes",
      "url": "https://github.com/tanuu5/ponpoko-kart/blob/88edb72d25c2f957431cc4d12547d3138d1bca48/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Ponpoko Kart",
      "url": "https://tanuu5.github.io/ponpoko-kart/",
      "kind": "playable",
      "note": "Hosted GitHub Pages WebGL build checked for availability over HTTPS on 2026-12-21; interface is in Japanese."
    },
    "source": {
      "label": "View the Ponpoko Kart repository",
      "url": "https://github.com/tanuu5/ponpoko-kart",
      "scope": "unverified-project",
      "note": "MIT-licensed repository with procedural Three.js geometry and Web Audio synthesis; local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code build disclosure",
      "url": "https://github.com/tanuu5/ponpoko-kart/blob/88edb72d25c2f957431cc4d12547d3138d1bca48/README.md",
      "note": "The README explicitly credits Claude Code with Claude Opus 5.5, session duration, and token accounting."
    },
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "kalmar-wasteland",
    "title": "Kalmar Wasteland",
    "description": "Drive a V8 armored interceptor through post-apocalyptic streets reconstructed from real OpenStreetMap data of Kalmar, fighting raiders in a Three.js browser arena.",
    "engine": "Three.js · Blender · OpenStreetMap",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "The Wasteland Builder repository discloses an AI-coding-agent pipeline (Claude Code or Codex) that turns OpenStreetMap city data and Blender geometry into a playable Three.js battle-car game, with Suno audio credits.",
    "steps": [
      "Open Kalmar Wasteland in the browser and enter Free Roam or combat on the streets of Kvarnholmen.",
      "Switch between cockpit and chase views while testing twin machine guns, rockets, and nitro boost.",
      "Explore the Wasteland Builder repository to see how OpenStreetMap buildings are converted into 3D scenes."
    ],
    "tutorial": {
      "label": "Read the Wasteland Builder pipeline guide",
      "url": "https://github.com/fltman/wasteland-builder/blob/efc1ef3b8eaba0f30554262580d18735c9738628/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Kalmar Wasteland",
      "url": "https://bjarby.com/kalmar-wasteland/",
      "kind": "playable",
      "note": "Hosted Three.js browser build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Wasteland Builder repository",
      "url": "https://github.com/fltman/wasteland-builder",
      "scope": "unverified-project",
      "note": "Public repository containing the OSM-to-Blender-to-Three.js builder and scripts; check LICENSE for exact terms. Local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code and Codex pipeline disclosure",
      "url": "https://github.com/fltman/wasteland-builder/blob/efc1ef3b8eaba0f30554262580d18735c9738628/README.md",
      "note": "The README documents Claude Code and Codex driving the map-to-game generation workflow."
    },
    "resourceIds": [
      "claude-code",
      "codex",
      "threejs",
      "blender",
      "suno"
    ]
  },
  {
    "id": "furnace-choir",
    "title": "Furnace Choir",
    "description": "Blast through a molten iron foundry in a fast retro first-person boomer shooter built in Babylon.js and TypeScript, wielding the Bellows Shotgun against towering mechanical bosses.",
    "engine": "Babylon.js · TypeScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Published by oryn-dev as an open-source game built with Oryn, an AI game-making platform on top of Babylon.js where AI generates the TypeScript code and game assets.",
    "steps": [
      "Open Furnace Choir in the browser and fight through the opening foundry chambers.",
      "Manage weapon heat on the Bellows Shotgun while dodging attacks from The Mainspring boss.",
      "Inspect the MIT repository to study Babylon.js first-person movement, retro shaders, and enemy state machines."
    ],
    "tutorial": {
      "label": "Read the Babylon.js project quickstart",
      "url": "https://github.com/oryn-dev/babylonjs-boomer-shooter/blob/954199833b4f6e57dbeb12fc9a915045842d7309/README.md",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play Furnace Choir",
      "url": "https://oryn.dev/games/furnace-choir",
      "kind": "playable",
      "note": "Hosted Babylon.js browser build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Furnace Choir repository",
      "url": "https://github.com/oryn-dev/babylonjs-boomer-shooter",
      "scope": "unverified-project",
      "note": "MIT-licensed code and first-party assets; third-party credits in ASSETS.md. Local build not run during review."
    },
    "evidence": {
      "label": "Read the oryn-dev AI platform disclosure",
      "url": "https://github.com/lappemic/awesome-ai-built-games/issues/190",
      "note": "oryn-dev discloses that games published on oryn.dev/games/ are created with the Oryn AI game engine on Babylon.js."
    },
    "resourceIds": [
      "babylonjs"
    ]
  },
  {
    "id": "deep-salvage",
    "title": "Deep Salvage",
    "description": "Pilot a compact yellow submarine across sunlit coral reefs and sunken shipwrecks in Babylon.js, pinging sonar to locate supply crates and haul salvage back to Lantern Station.",
    "engine": "Babylon.js · TypeScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Published by oryn-dev as an open-source showcase built with Oryn, an AI game-making platform on top of Babylon.js where AI writes the game code and scene logic.",
    "steps": [
      "Launch Deep Salvage in the browser and steer the submarine down toward the reef floor with WASD.",
      "Track waypoint markers for supply crates and sunken wrecks while monitoring battery and hull gauges.",
      "Browse the MIT repository to see how underwater fog, caustics, and buoyancy physics are structured in Babylon.js."
    ],
    "tutorial": {
      "label": "Read the Deep Salvage quickstart",
      "url": "https://github.com/oryn-dev/babylonjs-submarine-game/blob/b49064ef7bf8c76379fd2a030bfa99b09633807a/README.md",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play Deep Salvage",
      "url": "https://oryn.dev/games/deep-salvage",
      "kind": "playable",
      "note": "Hosted Babylon.js browser build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Deep Salvage repository",
      "url": "https://github.com/oryn-dev/babylonjs-submarine-game",
      "scope": "unverified-project",
      "note": "MIT-licensed code and first-party assets; third-party assets listed in ASSETS.md. Local build not run during review."
    },
    "evidence": {
      "label": "Read the oryn-dev AI platform disclosure",
      "url": "https://github.com/lappemic/awesome-ai-built-games/issues/190",
      "note": "oryn-dev discloses that games in this Babylon.js series are created with the Oryn AI game engine."
    },
    "resourceIds": [
      "babylonjs"
    ]
  },
  {
    "id": "channel-6-night-shift",
    "title": "Channel 6: Night Shift",
    "description": "Monitor six CRT security feeds inside a 1987 local TV station in Babylon.js, spotting subtle supernatural anomalies across rooms and filing desk reports before the signal collapses.",
    "engine": "Babylon.js · TypeScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Published by oryn-dev as an open-source Babylon.js game created with the Oryn AI game engine, with AI generating the TypeScript gameplay and anomaly systems.",
    "steps": [
      "Start the midnight watch in the browser and inspect all six CRT monitors from Lobby to Roof.",
      "Select the room and anomaly category on the control console and hit Send when something changes.",
      "Review the MIT repository to see how six live camera render targets feed the 3D control desk."
    ],
    "tutorial": {
      "label": "Read the Channel 6 quickstart",
      "url": "https://github.com/oryn-dev/babylonjs-horror-game/blob/9db9feefbe9b544fc2ac49d6de04936ffb86f0f9/README.md",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play Channel 6: Night Shift",
      "url": "https://oryn.dev/games/channel-6-night-shift",
      "kind": "playable",
      "note": "Hosted Babylon.js browser build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Channel 6 repository",
      "url": "https://github.com/oryn-dev/babylonjs-horror-game",
      "scope": "unverified-project",
      "note": "MIT-licensed code and first-party assets; third-party assets listed in ASSETS.md. Local build not run during review."
    },
    "evidence": {
      "label": "Read the oryn-dev AI platform disclosure",
      "url": "https://github.com/lappemic/awesome-ai-built-games/issues/190",
      "note": "oryn-dev discloses that its Babylon.js showcase games are built with the Oryn AI game engine."
    },
    "resourceIds": [
      "babylonjs"
    ]
  },
  {
    "id": "storm-county-tornado",
    "title": "Tornado Simulator: Storm County",
    "description": "Become a growing twister in a 3D Babylon.js destruction sandbox, starting as an EF0 rope funnel over farmland and swelling to EF5 as you tear through rural towns.",
    "engine": "Babylon.js · TypeScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Published by oryn-dev as an open-source Babylon.js project built with the Oryn AI game engine, with AI generating the tornado physics, debris simulation, and UI.",
    "steps": [
      "Open Storm County in the browser and steer the starter funnel across fences, barns, and vehicles.",
      "Trigger Space Surge as you grow from EF0 to EF3+ to lift houses and chain destruction bonuses.",
      "Inspect the MIT repository for Babylon.js vortex forces and destructible building meshes."
    ],
    "tutorial": {
      "label": "Read the Storm County quickstart",
      "url": "https://github.com/oryn-dev/babylonjs-tornado-simulator/blob/9a64c6ed3f8216e5a6905168b5a84046566c5841/README.md",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play Tornado Simulator: Storm County",
      "url": "https://oryn.dev/games/tornado-simulator",
      "kind": "playable",
      "note": "Hosted Babylon.js browser build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Storm County repository",
      "url": "https://github.com/oryn-dev/babylonjs-tornado-simulator",
      "scope": "unverified-project",
      "note": "MIT-licensed code and first-party assets; third-party assets listed in ASSETS.md. Local build not run during review."
    },
    "evidence": {
      "label": "Read the oryn-dev AI platform disclosure",
      "url": "https://github.com/lappemic/awesome-ai-built-games/issues/190",
      "note": "oryn-dev discloses that games in this Babylon.js showcase series are created with the Oryn AI game engine."
    },
    "resourceIds": [
      "babylonjs"
    ]
  },
  {
    "id": "catvaders-from-mars",
    "title": "Catvaders from Mars!",
    "description": "Pilot a flying saucer as an alien cat over 3D pumpkin farms, beaming up farmers, crops, and barns to grow your UFO across 20 portrait-friendly arcade stages.",
    "engine": "Three.js · TypeScript · Blender",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Ianis Tutunaru discloses building the game in 7 days with Claude Code writing all code, Blender conversion tools, and docs ticket by ticket, plus a local image model for UI art.",
    "steps": [
      "Open the browser build on itch.io and drag to steer the UFO over the farm fields.",
      "Beam up small objects and farmers to fill the growth meter and unlock larger targets.",
      "Read the repository README for the 7-day ticket-per-chat Claude Code workflow and Blender pipeline."
    ],
    "tutorial": {
      "label": "Read the 7-day AI build log",
      "url": "https://github.com/iantutunaru/Project-Tornado-3D/blob/a39c07b9bc2737f66f16ced9a60c470bf08fcd5c/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Catvaders from Mars!",
      "url": "https://iantutunaru.itch.io/catvaders-from-mars",
      "kind": "playable",
      "note": "Author-hosted itch.io browser build checked for availability over HTTPS on 2026-12-21; supports phone and desktop browsers."
    },
    "source": {
      "label": "View the Catvaders from Mars! repository",
      "url": "https://github.com/iantutunaru/Project-Tornado-3D",
      "scope": "unverified-project",
      "note": "Public source repository for inspection; third-party Synty Studios farm packs are excluded or subject to separate rights. No open-source license file found."
    },
    "evidence": {
      "label": "Read the Claude Code workflow disclosure",
      "url": "https://github.com/iantutunaru/Project-Tornado-3D/blob/a39c07b9bc2737f66f16ced9a60c470bf08fcd5c/README.md",
      "note": "The README explicitly credits Claude Code for all code, tools, and docs, and a local image model for UI art."
    },
    "resourceIds": [
      "claude-code",
      "threejs",
      "blender"
    ]
  },
  {
    "id": "echoes-of-velora",
    "title": "Echoes of Velora",
    "description": "Play as two cats on the same sunlit rooftop plaza separated by two centuries, using a glowing floor portal to solve 3D environmental puzzles in Three.js and WebGL2.",
    "engine": "Three.js · WebGL2 · TypeScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Arne Franz directs the concept and discloses that OpenAI Codex wrote most of the TypeScript, Three.js, and Web Audio codebase, with full build and testing notes in the repository.",
    "steps": [
      "Open the hosted web build and explore the rooftop plaza around the glowing time portal.",
      "Coordinate actions between the two eras so changes on one rooftop open paths on the other.",
      "Read the MIT repository documentation detailing how OpenAI Codex built and tested the 3D adventure."
    ],
    "tutorial": {
      "label": "Read the project and build notes",
      "url": "https://github.com/arnefranz-del/echoes-of-velora/blob/e90185f9d65a96bbda26e3a62dcd7455fbd74fba/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Echoes of Velora",
      "url": "https://echoes-of-velora.kitchen-build.workers.dev/play/?lang=en",
      "kind": "playable",
      "note": "Hosted Cloudflare Workers WebGL2 build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Echoes of Velora repository",
      "url": "https://github.com/arnefranz-del/echoes-of-velora",
      "scope": "unverified-project",
      "note": "MIT-licensed TypeScript and Three.js project; local build not run during review."
    },
    "evidence": {
      "label": "Read the OpenAI Codex disclosure",
      "url": "https://github.com/arnefranz-del/echoes-of-velora/blob/e90185f9d65a96bbda26e3a62dcd7455fbd74fba/README.md",
      "note": "The README explicitly credits OpenAI Codex for most of the TypeScript, Three.js, and Web Audio code under Arne Franz’s direction."
    },
    "resourceIds": [
      "codex",
      "threejs"
    ]
  },
  {
    "id": "rail-jumper",
    "title": "RailJumper",
    "description": "Sprint down three low-poly 3D railway tracks in Three.js, weaving between oncoming trains, leaping wooden barriers, and collecting coins in an endless browser runner.",
    "engine": "Three.js · TypeScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator David Augustat explicitly notes that RailJumper was entirely vibe-coded using OpenAI Codex (GPT-6 Astra and GPT-5.6).",
    "steps": [
      "Open the GitHub Pages build and dash between the three railway lanes with arrow keys or swipes.",
      "Jump over barriers and climb train ramps to chain coin lines as speed increases.",
      "Inspect the MIT TypeScript and Three.js source to review procedural track spawning and collision checks."
    ],
    "tutorial": {
      "label": "Read the RailJumper README",
      "url": "https://github.com/davidaugustat/rail-jumper-game/blob/4bf6b7978654a0d228fe54e016f2cac799e318b2/README.md",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play RailJumper",
      "url": "https://davidaugustat.github.io/rail-jumper-game/",
      "kind": "playable",
      "note": "Hosted GitHub Pages Three.js build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the RailJumper repository",
      "url": "https://github.com/davidaugustat/rail-jumper-game",
      "scope": "unverified-project",
      "note": "MIT-licensed TypeScript and Three.js project; local build not run during review."
    },
    "evidence": {
      "label": "Read the OpenAI Codex note",
      "url": "https://github.com/davidaugustat/rail-jumper-game/blob/4bf6b7978654a0d228fe54e016f2cac799e318b2/README.md",
      "note": "The README explicitly states the game was entirely vibe-coded with OpenAI Codex."
    },
    "resourceIds": [
      "codex",
      "threejs"
    ]
  },
  {
    "id": "shiftland",
    "title": "Shiftland",
    "description": "Slide colored tectonic plates along rails in a 3D Three.js island puzzle: pushing plates together raises mountain peaks for goats, while pulling them apart floods bays for lighthouses and buoys.",
    "engine": "Three.js · TypeScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Creator Victor discloses that an AI coding agent (Claude) designed and coded the game while the human creator picked the concept, playtested levels, and approved every change.",
    "steps": [
      "Open Shiftland on itch.io and drag a colored tectonic plate along its rail track.",
      "Watch colliding plates rise into peaks and gaps fill with sea to satisfy every landmark’s condition in par moves.",
      "Read the repository README for the Game Off 2026 SHIFT puzzle rules and agent workflow notes."
    ],
    "tutorial": {
      "label": "Read the puzzle mechanics and README",
      "url": "https://github.com/vsolano9/shiftland/blob/fcde50ac79b88fa70e6ea1a8cce54c6b1f9a4442/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Shiftland",
      "url": "https://thechosenvictor.itch.io/shiftland",
      "kind": "playable",
      "note": "GitHub Game Off 2026 browser build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Shiftland repository",
      "url": "https://github.com/vsolano9/shiftland",
      "scope": "unverified-project",
      "note": "All-rights-reserved public source shared for Game Off 2026 review; not open source. Local build not run during review."
    },
    "evidence": {
      "label": "Read the creator’s Claude disclosure",
      "url": "https://github.com/vsolano9/shiftland/blob/fcde50ac79b88fa70e6ea1a8cce54c6b1f9a4442/README.md",
      "note": "The README explicitly credits an AI coding agent (Claude) for designing and coding the game under Victor’s direction."
    },
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "vroom-citadel",
    "title": "Vroom",
    "description": "Race a spiked battle truck across floating storm bridges and clash with towering mechanical bosses in a Three.js arcade driving game with procedural art and sound.",
    "engine": "Three.js · HTML5 · Web Audio",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Zac Acker discloses designing and directing Vroom while building it with Claude Code using five parallel builders, generating all art and sound directly in code.",
    "steps": [
      "Launch the GitHub Pages build and customize or pick a vehicle in the garage.",
      "Hit boost strips along the elevated rain-swept track and battle the mechanical citadel boss.",
      "Read SPEC.md and the README version log to trace the five-parallel-builder Claude Code setup."
    ],
    "tutorial": {
      "label": "Read the design spec and Claude Code notes",
      "url": "https://github.com/Acker-Cloud/vroom/blob/a789ac6167bf23e3f070960e939ff736813e7f0b/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Vroom",
      "url": "https://acker-cloud.github.io/vroom/",
      "kind": "playable",
      "note": "Hosted GitHub Pages Three.js build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Vroom repository",
      "url": "https://github.com/Acker-Cloud/vroom",
      "scope": "unverified-project",
      "note": "MIT-licensed repository with SPEC.md, Three.js gameplay, and procedural audio; local build not run during review."
    },
    "evidence": {
      "label": "Read the five-parallel-builders Claude Code disclosure",
      "url": "https://github.com/Acker-Cloud/vroom/blob/a789ac6167bf23e3f070960e939ff736813e7f0b/README.md",
      "note": "The README explicitly attributes code, procedural art, and sound to Claude Code under Zac Acker’s direction."
    },
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "desperation-web",
    "title": "DESPERATION (Browser Demake)",
    "description": "Sneak through a pitch-black abandoned military research facility in a Three.js first-person stealth horror demake reconstructed from an Unreal Engine 5 level map.",
    "engine": "Three.js · JavaScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "The creator explicitly discloses that this browser demake was built with Claude Code, reconstructing rooms, doors, lockers, and pickups from the original Unreal Engine 5 LabLevel layout.",
    "steps": [
      "Open the browser demake on itch.io and sweep the dark lab corridors with your flashlight.",
      "Locate power switches and keycards while hiding in lockers to avoid alerting the creature.",
      "Inspect the js/ source directory and single-file build pipeline in the repository."
    ],
    "tutorial": {
      "label": "Read the demake architecture README",
      "url": "https://github.com/Twen918/desperation-web/blob/5979fd30ecd496f363b4cf03bbd7e3b8e94a58d5/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play DESPERATION Browser Demake",
      "url": "https://twen7.itch.io/desperationweb",
      "kind": "playable",
      "note": "Author-hosted itch.io browser build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the DESPERATION repository",
      "url": "https://github.com/Twen918/desperation-web",
      "scope": "unverified-project",
      "note": "Public Three.js repository including modular js/ sources and single-file build; inspect LICENSE for exact terms. Local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code disclosure",
      "url": "https://github.com/Twen918/desperation-web/blob/5979fd30ecd496f363b4cf03bbd7e3b8e94a58d5/README.md",
      "note": "The README explicitly states this browser demake was built with Claude Code."
    },
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "zhuv",
    "title": "Zsuv",
    "description": "Drive a rugged utility truck across flood-damaged Ukrainian mountain dirt roads in Godot 4.7 and Jolt Physics, winching past landslides, laying gravel, and rebuilding bridges to reach a cut-off village.",
    "engine": "Godot 4.7 · GDScript · Jolt Physics",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "The creator discloses using Claude Code as the coding agent for code, text, and procedural 3D art, paired with CC0 sound effects.",
    "steps": [
      "Open the Game Off 2026 browser build on itch.io and scout the flooded mountain track from the railhead.",
      "Use the mouse-aimed winch (F) and terrain tools to clear landslides, lay gravel, and bridge washouts.",
      "Browse the Godot 4.7 repository to inspect procedural terrain shaders and Jolt vehicle physics."
    ],
    "tutorial": {
      "label": "Read the Zsuv controls and Godot setup",
      "url": "https://github.com/Codir/zsuv/blob/e0d4f360a2ae9fe289c27107185fdac1b0a4b5a4/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Zsuv",
      "url": "https://codirs.itch.io/zhuv",
      "kind": "playable",
      "note": "GitHub Game Off 2026 browser and desktop release on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Zsuv Godot repository",
      "url": "https://github.com/Codir/zsuv",
      "scope": "unverified-project",
      "note": "Public Godot 4.7 repository with procedural assets and CC0 audio; no LICENSE file confirmed in repo root. Local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code disclosure",
      "url": "https://github.com/Codir/zsuv/blob/e0d4f360a2ae9fe289c27107185fdac1b0a4b5a4/README.md",
      "note": "The README explicitly credits Claude Code for writing the code, text, and procedural art."
    },
    "resourceIds": [
      "claude-code",
      "godot-engine"
    ]
  },
  {
    "id": "winter-holidays-shift",
    "title": "Winter Holidays: Shift Your Vision",
    "description": "Use a magic RGB CRT projector in a cozy 3D Godot 4.7 room to shift color wavelengths, align overlapping snowflake illusions, and transform clutter into New Year decorations.",
    "engine": "Godot 4.7 · GDScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Creator LiaOxalid discloses in the README that the GDScript code was written with the help of Claude (Anthropic) and edited by the creator during GitHub Game Off 2026.",
    "steps": [
      "Open the browser build on itch.io and look around the dimly lit holiday room.",
      "Press Shift to cycle red, green, and blue projector channels and align hidden room objects.",
      "Explore the MIT Godot 4.7 project to see how dynamic color-channel shaders and adaptive music work."
    ],
    "tutorial": {
      "label": "Read the Godot project README",
      "url": "https://github.com/LiaOxalid/Winter-Holidays-Shift-Your-vision/blob/25875dfcdeb206673eefa120d1e6c36daa6922d9/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Winter Holidays: Shift Your Vision",
      "url": "https://wonderstroph.itch.io/winter-holidays-shift-your-vision",
      "kind": "playable",
      "note": "GitHub Game Off 2026 browser build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Godot 4.7 repository",
      "url": "https://github.com/LiaOxalid/Winter-Holidays-Shift-Your-vision",
      "scope": "unverified-project",
      "note": "MIT-licensed Godot 4.7 project created during Game Off 2026; local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude code assistance disclosure",
      "url": "https://github.com/LiaOxalid/Winter-Holidays-Shift-Your-vision/blob/25875dfcdeb206673eefa120d1e6c36daa6922d9/README.md",
      "note": "The README explicitly notes that code was written with Claude (Anthropic) and edited by the author."
    },
    "resourceIds": [
      "godot-engine"
    ]
  },
  {
    "id": "leafline",
    "title": "Leafline",
    "description": "Climb an enormous procedurally generated tree as a leafcutter ant in Unreal Engine 5.8, navigating branches, wind, and scent trails rendered purely through C++ meshes and shaders.",
    "engine": "Unreal Engine 5.8 · C++",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Creator InventivetalentDev discloses directing AI coding agents (Claude and Codex) to write most of the C++ procedural generation code, along with AI-generated concept and key art.",
    "steps": [
      "Download the Game Off 2026 release from itch.io and start climbing the giant tree trunk.",
      "Follow scent trails across branches and foliage while managing wind and elevation.",
      "Inspect the MIT Unreal Engine 5.8 C++ repository to see ProceduralMeshComponent generation with zero texture files."
    ],
    "tutorial": {
      "label": "Read the Unreal Engine 5.8 build and procedural notes",
      "url": "https://github.com/InventivetalentDev/Leafline/blob/7963c90517f8c88c67201460bec315f8714e85e8/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Download Leafline on itch.io",
      "url": "https://inventivetalent.itch.io/leafline",
      "kind": "download",
      "note": "GitHub Game Off 2026 Unreal Engine 5.8 release page on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Leafline UE 5.8 repository",
      "url": "https://github.com/InventivetalentDev/Leafline",
      "scope": "unverified-project",
      "note": "MIT-licensed Unreal Engine 5.8 C++ source; local UE build not run during review."
    },
    "evidence": {
      "label": "Read the AI use and credits section",
      "url": "https://github.com/InventivetalentDev/Leafline/blob/7963c90517f8c88c67201460bec315f8714e85e8/README.md#ai-use-and-credits",
      "note": "The README explicitly discloses AI-agent-written C++ code and AI-generated concept and key art under one human director."
    },
    "resourceIds": [
      "claude-code",
      "codex",
      "unreal-engine"
    ]
  },
  {
    "id": "zombi-craft",
    "title": "Zombi Craft",
    "description": "Build and defend a 3D voxel village in Three.js, playing solo in the browser or hosting local-network multiplayer matches where one side fortifies walls and another leads the undead.",
    "engine": "Three.js · JavaScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Creator Makar200410 discloses using Claude Code for the Three.js voxel game and OpenAI Codex for the companion website and distribution tooling.",
    "steps": [
      "Open the browser build to enter the voxel village world in solo mode.",
      "Gather blocks and fortify the settlement before dusk brings undead raiders and necromancers.",
      "Inspect the GitHub repository for the Three.js voxel engine and local multiplayer hosting tools."
    ],
    "tutorial": {
      "label": "Read the Russian project README",
      "url": "https://github.com/Makar200410/Zombi_craft/blob/bb871747ea359092e44b3dd1aa905590a4597fff/README.md",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play Zombi Craft",
      "url": "https://makar200410.github.io/Zombi_craft/play.html",
      "kind": "playable",
      "note": "Hosted GitHub Pages Three.js build checked for availability over HTTPS on 2026-12-21; interface is in Russian."
    },
    "source": {
      "label": "View the Zombi Craft repository",
      "url": "https://github.com/Makar200410/Zombi_craft",
      "scope": "unverified-project",
      "note": "Public JavaScript and Three.js repository for inspection; no open-source license file found in repo root. Local build not run during review."
    },
    "evidence": {
      "label": "Read the creator’s Claude Code and Codex submission",
      "url": "https://github.com/lappemic/awesome-ai-built-games/issues/234",
      "note": "Submitted by Makar200410 disclosing Claude Code for the game and OpenAI Codex for the companion site and tooling."
    },
    "resourceIds": [
      "claude-code",
      "codex",
      "threejs"
    ]
  },
  {
    "id": "koa-sky-zoo",
    "title": "Koa Sky Zoo",
    "description": "Pilot Koa’s hot-air balloon between floating islands in a 3D Godot wildlife adventure, framing fantasy animals through a viewfinder and screening your films at the village cinema.",
    "engine": "Godot · GDScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Producer Thane Fitzgerald discloses on itch.io and GitHub that ChatGPT and Codex wrote the application code and AI tools generated the graphics, sounds, and text under human direction.",
    "steps": [
      "Download the free Windows 11 beta from itch.io or GitHub Releases and fly to Emerald Canopy.",
      "Frame the red panda inside the golden viewfinder brackets to capture photos and short film clips.",
      "Return to Mistvale village cinema to screen your wildlife reels and explore the public Godot repository."
    ],
    "tutorial": {
      "label": "Read the Koa Sky Zoo release guide",
      "url": "https://github.com/tfitzgerald/KoaSkyZoo/blob/4a4960bcb34a629ee10cad8488fafd2ba7db6433/README.md",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Download Koa Sky Zoo on itch.io",
      "url": "https://tfitzgeraldrogerscom.itch.io/koa-sky-zoo",
      "kind": "download",
      "note": "Free Windows 11 Godot build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Koa Sky Zoo repository",
      "url": "https://github.com/tfitzgerald/KoaSkyZoo",
      "scope": "unverified-project",
      "note": "Public Godot repository with release notes and media; inspect LICENSE for reuse terms. Local build not run during review."
    },
    "evidence": {
      "label": "Read the itch.io AI disclosure and submission",
      "url": "https://tfitzgeraldrogerscom.itch.io/koa-sky-zoo",
      "note": "The itch.io page and creator submission (#278) disclose AI-assisted code, graphics, sounds, and text using ChatGPT and Codex."
    },
    "resourceIds": [
      "codex",
      "godot-engine"
    ]
  },
  {
    "id": "pocket-salvage",
    "title": "Pocket Salvage",
    "description": "Operate a swinging overhead crane in a pixel-art Godot scrapyard, swapping between a magnet and a claw at tool stands to sort copper, rubber, and steel before time runs out.",
    "engine": "Godot · GDScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Creators RaresKeY and Dale Mooney disclose using Claude and Codex to write the Godot game code alongside Dale’s Bitwright tool for pixel art, with prompts and commits public in the repository.",
    "steps": [
      "Open the web build, click Start to enable audio, and swing the magnet crane over steel scrap.",
      "Swap to the claw at the left tool stands to grab copper and rubber pieces into matching color bins.",
      "Inspect the public Godot repository for prompts, physics crane ropes, and desktop export releases."
    ],
    "tutorial": {
      "label": "Read the controls and Godot project README",
      "url": "https://github.com/RaresKeY/pocket-salvage/blob/6c5209a48da2c265a193aa0c361fa3e3166cb39d/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Pocket Salvage",
      "url": "https://pocket-salvage.web.app/",
      "kind": "playable",
      "note": "Author-hosted Godot WebGL build checked for availability over HTTPS on 2026-12-21; desktop builds also on GitHub Releases."
    },
    "source": {
      "label": "View the Pocket Salvage repository",
      "url": "https://github.com/RaresKeY/pocket-salvage",
      "scope": "unverified-project",
      "note": "Public Godot repository containing source, prompts, and releases; no LICENSE file confirmed in repo root. Local build not run during review."
    },
    "evidence": {
      "label": "Read the creator’s Claude and Codex submission",
      "url": "https://github.com/lappemic/awesome-ai-built-games/issues/49",
      "note": "Submitted by RaresKeY disclosing Claude and Codex for code alongside public prompts and commit history."
    },
    "resourceIds": [
      "codex",
      "godot-engine"
    ]
  },
  {
    "id": "dvandva-hyde",
    "title": "Dvandva (Jekyll & Hyde)",
    "description": "Play a Victorian Gothic deckbuilder in Godot 4.7 where each night splits between Dr. Jekyll’s laboratory and Mr. Hyde’s back alley, balancing Paper cards, Ink corruption, and alchemical instruments.",
    "engine": "Godot 4.7 · GDScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Creator madki documents AI-assisted Godot development with Claude Code directly in the repository README alongside local Claude configuration guidance.",
    "steps": [
      "Open Dvandva on itch.io and play through a three-round night balancing Jekyll and Hyde hands.",
      "Visit The Laboratory at dawn to buy Reason, Piety, or Balance cards and alchemical instruments.",
      "Inspect the Godot 4.7 repository to see how card rules, dual-persona states, and web exports are structured."
    ],
    "tutorial": {
      "label": "Read the Godot 4.7 and Claude setup README",
      "url": "https://github.com/madki/hyde/blob/c5c4a8a1f5479e6dc542a19243487848da9274f7/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Dvandva",
      "url": "https://littleinfinity.itch.io/dvandva",
      "kind": "playable",
      "note": "GitHub Game Off 2026 Godot WebGL build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Dvandva repository",
      "url": "https://github.com/madki/hyde",
      "scope": "unverified-project",
      "note": "Public Godot 4.7 repository; inspect LICENSE for exact reuse terms. Local build not run during review."
    },
    "evidence": {
      "label": "Read the AI-assisted Claude disclosure",
      "url": "https://github.com/madki/hyde/blob/c5c4a8a1f5479e6dc542a19243487848da9274f7/README.md",
      "note": "The README explicitly documents AI-assisted Godot development with Claude Code."
    },
    "resourceIds": [
      "claude-code",
      "godot-engine"
    ]
  },
  {
    "id": "i-am-hell",
    "title": "I Am Hell",
    "description": "Survive single-screen Godot 4.7 action arenas with zero direct attacks: bait enemies into shooting or charging, then press Shift at the last instant to swap places so their own blow hits them.",
    "engine": "Godot 4.7 · GDScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Creator lvyuchuiyi discloses using OpenAI Codex as a development assistant for code review, bug diagnosis, applied fixes, and documentation while handling design, levels, and playtesting.",
    "steps": [
      "Open I Am Hell on itch.io and use A/D, Space, and mouse aim to bait the first enemy attack.",
      "Press Shift or Left Click right before impact to trigger a Perfect Shift swap.",
      "Browse the Godot 4.7 repository for swap hitstop effects, manga impact frames, and level scenes."
    ],
    "tutorial": {
      "label": "Read the bilingual quick start and controls",
      "url": "https://github.com/lvyuchuiyi/i-am-hell/blob/379b890080c18b991947d534f08d75f622fb038d/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play I Am Hell",
      "url": "https://lvyuchuiyi.itch.io/i-am-hell",
      "kind": "playable",
      "note": "GitHub Game Off 2026 Godot WebGL build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the I Am Hell repository",
      "url": "https://github.com/lvyuchuiyi/i-am-hell",
      "scope": "unverified-project",
      "note": "Public Godot 4.7 repository; no LICENSE file confirmed in repo root. Local build not run during review."
    },
    "evidence": {
      "label": "Read the AI Use Disclosure section",
      "url": "https://github.com/lvyuchuiyi/i-am-hell/blob/379b890080c18b991947d534f08d75f622fb038d/README.md#ai-use-disclosure",
      "note": "The README AI Use Disclosure specifies OpenAI Codex for code review, bug diagnosis, applied fixes, and documentation."
    },
    "resourceIds": [
      "codex",
      "godot-engine"
    ]
  },
  {
    "id": "payload-protocol",
    "title": "Payload Protocol",
    "description": "Pack volatile cargo contracts into a spaceship hold in Godot 4.7 before each warp jump sends every unsecured crate sliding into walls, crystals, and fuel drums.",
    "engine": "Godot 4.7 · GDScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "The creator discloses AI-assisted code and text on the official itch.io game page and publishes the project’s architecture rules in CLAUDE.md inside the repository.",
    "steps": [
      "Open Payload Protocol on itch.io, accept cargo contracts on the left, and pack freight into the hold grid.",
      "Check the jump shift arrows above the bay, buy clamps or shock sponges, and hit Launch.",
      "Inspect the Godot 4.7 repository and CLAUDE.md to see how sliding physics and contract scoring work."
    ],
    "tutorial": {
      "label": "Read the gameplay guide and Godot README",
      "url": "https://github.com/islu/Payload-Protocol/blob/3f4c9d95ad7016da3745ff7f16285dc153b74873/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Payload Protocol",
      "url": "https://1slu.itch.io/payload-protocol",
      "kind": "playable",
      "note": "GitHub Game Off 2026 Godot WebGL build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Payload Protocol repository",
      "url": "https://github.com/islu/Payload-Protocol",
      "scope": "unverified-project",
      "note": "Public Godot 4.7 repository; inspect LICENSE for exact reuse terms. Local build not run during review."
    },
    "evidence": {
      "label": "Read the itch.io AI disclosure",
      "url": "https://1slu.itch.io/payload-protocol",
      "note": "The official itch.io page discloses AI-assisted code and text, accompanied by CLAUDE.md in the source repository."
    },
    "resourceIds": [
      "claude-code",
      "godot-engine"
    ]
  },
  {
    "id": "two-realities",
    "title": "Two Realities",
    "description": "Shift between a warm yellow world and a watching grey world across 13 rhythm-inflected platforming stages built in Go and Ebitengine, collecting fragments to return before facing the Warden.",
    "engine": "Go · Ebitengine · WebAssembly",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Creator Caio Carvalho discloses in the README that the game was made with Claude Code (Anthropic) with no AI image, audio, or voice generators—all pixels and synthesized music come from Go code.",
    "steps": [
      "Launch the WebAssembly build on itch.io and move through the opening Yellow reality room.",
      "Shift into Grey to cross ghosted obstacles and collect yellow fragments required to shift back.",
      "Explore the pure Go packages under internal/ for physics, rhythm clock, and synth music generation."
    ],
    "tutorial": {
      "label": "Read the Go and Ebitengine architecture README",
      "url": "https://github.com/carvalhocaio/two-realities/blob/64f6af4008910ad4b090e1aaa794f85a7be34ad6/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Two Realities",
      "url": "https://carvalhocaio.itch.io/two-realities",
      "kind": "playable",
      "note": "GitHub Game Off 2026 Ebitengine WebAssembly build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Two Realities Go repository",
      "url": "https://github.com/carvalhocaio/two-realities",
      "scope": "unverified-project",
      "note": "Public Go and Ebitengine repository; no LICENSE file confirmed in repo root. Local build not run during review."
    },
    "evidence": {
      "label": "Read the AI use section",
      "url": "https://github.com/carvalhocaio/two-realities/blob/64f6af4008910ad4b090e1aaa794f85a7be34ad6/README.md#ai-use",
      "note": "The AI use section explicitly credits Claude Code (Anthropic) and confirms zero AI image or audio generators were used."
    },
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "highrise-city",
    "title": "Highrise",
    "description": "Slide and merge matching isometric buildings 2048-style on a floating green island in Python and pygame-ce, growing wooden cottages into towering landmarks across eras.",
    "engine": "Python · pygame-ce",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Creator vectorviolet discloses using Claude Code as a coding assistant alongside OpenAI Codex image generation (post-processed and MIT-licensed) for buildings, boosters, and tiles.",
    "steps": [
      "Download the release build from itch.io or GitHub Releases and place starter cottages on the isometric island.",
      "Slide matching tiers together to merge taller towers, buy boosts, and expand the island grid.",
      "Inspect the MIT Python and pygame-ce repository with CI and test coverage."
    ],
    "tutorial": {
      "label": "Read the Highrise gameplay and build README",
      "url": "https://github.com/vectorviolet/highrise/blob/b80545ffba6c4ae82fa7a084d64bc9a38688549e/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Download Highrise on itch.io",
      "url": "https://umutcanekinci.itch.io/highrise",
      "kind": "download",
      "note": "Desktop builds hosted on itch.io and GitHub Releases; page checked over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Highrise Python repository",
      "url": "https://github.com/vectorviolet/highrise",
      "scope": "unverified-project",
      "note": "MIT-licensed Python 3.12 and pygame-ce project including post-processed sprites and tests; local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code and Codex asset disclosure",
      "url": "https://github.com/vectorviolet/highrise/blob/b80545ffba6c4ae82fa7a084d64bc9a38688549e/README.md",
      "note": "The README explicitly credits Claude Code for coding assistance and OpenAI Codex for generated building art."
    },
    "resourceIds": [
      "claude-code",
      "codex"
    ]
  },
  {
    "id": "chokepoint-td",
    "title": "Chokepoint",
    "description": "Defend a winding desert-and-grass path across 25 escalating waves and endless mode in a Python pygame-ce tower defense game with upgradeable turrets and air strikes.",
    "engine": "Python · pygame-ce",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Creator vectorviolet discloses building Chokepoint with Claude Code as a coding assistant while directing game design, art direction, playtesting, and code review.",
    "steps": [
      "Open the itch.io release page to play or download the desktop build and place starter turrets along the bend.",
      "Upgrade gun, missile, and laser emplacements across 25 rounds while managing gold and wave speed.",
      "Browse the MIT Python repository to review enemy pathing, projectile targeting, and automated tests."
    ],
    "tutorial": {
      "label": "Read the Chokepoint README",
      "url": "https://github.com/vectorviolet/chokepoint/blob/7200461be2181324fff2cc648ba6df2e65c273bf/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Get Chokepoint on itch.io",
      "url": "https://umutcanekinci.itch.io/chokepoint",
      "kind": "download",
      "note": "itch.io release page (desktop builds and web support noted in README); checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Chokepoint repository",
      "url": "https://github.com/vectorviolet/chokepoint",
      "scope": "unverified-project",
      "note": "MIT-licensed Python 3.12 and pygame-ce project with automated test suite; local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code disclosure",
      "url": "https://github.com/vectorviolet/chokepoint/blob/7200461be2181324fff2cc648ba6df2e65c273bf/README.md",
      "note": "The README explicitly credits Claude Code as a coding assistant under human design and playtesting."
    },
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "standoff-coop",
    "title": "Standoff",
    "description": "Fight off zombie waves solo or with up to three friends online in a Python pygame-ce top-down shooter, buying rifles, shotguns, and barricades to protect your base.",
    "engine": "Python · pygame-ce",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Creator vectorviolet discloses using Claude Code as a coding assistant and Google Gemini for the MIT-licensed store cover, paired with Kenney CC0 sprites and human playtesting.",
    "steps": [
      "Download Standoff from itch.io or GitHub Releases, pick one of eight characters, and start an offline or hosted co-op match.",
      "Shoot incoming zombie waves, buy upgraded guns, and press E to preview and place defensive barricades.",
      "Inspect the MIT Python repository to examine room networking, zombie wave scaling, and weapon logic."
    ],
    "tutorial": {
      "label": "Read the Standoff multiplayer and build README",
      "url": "https://github.com/vectorviolet/standoff/blob/9a839a789cfe941f062112719625f5529fcea53c/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Download Standoff on itch.io",
      "url": "https://umutcanekinci.itch.io/standoff",
      "kind": "download",
      "note": "Desktop release page on itch.io (also on GitHub Releases); checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Standoff repository",
      "url": "https://github.com/vectorviolet/standoff",
      "scope": "unverified-project",
      "note": "MIT-licensed Python 3.12 and pygame-ce project with Kenney assets; local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code and Gemini disclosure",
      "url": "https://github.com/vectorviolet/standoff/blob/9a839a789cfe941f062112719625f5529fcea53c/README.md",
      "note": "The README credits Claude Code for coding assistance and Google Gemini for the store cover artwork."
    },
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "sushi-parade",
    "title": "Sushi Parade",
    "description": "Run a cozy illustrated conveyor-belt sushi counter in Phaser and TypeScript, tapping plates at the right instant to match orders for fox, raccoon, bunny, and bear diners.",
    "engine": "Phaser · TypeScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Ianis Tutunaru discloses building Sushi Parade in 4 days with Claude Code writing all code, tools, and documentation ticket by ticket, while local ComfyUI image and music models generated assets.",
    "steps": [
      "Open Sushi Parade on itch.io and watch customer order bubbles above the counter.",
      "Tap matching sushi plates on the moving conveyor belt before the bar fills up.",
      "Inspect the repository’s src/ Phaser modules and art/ ComfyUI generation workflows."
    ],
    "tutorial": {
      "label": "Read the 4-day Claude Code and ComfyUI log",
      "url": "https://github.com/iantutunaru/Project-Sushi-Belt/blob/feefc08aff9bc12c9a9b5c01f4ea1fc01c173d0c/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Sushi Parade",
      "url": "https://iantutunaru.itch.io/sushi-parade",
      "kind": "playable",
      "note": "Author-hosted itch.io browser build checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Sushi Parade repository",
      "url": "https://github.com/iantutunaru/Project-Sushi-Belt",
      "scope": "unverified-project",
      "note": "Public Phaser and TypeScript repository including ComfyUI sprite graphs; no open-source license file found. Local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code and ComfyUI disclosure",
      "url": "https://github.com/iantutunaru/Project-Sushi-Belt/blob/feefc08aff9bc12c9a9b5c01f4ea1fc01c173d0c/README.md",
      "note": "The README explicitly credits Claude Code for code/tools/docs and local AI models for sprites and music."
    },
    "resourceIds": [
      "claude-code",
      "phaser"
    ]
  },
  {
    "id": "night-baseball",
    "title": "Night Baseball",
    "description": "Step into the batter’s box under stadium floodlights in a zero-dependency Canvas 2D and Web Audio Japanese baseball game featuring strike-zone aiming, pitch speeds, and bunting.",
    "engine": "HTML5 Canvas · JavaScript · Web Audio",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "The creator explicitly discloses developing the game with Claude Code, detailing the AI coding process in the README, with zero external libraries, image files, or audio files.",
    "steps": [
      "Open the GitHub Pages build and line up the yellow batting cursor inside the strike zone.",
      "Press Space or click as the pitch crosses the plate, or use X for power swings and B to bunt.",
      "Read the Japanese Claude Code development section and inspect the zero-dependency Canvas 2D source."
    ],
    "tutorial": {
      "label": "Read the Japanese Claude Code development log",
      "url": "https://github.com/88ckszgp9m-netizen/night-baseball-game/blob/25b60bbab658e017ff98e9e4f9872bfbc6b5f787/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Night Baseball",
      "url": "https://88ckszgp9m-netizen.github.io/night-baseball-game/",
      "kind": "playable",
      "note": "Hosted GitHub Pages build checked for availability over HTTPS on 2026-12-21; interface is in Japanese."
    },
    "source": {
      "label": "View the Night Baseball repository",
      "url": "https://github.com/88ckszgp9m-netizen/night-baseball-game",
      "scope": "unverified-project",
      "note": "MIT-licensed zero-dependency HTML/CSS/JS project; local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code disclosure",
      "url": "https://github.com/88ckszgp9m-netizen/night-baseball-game/blob/25b60bbab658e017ff98e9e4f9872bfbc6b5f787/README.md",
      "note": "The README explicitly credits Claude Code for development and documents the workflow."
    },
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "chroma-swarm",
    "title": "CHROMA SWARM",
    "description": "Weave through glowing neon waves blending Space Invaders, Galaga, and Asteroids in a zero-dependency vanilla ES-module Canvas 2D arcade shooter with boss phases and hyperspace jumps.",
    "engine": "HTML5 Canvas · JavaScript · Web Audio",
    "track": "2d",
    "category": "ai-generated",
    "aiUse": "Roberto Micarelli discloses that CHROMA SWARM was built entirely with Claude Code, largely via parallel agents, with zero npm dependencies and zero external asset files.",
    "steps": [
      "Open the Vercel deployment and pilot your neon ship through the opening enemy formations.",
      "Chain kills to build multipliers, watch hyperspace risk, and survive wave bosses.",
      "Inspect the MIT vanilla ES-module repository and Italian parallel-agent development notes."
    ],
    "tutorial": {
      "label": "Read the Italian Claude Code parallel-agent notes",
      "url": "https://github.com/RobertoMicarelli/chroma-swarm/blob/948cb38c4d7982b7bb536cc975f07f43a9cd3372/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play CHROMA SWARM",
      "url": "https://chroma-swarm.vercel.app",
      "kind": "playable",
      "note": "Hosted Vercel build checked for availability over HTTPS on 2026-12-21; interface is in Italian."
    },
    "source": {
      "label": "View the CHROMA SWARM repository",
      "url": "https://github.com/RobertoMicarelli/chroma-swarm",
      "scope": "unverified-project",
      "note": "MIT-licensed zero-dependency Canvas 2D ES-module project; local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code disclosure",
      "url": "https://github.com/RobertoMicarelli/chroma-swarm/blob/948cb38c4d7982b7bb536cc975f07f43a9cd3372/README.md",
      "note": "The README explicitly states the game was built entirely with Claude Code using parallel agents."
    },
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "shift-neon-gravity",
    "title": "SHIFT (Neon Gravity)",
    "description": "Flip gravity on the fly across eight razor-sharp neon spike chambers in a GitHub Game Off 2026 Canvas platformer with a procedural Web Audio chiptune soundtrack that jumps an octave on every flip.",
    "engine": "HTML5 Canvas · JavaScript · Web Audio",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "The creator discloses that code and in-game text were written with Claude (Anthropic), with all neon visuals and adaptive chiptune music generated procedurally at runtime.",
    "steps": [
      "Open SHIFT on itch.io and press Shift or Space to invert gravity between floor and ceiling tracks.",
      "Collect gold shards and navigate spike corridors cleanly to beat par times across all eight stages.",
      "Inspect the MIT repository to see how gravity flips modulate the procedural Web Audio chiptune."
    ],
    "tutorial": {
      "label": "Read the Game Off 2026 README",
      "url": "https://github.com/AIVIETNAM-AIO-felixdoit/shift-game-off-2026/blob/f4a1a6f3432629fd3425725a7aed7018ae8937cb/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play SHIFT (Neon Gravity)",
      "url": "https://aivietnam-aio-felixdoit.itch.io/shift",
      "kind": "playable",
      "note": "GitHub Game Off 2026 browser build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the SHIFT repository",
      "url": "https://github.com/AIVIETNAM-AIO-felixdoit/shift-game-off-2026",
      "scope": "unverified-project",
      "note": "MIT-licensed JavaScript project with runtime-generated visuals and audio; local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude code and text disclosure",
      "url": "https://github.com/AIVIETNAM-AIO-felixdoit/shift-game-off-2026/blob/f4a1a6f3432629fd3425725a7aed7018ae8937cb/README.md",
      "note": "The README explicitly credits Claude (Anthropic) for helping write the code and in-game text."
    },
    "resourceIds": []
  },
  {
    "id": "shift-echo",
    "title": "SHIFT//ECHO",
    "description": "Step through an abandoned architectural archive in a zero-dependency Canvas 2D puzzle adventure where pressing Shift spawns an Echo that replays your recorded path in an overlapping reality.",
    "engine": "HTML5 Canvas · JavaScript · Web Audio",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "OnlyGenreStudio discloses in the README that SHIFT//ECHO was built with an AI-assisted production pipeline using custom zero-dependency Canvas 2D and Web Audio.",
    "steps": [
      "Open SHIFT//ECHO on itch.io and walk the opening limestone archive room to record your trace.",
      "Press Shift so your cyan Echo replays your steps to hold pressure plates while you cross to the brass exit arch.",
      "Inspect the MIT static HTML5 repository to study the layered dual-reality renderer and step recorder."
    ],
    "tutorial": {
      "label": "Read the SHIFT//ECHO README",
      "url": "https://github.com/OnlyGenreStudio/shift-echo/blob/2bbd7869c9a7ce24b019c9f73f87d3051ccc1ad7/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play SHIFT//ECHO",
      "url": "https://onlygenre.itch.io/shift-echo",
      "kind": "playable",
      "note": "GitHub Game Off 2026 static browser build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the SHIFT//ECHO repository",
      "url": "https://github.com/OnlyGenreStudio/shift-echo",
      "scope": "unverified-project",
      "note": "MIT-licensed zero-dependency HTML5 Canvas and Web Audio project; local build not run during review."
    },
    "evidence": {
      "label": "Read the AI-assisted production disclosure",
      "url": "https://github.com/OnlyGenreStudio/shift-echo/blob/2bbd7869c9a7ce24b019c9f73f87d3051ccc1ad7/README.md",
      "note": "The README explicitly states the game was built with an AI-assisted production pipeline."
    },
    "resourceIds": []
  },
  {
    "id": "scilly-scope",
    "title": "ScillyScope",
    "description": "Decode a hidden haiku about waves by ear and sight on a green CRT oscilloscope, playing notes on an alphabet-mapped Web Audio piano keyboard to match each word’s frequency signature.",
    "engine": "HTML5 Canvas · JavaScript · Web Audio",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Creator Sarah Rosanna Busch discloses building this solo HTML/CSS/JS Game Off 2025 entry with the help of GitHub Copilot to speed up development.",
    "steps": [
      "Open ScillyScope on itch.io and press Play Hidden Haiku to hear and watch the target wave melody.",
      "Pick a hidden word and use the labeled keyboard to record matching note frequencies on the oscilloscope.",
      "Review the public repository to see how Web Audio oscillators and Canvas oscilloscope traces are wired together."
    ],
    "tutorial": {
      "label": "Read the ScillyScope how-to-play notes",
      "url": "https://github.com/sarahRosannaBusch/ScillyScope/blob/ec0db979954d3172d7693c4d02545bc6b039d1b7/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play ScillyScope",
      "url": "https://ar0se.itch.io/scillyscope",
      "kind": "playable",
      "note": "GitHub Game Off 2025 browser build hosted on itch.io; checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the ScillyScope repository",
      "url": "https://github.com/sarahRosannaBusch/ScillyScope",
      "scope": "unverified-project",
      "note": "Public HTML/CSS/JavaScript repository for inspection; no open-source license file confirmed in repo root. Local build not run during review."
    },
    "evidence": {
      "label": "Read the GitHub Copilot disclosure",
      "url": "https://github.com/sarahRosannaBusch/ScillyScope/blob/ec0db979954d3172d7693c4d02545bc6b039d1b7/README.md",
      "note": "The README About section explicitly credits Copilot for helping speed up solo development."
    },
    "resourceIds": [
      "github-copilot"
    ]
  },
  {
    "id": "agentic-game-factory-demo",
    "title": "Present (Agentic Game Factory)",
    "description": "Leap across moonlit snowy rooftops and pine forests as a pixel-art winter wizard carrying a gift in the playable showcase game bundled with the Agentic Game Factory workflow.",
    "engine": "HTML5 Canvas · TypeScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "hackers&wizards publishes this example game alongside its CLAUDE.md rules and agent skills demonstrating step-by-step planning, implementation, and automated agent playtesting with Claude Code or Codex.",
    "steps": [
      "Play the hosted Present example in the browser and jump across snowy ledges collecting crystal shards.",
      "Inspect CLAUDE.md, .claude/rules/, and automated check scripts in the repository.",
      "Compare the game code against the documented agentic review loop that rates builds before shipping."
    ],
    "tutorial": {
      "label": "Read the Agentic Game Factory workflow guide",
      "url": "https://github.com/hackersandwizards/agentic-game-factory/blob/38e6a50eb59114746db9890c5c64a0d43905016c/README.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Present",
      "url": "https://hackersandwizards.github.io/agentic-game-factory/examples/present/",
      "kind": "playable",
      "note": "Hosted GitHub Pages example game checked for availability over HTTPS on 2026-12-21."
    },
    "source": {
      "label": "View the Agentic Game Factory repository",
      "url": "https://github.com/hackersandwizards/agentic-game-factory",
      "scope": "unverified-project",
      "note": "MIT-licensed repository containing the playable example game, skills, and automated checks; local build not run during review."
    },
    "evidence": {
      "label": "Read the Claude Code and Codex workflow disclosure",
      "url": "https://github.com/hackersandwizards/agentic-game-factory/blob/38e6a50eb59114746db9890c5c64a0d43905016c/README.md",
      "note": "The README documents building and playtesting the example game with Claude Code or Codex."
    },
    "resourceIds": [
      "claude-code",
      "codex"
    ]
  },
  {
    "id": "five-powers-1942",
    "title": "AI Five Powers: 1942",
    "description": "Command armies, navies, and industrial production on a 1942 WWII world map inspired by Axis & Allies directly in the browser, with optional bring-your-own-key LLM opponents that negotiate.",
    "engine": "TypeScript · Vite · HTML5",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Author hayneian000 discloses in the PR submission that most of the TypeScript codebase was written by an AI coding agent ('buddy' on Muse Spark) through pull requests directed, reviewed, and merged by the author.",
    "steps": [
      "Open the GitHub Pages board, select the 1942 world map, and spend IPCs during the Buy phase.",
      "Plan attacks, resolve battles, and deploy reinforcements across land and sea zones.",
      "Browse the MIT TypeScript repository and PR history showing AI-authored features and LLM commander integration."
    ],
    "tutorial": {
      "label": "Read the setup and game rules README",
      "url": "https://github.com/hayneian000/five-powers-ai/blob/b6cbab3332390d21111fdd4433a0d8a9df856d2d/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play AI Five Powers: 1942",
      "url": "https://hayneian000.github.io/five-powers-ai/",
      "kind": "playable",
      "note": "Hosted GitHub Pages strategy board game checked for availability over HTTPS on 2026-12-21; runs client-side with optional BYOK LLM commanders."
    },
    "source": {
      "label": "View the AI Five Powers repository",
      "url": "https://github.com/hayneian000/five-powers-ai",
      "scope": "unverified-project",
      "note": "MIT-licensed TypeScript and Vite project; local build not run during review."
    },
    "evidence": {
      "label": "Read the author’s AI development disclosure",
      "url": "https://github.com/lappemic/awesome-ai-built-games/issues/140",
      "note": "Submitted by hayneian000 detailing AI-agent pull-request development reviewed and merged by the maintainer."
    },
    "resourceIds": []
  },
  {
    "id": "jumi-eats-cans",
    "title": "Jumi Games: Zero Cat & Boxing Ring",
    "description": "Play a quirky collection of free Traditional Chinese pixel-cat browser minigames starring Jumi the orange-white cat—including chip-mutating exploration and boxing matches against robot vacuums.",
    "engine": "HTML5 Canvas · JavaScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "The jumi-games maintainers disclose that AI agents (Muse and GitHub Copilot) wrote essentially all of the Vanilla JavaScript and code-drawn pixel-sprite codebase.",
    "steps": [
      "Open the hosted browser game and steer Jumi using keyboard controls or on-screen buttons.",
      "Try both the zero-cat world and the boxing ring bouts against vacuum robots and rivals.",
      "Inspect the MIT repository to see code-drawn pixel sprites and the companion MCP server integration."
    ],
    "tutorial": {
      "label": "Read the Jumi Games README and game index",
      "url": "https://github.com/jumi-games/Jimmy-for-fun/blob/00537bd6b9f5af2668bcc11627f1c7b3d9bf8bae/README.md",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play Jumi Eats Cans",
      "url": "https://jumi-games.pages.dev/games/zero-cat/",
      "kind": "playable",
      "note": "Hosted Cloudflare Pages build checked for availability over HTTPS on 2026-12-21; interface is in Traditional Chinese (English portal also linked)."
    },
    "source": {
      "label": "View the Jumi Games repository",
      "url": "https://github.com/jumi-games/Jimmy-for-fun",
      "scope": "unverified-project",
      "note": "MIT-licensed Vanilla JavaScript and Canvas repository; local build not run during review."
    },
    "evidence": {
      "label": "Read the creator’s AI agent disclosure",
      "url": "https://github.com/lappemic/awesome-ai-built-games/issues/265",
      "note": "Submitted by jumi-games disclosing that AI agents and Copilot wrote essentially all of the codebase."
    },
    "resourceIds": [
      "github-copilot"
    ]
  },
  {
    "id": "abyssal-reel",
    "title": "Abyssal Reel",
    "description": "Drop your glowing hook down ten sunlit-to-abyssal ocean depth contracts in HTML5 Canvas, dodging jellyfish, snagging bounty scallops, unlocking six vessels, and filling a 16-species Fish Codex.",
    "engine": "HTML5 Canvas · TypeScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Creator shihebamrii discloses in the submitted build notes that Abyssal Reel was built with Gemini on HTML5 Canvas, publishing full TypeScript source, tests, and asset provenance.",
    "steps": [
      "Open Abyssal Reel in the browser and cast your line into Sunlit Harbor to clear the 40m depth goal.",
      "Steer the sinking hook past jellyfish toward glowing Pearl Scallop bounties and reel in your catch.",
      "Inspect the MIT TypeScript repository for depth contracts, procedural ocean layers, and unit tests."
    ],
    "tutorial": {
      "label": "Read the Abyssal Reel README and codex overview",
      "url": "https://github.com/shihebamrii/abyssal-reel/blob/a56a655708cfb51d461067cbc88ea19d1df011f0/README.md",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play Abyssal Reel",
      "url": "https://playgama.ai/play/2hxljx2yoh3ug6",
      "kind": "playable",
      "note": "Hosted browser build on Playgama checked for availability over HTTPS on 2026-12-21; supports desktop and mobile browsers."
    },
    "source": {
      "label": "View the Abyssal Reel repository",
      "url": "https://github.com/shihebamrii/abyssal-reel",
      "scope": "unverified-project",
      "note": "MIT-licensed TypeScript and HTML5 Canvas project with tests and asset provenance; local build not run during review."
    },
    "evidence": {
      "label": "Read the creator’s Gemini build disclosure",
      "url": "https://github.com/lappemic/awesome-ai-built-games/issues/272",
      "note": "Submitted by creator shihebamrii explicitly disclosing Gemini development on HTML5 Canvas."
    },
    "resourceIds": []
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
    "id": "the-shifting-house",
    "title": "The Shifting House",
    "description": "Escape a dollhouse by editing its assembly instructions. A single edit can move an entire row or column of rooms.",
    "engine": "HTML5 Canvas · JavaScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "The creator credits Claude Code for code, story and sound under their direction. Room imagery was rendered from credited CC0 scans and textures.",
    "steps": [
      "Begin Floor 1 and walk from the Kitchen into the Parlor.",
      "Preview a checkbox on the assembly sheet to see which destinations become reachable.",
      "Read the project notes for the room-graph rules and solver."
    ],
    "tutorial": {
      "label": "Read the project documentation",
      "url": "https://github.com/connabyss/shift-change/blob/36e4ea6d75321a26d80008ba3f0a148e8162b2bc/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play The Shifting House",
      "url": "https://connabyss.itch.io/the-shifting-house",
      "kind": "playable",
      "note": "Author-published browser build verified in a sandbox on 2026-12-14. Opened Floor 1, checked an attempted blocked route, and walked from the Kitchen into the Parlor in a sandboxed cloud browser."
    },
    "source": {
      "label": "View the project source",
      "scope": "unverified-project",
      "url": "https://github.com/connabyss/shift-change",
      "note": "Public project source and CC0 asset credits; no separate code reuse license was confirmed."
    },
    "evidence": {
      "label": "Read the creator’s AI disclosure",
      "url": "https://connabyss.itch.io/the-shifting-house",
      "note": "AI assistance disclosed by the creator on the project page."
    },
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "the-twilight-weaver",
    "title": "SHIFT: The Twilight Weaver",
    "description": "Switch between day and night to change the platforms and reach a crystal before taking the exit.",
    "engine": "HTML5 Canvas · JavaScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "The creator discloses generative AI assistance for in-game backgrounds, comic panels and boss artwork. The creator describes the engine and level layouts as handcrafted.",
    "steps": [
      "Start Night Bridge on the author's site.",
      "Press E to switch realms and compare the bridge above the spikes.",
      "Read the README for platform behavior, physics and asset disclosures."
    ],
    "tutorial": {
      "label": "Read the project documentation",
      "url": "https://github.com/rachmatsumo/shift-game/blob/22c5a3423e04cf7865d2d106256292953e060817/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play SHIFT: The Twilight Weaver",
      "url": "https://shift.webkuy.com/",
      "kind": "playable",
      "note": "Author-published browser build verified in a sandbox on 2026-12-14. Opened Night Bridge and switched between night and day, observing that the bridge over the spikes appeared at night and disappeared by day."
    },
    "source": {
      "label": "View the project source",
      "scope": "unverified-project",
      "url": "https://github.com/rachmatsumo/shift-game",
      "note": "The repository includes an MIT license; see the creator's separate asset disclosure and credits."
    },
    "evidence": {
      "label": "Read the creator’s AI disclosure",
      "url": "https://rachmatsumo.itch.io/shift-the-twilight-weaver",
      "note": "AI assistance disclosed by the creator on the project page."
    },
    "resourceIds": []
  },
  {
    "id": "blue-bay",
    "title": "Blue Bay",
    "description": "Buy cargo in one Mediterranean port and sell it in another. As the trading business grows, delegate deliveries to other ships.",
    "engine": "HTML5 Canvas · JavaScript",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "FrankHuang credits Claude for code, in-game text and translation, Jimeng for artwork, and Suno for music and effects.",
    "steps": [
      "Buy a crate of wine at Marseille's market.",
      "Sail to Genoa and compare the sale price, stock and cargo count.",
      "Read the project notes to see how the trading loop leads to helper ships."
    ],
    "tutorial": {
      "label": "Read the project documentation",
      "url": "https://github.com/Hangzhou-Star-Vision-Technology-Co-Ltd/game-off-2026-shift-research/blob/88d1e32d07302340b05aaa05a15957019d83b54e/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Blue Bay",
      "url": "https://frankhuang.itch.io/blue-bay",
      "kind": "playable",
      "note": "Author-published browser build verified in a sandbox on 2026-12-14. Bought one crate of wine in Marseille, sailed to Genoa and observed the cargo hold return to empty after selling it."
    },
    "source": {
      "label": "View the project source",
      "scope": "unverified-project",
      "url": "https://github.com/Hangzhou-Star-Vision-Technology-Co-Ltd/game-off-2026-shift-research",
      "note": "Public source for review. The creator explicitly does not grant an open-source license for the code or assets."
    },
    "evidence": {
      "label": "Read the creator’s AI disclosure",
      "url": "https://frankhuang.itch.io/blue-bay",
      "note": "AI assistance disclosed by the creator on the project page."
    },
    "resourceIds": []
  },
  {
    "id": "disco-shift",
    "title": "Disco Shift",
    "description": "Repair a distorted song through two-button puzzles that change its waveform, tempo and other effects.",
    "engine": "HTML5 Canvas · Web Audio",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Kuga Lab credits Claude for code, ChatGPT for edited character poses and Suno for the song. The creator designed and tested the rules.",
    "steps": [
      "Open the first tuning stage after the tutorials.",
      "Tap left or right to change the outline width; hold to change its height.",
      "Read the project notes for the audio processing and the distinction between code and media licenses."
    ],
    "tutorial": {
      "label": "Read the project documentation",
      "url": "https://github.com/kugavob-coder/disco-shift/blob/716d2ee6f37a8bef4e8041bf586de5f8e76bee02/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Disco Shift",
      "url": "https://kugalab.itch.io/disco-shift",
      "kind": "playable",
      "note": "Author-published browser build verified in a sandbox on 2026-12-14. Passed the onboarding and opened the waveform-tuning stage. The controls and moving waveform rendered in a sandboxed cloud browser."
    },
    "source": {
      "label": "View the project source",
      "scope": "unverified-project",
      "url": "https://github.com/kugavob-coder/disco-shift",
      "note": "MIT for code only. The repository distinguishes the music and character artwork from the code license."
    },
    "evidence": {
      "label": "Read the creator’s AI disclosure",
      "url": "https://kugalab.itch.io/disco-shift",
      "note": "AI assistance disclosed by the creator on the project page."
    },
    "resourceIds": []
  },
  {
    "id": "shifty-bits",
    "title": "Shifty Bits",
    "description": "Shift bits inside falling blocks without rotating their shape. Match four or more identical bits to clear them and trigger chains.",
    "engine": "CShift · WebAssembly",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "Pyrdacor credits AI for implementing the creator's rules in their CShift language and for building procedural audiovisual tools.",
    "steps": [
      "Skip the intro and open Normal mode.",
      "Use A or D on a block containing both bit values, then press Space to drop it.",
      "Read the pinned project documentation for seeded repeats and the shared game rules."
    ],
    "tutorial": {
      "label": "Read the project documentation",
      "url": "https://github.com/Pyrdacor/Shifty-Bits/blob/999d66146efdf4f177480270c5e3a2b5009646e2/README.md",
      "kind": "tutorial"
    },
    "demo": {
      "label": "Play Shifty Bits",
      "url": "https://pyrdacor.itch.io/shifty-bits",
      "kind": "playable",
      "note": "Author-published browser build verified in a sandbox on 2026-12-14. The author's v1.4 browser build rendered Normal mode. D cycled an active two-cell block from 10 to 01; a subsequent hard-drop increased the score without a line clear."
    },
    "source": {
      "label": "View the project source",
      "scope": "unverified-project",
      "url": "https://github.com/Pyrdacor/Shifty-Bits",
      "note": "Public CShift source and third-party notices. No reuse license for the game as a whole was confirmed."
    },
    "evidence": {
      "label": "Read the creator’s AI disclosure",
      "url": "https://pyrdacor.itch.io/shifty-bits",
      "note": "AI assistance disclosed by the creator on the project page."
    },
    "resourceIds": []
  },
]
