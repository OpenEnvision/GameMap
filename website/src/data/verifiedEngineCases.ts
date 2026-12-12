import type { LearningPath } from "./learningTypes";

// All four creators document Claude Code. Only two previews are hosted locally.
export const verifiedEngineCases: LearningPath[] = [
  {
    id: "ephemera-claude-code",
    title: "Ephemera",
    description: "Walk the black-sand coves of Dawnhollow, jetpack above its basalt cliffs and fly to the moon. This open-ended sandbox lets you explore one landscape at three different scales.",
    engine: "Unreal Engine 5.8 · C++",
    track: "3d",
    category: "ai-assisted",
    aiUse: "Developer 0xWerz credits Claude Code in the project introduction and credits. The author does not specify which systems it helped implement.",
    steps: [
      "Follow the shoreline on foot with WASD. Hold Space to lift off and use Ctrl to descend onto a cliff.",
      "Press V for free flight. Scroll to adjust speed and press G to level the horizon as you leave the planet.",
      "Compare the controls with the movement code in EphemeraPlayer.cpp under unreal/Source/Ephemera/Private/Player."
    ],
    tutorial: {
      label: "Read the creator’s project notes",
      kind: "quickstart",
      url: "https://github.com/0xWerz/ephemera/blob/e9e0a38448deb70907563d47d4e0648e9f79356f/README.md#controls"
    },
    demo: {
      label: "Download Ephemera",
      note: "Version 0.7.1 requires 64-bit Windows 10 or 11 and DirectX 12. Keep the installer and its companion BIN file together. The author reports that the installer is unsigned.",
      url: "https://github.com/0xWerz/ephemera/releases/tag/v0.7.1",
      kind: "download"
    },
    source: {
      label: "Open the project repository",
      scope: "game-code-greybox",
      note: "The MIT-licensed C++ source includes tools to rebuild the missing Content folder. Sonniss recordings must be obtained separately. Optional DLSS has its own licence.",
      url: "https://github.com/0xWerz/ephemera"
    },
    evidence: {
      label: "Inspect the primary source evidence",
      note: "The developer names Claude Code and identifies the external texture, sound and upscaling sources.",
      url: "https://github.com/0xWerz/ephemera/blob/e9e0a38448deb70907563d47d4e0648e9f79356f/README.md#credits"
    },
    resourceIds: [
      "claude-code",
      "unreal-engine"
    ]
  },
  {
    id: "xianxia-slg-claude-code",
    title: "Xianxia SLG + VN",
    description: "Choose a path through branching conversations, spend stamina on quests and gather ingredients for alchemy in this Chinese-language cultivation RPG.",
    engine: "Cocos Creator 3.8.7 · TypeScript",
    track: "2d",
    category: "community",
    aiUse: "The author used AI for design documents, architecture and implementation. The tool list credits Claude Code for code generation, MiniMax 2.7 for writing and Cocos MCP for scene assembly.",
    steps: [
      "Open the project in Cocos Creator 3.8.7 and preview assets/mian.scene. The author lists Node.js 18 or later.",
      "Choose a dialogue option and follow its next field in DialogueEngine.ts to find the following line.",
      "Compare an alchemy recipe with your inventory. In AlchemyEngine.ts, canCraft checks the required level and quantities of herbs, spirit stones and eggs before crafting."
    ],
    tutorial: {
      label: "Read the creator’s project notes",
      kind: "disclosure",
      url: "https://github.com/robinxyz627/vibeCodingSLG/blob/74f7067f50adbf5b16559c6141ef2f9cfddd5211/README.md#%E5%B7%A5%E5%85%B7%E9%93%BE"
    },
    demo: {
      label: "Setup and usage",
      note: "Source project for Cocos Creator. The author provides local preview instructions in Chinese. No public game build was verified.",
      url: "https://github.com/robinxyz627/vibeCodingSLG/blob/74f7067f50adbf5b16559c6141ef2f9cfddd5211/README.md#%E5%BF%AB%E9%80%9F%E5%BC%80%E5%A7%8B",
      kind: "download"
    },
    source: {
      label: "Open the project repository",
      scope: "complete-project",
      note: "The repository includes the main scene and TypeScript dialogue, quest and alchemy systems. The author designates the project for learning and discussion only. No general asset reuse permission is stated.",
      url: "https://github.com/robinxyz627/vibeCodingSLG"
    },
    evidence: {
      label: "Inspect the primary source evidence",
      note: "The author separates code generation, writing and scene assembly in the project README.",
      url: "https://github.com/robinxyz627/vibeCodingSLG/blob/74f7067f50adbf5b16559c6141ef2f9cfddd5211/README.md#%E5%B7%A5%E5%85%B7%E9%93%BE"
    },
    resourceIds: [
      "claude-code",
      "cocos-creator"
    ]
  },
  {
    id: "afterimage-claude-code",
    title: "Afterimage",
    description: "Hold a switch, rewind and let a recording of your past self keep the door open. Four isometric puzzle rooms build up to five simultaneous replays.",
    engine: "Unity 6.6 · C#",
    track: "2d",
    category: "community",
    aiUse: "The Bristol Game Jam team credits Claude Code with coding assistance, PixelLab with the pixel art and ElevenLabs with sound effects and music. The team also lists a synthesised credits track.",
    assetTools: [
      "PixelLab",
      "ElevenLabs"
    ],
    steps: [
      "Walk onto a floor switch, wait a few seconds and press R to save the run.",
      "Let your afterimage repeat the route. Cross the doorway while the recording is still standing on the switch.",
      "If the timing is too tight, select the earlier recording with keys 1–5 and stay on the switch longer. Follow the saved runs in AfterimageManager.cs and their playback in AfterimageReplayer.cs."
    ],
    tutorial: {
      label: "Read the creator’s project notes",
      kind: "disclosure",
      url: "https://github.com/olliefrost/afterimage/blob/2fdf4c82f212f1f91c353f91cf3c7043978348fb/README.md#credits"
    },
    demo: {
      label: "Download Afterimage",
      note: "Version 1.0.0 offers Windows x64, Windows ARM64, Linux and Apple silicon downloads. The team reports limited macOS testing.",
      url: "https://github.com/olliefrost/afterimage/releases/tag/v1.0.0",
      kind: "download"
    },
    source: {
      label: "Open the project repository",
      scope: "complete-project",
      note: "The Unity project includes the four chambers and replay scripts. The MIT licence covers code. Art and audio remain subject to the respective tool providers’ terms.",
      url: "https://github.com/olliefrost/afterimage"
    },
    evidence: {
      label: "Inspect the primary source evidence",
      note: "The team lists the development tools and separates the source code licence from the art and audio terms.",
      url: "https://github.com/olliefrost/afterimage/blob/2fdf4c82f212f1f91c353f91cf3c7043978348fb/README.md#credits"
    },
    resourceIds: [
      "claude-code",
      "unity-engine",
      "pixellab",
      "elevenlabs-sfx",
      "elevenlabs-music"
    ]
  },
  {
    id: "reflex-age-claude-code",
    title: "Reflex Age",
    description: "Click on cue, flick between targets and find the odd tile in five quick mouse challenges. Compare your scores, see a playful “reflex age” and save your result on the local daily leaderboard.",
    engine: "Unity 6.6 · C#",
    track: "2d",
    category: "ai-assisted",
    aiUse: "The developer used Claude Code for the first two releases. For version 0.3.0 they ran it in JetBrains Air inside Rider and reviewed its fix for players leaving the booth mid-game.",
    steps: [
      "Wait for green before your first click. Aim for the eight targets, then click green circles while avoiding red squares.",
      "Stop the moving bar on the gold line and find the tile with a different shade. Compare your five scores on the results screen.",
      "Start another round and leave the mouse untouched for 20 seconds. Check that the title screen returns without saving an abandoned run."
    ],
    tutorial: {
      label: "Read the creator’s project notes",
      kind: "quickstart",
      url: "https://github.com/khj1222/reflex-age/blob/2d10b6ccfd7b3b859c2171908b70105cbe52471a/README.md#the-five-tests"
    },
    demo: {
      label: "Download Reflex Age",
      note: "Extract the Windows x64 archive for version 0.3.0 on Windows 10 or 11. The game uses a mouse and stores the daily leaderboard locally.",
      url: "https://github.com/khj1222/reflex-age/releases/tag/v0.3.0",
      kind: "download"
    },
    source: {
      label: "Open the project repository",
      scope: "complete-project",
      note: "MIT-licensed Unity project. Assets/Scripts/Reflex.cs implements the tests. The README also documents simulated players for repeatable runs.",
      url: "https://github.com/khj1222/reflex-age"
    },
    evidence: {
      label: "Inspect the primary source evidence",
      note: "The development notes identify the coding client, the editor and the two commits associated with the idle timeout fix.",
      url: "https://github.com/khj1222/reflex-age/blob/2d10b6ccfd7b3b859c2171908b70105cbe52471a/README.md#how-it-was-made"
    },
    resourceIds: [
      "claude-code",
      "unity-engine"
    ]
  }
];
