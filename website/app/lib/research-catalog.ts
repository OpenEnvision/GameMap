import {
  normalizeResearchFilters,
  researchBrowserOptions,
  researchFacetOptions,
  selectResearchEntries,
  type ResearchBrowserEntry,
  type ResearchSearchIndex,
} from "../../content/research-browser";
import type { ContentEntry } from "../../content/models";
import type { researchSnapshotKind } from "../../content/research-evidence";
import { collectionPage } from "./collection-query";

type ResearchEntry = ContentEntry<"repository-research">;

export type ResearchCardEntry = ResearchBrowserEntry &
  Pick<
    ResearchEntry,
    "key" | "url" | "title" | "description" | "descriptionLanguage"
  > & {
    version: ReturnType<typeof researchSnapshotKind>;
  };

export type ResearchCatalog = {
  entries: ResearchCardEntry[];
  search: ResearchSearchIndex;
};

export const researchFilterKeys = [
  "topic",
  "status",
  "stage",
  "snapshot",
  "license",
  "sort",
] as const;
type ResearchFilterKey = (typeof researchFilterKeys)[number];

export function researchQuery(params: URLSearchParams) {
  return new URLSearchParams(
    ["q", ...researchFilterKeys, "page"].flatMap((key) => {
      const value = params.get(key);
      return value ? [[key, value]] : [];
    }),
  );
}

export function researchPage(catalog: ResearchCatalog, query: URLSearchParams) {
  const options = researchBrowserOptions(catalog.entries);
  const filters = normalizeResearchFilters(query, options);
  const results = selectResearchEntries(
    catalog.entries,
    filters,
    catalog.search,
  );
  const pagination = collectionPage(query.get("page"), results.length);
  return {
    query: query.toString(),
    filters,
    facets: researchFacetOptions(catalog.entries, filters, catalog.search),
    pagination,
    entries: results.slice(pagination.start - 1, pagination.end),
    count: results.length,
    total: catalog.entries.length,
    invalid: researchFilterKeys.filter((key: ResearchFilterKey) => {
      const value = query.get(key);
      return value && value !== "all" && value !== filters[key];
    }),
  };
}
