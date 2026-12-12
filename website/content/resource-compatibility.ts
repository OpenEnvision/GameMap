import {
  payloadSchemas,
  versionedContracts,
  type PayloadModels,
} from "./contracts";
import resourceRedirects from "./resource-redirects.json";
import retiredCatalogResources from "./retired-catalog-resources.json";
import taxonomy from "./taxonomy.json";

const legacyEngineMcpIds = new Set([
  "godot-mcp",
  "mcp-unity",
  "unity-mcp",
  "unreal-mcp",
]);

/** Installed v1 resource payloads have only the ID to identify this collection. */
export const retiredResourceIds: ReadonlySet<string> = new Set([
  ...Object.keys(resourceRedirects),
  ...retiredCatalogResources,
  "deepseek-agent-integrations",
  "godot-command-line",
  "unreal-remote-control",
  "unity-addressables-scripting",
  "windows-ui-automation",
  "msdf-atlas-gen",
  "directx-shader-compiler",
]);

export function isRetiredResource(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const { id, category, collection } = value as {
    id?: string;
    category?: keyof typeof taxonomy.categories;
    collection?: string;
  };
  const definition =
    category && Object.hasOwn(taxonomy.categories, category)
      ? taxonomy.categories[category]
      : undefined;
  return (
    (id !== undefined && retiredResourceIds.has(id)) ||
    collection === "reference" ||
    Boolean(definition && "listed" in definition && definition.listed === false)
  );
}

export function removeRetiredResourceLinks<T extends { resourceIds: string[] }>(
  item: T,
  retired: ReadonlySet<string>,
): T {
  const resourceIds = item.resourceIds.filter((id) => !retired.has(id));
  return resourceIds.length === item.resourceIds.length
    ? item
    : { ...item, resourceIds };
}

export function removeRetiredCatalogReference<
  T extends { catalogResourceId?: string },
>(item: T, retired: ReadonlySet<string>): T {
  if (!item.catalogResourceId || !retired.has(item.catalogResourceId))
    return item;
  const updated = { ...item };
  delete updated.catalogResourceId;
  return updated;
}

function readLegacyResource(value: unknown): PayloadModels["resource"] {
  const legacy = versionedContracts.resource[1].payload.parse(value) as Omit<
    PayloadModels["resource"],
    "collection"
  >;
  return {
    ...legacy,
    collection: ["paper", "benchmark"].includes(legacy.type)
      ? "research"
      : ["docs", "tutorial", "community"].includes(legacy.type)
        ? "learning"
        : "tools",
  };
}

/** Apply current catalog facets to installed records while preserving their source fields. */
export function resourceForReading(value: unknown): PayloadModels["resource"] {
  const current = payloadSchemas.resource.safeParse(value);
  const resource = current.success ? current.data : readLegacyResource(value);
  if (resource.category === "agents" && legacyEngineMcpIds.has(resource.id))
    return { ...resource, category: "engine-mcp", type: "mcp" };
  return resource;
}
