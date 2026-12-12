import taxonomy from "../content/taxonomy.json";
import type { PayloadModels } from "../content/contracts";
export type Category = keyof typeof taxonomy.categories;
export type Dimension = keyof typeof taxonomy.dimensions;
export type Stage = keyof typeof taxonomy.stages;
export type ResourceType = keyof typeof taxonomy.types;
export type ResourceCollection = keyof typeof taxonomy.collections;
export type AccessKind = keyof typeof taxonomy.accessKinds;
export type Resource = PayloadModels["resource"];
export function isListedInTaskCategory(resource: Resource) {
  return resource.category !== "agents" || resource.type !== "model";
}
export type ResourceAccess = NonNullable<Resource["access"]>["tutorial"];
export const categories = Object.entries(taxonomy.categories).map(
  ([id, entry]) => ({ id: id as Category, ...entry }),
);
export const listedResourceCategories = categories.filter(
  (entry) => !("listed" in entry && entry.listed === false),
);
export function isCatalogResource(
  resource: Pick<Resource, "category" | "collection">,
) {
  const category = taxonomy.categories[resource.category];
  const collection = taxonomy.collections[resource.collection];
  return (
    !("listed" in category && category.listed === false) &&
    !("listed" in collection && collection.listed === false)
  );
}
export const typeLabels = taxonomy.types;
export const collectionDefinitions = taxonomy.collections;
export const resourceCollections = Object.entries(collectionDefinitions).map(
  ([id, entry]) => ({ id: id as ResourceCollection, ...entry }),
);
export const listedResourceCollections = resourceCollections.filter(
  (entry) => !("listed" in entry && entry.listed === false),
);
export const stageLabels = Object.fromEntries(
  Object.entries(taxonomy.stages).map(([id, entry]) => [id, entry.label]),
) as Record<Stage, string>;
export const catalogStages = Object.keys(stageLabels).filter(
  (id): id is Stage => id !== "runtime" && id !== "world",
);
export const catalogTracks = ["2d", "3d"] as const;
