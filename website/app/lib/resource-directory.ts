import {
  audioResourceUses,
  resourceRequirements,
} from "../../content/resource-requirements";
import {
  guideEngines,
  guideFormats,
  guideLibrary,
} from "../../content/guide-library";
import { resourceTasks } from "../../content/resource-tasks";
import {
  catalogStages,
  catalogTracks,
  listedResourceCategories,
  listedResourceCollections,
  typeLabels,
  type Category,
  type Resource,
} from "../../src/types";
import { engineMcpTargets } from "./engine-mcp";

export const allResourcesDirectory = "/resources/?collection=all";

export const agentInterfaces = ["Terminal", "IDE", "Desktop", "Web"] as const;
export const directoryTypeLabels = {
  ...typeLabels,
  project: guideFormats.project,
};

export function directoryResourceType(resource: Resource) {
  return guideLibrary[resource.id]?.format ?? resource.type;
}

export const resourceFilterKeys = [
  "q",
  "category",
  "audioUse",
  "interface",
  "engine",
  "guideEngine",
  "guideFormat",
  "task",
  "type",
  "stage",
  "track",
  "dimension",
] as const;

export function supportedFilter(
  value: string | null,
  options: readonly string[],
  fallback = "all",
) {
  return value && options.includes(value) ? value : fallback;
}

export function resourceQuery(params: URLSearchParams) {
  const legacyMcp =
    params.get("category") === "agents" && params.get("type") === "mcp";
  const retiredResearch = params.get("collection") === "research";
  if (!legacyMcp && !retiredResearch) return params;
  const next = new URLSearchParams(params);
  if (legacyMcp) {
    next.set("category", "engine-mcp");
    next.delete("type");
  }
  if (retiredResearch) {
    next.set("collection", "all");
    if (next.get("sort") === "year") next.delete("sort");
  }
  return next;
}

export function resourceDirectoryFilters(
  params: URLSearchParams,
  engineNames: readonly string[],
  saved = false,
) {
  const scope = supportedFilter(
    params.get("collection"),
    [...listedResourceCollections.map(({ id }) => id), "all"],
    "",
  );
  const category = supportedFilter(
    params.get("category"),
    listedResourceCategories.map(({ id }) => id),
  );
  const learningLink = params.has("guideEngine") || params.has("guideFormat");
  // Retain unscoped links previously shared with a facet, while new facet
  // changes pin the scope that was visible when the user changed a filter.
  const implicitScope = learningLink
    ? "learning"
    : resourceFilterKeys.some((key) => params.has(key))
      ? "all"
      : "tools";
  const collection = saved ? "all" : scope || implicitScope;
  const type = supportedFilter(
    params.get("type"),
    Object.keys(directoryTypeLabels),
  );
  const guideFormat = supportedFilter(
    params.get("guideFormat"),
    Object.keys(guideFormats),
  );
  const typeIsGuideFormat =
    collection === "learning" && Object.hasOwn(guideFormats, type);

  return {
    collection,
    category,
    audioUse: supportedFilter(
      params.get("audioUse"),
      Object.keys(audioResourceUses),
    ),
    interface: supportedFilter(params.get("interface"), agentInterfaces),
    engine: supportedFilter(params.get("engine"), engineNames),
    guideEngine: saved
      ? "all"
      : supportedFilter(params.get("guideEngine"), Object.keys(guideEngines)),
    guideFormat:
      guideFormat === "all" && typeIsGuideFormat ? type : guideFormat,
    task: supportedFilter(
      params.get("task"),
      (resourceTasks[category as Category] ?? []).map(({ id }) => id),
    ),
    type: typeIsGuideFormat ? "all" : type,
    stage: supportedFilter(params.get("stage"), catalogStages),
    track: supportedFilter(
      params.get("track") || params.get("dimension"),
      catalogTracks,
    ),
    saved,
  };
}

export type ResourceDirectoryFilters = ReturnType<
  typeof resourceDirectoryFilters
>;

export function matchesResourceFilters(
  resource: Resource,
  filters: ResourceDirectoryFilters,
  saved: ReadonlySet<string>,
) {
  if (
    filters.collection !== "all" &&
    resource.collection !== filters.collection
  )
    return false;
  if (filters.category !== "all" && resource.category !== filters.category)
    return false;

  const guide = guideLibrary[resource.id];
  const task = resourceTasks[filters.category as Category]?.find(
    (item) => item.id === filters.task,
  );
  return (
    (!filters.saved || saved.has(resource.id)) &&
    (filters.guideEngine === "all" || guide?.engine === filters.guideEngine) &&
    (filters.guideFormat === "all" || guide?.format === filters.guideFormat) &&
    (filters.type === "all" ||
      directoryResourceType(resource) === filters.type) &&
    (filters.category !== "audio" ||
      filters.audioUse === "all" ||
      resourceRequirements[resource.id]?.audioUse === filters.audioUse) &&
    (filters.category !== "agents" ||
      filters.interface === "all" ||
      resource.tags.includes(filters.interface)) &&
    (filters.category !== "engine-mcp" ||
      filters.engine === "all" ||
      engineMcpTargets[resource.id]?.name === filters.engine) &&
    (!task || task.resources.includes(resource.id)) &&
    (filters.stage === "all" ||
      resource.stages.some((stage) => stage === filters.stage)) &&
    (filters.track === "all" ||
      resource.dimensions.some((track) => track === filters.track))
  );
}
