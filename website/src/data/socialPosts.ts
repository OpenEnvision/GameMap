import type { SocialPost } from "./socialPostTypes";

// Live-verified creator showcase posts across X, YouTube, Bilibili, and Reddit.
// These cover video demos, WIP threads, and launch posts whose primary artifact
// is the social post itself (with optional links to related GameMap entries).
export const socialPosts: SocialPost[] = [
  {
    id: "levelsio-fly-pieter-x",
    title: "Pieter.com Flight Simulator — Cursor + Three.js Launch Thread",
    summary:
      "Pieter Levels documents building a browser-based 3D flight simulator in vanilla HTML, JavaScript, and Three.js through iterative Cursor prompts, kicking off the viral browser vibe-coding wave.",
    platform: "x",
    postUrl: "https://x.com/levelsio/status/1893350391158292550",
    creator: "@levelsio",
    creatorUrl: "https://x.com/levelsio",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Cursor", "Three.js"],
    mediaFormat: "thread",
    publishedAt: "2025-02-22",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "felixrieseberg-saltline-x",
    title: "Saltline — 8-Hour One-Shot 3D Web Game Thread",
    summary:
      "Felix Rieseberg shares a clip and token/cost breakdown for Saltline, an 8-hour autonomous browser 3D game run generating models, textures, and audio from scratch with zero human feedback.",
    platform: "x",
    postUrl: "https://x.com/felixrieseberg/status/2119925633564463609",
    creator: "@felixrieseberg",
    creatorUrl: "https://x.com/felixrieseberg",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Fable 5.2", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-11-09",
    reviewed: "2026-12-25",
    relatedExampleId: "open3d-saltline-fable-5-2",
    resourceIds: ["threejs"],
  },
  {
    id: "louis-desimone-claude-unity-3d-yt",
    title: "How to Make a 3D Game With Claude Code and Unity",
    summary:
      "Full walkthrough taking an empty Unity project to a published 3D twin-stick shooter using voice-driven prompts and Claude Code for gameplay scripts and scene iteration.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=S-ehWLS9mJU",
    creator: "Louis DeSimone · AI Game Dev Lab",
    engine: "Unity · C#",
    track: "3d",
    tools: ["Claude Code", "Unity"],
    mediaFormat: "video",
    publishedAt: "2026-12-15",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "unity-engine"],
  },
  {
    id: "hustlai-cursor-claude-roguelike-yt",
    title: "Building a 3D Roguelike with Cursor and Claude Code",
    summary:
      "Devlog breaking down how Cursor and Claude Code split code generation on a 3D roguelike prototype, highlighting where human art direction, playtesting, and system design remain essential.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=cZrMk0C7LSY",
    creator: "HustlAI Lab",
    engine: "3D Engine · Prototype",
    track: "3d",
    tools: ["Cursor", "Claude Code"],
    mediaFormat: "video",
    publishedAt: "2026-12-11",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code"],
  },
  {
    id: "deep-vector-claude-threejs-rapier-yt",
    title: "Claude Code Built My 3D Game: Three.js + Rapier Physics",
    summary:
      "Step-by-step demonstration of using Claude Code to build a browser 3D game combining Three.js rendering, Rapier rigid-body physics, and custom procedural shaders.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=oYoi67-O1B8",
    creator: "Deep Vector",
    engine: "Three.js + Rapier · Browser",
    track: "3d",
    tools: ["Claude Code", "Three.js"],
    mediaFormat: "video",
    publishedAt: "2026-11-09",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "threejs"],
  },
  {
    id: "fal-claude-code-3d-1hr-yt",
    title: "Claude Code: Create Your First 3D Video Game in 1 Hour",
    summary:
      "Official fal showcase pairing Claude Code with fal MCP to generate custom 3D assets and assemble a playable browser 3D prototype in a single one-hour session.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=PWJ1KaR_A70",
    creator: "fal",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude Code", "fal MCP"],
    mediaFormat: "video",
    publishedAt: "2026-11-05",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "threejs"],
  },
  {
    id: "outright-codex-macos-3d-game-yt",
    title: "Building a 3D Game with the Codex macOS App",
    summary:
      "Long-session demo tracking a 7-million-token Codex macOS App run to build and debug a browser 3D game from scratch, showing prompt pacing and multi-step iteration.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=E8yDhj0pIBY",
    creator: "Outright Systems",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Codex", "Three.js"],
    mediaFormat: "video",
    publishedAt: "2026-02-02",
    reviewed: "2026-12-25",
    resourceIds: ["codex", "threejs"],
  },
  {
    id: "akinyemi-cursor-codex-space-game-yt",
    title: "Full 3D Space Game Built with Cursor and Codex",
    summary:
      "Creator demo walking through a flyable 3D space adventure built by pairing Cursor edits with Codex CLI for spacecraft controls, planets, and combat systems.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=FWnJ8wNzdHM",
    creator: "Akinyemi Bajulaiye",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Cursor", "Codex"],
    mediaFormat: "video",
    publishedAt: "2025-09-23",
    reviewed: "2026-12-25",
    resourceIds: ["codex", "threejs"],
  },
  {
    id: "youngzi-15h-ai-game-demo-bili",
    title: "Building a Playable Game Demo in 15 Hours with Multi-Model AI",
    summary:
      "Chinese creator YoungZi documents a 15-hour sprint building a playable workplace simulator demo by combining Claude Opus 5.5, GPT, Kimi, and DeepSeek, with honest budget and efficiency notes.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1RiHk6PECZ/",
    creator: "YoungZi",
    engine: "Web · Browser Demo",
    track: "2d",
    tools: ["Claude Opus 5.5", "GPT", "DeepSeek"],
    mediaFormat: "video",
    publishedAt: "2026-10-07",
    reviewed: "2026-12-25",
  },
  {
    id: "tommeow-ai-full-game-workflow-bili",
    title: "End-to-End AI Game Development Workflow Showcase",
    summary:
      "Bilibili devlog walking through a complete solo AI game production pipeline from concept planning and art assets to playable prototype integration.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1CStVzeEfw/",
    creator: "TomMeow AI",
    engine: "Game Engine · Prototype",
    track: "2d",
    tools: ["AI Coding Agent", "AI Art"],
    mediaFormat: "video",
    publishedAt: "2025-08-04",
    reviewed: "2026-12-25",
  },
  {
    id: "fishc-claude4-7h-3d-game-bili",
    title: "Claude 4 7-Hour Autonomous Coding & 3D Game Showcase",
    summary:
      "Bilibili creator FishC reviews Claude 4 long-horizon autonomous sessions and highlights early community 3D game prototypes shipped within hours of release.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1swjEzQEn8/",
    creator: "FishC XiaoJiaYu",
    engine: "Three.js · 3D Web",
    track: "3d",
    tools: ["Claude", "Three.js"],
    mediaFormat: "video",
    publishedAt: "2025-05-23",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "aigamedev-worldkeeper-claude-reddit",
    title: "Worldkeeper — 20-Minute Browser Game with Claude Code",
    summary:
      "Reddit showcase on r/aigamedev presenting Worldkeeper, a 3D browser simulation game built with Claude Code, Three.js, and procedural Blender asset scripts, plus candid lessons on human playtesting.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1ys90s9/i_made_a_20minute_browser_game_with_claude_code/",
    creator: "r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Three.js · Blender",
    track: "3d",
    tools: ["Claude Code", "Three.js", "Blender"],
    mediaFormat: "thread",
    publishedAt: "2026-12-01",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "threejs", "blender"],
  },
  {
    id: "aigamedev-claude-tank-game-reddit",
    title: "Multiplayer Three.js Tank Game Built with Claude Code",
    summary:
      "Reddit thread showcasing a browser multiplayer tank battle game featuring procedural vehicles, custom physics, and internal module hitboxes built via iterative Claude Code sessions.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1vum27g/i_claude_coded_a_multiplayer_threejs_tank_game/",
    creator: "r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Three.js · Multiplayer",
    track: "3d",
    tools: ["Claude Code", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-11-25",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "threejs"],
  },
  {
    id: "aigamedev-claude-threejs-rapier-reddit",
    title: "Three.js + Rapier Destruction Physics Sandbox Showcase",
    summary:
      "r/aigamedev clip demonstrating real-time structural destruction physics built with Claude and Three.js + Rapier, sparking community discussion on prompt-driven physics sandboxes.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1twuzxv/claude_threejs_feels_like_cheating/",
    creator: "r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Three.js + Rapier · Browser",
    track: "3d",
    tools: ["Claude", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-11-15",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  // --- X (Twitter) curated creator showcase expansion ---
  {
    id: "elevencreative-longstride-x",
    title: "Longstride — 3D Ostrich Racing Built Entirely in Code",
    summary:
      "ElevenCreative showcases Longstride, a 3D ostrich racing browser game built entirely in code with Claude Opus 5.6 and ElevenCreative MCP.",
    platform: "x",
    postUrl: "https://x.com/ElevenCreative/status/2135773919764504956",
    creator: "@ElevenCreative",
    creatorUrl: "https://x.com/ElevenCreative",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude Opus 5.6", "ElevenCreative MCP", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-23",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "adidotdev-coastal-longboard-x",
    title: "Coastal Longboard — Raw WebGPU Downhill Racer",
    summary:
      "Downhill coastal longboard racing prototype written directly against raw WebGPU in the browser using Claude Opus 5.6.",
    platform: "x",
    postUrl: "https://x.com/Adidotdev/status/2135388444490903605",
    creator: "@Adidotdev",
    creatorUrl: "https://x.com/Adidotdev",
    engine: "Raw WebGPU · Browser",
    track: "3d",
    tools: ["Claude Opus 5.6", "WebGPU"],
    mediaFormat: "clip",
    publishedAt: "2026-12-22",
    reviewed: "2026-12-25",
  },
  {
    id: "marginsystems-spider-simulator-x",
    title: "Spider Simulator — Three.js Jumping-Spider Climber",
    summary:
      "Third-person browser jumping-spider climbing and traversal game in Three.js built with Claude Opus 5.6 and spotlighted by the official Three.js feed.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2135350335556431892",
    creator: "@threejs (by marginsystems)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude Opus 5.6", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-22",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "localhost4173-suneater-x",
    title: "SUNEATER — 50-Minute Desert Hoverbike Prototype",
    summary:
      "Desert hoverbike speedrunner built in Three.js in 50 minutes using Claude Opus 5.6, showcasing stylized dunes and fast momentum controls.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2135338764499366136",
    creator: "@threejs (by localhost_4173)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude Opus 5.6", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-22",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "claudeyslav-high-rinse-x",
    title: "High Rinse — Stylized Rooftop Rappelling Game",
    summary:
      "Cartoon third-person Three.js rooftop rappelling and climbing game built with Claude Opus 5.6.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2135333268618608978",
    creator: "@threejs (by claudeyslav)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude Opus 5.6", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-22",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "aryagm01-sorpasso-x",
    title: "Sorpasso — Procedural WebGPU Endless Highway Racer",
    summary:
      "Endless procedural highway driving showcase combining Three.js and WebGPU lighting with high-speed traffic weaving.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2135319693443612957",
    creator: "@threejs (by aryagm01)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · WebGPU",
    track: "3d",
    tools: ["Three.js", "WebGPU"],
    mediaFormat: "clip",
    publishedAt: "2026-12-22",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "vibecreai-opus56-vs-astra63-x",
    title: "Claude Opus 5.6 vs GPT-6.3 Astra — 3D Combat Comparison",
    summary:
      "Side-by-side single-prompt 3D browser combat comparison testing Claude Opus 5.6 against GPT-6.3 Astra with zero pre-made external assets.",
    platform: "x",
    postUrl: "https://x.com/VibeCreAI/status/2135276417570984040",
    creator: "@VibeCreAI",
    creatorUrl: "https://x.com/VibeCreAI",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude Opus 5.6", "GPT-6.3 Astra", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-22",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "dummerspast39-blackout-district-x",
    title: "Blackout District — 44-Minute Multi-Agent Browser FPS",
    summary:
      "Photorealistic first-person browser shooter built in 44 minutes by orchestrating 20 parallel Claude Opus 5.6 subagents.",
    platform: "x",
    postUrl: "https://x.com/dummerspast39/status/2135111025188065743",
    creator: "@dummerspast39",
    creatorUrl: "https://x.com/dummerspast39",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude Opus 5.6", "Subagents", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-21",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "hakimieiqbal-slop-heaven-x",
    title: "SLOP HEAVEN: ASCENSION — Anime 3D Browser Action Demo",
    summary:
      "Stylized anime-inspired Three.js browser action game built with GPT-6.3 Astra, showcasing expressive cel shading and arena combat.",
    platform: "x",
    postUrl: "https://x.com/hakimieiqbal/status/2134259239598137558",
    creator: "@hakimieiqbal",
    creatorUrl: "https://x.com/hakimieiqbal",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["GPT-6.3 Astra", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-19",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "boxo-cinderglass-x",
    title: "Cinderglass — Neon Urban Flight Action in Three.js",
    summary:
      "High-altitude neon cityscape flight action clip in Three.js featuring volumetric skyline lighting and agile aerial controls.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2134081971286626443",
    creator: "@threejs (by Boxo)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-19",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "kenwheeler-gnar-cart-x",
    title: "GNAR: The Shopping Cart Tapes — 3D Suburban Action",
    summary:
      "Browser 3D suburban shopping-cart downhill stunt game showcasing arcade physics and playful stylized scenery in Three.js.",
    platform: "x",
    postUrl: "https://x.com/kenwheeler/status/2134034932616052738",
    creator: "@kenwheeler",
    creatorUrl: "https://x.com/kenwheeler",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-18",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "nybobs-voyage-x",
    title: "Voyage — Space Exploration with Atmospheric Cloud Shaders",
    summary:
      "Three.js space exploration game built with GPT-6.3 Astra, combining planetary atmospheric cloud shaders with procedural terrain.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2133773650285474126",
    creator: "@threejs (by nybobs)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["GPT-6.3 Astra", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-18",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "rionaifantasy-20k-leagues-x",
    title: "Twenty Thousand Leagues Under the Seas — 17-Day 3D Story Game",
    summary:
      "Rion Wu shares a 17-day Three.js 3D browser story game adapting Jules Verne's classic submarine novel using GPT-6.3 Astra.",
    platform: "x",
    postUrl: "https://x.com/rionaifantasy/status/2133578382357168607",
    creator: "@rionaifantasy",
    creatorUrl: "https://x.com/rionaifantasy",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["GPT-6.3 Astra", "Three.js"],
    mediaFormat: "thread",
    publishedAt: "2026-12-17",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "threejs-wishcraft-x",
    title: "Wishcraft — Stylized Open-World Terrain-Shaping Adventure",
    summary:
      "Open-world 3D browser adventure prototype in Three.js with real-time terrain shaping and painterly environmental lighting.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2133443112668410036",
    creator: "@threejs",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-17",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "threejs-umbo-platformer-x",
    title: "Umbo — 2.5D Dark Mushroom Forest Platformer",
    summary:
      "Atmospheric 2.5D dark mushroom forest platformer built for the browser in Three.js with moody volumetric glow and foreground parallax.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2133348157287485698",
    creator: "@threejs",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-16",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "split82-no-flat-ground-x",
    title: "No Flat Ground — First-Person Urban Downhill MTB",
    summary:
      "First-person urban downhill mountain biking prototype in Three.js featuring steep stair-gap lines and snappy bike handling.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2133337522617135603",
    creator: "@threejs (by Split82)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-16",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "frethoai-kinmel-hall-x",
    title: "Kinmel Hall — Interactive WebGPU Historic Architecture",
    summary:
      "Fredrick Thorsen demonstrates an interactive WebGPU and Three.js historic manor walkthrough built with GPT-6.3 Astra.",
    platform: "x",
    postUrl: "https://x.com/FreThoAI/status/2133321693116703125",
    creator: "@FreThoAI",
    creatorUrl: "https://x.com/FreThoAI",
    engine: "Three.js · WebGPU",
    track: "3d",
    tools: ["GPT-6.3 Astra", "Three.js", "WebGPU"],
    mediaFormat: "clip",
    publishedAt: "2026-12-16",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "dimillian-la-nocturne-x",
    title: "La Nocturne — Rain-Soaked 3D Pool Environment",
    summary:
      "Atmospheric rain-soaked nighttime 3D swimming pool scene built with GPT-6.3 Astra and Three.js water reflection shaders.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2133206122245079438",
    creator: "@threejs (by Dimillian)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["GPT-6.3 Astra", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-16",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "takjohn-rolling-start-x",
    title: "Rolling Start — 40-Car 3D Arcade Stock-Car Racer",
    summary:
      "40-car pack racing browser showcase in Three.js with retro arcade drafting, oval banking, and multi-car collision choreography.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2133150383346524436",
    creator: "@threejs (by takJohn)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-16",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "jav-hellrally-x",
    title: "HELLRALLY — 90s Heavy-Metal Combat Racer",
    summary:
      "90s heavy-metal combat racing game in Three.js built with GPT-6.3 Astra, pairing gritty arcade handling with industrial arenas.",
    platform: "x",
    postUrl: "https://x.com/threejs/status/2132707417108664338",
    creator: "@threejs (by Jav)",
    creatorUrl: "https://x.com/threejs",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["GPT-6.3 Astra", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-15",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "kyel-ok-jurassim-park-x",
    title: "JurasSIM Park — Autonomous Evolving Dinosaur Ecosystem",
    summary:
      "Autonomous 3D dinosaur ecosystem simulation in Three.js where AI-steered creatures forage, hunt, and adapt across a live island.",
    platform: "x",
    postUrl: "https://x.com/kyel_ok/status/2125295890181288013",
    creator: "@kyel_ok",
    creatorUrl: "https://x.com/kyel_ok",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-11-24",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "blurspline-slop-singapore-x",
    title: "Slop Singapore — Real-Time Mapped 3D Street Simulation",
    summary:
      "Real-time mapped Singapore streetscape rendered interactively in Three.js with dense procedural urban landmarks and traffic.",
    platform: "x",
    postUrl: "https://x.com/BlurSpline/status/2114975116962754780",
    creator: "@BlurSpline",
    creatorUrl: "https://x.com/BlurSpline",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-10-27",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "samgcoder-16km-webgpu-voxel-x",
    title: "16km² Open-World WebGPU Voxel Landscape & Cached HLOD",
    summary:
      "Open-world browser voxel terrain showcase running GPU-baked woodland lighting and cached HLOD across a 16-square-kilometer landscape.",
    platform: "x",
    postUrl: "https://x.com/SamGCoder/status/2114664832947695695",
    creator: "@SamGCoder",
    creatorUrl: "https://x.com/SamGCoder",
    engine: "WebGPU · Voxel",
    track: "world",
    tools: ["WebGPU", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-10-26",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "thebuggeddev-3d-snakeboard-x",
    title: "3D Snakeboard Game Built With Claude Opus 5.5",
    summary:
      "60fps 3D browser Snakeboard game built with Claude Opus 5.5, carving across sand, water, and rolling hills with responsive trick physics.",
    platform: "x",
    postUrl: "https://x.com/thebuggeddev/status/2107106516918743153",
    creator: "@thebuggeddev",
    creatorUrl: "https://x.com/thebuggeddev",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude Opus 5.5", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-10-05",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "bubustd-qingming-river-x",
    title: "Along the River During Qingming — Interactive 3D Scroll",
    summary:
      "Guided interactive 3D walk through a Three.js recreation of the classic Song Dynasty scroll built with GPT-6 Astra.",
    platform: "x",
    postUrl: "https://x.com/BubuStd/status/2098797910804848646",
    creator: "@BubuStd",
    creatorUrl: "https://x.com/BubuStd",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["GPT-6 Astra", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-09-12",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  // --- YouTube curated tutorial & devlog expansion ---
  {
    id: "skai-claude-threejs-last-delivery-yt",
    title: "How to Make AI Games with Claude + Three.js (The Last Delivery)",
    summary:
      "End-to-end breakdown of building The Last Delivery in Three.js with Claude, walking through prompt structure, asset iteration, and browser gameplay polish.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=Blu9ZDyThY4",
    creator: "Skai Generated",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude", "Three.js"],
    mediaFormat: "video",
    publishedAt: "2026-12-21",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "threejs"],
  },
  {
    id: "mrwonderhow-claude-godot-playtest-yt",
    title: "Let Claude Playtest and Fix Your Godot Game via Runtime MCP",
    summary:
      "Demonstrates wiring Claude into a live Godot runtime over MCP so the agent can launch the game, inspect state, playtest bugs, and patch GDScript automatically.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=MY6c7ldhUTI",
    creator: "MrWonderHow",
    engine: "Godot · MCP",
    track: "3d",
    tools: ["Claude Code", "Godot", "Godot MCP"],
    mediaFormat: "video",
    publishedAt: "2026-12-07",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "godot-engine", "godot-mcp"],
  },
  {
    id: "flockbay-claude-code-godot-mcp-yt",
    title: "How to Connect Claude Code to Godot (MCP Setup)",
    summary:
      "Practical setup walkthrough connecting Claude Code to the Godot editor over MCP for scene editing, node inspection, and iterative script authoring.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=SftV75iPe3I",
    creator: "Flockbay",
    engine: "Godot · MCP",
    track: "2d",
    tools: ["Claude Code", "Godot", "Godot MCP"],
    mediaFormat: "video",
    publishedAt: "2026-11-01",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "godot-engine", "godot-mcp"],
  },
  {
    id: "arghanion-claude-ue58-mcp-yt",
    title: "Claude Code + Unreal Engine 5.8: Complete MCP Setup & Workflow",
    summary:
      "In-depth Unreal Engine 5.8 workflow showing how to connect Claude Code via MCP to build levels, manipulate actors, and iterate on Blueprints and C++.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=hUNTOltVTpQ",
    creator: "Arghanion's Puzzlebox",
    engine: "Unreal Engine 5.8 · MCP",
    track: "3d",
    tools: ["Claude Code", "Unreal Engine", "Unreal MCP"],
    mediaFormat: "video",
    publishedAt: "2026-08-18",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "unreal-engine", "unreal-editor-mcp"],
  },
  {
    id: "smallzero-vibe-code-threejs-3h-yt",
    title: "Vibe-Coding a 3D Three.js Fishing Game in 3 Hours (Claude + ComfyUI + Tripo)",
    summary:
      "Three-hour build log pairing Claude with ComfyUI textures and Tripo 3D meshes to ship a cozy Three.js browser fishing game from scratch.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=UkCU5KAjai8",
    creator: "smallzero",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude", "ComfyUI", "Tripo", "Three.js"],
    mediaFormat: "video",
    publishedAt: "2026-07-17",
    reviewed: "2026-12-25",
    resourceIds: ["threejs", "comfyui"],
  },
  {
    id: "flopperam-unreal-mcp-multiagent-yt",
    title: "Unreal Engine MCP Setup with Claude Code, Cursor, Codex, and Gemini",
    summary:
      "Side-by-side Unreal Engine MCP setup guide covering Claude Code, Cursor, Codex, and Gemini CLI driving live editor scenes.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=ASrNM2JMCuk",
    creator: "Flopperam",
    engine: "Unreal Engine · MCP",
    track: "3d",
    tools: ["Claude Code", "Cursor", "Codex", "Gemini CLI", "Unreal MCP"],
    mediaFormat: "video",
    publishedAt: "2026-07-03",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "cursor", "codex", "gemini-cli", "unreal-engine", "unreal-editor-mcp"],
  },
  {
    id: "synty-claude-unity-mcp-workflow-yt",
    title: "Claude AI + MCP in Unity: The Complete Setup & Workflow",
    summary:
      "Synty Studios walks through installing Unity MCP and driving Claude directly inside the Unity Editor to script gameplay, adjust components, and assemble 3D scenes.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=UZCekUCWgGc",
    creator: "Synty Studios",
    engine: "Unity · MCP",
    track: "3d",
    tools: ["Claude", "Unity", "Unity MCP"],
    mediaFormat: "video",
    publishedAt: "2026-07-02",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "unity-engine", "unity-mcp"],
  },
  {
    id: "sunnyvalley-unity-mcp-platformer-yt",
    title: "How to Make a 3D Platformer with Unity MCP and Claude Code",
    summary:
      "Sunny Valley Studio demonstrates prototyping a 3D platformer by wiring Claude Code to Unity MCP for kinematic character controllers, animator graphs, and script refactoring.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=gSFHyso_uuI",
    creator: "Sunny Valley Studio",
    engine: "Unity · MCP",
    track: "3d",
    tools: ["Claude Code", "Unity", "Unity MCP"],
    mediaFormat: "video",
    publishedAt: "2026-05-31",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "unity-engine", "unity-mcp"],
  },
  {
    id: "redstapler-vibe-coded-3d-fps-1h-yt",
    title: "I Vibe-Coded a 3D FPS Game from Scratch in 1 Hour (Orb Shooter)",
    summary:
      "Red Stapler documents building the browser 3D FPS Orb Shooter in Three.js in one hour with AI coding agents, covering human asset curation, HDR lighting, and gameplay tuning.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=NdBHo7u6vmM",
    creator: "Red Stapler",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Antigravity", "Claude", "Three.js"],
    mediaFormat: "video",
    publishedAt: "2026-03-12",
    reviewed: "2026-12-25",
    relatedExampleId: "orb-shooter-ai",
    resourceIds: ["threejs"],
  },
  {
    id: "jc-buenaventura-godot-mcp-smash-yt",
    title: "Godot MCP: Claude Code vs Gemini Antigravity Building Super Smash Bros",
    summary:
      "Head-to-head Godot MCP build challenge pitting Claude Code against Gemini Antigravity to construct a playable platform fighter inside Godot.",
    platform: "youtube",
    postUrl: "https://www.youtube.com/watch?v=koblt9gQmYo",
    creator: "JC BuenaVentura",
    engine: "Godot · MCP",
    track: "2d",
    tools: ["Claude Code", "Gemini", "Godot MCP"],
    mediaFormat: "video",
    publishedAt: "2026-02-25",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "godot-engine", "godot-mcp"],
  },
  // --- Bilibili curated Chinese creator showcase expansion ---
  {
    id: "annuo-ai-oc-game-bili",
    title: "Building an Original Character Game Prototype with AI",
    summary:
      "Solo hobbyist devlog on Bilibili documenting a week-long sprint turning an original character design into an interactive playable prototype with AI tools.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1NqCLzLEYa/",
    creator: "Annuo",
    engine: "Indie Engine · Prototype",
    track: "2d",
    tools: ["AI Coding Agent", "AI Art"],
    mediaFormat: "video",
    publishedAt: "2026-12-10",
    reviewed: "2026-12-25",
  },
  {
    id: "voidmatrix-godot-mcp-guide-bili",
    title: "Godot MCP Step-by-Step Guide: Letting AI Build Your Game Directly",
    summary:
      "Popular Chinese tutorial by Voidmatrix walking through connecting AI agents directly to the Godot editor via MCP for automated scene assembly and scripting.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1o2u66vEwH/",
    creator: "Voidmatrix",
    engine: "Godot · MCP",
    track: "2d",
    tools: ["Godot", "Godot MCP", "AI Coding Agent"],
    mediaFormat: "video",
    publishedAt: "2026-08-11",
    reviewed: "2026-12-25",
    resourceIds: ["godot-engine", "godot-mcp"],
  },
  {
    id: "laoliu-ai-steam-game-cost-bili",
    title: "How Much It Cost to Build and Ship an AI-Assisted Game on Steam",
    summary:
      "Candid indie developer breakdown detailing the real token, tool, and production costs behind building and releasing an AI-assisted solo game on Steam.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1HJu865Evn/",
    creator: "LaoLiu AI GameDev",
    engine: "Steam Indie · Production",
    track: "2d",
    tools: ["AI Coding Agent", "AI Art"],
    mediaFormat: "video",
    publishedAt: "2026-08-08",
    reviewed: "2026-12-25",
  },
  {
    id: "heijing-cursor-xianxia-game-bili",
    title: "90-Minute Vibe-Coding Tutorial: Building a Cultivation RPG with Cursor",
    summary:
      "Comprehensive 90-minute Chinese walkthrough covering vibe coding, Cursor workflows, AI image/video asset generation, and full RPG system integration.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1PTTs6cEwi/",
    creator: "HeiJing",
    engine: "Web · RPG Prototype",
    track: "2d",
    tools: ["Cursor", "AI Art"],
    mediaFormat: "video",
    publishedAt: "2026-07-03",
    reviewed: "2026-12-25",
    resourceIds: ["cursor"],
  },
  {
    id: "cye-3day-ai-roguelike-bili",
    title: "Warcraft-Style Mobile Roguelike RPG Built in 3 Days with AI",
    summary:
      "Fast-paced showcase of a Warcraft-inspired mobile roguelike RPG prototype assembled in three days with AI-assisted coding and assets.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1yHFdz1ELH/",
    creator: "CYe 666",
    engine: "Mobile · Roguelike RPG",
    track: "3d",
    tools: ["AI Coding Agent", "AI Art"],
    mediaFormat: "video",
    publishedAt: "2026-02-11",
    reviewed: "2026-12-25",
  },
  {
    id: "huaihuaimao-35day-ai-game-bili",
    title: "35-Day Beginner Devlog Building an Indie Game with AI",
    summary:
      "First-time indie creator logs 35 days of combining AI coding and art workflows to turn an initial idea into a complete playable game.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV15tn1zWEMX/",
    creator: "HuaiHuaiMao",
    engine: "Indie Engine · Devlog",
    track: "2d",
    tools: ["AI Coding Agent", "AI Art"],
    mediaFormat: "video",
    publishedAt: "2025-09-30",
    reviewed: "2026-12-25",
  },
  {
    id: "xiamu-full-ai-game-visuals-bili",
    title: "Full-AI Game Visual Showcase & Scene Prototype",
    summary:
      "Bilibili showcase demonstrating the visual quality achievable when combining generative AI art pipelines with real-time game scenes.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1Y4t1zzE41/",
    creator: "XiaMu lth",
    engine: "3D Engine · Visual Demo",
    track: "3d",
    tools: ["AI Art", "AI Coding Agent"],
    mediaFormat: "video",
    publishedAt: "2025-08-09",
    reviewed: "2026-12-25",
  },
  {
    id: "yingxiong-10m-nezha-vs-zombies-bili",
    title: "10-Minute AI Game Crash Course: Nezha vs. Zombies",
    summary:
      "Viral Bilibili beginner guide walking step-by-step from choosing a language to prompting AI through a full Nezha vs. Zombies tower-defense mini-game.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1SNXRYkEZA/",
    creator: "YingXiong",
    engine: "2D Tower Defense · Starter",
    track: "2d",
    tools: ["LLM Prompting", "AI Coding Agent"],
    mediaFormat: "video",
    publishedAt: "2025-03-14",
    reviewed: "2026-12-25",
  },
  {
    id: "peanut-deepseek-real-game-dev-bili",
    title: "Testing DeepSeek's Real Level at End-to-End Game Development",
    summary:
      "Unedited end-to-end recording evaluating how far DeepSeek can take a real game prototype from zero code to playable gameplay loop.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1XH9TYJEbu/",
    creator: "GameDev Peanut",
    engine: "Game Engine · Prototype",
    track: "2d",
    tools: ["DeepSeek"],
    mediaFormat: "video",
    publishedAt: "2025-02-27",
    reviewed: "2026-12-25",
  },
  {
    id: "trigger-deepseek-unity-3d-bili",
    title: "1-Hour DeepSeek + Unity 3D Adventure Game Tutorial",
    summary:
      "Hands-on Chinese tutorial walking through building a 3D adventure mini-game in Unity using DeepSeek for C# gameplay scripting.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1kRP3ezEW4/",
    creator: "Trigger",
    engine: "Unity · C#",
    track: "3d",
    tools: ["DeepSeek", "Unity"],
    mediaFormat: "video",
    publishedAt: "2025-02-26",
    reviewed: "2026-12-25",
    resourceIds: ["unity-engine"],
  },
  {
    id: "fange-deepseek-shooter-bili",
    title: "Building an Addictive Arcade Shooter with DeepSeek",
    summary:
      "1.5M-view Bilibili experiment testing DeepSeek on a playable arcade shooter prototype and iterating on bullet feel and enemy waves.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1fYNAe1EoV/",
    creator: "AI Lab FanGe",
    engine: "Web · Arcade Shooter",
    track: "2d",
    tools: ["DeepSeek"],
    mediaFormat: "video",
    publishedAt: "2025-02-04",
    reviewed: "2026-12-25",
  },
  {
    id: "weishengai-cursor-30m-web-game-bili",
    title: "Cloning a 6.6M-Visit Perfect-Circle Web Game in 30 Minutes with Cursor",
    summary:
      "Bilibili creator recreates a viral freehand circle-drawing browser game from scratch in 30 minutes using Cursor without manual coding.",
    platform: "bilibili",
    postUrl: "https://www.bilibili.com/video/BV1AkSqYCEq7/",
    creator: "WeiSheng AI",
    engine: "HTML5 Canvas · Browser",
    track: "2d",
    tools: ["Cursor"],
    mediaFormat: "video",
    publishedAt: "2024-11-02",
    reviewed: "2026-12-25",
    resourceIds: ["cursor"],
  },
  // --- Reddit r/aigamedev showcase expansion ---
  {
    id: "aigamedev-morbo-webgpu-horror-reddit",
    title: "MORBO — Two-Day Three.js + WebGPU Horror Demo with Claude Opus 5.6",
    summary:
      "r/aigamedev breakdown of MORBO, a multi-floor first-person browser horror demo built with Three.js, WebGPU, Rapier physics, Blender scripts, and iterative Claude Opus 5.6 sessions.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1ys6r1z/years_of_threejs_and_i_never_thought_a_browser/",
    creator: "u/daniele93cc · r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Three.js · WebGPU · Rapier",
    track: "3d",
    tools: ["Claude Opus 5.6", "Three.js", "WebGPU", "Blender"],
    mediaFormat: "clip",
    publishedAt: "2026-12-18",
    reviewed: "2026-12-25",
    resourceIds: ["threejs", "blender"],
  },
  {
    id: "aigamedev-khalsa-godot-multiagent-reddit",
    title: "Khalsa — Two-Hour Godot Action-Adventure Demo Built with Claude & Codex",
    summary:
      "Creator postmortem on r/aigamedev sharing lessons from pairing Claude and Codex as complementary agents to ship a two-hour top-down Godot action-adventure demo.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1yra081/i_built_a_twohour_actionadventure_demo_using/",
    creator: "u/SolGuy · r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Godot · 2D Action-Adventure",
    track: "2d",
    tools: ["Claude", "Codex", "Godot"],
    mediaFormat: "thread",
    publishedAt: "2026-12-16",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code", "codex", "godot-engine"],
  },
  {
    id: "aigamedev-outwisp-adaptive-enemies-reddit",
    title: "Outwisp — 3-Day Claude Code Browser Game with Adaptive Learning Enemies",
    summary:
      "r/aigamedev workflow writeup detailing a 3-day Claude Code browser arcade game whose Mimic enemies learn player dodging patterns, tuned via headless automated playtest bots.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1ypqfyq/i_built_a_full_browser_game_with_claude_code_in_3/",
    creator: "u/TinkerwispGames · r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "TypeScript · HTML5 Canvas",
    track: "2d",
    tools: ["Claude Code", "Headless Playtest Bots"],
    mediaFormat: "thread",
    publishedAt: "2026-12-14",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code"],
  },
  {
    id: "aigamedev-claude-3d-strategy-reddit",
    title: "1.4 MB Procedural 3D Strategy Game Built with Claude & Three.js",
    summary:
      "r/aigamedev showcase of a lightweight Three.js 3D strategy game where vehicles, cities, sound effects, and music are generated procedurally at runtime inside a 1.4 MB bundle.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1yslwu9/i_made_a_3d_strategy_game_with_claude_and_the/",
    creator: "r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["Claude", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-12-01",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "aigamedev-threejs-zen-garden-reddit",
    title: "Vibe-Coding a 3D Three.js Zen Garden With Zero Coding Experience",
    summary:
      "Beginner showcase on r/aigamedev documenting an atmospheric Three.js 3D zen garden crafted iteratively through natural-language prompts.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1ynbhmz/no_experience_vibe_coding_my_threejs_zen_garden/",
    creator: "r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["AI Coding Agent", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-11-28",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  {
    id: "aigamedev-claude-showcase-megathread-reddit",
    title: "Built with Claude — r/aigamedev Community Game Showcase Megathread",
    summary:
      "Community-curated megathread collecting playable browser, Godot, and Unity game prototypes built with Claude alongside creator workflow notes.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1x1by7q/built_with_claude_project_showcase_megathread/",
    creator: "r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Multi-Engine · Showcase",
    track: "3d",
    tools: ["Claude", "Claude Code"],
    mediaFormat: "thread",
    publishedAt: "2026-11-18",
    reviewed: "2026-12-25",
    resourceIds: ["claude-code"],
  },
  {
    id: "aigamedev-first-vibecoded-godot-reddit",
    title: "First Vibe-Coded Godot Adventure — Surreal Multi-Stage WIP",
    summary:
      "r/aigamedev work-in-progress video showcasing a creator's first surreal multi-stage Godot game assembled through AI-assisted scripting.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1uf87b2/my_first_vibecoded_godot_game/",
    creator: "r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Godot · Indie WIP",
    track: "3d",
    tools: ["AI Coding Agent", "Godot"],
    mediaFormat: "clip",
    publishedAt: "2026-11-10",
    reviewed: "2026-12-25",
    resourceIds: ["godot-engine"],
  },
  {
    id: "aigamedev-threejs-vs-unity-reddit",
    title: "Three.js + AI Browser 3D Prototype Showcase vs Traditional Engine Setup",
    summary:
      "Viral r/aigamedev clip and discussion comparing fast browser-native Three.js + AI prototyping against traditional heavy engine setups.",
    platform: "reddit",
    postUrl:
      "https://www.reddit.com/r/aigamedev/comments/1t5u135/who_needs_unity_when_you_have_threejs_and/",
    creator: "r/aigamedev",
    creatorUrl: "https://www.reddit.com/r/aigamedev/",
    engine: "Three.js · Browser",
    track: "3d",
    tools: ["AI Coding Agent", "Three.js"],
    mediaFormat: "clip",
    publishedAt: "2026-11-01",
    reviewed: "2026-12-25",
    resourceIds: ["threejs"],
  },
  // --- Wave 2 comprehensive expansion (X, YouTube, Bilibili, Reddit) ---
  {
    "id": "asadbek-ride-around-sf-x",
    "title": "Ride Around SF — 3D City Built by 69 Parallel Opus 5.6 Agents",
    "summary": "Interactive 3D San Francisco browser ride assembled by orchestrating 69 parallel Claude Opus 5.6 coding agents in Three.js.",
    "platform": "x",
    "postUrl": "https://x.com/asadbek/status/2135543819357819005",
    "creator": "@asadbek",
    "creatorUrl": "https://x.com/asadbek",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude Opus 5.6",
      "Multi-Agent",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-23",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "supahfunk-falene-webgpu-x",
    "title": "Falene — 300-Moth WebGPU Simulation Built in 56 KB with Opus 5.6",
    "summary": "Fabio Ottaviani's WebGPU and WGSL interactive 300-moth simulation generated with Claude Opus 5.6 in 56 KB of JavaScript with zero external libraries.",
    "platform": "x",
    "postUrl": "https://x.com/supahfunk/status/2135732428065079302",
    "creator": "@supahfunk",
    "creatorUrl": "https://x.com/supahfunk",
    "engine": "Raw WebGPU · WGSL",
    "track": "3d",
    "tools": [
      "Claude Opus 5.6",
      "WebGPU",
      "WGSL"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-23",
    "reviewed": "2026-12-25"
  },
  {
    "id": "anmoltukrel-bike-around-nyc-x",
    "title": "Bike Around NYC — 3D City Recreated by 100+ Opus 5.6 Agents",
    "summary": "Interactive 3D New York City browser exploration recreated entirely in code by over 100 Claude Opus 5.6 agents and spotlighted by Three.js.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2135334996315664836",
    "creator": "@threejs (by anmoltukrel)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude Opus 5.6",
      "Multi-Agent",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-22",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "alexfredo87-mimic-facial-x",
    "title": "Mimic — L.A. Noire-Inspired 3D Facial Animation in Astra",
    "summary": "Real-time 3D facial animation prototype built in Three.js with GPT-6.3 Astra, bringing expressive interrogation-style face capture to the browser.",
    "platform": "x",
    "postUrl": "https://x.com/alexfredo87/status/2134777203925917820",
    "creator": "@alexfredo87",
    "creatorUrl": "https://x.com/alexfredo87",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-20",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "3merillon-mote-webgpu-splat-x",
    "title": "Mote — Open-Source WebGPU Procedural Gaussian Splat Planet Engine",
    "summary": "MIT-licensed WebGPU renderer that generates entire explorable planets as procedural Gaussian splats directly on the GPU from density fields without meshes.",
    "platform": "x",
    "postUrl": "https://x.com/3merillon/status/2134350463088853272",
    "creator": "@3merillon",
    "creatorUrl": "https://x.com/3merillon",
    "engine": "WebGPU · Gaussian Splat",
    "track": "world",
    "tools": [
      "WebGPU",
      "Gaussian Splatting"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-19",
    "reviewed": "2026-12-25"
  },
  {
    "id": "softengineer-auge-observatory-x",
    "title": "Auge Mountaintop Observatory — Real-Time WebGPU Snow Scene",
    "summary": "Alex Goldring's real-time browser WebGPU demo depicting a snowy alpine observatory with atmospheric lighting and live camera exploration.",
    "platform": "x",
    "postUrl": "https://x.com/SoftEngineer/status/2133825785580388690",
    "creator": "@SoftEngineer",
    "creatorUrl": "https://x.com/SoftEngineer",
    "engine": "WebGPU · Browser",
    "track": "3d",
    "tools": [
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-18",
    "reviewed": "2026-12-25"
  },
  {
    "id": "echohive-maximum-suspension-x",
    "title": "Maximum Suspension — 24-Player Three.js Multiplayer Off-Road Racer",
    "summary": "Multiplayer 3D racing and free-roam game in Three.js supporting up to 24 drivers across six rugged circuits with tuned suspension physics.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2132991942728528344",
    "creator": "@threejs (by Echohive)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Multiplayer",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-16",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "azakhary-humanoit-character-editor-x",
    "title": "Humanoit — Open-Source 3D Character Editor Built with Astra",
    "summary": "Open-source desktop-browser 3D character creator built by Avetis with Three.js and GPT-6.3 Astra, supporting anatomy sculpting and garment customization.",
    "platform": "x",
    "postUrl": "https://x.com/azakhary/status/2133222828396724334",
    "creator": "@azakhary",
    "creatorUrl": "https://x.com/azakhary",
    "engine": "Three.js · Browser Tool",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-16",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "felixyang-tailfin-flight-sim-x",
    "title": "Tailfin — Open-Source WebGPU Flight Sim with Live Satellite Maps",
    "summary": "Open-source browser WebGPU flight simulator built by Felix Yang using GPT-6.3 Astra, Three.js, and TSL shaders with streamed global satellite terrain.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2132711457766945229",
    "creator": "@threejs (by Felix Yang)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · WebGPU · TSL",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Three.js",
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "geyzson-till-thursday-horror-x",
    "title": "Till Thursday — 3D Offshore Rig Horror Demo Built with Astra 6.3",
    "summary": "Atmospheric first-person browser horror demo set on a stormy offshore oil rig, built by Geyzson Kristoffer using GPT-6.3 Astra and Three.js.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2132861505683292650",
    "creator": "@threejs (by Geyzson Kristoffer)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "briangruber-tideline-ocean-x",
    "title": "Tideline — Real-Time Shoreline Ocean Wave Simulator in Astra 6.3",
    "summary": "Real-time browser coastal wave and surf physics simulator built by Brian Gruber with Three.js and GPT-6.3 Astra.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2132711277495783667",
    "creator": "@threejs (by Brian Gruber)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "charlsy-woolgathering-meadow-x",
    "title": "Woolgathering — Interactive 3D Pastoral Meadow in Three.js",
    "summary": "Sunlit interactive 3D pastoral meadow scene built by Charlsy in Three.js with stylized grass shaders and serene camera exploration.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2132825012218593554",
    "creator": "@threejs (by Charlsy)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "morax-meridian-single-html-x",
    "title": "Meridian — 51 MB Single-HTML 3D Driving Game with GPT-6.3 Astra",
    "summary": "Interactive Three.js and WebGL open-road driving game built with GPT-6.3 Astra and bundled into one self-contained 51 MB HTML file.",
    "platform": "x",
    "postUrl": "https://x.com/Morax_Hub/status/2132187278172979377",
    "creator": "@Morax_Hub",
    "creatorUrl": "https://x.com/Morax_Hub",
    "engine": "Three.js · Single-File HTML",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "softengineer-webgpu-bistro-gi-x",
    "title": "WebGPU Lumberyard Bistro Demo With 127 Dynamic Lights",
    "summary": "Alex Goldring demonstrates real-time WebGPU global illumination in the classic Lumberyard Bistro scene with 127 dynamic light sources running in-browser.",
    "platform": "x",
    "postUrl": "https://x.com/SoftEngineer/status/2131650817778438402",
    "creator": "@SoftEngineer",
    "creatorUrl": "https://x.com/SoftEngineer",
    "engine": "WebGPU · meep Engine",
    "track": "3d",
    "tools": [
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-12",
    "reviewed": "2026-12-25"
  },
  {
    "id": "blizzardfan-sheepift-gameoff-x",
    "title": "Sheepift — Paper-Craft 3D Sheep Simulation for GitHub Game Off",
    "summary": "Tactile paper-craft sheep herding and simulation browser game created in Three.js and TypeScript for GitHub Game Off 2026.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2130943188810846303",
    "creator": "@threejs (by Blizzardfan & Daria)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · TypeScript",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-10",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "scottstts-nedo-webgpu-physics-x",
    "title": "NeDO Web Sim — Open-Source Neural Deformable Physics in WebGPU",
    "summary": "Open-source 3D deformable body physics simulation library built with handwritten WGSL WebGPU compute shaders for interactive web games.",
    "platform": "x",
    "postUrl": "https://x.com/scottstts/status/2130085353239261390",
    "creator": "@scottstts",
    "creatorUrl": "https://x.com/scottstts",
    "engine": "WebGPU · WGSL Compute",
    "track": "3d",
    "tools": [
      "WebGPU",
      "WGSL"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-07",
    "reviewed": "2026-12-25"
  },
  {
    "id": "techartist-stained-glass-vfx-x",
    "title": "Stained Glass Game VFX — Open-Source Three.js WebGPU & TSL Shaders",
    "summary": "Open-source real-time game spell VFX sequence running on Three.js WebGPU and TSL shaders with automatic WebGL 2 fallback.",
    "platform": "x",
    "postUrl": "https://x.com/techartist_/status/2129986262480404828",
    "creator": "@techartist_",
    "creatorUrl": "https://x.com/techartist_",
    "engine": "Three.js · WebGPU · TSL",
    "track": "3d",
    "tools": [
      "Three.js",
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-07",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "frostpunch-rainy-corner-splat-x",
    "title": "Rainy Corner — Three.js Procedural Gaussian Splat Browser Game",
    "summary": "Atmospheric retro rainy-street exploration game powered by Three.js and procedural Gaussian splats running directly in the browser.",
    "platform": "x",
    "postUrl": "https://x.com/FrostPunchDev/status/2128789975370289270",
    "creator": "@FrostPunchDev",
    "creatorUrl": "https://x.com/FrostPunchDev",
    "engine": "Three.js · Gaussian Splat",
    "track": "3d",
    "tools": [
      "Three.js",
      "Gaussian Splatting"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-04",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "andersonmancini-ravenhush-horror-x",
    "title": "Ravenhush — Six-Month Three.js & WebGPU Survival Horror Puzzle Beta",
    "summary": "Anderson Mancini launches the playable beta of Ravenhush, a moody 3D survival horror puzzle game crafted over six months with Three.js and WebGPU.",
    "platform": "x",
    "postUrl": "https://x.com/Andersonmancini/status/2128076074684702851",
    "creator": "@Andersonmancini",
    "creatorUrl": "https://x.com/Andersonmancini",
    "engine": "Three.js · WebGPU",
    "track": "3d",
    "tools": [
      "Three.js",
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-02",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "scottstts-exponential-spaceship-x",
    "title": "Exponential — Procedural 3D Spaceship Built with Fable, Opus & Neon",
    "summary": "Interactive virtual spacecraft built procedurally in Three.js by combining Claude Fable 5.2, Opus 5.5, and Gemini 4 Neon.",
    "platform": "x",
    "postUrl": "https://x.com/scottstts/status/2128161099014922483",
    "creator": "@scottstts",
    "creatorUrl": "https://x.com/scottstts",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude Fable 5.2",
      "Claude Opus 5.5",
      "Gemini 4 Neon",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-02",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "chirovisuals-elemental-sandbox-x",
    "title": "Elemental Sandbox — Real-Time Three.js Spell VFX Playground",
    "summary": "Interactive browser VFX playground in Three.js offering ten customizable elemental spells and real-time particle physics.",
    "platform": "x",
    "postUrl": "https://x.com/chirovisuals/status/2127734470660792478",
    "creator": "@chirovisuals",
    "creatorUrl": "https://x.com/chirovisuals",
    "engine": "Three.js · WebGPU",
    "track": "3d",
    "tools": [
      "Three.js",
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-01",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "blendi-quarantine-zombie-x",
    "title": "Quarantine — Multiplayer Body-Cam Three.js Zombie Survival Shooter",
    "summary": "Co-op and solo browser zombie survival shooter built with Three.js featuring gritty body-cam framing and dark interior combat.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2126331160959824246",
    "creator": "@threejs (by Blendi)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Multiplayer",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-27",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "chirovisuals-facade-crafter-x",
    "title": "Facade Crafter — Open-Source WebGPU Storefront Generator",
    "summary": "Open-source Three.js WebGPU architectural tool where sketching simple box massing generates detailed procedural storefronts in real time.",
    "platform": "x",
    "postUrl": "https://x.com/chirovisuals/status/2125575658692583660",
    "creator": "@chirovisuals",
    "creatorUrl": "https://x.com/chirovisuals",
    "engine": "Three.js · WebGPU",
    "track": "3d",
    "tools": [
      "Three.js",
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-25",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "deepmind-mont-blanc-ski-neon-x",
    "title": "Mont Blanc Ski Simulator — Coded by Gemini 4 Neon in Antigravity",
    "summary": "Google DeepMind showcases a real-time browser Mont Blanc skiing simulator generated by Gemini 4 Neon in Antigravity with procedural snow carving physics.",
    "platform": "x",
    "postUrl": "https://x.com/GoogleDeepMind/status/2123826572385833119",
    "creator": "@GoogleDeepMind",
    "creatorUrl": "https://x.com/GoogleDeepMind",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Gemini 4 Neon",
      "Antigravity",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-20",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "chrisjdimarco-baseboard-fable-x",
    "title": "Baseboard — Four-Room Mouse Survival Game Made with Fable 5.2",
    "summary": "Christopher J. DiMarco built Baseboard with Claude Fable 5.2: play as a scavenging mouse inside a four-room apartment racing against a rival mouse.",
    "platform": "x",
    "postUrl": "https://x.com/chrisjdimarco/status/2122455657034985828",
    "creator": "@chrisjdimarco",
    "creatorUrl": "https://x.com/chrisjdimarco",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude Fable 5.2",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-16",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "apekshik-three-nanite-x",
    "title": "three-nanite — Unreal Nanite-Style Virtualized Geometry for Three.js",
    "summary": "Open-source virtualized geometry renderer bringing Unreal Engine Nanite-style seamless meshlet LODs and millions of triangles to Three.js.",
    "platform": "x",
    "postUrl": "https://x.com/apekshik/status/2122041787984613476",
    "creator": "@apekshik",
    "creatorUrl": "https://x.com/apekshik",
    "engine": "Three.js · Virtual Geometry",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "levelsio-video-to-3d-scene-x",
    "title": "Turning Walk-Through Phone Video into a 3D Three.js Scene",
    "summary": "Pieter Levels demonstrates reconstructing ordinary room walkthrough footage into a lit interactive Three.js 3D scene in minutes.",
    "platform": "x",
    "postUrl": "https://x.com/levelsio/status/2121263608310948173",
    "creator": "@levelsio",
    "creatorUrl": "https://x.com/levelsio",
    "engine": "Three.js · Reconstruction",
    "track": "world",
    "tools": [
      "Three.js",
      "3D Reconstruction"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "andreiprovkin-rage-garage-x",
    "title": "Rage Garage — Six Physics-Driven Ways to Wreck a Supercar",
    "summary": "Destruction sandbox in Three.js giving players one supercar and six physics tools to dent, shatter, freeze, or slice it in half with a laser.",
    "platform": "x",
    "postUrl": "https://x.com/AndreiProvkin/status/2119093318046908436",
    "creator": "@AndreiProvkin",
    "creatorUrl": "https://x.com/AndreiProvkin",
    "engine": "Three.js · Physics Sandbox",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-07",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "finiyang-voxel-game-studio-x",
    "title": "Open-Source Web Game Studio With Three.js Voxel Templates",
    "summary": "Open-source browser game studio pairing top-down and Three.js 3D voxel templates so creators can prompt playable mechanics from one sentence.",
    "platform": "x",
    "postUrl": "https://x.com/FiniYang/status/2118327352451334166",
    "creator": "@FiniYang",
    "creatorUrl": "https://x.com/FiniYang",
    "engine": "Three.js · Voxel Studio",
    "track": "3d",
    "tools": [
      "Three.js",
      "AI Coding Agent"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-05",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-spike-gp-volleyball-x",
    "title": "Spike GP — Car Volleyball Over a Lava Floor in Three.js",
    "summary": "Sealed-arena arcade car volleyball game where the floor is lava and neither team can cross the net, spotlighted by Three.js.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2116056533343797286",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-30",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "odinlovis-video2game-claude-x",
    "title": "Video2Game — Turning an AI-Generated Gameplay Video into Three.js",
    "summary": "Lovis Odin generates a target gameplay video on fal first, then instructs Claude to turn every frame, mechanic, and 3D asset into a playable Three.js browser game.",
    "platform": "x",
    "postUrl": "https://x.com/OdinLovis/status/2115526967802110284",
    "creator": "@OdinLovis",
    "creatorUrl": "https://x.com/OdinLovis",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude",
      "fal",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-28",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "icebakbum-thousand-armors-x",
    "title": "Thousand Armors — 3D Web Action RPG Phantom-Clone Devlog",
    "summary": "Indie creator icebakbum shares combat devlog footage of Thousand Armors, a Three.js 3D web action game showcasing an Archer phantom-clone ability.",
    "platform": "x",
    "postUrl": "https://x.com/icebakbum/status/2115448718296244520",
    "creator": "@icebakbum",
    "creatorUrl": "https://x.com/icebakbum",
    "engine": "Three.js · Action RPG",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-28",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "morlight-elderwake-kaiju-x",
    "title": "Elderwake — Mech vs. Kaiju City-Defense Game in Manhattan",
    "summary": "Cinematic Three.js browser city-defense action game where an agile assault mech battles towering kaiju across Manhattan.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2114956494424924415",
    "creator": "@threejs (by Morlight)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-27",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "agargaro-250k-asteroids-webgpu-x",
    "title": "InstancedMesh2 — Flying Through 250,000 Asteroids on WebGPU",
    "summary": "Andrea Gargaro demonstrates Three.js WebGPURenderer support in InstancedMesh2, flying smoothly through 250,000 asteroids in just a handful of draw calls.",
    "platform": "x",
    "postUrl": "https://x.com/agargaro_dev/status/2114866880997445882",
    "creator": "@agargaro_dev",
    "creatorUrl": "https://x.com/agargaro_dev",
    "engine": "Three.js · WebGPU",
    "track": "3d",
    "tools": [
      "Three.js",
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-26",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-flying-car-manhattan-x",
    "title": "Flying Car Simulator — Drive and Fly a Roadster Over Manhattan",
    "summary": "Free browser 3D sandbox letting players drive, jump, and transition into flight in a roadster above New York landmarks.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2114845697040367860",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-26",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-eastside-drift-x",
    "title": "Eastside Drift — Street Drift Racing Across Mapped Auckland Roads",
    "summary": "Free browser Three.js drift racer mapped onto the real streets of Flat Bush in Auckland, New Zealand.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2113442368435499357",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-23",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-kid-goku-clouds-x",
    "title": "Kid Goku: Beyond the Clouds — Stylized 3D Browser Fan Adventure",
    "summary": "Stylized browser 3D Dragon Ball tribute running across Mount Paozu and Capsule highways, built on the Crayon Three.js workflow.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2113470434356371947",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Crayon",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-23",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "meticulai-party-bash-x",
    "title": "Party Bash — Browser 3D Party Game With Challenging AI Rivals",
    "summary": "Browser party brawler built with Three.js on Wavedash featuring surprisingly ruthless AI-controlled arena rivals.",
    "platform": "x",
    "postUrl": "https://x.com/MeticulAi/status/2111568537684955500",
    "creator": "@MeticulAi",
    "creatorUrl": "https://x.com/MeticulAi",
    "engine": "Three.js · Wavedash",
    "track": "3d",
    "tools": [
      "Three.js",
      "Game AI"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-17",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "pissang1-webgpu-pathtracer-x",
    "title": "Open-Source WebGPU Physically-Based Compute Path Tracer",
    "summary": "MIT-licensed physically-based browser path tracer built with WebGPU compute shaders for photorealistic lighting and material research.",
    "platform": "x",
    "postUrl": "https://x.com/pissang1/status/2110374982652219565",
    "creator": "@pissang1",
    "creatorUrl": "https://x.com/pissang1",
    "engine": "WebGPU · Path Tracing",
    "track": "3d",
    "tools": [
      "WebGPU",
      "WGSL"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-14",
    "reviewed": "2026-12-25"
  },
  {
    "id": "gamefoundry-planetary-defender-x",
    "title": "Planetary Defender: Nuke Edition — 3D Arcade Missile Defense",
    "summary": "Arcade planetary defense game in Three.js where a single turret protects six cities from endless waves of mothership fighters.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2110225649965428804",
    "creator": "@threejs (by GameFoundry)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-14",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-no-time-to-waste-x",
    "title": "No Time To Waste — Stylized Bike Courier Time-Trial in Three.js",
    "summary": "Arcade delivery-rider time trial racing across El Faro with boost chains and near-miss scoring in the browser.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2109680031404605880",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-12",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-midnight-apex-x",
    "title": "Midnight Apex — Rain-Soaked Neon 3D Street Racing",
    "summary": "Neon-lit rainy downtown circuit racer in Three.js pitting a mid-engine supercar against four AI rivals across three laps.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2109214207648641081",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-11",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "zavrenn-stillwater-lake-world-x",
    "title": "Stillwater — Peaceful Rainy Lake & Boat 3D World WIP",
    "summary": "Atmospheric indie 3D world work-in-progress featuring a misty rainy lake, rowing boat, and cozy lakeside watermill in Three.js.",
    "platform": "x",
    "postUrl": "https://x.com/zavrenn/status/2109312983402782988",
    "creator": "@zavrenn",
    "creatorUrl": "https://x.com/zavrenn",
    "engine": "Three.js · Browser",
    "track": "world",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-11",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "0xrhinox-avatar-asset-free-x",
    "title": "Asset-Free Avatar-Style Flying World Built by Claude Opus 5.5",
    "summary": "Browser flying game built by Claude Opus 5.5 with one strict rule—zero external assets—generating floating mountains, six riders, ring races, and storms in code.",
    "platform": "x",
    "postUrl": "https://x.com/0xRhinoX/status/2108588869255827570",
    "creator": "@0xRhinoX",
    "creatorUrl": "https://x.com/0xRhinoX",
    "engine": "Three.js · Procedural",
    "track": "3d",
    "tools": [
      "Claude Opus 5.5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-09",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "chrisfirst-new-rad-city-x",
    "title": "New Rad City — Post-Nuclear 1989 Manhattan Browser RPG",
    "summary": "Playable post-nuclear open-world 3D RPG set in the stylized ruins of 1989 Manhattan, built in Three.js by Chris First.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2108117708726587541",
    "creator": "@threejs (by Chris First)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Open-World RPG",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-08",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "endel-freeskater-io-x",
    "title": "Freeskater.io — Multiplayer Tony Hawk-Style Browser Skatepark",
    "summary": "Free multiplayer 3D skateboarding browser game by Endel where players skate online as a crew of animal pros with trick combos.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2108011934750773251",
    "creator": "@threejs (by Endel)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Multiplayer",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-08",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "kulkarni-isometric-city-opus55-x",
    "title": "Isometric Living City Simulation Built With Claude Opus 5.5",
    "summary": "Living Three.js isometric city simulation built with Claude Opus 5.5 featuring working traffic lights, buses, pedestrians, metro trains, and cutaway underground pipes.",
    "platform": "x",
    "postUrl": "https://x.com/kulkarni_nimesh/status/2107161998224183382",
    "creator": "@kulkarni_nimesh",
    "creatorUrl": "https://x.com/kulkarni_nimesh",
    "engine": "Three.js · Simulation",
    "track": "3d",
    "tools": [
      "Claude Opus 5.5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-05",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-glassjaw-kickboxing-x",
    "title": "GlassJaw — Browser 3D Kickboxing Game With Portable Local Saves",
    "summary": "Fast-paced browser 3D kickboxing brawler spotlighted by Three.js with local career persistence and save export/import.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2107000861125914898",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-05",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "lcb-meatsport-monster-builder-x",
    "title": "MEATSPORT — Build Physics Monsters and Pit-Fight in Three.js",
    "summary": "Chaotic monster-crafting arena game by LCB Game Studio where you graft legs, blades, jaws, and eyes onto a creature and test it in physics pit combat.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2106798063612510350",
    "creator": "@threejs (by LCB Game Studio)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Physics Arena",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-04",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "lcb-kingbots-walking-castle-x",
    "title": "Kingbots — Transform Your Castle Into a Giant Walking Mech",
    "summary": "Action strategy browser game by LCB Games where your medieval fortress transforms into a stomping mech to fight monster swarms.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2106635924704760283",
    "creator": "@threejs (by LCB Games)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-04",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "asobodesign-gyoko-drift-x",
    "title": "Gyoko Drift — Japanese Fish-Market Turret-Truck Drift Racer",
    "summary": "Playful Japanese browser drift racer by asobodesign where you drift a fish-market cart through narrow aisles without spilling the catch.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2106277689317613966",
    "creator": "@threejs (by asobodesign)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-03",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "scrubghetti-crazy-clankers-x",
    "title": "Crazy Clankers — Crazy Taxi-Style 3D Game Vibe-Coded in One Day",
    "summary": "Ben vibe-coded a Crazy Taxi tribute in Three.js in a single day, compressing the entire playable game with AVIF textures to around 8 MB.",
    "platform": "x",
    "postUrl": "https://x.com/Scrubghetti/status/2105997696167522581",
    "creator": "@Scrubghetti",
    "creatorUrl": "https://x.com/Scrubghetti",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "AI Coding Agent",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-02",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "candlecontext-insel-fever-opus55-x",
    "title": "Insel Fever — Tropical 3D Island Built in 2 Hours with Opus 5.5",
    "summary": "Playable sunlit tropical island scene with palms, wooden piers, and clear water assembled in two hours using Claude Opus 5.5 and Three.js.",
    "platform": "x",
    "postUrl": "https://x.com/CandleContext/status/2105637538920800295",
    "creator": "@CandleContext",
    "creatorUrl": "https://x.com/CandleContext",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude Opus 5.5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-01",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "portner-mice-hockey-wavedash-x",
    "title": "Mice Hockey — 3v3 Arcade Browser Ice Hockey on Wavedash",
    "summary": "Fast 3-on-3 browser arcade hockey game starring scrappy mice, built in Three.js and playable immediately with zero download.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2105487820051923006",
    "creator": "@threejs (by portner)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Wavedash",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-01",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "somoracz-hitch-and-park-x",
    "title": "Hitch & Park — 3D Trailer Parking Physics Simulator",
    "summary": "Free 3D articulated trailer backing and parking physics simulator supporting keyboard, mouse, touch, and gamepad controls.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2105275040778633272",
    "creator": "@threejs (by Krisztian Somoracz)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Physics Sim",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-09-30",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "nybobs-teardown-voxel-destruction-x",
    "title": "Teardown-Inspired Three.js Voxel Destruction Playground",
    "summary": "Interactive Three.js voxel destruction sandbox inspired by Teardown, featuring destructible industrial complexes and race circuits.",
    "platform": "x",
    "postUrl": "https://x.com/nybobs/status/2103385835328680050",
    "creator": "@nybobs",
    "creatorUrl": "https://x.com/nybobs",
    "engine": "Three.js · Voxel Physics",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-09-25",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "lexnlin-monolith-wilds-opus55-x",
    "title": "Monolith Wilds — Single-Prompt 3D Explorable World by Opus 5.5",
    "summary": "Leon Lin showcases Monolith Wilds, a vast atmospheric 3D world packed with surreal monumental structures built from one Opus 5.5 prompt in under eight hours.",
    "platform": "x",
    "postUrl": "https://x.com/LexnLin/status/2103194052850241739",
    "creator": "@LexnLin",
    "creatorUrl": "https://x.com/LexnLin",
    "engine": "Three.js · Browser",
    "track": "world",
    "tools": [
      "Claude Opus 5.5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-09-24",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "genex-opus55-basketball-x",
    "title": "Opus 5.5 NBA-Style Browser 3D Basketball With Agent Game Tools",
    "summary": "Genex showcases a playable Three.js 3D basketball game built with Claude Opus 5.5 and its agent game-dev toolkit, supporting dribbling, layups, and dunks.",
    "platform": "x",
    "postUrl": "https://x.com/genex_games/status/2102695292113981770",
    "creator": "@genex_games",
    "creatorUrl": "https://x.com/genex_games",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude Opus 5.5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-09-23",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "mindblown-emberglass-rts-fable-x",
    "title": "Emberglass — Tiberian Sun-Style Browser RTS Built With Fable 5.1",
    "summary": "Command & Conquer: Tiberian Sun-inspired real-time strategy game built in the browser using Three.js, ElevenLabs audio, and Claude Fable 5.1.",
    "platform": "x",
    "postUrl": "https://x.com/mindblown_ai/status/2099900028173095412",
    "creator": "@mindblown_ai",
    "creatorUrl": "https://x.com/mindblown_ai",
    "engine": "Three.js · Browser RTS",
    "track": "3d",
    "tools": [
      "Claude Fable 5.1",
      "ElevenLabs",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-09-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "ingel81-3dtd-real-streets-x",
    "title": "3DTD — Play 3D Tower Defense on Your Actual Neighborhood Streets",
    "summary": "Browser tower defense built with 3DTilesRendererJS and OpenStreetMap data so players can defend their own real-world neighborhood streets.",
    "platform": "x",
    "postUrl": "https://x.com/garrettkjohnson/status/2099360155846799862",
    "creator": "@garrettkjohnson (by Ingel81)",
    "creatorUrl": "https://x.com/garrettkjohnson",
    "engine": "Three.js · 3D Tiles · OSM",
    "track": "3d",
    "tools": [
      "Three.js",
      "3DTilesRendererJS"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-09-14",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "mindblown-golden-hour-gp-astra-x",
    "title": "Golden Hour GP — GPT-6 Astra Three.js & WebGL2 Arcade Racer",
    "summary": "Sun-drenched browser circuit racing showcase built with GPT-6 Astra, Three.js, and WebGL2.",
    "platform": "x",
    "postUrl": "https://x.com/mindblown_ai/status/2097060846912565382",
    "creator": "@mindblown_ai",
    "creatorUrl": "https://x.com/mindblown_ai",
    "engine": "Three.js · WebGL2",
    "track": "3d",
    "tools": [
      "GPT-6 Astra",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-09-07",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "petergostev-vangogh-town-astra-x",
    "title": "Van Gogh Town — Six Paintings Turned Into an Explorable 3D World",
    "summary": "Peter Gostev shares a GPT-6 Astra Max Three.js world blending six classic Vincent van Gogh paintings into one painterly walkable town.",
    "platform": "x",
    "postUrl": "https://x.com/petergostev/status/2095776685807346105",
    "creator": "@petergostev",
    "creatorUrl": "https://x.com/petergostev",
    "engine": "Three.js · Browser",
    "track": "world",
    "tools": [
      "GPT-6 Astra",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-09-04",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "fihraw-polyverse-arena-x",
    "title": "Polyverse: Arena — Geometric 3D Bullet-Hell Roguelite",
    "summary": "High-speed geometric arena survivor built in Three.js with modular weapon crafting and intense bullet-hell waves on itch.io.",
    "platform": "x",
    "postUrl": "https://x.com/fihraw/status/2094196718514389308",
    "creator": "@fihraw",
    "creatorUrl": "https://x.com/fihraw",
    "engine": "Three.js · itch.io",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-30",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-survive-10-waves-x",
    "title": "SURVIVE 10 WAVES — Shrinking-Arena Browser FPS",
    "summary": "Fast arcade wave shooter in Three.js where the combat arena physically closes in over ten escalating rounds with mid-run upgrades.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2093638580069609733",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-29",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "tjshibata-robot-olympics-mediapipe-x",
    "title": "Robot Olympics — Webcam & MediaPipe Hand-Tracking Sprint Game",
    "summary": "Playful Three.js browser game using MediaPipe webcam tracking so you physically run in place until your mechanical runner's gears fly off.",
    "platform": "x",
    "postUrl": "https://x.com/tjshibata/status/2093044925348941847",
    "creator": "@tjshibata",
    "creatorUrl": "https://x.com/tjshibata",
    "engine": "Three.js · MediaPipe",
    "track": "3d",
    "tools": [
      "Three.js",
      "MediaPipe"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-27",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "bubustd-vibe-basketball-x",
    "title": "Vibe Basketball — Night-Street 1v1 & 4-Player 3-Point Contest",
    "summary": "Playable night-court street basketball game in Three.js supporting 1v1 matchups and a four-player local three-point shootout.",
    "platform": "x",
    "postUrl": "https://x.com/BubuStd/status/2091915750420500546",
    "creator": "@BubuStd",
    "creatorUrl": "https://x.com/BubuStd",
    "engine": "Three.js · Local Multiplayer",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-24",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "filipz-frontier-voxel-shooter-x",
    "title": "FRONTIER — 3D Voxel Wave Shooter Featured by Codrops",
    "summary": "Crisp 3D voxel frontier defense shooter built by filipz in Three.js and highlighted by Codrops ahead of Three.js Conf.",
    "platform": "x",
    "postUrl": "https://x.com/codrops/status/2091167871829184975",
    "creator": "@codrops (by filipz)",
    "creatorUrl": "https://x.com/codrops",
    "engine": "Three.js · Voxel",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-22",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "kevinliu-claude-of-tanks-x",
    "title": "Claude of Tanks — Browser Tank Warfare With 311 Vehicles & 33 Maps",
    "summary": "Free-roam browser armored combat game by Kevin Liu packing 311 production vehicles, 33 battlefields, bots, and multiplayer skirmishes.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2090638002003575214",
    "creator": "@threejs (by Kevin Liu)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Multiplayer",
    "track": "3d",
    "tools": [
      "Claude",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-21",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "cosmoarena-pvp-space-claude-code-x",
    "title": "Cosmo Arena — 3v3 & 6v6 Permadeath Space PvP Built With Claude Code",
    "summary": "Real-time multiplayer capital-ship PvP browser battle game being developed exclusively with Claude Code and Three.js.",
    "platform": "x",
    "postUrl": "https://x.com/CosmoArenaGame/status/2090550268140110331",
    "creator": "@CosmoArenaGame",
    "creatorUrl": "https://x.com/CosmoArenaGame",
    "engine": "Three.js · Multiplayer PvP",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-20",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "theshanergy-off-road-earth-x",
    "title": "Off Road Earth — Open-World 4x4 & MTB Exploration on Real Terrain",
    "summary": "Open-world browser off-roading game letting players drive customizable 4x4 trucks and mountain bikes over real-world elevation terrain.",
    "platform": "x",
    "postUrl": "https://x.com/theshanergy/status/2090273978074210670",
    "creator": "@theshanergy",
    "creatorUrl": "https://x.com/theshanergy",
    "engine": "Three.js · Open World",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-20",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "alexstlouis-dirtline-trials-x",
    "title": "DIRTLINE — Physics-Based Browser Motorcycle Trials Game",
    "summary": "Browser trials biking game by Alex St. Louis focused on throttle balance, rider weight transfer, and technical obstacle climbs.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2089978675148325083",
    "creator": "@threejs (by Alex St. Louis)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Physics",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-19",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "milichab-metropolis-ai-city-x",
    "title": "Metropolis — Nine-Month AI City-Builder Progression Comparison",
    "summary": "Andrew Milich compares nine months of AI game-building progress by contrasting an earlier 2025 city builder against Metropolis built in August 2026.",
    "platform": "x",
    "postUrl": "https://x.com/milichab/status/2088704783750398121",
    "creator": "@milichab",
    "creatorUrl": "https://x.com/milichab",
    "engine": "Three.js · City Builder",
    "track": "3d",
    "tools": [
      "Grok 4.6",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-skate-dog-x",
    "title": "Skate Dog — Procedural Pastel 3D Skatepark Game",
    "summary": "Whimsical procedural Three.js browser game where a kid rides a dachshund through a pastel skatepark.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2088150813223051658",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Procedural",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-14",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "nehekhaara-opus-podracer-x",
    "title": "Claude Opus Podracer — Sculpted Piece by Piece With antics-modelkit",
    "summary": "Sim used Claude Opus and antics-modelkit to procedurally sculpt a flyable podracer piece by piece in Three.js with custom engine particles.",
    "platform": "x",
    "postUrl": "https://x.com/nehekhaara/status/2087927975090036804",
    "creator": "@nehekhaara",
    "creatorUrl": "https://x.com/nehekhaara",
    "engine": "Three.js · antics-modelkit",
    "track": "3d",
    "tools": [
      "Claude Opus",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "sidriff-spacefleet-3d-x",
    "title": "Spacefleet 3D — Cinematic Three.js Fleet Auto-Battler",
    "summary": "Cinematic capital-ship fleet auto-battler in Three.js built in Grok Build beta where two armadas warp in and trade broadside volleys.",
    "platform": "x",
    "postUrl": "https://x.com/sidriff/status/2088045438884856112",
    "creator": "@sidriff",
    "creatorUrl": "https://x.com/sidriff",
    "engine": "Three.js · Auto-Battler",
    "track": "3d",
    "tools": [
      "Grok Build",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "planb-herbal-space-program-x",
    "title": "Herbal Space Program — KSP-Style Rocket Simulator in WebGPU",
    "summary": "Playable Kerbal Space Program-inspired rocket construction and orbital launch simulator running in the browser on Three.js and WebGPU.",
    "platform": "x",
    "postUrl": "https://x.com/planB2312/status/2086407227573703017",
    "creator": "@planB2312",
    "creatorUrl": "https://x.com/planB2312",
    "engine": "Three.js · WebGPU",
    "track": "3d",
    "tools": [
      "Three.js",
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-09",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "nicosai-earth-flight-sim-claude-x",
    "title": "Full Real-Earth Browser Flight Simulator Built With Claude Code",
    "summary": "Showcase of a browser flight simulator built with Claude Code streaming real global terrain so players can take off and fly anywhere on Earth.",
    "platform": "x",
    "postUrl": "https://x.com/nicos_ai/status/2086461857070567560",
    "creator": "@nicos_ai",
    "creatorUrl": "https://x.com/nicos_ai",
    "engine": "Three.js · Global Terrain",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-09",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "kengoworks-mecha-redline-x",
    "title": "MECHA REDLINE — PS1 & 90s Anime Arcade Mecha Combat",
    "summary": "High-speed PS1-aesthetic arcade mecha combat game by kengoworks built in Three.js and playable directly in the browser on itch.io.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2085184093453783406",
    "creator": "@threejs (by kengoworks)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · itch.io",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-06",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-barnyard-defenders-x",
    "title": "Barnyard Defenders — Stylized 3D Browser Farm Defense Game",
    "summary": "Instant-play Three.js farm defense game where barnyard animals hold the line to protect crops from incoming waves of critters.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2084786375535243298",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-04",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "0xrishi-modern-claudefare-opus5-x",
    "title": "Modern Claudefare — Browser Multiplayer FPS Built With Opus 5",
    "summary": "Rishi's browser Modern Warfare tribute built with Claude Opus 5 featuring Team Deathmatch, Free-for-All, and four distinct arenas.",
    "platform": "x",
    "postUrl": "https://x.com/0xRishi/status/2084322235788226653",
    "creator": "@0xRishi",
    "creatorUrl": "https://x.com/0xRishi",
    "engine": "Three.js · Browser FPS",
    "track": "3d",
    "tools": [
      "Claude Opus 5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-03",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-pileup-100k-bugs-x",
    "title": "PILEUP — 90-Second Rooftop Horde Shooter Against 100,000 Bugs",
    "summary": "Intense browser horde arena where 100,000 bugs storm a rooftop car park and fallen carapaces physically pile into climbable terrain.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2084262570693964066",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Instanced Horde",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-03",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-king-torchlit-chess-x",
    "title": "King — Cinematic 3D Chess in a Torch-Lit Castle Hall",
    "summary": "Atmospheric 3D browser chess set inside a torch-lit castle hall supporting both engine matches and friend play.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2084300733701398959",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-08-03",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "rahil-speedracer-horizon-opus5-x",
    "title": "SPEEDRACER Horizon — Weather-Controlled Racer Built With Opus 5",
    "summary": "Rahil Bhansali built SPEEDRACER Horizon in Three.js using Claude Opus 5 Ultracode with dynamic weather toggles and high-speed highway visuals.",
    "platform": "x",
    "postUrl": "https://x.com/rahilbhansali/status/2082440987411148955",
    "creator": "@rahilbhansali",
    "creatorUrl": "https://x.com/rahilbhansali",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude Opus 5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-07-29",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "ryancampbell-kart-royale-opus5-x",
    "title": "Kart Royale — Sunlit Seaside Kart Racer Built by Opus 5",
    "summary": "Ryan Campbell's coastal kart racer built with Claude Opus 5 featuring drift-charge boosts and a full AI racing grid in the browser.",
    "platform": "x",
    "postUrl": "https://x.com/Ryancampbell/status/2082153189705699448",
    "creator": "@Ryancampbell",
    "creatorUrl": "https://x.com/Ryancampbell",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude Opus 5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-07-28",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "mikeluan-starfall-rts-opus5-x",
    "title": "Starfall — Homeworld-Style 3D Space RTS Written by Opus 5",
    "summary": "Browser-native Homeworld-inspired 3D space RTS featuring thirteen ship classes, procedural hulls, and fleet-scale tactical command written with Claude Opus 5.",
    "platform": "x",
    "postUrl": "https://x.com/mikeluan123/status/2081716631986983093",
    "creator": "@mikeluan123",
    "creatorUrl": "https://x.com/mikeluan123",
    "engine": "Three.js · Space RTS",
    "track": "3d",
    "tools": [
      "Claude Opus 5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-07-27",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "mengto-threejs-arpg-skills-x",
    "title": "Open-Source Three.js Isometric Action RPG Agent Skills",
    "summary": "Meng To open-sources his reusable Three.js game dev agent skills covering isometric ARPG camera rigs, VFX, audio, monsters, and combat loops.",
    "platform": "x",
    "postUrl": "https://x.com/MengTo/status/2080915786206789733",
    "creator": "@MengTo",
    "creatorUrl": "https://x.com/MengTo",
    "engine": "Three.js · Agent Skills",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Three.js",
      "Agent Skills"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-07-25",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "llmjunky-rocket-arena-opus5-x",
    "title": "Rocket Arena — Browser Rocket League Clone Built by Opus 5",
    "summary": "Playable browser car-soccer arena game with physics and sound effects generated by Claude Opus 5.",
    "platform": "x",
    "postUrl": "https://x.com/LLMJunky/status/2080740121398120655",
    "creator": "@LLMJunky",
    "creatorUrl": "https://x.com/LLMJunky",
    "engine": "Three.js · Physics Sports",
    "track": "3d",
    "tools": [
      "Claude Opus 5",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-07-24",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "lucasmartinic-llama-rally-oneshot-x",
    "title": "Llama Rally — One Shot AI Game Challenge Racing Entry",
    "summary": "Single-prompt, single-shot browser rally racer featured in Lucas Martinic's 101-builder One Shot AI game challenge.",
    "platform": "x",
    "postUrl": "https://x.com/lucas_martinic/status/2079548116232007682",
    "creator": "@lucas_martinic",
    "creatorUrl": "https://x.com/lucas_martinic",
    "engine": "Three.js · One-Shot Challenge",
    "track": "3d",
    "tools": [
      "AI Coding Agent",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-07-21",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "monodig-voidfall-space-shooter-x",
    "title": "Voidfall — Browser 3D Space Shooter Indie WIP",
    "summary": "Playable Three.js WebGL space shooter work-in-progress by Nick van Urk with sleek arcade dogfighting.",
    "platform": "x",
    "postUrl": "https://x.com/monodig/status/2076693289718411610",
    "creator": "@monodig",
    "creatorUrl": "https://x.com/monodig",
    "engine": "Three.js · WebGL",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-07-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-clanker-wars-robot-arena-x",
    "title": "Clanker Wars — Build Custom Robots & Battle in a 90-Second Arena",
    "summary": "Physics robot-building arena inspired by mrdoob's toys where custom bots clash in 90-second matches with replay sharing.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2074072154430415085",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Physics Arena",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-07-06",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "spt4d-gameblocks-coding-agents-x",
    "title": "GameBlocks — Open-Source 3D Building Blocks for Coding Agents",
    "summary": "Open-source library of composable Three.js 3D gameplay primitives designed specifically so coding agents can reliably prototype complex 3D games.",
    "platform": "x",
    "postUrl": "https://x.com/spt4d/status/2072382087638954079",
    "creator": "@spt4d",
    "creatorUrl": "https://x.com/spt4d",
    "engine": "Three.js · Agent Primitives",
    "track": "3d",
    "tools": [
      "AI Coding Agent",
      "Three.js"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-07-01",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "voidmode-taken-ufo-horror-x",
    "title": "TAKEN — First-Person Montana Farm UFO Horror Game in the Browser",
    "summary": "Free browser first-person horror survival game by Andre: tend a quiet Montana farm by day and survive eerie alien encounters at night.",
    "platform": "x",
    "postUrl": "https://x.com/voidmode/status/2069444401642758338",
    "creator": "@voidmode",
    "creatorUrl": "https://x.com/voidmode",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "AI Coding Agent",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-06-23",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "alonslife-grok-3d-mmo-x",
    "title": "Alons.life — Multiplayer Browser 3D Online World Built With Grok",
    "summary": "Full browser-native multiplayer 3D online world assembled with Grok Build and Three.js without Unity or Unreal.",
    "platform": "x",
    "postUrl": "https://x.com/Alonslife/status/2069527144468718027",
    "creator": "@Alonslife",
    "creatorUrl": "https://x.com/Alonslife",
    "engine": "Three.js · Multiplayer World",
    "track": "world",
    "tools": [
      "Grok Build",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-06-23",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "levelsio-beetlejump-vibejam-x",
    "title": "BeetleJump — Ranked Summit-Race Entry From levelsio's Vibe Jam",
    "summary": "Top-ranked entry from Pieter Levels' vibe coding game jam: climb to claim the summit throne, ascend the cloud staircase, and dogfight rivals.",
    "platform": "x",
    "postUrl": "https://x.com/levelsio/status/2067366851798331794",
    "creator": "@levelsio",
    "creatorUrl": "https://x.com/levelsio",
    "engine": "Three.js · Vibe Jam",
    "track": "3d",
    "tools": [
      "AI Coding Agent",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-06-17",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-putt-day-minigolf-x",
    "title": "putt.day — Daily One-Hole Browser 3D Mini Golf",
    "summary": "Minimalist daily browser mini-golf game in Three.js where everyone worldwide plays the exact same single hole each day.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2067292581709631517",
    "creator": "@threejs",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-06-17",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "voidmode-shellbound-fable-x",
    "title": "ShellBound — GunBound-Style Artillery Duel Built With Claude Fable",
    "summary": "Andre built ShellBound, a GunBound-inspired artillery duel game, using Claude Fable for gameplay code and ChatGPT for characters and backdrops.",
    "platform": "x",
    "postUrl": "https://x.com/voidmode/status/2065568099231813832",
    "creator": "@voidmode",
    "creatorUrl": "https://x.com/voidmode",
    "engine": "Three.js · Browser",
    "track": "2d",
    "tools": [
      "Claude Fable",
      "ChatGPT",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-06-12",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "majid-starship-dogfight-fable5-x",
    "title": "Starship Dogfight Arena — Built With Fable 5, Tripo & ElevenLabs",
    "summary": "Majid Manzarpour paired his game-director agent with Claude Fable 5, Three.js, Tripo 3D meshes, ElevenLabs sound, and Nano Banana art to ship a space dogfighter.",
    "platform": "x",
    "postUrl": "https://x.com/majidmanzarpour/status/2065065340510281888",
    "creator": "@majidmanzarpour",
    "creatorUrl": "https://x.com/majidmanzarpour",
    "engine": "Three.js · Multi-Tool Pipeline",
    "track": "3d",
    "tools": [
      "Claude Fable 5",
      "Tripo",
      "ElevenLabs",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-06-11",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs",
      "tripo-generation-api"
    ]
  },
  {
    "id": "klattkev-xarena-fable-fps-x",
    "title": "xArena — One-Shot Call of Duty-Style Browser Arena Shooter",
    "summary": "Kevin Klatt demonstrates xArena, an instant-queue browser arena FPS with friend lobbies and aim practice one-shotted by Claude Fable.",
    "platform": "x",
    "postUrl": "https://x.com/klattkev/status/2064733305698668869",
    "creator": "@klattkev",
    "creatorUrl": "https://x.com/klattkev",
    "engine": "Three.js · Browser FPS",
    "track": "3d",
    "tools": [
      "Claude Fable",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-06-10",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "xavii-hotlap-f1-browser-x",
    "title": "Hotlap — F1-Inspired Browser 3D Racing Built With Zero 3D Experience",
    "summary": "Creator with zero prior 3D or game-dev background ships an F1-inspired browser racing game in Three.js through AI-assisted iteration.",
    "platform": "x",
    "postUrl": "https://x.com/xavii_LN1/status/2062465550614405298",
    "creator": "@xavii_LN1",
    "creatorUrl": "https://x.com/xavii_LN1",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "AI Coding Agent",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-06-04",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "garysimon-lasernuke-claude-code-x",
    "title": "LaserNuke — Multiplayer Tactical Browser Game Built in One Week",
    "summary": "Gary Simon built LaserNuke in a week with Claude Code and Three.js, letting players call in laser-guided strikes in public multiplayer lobbies.",
    "platform": "x",
    "postUrl": "https://x.com/designcoursecom/status/2061816294484111768",
    "creator": "@designcoursecom",
    "creatorUrl": "https://x.com/designcoursecom",
    "engine": "Three.js · Multiplayer",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-06-02",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "evilrabbit-flying-delorean-x",
    "title": "Flying Car — Hovering 1981 DeLorean 3D Racer in Three.js",
    "summary": "Interactive Three.js 3D scene putting a hovering 1981 DMC DeLorean into a drivable and raceable physics playground.",
    "platform": "x",
    "postUrl": "https://x.com/evilrabbit_/status/2061007631524020383",
    "creator": "@evilrabbit_",
    "creatorUrl": "https://x.com/evilrabbit_",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-05-31",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-darkstar-fury-synthwave-x",
    "title": "Darkstar Fury: Evo I — Synthwave Space Samurai Shooter",
    "summary": "Retro-futuristic synthwave space shooter in Three.js by Patrick Heintzmann combining lock-on laser combat with vibrant arcade visuals.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2058378333881295193",
    "creator": "@threejs (by Patrick Heintzmann)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-05-24",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "mrdoob-threejs-doom-claude-x",
    "title": "Three.js Doom — mrdoob's Port Verified Tic-by-Tic by Claude",
    "summary": "Three.js creator mrdoob shares porting classic Doom to Three.js while having Claude run a four-hour verification loop until replays matched chocolate-doom tic by tic.",
    "platform": "x",
    "postUrl": "https://x.com/mrdoob/status/2055092218688655794",
    "creator": "@mrdoob",
    "creatorUrl": "https://x.com/mrdoob",
    "engine": "Three.js · Engine Port",
    "track": "3d",
    "tools": [
      "Claude",
      "Three.js"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-05-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "jasonkneen-tiny-world-builder-x",
    "title": "Tiny World Builder — Playful Browser 3D Voxel World Editor",
    "summary": "Interactive Three.js voxel world editor by Jason Kneen for sculpting, remixing, flying through, and sharing miniature worlds online.",
    "platform": "x",
    "postUrl": "https://x.com/jasonkneen/status/2054691851186082014",
    "creator": "@jasonkneen",
    "creatorUrl": "https://x.com/jasonkneen",
    "engine": "Three.js · Voxel Editor",
    "track": "world",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-05-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "akiraxtwo-sakura-musou-x",
    "title": "Sakura Musou — Playable Three Kingdoms 3D Musou Game in Three.js",
    "summary": "Playable 3D musou-style Three Kingdoms browser action game by Akiraxtwo featuring a campaign route map, minimap, and base capture battles.",
    "platform": "x",
    "postUrl": "https://x.com/akiraxtwo/status/2054293647806616048",
    "creator": "@akiraxtwo",
    "creatorUrl": "https://x.com/akiraxtwo",
    "engine": "Three.js · Action Musou",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-05-12",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "dammafra-a-little-loco-x",
    "title": "A Little Loco — Three.js Railway Shunting Puzzle Winner",
    "summary": "Winner of Bruno Simon's Three.js Journey Train challenge: a tactile miniature railway shunting puzzle built in the browser.",
    "platform": "x",
    "postUrl": "https://x.com/dammafra/status/2054348410724004164",
    "creator": "@dammafra",
    "creatorUrl": "https://x.com/dammafra",
    "engine": "Three.js · Puzzle",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-05-12",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "threejs-floppy-brawler-ragdoll-x",
    "title": "Floppy Brawler — Chaotic Four-Player 3D Ragdoll Fighting Game",
    "summary": "Four-player browser ragdoll brawler built in Three.js where players punch, grab, throw, and ring out friends—shared alongside a full build tutorial.",
    "platform": "x",
    "postUrl": "https://x.com/threejs/status/2053638005798347125",
    "creator": "@threejs (by Matt)",
    "creatorUrl": "https://x.com/threejs",
    "engine": "Three.js · Ragdoll Physics",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-05-11",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "artcreativecode-wagon-rush-x",
    "title": "Wagon Rush — 3D Toy-Train Take on Snake in Three.js",
    "summary": "Charming miniature toy-train arcade game inspired by Snake where you lay track on the fly to grow your wooden locomotive.",
    "platform": "x",
    "postUrl": "https://x.com/artcreativecode/status/2050230971115450838",
    "creator": "@artcreativecode",
    "creatorUrl": "https://x.com/artcreativecode",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-05-01",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "lucastex-effective-immediately-vibejam-x",
    "title": "Effective Immediately — Vibe Jam Playable 3D Browser Prototype",
    "summary": "Creator demo for #vibejam showing how fast AI-assisted browser game prototyping lowers the barrier from concept to playable 3D prototype.",
    "platform": "x",
    "postUrl": "https://x.com/lucastex_ai/status/2050240997989204360",
    "creator": "@lucastex_ai",
    "creatorUrl": "https://x.com/lucastex_ai",
    "engine": "Three.js · Vibe Jam",
    "track": "3d",
    "tools": [
      "AI Coding Agent",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-05-01",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "failurepoint-astra-claude-vs-blender-yt",
    "title": "GPT-6.3 Astra & Claude + Three.js: Procedural 3D Asset Benchmark",
    "summary": "Comparison examining how far procedural Three.js models generated by GPT-6.3 Astra and Claude can replace hand-modeled Blender assets for browser games.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=-gndw57qUJs",
    "creator": "Failure Point",
    "engine": "Three.js · Blender",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Claude",
      "Three.js",
      "Blender"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs",
      "blender"
    ]
  },
  {
    "id": "nikandr-threejs-claude-crazy-good-yt",
    "title": "Three.js + Claude: Building High-Craft Browser 3D Scenes & Games",
    "summary": "369k-view breakdown by Nikandr Surkov showing why pairing Claude with Three.js unlocks remarkably polished interactive 3D games and scenes directly in the browser.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=NH2pyPoNbG8",
    "creator": "Nikandr Surkov",
    "engine": "Three.js · Browser",
    "track": "3d",
    "tools": [
      "Claude",
      "Three.js"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-11-28",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "tedmakes-opus55-blender-godot-yt",
    "title": "Claude Opus 5.5 + Blender + Godot: Full Game Art Pipeline Tutorial",
    "summary": "Step-by-step pipeline tutorial showing how to use Claude Opus 5.5 to script procedural 3D game assets in Blender and import them straight into Godot.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=VSldJBKMITI",
    "creator": "Ted Makes",
    "engine": "Blender · Godot",
    "track": "3d",
    "tools": [
      "Claude Opus 5.5",
      "Blender",
      "Godot"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-11-08",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "blender",
      "godot-engine"
    ]
  },
  {
    "id": "aiguidepath-claude-game-2026-yt",
    "title": "How to Build a Complete Game with Claude AI (Beginner to Pro)",
    "summary": "Structured 2026 guide walking newcomers from first prompt to structured game architecture, iteration loops, and playable release with Claude.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=1STSq9WLN0w",
    "creator": "AiGuidePath",
    "engine": "Web · Game Prototype",
    "track": "2d",
    "tools": [
      "Claude",
      "Claude Code"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-10-22",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "datacamaraderie-2d-racing-cursor-yt",
    "title": "Build a 2D Racing Game with Cursor AI (Vibe Coding Tutorial)",
    "summary": "Beginner-friendly walkthrough turning a quick arcade concept into a playable browser 2D racing game with Cursor AI troubleshooting.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=n_88WV_8wpY",
    "creator": "Data Camaraderie",
    "engine": "HTML5 Canvas · Browser",
    "track": "2d",
    "tools": [
      "Cursor"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-09-06",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "cursor"
    ]
  },
  {
    "id": "outright-claude-blender-mcp-yt",
    "title": "How to Use Claude AI with Blender MCP — Full Scene Automation",
    "summary": "Hands-on walkthrough connecting Claude to Blender via MCP to automate 3D modeling, materials, lighting, and scene hierarchy.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=ZbVr8s2flHM",
    "creator": "Outright Systems",
    "engine": "Blender · MCP",
    "track": "3d",
    "tools": [
      "Claude",
      "Blender",
      "Blender MCP"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-08-05",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "blender",
      "mcp-for-blender"
    ]
  },
  {
    "id": "tomazella-godot-mcp-beginners-yt",
    "title": "Godot MCP Setup: Complete Beginner Guide for AI Game Dev",
    "summary": "Clear beginner setup guide wiring Godot MCP with Node.js and VS Code so AI coding agents can inspect and edit Godot projects live.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=uqKRwtGEVbE",
    "creator": "Tomazella Games",
    "engine": "Godot · MCP",
    "track": "2d",
    "tools": [
      "Godot",
      "Godot MCP"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-07-30",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "godot-engine",
      "godot-mcp"
    ]
  },
  {
    "id": "sunnyvalley-claude-code-2d-unity-yt",
    "title": "Letting Claude Code Prototype a 2D Unity Game via MCP",
    "summary": "Sunny Valley Studio connects Claude Code to Unity MCP to auto-configure pixel-art imports, build tilemaps, and implement a playable 2D chopping loop.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=gSP57P-IDio",
    "creator": "Sunny Valley Studio",
    "engine": "Unity · MCP · 2D",
    "track": "2d",
    "tools": [
      "Claude Code",
      "Unity",
      "Unity MCP"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-06-18",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "unity-engine",
      "unity-mcp"
    ]
  },
  {
    "id": "chongu-codex-phaser-beatemup-yt",
    "title": "Vibe Code a Complete 2D Beat 'Em Up From Scratch (Codex + Phaser)",
    "summary": "End-to-end tutorial building a polished 2D side-scrolling beat 'em up in Phaser using Codex and AI-generated sprite assets.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=NwKZOn3O5oI",
    "creator": "Chong-U — AI Oriented Dev",
    "engine": "Phaser · Browser 2D",
    "track": "2d",
    "tools": [
      "Codex",
      "Phaser"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-05-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "codex",
      "phaser"
    ]
  },
  {
    "id": "realworlddevs-unity-claude-free-yt",
    "title": "How I Built a Unity Game with Claude Code — Full Workflow Tutorial",
    "summary": "Practical walkthrough covering project setup, prompt hygiene, and iterative C# gameplay scripting to ship a playable Unity prototype with Claude Code.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=pGXn2lLcNTo",
    "creator": "Real World Devs",
    "engine": "Unity · C#",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Unity"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-05-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "unity-engine"
    ]
  },
  {
    "id": "mrwonderhow-cursor-blender-mcp-island-yt",
    "title": "Cursor AI + Blender MCP: Building a Full Animated 3D Island Scene",
    "summary": "Step-by-step tutorial using Cursor AI and the Blender MCP add-on to construct and animate a stylized low-poly 3D island environment via natural language.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=ot23tUF2ND0",
    "creator": "MrWonderHow",
    "engine": "Blender · MCP",
    "track": "3d",
    "tools": [
      "Cursor",
      "Blender",
      "Blender MCP"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-05-04",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "cursor",
      "blender",
      "mcp-for-blender"
    ]
  },
  {
    "id": "martygamestudio-unity-cursor-mcp-2d-yt",
    "title": "Building a 2D Platformer Using Unity + Cursor AI + MCP",
    "summary": "Walkthrough demonstrating a zero-manual-coding 2D platformer built directly inside the Unity Editor via Cursor AI and Unity MCP.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=pnz0KgW8Kc0",
    "creator": "Marty Game Studio",
    "engine": "Unity · MCP · 2D",
    "track": "2d",
    "tools": [
      "Cursor",
      "Unity",
      "Unity MCP"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-05-04",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "cursor",
      "unity-engine",
      "unity-mcp"
    ]
  },
  {
    "id": "creauctopus-unity-verdent-3d-yt",
    "title": "How to Vibecode a 3D Strategy Defense Game in Unity With Multi-Agents",
    "summary": "Demonstrates using parallel multi-agent coding workflows to prototype a 3D strategy defense game inside Unity.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=fuboYOD8P7Y",
    "creator": "Creauctopus",
    "engine": "Unity · 3D Strategy",
    "track": "3d",
    "tools": [
      "Verdent AI",
      "Multi-Agent",
      "Unity"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-04-28",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "unity-engine"
    ]
  },
  {
    "id": "chongu-vibejam-10step-yt",
    "title": "How to Vibe Code Your First Game for the $35k Vibe Jam",
    "summary": "Ten-step production guide for building a polished 2D jam game with combat feel, particles, and a custom level editor using Codex, Claude Code, and Cursor.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=yKyjcbQiar4",
    "creator": "Chong-U — AI Oriented Dev",
    "engine": "HTML5 · Phaser · Browser",
    "track": "2d",
    "tools": [
      "Codex",
      "Claude Code",
      "Cursor"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-04-10",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "codex",
      "claude-code",
      "cursor"
    ]
  },
  {
    "id": "chongu-ditch-unity-vibe-3d-yt",
    "title": "Ditch Unity: How I Vibe Code 3D Browser Games With AI (Full Tutorial)",
    "summary": "94k-view tutorial showing how to ship responsive desktop and mobile 3D browser games using Three.js, Meshy, Codex CLI, Claude Code, and Cursor.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=fu7NZ3t3sLM",
    "creator": "Chong-U — AI Oriented Dev",
    "engine": "Three.js · Browser 3D",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Codex",
      "Cursor",
      "Three.js"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-02-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "codex",
      "cursor",
      "threejs"
    ]
  },
  {
    "id": "chongu-claude-code-2d-agent-skills-yt",
    "title": "Vibe Coding 2D Games with Claude Code & Agent Skills (Full Tutorial)",
    "summary": "233k-view flagship walkthrough demonstrating Phaser JS game-dev agent skills, project architecture files, and automated Playwright playtesting in Claude Code.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=QPZCMd5REP8",
    "creator": "Chong-U — AI Oriented Dev",
    "engine": "Phaser · Playwright",
    "track": "2d",
    "tools": [
      "Claude Code",
      "Agent Skills",
      "Phaser"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-01-23",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "phaser"
    ]
  },
  {
    "id": "ivanmurzak-cursor-unity-tutorial-yt",
    "title": "TUTORIAL: How to Use Cursor AI with Unity Engine via Unity-MCP",
    "summary": "Unity-MCP creator Ivan Murzak walks through bridging Cursor AI directly into the Unity Editor for live scene inspection, component editing, and C# iteration.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=dyk-4gTolSU",
    "creator": "Ivan Murzak",
    "engine": "Unity · Unity-MCP",
    "track": "3d",
    "tools": [
      "Cursor",
      "Unity",
      "Unity MCP"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-01-12",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "cursor",
      "unity-engine",
      "unity-mcp"
    ]
  },
  {
    "id": "barebones-godot4-cursor-workflow-yt",
    "title": "Godot 4 + Cursor AI: The Ultimate Indie Game Dev Workflow?",
    "summary": "Practical evaluation of pairing Godot 4 with Cursor AI across GDScript authoring, scene management, and debugging bottlenecks.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=vgfQ9fJ5FXQ",
    "creator": "Barebones Code",
    "engine": "Godot 4 · GDScript",
    "track": "2d",
    "tools": [
      "Cursor",
      "Godot"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-01-06",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "cursor",
      "godot-engine"
    ]
  },
  {
    "id": "worldlabs-introducing-marble-yt",
    "title": "Introducing Marble — Multimodal 3D World Model by World Labs",
    "summary": "Official launch demo from Fei-Fei Li's World Labs presenting Marble, a multimodal spatial world model generating persistent, explorable 3D scenes.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=UslQB4LUueI",
    "creator": "World Labs",
    "engine": "World Model · Spatial 3D",
    "track": "world",
    "tools": [
      "World Labs Marble"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-11-13",
    "reviewed": "2026-12-25"
  },
  {
    "id": "viverse-ai-made-first-unity-game-yt",
    "title": "AI Made My First Game: Unity + Cursor Step-by-Step Build",
    "summary": "60k-view showcase by VIVERSE demonstrating how a creator directs Cursor AI to assemble and debug a playable Unity game without manual coding.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=uAQMSd3uwX8",
    "creator": "VIVERSE",
    "engine": "Unity · Cursor",
    "track": "3d",
    "tools": [
      "Cursor",
      "Unity"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-11-02",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "cursor",
      "unity-engine"
    ]
  },
  {
    "id": "ivanmurzak-unity-mcp-bowling-yt",
    "title": "AI Game Development with Unity-MCP & Cursor (Bowling Game Demo)",
    "summary": "Live build demo by Ivan Murzak showing Cursor and Unity-MCP assembling physics pins, lanes, and gameplay logic for a playable 3D bowling game.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=kQUOCQ-c0-M",
    "creator": "Ivan Murzak",
    "engine": "Unity · Unity-MCP",
    "track": "3d",
    "tools": [
      "Cursor",
      "Unity",
      "Unity MCP"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-09-12",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "cursor",
      "unity-engine",
      "unity-mcp"
    ]
  },
  {
    "id": "abv-decart-oasis2-world-demo-yt",
    "title": "Oasis 2.0 by Decart — Real-Time AI World Generation Demo",
    "summary": "Hands-on showcase of Decart's Oasis 2.0 real-time interactive world model transforming live gameplay frames with keyboard-controlled navigation.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=bkZvL4wBiKw",
    "creator": "ABV · AI, Technology & Creativity",
    "engine": "World Model · Real-Time Video",
    "track": "world",
    "tools": [
      "Decart Oasis 2.0"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-09-07",
    "reviewed": "2026-12-25"
  },
  {
    "id": "deepmind-genie3-podcast-yt",
    "title": "Genie 3: An Infinite Interactive World Model (DeepMind Deep Dive)",
    "summary": "412k-view technical discussion with Genie 3 co-leads Shlomi Fruchter and Jack Parker-Holder on persistent physics, memory, and real-time 24fps world simulation.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=n5x6yXDj0uo",
    "creator": "Google DeepMind",
    "engine": "World Model · Genie 3",
    "track": "world",
    "tools": [
      "Genie 3"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-08-21",
    "reviewed": "2026-12-25"
  },
  {
    "id": "deepmind-genie3-launch-yt",
    "title": "Genie 3: Creating Dynamic Worlds You Can Navigate in Real Time",
    "summary": "739k-view official Google DeepMind launch showcase unveiling Genie 3, generating interactive 720p 24fps playable worlds from text prompts.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=PDKhUknuQDg",
    "creator": "Google DeepMind",
    "engine": "World Model · Genie 3",
    "track": "world",
    "tools": [
      "Genie 3"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-08-05",
    "reviewed": "2026-12-25"
  },
  {
    "id": "allaboutai-vibecoding-mp-fps-yt",
    "title": "Vibe Coding a Multiplayer 3D FPS Game in Three.js",
    "summary": "Walkthrough sharing prompting strategies, networking setup, and iteration habits used to vibe-code a browser multiplayer FPS with Three.js.",
    "platform": "youtube",
    "postUrl": "https://www.youtube.com/watch?v=YZ0XbNfqyq0",
    "creator": "All About AI",
    "engine": "Three.js · Multiplayer FPS",
    "track": "3d",
    "tools": [
      "AI Coding Agent",
      "Three.js"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-03-20",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "heziji-deepseek-astra-dragon-bili",
    "title": "Multi-Model Director Arena: DeepSeek Directing GPT-6.3 Astra to Build Games",
    "summary": "317k-view Bilibili experiment pitting different AI models as game directors steering GPT-6.3 Astra with unlimited tokens, releasing open playable builds.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1Gam2z9Eua/",
    "creator": "HeZiJi",
    "engine": "Multi-Engine · Agent Arena",
    "track": "3d",
    "tools": [
      "DeepSeek",
      "GPT-6.3 Astra"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-16",
    "reviewed": "2026-12-25"
  },
  {
    "id": "mingtian-astra-physics-destruction-bili",
    "title": "GPT-6.3 Astra Autonomous Physics Destruction Game Build Recording",
    "summary": "314k-view Bilibili devlog capturing GPT-6.3 Astra autonomously iterating on a real-time 3D physics destruction game prototype.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1EVUNzSE9Y/",
    "creator": "MingTianJiuFaBu",
    "engine": "Web 3D · Physics",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-15",
    "reviewed": "2026-12-25"
  },
  {
    "id": "pangxie-astra-aotai-sim-bili",
    "title": "Aotai Trail Survival Simulator — Sub-2 MB Game Built With GPT-6.3 Astra",
    "summary": "737k-view viral Bilibili showcase of a realistic Qinling Aotai hiking survival simulator built with GPT-6.3 Astra in under 2 MB and playable on Bilibili Toy.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1z4CUzcEq5/",
    "creator": "PangXie Studio",
    "engine": "Web · Bilibili Toy (<2 MB)",
    "track": "2d",
    "tools": [
      "GPT-6.3 Astra"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-14",
    "reviewed": "2026-12-25"
  },
  {
    "id": "ue5-astra-blender-battlefield-bili",
    "title": "UE5 Battlefield Game Built With GPT-6.3 Astra, Blender & GPT-Image",
    "summary": "280k-view showcase of an Unreal Engine 5 battlefield scene where GPT-6.3 Astra orchestrated 90% of Blender modeling, textures, and lighting in three prompt rounds.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1VTCXzhE3a/",
    "creator": "ZenMeQiMingZi",
    "engine": "Unreal Engine 5 · Blender",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Blender",
      "Unreal Engine"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-14",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "unreal-engine",
      "blender"
    ]
  },
  {
    "id": "zhiwei-astra-spiderverse-bili",
    "title": "Playable Spider-Verse 2.5D Hand-Drawn Web-Swinging Game in Astra 6.3",
    "summary": "345k-view Bilibili showcase of a playable New York web-swinging game styled after Spider-Verse's 2.5D comic aesthetic using GPT-6.3 Astra.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1qTyMz1EXK/",
    "creator": "ZhiWei JianZhu",
    "engine": "Three.js · Stylized 2.5D",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Three.js"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "eddieliugd-astra-6h-mech-flight-bili",
    "title": "6-Hour Autonomous GPT-6.3 Astra Procedural Mech Flight Game (Zero Assets)",
    "summary": "266k-view showcase of a playable customizable mech flight game with an infinite procedural world generated purely in code during a 6-hour Astra run.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1oaCUzoEAY/",
    "creator": "eddieliugd",
    "engine": "Three.js · Procedural 3D",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Three.js"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "heziji-astra-gamedev-deep-test-bili",
    "title": "GPT-6.3 Astra In-Depth Game Development Stress Test",
    "summary": "401k-view Bilibili evaluation putting GPT-6.3 Astra through multi-genre game prototyping benchmarks across 3D graphics, mechanics, and polish.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1ZJyAzwEgp/",
    "creator": "HeZiJi",
    "engine": "Web 3D · Game Benchmark",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-12",
    "reviewed": "2026-12-25"
  },
  {
    "id": "eddieliugd-astra-15mb-single-html-bili",
    "title": "GPT-6.3 Astra Single-File 15 MB HTML 3D World Built in 71 Minutes",
    "summary": "229k-view demo reviewing a playable 3D world packed into one sub-15 MB HTML file with zero external assets built in 1 hour 11 minutes using GPT-6.3 Astra.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1crCfzaERV/",
    "creator": "eddieliugd",
    "engine": "Three.js · Single-File HTML",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra",
      "Three.js"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-12",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "baozixiaofeng-astra-1h-moba-bili",
    "title": "Building a Playable MOBA Prototype in Under 1 Hour With GPT-6.3 Astra",
    "summary": "184k-view Bilibili test showing GPT-6.3 Astra constructing a playable lanes-and-abilities MOBA prototype in under an hour.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1dnyAzhECG/",
    "creator": "BaoZiXiaoFeng",
    "engine": "Web · MOBA Prototype",
    "track": "3d",
    "tools": [
      "GPT-6.3 Astra"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-12-12",
    "reviewed": "2026-12-25"
  },
  {
    "id": "xiaofolanyang-7ai-cities-skylines-bili",
    "title": "7 AI Models Compete to Clone Cities: Skylines — Game Dev Arena",
    "summary": "156k-view head-to-head Bilibili benchmark testing seven frontier LLMs on building playable Cities: Skylines-style city builder demos.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1Ei1gztEPK/",
    "creator": "XiaoFoLanYang",
    "engine": "Web 3D · City Builder Benchmark",
    "track": "3d",
    "tools": [
      "Multi-Model Benchmark",
      "Three.js"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-11-29",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "aipixelarena-10ai-saltline-challenge-bili",
    "title": "10 AI Models Given 2 Offline Hours Each to Replicate the Saltline Prompt",
    "summary": "176k-view Bilibili experiment giving ten frontier models the exact Saltline prompt inside offline 2-hour single-HTML sandboxes and comparing all ten playable shooters.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1EGWq6AE5Y/",
    "creator": "AI Pixel Arena",
    "engine": "Single-File HTML · 3D Shooter",
    "track": "3d",
    "tools": [
      "Multi-Model Benchmark",
      "Claude",
      "GPT",
      "Gemini"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-11-13",
    "reviewed": "2026-12-25",
    "relatedExampleId": "open3d-saltline-fable-5-2"
  },
  {
    "id": "oulemeda-meme-ai-game-toy-bili",
    "title": "Viral Bilibili AI Creation Open Playable Browser Game",
    "summary": "2.23M-view Bilibili AI Creation Open entry turning viral classroom comedy into an instantly playable browser game on Bilibili Toy.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV15Rxe69EQk/",
    "creator": "OuLeMeDa",
    "engine": "Web · Bilibili Toy",
    "track": "2d",
    "tools": [
      "AI Coding Agent"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-10-30",
    "reviewed": "2026-12-25"
  },
  {
    "id": "snowsalt-ai-gamedev-basics-bili",
    "title": "Complete Foundations Course: Making Games With AI in One Sitting",
    "summary": "100k-view Bilibili tutorial condensing core AI-assisted game production skills from concept and tooling setup to playable loops.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1jBJR6eExm/",
    "creator": "SnowSalt",
    "engine": "Indie Engine · Tutorial",
    "track": "2d",
    "tools": [
      "AI Coding Agent",
      "AI Art"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-10-19",
    "reviewed": "2026-12-25"
  },
  {
    "id": "sacbeflame-little-prince-opus55-bili",
    "title": "The Little Prince — 16-Day 3D Narrative Game Built With Opus 5.5",
    "summary": "171k-view Bilibili showcase by Sac_beflame turning every planet from The Little Prince into an explorable 3D story game over 16 days with Claude Opus 5.5.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1vQpi6XE2z/",
    "creator": "Sac_beflame",
    "engine": "Three.js · 3D Narrative",
    "track": "3d",
    "tools": [
      "Claude Opus 5.5",
      "Three.js"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-10-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "xiaoliangzi-claude-20day-game-bili",
    "title": "20-Day Solo Indie Game Showcase Built With Claude",
    "summary": "111k-view Bilibili devlog showcasing the playable polish achieved across twenty days of iterative indie development with Claude.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1RiWw6fEZE/",
    "creator": "XiaoLiangZi owo",
    "engine": "Indie Engine · Devlog",
    "track": "2d",
    "tools": [
      "Claude"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-10-13",
    "reviewed": "2026-12-25"
  },
  {
    "id": "heziji-uebox-12ai-unreal-ladder-bili",
    "title": "Unreal Engine AI Ladder: 12 LLMs Driving UE5 Editor via Open-Source UEBox",
    "summary": "220k-view Bilibili benchmark pitting twelve frontier LLMs inside Unreal Engine 5.0–5.8 using the open-source UEBox editor agent on the same game task.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1pBHE61EnN/",
    "creator": "HeZiJi",
    "engine": "Unreal Engine 5 · UEBox Agent",
    "track": "3d",
    "tools": [
      "UEBox",
      "Unreal Engine",
      "Multi-Model Benchmark"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-10-04",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "unreal-engine"
    ]
  },
  {
    "id": "voidmatrix-11ai-33games-benchmark-bili",
    "title": "11 AI Models Build 33 Games — Comprehensive Bilibili Benchmark",
    "summary": "530k-view benchmark by Voidmatrix testing eleven major AI models across 33 playable game generation tasks to compare gameplay stability and coding depth.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1Riak68ECd/",
    "creator": "Voidmatrix",
    "engine": "Multi-Genre · 33-Game Suite",
    "track": "2d",
    "tools": [
      "Multi-Model Benchmark"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-10-02",
    "reviewed": "2026-12-25"
  },
  {
    "id": "hashu-ai-battlefield-toy-bili",
    "title": "AI-Built Multiplayer Battlefield-Style Browser Game on Bilibili Toy",
    "summary": "327k-view showcase of an AI-developed browser Battlefield-inspired shooter running live on Bilibili Toy with multiplayer lobbies.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1hRaW6vE7G/",
    "creator": "HaShu Frontline",
    "engine": "Web · Multiplayer Shooter",
    "track": "3d",
    "tools": [
      "AI Coding Agent"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-09-29",
    "reviewed": "2026-12-25"
  },
  {
    "id": "laoliu-steam-nextfest-solo-ai-bili",
    "title": "Solo AI-Assisted Game Outperforming 80% of Steam Next Fest Peers",
    "summary": "127k-view indie postmortem sharing Steam Next Fest wishlist metrics, playtest retention, and solo AI production takeaways.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1Hvu46iEVL/",
    "creator": "LaoLiu AI GameDev",
    "engine": "Steam Indie · Postmortem",
    "track": "2d",
    "tools": [
      "AI Coding Agent",
      "AI Art"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-08-07",
    "reviewed": "2026-12-25"
  },
  {
    "id": "diankao-world-gate-ai-bili",
    "title": "Gate of Worlds — AI-Native World-Creation Game (2.33M Views)",
    "summary": "2.33M-view Bilibili AI Creation Open phenomenon showcasing an AI-native sandbox where every player can generate, explore, and share custom interactive worlds.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1MLuw6VEt9/",
    "creator": "DianKaoHuangDaiYu",
    "engine": "AI-Native World Sandbox",
    "track": "world",
    "tools": [
      "LLM World Engine"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-08-04",
    "reviewed": "2026-12-25"
  },
  {
    "id": "nenly-vibecoding-steam-survivor-bili",
    "title": "From Zero Coding to Shipping a Vibe-Coded Survivor Game on Steam",
    "summary": "107k-view Bilibili AI Creation Open story documenting a non-programmer shipping the wuxia survivor game QunXiaZhuan: Survivor onto Steam in three months via vibe coding.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1MPMd64EiD/",
    "creator": "Nenly",
    "engine": "Steam · Wuxia Survivor",
    "track": "2d",
    "tools": [
      "Vibe Coding",
      "AI Coding Agent"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-08-03",
    "reviewed": "2026-12-25"
  },
  {
    "id": "erer-hd2d-15day-ai-game-bili",
    "title": "Building an HD-2D Game Demo in 15 Days With Zero Manual Coding",
    "summary": "99k-view Bilibili showcase of an Octopath-style HD-2D prototype whose art, UI, VFX, audio, and gameplay logic were built in two weeks using AI workflows.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1NAjN6eEhk/",
    "creator": "ErErDeShiTou",
    "engine": "HD-2D · Full AI Pipeline",
    "track": "2d",
    "tools": [
      "AI Coding Agent",
      "AI Art",
      "AI Audio"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-06-15",
    "reviewed": "2026-12-25"
  },
  {
    "id": "qinwuxie-ai-agent-rhythm-game-bili",
    "title": "Testing AI Agents on a Cross-Platform Rhythm Game (Rhythm Bone)",
    "summary": "316k-view Bilibili review by QinWuXie exploring the reality of agent-driven indie development alongside a playable cross-platform rhythm game demo.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1ebEb6DEV7/",
    "creator": "QinWuXie OvO",
    "engine": "Cross-Platform · Rhythm Game",
    "track": "2d",
    "tools": [
      "AI Coding Agent"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-06-07",
    "reviewed": "2026-12-25"
  },
  {
    "id": "yeshen-24h-glm51-slay-spire-bili",
    "title": "24-Hour Extreme Challenge: Cloning Slay the Spire With GLM-5.1 (320M Tokens)",
    "summary": "228k-view marathon devlog consuming 320 million tokens over 24 hours with Zhipu GLM-5.1 to build a full deck-building roguelike inspired by Slay the Spire.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV123DEBsEqw/",
    "creator": "YeShen",
    "engine": "Deckbuilder Roguelike",
    "track": "2d",
    "tools": [
      "GLM-5.1",
      "AI Coding Agent"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-04-08",
    "reviewed": "2026-12-25"
  },
  {
    "id": "ganzao-rika-ai-pixel-animation-bili",
    "title": "Production-Ready AI Pixel-Art Sprite Animation Workflow (Rika AI)",
    "summary": "137k-view tutorial demonstrating clean pixel-perfect 64x64 to 256x256 character sprite animations for indie 2D games without diffusion blur.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1ieZ8B9EvS/",
    "creator": "GanZaoXiaoLianDao",
    "engine": "2D Pixel Art · Animation Pipeline",
    "track": "2d",
    "tools": [
      "Rika AI",
      "Pixel Art Pipeline"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-02-19",
    "reviewed": "2026-12-25"
  },
  {
    "id": "wangyuchen-1h-ai-clone-game-bili",
    "title": "1-Hour Challenge: Can AI Successfully Clone a Playable Game?",
    "summary": "175k-view timed Bilibili challenge testing whether an AI coding assistant can faithfully recreate a playable game loop in sixty minutes.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1e86jBME8b/",
    "creator": "WangYuChen",
    "engine": "Web · 1-Hour Challenge",
    "track": "2d",
    "tools": [
      "AI Coding Agent"
    ],
    "mediaFormat": "video",
    "publishedAt": "2026-01-28",
    "reviewed": "2026-12-25"
  },
  {
    "id": "gamedev-gpt51-vs-gemini3-pvz-bili",
    "title": "ChatGPT 5.1 vs Gemini 3 Pro — Building Plants vs. Zombies From Scratch",
    "summary": "244k-view side-by-side coding duel comparing ChatGPT 5.1 against Gemini 3 Pro building a playable Plants vs. Zombies clone from zero.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1PpqfBAEw9/",
    "creator": "GameDev Channel",
    "engine": "2D Tower Defense · Duel",
    "track": "2d",
    "tools": [
      "ChatGPT 5.1",
      "Gemini 3 Pro"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-12-20",
    "reviewed": "2026-12-25"
  },
  {
    "id": "yezi-mirage-realtime-ai-gta-bili",
    "title": "Hands-On With Mirage: Real-Time AI World-Model UGC Game Engine",
    "summary": "488k-view Bilibili hands-on test of Dynamics Lab's Mirage real-time interactive world model generating GTA-style open-street driving live.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1RK3XzEE4h/",
    "creator": "YeZiDaiShuaiBi",
    "engine": "World Model · Mirage Engine",
    "track": "world",
    "tools": [
      "Dynamics Lab Mirage"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-07-05",
    "reviewed": "2026-12-25"
  },
  {
    "id": "aitechreview-world-engine-3d-bili",
    "title": "Real-Time AI World Engine Generating Interactive 3D Game Worlds",
    "summary": "212k-view Chinese deep dive demonstrating next-generation real-time generative world engines synthesizing playable 3D environments on the fly.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1fr3uzvEtD/",
    "creator": "AI Tech Review",
    "engine": "World Model · Real-Time 3D",
    "track": "world",
    "tools": [
      "Generative World Engine"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-07-03",
    "reviewed": "2026-12-25"
  },
  {
    "id": "fange-deepseek-fighting-game-bili",
    "title": "Building a Playable Fighting Game With DeepSeek in 2.5 Days",
    "summary": "227k-view devlog by AI Lab FanGe sharing the prompt and architecture workflow used to build a playable 2D fighting game with DeepSeek.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1zCAKeUEhk/",
    "creator": "AI Lab FanGe",
    "engine": "Web · 2D Fighting Game",
    "track": "2d",
    "tools": [
      "DeepSeek"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-02-15",
    "reviewed": "2026-12-25"
  },
  {
    "id": "fange-deepseek-racing-game-bili",
    "title": "Building a Racing Game With DeepSeek in 1.5 Days (Workflow Breakdown)",
    "summary": "723k-view hit devlog detailing the 36-hour AI-assisted process of building a playable racing game with DeepSeek, complete with shared source code.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1rUNVeLE6h/",
    "creator": "AI Lab FanGe",
    "engine": "Web · Arcade Racing",
    "track": "2d",
    "tools": [
      "DeepSeek"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-02-08",
    "reviewed": "2026-12-25"
  },
  {
    "id": "caoxiaocao-deepseek-roguelike-shmup-bili",
    "title": "DeepSeek-Built Roguelike Shoot-'Em-Up Browser Mini-Game",
    "summary": "173k-view early DeepSeek coding showcase presenting a playable roguelike aircraft shooter with upgrade waves.",
    "platform": "bilibili",
    "postUrl": "https://www.bilibili.com/video/BV1cCFYeXExk/",
    "creator": "CaoXiaoCao",
    "engine": "Web · Roguelike Shmup",
    "track": "2d",
    "tools": [
      "DeepSeek"
    ],
    "mediaFormat": "video",
    "publishedAt": "2025-02-01",
    "reviewed": "2026-12-25"
  },
  {
    "id": "claudegamedev-cat-demo-before-after-reddit",
    "title": "Before & After: Iterating on a Cat Platformer Demo With Claude Code",
    "summary": "r/ClaudeGameDev visual before/after postmortem showing how community playtest critique guided rapid Claude-assisted polish on an indie cat game demo.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/ClaudeGameDev/comments/1yrs712/you_told_me_what_was_wrong_with_my_cat_games_demo/",
    "creator": "u/Zealousideal_Ice_583 · r/ClaudeGameDev",
    "creatorUrl": "https://www.reddit.com/r/ClaudeGameDev/",
    "engine": "Godot · Indie Demo",
    "track": "2d",
    "tools": [
      "Claude Code",
      "Godot"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-17",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "godot-engine"
    ]
  },
  {
    "id": "vibecoding-unity-blender-mcp-6days-reddit",
    "title": "Connecting Claude to Unity & Blender via MCP: 6 Days, 527 Prompts",
    "summary": "r/vibecoding deep dive detailing six days and 527 prompts wiring Claude directly into both Unity and Blender over MCP without writing code by hand.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/vibecoding/comments/1yp6s32/how_i_connected_claude_to_unity_and_blender_via/",
    "creator": "u/Xrenomonster · r/vibecoding",
    "creatorUrl": "https://www.reddit.com/r/vibecoding/",
    "engine": "Unity · Blender · MCP",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Unity MCP",
      "Blender MCP"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-12-15",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "unity-engine",
      "unity-mcp",
      "blender",
      "mcp-for-blender"
    ]
  },
  {
    "id": "claudegamedev-14mo-godot-roguelite-reddit",
    "title": "14 Months Building a 3D Space Roguelite in Godot With Claude Code",
    "summary": "Long-horizon before/after showcase on r/ClaudeGameDev tracking fourteen months of building a 3D Godot space roguelite with agent-assisted architecture.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/ClaudeGameDev/comments/1youvrh/how_it_started_vs_how_its_going_14_months/",
    "creator": "u/Ill_Contest_8291 · r/ClaudeGameDev",
    "creatorUrl": "https://www.reddit.com/r/ClaudeGameDev/",
    "engine": "Godot · 3D Roguelite",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Godot"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-14",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "godot-engine"
    ]
  },
  {
    "id": "aigamedev-godot-beatemup-rpg-demo-reddit",
    "title": "Free Playable Beat 'Em Up RPG Demo Made With Godot & Claude Code",
    "summary": "Indie creator releases a free playable beat 'em up RPG demo built in Godot with Claude Code, detailing combat state machines and level pacing.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/aigamedev/comments/1yo4jcz/finally_released_the_free_demo_of_my_beat_em_up/",
    "creator": "u/Final_Huckleberry408 · r/aigamedev",
    "creatorUrl": "https://www.reddit.com/r/aigamedev/",
    "engine": "Godot · Beat 'Em Up RPG",
    "track": "2d",
    "tools": [
      "Claude Code",
      "Godot"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-13",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "godot-engine"
    ]
  },
  {
    "id": "claudegamedev-godot-1100-tests-reddit",
    "title": "Managing a Turn-Based Space Game in Godot With 1,100 Automated Tests",
    "summary": "Engineering-grade r/ClaudeGameDev writeup detailing a real ticket workflow and ~1,100 automated tests keeping a Claude Code Godot 3.6 strategy game maintainable.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/ClaudeGameDev/comments/1yj7x7n/how_i_manage_the_development_of_my_turnbased/",
    "creator": "u/reodan78 · r/ClaudeGameDev",
    "creatorUrl": "https://www.reddit.com/r/ClaudeGameDev/",
    "engine": "Godot 3.6 · Turn-Based Strategy",
    "track": "2d",
    "tools": [
      "Claude Code",
      "Godot",
      "Automated Testing"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-12-09",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "godot-engine"
    ]
  },
  {
    "id": "claudegamedev-unity-2d-roguelike-reddit",
    "title": "Building a 2D Roguelike in Unity Using Claude Code",
    "summary": "Work-in-progress r/ClaudeGameDev showcase of a 2D Unity roguelike covering sprite animation pipelines, combat loops, and state management.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/ClaudeGameDev/comments/1yi2wqd/im_making_a_2d_roguelike_in_unity_using_claude/",
    "creator": "u/Excellent_Sorbet_731 · r/ClaudeGameDev",
    "creatorUrl": "https://www.reddit.com/r/ClaudeGameDev/",
    "engine": "Unity · 2D Roguelike",
    "track": "2d",
    "tools": [
      "Claude Code",
      "Unity"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-12-08",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "unity-engine"
    ]
  },
  {
    "id": "mcp-pixel-native-spritesheet-reddit",
    "title": "Open-Source Pixel-Native MCP Server for 1:1 Godot, Unity & Phaser Sprites",
    "summary": "r/mcp launch post introducing an MIT-licensed MCP server letting Claude Code and Cursor generate crisp 1:1 pixel spritesheets without diffusion blur.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/mcp/comments/1y5j2zv/i_built_a_pixelnative_mcp_server_hosted_mit_stdio/",
    "creator": "u/Gabfine · r/mcp",
    "creatorUrl": "https://www.reddit.com/r/mcp/",
    "engine": "Godot · Unity · Phaser · MCP",
    "track": "2d",
    "tools": [
      "Claude Code",
      "Cursor",
      "Pixel MCP"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-12-03",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "cursor",
      "godot-engine",
      "unity-engine",
      "phaser"
    ]
  },
  {
    "id": "claudecode-4900-commits-unity-reddit",
    "title": "4,900 Commits Into a Unity Game With Claude Code: Repo Memory Lessons",
    "summary": "Viral r/ClaudeCode postmortem arguing that structured repo conventions and persistent architecture docs matter far more than clever single prompts at 4,900 commits.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/ClaudeCode/comments/1y09sbd/4900_commits_into_a_unity_game_with_claude_code/",
    "creator": "u/godstodustgame · r/ClaudeCode",
    "creatorUrl": "https://www.reddit.com/r/ClaudeCode/",
    "engine": "Unity · Production Workflow",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Unity"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-11-30",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "unity-engine"
    ]
  },
  {
    "id": "claudeai-12-webgpu-worlds-reddit",
    "title": "12 Explorable WebGPU Worlds Built With Claude Code (Raw Shaders, No Engine)",
    "summary": "r/ClaudeAI showcase of twelve browser-explorable WebGPU worlds featuring custom raw shaders and procedural music written without a game engine.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/ClaudeAI/comments/1xz18zq/i_built_12_explorable_webgpu_worlds_with_claude/",
    "creator": "u/aladix02 · r/ClaudeAI",
    "creatorUrl": "https://www.reddit.com/r/ClaudeAI/",
    "engine": "Raw WebGPU · Procedural Audio",
    "track": "world",
    "tools": [
      "Claude Code",
      "WebGPU"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-29",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "aigamedev-claude-threejs-rally-reddit",
    "title": "Building a 3D Rally Game With Claude & Three.js — Engine Transition Notes",
    "summary": "r/aigamedev showcase of a playable Three.js rally racing game built with Claude, sparking practical discussion on when to stay web-native vs. port to Godot or Unity.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/aigamedev/comments/1xr6l5y/i_built_a_rally_game_with_claude_and_threejs_now/",
    "creator": "u/Conscious-Desk6823 · r/aigamedev",
    "creatorUrl": "https://www.reddit.com/r/aigamedev/",
    "engine": "Three.js · Rally Racer",
    "track": "3d",
    "tools": [
      "Claude",
      "Three.js"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-24",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "aigamedev-itch-remaster-claude-suno-reddit",
    "title": "Remastering a Claude-Coded Browser Game for itch.io With GPT Art & Suno",
    "summary": "Solo creator postmortem on r/aigamedev detailing how they remastered a Claude-coded browser game for itch.io using GPT sprites and Suno music.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/aigamedev/comments/1xij4a0/remastered_my_claudecoded_browser_game_for_itch/",
    "creator": "u/yukajii · r/aigamedev",
    "creatorUrl": "https://www.reddit.com/r/aigamedev/",
    "engine": "HTML5 · itch.io",
    "track": "2d",
    "tools": [
      "Claude Code",
      "GPT Image",
      "Suno"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-11-20",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "claudegamedev-liveloop-threejs-playtest-reddit",
    "title": "LiveLoop — Letting Claude See, Playtest & Live-Patch a Running Three.js Game",
    "summary": "r/ClaudeGameDev engineering showcase of LiveLoop, a harness enabling Claude Code to view a live Three.js viewport, send synthetic inputs, and hot-patch without reloads.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/ClaudeGameDev/comments/1x5697t/i_built_liveloop_with_claude_code_claude_can_see/",
    "creator": "u/Beneficial-Cow-7408 · r/ClaudeGameDev",
    "creatorUrl": "https://www.reddit.com/r/ClaudeGameDev/",
    "engine": "Three.js · Live Playtest Loop",
    "track": "3d",
    "tools": [
      "Claude Code",
      "Three.js",
      "Automated Playtesting"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-11-16",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code",
      "threejs"
    ]
  },
  {
    "id": "accelerate-worldlabs-atlas-reddit",
    "title": "World Labs Reveals Atlas — Multimodal 3D World Reconstruction Model",
    "summary": "Community discussion and demo breakdown of World Labs' Atlas world model generating camera-controlled frames and reconstructing persistent 3D environments.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/accelerate/comments/1w4iwk8/world_labs_has_just_revealed_atlas_a_multimodal/",
    "creator": "u/procgen · r/accelerate",
    "creatorUrl": "https://www.reddit.com/r/accelerate/",
    "engine": "World Model · Spatial 3D",
    "track": "world",
    "tools": [
      "World Labs Atlas"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-11-05",
    "reviewed": "2026-12-25"
  },
  {
    "id": "aigamedev-gamejam-2nd-claude-code-reddit",
    "title": "Game Jam 2nd-Place Winner Built With Claude Code Heading to Official Demo",
    "summary": "Creator progress update on r/aigamedev taking a Claude Code game jam runner-up toward a full public demo release.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/aigamedev/comments/1up3mhl/nearing_the_official_demo_of_my_game_that_won_2nd/",
    "creator": "u/ArchiusDev · r/aigamedev",
    "creatorUrl": "https://www.reddit.com/r/aigamedev/",
    "engine": "Indie Engine · Game Jam",
    "track": "2d",
    "tools": [
      "Claude Code"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2026-10-20",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "claude-code"
    ]
  },
  {
    "id": "vibecoding-veteran-first-ai-game-reddit",
    "title": "Veteran Game Dev Ships First Game Built Almost Entirely With AI",
    "summary": "Experienced developer on r/vibecoding shares candid production takeaways after shipping their first full game built almost entirely through AI coding agents.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/vibecoding/comments/1t0wh34/ive_been_making_games_for_years_this_is_the_first/",
    "creator": "u/KiddoDev · r/vibecoding",
    "creatorUrl": "https://www.reddit.com/r/vibecoding/",
    "engine": "Indie Game · Full Build",
    "track": "2d",
    "tools": [
      "AI Coding Agent"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-09-28",
    "reviewed": "2026-12-25"
  },
  {
    "id": "godot-ai-playtest-mcp-server-reddit",
    "title": "Open-Source Godot MCP Server That Lets AI Assistants Play Your Game",
    "summary": "r/godot developer shares an MCP server giving AI assistants runtime control to launch, inspect, and actually playtest Godot games rather than only editing files.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/godot/comments/1rh7tkd/i_built_an_mcp_server_that_lets_ai_assistants/",
    "creator": "u/EEroden · r/godot",
    "creatorUrl": "https://www.reddit.com/r/godot/",
    "engine": "Godot · Runtime MCP",
    "track": "2d",
    "tools": [
      "Godot",
      "Godot MCP",
      "Claude Code"
    ],
    "mediaFormat": "thread",
    "publishedAt": "2026-08-18",
    "reviewed": "2026-12-25",
    "resourceIds": [
      "godot-engine",
      "godot-mcp",
      "claude-code"
    ]
  },
  {
    "id": "stablediffusion-decart-oasis-launch-reddit",
    "title": "Oasis — The First Playable Real-Time Open-World AI Model",
    "summary": "Viral Reddit launch thread celebrating Decart & Etched's Oasis, the first real-time keyboard-playable Minecraft-inspired diffusion world model in the browser.",
    "platform": "reddit",
    "postUrl": "https://www.reddit.com/r/StableDiffusion/comments/1ghcdfj/oasis_the_first_playable_realtime_openworld_ai/",
    "creator": "u/Targed1 · r/StableDiffusion",
    "creatorUrl": "https://www.reddit.com/r/StableDiffusion/",
    "engine": "World Model · Real-Time Diffusion",
    "track": "world",
    "tools": [
      "Decart Oasis"
    ],
    "mediaFormat": "clip",
    "publishedAt": "2024-11-01",
    "reviewed": "2026-12-25"
  },
];
