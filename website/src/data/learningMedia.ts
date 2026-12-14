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
  "shift-change": {"src":"media/learning/shift-change.webp","alt":"Two warehouse robots stand near a crate, barred gates, and a delivery truck on a tiled board.","caption":"Jerrykimo’s gameplay screenshot of the Clock Out puzzle.","sourceUrl":"https://jerrykimo.itch.io/shift-change","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQ4MTQ4Ni8zMzA1MDYyMS5wbmc=/original/GZ43RK.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "midnight-switchline": {"src":"media/learning/midnight-switchline.webp","alt":"A night mail train runs along two tracks under a city skyline, with mail controls beside the playfield.","caption":"The creator’s gameplay screenshot of a mail train in the city.","sourceUrl":"https://wutongye.itch.io/midnight-switchline","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQxOTk3Ni8zMjY1MjEwMS5wbmc=/original/R41gdr.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "angkat-rumah": {"src":"media/learning/angkat-rumah.webp","alt":"Carriers hold a stilt house on a grassy grid between rivers, with two buffaloes and the level counter visible.","caption":"Aiman Malib’s gameplay screenshot from Level 19, Between Two Rivers.","sourceUrl":"https://github.com/aimanmalib/angkat-rumah/blob/d351ce41309a98be84ceb4398ab511096050ae1e/docs/media/shot-7-level-19.png","origin":"creator-screenshot","originalImageUrl":"https://raw.githubusercontent.com/aimanmalib/angkat-rumah/d351ce41309a98be84ceb4398ab511096050ae1e/docs/media/shot-7-level-19.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "shift-phase-walker": {"src":"media/learning/shift-phase-walker.webp","alt":"The player and a replay echo stand on a tiled platform beneath a moon.","caption":"Alaneve541’s gameplay screenshot from the WAIT FOR ME journey.","sourceUrl":"https://alaneve541.itch.io/shift-phase-walker","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQyMzkwMC8zMjY4MDMyOC5wbmc=/original/DSFywS.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "night-shift-exe": {"src":"media/learning/night-shift-exe.webp","alt":"A retro desktop displays a Bit Rot puzzle with two rows of bits and operation buttons.","caption":"Simon’s gameplay screenshot of an active Bit Rot puzzle.","sourceUrl":"https://goosey-games.itch.io/night-shift","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTMxNDUzNC8zMTk2NjI4NC5wbmc=/original/h889c%2B.png","reviewedAt":"2026-12-14","width":1280,"height":720},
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
  "the-shifting-house": {"src":"media/learning/the-shifting-house.webp","alt":"A dollhouse cross-section, with a pawn in the gallery and a paper checklist beside the rooms.","caption":"Connabyss’s gameplay screenshot of the Gallery and its assembly instructions.","sourceUrl":"https://connabyss.itch.io/the-shifting-house","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTM1NjMwMy8zMjU1OTU5Mi5qcGc=/original/H8EYao.jpg","reviewedAt":"2026-12-14","width":1280,"height":720},
  "the-twilight-weaver": {"src":"media/learning/the-twilight-weaver.webp","alt":"A moonlit forest with a bridge across spikes, a glowing crystal, and the Night Bridge HUD.","caption":"The developer’s gameplay screenshot of the Night Realm bridge on the first level.","sourceUrl":"https://rachmatsumo.itch.io/shift-the-twilight-weaver","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQ4ODg1OC8zMzA5ODUxNy5wbmc=/original/0BhlNp.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "blue-bay": {"src":"media/learning/blue-bay.webp","alt":"A Mediterranean route map and the Genoa market panel show the trading interface after arrival.","caption":"FrankHuang’s gameplay screenshot of the sea chart and Genoa docks.","sourceUrl":"https://frankhuang.itch.io/blue-bay","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTM0NDg5My8zMjEzNjE0Ny5qcGc=/original/6yOdIs.jpg","reviewedAt":"2026-12-14","width":1280,"height":720},
  "disco-shift": {"src":"media/learning/disco-shift.webp","alt":"An active tuning stage shows a colored waveform, a dancer outline and two adjustment controls.","caption":"Kuga Lab’s gameplay screenshot of a waveform tuning stage, including the game’s disclosed AI-assisted character art.","sourceUrl":"https://kugalab.itch.io/disco-shift","origin":"creator-screenshot","originalImageUrl":"https://img.itch.zone/aW1hZ2UvNTQyOTY0OC8zMjcxNTI0NC5wbmc=/original/ebGwjm.png","reviewedAt":"2026-12-14","width":1280,"height":720},
  "shifty-bits": {"src":"media/learning/shifty-bits.webp","alt":"Falling tiles of zeros and ones fill a game board between the score panel and the next-piece display.","caption":"Pyrdacor’s gameplay screenshot rendered by the desktop game’s scripted test mode.","sourceUrl":"https://github.com/Pyrdacor/Shifty-Bits/blob/999d66146efdf4f177480270c5e3a2b5009646e2/docs/screenshots/play.png","origin":"creator-screenshot","originalImageUrl":"https://raw.githubusercontent.com/Pyrdacor/Shifty-Bits/999d66146efdf4f177480270c5e3a2b5009646e2/docs/screenshots/play.png","reviewedAt":"2026-12-14","width":1280,"height":720},
};
