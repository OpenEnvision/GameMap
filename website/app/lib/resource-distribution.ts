import {
  listedResourceCategories,
  catalogStages,
  catalogTracks,
  stageLabels,
  type Resource,
} from "../../src/types";
import {
  directoryResourceType,
  directoryTypeLabels,
} from "./resource-directory";

export function resourceDistribution(resources: readonly Resource[]) {
  return {
    total: resources.length,
    categories: listedResourceCategories.map((category) => ({
      ...category,
      count: resources.filter((resource) => resource.category === category.id)
        .length,
    })),
    stages: catalogStages.map((id) => ({
      id,
      label: stageLabels[id],
      count: resources.filter((resource) => resource.stages.includes(id))
        .length,
    })),
    tracks: catalogTracks.map((id) => ({
      id,
      label: id.toUpperCase(),
      count: resources.filter((resource) => resource.dimensions.includes(id))
        .length,
    })),
    types: (
      Object.keys(directoryTypeLabels) as (keyof typeof directoryTypeLabels)[]
    ).map((id) => ({
      id,
      label: directoryTypeLabels[id],
      count: resources.filter(
        (resource) => directoryResourceType(resource) === id,
      ).length,
    })),
  };
}
