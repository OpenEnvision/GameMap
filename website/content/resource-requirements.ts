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
  "msdf-bmfont-xml": {
    environment: "Node.js CLI · MSDF-capable renderer",
    terms: "MIT generator · Check the font license separately",
  },
  "unity-sprite-editor": {
    environment: "Unity Editor · 2D Sprite package",
    terms: "Unity Editor software terms",
  },
  "unity-2d-lights": {
    environment: "Unity Editor · URP 2D Renderer",
    terms: "Unity Editor software terms",
  },
  "godot-2d-particles": {
    environment: "Godot 4 · 2D editor",
    terms: "MIT engine · Third-party assets have separate licenses",
  },
  "instant-meshes": {
    environment: "Windows, macOS or Linux · Linux requires Zenity",
    terms: "Project license covers redistribution and contributions",
  },
  xatlas: {
    environment: "C++ library · Integrate into an asset importer",
    terms: "MIT library",
  },
  "blender-node-wrangler": {
    environment: "Blender Shader Editor · Enable Node Wrangler",
    terms: "GPL-2.0-or-later add-on",
  },
  gltfpack: {
    environment: "Native CLI or npm package · glTF and GLB",
    terms: "MIT tool · Check loader support for compressed output",
  },
  "unity-lod-group": {
    environment: "Unity Editor · Renderers for each LOD level",
    terms: "Unity Editor software terms",
  },
  "gltf-validator": {
    environment: "Local browser check, CLI or npm package",
    terms: "Apache-2.0 tool · Browser checks run locally",
  },
  "ktx-software": {
    environment: "KTX command-line tools · KTX2-capable loader",
    terms: "Primarily Apache-2.0 · Component licenses vary",
  },
  "unreal-live-link-face": {
    environment:
      "Unreal Engine · Supported iOS or Android device on the same LAN",
    terms: "Check app store terms and Unreal Engine licensing",
  },
  "unreal-ik-retargeter": {
    environment: "Unreal Engine · Source and target IK Rigs",
    terms: "Unreal Engine EULA",
  },
  "godot-interactive-music": {
    environment: "Godot 4 · AudioStreamPlayer and aligned stems",
    terms: "MIT engine · Check music rights separately",
  },
  "rosebud-ai": {
    environment: "Rosebud browser editor",
    terms: "Code download and commercial rights depend on the plan",
  },
  "unity-spark": {
    environment: "Desktop browser with WebGPU",
    terms: "Closed beta with age and region restrictions",
  },
  "roblox-build": {
    environment: "Roblox mobile app",
    terms: "Account eligibility and rollout vary by region",
  },
  "google-ai-studio-build": {
    environment: "Browser and Google account",
    terms: "Firebase access needed for the multiplayer tutorial",
  },
  "gdevelop-ai-agent": {
    environment: "GDevelop web or desktop editor",
    terms: "AI credits and cloud builds depend on the plan",
  },
  "replit-game-builder": {
    environment: "Replit browser workspace",
    terms: "Agent usage and publishing limits depend on the plan",
  },
  "google-playground": {
    environment: "Desktop or mobile browser",
    terms: "18+ in supported regions · Creation access and credits vary",
  },
  astrocade: {
    environment: "Astrocade Studio · Web or iOS",
    terms: "Account required for MCP · Games are reviewed before listing",
  },
  playcanvas: {
    environment: "Browser with WebGL2 or WebGPU",
    terms: "MIT engine and Editor frontend; account for the hosted Editor",
  },
  "playcanvas-editor-mcp": {
    engine: "PlayCanvas Editor",
    environment:
      "Node.js 22.18 or later and a connected PlayCanvas Editor session",
    terms:
      "MIT server; operates with the connected Editor account’s permissions",
  },
  "playcanvas-first-physics-game": {
    engine: "PlayCanvas Editor",
    environment: "Desktop browser and keyboard",
    terms: "Free PlayCanvas account for the tutorial",
  },
  "playcanvas-platformer-starter": {
    engine: "PlayCanvas Engine",
    environment: "Node.js 22.23.2 or later, Vite and a browser",
    terms: "MIT scaffolder; local project",
  },
  "construct-3": {
    environment: "Modern web browser",
    terms: "Limited Free edition · Paid license for commercial use",
  },
  "construct-3-manual": {
    engine: "Construct 3",
    environment: "Web documentation",
  },
  "construct-3-spell-caster-tutorial": {
    engine: "Construct 3",
    environment: "Browser editor",
  },
  "construct-3-platformer-project": {
    engine: "Construct 3",
    environment: "Browser editor · Downloadable .c3p",
    terms: "Free edition limits apply",
  },
  comfyui: {
    environment: "Local installation or hosted workspace",
    terms: "GPL-3.0 code · model and custom-node terms vary",
  },
  "git-lfs": {
    environment:
      "Git and Git LFS client · LFS-compatible remote for sharing objects",
    terms: "Open-source client · remote storage and transfer terms vary",
  },
  "perforce-p4": {
    environment: "P4 Server · P4V or command-line client",
    terms: "Publisher licensing varies by deployment and team size",
  },
  nakama: {
    environment:
      "Docker Compose or standalone server · PostgreSQL-compatible database",
    terms: "Apache-2.0 server code · hosted and enterprise options separate",
  },
  "comfyui-first-text-to-image": {
    environment: "Local ComfyUI installation · Stable Diffusion 1.5 checkpoint",
    terms: "Review the checkpoint's terms before using generated art",
  },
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
  chiptone: { audioUse: "effects" },
  beepbox: { audioUse: "music" },
  "audacity-seamless-loop": { audioUse: "workflow" },
  "godot-adaptive-music-transitions": { audioUse: "music" },
  "wwise-music-transition-segments": { audioUse: "music" },
  "unreal-quartz-schedule-on-beat": { audioUse: "music" },
  "gamemaker-moving-audio-emitter": { audioUse: "effects" },
  "defold-control-repeated-sfx": { audioUse: "effects" },
  "phaser-audio-sprite-markers": { audioUse: "effects" },
  "unreal-sound-distance-shapes": { audioUse: "effects" },
  "fmod-audio-table-dialogue": { audioUse: "voice" },
  "unity-localize-audio-clips": { audioUse: "voice" },
  "renpy-auto-voice-lines": { audioUse: "voice" },
  "unity-mixer-snapshot-contrast": { audioUse: "workflow" },
  "mdn-enable-game-audio": { audioUse: "workflow" },
  "xbox-subtitles-and-captions": { audioUse: "voice" },
  woosh: { audioUse: "effects" },
  controlfoley: { audioUse: "effects" },
  flatsounds: { audioUse: "effects" },
  foleybench: { audioUse: "effects" },
  "unity-audio-mixer": { engine: "Unity", audioUse: "workflow" },
  "fmod-unity-kart-engine-audio": { engine: "Unity", audioUse: "workflow" },
  "fmod-celeste-live-mix": { audioUse: "workflow" },
  "godot-bpm-sync-demo": { engine: "Godot", audioUse: "music" },
  "unreal-metasounds-procedural-melody": {
    engine: "Unreal Engine",
    audioUse: "music",
  },
  "wwise-spatial-audio-gyms": { engine: "Unity", audioUse: "effects" },
  "unreal-metasounds": { engine: "Unreal Engine", audioUse: "effects" },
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
