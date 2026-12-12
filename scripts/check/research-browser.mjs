import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "esbuild";
import { parse } from "parse5";
import { loadContentRuntime } from "../lib/content.mjs";
import { root } from "../lib/documents.mjs";

const bundle = await build({
  stdin: {
    contents:
      "export * from './website/content/research-browser'; export { githubRepositoryIdentity, researchExampleListings } from './website/content/research-games'; export { researchLedger } from './website/app/lib/collection-stats'; export { researchRecordVisible } from './website/content/research-visibility'; export { collectionPage } from './website/app/lib/collection-query';",
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  write: false,
  platform: "node",
  format: "esm",
  define: { "import.meta.env.BASE_URL": JSON.stringify("/") },
});
const browser = await import(
  "data:text/javascript;base64," +
    Buffer.from(bundle.outputFiles[0].text).toString("base64")
);
const runtime = await loadContentRuntime("/", {});
const registry = runtime.createRegistry(runtime.sources, []);
const localized = runtime.localizedRegistry(registry, "zh");
const all = registry.all("repository-research");
const visible = (entry) =>
  browser.researchRecordVisible(entry.kind, entry.data);
const ledgerEntries = browser.researchLedger(registry);
const english = ledgerEntries.filter(visible);
const chinese = browser.researchLedger(localized).filter(visible);
const options = browser.researchBrowserOptions(english);
// Exercise the real loader serialization boundary.
const search = JSON.parse(
  JSON.stringify(
    browser.buildResearchSearchText(all, localized.all("repository-research")),
  ),
);
const filters = (query = "") =>
  browser.normalizeResearchFilters(new URLSearchParams(query), options);
const select = (entries, query = "") =>
  browser.selectResearchEntries(entries, filters(query), search);
const ids = (entries) => entries.map(({ id }) => id).sort();
const entry = (id) => {
  const found = all.find((item) => item.id.toLowerCase() === id.toLowerCase());
  assert.ok(found, `Missing research repository ${id}`);
  return found;
};

const supplemental = all.filter((item) => item.data.group === "supplemental");
const publicSupplemental = english.filter(
  (item) => item.data.group === "supplemental",
);
assert.equal(all.length - supplemental.length, 254);
assert.equal(
  english.length - publicSupplemental.length,
  225,
  "Keep the established public visibility boundary for the source inventory",
);
assert.equal(all.length - ledgerEntries.length, 13);
assert.equal(ledgerEntries.length - english.length, 16);
assert.deepEqual(ids(select(english)), ids(english));
assert.deepEqual(ids(chinese), ids(english));
assert.deepEqual(
  Object.keys(browser.researchRepositoryTopics).sort(),
  all.map((item) => item.data.requested_repo.toLowerCase()).sort(),
  "Every added repository needs an explicit review of its real use",
);
assert.ok(
  english.every((item) => browser.researchTopicFor(item) !== "unclassified"),
);
for (const facet of ["topics", "statuses", "stages", "snapshots", "licenses"]) {
  assert.equal(
    options[facet].reduce((sum, item) => sum + item.count, 0),
    english.length,
  );
  assert.ok(options[facet].every(({ count }) => count > 0));
}
assert.deepEqual(
  filters(
    "topic=invalid&status=invalid&stage=invalid&snapshot=invalid&license=invalid&sort=invalid&q=%20Godot%20",
  ),
  {
    query: "Godot",
    topic: "all",
    status: "all",
    stage: "all",
    snapshot: "all",
    license: "all",
    sort: "ledger",
  },
);
assert.equal(
  select(english, "topic=invalid&status=invalid").length,
  english.length,
);

for (const [repo, topic] of [
  ["Humpalumps/Aether", "tools"],
  ["fgarrec0397/granity", "engines"],
  ["laszlo-gilanyi/OldenEraExplorer", "tools"],
  ["MarshalX/world-of-claudecraft-addons", "tools"],
  ["u2/world-of-claudecraft-mcp", "agents"],
  ["slonce70/world-of-claudecraft-claude-bot", "agents"],
  ["lawrab/the-pile", "tools"],
  ["gcoche-bit/synthcrew-mcp-game", "agents"],
  ["michelpereira/awesome-open-source-games", "references"],
  ["Symbitic/awesome-babylonjs", "references"],
  ["verekia/r3f-gamedev", "references"],
  ["threejs-games/threejs-games.github.io", "references"],
  ["ZyFou/ProceduralTerrains", "tools"],
  ["HowieDuhzit/Hyperfy-Tools", "tools"],
  ["snowfrogdev/nanojet", "engines"],
  ["tcm390/eliza-3d-hyperfy-starter", "agents"],
  ["whitwhoa/open-browser-fps", "tools"],
  ["vkopitsa/browser-shooter", "shooters"],
])
  assert.equal(browser.researchTopicFor(entry(repo)), topic, repo);

const exampleMatches = browser.researchExampleListings(
  all,
  ["example", "foundation", "threejs-game"].flatMap((kind) =>
    registry.all(kind),
  ),
);
assert.equal(
  exampleMatches.get(entry("vkopitsa/browser-shooter").key)?.id,
  "open3d-browser-shooter",
);
const tool = entry("MRCalderon3D/everything-game-dev-code");
assert.equal(browser.researchTopicFor(tool), "agents");
assert.ok(english.some(({ key }) => key === tool.key));
assert.ok(
  !exampleMatches.has(tool.key),
  "A subdirectory example cannot hide its parent toolkit",
);
assert.equal(
  browser.githubRepositoryIdentity(
    "https://github.com/VKopitsa/browser-shooter/tree/main",
  ),
  "vkopitsa/browser-shooter",
);

// Shooter discovery must follow the repository's use across every source batch.
for (const repo of [
  "Humpalumps/Cadle",
  "reicapivararbx/capyquake",
  "RealAbdurRehman/decay",
  "bbs220/project_block_shooter",
  "mohsenheydari/three-fps",
  "gianlucatruda/music-melee",
  "danyparc/antigravity-evil-eyes",
  "imr4n4lif/bloodwave-fps-game",
  "profullstack/nightcell7",
  "kripken/BananaBread",
  "cfoust/sour",
  "phoboslab/q1k3",
  "Triang3l/WebQuake",
  "turol/webquake2",
  "lrusso/Quake3",
  "MattSurabian/DuckHunt-JS",
]) {
  assert.equal(browser.researchTopicFor(entry(repo)), "shooters", repo);
  assert.ok(
    select(english, "topic=shooters").some(({ id }) => id === entry(repo).id),
    repo,
  );
}
for (const [topic, historicalCount] of [
  ["games", 66],
  ["shooters", 53],
]) {
  const added = publicSupplemental.filter(
    (item) => browser.researchTopicFor(item) === topic,
  ).length;
  assert.equal(
    options.topics.find(({ id }) => id === topic).count,
    historicalCount + added,
  );
  assert.equal(
    select(english, `topic=${topic}`).length,
    historicalCount + added,
  );
}

assert.equal(
  browser.researchReadiness(entry("stobieee-bit/FPScape")).id,
  "static",
);
assert.equal(
  browser.researchReadiness(entry("BabylonJS/Babylon.js")).id,
  "documentation",
);
assert.equal(
  browser.researchReadiness(entry("whatgoodarewords/gungame")).id,
  "documentation",
);
assert.ok(browser.researchIsScaffold(entry("whatgoodarewords/gungame")));
assert.equal(browser.researchReadiness(entry("xt4d/PlayCraft")).id, "static");
assert.ok(options.stages.every(({ id }) => id !== "scaffold"));
assert.equal(
  browser.researchReadiness(entry("serejaris/dust-arena")).id,
  "unavailable",
);
assert.equal(
  browser.researchReadiness(entry("yoefun/world-of-claudecraft-rs")).id,
  "metadata",
);
assert.equal(browser.researchSnapshot(entry("Humpalumps/Cadle")).id, "pinned");
assert.equal(
  browser.researchSnapshot(entry("genex-games/genex-desktop")).id,
  "unpinned",
);
assert.equal(browser.researchSnapshot(entry("eskafu/zombie-fps")).id, "pinned");

const mit = select(english, "q=MIT");
assert.ok(mit.length > 0 && mit.length < english.length / 1.5);
assert.ok(mit.some(({ id }) => id === "Humpalumps/Cadle"));
assert.ok(!mit.some(({ id }) => id === "BabylonJS/Babylon.js"));
assert.ok(!mit.some(({ id }) => id === "Redblock-Online/redblock-client"));
assert.deepEqual(ids(select(english, "q=MIT+license")), ids(mit));
assert.deepEqual(ids(select(english, "q=%28MIT%29%2C+license")), ids(mit));
assert.equal(
  browser.researchLicense(entry("az9713/pirate-adventure")).id,
  "mit",
);
assert.ok(
  select(english, "license=mit").some(
    ({ id }) => id === "az9713/pirate-adventure",
  ),
);
assert.ok(
  !select(english, "q=CC0").some(({ id }) => id === "az9713/pirate-adventure"),
);
assert.equal(
  browser.researchLicense(entry("Redblock-Online/redblock-client")).id,
  "nonstandard",
);
assert.equal(browser.researchLicense(entry("kpreid/all-is-cubes")).id, "mixed");
assert.equal(
  browser.researchLicense(entry("ZyFou/ProceduralTerrains")).id,
  "mixed",
);
assert.equal(
  browser.researchLicense(entry("stobieee-bit/FPScape")).id,
  "unknown",
);
assert.equal(browser.researchLicense(entry("hnprivv/Forge_FPS")).id, "unknown");
assert.equal(
  browser.researchLicense(entry("THUSI-Lab/GameDojo")).id,
  "nonstandard",
);
assert.equal(
  browser.researchLicense(
    entry("CyberAgentGameEntertainment/ieee-cog2026-text2bt-dodgeball"),
  ).id,
  "mixed",
);
assert.ok(
  select(english, "q=GPL-2.0").some(({ id }) => id === "mrdoob/three-doom"),
);
assert.ok(
  !select(english, "q=0BSD").some(({ id }) => id === "geckosio/geckos.io"),
);
assert.ok(
  !select(english, "q=GPL-3.0").some(({ id }) => id === "mrdoob/three-doom"),
);
assert.ok(
  select(english, "q=GPL-3.0-or-later").some(
    ({ id }) => id === "ZyFou/ProceduralTerrains",
  ),
);
assert.ok(
  !select(english, "q=GPL-3.0-only").some(
    ({ id }) => id === "ZyFou/ProceduralTerrains",
  ),
);
assert.deepEqual(
  ids(select(english, "q=Apache+License+2.0%2C")),
  ids(select(english, "q=Apache-2.0")),
);
assert.ok(select(english, "q=Apache-2.0").length > 0);
assert.deepEqual(
  ids(select(english, "q=Mozilla+Public+License+2.0")),
  ids(select(english, "q=MPL-2.0")),
);
for (const version of ["Apache-1.1", "MPL-1.1", "MIT-2.0"])
  assert.equal(select(english, `q=${version}`).length, 0, version);

for (const query of [
  "HUMPALUMPS/cadle",
  "https://github.com/Humpalumps/Cadle.git",
  "https://github.com/Humpalumps/Cadle/blob/main/README.md#L12",
  "github.com/Humpalumps/Cadle/",
]) {
  const params = new URLSearchParams({ q: query });
  assert.deepEqual(ids(select(english, params)), ["Humpalumps/Cadle"]);
  assert.deepEqual(ids(select(chinese, params)), ["Humpalumps/Cadle"]);
}
assert.deepEqual(ids(select(english, "q=pmndrs%2Fpostprocessing")), [
  "vanruesc/postprocessing",
]);
assert.equal(select(english, "q=Humpalumps%2FCadl").length, 0);
assert.ok(
  select(english, "q=ai-generated").every(
    ({ id }) => !["Hack23/blacktrigram", "comster/fps-threejs"].includes(id),
  ),
);
assert.ok(
  select(english, "q=playable").every(
    ({ id }) => !["lawrab/the-pile", "vincenzo-afk/NIGHTFALL"].includes(id),
  ),
);

for (const query of [
  "q=MIT",
  "q=Apache",
  "q=GPL",
  "q=AGPL",
  "q=0BSD",
  "license=unknown",
  "q=qualified",
  "q=附使用条件",
  "q=引擎与框架",
  "q=Game+AI+%26+agents",
  "q=早期脚手架",
  "q=地形",
  "q=WebGPU",
  "topic=references",
  "stage=static",
  "snapshot=unpinned",
  "topic=engines&license=mit",
  "status=qualified&snapshot=pinned&sort=title",
])
  assert.deepEqual(
    ids(select(chinese, query)),
    ids(select(english, query)),
    query,
  );
assert.deepEqual(
  ids(select(english, "q=引擎与框架")),
  ids(select(english, "topic=engines")),
);
assert.deepEqual(
  ids(select(english, "q=附使用条件")),
  ids(select(english, "status=qualified")),
);
assert.deepEqual(
  ids(select(english, "q=早期脚手架")),
  ids(select(english, "stage=scaffold")),
);

const facetsFor = (item) => ({
  topic: browser.researchTopicFor(item),
  stage: browser.researchReadiness(item).id,
  snapshot: browser.researchSnapshot(item).id,
  license: browser.researchLicense(item, search).id,
  scaffold: browser.researchIsScaffold(item),
});
const projected = english.map(
  ({ id, data, title, description, key, url, descriptionLanguage }) => ({
    id,
    key,
    url,
    title,
    description,
    descriptionLanguage,
    data: {
      requested_repo: data.requested_repo,
      canonical_repo: data.canonical_repo,
      disposition: data.disposition,
      checked_at: data.checked_at,
    },
    facets: facetsFor(entry(id)),
  }),
);
for (const query of [
  "",
  "topic=shooters",
  "topic=shooters&license=cc0",
  "q=codex&stage=static",
  "stage=scaffold&license=mit",
]) {
  const params = filters(query);
  const real = select(english, query);
  assert.deepEqual(ids(select(projected, query)), ids(real), query);
  const refinements = browser.researchFacetOptions(projected, params, search);
  assert.deepEqual(
    refinements,
    browser.researchFacetOptions(english, params, search),
    query,
  );
  for (const [facet, key] of [
    ["topics", "topic"],
    ["statuses", "status"],
    ["stages", "stage"],
    ["snapshots", "snapshot"],
    ["licenses", "license"],
  ]) {
    assert.deepEqual(
      refinements[facet].map(({ id }) => id),
      options[facet].map(({ id }) => id),
    );
    assert.equal(
      refinements.totals[key],
      browser.selectResearchEntries(
        english,
        { ...params, [key]: "all" },
        search,
      ).length,
    );
    for (const { id, count } of refinements[facet]) {
      assert.equal(
        count,
        browser.selectResearchEntries(english, { ...params, [key]: id }, search)
          .length,
        `${query} ${key}=${id}`,
      );
    }
  }
}
assert.equal(
  browser
    .researchFacetOptions(projected, filters("topic=shooters"), search)
    .licenses.find(({ id }) => id === "cc0").count,
  0,
);
for (const query of [
  "q=ea0da62549980816a6a27e08b75808b1f56d70e7",
  "q=https%3A%2F%2Fapi.github.com",
  "q=checked_at",
  "q=readme_blob_sha",
  "q=Source+URLs",
  "q=2026-10-18",
])
  assert.equal(select(english, query).length, 0, query);

// License statements translated into natural language must never change facets.
for (const item of chinese) {
  const canonical = entry(item.id);
  assert.deepEqual(
    browser.researchLicense(item, search),
    browser.researchLicense(canonical),
  );
}
const base = entry("BabylonJS/Babylon.js");
const synthetic = (id, note) => ({
  ...base,
  id,
  data: {
    ...base.data,
    requested_repo: id,
    canonical_repo: id,
    license_note: note,
    limitations: ["MIT appears in limitations, not as a code grant"],
  },
});
const fixtures = [
  synthetic(
    "fixture/negative-gpl",
    "Not GPL-3.0; Apache-2.0 applies to the project code.",
  ),
  synthetic(
    "fixture/negative",
    "Not MIT; Apache-2.0 applies to the project code.",
  ),
  synthetic(
    "fixture/unknown",
    "No reuse license established. README claims MIT but LICENSE contradicts that claim.",
  ),
  synthetic(
    "fixture/positive",
    "License evidence: MIT. Dependencies use separate terms.",
  ),
];
const fixtureSearch = browser.buildResearchSearchText(fixtures, []);
assert.deepEqual(
  browser
    .selectResearchEntries(fixtures, filters("q=MIT"), fixtureSearch)
    .map(({ id }) => id),
  ["fixture/positive"],
);
assert.equal(
  browser.selectResearchEntries(fixtures, filters("q=GPL-3.0"), fixtureSearch)
    .length,
  0,
);

const ledger = select(english);
assert.deepEqual(
  ledger.map(({ id }) => id),
  english.map(({ id }) => id),
);
const titled = select(english, "sort=title");
assert.deepEqual(
  titled.map(({ id }) => id),
  select(chinese, "sort=title").map(({ id }) => id),
);
assert.deepEqual(
  select(english, "sort=checked").map(({ id }) => id),
  select(chinese, "sort=checked").map(({ id }) => id),
);
const fixtureDates = [
  {
    ...base,
    id: "later",
    data: { ...base.data, requested_repo: "z/later", checked_at: "2026-11-24" },
  },
  {
    ...base,
    id: "earlier",
    data: {
      ...base.data,
      requested_repo: "a/earlier",
      checked_at: "2026-10-18",
    },
  },
];
assert.deepEqual(
  browser
    .selectResearchEntries(fixtureDates, filters("sort=checked"))
    .map(({ id }) => id),
  ["later", "earlier"],
);
assert.deepEqual(
  browser
    .selectResearchEntries(fixtureDates, filters("sort=title"))
    .map(({ id }) => id),
  ["earlier", "later"],
);
const paged = [];
for (let number = 1; number <= Math.ceil(ledger.length / 24); number++) {
  const page = browser.collectionPage(String(number), ledger.length);
  paged.push(...ledger.slice(page.start - 1, page.end));
}
assert.deepEqual(ids(paged), ids(english));
assert.equal(new Set(paged.map(({ id }) => id)).size, english.length);
assert.equal(
  browser.collectionPage("999999", english.length).page,
  Math.ceil(english.length / 24),
);
assert.equal(browser.collectionPage("-4", english.length).page, 1);
assert.equal(
  select(english, "q=no-such-research-record&topic=engines").length,
  0,
);

if (process.argv.includes("--built")) {
  const manifest = JSON.parse(
    await readFile(resolve(root, "dist/site-manifest.json"), "utf8"),
  );
  assert.match(
    manifest.base,
    /^\/(?:.*\/)?$/,
    "Manifest base must be normalized",
  );
  const attrs = (node) =>
    Object.fromEntries(
      (node.attrs || []).map(({ name, value }) => [name, value]),
    );
  const hasClass = (node, name) =>
    (attrs(node).class || "").split(/\s+/).includes(name);
  const elements = (node) => [
    ...(node.tagName ? [node] : []),
    ...(node.childNodes || []).flatMap(elements),
  ];
  const text = (node) =>
    node.nodeName === "#text"
      ? node.value
      : (node.childNodes || []).map(text).join("");
  const normalizedText = (node) => text(node).replace(/\s+/g, " ").trim();
  const expected = new Map(english.map((item) => [item.key, item]));
  const defaultPagination = browser.collectionPage(null, english.length);

  for (const locale of ["en", "zh"]) {
    const page = locale === "en" ? "research/" : "zh/research/";
    const nodes = elements(
      parse(await readFile(resolve(root, "dist", page, "index.html"), "utf8")),
    );
    const t = (label) => runtime.translate(locale, label);
    const references = nodes.filter((node) =>
      attrs(node)["data-content-ref"]?.startsWith("repository-research:"),
    );
    const keys = references.map((node) => attrs(node)["data-content-ref"]);
    assert.equal(
      keys.length,
      defaultPagination.end,
      `${page}: static HTML must contain only the first page of cards`,
    );
    assert.equal(
      new Set(keys).size,
      defaultPagination.end,
      `${page}: duplicate research cards`,
    );
    assert.deepEqual(
      keys,
      english.slice(0, defaultPagination.end).map(({ key }) => key),
      `${page}: default card order changed`,
    );

    for (const card of references) {
      const key = attrs(card)["data-content-ref"];
      assert.ok(
        card.tagName === "article" && hasClass(card, "research-card"),
        `${page}: ${key} must own a research card`,
      );
      const top = elements(card).find((node) =>
        hasClass(node, "research-card-top"),
      );
      assert.ok(top, `${page}: ${key} is missing its topic row`);
      const label = top.childNodes.find((node) => node.tagName === "span");
      assert.ok(label, `${page}: ${key} is missing its topic label`);
      const topic = browser.researchTopics.find(
        ({ id }) => id === browser.researchTopicFor(expected.get(key)),
      );
      assert.ok(topic, `${page}: ${key} has no canonical topic`);
      assert.equal(
        normalizedText(label),
        t(topic.label),
        `${page}: ${key} has a stale or untranslated topic`,
      );
    }

    const navs = nodes.filter(
      (node) => node.tagName === "nav" && hasClass(node, "research-topics"),
    );
    assert.equal(
      navs.length,
      1,
      `${page}: expected one research topic navigation`,
    );
    assert.equal(attrs(navs[0])["aria-label"], t("Research topics"));
    const topicLinks = elements(navs[0]).filter(
      (node) => node.tagName === "a" && attrs(node)["data-research-topic"],
    );
    assert.deepEqual(
      topicLinks.map((node) => attrs(node)["data-research-topic"]),
      ["all", ...options.topics.map(({ id }) => id)],
    );
    assert.equal(attrs(topicLinks[0])["aria-current"], "true");
    for (const [index, option] of options.topics.entries()) {
      const link = topicLinks[index + 1];
      const spans = link.childNodes.filter((node) => node.tagName === "span");
      assert.equal(normalizedText(spans[0]), t(option.label));
      assert.equal(
        normalizedText(spans.at(-1)),
        String(option.count),
        `${page}: stale ${option.id} topic count`,
      );
      assert.equal(
        new URL(attrs(link).href, "https://gamemap.example/").searchParams.get(
          "topic",
        ),
        option.id,
      );
    }

    const pickers = nodes.filter((node) =>
      hasClass(node, "research-topic-picker"),
    );
    assert.equal(pickers.length, 1, `${page}: missing mobile topic picker`);
    const picker = elements(pickers[0]).find(
      (node) => node.tagName === "select",
    );
    assert.ok(picker, `${page}: mobile topic picker needs a native select`);
    assert.deepEqual(
      picker.childNodes
        .filter((node) => node.tagName === "option")
        .map((node) => attrs(node).value),
      ["all", ...options.topics.map(({ id }) => id)],
    );

    const catalog = JSON.parse(
      await readFile(resolve(root, "dist", page, "catalog.json"), "utf8"),
    );
    assert.deepEqual(
      catalog.entries.map(({ key }) => key),
      english.map(({ key }) => key),
      `${page}: published catalog must cover the full public inventory in ledger order`,
    );
    assert.deepEqual(Object.keys(catalog.search).sort(), ids(english));
    for (const card of catalog.entries) {
      assert.deepEqual(
        Object.keys(card.data).sort(),
        ["canonical_repo", "checked_at", "disposition", "requested_repo"],
        `${page}: ${card.key} should omit raw review evidence from the browser catalog`,
      );
      assert.deepEqual(card.facets, facetsFor(expected.get(card.key)));
    }
    assert.deepEqual(
      ids(
        browser.selectResearchEntries(
          catalog.entries,
          filters("topic=shooters&license=mit"),
          catalog.search,
        ),
      ),
      ids(select(english, "topic=shooters&license=mit")),
    );

    const downloads = nodes.filter(
      (node) =>
        node.tagName === "a" &&
        Object.hasOwn(attrs(node), "download") &&
        attrs(node)["aria-label"] === t("Download full audit (JSON)") &&
        normalizedText(node) === t("Full audit (JSON)"),
    );
    assert.equal(
      downloads.length,
      1,
      `${page}: missing full-audit JSON download`,
    );
    assert.equal(
      attrs(downloads[0]).href,
      `${manifest.base}repository-research.json`,
      `${page}: JSON download must use the built base`,
    );
  }
  console.log(
    `Built research checks passed: ${defaultPagination.end} prerendered cards and ${english.length} catalog entries in each language, canonical topics, and base-aware JSON downloads.`,
  );
}

console.log(
  `Research browser checks passed: ${all.length} reviewed records, ${english.length} public, ${mit.length} MIT search matches; bilingual facets, licenses, provenance exclusions, sorting and pagination.`,
);
