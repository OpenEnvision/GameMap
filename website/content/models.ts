import type { PayloadModels } from "./contracts";
import gameLinkReview from "./original-game-link-review.json";
// Archived snapshots can contain documents, but they have no public UI.
export type ContentModels = Omit<PayloadModels, "document">;
export type RepositoryResearchRecord = PayloadModels["repository-research"];
export type PathContent = PayloadModels["path"];
export type DemoContent = PayloadModels["demo"];
export type ContentKind = keyof ContentModels;

export function isThreejsaiReference(game: ContentModels["example"]) {
  return (
    game.demo.kind === "reference" &&
    game.intake?.dataset === "ThreeJSAI games and driving directories"
  );
}

export interface ContentKindDefinition {
  label: string;
  plural: string;
  page: import("./site").PageId;
  owner: "database" | "git";
  schemaVersion: number;
  validatorKey: string;
}
/** UI, import, and database registry checks share these versioned kind declarations. */
export const contentKinds = {
  paper: {
    label: "Paper",
    plural: "Papers",
    page: "papers",
    owner: "database",
    schemaVersion: 1,
    validatorKey: "gamemap.paper",
  },
  "threejs-game": {
    label: "Three.js game",
    plural: "Three.js games",
    page: "examples",
    owner: "database",
    schemaVersion: 4,
    validatorKey: "gamemap.threejs-game",
  },
  resource: {
    label: "Resource",
    plural: "Resources",
    page: "resources",
    owner: "database",
    schemaVersion: 3,
    validatorKey: "gamemap.resource",
  },
  example: {
    label: "Game example",
    plural: "Game examples",
    page: "examples",
    owner: "database",
    schemaVersion: 8,
    validatorKey: "gamemap.example",
  },
  foundation: {
    label: "Engine foundation",
    plural: "Engine foundations",
    page: "examples",
    owner: "database",
    schemaVersion: 4,
    validatorKey: "gamemap.foundation",
  },
  agent: {
    label: "Agent resource",
    plural: "Agent toolkit",
    page: "agents",
    owner: "database",
    schemaVersion: 2,
    validatorKey: "gamemap.agent",
  },
  testing: {
    label: "Testing resource",
    plural: "Testing library",
    page: "testing",
    owner: "database",
    schemaVersion: 1,
    validatorKey: "gamemap.testing",
  },
  "testing-pack": {
    label: "Testing starter",
    plural: "Testing starter tasks",
    page: "testing",
    owner: "database",
    schemaVersion: 2,
    validatorKey: "gamemap.testing-pack",
  },
  "repository-research": {
    label: "Repository research record",
    plural: "Repository research",
    page: "research",
    owner: "database",
    schemaVersion: 3,
    validatorKey: "gamemap.repository-research",
  },
  path: {
    label: "Development path",
    plural: "Development paths",
    page: "resources",
    owner: "database",
    schemaVersion: 1,
    validatorKey: "gamemap.path",
  },
  step: {
    label: "Path step",
    plural: "Steps & checkpoints",
    page: "resources",
    owner: "database",
    schemaVersion: 2,
    validatorKey: "gamemap.step",
  },
  demo: {
    label: "Project demo",
    plural: "Project demos",
    page: "resources",
    owner: "database",
    schemaVersion: 2,
    validatorKey: "gamemap.demo",
  },
  collection: {
    label: "Discovery collection",
    plural: "Community discovery",
    page: "examples",
    owner: "database",
    schemaVersion: 1,
    validatorKey: "gamemap.collection",
  },
  "social-post": {
    label: "Social showcase",
    plural: "Social showcase",
    page: "posts",
    owner: "git",
    schemaVersion: 1,
    validatorKey: "gamemap.social-post",
  },
} as const satisfies Record<ContentKind, ContentKindDefinition>;

type TextBlock = {
  type: "title" | "lead" | "text";
  label?: string;
  value: string;
};
type ListBlock = {
  type: "list";
  label: string;
  items: string[];
  ordered?: boolean;
};
type LinkBlock = {
  type: "links";
  label: string;
  items: {
    label: string;
    url: string;
    note?: string;
    noteLanguage?: "en" | "zh";
  }[];
};
type ImageBlock = {
  type: "image";
  label: string;
  src: string;
  alt: string;
  source?: string;
  credit?: string;
  width?: number;
  height?: number;
  localizations?: { zh: { alt: string; caption: string; sourceHash: string } };
};
type VideoBlock = {
  type: "video";
  label: string;
  src: string;
  poster?: string;
  aspectRatio?: number;
  mobile?: DemoContent["mobilePreview"];
};
export type Fact =
  | { type: "text"; label: string; value: string }
  | { type: "link"; label: string; url: string }
  | { type: "group"; label: string; items: Fact[] };
type FactsBlock = { type: "facts"; label: string; items: Fact[] };
export type BlockValue =
  TextBlock | ListBlock | LinkBlock | ImageBlock | VideoBlock | FactsBlock;
export type ContentSection =
  "intro" | "media" | "guidance" | "resources" | "provenance" | "metadata";
export type ContentBlock = BlockValue & {
  field: string;
  section?: ContentSection;
  language?: import("./locale").Locale;
};
export type FieldRule<T, K extends keyof T> =
  | { skip: string }
  | {
      section?: ContentSection;
      includeNull?: boolean;
      present: (
        value: T[K],
        record: T,
        sources?: import("./source-data").ContentSources,
      ) => (BlockValue & { section?: ContentSection })[];
    };
export type FieldRules<T> = { [K in keyof T]-?: FieldRule<T, K> };
export interface BaseContent<K extends ContentKind> {
  key: `${K}:${string}`;
  id: string;
  kind: K;
  title: string;
  description: string;
  url: string;
  collectionUrl: string;
  locale?: import("./locale").Locale;
  originalTitle?: string;
  descriptionLanguage?: import("./locale").Locale;
  blocks: ContentBlock[];
  source: string;
  data: ContentModels[K];
}
export type ContentEntry<K extends ContentKind = ContentKind> = {
  [P in K]: BaseContent<P>;
}[K];

/** The source inventory includes development plans with no public destination. */
export function isSiteEntry(entry: ContentEntry) {
  return entry.kind !== "path" && entry.kind !== "step";
}

export type OriginalGameLink = {
  kind: "playable" | "download" | "reference";
  url: string;
};

const reviewedGameLinks = new Map<string, OriginalGameLink>(
  Object.entries(gameLinkReview.confirmed).map(([key, entry]) => {
    const kind = "kind" in entry ? entry.kind : undefined;
    return [
      key,
      {
        url: entry.url,
        kind: kind === "download" || kind === "playable" ? kind : "reference",
      },
    ];
  }),
);

function isPublishedGameDownload(value: string) {
  const { hostname, pathname } = new URL(value);
  if (hostname === "codeload.github.com") return false;
  if (hostname !== "github.com") return true;
  const [, , section] = pathname.split("/").filter(Boolean);
  // A checkout archive or a README can document how to build a game locally.
  return Boolean(
    section && section !== "archive" && !/\.md\/?$/i.test(pathname),
  );
}

/** Older snapshots use "download" for both built games and source packages.
 * Keep their original URLs and run instructions, but never advertise a source
 * archive or setup guide as a downloadable build. */
export function displayedGameDemo(demo: ContentModels["example"]["demo"]) {
  if (demo.kind !== "download" || isPublishedGameDownload(demo.url))
    return demo;
  const archive = /\/archive\/|^https:\/\/codeload\.github\.com\//i.test(
    demo.url,
  );
  return {
    ...demo,
    kind: "source" as const,
    label: archive ? "Source archive" : "Local build instructions",
  };
}

export function hasGameMakingOf(entry: ContentEntry) {
  if (entry.kind !== "example") return false;
  const { category, intake, evidence } = entry.data;
  if (category === "ai-assisted" || category === "ai-generated") return true;
  // A curated community project can also document its development tools.
  // A bulk directory tag or an in-game AI feature alone is insufficient.
  return (
    category === "community" &&
    !intake &&
    !!evidence &&
    entry.blocks.some((block) => block.field === "attribution")
  );
}

export function originalGameLink(
  entry: ContentEntry,
): OriginalGameLink | undefined {
  const reviewed = reviewedGameLinks.get(entry.key);
  if (entry.kind === "threejs-game") {
    if (reviewed) return reviewed;
    const url = entry.data.demo.url;
    return url && !Object.hasOwn(gameLinkReview.unavailable, url)
      ? { kind: "reference", url }
      : undefined;
  }
  if (entry.kind === "repository-research") {
    const access = entry.data.game_access;
    return (
      access && {
        kind: access.kind,
        url: access.url,
      }
    );
  }
  if (entry.kind === "example" || entry.kind === "foundation") {
    const demo = entry.data.demo;
    if (reviewed?.kind === "playable" && demo.kind === "download")
      return reviewed;
    if (
      demo.kind === "playable" ||
      demo.kind === "reference" ||
      (demo.kind === "download" && isPublishedGameDownload(demo.url))
    )
      return { kind: demo.kind, url: demo.url };
    const release =
      entry.kind === "example"
        ? entry.data.distribution?.find(
            ({ kind, url }) =>
              kind === "playable" || isPublishedGameDownload(url),
          )
        : undefined;
    if (release) return { kind: release.kind, url: release.url };
    return reviewed;
  }
}

export interface ContentRegistry {
  entries: readonly ContentEntry[];
  get<K extends ContentKind>(kind: K, id: string): ContentEntry<K> | undefined;
  require<K extends ContentKind>(kind: K, id: string): ContentEntry<K>;
  all<K extends ContentKind>(kind: K): ContentEntry<K>[];
  byKey(key: string): ContentEntry | undefined;
  gameLinkFor(entry: ContentEntry): OriginalGameLink | undefined;
  gameRedirectFor(entry: ContentEntry): OriginalGameLink | undefined;
  gameAliasFor(entry: ContentEntry): string | undefined;
  gameTitlesFor(entry: ContentEntry): readonly string[];
  collectionDiscoveryFor(entry: ContentEntry): {
    key: string;
    url: string;
    collectionUrl: string;
  };
  examplesFor(ref: { kind: "resource"; id: string }): ContentEntry<"example">[];
  demosFor(resourceId: string): ContentEntry<"demo">[];
  attributionFor(
    exampleId: string,
  ): readonly import("../src/data/agentGameTypes").AttributionAgentId[];
}
