import assert from "node:assert/strict";
import retiredCatalogResources from "../../website/content/retired-catalog-resources.json" with { type: "json" };
import guideLibrary from "../../website/content/guide-library.json" with { type: "json" };
import guideTaxonomy from "../../website/content/guide-taxonomy.json" with { type: "json" };
import { loadContentRuntime } from "../lib/content.mjs";
import {
  catalogSegmentRule,
  loadCatalog,
  renderAwesome,
  validate,
} from "../lib/guides/catalog.mjs";
import { assertKnownSourceFiles } from "../lib/source-inventory.mjs";
import { readDocuments, preparedMarkdown } from "../lib/documents.mjs";
import {
  assertDocumentTranslation,
  applyTranslatedHeadingIds,
} from "../lib/document-translations.mjs";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";

// New array-shaped input must not silently become a public resource collection.
const unknown = "data/segments/unreviewed.json";
assert.throws(() => catalogSegmentRule(unknown, {}), /Unclassified segment/);
assert.throws(() => assertKnownSourceFiles([unknown], {}), /Unclassified data/);
assert.throws(
  () => catalogSegmentRule(unknown, { [unknown]: { exports: {} } }),
  /exports.default.kind/,
);
assert.throws(
  () =>
    catalogSegmentRule(unknown, {
      [unknown]: {
        exports: { default: { kind: "resource", shape: "metadata" } },
      },
    }),
  /array shape/,
);

const records = validate(await loadCatalog());
assert.ok(records.every(({ id }) => !retiredCatalogResources.includes(id)));
const englishCatalog = renderAwesome(records, {
  source: "docs/reference/catalog.md",
});
const chineseCatalog = renderAwesome(records, {
  source: "docs/zh/reference/catalog.md",
  locale: "zh",
});
const documents = await readDocuments();
assertDocumentTranslation(
  documents.find((page) => page.slug === "reference/catalog"),
  documents.find((page) => page.slug === "zh/reference/catalog"),
  englishCatalog,
  chineseCatalog,
  documents,
);
applyTranslatedHeadingIds(
  unified()
    .use(remarkParse)
    .use(remarkGfm)
    .parse(preparedMarkdown(chineseCatalog)),
  englishCatalog,
);
const byId = new Map(records.map((record) => [record.id, record]));
const guides = records.filter(({ collection }) => collection === "learning");
assert.equal(Object.keys(guideLibrary).length, guides.length);
const formatsByEngine = new Map();
for (const { id } of guides) {
  const guide = guideLibrary[id];
  assert.ok(guide, `${id} has no reviewed guide placement`);
  assert.ok(Object.hasOwn(guideTaxonomy.engines, guide.engine), id);
  assert.ok(Object.hasOwn(guideTaxonomy.formats, guide.format), id);
  if (guide.format === "project") assert.ok(guide.projectUrl, id);
  if (guide.projectUrl)
    assert.equal(new URL(guide.projectUrl).protocol, "https:", id);
  if (guide.format === "docs") assert.equal(guide.projectUrl, undefined, id);
  const formats = formatsByEngine.get(guide.engine) ?? new Set();
  formats.add(guide.format);
  formatsByEngine.set(guide.engine, formats);
}
for (const engine of Object.keys(guideTaxonomy.engines)) {
  if (engine === "cross-engine") continue;
  assert.deepEqual(
    formatsByEngine.get(engine),
    new Set(Object.keys(guideTaxonomy.formats)),
    `${engine} should offer documentation, tutorials and downloadable projects`,
  );
}
const sample = records[0];
assert.throws(
  () => validate([{ ...sample, collection: undefined }]),
  /Missing collection/,
);
assert.throws(
  () => validate([{ ...sample, collection: "unreviewed" }]),
  /Invalid collection/,
);
assert.throws(
  () => validate([{ ...sample, type: "paper", collection: "tools" }]),
  /research collection/,
);

const fastNoise = byId.get("fastnoise-lite");
assert.ok(fastNoise);
assert.ok(!fastNoise.stages.includes("world"));
assert.ok(!fastNoise.dimensions.includes("world"));

// Build from source segments so this regression check never needs generated files.
const runtime = await loadContentRuntime("/", {});
assert.ok(!Object.hasOwn(runtime.runtimeTaxonomy.collections, "reference"));
// Read v1-shaped payloads through both supported source entry points.
const legacyFixtures = [
  ["codex", "agents", "agent", "tools"],
  ["gamegpt", "2d", "paper", "research"],
  ["gavel", "3d", "benchmark", "research"],
  ["godot-demo-projects", "engines", "docs", "learning"],
  ["epic-developer-community", "engines", "community", "learning"],
].map(([id, category, type, expectedCollection]) => {
  const payload = { ...byId.get(id), category, type };
  delete payload.collection;
  assert.ok(
    runtime.versionedContracts.resource[1].payload.safeParse(payload).success,
  );
  assert.ok(!runtime.payloadSchemas.resource.safeParse(payload).success);
  return { payload, expectedCollection };
});
const historicalDocs = legacyFixtures.find(
  ({ payload }) => payload.type === "docs",
).payload;
const retiredV1 = { ...historicalDocs, id: "windows-ui-automation" };
const retiredV2 = {
  ...historicalDocs,
  id: "legacy-technical-reference",
  collection: "reference",
};
const oldCatalogPages = [
  { ...historicalDocs, id: "convai", category: "runtime", collection: "tools" },
  {
    ...historicalDocs,
    id: "playwright-mcp",
    category: "testing",
    collection: "tools",
  },
  {
    ...historicalDocs,
    id: "worldcoder",
    category: "world",
    collection: "research",
  },
];
assert.ok(
  runtime.versionedContracts.resource[1].payload.safeParse(retiredV1).success,
);
assert.ok(
  runtime.versionedContracts.resource[2].payload.safeParse(retiredV2).success,
);
assert.ok(!runtime.payloadSchemas.resource.safeParse(retiredV2).success);
const snapshot = (
  kind,
  identifier,
  payload,
  attachments = {},
  version = 1,
) => ({
  key: `${kind}:${identifier}`,
  kind,
  identifier,
  canonical_path: `/${kind}/${identifier}/`,
  collection_path: `/${kind}/`,
  schema_version: version,
  owner: "database",
  revision_id: "legacy-read-regression",
  fingerprint: "legacy-read-regression",
  body: { title: identifier, summary: identifier, payload, attachments },
});
const sampleRecording = runtime.sources.recordings[0];
const oldDemo = {
  ...sampleRecording.views[0],
  id: "retired-world-model-preview",
  recordingId: "retired-world-model-recording",
  resourceId: "worldcoder",
  originalUrl: sampleRecording.originalUrl,
};
const pathSnapshots = ["2d", "3d", "world"].map((track) =>
  snapshot(
    "path",
    track,
    { id: track, ...runtime.tracks[track] },
    {
      editorial: runtime.sources.editorial[track],
      showcase: {
        ...runtime.sources.showcaseByTrack[track],
        cases: track === "world" ? [oldDemo.id] : [],
      },
    },
  ),
);
const historicalGame = {
  ...runtime.sources.learningPaths.find(
    (item) => item.category === "community",
  ),
  resourceIds: [
    "codex",
    retiredV1.id,
    retiredV2.id,
    ...oldCatalogPages.map(({ id }) => id),
  ],
};
const historicalPaper = {
  ...runtime.sources.papers[0],
  resourceIds: ["codex", "worldcoder"],
};
const historicalAgent = {
  ...runtime.sources.agentGameResources[0],
  catalogResourceId: "gamedevbench",
};
const oldBridges = [
  { ...byId.get("godot-mcp"), category: "agents", type: "tool" },
  { ...byId.get("mcp-unity"), category: "agents", type: "mcp" },
];
delete oldBridges[0].collection;
const restored = runtime.assembleSources(
  [
    ...pathSnapshots,
    ...legacyFixtures.map(({ payload }) =>
      snapshot("resource", payload.id, payload),
    ),
    ...oldBridges.map((bridge) =>
      snapshot("resource", bridge.id, bridge, {}, bridge.collection ? 3 : 1),
    ),
    snapshot("resource", retiredV1.id, retiredV1),
    snapshot("resource", retiredV2.id, retiredV2, {}, 2),
    ...oldCatalogPages.map((resource) =>
      snapshot("resource", resource.id, resource, {}, 3),
    ),
    snapshot("example", historicalGame.id, historicalGame),
    snapshot("paper", historicalPaper.id, historicalPaper),
    snapshot("agent", historicalAgent.id, historicalAgent),
    snapshot("demo", oldDemo.id, oldDemo),
  ],
  runtime.configurationFromSources(runtime.sources, []),
);
const historical = runtime.createRegistry(restored.sources, []);
const directLegacy = runtime.createRegistry(
  {
    ...restored.sources,
    papers: [historicalPaper],
    agentGameResources: [historicalAgent],
    recordings: [
      {
        id: oldDemo.recordingId,
        resourceId: oldDemo.resourceId,
        originalUrl: oldDemo.originalUrl,
        views: [{ ...sampleRecording.views[0], id: oldDemo.id }],
      },
    ],
    showcaseByTrack: {
      ...restored.sources.showcaseByTrack,
      world: { ...restored.sources.showcaseByTrack.world, cases: [oldDemo.id] },
    },
    learningPaths: [historicalGame],
    resources: [
      ...legacyFixtures.map(({ payload }) => payload),
      ...oldBridges,
      retiredV1,
      retiredV2,
      ...oldCatalogPages,
    ],
  },
  [],
);
for (const registry of [historical, directLegacy]) {
  for (const bridge of oldBridges) {
    const entry = registry.require("resource", bridge.id);
    assert.deepEqual(entry.data, {
      ...bridge,
      category: "engine-mcp",
      type: "mcp",
      collection: "tools",
    });
  }
  assert.equal(registry.get("resource", retiredV1.id), undefined);
  assert.equal(registry.get("resource", retiredV2.id), undefined);
  const paths = runtime.staticPagePaths(registry);
  for (const id of retiredCatalogResources) {
    assert.equal(registry.get("resource", id), undefined);
    assert.ok(!paths.includes(`/resources/${id}/`));
    assert.ok(!paths.includes(`/zh/resources/${id}/`));
  }
  assert.deepEqual(
    registry.require("example", historicalGame.id).data.resourceIds,
    ["codex"],
  );
  assert.deepEqual(
    registry.require("paper", historicalPaper.id).data.resourceIds,
    ["codex"],
  );
  assert.equal(
    registry.require("agent", historicalAgent.id).data.catalogResourceId,
    undefined,
  );
  assert.equal(registry.get("demo", oldDemo.id), undefined);
  assert.ok(!paths.includes(runtime.url.demo(oldDemo.id)));
}
for (const { payload, expectedCollection } of legacyFixtures)
  for (const registry of [historical, directLegacy]) {
    const entry = registry.require("resource", payload.id);
    const { collection, ...authored } = entry.data;
    assert.equal(collection, expectedCollection);
    assert.deepEqual(
      authored,
      payload,
      "Legacy reading must preserve authored content and links",
    );
    assert.ok(entry.blocks.some((block) => block.field === "collection"));
    // This is the label lookup used by the resource card after registry loading.
    assert.equal(
      typeof runtime.runtimeTaxonomy.collections[collection].label,
      "string",
    );
  }
const english = runtime.createRegistry(
  { ...runtime.sources, resources: records },
  [],
);
const chinese = runtime.localizedRegistry(english, "zh");
const enEntries = english.all("resource");
const zhEntries = chinese.all("resource");
const search = runtime.buildResourceSearchText(enEntries, zhEntries);
const reverse = runtime.buildResourceSearchText(zhEntries, enEntries);
for (const [id, url] of [
  ["google-playground", "https://playground.google/"],
  ["astrocade", "https://www.astrocade.com/"],
]) {
  const platform = byId.get(id);
  assert.equal(platform.url, url);
  assert.equal(platform.category, "production");
  assert.equal(platform.collection, "tools");
  for (const term of ["AI game platforms", "AI 游戏创作平台", platform.name]) {
    assert.ok(runtime.matchesSearch(search[id], term), term);
    assert.ok(runtime.matchesSearch(reverse[id], term), term);
  }
}
const hits = (index, query) =>
  records
    .filter((record) => runtime.matchesSearch(index[record.id], query))
    .map((record) => record.id)
    .sort();

for (const query of ["coding agent", "编程代理", "Game engines", "游戏引擎"])
  assert.deepEqual(
    hits(search, query),
    hits(reverse, query),
    `Resource search must be independent of page language: ${query}`,
  );
for (const record of records) {
  const category = runtime.runtimeTaxonomy.categories[record.category];
  const type = runtime.runtimeTaxonomy.types[record.type];
  const collection = runtime.runtimeTaxonomy.collections[record.collection];
  for (const label of [category.label, type, collection.label])
    for (const query of [label, runtime.translate("zh", label)])
      assert.ok(
        runtime.matchesSearch(search[record.id], query),
        `${record.id}: missing searchable facet label ${query}`,
      );
  if (record.category === "engines")
    for (const alias of ["Game engines", "游戏引擎"])
      assert.ok(runtime.matchesSearch(search[record.id], alias));
}
for (const entry of enEntries) {
  const blocks = runtime.searchableBlocks(entry);
  for (const field of ["category", "type", "collection"])
    assert.ok(blocks.some((block) => block.field === field));
  assert.ok(
    !blocks.some((block) => ["verified", "year"].includes(block.field)),
  );
}
for (const entry of english.all("paper"))
  assert.ok(
    runtime
      .searchableBlocks(entry)
      .every((block) => block.section !== "metadata"),
    "Resource facet indexing must not change metadata search for other collections",
  );
console.log(
  `Resource-library regressions passed: ${records.length} explicitly admitted resources, collection boundaries, and bilingual category/type/collection search.`,
);
