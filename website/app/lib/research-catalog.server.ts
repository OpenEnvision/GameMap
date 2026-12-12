import { content, contentFor } from "../../content/registry.server";
import {
  researchIsScaffold,
  researchLicense,
  researchReadiness,
  researchSnapshot,
  researchTopicFor,
} from "../../content/research-browser";
import { researchSnapshotKind } from "../../content/research-evidence";
import { researchSearchText } from "../../content/research-browser.server";
import { researchRecordVisible } from "../../content/research-visibility";
import { researchLedger } from "./collection-stats";
import type { ResearchCardEntry, ResearchCatalog } from "./research-catalog";

const catalogs = new WeakMap<ReturnType<typeof contentFor>, ResearchCatalog>();

export function researchCatalogFor(request: Request): ResearchCatalog {
  const registry = contentFor(request);
  const cached = catalogs.get(registry);
  if (cached) return cached;

  const search = researchSearchText();
  const entries = researchLedger(registry)
    .filter(({ kind, data }) => researchRecordVisible(kind, data))
    .map((entry): ResearchCardEntry => {
      const { id, key, title, url, description, descriptionLanguage } = entry;
      const original = content.require("repository-research", id);
      const { requested_repo, canonical_repo, checked_at, disposition } =
        original.data;
      return {
        id,
        key,
        title,
        url,
        description,
        descriptionLanguage,
        data: { requested_repo, canonical_repo, checked_at, disposition },
        facets: {
          topic: researchTopicFor(original),
          stage: researchReadiness(original).id,
          snapshot: researchSnapshot(original).id,
          license: researchLicense(original, search).id,
          scaffold: researchIsScaffold(original),
        },
        version: researchSnapshotKind(original.data),
      };
    });
  const catalog = {
    entries,
    search: Object.fromEntries(entries.map(({ id }) => [id, search[id]])),
  };
  catalogs.set(registry, catalog);
  return catalog;
}
