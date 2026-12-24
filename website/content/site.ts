import type { Dimension } from "../src/types";

export const siteOrigin = "https://openenvision.org";
/** Old Three.js addresses and their Examples targets identify the same game. */
export function canonicalGamePath(path: string) {
  return path.replace(/^\/(zh\/)?threejs-games(?=\/|$)/, "/$1examples");
}
// Recording details remain addressable from resources after the gallery is retired.
const demoDetailBase = "/showcase/";
/** The only declaration of routes and navigation. URL helpers use these paths. */
export const pages = {
  account: {
    path: "/account/",
    module: "routes/account.tsx",
    title: "My account",
    nav: "hidden",
  },
  privacy: {
    path: "/privacy/",
    module: "routes/privacy.tsx",
    title: "Privacy Policy",
    nav: "hidden",
  },
  submit: {
    path: "/submit/",
    module: "routes/submit.tsx",
    title: "Submit a game",
    nav: "hidden",
  },
  threejsGames: {
    path: "/threejs-games/",
    module: "routes/threejs-games.tsx",
    title: "Three.js games",
    nav: "hidden",
  },
  home: { path: "/", module: "routes/home.tsx", title: "Home", nav: "hidden" },
  resources: {
    path: "/resources/",
    module: "routes/resources.tsx",
    title: "Resources",
    nav: "primary",
  },
  examples: {
    path: "/examples/",
    module: "routes/examples.tsx",
    title: "Game examples",
    nav: "primary",
  },
  posts: {
    path: "/posts/",
    module: "routes/posts.tsx",
    title: "Social showcase",
    nav: "primary",
  },
  papers: {
    path: "/papers/",
    module: "routes/papers.tsx",
    title: "Papers",
    nav: "primary",
  },
  paperIndex: {
    path: "/papers/index/",
    module: "routes/paper-index.tsx",
    title: "Paper title index",
    nav: "hidden",
  },
  agents: {
    path: "/agents/",
    module: "routes/agents.tsx",
    title: "Agent toolkit",
    nav: "secondary",
  },
  research: {
    path: "/research/",
    module: "routes/research.tsx",
    title: "Repository research",
    nav: "secondary",
  },
  testing: {
    path: "/testing/",
    module: "routes/testing.tsx",
    title: "Testing library",
    nav: "secondary",
  },
} as const;
export type PageId = keyof typeof pages;
export const detailRoutes = [
  {
    id: "threejs-game-detail",
    path: "/threejs-games/:gameId",
    param: "gameId",
    kinds: ["threejs-game"],
    module: "routes/threejs-games.tsx",
  },
  {
    id: "resource-detail",
    path: "/resources/:resourceId",
    param: "resourceId",
    kinds: ["resource"],
    module: "routes/content.tsx",
  },
  {
    id: "example-detail",
    path: "/examples/:exampleId",
    param: "exampleId",
    kinds: ["example", "foundation", "threejs-game"],
    module: "routes/content.tsx",
  },
  {
    id: "agent-detail",
    path: "/agents/:agentId",
    param: "agentId",
    kinds: ["agent"],
    module: "routes/content.tsx",
  },
  {
    id: "test-detail",
    path: "/testing/:testingId",
    param: "testingId",
    kinds: ["testing"],
    module: "routes/content.tsx",
  },
  {
    id: "demo-detail",
    path: `${demoDetailBase}:demoId`,
    param: "demoId",
    kinds: ["demo"],
    module: "routes/content.tsx",
  },
  {
    id: "research-detail",
    path: "/research/*",
    param: "*",
    kinds: ["repository-research"],
    module: "routes/content.tsx",
  },
] as const;
export const searchIndexRoutes = [
  {
    id: "search-index",
    path: "/search-index.json",
    module: "routes/search-index.ts",
  },
  {
    id: "search-quick-index",
    path: "/search-quick-index.json",
    module: "routes/search-index.ts",
  },
] as const;
export const gameCatalogRoute = {
  id: "game-catalog-data",
  path: "/examples/catalog.json",
  module: "routes/game-catalog-data.ts",
} as const;
export const gameSearchRoute = {
  id: "game-search-data",
  path: "/examples/search.json",
  module: "routes/game-search-data.ts",
} as const;
export const paperCatalogRoute = {
  id: "paper-catalog-data",
  path: "/papers/catalog.json",
  module: "routes/paper-catalog-data.ts",
} as const;
export const resourceCatalogRoute = {
  id: "resource-catalog-data",
  path: "/resources/catalog.json",
  module: "routes/resource-catalog-data.ts",
} as const;
export const researchCatalogRoute = {
  id: "research-catalog-data",
  path: "/research/catalog.json",
  module: "routes/research-catalog-data.ts",
} as const;
export const systemRoutes = [
  ...searchIndexRoutes,
  gameCatalogRoute,
  gameSearchRoute,
  paperCatalogRoute,
  resourceCatalogRoute,
  researchCatalogRoute,
  { id: "not-found", path: "*", module: "routes/not-found.tsx" },
] as const;
export const navigation = Object.entries(pages)
  .map(([id, definition]) => ({ id: id as PageId, ...definition }))
  .filter((page) => page.nav !== "hidden");
export const url = {
  paper: (id: string) => `${pages.paperIndex.path}#${encodeURIComponent(id)}`,
  threejsGame: (id: string) =>
    `${pages.examples.path}${encodeURIComponent(id)}/`,
  page: (id: PageId) => pages[id].path,
  resource: (id: string) => `${pages.resources.path}${encodeURIComponent(id)}/`,
  example: (id: string) => `${pages.examples.path}${encodeURIComponent(id)}/`,
  agent: (id: string) => `${pages.agents.path}${encodeURIComponent(id)}/`,
  testing: (id: string) => `${pages.testing.path}${encodeURIComponent(id)}/`,
  testingPack: (id: string) =>
    `${pages.testing.path}#pack-${encodeURIComponent(id)}`,
  demo: (id: string) => `${demoDetailBase}${encodeURIComponent(id)}/`,
  path: (id: string) => `/paths/${encodeURIComponent(id)}/`,
  step: (track: string, id: string) =>
    `/paths/${encodeURIComponent(track)}/#${encodeURIComponent(id)}`,
  collection: (id: string) =>
    `${pages.examples.path}#collection-${encodeURIComponent(id)}`,
  socialPost: (id: string) => `${pages.posts.path}#${encodeURIComponent(id)}`,
  research: (repository: string) =>
    `${pages.research.path}${repository.split("/").map(encodeURIComponent).join("/")}/`,
};
export const tracks = {
  "2d": {
    title: "Build a 2D game",
    description:
      "A small, repeatable path from a game brief to a distributable build.",
  },
  "3d": {
    title: "Build a 3D game",
    description:
      "Start with one space, establish a working loop, and prepare game-ready assets.",
  },
  world: {
    title: "Explore code world models",
    description:
      "Define state and actions, connect rendering, and test what persists.",
  },
} as const satisfies Record<Dimension, { title: string; description: string }>;
