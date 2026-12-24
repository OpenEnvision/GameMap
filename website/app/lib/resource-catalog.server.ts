import {
  content,
  contentFor,
  contentIn,
  sources,
} from "../../content/registry.server";
import { resourceSearchText } from "../../content/resource-search.server";
import { localeFromPath } from "../../content/locale";
import type { ContentEntry } from "../../content/models";
import type { ResourceIdentity } from "../../src/data/resourceIdentities";
import {
  isCatalogResource,
  listedResourceCategories as categories,
  type Resource,
} from "../../src/types";

export type ResourceCatalogPayload = {
  entries: ContentEntry<"resource">[];
  alphabet: Record<string, number>;
  demos: ContentEntry<"demo">[];
  identities: Record<string, ResourceIdentity>;
  resourceSearch: Record<string, string>;
  testingLinks: Array<{ title: string; url: string; search: string }>;
};

export type ResourceDirectorySummary = Pick<
  Resource,
  | "id"
  | "name"
  | "collection"
  | "category"
  | "type"
  | "stages"
  | "dimensions"
  | "tags"
> & {
  key: string;
};

const presetCompareIds = [
  "godot-engine",
  "playcanvas",
  "construct-3",
  "google-playground",
  "rosebud-ai",
  "google-ai-studio-build",
];

function slimResourceEntry(
  entry: ContentEntry<"resource">,
): ContentEntry<"resource"> {
  const detail = entry.blocks.find((block) => block.field === "detail");
  return {
    ...entry,
    blocks:
      detail?.type === "text" && detail.language
        ? [
            {
              type: "text",
              field: "detail",
              value: "",
              language: detail.language,
            },
          ]
        : [],
  };
}

export function resourceCatalogFor(request: Request): ResourceCatalogPayload {
  const local = contentFor(request);
  const chinese = contentIn("zh");
  const entries = local
    .all("resource")
    .filter(({ data }) => isCatalogResource(data));
  const searchText = resourceSearchText();
  const locale = localeFromPath(
    new URL(request.url).pathname,
    import.meta.env.BASE_URL,
  );
  const collator = new Intl.Collator(locale === "zh" ? "zh-Hans" : "en", {
    numeric: true,
  });
  const alphabet = Object.fromEntries(
    [...entries]
      .sort(
        (a, b) =>
          collator.compare(a.title, b.title) || a.id.localeCompare(b.id, "en"),
      )
      .map(({ id }, index) => [id, index]),
  );
  const identities = Object.fromEntries(
    entries.flatMap(({ id }) => {
      const identity =
        sources.identities[id as keyof typeof sources.identities];
      return identity ? [[id, identity] as const] : [];
    }),
  );
  return {
    entries,
    alphabet,
    demos: local.all("demo"),
    identities,
    resourceSearch: Object.fromEntries(
      entries.map(({ id }) => [id, searchText[id]]),
    ),
    testingLinks: local.all("testing").map((entry) => ({
      title: entry.title,
      url: entry.url,
      search: [
        content.require("testing", entry.id).title,
        chinese.require("testing", entry.id).title,
        entry.id.replaceAll("-", " "),
      ].join(" "),
    })),
  };
}

export function initialResourcePageFor(request: Request, pageSize: number) {
  const catalog = resourceCatalogFor(request);
  const defaultTools = catalog.entries
    .filter(({ data }) => data.collection === "tools")
    .sort(
      (a, b) =>
        categories.findIndex(({ id }) => id === a.data.category) -
          categories.findIndex(({ id }) => id === b.data.category) ||
        catalog.alphabet[a.id] - catalog.alphabet[b.id],
    );
  const initialIds = new Set([
    ...defaultTools.slice(0, pageSize).map(({ id }) => id),
    ...presetCompareIds,
  ]);
  const initialEntries = catalog.entries
    .filter(({ id }) => initialIds.has(id))
    .map(slimResourceEntry);
  const initialIdentities = Object.fromEntries(
    initialEntries.flatMap(({ id }) => {
      const identity = catalog.identities[id];
      return identity ? [[id, identity] as const] : [];
    }),
  );
  const directory: ResourceDirectorySummary[] = catalog.entries.map(
    ({ key, data }) => ({
      key,
      id: data.id,
      name: data.name,
      collection: data.collection,
      category: data.category,
      type: data.type,
      stages: data.stages,
      dimensions: data.dimensions,
      tags: data.tags,
    }),
  );
  return {
    entries: initialEntries,
    alphabet: catalog.alphabet,
    identities: initialIdentities,
    directory,
  };
}
