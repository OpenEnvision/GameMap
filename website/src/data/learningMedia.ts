import { open3dRound5Media } from "./open3dRound5Media";
import { communityMedia } from "./communityMedia";
import { jamGameMedia } from "./jamGameMedia";
import { approvedImportedMedia } from "./approvedImportedMedia";

import type { z } from "zod";
import type { learningMediaSchema } from "../../content/contracts";
type CanonicalLearningMedia = z.infer<typeof learningMediaSchema>;
/** Git input boundary only: the initial import makes documented browser captures explicit. */
export type LearningMedia = Omit<CanonicalLearningMedia, "origin"> & {
  origin?: CanonicalLearningMedia["origin"];
};

// Browser/local captures and attributed creator screenshots. See docs/reference/media-sources.md.
export const learningMedia: Record<string, LearningMedia> = {
  "ephemera-claude-code": {
    src: "media/learning/ephemera-claude-code.webp",
    alt: "A blue ocean planet rises above a cratered moon in the starry sky.",
    caption: "Dawnhollow and its moon in 0xWerz’s real-time Unreal Engine capture.",
    sourceUrl: "https://github.com/0xWerz/ephemera/blob/e9e0a38448deb70907563d47d4e0648e9f79356f/media/2_planet_and_moon.jpg",
    origin: "creator-screenshot",
    originalImageUrl: "https://raw.githubusercontent.com/0xWerz/ephemera/e9e0a38448deb70907563d47d4e0648e9f79356f/media/2_planet_and_moon.jpg",
    reviewedAt: "2026-12-12",
    width: 1280,
    height: 720
  },
  "reflex-age-claude-code": {
    src: "media/learning/reflex-age-claude-code.webp",
    alt: "The results screen shows 697 points, a reflex age of 32 and scores for all five tests.",
    caption: "khj1222’s in-game results screen before saving a score to the local leaderboard.",
    sourceUrl: "https://github.com/khj1222/reflex-age/blob/2d10b6ccfd7b3b859c2171908b70105cbe52471a/docs/result.png",
    origin: "creator-screenshot",
    originalImageUrl: "https://raw.githubusercontent.com/khj1222/reflex-age/2d10b6ccfd7b3b859c2171908b70105cbe52471a/docs/result.png",
    reviewedAt: "2026-12-12",
    width: 1280,
    height: 720
  },
  "otherlife-life-crossroads": {
    src: "media/learning/otherlife-life-crossroads.webp",
    alt: "Chinese pixel-art scene of a family outside a house.",
    caption: "A frame from LancerLSY’s in-game life-stage sequence.",
    sourceUrl: "https://github.com/LancerLSY/life-crossroads#readme",
    origin: "creator-screenshot",
    originalImageUrl: "https://raw.githubusercontent.com/LancerLSY/life-crossroads/main/docs/media/life-stages.gif",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "nomad-space-shooter": {
    src: "media/learning/nomad-space-shooter.webp",
    alt: "Colorful formations of invaders above the player's ship in Stage 1.",
    caption: "The public browser game after starting Stage 1 and firing.",
    sourceUrl: "https://nomad-worker-studio.github.io/space-shooter/",
    origin: "browser-capture",
    capturedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "codex-mortis": {
    src: "media/learning/codex-mortis.webp",
    alt: "Player HUD, spell effects, and undead hordes in four gameplay views.",
    caption: "GROLAF’s four-panel gameplay image from the Steam release.",
    sourceUrl: "https://store.steampowered.com/app/4084120/",
    origin: "creator-screenshot",
    originalImageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4084120/c1a4019f9a7ed3afba72256557b05f580c8a678d/ss_c1a4019f9a7ed3afba72256557b05f580c8a678d.1920x1080.jpg?t=1790624630",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "ski-lines-trail-map": {
    src: "media/learning/ski-lines-trail-map.webp",
    alt: "Ski routes and lifts drawn across a mountain map with resort tools on the left.",
    caption: "Yunogames’ trail map and live planning interface.",
    sourceUrl: "https://store.steampowered.com/app/4854120/",
    origin: "creator-screenshot",
    originalImageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4854120/3eb99af627e1fdde5cc689868deb7797901c74e1/ss_3eb99af627e1fdde5cc689868deb7797901c74e1.1920x1080.jpg?t=1796166014",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "orrow-spawn": {
    src: "media/learning/orrow-spawn.webp",
    alt: "A rider in shallow turquoise water below suspended shipwrecks.",
    caption: "Spawn creator @j’s in-game capture from horseback.",
    sourceUrl: "https://www.spawn.co/@j/orrow",
    origin: "creator-screenshot",
    originalImageUrl: "https://spawnfile.io/dev/spawn-clips/v1/2c540253-ebf7-4de3-9fc1-69f23f1cc4fe/seo-preview/seo-thumbnail/value.39224f3138d4e112d680b8f18e1fef7ca89df55fbc2840e181af96ad49ea0e81.jpg",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "justice-mobile": {
    src: "media/learning/justice-mobile.webp",
    alt: "Two contestants alongside the AI arena interface in the Chinese edition.",
    caption: "NetEase Fuxi’s version 2.2.2 AI arena screenshot.",
    sourceUrl: "https://fuxi.netease.com/database/1264",
    origin: "creator-screenshot",
    originalImageUrl: "https://static.fuxi.netease.com/fuxi-official/web/20241122/8e4d64d8e1ca7e242c15456c1cb5b40e.png",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "ai-art-impostor-pocketpair": {
    src: "media/learning/ai-art-impostor-pocketpair.webp",
    alt: "A party-game screen announcing the theme and the player's secret impostor role.",
    caption: "Pocketpair’s theme announcement in a round of AI: Art Impostor.",
    sourceUrl: "https://store.steampowered.com/app/2154230/",
    origin: "creator-screenshot",
    originalImageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2154230/ss_be402be4020ca26d3889d9a9af5d9bae578fa996.1920x1080.jpg?t=1745915662",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "pick-me-pick-me-optillusion": {
    src: "media/learning/pick-me-pick-me-optillusion.webp",
    alt: "Two characters trade dialogue in a dating battle.",
    caption: "Optillusion’s screenshot of a dating match.",
    sourceUrl: "https://store.steampowered.com/app/3189430/",
    origin: "creator-screenshot",
    originalImageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3189430/ss_6bb9d430fa18315f8e7a8006e95d25643ee1fa16.1920x1080.jpg?t=1749060718",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "doki-doki-ai-interrogation": {
    src: "media/learning/doki-doki-ai-interrogation.webp",
    alt: "A green holographic suspect and question input in a dark interview room.",
    caption: "YAMADA’s screenshot of an interrogation, with room controls and question entry.",
    sourceUrl: "https://store.steampowered.com/app/2844700/",
    origin: "creator-screenshot",
    originalImageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2844700/ss_52c29a435807dd3da061394d49f18e9766293cdd.1920x1080.jpg?t=1753613928",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "couch-detective-gamtropy": {
    src: "media/learning/couch-detective-gamtropy.webp",
    alt: "A lateral-thinking puzzle with question and answer bubbles in front of a bar.",
    caption: "Gamtropy’s in-game screenshot of a lateral-thinking puzzle.",
    sourceUrl: "https://store.steampowered.com/app/3600810/",
    origin: "creator-screenshot",
    originalImageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3600810/74a1f2051f83249eb7bee6d207863c363ee0b59d/ss_74a1f2051f83249eb7bee6d207863c363ee0b59d.1920x1080.jpg?t=1779831883",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "magical-mic-duel-relu": {
    src: "media/learning/magical-mic-duel-relu.webp",
    alt: "Two spellcasters in a duel with status bars and a countdown.",
    caption: "ReLU Games’ screenshot of the countdown during a voice-driven duel.",
    sourceUrl: "https://store.steampowered.com/app/2696400/",
    origin: "creator-screenshot",
    originalImageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2696400/ss_27bef69a92fa0b5eb18f09aac438eead265d40c5.1920x1080.jpg?t=1760355389",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "ai-society-b8ve": {
    src: "media/learning/ai-society-b8ve.webp",
    alt: "An overhead pixel-art town with homes, market stalls, paths, and residents.",
    caption: "b8ve’s image of the AI Town mode.",
    sourceUrl: "https://store.steampowered.com/app/4468180/",
    origin: "creator-screenshot",
    originalImageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4468180/a67dfe6c63cd247c95f57b09fb871c8a4d426536/ss_a67dfe6c63cd247c95f57b09fb871c8a4d426536.1920x1080.jpg",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "ai-cultivation-world-simulator": {
    src: "media/learning/ai-cultivation-world-simulator.webp",
    alt: "Chinese text showing a cultivator's current reasoning in the simulation interface.",
    caption: "Fat Bridge Studio’s screenshot of a cultivator’s reasoning panel.",
    sourceUrl: "https://github.com/4thfever/cultivation-world-simulator",
    origin: "creator-screenshot",
    originalImageUrl: "https://raw.githubusercontent.com/4thfever/cultivation-world-simulator/main/assets/zh-CN/screenshots/%E6%80%9D%E8%80%83.png",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "hearthlight": {
    src: "media/learning/hearthlight.webp",
    alt: "The player in a pixel-art village with open quests and an inventory bar.",
    caption: "The creator’s solo-mode screenshot with the compact HUD.",
    sourceUrl: "https://github.com/Hearthlight/hearthlight.github.io",
    origin: "creator-screenshot",
    originalImageUrl: "https://raw.githubusercontent.com/Hearthlight/hearthlight.github.io/main/docs/screenshots/solo_hud_compact.png",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "turf-war-taipei": {
    src: "media/learning/turf-war-taipei.webp",
    alt: "An in-game first-person view of an urban street beneath a covered walkway.",
    caption: "The creator’s screenshot of the Ximending map.",
    sourceUrl: "https://github.com/madeyexz/turfwar",
    origin: "creator-screenshot",
    originalImageUrl: "https://raw.githubusercontent.com/madeyexz/turfwar/dev/docs/media/screenshot-ximending-fight.jpg",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  "fly-pieter": {
    src: "media/learning/fly-pieter.webp",
    alt: "An airfield seen from a small aircraft, with a minimap and other aircraft on screen.",
    caption: "Pieter Levels’ browser-flight screenshot.",
    sourceUrl: "https://levels.io/fly-pieter-com-vibecoded-flight-simulator",
    origin: "creator-screenshot",
    originalImageUrl: "https://r2.levels.io/covers/fly-pieter-com-vibecoded-flight-simulator.jpg",
    reviewedAt: "2026-12-10",
    width: 1280,
    height: 720
  },
  ...communityMedia,
  ...jamGameMedia,
  ...open3dRound5Media,
  ...approvedImportedMedia,
  "moonlight-mayhem-codex": {
    src: "media/learning/moonlight-mayhem-codex.webp",
    alt: "A playable raccoon character in a 3D museum, with crew rescue objectives and security patrols.",
    caption:
      "Inside the museum: crew rescue, security, and the Golden Sardine.",
    sourceUrl: "https://simonw.github.io/raccoon-heist-codex/",
    capturedAt: "2026-10-18",
    width: 1280,
    height: 720,
  },
  "tron-exonix-claude": {
    src: "media/learning/tron-exonix-claude.webp",
    alt: "The neon TRON: EXONIX game board with a player vehicle, moving enemies, and territory boundaries.",
    caption: "The live Godot build: neon territory capture and moving enemies.",
    sourceUrl: "https://www.top3d.ai/demo/exonix-build/index.html",
    capturedAt: "2026-10-18",
    width: 1280,
    height: 720,
  },
  "claude-agent-team-tetris": {
    src: "media/learning/claude-agent-team-tetris.webp",
    alt: "Tetris in play, showing colored blocks, the next piece, score, and keyboard controls.",
    caption: "The agent team’s finished game, with real-time board and score.",
    sourceUrl: "https://caiguanhao.github.io/tetris/",
    capturedAt: "2026-10-18",
    width: 1280,
    height: 720,
  },
  "tower-of-time-ai-build": {
    src: "media/learning/tower-of-time-ai-build.webp",
    alt: "Tower of Time gameplay, showing a pixel-art space station, the player ship, an enemy, and base health.",
    caption:
      "The playable battlefield behind the author’s rewind-mechanic prompts.",
    sourceUrl: "https://m4v3k.itch.io/tower-of-time",
    capturedAt: "2026-10-18",
    width: 1280,
    height: 720,
  },
  "raccoon-heist-claude": {
    src: "media/learning/raccoon-heist-claude.webp",
    alt: "Raccoon Heist gameplay with a 3D backyard, the player raccoon, collectible loot, and a countdown HUD.",
    caption:
      "A night in the backyard: loot, patrols, and a race back to the dumpster.",
    sourceUrl: "https://simonw.github.io/raccoon-heist/",
    capturedAt: "2026-10-18",
    width: 1280,
    height: 720,
  },
  "opengame-tower-defense": {
    src: "media/learning/opengame-tower-defense.webp",
    alt: "Hajimi Defense gameplay with a cat base, tower placement spaces, and incoming enemy waves.",
    caption:
      "The generated tower-defense game, with its build grid and live waves.",
    sourceUrl:
      "https://yelonhu.github.io/OpenGame-landing-page/games/hajimi/index.html",
    capturedAt: "2026-10-18",
    width: 1280,
    height: 720,
  },
  "opengame-marvel-platformer": {
    src: "media/learning/opengame-marvel-platformer.webp",
    alt: "Infinity Strike gameplay with a selectable hero in a pixel-art city combat stage.",
    caption: "From the hero-selection prompt to a playable city action stage.",
    sourceUrl:
      "https://yelonhu.github.io/OpenGame-landing-page/games/marvel/index.html",
    capturedAt: "2026-10-18",
    width: 1280,
    height: 720,
  },
  "opengame-arithmancy-card-battle": {
    src: "media/learning/opengame-arithmancy-card-battle.webp",
    alt: "Arithmancy Academy’s playable spell-card duel with card choices, health bars, and the turn counter.",
    caption:
      "A real card duel: spell choices, turns, and connected battle state.",
    sourceUrl:
      "https://yelonhu.github.io/OpenGame-landing-page/games/harryPotter/index.html",
    capturedAt: "2026-10-18",
    width: 1280,
    height: 720,
  },
  "opengame-mandalorian-shooter": {
    src: "media/learning/opengame-mandalorian-shooter.webp",
    alt: "Mandalorian Protocol’s top-down Imperial Base level, with the player character and combat HUD.",
    caption:
      "The generated top-down shooter, captured inside the Imperial Base.",
    sourceUrl:
      "https://yelonhu.github.io/OpenGame-landing-page/games/starWars/index.html",
    capturedAt: "2026-10-18",
    width: 1280,
    height: 720,
  },
  "inkline-town": {
    src: "media/learning/inkline-town.webp",
    alt: "An isometric 3D town rendered in thin ink lines showing houses, town hall, windmills, supply bars, and road-building controls.",
    caption:
      "Sandro Maglione’s gameplay screenshot of a year-6 island town with active settler, resource, and construction HUD.",
    sourceUrl:
      "https://github.com/SandroMaglione/inkline-town/blob/a25c36de142457239a856753424bc0f6af2c95a3/docs/screenshots/town-complete.webp",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/SandroMaglione/inkline-town/a25c36de142457239a856753424bc0f6af2c95a3/docs/screenshots/town-complete.webp",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "sakura-fantasy": {
    src: "media/learning/sakura-fantasy.webp",
    alt: "A wooden boat gliding under an arched red bridge along a misty mountain river lined with trees and flowers.",
    caption:
      "Bill Chan’s real-time WebGL2 gameplay frame of the river boat passing beneath the valley bridge.",
    sourceUrl:
      "https://github.com/billpwchan/sakura-fantasy/blob/57637ed30997937e84e785c13b3e8e7dc72fbaed/docs/media/journey-3-bridge.jpg",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/billpwchan/sakura-fantasy/57637ed30997937e84e785c13b3e8e7dc72fbaed/docs/media/journey-3-bridge.jpg",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "halcyon-atoll": {
    src: "media/learning/halcyon-atoll.webp",
    alt: "An aerial view of a forested tropical island peak ringed by turquoise coral shallows, white beaches, bungalows, and outer reef surf.",
    caption:
      "Bill Chan’s real-time Three.js screenshot overlooking the tropical atoll, coral lagoon, and pier.",
    sourceUrl:
      "https://github.com/billpwchan/halcyon/blob/d06d15dec5c768d45397845dc627915f17f7150b/docs/media/atoll.jpg",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/billpwchan/halcyon/d06d15dec5c768d45397845dc627915f17f7150b/docs/media/atoll.jpg",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "felt-world": {
    src: "media/learning/felt-world.webp",
    alt: "A needle-felted bird flying above colorful felt houses, a road with cars, stitched HUD panels, and a corner minimap.",
    caption:
      "The creator’s in-game screenshot flying over Buttonbury as the felt bird at 73 km/h.",
    sourceUrl:
      "https://github.com/az9713/opus-5.5-open-world-game/blob/53adf4f7be44d0ccc653f7e43b162dfdfcf079bf/screenshots/bird-town.jpg",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/az9713/opus-5.5-open-world-game/53adf4f7be44d0ccc653f7e43b162dfdfcf079bf/screenshots/bird-town.jpg",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "pusula-arena": {
    src: "media/learning/pusula-arena.webp",
    alt: "Cel-shaded pirate fighters squaring off on a compass-painted wooden harbor pier with health bars, wave counter, and ability icons.",
    caption:
      "cxkki’s gameplay screenshot of Wave 5/6 in Harbor Raid mode with special ability HUD.",
    sourceUrl:
      "https://github.com/cxkki/pusula-arena/blob/a94172ad9b7af03514f4b98086a5ff42a5bbbf8d/raid.png",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/cxkki/pusula-arena/a94172ad9b7af03514f4b98086a5ff42a5bbbf8d/raid.png",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "paper-generals": {
    src: "media/learning/paper-generals.webp",
    alt: "A 3D hand-drawn notebook-paper chessboard with illustrated paper-cutout animal pieces, move list, and player controls.",
    caption:
      "The creator’s gameplay screenshot of a 3D notebook Chess match using the Forest Friends piece set.",
    sourceUrl:
      "https://github.com/hehehai/papergenerals/blob/dfb35056e587b1394fb12d0cf1b22920dbe74859/apps/web/public/press/screenshots/play-3d.jpg",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/hehehai/papergenerals/dfb35056e587b1394fb12d0cf1b22920dbe74859/apps/web/public/press/screenshots/play-3d.jpg",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "moth-hour": {
    src: "media/learning/moth-hour.webp",
    alt: "A glowing white moth inside a luminous eclipse ring surrounded by pink and gold bullet spirals in a lantern-lit night garden.",
    caption:
      "oryn-dev’s gameplay screenshot of The Lantern Garden with a full moon eclipse ready to clear bullets.",
    sourceUrl:
      "https://github.com/oryn-dev/babylonjs-bullet-hell/blob/2bc7a8f09ac9fc4cab55a541c0b23077395d1f0f/docs/screenshot-1.jpg",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/oryn-dev/babylonjs-bullet-hell/2bc7a8f09ac9fc4cab55a541c0b23077395d1f0f/docs/screenshot-1.jpg",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "skill-lines-roguematcher": {
    src: "media/learning/skill-lines-roguematcher.webp",
    alt: "A 9x9 puzzle board populated with illustrated nut pieces mid-match, showing a +50 combo popup, next refill preview, and skill build panel.",
    caption:
      "Li Game Academy’s 0.0.3 gameplay screenshot of a five-in-a-row match triggering the Row Sweeper skill.",
    sourceUrl:
      "https://github.com/LiGameAcademy/GodotRogueMatcher/blob/1d526f1b4258bf0c3c646c51e9ece7f6628ed7d8/docs/preview/release_0_0_3/02_five_in_a_row_chain.png",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/LiGameAcademy/GodotRogueMatcher/1d526f1b4258bf0c3c646c51e9ece7f6628ed7d8/docs/preview/release_0_0_3/02_five_in_a_row_chain.png",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "next-please-clinic": {
    src: "media/learning/next-please-clinic.webp",
    alt: "A pixel-art 1983 clinic desk with a waiting patient, eye chart, referral slip, and an occupational health certificate stamped FIT.",
    caption:
      "Robert Chaba’s gameplay screenshot of the consulting room desk with a referral and stamped certificate.",
    sourceUrl:
      "https://github.com/robertchaba/next-please/blob/2f04bda15f0dfbe008bac9b33df3d5ec807939fa/assets/screenshots/next-please-gameplay-en.png",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/robertchaba/next-please/2f04bda15f0dfbe008bac9b33df3d5ec807939fa/assets/screenshots/next-please-gameplay-en.png",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "18-floors-of-mayhem": {
    src: "media/learning/18-floors-of-mayhem.webp",
    alt: "A pixel-art side-scrolling boss stage on a mountain rope bridge facing an armored Monkey King boss with health and shield bars.",
    caption:
      "Andy Hu’s gameplay screenshot of the side-scrolling boss encounter with active score and boss health HUD.",
    sourceUrl:
      "https://github.com/andyhuo520/18-floors-of-mayhem/blob/99d7215966762a13b17b54d36f9ae3e3b96f98df/docs/%E5%AD%99%E6%82%9F%E7%A9%BA%E5%B9%B3%E5%8F%B0%E6%88%98.png",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/andyhuo520/18-floors-of-mayhem/99d7215966762a13b17b54d36f9ae3e3b96f98df/docs/%E5%AD%99%E6%82%9F%E7%A9%BA%E5%B9%B3%E5%8F%B0%E6%88%98.png",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "schichtwechsel": {
    src: "media/learning/schichtwechsel.webp",
    alt: "A top-down pixel-art semiconductor cleanroom with a suited worker in a purple plasma zone, two patrolling shadow figures, and a layer 7/8 HUD.",
    caption:
      "Maurizio Odenwaeller’s gameplay screenshot of Layer 7 (Contacts) showing plasma chambers and shadows from the previous shift.",
    sourceUrl:
      "https://github.com/MauiPi82/schichtwechsel/blob/4dc9e83e0f7d76e6049e9ad15001ca425f1d6e58/docs/itch/shot-3-plasma.png",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://raw.githubusercontent.com/MauiPi82/schichtwechsel/4dc9e83e0f7d76e6049e9ad15001ca425f1d6e58/docs/itch/shot-3-plasma.png",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "astral-jump": {
    src: "media/learning/astral-jump.webp",
    alt: "A pixel-art platforming stage where a glowing spirit floats upward tethered to its standing body inside a blue astral field, with hearts, energy bar, and stage 1-3 timer.",
    caption:
      "David7ce’s gameplay screenshot of Stage 1-3 showing astral projection mid-flight across platforms.",
    sourceUrl: "https://david7ce.itch.io/astral-jump",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://img.itch.zone/aW1hZ2UvNTQzMTQzNi8zMzE0MDEwNi5wbmc=/original/gTzuHQ.png",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "navigate-me": {
    src: "media/learning/navigate-me.webp",
    alt: "A top-down pixel-art ship inside a fog clearing following a glowing amber radio interference lane across dark water past a rocky shore.",
    caption:
      "Adrian Jaworek’s gameplay screenshot showing the ship tracking the constructive-interference radio lane through fog.",
    sourceUrl: "https://kolegaliterat.itch.io/navigate-me",
    origin: "creator-screenshot",
    originalImageUrl:
      "https://img.itch.zone/aW1hZ2UvNTQ3MzY5OS8zMzAwMTk0MS5wbmc=/original/aTUPCx.png",
    reviewedAt: "2026-12-21",
    width: 1280,
    height: 720,
  },
  "fable-cities": {
    "src": "media/learning/fable-cities.webp",
    "alt": "An isometric 3D coastal city with skyscrapers, bridges, parks, population HUD of 11,478 citizens, and Roads, Zoning, and Services toolbar.",
    "caption": "The creator’s gameplay screenshot of a busy coastal city with active demand gauges and construction toolbar.",
    "sourceUrl": "https://github.com/rawprogress/fable-cities/blob/aea8b1035030952555395de0c1de14ba693a1427/assets/hero.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/rawprogress/fable-cities/aea8b1035030952555395de0c1de14ba693a1427/assets/hero.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "utsuroi": {
    "src": "media/learning/utsuroi.webp",
    "alt": "An eight-panel composite of real-time 3D Kyoto house and garden scenes from sunrise to dusk, including stone lanterns, tatami rooms, dry rock garden, and cedar bath.",
    "caption": "Bill Chan’s real-time WebGL2 frames from eight chapters of the walk through the Kyoto house and garden.",
    "sourceUrl": "https://github.com/billpwchan/utsuroi/blob/4d8754dbb023508fa0b7c20de758ce928477d19c/docs/media/walk.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/billpwchan/utsuroi/4d8754dbb023508fa0b7c20de758ce928477d19c/docs/media/walk.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "ponpoko-kart": {
    "src": "media/learning/ponpoko-kart.webp",
    "alt": "Animal kart racers lined up beneath a tall red torii gate on a Japanese countryside asphalt circuit with misty mountains ahead.",
    "caption": "tanuu5’s gameplay screenshot at the red torii starting line with rival karts on the grid.",
    "sourceUrl": "https://github.com/tanuu5/ponpoko-kart/blob/88edb72d25c2f957431cc4d12547d3138d1bca48/docs/screenshots/hero.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/tanuu5/ponpoko-kart/88edb72d25c2f957431cc4d12547d3138d1bca48/docs/screenshots/hero.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "kalmar-wasteland": {
    "src": "media/learning/kalmar-wasteland.webp",
    "alt": "First-person cockpit view inside a rusted V8 battle car with cracked windshield, gauges, minimap, weapon slots, and dust-hazed European city streets ahead.",
    "caption": "The creator’s cockpit gameplay screenshot cruising Open Streets in Kalmar.",
    "sourceUrl": "https://github.com/fltman/wasteland-builder/blob/efc1ef3b8eaba0f30554262580d18735c9738628/docs/images/kalmar-cockpit.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/fltman/wasteland-builder/efc1ef3b8eaba0f30554262580d18735c9738628/docs/images/kalmar-cockpit.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "furnace-choir": {
    "src": "media/learning/furnace-choir.webp",
    "alt": "First-person retro 3D view firing a glowing Bellows Shotgun at a giant mechanical spider boss named The Mainspring over a lava pit.",
    "caption": "oryn-dev’s gameplay screenshot battling The Mainspring boss with the Bellows Shotgun.",
    "sourceUrl": "https://github.com/oryn-dev/babylonjs-boomer-shooter/blob/954199833b4f6e57dbeb12fc9a915045842d7309/docs/screenshot-1.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/oryn-dev/babylonjs-boomer-shooter/954199833b4f6e57dbeb12fc9a915045842d7309/docs/screenshot-1.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "deep-salvage": {
    "src": "media/learning/deep-salvage.webp",
    "alt": "Third-person underwater view of a yellow submarine hovering over a sunlit coral seabed toward a sunken shipwreck and a marked supply crate.",
    "caption": "oryn-dev’s gameplay screenshot diving at 14 meters near a sunken wreck and coral reef.",
    "sourceUrl": "https://github.com/oryn-dev/babylonjs-submarine-game/blob/b49064ef7bf8c76379fd2a030bfa99b09633807a/docs/screenshot-1.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/oryn-dev/babylonjs-submarine-game/b49064ef7bf8c76379fd2a030bfa99b09633807a/docs/screenshot-1.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "channel-6-night-shift": {
    "src": "media/learning/channel-6-night-shift.webp",
    "alt": "A dimly lit 1987 TV station control desk with six CRT security monitors above a signal gauge, report buttons, and a broadcast lever.",
    "caption": "oryn-dev’s gameplay screenshot at 12:09 AM watching all six TV station security monitors.",
    "sourceUrl": "https://github.com/oryn-dev/babylonjs-horror-game/blob/9db9feefbe9b544fc2ac49d6de04936ffb86f0f9/docs/screenshot-1.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/oryn-dev/babylonjs-horror-game/9db9feefbe9b544fc2ac49d6de04936ffb86f0f9/docs/screenshot-1.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "storm-county-tornado": {
    "src": "media/learning/storm-county-tornado.webp",
    "alt": "An EF3 tornado swirling through a 3D rural town, lifting debris and houses into the air with damage popups and a 232 mph wind meter.",
    "caption": "oryn-dev’s gameplay screenshot at EF3 intensity sweeping across town buildings.",
    "sourceUrl": "https://github.com/oryn-dev/babylonjs-tornado-simulator/blob/9a64c6ed3f8216e5a6905168b5a84046566c5841/docs/screenshot-1.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/oryn-dev/babylonjs-tornado-simulator/9a64c6ed3f8216e5a6905168b5a84046566c5841/docs/screenshot-1.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "catvaders-from-mars": {
    "src": "media/learning/catvaders-from-mars.webp",
    "alt": "Top-down 3D portrait arcade view of pumpkin rows and farmers below a glowing UFO beam, with an Old Farmer collectible card popup and alien cat portrait HUD.",
    "caption": "Ianis Tutunaru’s gameplay screenshot abducting a farmer over the pumpkin rows.",
    "sourceUrl": "https://iantutunaru.itch.io/catvaders-from-mars",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTU5OTQzNy8zMzgzMjY3Mi5wbmc=/original/qBnW28.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "echoes-of-velora": {
    "src": "media/learning/echoes-of-velora.webp",
    "alt": "A 3D grey cat sitting beside a brass-rimmed glowing portal on a stone rooftop plaza, with market stalls, a monorail, and another cat visible inside the portal.",
    "caption": "Arne Franz’s gameplay screenshot showing the rooftop cat looking into the cross-era portal.",
    "sourceUrl": "https://github.com/arnefranz-del/echoes-of-velora/blob/e90185f9d65a96bbda26e3a62dcd7455fbd74fba/public/media/copper.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/arnefranz-del/echoes-of-velora/e90185f9d65a96bbda26e3a62dcd7455fbd74fba/public/media/copper.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "rail-jumper": {
    "src": "media/learning/rail-jumper.webp",
    "alt": "A blocky 3D runner sprinting down the center railway track between two teal trains toward gold coins and a striped barrier.",
    "caption": "David Augustat’s gameplay screenshot mid-run with score 734 and 46 coins collected.",
    "sourceUrl": "https://github.com/davidaugustat/rail-jumper-game/blob/4bf6b7978654a0d228fe54e016f2cac799e318b2/assets/railjumper_screenshot1.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/davidaugustat/rail-jumper-game/4bf6b7978654a0d228fe54e016f2cac799e318b2/assets/railjumper_screenshot1.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "shiftland": {
    "src": "media/learning/shiftland.webp",
    "alt": "A 3D isometric ocean island split into colored sliding tectonic plates carrying a red-and-white lighthouse and buoy, with goal status chips below.",
    "caption": "Victor’s gameplay screenshot of Level 7 (The Long Pier) showing plate slide arrows and coastal goals.",
    "sourceUrl": "https://thechosenvictor.itch.io/shiftland",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTMwOTAxNy8zMTg5MzkwMC5wbmc=/original/SIqNDA.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "vroom-citadel": {
    "src": "media/learning/vroom-citadel.webp",
    "alt": "A spiked black battle truck launching off a rain-swept bridge above a purple sea while confronting a segmented green mechanical snake boss, with speedometer and boss health bar.",
    "caption": "Zac Acker’s gameplay screenshot mid-boss fight at 133 mph in the Citadel arena.",
    "sourceUrl": "https://github.com/Acker-Cloud/vroom/blob/a789ac6167bf23e3f070960e939ff736813e7f0b/docs/boss-citadel.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/Acker-Cloud/vroom/a789ac6167bf23e3f070960e939ff736813e7f0b/docs/boss-citadel.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "desperation-web": {
    "src": "media/learning/desperation-web.webp",
    "alt": "First-person view down a dark tiled research facility hallway lit by a dim overhead lamp and a circular flashlight beam on the right wall.",
    "caption": "The creator’s gameplay screenshot exploring the derelict laboratory corridor by flashlight.",
    "sourceUrl": "https://github.com/Twen918/desperation-web/blob/5979fd30ecd496f363b4cf03bbd7e3b8e94a58d5/media/screenshot-hallway.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/Twen918/desperation-web/5979fd30ecd496f363b4cf03bbd7e3b8e94a58d5/media/screenshot-hallway.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "zhuv": {
    "src": "media/learning/zhuv.webp",
    "alt": "Retro low-poly 3D view of a white off-road truck parked on a dusty mountain dirt road overlooking misty pine hills and a snow ridge.",
    "caption": "Codir’s gameplay screenshot scouting the mountain landslide terrain in the utility truck.",
    "sourceUrl": "https://codirs.itch.io/zhuv",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTM1NjM0OS8zMjI3NzY1Ny5wbmc=/original/gMWTpk.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "winter-holidays-shift": {
    "src": "media/learning/winter-holidays-shift.webp",
    "alt": "First-person 3D view of a string-lit room with overlapping red, green, and blue translucent projected snowflake objects and Shift and Space on-screen controls.",
    "caption": "LiaOxalid’s gameplay screenshot aligning red, green, and blue projector layers inside the room.",
    "sourceUrl": "https://github.com/LiaOxalid/Winter-Holidays-Shift-Your-vision/blob/25875dfcdeb206673eefa120d1e6c36daa6922d9/Screenshots/Shift2.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/LiaOxalid/Winter-Holidays-Shift-Your-vision/25875dfcdeb206673eefa120d1e6c36daa6922d9/Screenshots/Shift2.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "leafline": {
    "src": "media/learning/leafline.webp",
    "alt": "Third-person 3D view of a brown leafcutter ant climbing up a sunlit procedural tree trunk framed by bright green leaves against a golden sky.",
    "caption": "InventivetalentDev’s gameplay screenshot climbing the procedural Unreal Engine 5.8 tree trunk.",
    "sourceUrl": "https://inventivetalent.itch.io/leafline-gameoff",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTQ3NTkwOS8zMzAzMjY3Ny5qcGc=/original/vWGsuf.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "zombi-craft": {
    "src": "media/learning/zombi-craft.webp",
    "alt": "First-person 3D voxel village at pink sunset with glowing-eyed zombies and a purple-aura necromancer advancing among wooden cottages.",
    "caption": "Makar200410’s gameplay screenshot at dusk as undead attackers enter the voxel village.",
    "sourceUrl": "https://github.com/Makar200410/Zombi_craft/blob/bb871747ea359092e44b3dd1aa905590a4597fff/public/site/night.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/Makar200410/Zombi_craft/bb871747ea359092e44b3dd1aa905590a4597fff/public/site/night.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "koa-sky-zoo": {
    "src": "media/learning/koa-sky-zoo.webp",
    "alt": "A 3D red panda standing on a mossy forest path framed inside golden camera brackets, with Koa’s koala portrait and Take Photo HUD below.",
    "caption": "Thane Fitzgerald’s gameplay screenshot framing the red panda on Emerald Canopy.",
    "sourceUrl": "https://github.com/tfitzgerald/KoaSkyZoo/blob/4a4960bcb34a629ee10cad8488fafd2ba7db6433/media/camera.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/tfitzgerald/KoaSkyZoo/4a4960bcb34a629ee10cad8488fafd2ba7db6433/media/camera.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "pocket-salvage": {
    "src": "media/learning/pocket-salvage.webp",
    "alt": "A moonlit pixel-art scrapyard showing a swinging overhead magnet crane, scrap piles on the left, and labeled Copper, Rubber, and Steel sorting bins on the right.",
    "caption": "RaresKeY’s gameplay screenshot operating the magnet crane above the three scrap bins.",
    "sourceUrl": "https://github.com/RaresKeY/pocket-salvage/blob/6c5209a48da2c265a193aa0c361fa3e3166cb39d/marketing/pocket-salvage.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/RaresKeY/pocket-salvage/6c5209a48da2c265a193aa0c361fa3e3166cb39d/marketing/pocket-salvage.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "dvandva-hyde": {
    "src": "media/learning/dvandva-hyde.webp",
    "alt": "A blue-and-magenta Victorian laboratory backdrop beside a deckbuilder shop panel offering Reason, Piety, and Balance cards and a Spirit Lamp instrument.",
    "caption": "madki’s gameplay screenshot in The Laboratory shop before Night 2.",
    "sourceUrl": "https://littleinfinity.itch.io/dvandva",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTQ2NzA3Ny8zMjk1ODg5MS5qcGc=/original/t7FewJ.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "i-am-hell": {
    "src": "media/learning/i-am-hell.webp",
    "alt": "High-contrast black-and-cream manga speed lines bursting across a 2D platforming arena with PERFECT SHIFT +300 and stage 1-16 HUD.",
    "caption": "lvyuchuiyi’s gameplay screenshot capturing a Perfect Shift impact frame on Stage 1-16.",
    "sourceUrl": "https://lvyuchuiyi.itch.io/i-am-hell",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTQyMjk0Ni8zMjc4MzM4Ni5qcGc=/original/aszpq8.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "payload-protocol": {
    "src": "media/learning/payload-protocol.webp",
    "alt": "A dark sci-fi spaceship cargo bay grid packed with crystals, ramen cups, coolant tubes, and red hydrants, flanked by contract cards on the left and a shop on the right.",
    "caption": "islu’s gameplay screenshot at the station packing cargo before a downward warp shift.",
    "sourceUrl": "https://github.com/islu/Payload-Protocol/blob/3f4c9d95ad7016da3745ff7f16285dc153b74873/docs/screenshots/2_station.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/islu/Payload-Protocol/3f4c9d95ad7016da3745ff7f16285dc153b74873/docs/screenshots/2_station.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "two-realities": {
    "src": "media/learning/two-realities.webp",
    "alt": "A minimalist warm yellow pixel platformer level showing the player block, dotted ghost platforms from the grey reality, spikes, a goal flag, and a timer HUD.",
    "caption": "Caio Carvalho’s gameplay screenshot in the Yellow reality with dotted Grey-world geometry visible.",
    "sourceUrl": "https://github.com/carvalhocaio/two-realities/blob/64f6af4008910ad4b090e1aaa794f85a7be34ad6/docs/itch/screenshot-3-yellow.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/carvalhocaio/two-realities/64f6af4008910ad4b090e1aaa794f85a7be34ad6/docs/itch/screenshot-3-yellow.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "highrise-city": {
    "src": "media/learning/highrise-city.webp",
    "alt": "A floating isometric green tile island in a blue sky dotted with wooden cottages and multi-story towers popping green dollar income indicators above an Expand, Build, Boost, and Next Age bar.",
    "caption": "vectorviolet’s gameplay screenshot in Build Mode earning income across merged isometric towers.",
    "sourceUrl": "https://github.com/vectorviolet/highrise/blob/b80545ffba6c4ae82fa7a084d64bc9a38688549e/docs/screenshots/02_build_mode.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/vectorviolet/highrise/b80545ffba6c4ae82fa7a084d64bc9a38688549e/docs/screenshots/02_build_mode.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "chokepoint-td": {
    "src": "media/learning/chokepoint-td.webp",
    "alt": "Top-down 2D tower defense map on Round 15 showing missile and cannon turrets firing at armored enemies along a grey road, with a four-slot turret shop at bottom.",
    "caption": "vectorviolet’s gameplay screenshot defending the central choke point on Round 15.",
    "sourceUrl": "https://github.com/vectorviolet/chokepoint/blob/7200461be2181324fff2cc648ba6df2e65c273bf/docs/screenshots/02_gameplay.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/vectorviolet/chokepoint/7200461be2181324fff2cc648ba6df2e65c273bf/docs/screenshots/02_gameplay.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "standoff-coop": {
    "src": "media/learning/standoff-coop.webp",
    "alt": "Top-down 2D arena on Wave 3 showing character Rook firing blue pistol shots at a line of zombies advancing toward a 1000-HP base.",
    "caption": "vectorviolet’s gameplay screenshot defending the base against Wave 3 zombies.",
    "sourceUrl": "https://github.com/vectorviolet/standoff/blob/9a839a789cfe941f062112719625f5529fcea53c/docs/screenshots/03_gameplay.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/vectorviolet/standoff/9a839a789cfe941f062112719625f5529fcea53c/docs/screenshots/03_gameplay.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "sushi-parade": {
    "src": "media/learning/sushi-parade.webp",
    "alt": "An illustrated portrait sushi bar with a mouse chef inside a moving conveyor belt serving sushi rolls to fox, raccoon, rabbit, and bear customers with order bubbles.",
    "caption": "Ianis Tutunaru’s gameplay screenshot serving animal customers off the moving sushi belt.",
    "sourceUrl": "https://iantutunaru.itch.io/sushi-parade",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTUwMzg1My8zMzIyNTU5Mi5wbmc=/original/eAfni7.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "night-baseball": {
    "src": "media/learning/night-baseball.webp",
    "alt": "A bright Japanese stadium night baseball batting view with a chibi pitcher throwing toward a strike-zone cursor, batter and pitcher stat cards, and scoreboard HUD.",
    "caption": "The creator’s gameplay screenshot lining up a swing in the first inning under stadium lights.",
    "sourceUrl": "https://github.com/88ckszgp9m-netizen/night-baseball-game/blob/25b60bbab658e017ff98e9e4f9872bfbc6b5f787/docs/images/bat.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/88ckszgp9m-netizen/night-baseball-game/25b60bbab658e017ff98e9e4f9872bfbc6b5f787/docs/images/bat.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "chroma-swarm": {
    "src": "media/learning/chroma-swarm.webp",
    "alt": "Glowing neon wireframe enemy formations curving across a dark starfield with purple shockwave rings, score multiplier, and plasma hyperspace HUD.",
    "caption": "Roberto Micarelli’s gameplay screenshot during Wave 7 (Assedio Cremisi) amidst neon shockwaves.",
    "sourceUrl": "https://github.com/RobertoMicarelli/chroma-swarm/blob/948cb38c4d7982b7bb536cc975f07f43a9cd3372/schermate/03-mischia.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/RobertoMicarelli/chroma-swarm/948cb38c4d7982b7bb536cc975f07f43a9cd3372/schermate/03-mischia.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "shift-neon-gravity": {
    "src": "media/learning/shift-neon-gravity.webp",
    "alt": "A glowing white capsule flipping gravity with a purple ripple ring above crimson spikes on Stage 5/8 (The Long Way Round) with a speedrun timer HUD.",
    "caption": "The creator’s gameplay screenshot mid-gravity flip on Stage 5/8.",
    "sourceUrl": "https://github.com/AIVIETNAM-AIO-felixdoit/shift-game-off-2026/blob/f4a1a6f3432629fd3425725a7aed7018ae8937cb/media/screenshot-1.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/AIVIETNAM-AIO-felixdoit/shift-game-off-2026/f4a1a6f3432629fd3425725a7aed7018ae8937cb/media/screenshot-1.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "shift-echo": {
    "src": "media/learning/shift-echo.webp",
    "alt": "Top-down architectural puzzle floor plan on warm limestone grid showing a glowing cyan Echo holding a tile while the dark-cloaked explorer approaches the brass Exit arch.",
    "caption": "OnlyGenreStudio’s gameplay screenshot in Room I (First Trace) with an active Echo holding the door open.",
    "sourceUrl": "https://github.com/OnlyGenreStudio/shift-echo/blob/2bbd7869c9a7ce24b019c9f73f87d3051ccc1ad7/screenshots/demo-echo.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/OnlyGenreStudio/shift-echo/2bbd7869c9a7ce24b019c9f73f87d3051ccc1ad7/screenshots/demo-echo.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "scilly-scope": {
    "src": "media/learning/scilly-scope.webp",
    "alt": "A glowing green CRT oscilloscope screen with millisecond grid lines above Record and Play buttons and an alphabet-labeled piano keyboard.",
    "caption": "Sarah Rosanna Busch’s gameplay screenshot of the green oscilloscope and lettered keyboard.",
    "sourceUrl": "https://ar0se.itch.io/scillyscope",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1nLzI0MzM3MzMyLnBuZw==/original/NTNhGR.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "agentic-game-factory-demo": {
    "src": "media/learning/agentic-game-factory-demo.webp",
    "alt": "A 16-bit pixel-art winter night platformer showing a bearded blue wizard carrying a red gift leaping over snow-covered brick ledges beneath a full moon and aurora.",
    "caption": "hackers&wizards’ gameplay screenshot of the winter wizard platformer with shard, heart, and timer HUD.",
    "sourceUrl": "https://github.com/hackersandwizards/agentic-game-factory/blob/38e6a50eb59114746db9890c5c64a0d43905016c/docs/gameplay.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/hackersandwizards/agentic-game-factory/38e6a50eb59114746db9890c5c64a0d43905016c/docs/gameplay.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "five-powers-1942": {
    "src": "media/learning/five-powers-1942.webp",
    "alt": "A full 1942 world strategy map split into colored territories and sea zones with unit counters, an East Indies highlight, turn phase tracker, and Player 3 purchase panel.",
    "caption": "hayneian000’s gameplay screenshot on Round 1 showing the 1942 world board and purchase phase.",
    "sourceUrl": "https://github.com/hayneian000/five-powers-ai/blob/b6cbab3332390d21111fdd4433a0d8a9df856d2d/docs/screenshots/board-1942.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/hayneian000/five-powers-ai/b6cbab3332390d21111fdd4433a0d8a9df856d2d/docs/screenshots/board-1942.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "jumi-eats-cans": {
    "src": "media/learning/jumi-eats-cans.webp",
    "alt": "A purple pixel-art boxing ring where an orange-and-white cat trades punches with a wheeled robot vacuum beneath health bars and virtual touch buttons.",
    "caption": "jumi-games’ gameplay screenshot of Round 1 in the Jumi Boxing Ring against the Robot Vacuum.",
    "sourceUrl": "https://github.com/jumi-games/Jimmy-for-fun/blob/00537bd6b9f5af2668bcc11627f1c7b3d9bf8bae/assets/readme/fight.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/jumi-games/Jimmy-for-fun/00537bd6b9f5af2668bcc11627f1c7b3d9bf8bae/assets/readme/fight.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "abyssal-reel": {
    "src": "media/learning/abyssal-reel.webp",
    "alt": "An underwater blue HTML5 Canvas dive at 51 meters showing a white fishing hook descending past clownfish, purple jellyfish, and a glowing Bounty Pearl Scallop.",
    "caption": "shihebamrii’s gameplay screenshot diving past clownfish and jellyfish on Stage 1/10.",
    "sourceUrl": "https://github.com/shihebamrii/abyssal-reel/blob/a56a655708cfb51d461067cbc88ea19d1df011f0/screenshots/dive.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/shihebamrii/abyssal-reel/a56a655708cfb51d461067cbc88ea19d1df011f0/screenshots/dive.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "starry-night-rider": {
    "src": "media/learning/starry-night-rider.webp",
    "alt": "Painterly 3D hillside road under swirling Van Gogh Starry Night skies with glowing stars and dark cypress silhouettes.",
    "caption": "Creator-published gameplay frame of Starry Night Rider from the Vibe Arcade archive.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/starry-night-rider.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/starry-night-rider.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "mirror-earth-spawn": {
    "src": "media/learning/mirror-earth-spawn.webp",
    "alt": "A 3D helicopter hovering above a sunlit voxel coastal city skyline and ocean shoreline.",
    "caption": "Creator-published gameplay frame of Mirror Earth hovering above the voxel city.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/mirror-earth.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/mirror-earth.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "portals-endless-worlds": {
    "src": "media/learning/portals-endless-worlds.webp",
    "alt": "A sunset 3D harbor scene with an ancient stone Pharos lighthouse, glowing beacon, moored sailboats, and coastal hills.",
    "caption": "Creator-published gameplay frame from the sunset lighthouse harbor in Portals: Endless Worlds.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/portals-endless-worlds.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/portals-endless-worlds.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "voxel-engine-spawn": {
    "src": "media/learning/voxel-engine-spawn.webp",
    "alt": "First-person view of a colorful 3D voxel town with a fuel station, elevated water tower, and a 10-slot tool hotbar along the bottom.",
    "caption": "Creator-published gameplay frame of Voxel Engine showing the voxel town and 10-slot tool hotbar.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/voxel-engine.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/voxel-engine.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "patchwork-quilt-3d": {
    "src": "media/learning/patchwork-quilt-3d.webp",
    "alt": "A stitched fabric 3D island diorama sitting on a green gridded cutting mat beside oversized scissors with a straw-hat figurine in the center.",
    "caption": "Creator-published gameplay frame of Patchwork Quilt showing the stitched fabric diorama on a cutting mat.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/patchwork-quilt.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/patchwork-quilt.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "siege-wing": {
    "src": "media/learning/siege-wing.webp",
    "alt": "A 3D attack helicopter firing rockets toward medieval army formations on a green plain beneath a tactical cockpit HUD and radar.",
    "caption": "Creator-published gameplay frame of Siege Wing engaging medieval ground formations.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/siege-wing.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/siege-wing.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "gotten-away-grimsby-manor": {
    "src": "media/learning/gotten-away-grimsby-manor.webp",
    "alt": "Cel-shaded 3D mystery scene outside Grimsby Manor at night with cartoon characters and spooky lighting.",
    "caption": "Creator-published gameplay frame of I Would Have Gotten Away With It at Grimsby Manor.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/i-would-have-gotten-away-with-it.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/i-would-have-gotten-away-with-it.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "childhood-rug-racer": {
    "src": "media/learning/childhood-rug-racer.webp",
    "alt": "A white brick-built toy race car lined up in 3rd place beside purple and silver toy vans on a printed city play rug with wooden block towers and a corner rug minimap.",
    "caption": "GameMap browser capture of Childhood Rug Racer at the start of Lap 1/3 on the play rug.",
    "sourceUrl": "https://noclipepe.pages.dev/rug/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "cloud-stunt-3d": {
    "src": "media/learning/cloud-stunt-3d.webp",
    "alt": "Cel-shaded 3D scene of a pelican riding a bicycle atop the upper wing of a flying biplane with a polar bear passenger over bright clouds.",
    "caption": "Creator-published gameplay frame of Cloud Stunt 3D balancing atop a flying biplane.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/cloud-stunt-3d.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/cloud-stunt-3d.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "hogwarts-royale-spawn": {
    "src": "media/learning/hogwarts-royale-spawn.webp",
    "alt": "A robed wizard sprinting along the roof of a red express steam train crossing a tall stone viaduct beside mountain cliffs.",
    "caption": "Creator-published gameplay frame of Hogwarts Royale atop the speeding viaduct express train.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/hogwarts-royale.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/hogwarts-royale.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "maad-maxxing": {
    "src": "media/learning/maad-maxxing.webp",
    "alt": "A wasteland war-rig vehicle engulfed in a fiery mid-air explosion with flying debris across a bright sunlit desert.",
    "caption": "Creator-published gameplay frame of Maad Maxxing showing procedural desert war-rig destruction.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/maad-maxxing.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/maad-maxxing.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "rambo-dino": {
    "src": "media/learning/rambo-dino.webp",
    "alt": "A 3D T-Rex wearing a red headband running across a sunlit desert path past tall cacti beneath a score HUD.",
    "caption": "Creator-published gameplay frame of Rambo Dino sprinting through the 3D desert course.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/rambo-dino.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/rambo-dino.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "skyflare-alpine": {
    "src": "media/learning/skyflare-alpine.webp",
    "alt": "A 3D fighter jet banking above snow-capped Alpine mountains with active radar, lock-on reticles, afterburners, and bomber intercept objectives.",
    "caption": "Creator-published gameplay frame of Skyflare intercepting bombers above snowy Alpine peaks.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/skyflare.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/skyflare.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "feed-the-backrooms": {
    "src": "media/learning/feed-the-backrooms.webp",
    "alt": "First-person view of dark clawed monster hands stalking down dimly lit yellow Backrooms corridors with a stamina bar.",
    "caption": "Creator-published gameplay frame of Feed the Backrooms from the monster's perspective.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/feed-the-backrooms.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/feed-the-backrooms.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "tilt-labyrinth": {
    "src": "media/learning/tilt-labyrinth.webp",
    "alt": "A photorealistic walnut and light-oak 3D wooden marble labyrinth box with brass knobs on its edges, a metallic ball near the start, a live timer at 00:04.1, and a corner bubble level.",
    "caption": "GameMap browser capture of Tilt Labyrinth during an active run on Level 1.",
    "sourceUrl": "https://blog.silencestar.com/posts/tilt-labyrinth/play/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "the-vast-horizon": {
    "src": "media/learning/the-vast-horizon.webp",
    "alt": "Dozens of surfers gliding across a glowing mirror-like sky lake surrounded by misty stone pillars with a live surfer counter HUD.",
    "caption": "Creator-published gameplay frame of The Vast Horizon with 41 active surfers on the shared lake.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/the-vast-horizon.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/the-vast-horizon.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "dead-headway": {
    "src": "media/learning/dead-headway.webp",
    "alt": "First-person view inside a dimly lit subway relay corridor with wet reflective tiled floors, compass bar, minimap, and weapon ammo HUD.",
    "caption": "Creator-published gameplay frame of Dead Headway inside the abandoned subway service wing.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/dead-headway.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/dead-headway.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "vippi-tactical-fps": {
    "src": "media/learning/vippi-tactical-fps.webp",
    "alt": "First-person rainy-night shooter aiming through a holographic rifle optic across wet reflective asphalt with Double Kill and Headshot streak callouts and a tactical minimap.",
    "caption": "Creator-published gameplay frame of Vippi aiming down sights during a rainy-night streak.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/vippi.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/vippi.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "stonehenge-solstice": {
    "src": "media/learning/stonehenge-solstice.webp",
    "alt": "Realistic 3D Stonehenge megaliths standing in tall sunlit swaying grass beneath time-of-day presets.",
    "caption": "Creator-published gameplay frame of Stonehenge Solstice showing megalith lighting and tall grass.",
    "sourceUrl": "https://github.com/yldm-ai/awesome-vibe-games/blob/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/stonehenge-solstice.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/yldm-ai/awesome-vibe-games/4917ef245c0fde365e4d108321e177291967d296/apps/web/public/covers/stonehenge-solstice.webp",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "tiny-skies-vibejam": {
    "src": "media/learning/tiny-skies-vibejam.webp",
    "alt": "A vibrant miniature 3D planet with blue oceans, green islands, hot-air balloons, checkered race gates, wind trails, and a tiny biplane flying over the pole.",
    "caption": "GameMap browser capture of Tiny Skies after launching the biplane above the miniature planet.",
    "sourceUrl": "https://tinyskies.vercel.app/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "eyrie-vibejam": {
    "src": "media/learning/eyrie-vibejam.webp",
    "alt": "Hand-inked cel-shaded 3D desert mountaintop shrine beneath a teal-and-amber sky with Shrine 300/300 health bar and player HUD.",
    "caption": "GameMap browser capture of Eyrie entering the hand-inked 3D shrine plateau.",
    "sourceUrl": "https://playeyrie.com/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "kanso-bonsai": {
    "src": "media/learning/kanso-bonsai.webp",
    "alt": "A 3D Ame Pine bonsai seedling and miniature stone Buddha statue in a ceramic pot on a wooden stand inside a raked Japanese Zen gravel garden with Water, Prune, Trim, Wire, and Decorate controls.",
    "caption": "GameMap browser capture of Kanso cultivating an Ame Pine bonsai in the Zen Garden.",
    "sourceUrl": "https://www.kansogame.com/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "undersphere-vibejam": {
    "src": "media/learning/undersphere-vibejam.webp",
    "alt": "First-person view inside a curved monochrome comic-ink hollow sphere world with rifle HUD, 100 health, 30/90 ammo, and a live match scoreboard.",
    "caption": "Creator-published gameplay frame of Undersphere showing inverted spherical gravity FPS combat.",
    "sourceUrl": "https://playundersphere.com/",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://www.playundersphere.com/thumbnail.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "full-send-vibejam": {
    "src": "media/learning/full-send-vibejam.webp",
    "alt": "Top-down racing car speeding at 235 MPH in gear 8 past ghost rivals on an OpenStreetMap circuit with skid marks, lap timer, and minimap.",
    "caption": "Creator-published gameplay frame of FULL SEND racing past live ghost rivals at 235 MPH.",
    "sourceUrl": "https://fullsend.game/",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://fullsend.game/og-image.jpg?v=55ba36d6687aa15596163d7653699352b8505533",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "great-taxi-assignment": {
    "src": "media/learning/great-taxi-assignment.webp",
    "alt": "A yellow 3D taxi driving at 55 km/h down a sunset palm-lined Vibe City avenue flanked by retro billboards with a circular radar minimap and Stereo Crush radio badge.",
    "caption": "GameMap browser capture of The Great Taxi Assignment cruising down sunset Vibe City.",
    "sourceUrl": "https://great-taxi-assignment.netlify.app/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "vector-tango-atc": {
    "src": "media/learning/vector-tango-atc.webp",
    "alt": "A 3D green island airport diorama with a central ATC tower, red blue and yellow runway approach cones, airspace cylinder, and a green sweeping radar scope in the top right.",
    "caption": "GameMap browser capture of Vector Tango monitoring 3D island runways and live radar.",
    "sourceUrl": "https://www.vector-tango.com/play/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "openaero-dfw": {
    "src": "media/learning/openaero-dfw.webp",
    "alt": "First-person flight simulator cockpit HUD approaching Dallas-Fort Worth runways over real satellite imagery with airspeed 154, altitude 1465, PAPI ON GS, and approach coaching.",
    "caption": "Creator-published gameplay frame of OpenAero DFW on final approach into Dallas-Fort Worth.",
    "sourceUrl": "https://mutaafaziz.com/openaero/",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://mutaafaziz.com/playbill/og/openaero.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "concordia-space-city": {
    "src": "media/learning/concordia-space-city.webp",
    "alt": "First-person view from a sandy lakeside beach with footprints, red beach umbrella, and sailboats looking up at a massive curved space-habitat cityscape arcing across the sky.",
    "caption": "Creator-published scene frame of Concordia looking up across the rotating cylindrical space city.",
    "sourceUrl": "https://concordia.davidveksler.com/explore/",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://concordia.davidveksler.com/og.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "lift-and-coast-f1": {
    "src": "media/learning/lift-and-coast-f1.webp",
    "alt": "Third-person 3D Formula 1 car lined up in P1 on the Silverstone Circuit grid under five starting gantry lights with lap telemetry, circuit minimap, and tyre wear/temperature HUD.",
    "caption": "GameMap browser capture of Lift & Coast lined up P1 on the Silverstone starting grid.",
    "sourceUrl": "https://lift-and-coast.vercel.app/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "kart-rush-3d": {
    "src": "media/learning/kart-rush-3d.webp",
    "alt": "A low-poly 3D fox character driving a red kart at 50 km/h past four rival karts beneath a checkered start gate with a rear-view mirror and Green Valley minimap.",
    "caption": "GameMap browser capture of Kart Rush racing across the Green Valley start line.",
    "sourceUrl": "https://stevkazt.github.io/kart-rush/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "rookie-pool-3d": {
    "src": "media/learning/rookie-pool-3d.webp",
    "alt": "First-person 3D billiards view lining up a wooden cue behind a spotted cue ball at 82 percent power aiming straight at a racked 8-ball triangle on a teal Meridian Arena pool table.",
    "caption": "GameMap browser capture of Rookie Pool lined up for the break shot in Meridian Arena.",
    "sourceUrl": "https://rookie-pool.pages.dev/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "vybeciv-4x": {
    "src": "media/learning/vybeciv-4x.webp",
    "alt": "A dark hexagonal 4X strategy map showing green forest tiles, a winding river, Settler and Scout tokens, and a gold-trimmed right sidebar listing Turn 1, Research, and The Road to Space.",
    "caption": "GameMap browser capture of VybeCiv on Turn 1 ready to found the first city.",
    "sourceUrl": "https://vaigames.com/vybeciv/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "expo-tycoon-3d": {
    "src": "media/learning/expo-tycoon-3d.webp",
    "alt": "Bright 3D isometric convention hall with a red carpet, colorful bunting flags, balloon archway, and a character walking toward a free booth space.",
    "caption": "GameMap browser capture of Expo Tycoon setting up the first trade-show booth.",
    "sourceUrl": "https://expotycoon.com/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "bear-wars-artillery": {
    "src": "media/learning/bear-wars-artillery.webp",
    "alt": "Side-view 2D artillery battlefield with armed bears perched on layered cliff ledges beside snowy pine trees, team health bars at 400 each, wind meter, and turn timer.",
    "caption": "GameMap browser capture of Bear Wars during an active turn-based artillery match.",
    "sourceUrl": "https://bearwars.org/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "gravity-blackhole": {
    "src": "media/learning/gravity-blackhole.webp",
    "alt": "A textured rocky moon drifting in deep star-filled space surrounded by smaller asteroids with concentric gravity rings, a mass progress bar at 10/505 lbs, and a PULL button.",
    "caption": "GameMap browser capture of Gravity absorbing asteroids in Level 1 Stardust.",
    "sourceUrl": "https://gravity.hertzmc.com/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "ferro-magnetic-puzzle": {
    "src": "media/learning/ferro-magnetic-puzzle.webp",
    "alt": "Thousands of shimmering golden iron filings aligned along magnetic field lines inside a glowing amber circular chamber on a dark metallic surface.",
    "caption": "Creator-published gameplay frame of Ferro showing thousands of iron filings shaped by a magnetic field.",
    "sourceUrl": "https://shabsand.github.io/ferro/play/",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://shabsand.github.io/og/ferro.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "dou-dizhu-pocketplay": {
    "src": "media/learning/dou-dizhu-pocketplay.webp",
    "alt": "A clean green card table dealt with 17 playing cards including Joker and pairs, two CPU opponent icons holding 17 cards each, three face-down landlord cards, and Pass/Call bidding buttons.",
    "caption": "GameMap browser capture of Dou Dizhu during the landlord bidding turn against two CPU opponents.",
    "sourceUrl": "https://doudizhu.pocketplay.win/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "magical-exe-terminal": {
    "src": "media/learning/magical-exe-terminal.webp",
    "alt": "A sleek dark-violet terminal window displaying the opening narrative prompt of MAGICAL.EXE with an active command input bar and audio slider.",
    "caption": "GameMap browser capture of MAGICAL.EXE at the opening interactive terminal prompt.",
    "sourceUrl": "https://magical-exe.redmint.studio/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "cookiesaner-demo": {
    "src": "media/learning/cookiesaner-demo.webp",
    "alt": "Hand-illustrated 2D park arena showing a fluffy golden dog dashing with a glowing trail through cats beside fountains and stone steps under a GOD MODE banner and upgrade HUD.",
    "caption": "Creator-published gameplay screenshot of Cookiesaner activating God Mode in the park arena.",
    "sourceUrl": "https://cookiesaner.itch.io/demo",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTAyMzc2OS8zMTE0ODU2Ni5qcGc=/original/XbbEso.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "ram-man-half-goat-half-god": {
    "src": "media/learning/ram-man-half-goat-half-god.webp",
    "alt": "A muscular mythic half-goat warrior shouting KNEEL! as a golden shockwave launches enemies into the air across a rain-slicked neon street in front of Olympus Bar and Arcade.",
    "caption": "Creator-published gameplay screenshot of Ram Man unleashing a shockwave on the rainy neon street.",
    "sourceUrl": "https://azreal-the-fallen.itch.io/ram-man",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTEzOTYwOC8zMDc2OTQwOS5qcGc=/original/QBYHAH.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "rose-and-blade": {
    "src": "media/learning/rose-and-blade.webp",
    "alt": "Third-person 3D medieval sword-and-shield duel in a muddy tournament arena facing two named armored fighters beneath spectator stands and heraldic rose banners.",
    "caption": "Creator-published gameplay screenshot of Rose & Blade dueling inside the medieval tournament arena.",
    "sourceUrl": "https://danielv8.itch.io/rose-and-blade",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTA5MTUzOC8zMDk5MjQ0OC5qcGc=/original/hkNYAs.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "tabletop-arena-web": {
    "src": "media/learning/tabletop-arena-web.webp",
    "alt": "Isometric 3D tabletop wargame board with turquoise harbor water, palm trees, wooden dock, miniature warrior figurines standing on numbered rotating stat dials, and unit cards on the wooden table.",
    "caption": "Creator-published gameplay screenshot of Tabletop Arena battling across a palm-lined tabletop harbor map.",
    "sourceUrl": "https://oblivionknight117.itch.io/tabletop-arena-web",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTMyNDUyNy8zMjYyMzk1OC5qcGc=/original/RCR64T.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "a-guilda-rpg": {
    "src": "media/learning/a-guilda-rpg.webp",
    "alt": "Crisp pixel-art interior of The Grey Raven Guild showing a wooden tavern hall, six adventurer portraits, Notice Board bounties, and a Workbench infuse panel.",
    "caption": "Creator-published gameplay screenshot of A Guilda managing bounties and heroes inside The Grey Raven Guild.",
    "sourceUrl": "https://labiel1.itch.io/a-guilda",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTE1ODQyNC8zMTIzMjc4My5wbmc=/original/NBAdeA.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "dilly-armadillo-rain-bell": {
    "src": "media/learning/dilly-armadillo-rain-bell.webp",
    "alt": "Hand-drawn Western town street outside Prickly Gulch General Store and Sheriff office where Deputy Dilly Armadillo speaks to a desert tumbleweed above an inventory bar.",
    "caption": "Creator-published gameplay screenshot of Dilly Armadillo investigating Prickly Gulch.",
    "sourceUrl": "https://lost-rabbit-digital.itch.io/dilly-armadillo-and-the-rusted-rain-bell",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTA3NDMyMC8zMDM3NDk2My5wbmc=/original/YDxmCU.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "after-hours-room-214": {
    "src": "media/learning/after-hours-room-214.webp",
    "alt": "Atmospheric dark-blue night desk puzzle interface showing the Alder House switchboard with room lines 201, 214 Incoming, 216, and 302 and four patch destinations beside a rainy window.",
    "caption": "Creator-published gameplay screenshot of After Hours tracing the incoming call on the night switchboard.",
    "sourceUrl": "https://tandemcasebook.itch.io/after-hours-room-214",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTEyNTU5Mi8zMDY4NTg2OC5wbmc=/original/EUlsSp.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "orbit-foundry": {
    "src": "media/learning/orbit-foundry.webp",
    "alt": "Dark sci-fi incremental interface showing a glowing golden Resonant Core surrounded by two concentric rings of orbital Extractor, Collector, and Solar Sail units beside production upgrade panels.",
    "caption": "Creator-published gameplay screenshot of Orbit Foundry showing the Resonant Core and orbital facility rings.",
    "sourceUrl": "https://kimchistan.itch.io/orbit-foundry",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNDk4ODg2OC8zMjQzODAzOC5wbmc=/original/X2i3pt.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "forge-mine-idle": {
    "src": "media/learning/forge-mine-idle.webp",
    "alt": "Pixel-art underground shaft at Stage 9 Magma Core depth 2160 with flying pickaxes breaking glowing ore veins, TNT blocks, and chests above an upgrade bar.",
    "caption": "Creator-published gameplay screenshot of Forge Mine Idle mining deep inside Stage 9 Magma Core.",
    "sourceUrl": "https://lost-rabbit-digital.itch.io/forge-mine-idle",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNDc5NjYzOC8zMjY5NjEwNS5qcGc=/original/y7o7Gz.jpg",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "creams-cozy-cottage": {
    "src": "media/learning/creams-cozy-cottage.webp",
    "alt": "Hand-drawn pastel portrait view of a sunlit cat cottage and garden with growing plant patches, Cream the cat resting on the grass, and bottom navigation tabs for Cottage, Merge, and Cream.",
    "caption": "Creator-published gameplay screenshot of Cream's Cozy Cottage tending the sunlit garden.",
    "sourceUrl": "https://creamcozycottage.itch.io/creams-cozy-cottage",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTIxNzMwMC8zMTI4MDE1NC5wbmc=/original/cTMxgE.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "second-tail-coop": {
    "src": "media/learning/second-tail-coop.webp",
    "alt": "Two cartoon 2D rats wearing a yellow hard hat and a fedora with sunglasses running along a wooden ledge collecting cheese wedges toward a smiling crab in front of a 3D classical colonnade reflected in water.",
    "caption": "Creator-published gameplay screenshot of Second Tail blending 2D rats with a 3D lakeside colonnade.",
    "sourceUrl": "https://para1992.itch.io/second-tail",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTIwMzc4NS8zMTE3MzU4MS5wbmc=/original/Yzn7bJ.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "monolith-anomaly": {
    "src": "media/learning/monolith-anomaly.webp",
    "alt": "First-person 3D view holding a sci-fi scanner showing 68 percent charge illuminating glowing cyan crystal anomalies embedded in a concrete warehouse floor.",
    "caption": "Creator-published gameplay screenshot of MONOLITH scanning floor anomalies in the concrete facility.",
    "sourceUrl": "https://monolith-game-dev.itch.io/monolith",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://img.itch.zone/aW1hZ2UvNTU4NTAzNi8zMzcyNjQwMS5wbmc=/original/knHWCR.png",
    "reviewedAt": "2026-12-21",
    "width": 1280,
    "height": 720
  },
  "tailfin-flight-sim": {
    "src": "media/learning/tailfin-flight-sim.webp",
    "alt": "A white commercial airliner banking through sunlit clouds next to the Tailfin flight simulator title banner.",
    "caption": "Creator-published still frame of Tailfin flying through volumetric clouds.",
    "sourceUrl": "https://github.com/felixpy/tailfin/blob/663933bea19060c178373b329cbd1c964143579f/docs/media/tailfin-still.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/felixpy/tailfin/663933bea19060c178373b329cbd1c964143579f/docs/media/tailfin-still.webp",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "koenji-station-tokyo-platform": {
    "src": "media/learning/koenji-station-tokyo-platform.webp",
    "alt": "First-person golden-hour view down Kōenji Station platform in Tokyo with Japanese overhead signs, vending machines, safety gates, and bottom control hints.",
    "caption": "Live browser capture of Kōenji Station at sunset in the 2026 scene.",
    "sourceUrl": "https://norio.github.io/tokyo-platform/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "cdmx-eagle-tenochtitlan": {
    "src": "media/learning/cdmx-eagle-tenochtitlan.webp",
    "alt": "An eagle spreading its wings low over a shimmering canal lined with stone buildings, wooden canoes, and distant twin pyramids in Tenochtitlan.",
    "caption": "Creator-published gameplay frame of CDMX Eagle skimming Tenochtitlan's main canal.",
    "sourceUrl": "https://github.com/nim442/cdmx-eagle/blob/fc648fd3307e3a8e2e44286209ea4e9998e01248/docs/canal.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/nim442/cdmx-eagle/fc648fd3307e3a8e2e44286209ea4e9998e01248/docs/canal.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "gensokyo-3d-skywalk": {
    "src": "media/learning/gensokyo-3d-skywalk.webp",
    "alt": "A weathered vermilion torii gate framed by autumn foliage and stone lanterns overlooking wooded hills, with the title Gensokyo 3D overlaid.",
    "caption": "Creator-published banner frame of Hakurei Shrine in Gensokyo 3D.",
    "sourceUrl": "https://github.com/Chaotic-Pendulum/Gensokyo-3D/blob/0f4b4c13c4bd850d8136ff0e98b4234c78c7b6a1/Gallery/banner.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/Chaotic-Pendulum/Gensokyo-3D/0f4b4c13c4bd850d8136ff0e98b4234c78c7b6a1/Gallery/banner.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "tokyo-subway-simulator-13": {
    "src": "media/learning/tokyo-subway-simulator-13.webp",
    "alt": "Inside a Tokyo subway driver's cab approaching a brightly lit platform, showing dual digital speedometer gauges, yellow platform line, and station signage.",
    "caption": "Creator-published English cab-view screenshot from Tokyo Subway Simulator.",
    "sourceUrl": "https://github.com/oneplus7profan-jpg/tokyo-subway-simulator/blob/83092dfc0d5fd2d672249c18d4ec1fd74cb0f0de/docs/images/en-cab.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/oneplus7profan-jpg/tokyo-subway-simulator/83092dfc0d5fd2d672249c18d4ec1fd74cb0f0de/docs/images/en-cab.png",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "salmon-run-webgpu": {
    "src": "media/learning/salmon-run-webgpu.webp",
    "alt": "A bright orange salmon fillet bursting through the translucent teal water surface of a sunlit forest river with splashing droplets.",
    "caption": "Creator-published preview frame of a salmon fillet leaping from the river in Salmon Run.",
    "sourceUrl": "https://github.com/petergpt/salmon-run/blob/47a7e3463c0968861c001becc584ace90245aae0/media/preview.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/petergpt/salmon-run/47a7e3463c0968861c001becc584ace90245aae0/media/preview.webp",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "mossmere-astra": {
    "src": "media/learning/mossmere-astra.webp",
    "alt": "A giant blue sky whale carrying a glowing miniature village of colorful roofs and lush trees glides above a coastal valley at dusk.",
    "caption": "Creator-published Whalesong moment from Mossmere.",
    "sourceUrl": "https://github.com/emollick/mossmere/blob/2215ef62de5fed48ce6cb1f99674911d54a13d91/public/moments/whalesong.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/emollick/mossmere/2215ef62de5fed48ce6cb1f99674911d54a13d91/public/moments/whalesong.webp",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "storm-run-lighthouse": {
    "src": "media/learning/storm-run-lighthouse.webp",
    "alt": "A wooden fishing boat named Mairi climbs a foaming dark ocean swell beneath a bright fork of lightning while a distant lighthouse beam cuts through the storm.",
    "caption": "Creator-published hero capture of Mairi riding a breaking swell in Storm Run.",
    "sourceUrl": "https://github.com/StarKnightt/storm-run/blob/d97393dfd6e2b62a3cdffcc968c4dc28437804b6/checks/round-4/hero.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/StarKnightt/storm-run/d97393dfd6e2b62a3cdffcc968c4dc28437804b6/checks/round-4/hero.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "barovia-astra-fpv": {
    "src": "media/learning/barovia-astra-fpv.webp",
    "alt": "A towering gothic castle perched atop a snowy cliff rises out of cold gray mist above pine forests in BaroviAstra.",
    "caption": "Creator-published still of Castle Ravenloft in BaroviAstra.",
    "sourceUrl": "https://github.com/LazyLuigi/BaroviAstra/blob/63ed102fb823a01f712d5d0069528e47859a1a22/media/stills/ravenloft.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/LazyLuigi/BaroviAstra/63ed102fb823a01f712d5d0069528e47859a1a22/media/stills/ravenloft.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "breakwater-relay-fps": {
    "src": "media/learning/breakwater-relay-fps.webp",
    "alt": "A glowing red quad-rotor combat drone hovers before steel cranes, shipping containers, and giant satellite radar dishes on a dusk ocean relay station.",
    "caption": "Creator-published screenshot of the offshore relay station and combat drone in BREAKWATER.",
    "sourceUrl": "https://github.com/RezAIT00/breakwater/blob/e89cabff1812e26a336b5bda34f5c30df4817ef5/docs/relay.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/RezAIT00/breakwater/e89cabff1812e26a336b5bda34f5c30df4817ef5/docs/relay.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "fruit-blade-pass": {
    "src": "media/learning/fruit-blade-pass.webp",
    "alt": "First-person view of a katana slicing a glowing watermelon cleanly in half beneath red torii gates along a rainy lantern-lit Japanese mountain road.",
    "caption": "Creator-published gameplay screenshot of Fruit Blade 4.0 slicing a watermelon under red torii gates.",
    "sourceUrl": "https://github.com/asv3nd3r/fruit-blade/blob/43ec66db8ceca587ee70897e7e531749443d6ecd/preview.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/asv3nd3r/fruit-blade/43ec66db8ceca587ee70897e7e531749443d6ecd/preview.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "windart-interactive-collection": {
    "src": "media/learning/windart-interactive-collection.webp",
    "alt": "Dark-themed WindArt web gallery displaying interactive cards for an 8-layer PCB teardown, coastal sports-car sunset drive, shadow sculpture studio, camera diorama, and flower stamp maker.",
    "caption": "Live browser capture of the WindArt interactive gallery hub.",
    "sourceUrl": "https://tingfeng347.github.io/windart/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "pelican-post-shinjuku": {
    "src": "media/learning/pelican-post-shinjuku.webp",
    "alt": "A cartoon white pelican wearing a yellow-and-blue postal cap rides a blue bicycle down a sunlit street outside JR Shinjuku Station South Exit with a minimap HUD.",
    "caption": "Creator-published screenshot of the pelican courier outside JR Shinjuku Station South Exit.",
    "sourceUrl": "https://github.com/kuurenu/pelican-bike-astra63/blob/6a78930b920ecd032d00fff3df73054d25e28697/south.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/kuurenu/pelican-bike-astra63/6a78930b920ecd032d00fff3df73054d25e28697/south.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "zipper-alps-village": {
    "src": "media/learning/zipper-alps-village.webp",
    "alt": "A knitted white wool mountain unzipped down the middle reveals a glowing miniature Christmas village with a lit tree, cottages, and Santa's sleigh flying beneath green auroras.",
    "caption": "Creator-published screenshot of The Zipper Alps opened to reveal the Christmas village.",
    "sourceUrl": "https://github.com/will-decker/zipper-alps/blob/6bc2c8286808e2f4fccfe601bac50846efc79017/public/zipper-alps.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/will-decker/zipper-alps/6bc2c8286808e2f4fccfe601bac50846efc79017/public/zipper-alps.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "box-starlight-town": {
    "src": "media/learning/box-starlight-town.webp",
    "alt": "A glowing miniature nocturnal town sits inside a glass bell jar on a wooden windowsill overlooking twilight clouds, with a Chinese title card inviting players to open the dome.",
    "caption": "Live browser capture of Box Starlight Town's glass-dome opening scene.",
    "sourceUrl": "https://ayi-ai.github.io/box-starlight-town/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "powder-line-snowboard": {
    "src": "media/learning/powder-line-snowboard.webp",
    "alt": "A snowboarder in an orange jacket carves down a sunlit snow ridge kicking up a tall white powder spray against jagged alpine peaks, with a 'SPACE TO RIDE' prompt.",
    "caption": "Live browser capture of Powder Line's procedural alpine slope.",
    "sourceUrl": "https://powder-line-six.vercel.app/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "nadir-sector-07-fps": {
    "src": "media/learning/nadir-sector-07-fps.webp",
    "alt": "First-person sci-fi FPS HUD holding a glowing white-and-cyan assault rifle inside a neon-lit blue orbital corridor with radar minimap and wave counter.",
    "caption": "Creator-published combat screenshot from NADIR · Sector 07.",
    "sourceUrl": "https://github.com/eldex0/NADIR/blob/84b81986b9c8cbfb5e70785ddb44fca4bb6c20f7/docs/combat.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/eldex0/NADIR/84b81986b9c8cbfb5e70785ddb44fca4bb6c20f7/docs/combat.png",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "pelagia-jellyfish-ocean": {
    "src": "media/learning/pelagia-jellyfish-ocean.webp",
    "alt": "A glowing violet-and-cyan bioluminescent jellyfish with luminous trailing filaments floats in a dark ocean above the title Moonveil.",
    "caption": "Creator-published preview frame of the bioluminescent jellyfish in Pelagia.",
    "sourceUrl": "https://github.com/cyanheads/pelagia/blob/bd11d2b771b7eebc09c143dd221a6135af36ccae/preview.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/cyanheads/pelagia/bd11d2b771b7eebc09c143dd221a6135af36ccae/preview.png",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "the-bell-that-forgot-the-sea": {
    "src": "media/learning/the-bell-that-forgot-the-sea.webp",
    "alt": "Three stylized 3D travelers stand beside a coastal harbor pagoda and sailing boat under the title The Bell That Forgot the Sea with a Begin Voyage button.",
    "caption": "Live browser capture of the title screen and party cast in The Bell That Forgot the Sea.",
    "sourceUrl": "https://ecooxai.github.io/the-bell-that-forgot-the-sea-gpt-6-3-astra/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "magic-circle-unicorn": {
    "src": "media/learning/magic-circle-unicorn.webp",
    "alt": "A perspective-tilted purple game board bordered by gothic castle towers shows a tiny white mage dodging a glowing five-petal rainbow bullet pattern.",
    "caption": "Creator-published boss battle screenshot (Bloom phase) from Magic Circle Unicorn.",
    "sourceUrl": "https://github.com/Nkent46/magic-circle-unicorn/blob/3c22d57186acb677072efc5419b1119836aebae3/docs/play/bloom.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/Nkent46/magic-circle-unicorn/3c22d57186acb677072efc5419b1119836aebae3/docs/play/bloom.webp",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "seoraksan-trails-3d": {
    "src": "media/learning/seoraksan-trails-3d.webp",
    "alt": "A bright golden sun rises above a sea of clouds behind rocky mountain boulders and a summit stone marker with the title Seoraksan in Korean and English.",
    "caption": "Creator-published sunrise summit frame from Seoraksan.",
    "sourceUrl": "https://github.com/freeboxwork/seoraksan/blob/d1feb181e6e95d050bde84298abd686b4e31c3a4/seoraksan.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/freeboxwork/seoraksan/d1feb181e6e95d050bde84298abd686b4e31c3a4/seoraksan.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "jelly-baby-tabletop": {
    "src": "media/learning/jelly-baby-tabletop.webp",
    "alt": "A glossy translucent green jelly character wearing a tiny flower crown sits on a sunlit wooden table beside the Jelly Baby title.",
    "caption": "Creator-published preview artwork of Jelly Baby on its sunlit wooden tabletop.",
    "sourceUrl": "https://github.com/scottstts/Jelly-Baby/blob/77aa1e2987a86ffb4d74b5e680a709d500fc1d8c/public/og_image.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/scottstts/Jelly-Baby/77aa1e2987a86ffb4d74b5e680a709d500fc1d8c/public/og_image.png",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "abyssal-living-deep": {
    "src": "media/learning/abyssal-living-deep.webp",
    "alt": "Underwater view of a sunlit sandy seafloor dotted with purple coral clusters, rocks, and swimming fish beneath the caption Coral cathedral.",
    "caption": "Creator-published underwater reef capture from ABYSSAL — The Living Deep.",
    "sourceUrl": "https://github.com/emollick/abyssal-living-deep/blob/ae30cdd1746e0fda2f01ccd2a4dd4cee047169a4/docs/media/living-reef.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/emollick/abyssal-living-deep/ae30cdd1746e0fda2f01ccd2a4dd4cee047169a4/docs/media/living-reef.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "the-free-game-medieval": {
    "src": "media/learning/the-free-game-medieval.webp",
    "alt": "Isometric view of a grassy medieval hillside showing an orange-roofed town hall, timber school, bustling villagers, and resource counters for wood, stone, food, and settlers.",
    "caption": "Live browser capture of The Free Game's starting medieval settlement.",
    "sourceUrl": "https://vale-dos-vinhedos.lucas579686.chatgpt.site/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "blackwater-silent-harbor": {
    "src": "media/learning/blackwater-silent-harbor.webp",
    "alt": "First-person tactical view holding a dark carbine overlooking a rainy floodlit shipping container yard at night with the BLACKWATER Silent Harbor briefing overlay.",
    "caption": "Live browser capture of BLACKWATER — Silent Harbor's rain-soaked freight terminal.",
    "sourceUrl": "https://blackwater-roan.vercel.app/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "open-city-maker-2048": {
    "src": "media/learning/open-city-maker-2048.webp",
    "alt": "Clean white interface showing an isometric 4x4 Hong Kong city block of miniature towers and apartments in Three.js with score counters and a building tier sidebar.",
    "caption": "Creator-published gameplay screenshot of Hong Kong mode in OpenCityMaker.",
    "sourceUrl": "https://github.com/derek-wangpch/OpenCityMaker/blob/dc78e7fe87809470bfe13f95cee6c90b195cd2dd/docs/images/citymaker-game.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/derek-wangpch/OpenCityMaker/dc78e7fe87809470bfe13f95cee6c90b195cd2dd/docs/images/citymaker-game.png",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "sandline-threejs-fps": {
    "src": "media/learning/sandline-threejs-fps.webp",
    "alt": "First-person desert arena view aiming an AK-47 rifle past wooden crates and stone archways toward bot soldiers, with a top-left radar minimap and bottom weapon HUD.",
    "caption": "Creator-published combat screenshot in the desert map of Sandline.",
    "sourceUrl": "https://github.com/xilinnihao-afk/sandline-threejs-fps/blob/cab1248956b0b8557f62b1f770ffffa7b0098e01/docs/screenshots/desert-rifle.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/xilinnihao-afk/sandline-threejs-fps/cab1248956b0b8557f62b1f770ffffa7b0098e01/docs/screenshots/desert-rifle.webp",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "toy2game-tabletop-3d": {
    "src": "media/learning/toy2game-tabletop-3d.webp",
    "alt": "Clean white Toy2Game hub displaying 3D previews of four tabletop browser games: Penguin Ice Knock, Rabbit Trap, Balance Astronaut, and Parking Jam.",
    "caption": "Creator-published overview of the 3D tabletop browser games in Toy2Game.",
    "sourceUrl": "https://github.com/asmoyou/toy2game/blob/c1252fcbcd83cb284fce979b8ba954f27f47e353/docs/images/toy2game-overview.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/asmoyou/toy2game/c1252fcbcd83cb284fce979b8ba954f27f47e353/docs/images/toy2game-overview.png",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "last-beacon-tower-defense": {
    "src": "media/learning/last-beacon-tower-defense.webp",
    "alt": "Top-down golden-hour view of a lush green island centered on a red-and-white lighthouse ringed by glowing power nodes and a bottom toolbar of tower blueprints.",
    "caption": "Live browser capture of Last Beacon's island lighthouse and power-grid HUD.",
    "sourceUrl": "https://last-beacon.pjstack.dev/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "amagiri-shrine-blade": {
    "src": "media/learning/amagiri-shrine-blade.webp",
    "alt": "Moody ink-dark rainy shrine scene illuminated by a soft central spotlight around a lone swordsman, framed by glowing paper lanterns and vertical Chinese calligraphy reading AMAGIRI.",
    "caption": "Live browser capture of AMAGIRI's rain-soaked shrine title screen.",
    "sourceUrl": "https://mafeis.github.io/amagiri/",
    "origin": "browser-capture",
    "capturedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "bubble-wrap-simulator-3d": {
    "src": "media/learning/bubble-wrap-simulator-3d.webp",
    "alt": "First-person view inside a brightly lit white room completely lined with pastel bubble wrap, aiming a teal rocket launcher with a pop counter showing 1069 pops.",
    "caption": "Creator-published gameplay frame of the rocket launcher inside Bubble Wrap Simulator.",
    "sourceUrl": "https://github.com/finktheartist/bubble-wrap-simulator/blob/c9b53525406f65fdbc4eea3f032432e371913411/docs/gameplay-poster.jpg",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/finktheartist/bubble-wrap-simulator/c9b53525406f65fdbc4eea3f032432e371913411/docs/gameplay-poster.jpg",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "dual-realms-old-town": {
    "src": "media/learning/dual-realms-old-town.webp",
    "alt": "Side-scrolling 2D pixel-art street lined with warm pastel Chinese storefronts under a dusk sky, with a schoolgirl heroine facing enemies and clean top/bottom combat HUD bars.",
    "caption": "Creator-published Stage 1 gameplay screenshot of Dual Realms in Old Town.",
    "sourceUrl": "https://github.com/sgyno09-source/dual-realms/blob/dba2f806126aae6b972830804441f238a61cdb0f/assets/gameplay-old-town.png",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/sgyno09-source/dual-realms/dba2f806126aae6b972830804441f238a61cdb0f/assets/gameplay-old-town.png",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "within-3d-art-gallery": {
    "src": "media/learning/within-3d-art-gallery.webp",
    "alt": "Elevated 3D diorama of a Song-dynasty canal town showing a wooden arched Rainbow Bridge, riverboats gliding along turquoise water, and rows of traditional riverside houses.",
    "caption": "Creator-published Qingming Rainbow Bridge preview from WITHIN.",
    "sourceUrl": "https://github.com/fatasia/within/blob/fd3ebf1b6068dd8c6954057be54fdfa58e0fda6b/public/previews/qingming.webp",
    "origin": "creator-screenshot",
    "originalImageUrl": "https://raw.githubusercontent.com/fatasia/within/fd3ebf1b6068dd8c6954057be54fdfa58e0fda6b/public/previews/qingming.webp",
    "reviewedAt": "2026-12-23",
    "width": 1280,
    "height": 720
  },
  "shift-phase-walker": {"src":"media/learning/shift-phase-walker.webp","alt":"The player and a replay echo stand on a tiled platform beneath a moon.","caption":"Alaneve541’s gameplay screenshot from the WAIT FOR ME journey.","sourceUrl":"https://alaneve541.itch.io/shift-phase-walker","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQyMzkwMC8zMjY4MDMyOC5wbmc=/original/DSFywS.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "night-shift-exe": {"src":"media/learning/night-shift-exe.webp","alt":"A retro desktop displays a Bit Rot puzzle with two rows of bits and operation buttons.","caption":"Simon’s gameplay screenshot of an active Bit Rot puzzle.","sourceUrl":"https://goosey-games.itch.io/night-shift","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTMxNDUzNC8zMTk2NjI4NC5wbmc=/original/h889c%2B.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "shift-change": {"src":"media/learning/shift-change.webp","alt":"Two warehouse robots stand near a crate, barred gates, and a delivery truck on a tiled board.","caption":"Jerrykimo’s gameplay screenshot of the Clock Out puzzle.","sourceUrl":"https://jerrykimo.itch.io/shift-change","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQ4MTQ4Ni8zMzA1MDYyMS5wbmc=/original/GZ43RK.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "midnight-switchline": {"src":"media/learning/midnight-switchline.webp","alt":"A night mail train runs along two tracks under a city skyline, with mail controls beside the playfield.","caption":"The creator’s gameplay screenshot of a mail train in the city.","sourceUrl":"https://wutongye.itch.io/midnight-switchline","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQxOTk3Ni8zMjY1MjEwMS5wbmc=/original/R41gdr.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "angkat-rumah": {"src":"media/learning/angkat-rumah.webp","alt":"Carriers hold a stilt house on a grassy grid between rivers, with two buffaloes and the level counter visible.","caption":"Aiman Malib’s gameplay screenshot from Level 19, Between Two Rivers.","sourceUrl":"https://github.com/aimanmalib/angkat-rumah/blob/d351ce41309a98be84ceb4398ab511096050ae1e/docs/media/shot-7-level-19.png","origin":"creator-screenshot","originalImageUrl":"https://raw.githubusercontent.com/aimanmalib/angkat-rumah/d351ce41309a98be84ceb4398ab511096050ae1e/docs/media/shot-7-level-19.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "the-shifting-house": {"src":"media/learning/the-shifting-house.webp","alt":"A dollhouse cross-section, with a pawn in the gallery and a paper checklist beside the rooms.","caption":"Connabyss’s gameplay screenshot of the Gallery and its assembly instructions.","sourceUrl":"https://connabyss.itch.io/the-shifting-house","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTM1NjMwMy8zMjU1OTU5Mi5qcGc=/original/H8EYao.jpg","reviewedAt":"2026-12-14","width":1280,"height":720},
  "the-twilight-weaver": {"src":"media/learning/the-twilight-weaver.webp","alt":"A moonlit forest with a bridge across spikes, a glowing crystal, and the Night Bridge HUD.","caption":"The developer’s gameplay screenshot of the Night Realm bridge on the first level.","sourceUrl":"https://rachmatsumo.itch.io/shift-the-twilight-weaver","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQ4ODg1OC8zMzA5ODUxNy5wbmc=/original/0BhlNp.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "blue-bay": {"src":"media/learning/blue-bay.webp","alt":"A Mediterranean route map and the Genoa market panel show the trading interface after arrival.","caption":"FrankHuang’s gameplay screenshot of the sea chart and Genoa docks.","sourceUrl":"https://frankhuang.itch.io/blue-bay","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTM0NDg5My8zMjEzNjE0Ny5qcGc=/original/6yOdIs.jpg","reviewedAt":"2026-12-14","width":1280,"height":720},
  "disco-shift": {"src":"media/learning/disco-shift.webp","alt":"An active tuning stage shows a colored waveform, a dancer outline and two adjustment controls.","caption":"Kuga Lab’s gameplay screenshot of a waveform tuning stage, including the game’s disclosed AI-assisted character art.","sourceUrl":"https://kugalab.itch.io/disco-shift","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQyOTY0OC8zMjcxNTI0NC5wbmc=/original/ebGwjm.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "shifty-bits": {"src":"media/learning/shifty-bits.webp","alt":"Falling tiles of zeros and ones fill a game board between the score panel and the next-piece display.","caption":"Pyrdacor’s gameplay screenshot rendered by the desktop game’s scripted test mode.","sourceUrl":"https://github.com/Pyrdacor/Shifty-Bits/blob/999d66146efdf4f177480270c5e3a2b5009646e2/docs/screenshots/play.png","origin":"creator-screenshot","originalImageUrl":"https://raw.githubusercontent.com/Pyrdacor/Shifty-Bits/999d66146efdf4f177480270c5e3a2b5009646e2/docs/screenshots/play.png","reviewedAt":"2026-12-14","width":1280,"height":720},
};
