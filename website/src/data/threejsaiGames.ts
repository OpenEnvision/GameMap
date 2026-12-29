import type { LearningPath } from "./learningTypes";

export const threejsaiGames: LearningPath[] = [
  {
    id: "threejsai-nova-football-26",
    title: "NOVA Football 26",
    description:
      "Play a 3D football match and build scoring chances through passes and shots.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Start a match, complete a pass, then try a shot on goal."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/pania-thong-builds-a-playable-three-js/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://coco3271.github.io/nova-football-26/",
      kind: "reference",
      note: "The publisher links a tablet and desktop build and documents the iPad home-screen installation option.",
    },
    source: {
      label: "Open game",
      url: "https://coco3271.github.io/nova-football-26/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/coco3271/nova-football-26",
      note: "Public browser build and third-party notices. The reviewed root has no game-wide license file.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "8fe71d33",
      sourceDate: "2026-11-19",
      importedAt: "2026-11-27",
      sha256:
        "389157e219b17c3987360590279b3e678c06d14fa52b5d19c77fb99eef0b7d88",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://coco3271.github.io/nova-football-26/",
    },
  },
  {
    id: "threejsai-carrier",
    title: "CARRIER",
    description: "Join a browser multiplayer match aboard an aircraft carrier.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse: "The creator describes updating the game with Claude Fable 5.2.",
    steps: [
      "Join a live room and check which match actions are available once it connects.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/dax-refreshes-his-carrier-game-with-fable/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://anoma.ly/arcade/carrier/",
      kind: "reference",
      note: "The named browser page was reachable and the creator links it as a multiplayer game. A working multiplayer session was not verified.",
    },
    source: {
      label: "Open game",
      url: "https://anoma.ly/arcade/carrier/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/thdxr/status/2122198024067940628",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "f630eaad",
      sourceDate: "2026-11-16",
      importedAt: "2026-11-27",
      sha256:
        "3c6c98d85ff62e9016ce802b8a64defc3be3dd1dca30e5417c1d3461772b0ab2",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://anoma.ly/arcade/carrier/",
    },
  },
  {
    id: "threejsai-baseboard",
    title: "Baseboard",
    description:
      "Scavenge a five-room apartment as a mouse, outrun a rival, and stash food while avoiding the cat and traps.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The creator credits Claude Fable 5.2 in the public launch announcement.",
    steps: ["Carry a crumb back to your nest and check the deposit bonus."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/baseboard-a-mouse-survival-game-made-with/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://app.thinklet.io/t/baseboard-393600",
      kind: "reference",
      note: "Creator: Christopher J. DiMarco. The public Thinklet project identifies the release and its apartment scavenging challenge.",
    },
    source: {
      label: "Open game",
      url: "https://app.thinklet.io/t/baseboard-393600",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://app.thinklet.io/t/baseboard-393600",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "9bbe4fbb",
      sourceDate: "2026-11-16",
      importedAt: "2026-11-27",
      sha256:
        "8c41af093e0e7ba5f10193c1690078924c60cb4fca02cced9a6ee43e0af5ae71",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://app.thinklet.io/t/baseboard-393600",
    },
  },
  {
    id: "threejsai-huamo",
    title: "HUAMO",
    description:
      "Move through ink fog, switch between swordsman and animal forms, and defeat the shadows guarding a giant.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Jump again in midair to change into a crane, then compare how the sword and movement disturb the fog.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/nelson-chui-s-huamo-an-ink-wash/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://888wing.github.io/huamo/",
      kind: "reference",
      note: "The author documents the procedural build, keyboard and mouse controls, and desktop Chrome or Edge with WebGPU.",
    },
    source: {
      label: "Open game",
      url: "https://888wing.github.io/huamo/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/888wing/huamo",
      note: "Public source with build instructions. No game-wide license appeared in the reviewed repository root.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "ad653442",
      sourceDate: "2026-11-16",
      importedAt: "2026-11-27",
      sha256:
        "a21dcf6977f7408a023c69a1404d74a08f9c8577cd2ea09548e822791824ad06",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://888wing.github.io/huamo/",
    },
  },
  {
    id: "threejsai-goku-four-star-road",
    title: "Goku: Four-Star Road",
    description:
      "Play a Dragon Ball fan game that follows Kid Goku through the Red Ribbon Army’s camp and an approach to Muscle Tower.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Start the first section and check how movement and combat carry you toward the tower.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/aniket-j-s-goku-four-star-road/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://app.usecrayon.ai/play/76dbd04f-0684-4486-8cc4-eae0585295e8",
      kind: "reference",
      note: "The creator shared a Crayon publication for the fan game. A public reuse license for its game and franchise assets was not established.",
    },
    source: {
      label: "Open game",
      url: "https://app.usecrayon.ai/play/76dbd04f-0684-4486-8cc4-eae0585295e8",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/aniketjart/status/2121793239175119279",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "bd99794f",
      sourceDate: "2026-11-15",
      importedAt: "2026-11-27",
      sha256:
        "ab3f6428ce45c65f30c568d54753ba8219881b91cbb4ba541bd025cd8b5bd271",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage:
        "https://app.usecrayon.ai/play/76dbd04f-0684-4486-8cc4-eae0585295e8",
    },
  },
  {
    id: "threejsai-hide-haunt",
    title: "Hide & Haunt",
    description:
      "Alternate between a ghost and its hunter in a haunted manor, with solo opponents or up to four online players.",
    engine: "Three.js · nape-js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Play a round as a ghost and possess a prop, then see how the hunter recognizes a hiding place.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/hide-haunt-an-asymmetric-ghost-hide-and/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://newkrok.com/gamer-zone/hide-and-haunt",
      kind: "reference",
      note: "NewKrok documents room codes, bots, Chinese, touch and gamepad. The creator reserves code and asset rights and permits its official iframe.",
    },
    source: {
      label: "Open game",
      url: "https://newkrok.com/gamer-zone/hide-and-haunt",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://newkrok.com/gamer-zone/hide-and-haunt",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "7f6de45f",
      sourceDate: "2026-11-15",
      importedAt: "2026-11-27",
      sha256:
        "27b0b48abf076e9737bf946a7e0962fe8e52dcdea2cfbb1b6298751d863f2018",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://newkrok.com/gamer-zone/hide-and-haunt",
    },
  },
  {
    id: "threejsai-aussie-outback-4x4",
    title: "Aussie Outback 4x4",
    description:
      "Drive a 4×4 through an Australian bushland simulation with mud, rock crawling and variable weather.",
    engine: "Solstice · Rust · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare the vehicle’s response on mud and on a steep rocky climb.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/samg-built-an-aussie-bush-4x4-off/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://rust4x4.com/play/",
      kind: "reference",
      note: "The author publishes the full game for desktop Chrome and Edge. The landing page also offers Windows and experimental Android downloads.",
    },
    source: {
      label: "Open game",
      url: "https://rust4x4.com/play/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/SamG-Coder/aussie-outback-4x4",
      note: "MIT game code. The author identifies the adapted Ford Raptor model as CC BY-NC-SA 4.0 and describes the game as noncommercial.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "49a7ff88",
      sourceDate: "2026-11-14",
      importedAt: "2026-11-27",
      sha256:
        "7506f45a1b7b8ce8c0bb7cc50d274e4ebb09821c3dbcae1e7d645f7913bcb39d",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://rust4x4.com/play/",
    },
  },
  {
    id: "threejsai-wok-ing-dead",
    title: "Wok-ing Dead",
    description:
      "Fight your way through a zombie-filled Chinatown, make three takeout orders, and find an exit.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse: "The creator used Cindy to build on an earlier FPS demo.",
    steps: [
      "Start a run, complete one order, and check how the cooking and combat objectives interact.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/dash-turns-a-shooter-demo-into-wok/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://wok.huang.co/",
      kind: "reference",
      note: "The developer links the browser game. ThreeJSAI records its three-order goal and desktop and mobile releases.",
    },
    source: {
      label: "Open game",
      url: "https://wok.huang.co/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/DashHuang/status/2121224848404025844",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "532bc52b",
      sourceDate: "2026-11-13",
      importedAt: "2026-11-27",
      sha256:
        "da9ed32ad46a616bc3adb702f82cd38dc634b2e976d64b1e33d474b0a9760581",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://wok.huang.co/",
    },
  },
  {
    id: "threejsai-tokyo-drift",
    title: "Tokyo Drift",
    description:
      "Set a drift score on two laps of a 3D garage with a spiral ramp.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Drift through the spiral and check how the score changes with sustained sliding.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/tokyo-drift-a-one-shot-drift-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://tokyodrift.mindblown.ai/",
      kind: "reference",
      note: "Mindblown published the direct build. The showcase describes two laps of a garage course and drift scoring.",
    },
    source: {
      label: "Open game",
      url: "https://tokyodrift.mindblown.ai/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/mindblown_ai/status/2120951186274587095",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "57de64a2",
      sourceDate: "2026-11-12",
      importedAt: "2026-11-27",
      sha256:
        "8c6883df452a575bad2ba3db67c38dbe0b1be6cca49d09113c761bf277b5aaf3",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://tokyodrift.mindblown.ai/",
    },
  },
  {
    id: "threejsai-nightclub-drift-speed",
    title: "NightClub: Drift & Speed",
    description:
      "Drift through three 3D driving environments, from neon Tokyo to a snowy Norwegian pass and the Adriatic coast.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try the same drifting input on two courses and compare how the turns feel.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/nightclub-drift-speed-a-neon-drift-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.nightclub-driftspeed.xyz/",
      kind: "reference",
      note: "The developer publishes the browser build and identifies a Three.js and Blender workflow.",
    },
    source: {
      label: "Open game",
      url: "https://www.nightclub-driftspeed.xyz/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/Story91_/status/2121016763190059194",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "b1cd8584",
      sourceDate: "2026-11-12",
      importedAt: "2026-11-27",
      sha256:
        "31f3e9056abaadb5f23b8924fc98699ff1e8092d064ff7a771965d516169848d",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.nightclub-driftspeed.xyz/",
    },
  },
  {
    id: "threejsai-evensong",
    title: "Evensong",
    description: "Fight one 3D boss duel inside a flooded cathedral.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse: "The creator credits Claude Fable 5.2 for making the demo.",
    steps: [
      "Try the opening boss encounter and look for openings after its attacks.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/evensong-a-souls-like-boss-fight-made/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://evensong-phi.vercel.app/",
      kind: "reference",
      note: "The creator describes this release as a single Three.js boss-fight demo.",
    },
    source: {
      label: "Open game",
      url: "https://evensong-phi.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/kevin_t_ngo/status/2120238844754923874",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "5bacbda7",
      sourceDate: "2026-11-10",
      importedAt: "2026-11-27",
      sha256:
        "9f661ea6b1b2ebd93102446d572db19c640104019c6a3f7e652b22e191ea8b57",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://evensong-phi.vercel.app/",
    },
  },
  {
    id: "threejsai-dread-district",
    title: "Dread & District",
    description:
      "Build a transport network in a fantasy district and keep its services running as demand changes.",
    engine: "WebGL 2",
    track: "3d",
    category: "community",
    aiUse:
      "The author describes starting with a brief prompt to Claude Fable 5.2 and letting agents develop the project.",
    steps: [
      "Build a route and observe what happens when a stop becomes a bottleneck.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/ethan-mollick-s-dread-district-a-fantasy/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://dread-and-district.netlify.app/",
      kind: "reference",
      note: "The author build shows its WebGL 2 requirement before loading the map.",
    },
    source: {
      label: "Open game",
      url: "https://dread-and-district.netlify.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/emollick/status/2120248525254742318",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "36d20367",
      sourceDate: "2026-11-10",
      importedAt: "2026-11-27",
      sha256:
        "ae4a3220f487bb01e1b554b4e66f0b4b298c2aa687e32e718303165506dc8554",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://dread-and-district.netlify.app/",
    },
  },
  {
    id: "threejsai-yardclash",
    title: "YARDCLASH",
    description:
      "Call a play and steer runners through the defense in a cartoon 7-on-7 neighborhood football game.",
    engine: "WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The developer describes this as their first game built with Claude Fable 5.2.",
    steps: [
      "Call a play, snap the ball, and test how a juke changes the defender’s angle.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/august-s-yardclash-a-7v7-street-football/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://yardclash.vercel.app/",
      kind: "reference",
      note: "The named release explicitly requires JavaScript and WebGL, and the creator describes seven-a-side play.",
    },
    source: {
      label: "Open game",
      url: "https://yardclash.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/AugustCastilIo/status/2120302122776342865",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a7665b30",
      sourceDate: "2026-11-10",
      importedAt: "2026-11-27",
      sha256:
        "5093cfb8c6fe8c946505cf7f54ed07116c966b253e0f0cec4518bb69821a9c34",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://yardclash.vercel.app/",
    },
  },
  {
    id: "threejsai-save-the-world",
    title: "Save the World",
    description:
      "Complete missions across a 3D street to advance toward the final objective.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The creator reports using Claude Fable 5.2 for code, scene assembly and trailer capture.",
    steps: [
      "Start the first mission and see how the map communicates your next objective.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/mercy-thaddeus-s-save-the-world-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://save-the-world-fable.vercel.app/",
      kind: "reference",
      note: "The creator published the mission game and describes how the generated build assembled streets, models and sound.",
    },
    source: {
      label: "Open game",
      url: "https://save-the-world-fable.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/global_techgirl/status/2120246750459961453",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "de56517a",
      sourceDate: "2026-11-10",
      importedAt: "2026-11-27",
      sha256:
        "37da4488eb3fe8fad65671fe900c2331d83e9c860cc2e72b86170965c8abd401",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://save-the-world-fable.vercel.app/",
    },
  },
  {
    id: "threejsai-gilt-gutter",
    title: "Gilt & Gutter",
    description:
      "Duel in a first-person arena with one life per round and a first-to-five win condition.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse: "The creator credits Claude Fable 5.2.",
    steps: [
      "Compare two weapons, then try the next round after being eliminated.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/gilt-gutter-a-1v1-arena-shooter-made/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://gilt-and-gutter.vercel.app/",
      kind: "reference",
      note: "The creator’s published prototype provides a browser arena entry and describes its round-based format.",
    },
    source: {
      label: "Open game",
      url: "https://gilt-and-gutter.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/kevin_t_ngo/status/2119900487688622171",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "649e4363",
      sourceDate: "2026-11-09",
      importedAt: "2026-11-27",
      sha256:
        "0f68e84bbea3af82ff399429987787f41f10c9b4dc00b6f3c03101c0d7dd8c70",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://gilt-and-gutter.vercel.app/",
    },
  },
  {
    id: "threejsai-cozy-lisbon",
    title: "Cozy Lisbon",
    description:
      "Fly over Lisbon and its surroundings in a relaxed 3D flight game with no race clock or crash penalty.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse: "The creator describes testing Claude Fable 5.2 with one prompt.",
    steps: [
      "Fly from the red bridge toward Sintra and use landmarks to navigate.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/cozy-lisbon-a-peaceful-plane-ride-over/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://cozylisbon.vercel.app/",
      kind: "reference",
      note: "The creator released the browser build as part of their LisbonEval experiment.",
    },
    source: {
      label: "Open game",
      url: "https://cozylisbon.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/goncalo_canhoto/status/2119932946346094690",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "765bdc77",
      sourceDate: "2026-11-09",
      importedAt: "2026-11-27",
      sha256:
        "30178e15547f5359c78b635d837de76b3f48a3f45b3b6bbdfb61abab513eeb7a",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://cozylisbon.vercel.app/",
    },
  },
  {
    id: "threejsai-turbo-tails",
    title: "Turbo Tails",
    description:
      "Drive a kart around a compact 3D racecourse and try to improve your lap.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse: "The creator credits Claude Fable 5.2 for the build.",
    steps: ["Complete a lap and see how the kart handles a tight corner."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/peter-yang-s-turbo-tails-a-3d/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://turbo-tails.vercel.app/",
      kind: "reference",
      note: "The named standalone browser build returned the game document after a retry. The full project source and its reuse terms were not confirmed.",
    },
    source: {
      label: "Open game",
      url: "https://turbo-tails.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/petergyang/status/2119901658394358005",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "739de4b6",
      sourceDate: "2026-11-09",
      importedAt: "2026-11-27",
      sha256:
        "4b3fc7ec56287a8d465ccc6e6ad9b79a9d13f2247d7f91343cfcbbde438e2cfc",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://turbo-tails.vercel.app/",
    },
  },
  {
    id: "threejsai-coo-covert-ornithological-operations",
    title: "COO: Covert Ornithological Operations",
    description:
      "Fly a robotic pigeon through a comic-book Toronto and carry out field missions.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Start a mission and use the flight controls to land on a rooftop.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/yegor-sak-s-coo-a-robotic-pigeon/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://coo.mx/",
      kind: "reference",
      note: "Official site documentation describes flight controls and rooftop landing objectives.",
    },
    source: {
      label: "Open game",
      url: "https://coo.mx/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://coo.mx/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "c44f21f2",
      sourceDate: "2026-11-08",
      importedAt: "2026-11-27",
      sha256:
        "3c8638e6adc0991dea3d3ef0a16b9bb1060a2673fd30b85103c735b6e8276efb",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://coo.mx/",
    },
  },
  {
    id: "threejsai-backrooms-dimension-9",
    title: "Backrooms: Dimension 9",
    description:
      "Explore an evolving 3D Backrooms world alone or with other players.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse: "The official game page credits Claude Opus 5.5.",
    steps: [
      "Enter a room in single-player, then check how its exits connect to other spaces.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/apek-s-dimension-9-an-infinite-self/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://dimension9.space/",
      kind: "reference",
      note: "The game site exposes single-player and multiplayer controls. The creator describes adding rooms and encounters as the project evolves.",
    },
    source: {
      label: "Open game",
      url: "https://dimension9.space/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/apekshik/status/2118847014071120179",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a0a17409",
      sourceDate: "2026-11-06",
      importedAt: "2026-11-27",
      sha256:
        "b9665eac51c4bdf81f9a88f5c37feef73ff8a7d7fd189fae5b4ce425bf483d6f",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://dimension9.space/",
    },
  },
  {
    id: "threejsai-formulazero",
    title: "FormulaZero",
    description:
      "Drive a hybrid-era racing car in browser time trials, balancing energy use against lap time.",
    engine: "WebGL 2",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Run a lap and compare energy deployment on a straight and a slower section.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/dimi-s-formulazero-a-realistic-f1-style/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://playformula0.com/",
      kind: "reference",
      note: "The game site recommends a laptop, supports keyboard or controller, and provides a global lap leaderboard.",
    },
    source: {
      label: "Open game",
      url: "https://playformula0.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://playformula0.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "1c2694b2",
      sourceDate: "2026-11-06",
      importedAt: "2026-11-27",
      sha256:
        "d8b153de314dcf0e02075af111b926c4011ce3c342e268322e89f8ad4b0be147",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://playformula0.com/",
    },
  },
  {
    id: "threejsai-snowball",
    title: "Snowball",
    description:
      "Roll a snowball through a village, absorb smaller objects to grow, and work toward toppling an ice palace with other players around.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Grow by collecting small objects and check when your snowball can break a building.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/slava-volkov-a-real-time-multiplayer-snowball/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://genex.games/snowball",
      kind: "reference",
      note: "Genex lists the game and its multiplayer objective. The creator identifies Three.js and a real-time multiplayer build.",
    },
    source: {
      label: "Open game",
      url: "https://genex.games/snowball",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://genex.games/snowball",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "13c76ac7",
      sourceDate: "2026-11-04",
      importedAt: "2026-11-27",
      sha256:
        "8d3d2ff60f74356851848d9bdefe0da2934b1107fd44c70b71d844ef47269376",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://genex.games/snowball",
    },
  },
  {
    id: "threejsai-unfold-the-duo",
    title: "Unfold the Duo",
    description:
      "Open and shut a simulated folding phone to build a fold count and unlock achievements.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Complete the first full fold and watch the counter update."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/slava-volkov-robot-100-000-folds/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://unfold-the-duo.genex.technology/?mode=fold",
      kind: "reference",
      note: "The official game URL opens the fold-count mode.",
    },
    source: {
      label: "Open game",
      url: "https://unfold-the-duo.genex.technology/?mode=fold",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/buzzybats/status/2117241006546387304",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "70ee88b1",
      sourceDate: "2026-11-02",
      importedAt: "2026-11-27",
      sha256:
        "c5ef7a47e4e6068514971a3deb6434fb0708e5b0fab77cdb5cfc6924a73ef176",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://unfold-the-duo.genex.technology/?mode=fold",
    },
  },
  {
    id: "threejsai-pw-learn-tokyo",
    title: "PW Learn: Tokyo",
    description:
      "Explore a pixel-art city and take on small neighborhood quests and minigames.",
    engine: "Canvas 2D · Pixel Plays",
    track: "2d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Speak to a shopkeeper and search nearby streets for a missing object.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/vivienna-btc-claude-three/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://parallel-world-cities-opening.vercel.app/explore",
      kind: "reference",
      note: "The published page contains playable quest and minigame logic and credits a top-down pixel renderer. The original ThreeJSAI description refers to a 3D experience, which differs from the inspected release.",
    },
    source: {
      label: "Open game",
      url: "https://parallel-world-cities-opening.vercel.app/explore",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://parallel-world-cities-opening.vercel.app/explore",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "4d2a669b",
      sourceDate: "2026-11-01",
      importedAt: "2026-11-27",
      sha256:
        "7f394548e51c1947dc23fb0eb1418acc7b8b84589145511043554a9f8d6a6bf9",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://parallel-world-cities-opening.vercel.app/explore",
    },
  },
  {
    id: "threejsai-bounce",
    title: "BOUNCE",
    description:
      "Move walls in a 3D puzzle scene to redirect light and bring flowers to life.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse: "The author discloses generated cover artwork and page copy.",
    steps: ["Move a wall and observe how the new light path affects a flower."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/lightmaps-on-the-web-usually-meant-an/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://oddjolt.itch.io/bounce",
      kind: "reference",
      note: "The author’s itch.io page embeds an HTML5 build and says it needs WebGPU. ThreeJSAI describes its Three.js lightmap update.",
    },
    source: {
      label: "Open game",
      url: "https://oddjolt.itch.io/bounce",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://oddjolt.itch.io/bounce",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "c809166e",
      sourceDate: "2026-10-31",
      importedAt: "2026-11-27",
      sha256:
        "eb399d62bce1141baaea9a8a19e7f39c2d612d2e3e0a872ce163b1dae5d6abe4",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://oddjolt.itch.io/bounce",
    },
  },
  {
    id: "threejsai-skyshard",
    title: "Skyshard",
    description:
      "Explore a 3D voxel world by running, jumping and gliding, with gathering and crafting along the way.",
    engine: "Three.js r128",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Gain height and try gliding to a landmark you cannot reach by jumping.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/hasibul-hasan-3-hours-to-build-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://mdhasibul35.github.io/skyshard/",
      kind: "reference",
      note: "The author-hosted page loads a Three.js r128 build and lists keyboard and mouse controls.",
    },
    source: {
      label: "Open game",
      url: "https://mdhasibul35.github.io/skyshard/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/mdhasibul35/skyshard",
      note: "The inspected public repository contains the browser game in a single HTML file and has no visible license file.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a7301ed1",
      sourceDate: "2026-10-30",
      importedAt: "2026-11-27",
      sha256:
        "793f09a6ad03907b09e99dbdea452583eb057896be9cc8be27cc416badb49872",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://mdhasibul35.github.io/skyshard/",
    },
  },
  {
    id: "threejsai-spike-gp",
    title: "Spike GP",
    description:
      "Use cars to play volleyball in a lava arena, keeping the ball off your side without crossing the net.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Anticipate a falling ball and try to send it back over the net with a car.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/spike-gp-volleyball-played-by-cars-over/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://versezero.com/games/spike_gp",
      kind: "reference",
      note: "The game publisher describes the court, the car controls and the net boundary. The official Three.js account shared this build.",
    },
    source: {
      label: "Open game",
      url: "https://versezero.com/games/spike_gp",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://versezero.com/games/spike_gp",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "0a2e730c",
      sourceDate: "2026-10-30",
      importedAt: "2026-11-27",
      sha256:
        "d945950458ab73e7855fa3d67b73af6b11f1e319745e388d516db2348b6fc2f4",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://versezero.com/games/spike_gp",
    },
  },
  {
    id: "threejsai-dino-mall",
    title: "Dino Mall",
    description:
      "Race electric ride-on dinosaurs through a near-empty 1990s shopping mall, kicking rivals and scattering objects along the route.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Enter a race and see how kicking and destructible objects change your route through the food court.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/brian-gruber-saw-a-fountain-yesterday-and/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://dinomall.lol",
      kind: "reference",
      note: "The linked developer site is the full Dino Mall racing game and loads Three.js. The ThreeJSAI post covers its fountain simulation.",
    },
    source: {
      label: "Open game",
      url: "https://dinomall.lol",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://dinomall.lol/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "95d37ef1",
      sourceDate: "2026-10-29",
      importedAt: "2026-11-27",
      sha256:
        "ddf8d311acc3e44065d190504dee6b3aeb9ed8a720c4135424c509f562baa300",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://dinomall.lol",
    },
  },
  {
    id: "threejsai-donut-maker-3d",
    title: "Donut Maker 3D",
    description:
      "Draw a custom dough outline, fry it as a 3D donut, then decorate the result.",
    engine: "Three.js r128",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try two differently shaped outlines and compare how they expand in the fryer.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/todonero-s-donut-maker-3d-fry-and/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://x282665.com/games/donut-maker-3d/",
      kind: "reference",
      note: "The developer’s Japanese game page supplies the drawing-and-frying build and loads Three.js r128.",
    },
    source: {
      label: "Open game",
      url: "https://x282665.com/games/donut-maker-3d/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x282665.com/games/donut-maker-3d/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "19decabc",
      sourceDate: "2026-10-29",
      importedAt: "2026-11-27",
      sha256:
        "18b11858e0d226a7d7ca5cdba877d623c18ad1051013da724f53bb01773407ee",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://x282665.com/games/donut-maker-3d/",
    },
  },
  {
    id: "threejsai-hanko-uki",
    title: "Hanko-uki",
    description:
      "Dodge a descending Japanese rubber stamp in a short 3D arcade game.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Watch the stamp’s timing and try to move out of its landing area at the last moment.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/kei-furukawa-s-hanko-uki-escape-the/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://keifurukawafunnych.com/games/hanko-hankouki/",
      kind: "reference",
      note: "The developer’s Japanese game page is reachable and its HTML imports Three.js.",
    },
    source: {
      label: "Open game",
      url: "https://keifurukawafunnych.com/games/hanko-hankouki/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://keifurukawafunnych.com/games/hanko-hankouki/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "f47039fa",
      sourceDate: "2026-10-29",
      importedAt: "2026-11-27",
      sha256:
        "776f5a14fd7c26db1d9907aae251ad92f830ecac470ac2059d37b45df305e3c7",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://keifurukawafunnych.com/games/hanko-hankouki/",
    },
  },
  {
    id: "threejsai-saury-deboning",
    title: "Saury Deboning",
    description:
      "Prepare a grilled saury and draw out its backbone in one piece without breaking it.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Loosen the flesh with chopsticks, then try pulling at a steady angle.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/waqk-s-grilled-saury-game-pull-out/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://waqk.jp/sanma/",
      kind: "reference",
      note: "The developer documents phone and desktop access without an account. The game imports Three.js.",
    },
    source: {
      label: "Open game",
      url: "https://waqk.jp/sanma/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://waqk.jp/sanma/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "844a42b2",
      sourceDate: "2026-10-29",
      importedAt: "2026-11-27",
      sha256:
        "f7e33786a8259096c013590b424a23628b46b724b8fd474a9969050a20378bf9",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://waqk.jp/sanma/",
    },
  },
  {
    id: "threejsai-kappa-factory-boss-sauna",
    title: "Kappa Factory Boss Sauna",
    description:
      "Help a kappa factory boss relax in a sauna in a small 3D game.",
    engine: "Three.js r128",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try the sauna routine and check which interactions help the kappa relax.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/nishiibe-s-kappa-sauna-game-help-the/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://kappa.nishiibe.com/sauna/",
      kind: "reference",
      note: "The developer’s Japanese page publishes the game and loads Three.js r128.",
    },
    source: {
      label: "Open game",
      url: "https://kappa.nishiibe.com/sauna/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://kappa.nishiibe.com/sauna/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "bfc7edc0",
      sourceDate: "2026-10-29",
      importedAt: "2026-11-27",
      sha256:
        "e2def49e768235ee9f0c07af25cc69aa99dcaf92b165f5a9eb5f458858290ba1",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://kappa.nishiibe.com/sauna/",
    },
  },
  {
    id: "threejsai-tamago-kake-gohan",
    title: "Tamago Kake Gohan",
    description:
      "Crack an egg over rice, mix it and lift a bite, with the game scoring how carefully you complete the process.",
    engine: "Three.js r128",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try cracking the egg in one motion, then compare your final score on a second attempt.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/pokapoka-games-serious-tamago-kake-gohan-cooking/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://pokapoka.games/games/tamago-paka/",
      kind: "reference",
      note: "Pokapoka Games publishes the Japanese browser build without registration. The page loads Three.js r128.",
    },
    source: {
      label: "Open game",
      url: "https://pokapoka.games/games/tamago-paka/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://pokapoka.games/games/tamago-paka/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "4ffd0b61",
      sourceDate: "2026-10-29",
      importedAt: "2026-11-27",
      sha256:
        "26463c047661264e048bd3662627aeabd9eca6f1d525e02cf3f52136d067228d",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://pokapoka.games/games/tamago-paka/",
    },
  },
  {
    id: "threejsai-daikon-mukimuki",
    title: "Daikon Mukimuki",
    description:
      "Rotate a daikon while guiding a knife to peel a long, even ribbon without tearing it.",
    engine: "Three.js r149",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Keep the knife steady while rotating the radish and compare peeling lengths.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/shogo-oomori-s-daikon-peeling-game-for/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://mini.caen.games/daikon-mukimuki/",
      kind: "reference",
      note: "CAEN Games credits Shogo Oomori and links the direct 3D browser game. The direct page loads Three.js r149.",
    },
    source: {
      label: "Open game",
      url: "https://mini.caen.games/daikon-mukimuki/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://caen.games/daikon-mukimuki",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "3d3312fd",
      sourceDate: "2026-10-29",
      importedAt: "2026-11-27",
      sha256:
        "c9dd5fe49e49e77af55e725e68f6d7230ddb33a2932113632bf783e598108851",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://mini.caen.games/daikon-mukimuki/",
    },
  },
  {
    id: "threejsai-pancake-axel",
    title: "PANCAKE AXEL",
    description:
      "Cook and flip pancakes in a timed game, scoring aerial moves within sixty seconds.",
    engine: "Canvas 2D",
    track: "2d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Flip the first pancake and check how the landing affects the score.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/pancake-axel-a-60-second-pancake-flipping/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://cadmium2525.github.io/pancake/",
      kind: "reference",
      note: "The author-hosted Japanese page describes a sixty-second pancake routine. The game bundle creates a 2D canvas.",
    },
    source: {
      label: "Open game",
      url: "https://cadmium2525.github.io/pancake/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://cadmium2525.github.io/pancake/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "993c9d72",
      sourceDate: "2026-10-29",
      importedAt: "2026-11-27",
      sha256:
        "5ddc460ace4a7ea9f40b92d1042c0f765a4e11b23a919041ac08eacbcf4f54a2",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://cadmium2525.github.io/pancake/",
    },
  },
  {
    id: "threejsai-hyper-kawarawari",
    title: "Hyper Kawarawari",
    description:
      "Swipe downward to split a stack of roof tiles in a quick 3D arcade challenge.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Vary your swipe angle and compare how many tiles break."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/hyper-kawarawari-a-tile-breaking-karate-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://kawarawari.nog.cc/",
      kind: "reference",
      note: "The developer’s page describes the one-swipe challenge and identifies Three.js.",
    },
    source: {
      label: "Open game",
      url: "https://kawarawari.nog.cc/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://kawarawari.nog.cc/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "15232c9d",
      sourceDate: "2026-10-29",
      importedAt: "2026-11-27",
      sha256:
        "24dd9b788411ec2fbb5f8fb89ca5c6fcc0e3715aa45ec3f7f2b0c187b11ce3f8",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://kawarawari.nog.cc/",
    },
  },
  {
    id: "threejsai-the-thousand-plated",
    title: "The Thousand-Plated",
    description:
      "Inspect a 3D action RPG prototype whose combat loop revolves around gear drops, outfit changes and progression into deeper zones.",
    engine: "Three.js · WebGPU / WebGL 2",
    track: "3d",
    category: "community",
    aiUse:
      "The developer describes making concept art with Codex and modeling and rigging with Tripo before Blender cleanup.",
    steps: [
      "Watch the prototype capture and trace how a gear drop changes the character model.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/3d-indiegame-gamedev-tripoai-blender-threejs/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://senk.dev/en/works/thousand-armor",
      kind: "reference",
      note: "The developer’s project page shows work-in-progress captures and lists Three.js with a WebGL 2 fallback. No public launch is linked on that page.",
    },
    source: {
      label: "Open game",
      url: "https://senk.dev/en/works/thousand-armor",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://senk.dev/en/works/thousand-armor",
      note: "The creator’s record documents this game in development.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "25ad17bc",
      sourceDate: "2026-10-28",
      importedAt: "2026-11-27",
      sha256:
        "0ed6587072f232319177dcfce367da026c99dcd792cd1a90890e7ada12d9b5a9",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://senk.dev/en/works/thousand-armor",
    },
  },
  {
    id: "threejsai-pizza-making",
    title: "Pizza Making",
    description:
      "Stretch dough, bake it in a wood-fired oven, and slice a Neapolitan pizza in a four-stage browser game.",
    engine: "Three.js r128",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Shape the dough, then observe how you control the bake before slicing.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/pokapoka-games-serious-pizza-making-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://pokapoka.games/games/honki-pizza/",
      kind: "reference",
      note: "Pokapoka Games publishes the Japanese browser build without registration and loads Three.js r128.",
    },
    source: {
      label: "Open game",
      url: "https://pokapoka.games/games/honki-pizza/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://pokapoka.games/games/honki-pizza/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "bbc33611",
      sourceDate: "2026-10-28",
      importedAt: "2026-11-27",
      sha256:
        "68bfbba42bc1a415531363c213a33ea89bdd469d1debb8c560f5e1f6221efdb2",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://pokapoka.games/games/honki-pizza/",
    },
  },
  {
    id: "threejsai-hoppy-pogo",
    title: "HOPPY POGO",
    description:
      "Time bounces on a pogo stick to climb continuously and keep a combo alive in 3D.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Try to chain several landings and watch what breaks the combo."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/paguon-s-hoppy-pogo-a-combo-building/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://paguon.com/casualgame/hoppy-pogo/",
      kind: "reference",
      note: "The developer’s Japanese page provides a combo-based 3D game and loads Three.js.",
    },
    source: {
      label: "Open game",
      url: "https://paguon.com/casualgame/hoppy-pogo/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://paguon.com/casualgame/hoppy-pogo/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a64437d2",
      sourceDate: "2026-10-28",
      importedAt: "2026-11-27",
      sha256:
        "52373339a96166d8acf62bd0f10ea4b794a4696cb3c1d78c1ea80a11e990fef1",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://paguon.com/casualgame/hoppy-pogo/",
    },
  },
  {
    id: "threejsai-elderwake",
    title: "Elderwake",
    description:
      "Pilot an assault mech to defend a 3D Manhattan from giant kaiju.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try moving between city blocks and see how terrain affects the encounter with a kaiju.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/elderwake-a-mech-versus-kaiju-defense-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://elderwake-kaiju.vercel.app/",
      kind: "reference",
      note: "The author-hosted build describes its city-defense objective and imports the Three.js WebGPU renderer.",
    },
    source: {
      label: "Open game",
      url: "https://elderwake-kaiju.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://elderwake-kaiju.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "8b2b9402",
      sourceDate: "2026-10-27",
      importedAt: "2026-11-27",
      sha256:
        "f3944740e412295864fb2f956b4aaed544e44828cbae9054eada9180b6f92be1",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://elderwake-kaiju.vercel.app/",
    },
  },
  {
    id: "threejsai-road-thruster",
    title: "Road Thruster",
    description:
      "Race seven rivals along 3D walls, ceilings and twisting roads, using thrusters to jump, hover and boost.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Use a thruster boost to transfer from a wall to the next section of track.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/road-thruster-adds-a-race-against-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://versezero.com/games/road_thruster",
      kind: "reference",
      note: "The public game page lists solo play, party play and a finish-line goal. A multiplayer session has not been verified.",
    },
    source: {
      label: "Open game",
      url: "https://versezero.com/games/road_thruster",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://versezero.com/games/road_thruster",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "291fba51",
      sourceDate: "2026-10-27",
      importedAt: "2026-11-27",
      sha256:
        "46d066e74d793c79e95d1308c7f580ac9bc3bb339a55d990e4bd567a8353219c",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://versezero.com/games/road_thruster",
    },
  },
  {
    id: "threejsai-slop-singapore",
    title: "Slop Singapore",
    description:
      "Drive, cycle, walk or fly through a simulation of central Singapore with live left-side traffic and shifting weather.",
    engine: "Three.js · WebGPU · TSL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Pick two modes of transport and compare their view of the same route.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/slop-singapore-a-three-js-city-sim/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://zz85.github.io/slop-singapore/",
      kind: "reference",
      note: "The creator's repository identifies the Three.js WebGPURenderer and TSL stack, navigation, traffic and weather. The deployment serves the matching simulation interface.",
    },
    source: {
      label: "Open game",
      url: "https://zz85.github.io/slop-singapore/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/zz85/slop-singapore",
      note: "The repository identifies an MIT code license and a fork of Slop New York. Check map data and other attributions separately.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "cdc91268",
      sourceDate: "2026-10-27",
      importedAt: "2026-11-27",
      sha256:
        "052ead34e9aee6e5acb364f8410e80f86d7665f65f0737bd611a31fd43d2be60",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://zz85.github.io/slop-singapore/",
    },
  },
  {
    id: "threejsai-flying-car-simulator",
    title: "Flying Car Simulator",
    description:
      "Drive a roadster through a one-to-one Manhattan street map, then jump and switch to flight above the city's landmarks.",
    engine: "Three.js · WebGPU · TSL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Try the same journey at street level and in flight."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/flying-car-simulator-a-flying-roadster-over/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://flyingcarsimulator.io/",
      kind: "reference",
      note: "The launch page includes driving and flight controls, credits Slop New York as its base, and identifies Three.js, WebGPU and TSL. The linked upstream repository is a different project.",
    },
    source: {
      label: "Open game",
      url: "https://flyingcarsimulator.io/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://flyingcarsimulator.io/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "6095e084",
      sourceDate: "2026-10-26",
      importedAt: "2026-11-27",
      sha256:
        "a2ea35f86696be9237475ad03bad5e515ffe173a6680a62e292ff829c434fc29",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://flyingcarsimulator.io/",
    },
  },
  {
    id: "threejsai-street-racer",
    title: "Street Racer",
    description:
      "Explore open roads, enter street races and switch to a flying car in a browser driving game.",
    engine: "Three.js · Rapier",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Try a street race and then explore the roads in free driving."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/zero-install-3d-coastal-driving-game-set-along/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://streetracer.app/",
      kind: "reference",
      note: "The official app advertises races, open roads and flying cars and serves the game loader. The standalone project repository was not identified.",
    },
    source: {
      label: "Open game",
      url: "https://streetracer.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://streetracer.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "181dde98",
      sourceDate: "2026-10-25",
      importedAt: "2026-11-27",
      sha256:
        "71ded09cf7436c57ac6443bcd331aea3eb00b5ccb44054023c1e5fb1daf420de",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://streetracer.app/",
    },
  },
  {
    id: "threejsai-zero-to-gone",
    title: "Zero to Gone",
    description:
      "Keep a nighttime car chase going through rain-soaked Solana Bay. Longer, hotter pursuits earn money for repairs and faster cars.",
    engine: "Three.js · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare a short run with a longer pursuit before spending the winnings on repairs or upgrades.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/augustcastilio-develops-roadster-game-by-uniting-claude-opus/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://zero-to-gone.vercel.app/",
      kind: "reference",
      note: "The deployed game identifies Solana Bay, a pursuit economy and repairs in its metadata. Its delivered HTML includes Three.js rendering code.",
    },
    source: {
      label: "Open game",
      url: "https://zero-to-gone.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://zero-to-gone.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "4ae7d56c",
      sourceDate: "2026-10-25",
      importedAt: "2026-11-27",
      sha256:
        "fb5be62bbb29e9f57a440a8609b2fb6bbc124e60429acc2dbbd720c46c26e010",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://zero-to-gone.vercel.app/",
    },
  },
  {
    id: "threejsai-overfloor",
    title: "Overfloor",
    description:
      "Stay on the arena as tiles disappear and try to outlast the other players.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Anticipate which tiles will give way and take a route with multiple exits.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/overfloor-multiplayer-tile-based-3d-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://overfloor.dammafra.dev",
      kind: "reference",
      note: "The creator deployment identifies the tile-survival game and serves the application. Matchmaking and player availability were not exercised.",
    },
    source: {
      label: "Open game",
      url: "https://overfloor.dammafra.dev",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://overfloor.dammafra.dev",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "072d9efb",
      sourceDate: "2026-10-25",
      importedAt: "2026-11-27",
      sha256:
        "bba0673640f18ff53c2b2d175a9ba48be301fc5e554a5b6c6ffc2a24361298c5",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://overfloor.dammafra.dev",
    },
  },
  {
    id: "threejsai-tumblenook",
    title: "Tumblenook",
    description:
      "Flip wooden blocks according to row and column clues to reveal 75 hidden pictures across five seasons.",
    engine: "Three.js · nape-js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Solve a 5×5 puzzle from its clues and compare the mouse and touch controls if both are available.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/indie-3d-physics-marble-puzzle-game-created/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://newkrok.com/gamer-zone/tumblenook",
      kind: "reference",
      note: "NewKrok confirms 75 nonograms, mouse, touch and gamepad support, and a browser launch without sign-up. The author reserves code and asset rights and provides an embed option.",
    },
    source: {
      label: "Open game",
      url: "https://newkrok.com/gamer-zone/tumblenook",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://newkrok.com/gamer-zone/tumblenook",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a5c3e3ee",
      sourceDate: "2026-10-24",
      importedAt: "2026-11-27",
      sha256:
        "a74a8c275cda6fd84ca511270ba284707fe8cd178bd81406f290f7c07e12f8e3",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://newkrok.com/gamer-zone/tumblenook",
    },
  },
  {
    id: "threejsai-kid-goku-beyond-the-clouds",
    title: "Kid Goku: Beyond the Clouds",
    description:
      "An unofficial Dragon Ball fan game that takes Kid Goku from Mount Paozu to a rescue involving Bulma and the Power Pole.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Follow the opening route and identify how the game signals the move from traversal to rescue.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/kid-goku-beyond-the-clouds-a-dragon/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://app.usecrayon.ai/play/3a9001a5-28fa-4ae0-ba5c-3b068d1912a4",
      kind: "reference",
      note: "The public Crayon launch identifies the exact title. The catalog links the official Three.js account's showcase of this fan project. No project repository or rights to franchise assets were established.",
    },
    source: {
      label: "Open game",
      url: "https://app.usecrayon.ai/play/3a9001a5-28fa-4ae0-ba5c-3b068d1912a4",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://app.usecrayon.ai/play/3a9001a5-28fa-4ae0-ba5c-3b068d1912a4",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "ada6889d",
      sourceDate: "2026-10-23",
      importedAt: "2026-11-27",
      sha256:
        "268135022547d66c5014a22e3143dd3acfa1f011b30f348433524197d738839d",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage:
        "https://app.usecrayon.ai/play/3a9001a5-28fa-4ae0-ba5c-3b068d1912a4",
    },
  },
  {
    id: "threejsai-drivable-car-with-real-suspension-physics",
    title: "Drivable Car with Real Suspension Physics",
    description:
      "Drive a simulated Xiaomi SU7 Max and observe tire grip, load transfer and body movement under braking and cornering.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Brake in a straight line, then take a corner at a similar speed and compare the suspension movement.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/jingfu-design-s-drivable-xiaomi-su7-max/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://jingfu.design/work/car",
      kind: "reference",
      note: "Jingfu Design documents keyboard and touch input, WebGPU and hardware acceleration requirements, and the simulated handling effects.",
    },
    source: {
      label: "Open game",
      url: "https://jingfu.design/work/car",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://jingfu.design/work/car",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "96e1bef0",
      sourceDate: "2026-10-23",
      importedAt: "2026-11-27",
      sha256:
        "e9139bc6182bf832bd17a1997d58ecfe6d4f9ab0b9fb3361fc81ac6033051643",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://jingfu.design/work/car",
    },
  },
  {
    id: "threejsai-eastside-drift",
    title: "Eastside Drift",
    description:
      "Drift through the streets of Flat Bush in Auckland, with local roads, terrain, landmarks and in-car radio.",
    engine: "Three.js · Rapier",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Take one route normally, then repeat it while practicing drifting through its corners.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/eastside-drift-a-drift-game-on-the/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://eastside-drift.vercel.app/",
      kind: "reference",
      note: "The creator's deployment documents Flat Bush as the map and serves the title and loading screen. It references Rapier in delivered page assets.",
    },
    source: {
      label: "Open game",
      url: "https://eastside-drift.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://eastside-drift.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "c920f61e",
      sourceDate: "2026-10-23",
      importedAt: "2026-11-27",
      sha256:
        "efcfdd231efdea0bb8ec7510f52c30d5cb7bb8d409af3e2c23e84e1323fed6c3",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://eastside-drift.vercel.app/",
    },
  },
  {
    id: "threejsai-learn-to-park-step-by-step",
    title: "Learn to Park, Step by Step",
    description:
      "Practice parallel parking and reverse-bay parking with visual prompts that break each manoeuvre into stages.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Repeat a parking manoeuvre from the above and driver-seat views, then use the common-mistake option to compare the result.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/turning-the-painful-experience-of-failing-his-driving/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://sael.net/parking/",
      kind: "reference",
      note: "Ryan Sael's public simulator displays step-by-step prompts, view switches, and separate controls for correct and incorrect practice runs.",
    },
    source: {
      label: "Open game",
      url: "https://sael.net/parking/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://sael.net/parking/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "070f6c68",
      sourceDate: "2026-10-22",
      importedAt: "2026-11-27",
      sha256:
        "cb4c863a75a9f9b8d2bbffa106f978d536541e838b51de3348857c1e1ca98956",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://sael.net/parking/",
    },
  },
  {
    id: "threejsai-turkish-ice-cream-3d",
    title: "Turkish Ice Cream 3D",
    description:
      "Keep a cone away from a customer by moving the vendor's hand. The customer adds faster grabs and feints as you survive.",
    engine: "Three.js r128 · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Watch the customer's wind-up and change direction as the grab starts.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/todonero-s-turkish-ice-cream-3d-dodge/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://x282665.com/games/turkish-ice-cream-3d/",
      kind: "reference",
      note: "Todonero's release explains the escalating feints, timer, local high score, and keyboard, mouse and touch inputs. The launched HTML imports Three.js r128.",
    },
    source: {
      label: "Open game",
      url: "https://x282665.com/games/turkish-ice-cream-3d/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x282665.com/games/turkish-ice-cream-3d/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "44e76c63",
      sourceDate: "2026-10-22",
      importedAt: "2026-11-27",
      sha256:
        "8eaf337146a0dafe49dcbb0bc42502163a41b594686cacb1ef88dddde511c0ee",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://x282665.com/games/turkish-ice-cream-3d/",
    },
  },
  {
    id: "threejsai-bitumen-reborn",
    title: "Bitumen: Reborn",
    description:
      "Race bots to earn coins, or challenge friends in an arcade browser driving game.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Try the bot race first, then compare the setup in a friend race."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/arcade-inspired-3d-racing-minigame-engineered-in-threejs/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://bitumen.prince-the.dev",
      kind: "reference",
      note: "The developer URL serves the official game app and describes bot and friend races. Multiplayer availability was not exercised.",
    },
    source: {
      label: "Open game",
      url: "https://bitumen.prince-the.dev",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://bitumen.prince-the.dev",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "1d8934b0",
      sourceDate: "2026-10-22",
      importedAt: "2026-11-27",
      sha256:
        "7d36077afd9ca2b64b8768f4b92976956e0fcd3cf4aa1e4f245d6030068b947d",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://bitumen.prince-the.dev",
    },
  },
  {
    id: "threejsai-high-speed-pursuit",
    title: "High Speed Pursuit",
    description:
      "Keep a first-person drive going through neon Los Angeles while police pursue your car. The publishing page ranks runs by score.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The GameFoundry publication identifies the project as made with its Prompt → Browser Game flow. It does not name the model.",
    steps: [
      "Try staying out of collisions on successive sections and compare how the score changes.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/high-speed-pursuit-a-first-person-police/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.gamefoundry.net/creations/cmvb3ti5r0006vybxxmmng3d4",
      kind: "reference",
      note: "The GameFoundry publication identifies Outrunner as the creator, a browser game, a score leaderboard and use of Prompt → Browser Game. No specific model or source repository was identified.",
    },
    source: {
      label: "Open game",
      url: "https://www.gamefoundry.net/creations/cmvb3ti5r0006vybxxmmng3d4",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.gamefoundry.net/creations/cmvb3ti5r0006vybxxmmng3d4",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "b4577744",
      sourceDate: "2026-10-22",
      importedAt: "2026-11-27",
      sha256:
        "16c4904dbac5f38ca9b7549bd73f5877012448beb11ea688cc98e8a6a23dcfd4",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage:
        "https://www.gamefoundry.net/creations/cmvb3ti5r0006vybxxmmng3d4",
    },
  },
  {
    id: "threejsai-toothpaste-tower",
    title: "Toothpaste Tower",
    description:
      "Squeeze a tube and steer it sideways to stack toothpaste on a toothbrush. The hanging paste swings and can collapse the tower.",
    engine: "Three.js · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Move the tube before the paste has swung back, then compare how centrally it lands.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/hedorobomb-s-toothpaste-tower-a-stacking-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://games.hedorobomb.com/hamigaki-game/",
      kind: "reference",
      note: "The creator's release documents the hold-and-drag mechanic, centimetre scoring and a daily ranking.",
    },
    source: {
      label: "Open game",
      url: "https://games.hedorobomb.com/hamigaki-game/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://hedorobomb.com/game/hamigaki-game/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "8d117120",
      sourceDate: "2026-10-22",
      importedAt: "2026-11-27",
      sha256:
        "a364eadb0d979f20cc232e29bad7559be03f142080a4b078ff5d0cd02050a13a",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://games.hedorobomb.com/hamigaki-game/",
    },
  },
  {
    id: "threejsai-roadster-hours",
    title: "Roadster Hours",
    description:
      "Build speed with a rocket-powered roadster and use jumps, flips and propulsion to link stunts on the new map.",
    engine: "Three.js · Crayon",
    track: "3d",
    category: "community",
    aiUse:
      "Aniket J credits Claude Opus 5.5, Crayon and Three.js in the release post.",
    steps: [
      "Approach the same jump twice and vary when you apply propulsion to compare the landing.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/this-browser-native-sports-car-racer-received/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://app.usecrayon.ai/play/0394c9e9-577c-4bfa-8baa-68860a3612fb",
      kind: "reference",
      note: "The creator's post links the exact Crayon build and describes a new map, revised propulsion and more stunts. The public build identifies itself as Roadster Hours.",
    },
    source: {
      label: "Open game",
      url: "https://app.usecrayon.ai/play/0394c9e9-577c-4bfa-8baa-68860a3612fb",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/aniketjart/status/2111987727067652561",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "0bc1187d",
      sourceDate: "2026-10-21",
      importedAt: "2026-11-27",
      sha256:
        "70c6b26e0a7cc39fcca58b8deab39a1c38617b1a20e4a04cfeacf8d039093e15",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage:
        "https://app.usecrayon.ai/play/0394c9e9-577c-4bfa-8baa-68860a3612fb",
    },
  },
  {
    id: "threejsai-project-endurance",
    title: "Project Endurance",
    description:
      "Drift and race a GT3 car on a rain-soaked circuit while the light changes and a classical soundtrack plays.",
    engine: "Three.js · WebGPU · TSL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Drive the same bend once with a clean line and once in a deliberate drift.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/celebrated-web3d-creator-anderson-mancini-unveiled-project-endurance/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://endurance-racing.vercel.app/",
      kind: "reference",
      note: "Anderson Mancini's deployment describes the rain circuit and identifies Three.js, TSL and WebGPU. The page asks for JavaScript and WebGPU.",
    },
    source: {
      label: "Open game",
      url: "https://endurance-racing.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://endurance-racing.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "4f02db35",
      sourceDate: "2026-10-21",
      importedAt: "2026-11-27",
      sha256:
        "1a49a68b97988ba5580523bf14a989c85833c0d6fb51bd3f7a0552ec4e717461",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://endurance-racing.vercel.app/",
    },
  },
  {
    id: "threejsai-the-inventor",
    title: "The Inventor",
    description:
      "Ride a monowheel through a Ludum Dare 60 world built around looping through yesterdays.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try the opening route and see how the monowheel changes the feel of moving through the world.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/dom-scholz-s-the-inventor-a-monowheel/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://dominikscholz.com/ld60",
      kind: "reference",
      note: "Dominik Scholz's browser release identifies the game, monowheel premise and Ludum Dare 60.",
    },
    source: {
      label: "Open game",
      url: "https://dominikscholz.com/ld60",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://dominikscholz.com/ld60",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "e6e1a606",
      sourceDate: "2026-10-20",
      importedAt: "2026-11-27",
      sha256:
        "3a6d82c00241acee13b736783fbc9ac509d0058bb48f0f02c0c4fdae91caf1d1",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://dominikscholz.com/ld60",
    },
  },
  {
    id: "threejsai-clip-clop",
    title: "Clip Clop",
    description:
      "Move a horse's four legs with separate controls to reach a 50-metre finish. A ghost shows your personal best and other events unlock after the first finish.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Alternate two legs quickly and compare the balance with moving one leg at a time.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/tsuyatsuyatt-s-horse-race-move-each-leg/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://tsuyatt.com/games/clip-clop/",
      kind: "reference",
      note: "The developer's page documents the four-leg input, falls, 50-metre time trials, ghosts and unlockable events.",
    },
    source: {
      label: "Open game",
      url: "https://tsuyatt.com/games/clip-clop/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://tsuyatt.com/games/clip-clop/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "69e05cab",
      sourceDate: "2026-10-20",
      importedAt: "2026-11-27",
      sha256:
        "f33680cbf7cd943f85f9129099335e77b297de929e9b1072ce1ca6090614b2bb",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://tsuyatt.com/games/clip-clop/",
    },
  },
  {
    id: "threejsai-horizon",
    title: "Horizon",
    description:
      "Take a quiet drive through endless countryside. Switch to the interior camera to watch passing rain and listen to the in-car playlist.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Switch between the outside and interior cameras and compare visibility in rain.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/zavrenn-s-horizon-a-quiet-endless-driving/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://horizon.zavrenn.chatgpt.site/",
      kind: "reference",
      note: "The author's launch and update posts link to the same game and document manual driving, the interior view, rain and music. Following the author's redirect returned the game's title and loader. Its opening responds differently to direct automated requests.",
    },
    source: {
      label: "Open game",
      url: "https://horizon.zavrenn.chatgpt.site/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/zavrenn/status/2115220406793572527",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "b8b9f9b9",
      sourceDate: "2026-10-19",
      importedAt: "2026-11-27",
      sha256:
        "859d6739558b576739760c159c98639b75a321e3d92c9ba1651dbcbf3f61ac4b",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://horizon.zavrenn.chatgpt.site/",
    },
  },
  {
    id: "threejsai-lost-marbles",
    title: "Lost Marbles",
    description:
      "Steer a marble through a fifty-player-style elimination race. Each checkpoint cuts the field and the survivors choose perks for the next stage.",
    engine: "Three.js · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare steering and jumping on a checkpoint section, then try a different perk.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/meticulai-s-lost-marbles-a-50-marble/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://meticulai.com/games/lost-marbles/",
      kind: "reference",
      note: "MeticulAi's public build provides course rules, keyboard and touch controls, and a Three.js import. The number describes the field, without independently confirming human player count.",
    },
    source: {
      label: "Open game",
      url: "https://meticulai.com/games/lost-marbles/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://meticulai.com/games/lost-marbles/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "c33a8deb",
      sourceDate: "2026-10-19",
      importedAt: "2026-11-27",
      sha256:
        "70028906feb6a6c4bcbe24c41a778a2bf7fcc7ea74c8b66e626ffe91575c81dc",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://meticulai.com/games/lost-marbles/",
    },
  },
  {
    id: "threejsai-floppy-outbreak",
    title: "Floppy Outbreak",
    description:
      "Control an inflatable tube character after a mall closes. Try tournament rounds or a free-for-all against shoppers and guards.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare how slow motion and grabbing change the first mall encounter.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/floppy-outbreak-a-tube-man-loose-in/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://floppiedanger.metalturtle.net/",
      kind: "reference",
      note: "The public game lists keyboard and touch interactions, tournament and free-for-all modes, and an in-game how-to screen.",
    },
    source: {
      label: "Open game",
      url: "https://floppiedanger.metalturtle.net/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://floppiedanger.metalturtle.net/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "216a4c88",
      sourceDate: "2026-10-19",
      importedAt: "2026-11-27",
      sha256:
        "184e5ec2fd76b3417cb86eb65fc9492093a52a5bdb531419cad6516ae3fcdc62",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://floppiedanger.metalturtle.net/",
    },
  },
  {
    id: "threejsai-zero-g",
    title: "Zero G",
    description:
      "Race an anti-gravity craft through a science-fiction city, leaning into corners and boosting to catch the pack.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare a lap on the racing line with one that saves boost until the exit of sharp turns.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/threejs-and-blender-zero-g-is-a-high/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://zero-g.andrewblumson.com/",
      kind: "reference",
      note: "Andrew Blumson's arcade confirms the anti-gravity race, cornering and boost. The linked launch page identifies the game.",
    },
    source: {
      label: "Open game",
      url: "https://zero-g.andrewblumson.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://andrewblumson.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "d39089c3",
      sourceDate: "2026-10-18",
      importedAt: "2026-11-27",
      sha256:
        "29020ae26ec7870dccd78719a6e126a6798a698313a01e2c718e8d2af830a789",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://zero-g.andrewblumson.com/",
    },
  },
  {
    id: "threejsai-test-drive",
    title: "Test Drive",
    description:
      "Drive a configurable car against the clock on a five-kilometre racing circuit, comparing your lap and sector times with the autopilot.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Take over from autopilot and compare lap deltas with and without a driving aid.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/ryan-sael-s-test-drive-race-the/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://sael.net/test-drive/",
      kind: "reference",
      note: "Ryan Sael's launch page shows the circuit, split times, autopilot, garage, and keyboard, controller and phone inputs.",
    },
    source: {
      label: "Open game",
      url: "https://sael.net/test-drive/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://sael.net/test-drive/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "b807a80b",
      sourceDate: "2026-10-18",
      importedAt: "2026-11-27",
      sha256:
        "a126f8b561eadcc45b487eef42aced520c2aba7943954d949f752f54b9adc03d",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://sael.net/test-drive/",
    },
  },
  {
    id: "threejsai-party-bash",
    title: "Party Bash",
    description:
      "Bump rivals and survive a rotation of short 3D party rounds for up to six players.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Play two minigames and compare which movement choices keep you alive longest.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/3d-hand-controlled-interactive-game-ai/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://wavedash.com/games/partybash",
      kind: "reference",
      note: "The Wavedash publication credits MyMoonEnt and documents the six-player game. Matchmaking and AI rivals were not run.",
    },
    source: {
      label: "Open game",
      url: "https://wavedash.com/games/partybash",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://wavedash.com/games/partybash",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "c8bae2ff",
      sourceDate: "2026-10-17",
      importedAt: "2026-11-27",
      sha256:
        "3e8f835b70b64c63cbddf82398d772d4c6f96dccdc1795b8ab5f2bab51fa0cb2",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://wavedash.com/games/partybash",
    },
  },
  {
    id: "threejsai-roadster-stunt-arena",
    title: "Roadster Stunt Arena",
    description:
      "Take a futuristic roadster around a neon stunt arena using thrusters, wall rides, mid-air flips and a checkpoint timer.",
    engine: "WebGL 2 browser game",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try one jump with and without hover thrust and compare the landing.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/synthesized-through-conversational-prompts-in-just-a-few/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://ragingbot.app/roadster",
      kind: "reference",
      note: "Aymeric Rabot's current deployment lists the stunt modes, a WebGL 2 requirement and a fan-made concept disclaimer.",
    },
    source: {
      label: "Open game",
      url: "https://ragingbot.app/roadster",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://ragingbot.app/roadster",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "86b67146",
      sourceDate: "2026-10-17",
      importedAt: "2026-11-27",
      sha256:
        "4ab4680a9511a8f2dadc503a140c803c27b4e77d84c04af629c0449ee5342a57",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://ragingbot.app/roadster",
    },
  },
  {
    id: "threejsai-the-last-era",
    title: "The Last Era",
    description:
      "Choose between human tribes and machine factions in a browser RPG with its own world and character creation.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare the two factions' introductions before creating a character.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/indie-developer-leveraged-webgpu-alongside-a-multi-threaded/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://thelastera.net",
      kind: "reference",
      note: "The public Turkish-language client displays faction choice and character creation. World entry requires creating or signing into an account.",
    },
    source: {
      label: "Open game",
      url: "https://thelastera.net",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://thelastera.net",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "1584d102",
      sourceDate: "2026-10-16",
      importedAt: "2026-11-27",
      sha256:
        "54fa97aa0757000cc52bd48eee20442a31f31ae9d0101f00f0ad025ef7e80225",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://thelastera.net",
    },
  },
  {
    id: "threejsai-fluxar-black-orbit",
    title: "FLUXAR: Black Orbit",
    description:
      "Fly a Viper craft through a coastal corridor, evade incoming threats with a burst manoeuvre and recover flux before the mission timer ends.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare the effect of normal movement and a vector burst while navigating the opening corridor.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/engineered-in-webgpu-fluxar-black-orbit/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://fluxar.app",
      kind: "reference",
      note: "The developer deployment identifies the mission, launch menu, timer and named flight controls. The published HTML did not identify the renderer.",
    },
    source: {
      label: "Open game",
      url: "https://fluxar.app",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://fluxar.app",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "ebb123a6",
      sourceDate: "2026-10-16",
      importedAt: "2026-11-27",
      sha256:
        "d67a6b60021b13dac7ffa6c777a50c6a83d9d00338df795a1e707cceb600a514",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://fluxar.app",
    },
  },
  {
    id: "threejsai-planetary-defender-nuke-edition",
    title: "Planetary Defender: Nuke Edition",
    description:
      "Defend six cities with a single turret against waves from an alien mothership, aiming for a high score.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The game was published via GameFoundry's Prompt → Browser Game flow. No model was named.",
    steps: [
      "Track the next two threats and decide which city to protect first.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/planetary-defender-nuke-edition-a-free-arcade/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.gamefoundry.net/creations/cmuvwvz6f0001cv4p4kuausdt?version=staged",
      kind: "reference",
      note: "GameFoundry identifies IronDome as the maker and documents the browser game and leaderboard. Its publication records the Prompt → Browser Game workflow without a model name.",
    },
    source: {
      label: "Open game",
      url: "https://www.gamefoundry.net/creations/cmuvwvz6f0001cv4p4kuausdt?version=staged",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.gamefoundry.net/creations/cmuvwvz6f0001cv4p4kuausdt?version=staged",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "d140fbac",
      sourceDate: "2026-10-14",
      importedAt: "2026-11-27",
      sha256:
        "2237f9e7205b3814197e5aeff61998034d94255957ab691de56332c2fb94ffea",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage:
        "https://www.gamefoundry.net/creations/cmuvwvz6f0001cv4p4kuausdt?version=staged",
    },
  },
  {
    id: "threejsai-custom-robo-rainy-night",
    title: "Custom Robo: Rainy Night",
    description:
      "Pilot a small robot in a rainy arena, alternating shots, bombs and dashes in a fan-made Custom Robo demo.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Use a dash to change your position, then compare how shots and bombs control the space.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/roberottt-s-custom-robo-rainy-night-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://customrobo.vercel.app/",
      kind: "reference",
      note: "The author names the fan inspiration, supplies a browser launch, lists actions and imports Three.js. Franchise asset reuse rights were not established.",
    },
    source: {
      label: "Open game",
      url: "https://customrobo.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://customrobo.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "06d72af2",
      sourceDate: "2026-10-12",
      importedAt: "2026-11-27",
      sha256:
        "0d48e127ce1e7c5123b1a9e8ccd838e40d1848c4857377a0d1434c4a820ad4bf",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://customrobo.vercel.app/",
    },
  },
  {
    id: "threejsai-no-time-to-waste",
    title: "No Time To Waste",
    description:
      "Race a bicycle delivery to El Faro, using jumps, crouches and boosts to avoid construction obstacles before time runs out.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare a close pass with a jump over a barrier and see how both affect speed and score.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/no-time-to-waste-a-bike-courier/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://arcadia-17122591106.us-west1.run.app/retro-bike/",
      kind: "reference",
      note: "The public build exposes the delivery objective, timer, score and Spanish instructions for both touch and keyboard input.",
    },
    source: {
      label: "Open game",
      url: "https://arcadia-17122591106.us-west1.run.app/retro-bike/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://arcadia-17122591106.us-west1.run.app/retro-bike/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "336934bf",
      sourceDate: "2026-10-12",
      importedAt: "2026-11-27",
      sha256:
        "a22ae3e985b98aeab1ee50da3f7f350c0f313fb5e1f18282877bed064e7283e2",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://arcadia-17122591106.us-west1.run.app/retro-bike/",
    },
  },
  {
    id: "threejsai-operation-elsewhere",
    title: "Operation Elsewhere",
    description:
      "Hold a single arena against endless waves in a two-player, shared-screen co-op prototype.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Coordinate coverage with a partner and switch sides between waves.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/operation-elsewhere-a-two-player-co-op/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://operationelsewhere.com/play/",
      kind: "reference",
      note: "The creator's website labels the available browser build a prototype and links it separately from the playtest mailing list.",
    },
    source: {
      label: "Open game",
      url: "https://operationelsewhere.com/play/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://operationelsewhere.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "51f02ed8",
      sourceDate: "2026-10-11",
      importedAt: "2026-11-27",
      sha256:
        "004c578149f8e11faa28fa9eb2be661fde0f9df69c88b94fb54a388104c044fc",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://operationelsewhere.com/play/",
    },
  },
  {
    id: "threejsai-midnight-apex",
    title: "Midnight Apex",
    description:
      "Race four AI rivals around a rain-soaked downtown circuit, using drifting, nitrous and slipstream over three laps.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Save a nitrous boost for the straight and compare it with boosting immediately after a drift.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/midnight-apex-a-neon-night-racing-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://genex.games/midnight-apex",
      kind: "reference",
      note: "The creator's Genex page confirms the three-lap format, four AI rivals, procedural meshes and sound, and desktop-preferred keyboard or gamepad controls.",
    },
    source: {
      label: "Open game",
      url: "https://genex.games/midnight-apex",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://genex.games/midnight-apex",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "b0d5fff4",
      sourceDate: "2026-10-11",
      importedAt: "2026-11-27",
      sha256:
        "65e29e73313c8893d99e5efe2352bb7404b8475c850bc5de2d5086600b58aabc",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://genex.games/midnight-apex",
    },
  },
  {
    id: "threejsai-aeloria",
    title: "Aeloria",
    description:
      "Fly a winged mount through a seed-generated landscape, collect drift seeds, and race through rings between floating mountains.",
    engine: "Three.js · React Three Fiber",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Start the ring race and compare diving for speed with flapping to regain height.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/i-asked-claude-opus-5-5-to-build/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://aeloria.pokeable.app/",
      kind: "reference",
      note: "The developer documents the flight model, timed ring race, generated content and keyboard, touch and gamepad controls. The matching browser deployment serves the application.",
    },
    source: {
      label: "Open game",
      url: "https://aeloria.pokeable.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/0xRhinoX/aeloria",
      note: "The creator publishes the source with MIT code terms and excludes the Aeloria name and logo from that license.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "10eff1d1",
      sourceDate: "2026-10-09",
      importedAt: "2026-11-27",
      sha256:
        "ec002557d311e20736c3ac2b150ea598d6c9e8d6a6eaea4d0cbc071c9dda7c2b",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://aeloria.pokeable.app/",
    },
  },
  {
    id: "threejsai-train-driver-for-kids",
    title: "Train Driver for Kids",
    description:
      "Drive a train, stop on a station marker and perform the driver's safety checks before opening and closing doors.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try approaching a station twice with different braking points and compare the stopping accuracy.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/asobodesign-s-train-driver-simulator-for-kids/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://amix-design.com/tl/kids-g-train/",
      kind: "reference",
      note: "AMIX's public game documents precision stopping, signals, door operations and availability on computer, phone and tablet browsers.",
    },
    source: {
      label: "Open game",
      url: "https://amix-design.com/tl/kids-g-train/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://amix-design.com/tl/kids-g-train/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "6189650c",
      sourceDate: "2026-10-09",
      importedAt: "2026-11-27",
      sha256:
        "1330e38fbb66058a44801054c8c34a0c28211dd8a57314fcd4c18aa03741b760",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://amix-design.com/tl/kids-g-train/",
    },
  },
  {
    id: "threejsai-roboflow-fun-motion-arcade",
    title: "Roboflow Fun Motion Arcade",
    description:
      "Use body motion detected by a camera to play browser arcade challenges, with inference running on the device.",
    engine: "Browser 3D · RF-DETR · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "With camera access enabled, compare the movement needed to trigger two successive targets.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/game-developer-mirrash7-crafted-a-browser-native-kinect/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://mirrash7.github.io/Games/",
      kind: "reference",
      note: "The developer's public arcade and repository document on-device computer vision via WebGPU. Use of the motion games requires camera access. Camera and inference were not exercised.",
    },
    source: {
      label: "Open game",
      url: "https://mirrash7.github.io/Games/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/mirrash7/Games",
      note: "The public repository presents the arcade source. No explicit top-level license was identified in the inspected repository.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "c069db15",
      sourceDate: "2026-10-09",
      importedAt: "2026-11-27",
      sha256:
        "6689530ccc8e59290b0948f368001a6ee6461e38c60fb7301b93b95b2522050e",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://mirrash7.github.io/Games/",
    },
  },
  {
    id: "threejsai-new-rad-city",
    title: "New Rad City",
    description:
      "Explore a post-nuclear Manhattan in 1989, starting beneath the Municipal Building and using goggles and in-world interactions.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Use the goggles in the opening area and compare what the ordinary view exposes.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/chris-first-s-new-rad-city-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://newrad.city/",
      kind: "reference",
      note: "The developer's public launch shows the opening premise, movement and interaction controls, and a desktop keyboard-and-mouse requirement.",
    },
    source: {
      label: "Open game",
      url: "https://newrad.city/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://newrad.city/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "124d5562",
      sourceDate: "2026-10-08",
      importedAt: "2026-11-27",
      sha256:
        "2da6418113811c627528612d5123c7e6af7a58b36c90620a628bb240591e4505",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://newrad.city/",
    },
  },
  {
    id: "threejsai-freeskater-io",
    title: "Freeskater.io",
    description:
      "Skate with other players as animal characters and build your own skate parks in the browser.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try a line in an existing park, then build a short run of obstacles of your own.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/endel-s-freeskater-io-a-multiplayer-skateboarding/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://tailgrab.io/",
      kind: "reference",
      note: "The deployed game calls itself Freeskater.io and advertises multiplayer skating and park creation. Service and player availability were not exercised.",
    },
    source: {
      label: "Open game",
      url: "https://tailgrab.io/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://tailgrab.io/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "3247ff87",
      sourceDate: "2026-10-08",
      importedAt: "2026-11-27",
      sha256:
        "a7fd53402fc5413408a8634ddaf3cbc68c99fff1f92c79b3bd06bbc9829b40f8",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://tailgrab.io/",
    },
  },
  {
    id: "threejsai-rakugaki-fighter",
    title: "Rakugaki Fighter",
    description:
      "Draw a fighter, turn it into a 3D character and duel the CPU. Shape, stamina and blocking change how an exchange plays out.",
    engine: "Three.js r128 · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Draw two very different silhouettes and compare their attacks and stamina use.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/todonero-s-rakugaki-fighter-where-your-doodles/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://x282665.com/games/rakugaki-fighter/",
      kind: "reference",
      note: "Todonero's release documents the drawing-to-fighter mechanic and desktop and mobile controls. The HTML imports Three.js r128.",
    },
    source: {
      label: "Open game",
      url: "https://x282665.com/games/rakugaki-fighter/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x282665.com/games/rakugaki-fighter/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "9e195be9",
      sourceDate: "2026-10-07",
      importedAt: "2026-11-27",
      sha256:
        "15bdfad6f5797f8d9054c211cb0db768230d234f4999ed379f9ad0e1c7286dbf",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://x282665.com/games/rakugaki-fighter/",
    },
  },
  {
    id: "threejsai-psec-99",
    title: "PSEC-99",
    description:
      "Pilot a craft over a retro-style planet in an unofficial 3D tribute to Parsec, drawn by a C# pixel-buffer renderer.",
    engine: "C# · .NET WebAssembly · OpenSilver",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare the ground profile and HUD while flying at two different heights.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/we-tried-turning-a-1982-ti-99-4a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://psec99.xaml.cloud/",
      kind: "reference",
      note: "OpenSilver's team identifies the browser game and explains its C#, WebAssembly and XAML renderer. The team also links editable source and states it is MIT licensed.",
    },
    source: {
      label: "Open game",
      url: "https://psec99.xaml.cloud/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://xaml.io/s/Samples/PSEC-99?autorun=true",
      note: "The OpenSilver team describes the editable project as MIT licensed. The XAML.io source editor was not independently inspected.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "682e9fa1",
      sourceDate: "2026-10-06",
      importedAt: "2026-11-27",
      sha256:
        "407475f538b6adacfcc42c5fb5b3ab36648653210ec960f04b078ff25b29f5e1",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://psec99.xaml.cloud/",
    },
  },
  {
    id: "threejsai-glassjaw",
    title: "GlassJaw",
    description:
      "Fight timed kickboxing rounds with separate head, body and leg condition, and keep progress in an exportable local save.",
    engine: "Three.js · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Compare how body and leg strikes affect the opponent's condition over one round.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/glassjaw-a-kickboxing-game-in-the-browser/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://glassjaw-kickboxing.vercel.app/",
      kind: "reference",
      note: "The launch page displays the kickboxing HUD and local save transfer controls. Its delivered HTML imports Three.js.",
    },
    source: {
      label: "Open game",
      url: "https://glassjaw-kickboxing.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://glassjaw-kickboxing.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "bffbe6b4",
      sourceDate: "2026-10-05",
      importedAt: "2026-11-27",
      sha256:
        "b4f520e485e0e4066be441da3f1a6b1f2dc098922b258ff84b974ef3222c61d3",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://glassjaw-kickboxing.vercel.app/",
    },
  },
  {
    id: "threejsai-acrobatic-train",
    title: "Acrobatic Train",
    description:
      "Switch a train's front and rear bogies independently across three tracks to collect points and avoid obstacles.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/todonero-s-acrobatic-train-switch-the-front/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://x282665.com/games/acrobatic-train/",
      kind: "reference",
      note: "Creator: Todonero. The author’s Japanese game page includes separate controls for the front and rear bogies.",
    },
    source: {
      label: "Open game",
      url: "https://x282665.com/games/acrobatic-train/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x282665.com/games/acrobatic-train/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "63e13bac",
      sourceDate: "2026-10-04",
      importedAt: "2026-11-27",
      sha256:
        "0157fca83d0061b7bee50e3cadab5d8c819fae9bb6b956437d7a52bee5fe3e92",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://x282665.com/games/acrobatic-train/",
    },
  },
  {
    id: "threejsai-meatsport",
    title: "Meatsport",
    description:
      "Assemble a pit fighter from body parts, then see how its movement and attacks hold up in consecutive bouts.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/lcb-game-studio-s-meatsport-build-meat/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://meatsport.lcbgames.com/",
      kind: "reference",
      note: "Creator: LCB Game Studio. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://meatsport.lcbgames.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://meatsport.lcbgames.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "8795f116",
      sourceDate: "2026-10-04",
      importedAt: "2026-11-27",
      sha256:
        "e6c02dfcee7ed0c798a9536da57c11beb258461b0b50f3e78c262242d30d4ef9",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://meatsport.lcbgames.com/",
    },
  },
  {
    id: "threejsai-kingbots",
    title: "Kingbots",
    description:
      "Turn a stationary castle into a walking mech, fight creatures, and collect resources to expand the fortress.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/lcb-games-kingbots-turn-your-castle-into/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://kingbots.lcbgames.com/",
      kind: "reference",
      note: "Creator: LCB Game Studio. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://kingbots.lcbgames.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://kingbots.lcbgames.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "8e639b89",
      sourceDate: "2026-10-04",
      importedAt: "2026-11-27",
      sha256:
        "3414b8e50765c1561074b7aaa5633f79caaa13201f082aacc063e33eed83e592",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://kingbots.lcbgames.com/",
    },
  },
  {
    id: "threejsai-night-courier",
    title: "Night Courier",
    description:
      "Pick up deliveries and find your own route through an open city in this arcade driving game.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/danny-limanseta-s-night-courier-a-cozy/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://wavedash.com/games/night-courier",
      kind: "reference",
      note: "Creator: Danny Limanseta. The creator’s Wavedash release contains the browser player.",
    },
    source: {
      label: "Open game",
      url: "https://wavedash.com/games/night-courier",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://wavedash.com/games/night-courier",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "154f6a37",
      sourceDate: "2026-10-03",
      importedAt: "2026-11-27",
      sha256:
        "c97ed6dc01914bbed1cbf9b8443f5c668a2e0684b233ebe336abed6104bb5d09",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://wavedash.com/games/night-courier",
    },
  },
  {
    id: "threejsai-gyoko-drift",
    title: "GYOKO DRIFT",
    description:
      "Race a loaded fish-market cart while balancing corner speed against the risk of spilling the cargo.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/gyoko-drift-a-fish-market-cart-drift/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://amix-design.com/tl/tool-g-drift/",
      kind: "reference",
      note: "Creator: asobodesign / AMIX. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://amix-design.com/tl/tool-g-drift/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://amix-design.com/tl/tool-g-drift/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "458e1198",
      sourceDate: "2026-10-03",
      importedAt: "2026-11-27",
      sha256:
        "e141ef39a0a08fb312f81ff228eeca4f76cd1a778dfeb0f9957b52d0de935597",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://amix-design.com/tl/tool-g-drift/",
    },
  },
  {
    id: "threejsai-tonten-kanten",
    title: "Tonten Kanten!",
    description:
      "Carry boards, rotate them into position, and hammer them down to finish a bridge before the other builders.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/tonten-kanten-a-frantic-bridge-building-race/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://amix-design.com/tl/tool-g-tonten/",
      kind: "reference",
      note: "Creator: asobodesign / AMIX. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://amix-design.com/tl/tool-g-tonten/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://amix-design.com/tl/tool-g-tonten/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "b28fc163",
      sourceDate: "2026-10-03",
      importedAt: "2026-11-27",
      sha256:
        "eb06fb2ec69c5a0d566dd9e3b6401108db24fd37271aadb9713df463fdb35be2",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://amix-design.com/tl/tool-g-tonten/",
    },
  },
  {
    id: "threejsai-crazy-clankers",
    title: "Crazy Clankers",
    description:
      "Drive a robot taxi against the clock, balancing fare income against a rating that can end the run.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/ben-s-crazy-clankers-a-crazy-taxi/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://crazyclankers.com/",
      kind: "reference",
      note: "Creator: Ben (Scrubghetti). Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://crazyclankers.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://crazyclankers.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "639252a7",
      sourceDate: "2026-10-02",
      importedAt: "2026-11-27",
      sha256:
        "8f22336a79d72e93dccb36b3850c3e30c519004cb9a3b6c5d6de7b4e4155a8de",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://crazyclankers.com/",
    },
  },
  {
    id: "threejsai-mice-hockey",
    title: "Mice Hockey",
    description:
      "Play a fast three-on-three arcade hockey match with mouse teams.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/mice-hockey-a-3-on-3-arcade/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://wavedash.com/games/mice-hockey",
      kind: "reference",
      note: "Creator: portner. Portner’s Wavedash release contains the browser player.",
    },
    source: {
      label: "Open game",
      url: "https://wavedash.com/games/mice-hockey",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://wavedash.com/games/mice-hockey",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "6329d05c",
      sourceDate: "2026-10-01",
      importedAt: "2026-11-27",
      sha256:
        "8d148d49ab166bfa815cb30c689255b244a63adb2e77d8d5b1776fd337c67c48",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://wavedash.com/games/mice-hockey",
    },
  },
  {
    id: "threejsai-demolition-derby",
    title: "Demolition Derby",
    description:
      "Race and crash on a figure-eight track whose shared crossing brings the pack into conflict every lap.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The creator’s repository credits Claude Code for the implementation.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/demolition-derby-is-a-destruction-derby-style/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://drcollect.github.io/demolition-derby/",
      kind: "reference",
      note: "Creator: drcollect. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://drcollect.github.io/demolition-derby/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/drcollect/demolition-derby",
      note: "MIT code, including the game and tooling. The five Collect vehicle models and designs are excluded and remain all rights reserved.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "f58bcfef",
      sourceDate: "2026-10-01",
      importedAt: "2026-11-27",
      sha256:
        "ed5641aa9035e755a7361f5ddef191bd5b96f42a41086f2b5dd092caf4c07add",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://drcollect.github.io/demolition-derby/",
    },
  },
  {
    id: "threejsai-hitch-park",
    title: "Hitch & Park",
    description:
      "Reverse a trailer into a marked bay while compensating for the hitch angle.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/hitch-park-a-trailer-parking-simulator-in/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://newkrok.com/games/hitch-park/",
      kind: "reference",
      note: "Creator: Krisztian Somoracz / NewKrok. NewKrok’s browser game page lists keyboard, mouse, touch, and gamepad controls.",
    },
    source: {
      label: "Open game",
      url: "https://newkrok.com/games/hitch-park/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://newkrok.com/gamer-zone/hitch-park",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "6a3ca4e5",
      sourceDate: "2026-09-30",
      importedAt: "2026-11-27",
      sha256:
        "4d719dc68635ad2991ae3453c71f0415911dcf5702a6054357f5f3ee457dff55",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://newkrok.com/games/hitch-park/",
    },
  },
  {
    id: "threejsai-threejs-punk-drive",
    title: "Threejs-Punk Drive",
    description:
      "Race through a rain-soaked cyberpunk city and complete missions to unlock vehicles.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/creative-developer-anderson-mancini-launches-threejs-punk/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.threejspunk.com/",
      kind: "reference",
      note: "Creator: Anderson Mancini and Sunag. The author provides a desktop and mobile WebGPU release and linked development notes.",
    },
    source: {
      label: "Open game",
      url: "https://www.threejspunk.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://andersonmancini.dev/projects/threejs-punk",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "bd595fcb",
      sourceDate: "2026-09-28",
      importedAt: "2026-11-27",
      sha256:
        "7520983e65e37fdbd16e928142e7b5034262ff579f4fc93ec4b038d6f3d07311",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.threejspunk.com/",
    },
  },
  {
    id: "threejsai-shirokuro-tennis",
    title: "Shirokuro Tennis",
    description:
      "Return the ball while taking control of court squares. Flank opposing stones to flip them before time expires.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/shirokuro-tennis-a-tennis-and-reversi-mashup/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://amix-design.com/tl/tool-g-shirokuro/",
      kind: "reference",
      note: "Creator: asobodesign / AMIX. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://amix-design.com/tl/tool-g-shirokuro/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://amix-design.com/tl/tool-g-shirokuro/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "ec34c63f",
      sourceDate: "2026-09-28",
      importedAt: "2026-11-27",
      sha256:
        "0ad0a9224340d2cd0a6aaa6f2eee9eb3545574a48c520d0432b5b76a11fb28d1",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://amix-design.com/tl/tool-g-shirokuro/",
    },
  },
  {
    id: "threejsai-voxel-city",
    title: "Voxel City",
    description:
      "Break apart voxel-built city props and structures in a live sandbox that simulates individual blocks on the GPU.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/nybobs-launches-a-threejs-voxel-destruction-playground-paying/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://three-voxel-destruction.vercel.app/",
      kind: "reference",
      note: "Creator: nybobs. The Voxel City launch is a playable physics sandbox. The linked three-avbd repository documents its GPU solver and showcase, with no completeness claim for the deployed sandbox.",
    },
    source: {
      label: "Open game",
      url: "https://three-voxel-destruction.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://github.com/sbobyn/three-avbd",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "0d72b32c",
      sourceDate: "2026-09-28",
      importedAt: "2026-11-27",
      sha256:
        "87ec8942bb05afc1da239200b523dde5a99228653254568ce4e053f9c6a26fc7",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://three-voxel-destruction.vercel.app/",
    },
  },
  {
    id: "threejsai-threejs-cafe",
    title: "ThreeJS Café",
    description:
      "Explore a retro café whose arcade cabinets, darts board, and tabletop dice game can be played inside the world.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/mkcuriosity-opens-the-doors-to-threejs-cafe/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://threejscafe.com/",
      kind: "reference",
      note: "Creator: Mkcuriosity. The title page exposes controls for several game stations and recommends landscape orientation on phones.",
    },
    source: {
      label: "Open game",
      url: "https://threejscafe.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://threejscafe.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "116dd1de",
      sourceDate: "2026-09-28",
      importedAt: "2026-11-27",
      sha256:
        "e43989fc074416d18ff6d6402ae209075341e8659182a51ebd25dc554f9a5b40",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://threejscafe.com/",
    },
  },
  {
    id: "threejsai-wildbrush",
    title: "Wildbrush",
    description:
      "Explore a fantasy landscape and look for dungeons that interrupt free exploration with environmental puzzles.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/danny-limanseta-and-his-sons-vibe-code/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://wildbrush.vercel.app/",
      kind: "reference",
      note: "Creator: Danny Limanseta. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://wildbrush.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://wildbrush.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "7a2e77de",
      sourceDate: "2026-09-27",
      importedAt: "2026-11-27",
      sha256:
        "3c732a0e07142d5c62776b942e0df5549cf628575e8b9cad63087f963f8fcbf6",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://wildbrush.vercel.app/",
    },
  },
  {
    id: "threejsai-claybound",
    title: "Claybound",
    description:
      "Shape soft clay into climbable ramps and bridges to cross gaps in a 3D platforming course.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/claybound-is-a-tactile-clay-molding-browser/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://claybound-56949.web.app/",
      kind: "reference",
      note: "Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://claybound-56949.web.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://claybound-56949.web.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "eec3c4d1",
      sourceDate: "2026-09-26",
      importedAt: "2026-11-27",
      sha256:
        "8c7884d8e5e7366dff26e923c3f7b57a01bcb6f38204585ff6029b5977d5a843",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://claybound-56949.web.app/",
    },
  },
  {
    id: "threejsai-databallr-iso",
    title: "databallr ISO",
    description:
      "Play one-on-one street basketball built around crossover dribbles, jump-shot timing, and online matchmaking.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/databallr-officially-releases-databallr-iso-an-online-1v1/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://databallr.com/iso/v3/",
      kind: "reference",
      note: "Creator: databallr. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://databallr.com/iso/v3/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://databallr.com/iso/v3/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "fc850262",
      sourceDate: "2026-09-25",
      importedAt: "2026-11-27",
      sha256:
        "b48c487704ab1def943aa6e6c3423b087e134ca62553209b2f0f13878ec3b3cb",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://databallr.com/iso/v3/",
    },
  },
  {
    id: "threejsai-opus-5-5-nba-2k",
    title: "Opus 5.5 NBA 2K",
    description:
      "Practise solo dribbling, shots, layups, and dunks in a browser basketball arena.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/genex-s-opus-5-5-nba-2k/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://genex.games/opus-2k",
      kind: "reference",
      note: "Creator: Genex. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://genex.games/opus-2k",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://genex.games/opus-2k",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a3b6a98d",
      sourceDate: "2026-09-23",
      importedAt: "2026-11-27",
      sha256:
        "d7e9bac7b9a90e59837e7591ba12aeac28a23a6610070d2abe85daea4e071b3b",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://genex.games/opus-2k",
    },
  },
  {
    id: "threejsai-emberglass",
    title: "Emberglass",
    description:
      "Command units and manage a base in a browser real-time strategy game inspired by classic isometric RTS games.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/but-for-the-browser-in-3d/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://emberglass.mindblown.ai/",
      kind: "reference",
      note: "Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://emberglass.mindblown.ai/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://emberglass.mindblown.ai/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "0dfddaef",
      sourceDate: "2026-09-15",
      importedAt: "2026-11-27",
      sha256:
        "bbb2ef1872ce9ef242705d6b1f82dfec47278b0acab1fdd52d35a393506ac1d1",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://emberglass.mindblown.ai/",
    },
  },
  {
    id: "threejsai-3dtd",
    title: "3DTD",
    description:
      "Build defenses along real streets and adapt tower placement to the routes generated from an address you choose.",
    engine: "Three.js · 3DTilesRendererJS",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/3dtd-a-tower-defense-game-played-on/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://3dtd.sgeht.net/play/",
      kind: "reference",
      note: "Creator: Ingel81. The author’s browser preview is solo and requires a Cesium ion token and a desktop GPU. Co-op is provided in the desktop app.",
    },
    source: {
      label: "Open game",
      url: "https://3dtd.sgeht.net/play/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/ingel81/3dtd",
      note: "AGPL-3.0 game repository. Third-party assets, tiles, and required services have their own terms.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "0add0a27",
      sourceDate: "2026-09-14",
      importedAt: "2026-11-27",
      sha256:
        "62884ea431a4d93467390160065386ed54da73bac528947359db2c7c2ef0c3a8",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://3dtd.sgeht.net/play/",
    },
  },
  {
    id: "threejsai-golden-hour-gp",
    title: "Golden Hour GP",
    description:
      "Drive a browser racing circuit in a 3D prototype created as a model-building showcase.",
    engine: "Three.js · WebGL2",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/gpt-6-astra-built-this-web-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://golden-hour-gp.mindblown.ai/",
      kind: "reference",
      note: "Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://golden-hour-gp.mindblown.ai/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://golden-hour-gp.mindblown.ai/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "938e6398",
      sourceDate: "2026-09-07",
      importedAt: "2026-11-27",
      sha256:
        "4694155f436ea9c910a0b775170ffbe687987b3a704927eb17aee77f7bc0e11c",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://golden-hour-gp.mindblown.ai/",
    },
  },
  {
    id: "threejsai-polyverse-arena",
    title: "Polyverse: Arena",
    description:
      "Choose a class, dodge geometric bosses, and mix abilities and weapon modifications across waves.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/polyverse-arena-a-geometric-bullet-hell-roguelite/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://jetshen.itch.io/polyverse",
      kind: "reference",
      note: "Creator: jetshen. The creator’s itch.io page lists an HTML5 run control and labels the build a prototype.",
    },
    source: {
      label: "Open game",
      url: "https://jetshen.itch.io/polyverse",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://jetshen.itch.io/polyverse",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "1a7f5e0b",
      sourceDate: "2026-08-30",
      importedAt: "2026-11-27",
      sha256:
        "51d4735c2fed473137086c39766dd959d068f56327c95d9db0799d26fc6d0b06",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://jetshen.itch.io/polyverse",
    },
  },
  {
    id: "threejsai-survive-10-waves",
    title: "Survive 10 Waves",
    description:
      "Clear ten rounds in a shrinking arena, spend rewards between waves, and reach the extraction pad.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/survive-10-waves-an-arena-shooter-that/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.survive10waves.com/",
      kind: "reference",
      note: "Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://www.survive10waves.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.survive10waves.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "66e35005",
      sourceDate: "2026-08-29",
      importedAt: "2026-11-27",
      sha256:
        "94ecf9bf2957cfd5fe51517880ba30666eab497afae6d6333503e9220ab54a28",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.survive10waves.com/",
    },
  },
  {
    id: "threejsai-crumple",
    title: "Crumple",
    description:
      "Throw crumpled paper into bins, judging the arc and compensating for fans or other obstacles.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/crumple-a-first-person-paper-toss-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://scannertechs.com/games/crumple/",
      kind: "reference",
      note: "Creator: Scanner Techs. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://scannertechs.com/games/crumple/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://scannertechs.com/games/crumple/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "1d7949d6",
      sourceDate: "2026-08-29",
      importedAt: "2026-11-27",
      sha256:
        "0160958e7b5029af212475ffaca55234d5cb990fd9ab17d871fa5914d921217c",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://scannertechs.com/games/crumple/",
    },
  },
  {
    id: "threejsai-nordic",
    title: "Nordic",
    description:
      "Coordinate individual limbs to move a cross-country skier and hold a rhythm along snowy trails.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/nordic-by-sundaymondays-a-cross-country-skiing/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://sundaymondays.itch.io/nordic",
      kind: "reference",
      note: "Creator: SundayMondays. The creator’s itch.io page describes the browser controls and three modes, with optional multiplayer.",
    },
    source: {
      label: "Open game",
      url: "https://sundaymondays.itch.io/nordic",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://sundaymondays.itch.io/nordic",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "fe2339fb",
      sourceDate: "2026-08-28",
      importedAt: "2026-11-27",
      sha256:
        "4441b0f1f368fc02120755bd52bdebc08c5fed2ccdf5eddcb41e00cc30d92754",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://sundaymondays.itch.io/nordic",
    },
  },
  {
    id: "threejsai-vibe-basketball",
    title: "Vibe Basketball",
    description:
      "Switch between physical one-on-one street basketball and a three-point contest for up to four local players.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/bubuai-s-vibe-basketball-a-night-street/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://bubucn.com/en/ai-model-evals/vibe-basketball",
      kind: "reference",
      note: "Creator: Bubu Studio. Bubu Studio embeds the production build. The author specifies desktop keyboard or gamepad controls and no touch support.",
    },
    source: {
      label: "Open game",
      url: "https://bubucn.com/en/ai-model-evals/vibe-basketball",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://bubucn.com/en/ai-model-evals/vibe-basketball",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "2285060a",
      sourceDate: "2026-08-24",
      importedAt: "2026-11-27",
      sha256:
        "1fa4c3e6cbd2d0d51ba4260ccb150d1fe59af4211059e1141748918a9d638003",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://bubucn.com/en/ai-model-evals/vibe-basketball",
    },
  },
  {
    id: "threejsai-not-crazy-max-wasteland-wheels",
    title: "Not Crazy Max: Wasteland Wheels",
    description:
      "Drive and drift through a procedural wasteland, collect scrap, and repair or upgrade between incoming waves.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Start a run and collect scrap before opening the garage."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/not-crazy-max-a-procedural-wasteland-car/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://crazy-max.andriil.chatgpt.site/",
      kind: "reference",
      note: "Creator: Andrii Liubivyi. The link shared by Three.js resolved to the matching game interface. Direct requests to the deployment may encounter a verification screen.",
    },
    source: {
      label: "Open game",
      url: "https://crazy-max.andriil.chatgpt.site/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/threejs/status/2092016625482605022",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "30b0e5f9",
      sourceDate: "2026-08-24",
      importedAt: "2026-11-27",
      sha256:
        "9a02903913ad5b67eb688cc977aad2b320c82f83f729efdad0760662cb0fda0d",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://crazy-max.andriil.chatgpt.site/",
    },
  },
  {
    id: "threejsai-frontier",
    title: "FRONTIER",
    description:
      "Hold a position against successive waves in a voxel-styled 3D shooter with a shared leaderboard.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/filipz-s-frontier-a-voxel-wave-shooter/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://fffrontier.co/",
      kind: "reference",
      note: "Creator: filipz. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://fffrontier.co/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://fffrontier.co/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "012a83fa",
      sourceDate: "2026-08-22",
      importedAt: "2026-11-27",
      sha256:
        "0abc05f12527fd8ea70c19f3a99df257c425bd9f09653f0febc61e2e8d9d608b",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://fffrontier.co/",
    },
  },
  {
    id: "threejsai-off-road-earth",
    title: "Off Road Earth",
    description:
      "Explore real terrain in a customizable off-road truck or mountain bike, with time trials for a more structured route.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/off-road-earth-open-world-off-roading/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://offroadearth.com/",
      kind: "reference",
      note: "Creator: theshanergy. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://offroadearth.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://offroadearth.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "f4ae5f58",
      sourceDate: "2026-08-20",
      importedAt: "2026-11-27",
      sha256:
        "9cad0885aca6a744068b7594fe44b5b92c48f68efa8f5b66d322658f2ed9fc64",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://offroadearth.com/",
    },
  },
  {
    id: "threejsai-cosmo-arena",
    title: "Cosmo Arena",
    description:
      "Pilot a ship in a team space arena where survival matters because losing it ends your run.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/cosmo-arena-a-pvp-space-battle-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://cosmoarena.co/",
      kind: "reference",
      note: "Creator: Cosmo Arena. The title screen requires landscape orientation on phones. Online matches rely on the creator’s service.",
    },
    source: {
      label: "Open game",
      url: "https://cosmoarena.co/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://cosmoarena.co/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "da4a3c7c",
      sourceDate: "2026-08-20",
      importedAt: "2026-11-27",
      sha256:
        "b27e8c926193a70b336f617373d5592a73d45c5d742146af8e1ac025192feb13",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://cosmoarena.co/",
    },
  },
  {
    id: "threejsai-dirt-line",
    title: "DIRT LINE",
    description:
      "Clear motorcycle trials obstacles by shifting the rider's weight while timing throttle and braking.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/alex-st-louis-s-dirtline-a-browser/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://dirtline.pages.dev/",
      kind: "reference",
      note: "Creator: Alex St. Louis. The release lists keyboard and touch controls and includes a results panel for time and faults.",
    },
    source: {
      label: "Open game",
      url: "https://dirtline.pages.dev/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://dirtline.pages.dev/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a5779e62",
      sourceDate: "2026-08-19",
      importedAt: "2026-11-27",
      sha256:
        "59bf1dca591c1382bb310a5fa0f701832166ca0a495e417f10ffda70c1a19615",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://dirtline.pages.dev/",
    },
  },
  {
    id: "threejsai-hard-road",
    title: "Hard Road",
    description:
      "Drive long stretches through a post-apocalyptic Alaska as visibility changes with snow, rain, and the time of day.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/hard-road-a-post-apocalyptic-alaska-driving/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://hardroad.xyz/",
      kind: "reference",
      note: "Creator: Ciprian Popescu. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://hardroad.xyz/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://hardroad.xyz/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "257ba724",
      sourceDate: "2026-08-19",
      importedAt: "2026-11-27",
      sha256:
        "5224336ec7b0d96ff5414fdfd765e4d62f634bf1ba8184d24752791d08e04273",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://hardroad.xyz/",
    },
  },
  {
    id: "threejsai-metropolis",
    title: "Metropolis",
    description:
      "Lay out a city and observe how operating systems respond as the settlement expands.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/andrew-milich-s-metropolis-an-ai-built/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://metropolis-ten-gamma.vercel.app/",
      kind: "reference",
      note: "Creator: Andrew Milich. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://metropolis-ten-gamma.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://metropolis-ten-gamma.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "baca33c9",
      sourceDate: "2026-08-15",
      importedAt: "2026-11-27",
      sha256:
        "bb776cb4e5a4a2b086cce8b40c8d1aeccfb897b39c025d319576486be724270a",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://metropolis-ten-gamma.vercel.app/",
    },
  },
  {
    id: "threejsai-skate-dog",
    title: "Skate Dog",
    description:
      "Ride a dachshund through a stylized 3D skatepark and use its terrain to move between ramps and obstacles.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/skate-dog-a-boy-riding-a-dachshund/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://skate-dog.vercel.app/",
      kind: "reference",
      note: "Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://skate-dog.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://skate-dog.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "b168a23c",
      sourceDate: "2026-08-14",
      importedAt: "2026-11-27",
      sha256:
        "305dda449a3e54c2558e85f5ae7c7a632259e8769926c616692b8bafcda9b8fd",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://skate-dog.vercel.app/",
    },
  },
  {
    id: "threejsai-water-ring-toss-game",
    title: "Water Ring Toss Game",
    description:
      "Use two buttons to push floating rings onto pegs in a virtual version of the handheld water toy.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The author’s README attributes most code implementation to Opus 5 or Grok 4.6.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/water-ring-toss-the-retro-handheld-water/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://projects.arkon.digital/threejs/water-ring-toss-game/",
      kind: "reference",
      note: "Creator: Franky / Arkon. The creator’s deployment shows the two push controls and a drag-to-orbit camera.",
    },
    source: {
      label: "Open game",
      url: "https://projects.arkon.digital/threejs/water-ring-toss-game/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/franky-adl/water-ring-toss-game",
      note: "MIT project repository. The author credits separately sourced artwork for the sticker, which has its own terms.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "4d2e2ac3",
      sourceDate: "2026-08-14",
      importedAt: "2026-11-27",
      sha256:
        "770f4e28254058485288821a49b208e395ebd0a6537603056182b2efd0bd601b",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://projects.arkon.digital/threejs/water-ring-toss-game/",
    },
  },
  {
    id: "threejsai-skate",
    title: "Skate",
    description:
      "Ride a browser skate scene whose board physics and surroundings include a shader-driven water simulation.",
    engine: "React Three Fiber · GLSL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/problem-with-building-forge-is-that-i-can/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://skate.ui8.dev/",
      kind: "reference",
      note: "Creator: Dash Huang. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://skate.ui8.dev/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://skate.ui8.dev/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "d7bdc1aa",
      sourceDate: "2026-08-13",
      importedAt: "2026-11-27",
      sha256:
        "a3ff88c09eeaff4a426e07243124f25220f68135476f7185673eb79898a73408",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://skate.ui8.dev/",
    },
  },
  {
    id: "threejsai-euler-grill",
    title: "Euler Grill",
    description:
      "Inspect a rotating polyhedron, choose its Euler characteristic, and work toward a score of 100.",
    engine: "Three.js · Suica",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/pavel-boytchev-s-euler-grill-a-vr/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://boytchev.github.io/scorm/src/euler-grill/index.html",
      kind: "reference",
      note: "Creator: Pavel Boytchev. The module offers English, Bulgarian, Japanese and VR launch options. The site documents the scoring rules.",
    },
    source: {
      label: "Open game",
      url: "https://boytchev.github.io/scorm/src/euler-grill/index.html",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/boytchev/scorm/tree/main/src/euler-grill",
      note: "GPL-3.0 educational modules repository. Euler Grill is in src/euler-grill.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a400c69a",
      sourceDate: "2026-08-11",
      importedAt: "2026-11-27",
      sha256:
        "159685c6b7fed84f1cce93cde5dc117a5c4923b784db009e97e9abbbfe7ec841",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://boytchev.github.io/scorm/src/euler-grill/index.html",
    },
  },
  {
    id: "threejsai-doopies-line-rider",
    title: "Doopies Line Rider",
    description:
      "Draw a track for a Doopie, then run the simulation to guide it into a portal with 2D physics.",
    engine: "Three.js · The Sandbox",
    track: "2d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/hammy-s-doopies-line-rider-a-rainbow/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://studio.sandbox.game/play/7924599b-bf42-4961-8727-d2436ff971c3",
      kind: "reference",
      note: "Creator: Ricardo De Zoete. The creator links the project in Sandbox Studio and describes the track editor, portal and free mode.",
    },
    source: {
      label: "Open game",
      url: "https://studio.sandbox.game/play/7924599b-bf42-4961-8727-d2436ff971c3",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/RicardoDeZoete/status/2086816787283222759",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "0c9237d9",
      sourceDate: "2026-08-10",
      importedAt: "2026-11-27",
      sha256:
        "5f5b8df417e6db8853891ebc388c9aed36d7581f52910945bcfbad0143b64d99",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage:
        "https://studio.sandbox.game/play/7924599b-bf42-4961-8727-d2436ff971c3",
    },
  },
  {
    id: "threejsai-saasopoly",
    title: "SaaSopoly",
    description:
      "Buy software businesses on a board and try to finish with more recurring revenue than your opponents.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/saasopoly-monopoly-where-every-square-is-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://saasopoly.com/",
      kind: "reference",
      note: "Creator: Sven. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://saasopoly.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://saasopoly.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "8f5d9f07",
      sourceDate: "2026-08-09",
      importedAt: "2026-11-27",
      sha256:
        "96f42ee7bc355ec47bd3b71c3495b7d275e55795f3446e23656818fa59e5d759",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://saasopoly.com/",
    },
  },
  {
    id: "threejsai-sky-fang",
    title: "SKY FANG",
    description:
      "Fly a dragon through fixed routes, lock onto several targets at once, and face a boss at the end of each stage.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/yugiri-works-sky-fang-a-dragon-on/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://yugiriworks.itch.io/sky-fang",
      kind: "reference",
      note: "Creator: Yugiri Works. The itch.io release lists keyboard, mouse and gamepad controls.",
    },
    source: {
      label: "Open game",
      url: "https://yugiriworks.itch.io/sky-fang",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://yugiriworks.itch.io/sky-fang",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "50f7ff45",
      sourceDate: "2026-08-09",
      importedAt: "2026-11-27",
      sha256:
        "20563e935d2a74dacd5d35491ada557e9809de08f8070c414ef68e3141bf0286",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://yugiriworks.itch.io/sky-fang",
    },
  },
  {
    id: "threejsai-wyrmhole",
    title: "WYRMHOLE",
    description:
      "Move a snake across a puzzle floor and light the exit runes by arranging its body in the right places.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/wyrmhole-a-snake-puzzle-game-on-wavedash/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://wavedash.com/games/wyrmhole",
      kind: "reference",
      note: "Creator: Offline Human Studios. Offline Human Studios publishes the HTML5 player on Wavedash.",
    },
    source: {
      label: "Open game",
      url: "https://wavedash.com/games/wyrmhole",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://wavedash.com/games/wyrmhole",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "c49a673b",
      sourceDate: "2026-08-09",
      importedAt: "2026-11-27",
      sha256:
        "7696006b407fed0ab14c7136890dcaa06a0aa52e060ac25ae65dbce1cc5bf233",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://wavedash.com/games/wyrmhole",
    },
  },
  {
    id: "threejsai-herbal-space-program",
    title: "Herbal Space Program",
    description:
      "Build vehicles, fly missions, and learn the orbital mechanics needed to reach targets in a browser space program.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/simon-s-herbal-space-program-a-ksp/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://herbal-space-program.pages.dev/",
      kind: "reference",
      note: "Creator: Simon (planB2312). Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://herbal-space-program.pages.dev/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://herbal-space-program.pages.dev/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "f491b94d",
      sourceDate: "2026-08-09",
      importedAt: "2026-11-27",
      sha256:
        "018cd6e07e06baa93e84f58faae011593095970febe49f0afd0d6f6d8c131c32",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://herbal-space-program.pages.dev/",
    },
  },
  {
    id: "threejsai-ricochet-rascals",
    title: "Ricochet Rascals",
    description:
      "Fight in an arena with returning enchanted weapons and breakable cover, against bots or up to six local players.",
    engine: "The Sandbox",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/ricochet-rascals-hammy-s-game-jam-winner/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://studio.sandbox.game/play/49a240e6-bcdb-4d50-bb5b-26f3137701ee",
      kind: "reference",
      note: "Creator: HammyTheHamster. The Sandbox identifies and links the game in its Alpha Creator Game Jam showcase.",
    },
    source: {
      label: "Open game",
      url: "https://studio.sandbox.game/play/49a240e6-bcdb-4d50-bb5b-26f3137701ee",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.sandbox.game/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "b9515277",
      sourceDate: "2026-08-08",
      importedAt: "2026-11-27",
      sha256:
        "c0f75a6acd37afe28ad3c57da6b1bcce13f614d41f8e6499cbfcf4d1a73b39e4",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage:
        "https://studio.sandbox.game/play/49a240e6-bcdb-4d50-bb5b-26f3137701ee",
    },
  },
  {
    id: "threejsai-shiba-dash",
    title: "SHIBA DASH!!",
    description:
      "Race leash-pulling Shiba Inus through 3D courses and use collected coins for short bursts of speed.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/shiba-dash-a-shiba-inu-walking-race/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://amix-design.com/tl/tool-g-shiba/",
      kind: "reference",
      note: "Creator: asobodesign / AMIX. The author page offers touch controls and a mode for online racing.",
    },
    source: {
      label: "Open game",
      url: "https://amix-design.com/tl/tool-g-shiba/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://amix-design.com/tl/tool-g-shiba/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "1164d9c0",
      sourceDate: "2026-08-06",
      importedAt: "2026-11-27",
      sha256:
        "090d441d815ba3e458194cf054446bbe86d65cbcedd7a0a8922abebb95ae1515",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://amix-design.com/tl/tool-g-shiba/",
    },
  },
  {
    id: "threejsai-mecha-redline",
    title: "MECHA REDLINE",
    description:
      "Pilot a mech through a four-mission arcade campaign with dense projectile patterns and end-stage bosses.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The creator’s itch.io disclosure describes AI assistance with code, graphics, sound, and text.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/mecha-redline-a-ps1-style-arcade-mecha/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://kengoworks.itch.io/mecha-redline",
      kind: "reference",
      note: "Creator: kengoworks. The author’s itch.io release lists desktop keyboard and mouse. The page labels the code MIT, but it provides no separate source link.",
    },
    source: {
      label: "Open game",
      url: "https://kengoworks.itch.io/mecha-redline",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://kengoworks.itch.io/mecha-redline",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "dde23083",
      sourceDate: "2026-08-06",
      importedAt: "2026-11-27",
      sha256:
        "a848d7fc4784215e4787961365ebac733f441a9518b2d662884ab39d457ca5f3",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://kengoworks.itch.io/mecha-redline",
    },
  },
  {
    id: "threejsai-skate-c478c96a",
    title: "SKATE",
    description:
      "Use a 3D skatepark for browser trick runs, with a multiplayer option for skating alongside friends.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/genex-s-three-js-skate-game-adds/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://genex.games/skate",
      kind: "reference",
      note: "Creator: Genex. Genex’s launch page advertises online play and an invite control.",
    },
    source: {
      label: "Open game",
      url: "https://genex.games/skate",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://genex.games/skate",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "c478c96a",
      sourceDate: "2026-08-04",
      importedAt: "2026-11-27",
      sha256:
        "76a6d029a3e2d06e4626129d05be35bcd8742c65e94f4e95f233a5a0c3d0d0cb",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://genex.games/skate",
    },
  },
  {
    id: "threejsai-barnyard-defenders",
    title: "Barnyard Defenders",
    description:
      "Place farm-animal defenders to keep creatures from reaching the crops as waves arrive.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/barnyard-defenders-a-farm-defense-game-in/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://barnyarddefenders.com/",
      kind: "reference",
      note: "Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://barnyarddefenders.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://barnyarddefenders.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a2dea733",
      sourceDate: "2026-08-04",
      importedAt: "2026-11-27",
      sha256:
        "814e1947cfe2046be2fae5dbfda300f396f07c3886104d2c83087441c0015d8d",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://barnyarddefenders.com/",
    },
  },
  {
    id: "threejsai-king-s-gambit",
    title: "King's Gambit",
    description:
      "Play chess against an engine or a friend with a 3D board set inside a castle hall.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/king-cinematic-3d-chess-in-a-torch/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://medieval-3d-chess.rork.app/",
      kind: "reference",
      note: "Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://medieval-3d-chess.rork.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://medieval-3d-chess.rork.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "7bf7adb9",
      sourceDate: "2026-08-03",
      importedAt: "2026-11-27",
      sha256:
        "a681b74d6dea656f18a1dbeee2f09edbf2fd10bf8351c09dc12a9c5a5df9ff8f",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://medieval-3d-chess.rork.app/",
    },
  },
  {
    id: "threejsai-pileup",
    title: "PILEUP",
    description:
      "Survive a 90-second bug swarm where piled-up shells change the traversal routes across the arena.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/pileup-a-90-second-horde-arena-against/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://pileup-seven.vercel.app/",
      kind: "reference",
      note: "Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://pileup-seven.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://pileup-seven.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "6c246fbf",
      sourceDate: "2026-08-03",
      importedAt: "2026-11-27",
      sha256:
        "b6c3b1d7df12681e4fdeb2d1e801e805783752225d42c560cb16b25bb3f37f6e",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://pileup-seven.vercel.app/",
    },
  },
  {
    id: "threejsai-descent",
    title: "DESCENT",
    description:
      "Control a BMX rider on a downhill course and time your line through the terrain.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/vyom-s-descent-a-bmx-racer-built/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://bmx-racer.vercel.app/",
      kind: "reference",
      note: "Creator: Vyom. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://bmx-racer.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://bmx-racer.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "27668852",
      sourceDate: "2026-08-01",
      importedAt: "2026-11-27",
      sha256:
        "a6d252b11507513cf400a08496ae0942f7737b58ba21f832bb5a8e26a24d8419",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://bmx-racer.vercel.app/",
    },
  },
  {
    id: "threejsai-ink-tide",
    title: "INK TIDE",
    description:
      "Ride moving waves in a browser race where the water surface shapes your path.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/vyom-s-ink-tide-a-wave-racer/",
      kind: "disclosure",
    },
    demo: {
      label: "Play INK TIDE",
      url: "https://wave-racer.vercel.app/",
      kind: "playable",
      note: "Creator: Vyom. Fresh exact author HTML/app/three HTTP responses verified by hash and replayed at their exact author URLs in an isolated browser after the direct route fetch failed. Audio, voice and devices blocked before scripts. Natural countdown wait followed by one ordinary W press; speed display 0→4 in fictional game HUD, lap1/3 unchanged. No lap completion claim.",
    },
    source: {
      label: "Open game",
      url: "https://wave-racer.vercel.app/",
      scope: "unverified-project",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://wave-racer.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "3148cba1",
      sourceDate: "2026-07-31",
      importedAt: "2026-11-27",
      sha256:
        "04c6d71e6d9f3a1a0a28cf3275cb9a5500473e1355cb860fc5e5b0178f201cf5",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://wave-racer.vercel.app/",
    },
  },
  {
    id: "threejsai-nutso-cab-o",
    title: "Nutso Cab-O",
    description:
      "Pick up fares in New Apple City and race other taxi drivers to make more deliveries.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The creator discloses AI assistance with code, graphics, sound and text on the release page.",
    steps: [
      "Pick up a fare, drive to the destination, and check how the trip is scored.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/re-skob-s-nutso-cab-o-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://reskob.itch.io/nutso-cabo",
      kind: "reference",
      note: "Creator: RE:Skob. The creator’s HTML5 player exposes a reachable game frame. The separately listed download is unavailable. The project is still in development.",
    },
    source: {
      label: "Open game",
      url: "https://reskob.itch.io/nutso-cabo",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://reskob.itch.io/nutso-cabo/devlog/1628239/update-to-v0465",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a66213cc",
      sourceDate: "2026-07-31",
      importedAt: "2026-11-27",
      sha256:
        "3be84ba8f4e3a14224d2a12ea5d2a2789d477886178b3142128e52eae842f65f",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://reskob.itch.io/nutso-cabo",
    },
  },
  {
    id: "threejsai-lom-yen-room",
    title: "Lom Yen Room",
    description:
      "Turn fans on in a Thai room, fold paper planes, and see how the airflow changes their flight.",
    engine: "Three.js · TypeScript",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/riz-s-lom-yen-room-a-cozy/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.lomyenroom.com/",
      kind: "reference",
      note: "Creator: Riz. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://www.lomyenroom.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.lomyenroom.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "e1ec02fb",
      sourceDate: "2026-07-30",
      importedAt: "2026-11-27",
      sha256:
        "4d328e17c6b4b05892afb6d4a72a7422356436f371f9487eabed06ca018c7d35",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.lomyenroom.com/",
    },
  },
  {
    id: "threejsai-speedracer-horizon",
    title: "SPEEDRACER — Horizon",
    description:
      "Race a browser circuit while experimenting with weather, lighting, and different camera angles.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/rahil-bhansali-s-speedracer-horizon-built-with/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://speed-racer-ten.vercel.app/",
      kind: "reference",
      note: "Creator: Rahil Bhansali. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://speed-racer-ten.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://speed-racer-ten.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "d2ed266c",
      sourceDate: "2026-07-29",
      importedAt: "2026-11-27",
      sha256:
        "ec755a9cb9808a3a496e09792584f6d37489506b563944f5d3a5129dfb1bcdbe",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://speed-racer-ten.vercel.app/",
    },
  },
  {
    id: "threejsai-kart-royale",
    title: "Kart Royale",
    description:
      "Drift a kart around a seaside circuit to charge boosts and pass a full grid of competitors.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/ryan-campbell-s-kart-royale-a-seaside/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://official.homie.rocks/kart-royale/play?via=homie.rocks",
      kind: "reference",
      note: "Creator: Ryan Campbell. The original Homie deployment describes the game and embeds a launch player.",
    },
    source: {
      label: "Open game",
      url: "https://official.homie.rocks/kart-royale/play?via=homie.rocks",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://official.homie.rocks/kart-royale/play?via=homie.rocks",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "5e5f85a0",
      sourceDate: "2026-07-28",
      importedAt: "2026-11-27",
      sha256:
        "e036e735a945a27ab7d1ac7f0b5a72c45bf9392c2921714fc615dc6d402794a0",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://official.homie.rocks/kart-royale/play?via=homie.rocks",
    },
  },
  {
    id: "threejsai-starfall",
    title: "Starfall",
    description:
      "Command fleets across a 3D star system while moving between map scale and close tactical views.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The creator’s repository records Claude Opus 5 running a multi-agent workflow from a single published prompt.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/starfall-a-homeworld-style-space-rts-written/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://e01.ai/starfall/",
      kind: "reference",
      note: "Creator: Mike Luan / e01.ai. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://e01.ai/starfall/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/e01-ai/starfall",
      note: "MIT browser project with the full prompt and documented local setup. Geometry and effects are generated in code.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "4afbcae0",
      sourceDate: "2026-07-27",
      importedAt: "2026-11-27",
      sha256:
        "119a087b4c5d2dd17a6ffe9dc7c0afc961ae8ec3ab2a8a6f4a5147325e07bd0d",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://e01.ai/starfall/",
    },
  },
  {
    id: "threejsai-operation-blackout",
    title: "Operation Blackout",
    description:
      "Explore a first-person browser mission using movement and equipment from the on-screen operator briefing.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/james-altucher-s-operation-blackout-made-by/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://operation-blackout-green.vercel.app/",
      kind: "reference",
      note: "Creator: James Altucher. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://operation-blackout-green.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://operation-blackout-green.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "35efd17f",
      sourceDate: "2026-07-27",
      importedAt: "2026-11-27",
      sha256:
        "b751576c24ccf64191e69113e920cfc898f7270f889ad85faca851dd5085be21",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://operation-blackout-green.vercel.app/",
    },
  },
  {
    id: "threejsai-rocket-arena-am-will",
    title: "Rocket Arena",
    description:
      "Steer, accelerate, and use a car as the striker in an arcade soccer arena.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/am-will-s-rocket-arena-a-rocket/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://rl-opus5.vercel.app/",
      kind: "reference",
      note: "Creator: am.will. This is the rl-opus5 release linked by am.will. GameMap’s same-name entries belong to different creators and builds.",
    },
    source: {
      label: "Open game",
      url: "https://rl-opus5.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://rl-opus5.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "99df352c",
      sourceDate: "2026-07-24",
      importedAt: "2026-11-27",
      sha256:
        "0151ff32e090bdcbdeef097c7e6fe7931c8cfc3834794c087d549ad89f1eb842",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://rl-opus5.vercel.app/",
    },
  },
  {
    id: "threejsai-copycat-one-of-them-isnt-you",
    title: "COPYCAT — One of Them Isn’t You",
    description:
      "Move your head in front of a webcam and identify which of the 3D masks reacts differently from your own movements.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The contest entry identifies Claude Fable 5 and publishes the brief for its single-prompt submission.",
    steps: [
      "Allow camera access for the published mode and compare the masks as you turn your head.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/copycat-a-one-shot-challenge-puzzle-where/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://oneshotchallenge.ai/entry/3f25db564dcc",
      kind: "reference",
      note: "Creator: Aakash Mehta. The official competition entry identifies Aakash Mehta as the builder. The game concept requires a webcam. Browser permissions and camera use were not exercised.",
    },
    source: {
      label: "Open game",
      url: "https://oneshotchallenge.ai/entry/3f25db564dcc",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://oneshotchallenge.ai/winners",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "7df73d1c",
      sourceDate: "2026-07-21",
      importedAt: "2026-11-27",
      sha256:
        "d39bb733adc93131c6bda27739587f855ef7906102974b20a5691f1158440658",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://oneshotchallenge.ai/entry/3f25db564dcc",
    },
  },
  {
    id: "threejsai-ashen-sanctum",
    title: "Ashen Sanctum",
    description:
      "Explore a dark action RPG dungeon and take on enemies in a browser hack-and-slash build.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The creator reports building it in five days using Claude and Codex with Three.js.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/pavel-s-ashen-sanctum-a-diablo-style/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.taply.games/games/ashen-sanctum",
      kind: "reference",
      note: "Creator: Pavel. The creator identifies the matching taPly game route and the build stack. The route serves a platform shell before client loading.",
    },
    source: {
      label: "Open game",
      url: "https://www.taply.games/games/ashen-sanctum",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/ptb_games/status/2079303105628307457",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "3777f8f8",
      sourceDate: "2026-07-20",
      importedAt: "2026-11-27",
      sha256:
        "af1144498b58dac692fd237242ba6424d8a3ab80dca4e67a51f5bb9e06423d63",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.taply.games/games/ashen-sanctum",
    },
  },
  {
    id: "threejsai-lagrange",
    title: "LAGRANGE",
    description:
      "Take assignments at stations, fly between bodies in a scaled solar system, and dock at space colonies.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/studio-veco-s-lagrange-a-real-scale/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://lagrange-566.pages.dev/",
      kind: "reference",
      note: "Creator: Studio Veco. The Japanese launch UI identifies docking, missions, warping, and the map.",
    },
    source: {
      label: "Open game",
      url: "https://lagrange-566.pages.dev/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://lagrange-566.pages.dev/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "17a8614c",
      sourceDate: "2026-07-17",
      importedAt: "2026-11-27",
      sha256:
        "0cd00532f2e37012c5b6ef82cbaf744c035d1c9e864df168839db8846d8086f0",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://lagrange-566.pages.dev/",
    },
  },
  {
    id: "threejsai-build-the-cyber-daibutsu",
    title: "Build the Cyber Daibutsu",
    description:
      "Collect sound sources and defeat bullet-pattern bosses while assembling a cybernetic Daibutsu.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/misosita-s-build-the-cyber-daibutsu-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.pulcq.com/daibutsu",
      kind: "reference",
      note: "Creator: Misosita. The creator identifies the linked title page as the 3D browser build, and describes its sound collection and boss encounters.",
    },
    source: {
      label: "Open game",
      url: "https://www.pulcq.com/daibutsu",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://x.com/Misositaworks/status/2077362871001030987",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "a03e180b",
      sourceDate: "2026-07-15",
      importedAt: "2026-11-27",
      sha256:
        "8528187d18160f0e6c35fc17e926ebbc09028136e0d9c7c75a31a1530d48b7af",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.pulcq.com/daibutsu",
    },
  },
  {
    id: "threejsai-voidfall",
    title: "Voidfall",
    description:
      "Fly a ship through a browser space-shooter sector and engage incoming threats.",
    engine: "Three.js · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/been-building-a-little-browser-space-shooter-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://nickvanurk.com/voidfall/",
      kind: "reference",
      note: "Creator: Nick van Urk. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://nickvanurk.com/voidfall/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://nickvanurk.com/voidfall/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "1650818d",
      sourceDate: "2026-07-13",
      importedAt: "2026-11-27",
      sha256:
        "bc1cb48ff78e84ad228fa494a846b4bf5a6a22b476ce2f45cf3b590dc9839ad0",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://nickvanurk.com/voidfall/",
    },
  },
  {
    id: "threejsai-tree-play-grove-defense",
    title: "Tree Play: Grove Defense",
    description:
      "Control an animated tree, repel the patrol and lumberjacks, and grow into a stronger form as you protect the grove.",
    engine: "Three.js · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Open Tree Play and follow the Grove Defense objective toward Grove Form III.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/tree-forge-started-as-a-tree-generator/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://rand.monster/editor/tree/play",
      kind: "reference",
      note: "Creator: Pajama Studio. The project has a separate game route with Grove Defense objectives. The MIT tree generator repository covers reusable editor pieces. Source for the full game was not established.",
    },
    source: {
      label: "Open game",
      url: "https://rand.monster/editor/tree/play",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://rand.monster/editor/tree",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "5cf2e2b6",
      sourceDate: "2026-07-12",
      importedAt: "2026-11-27",
      sha256:
        "d05bdd3e23958b7b319444108ffb35aa1b44b58f361ec1298b86d699bee99e13",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://rand.monster/editor/tree/play",
    },
  },
  {
    id: "threejsai-hungry-manhole-game",
    title: "Hungry Manhole Game",
    description:
      "Steer a moving hole under loose objects and score by swallowing them in a physics-driven prototype.",
    engine: "Three.js · WebGPU · Box3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/marco-fugaro-s-hungry-manhole-a-fake/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://omma.build/p/threejs-webgpu-city-scene-ck9hiq",
      kind: "reference",
      note: "Creator: Marco Fugaro. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://omma.build/p/threejs-webgpu-city-scene-ck9hiq",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://omma.build/p/threejs-webgpu-city-scene-ck9hiq",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "3339ddee",
      sourceDate: "2026-07-07",
      importedAt: "2026-11-27",
      sha256:
        "9d3f360b7adff2fd298506cbd0c1847abeba56311accf64e9c8fcbac95a9e57f",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://omma.build/p/threejs-webgpu-city-scene-ck9hiq",
    },
  },
  {
    id: "threejsai-phantom-ball-world-cup",
    title: "Phantom Ball: World Cup",
    description:
      "Race a soccer ball through suspended half-pipes and use boosts to try to beat a ghost replay.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/vibecreai-s-phantom-ball-a-ghost-race/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.astrocade.com/games/phantom-ball-world-cup/01KTVARPHW95PXTWZF47PR3VHQ",
      kind: "reference",
      note: "Creator: VibeCreAI. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://www.astrocade.com/games/phantom-ball-world-cup/01KTVARPHW95PXTWZF47PR3VHQ",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.astrocade.com/games/phantom-ball-world-cup/01KTVARPHW95PXTWZF47PR3VHQ",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs", "astrocade"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "cc0f4dc4",
      sourceDate: "2026-07-07",
      importedAt: "2026-11-27",
      sha256:
        "b41549f3fe88e22a257e56d7533bb82c06497ee57002197295c4a057634c68ed",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage:
        "https://www.astrocade.com/games/phantom-ball-world-cup/01KTVARPHW95PXTWZF47PR3VHQ",
    },
  },
  {
    id: "threejsai-gravecrawl",
    title: "GRAVECRAWL",
    description:
      "Choose a class and take on escalating gothic survival encounters, alone or in a small multiplayer team.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/majid-manzarpour-s-gravecrawl-a-co-op/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.gravecrawl.com/",
      kind: "reference",
      note: "Creator: Majid Manzarpour. The creator provides a browser launch for its co-op game. A live party was not checked.",
    },
    source: {
      label: "Open game",
      url: "https://www.gravecrawl.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.gravecrawl.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "37f98ff6",
      sourceDate: "2026-07-06",
      importedAt: "2026-11-27",
      sha256:
        "e3ad121051dd7b56f07c405f41d9424778ba4a80e96945a3b0eed2ae1f7de9e3",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.gravecrawl.com/",
    },
  },
  {
    id: "threejsai-sorting-balls-3d",
    title: "Sorting Balls 3D",
    description:
      "Move balls between glass tubes until each occupied tube contains one color.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/joe-nasr-s-sorting-balls-3d-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://joenasr.itch.io/sorting-balls-3d",
      kind: "reference",
      note: "Creator: Joe Nasr. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://joenasr.itch.io/sorting-balls-3d",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://joenasr.itch.io/sorting-balls-3d",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "aa02dbf5",
      sourceDate: "2026-07-06",
      importedAt: "2026-11-27",
      sha256:
        "3263fda2dc2ec5f5c943ec48c02e2346d9c36c7b94fb136d615cea5042a270cd",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://joenasr.itch.io/sorting-balls-3d",
    },
  },
  {
    id: "threejsai-sector-glow-cyber-extract",
    title: "Sector Glow: Cyber-Extract",
    description:
      "Slide blocks along their permitted axes to open a path for the red core across ten puzzle boards.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/joe-nasr-s-sector-glow-cyber-extract/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://joenasr.itch.io/sector-glow",
      kind: "reference",
      note: "Creator: Joe Nasr. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://joenasr.itch.io/sector-glow",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://joenasr.itch.io/sector-glow",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "2ba998c0",
      sourceDate: "2026-07-06",
      importedAt: "2026-11-27",
      sha256:
        "1195379f0402efd9237fc80e520a03366b0d6da7161967f3b2849784c9898074",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://joenasr.itch.io/sector-glow",
    },
  },
  {
    id: "threejsai-paradigm-shift",
    title: "Paradigm Shift",
    description:
      "Orbit scattered glossy cubes until their projection lines up into a hidden symbol.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/joe-nasr-s-paradigm-shift-a-perspective/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://joenasr.itch.io/paradigm-shift",
      kind: "reference",
      note: "Creator: Joe Nasr. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://joenasr.itch.io/paradigm-shift",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://joenasr.itch.io/paradigm-shift",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "643428bf",
      sourceDate: "2026-07-06",
      importedAt: "2026-11-27",
      sha256:
        "8a9e461bf6193b13ad92dc3da84d07c664413704d5fb4b52bf55ddfd97528156",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://joenasr.itch.io/paradigm-shift",
    },
  },
  {
    id: "threejsai-klotski",
    title: "Klotski",
    description:
      "Slide wooden blocks into adjacent gaps until the largest red piece can reach the exit.",
    engine: "Three.js",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/joe-nasr-s-klotski-the-hua-rong/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://joenasr.itch.io/klotski",
      kind: "reference",
      note: "Creator: Joe Nasr. Links to the published game page.",
    },
    source: {
      label: "Open game",
      url: "https://joenasr.itch.io/klotski",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://joenasr.itch.io/klotski",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "3c7b1dd4",
      sourceDate: "2026-07-06",
      importedAt: "2026-11-27",
      sha256:
        "1886fa4fb7d3aaf3fbf21a4b41721416955768de266ee419f228aec261d6b0e7",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://joenasr.itch.io/klotski",
    },
  },
  {
    id: "threejsai-cybertruck-madness-98",
    title: "Cybertruck Madness '98",
    description:
      "Drive a Cybertruck across a 3D stunt landscape, collect rings and recharge before the battery runs down.",
    engine: "Three.js · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try a drift while approaching a ring, then compare battery use on the way to a charger.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/joe-nasr-s-cybertruck-madness-98-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://joenasr.itch.io/cybertruck-madness",
      kind: "reference",
      note: "Joe Nasr’s itch.io release exposes a browser launch and identifies Three.js, rings, drifting, and charging.",
    },
    source: {
      label: "Open game",
      url: "https://joenasr.itch.io/cybertruck-madness",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://joenasr.itch.io/cybertruck-madness",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "3fcd989a",
      sourceDate: "2026-07-06",
      importedAt: "2026-11-27",
      sha256:
        "116e890b06d5d3e75bb8c3cf212e256a28b36f710c5ffd11e5d36e6060f5d25b",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://joenasr.itch.io/cybertruck-madness",
    },
  },
  {
    id: "threejsai-cosmic-velocity-gyro-control",
    title: "Cosmic Velocity: Gyro Control",
    description:
      "Tilt a phone to steer a small spacecraft through asteroids and collect rings.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Launch on a motion-capable phone and try steering toward a ring without touching an asteroid.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/joe-nasr-s-cosmic-velocity-a-gyro/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://joenasr.itch.io/cosmic-velocity",
      kind: "reference",
      note: "Joe Nasr’s itch.io release exposes a browser launch and describes phone tilt, asteroids and ring collection.",
    },
    source: {
      label: "Open game",
      url: "https://joenasr.itch.io/cosmic-velocity",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://joenasr.itch.io/cosmic-velocity",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "cff4b608",
      sourceDate: "2026-07-06",
      importedAt: "2026-11-27",
      sha256:
        "b463747ba8db35f1e1db5a1008e6c874a43e6893850160f16ff22656bae2fa06",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://joenasr.itch.io/cosmic-velocity",
    },
  },
  {
    id: "threejsai-ball-sort-3d",
    title: "Ball Sort 3D",
    description:
      "Move colored balls between tubes until each color is grouped together.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Use one empty tube to free a blocked ball, then complete a same-color stack.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/joe-nasr-s-ball-sort-3d-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://joenasr.itch.io/ball-sort-3d",
      kind: "reference",
      note: "Joe Nasr’s itch.io release includes a browser launch and describes the tube-sorting rules.",
    },
    source: {
      label: "Open game",
      url: "https://joenasr.itch.io/ball-sort-3d",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://joenasr.itch.io/ball-sort-3d",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "d75ee8fd",
      sourceDate: "2026-07-06",
      importedAt: "2026-11-27",
      sha256:
        "a2e4335ad132703ca5af7ce03e6e008d8dfcce93838ef2a63dca4b69eb0cc67b",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://joenasr.itch.io/ball-sort-3d",
    },
  },
  {
    id: "threejsai-swapshot",
    title: "SWAPSHOT",
    description:
      "Play a first-person action prototype published by Ethan Mollick as a Unity WebGL build.",
    engine: "Unity · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Start the browser build and try movement and firing in the opening encounter.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/fable-you-have-unity-and-access-to-mcp/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://swapshot-void.netlify.app/",
      kind: "reference",
      note: "The linked Netlify deployment returned the SWAPSHOT Unity Web Player and a game canvas.",
    },
    source: {
      label: "Open game",
      url: "https://swapshot-void.netlify.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://swapshot-void.netlify.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "6df07ffc",
      sourceDate: "2026-07-02",
      importedAt: "2026-11-27",
      sha256:
        "e7c7dd1d4c50ca9e444dcd83296b5ef7b1658b3e4154df8b8d3c97990a84bc2c",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://swapshot-void.netlify.app/",
    },
  },
  {
    id: "threejsai-horizon-drive",
    title: "Horizon Drive",
    description:
      "Race across Shopify’s browser environments and try to improve your finishing time.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Brake before a turn, accelerate out of it, then compare the finish time on another run.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/this-is-seriously-one-of-the-most-impressive/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.shopify.com/ca/editions/summer2025/drive",
      kind: "reference",
      note: "Shopify’s official Edition page includes a canvas and steering, acceleration and brake instructions.",
    },
    source: {
      label: "Open game",
      url: "https://www.shopify.com/ca/editions/summer2025/drive",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.shopify.com/ca/editions/summer2025/drive",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "0167d606",
      sourceDate: "2026-06-30",
      importedAt: "2026-11-27",
      sha256:
        "b852075bc3822d56e010562092320b7cb9ecd129af5964888ca9aacbec65f6af",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.shopify.com/ca/editions/summer2025/drive",
    },
  },
  {
    id: "threejsai-taken",
    title: "TAKEN",
    description:
      "Work an isolated Montana farm by daylight and try to survive escalating encounters after dark.",
    engine: "Three.js · Browser",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Complete a daytime farm task, then observe how the same route changes after dusk.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/andr-s-taken-a-ufo-horror-game/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.taken-game.com/play",
      kind: "reference",
      note: "The first-party play page names Three.js and describes the day/night survival loop.",
    },
    source: {
      label: "Open game",
      url: "https://www.taken-game.com/play",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.taken-game.com/play",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "df8879c5",
      sourceDate: "2026-06-23",
      importedAt: "2026-11-27",
      sha256:
        "937fa8f2f44b4a5fc26c2bd53ed36781d96bfd8f3e4b7a97c1d45c68dde4512f",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.taken-game.com/play",
    },
  },
  {
    id: "threejsai-wenware",
    title: "WenWare",
    description:
      "Look around historical panoramas and guess where and when each scene takes place.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Choose a solo round and use a visible landmark or sign before submitting the location and date.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/wenware-a-time-travel-game-from-levelsio/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://wen-ware.com/",
      kind: "reference",
      note: "The release page shows a game canvas, a Play action, and daily and solo mode descriptions.",
    },
    source: {
      label: "Open game",
      url: "https://wen-ware.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://wen-ware.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "fec2f445",
      sourceDate: "2026-06-17",
      importedAt: "2026-11-27",
      sha256:
        "428dc486d2fedeb1a580eee64ee7b64909f7d23aa80b3fa08febef4df558800e",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://wen-ware.com/",
    },
  },
  {
    id: "threejsai-beetlejump",
    title: "BeetleJump",
    description:
      "Climb a long course of floating platforms and race other beetles to the summit.",
    engine: "Three.js · Browser",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Start a race, land the first few jumps and check how a missed platform changes your progress.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/beetlejump-a-race-to-the-summit-throne/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://beetlejump.com/",
      kind: "reference",
      note: "The developer’s page exposes a Three.js import, a Start control, private-race controls and jump instructions.",
    },
    source: {
      label: "Open game",
      url: "https://beetlejump.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://beetlejump.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "9d02d6c9",
      sourceDate: "2026-06-17",
      importedAt: "2026-11-27",
      sha256:
        "dd1ca4abd06465841161127abfd3fbeeff7a95418f737c404ccc7b6a4acd0d52",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://beetlejump.com/",
    },
  },
  {
    id: "threejsai-messenger",
    title: "Messenger",
    description:
      "Follow paths around a tiny planet, meet its residents, and find the people waiting for mail.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Read the first delivery clue and navigate by landmarks until you find its recipient.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/this-is-a-website-created-by-abeto/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://messenger.abeto.co/",
      kind: "reference",
      note: "Abeto’s own game endpoint returned the Messenger title and a delivery-game description.",
    },
    source: {
      label: "Open game",
      url: "https://messenger.abeto.co/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://messenger.abeto.co/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "60694cf6",
      sourceDate: "2026-06-14",
      importedAt: "2026-11-27",
      sha256:
        "163a14d6681345a51e81fc9fbdeb5ca4e7b041e33523337a01e146a83d519412",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://messenger.abeto.co/",
    },
  },
  {
    id: "threejsai-neon-siege",
    title: "NEON SIEGE",
    description:
      "Defend a neon district through successive waves, with separate desktop and VR launch controls.",
    engine: "Three.js · Browser / VR",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Deploy in desktop mode and check movement and reload feedback during the first wave.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/mr-vr-s-neon-siege-a-vr/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://neon-siege-bz9.pages.dev/",
      kind: "reference",
      note: "The author-hosted build exposes a Three.js game canvas, first-wave HUD, and desktop and VR control instructions.",
    },
    source: {
      label: "Open game",
      url: "https://neon-siege-bz9.pages.dev/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://neon-siege-bz9.pages.dev/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "2932874f",
      sourceDate: "2026-06-12",
      importedAt: "2026-11-27",
      sha256:
        "a8f44b8054d52711bc30a6735b5a9f2e18abcc2b768b66fbaaf87a86d4943f80",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://neon-siege-bz9.pages.dev/",
    },
  },
  {
    id: "threejsai-tide-singer",
    title: "Tide Singer",
    description:
      "Guide a dolphin through an underwater adventure and use sonar to investigate the surrounding sea.",
    engine: "Three.js · Browser",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try sonar near a landmark and look for a route into the next area.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/majid-manzarpour-s-tidesinger-an-ecco-the/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://tidesinger.netlify.app/",
      kind: "reference",
      note: "Majid Manzarpour’s Three.js Game Skills README publishes the title and exact Netlify game link. The linked deployment returned the matching TIDESINGER title; gameplay input was not tested.",
    },
    source: {
      label: "Open game",
      url: "https://tidesinger.netlify.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://tidesinger.netlify.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "d770d1ad",
      sourceDate: "2026-06-12",
      importedAt: "2026-11-27",
      sha256:
        "b30768cc7f22c8b8d876b22aa3ef73886fa4d05777ef0df0cee3fc3c91ae7ea8",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://tidesinger.netlify.app/",
    },
  },
  {
    id: "threejsai-shellbound",
    title: "ShellBound",
    description:
      "Pick an artillery fighter, judge the wind, and arc shots across destructible maps in a turn-based duel.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: ["Open the game page to see the main interaction."],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/andr-s-shellbound-a-gunbound-style-artillery/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://shellbound-game.com/",
      kind: "reference",
      note: "Creator: André. The official game site links the store releases and one free browser match.",
    },
    source: {
      label: "Open game",
      url: "https://shellbound-game.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://shellbound-game.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "f9921eff",
      sourceDate: "2026-06-12",
      importedAt: "2026-11-27",
      sha256:
        "0f6fd0a73b8b0f65f8182b905995dd3e94e764c85458ed47e76718a950466a33",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://shellbound-game.com/",
    },
  },
  {
    id: "threejsai-golden-goal-2026",
    title: "Golden Goal 2026",
    description:
      "Curve free kicks past a defensive wall and goalkeeper, and progress through soccer challenges.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try two different swipe curves against the first defensive wall and compare the trajectories.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/nil-ni-s-golden-goal-2026-a/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.aigameshare.com/games/golden-goal",
      kind: "reference",
      note: "The release page on AIGameShare credits @nil and describes the published free-kick campaign and leaderboard.",
    },
    source: {
      label: "Open game",
      url: "https://www.aigameshare.com/games/golden-goal",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.aigameshare.com/games/golden-goal",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "b72d7223",
      sourceDate: "2026-06-12",
      importedAt: "2026-11-27",
      sha256:
        "02659862c8fb792990a5680a3ac9d3d183831acc0abb68df8d4b248e5c0f3043",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.aigameshare.com/games/golden-goal",
    },
  },
  {
    id: "threejsai-starship-dogfight-arena",
    title: "Starship Dogfight Arena",
    description:
      "Fly a starship into an asteroid-filled arena and try to outlast opposing craft.",
    engine: "Three.js · Browser",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try turning around an asteroid before lining up a pass at an opposing ship.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/majid-manzarpour-s-starship-dogfight-arena-made/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://starshipdogfight.netlify.app/",
      kind: "reference",
      note: "Majid Manzarpour’s Three.js Game Skills README lists Starship Dogfight and links the exact Netlify deployment. The HTML title matches the game; no match was played.",
    },
    source: {
      label: "Open game",
      url: "https://starshipdogfight.netlify.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://starshipdogfight.netlify.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "0eb336d3",
      sourceDate: "2026-06-11",
      importedAt: "2026-11-27",
      sha256:
        "684a784e5b398498df8a3ac7132b8cad4b0ebb776dd4cf87af14400e1b59c0ea",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://starshipdogfight.netlify.app/",
    },
  },
  {
    id: "threejsai-xarena",
    title: "xArena",
    description:
      "Queue for a browser arena duel or practise aim before playing against another person.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Open the aim practice mode before joining a duel and compare how targets and feedback are presented.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/kevin-klatt-s-xarena-a-browser-arena/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://xarena.io/",
      kind: "reference",
      note: "The xArena release endpoint advertises browser duels and an aim-practice mode; a match was not joined.",
    },
    source: {
      label: "Open game",
      url: "https://xarena.io/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://xarena.io/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "d01b6a0a",
      sourceDate: "2026-06-10",
      importedAt: "2026-11-27",
      sha256:
        "8767f1f3efad86e38fc63163ae97e950dab7e8040c4b263bdc2f7b74dbfe3e73",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://xarena.io/",
    },
  },
  {
    id: "threejsai-vibefall",
    title: "Vibefall",
    description:
      "A movement-shooter prototype with a timed parkour course, tutorial and separate mission.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Enter The Gauntlet and try more than one route through its first obstacles.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/vibefall-a-titanfall-inspired-movement-shooter-made/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://vibefall.kieransmith.me/",
      kind: "reference",
      note: "The creator-hosted build identifies its three modes and exposes The Gauntlet entry point.",
    },
    source: {
      label: "Open game",
      url: "https://vibefall.kieransmith.me/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://vibefall.kieransmith.me/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "08b5e3dd",
      sourceDate: "2026-06-08",
      importedAt: "2026-11-27",
      sha256:
        "7b750e367a8b582bf75cac41b6fe189fb1612159b267361833479358ca4e1085",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://vibefall.kieransmith.me/",
    },
  },
  {
    id: "threejsai-hotlap-f1-time-attack",
    title: "HOTLAP — F1 Time Attack",
    description:
      "Drive one timed lap, balancing throttle, braking and short boosts before restarting to improve.",
    engine: "Three.js · Browser",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Use the boost once on a straight and observe the time after completing the lap.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/f1-inspired-racing-game-that-runs-in-your/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://hotlap-ecru.vercel.app/",
      kind: "reference",
      note: "The browser build exposes Three.js, lap restart and boost keybinds, and asks phones to use landscape.",
    },
    source: {
      label: "Open game",
      url: "https://hotlap-ecru.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://hotlap-ecru.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "1d74fd3c",
      sourceDate: "2026-06-04",
      importedAt: "2026-11-27",
      sha256:
        "13123cd29a369d071761b3aa6ceafd458c5e6a3d1dcc6e8465c8c26952692342",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://hotlap-ecru.vercel.app/",
    },
  },
  {
    id: "threejsai-ace-breaker",
    title: "Ace Breaker",
    description:
      "A Lacoste browser game where a tennis ball is used to clear bricks.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Aim a rebound into a row of bricks and observe how the bounce changes the next shot.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/merci-michel-s-ace-breaker-for-lacoste/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://members-play.lacoste.com/ace-breaker-rg/gb/en/",
      kind: "reference",
      note: "Lacoste’s public release has a game frame and identifies brick breaking as the objective.",
    },
    source: {
      label: "Open game",
      url: "https://members-play.lacoste.com/ace-breaker-rg/gb/en/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://members-play.lacoste.com/ace-breaker-rg/gb/en/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "741607cc",
      sourceDate: "2026-06-03",
      importedAt: "2026-11-27",
      sha256:
        "21b1b0dd8757479135b8c5aaae9ede027126bdebc153a5cdf48a64e7d5199429",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://members-play.lacoste.com/ace-breaker-rg/gb/en/",
    },
  },
  {
    id: "threejsai-water-toy",
    title: "Water Toy",
    description:
      "Press pads under a virtual water tank to lift floating rings onto pegs.",
    engine: "React Three Fiber · Cannon Physics",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Press each pad separately to see which rings move toward the nearest peg.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/this-threejs-experiment-is-pure-nostalgia/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://daveseidman.github.io/watertoy/",
      kind: "reference",
      note: "Dave Seidman’s repository links the live demo and documents the water tank, moving actuators and ring physics.",
    },
    source: {
      label: "Open game",
      url: "https://daveseidman.github.io/watertoy/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/daveseidman/watertoy",
      note: "The public project includes the R3F scene and physics source. The repository license was not confirmed.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "5d5c3c72",
      sourceDate: "2026-05-29",
      importedAt: "2026-11-27",
      sha256:
        "357bb56becc466a3c0693abf710ccc07fcd46526aa261566bce3836ec84d8c0e",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://daveseidman.github.io/watertoy/",
    },
  },
  {
    id: "threejsai-three-js-descent",
    title: "Three.js Descent",
    description:
      "Explore the shareware levels of Descent in mrdoob’s six-degrees-of-freedom browser port.",
    engine: "Three.js · Browser",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "In the first mine, try vertical motion and rolling before moving into the next corridor.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/three-js-descent-mrdoob-s-port-of/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://mrdoob.github.io/three-descent/",
      kind: "reference",
      note: "The repository explicitly links this deployment and documents the included Episode 1 shareware data.",
    },
    source: {
      label: "Open game",
      url: "https://mrdoob.github.io/three-descent/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Open the project repository",
      url: "https://github.com/mrdoob/three-descent",
      note: "The port repository identifies MIT project code and separate terms for its vendored audio emulator. The full game requires a registered copy’s data files.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "34df9f07",
      sourceDate: "2026-05-28",
      importedAt: "2026-11-27",
      sha256:
        "83582052c9280389cc071070e7a29b3a6e8ecef2c096380d45e12a2be72d16b8",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://mrdoob.github.io/three-descent/",
    },
  },
  {
    id: "threejsai-darkstar-fury-evo-i",
    title: "Darkstar Fury: Evo I",
    description:
      "Fly through an arcade science-fiction shooter paired with synthwave music.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Start a run and try moving while firing to check how the game signals threats.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/darkstar-fury-evo-i-a-synthwave-space/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://www.darkstarfury.com/",
      kind: "reference",
      note: "Patrick Heintzmann’s published site includes the game canvas, Start control and high-score interface.",
    },
    source: {
      label: "Open game",
      url: "https://www.darkstarfury.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://www.darkstarfury.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "29503872",
      sourceDate: "2026-05-24",
      importedAt: "2026-11-27",
      sha256:
        "f0001625db7456ea83d390376d694daebb1104e65f4b54cc875d382cfaa4df9b",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://www.darkstarfury.com/",
    },
  },
  {
    id: "threejsai-trainmania",
    title: "TrainMania",
    description:
      "Place straight and curved track tiles ahead of a moving train, connecting stations around obstacles.",
    engine: "Three.js · TypeScript",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Lay a curve before the starting train reaches a gap, and check which way the preview points.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/gianni-ballerini-s-trainmania-a-train-challenge/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://trainmania.gianniballerini.dev/",
      kind: "reference",
      note: "The creator’s build exposes the first-level UI, tile controls and Three.js/TypeScript attribution.",
    },
    source: {
      label: "Open game",
      url: "https://trainmania.gianniballerini.dev/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://trainmania.gianniballerini.dev/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "2dc89223",
      sourceDate: "2026-05-15",
      importedAt: "2026-11-27",
      sha256:
        "a84be9a4deda1aa9b06b5d93e5601c259f84526e43492f79af766ff16839d955",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://trainmania.gianniballerini.dev/",
    },
  },
  {
    id: "threejsai-a-little-loco",
    title: "A Little Loco",
    description:
      "Shuffle railcars and assemble trains in a compact shunting puzzle.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try moving one car aside to free the track needed for the next shunting move.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/francesco-s-a-little-loco-a-train/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://a-little-loco.dammafra.dev/",
      kind: "reference",
      note: "The creator’s URL redirects to the A Little Loco release, whose metadata identifies the railcar-sorting puzzle.",
    },
    source: {
      label: "Open game",
      url: "https://a-little-loco.dammafra.dev/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://a-little-loco.dammafra.dev/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "d571241e",
      sourceDate: "2026-05-12",
      importedAt: "2026-11-27",
      sha256:
        "bcb6213476c479e27cfaae2cf0d2759dbb2d3dd608746a8b87b7f158861fc493",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://a-little-loco.dammafra.dev/",
    },
  },
  {
    id: "threejsai-floppy-brawler",
    title: "Floppy Brawler",
    description:
      "Control a ragdoll fighter and use swings, grabs and jumps to push opponents out of the ring.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Try a grab near the ring edge and check what happens when a fighter falls out.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/floppy-brawler-chaotic-four-player-ragdoll-combat/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://floppybrawler.vercel.app/",
      kind: "reference",
      note: "The browser build names the ragdoll rules and exposes movement, grab, jump and reset controls.",
    },
    source: {
      label: "Open game",
      url: "https://floppybrawler.vercel.app/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://floppybrawler.vercel.app/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "9d6bfcf0",
      sourceDate: "2026-05-11",
      importedAt: "2026-11-27",
      sha256:
        "d93d92ebaef3f2e5839ed126c6d19f04107fbc19536ecf1229d8686ccfc5bc37",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://floppybrawler.vercel.app/",
    },
  },
  {
    id: "threejsai-starter-kit-racing-ghost-replay",
    title: "Starter Kit Racing — Ghost Replay",
    description:
      "A racing starter-kit adaptation where a ghost represents your previous best lap.",
    engine: "Three.js · Browser",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Set a lap and run the same track again to see how the replay shows gains and losses.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/lucas-lima-adds-ghost-replays-to-the/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://raw.githack.com/gitdolucas/Starter-Kit-Racing/ghost-replay/index.html",
      kind: "reference",
      note: "The linked ghost-replay branch served the Three.js racing application; the replay behavior comes from the creator’s published description.",
    },
    source: {
      label: "Open game",
      url: "https://raw.githack.com/gitdolucas/Starter-Kit-Racing/ghost-replay/index.html",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://raw.githack.com/gitdolucas/Starter-Kit-Racing/ghost-replay/index.html",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: ["threejs"],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "583e0362",
      sourceDate: "2026-05-05",
      importedAt: "2026-11-27",
      sha256:
        "bc9b6ba5b0fe4cbf25841865579e241ac9083056c3f5f0d3a0fa7551585e8ec9",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage:
        "https://raw.githack.com/gitdolucas/Starter-Kit-Racing/ghost-replay/index.html",
    },
  },
  {
    id: "threejsai-waifu-mercs",
    title: "Waifu Mercs",
    description:
      "Play a third-person zombie shooter with raid, survival and arcade entry points and dodge movement.",
    engine: "Browser 3D",
    track: "3d",
    category: "community",
    aiUse:
      "The reviewed sources did not establish an AI development workflow for this case.",
    steps: [
      "Start Raid and try dodging sideways while repositioning away from enemies.",
    ],
    tutorial: {
      label: "Read the ThreeJSAI listing",
      url: "https://threejsai.com/daily/jon-bear-s-waifu-mercs-adds-four/",
      kind: "disclosure",
    },
    demo: {
      label: "Open game",
      url: "https://waifumercs.com/",
      kind: "reference",
      note: "The creator’s website returned a canvas, Start Game, mode selection and keyboard/gamepad instructions.",
    },
    source: {
      label: "Open game",
      url: "https://waifumercs.com/",
      scope: "project-reference",
      note: "Published game link.",
    },
    evidence: {
      label: "Read the project details",
      url: "https://waifumercs.com/",
      note: "The cited page identifies the game and its publication link.",
    },
    resourceIds: [],
    intake: {
      dataset: "ThreeJSAI games and driving directories",
      rowId: "ad1b7e19",
      sourceDate: "2026-05-01",
      importedAt: "2026-11-27",
      sha256:
        "77a5ef227c15c2cb500d28e6a421592179fcc5a84e17193699cfc221d1bed250",
      verification:
        "Provided directory; source, release, code and asset licenses not independently rechecked",
      homepage: "https://waifumercs.com/",
    },
  },
];
