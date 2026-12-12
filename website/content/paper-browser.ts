import type { ContentEntry } from "./models";
import {
  includesSearchWord,
  normalizeSearch,
  parseSearchQuery,
  searchTitleScore,
} from "./matching";
import { translate } from "./locale";
import { paperConferencePublication } from "../app/lib/paper-publication";
import { paperArxivIdentifier, type PaperLinkSources } from "./paper-links";

export { paperLinksFor } from "./paper-links";

type PaperData = ContentEntry<"paper">["data"];
type PaperRole = PaperData["primaryRole"];
type PaperType = PaperData["referenceType"];
export type PaperBrowserEntry = Pick<
  ContentEntry<"paper">,
  | "key"
  | "id"
  | "url"
  | "title"
  | "originalTitle"
  | "description"
  | "descriptionLanguage"
> & {
  data: PaperLinkSources &
    Pick<
      PaperData,
      | "authors"
      | "publication"
      | "year"
      | "referenceType"
      | "doi"
      | "primaryRole"
      | "roles"
      | "topics"
    > & { access: Pick<PaperData["access"], "codeStatus"> };
};

export const paperAreaLabels: Record<PaperRole, string> = {
  play: "Play & agents",
  model: "Player & world models",
  design: "Game design",
  build: "Development & tools",
  runtime: "Runtime generation",
  test: "Testing & evaluation",
  foundation: "Foundations & surveys",
};
export const paperTypeLabels: Record<PaperType, string> = {
  "conference-paper": "Conference paper",
  "journal-paper": "Journal paper",
  preprint: "Preprint",
  survey: "Survey",
  "technical-report": "Technical report",
  blog: "Blog",
  book: "Book",
  "book-chapter": "Book chapter",
  "benchmark-page": "Benchmark page",
  documentation: "Documentation",
  "product-page": "Product page",
  repository: "Repository",
};
const paperCodeLabels = {
  "open-source": "Open source",
  "not-released": "Closed source",
} as const;
type PaperCodeFilter = "all" | keyof typeof paperCodeLabels;

export interface PaperBrowserOption {
  id: string;
  label: string;
  count: number;
}
export interface PaperBrowserOptions {
  areas: PaperBrowserOption[];
  years: PaperBrowserOption[];
  codes: PaperBrowserOption[];
}
export interface PaperBrowserFilters {
  query: string;
  area: string;
  year: string;
  code: PaperCodeFilter;
  sort: "recent" | "oldest" | "title" | "relevance";
}

const conferenceCache = new WeakMap<
  PaperBrowserEntry,
  ReturnType<typeof paperConferencePublication>
>();
function conferenceFor(entry: PaperBrowserEntry) {
  if (!conferenceCache.has(entry))
    conferenceCache.set(entry, paperConferencePublication(entry.data));
  return conferenceCache.get(entry);
}

function paperYears(entry: PaperBrowserEntry) {
  const firstYear = entry.data.year;
  const conferenceYear = conferenceFor(entry)?.year;
  return conferenceYear && conferenceYear !== firstYear
    ? [String(firstYear), String(conferenceYear)]
    : [String(firstYear)];
}

type PaperFacet = "area" | "year" | "code";

function matchesFacets(
  entry: PaperBrowserEntry,
  filters: PaperBrowserFilters,
  except?: PaperFacet,
) {
  return (
    (except === "area" ||
      filters.area === "all" ||
      entry.data.primaryRole === filters.area) &&
    (except === "year" ||
      filters.year === "all" ||
      paperYears(entry).includes(filters.year)) &&
    (except === "code" ||
      filters.code === "all" ||
      entry.data.access.codeStatus === filters.code)
  );
}

function facetOptions(
  entries: readonly PaperBrowserEntry[],
  filters?: PaperBrowserFilters,
  text?: Readonly<Record<string, string>>,
): PaperBrowserOptions {
  const matchSearch = paperSearchMatcher(filters?.query ?? "", text);
  const matches = filters
    ? entries.filter((entry) => matchSearch(entry) >= 0)
    : entries;
  const options = (
    facet: PaperFacet,
    labels: Readonly<Record<string, string>> | undefined,
    values: (entry: PaperBrowserEntry) => readonly string[],
  ) => {
    const counts = new Map<string, number>();
    for (const entry of matches) {
      if (filters && !matchesFacets(entry, filters, facet)) continue;
      for (const id of new Set(values(entry)))
        counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    const selected = filters?.[facet];
    if (selected && selected !== "all" && !counts.has(selected))
      counts.set(selected, 0);
    const ids = labels
      ? Object.keys(labels)
      : [...counts.keys()].sort((a, b) => Number(b) - Number(a));
    return ids.map((id) => ({
      id,
      label: labels?.[id] ?? id,
      count: counts.get(id) ?? 0,
    }));
  };
  return {
    areas: options("area", paperAreaLabels, (entry) => [
      entry.data.primaryRole,
    ]),
    years: options("year", undefined, paperYears),
    codes: options("code", paperCodeLabels, (entry) => [
      entry.data.access.codeStatus,
    ]),
  };
}

export function paperBrowserOptions(entries: readonly PaperBrowserEntry[]) {
  return facetOptions(entries);
}

export function paperFacetOptions(
  entries: readonly PaperBrowserEntry[],
  filters: PaperBrowserFilters,
  text?: Readonly<Record<string, string>>,
) {
  return facetOptions(entries, filters, text);
}

const supported = (
  value: string | null,
  options: readonly PaperBrowserOption[],
) => (options.some(({ id }) => id === value) ? value! : "all");

export function normalizePaperFilters(
  params: URLSearchParams,
  options: PaperBrowserOptions,
): PaperBrowserFilters {
  const query = params.get("q")?.trim() || "";
  const sort = params.get("sort");
  const code = params.get("code");
  return {
    query,
    area: supported(params.get("area"), options.areas),
    year: supported(params.get("year"), options.years),
    code: code === "open-source" || code === "not-released" ? code : "all",
    sort:
      sort === "recent" ||
      sort === "oldest" ||
      sort === "title" ||
      sort === "relevance"
        ? sort
        : query
          ? "relevance"
          : "recent",
  };
}

/** Recorded first-publication year is primary; arXiv only orders the same year. */
function preprintOrder(entry: PaperBrowserEntry) {
  const match = /^(\d{2})(0[1-9]|1[0-2])\.(\d{4,5})(?:v\d+)?$/.exec(
    entry.data.arxivId || "",
  );
  return match
    ? Number(`${match[1]}${match[2]}${match[3].padStart(5, "0")}`)
    : 0;
}
function paperIdentifier(value: string) {
  const query = normalizeSearch(value).trim();
  const doiPath = /^(?:https?:\/\/)?(?:dx\.)?doi\.org\/([^?#]+)/.exec(
    query,
  )?.[1];
  let doi = query.replace(/^doi:\s*/, "");
  if (doiPath) {
    try {
      doi = normalizeSearch(decodeURIComponent(doiPath));
    } catch {
      return undefined;
    }
  }
  if (/^10\.\d{4,9}\/\S+$/.test(doi))
    return { field: "doi" as const, value: doi };
  const arxiv = paperArxivIdentifier(query);
  if (arxiv)
    return { field: "arxivId" as const, value: arxiv.id.toLowerCase() };
  return undefined;
}

// A negative score excludes the record. Facets need membership without scoring titles.
function paperSearchMatcher(
  value: string,
  search?: Readonly<Record<string, string>>,
  rank = false,
) {
  const query = parseSearchQuery(value);
  if (query.empty) return () => 0;
  const identifier = paperIdentifier(value);
  if (identifier)
    return ({ data }: PaperBrowserEntry) =>
      [data[identifier.field], data.url, data.pdfUrl].some((source) => {
        const candidate = source && paperIdentifier(source);
        return (
          candidate &&
          candidate.field === identifier.field &&
          candidate.value === identifier.value
        );
      })
        ? 0
        : -1;
  return (entry: PaperBrowserEntry) => {
    const indexed = search?.[entry.id];
    const text = normalizeSearch(indexed ?? paperSearchFields(entry));
    if (
      !query.tokens.length ||
      !query.tokens.every((token) =>
        /^[a-z]{1,3}$/.test(token)
          ? includesSearchWord(text, token)
          : text.includes(token),
      )
    )
      return -1;
    if (!rank) return 0;
    // The shared index starts with the two language variants of the title.
    const titles = indexed ? indexed.split("\n", 2) : [entry.title];
    const title = Math.max(
      ...[entry.originalTitle ?? entry.title, ...titles].map((candidate) =>
        searchTitleScore(candidate, query),
      ),
    );
    return title * 2 + Number(text.includes(query.phrase));
  };
}

export function selectPaperEntries<T extends PaperBrowserEntry>(
  entries: readonly T[],
  filters: PaperBrowserFilters,
  text?: Readonly<Record<string, string>>,
): T[] {
  const matchSearch = paperSearchMatcher(
    filters.query,
    text,
    filters.sort === "relevance",
  );
  return entries
    .flatMap((entry) => {
      if (!matchesFacets(entry, filters)) return [];
      const relevance = matchSearch(entry);
      return relevance < 0 ? [] : [{ entry, relevance }];
    })
    .sort(
      (
        { entry: a, relevance: aRelevance },
        { entry: b, relevance: bRelevance },
      ) => {
        const canonicalTitle = (entry: PaperBrowserEntry) =>
          entry.originalTitle || entry.title;
        const direction = filters.sort === "oldest" ? 1 : -1;
        return (
          bRelevance - aRelevance ||
          (filters.sort === "title"
            ? 0
            : direction * (a.data.year - b.data.year)) ||
          (filters.sort === "title"
            ? 0
            : direction * (preprintOrder(a) - preprintOrder(b))) ||
          canonicalTitle(a).localeCompare(canonicalTitle(b), "en") ||
          a.key.localeCompare(b.key, "en")
        );
      },
    )
    .map(({ entry }) => entry);
}

// This is a bibliographic import sentence, not an abstract about the source survey.
// Retain real descriptions and any publication information after the exact sentence.
export function paperDiscoveryDescription(description: string): string {
  return description.replace(
    /^(?:Journal paper|Blog post|Conference paper|Product announcement|Preprint|Technical report|Documentation|Benchmark results page|Book chapter|Book|Repository|Survey) cited as reference \[[^\]]+\] in AI for Games in the Foundation Model Era\.\s*/i,
    "",
  );
}

const chineseSearchAliases: readonly [RegExp, string][] = [
  [/\bminecraft\b/i, "我的世界"],
  [/\b(?:video games?|videogames?)\b/i, "电子游戏 视频游戏"],
  [
    /\b(?:game[- ]playing|gameplay agents?|game agents?)\b/i,
    "游戏智能体 游玩代理",
  ],
  [/\b(?:world[- ]models?|world[- ]simulators?)\b/i, "世界模型"],
  [/\b(?:game development|game creation)\b/i, "游戏开发 游戏制作"],
  [/\bgame design\b/i, "游戏设计"],
  [/\b(?:game testing|playtesting)\b/i, "游戏测试 游戏试玩测试"],
  [/\b(?:level generation|level design)\b/i, "关卡生成 关卡设计"],
  [/\b(?:procedural content generation|pcg)\b/i, "PCG 程序化内容生成 程序生成"],
  [/\b(?:large language models?|llms?)\b/i, "LLM 大语言模型 大型语言模型"],
  [/\b(?:reinforcement learning|deep rl)\b/i, "RL 强化学习"],
  [/\baugmented reality\b/i, "AR 增强现实"],
  [/\bvirtual reality\b/i, "VR 虚拟现实"],
];

function paperSearchBody(entry: PaperBrowserEntry): string {
  const data = entry.data;
  const description = paperDiscoveryDescription(entry.description);
  const topics = data.topics.filter((topic) => !/^Role:\s*/i.test(topic));
  const subject = [entry.title, description, ...topics].join("\n");
  const labels = [
    ...data.roles.map((role) => paperAreaLabels[role]),
    paperTypeLabels[data.referenceType],
  ];
  return [
    description,
    data.authors,
    data.publication,
    conferenceFor(entry)?.label,
    ...paperYears(entry),
    data.arxivId,
    data.doi,
    ...topics,
    ...chineseSearchAliases.flatMap(([pattern, aliases]) =>
      pattern.test(subject) ? [aliases] : [],
    ),
    ...data.roles,
    data.referenceType,
    ...labels.flatMap((label) => [label, translate("zh", label)]),
  ]
    .filter(Boolean)
    .join("\n");
}

/** Search discovery fields, excluding attribution ledgers and review boilerplate. */
export function paperSearchFields(entry: PaperBrowserEntry): string {
  return [entry.title, paperSearchBody(entry)].join("\n");
}

export function buildPaperSearchText(
  english: readonly PaperBrowserEntry[],
  chinese: readonly PaperBrowserEntry[],
): Record<string, string> {
  const alternate = new Map(chinese.map((entry) => [entry.id, entry]));
  const indexTitle = (title: string) => title.replace(/\s+/g, " ").trim();
  return Object.fromEntries(
    english.map((entry) => {
      const translated = alternate.get(entry.id);
      const lines = [
        paperSearchBody(entry),
        translated ? paperSearchBody(translated) : "",
      ];
      return [
        entry.id,
        [
          indexTitle(entry.title),
          indexTitle(translated?.title ?? entry.title),
          ...new Set(lines.join("\n").split("\n")),
        ]
          .filter(Boolean)
          .join("\n"),
      ];
    }),
  );
}
