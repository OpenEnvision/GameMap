import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { loadContent } from "../lib/content.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const bundle = await build({
  stdin: {
    contents:
      "export { heroActions, researchReturnPath } from './website/app/components/content'; export { presentFields, repositoryResearchFields } from './website/content/fields'; export { researchSnapshotKind } from './website/content/research-evidence';",
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  write: false,
  platform: "node",
  format: "cjs",
  define: { "import.meta.env.BASE_URL": JSON.stringify("/") },
  logLevel: "silent",
});
const module = { exports: {} };
new Function("require", "module", "exports", bundle.outputFiles[0].text)(
  createRequire(new URL("../../package.json", import.meta.url)),
  module,
  module.exports,
);
const {
  heroActions,
  presentFields,
  repositoryResearchFields,
  researchReturnPath,
  researchSnapshotKind,
} = module.exports;
const { registry, sources, localizedRegistry, localizedPath } =
  await loadContent();
const inventory = sources.repositoryResearch;
const identity = (value) => value;
const entryFor = (data) => ({
  kind: "repository-research",
  key: `repository-research:${data.requested_repo}`,
  data,
  blocks: presentFields(
    data,
    repositoryResearchFields,
    data.requested_repo,
    sources,
  ),
});

const normalizedSource = (value) =>
  value.replace(
    /^(https:\/\/(?:github\.com\/|api\.github\.com\/repos\/))([^/]+\/[^/?#]+)/i,
    (_, prefix, repo) => prefix + repo.toLowerCase(),
  );
let apiEvidence = 0;
for (const row of inventory.records) {
  const entry = entryFor(row);
  const actions = heroActions(entry, identity);
  assert.equal(actions[0].label, "Open repository");
  assert.equal(actions[0].icon, "code");
  assert.equal(
    actions[0].href,
    `https://github.com/${row.canonical_repo || row.requested_repo}`,
  );
  assert.ok(
    !actions.some(({ href }) => href.startsWith("https://api.github.com/")),
  );
  const evidence = entry.blocks.find(
    ({ field }) => field === "source_urls",
  ).items;
  assert.deepEqual(
    evidence.map(({ url }) => normalizedSource(url)),
    [...new Set(row.source_urls.map(normalizedSource))],
  );
  for (const source of evidence) {
    assert.ok(source.label && !/^Source \d+$/.test(source.label));
    if (source.url.startsWith("https://api.github.com/")) {
      assert.match(source.label, /\(API\)$/);
      apiEvidence++;
    }
  }
  const checked = entry.blocks.filter(({ field }) => field === "checked_at");
  assert.equal(checked.length, 1);
  assert.equal(checked[0].value, row.checked_at);
  assert.equal(checked[0].section, "provenance");
  for (const field of ["inspection_scope", "disposition", "availability"]) {
    const block = entry.blocks.find((block) => block.field === field);
    assert.ok(block?.value);
    assert.ok(
      !block.value.includes("_"),
      `${row.requested_repo}: raw ${field} code leaked`,
    );
    assert.equal(block.section, "guidance");
  }
}

const lb2 = registry.require("repository-research", "LBALab/lba2remake");
const versionLinks = (entry) =>
  entry.blocks.find(
    ({ field, type }) => field === "revision" && type === "links",
  )?.items ?? [];
assert.equal(researchSnapshotKind(lb2.data), "file");
assert.deepEqual(versionLinks(lb2), [
  {
    label: "Reviewed README content (GitHub API)",
    url: "https://api.github.com/repos/LBALab/lba2remake/git/blobs/d228c75c1e9fc727a2fd8d50421610f002fd15b9",
    note: "GitHub returns the saved file as Base64 in a JSON response.",
  },
]);
assert.deepEqual(
  lb2.blocks
    .find(({ field }) => field === "source_urls")
    .items.map(({ label }) => label),
  ["GitHub repository metadata (API)", "README.md"],
);

const cadle = registry.require("repository-research", "Humpalumps/Cadle");
assert.equal(researchSnapshotKind(cadle.data), "commit");
assert.deepEqual(versionLinks(cadle), [
  {
    label: "Reviewed commit",
    url: "https://github.com/Humpalumps/Cadle/commit/ea0da62549980816a6a27e08b75808b1f56d70e7",
  },
]);
assert.deepEqual(
  cadle.blocks
    .find(({ field }) => field === "source_urls")
    .items.map(({ label }) => label),
  ["README.md", "CLAUDE.md", "LICENSE", "NOTICE"],
);

const optionalSnapshot = entryFor({
  ...lb2.data,
  revision: null,
  source_urls: [],
  readme_blob_sha: lb2.data.revision.sha,
});
assert.equal(researchSnapshotKind(optionalSnapshot.data), "file");
assert.deepEqual(versionLinks(optionalSnapshot), versionLinks(lb2));
const untypedSnapshot = entryFor({
  ...optionalSnapshot.data,
  revision: { sha: lb2.data.revision.sha },
  readme_blob_sha: null,
});
assert.equal(researchSnapshotKind(untypedSnapshot.data), "none");
assert.deepEqual(versionLinks(untypedSnapshot), []);
const linkedBlob = entryFor({
  ...untypedSnapshot.data,
  source_urls: versionLinks(lb2).map(({ url }) => url),
});
assert.equal(researchSnapshotKind(linkedBlob.data), "file");
assert.deepEqual(versionLinks(linkedBlob), []);
const blobInCommitPosition = entryFor({
  ...lb2.data,
  source_urls: [
    `https://github.com/LBALab/lba2remake/blob/${lb2.data.revision.sha}/README.md`,
  ],
});
assert.equal(researchSnapshotKind(blobInCommitPosition.data), "file");
assert.deepEqual(versionLinks(blobInCommitPosition), versionLinks(lb2));

const relatedLink = (entry) =>
  entry.blocks
    .find(({ field }) => field === "related_existing_entries")
    .items[0].items.find(({ type }) => type === "link").url;
const zh = localizedRegistry(registry, "zh");
assert.equal(
  relatedLink(registry.require("repository-research", "THUSI-Lab/GameDojo")),
  "/papers/index/#paper-arxiv-2611-30771",
);
assert.equal(
  relatedLink(zh.require("repository-research", "THUSI-Lab/GameDojo")),
  "/zh/papers/index/#paper-arxiv-2611-30771",
);
assert.equal(
  relatedLink(
    registry.require(
      "repository-research",
      "IdoCohen560/claude-unity-game-studio",
    ),
  ),
  "/agents/claude-code-game-studios/",
);

const listState = {
  researchSearch:
    "?q=game+agent&topic=agents&snapshot=pinned&page=2&next=//example.org",
};
assert.equal(
  researchReturnPath(listState),
  "/research/?q=game+agent&topic=agents&snapshot=pinned&page=2",
);
assert.equal(
  localizedPath(researchReturnPath(listState), "zh"),
  "/zh/research/?q=game+agent&topic=agents&snapshot=pinned&page=2",
);
assert.equal(
  researchReturnPath({ researchSearch: "//example.org?q=anything" }),
  undefined,
);
assert.equal(
  researchReturnPath({ researchSearch: "?page=2#untrusted" }),
  undefined,
);
assert.equal(
  researchReturnPath({ researchSearch: "?next=https://example.org" }),
  undefined,
);

const fixture = inventory.records[0];
for (const [kind, icon, label] of [
  ["playable", "play", "Play game"],
  ["download", "download", "Download game"],
]) {
  const entry = entryFor({
    ...fixture,
    game_access: {
      title: "Reviewed game build",
      track: "3d",
      engine: "WebGL",
      kind,
      url: `https://example.org/game/${kind}/`,
      source_url: "https://github.com/example/game/blob/main/README.md",
      checked_at: "2026-11-24",
      note: "Source-linked build; not executed.",
    },
  });
  assert.deepEqual(heroActions(entry, identity)[1], {
    href: entry.data.game_access.url,
    label,
    icon,
  });
}
assert.equal(
  heroActions(entryFor({ ...fixture, canonical_repo: null }), identity)[0].href,
  `https://github.com/${fixture.requested_repo}`,
);
assert.equal(
  heroActions(
    entryFor({ ...fixture, canonical_repo: "new-owner/current-repo" }),
    identity,
  )[0].href,
  "https://github.com/new-owner/current-repo",
);
assert.equal(
  entryFor({
    ...fixture,
    inspection_scope: "future_scope_reviewed",
  }).blocks.find(({ field }) => field === "inspection_scope").value,
  "Future scope reviewed",
);
assert.equal(
  entryFor({
    ...fixture,
    inspection_scope: "Historical free-form review note.",
  }).blocks.find(({ field }) => field === "inspection_scope").value,
  "Historical free-form review note.",
);

assert.deepEqual(
  heroActions(registry.require("resource", "git-lfs"), identity)[0],
  { href: "https://git-lfs.com/", label: "Project website", icon: "link" },
);
assert.deepEqual(
  heroActions(
    {
      kind: "example",
      blocks: [
        {
          field: "demo",
          type: "links",
          label: "Playable demo",
          items: [{ label: "Play", url: "https://example.org/play/" }],
        },
        {
          field: "source",
          type: "links",
          label: "Source",
          items: [{ label: "Source", url: "https://github.com/example/game" }],
        },
      ],
    },
    identity,
  ),
  [
    { href: "https://example.org/play/", label: "Play", icon: "play" },
    { href: "https://github.com/example/game", label: "Source", icon: "code" },
  ],
);

console.log(
  `Research-detail regressions passed: ${inventory.records.length} repository entrances, ${apiEvidence} labeled API links, typed commit/blob snapshots, localized related links and preserved navigation.`,
);
