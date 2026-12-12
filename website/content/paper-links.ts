import type { ContentEntry } from "./models";

type PaperData = ContentEntry<"paper">["data"];
type PaperAccess = PaperData["access"];

export type PaperLinkSources = Pick<PaperData, "arxivId" | "url" | "pdfUrl"> & {
  access: {
    repositories: readonly Pick<
      PaperAccess["repositories"][number],
      "url" | "kind"
    >[];
    projects: readonly Pick<PaperAccess["projects"][number], "url">[];
  };
};

type PaperLinks = Readonly<{ github?: string; arxiv?: string }>;

function webUrl(value: string) {
  try {
    const url = new URL(value);
    if (
      (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username &&
      !url.password &&
      !url.port
    )
      return url;
  } catch {
    // Only declared HTTP or HTTPS URLs can provide public links.
  }
  return undefined;
}

const nonRepositoryPaths = new Set([
  "about",
  "advisories",
  "apps",
  "collections",
  "enterprise",
  "events",
  "explore",
  "features",
  "issues",
  "login",
  "marketplace",
  "new",
  "notifications",
  "orgs",
  "pricing",
  "pulls",
  "search",
  "security",
  "settings",
  "signup",
  "sponsors",
  "topics",
  "users",
]);

function githubRepository(value: string) {
  const url = webUrl(value);
  if (!url || !/^(?:www\.)?github\.com$/.test(url.hostname)) return undefined;
  const [, owner, repository] = url.pathname.split("/");
  if (
    !/^[a-z\d][a-z\d-]*$/i.test(owner || "") ||
    !/^[a-z\d_.-]+$/i.test(repository || "") ||
    nonRepositoryPaths.has(owner.toLowerCase())
  )
    return undefined;
  url.protocol = "https:";
  url.hostname = "github.com";
  return url.href;
}

const arxivId =
  /^((?:\d{2}(?:0[1-9]|1[0-2])\.\d{4,5}|[a-z-]+(?:\.[a-z-]+)?\/\d{2}(?:0[1-9]|1[0-2])\d{3}))(v[1-9]\d*)?$/i;

export function paperArxivIdentifier(value: string) {
  const input = value.trim();
  const url = webUrl(
    /^(?:(?:www|export)\.)?arxiv\.org\//i.test(input)
      ? `https://${input}`
      : input,
  );
  const candidate = url
    ? /^(?:(?:www|export)\.)?arxiv\.org$/.test(url.hostname)
      ? /^\/(?:abs|pdf|html)\/(.+?)\/?$/
          .exec(url.pathname)?.[1]
          ?.replace(/\.pdf$/i, "")
      : undefined
    : input.replace(/^arxiv:\s*/i, "");
  const match = candidate && arxivId.exec(candidate);
  if (!match) return undefined;
  return { id: match[1], version: match[2]?.toLowerCase() ?? "" };
}

const cache = new WeakMap<PaperLinkSources, PaperLinks>();

/** Only the record's explicit project, repository, and primary source fields. */
export function paperLinksFor(data: PaperLinkSources): PaperLinks {
  const cached = cache.get(data);
  if (cached) return cached;
  const repositories = data.access.repositories.flatMap(({ kind, url }) => {
    const href = githubRepository(url);
    return href ? [{ kind, href }] : [];
  });
  const github =
    repositories.find(
      ({ kind }) => kind === "implementation" || kind === "partial",
    )?.href ??
    repositories[0]?.href ??
    data.access.projects
      .map(({ url }) => githubRepository(url))
      .find(Boolean) ??
    githubRepository(data.url);
  const preprint = [data.arxivId, data.url, data.pdfUrl]
    .map((value) => value && paperArxivIdentifier(value))
    .find(Boolean);
  const arxiv = preprint
    ? `https://arxiv.org/abs/${preprint.id}${preprint.version}`
    : undefined;
  const links = { github, arxiv };
  cache.set(data, links);
  return links;
}
