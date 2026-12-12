import {
  normalizePaperFilters,
  paperBrowserOptions,
  paperFacetOptions,
  selectPaperEntries,
  type PaperBrowserEntry,
} from "../../content/paper-browser";
import { collectionPage } from "./collection-query";

export const paperFilters = [
  "q",
  "code",
  "area",
  "year",
  "sort",
  "page",
] as const;

export type PaperFilterKey = (typeof paperFilters)[number];
export interface PaperCatalog {
  entries: PaperBrowserEntry[];
  search: Record<string, string>;
}

export function paperQuery(params: URLSearchParams) {
  return new URLSearchParams(
    paperFilters.flatMap((key) => {
      const value = params.get(key);
      return value ? [[key, value]] : [];
    }),
  );
}

export function paperPage(catalog: PaperCatalog, query: URLSearchParams) {
  const options = paperBrowserOptions(catalog.entries);
  const filters = normalizePaperFilters(query, options);
  const results = selectPaperEntries(catalog.entries, filters, catalog.search);
  const pagination = collectionPage(query.get("page"), results.length);
  return {
    query: query.toString(),
    filters,
    facets: paperFacetOptions(catalog.entries, filters, catalog.search),
    pagination,
    entries: results.slice(pagination.start - 1, pagination.end),
    count: results.length,
    total: catalog.entries.length,
  };
}
