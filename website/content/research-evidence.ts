import type { ContentModels } from "./models";

type RepositoryEvidence = Pick<
  ContentModels["repository-research"],
  | "requested_repo"
  | "canonical_repo"
  | "revision"
  | "readme_blob_sha"
  | "source_urls"
>;
type EvidenceLink = { label: string; url: string; note?: string };

const shaPattern = /^[a-f0-9]{40}$/i;
const commitKinds = new Set([
  "commit",
  "default_branch",
  "default-branch-head",
]);
const blobKinds = new Set(["git_blob", "readme_blob_sha"]);
export const researchVersionLabels = {
  commit: "Reviewed commit",
  file: "Reviewed file snapshot",
  none: "Unpinned evidence",
} as const;

function githubSource(value: string) {
  const { hostname, pathname } = new URL(value);
  const segments = pathname.split("/").filter(Boolean);
  if (hostname === "api.github.com" && segments[0] === "repos") {
    const [, owner, repository, ...path] = segments;
    return { hostname, owner, repository, path };
  }
  if (hostname === "github.com" || hostname === "raw.githubusercontent.com") {
    const [owner, repository, ...path] = segments;
    return { hostname, owner, repository, path };
  }
  return undefined;
}

function snapshotInSource(value: string) {
  const source = githubSource(value);
  if (!source) return undefined;
  const { hostname, path } = source;
  const [type, ref, sha] = path;
  if (hostname === "api.github.com" && type === "git" && ref === "blobs")
    return shaPattern.test(sha) ? ({ kind: "file", sha } as const) : undefined;
  const commit =
    hostname === "raw.githubusercontent.com"
      ? type
      : (hostname === "github.com" &&
            ["blob", "tree", "commit"].includes(type)) ||
          (hostname === "api.github.com" && type === "commits")
        ? ref
        : hostname === "api.github.com" && type === "git" && ref === "commits"
          ? sha
          : undefined;
  return commit && shaPattern.test(commit)
    ? ({ kind: "commit", sha: commit } as const)
    : undefined;
}

function recordedSnapshots(record: RepositoryEvidence) {
  const revision = record.revision;
  const recordedSha = typeof revision === "string" ? revision : revision?.sha;
  const kind = typeof revision === "object" ? revision?.kind : undefined;
  const readmeSha = record.readme_blob_sha;
  const fileShas = [
    readmeSha,
    blobKinds.has(kind ?? "") ? recordedSha : null,
  ].flatMap((sha) => (sha && shaPattern.test(sha) ? [sha.toLowerCase()] : []));
  const sources = record.source_urls.map(snapshotInSource);
  const sourceCommit = sources.find(
    (source) =>
      source?.kind === "commit" && !fileShas.includes(source.sha.toLowerCase()),
  );
  const sourceFile = sources.some((source) => source?.kind === "file");
  const commit =
    recordedSha &&
    shaPattern.test(recordedSha) &&
    !fileShas.includes(recordedSha.toLowerCase()) &&
    (commitKinds.has(kind ?? "") ||
      (typeof revision === "string" &&
        sources.some(
          (source) =>
            source?.kind === "commit" &&
            source.sha.toLowerCase() === recordedSha.toLowerCase(),
        )))
      ? recordedSha
      : undefined;
  const blob =
    recordedSha && shaPattern.test(recordedSha) && blobKinds.has(kind ?? "")
      ? {
          sha: recordedSha,
          readme:
            kind === "readme_blob_sha" ||
            /(?:^|\/)README(?:\.|$)/i.test(
              typeof revision === "object" ? (revision?.path ?? "") : "",
            ),
        }
      : readmeSha && shaPattern.test(readmeSha)
        ? { sha: readmeSha, readme: true }
        : undefined;
  return { commit, sourceCommit, blob, sourceFile };
}

export function researchSnapshotKind(record: RepositoryEvidence) {
  const { commit, sourceCommit, blob, sourceFile } = recordedSnapshots(record);
  if (commit || sourceCommit) return "commit";
  if (blob || sourceFile) return "file";
  return "none";
}

export function researchVersionLinks(
  record: RepositoryEvidence,
): EvidenceLink[] {
  const repo = record.canonical_repo || record.requested_repo;
  if (!/^[a-z\d_.-]+\/[a-z\d_.-]+$/i.test(repo)) return [];
  const { commit, blob } = recordedSnapshots(record);
  const path = repo.split("/").map(encodeURIComponent).join("/");
  const links: EvidenceLink[] = [];
  if (commit)
    links.push({
      label: "Reviewed commit",
      url: `https://github.com/${path}/commit/${commit}`,
    });
  if (blob)
    links.push({
      label: blob.readme
        ? "Reviewed README content (GitHub API)"
        : "Reviewed file content (GitHub API)",
      url: `https://api.github.com/repos/${path}/git/blobs/${blob.sha}`,
      note: "GitHub returns the saved file as Base64 in a JSON response.",
    });
  const primary = new Set(record.source_urls.map(sourceKey));
  return links.filter(({ url }) => !primary.has(sourceKey(url)));
}

function fileName(parts: string[]) {
  return parts
    .map((part) => {
      try {
        return decodeURIComponent(part);
      } catch {
        return part;
      }
    })
    .join("/");
}

const branchFileNote = "Current branch file. Its contents may change.";

function sourceLink(value: string): EvidenceLink {
  const parsed = new URL(value);
  const source = githubSource(value);
  if (source) {
    const [type, revision, ...file] = source.path;
    if (source.hostname === "api.github.com") {
      const label = !type
        ? "GitHub repository metadata (API)"
        : type === "contents" || type === "readme"
          ? "GitHub file contents (API)"
          : type === "git" && revision === "blobs"
            ? "GitHub blob data (API)"
            : type === "commits" || (type === "git" && revision === "commits")
              ? "GitHub commit data (API)"
              : "GitHub evidence (API)";
      return { label, url: value };
    }
    if (source.hostname === "raw.githubusercontent.com" || type === "blob") {
      const name = fileName(
        source.hostname === "raw.githubusercontent.com"
          ? source.path.slice(1)
          : file,
      );
      if (name)
        return {
          label: name,
          url: value,
          ...(!snapshotInSource(value) ? { note: branchFileNote } : {}),
        };
    }
    const label =
      type === "commit"
        ? "Commit"
        : type === "pull"
          ? "Pull request"
          : type === "releases"
            ? "Release"
            : "Repository page";
    return { label, url: value };
  }
  const label =
    parsed.hostname === "huggingface.co"
      ? parsed.pathname.startsWith("/datasets/")
        ? "Dataset"
        : "Model card"
      : ["arxiv.org", "ieeexplore.ieee.org"].includes(parsed.hostname)
        ? "Research paper"
        : parsed.hostname;
  return { label, url: value };
}

function sourceKey(value: string) {
  const source = githubSource(value);
  if (!source?.owner || !source.repository) return value;
  const { hostname, owner, repository, path } = source;
  const parsed = new URL(value);
  return JSON.stringify([
    hostname,
    owner.toLowerCase(),
    repository.toLowerCase(),
    ...path,
    parsed.search,
    parsed.hash,
  ]);
}

export function researchSourceLinks(values: readonly string[]) {
  const seen = new Set<string>();
  return values.flatMap((value) => {
    const key = sourceKey(value);
    if (seen.has(key)) return [];
    seen.add(key);
    return [sourceLink(value)];
  });
}
