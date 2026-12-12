import type { ContentEntry } from "./models";
import { translate } from "./locale";
import { githubRepositoryIdentity } from "./research-games";

type ResearchEntry = ContentEntry<"repository-research">;
type ResearchData = ResearchEntry["data"];
export const researchTopics = [
  { id: "games", label: "Games & game projects" },
  { id: "shooters", label: "FPS & shooter projects" },
  { id: "engines", label: "Engines & frameworks" },
  { id: "agents", label: "Agents & development workflows" },
  { id: "tools", label: "Authoring tools & starters" },
  { id: "research", label: "Research & benchmarks" },
  { id: "references", label: "Discovery lists & references" },
  { id: "unclassified", label: "Unclassified records" },
] as const;
export type ResearchTopic = (typeof researchTopics)[number]["id"];

export interface ResearchFacetValues {
  topic: ResearchTopic;
  stage: string;
  snapshot: string;
  license: string;
  scaffold: boolean;
}

/** Compact records can carry the canonical facet values and omit raw evidence. */
export interface ResearchBrowserEntry {
  id: string;
  title?: string;
  description?: string;
  data: Pick<
    ResearchData,
    "requested_repo" | "canonical_repo" | "checked_at" | "disposition"
  > &
    Partial<
      Pick<
        ResearchData,
        | "summary"
        | "review_status"
        | "inspection_scope"
        | "source_evidence"
        | "revision"
        | "readme_blob_sha"
        | "source_urls"
        | "license_note"
      >
    >;
  facets?: ResearchFacetValues;
}

/** Repository-level classifications independent of discovery groups. */
export const researchRepositoryTopics: Readonly<Record<string, ResearchTopic>> =
  {
    // Original source batch: reference
    "humpalumps/cadle": "shooters",
    // Original source batch: core
    "levy-street/world-of-claudecraft": "games",
    "corosolto/client": "games",
    "kevin-liu-01/claude-of-tanks": "games",
    "alexdevmotion/grand-theft-austerity-open-world": "games",
    "burry/mark-of-the-veil": "games",
    "vkopitsa/browser-shooter": "shooters",
    "reicapivararbx/capyquake": "shooters",
    "braffolk/fable5-world-demo": "engines",
    "braedonsaunders/voidstrike": "games",
    "barthpaleologue/cosmosjourneyer": "games",
    "serejaris/dust-arena": "unclassified",
    "realabdurrehman/decay": "shooters",
    "iamrichmack111/richmack-the-forest": "games",
    "bbs220/project_block_shooter": "shooters",
    "mohsenheydari/three-fps": "shooters",
    "tensorspace-ai/evolution-arena": "games",
    "gianlucatruda/music-melee": "shooters",
    "danyparc/antigravity-evil-eyes": "shooters",
    "arnie016/flight-simulator-fable5": "games",
    "imr4n4lif/bloodwave-fps-game": "shooters",
    "profullstack/nightcell7": "shooters",
    "bunprinceton/kings-field-game": "games",
    "humpalumps/aether": "tools",
    "moonfall-lab/moonfall-ark": "unclassified",
    "redblock-online/redblock-client": "games",
    // Original source batch: games_more
    "lbalab/lba2remake": "games",
    "niklever/threejs_rpg_game": "games",
    "stickyfingies/grove": "engines",
    "cedric-h/lab": "games",
    "kaetram/kaetram-open": "games",
    "hyperfy-xyz/hyperfy": "engines",
    "prismarinejs/prismarine-web-client": "games",
    "labystudio/js-minecraft": "games",
    "hexianweb/third-person-mc": "games",
    "justjavac/minecraft-web": "games",
    "maxscharwath/toonks-game": "games",
    "ryancampbell/kart-royale": "games",
    "toddetv/zlig": "games",
    "akarlsten/cuberun": "games",
    "coldi/r3f-game-demo": "games",
    "filahf/r3f-spotify-game": "games",
    "jonit-dev/vibe-coder-3d": "engines",
    "iaruso/circuit-rush": "games",
    "fgarrec0397/granity": "engines",
    "jl978/3d-tic-tac-toe": "games",
    "prnthh/react-three-game": "engines",
    "manan30/billiards": "games",
    "verekia/r3f-gamedev": "references",
    "winsznx/bull-rush": "games",
    "michaelkolesidis/beachy-beachy-ball": "games",
    "evedensity/mineworld": "games",
    "akay25/theaviator": "games",
    "norio/vrm-game-starter": "tools",
    "anshaneja5/skyline-run": "games",
    "esc5221/drive-game": "games",
    "eray114514/deep-space": "games",
    "pranshuparmar/downhill-mayhem": "games",
    "vheissu/emerald-bayou": "games",
    "winchxyz/celadon": "games",
    "jonradoff/chessmata": "games",
    "starknightt/pixel-quest": "games",
    "pshenok/datacenter-survival": "games",
    "laszlo-gilanyi/oldeneraexplorer": "tools",
    "quincunx33/fastroads": "games",
    "bridge-mind/tideline": "games",
    "avihaymenahem/voltmarch": "games",
    "emollick/monument-brutalist-city-builder": "games",
    "noisemaker111/jgengine": "engines",
    "baptistefalvet/needfortokens": "games",
    "wormholeportal/makone": "agents",
    "georgekobaidze/sunday-dev-drive": "games",
    "michaelkolesidis/fintech-world": "references",
    "hack23/blacktrigram": "games",
    "gyuomi/exidem": "games",
    "leslieyip02/racing": "games",
    "michaelkolesidis/zigzag": "games",
    "load1n9/caviar": "engines",
    "kpreid/all-is-cubes": "engines",
    "refsa/pollus": "engines",
    "snowfrogdev/nanojet": "engines",
    "eliassjogreen/pioneer": "engines",
    // Original source batch: fps_more
    "iercann/enari-engine": "tools",
    "haosong/3d-online-fps": "shooters",
    "parking-master/fps": "shooters",
    "mrdoob/three-descent": "shooters",
    "kamalesh404/multiplayer-fps-game": "shooters",
    "mrdoob/three-doom": "shooters",
    "ustymukhman/yetanotherzombiehorror": "shooters",
    "kamalesh404/velocity.io": "shooters",
    "starknightt/operation-ironhold": "shooters",
    "vincenzo-afk/nightfall": "shooters",
    "whitwhoa/open-browser-fps": "tools",
    "starknightt/cinder-ops": "shooters",
    "8tp/instagib-arena": "shooters",
    "iaanzhao/vertex-fps": "shooters",
    "comster/fps-threejs": "shooters",
    "kurt-hanel/mp-fps-game": "shooters",
    "eskafu/zombie-fps": "shooters",
    "mmclqx/frontline-zero": "shooters",
    "heihuzicity-tech/pastel-nuketown-fps": "shooters",
    "stobieee-bit/fpscape": "shooters",
    "rizdigico/voidstrike-fps": "shooters",
    "szefo94/vibeonduty": "shooters",
    "thefadghost/operation-blackline": "shooters",
    "dustinvii/the-outlands-game": "shooters",
    "hnprivv/forge_fps": "shooters",
    "tangkwok0104/cat-of-duty": "shooters",
    "whatgoodarewords/gungame": "shooters",
    "dong-quan-tran/phaserift": "shooters",
    "krishsoni15/deadsignal": "shooters",
    "alwin936/three.js-fps-game---vibe-coded-w-codex": "shooters",
    "luongnv89/codex-of-duty": "shooters",
    "tiagosilvapereira/simple-3d-fps": "shooters",
    "kylercondran/fate": "shooters",
    "zlatnaspirala/magic-three": "engines",
    "zundaai-lab/prism-rift-vanguard": "shooters",
    "footprintarts/threejs_fps_2.0": "tools",
    "leoopenbotdevelopment/three.js-3d-fps-game": "shooters",
    "codepankajpy/solfrag": "shooters",
    "n1md7/three-boilerplate": "tools",
    "thanosrestas/theasis": "shooters",
    "csarkosh/html5-fps": "unclassified",
    "timetocode/nengi-babylon-3d-shooter": "tools",
    "rolandcsibrei/babylon-lite-dude-particle-shooter": "shooters",
    "akhawatrahtw/cs1.6": "shooters",
    // Original source batch: ai_games
    "alexdevmotion/grand-theft-austerity": "games",
    "cbascom1/claudecodemetroidvaniagame": "games",
    "lawrab/the-pile": "tools",
    "noweh/mobius-chess": "games",
    "darupong/vite-endless-runner-game": "games",
    "az9713/pirate-adventure": "games",
    "uzzoper/vibecraft": "games",
    "susanzzzzzzz/aicraft": "games",
    "pahorema/murmur": "unclassified",
    "sentifold/generals-rts-threejs-port": "games",
    "romanticamaj/promptasy": "games",
    "yunit00/game-corovans": "games",
    "evanhgs/billard-anglais": "games",
    "alvarosabu/tres-breakout": "games",
    "gcoche-bit/synthcrew-mcp-game": "agents",
    // Original source batch: harness
    "majidmanzarpour/threejs-game-skills": "agents",
    "gamedev-skills/awesome-gamedev-agent-skills": "agents",
    "buyun00/seed-gamedev-harness": "agents",
    "donchitos/claude-code-game-studios": "agents",
    "bullish0x/gamestudio": "agents",
    "playableintelligence/game-creator": "agents",
    "heagandev/threejs-agent-starter": "agents",
    "0x0funky/agent-game-forge": "agents",
    "frabcd/codex-ai-game-studio": "agents",
    "sstobo/claude-code-game-master": "agents",
    "htdt/godogen": "agents",
    "gamekit-agent/gamekit-cli": "agents",
    "randallliuxin/godotmaker": "agents",
    "idocohen560/claude-unity-game-studio": "agents",
    "hermeticormus/claude-code-game-development": "agents",
    "joemonster/claude-game-studio": "agents",
    "shellishack/3d-web-game-dev-skills": "agents",
    "leanentropy/threejs-phaser-game-skills": "agents",
    "markjeromecruz/threejs-claude-starter": "tools",
    "mrcalderon3d/everything-game-dev-code": "agents",
    "akolaarthurali/everything-claude-code-claude-code-game-enhancer-2":
      "agents",
    // Original source batch: components
    "mrdoob/three.js": "engines",
    "babylonjs/babylon.js": "engines",
    "playcanvas/engine": "engines",
    "pmndrs/react-three-fiber": "engines",
    "pmndrs/drei": "engines",
    "enable3d/enable3d": "engines",
    "pmndrs/react-three-rapier": "engines",
    "dimforge/rapier.js": "engines",
    "pmndrs/cannon-es": "engines",
    "kripken/ammo.js": "engines",
    "vanruesc/postprocessing": "engines",
    "gkjohnson/three-mesh-bvh": "engines",
    "mugen87/yuka": "engines",
    "ecsyjs/ecsy": "engines",
    "natethegreatt/bitecs": "engines",
    "pmndrs/miniplex": "engines",
    "yomotsu/camera-controls": "engines",
    "pmndrs/three-stdlib": "engines",
    "jrouwe/joltphysics.js": "engines",
    "colyseus/colyseus": "engines",
    "geckosio/geckos.io": "engines",
    "nengi/nengi": "engines",
    "lance-gg/lance": "engines",
    "networked-aframe/networked-aframe": "engines",
    "zyfou/proceduralterrains": "tools",
    "icecreamyou/three.terrain": "engines",
    "mavonengine/core": "engines",
    "hyperfy-xyz/hyperfy-ref": "engines",
    "hyperfy-io/hyperfy-recipes": "references",
    "tcm390/eliza-3d-hyperfy-starter": "agents",
    "howieduhzit/hyperfy-tools": "tools",
    // Original source batch: classics
    "bkcore/hexgl": "games",
    "codeartemis/triggerrally": "games",
    "kripken/bananabread": "shooters",
    "cfoust/sour": "shooters",
    "phoboslab/q1k3": "shooters",
    "triang3l/webquake": "shooters",
    "turol/webquake2": "shooters",
    "lrusso/quake3": "shooters",
    "swift502/sketchbook": "games",
    "threejs-games/threejs-games.github.io": "references",
    // Original source batch: woc_ecosystem
    "humpalumps/world-of-claudecraft": "games",
    "marshalx/world-of-claudecraft-addons": "tools",
    "yoefun/world-of-claudecraft-rs": "unclassified",
    "u2/world-of-claudecraft-mcp": "agents",
    "remontsuri/world-of-claudecraft-agent": "unclassified",
    "wrkrdev/world-of-claudecraft-wrkr-demo": "unclassified",
    "slonce70/world-of-claudecraft-claude-bot": "agents",
    // Original source batch: awesome
    "michelpereira/awesome-open-source-games": "references",
    "leereilly/games": "references",
    "symbitic/awesome-babylonjs": "references",
    // Original source batch: discoveries_2026
    "genex-games/genex-desktop": "agents",
    "mrzh7/scam-with-your-friends-web": "games",
    "minedojo/voyager": "research",
    "baai-agents/cradle": "research",
    "eloialonso/diamond": "research",
    "solaris-wm/solaris": "research",
    "wenyiwu0111/rsigame": "research",
    "jefferysha0627/agent-office-3d": "agents",
    "jimntu/gamedirector_code": "research",
    "melonjs/melonjs": "engines",
    "esengine/estella": "engines",
    "soonfx-engine/core": "engines",
    "luckyyyyy/miu2d": "engines",
    "majidmanzarpour/vibe-coding-starter-pack-3d-multiplayer": "tools",
    "jamesun921/cam-run": "games",
    "freeciv/freeciv-web": "games",
    "wellingfeng/ultragamestudio": "agents",
    "yc-software/minecraft-agent-harness": "agents",
    "jamesiv4/nethack-3d": "games",
    "dammafra/drysland": "games",
    "openwebgal/webgal": "engines",
    "ill-inc/biomes-game": "games",
    "excaliburjs/excalibur": "engines",
    "tentone/nunustudio": "engines",
    "eva-engine/eva.js": "engines",
    "evanbacon/expo-crossy-road": "games",
    "evanbacon/pillar-valley": "games",
    "mattsurabian/duckhunt-js": "shooters",
    "priler/dino3d": "games",
    "megabyteceer/thing-editor": "tools",
    "axaq/traviso.js": "engines",
    "acatovic/ai-game-studio": "tools",
    "piqnt/stage.js": "engines",
    "ad044/laintsx": "games",
    "yomotsu/meshwalk": "engines",
    "jahrome907/minecraft-agent-skills": "agents",
    "rmalde/minecraft-agent": "agents",
    "patch-gg/trompe": "tools",
    "iercann/notblox": "games",
    "icecreamyou/nemesis": "shooters",
    "magestudio/mage": "engines",
    // GameMap source reviews
    "aetherlabsai/gameanything": "tools",
    "blackears/cyclopslevelbuilder": "tools",
    "cammin/ldtktounity": "tools",
    "cyberagentgameentertainment/ieee-cog2026-text2bt-dodgeball": "tools",
    "game2player/game2player": "research",
    "khronosgroup/unitygltf": "tools",
    "majordavidzhang/playgen-2": "research",
    "ondrejnepozitek/edgar-unity": "tools",
    "preponderous-software/playtester": "tools",
    "pzy2000/state_portal": "research",
    "sequencer-media/genesis": "engines",
    "skyworkai/matrix-game": "research",
    "thusi-lab/gamedojo": "research",
    "tokisangames/terrain3d": "tools",
    "vast-ai-research/anigen": "research",
    "vast-ai-research/edenlive": "research",
    "xt4d/playcraft": "agents",
    "youichi-uda/godot-qa": "tools",
  };

export const researchDispositionLabels: Record<string, string> = {
  "new-research": "New research",
  qualified: "Qualified",
  existing: "Already cataloged",
  unavailable: "Unavailable",
};
export const researchStageLabels: Record<string, string> = {
  documentation: "Documentation reviewed",
  static: "Implementation inspected",
  metadata: "Metadata only",
  unavailable: "Evidence unavailable",
};
export const researchSnapshotLabels = {
  pinned: "Pinned evidence",
  unpinned: "Unpinned evidence",
} as const;
export const researchLicenseLabels: Record<string, string> = {
  mit: "MIT",
  apache: "Apache-2.0",
  gpl: "GPL",
  agpl: "AGPL",
  lgpl: "LGPL",
  mpl: "MPL-2.0",
  bsd: "BSD",
  isc: "ISC",
  zlib: "Zlib",
  cc0: "CC0",
  mixed: "Multiple code licenses",
  nonstandard: "Restricted or custom terms",
  unknown: "Unknown license",
};

const repositoryKey = (entry: ResearchBrowserEntry) =>
  entry.data.requested_repo.toLowerCase();
export function researchTopicFor(entry: ResearchBrowserEntry): ResearchTopic {
  return (
    entry.facets?.topic ??
    researchRepositoryTopics[repositoryKey(entry)] ??
    "unclassified"
  );
}

// These records explicitly leave their central engine/game implementation planned.
// A reusable starter or a feature roadmap alone does not make a project a scaffold.
const earlyScaffolds = new Set([
  "bunprinceton/kings-field-game",
  "jonit-dev/vibe-coder-3d",
  "eliassjogreen/pioneer",
  "vincenzo-afk/nightfall",
  "whatgoodarewords/gungame",
  "dustinvii/the-outlands-game",
]);
export function researchIsScaffold(entry: ResearchBrowserEntry) {
  return entry.facets?.scaffold ?? earlyScaffolds.has(repositoryKey(entry));
}

function implementationEvidence(data: ResearchBrowserEntry["data"]) {
  const sources = data.source_evidence ?? [];
  return (
    (sources.length > 0 &&
      /bounded_static_source_reviewed/.test(data.inspection_scope ?? "")) ||
    sources.some(
      ({ path, line_start, line_end }) =>
        path &&
        line_start !== null &&
        line_end !== null &&
        /\.(?:sh|bash|zsh|ps1|py|rb|lua|js|mjs|cjs|jsx|ts|tsx|gd|cs|cpp|c|rs|go|java|kt)$/i.test(
          path,
        ),
    )
  );
}

export function researchReadiness(entry: ResearchBrowserEntry) {
  const data = entry.data;
  const id =
    entry.facets?.stage ??
    (data.review_status === "unavailable"
      ? "unavailable"
      : data.review_status === "metadata-only"
        ? "metadata"
        : implementationEvidence(data)
          ? "static"
          : "documentation");
  return { id, label: researchStageLabels[id] };
}

/** A checked date is not a pinned source. Git/document blobs count as snapshots. */
export function researchSnapshot(entry: ResearchBrowserEntry) {
  const revision = entry.data.revision;
  const sha = typeof revision === "string" ? revision : revision?.sha;
  const pinned =
    /^[a-f0-9]{40}$/i.test(sha || "") ||
    /^[a-f0-9]{40}$/i.test(entry.data.readme_blob_sha || "") ||
    entry.data.source_urls?.some((url) =>
      /\/blob\/[a-f0-9]{40}(?:\/|$)/i.test(url),
    );
  const id =
    entry.facets?.snapshot === "pinned" ||
    (entry.facets?.snapshot === undefined && pinned)
      ? "pinned"
      : "unpinned";
  return { id, label: researchSnapshotLabels[id] };
}

/** Only the initial project-code declaration; later media/dependency claims differ. */
function licenseDeclaration(note: string) {
  return note
    .split(/\.(?:\s|$)/, 1)[0]
    .split(/\s*;\s*/)
    .filter(
      (clause) =>
        !/^(?:(?:separate\s+)?(?:assets|models|media|art|audio|soundtrack)\b|CC0\s+(?:assets|models|media|art|audio)\b)/i.test(
          clause,
        ),
    )
    .join("; ");
}
function positiveLicenseDeclaration(declaration: string) {
  return declaration.replace(
    /\b(?:not|no|without|rather than)\s+(?:licensed?\s+(?:under\s+)?|an?\s+)?(?:MIT|Apache(?:-2\.0)?|[AL]?GPL(?:[- ]?v?[23](?:\.0)?)?|GNU (?:Affero |Lesser )?General Public License(?: v?[23](?:\.0)?)?|MPL(?:-2\.0)?|BSD(?:-[234]-Clause)?|ISC|Zlib|CC0)\b/gi,
    " ",
  );
}
function licenseFamilies(declaration: string): string[] {
  return [
    ["mit", /\bMIT\b/i],
    ["apache", /\bApache(?:[ -](?:License )?2(?:\.0)?)?\b/i],
    ["agpl", /\bAGPL(?:v[23])?\b|\bGNU Affero General Public License\b/i],
    ["lgpl", /\bLGPL(?:v[23])?\b|\bGNU Lesser General Public License\b/i],
    ["gpl", /\bGPL(?:v[23])?\b|\bGNU General Public License\b/i],
    ["mpl", /\bMPL\b|\bMozilla Public License\b/i],
    ["bsd", /\b(?:0BSD|BSD)\b/i],
    ["isc", /\bISC\b/i],
    ["zlib", /\bZlib\b/i],
    ["cc0", /\bCC0\b|Creative Commons Zero/i],
  ].flatMap(([id, pattern]) =>
    (pattern as RegExp).test(declaration) ? [id as string] : [],
  );
}
function licenseEvidence(entry: ResearchBrowserEntry) {
  const note = entry.data.license_note ?? "";
  const projectDeclaration = licenseDeclaration(note);
  // In these records a declaration is explicitly package-only or contradicted by
  // the inspected project license. A later MIT/ISC mention is not a reuse grant.
  if (
    /no (?:project-wide reuse )?license|no project-wide license|license (?:and reuse scope )?(?:remains )?(?:unknown|unestablished)|license evidence: unknown|requested-location license unknown|no reuse license established|current license and reuse scope could not/i.test(
      projectDeclaration,
    ) ||
    /^(?:Project-wide license remains unestablished|Root package\.json declares)/i.test(
      note,
    )
  )
    return { id: "unknown", terms: [] as string[] };
  const declaration = positiveLicenseDeclaration(projectDeclaration);
  const terms = licenseFamilies(declaration);
  const restricted =
    /Redblock Community|All rights reserved|proprietary|Custom|PolyForm|Business Source|CC-BY-NC|\bnon[ -]?commercial\b|research[- ]use only|Modified CC|Omnia Public|additional terms/i.test(
      declaration,
    );
  const id = restricted
    ? "nonstandard"
    : terms.length > 1 || /plus retained upstream licenses/i.test(declaration)
      ? "mixed"
      : terms[0] || "unknown";
  const versionTerms = [
    ...["agpl", "lgpl", "gpl"].flatMap((family) => {
      if (!terms.includes(family)) return [];
      const fullName =
        family === "agpl" ? "Affero " : family === "lgpl" ? "Lesser " : "";
      const pattern = new RegExp(
        `\\b(?:${family}[- ]?|GNU ${fullName}General Public License )v?([23])(?:\\.0)?\\b(-only|-or-later|\\+| or later)?`,
        "gi",
      );
      return [...declaration.matchAll(pattern)].flatMap(
        ([, version, suffix]) => {
          const stem = `${family}-${version}.0`;
          if (!suffix) return [stem];
          return [
            stem,
            `${stem}${suffix.toLowerCase() === "-only" ? "-only" : "-or-later"}`,
          ];
        },
      );
    }),
    ...["apache", "mpl"].flatMap((family) => {
      if (!terms.includes(family)) return [];
      const name =
        family === "apache"
          ? "Apache(?: License)?"
          : "(?:MPL|Mozilla Public License)";
      return [
        ...declaration.matchAll(
          new RegExp(`\\b${name}[- ]v?(\\d+(?:\\.\\d+)?)\\b`, "gi"),
        ),
      ].map(
        ([, version]) =>
          `${family}-${version.includes(".") ? version : version + ".0"}`,
      );
    }),
    ...(terms.includes("bsd") && /\b0BSD\b/i.test(declaration) ? ["0bsd"] : []),
    ...(terms.includes("bsd")
      ? [...declaration.matchAll(/\bBSD[- ]([234])[- ]Clause\b/gi)]
      : []
    ).map((match) => `bsd-${match[1]}-clause`),
  ];
  return { id, terms: [...new Set([...terms, ...versionTerms])] };
}
export function researchLicense(
  entry: ResearchBrowserEntry,
  index?: ResearchSearchIndex,
) {
  if (index?.[entry.id]) return index[entry.id].license;
  const id = entry.facets?.license ?? licenseEvidence(entry).id;
  return { id, label: researchLicenseLabels[id] };
}

export interface ResearchBrowserOption {
  id: string;
  label: string;
  count: number;
}
export interface ResearchBrowserOptions {
  topics: ResearchBrowserOption[];
  statuses: ResearchBrowserOption[];
  stages: ResearchBrowserOption[];
  snapshots: ResearchBrowserOption[];
  licenses: ResearchBrowserOption[];
  sorts: { id: string; label: string }[];
}
export interface ResearchBrowserFilters {
  query: string;
  topic: string;
  status: string;
  stage: string;
  snapshot: string;
  license: string;
  sort: "ledger" | "title" | "checked";
}
const allResearchFilters: ResearchBrowserFilters = {
  query: "",
  topic: "all",
  status: "all",
  stage: "all",
  snapshot: "all",
  license: "all",
  sort: "ledger",
};
const facetKeys = ["topic", "status", "stage", "snapshot", "license"] as const;
type ResearchFacetKey = (typeof facetKeys)[number];

function facetValue(entry: ResearchBrowserEntry, search?: ResearchSearchIndex) {
  return {
    topic: researchTopicFor(entry),
    status: entry.data.disposition,
    stage: researchReadiness(entry).id,
    snapshot: researchSnapshot(entry).id,
    license: researchLicense(entry, search).id,
  };
}

function matchesFacet(
  key: ResearchFacetKey,
  value: string,
  filter: string,
  entry: ResearchBrowserEntry,
) {
  if (key === "stage" && filter === "scaffold")
    return researchIsScaffold(entry);
  return filter === "all" || filter === value;
}

export function researchBrowserOptions(
  entries: readonly ResearchBrowserEntry[],
): ResearchBrowserOptions {
  return researchFacetOptions(entries, allResearchFilters);
}

/** Each facet's counts reflect the query and every other selected facet. */
export function researchFacetOptions(
  entries: readonly ResearchBrowserEntry[],
  filters: ResearchBrowserFilters,
  search?: ResearchSearchIndex,
): ResearchBrowserOptions & { totals: Record<ResearchFacetKey, number> } {
  const counts = {
    topic: new Map<string, number>(),
    status: new Map<string, number>(),
    stage: new Map<string, number>(),
    snapshot: new Map<string, number>(),
    license: new Map<string, number>(),
  };
  const totals = { topic: 0, status: 0, stage: 0, snapshot: 0, license: 0 };
  const matchesQuery = researchQueryMatcher(filters.query, search);
  for (const entry of entries) {
    const values = facetValue(entry, search);
    const misses = facetKeys.filter(
      (key) => !matchesFacet(key, values[key], filters[key], entry),
    );
    const queryMatch = matchesQuery(entry);
    for (const key of facetKeys) {
      const value = values[key];
      const count = counts[key].get(value) ?? 0;
      const matchesOthers =
        queryMatch &&
        (misses.length === 0 || (misses.length === 1 && misses[0] === key));
      counts[key].set(value, count + Number(matchesOthers));
      if (matchesOthers) totals[key] += 1;
    }
  }
  const options = (key: ResearchFacetKey, labels: Record<string, string>) =>
    Object.entries(labels)
      .filter(([id]) => counts[key].has(id))
      .map(([id, label]) => ({
        id,
        label,
        count: counts[key].get(id)!,
      }));
  return {
    topics: options(
      "topic",
      Object.fromEntries(researchTopics.map(({ id, label }) => [id, label])),
    ),
    statuses: options("status", researchDispositionLabels),
    stages: options("stage", researchStageLabels),
    snapshots: options("snapshot", researchSnapshotLabels),
    licenses: options("license", researchLicenseLabels),
    sorts: [
      { id: "ledger", label: "Ledger order" },
      { id: "title", label: "Repository title" },
      { id: "checked", label: "Recently checked" },
    ],
    totals,
  };
}
export function normalizeResearchFilters(
  params: URLSearchParams,
  options: ResearchBrowserOptions,
): ResearchBrowserFilters {
  const supported = (value: string | null, list: ResearchBrowserOption[]) =>
    list.some(({ id }) => value === id) ? value! : "all";
  const sort = params.get("sort");
  return {
    query: params.get("q")?.trim() || "",
    topic: supported(params.get("topic"), options.topics),
    status: supported(params.get("status"), options.statuses),
    stage:
      params.get("stage") === "scaffold"
        ? "scaffold"
        : supported(params.get("stage"), options.stages),
    snapshot: supported(params.get("snapshot"), options.snapshots),
    license: supported(params.get("license"), options.licenses),
    sort: sort === "title" || sort === "checked" ? sort : "ledger",
  };
}

/** JSON-safe because the loader sends it to the client. No labels/URLs/SHAs. */
export type ResearchSearchIndex = Record<
  string,
  {
    text: string;
    licenseTerms: string[];
    license: { id: string; label: string };
  }
>;

const topicAliases: Record<ResearchTopic, string> = {
  games: "Games & game projects 游戏与游戏项目 游戏项目",
  shooters: "Shooters & FPS 射击与第一人称项目 射击项目",
  engines: "Engines & frameworks 引擎与框架",
  agents: "Game AI & agents AI 智能体与开发工作流 游戏智能体",
  tools: "Authoring & inspection tools 创作与检查工具 创作工具与起步模板",
  research: "Research & benchmarks 研究与基准",
  references: "Discovery lists & references 发现清单与参考资料 目录 索引",
  unclassified: "Unclassified records 待分类记录",
};
const facetAliases: Record<string, string> = {
  "new-research": "新增研究 新研究记录",
  qualified: "附使用条件 附条件",
  existing: "已收录 已有条目",
  unavailable: "不可访问 证据不可用",
  documentation: "文档已审阅 文档审阅",
  static: "实现已静态检查 静态实现检查",
  scaffold: "早期脚手架",
  metadata: "仅元数据",
  pinned: "证据已固定 固定证据",
  unpinned: "证据未固定 未固定证据",
  mixed: "多种代码许可",
  nonstandard: "受限或自定义条款",
  unknown: "许可未知 未知许可",
};
function discoveryText(entry: ResearchBrowserEntry) {
  const data = entry.data;
  // Search the project description. Caveats and attribution notes can contain
  // terms for claims that the audit explicitly found unsubstantiated.
  return [
    entry.title,
    entry.description,
    data.requested_repo,
    data.canonical_repo,
    data.summary,
  ]
    .filter(Boolean)
    .join(" ")
    .replace(/https?:\/\/\S+/gi, " ")
    .replace(/\b[a-f0-9]{40}\b/gi, " ");
}
function facetText(entry: ResearchBrowserEntry) {
  const topic = researchTopicFor(entry);
  const idsAndLabels = [
    [topic, researchTopics.find(({ id }) => id === topic)!.label],
    [entry.data.disposition, researchDispositionLabels[entry.data.disposition]],
    Object.values(researchReadiness(entry)),
    Object.values(researchSnapshot(entry)),
    Object.values(researchLicense(entry)),
    ...(researchIsScaffold(entry) ? [["scaffold", "Early scaffold"]] : []),
  ];
  return [
    topicAliases[topic],
    ...idsAndLabels.flatMap(([id, label]) => [
      id,
      label,
      label ? translate("zh", label) : "",
      facetAliases[id],
    ]),
  ]
    .filter(Boolean)
    .join(" ");
}
export function buildResearchSearchText(
  english: readonly ResearchEntry[],
  chinese: readonly ResearchEntry[],
): ResearchSearchIndex {
  const translations = new Map(chinese.map((entry) => [entry.id, entry]));
  return Object.fromEntries(
    english.map((entry) => [
      entry.id,
      {
        text: [
          discoveryText(entry),
          translations.has(entry.id)
            ? discoveryText(translations.get(entry.id)!)
            : "",
          facetText(entry),
        ]
          .join(" ")
          .toLocaleLowerCase(),
        licenseTerms: licenseEvidence(entry).terms,
        license: researchLicense(entry),
      },
    ]),
  );
}

function licenseQueryTerm(token: string) {
  const version =
    /^(agpl|lgpl|gpl)-?v?([23])(?:\.0)?(-only|-or-later|\+)?$/.exec(token);
  if (version)
    return `${version[1]}-${version[2]}.0${version[3] === "+" ? "-or-later" : (version[3] ?? "")}`;
  const numbered = /^(apache|mpl)-?v?(\d+(?:\.\d+)?)$/.exec(token);
  if (numbered)
    return `${numbered[1]}-${numbered[2].includes(".") ? numbered[2] : numbered[2] + ".0"}`;
  if (/^(?:0bsd|bsd-[234]-clause)$/.test(token)) return token;
  return /^(mit|apache|agpl|lgpl|gpl|mpl|bsd|isc|zlib|cc0)(?:-?license)?$/.exec(
    token,
  )?.[1];
}
function repositoryLookUp(query: string) {
  if (/^[\w-]+\/[\w.-]+\/?$/i.test(query))
    return githubRepositoryIdentity(`https://github.com/${query}`);
  if (
    /^(?:https?:\/\/)?(?:www\.)?github\.com\//i.test(query) &&
    !/\s/.test(query)
  )
    return githubRepositoryIdentity(
      /^https?:\/\//i.test(query) ? query : `https://${query}`,
      true,
    );
}

function researchQueryMatcher(
  query: string,
  index?: ResearchSearchIndex,
): (entry: ResearchBrowserEntry) => boolean {
  if (!query) return () => true;
  const repo = repositoryLookUp(query);
  if (repo) {
    return (entry) =>
      [entry.data.requested_repo, entry.data.canonical_repo].some(
        (identity) => identity?.toLowerCase() === repo,
      );
  }
  const terms = query
    .toLocaleLowerCase()
    .replace(/\bgnu affero general public licen[cs]e\b/g, "agpl")
    .replace(/\bgnu lesser general public licen[cs]e\b/g, "lgpl")
    .replace(/\bgnu general public licen[cs]e\b/g, "gpl")
    .replace(/\bmozilla public licen[cs]e\b/g, "mpl")
    .replace(/\b(agpl|lgpl|gpl|apache|mpl)(?: licen[cs]e)?\s+(?=v?\d)/g, "$1-")
    .replace(/\bbsd\s+([234])(?:[- ]clause)\b/g, "bsd-$1-clause")
    .split(/[\s,;，、；]+/)
    .map((token) => token.replace(/^[("'\[{]+|[)"'\]}:.!?。！？]+$/g, ""))
    .filter(Boolean)
    .map((token) => ({ token, license: licenseQueryTerm(token) }));
  const hasLicense = terms.some(({ license }) => license);
  return (entry) => {
    const item = index?.[entry.id] ?? {
      text: `${discoveryText(entry)} ${facetText(entry)}`.toLocaleLowerCase(),
      licenseTerms: licenseEvidence(entry).terms,
      license: researchLicense(entry),
    };
    return terms.every(({ token, license }) => {
      if (license) return item.licenseTerms.includes(license);
      if (hasLicense && /^(?:licen[cs]e|许可证|许可)$/.test(token)) return true;
      if (token === "ai") return /\bai\b/.test(item.text);
      return item.text.includes(token);
    });
  };
}

export function selectResearchEntries<Entry extends ResearchBrowserEntry>(
  entries: readonly Entry[],
  filters: ResearchBrowserFilters,
  index?: ResearchSearchIndex,
): Entry[] {
  const matchesQuery = researchQueryMatcher(filters.query, index);
  return entries
    .filter((entry) => {
      const values = facetValue(entry, index);
      return (
        facetKeys.every((key) =>
          matchesFacet(key, values[key], filters[key], entry),
        ) && matchesQuery(entry)
      );
    })
    .sort((a, b) => {
      if (filters.sort === "ledger") return 0;
      const titleOrder = a.data.requested_repo
        .toLowerCase()
        .localeCompare(b.data.requested_repo.toLowerCase(), "en");
      return filters.sort === "checked"
        ? b.data.checked_at.localeCompare(a.data.checked_at) || titleOrder
        : titleOrder;
    });
}
