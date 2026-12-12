import assert from "node:assert/strict";
import { build } from "esbuild";
import { loadContentRuntime } from "../lib/content.mjs";
import { root } from "../lib/documents.mjs";

const bundle = await build({
  stdin: {
    contents:
      "export * from './website/content/paper-browser'; export { collectionPage } from './website/app/lib/collection-query'; export { paperConferencePublication } from './website/app/lib/paper-publication';",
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
const english = registry.all("paper");
const chinese = runtime.localizedRegistry(registry, "zh").all("paper");
const options = browser.paperBrowserOptions(english);
const search = browser.buildPaperSearchText(english, chinese);
const params = (query) => new URLSearchParams(query);
const filters = (query) =>
  browser.normalizePaperFilters(params(query), options);
const select = (entries, query, index = search) =>
  browser.selectPaperEntries(entries, filters(query), index);
const ids = (entries) => entries.map((entry) => entry.id).sort();
const linksFor = (entry) => browser.paperLinksFor(entry.data);

assert.deepEqual(ids(select(english, "")), ids(english));
assert.deepEqual(ids(select(chinese, "")), ids(english));
assert.deepEqual(
  ids(select(english, "scope=references&type=book")),
  ids(english),
);
assert.ok(
  select(english, "").some((entry) => entry.data.referenceType === "book"),
);
assert.ok(
  select(english, "").some((entry) => entry.data.referenceType === "preprint"),
);
assert.ok(english.some(({ id }) => id === "paper-arxiv-2609-16679"));
assert.deepEqual(
  filters("q=%20Godot%20&area=invalid&year=invalid&code=invalid&sort=invalid"),
  { query: "Godot", area: "all", year: "all", code: "all", sort: "relevance" },
);
assert.equal(filters("").sort, "recent");
assert.equal(filters("q=Godot&sort=oldest").sort, "oldest");
assert.deepEqual(ids(select(english, "link=github")), ids(english));

const shadow = english.find((entry) => entry.title.startsWith("ShadowDancer:"));
assert.ok(shadow);
assert.equal(
  linksFor(shadow).github,
  "https://github.com/AlayaLab/ShadowDancer",
);

const first = english[0];
const fixture = (id, data = {}) => ({
  ...first,
  id,
  key: `paper:${id}`,
  title: id,
  description: "",
  data: {
    ...first.data,
    arxivId: undefined,
    doi: undefined,
    url: "https://example.com/article",
    pdfUrl: undefined,
    access: { codeStatus: "unverified", repositories: [], projects: [] },
    ...data,
  },
});
const githubOnly = fixture("github-only", {
  access: {
    codeStatus: "source-available",
    repositories: [],
    projects: [{ url: "https://github.com/author/game-research#demo" }],
  },
});
const arxivOnly = fixture("arxiv-only", {
  pdfUrl: "https://export.arxiv.org/pdf/2402.12345v2.pdf?download=1",
});
const both = fixture("both", {
  url: "https://github.com/author/game-research/blob/main/README.md",
  arxivId: "2402.12345",
});
const neither = fixture("neither", {
  arxivId: "2499.12345",
  pdfUrl: "https://arxiv.org.evil.example/pdf/2402.12345.pdf",
  access: {
    codeStatus: "unverified",
    repositories: [
      {
        url: "https://github.com.evil.example/author/game-research",
        kind: "implementation",
      },
      {
        url: "https://github.com/topics/game-research",
        kind: "implementation",
      },
      { url: "https://github.com/author", kind: "implementation" },
    ],
    projects: [{ url: "https://author.github.io/game-research/" }],
    demos: [{ url: "https://github.com/author/unrelated-game", kind: "local" }],
  },
  origins: [
    { label: "Survey reference", url: "https://github.com/author/survey" },
  ],
});
const linkFixtures = [githubOnly, arxivOnly, both, neither];
assert.equal(
  linksFor(githubOnly).github,
  "https://github.com/author/game-research#demo",
);
assert.equal(linksFor(arxivOnly).arxiv, "https://arxiv.org/abs/2402.12345v2");
assert.deepEqual(linksFor(both), {
  github: "https://github.com/author/game-research/blob/main/README.md",
  arxiv: "https://arxiv.org/abs/2402.12345",
});
assert.equal(linksFor(neither).github, undefined);
assert.equal(linksFor(neither).arxiv, undefined);
const open = select(english, "code=open-source");
const closed = select(english, "code=not-released");
assert.ok(open.length > 0 && closed.length > 0);
assert.deepEqual(
  ids(open),
  ids(english.filter(({ data }) => data.access.codeStatus === "open-source")),
);
assert.deepEqual(
  ids(closed),
  ids(english.filter(({ data }) => data.access.codeStatus === "not-released")),
);
assert.ok(open.some((entry) => !linksFor(entry).github));
assert.ok(closed.some((entry) => linksFor(entry).github));
assert.equal(select(linkFixtures, "code=open-source").length, 0);
assert.equal(select(linkFixtures, "code=not-released").length, 0);
assert.deepEqual(
  options.areas.map(({ id }) => id),
  ["play", "model", "design", "build", "runtime", "test", "foundation"],
);
assert.deepEqual(
  ids(options.areas.flatMap(({ id }) => select(english, `area=${id}`))),
  ids(english),
);

const facetQuery = "year=2026&area=build&code=open-source";
const facets = browser.paperFacetOptions(english, filters(facetQuery), search);
for (const [facet, choices] of Object.entries({
  area: facets.areas,
  year: facets.years,
  code: facets.codes,
})) {
  for (const { id, count } of choices) {
    const query = params(facetQuery);
    query.set(facet, id);
    assert.equal(count, select(english, query).length, `${facet}=${id}`);
  }
}
const noMatches = browser.paperFacetOptions(
  english,
  filters("q=ImpossibleSearchTestOnly2026&code=open-source"),
  search,
);
assert.deepEqual(noMatches.codes, [
  { id: "open-source", label: "Open source", count: 0 },
  { id: "not-released", label: "Closed source", count: 0 },
]);
assert.ok(noMatches.areas.every(({ count }) => count === 0));

const vid2World = english.find(({ id }) => id === "paper-arxiv-2505-14357");
assert.ok(vid2World);
assert.equal(vid2World.data.year, 2025);
assert.deepEqual(browser.paperConferencePublication(vid2World.data), {
  label: "ICLR 2026",
  year: 2026,
  abbreviated: true,
});
for (const year of [2025, 2026])
  assert.ok(select(english, `q=Vid2World&year=${year}`).includes(vid2World));
assert.ok(
  select(english, "q=ICLR").some(({ id }) => id === "paper-arxiv-2408-14837"),
);
assert.ok(select(english, "q=AR").length < english.length);
assert.ok(select(english, params({ q: "我的世界" })).length);
assert.ok(select(chinese, params({ q: "游戏测试" })).length);
for (const query of [
  "1710.02264",
  "arXiv:1710.02264",
  "arxiv.org/abs/1710.02264",
  "https://arxiv.org/pdf/1710.02264v1.pdf",
  "10.1109/dsaa.2016.84",
  "doi:10.1109/dsaa.2016.84",
  "https://doi.org/10.1109/dsaa.2016.84",
  "https://doi.org/10.1109%2Fdsaa.2016.84?source=reference",
])
  assert.deepEqual(
    ids(select(english, params({ q: query }))),
    ["paper-arxiv-1710-02264"],
    query,
  );

const doiOnlyInSource = english.find(
  ({ data }) =>
    !data.doi && /^https:\/\/(?:dx\.)?doi\.org\/10\./i.test(data.url),
);
assert.ok(doiOnlyInSource);
assert.ok(
  select(english, params({ q: doiOnlyInSource.data.url })).includes(
    doiOnlyInSource,
  ),
);

const citation =
  "Conference paper cited as reference [99] in AI for Games in the Foundation Model Era. ICML, 2026.";
assert.equal(browser.paperDiscoveryDescription(citation), "ICML, 2026.");
assert.equal(
  browser.paperDiscoveryDescription("A real abstract."),
  "A real abstract.",
);
const synthetic = { ...fixture("sentinel"), description: citation };
assert.equal(select([synthetic], "q=Foundation%20Model%20Era").length, 0);

const alpha = { ...fixture("alpha", { year: 2020 }), title: "Alpha" };
const zulu = {
  ...fixture("zulu", { year: 2025 }),
  title: "Zulu",
  description: "A recent citation about Alpha.",
};
const ranking = [alpha, zulu];
assert.deepEqual(
  select(ranking, "q=Alpha").map(({ id }) => id),
  ["alpha", "zulu"],
);
assert.deepEqual(
  select(ranking, "q=Alpha&sort=recent").map(({ id }) => id),
  ["zulu", "alpha"],
);
assert.deepEqual(
  select(ranking, "sort=oldest").map(({ id }) => id),
  ["alpha", "zulu"],
);
assert.deepEqual(
  select(ranking, "sort=title").map(({ id }) => id),
  ["alpha", "zulu"],
);
const zhRanking = [
  { ...alpha, originalTitle: alpha.title, title: "相关论文" },
  {
    ...zulu,
    originalTitle: zulu.title,
    title: "会议记录",
    description: "这篇记录提到相关论文。",
  },
];
const relevanceSearch = browser.buildPaperSearchText(ranking, zhRanking);
for (const entries of [ranking, zhRanking]) {
  assert.deepEqual(
    select(entries, params({ q: "相关论文" }), relevanceSearch).map(
      ({ id }) => id,
    ),
    ["alpha", "zulu"],
  );
}
for (const sort of ["recent", "oldest", "title"])
  assert.deepEqual(
    select(english, `sort=${sort}`).map(({ id }) => id),
    select(chinese, `sort=${sort}`).map(({ id }) => id),
  );
assert.equal(
  browser.collectionPage("9999999", english.length).page,
  Math.ceil(english.length / 24),
);

console.log(
  `Papers regressions passed: ${english.length} records in seven categories, ${open.length} open source, ${closed.length} with implementation code unreleased. Search, filtering, source links and sort passed.`,
);
