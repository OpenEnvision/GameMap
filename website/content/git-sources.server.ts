import { papers, threejsGames } from "./extended-data";
import resourceData from "../src/data/resources.json";
import repositoryResearch from "../../data/segments/repository-research.json";
import type { Resource, Dimension } from "../src/types";
import type {
  RepositoryResearchRecord,
  PathContent,
  ContentModels,
} from "./models";
import {
  learningPaths,
  foundationPaths,
  communityCollections,
} from "../src/data/learningPaths";
import {
  agentGameResources,
  gameCaseAgents,
  agentLabels,
  agentResourceKinds,
} from "../src/data/agentGameResources";
import {
  testingResources,
  testingStarterPacks,
  testingKinds,
  testingUses,
  testingTerms,
} from "../src/data/testingResources";
import { socialPosts } from "../src/data/socialPosts";
import { plans } from "../src/data/plans";
import { showcaseByTrack } from "../src/data/showcase";
import { recordings } from "../src/data/recordings";
import { projectMedia } from "../src/data/projectMedia";
import { learningMedia } from "../src/data/learningMedia";
import { researchGameMedia } from "../src/data/researchGameMedia";
import { gameplayScreenshots } from "../src/data/gameplayScreenshots";
import { pageCovers } from "../src/data/pageCovers";
import staticThreejsGameplayData from "../../data/segments/approved-threejs-gameplay-media.json";
import { staticThreejsGameplayAttachments } from "./git-threejs-gameplay";
import { editorial } from "../src/data/editorial";
import identityData from "../src/data/resourceIdentities.json";
import type { ResourceIdentity } from "../src/data/resourceIdentities";

const staticAttachments = staticThreejsGameplayAttachments(
  threejsGames,
  staticThreejsGameplayData,
  pageCovers,
  gameplayScreenshots,
);

/** Git authoring provider. Release builds replace the facade, never merge these rows. */
export const sources = {
  papers,
  threejsGames,
  resources: resourceData as Resource[],
  repositoryResearch: repositoryResearch as Omit<
    typeof repositoryResearch,
    "records"
  > & { records: RepositoryResearchRecord[] },
  learningPaths,
  foundationPaths,
  communityCollections: [
    ...communityCollections,
  ] as ContentModels["collection"][],
  socialPosts,
  agentGameResources,
  gameCaseAgents,
  agentLabels,
  agentResourceKinds,
  testingResources,
  testingStarterPacks,
  testingKinds,
  testingUses,
  testingTerms,
  plans,
  recordings,
  showcaseByTrack,
  projectMedia,
  learningMedia,
  researchGameMedia,
  pageCovers: staticAttachments.pageCovers,
  staticThreejsGameplay: staticAttachments.gameplay,
  gameplayScreenshots,
  editorial,
  identities: identityData as Record<string, ResourceIdentity>,
};
export type ContentSources = Omit<typeof sources, "staticThreejsGameplay"> & {
  staticThreejsGameplay?: typeof sources.staticThreejsGameplay;
  pathDefinitions?: Record<Dimension, PathContent>;
};
