import type { PayloadModels } from "../../content/contracts";
import { approvedImportedCollections } from "./approvedImportedCollections";

export type CommunityCollection = PayloadModels["collection"];
export const communityCollections = [
  {
    id: "awesome-ai-built-games",
    title: "Awesome AI-Built Games",
    url: "https://github.com/lappemic/awesome-ai-built-games",
    description:
      "Playable games made with AI coding tools, organized by genre with tool and engine credits where available.",
  },
  {
    id: "awesome-ai-browser-games",
    title: "Awesome AI Browser Games",
    url: "https://github.com/soler-yang/puzzlefern-awesome-ai-browser-games",
    description:
      "Free browser games grouped by how they use AI, from AI-assisted development to generated dialogue and other gameplay mechanics.",
  },
  {
    id: "vibegamer-awesome-ai-games",
    title: "VibeGamer · Awesome AI Games",
    url: "https://github.com/ummydev/awesome-ai-games",
    description:
      "Browse AI-made web games by model or genre. Entries link to creators and playable builds.",
  },
  {
    id: "gamesbyai-open-catalog",
    title: "GamesByAI Open Catalog",
    url: "https://github.com/gamesbyai/catalog",
    description:
      "Community-submitted games recorded in YAML with release links, creator credits, engines, and AI tools where disclosed.",
  },
  {
    id: "shyboy-ai-made-games",
    title: "AI-Made Games",
    url: "https://github.com/shyboy/ai-made-games",
    description:
      "A Chinese-language list of browser and desktop games, with links to releases, creators, and single-file HTML games in the repository.",
  },
  {
    id: "awesome-ai-game-case",
    title: "Awesome AI Game Case",
    url: "https://github.com/liang-zilong/awesome-ai-game-case",
    description:
      "A bilingual index of playable games and demos with creator links and notes on which AI workflows are still awaiting confirmation.",
  },
  {
    id: "ai-game-hub",
    title: "AI Game Hub · Made with AI",
    url: "https://aigamehub.app/en/ai-generated-games",
    description:
      "Find browser games from creators including those in Taiwan and Japan. This list requires a named AI tool from the maker or game page.",
  },
  {
    id: "vibegamedb",
    title: "VibeGameDB",
    url: "https://vibegamedb.com/en/games",
    description:
      "Search AI-coded games across web, desktop, and mobile by platform, language, tool, or release status. Profiles cite their evidence.",
  },
  {
    id: "awesome-ai-game-runtime",
    title: "Awesome AI Game",
    url: "https://github.com/bowen-aigame/awesome-ai-game",
    description:
      "Games with AI in the play loop, from conversations with NPCs and interactive stories to AI-driven simulations and party games.",
  },
  {
    id: "awesome-ai-native-games-collection",
    title: "Awesome AI-Native Games Collection",
    url: "https://github.com/igloomatics/Awesome-AI-native-games-collection",
    description:
      "A bilingual research catalogue of runtime AI games classified by mechanic and genre, with release states for games, demos, and prototypes.",
  },
  {
    id: "awesome-open-source-ai-native-games",
    title: "Awesome Open Source AI Native Games",
    url: "https://github.com/vifudotdev/awesome-open-source-ai-native-games",
    description:
      "Open-source AI-native game projects with playable builds and links to the original code. Browser starter projects have their own section.",
  },
  {
    id: "ai-playable",
    title: "AI Playable",
    url: "https://ai-playable-wine.vercel.app/",
    description:
      "Browse games and mods with AI that runs during play. Filter by voice or text NPCs, AI game masters, and local or online inference.",
  },
  {
    id: "zadely-ai-browser-games",
    title: "Zadely · AI Browser Games",
    url: "https://github.com/seraseraqqq/awesome-ai-browser-games#ai-built-and-ai-assisted-games",
    description:
      "Zadely’s curated AI-built browser games, grouped by genre with creator links, setup notes, and controls.",
  },
  {
    id: "awesome-html-games",
    title: "Awesome HTML Games",
    url: "https://github.com/GuoCoder/awesome-html-games",
    description:
      "A Chinese-language collection of AI-generated HTML5 games with launch links, original source references, and local archives where available.",
  },
  {
    id: "browsergaming-ai-built-games",
    title: "BrowserGaming · AI-Built Games",
    url: "https://browsergaming.com/ai-built/",
    description:
      "A browser game directory with many 3D titles. Profiles note the engine and link to public creator or jam evidence for AI use.",
  },
  {
    id: "awesome-opus-games",
    title: "Awesome Opus 5.5 Games",
    url: "https://github.com/VibeFin/awesome-opus-5.5-games",
    description:
      "Games made with Claude Opus 5.5, with screenshots, links to play, and source repositories where available.",
  },
  {
    id: "awesome-fable-games",
    title: "Awesome Fable 5.2",
    url: "https://github.com/fengyiqicoder/awesome-fable-5.2",
    description:
      "A multilingual collection of Fable 5.2 games and interactive worlds, with creator credits, animated previews, and a separate section for video demos.",
  },
  {
    id: "player1ai-codex-games",
    title: "Player1AI · ChatGPT and Codex Games",
    url: "https://player1ai.com/games-made-with-chatgpt-codex/",
    description:
      "Free web games that credit ChatGPT, Codex, or GPT models, with play links and details from creators about how they built them.",
  },
  {
    id: "prompt-arcade-gemini-games",
    title: "Prompt Arcade · Gemini Games",
    url: "https://promptarcade.net/browse/gemini/",
    description:
      "A short list of browser games that publicly credit Gemini. Entries describe the game and show how to reach its playable build.",
  },
  ...approvedImportedCollections,
] as const satisfies readonly CommunityCollection[];
