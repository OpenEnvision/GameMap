import type { SearchDocument, SearchIndex } from "../../content/matching";
import { parseSearchQuery, rankSearchMatches } from "../../content/matching";
import { contentKinds } from "../../content/models";
import { localizedPath, translate, type Locale } from "../../content/locale";
import { pages } from "../../content/site";
import { searchKindInScope, type SearchScope } from "./search-scopes";

const browsePages = [
  ["docs", "docs", ["Learn", "Docs", "Documentation", "Learning guides"]],
  ["resources", "tools", ["Tool library"]],
  ["agents", "tools", ["Agents", "Coding agents"]],
  ["testing", "tools", ["Test library"]],
  ["examples", "games", ["Games", "Game samples"]],
  ["papers", "papers", ["Paper library"]],
  ["research", "repositories", ["Repository survey", "Repositories"]],
] as const;

function navigationDocuments(locale: Locale) {
  return browsePages.map(([id, scope, aliases]) => {
    const page = pages[id];
    const title = translate(locale, page.title);
    const alternateTitle = translate(locale === "en" ? "zh" : "en", page.title);
    const searchTerms = aliases.flatMap((alias) => [
      alias,
      translate("zh", alias),
    ]);
    const document = {
      key: `navigation:${id}`,
      kind: "navigation",
      title,
      alternateTitle,
      aliases: searchTerms,
      url: localizedPath(page.path, locale),
    } satisfies SearchDocument;
    return { scope, document };
  });
}

const navigation = {
  en: navigationDocuments("en"),
  zh: navigationDocuments("zh"),
};
const pending = new Map<string, Promise<SearchIndex>>();
const preferredDocuments = new WeakMap<SearchIndex, SearchDocument[]>();

function preferCurrentLanguage(index: SearchIndex, locale: Locale) {
  const cached = preferredDocuments.get(index);
  if (cached) return cached;
  const keys = new Set(index.documents.map(({ key }) => key));
  const documents = index.documents.filter(({ key, kind }) => {
    if (kind !== "document") return true;
    if (locale === "en" && key.startsWith("document:zh/"))
      return !keys.has(`document:${key.slice("document:zh/".length)}`);
    if (locale === "zh" && !key.startsWith("document:zh/"))
      return !keys.has(`document:zh/${key.slice("document:".length)}`);
    return true;
  });
  preferredDocuments.set(index, documents);
  return documents;
}

function loadSearchIndex(
  locale: Locale,
  scope: SearchScope,
  includeText: boolean,
) {
  const filename = !includeText
    ? "search-quick-index.json"
    : scope === "docs"
      ? "docs-search-index.json"
      : "search-index.json";
  const path = `${import.meta.env.BASE_URL}${locale === "zh" ? "zh/" : ""}${filename}`;
  const existing = pending.get(path);
  if (existing) return existing;
  const request = fetch(path)
    .then(async (response) => {
      if (!response.ok)
        throw new Error(`Search index unavailable (${response.status})`);
      const index = (await response.json()) as SearchIndex;
      if (index.version !== 2 || !Array.isArray(index.documents))
        throw new Error("Unsupported search index");
      return index;
    })
    .catch((error) => {
      pending.delete(path);
      throw error;
    });
  pending.set(path, request);
  return request;
}

export interface AtlasSearchResult {
  id: string;
  type: "page";
  url: string;
  content: string;
  label: string;
  description?: string;
  textMatch?: boolean;
}

function isArchivedDocument(document: SearchDocument) {
  return /^document:(?:zh\/)?(?:remote\/|remote-source-index$)/.test(
    document.key,
  );
}

function resultLabel(document: SearchDocument, locale: Locale) {
  const { kind } = document;
  if (kind === "navigation") return translate(locale, "Site page");
  if (kind === "document")
    return translate(
      locale,
      isArchivedDocument(document) ? "Archived source" : "Learn",
    );
  if (kind === "repository-research") return translate(locale, "Repository");
  return translate(
    locale,
    (contentKinds as Record<string, { label: string }>)[kind]?.label || kind,
  );
}

function presentExcerpt(value: string | undefined) {
  const text = value
    ?.replace(/\*\*|`/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!text || text.length <= 220) return text;
  const cut = text.lastIndexOf(" ", 220);
  return text.slice(0, cut > 180 ? cut : 220).trimEnd() + "…";
}

export async function dialogSearch(
  query: string,
  locale: Locale,
  scope: SearchScope,
  includeText: boolean,
): Promise<AtlasSearchResult[]> {
  if (!parseSearchQuery(query).tokens.length) return [];
  const index = await loadSearchIndex(locale, scope, includeText);
  const documents = preferCurrentLanguage(index, locale);
  const matches = rankSearchMatches(
    [
      ...navigation[locale]
        .filter((page) => scope === "all" || page.scope === scope)
        .map(({ document }) => document),
      ...documents.filter((document) =>
        searchKindInScope(document.kind, scope),
      ),
    ],
    query,
    { includeText },
  );
  const seen = new Set<string>();
  const results: AtlasSearchResult[] = [];
  for (const { document, score, textMatch, excerpt } of matches) {
    if (!includeText && score < 185 && isArchivedDocument(document)) continue;
    if (seen.has(document.url)) continue;
    seen.add(document.url);
    results.push({
      id: document.key,
      type: "page",
      url: document.url,
      content: document.title,
      label: resultLabel(document, locale),
      description: presentExcerpt(excerpt ?? document.description),
      textMatch,
    });
    if (results.length === 40) break;
  }
  return results;
}
