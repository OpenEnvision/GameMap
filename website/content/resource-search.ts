import type { ContentEntry } from "./models";
import { translate } from "./locale";
import {
  includesSearchWord,
  normalizeSearch,
  parseSearchQuery,
  searchTitleScore,
} from "./matching";
import taxonomy from "./taxonomy.json";
import {
  audioResourceUses,
  resourceRequirements,
} from "./resource-requirements";
import { resourceTasks } from "./resource-tasks";
import { gamePlatforms } from "./game-platforms";
import { guideEngines, guideFormats, guideLibrary } from "./guide-library";

// Keep previously published category names searchable after labels change.
const categoryAliases: Record<string, readonly string[]> = {
  agents: ["Coding agents", "编程代理"],
  "engine-mcp": ["Engine bridges", "引擎桥接"],
  engines: ["Game engines", "游戏引擎"],
  "2d": ["2D development", "2D 开发"],
  "3d": ["3D development", "3D 开发"],
  production: ["Game production", "游戏制作"],
  world: ["World models", "世界模型"],
};

type Vocabulary = Record<
  string,
  string | { label: string; documentLabel?: string }
>;

function bilingual(label: string) {
  return [label, translate("zh", label)];
}

function facetText(
  vocabulary: Vocabulary | undefined,
  key: string | undefined,
) {
  if (!key) return [];
  const value = vocabulary?.[key];
  const labels =
    typeof value === "string"
      ? [value]
      : value
        ? [value.label, value.documentLabel || ""]
        : [];
  return [key, ...labels.flatMap(bilingual)];
}

function resourceText(entry: ContentEntry<"resource">) {
  const { summary, detail, tags } = entry.data;
  return [summary, detail, ...tags.flatMap(bilingual)];
}

/** Store both resource names on the first line for title matching and ranking. */
export function buildResourceSearchText(
  english: readonly ContentEntry<"resource">[],
  chinese: readonly ContentEntry<"resource">[],
): Record<string, string> {
  const alternate = new Map(chinese.map((entry) => [entry.id, entry]));
  const vocabularies = taxonomy as Record<string, Vocabulary>;
  return Object.fromEntries(
    english.map((entry) => {
      const translated = alternate.get(entry.id);
      const { category, type, collection, stages, dimensions } = entry.data;
      const tasks = resourceTasks[category] || [];
      const { audioUse, ...selectionFacts } =
        resourceRequirements[entry.id] || {};
      const guide = guideLibrary[entry.id];
      const names = [
        ...new Set([entry.title, translated?.title].filter(Boolean)),
      ];
      const text = [
        entry.id.replaceAll("-", " "),
        ...resourceText(entry),
        ...(translated ? resourceText(translated) : []),
        ...facetText(vocabularies.categories, category),
        ...facetText(vocabularies.types, type),
        ...facetText(vocabularies.collections, collection),
        ...stages.flatMap((stage) => facetText(vocabularies.stages, stage)),
        ...dimensions.flatMap((track) =>
          facetText(vocabularies.dimensions, track),
        ),
        ...tasks.flatMap(({ label, resources }) =>
          resources.includes(entry.id) ? bilingual(label) : [],
        ),
        ...Object.values(selectionFacts).flatMap(bilingual),
        ...Object.values(gamePlatforms[entry.id] || {}).flatMap(bilingual),
        ...(audioUse ? bilingual(audioResourceUses[audioUse]) : []),
        ...(guide ? bilingual(guideEngines[guide.engine]) : []),
        ...(guide ? bilingual(guideFormats[guide.format]) : []),
        ...(categoryAliases[category] || []),
      ].map((value) => value.replace(/https?:\/\/\S+/gi, "").trim());
      return [
        entry.id,
        [names.join("\t"), ...new Set(text.filter(Boolean))].join("\n"),
      ];
    }),
  );
}

type ResourceQuery = ReturnType<typeof parseSearchQuery>;
type SearchResource = Pick<
  ContentEntry<"resource">["data"],
  "id" | "name" | "category" | "collection"
>;

const shortLatinTerm = /^\p{Script=Latin}{1,3}$/u;
const wholeWordAcronyms = new Set([
  "ai",
  "ci",
  "ide",
  "mcp",
  "npc",
  "qa",
  "ui",
  "ux",
]);
const termAliases: Readonly<Partial<Record<string, readonly string[]>>> = {
  sfx: ["sound", "effects"],
};
const namesCollator = new Intl.Collator("en");

function indexedNames(text: string) {
  return text.split("\n", 1)[0];
}

export function matchesResourceSearch(
  text: string,
  value: string | ResourceQuery,
) {
  const query = typeof value === "string" ? parseSearchQuery(value) : value;
  if (!query.tokens.length) return query.empty;
  const normalized = normalizeSearch(text);
  const names = indexedNames(normalized);
  return query.tokens.every((token) => {
    if (includesSearchWord(normalized, token)) return true;
    const alias = termAliases[token];
    if (alias)
      return alias.every((word) => includesSearchWord(normalized, word));
    if (wholeWordAcronyms.has(token)) return false;
    if (shortLatinTerm.test(token))
      return includesSearchWord(names, token, true);
    return includesSearchWord(normalized, token, true);
  });
}

export function compareResourceSearchResults(
  query: ResourceQuery,
  first: SearchResource,
  second: SearchResource,
  searchIndex?: Record<string, string>,
) {
  const score = (resource: SearchResource) =>
    Math.max(
      ...indexedNames(searchIndex?.[resource.id] || resource.name)
        .split("\t")
        .map((name) => searchTitleScore(name, query)),
    );
  const firstScore = score(first);
  const secondScore = score(second);
  const isEngine = (resource: SearchResource) =>
    resource.collection === "tools" && resource.category === "engines";
  return (
    secondScore - firstScore ||
    (firstScore > 0 ? Number(isEngine(second)) - Number(isEngine(first)) : 0) ||
    namesCollator.compare(first.name, second.name) ||
    namesCollator.compare(first.id, second.id)
  );
}
