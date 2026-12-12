export const platformFields = {
  method: "Creation method",
  assets: "Asset editing",
  source: "Code export",
  multiplayer: "Multiplayer support",
  release: "Publishing options",
  cost: "Pricing & limits",
} as const;

export const gamePlatforms: Readonly<
  Record<string, Record<keyof typeof platformFields, string> | undefined>
> = {
  "google-playground": {
    method: "Prompt and editable design document",
    assets: "Sprite and audio tools in Asset Studio",
    source: "Not specified in the linked sources",
    multiplayer: "Turn-based and real-time modes in preview",
    release: "Unlisted playtest link or public listing",
    cost: "Weekly tokens with higher limits on paid plans",
  },
  astrocade: {
    method: "Studio prompts or an enabled remix",
    assets: "Revise the project in Studio or through MCP",
    source: "Not specified in the linked sources",
    multiplayer: "Not specified in the linked sources",
    release: "Submit to the Astrocade catalog for review",
    cost: "Not specified in the linked sources",
  },
  "rosebud-ai": {
    method: "Chat with a live game preview",
    assets: "Generate sprites, textures and 3D models",
    source: "Code download on eligible plans",
    multiplayer: "Multiplayer game creation supported",
    release: "Web links and plan-dependent Windows export",
    cost: "Free starting credits, paid upgrades",
  },
  "unity-spark": {
    method: "AI assistant and visual scene editor",
    assets: "Edit 3D objects and materials in the scene",
    source: "Not specified in the linked sources",
    multiplayer: "Not specified in the linked sources",
    release: "Unity Play or Google Playground, no build download",
    cost: "Beta access and Unity AI credits",
  },
  "roblox-build": {
    method: "Mobile prompts and playtesting",
    assets: "Describe characters, environments and sound",
    source: "Not specified in the linked sources",
    multiplayer:
      "Private test invites documented, simultaneous play unspecified",
    release: "Publish directly to Roblox",
    cost: "Not specified in the linked sources",
  },
  "google-ai-studio-build": {
    method: "Generate and edit a web app with Gemini",
    assets: "Import files and edit the project code",
    source: "Download ZIP or push to GitHub",
    multiplayer: "Turn-based example using Firebase",
    release: "Deploy to Cloud Run or self-host exported code",
    cost: "Cloud services may incur usage charges",
  },
  "gdevelop-ai-agent": {
    method: "Agent edits objects and event sheets",
    assets: "Edit objects, scenes and animations visually",
    source: "Editable GDevelop project",
    multiplayer: "GDevelop multiplayer lobbies",
    release: "Web, desktop and mobile builds",
    cost: "AI credits and build quotas vary by plan",
  },
  "replit-game-builder": {
    method: "Prompt, play and revise generated code",
    assets: "Edit generated files in the workspace",
    source: "Git repository with GitHub sync",
    multiplayer: "Not specified in the linked sources",
    release: "Publish a hosted web game",
    cost: "Starter tier and usage-based upgrades",
  },
};
