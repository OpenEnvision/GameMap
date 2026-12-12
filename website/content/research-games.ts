import { hasGameMakingOf, originalGameLink, type ContentEntry } from "./models";

type ResearchEntry = ContentEntry<"repository-research">;
type NativeGameEntry =
  | ContentEntry<"example">
  | ContentEntry<"foundation">
  | ContentEntry<"threejs-game">;
const nativeSource = (entry: NativeGameEntry) =>
  entry.kind === "threejs-game"
    ? entry.data.repository_url
    : entry.data.source.url;
const nativeBuild = (entry: NativeGameEntry) => originalGameLink(entry)?.url;
export type ResearchGame = ResearchEntry & {
  data: ResearchEntry["data"] & {
    game_access: NonNullable<ResearchEntry["data"]["game_access"]>;
  };
};

export function githubRepositoryIdentity(value: string, allowNested = false) {
  try {
    const url = new URL(value);
    if (
      !/^https?:$/.test(url.protocol) ||
      !/^(?:www\.)?github\.com$/i.test(url.hostname)
    )
      return undefined;
    const [owner, repo, ...path] = url.pathname
      .split("/")
      .filter(Boolean)
      .map(decodeURIComponent);
    if (!owner || !repo) return undefined;
    const branchRoot = path.length === 2 && path[0] === "tree";
    if (!allowNested && path.length > 0 && !branchRoot) return undefined;
    if (!/^[\w-]+$/.test(owner) || !/^[\w.-]+$/.test(repo)) return undefined;
    return `${owner}/${repo.replace(/\.git$/i, "")}`.toLowerCase();
  } catch {
    return undefined;
  }
}
function buildIdentity(value: string) {
  const url = new URL(value);
  url.pathname = url.pathname.replace(/\/+$/, "") || "/";
  for (const key of [...url.searchParams.keys()])
    if (key.startsWith("utm_")) url.searchParams.delete(key);
  url.searchParams.sort();
  return url.href;
}

// A title alone cannot identify a game. Require both the same deployment and
// the same source repository, preserving distinct demos in a monorepo.
export function gameListingAliases(examples: NativeGameEntry[]) {
  const groups = new Map<string, NativeGameEntry[]>();
  for (const entry of examples) {
    const link = originalGameLink(entry);
    const repo = githubRepositoryIdentity(nativeSource(entry), true);
    if (!link || !repo) continue;
    const key = repo + "\n" + buildIdentity(link.url);
    const group = groups.get(key);
    if (group) group.push(entry);
    else groups.set(key, [entry]);
  }
  const priority = (entry: NativeGameEntry) =>
    (hasGameMakingOf(entry) ? 8 : 0) +
    (originalGameLink(entry)?.kind === "playable" ? 4 : 0) +
    (entry.kind === "example" && entry.data.source.scope === "complete-project"
      ? 2
      : 0) +
    (entry.blocks.some(({ type }) => type === "image") ? 1 : 0);
  const aliases = new Map<string, NativeGameEntry>();
  const titles = new Map<string, string[]>();
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const [primary, ...other] = group.sort(
      (a, b) => priority(b) - priority(a) || a.key.localeCompare(b.key),
    );
    for (const entry of other) aliases.set(entry.key, primary);
    titles.set(primary.key, [
      ...new Set(
        other
          .map(({ title }) => title)
          .filter((title) => title !== primary.title),
      ),
    ]);
  }
  return { aliases, titles };
}

/** Opt-in source-reviewed game builds only; no URL guessing or source-only promotion. */
export function researchGamesForExamples(
  research: ResearchEntry[],
  examples: NativeGameEntry[],
): ResearchGame[] {
  const repositories = new Set(
    examples
      .map((entry) => githubRepositoryIdentity(nativeSource(entry)))
      .filter(Boolean),
  );
  const builds = new Set(
    examples
      .map(nativeBuild)
      .filter((value): value is string => Boolean(value))
      .map(buildIdentity),
  );
  const selected: ResearchGame[] = [];
  for (const entry of research) {
    const access = entry.data.game_access;
    if (
      !access ||
      entry.data.review_status !== "source-reviewed" ||
      entry.data.disposition === "unavailable" ||
      entry.data.availability === "unavailable"
    )
      continue;
    const identities = [entry.data.requested_repo, entry.data.canonical_repo]
      .filter((repo): repo is string => Boolean(repo))
      .map((repo) => repo.toLowerCase());
    const build = buildIdentity(access.url);
    if (identities.some((repo) => repositories.has(repo)) || builds.has(build))
      continue;
    identities.forEach((repo) => repositories.add(repo));
    builds.add(build);
    selected.push(entry as ResearchGame);
  }
  return selected;
}

/** Keep the research listing disjoint from examples without deleting its evidence records. */
export function researchNotInExamples(
  research: ResearchEntry[],
  examples: NativeGameEntry[],
): ResearchEntry[] {
  const listed = researchExampleListings(research, examples);
  return research.filter((entry) => !listed.has(entry.key));
}

/** Resolve the actual example card representing a research record, including aliases. */
export function researchExampleListings(
  research: ResearchEntry[],
  examples: NativeGameEntry[],
) {
  type ListedGame = NativeGameEntry | ResearchGame;
  const repositories = new Map<string, ListedGame>();
  const builds = new Map<string, ListedGame>();
  for (const entry of [
    ...examples,
    ...researchGamesForExamples(research, examples),
  ]) {
    const identities =
      entry.kind !== "repository-research"
        ? [githubRepositoryIdentity(nativeSource(entry))]
        : [entry.data.requested_repo, entry.data.canonical_repo];
    for (const repo of identities)
      if (repo && !repositories.has(repo.toLowerCase()))
        repositories.set(repo.toLowerCase(), entry);
    const buildUrl =
      entry.kind !== "repository-research"
        ? nativeBuild(entry)
        : entry.data.game_access.url;
    if (buildUrl) {
      const build = buildIdentity(buildUrl);
      if (!builds.has(build)) builds.set(build, entry);
    }
  }
  const listed = new Map<string, ListedGame>();
  for (const entry of research) {
    let target = [entry.data.requested_repo, entry.data.canonical_repo]
      .map((repo) => (repo ? repositories.get(repo.toLowerCase()) : undefined))
      .find((value) => value !== undefined);
    if (!target && entry.data.game_access)
      target = builds.get(buildIdentity(entry.data.game_access.url));
    if (target) listed.set(entry.key, target);
  }
  return listed;
}
