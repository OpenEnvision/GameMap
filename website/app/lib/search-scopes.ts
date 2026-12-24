export const searchScopes = [
  ["all", "Entire site"],
  ["tools", "Tools"],
  ["games", "Games"],
  ["papers", "Papers"],
  ["repositories", "Repositories"],
] as const;

export type SearchScope = (typeof searchScopes)[number][0];

const kindsByScope: Record<Exclude<SearchScope, "all">, readonly string[]> = {
  tools: ["resource", "agent", "testing", "testing-pack", "demo"],
  games: ["example", "foundation", "threejs-game", "collection", "social-post"],
  papers: ["paper"],
  repositories: ["repository-research"],
};

// A cached index can contain kinds whose routes have been retired.
const searchableKinds = new Set(Object.values(kindsByScope).flat());

export function searchKindInScope(kind: string, scope: SearchScope) {
  return scope === "all"
    ? searchableKinds.has(kind)
    : kindsByScope[scope].includes(kind);
}
