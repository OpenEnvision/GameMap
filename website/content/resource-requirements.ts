export const audioResourceUses = {
  music: "Music & soundtracks",
  effects: "Sound effects & ambience",
  voice: "Voice & dialogue",
  workflow: "Editing & engine integration",
} as const;

export type AudioResourceUse = keyof typeof audioResourceUses;

type ResourceRequirements = {
  engine?: string;
  environment?: string;
  terms?: string;
  audioUse?: AudioResourceUse;
};

/** Short selection facts taken from each record's reviewed sources. */
export const resourceRequirements: Readonly<
  Record<string, ResourceRequirements | undefined>
> = {
  "godot-engine": {
    engine: "Godot 4.x documentation",
    environment: "Windows, macOS and Linux editor",
    terms: "MIT",
  },
  "godot-mcp": {
    engine: "Godot",
    environment: "Local Node.js server and Godot executable",
  },
  "unity-mcp": {
    engine: "Unity 2021.3 LTS or newer (publisher minimum)",
    environment: "Local Unity Editor · Python 3.10+ · uv",
  },
  "gdevelop-ai-mcp": {
    engine: "GDevelop desktop editor",
    environment: "Windows, macOS and Linux · same computer as the agent",
    terms: "Sign-in for online features",
  },
  "godot-gut": {
    engine: "Godot · match the GUT release to the editor version",
    environment: "Editor or command line · GDScript",
    terms: "MIT",
  },
  gdunit4: {
    engine: "Godot 4.5 or newer for GdUnit4 6.x",
    environment: "Editor or CI · GDScript and C#",
    terms: "MIT",
  },
  "unity-test-framework": {
    engine: "Unity · use the package version supported by your editor",
    environment: "Edit Mode, Play Mode and command line",
  },
  "game-ci": {
    engine: "Unity · pin the Editor version in CI",
    environment: "Automated Unity tests on GitHub Actions",
    terms: "Unity license activation required",
  },
  "unreal-automation-tests": {
    engine: "Unreal Engine",
    environment: "Editor or command line · functional and content tests",
  },
  "unreal-gauntlet": {
    engine: "Unreal Engine · prepared cooked build required",
    environment: "AutomationTool · local machine or target device",
  },
  "unreal-insights": {
    engine: "Unreal Engine 5.9 documentation reviewed",
    environment: "Trace capture and Unreal Insights analysis",
    terms: "Unreal Engine EULA",
  },
  "playwright-test": {
    environment: "Chromium, Firefox and WebKit · local or CI",
    terms: "Apache-2.0",
  },
  "playwright-mcp": {
    environment: "Node.js · browser automation via MCP",
    terms: "Apache-2.0",
  },
  pixellab: {
    environment: "Hosted API and MCP",
    terms: "Commercial asset service",
  },
  scenario: {
    environment: "Hosted app, REST API and MCP beta",
    terms: "Account required",
  },
  meshy: {
    environment: "Hosted workspace and API · GLB / FBX",
    terms: "Account required · API usage consumes credits",
  },
  mixamo: {
    environment: "Hosted rigging and animation library",
    terms: "Adobe account required · regional restrictions",
  },
  "stable-audio-open": {
    audioUse: "effects",
    environment: "Local inference · Python",
    terms: "Model access gated · separate license for model weights",
  },
  "elevenlabs-music": {
    environment: "Hosted web app and API",
    terms: "Download and game-use rights vary by music plan",
    audioUse: "music",
  },
  "elevenlabs-sfx": {
    environment: "Hosted web app and API",
    terms:
      "Commercial game use and separate redistribution have different terms",
    audioUse: "effects",
  },
  "elevenlabs-speech": {
    environment: "Hosted web app and API",
    terms: "Commercial use requires a paid plan",
    audioUse: "voice",
  },
  suno: {
    environment: "Hosted web editor · account required",
    terms:
      "Commercial game use requires an eligible paid plan and permitted download",
    audioUse: "music",
  },
  "google-lyria-3": {
    environment: "Google Cloud API and studio · model in preview",
    terms: "Usage-based billing · Google Cloud pre-GA terms",
    audioUse: "music",
  },
  "kenney-audio": {
    environment: "Downloadable audio packs",
    terms: "CC0-1.0 asset license",
    audioUse: "effects",
  },
  freesound: {
    environment: "Downloadable recordings · separate API",
    terms: "Per-sound license · commercial API use requires separate terms",
    audioUse: "effects",
  },
  bfxr: {
    environment: "Browser synthesizer · WAV export",
    terms: "MIT source license",
    audioUse: "effects",
  },
  audacity: {
    environment: "Windows, macOS and Linux editor",
    terms: "Open-source editor · review imported audio rights separately",
    audioUse: "workflow",
  },
  "piper-tts": {
    environment: "Local CLI or Python · voice model download",
    terms: "GPL-3.0-or-later engine · review each voice’s terms",
    audioUse: "voice",
  },
  "fmod-studio": {
    engine: "Unity or Unreal Engine integrations",
    environment: "Desktop authoring · FMOD Engine and sound banks",
    terms: "Commercial game registration · eligibility-based Indie license",
    audioUse: "workflow",
  },
  "howler-js": {
    environment: "Browser JavaScript · Web Audio or HTML5 Audio",
    terms: "MIT",
    audioUse: "workflow",
  },
  "godot-game-audio": {
    engine: "Godot 4.x documentation",
    environment: "Godot editor · test web export playback separately",
    audioUse: "workflow",
  },
  wwise: {
    engine: "Unity or Unreal Engine integrations",
    environment: "Desktop authoring · Wwise Launcher and SoundBanks",
    terms: "Project release license · budget-based Indie eligibility",
    audioUse: "workflow",
  },
  aseprite: {
    environment: "Windows, macOS and Linux · desktop editor and CLI",
    terms: "Paid builds · source under Aseprite EULA",
  },
  tiled: {
    environment: "Windows, macOS and Linux · local level editor",
    terms: "Free editor · component licenses in repository",
  },
  spine: {
    engine: "Unity, Unreal Engine, Godot and supported web toolkits",
    environment: "Desktop editor · matching engine runtime",
    terms: "Paid export · editor and runtime license applies",
  },
  "kenney-game-assets": {
    environment: "Downloadable sprite, tile and UI packs",
    terms: "CC0 assets · check the pack’s included notice",
  },
  blockbench: {
    environment: "Desktop or browser editor · glTF / GLB",
    terms: "GPLv3 editor code · original user assets separate",
  },
  "poly-haven-assets": {
    environment: "Web asset downloads · public API available",
    terms: "CC0 assets · live API has separate terms",
  },
  "nvidia-ace": {
    engine: "Unreal Engine 5 plugins · beta C/C++ custom engine SDK",
    environment: "Cloud or on-device models · check hardware support",
    terms: "Check the selected SDK and model terms",
  },
  "hy-world-2": {
    environment:
      "CUDA and Python · at least four GPUs recommended for world generation",
    terms:
      "Tencent community license · model and output have territorial limits",
  },
  cursor: {
    environment:
      "Cursor editor · local project or separately configured cloud agent",
    terms: "Cursor account · feature and usage limits vary by plan",
  },
  "github-copilot": {
    environment: "Supported IDE · GitHub sign-in",
    terms: "Plan limits, AI Credits, and organization policy apply",
  },
  "bevy-engine": {
    environment: "Rust and Cargo · native or web target",
    terms: "MIT or Apache-2.0 for engine code · sample assets vary",
  },
  gamemaker: {
    environment: "GameMaker editor · GML or visual scripting",
    terms: "Free for non-commercial use · commercial and console terms differ",
  },
  "roblox-studio": {
    environment: "Roblox Studio · Windows or macOS · Luau",
    terms: "Free editor · Roblox account and public publishing eligibility",
  },
  renderdoc: {
    environment:
      "Supported graphics API · Windows, Linux or a supported target",
    terms: "MIT · capture games and programs you develop",
  },
  "google-cloud-device-run": {
    environment:
      "Google Cloud CLI or API · Android instrumentation or iOS XCTest",
    terms: "Cloud preview · project billing required",
  },
  "google-play-console": {
    environment: "Google Play Console · Android App Bundle",
    terms:
      "Google Play developer account · release requirements vary by account",
  },
  "app-store-connect": {
    environment: "App Store Connect web portal · Apple-platform build",
    terms: "Apple Developer Program access · App Review for public release",
  },
  "poki-developers": {
    environment: "HTML5 web build · desktop, mobile, and tablet",
    terms: "Developer terms, content moderation, and curated release",
  },
};
