import {
  gameEngineOptions as engineOptions,
  gameEngineQuery,
  includesSearchWord,
  normalizeSearch,
  parseSearchQuery,
  searchTitleScore,
} from "../../content/matching";
import { agentLabels } from "../../src/data/agentGameTypes";
import { collectionPage } from "./collection-query";
import { gameStats, type GameStats } from "./collection-stats";
import type { CommunityWork } from "./community";
import type {
  CatalogGame,
  GameCatalog,
  GameSearch,
} from "./game-catalog.server";

// Keep the curated first row stable when submissions arrive.
const openingGames = [
  "long-wind-claude",
  "jam-secret-sugar",
  "turbo-kart-rally-claude",
  "gothicvania-codex",
  "michi-neko-ai",
  "flux-codex-runner",
  "nova-lancer-claude",
  "jam-scales-of-the-golden-dragon",
];

export const accessOptions = {
  all: "All access types",
  playable: "Play in browser",
  download: "Downloadable build",
  source: "Source only",
  reference: "Project reference",
} as const;

export { engineOptions };

export const filterKeys = [
  "q",
  "track",
  "client",
  "access",
  "engine",
  "media",
] as const;

export function gameFilters(params: URLSearchParams) {
  const option = <T extends object>(
    key: string,
    choices: T,
  ): (keyof T & string) | "all" => {
    const value = params.get(key) || "";
    return Object.hasOwn(choices, value) ? (value as keyof T & string) : "all";
  };
  const track = params.get("track");
  return {
    query: params.get("q") || "",
    track: track === "2d" || track === "3d" ? track : "all",
    client: option("client", agentLabels),
    access: option("access", accessOptions),
    engine: option("engine", engineOptions),
    withImages: params.get("media") === "screenshots",
  };
}

type VisibleGame = CatalogGame | { type: "submitted"; work: CommunityWork };
const pageSize = 60;
const groupOrder = { research: 0, imported: 1, submitted: 2, native: 3 };

function submissions(works: CommunityWork[]) {
  return works.map((work) => ({ type: "submitted" as const, work }));
}

function ranked(item: VisibleGame, featured: boolean) {
  const opening =
    featured && item.type === "native"
      ? openingGames.indexOf(item.entry.id)
      : -1;
  const cover =
    item.type === "submitted"
      ? Boolean(item.work.screenshots[0])
      : Boolean(item.media);
  const rank =
    opening < 0 ? openingGames.length + groupOrder[item.type] : opening;
  return { item, cover, rank, relevance: 0 };
}

// Stable ties preserve source order. Both partial and full catalogs use
// this same ordering so a community submission cannot repeat on page two.
function orderedPage(
  rows: ReturnType<typeof ranked>[],
  stats: GameStats,
  page: string | null,
) {
  rows.sort(
    (a, b) =>
      b.relevance - a.relevance ||
      Number(b.cover) - Number(a.cover) ||
      a.rank - b.rank,
  );
  const pagination = collectionPage(page, stats.total, pageSize);
  const items = rows
    .slice(pagination.start - 1, pagination.end)
    .map(({ item }) => item);
  return { items, stats, pagination };
}

// Submissions can push items off the initial page, but cannot promote an
// unseen static item onto it. No catalog request is needed just to merge them.
export function withCommunityGames(
  initial: ReturnType<typeof orderedPage>,
  works: CommunityWork[],
) {
  if (!works.length) return initial;
  const rows = [...initial.items, ...submissions(works)].map((item) =>
    ranked(item, true),
  );
  const stats = gameStats(
    works.map((work) => [work.track, work.accessKind]),
    initial.stats,
  );
  return orderedPage(rows, stats, null);
}

function attributes(item: VisibleGame) {
  switch (item.type) {
    case "submitted": {
      const { track, accessKind, engine } = item.work;
      return {
        track,
        kind: accessKind,
        engine,
      };
    }
    case "native": {
      const { track, engine, demo } = item.entry;
      return {
        track,
        kind: item.gameLink?.kind || demo.kind,
        engine,
      };
    }
    case "imported":
      return {
        track: "3d",
        kind: item.gameLink?.kind || "source",
        engine: "Three.js",
      };
    case "research": {
      const { track, kind, engine } = item.entry.data.game_access;
      return { track, kind, engine };
    }
  }
}

// Short abbreviations such as AI and Go must stand alone. Longer Latin
// words may be typed partially, but must start at a word boundary.
function gameSearchScore(
  query: ReturnType<typeof parseSearchQuery>,
  text: string,
  titles: string[],
  engine: string,
) {
  const matches = (value: string) =>
    query.tokens.every((token) =>
      includesSearchWord(value, token, token.length >= 3),
    );
  let best = 0;
  for (const title of titles) {
    const score = searchTitleScore(title, query);
    if (score >= 60 || matches(normalizeSearch(title)))
      best = Math.max(best, score);
  }
  if (best) return best;
  if (matches(normalizeSearch(engine))) return 45;
  return matches(text) ? 10 : 0;
}

export function gamePage(
  catalog: GameCatalog,
  params: URLSearchParams,
  works: CommunityWork[] = [],
  index?: GameSearch,
) {
  const { query, track, client, access, engine, withImages } =
    gameFilters(params);
  const search = parseSearchQuery(query);
  const engineQuery = gameEngineQuery(search.phrase);
  const trackQuery =
    search.phrase === "2d" || search.phrase === "3d"
      ? search.phrase
      : undefined;
  const list = [...catalog.entries, ...submissions(works)];
  const facets: [string, string][] = [];
  const matched = [];
  for (const item of list) {
    const info = attributes(item);
    const row = ranked(item, search.empty);
    if (
      (access !== "all" && info.kind !== access) ||
      (track !== "all" && info.track !== track) ||
      (trackQuery && info.track !== trackQuery) ||
      (withImages && !row.cover) ||
      (engine !== "all" && !engineOptions[engine].pattern.test(info.engine)) ||
      (engineQuery && !engineQuery.pattern.test(info.engine)) ||
      (client !== "all" &&
        (item.type !== "native" ||
          !catalog.agents[item.entry.id]?.includes(client)))
    )
      continue;
    if (!search.empty) {
      if (!search.tokens.length) continue;
      if (item.type === "submitted") {
        const { title, description, engine, author } = item.work;
        row.relevance = gameSearchScore(
          search,
          normalizeSearch([title, description, engine, author].join(" ")),
          [title],
          engine,
        );
      } else {
        const { key } = item.entry;
        if (!index?.search[key]) continue;
        row.relevance = gameSearchScore(
          search,
          index.search[key],
          index.titles[key],
          info.engine,
        );
      }
      if (!row.relevance && !engineQuery) continue;
    }
    matched.push(row);
    facets.push([info.track, info.kind]);
  }
  return orderedPage(matched, gameStats(facets), params.get("page"));
}
