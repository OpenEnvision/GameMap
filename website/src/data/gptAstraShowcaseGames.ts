import type { LearningPath } from "./learningTypes";

// Curated open-source GPT-6.3 Astra and GPT-6 Astra games verified with live playable builds or downloadable releases.
export const gptAstraShowcaseGames: LearningPath[] = [
  {
    "id": "tailfin-flight-sim",
    "title": "Tailfin",
    "description": "Fly anywhere on Earth in an open-source Three.js and WebGPU browser flight simulator featuring procedural terrain, volumetric clouds, aerodynamic controls, and an aerial photo mode.",
    "engine": "Three.js · WebGPU · TypeScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Creator @gofelixpy shared Tailfin in a GPT-6.3 Astra showcase thread on X, and the repository documents Codex branches and coding-agent workflows alongside an MIT-licensed TypeScript codebase (checked 2026-12-23).",
    "steps": [
      "Launch the live WebGPU flight build in a desktop browser and pick a scenic location such as the Swiss Alps or Lofoten Islands.",
      "Test throttle, pitch, roll, and aerial camera framing while flying through volumetric cloud layers.",
      "Inspect the MIT-licensed TypeScript source repository to see how terrain streaming, flight physics, and WebGPU shaders are organized."
    ],
    "tutorial": {
      "label": "Read creator X showcase post",
      "url": "https://x.com/gofelixpy/status/2132500262023799267",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play Tailfin",
      "url": "https://tailfin.felixpy.com",
      "kind": "playable",
      "note": "Live HTTPS browser flight simulator verified HTTP 200 on 2026-12-23. Requires a modern desktop browser with WebGPU/WebGL support."
    },
    "source": {
      "label": "Open the Tailfin source repository",
      "url": "https://github.com/felixpy/tailfin",
      "scope": "complete-project",
      "note": "Complete open-source MIT-licensed TypeScript/Three.js project with build scripts, atlas presets, and release history."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/gofelixpy/status/2132500262023799267",
      "note": "Creator @gofelixpy's X showcase post indexed under GPT-6.3 Astra, paired with the MIT GitHub repository referencing Codex workflows (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs",
      "codex"
    ]
  },
  {
    "id": "koenji-station-tokyo-platform",
    "title": "Kōenji Station (Tokyo Platform)",
    "description": "Walk in first- or third-person across Tokyo's Kōenji Station platform at golden-hour sunset in 2026, then jump a century ahead to explore the station reimagined in summer 2126.",
    "engine": "Three.js · TypeScript · WebGL",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator @norio published this Three.js Tokyo station exploration on X as a GPT-6.3 Astra showcase and released the complete MIT-licensed TypeScript source on GitHub (checked 2026-12-23).",
    "steps": [
      "Open the GitHub Pages build and walk the 2026 sunset platform with WASD and mouse look.",
      "Press T to toggle between 2026 and 2126 and compare the lighting, signage, and architectural changes.",
      "Browse the MIT TypeScript source repository to examine how station props, lighting, and VRM avatar switching work."
    ],
    "tutorial": {
      "label": "Read creator X showcase post",
      "url": "https://x.com/norio/status/2131837319884013804",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Explore Kōenji Station",
      "url": "https://norio.github.io/tokyo-platform/",
      "kind": "playable",
      "note": "Live GitHub Pages browser build verified HTTP 200 on 2026-12-23. Supports 2026 and 2126 eras, FPS/TPS view, and custom VRM avatars."
    },
    "source": {
      "label": "Open the tokyo-platform repository",
      "url": "https://github.com/norio/tokyo-platform",
      "scope": "complete-project",
      "note": "Complete MIT-licensed TypeScript and Three.js source repository with GitHub Pages deployment."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/norio/status/2131837319884013804",
      "note": "Creator @norio's X showcase post indexed under GPT-6.3 Astra with a link to the public MIT GitHub repository (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "cdmx-eagle-tenochtitlan",
    "title": "CDMX Eagle (Tenochtitlan 1519)",
    "description": "Soar as an eagle above an imagined 1519 Tenochtitlan in WebGPU, skimming sunlit canals, threading adobe alleys, kicking off walls with your talons, and rising past twin temple pyramids.",
    "engine": "WebGPU · JavaScript · procedural 3D",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator @eminimnim showcased this WebGPU Tenochtitlan eagle-flight game on X under GPT-6.3 Astra and open-sourced the full MIT-licensed project including source art and design prompts (checked 2026-12-23).",
    "steps": [
      "Launch the GitHub Pages build and glide down the main canal while testing wing flaps, dives, and wall talon launches.",
      "Try realistic flight mode (?flight=realistic) and climb above the central temples to inspect the lake basin skyline.",
      "Review the MIT repository's flight controller and design prompt files to study how the city geometry and controls were authored."
    ],
    "tutorial": {
      "label": "Read creator X showcase post",
      "url": "https://x.com/eminimnim/status/2132952592451829777",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play CDMX Eagle",
      "url": "https://nim442.github.io/cdmx-eagle/",
      "kind": "playable",
      "note": "Live GitHub Pages WebGPU game verified HTTP 200 on 2026-12-23. Also offers realistic flight and portable material query modes."
    },
    "source": {
      "label": "Open the cdmx-eagle repository",
      "url": "https://github.com/nim442/cdmx-eagle",
      "scope": "complete-project",
      "note": "Complete MIT-licensed JavaScript/WebGPU project with source art, flight physics, and design prompts."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/eminimnim/status/2132952592451829777",
      "note": "Creator @eminimnim's X showcase post indexed under GPT-6.3 Astra linking directly to the MIT repository (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "gensokyo-3d-skywalk",
    "title": "Gensokyo 3D",
    "description": "Explore a seamless procedural 3D Touhou Gensokyo spanning 33 connected regions and 2,863 enterable interiors—from Hakurei Shrine to the Scarlet Devil Mansion—with a native C++/D3D11 Windows skywalk build and 35 open Blender scenes.",
    "engine": "C++ · Direct3D 11 · Blender Python",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "The repository README states that after initial concept art established regional mood, GPT-6.3 Astra wrote all procedural modeling scripts, the C++/D3D11 real-time skywalk engine, and 76 camera shots, using Poly Haven textures/HDRIs (checked 2026-12-23).",
    "steps": [
      "Download the Windows skywalk release (Play-Gensokyo.exe) from GitHub Releases to fly freely across the 33 connected areas.",
      "Inspect the MIT-licensed C++/D3D11 viewer source and the 35 procedural Blender scene generators in the repository.",
      "Compare how GPT-6.3 Astra split procedural architecture scripts from the real-time native renderer."
    ],
    "tutorial": {
      "label": "Read the GPT-6.3 Astra production notes",
      "url": "https://github.com/Chaotic-Pendulum/Gensokyo-3D#readme",
      "kind": "build-log"
    },
    "demo": {
      "label": "Download Gensokyo 3D Skywalk (Windows)",
      "url": "https://github.com/Chaotic-Pendulum/Gensokyo-3D/releases/tag/skywalk-v1.1.6",
      "kind": "download",
      "note": "GitHub Release containing Play-Gensokyo.exe verified HTTP 200 on 2026-12-23. Windows D3D11 executable; fan derivative project under Touhou Project guidelines."
    },
    "source": {
      "label": "Open the Gensokyo-3D repository",
      "url": "https://github.com/Chaotic-Pendulum/Gensokyo-3D",
      "scope": "complete-project",
      "note": "Complete MIT-licensed repository containing the C++/D3D11 real-time explorer source, procedural generation scripts, and 35 Blender scene pipelines."
    },
    "evidence": {
      "label": "Read the repository GPT-6.3 Astra disclosure",
      "url": "https://github.com/Chaotic-Pendulum/Gensokyo-3D#readme",
      "note": "README explicitly credits GPT-6.3 Astra with writing the procedural modeling scripts, C++/D3D11 skywalk engine, and camera choreography (checked 2026-12-23)."
    },
    "resourceIds": [
      "blender"
    ]
  },
  {
    "id": "tokyo-subway-simulator-13",
    "title": "Tokyo Subway Simulator",
    "description": "Ride as a passenger or step into the driver's cab across all 13 Tokyo subway lines in Three.js, featuring geographic track geometry, timetable traffic, point-and-call HUD instruments, and synthesized Web Audio.",
    "engine": "Three.js · TypeScript · Web Audio",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "The repository README explicitly states this unofficial simulator was built with Codex, TypeScript, Three.js, and Web Audio, and GPT-6.3 Astra directories index it as a flagship Codex/Astra 6.3 release (checked 2026-12-23).",
    "steps": [
      "Open the live web build and choose either passenger ride mode or driver cab mode on one of the 13 Tokyo lines.",
      "Use throttle and brake controls to hold station schedules, try Rapid services, and test 1x/2x/4x timetable acceleration.",
      "Explore the MIT-licensed TypeScript source to inspect track spline generation, cab instrumentation, and station signage."
    ],
    "tutorial": {
      "label": "Read the project README and route guide",
      "url": "https://github.com/oneplus7profan-jpg/tokyo-subway-simulator#readme",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play Tokyo Subway Simulator",
      "url": "https://tokyo-subway-sim-13r.virtualreality602693.chatgpt.site/",
      "kind": "playable",
      "note": "Live HTTPS browser build verified HTTP 200 on 2026-12-23. Supports English and Japanese interfaces with direct line/service URL parameters."
    },
    "source": {
      "label": "Open the tokyo-subway-simulator repository",
      "url": "https://github.com/oneplus7profan-jpg/tokyo-subway-simulator",
      "scope": "complete-project",
      "note": "Complete MIT-licensed TypeScript/Three.js simulator with track data, cab visuals, and bilingual documentation."
    },
    "evidence": {
      "label": "Read the Codex attribution in README",
      "url": "https://github.com/oneplus7profan-jpg/tokyo-subway-simulator#readme",
      "note": "README credits Codex, TypeScript, Three.js, and Web Audio; indexed in awesome-6.3astra as a GPT-6.3 Astra build (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs",
      "codex"
    ]
  },
  {
    "id": "salmon-run-webgpu",
    "title": "Salmon Run",
    "description": "Play as a gleaming salmon fillet swimming upstream through a WebGPU forest river, diving under fallen logs, leaping out of sparkling currents, and navigating rapids with dynamic quality scaling.",
    "engine": "WebGPU · Three.js · JavaScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator @petergostev's README states Salmon Run was made by GPT-6.3 Astra in Codex and links DEVELOPMENT.md breaking down the exact token and API cost (~$193 at API rates across the game build; checked 2026-12-23).",
    "steps": [
      "Open the browser build and swim upstream, timing jumps above fallen trunks and dives under surface obstacles.",
      "Press G to compare Smooth and Full rendering quality presets and inspect the split underwater/above-water shader.",
      "Read DEVELOPMENT.md in the MIT repository for a transparent log of GPT-6.3 Astra Codex build iterations and costs."
    ],
    "tutorial": {
      "label": "Read the GPT-6.3 Astra development & cost log",
      "url": "https://github.com/petergpt/salmon-run/blob/main/DEVELOPMENT.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Salmon Run",
      "url": "https://salmon.petergostev.chatgpt.site/",
      "kind": "playable",
      "note": "Live browser build verified HTTP 200 on 2026-12-23. Includes auto-adjusting quality presets and a companion 30-second real-time film."
    },
    "source": {
      "label": "Open the salmon-run repository",
      "url": "https://github.com/petergpt/salmon-run",
      "scope": "complete-project",
      "note": "Complete MIT-licensed JavaScript/WebGPU game repository including DEVELOPMENT.md cost breakdown."
    },
    "evidence": {
      "label": "Inspect README & creator X post",
      "url": "https://x.com/petergostev/status/2133740637417591225",
      "note": "README explicitly states 'Made by GPT-6.3 Astra in Codex' with DEVELOPMENT.md cost log, echoed in @petergostev's X launch post (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs",
      "codex"
    ]
  },
  {
    "id": "mossmere-astra",
    "title": "Mossmere",
    "description": "Wander a living miniature fantasy city suspended on the wind, complete with sky whales carrying terraced villages, a glowing twilight harbor, a bustling inn, and gentle exploration sagas.",
    "engine": "Three.js · WebGL · JavaScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator Ethan Mollick (@emollick) shared Mossmere on X as a GPT-6.3 Astra interactive world showcase and released the complete MIT-licensed JavaScript codebase on GitHub (checked 2026-12-23).",
    "steps": [
      "Open the GitHub Pages build and orbit or roam across Mossmere's wind-swept miniature skyline.",
      "Jump directly into curated scenes such as the sky-whale flight (?saga=clouds) or twilight overlook (?scene=twilight).",
      "Inspect the MIT repository to study how procedural miniature dioramas, animations, and scene bookmarks are structured."
    ],
    "tutorial": {
      "label": "Read creator X showcase post",
      "url": "https://x.com/emollick/status/2131471744556802165",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play Mossmere",
      "url": "https://emollick.github.io/mossmere/",
      "kind": "playable",
      "note": "Live GitHub Pages build verified HTTP 200 on 2026-12-23. Supports direct scene links for clouds, choir hall, and twilight."
    },
    "source": {
      "label": "Open the mossmere repository",
      "url": "https://github.com/emollick/mossmere",
      "scope": "complete-project",
      "note": "Complete MIT-licensed JavaScript/Three.js world source with GitHub Pages deployment and release snapshots."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/emollick/status/2131471744556802165",
      "note": "Creator @emollick's X showcase post attributed to GPT-6.3 Astra in awesome-gpt-6.3-astra, linked to the public MIT GitHub repo (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "storm-run-lighthouse",
    "title": "Storm Run",
    "description": "Helm the wooden fishing boat Mairi through towering storm swells, driving rain, and forked lightning toward a distant lighthouse harbor in a dramatic browser ocean survival voyage.",
    "engine": "Three.js · WebGL · JavaScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator @prasenx (StarKnightt) published Storm Run on X as a single-goal GPT-6.3 Astra build and shared the complete JavaScript browser source on GitHub (checked 2026-12-23).",
    "steps": [
      "Launch the GitHub Pages build and steer Mairi through breaking waves while keeping the lighthouse beacon in sight.",
      "Observe how the wave heightfield, rain streaks, lightning flashes, and hull pitch interact in real time.",
      "Inspect the GitHub repository's ocean shader and boat buoyancy physics modules."
    ],
    "tutorial": {
      "label": "Read creator X showcase post",
      "url": "https://x.com/prasenx/status/2131815679796052441",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play Storm Run",
      "url": "https://starknightt.github.io/storm-run/",
      "kind": "playable",
      "note": "Live GitHub Pages WebGL build verified HTTP 200 on 2026-12-23. Requires a WebGL-capable browser."
    },
    "source": {
      "label": "Open the storm-run repository",
      "url": "https://github.com/StarKnightt/storm-run",
      "scope": "complete-project",
      "note": "Complete public JavaScript/Three.js project with GitHub Pages build; no separate SPDX license file is included, so check author terms before reuse."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/prasenx/status/2131815679796052441",
      "note": "Creator @prasenx's X showcase post indexed in awesome-gpt-6.3-astra linking directly to StarKnightt/storm-run (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "barovia-astra-fpv",
    "title": "BaroviAstra",
    "description": "Pilot a first-person 3D drone or ride guided aerial routes over a gothic, mist-shrouded interpretation of Barovia and Castle Ravenloft in WebGL 2.",
    "engine": "Three.js · WebGL 2 · TypeScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator @theLazyLuigi shared BaroviAstra on X under GPT-6.3 Astra and published the full TypeScript/WebGL 2 flight-tour repository on GitHub (checked 2026-12-23).",
    "steps": [
      "Open the GitHub Pages build and switch between manual FPV drone piloting and guided scenic routes (such as ?route=13).",
      "Orbit the snow-covered spire silhouette of Castle Ravenloft and observe atmospheric fog layering.",
      "Inspect the TypeScript source repository to see how large terrain landmarks and spline flythrough paths are assembled."
    ],
    "tutorial": {
      "label": "Read creator X showcase post",
      "url": "https://x.com/theLazyLuigi/status/2131795643161252294",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Fly BaroviAstra",
      "url": "https://lazyluigi.github.io/BaroviAstra/",
      "kind": "playable",
      "note": "Live GitHub Pages WebGL 2 build verified HTTP 200 on 2026-12-23. Pure exploration flight simulator without combat or score gates."
    },
    "source": {
      "label": "Open the BaroviAstra repository",
      "url": "https://github.com/LazyLuigi/BaroviAstra",
      "scope": "complete-project",
      "note": "Complete public TypeScript/WebGL 2 repository; no explicit SPDX license file is present, so verify permissions before redistributing."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/theLazyLuigi/status/2131795643161252294",
      "note": "Creator @theLazyLuigi's X post indexed under GPT-6.3 Astra linking to LazyLuigi/BaroviAstra (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "breakwater-relay-fps",
    "title": "BREAKWATER",
    "description": "Battle hostile drones across a stormbound North Atlantic relay station in an open-source Godot single-player FPS playable both directly in the browser and via a native Windows release.",
    "engine": "Godot · GDScript · WebAssembly",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator @RezAIT00 shared BREAKWATER on X from a GPT-6.3 Astra prompt showcase ('MAKE AN FPS, EVERYTHING ULTRA REALISTIC') and published the full Godot project, web export, and Windows build on GitHub (checked 2026-12-23).",
    "steps": [
      "Launch the browser WebAssembly build (or download the Windows v1.0 release) and explore the rain-lashed offshore relay deck.",
      "Engage patrolling combat drones around cranes and radar dishes while testing weapon handling and cover.",
      "Open the GDScript project files on GitHub to study how the Godot 3D lighting, drone AI, and web export are configured."
    ],
    "tutorial": {
      "label": "Read creator X prompt showcase",
      "url": "https://x.com/RezAIT00/status/2131490871396663501",
      "kind": "prompt"
    },
    "demo": {
      "label": "Play BREAKWATER",
      "url": "https://rezait00.github.io/breakwater/",
      "kind": "playable",
      "note": "Live GitHub Pages Godot web build verified HTTP 200 on 2026-12-23. A Windows ZIP release (v1.0.0) is also published on GitHub."
    },
    "source": {
      "label": "Open the breakwater Godot repository",
      "url": "https://github.com/RezAIT00/breakwater",
      "scope": "complete-project",
      "note": "Complete public Godot/GDScript repository with web build and Windows release; check repository terms as no SPDX license file is included."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/RezAIT00/status/2131490871396663501",
      "note": "Creator @RezAIT00's X showcase post indexed in awesome-astra-prompts linking directly to RezAIT00/breakwater (checked 2026-12-23)."
    },
    "resourceIds": [
      "godot-engine"
    ]
  },
  {
    "id": "fruit-blade-pass",
    "title": "Fruit Blade 4.0",
    "description": "Sprint down a rainy Japanese mountain pass lined with red torii gates, listening for rustling leaves and slicing airborne fruit with a katana in first-person Three.js arcade action.",
    "engine": "Three.js · WebGL · JavaScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "The repository README explicitly states: 'I built this endless first-person arcade game with GPT-6.3 Astra and Three.js', published with complete browser source code (checked 2026-12-23).",
    "steps": [
      "Open the GitHub Pages build in English or Russian on desktop or mobile and slice incoming fruit with mouse or touch swipes.",
      "Chain combos through the torii gates, trigger slow-motion slices, and test free-roam mode along Route 217.",
      "Inspect the JavaScript source repository to examine katana swipe hit detection, slice meshes, and spatial audio cues."
    ],
    "tutorial": {
      "label": "Read creator README & gameplay guide",
      "url": "https://github.com/asv3nd3r/fruit-blade#readme",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play Fruit Blade 4.0",
      "url": "https://asv3nd3r.github.io/fruit-blade/",
      "kind": "playable",
      "note": "Live GitHub Pages build verified HTTP 200 on 2026-12-23. Supports desktop and mobile controls plus daily/all-time leaderboards."
    },
    "source": {
      "label": "Open the fruit-blade repository",
      "url": "https://github.com/asv3nd3r/fruit-blade",
      "scope": "complete-project",
      "note": "Complete public JavaScript/Three.js repository with GitHub Pages build; no SPDX license file is included, so check author permissions before reuse."
    },
    "evidence": {
      "label": "Read GPT-6.3 Astra disclosure in README",
      "url": "https://github.com/asv3nd3r/fruit-blade#readme",
      "note": "README directly attributes the build to GPT-6.3 Astra and Three.js (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "windart-interactive-collection",
    "title": "WindArt",
    "description": "Play through a curated arcade of 15 browser-based interactive art toys and cozy mini-games—from coastal sunset driving and ceramic pottery shaping to miniature island railways and shadow-sculpture puzzles.",
    "engine": "Three.js · Canvas · JavaScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "The GitHub repository description explicitly states that WindArt collects interactive web works generated by the creator with GPT-6.3-Astra, published alongside complete source code (checked 2026-12-23).",
    "steps": [
      "Open the WindArt hub on GitHub Pages and launch several contrasting pieces such as the coastal drive, shadow sculpture gallery, or pottery wheel.",
      "Switch the hub between Chinese and English or use the random launcher to explore all 15 interactive works.",
      "Inspect the repository directory to compare how each standalone browser toy structures rendering and touch/mouse input."
    ],
    "tutorial": {
      "label": "Read the WindArt guide and work previews",
      "url": "https://github.com/tingfeng347/windart#readme",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play WindArt",
      "url": "https://tingfeng347.github.io/windart/",
      "kind": "playable",
      "note": "Live GitHub Pages gallery of 15 playable browser interactive works verified HTTP 200 on 2026-12-23."
    },
    "source": {
      "label": "Open the windart repository",
      "url": "https://github.com/tingfeng347/windart",
      "scope": "complete-project",
      "note": "Complete public JavaScript/HTML repository for all 15 works; no explicit SPDX license file is included, so verify terms before reuse."
    },
    "evidence": {
      "label": "Inspect GitHub repository GPT-6.3-Astra description",
      "url": "https://github.com/tingfeng347/windart",
      "note": "Repository description states that WindArt collects interactive web works generated by the creator with GPT-6.3-Astra; indexed in awesome-gpt-6-3-astra (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "pelican-post-shinjuku",
    "title": "Pelican Post (Shinjuku Sky Mail)",
    "description": "Walk, bicycle, or take flight as a cheerful pelican postal courier exploring a nearly 3 × 3 km Three.js recreation of Tokyo's Shinjuku district—from JR Shinjuku South Exit to Kabukicho rooftops.",
    "engine": "Three.js · WebGL · JavaScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Repository metadata, slug (pelican-bike-astra63), and awesome-gpt-6-3-astra documentation report the Japanese Three.js build was generated with gpt-6.3-astra via the Responses API at max reasoning (checked 2026-12-23).",
    "steps": [
      "Start outside JR Shinjuku Station South Exit on GitHub Pages and pedal down Koshu-Kaido on the pelican's bicycle.",
      "Switch smoothly between walking, cycling, and flying modes to soar onto skyscrapers and explore Shinjuku landmarks.",
      "Inspect the JavaScript source repository to see how the ~8.4 km² city grid, minimap, and courier movement states work."
    ],
    "tutorial": {
      "label": "Read the Japanese README and landmark spots",
      "url": "https://github.com/kuurenu/pelican-bike-astra63#readme",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Play Pelican Post",
      "url": "https://kuurenu.github.io/pelican-bike-astra63/",
      "kind": "playable",
      "note": "Live GitHub Pages Three.js build verified HTTP 200 on 2026-12-23. Japanese interface with intuitive icon HUD for walk, bike, and fly modes."
    },
    "source": {
      "label": "Open the pelican-bike-astra63 repository",
      "url": "https://github.com/kuurenu/pelican-bike-astra63",
      "scope": "complete-project",
      "note": "Complete public JavaScript/Three.js repository; no SPDX license file is included, so check author permissions before reuse."
    },
    "evidence": {
      "label": "Check repository and awesome-gpt-6-3-astra record",
      "url": "https://github.com/kuurenu/pelican-bike-astra63",
      "note": "Repository slug and awesome-gpt-6-3-astra record attribute generation to gpt-6.3-astra via the Responses API (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "zipper-alps-village",
    "title": "The Zipper Alps",
    "description": "Pull down a giant golden zipper running up a knitted alpine mountain to split the wool slopes open and illuminate a glowing miniature Christmas village with Santa's sleigh flying across the aurora sky.",
    "engine": "Three.js · WebGL 2 · Blender · Web Audio",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "The repository README explicitly states: 'Built by Will Decker with GPT-6.3 Astra for Astra Worlds. Three.js renders the scene in WebGL 2, Blender generates the models, and Web Audio synthesizes the soundscape' (checked 2026-12-23).",
    "steps": [
      "Open the Vercel live build and drag the zipper pull downward to part the knitted mountain slopes.",
      "Orbit around the illuminated village cottages, Christmas tree, and glowing northern lights while listening to the synthesized audio.",
      "Inspect src/ and tools/ in the GitHub repository to see how the knitted displacement, zipper animation, and Blender asset generators were scripted."
    ],
    "tutorial": {
      "label": "Read the README and Blender build pipeline",
      "url": "https://github.com/will-decker/zipper-alps#readme",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play The Zipper Alps",
      "url": "https://zipper-alps.vercel.app/",
      "kind": "playable",
      "note": "Live Vercel WebGL 2 build verified HTTP 200 on 2026-12-23."
    },
    "source": {
      "label": "Open the zipper-alps repository",
      "url": "https://github.com/will-decker/zipper-alps",
      "scope": "complete-project",
      "note": "Complete public JavaScript/Three.js and Blender tooling repository; no SPDX license file is included, so confirm terms before reuse."
    },
    "evidence": {
      "label": "Read GPT-6.3 Astra credit in README",
      "url": "https://github.com/will-decker/zipper-alps#readme",
      "note": "README explicitly states 'Built by Will Decker with GPT-6.3 Astra for Astra Worlds' (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs",
      "blender"
    ]
  },
  {
    "id": "box-starlight-town",
    "title": "Box Starlight Town",
    "description": "Open a moonlit glass-domed diorama and deliver four letters before midnight across five charming miniature districts and twin halls in a Three.js 3D picture-book adventure.",
    "engine": "Three.js · HTML · Meshy 7.5",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "The GitHub repository description explicitly credits 'GPT-6.3 Astra × Meshy 7.5 × Three.js' for this playable 3D picture-book mail-delivery game (checked 2026-12-23).",
    "steps": [
      "Launch the GitHub Pages build and lift the glass bell jar to enter the starlit miniature town.",
      "Explore the five neighborhoods and twin halls to deliver all four letters before midnight.",
      "Inspect the repository's HTML/Three.js source to examine how the diorama lighting, camera transitions, and Meshy assets are integrated."
    ],
    "tutorial": {
      "label": "Read the Awesome Astra 3D case note",
      "url": "https://carpentry-liu.github.io/awesome-astra-3d/cases/starlight-town/",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play Box Starlight Town",
      "url": "https://ayi-ai.github.io/box-starlight-town/",
      "kind": "playable",
      "note": "Live GitHub Pages Chinese 3D browser game verified HTTP 200 on 2026-12-23."
    },
    "source": {
      "label": "Open the box-starlight-town repository",
      "url": "https://github.com/ayi-ai/box-starlight-town",
      "scope": "complete-project",
      "note": "Complete public HTML/Three.js repository; check author permissions before commercial reuse as no SPDX license file is included."
    },
    "evidence": {
      "label": "Inspect GitHub repository GPT-6.3 Astra description",
      "url": "https://github.com/ayi-ai/box-starlight-town",
      "note": "Repository description credits GPT-6.3 Astra × Meshy 7.5 × Three.js; featured in carpentry-liu/awesome-astra-3d (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "powder-line-snowboard",
    "title": "Powder Line",
    "description": "Carve down steep alpine powder slopes ahead of a roaring avalanche in a 668 KB zero-asset Three.js snowboard game where every mountain ridge, pine tree, snow plume, and sound effect is generated purely in code.",
    "engine": "Three.js · WebGL · Web Audio · JavaScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "The repository README explicitly documents that GPT-6.3 Astra (Codex) wrote the game in T3 Code using Playwright screenshot self-review, while Claude directed briefs, reviewed frames, and completed final mobile fixes (checked 2026-12-23).",
    "steps": [
      "Open the Vercel deployment and press Space to drop into the alpine powder slope.",
      "Carve through pine trees and rocky drops while watching procedural snow spray and dynamic camera framing respond to speed.",
      "Inspect the compact JavaScript repository to see how procedural terrain, snowboard physics, and Web Audio wind fit in 668 KB."
    ],
    "tutorial": {
      "label": "Read the GPT-6.3 Astra + Claude build breakdown",
      "url": "https://github.com/SignalShinobi/powder-line#readme",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Powder Line",
      "url": "https://powder-line-six.vercel.app/",
      "kind": "playable",
      "note": "Live Vercel zero-asset WebGL game verified HTTP 200 on 2026-12-23. Works on desktop and mobile browsers."
    },
    "source": {
      "label": "Open the powder-line repository",
      "url": "https://github.com/SignalShinobi/powder-line",
      "scope": "complete-project",
      "note": "Complete public zero-asset JavaScript/Three.js repository; check author permissions as no SPDX license file is included."
    },
    "evidence": {
      "label": "Read multi-agent attribution in README",
      "url": "https://github.com/SignalShinobi/powder-line#readme",
      "note": "README explicitly credits GPT-6.3 Astra (Codex) for implementation and Claude for creative direction and frame review (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs",
      "codex"
    ]
  },
  {
    "id": "nadir-sector-07-fps",
    "title": "NADIR · Sector 07",
    "description": "Fight drones and enemy soldiers across an orbital platform in a full-featured open-source Godot Windows FPS featuring a solo campaign, ten maps, three solo modes, LAN multiplayer, and 21 languages.",
    "engine": "Godot · GDScript · Windows x64",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "The repository README states that NADIR was built to demonstrate what the model can do, reporting that GPT-6.3 Astra created the original game from a single prompt before subsequent versioned releases (checked 2026-12-23).",
    "steps": [
      "Download the Windows x64 installer or portable executable (v1.5.0) from GitHub Releases.",
      "Play Survival mode across ten enemy waves or test one of the ten orbital maps in solo or LAN multiplayer.",
      "Inspect the complete GDScript source tree in the repository to examine weapon handling, AI waves, and localization."
    ],
    "tutorial": {
      "label": "Read the NADIR README and release notes",
      "url": "https://github.com/eldex0/NADIR#readme",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Download NADIR v1.5.0 (Windows)",
      "url": "https://github.com/eldex0/NADIR/releases/tag/v1.5.0",
      "kind": "download",
      "note": "GitHub Release v1.5.0 containing Windows installer and portable executable verified HTTP 200 on 2026-12-23."
    },
    "source": {
      "label": "Open the NADIR Godot repository",
      "url": "https://github.com/eldex0/NADIR",
      "scope": "complete-project",
      "note": "Complete public Godot/GDScript project with build releases and localization files; inspect included license notes before redistribution."
    },
    "evidence": {
      "label": "Read GPT-6.3 Astra attribution in README",
      "url": "https://github.com/eldex0/NADIR#readme",
      "note": "README explicitly credits GPT-6.3 Astra with creating the original game; indexed in awesome-gpt-6-3-astra (checked 2026-12-23)."
    },
    "resourceIds": [
      "godot-engine"
    ]
  },
  {
    "id": "pelagia-jellyfish-ocean",
    "title": "Pelagia",
    "description": "Guide a luminous bioluminescent jellyfish through a deep WebGL ocean and strum its trailing tentacles to compose ethereal Web Audio harmonies in a one-shot GPT-6.3 Astra audiovisual experience.",
    "engine": "WebGL · TypeScript · Web Audio",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "The README developer note explicitly states: 'Pelagia is a one-shot experiment with GPT-6.3 Astra : Extra High', prompted to create the most magical interactive visual a browser can show (checked 2026-12-23).",
    "steps": [
      "Open the hosted browser build and guide the jellyfish across the deep ocean current with your pointer.",
      "Pluck the trailing glowing tentacles to trigger harmonic Web Audio notes and switch ambient lighting presets.",
      "Read the TypeScript source repository to study the bioluminescent shader, tentacle verlet physics, and synth engine."
    ],
    "tutorial": {
      "label": "Read the one-shot developer note in README",
      "url": "https://github.com/cyanheads/pelagia#readme",
      "kind": "prompt"
    },
    "demo": {
      "label": "Play Pelagia",
      "url": "https://pelagia.caseyjhand.com/",
      "kind": "playable",
      "note": "Live HTTPS WebGL and Web Audio experience verified HTTP 200 on 2026-12-23."
    },
    "source": {
      "label": "Open the pelagia repository",
      "url": "https://github.com/cyanheads/pelagia",
      "scope": "complete-project",
      "note": "Complete public TypeScript/WebGL project with changelog and verification docs; check author terms as no SPDX license file is included."
    },
    "evidence": {
      "label": "Read GPT-6.3 Astra developer note",
      "url": "https://github.com/cyanheads/pelagia#readme",
      "note": "README explicitly states Pelagia is a one-shot experiment with GPT-6.3 Astra : Extra High (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "the-bell-that-forgot-the-sea",
    "title": "The Bell That Forgot the Sea",
    "description": "Lead three travelers—Nagi, Ren, and Mio—across the floating islands of Aoi in an original Three.js 3D party RPG featuring real-time combat with tactical pause, original 3D models, music, and four endings.",
    "engine": "Three.js · TypeScript · WebGL",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "The repository README explicitly discloses that the implementation team used GPT-6.3 Astra at high reasoning effort through ChatGPT collaboration subagents, coordinated by GPT-6 Astra Pro, authoring original models, maps, combat, and music (checked 2026-12-23).",
    "steps": [
      "Open the GitHub Pages build and start the chapter at Kite Quay with the three-member party.",
      "Explore Glassreed Walk and the Hollow Belfry, testing real-time combat alongside tactical pause party orders.",
      "Inspect the TypeScript source and interactive cast gallery to examine the custom Three.js GLB models and branching ending logic."
    ],
    "tutorial": {
      "label": "Read the project overview and AI team notes",
      "url": "https://github.com/ecooxai/the-bell-that-forgot-the-sea-gpt-6-3-astra#readme",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play The Bell That Forgot the Sea",
      "url": "https://ecooxai.github.io/the-bell-that-forgot-the-sea-gpt-6-3-astra/",
      "kind": "playable",
      "note": "Live GitHub Pages 3D party RPG verified HTTP 200 on 2026-12-23. Also includes an interactive 3D cast gallery and showcase page."
    },
    "source": {
      "label": "Open the project source repository",
      "url": "https://github.com/ecooxai/the-bell-that-forgot-the-sea-gpt-6-3-astra",
      "scope": "complete-project",
      "note": "Complete public TypeScript/Three.js RPG repository with original story, maps, models, and music; check repository license terms before reuse."
    },
    "evidence": {
      "label": "Read GPT-6.3 Astra & ChatGPT disclosure in README",
      "url": "https://github.com/ecooxai/the-bell-that-forgot-the-sea-gpt-6-3-astra#readme",
      "note": "README states the team used GPT-6.3 Astra via ChatGPT collaboration subagents coordinated by GPT-6 Astra Pro (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "magic-circle-unicorn",
    "title": "Magic Circle Unicorn",
    "description": "Weave through geometric flower-shaped bullet patterns on a tilted 2.5D fantasy board in an MIT-licensed bullet-hell action game complete with jump, dash, grazing mechanics, and bilingual design PDFs.",
    "engine": "HTML5 · JavaScript · 2.5D Canvas",
    "track": "2d",
    "category": "ai-generated",
    "aiUse": "Indexed in momozi1996/awesome-gpt-6.3-astra-games under GPT-6.3 Astra with a compact MIT-licensed JavaScript game package, full source code, and Japanese/English design documents (checked 2026-12-23).",
    "steps": [
      "Download the MIT-bundled game archive from the repository and open it locally in a desktop browser.",
      "Play Stage 1 through the Bloom boss pattern using jump, dash, and focus controls to thread dense bullet waves.",
      "Inspect the compact JavaScript engine and PLAN.pdf design documents in the MIT repository."
    ],
    "tutorial": {
      "label": "Read gameplay rules and design docs",
      "url": "https://github.com/Nkent46/magic-circle-unicorn#readme",
      "kind": "quickstart"
    },
    "demo": {
      "label": "Download Magic Circle Unicorn (MIT ZIP)",
      "url": "https://github.com/Nkent46/magic-circle-unicorn/raw/refs/heads/main/magic-circle-unicorn-with-license.zip",
      "kind": "download",
      "note": "Direct MIT-licensed downloadable browser game bundle verified HTTP 200 on 2026-12-23."
    },
    "source": {
      "label": "Open the magic-circle-unicorn repository",
      "url": "https://github.com/Nkent46/magic-circle-unicorn",
      "scope": "complete-project",
      "note": "Complete MIT-licensed JavaScript game source with bilingual design PDFs and 40+ gameplay screenshots."
    },
    "evidence": {
      "label": "Inspect awesome-gpt-6.3-astra-games index",
      "url": "https://github.com/momozi1996/awesome-gpt-6.3-astra-games",
      "note": "Indexed under GPT-6.3 Astra in momozi1996/awesome-gpt-6.3-astra-games alongside the MIT GitHub repository (checked 2026-12-23)."
    },
    "resourceIds": [
      "codex-browser-games"
    ]
  },
  {
    "id": "seoraksan-trails-3d",
    "title": "Seoraksan",
    "description": "Hike three elevation-accurate mountain trails up Korea's Mount Seoraksan to Daecheongbong Peak in a browser simulation combining Three.js terrain with a C++/WebAssembly footstep and stamina engine.",
    "engine": "Three.js · C++ · WebAssembly · HTML",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "The repository README explicitly states: 'Built with GPT-6.3 Astra. The game combines a regional elevation grid with trails sampled every metre. A C++ simulation compiled to WebAssembly drives foot placement and stamina' (checked 2026-12-23).",
    "steps": [
      "Launch the GitHub Pages build and choose a trail such as the Osaek ascent or Dinosaur Ridge dawn hike.",
      "Pace your footsteps with WASD or auto-walk (F), switch to English controls via Esc, and take mountain summit photos with G.",
      "Inspect the repository's C++/WASM simulation and Three.js terrain rendering code to see how elevation grade drives stamina."
    ],
    "tutorial": {
      "label": "Read the Seoraksan GPT-6.3 Astra notes",
      "url": "https://github.com/freeboxwork/seoraksan#readme",
      "kind": "build-log"
    },
    "demo": {
      "label": "Hike Seoraksan",
      "url": "https://freeboxwork.github.io/seoraksan/",
      "kind": "playable",
      "note": "Live GitHub Pages browser hiking game verified HTTP 200 on 2026-12-23. Supports Korean and English controls plus local hike saves."
    },
    "source": {
      "label": "Open the seoraksan repository",
      "url": "https://github.com/freeboxwork/seoraksan",
      "scope": "complete-project",
      "note": "Complete public HTML/Three.js and C++/WebAssembly hiking simulation repository; check author terms before reuse."
    },
    "evidence": {
      "label": "Read GPT-6.3 Astra attribution in README",
      "url": "https://github.com/freeboxwork/seoraksan#readme",
      "note": "README explicitly states 'Built with GPT-6.3 Astra' and describes the C++/WASM terrain-stamina simulation (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "jelly-baby-tabletop",
    "title": "Jelly Baby",
    "description": "Play with a translucent, springy 7 cm jelly creature living on a sunlit wooden desk—pull its crown, bounce it on a miniature trampoline, push it on a swing, and watch soft-body wobble physics react.",
    "engine": "Three.js · WebGPU · TypeScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator Scott (@scottstts) reported on X building Jelly Baby with GPT-6 Astra and open-sourced the complete GPL-3.0 TypeScript/Three.js project on GitHub (checked 2026-12-23).",
    "steps": [
      "Open the live WebGPU build in a supported desktop browser and tug or toss the jelly creature across the wooden tabletop.",
      "Guide Jelly Baby onto the miniature swing and trampoline to watch soft-body deformation and facial reactions.",
      "Inspect the GPL-3.0 TypeScript repository to study how subsurface jelly shading and spring physics are implemented."
    ],
    "tutorial": {
      "label": "Read creator X post",
      "url": "https://x.com/scottstts/status/2096364764054131119",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play Jelly Baby",
      "url": "https://jelly.scottsun.io/",
      "kind": "playable",
      "note": "Live HTTPS browser build verified HTTP 200 on 2026-12-23. Requires a WebGPU-capable desktop browser."
    },
    "source": {
      "label": "Open the Jelly-Baby repository",
      "url": "https://github.com/scottstts/Jelly-Baby",
      "scope": "complete-project",
      "note": "Complete GPL-3.0 TypeScript/Three.js repository with soft-body tabletop physics and shader code."
    },
    "evidence": {
      "label": "Inspect creator X attribution",
      "url": "https://x.com/scottstts/status/2096364764054131119",
      "note": "Creator @scottstts's X post credited under GPT-6 Astra in awesome-gpt-6-astra alongside the GPL-3.0 GitHub repo (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "abyssal-living-deep",
    "title": "ABYSSAL — The Living Deep",
    "description": "Start floating among ocean waves and dive down into a fully procedural underwater ecosystem of seeded coral cathedrals, swaying kelp forests, and schooling sea life in Three.js.",
    "engine": "Three.js · WebGL · JavaScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Creator Ethan Mollick (@emollick) shared on X using GPT-6 Astra to extend Token-Gremlin's open-source ABYSSAL ocean surface into a full procedural underwater ecosystem, published under the MIT license (checked 2026-12-23).",
    "steps": [
      "Open the Netlify build at sea level and dive beneath the surface to inspect the sunlit coral cathedral and kelp forest.",
      "Follow schools of fish and bottom-dwelling creatures while testing depth lighting and underwater acoustics.",
      "Read the MIT-licensed JavaScript repository to see how seeded coral generation and marine boid behavior are authored."
    ],
    "tutorial": {
      "label": "Read creator X showcase post",
      "url": "https://x.com/emollick/status/2095673885605630429",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Explore ABYSSAL: The Living Deep",
      "url": "https://abyssal-living-deep.netlify.app/",
      "kind": "playable",
      "note": "Live Netlify WebGL underwater exploration world verified HTTP 200 on 2026-12-23."
    },
    "source": {
      "label": "Open the abyssal-living-deep repository",
      "url": "https://github.com/emollick/abyssal-living-deep",
      "scope": "complete-project",
      "note": "Complete MIT-licensed JavaScript/Three.js expansion extending Token-Gremlin/natural-disasters with procedural underwater biomes."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/emollick/status/2095673885605630429",
      "note": "Creator @emollick's X post attributed to GPT-6 Astra in awesome-gpt-6-astra, linked to the MIT GitHub repo (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "the-free-game-medieval",
    "title": "The Free Game",
    "description": "Lay roads, build workshops, train villagers, and watch an autonomous medieval settlement grow in an open-source Godot 4.7.2 city-building game playable directly in the browser.",
    "engine": "Godot 4.7 · GDScript · WebAssembly",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Creator Lucas Marques (@LucasMarquesSv) reported on X developing this open medieval village builder with GPT-6 Astra and released the full MIT-licensed Godot project on GitHub (checked 2026-12-23).",
    "steps": [
      "Open the live Godot web build, connect your town square to the instructor school with roads, and construct your first woodcutter and garden.",
      "Adjust simulation speed (1x/2x/4x) and watch autonomous villagers harvest wood, stone, and food to expand the settlement.",
      "Inspect the MIT-licensed Godot 4.7 GDScript repository to examine building grids, pathfinding, and villager job AI."
    ],
    "tutorial": {
      "label": "Read creator X post",
      "url": "https://x.com/LucasMarquesSv/status/2096772160404504583",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play The Free Game",
      "url": "https://vale-dos-vinhedos.lucas579686.chatgpt.site/",
      "kind": "playable",
      "note": "Live HTTPS Godot web build verified HTTP 200 on 2026-12-23. Portuguese interface with clear icons for roads, buildings, jobs, and simulation speed."
    },
    "source": {
      "label": "Open the-free-game Godot repository",
      "url": "https://github.com/LucasMarquesShiva/the-free-game",
      "scope": "complete-project",
      "note": "Complete MIT-licensed Godot 4.7.2 / GDScript village-builder project with scenes, assets, and simulation scripts."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/LucasMarquesSv/status/2096772160404504583",
      "note": "Creator @LucasMarquesSv's X post verified under GPT-6 Astra in awesome-gpt-6-astra, linked to the MIT GitHub repo (checked 2026-12-23)."
    },
    "resourceIds": [
      "godot-engine"
    ]
  },
  {
    "id": "blackwater-silent-harbor",
    "title": "BLACKWATER — Silent Harbor",
    "description": "Infiltrate a rain-soaked freight terminal in an open-source Three.js, React, and TypeScript tactical FPS: clear nine hostile patrols with procedural art and audio, use cover to recover health, and reach the amber extraction beacon.",
    "engine": "Three.js · React · TypeScript",
    "track": "3d",
    "category": "ai-generated",
    "aiUse": "Creator hiraeth (@WoahWurdz) shared BLACKWATER on X as a GPT-6 Astra project and published the MIT-licensed TypeScript/Three.js source with all game art and audio generated procedurally in code (checked 2026-12-23).",
    "steps": [
      "Launch the Vercel deployment on a desktop browser and click Begin Operation to deploy into the rainy container yard.",
      "Use shipping containers as cover, neutralize all nine hostiles, and advance to the amber extraction beacon.",
      "Inspect the MIT TypeScript repository to study procedural weapon models, enemy patrol AI, and rain-soaked lighting."
    ],
    "tutorial": {
      "label": "Read creator X showcase post",
      "url": "https://x.com/WoahWurdz/status/2095958882732355908",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play BLACKWATER — Silent Harbor",
      "url": "https://blackwater-roan.vercel.app/",
      "kind": "playable",
      "note": "Live Vercel Three.js FPS verified HTTP 200 on 2026-12-23. Desktop browser with mouse and keyboard recommended."
    },
    "source": {
      "label": "Open the blackwater repository",
      "url": "https://github.com/Hiraeth010/blackwater",
      "scope": "complete-project",
      "note": "Complete MIT-licensed React, TypeScript, and Three.js project; README notes all art and audio are procedurally generated with no proprietary third-party assets."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/WoahWurdz/status/2095958882732355908",
      "note": "Creator @WoahWurdz's X showcase post verified under GPT-6 Astra in awesome-gpt-6-astra (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "open-city-maker-2048",
    "title": "OpenCityMaker",
    "description": "Slide and merge matching architectural tiles on a 4×4 Three.js city block to climb eleven handcrafted procedural building tiers across twelve world cities—from humble courtyards to iconic skylines.",
    "engine": "Three.js · TypeScript · WebGL",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "In docs/CREATION.md, creator Derek Wang documents using GPT-6 Astra to generate procedural Three.js geometry for all 132 city miniatures through an iterative, reference-driven silhouette and screenshot-validation workflow (checked 2026-12-23).",
    "steps": [
      "Open the live web build, select a city such as Hong Kong, and merge matching 3D building tiles with arrow keys or swipes.",
      "Switch among the twelve city themes and inspect the miniature gallery to compare architectural tiers.",
      "Read docs/CREATION.md and QA.md in the MIT repository to learn the creator's repeatable GPT-6 Astra procedural modeling workflow."
    ],
    "tutorial": {
      "label": "Read the GPT-6 Astra procedural creation log",
      "url": "https://github.com/derek-wangpch/OpenCityMaker/blob/master/docs/CREATION.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play OpenCityMaker",
      "url": "https://citymaker.0to1app.com/",
      "kind": "playable",
      "note": "Live HTTPS browser build verified HTTP 200 on 2026-12-23. Supports English, Simplified Chinese, and Traditional Chinese on desktop and mobile."
    },
    "source": {
      "label": "Open the OpenCityMaker repository",
      "url": "https://github.com/derek-wangpch/OpenCityMaker",
      "scope": "complete-project",
      "note": "Complete MIT-licensed TypeScript/Three.js puzzle game including 132 procedural building generators and QA docs."
    },
    "evidence": {
      "label": "Read docs/CREATION.md attribution",
      "url": "https://github.com/derek-wangpch/OpenCityMaker/blob/master/docs/CREATION.md",
      "note": "Creator's CREATION.md documents iterative GPT-6 Astra generation of all 132 procedural building miniatures (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "sandline-threejs-fps",
    "title": "Sandline",
    "description": "Play single-player tactical team shootouts across five classic-style maps with AI bot squads, Bloodstrike bounty rounds, and Rapier physics in an open-source Three.js and TypeScript browser FPS.",
    "engine": "Three.js · TypeScript · Rapier · Vite",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "In awesome-gpt-6-astra Issue #109 and the creator's build article, xilinnihao-afk reports iterative GPT-6 Astra assistance on Three.js architecture, weapon recoil feedback, animation, audio, and debugging, open-sourced under MIT (checked 2026-12-23).",
    "steps": [
      "Open the live web deployment on desktop or landscape mobile and start a bot-squad round in the desert old-town map.",
      "Test weapon switching, recoil feedback, bomb-site objectives, and Bloodstrike bounty rounds across the five maps.",
      "Read DEVLOG.md and ASSETS.md in the MIT repository to inspect Rapier collision setup and asset licensing notes."
    ],
    "tutorial": {
      "label": "Read the creator's DEVLOG",
      "url": "https://github.com/xilinnihao-afk/sandline-threejs-fps/blob/main/DEVLOG.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Sandline",
      "url": "https://ihca.cn/sandline/",
      "kind": "playable",
      "note": "Live HTTPS Three.js FPS verified HTTP 200 on 2026-12-23. Free with no login; supports keyboard/mouse and mobile landscape touch controls."
    },
    "source": {
      "label": "Open the sandline-threejs-fps repository",
      "url": "https://github.com/xilinnihao-afk/sandline-threejs-fps",
      "scope": "complete-project",
      "note": "Complete MIT-licensed TypeScript/Three.js/Rapier tactical FPS repository with DEVLOG.md, ASSETS.md, and NOTICE.md."
    },
    "evidence": {
      "label": "Read creator GPT-6 Astra submission #109",
      "url": "https://github.com/MartinDelophy/awesome-gpt-6-astra/issues/109",
      "note": "Creator submission in awesome-gpt-6-astra Issue #109 detailing iterative GPT-6 Astra assistance (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "toy2game-tabletop-3d",
    "title": "Toy2Game",
    "description": "Turn beloved physical tabletop toys into instant 3D browser games—knock out ice blocks beneath a penguin, balance astronauts on a tilting platform, flip memory cards, or solve parking puzzles solo or with 2–4 players on one screen.",
    "engine": "Three.js · TypeScript · WebGL",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "In awesome-gpt-6-astra Issue #24, creator asmoyou reports that GPT-6 Astra implemented and tested the 3D browser games directly from tabletop toy descriptions and feature specs (checked 2026-12-23).",
    "steps": [
      "Open the live web arcade on a tablet, phone, or computer and launch a tabletop favorite such as Penguin Ice or Balance Astronaut.",
      "Try local 2–4 player pass-and-play mode or match against built-in computer opponents.",
      "Inspect the source-available TypeScript repository to compare how shared 3D board UI and physics modules power all seven games."
    ],
    "tutorial": {
      "label": "Read creator GPT-6 Astra statement (#24)",
      "url": "https://github.com/MartinDelophy/awesome-gpt-6-astra/issues/24",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play Toy2Game",
      "url": "https://games.asmo.top/",
      "kind": "playable",
      "note": "Live HTTPS browser collection of 7 playable 3D tabletop games verified HTTP 200 on 2026-12-23. Free with no login."
    },
    "source": {
      "label": "Open the toy2game repository",
      "url": "https://github.com/asmoyou/toy2game",
      "scope": "complete-project",
      "note": "Complete source-available TypeScript/Three.js repository; free for non-commercial use, while commercial reuse requires author permission per LICENSE."
    },
    "evidence": {
      "label": "Inspect creator submission Issue #24",
      "url": "https://github.com/MartinDelophy/awesome-gpt-6-astra/issues/24",
      "note": "Creator statement in awesome-gpt-6-astra Issue #24 documenting GPT-6 Astra implementation and testing (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  },
  {
    "id": "last-beacon-tower-defense",
    "title": "Last Beacon",
    "description": "Wire up a power grid across a sunlit miniature island, build and upgrade coastal defense towers, and juggle scarce electricity to protect the lighthouse through ten waves and a final boss.",
    "engine": "JavaScript · HTML5 Canvas · Web Audio",
    "track": "2d",
    "category": "ai-assisted",
    "aiUse": "The repository README and docs/CREATION.md explicitly state stackloomdev iterated with GPT-6 Astra inside Codex on gameplay rules, procedural artwork, code, automated tests, and documentation (checked 2026-12-23).",
    "steps": [
      "Open the live bilingual web build, connect relays to power your island grid, and place starter defense towers.",
      "Balance power allocation and upgrades across all ten waves leading up to the final boss encounter.",
      "Read docs/CREATION.md and inspect the MIT JavaScript repository to study the power-grid solver, Canvas rendering, and Web Audio synthesis."
    ],
    "tutorial": {
      "label": "Read the GPT-6 Astra + Codex creation log",
      "url": "https://github.com/stackloomdev/last-beacon/blob/main/docs/CREATION.md",
      "kind": "build-log"
    },
    "demo": {
      "label": "Play Last Beacon",
      "url": "https://last-beacon.pjstack.dev/",
      "kind": "playable",
      "note": "Live HTTPS bilingual (Chinese/English) tower defense verified HTTP 200 on 2026-12-23. Free with no login or API key."
    },
    "source": {
      "label": "Open the last-beacon repository",
      "url": "https://github.com/stackloomdev/last-beacon",
      "scope": "complete-project",
      "note": "Complete MIT-licensed JavaScript tower defense repository with docs/CREATION.md and automated tests."
    },
    "evidence": {
      "label": "Read Codex + GPT-6 Astra disclosure in README",
      "url": "https://github.com/stackloomdev/last-beacon#readme",
      "note": "README explicitly states the game was iterated in Codex with GPT-6 Astra, backed by docs/CREATION.md (checked 2026-12-23)."
    },
    "resourceIds": [
      "codex",
      "codex-browser-games"
    ]
  },
  {
    "id": "amagiri-shrine-blade",
    "title": "AMAGIRI",
    "description": "Face sudden-death blade duels in a rain-drenched nocturnal shrine: slash, time crisp parries, dash through attacks, and unleash the Mugetsu finisher in a zero-dependency single-file Canvas 2D game.",
    "engine": "HTML5 Canvas 2D · Web Audio · Single-file HTML",
    "track": "2d",
    "category": "ai-generated",
    "aiUse": "Submitted by creator murphy (mafeis) in awesome-gpt-6-astra Issue #137 as a GPT-6 Astra single-file HTML Canvas 2D and Web Audio combat game (checked 2026-12-23).",
    "steps": [
      "Open the GitHub Pages build on a desktop browser with mouse and keyboard and enter the rainy shrine.",
      "Practice WASD footwork, left-click slashes, right-click parries, Space dashes, and the Q Mugetsu finisher.",
      "Open the single self-contained HTML source file on GitHub to inspect the Canvas combat loop and inline Web Audio synthesis."
    ],
    "tutorial": {
      "label": "Read creator GPT-6 Astra submission (#137)",
      "url": "https://github.com/MartinDelophy/awesome-gpt-6-astra/issues/137",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play AMAGIRI",
      "url": "https://mafeis.github.io/amagiri/",
      "kind": "playable",
      "note": "Live GitHub Pages single-file 2D action build verified HTTP 200 on 2026-12-23. Desktop mouse/keyboard with Chinese UI."
    },
    "source": {
      "label": "Open the amagiri repository",
      "url": "https://github.com/mafeis/amagiri",
      "scope": "complete-project",
      "note": "Complete single-file HTML/CSS/JS game with Canvas 2D and inline Web Audio; check author terms before reuse as no SPDX license file is included."
    },
    "evidence": {
      "label": "Inspect creator submission Issue #137",
      "url": "https://github.com/MartinDelophy/awesome-gpt-6-astra/issues/137",
      "note": "Verified submission in awesome-gpt-6-astra Issue #137 linking directly to mafeis/amagiri (checked 2026-12-23)."
    },
    "resourceIds": [
      "codex-browser-games"
    ]
  },
  {
    "id": "bubble-wrap-simulator-3d",
    "title": "Bubble Wrap Simulator",
    "description": "Pop a full room lined with more than 43,000 instanced bubbles using nine tactile tools—from a suede glove and rubber mallet to a bowling ball and rocket launcher—powered by Three.js and fixed-60 Hz Rapier rigid-body physics.",
    "engine": "Three.js · React · Rapier · TypeScript",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "Creator @crtvTeknologist credited GPT-6 Astra and Three.js on X before publishing the full TypeScript/Rapier source code, Blender tool scripts, and 49 automated tests on GitHub (checked 2026-12-23).",
    "steps": [
      "Launch the Vercel browser build and cycle through tools 1–9 with number keys or the mouse wheel to pop bubbles across the room.",
      "Hold and release left-click to charge-throw the bowling ball or fire the rocket launcher at the three moving bubble targets.",
      "Explore lib/game/ and tools/blender/ in the repository to inspect the instanced plastic shader, Rapier physics, and 49 automated gameplay tests."
    ],
    "tutorial": {
      "label": "Read creator X post and technical architecture",
      "url": "https://x.com/crtvTeknologist/status/2096980188126986533",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play Bubble Wrap Simulator",
      "url": "https://bubble-wrap-simulator.vercel.app/",
      "kind": "playable",
      "note": "Live Vercel Three.js + Rapier build verified HTTP 200 on 2026-12-23. Supports desktop keyboard/mouse and mobile touch layouts."
    },
    "source": {
      "label": "Open the bubble-wrap-simulator repository",
      "url": "https://github.com/finktheartist/bubble-wrap-simulator",
      "scope": "complete-project",
      "note": "Complete public TypeScript, Three.js, Rapier, and Blender repository with 49 automated tests; check author terms before reuse."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/crtvTeknologist/status/2096980188126986533",
      "note": "Creator @crtvTeknologist's X post crediting Astra and Three.js, indexed in awesome-gpt-6-astra alongside the GitHub repository (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs",
      "blender"
    ]
  },
  {
    "id": "dual-realms-old-town",
    "title": "Dual Realms",
    "description": "Swap between two heroines on the walk home from school through an illustrated old town—double-jumping across storefronts and rooftops, chaining combos, and dodging enemies in an HTML side-scrolling action adventure.",
    "engine": "HTML5 · Canvas · JavaScript",
    "track": "2d",
    "category": "ai-generated",
    "aiUse": "Creator serein (@you1873118) shared Dual Realms on X as a GPT-6 Astra browser game build and open-sourced the full HTML5 project on GitHub Pages (checked 2026-12-23).",
    "steps": [
      "Launch the GitHub Pages build and play Stage 1 through the old-town street with keyboard or on-screen combat controls.",
      "Practice switching between the two heroines mid-fight, chaining melee combos, and double-jumping onto rooftops.",
      "Inspect the HTML/JavaScript repository to see how character swapping, stage progression, and local browser saves work."
    ],
    "tutorial": {
      "label": "Read creator X showcase post",
      "url": "https://x.com/you1873118/status/2098421955296931931",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Play Dual Realms",
      "url": "https://sgyno09-source.github.io/dual-realms/",
      "kind": "playable",
      "note": "Live GitHub Pages HTML5 side-scroller verified HTTP 200 on 2026-12-23. Supports keyboard and touch controls with local saves."
    },
    "source": {
      "label": "Open the dual-realms repository",
      "url": "https://github.com/sgyno09-source/dual-realms",
      "scope": "complete-project",
      "note": "Complete public HTML5/JavaScript action adventure repository; check author permissions before reuse as no SPDX license file is included."
    },
    "evidence": {
      "label": "Inspect creator X post",
      "url": "https://x.com/you1873118/status/2098421955296931931",
      "note": "Creator @you1873118's X post verified under GPT-6 Astra in awesome-gpt-6-astra alongside sgyno09-source/dual-realms (checked 2026-12-23)."
    },
    "resourceIds": [
      "codex-browser-games"
    ]
  },
  {
    "id": "within-3d-art-gallery",
    "title": "WITHIN",
    "description": "Step directly inside eighteen walkable 3D digital paintings—from Song-dynasty Bianjing riverside markets and blue-green shanshui peaks to sakura valleys and neon future districts—built with React, Three.js, and TypeScript.",
    "engine": "Three.js · React · TypeScript · Vite",
    "track": "3d",
    "category": "ai-assisted",
    "aiUse": "In awesome-gpt-6-astra Issue #126, creator fatasia reports using GPT-6 Astra at medium/high reasoning throughout iterative development for scenes, materials, animations, camera tours, UI, and testing, open-sourced under MIT (checked 2026-12-23).",
    "steps": [
      "Open the live web gallery and step into the Qingming Rainbow Bridge scene or another of the 18 interactive 3D paintings.",
      "Walk freely with WASD/Shift (or mobile joystick) and compare guided camera tours with first-person exploration.",
      "Browse the MIT TypeScript repository and docs/ORIGINALS.md to inspect scene modules and artwork credits."
    ],
    "tutorial": {
      "label": "Read creator GPT-6 Astra statement (#126)",
      "url": "https://github.com/MartinDelophy/awesome-gpt-6-astra/issues/126",
      "kind": "disclosure"
    },
    "demo": {
      "label": "Explore WITHIN",
      "url": "https://deepmonkey.studio/within/",
      "kind": "playable",
      "note": "Live HTTPS Three.js 3D gallery verified HTTP 200 on 2026-12-23 (GitHub Pages mirror also available at fatasia.github.io/within/)."
    },
    "source": {
      "label": "Open the within repository",
      "url": "https://github.com/fatasia/within",
      "scope": "complete-project",
      "note": "Complete MIT-licensed React, TypeScript, Three.js, and Vite project covering 18 walkable 3D worlds."
    },
    "evidence": {
      "label": "Inspect creator submission Issue #126",
      "url": "https://github.com/MartinDelophy/awesome-gpt-6-astra/issues/126",
      "note": "Creator statement in awesome-gpt-6-astra Issue #126 documenting iterative GPT-6 Astra development (checked 2026-12-23)."
    },
    "resourceIds": [
      "threejs"
    ]
  }
];
