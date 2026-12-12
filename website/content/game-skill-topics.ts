/** A skill can support several tasks. Engine and client support are tracked separately. */
export const skillTopics: readonly {
  id: string;
  label: string;
  ids: readonly string[];
}[] = [
  {
    id: "game-ai",
    label: "Game AI",
    ids: [
      "gamedev-npc-decisions",
      "nice-wolf-unity-npc-behavior",
      "divergent-godot-navigation",
      "wyrd-interactive-fiction",
      "kaggle-openspiel-games",
      "gamedev-procedural-levels",
    ],
  },
  {
    id: "design",
    label: "Design & narrative",
    ids: [
      "level-design-book-skill",
      "gamedev-dialogue-systems",
      "wyrd-interactive-fiction",
      "gamedev-procedural-levels",
      "yuki-game-balance",
      "yuki-game-design-review",
      "openai-game-ui",
    ],
  },
  {
    id: "gameplay",
    label: "Gameplay & engines",
    ids: [
      "openai-phaser-2d",
      "openai-three-webgl",
      "openai-react-three-fiber",
      "smanaton-bevy-ecs",
      "terminal-skills-babylonjs",
      "chrislaupama-threejs-game-studio",
      "nice-wolf-unity-npc-behavior",
      "divergent-godot-navigation",
      "epic-unreal-claude-skills",
      "claude-code-game-studios",
      "unity-agent-workflow-skills",
      "phaser-official-agent-skills",
      "godot-prompter-agent-skills",
      "gamedev-agent-skills-router",
    ],
  },
  {
    id: "assets",
    label: "Art & audio",
    ids: [
      "pxl-pixel-art-skill",
      "summer-sprite-sheet-skill",
      "elevenlabs-sound-effects-skill",
      "tripo-game-asset-skill",
      "openai-sprite-pipeline",
      "openai-game-ui",
      "openai-web-3d-assets",
      "playgama-web-game-assets-skill",
    ],
  },
  {
    id: "testing",
    label: "Playtesting & performance",
    ids: [
      "openai-game-playtest",
      "jrejaud-playtest-recordings",
      "playgama-web-game-performance-skill",
      "yuki-game-balance",
      "kaggle-openspiel-games",
      "unity-agent-workflow-skills",
    ],
  },
];
