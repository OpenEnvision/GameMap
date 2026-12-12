// These marks identify the target tool, while resource identities identify the project author.
export const engineMcpDirectory =
  "/resources/?collection=all&category=engine-mcp";

const unity = { name: "Unity", logo: "icons/unity.svg" };
const unreal = { name: "Unreal Engine", logo: "icons/unrealengine.svg" };

export const engineMcpTargets: Readonly<
  Partial<Record<string, { name: string; logo: string }>>
> = {
  "unity-cli-mcp": unity,
  "unity-mcp": unity,
  "mcp-unity": unity,
  "godot-mcp": { name: "Godot", logo: "icons/godotengine.svg" },
  "unreal-editor-mcp": unreal,
  "unreal-mcp": unreal,
  "mcp-for-blender": { name: "Blender", logo: "icons/blender.svg" },
  "roblox-studio-mcp": {
    name: "Roblox Studio",
    logo: "icons/roblox-studio.webp",
  },
  "phaser-editor-mcp": {
    name: "Phaser",
    logo: "logos/phaser-phaser-studio-68512df3fcdf.png",
  },
  "playcanvas-editor-mcp": {
    name: "PlayCanvas",
    logo: "logos/playcanvas-25e3a8736f77.webp",
  },
  "cocos-creator-mcp": {
    name: "Cocos Creator",
    logo: "icons/cocos-creator.png",
  },
  "defold-mcp": { name: "Defold", logo: "icons/defold.svg" },
  "gamemaker-mcp": { name: "GameMaker", logo: "icons/gamemaker.png" },
  "gdevelop-ai-mcp": {
    name: "GDevelop",
    logo: "logos/gdevelop-e35f00ddab8e.svg",
  },
};
