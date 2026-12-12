import type { ContentEntry } from "./models";
import {
  agentResourceKinds,
  agentResourcePurposes,
} from "../src/data/agentGameTypes";
import {
  agentClientIds,
  agentClientLabels,
  agentConnections,
} from "./agent-presentation";
import { parseDirectorySearchQuery } from "./directory-search";
import { skillTopics } from "./game-skill-topics";
import {
  includesSearchWord,
  normalizeSearch,
  searchTitleScore,
} from "./matching";
import { translate } from "./locale";

type AgentEntry = ContentEntry<"agent">;
const creationToolKinds = new Set<AgentEntry["data"]["kind"]>([
  "skill",
  "bridge",
  "framework",
  "workflow",
  "client",
  "asset-tool",
  "development-playtesting",
]);
const creationReferences = new Set([
  "aider-pong-game-editing-transcript",
  "agent-game-ci-evidence-workflow",
]);

export function agentToolkitEntries(
  entries: readonly AgentEntry[],
): AgentEntry[] {
  return entries.flatMap((entry) => {
    const { data } = entry;
    // General coding clients join the creation workflow in this directory.
    // Their canonical records retain the source's general-purpose classification.
    if (data.purpose === "general" && data.kind === "client")
      return [{ ...entry, data: { ...data, purpose: "create" as const } }];
    const listed =
      data.purpose === "create"
        ? creationToolKinds.has(data.kind) && !creationReferences.has(data.id)
        : data.purpose === "play" &&
          (data.kind === "gameplay-agent" || data.kind === "gameplay-tool");
    return listed ? [entry] : [];
  });
}

export interface AgentBrowserOption {
  id: string;
  label: string;
  count: number;
}
export type AgentEngineMap = Readonly<Record<string, readonly string[]>>;
export interface AgentBrowserOptions {
  clients: AgentBrowserOption[];
  kinds: AgentBrowserOption[];
  purposes: AgentBrowserOption[];
  engines: AgentBrowserOption[];
  entryEngines: Record<string, string[]>;
}
export interface AgentBrowserFilters {
  query: string;
  client: string;
  kind: string;
  purpose: string;
  engine: string;
  includeGeneral: boolean;
}

const engineFamilies = [
  { id: "godot", label: "Godot", pattern: /\bgodot\b/i },
  { id: "unity", label: "Unity", pattern: /\bunity\b(?!\s+spark)/i },
  { id: "unity-spark", label: "Unity Spark", pattern: /\bunity spark\b/i },
  { id: "unreal", label: "Unreal", pattern: /\b(?:unreal|ue[4-9])\b/i },
  { id: "roblox", label: "Roblox", pattern: /\broblox\b/i },
  { id: "roblox-build", label: "Roblox Build", pattern: /\broblox build\b/i },
  { id: "minecraft", label: "Minecraft", pattern: /\bminecraft\b/i },
  {
    id: "starcraft",
    label: "StarCraft II",
    pattern: /\bstarcraft\s+(?:ii|2)\b/i,
  },
  { id: "brood-war", label: "StarCraft: Brood War", pattern: /\bbrood war\b/i },
  { id: "dota2", label: "Dota 2", pattern: /\bdota 2\b/i },
  { id: "factorio", label: "Factorio", pattern: /\bfactorio\b/i },
  { id: "screeps", label: "Screeps: World", pattern: /\bscreeps\b/i },
  {
    id: "pokemon-showdown",
    label: "Pokémon Showdown",
    pattern: /\bpok[eé]mon showdown\b/i,
  },
  { id: "pokemon-red", label: "Pokémon Red", pattern: /\bpok[eé]mon red\b/i },
  {
    id: "super-mario-bros",
    label: "Super Mario Bros.",
    pattern: /\bsuper mario bros\b/i,
  },
  { id: "doom", label: "Doom", pattern: /\b(?:doom|vizdoom)\b/i },
  {
    id: "counter-strike",
    label: "Counter-Strike 1.6 / Condition Zero",
    pattern: /\bcounter-strike (?:1\.6|condition zero)\b/i,
  },
  {
    id: "rocket-league",
    label: "Rocket League",
    pattern: /\brocket league\b/i,
  },
  {
    id: "kerbal-space-program",
    label: "Kerbal Space Program",
    pattern: /\bkerbal space program\b/i,
  },
  { id: "nethack", label: "NetHack", pattern: /\bnethack\b/i },
  { id: "tetris", label: "Tetris", pattern: /\btetris\b/i },
  { id: "openttd", label: "OpenTTD", pattern: /\bopenttd\b/i },
  { id: "wesnoth", label: "The Battle for Wesnoth", pattern: /\bwesnoth\b/i },
  { id: "supertuxkart", label: "SuperTuxKart", pattern: /\bsupertuxkart\b/i },
  {
    id: "slay-the-spire",
    label: "Slay the Spire",
    pattern: /\bslay the spire\b/i,
  },
  { id: "celeste", label: "Celeste", pattern: /\bceleste\b/i },
  { id: "2048", label: "2048", pattern: /\b2048\b/i },
  {
    id: "dwarf-fortress",
    label: "Dwarf Fortress Classic",
    pattern: /\bdwarf fortress\b/i,
  },
  {
    id: "retro",
    label: "Retro games",
    pattern: /\b(?:stable[- ]retro|retro (?:games|console)|pyboy|bizhawk)\b/i,
  },
  { id: "game-boy", label: "Game Boy", pattern: /\bgame boy\b/i },
  { id: "openra", label: "OpenRA / Red Alert", pattern: /\bopenra\b/i },
  { id: "reversi", label: "Reversi / Othello", pattern: /\breversi\b/i },
  { id: "robocode", label: "Robocode Tank Royale", pattern: /\brobocode\b/i },
  { id: "battlecode", label: "Battlecode", pattern: /\bbattlecode\b/i },
  {
    id: "board",
    label: "Board & card games",
    pattern: /\b(?:(?:board|card) games|chess|go text protocol|reversi)\b/i,
  },
  { id: "phaser", label: "Phaser", pattern: /\bphaser\b/i },
  { id: "playcanvas", label: "PlayCanvas", pattern: /\bplaycanvas\b/i },
  { id: "babylonjs", label: "Babylon.js", pattern: /\bbabylon\.?js\b/i },
  { id: "threejs", label: "Three.js", pattern: /\bthree\.?js\b/i },
  { id: "openspiel", label: "OpenSpiel", pattern: /\bopenspiel\b/i },
  {
    id: "google-playground",
    label: "Google Playground",
    pattern: /\bgoogle playground\b/i,
  },
  { id: "astrocade", label: "Astrocade", pattern: /\bastrocade\b/i },
  { id: "summer", label: "Summer Engine", pattern: /\bsummer engine\b/i },
  {
    id: "web",
    label: "Web / browser",
    pattern: /\b(?:web|browser|webassembly|wasm|html5?|canvas|webgl)\b/i,
  },
  { id: "gdevelop", label: "GDevelop", pattern: /\bgdevelop\b/i },
  { id: "construct", label: "Construct 3", pattern: /\bconstruct 3\b/i },
  { id: "bevy", label: "Bevy", pattern: /\bbevy\b/i },
  { id: "rpg-maker", label: "RPG Maker MZ", pattern: /\brpg maker mz\b/i },
  { id: "renpy", label: "Ren'Py", pattern: /\bren['’]?py\b/i },
  { id: "estella", label: "Estella", pattern: /\bestella\b/i },
  { id: "gb-studio", label: "GB Studio", pattern: /\bgb studio\b/i },
  { id: "cryengine", label: "CRYENGINE", pattern: /\bcryengine\b/i },
  { id: "defold", label: "Defold", pattern: /\bdefold\b/i },
  { id: "gamemaker", label: "GameMaker", pattern: /\bgamemaker\b/i },
  { id: "cocos", label: "Cocos", pattern: /\bcocos\b/i },
  { id: "pixijs", label: "PixiJS", pattern: /\bpixi(?:\.?js)?\b/i },
  { id: "blender", label: "Blender", pattern: /\bblender\b/i },
  { id: "comfyui", label: "ComfyUI", pattern: /\bcomfyui\b/i },
  { id: "meshy", label: "Meshy", pattern: /\bmeshy\b/i },
  { id: "scenario", label: "Scenario", pattern: /^scenario\b/i },
  {
    id: "retro-diffusion",
    label: "Retro Diffusion",
    pattern: /\bretro diffusion\b/i,
  },
  { id: "tripo-studio", label: "Tripo Studio", pattern: /\btripo studio\b/i },
  { id: "tripo", label: "Tripo", pattern: /\btripo\b(?!\s+studio)/i },
  { id: "sloyd", label: "Sloyd", pattern: /^sloyd\b/i },
  {
    id: "elevenlabs",
    label: "ElevenLabs",
    pattern: /\beleven(?:creative|labs)\b/i,
  },
] as const;
const engineLabels = [
  ...engineFamilies,
  { id: "neutral", label: "Engine-neutral / agnostic" },
  { id: "other", label: "Other engine / service" },
];

/** Describes explicitly named scope, never inferred cross-engine compatibility. */
export function agentEngineFamilies(engine: string): string[] {
  if (/\bengine[-\s]+(?:neutral|agnostic|independent)\b/i.test(engine))
    return ["neutral"];
  const named = engineFamilies
    .filter(({ pattern }) => pattern.test(engine))
    .map(({ id }) => id);
  return named.length ? named : ["other"];
}

/** Pass canonical English entries so translated scope text cannot change grouping. */
export function agentBrowserOptions(
  entries: readonly AgentEntry[],
): AgentBrowserOptions {
  const entryEngines = Object.fromEntries(
    entries.map((entry) => [entry.id, agentEngineFamilies(entry.data.engine)]),
  );
  const clients = Object.entries(agentClientLabels)
    .filter(([id]) => id !== "agent-neutral")
    .map(([id, label]) => ({
      id,
      label,
      count: entries.filter((entry) => agentClientIds(entry.data).includes(id))
        .length,
    }))
    .filter(({ count }) => count > 0);
  const kinds = Object.entries(agentResourceKinds)
    .map(([id, label]) => ({
      id,
      label,
      count: entries.filter((entry) => entry.data.kind === id).length,
    }))
    .filter(({ count }) => count > 0);
  const purposes = Object.entries(agentResourcePurposes)
    .map(([id, label]) => ({
      id,
      label,
      count: entries.filter((entry) => entry.data.purpose === id).length,
    }))
    .filter(({ count }) => count > 0);
  const engines = engineLabels
    .map(({ id, label }) => ({
      id,
      label,
      count: entries.filter((entry) => entryEngines[entry.id].includes(id))
        .length,
    }))
    .filter(({ count }) => count > 0);
  return { clients, kinds, purposes, engines, entryEngines };
}

const supported = (
  value: string | null,
  options: readonly AgentBrowserOption[],
) => (options.some(({ id }) => id === value) ? value! : "all");

export function normalizeAgentFilters(
  params: URLSearchParams,
  options: AgentBrowserOptions,
): AgentBrowserFilters {
  const value = params.get("client");
  const client =
    value === "agent-neutral" ? value : supported(value, options.clients);
  return {
    query: params.get("q")?.trim() || "",
    client,
    kind: supported(params.get("kind"), options.kinds),
    purpose: supported(params.get("purpose"), options.purposes),
    engine: supported(params.get("engine"), options.engines),
    includeGeneral:
      client !== "all" &&
      client !== "agent-neutral" &&
      params.get("includeGeneral") === "1",
  };
}

export const agentFilterKeys = [
  "q",
  "client",
  "kind",
  "purpose",
  "engine",
  "includeGeneral",
] as const;

/** Compose against the current URL, including edits made before a loader settles. */
export function updateAgentQuery(
  previous: URLSearchParams,
  changes: Partial<Record<(typeof agentFilterKeys)[number], string | null>>,
  options: AgentBrowserOptions,
) {
  const next = new URLSearchParams(previous);
  const normalized = normalizeAgentFilters(next, options);
  for (const key of ["client", "kind", "purpose", "engine"] as const)
    if (next.has(key) && next.get(key) !== normalized[key]) next.delete(key);
  for (const [key, value] of Object.entries(changes)) {
    if (!value || (key !== "q" && value === "all")) next.delete(key);
    else next.set(key, value);
  }
  if (
    Object.hasOwn(changes, "client") &&
    (!changes.client ||
      changes.client === "all" ||
      changes.client === "agent-neutral")
  )
    next.delete("includeGeneral");
  return next;
}

export function selectAgentEntries(
  entries: readonly AgentEntry[],
  filters: AgentBrowserFilters,
  searchText?: Readonly<Record<string, string>>,
  entryEngines?: AgentEngineMap,
): AgentEntry[] {
  const query = parseAgentSearchQuery(filters.query);
  const matched = entries.filter((entry) => {
    const agents = agentClientIds(entry.data);
    return (
      (filters.kind === "all" || entry.data.kind === filters.kind) &&
      (filters.purpose === "all" || entry.data.purpose === filters.purpose) &&
      (filters.client === "all" ||
        (entry.data.purpose !== "play" &&
          (agents.includes(filters.client) ||
            (filters.includeGeneral && agents.includes("agent-neutral"))))) &&
      (filters.engine === "all" ||
        (
          entryEngines?.[entry.id] || agentEngineFamilies(entry.data.engine)
        ).includes(filters.engine)) &&
      (query.empty ||
        matchesAgentSearch(
          searchText?.[entry.id] ?? agentSearchTextFor(entry),
          query,
        ))
    );
  });
  if (query.empty) return matched;
  return matched
    .map((entry) => {
      const [titles] = (searchText?.[entry.id] ?? entry.title).split("\n", 1);
      const names = titles.split("\t");
      return {
        entry,
        name: names[0],
        score: Math.max(
          ...names.map((name) =>
            searchTitleScore(normalizeAgentSearch(name), query),
          ),
        ),
      };
    })
    .sort(
      (first, second) =>
        second.score - first.score ||
        agentTitleCollator.compare(first.name, second.name) ||
        agentTitleCollator.compare(first.entry.id, second.entry.id),
    )
    .map(({ entry }) => entry);
}

/** Group the selected entries, which are already ordered by title relevance. */
export function groupAgentEntries(
  entries: readonly AgentEntry[],
  kinds: readonly AgentBrowserOption[],
  search: string,
) {
  const groups = kinds
    .map((kind) => ({
      ...kind,
      entries: entries.filter((entry) => entry.data.kind === kind.id),
    }))
    .filter((group) => group.entries.length > 0);
  return search.trim()
    ? groups.sort(
        (a, b) => entries.indexOf(a.entries[0]) - entries.indexOf(b.entries[0]),
      )
    : groups;
}

const agentTitleCollator = new Intl.Collator("en");
const shortLatinWord = /^\p{Script=Latin}{1,2}$/u;

function normalizeAgentSearch(value: string) {
  return normalizeSearch(value)
    .normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC");
}

function parseAgentSearchQuery(value: string) {
  return parseDirectorySearchQuery(
    normalizeAgentSearch(value)
      .replace(/我的世界|[麦麥][块塊]/gu, " minecraft ")
      .replace(/[罗羅]布[乐樂]思/gu, " roblox ")
      .replace(/(?:精[灵靈])?[宝寶]可[梦夢]/gu, " pokemon ")
      .replace(
        /(?:星际争霸|星際爭霸|星海爭霸)\s*(?:2|ii|二)/gu,
        " starcraft ii ",
      )
      .replace(/星际争霸|星際爭霸|星海爭霸/gu, " starcraft ")
      .replace(/火箭[联聯]盟/gu, " rocket league ")
      .replace(/异星工厂|異星工廠/gu, " factorio ")
      .replace(/毁灭战士|毀滅戰士/gu, " doom ")
      .replace(/蔚[蓝藍]/gu, " celeste ")
      .replace(/黑白棋|奧賽羅棋|奥赛罗棋/gu, " reversi ")
      .replace(/红色警戒|紅色警戒/gu, " red alert ")
      .replace(/\brenpy\b/gu, " ren'py ")
      .replace(/\bthree\s*\.?\s*js\b/gu, " three.js ")
      .replace(/\bopen spiel\b/gu, " openspiel ")
      .replace(/俄罗斯方块|俄羅斯方塊/gu, " tetris ")
      .replace(/杀戮尖塔|殺戮尖塔/gu, " slay the spire ")
      .replace(/矮人要塞/gu, " dwarf fortress ")
      .replace(/韦诺之战|韋諾之戰/gu, " wesnoth ")
      .replace(/[虚虛]幻\s*引擎/gu, " unreal engine ")
      .replace(/[虚虛]幻/gu, " unreal "),
  );
}

function matchesAgentSearch(
  text: string,
  query: ReturnType<typeof parseDirectorySearchQuery>,
) {
  return (
    query.tokens.length > 0 &&
    query.tokens.every((word) =>
      includesSearchWord(text, word, !shortLatinWord.test(word)),
    )
  );
}

function agentSearchTextFor(entry: AgentEntry, translated?: AgentEntry) {
  const { kind, purpose } = entry.data;
  const clients = agentClientIds(entry.data);
  const labels = [
    agentResourceKinds[kind],
    agentResourcePurposes[purpose],
    ...(kind === "skill"
      ? skillTopics
          .filter(({ ids }) => ids.includes(entry.id))
          .map(({ label }) => label)
      : []),
    ...(kind === "client" && purpose === "general"
      ? [agentResourcePurposes.create]
      : []),
    ...clients.map((id) => agentClientLabels[id]),
  ];
  const connection = agentConnections[entry.id];
  const selectionFacts = connection
    ? [connection.deployment, connection.connection, connection.prerequisites]
    : [];
  const facts = (item: AgentEntry) => {
    const { summary, engine, codeScope, limitations, publisher } = item.data;
    return [summary, engine, codeScope, limitations, publisher];
  };
  const titles = [entry.title, translated?.title].filter(Boolean).join("\t");
  const fields = [
    ...facts(entry),
    ...(translated ? facts(translated) : []),
    kind,
    purpose,
    ...(kind === "skill" && entry.data.codeUrl.endsWith("/SKILL.md")
      ? entry.data.codeUrl.split("/").slice(-2)
      : []),
    ...clients,
    ...labels.flatMap((label) => [label, translate("zh", label)]),
    ...selectionFacts.flatMap((label) => [label, translate("zh", label)]),
  ].map((field) => field.replace(/https?:\/\/\S+/gi, "").trim());
  return normalizeAgentSearch(
    [titles, ...new Set(fields.filter(Boolean))].join("\n"),
  );
}

/** Store both titles on the first line for a shared bilingual relevance order. */
export function buildAgentSearchText(
  english: readonly AgentEntry[],
  chinese: readonly AgentEntry[],
): Record<string, string> {
  const alternate = new Map(chinese.map((entry) => [entry.id, entry]));
  return Object.fromEntries(
    english.map((entry) => [
      entry.id,
      agentSearchTextFor(entry, alternate.get(entry.id)),
    ]),
  );
}
