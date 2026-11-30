import type { LearningPath } from "./learningTypes";

export const enginePracticeGames: LearningPath[] = [
  {
    id: "shiny-gen-putt",
    title: "Putt",
    description:
      "A nine-hole 3D mini-golf game. Navigate rails, a bunker, a ramp, and a bridge on Shiny Gen’s browser build.",
    engine: "Godot fork · GDScript · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "Shiny Gen lists Putt in its AI game maker’s Godot catalog. The publisher does not specify which parts of this game were generated or which model was used.",
    steps: [
      "Start a round and compare a straight putt with a bank shot off a rail.",
      "Try the ramp or bunker and observe how each surface changes the ball’s path.",
    ],
    tutorial: {
      label: "Shiny Gen Godot catalog",
      url: "https://shinygen.ai/godot-ai?lang=en",
      kind: "disclosure",
    },
    demo: {
      label: "Play Putt",
      url: "https://shinygen.ai/gen/Putt",
      kind: "playable",
      note: "The publisher’s game screen opened in the browser. Start a round from the in-game menu.",
    },
    source: {
      label: "Open Putt on Shiny Gen",
      url: "https://shinygen.ai/gen/Putt",
      scope: "unverified-project",
      note: "The catalog describes in-platform GDScript inspection and remixing. Projects run on Shiny Gen’s sandboxed fork and are not downloadable as stock Godot projects.",
    },
    evidence: {
      label: "Check the publisher’s Godot catalog and project limits",
      url: "https://shinygen.ai/godot-ai?lang=en",
      note: "The publisher names Putt among its Godot games and explains how its fork differs from the desktop editor.",
    },
    resourceIds: ["godot-engine"],
  },
  {
    id: "dragon-dragon-fire-fire",
    title: "Dragon Dragon Fire Fire",
    description:
      "A Godot platform game where a dragon burns through terrain and uses spreading fire to open paths.",
    engine: "Godot · GDScript",
    track: "2d",
    category: "community",
    aiUse:
      "The creators explicitly disclose that generative AI was not used. The browser release and its project make it a reference for destructible terrain.",
    steps: [
      "Play a section and watch how fire spreads across a route you can open.",
      "Inspect the project and identify the scenes or scripts that manage fire, terrain, and the CRT effect.",
    ],
    tutorial: {
      label: "Read the credited CRT shader",
      url: "https://godotshaders.com/shader/crt-with-luminance-preservation/",
      kind: "tutorial",
    },
    demo: {
      label: "Play Dragon Dragon Fire Fire",
      url: "https://100devs.itch.io/dragon-dragon-fire-fire",
      kind: "playable",
      note: "The authors’ itch.io page provides a Run game button for its HTML5 build.",
    },
    source: {
      label: "Open the Godot project",
      url: "https://github.com/100-Devs-1-Game/DragonDragonFireFire",
      scope: "complete-project",
      note: "The project credits MIT code and CC BY-NC-SA 4.0 game assets. Its credited CRT shader has separate terms.",
    },
    evidence: {
      label: "Read the creators’ credits and AI disclosure",
      url: "https://100devs.itch.io/dragon-dragon-fire-fire",
      note: "The release page identifies the jam, credits the team and shader, and states the project’s AI and license disclosures.",
    },
    resourceIds: ["godot-engine", "itch-io"],
  },
  {
    id: "make-your-luck-unity",
    title: "MAKE YOUR LUCK",
    description:
      "Choose a number to open one of ten floating puzzle worlds. Grow roots into bridges, relay sparks between beacons, or turn channels to redirect water.",
    engine: "Unity 6 · URP · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "Gil credits Claude Code with C# development, procedural asset and level tools, and automated browser tests, and ChatGPT with planning. The creator directed and reviewed the work.",
    steps: [
      "Try the same interaction in two numbered worlds and compare their feedback.",
      "Read the author’s account of how procedural content and browser tests fit into the Unity release.",
    ],
    tutorial: {
      label: "Read the Unity Jam submission",
      url: "https://itch.io/jam/official-unity-game-jam-2026/rate/5352208",
      kind: "disclosure",
    },
    demo: {
      label: "Play MAKE YOUR LUCK",
      url: "https://gil0304.itch.io/make-your-luck",
      kind: "playable",
      note: "Desktop browser with keyboard and mouse. The game text is Japanese and the release page has an English explanation.",
    },
    source: {
      label: "Read the creator’s project and credits page",
      url: "https://gil0304.itch.io/make-your-luck",
      scope: "unverified-project",
      note: "The page documents the editor and render pipeline versions and describes the tools and tests. An editable Unity project was not verified.",
    },
    evidence: {
      label: "Read gil’s AI production disclosure",
      url: "https://gil0304.itch.io/make-your-luck",
      note: "The creator distinguishes AI-assisted implementation, procedural production tools, generated page material, and human review.",
    },
    resourceIds: ["unity-engine", "claude-code", "itch-io"],
  },
  {
    id: "snowball-fight-ml-agents",
    title: "Snowball Fight",
    description:
      "Play a one-on-one snowball match against a Unity ML-Agents opponent trained with reinforcement learning.",
    engine: "Unity · ML-Agents · WebGL",
    track: "3d",
    category: "community",
    aiUse:
      "AI runs as the trained opponent during play. The authors publish its Unity package, reinforcement-learning configuration, and trained model.",
    steps: [
      "Play a match and compare how the opponent reacts at different distances.",
      "Compare its behavior with the published observations, actions, and training configuration.",
    ],
    tutorial: {
      label: "Read the team’s Snowball Fight write-up",
      url: "https://huggingface.co/blog/snowball-fight",
      kind: "build-log",
    },
    demo: {
      label: "Play Snowball Fight",
      url: "https://huggingface.co/spaces/ThomasSimonini/SnowballFight",
      kind: "playable",
      note: "The creator hosts the Unity WebGL game in a Hugging Face Space.",
    },
    source: {
      label: "Get the Unity package and training configuration",
      url: "https://huggingface.co/ThomasSimonini/ML-Agents-SnowballFight-1vs1",
      scope: "unverified-project",
      note: "The model repository lists a Unity package, a trained ONNX model, and a training configuration. It records the repository's Apache-2.0 license.",
    },
    evidence: {
      label: "Read the authors’ training account",
      url: "https://huggingface.co/blog/snowball-fight",
      note: "The authors describe a competitive reinforcement-learning environment and link its public browser release.",
    },
    resourceIds: ["unity-engine"],
  },
  {
    id: "hollywoodland-unreal",
    title: "Hollywoodland",
    description:
      "Explore a simulated MMO community in 1930s Hollywood. One human plays while simulated characters trade, form parties, and follow quests.",
    engine: "Unreal Engine 5.9 Preview · WebGPU",
    track: "3d",
    category: "community",
    aiUse:
      "The Epic AI MegaJam team discloses human-directed AI development. During play, a model can choose among predefined actions in some situations, with local rules covering decisions when the model is unavailable.",
    steps: [
      "Run the browser build and observe the behavior of simulated players in one area.",
      "Trace one decision to the game’s allowed choices, service call, and local fallback in the project.",
    ],
    tutorial: {
      label: "Read the Epic AI MegaJam submission",
      url: "https://itch.io/jam/2026-epic-ai-megajam/rate/5355959",
      kind: "disclosure",
    },
    demo: {
      label: "Play Hollywoodland",
      url: "https://coeurnix.itch.io/hollywoodland",
      kind: "playable",
      note: "Choose Run MMO on the creator’s page in a WebGPU-capable browser. Model calls use the authors’ Cloudflare Worker.",
    },
    source: {
      label: "Open the Unreal source and service code",
      url: "https://github.com/coeurnix/hollywoodland",
      scope: "unverified-project",
      note: "The MIT repository contains game code, data, tools, and the Worker. Some large assets are omitted, and third-party assets have separate terms.",
    },
    evidence: {
      label: "Read the creators’ AI and asset credits",
      url: "https://coeurnix.itch.io/hollywoodland",
      note: "The creators disclose the use of agents and asset tools. The linked repository explains the browser architecture and model-backed simulation.",
    },
    resourceIds: ["unreal-engine", "itch-io"],
  },
];
