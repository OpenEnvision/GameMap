import type { ContentEntry } from "./models";
import type { AttributionAgentId } from "../src/data/agentGameTypes";

// Only the structured engine field is parsed. Titles, tags and prose can refer
// to comparisons, optional integrations or other games.
const engineNames: readonly [RegExp, string][] = [
  [/^unity(?:3d)?\b/i, "unity-engine"],
  [/^(?:unreal engine|ue[45]?)\b/i, "unreal-engine"],
  [/^(?:custom )?godot\b/i, "godot-engine"],
  [/^three\.?js\b/i, "threejs"],
  [/^(?:react three fiber|r3f)\b/i, "react-three-fiber"],
  [/^babylon(?:\.?js)?\b/i, "babylonjs"],
  [/^pixi\.?js\b/i, "pixijs"],
  [/^phaser\b/i, "phaser"],
  [/^bevy\b/i, "bevy-engine"],
  [/^playcanvas\b/i, "playcanvas"],
  [/^cocos creator\b/i, "cocos-creator"],
  [/^defold\b/i, "defold"],
  [/^gdevelop\b/i, "gdevelop"],
  [/^gamemaker\b/i, "gamemaker"],
  [/^roblox studio\b/i, "roblox-studio"],
  [/^construct 3\b/i, "construct-3"],
  [/^raylib\b/i, "raylib"],
  [/^(?:löve|love2d)\b/i, "love2d"],
  [/^puzzlescript\b/i, "puzzlescript"],
  [/^blender\b/i, "blender"],
  [/^fmod\b/i, "fmod-studio"],
  [/^wwise\b/i, "wwise"],
];

function engineResources(engine: string) {
  if (
    /\?|\b(?:or|possibly|likely|maybe|uncertain|unconfirmed|unknown|not|unverified engine)\b|-(?:like|inspired)\b/i.test(
      engine,
    )
  )
    return [];
  const results: string[] = [];
  const parts = engine
    .replace(/^The supplied directory lists /i, "")
    .replace(/@react-three\/fiber\b/gi, "R3F")
    .split(/\s*(?:[+,/·;&]|\band\b)\s*/i);
  for (const part of parts) {
    const match = engineNames.find(([pattern]) => pattern.test(part.trim()));
    if (match) results.push(match[1]);
  }
  return results;
}

// A creator's generic model credit cannot identify an IDE, client or version.
const clientResources: Partial<Record<AttributionAgentId, string>> = {
  codex: "codex",
  "claude-code": "claude-code",
  "gemini-cli": "gemini-cli",
  antigravity: "antigravity",
  cursor: "cursor",
  copilot: "github-copilot",
  opencode: "opencode",
  aider: "aider",
  cline: "cline",
  kiro: "kiro",
};

// Reviewed links from each game's production credits, source notes or explicit
// editor support. Keep them out of the original game records and payloads.
const reviewedLinks: Readonly<Record<string, readonly string[]>> = {
  "open3d-quetoo": ["trenchbroom"], // Level editor support in description.
  "gothicvania-codex": ["tiled"], // Author-built level.
  "open3d-scavenge-drill": ["nakama"], // WebRTC signaling.
  "jam-reia-pre-alpha": ["git-lfs"],
  "open3d-thrive": ["git-lfs"],
  "open3d-xyz": ["git-lfs"],
  "open3d-the-chamber-crowd": ["git-lfs"],
  "supermarket-simulator-cursor": ["git-lfs"],
  "jam-crazy-bike": ["blender"],
  "jam-greenway": ["blender"],
  "open3d-dogwalk": ["blender"],
  "open3d-polyrace": ["blender"],
  "open3d-gravewake": ["blender"],
  "open3d-pine-island-demo": ["blender"],
  "open3d-raptor-race-fable": ["blender"],
  "threejsai-nightclub-drift-speed": ["blender"],
  "threejsai-the-thousand-plated": ["blender"],
  "project-plateau": ["blender"],
  "long-wind-claude": ["mixamo"],
  "golden-hour-skatepark-cursor": ["mixamo"],
  "jam-ancient-secrets": ["mixamo", "kenney-game-assets"],
  "open3d-red-hat-runner": ["mixamo"],
  "open3d-ironveil": ["mixamo"],
  "jam-twokoban": ["kenney-game-assets", "kenney-audio"],
  "jam-metashift": ["kenney-game-assets", "kenney-audio"],
  "jam-neon-desert": ["kenney-game-assets", "kenney-audio"],
  "jam-shoot-into-the-void": ["kenney-game-assets", "kenney-audio"],
  "jam-lost-and-found-gamejam26": ["kenney-audio"],
  "jam-luxel": ["kenney-audio"],
  "jam-polygon-protocol": ["kenney-game-assets"],
  "jam-operation-spin": ["poly-haven-assets"],
  "open3d-wild-fields-1648": ["poly-haven-assets"],
  "open3d-fable5-2game": ["poly-haven-assets"],
  "open3d-a-wedding-game": ["comfyui"],
  "minimal-rogue-claude": ["suno"],
  "pokemon-tactics-claude": ["pixellab"],
  "lightkeeper-thedannos": ["suno", "elevenlabs-sfx"],
};

export function indexResourceExamples(
  games: readonly ContentEntry[],
  aliases: ReadonlyMap<string, ContentEntry>,
  attributions: Readonly<Record<string, readonly AttributionAgentId[]>>,
  available: ReadonlySet<string>,
) {
  const index = new Map<string, Set<ContentEntry<"example">>>();
  for (const game of games) {
    if (game.kind !== "example") continue;
    const canonical = aliases.get(game.key) ?? game;
    if (canonical.kind !== "example") continue;
    const ids = [
      ...game.data.resourceIds,
      ...engineResources(game.data.engine),
      ...(Object.hasOwn(attributions, game.id)
        ? attributions[game.id].map((id) => clientResources[id])
        : []),
      ...(Object.hasOwn(reviewedLinks, game.id) ? reviewedLinks[game.id] : []),
    ];
    for (const id of ids) {
      if (!id || !available.has(id)) continue;
      const matches = index.get(id) ?? new Set<ContentEntry<"example">>();
      matches.add(canonical);
      index.set(id, matches);
    }
  }
  return index;
}
