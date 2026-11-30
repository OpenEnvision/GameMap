import {
  payloadSchemas,
  versionedContracts,
  type PayloadModels,
} from "./contracts";

/** Installed v1 resource payloads have only the ID to identify this collection. */
export const retiredResourceIds: ReadonlySet<string> = new Set([
  "deepseek-agent-integrations",
  "godot-command-line",
  "unreal-remote-control",
  "unity-addressables-scripting",
  "windows-ui-automation",
  "msdf-atlas-gen",
  "directx-shader-compiler",
]);

export function isRetiredResource(value: unknown): boolean {
  return (
    value !== null &&
    typeof value === "object" &&
    (("id" in value &&
      typeof value.id === "string" &&
      retiredResourceIds.has(value.id)) ||
      ("collection" in value && value.collection === "reference"))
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

/** Add display metadata to installed v1 records without changing their authored fields. */
export function resourceForReading(value: unknown): PayloadModels["resource"] {
  const current = payloadSchemas.resource.safeParse(value);
  if (current.success) return current.data;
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
