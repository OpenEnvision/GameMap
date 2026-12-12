import assert from "node:assert/strict";
import { build } from "esbuild";
import { root } from "../lib/documents.mjs";
import { isMakingOf } from "../lib/rendered-coverage.mjs";
import { rankSearchMatches } from "../../website/content/matching.ts";

// Exercise the same localized loaders and pagination as the browser. No
// generated site or saved copy of the catalog is required.
const result = await build({
  stdin: {
    contents: `
      export * from "./website/app/lib/game-catalog.server";
      export * from "./website/app/lib/game-catalog";
      export * from "./website/app/lib/collection-stats";
      export { contentIn } from "./website/content/registry.server";
      export { loader as siteSearch } from "./website/app/routes/search-index";
    `,
    loader: "ts",
    resolveDir: root,
  },
  bundle: true,
  write: false,
  platform: "node",
  format: "esm",
  define: { "import.meta.env.BASE_URL": JSON.stringify("/") },
});
const {
  gameCatalogFor,
  gameSearchFor,
  gamePage,
  exampleGames,
  exampleGameFacets,
  gameStats,
  engineOptions,
  contentIn,
  siteSearch,
} = await import(
  "data:text/javascript;base64," +
    Buffer.from(result.outputFiles[0].text).toString("base64")
);

const sourcePackages = [
  "cloud-crush-gemini-cli",
  "gravity-birds-grok-cursor",
  "vibe-jet-gemini",
  "fragarena-copilot",
  "deepseek-mini-ksp",
  "crown-defender-codex",
  "rhythm-master-windsurf",
  "spirit-of-kiro",
  "vibe-racer-opencode",
  "xianxia-slg-claude-code",
];
const engineCases = [
  "xianxia-slg-claude-code",
  "ephemera-claude-code",
  "afterimage-claude-code",
  "reflex-age-claude-code",
];
const aliases = {
  "threejs-game:cinderbelt": "open3d-cinderbelt",
  "threejs-game:vesper-street": "open3d-vesper-street",
  "threejs-game:voxel-musou": "open3d-voxel-musou",
  "example:open3d-three-quake": "three-quake-claude-port",
  "example:open3d-fishslop-opus5-5": "fishslop-claude",
  "example:open3d-core-business": "core-business-claude",
  "example:open3d-claude-opus-5-5-demo": "pelican-bike-claude",
  "example:open3d-magiccarpetwizard": "magic-carpet-wizard-astra",
  "example:open3d-astrafloor": "astra-floor-ai",
  "example:open3d-surge-for-oinja": "surge-for-oinja-codex",
};
const bilingual = new Map();
for (const locale of ["en", "zh"]) {
  const prefix = locale === "zh" ? "zh/" : "";
  const registry = contentIn(locale);
  const request = new Request(`https://static.test/${prefix}examples/`);
  const catalog = gameCatalogFor(request);
  const index = gameSearchFor(request);
  const page = (params) =>
    gamePage(catalog, new URLSearchParams(params), [], index);
  const cards = new Map(catalog.entries.map((card) => [card.entry.key, card]));
  const documents = (
    await siteSearch({
      request: new Request(
        `https://static.test/${prefix}search-quick-index.json`,
      ),
    }).json()
  ).documents;
  const search = new Map(documents.map((doc) => [doc.key, doc]));
  const total = page({}).stats;
  assert.equal(cards.size, catalog.entries.length);
  assert.equal(total.total, cards.size);
  assert.deepEqual(
    total,
    gameStats(exampleGameFacets(exampleGames(registry))),
    "home and gallery counts",
  );
  assert.deepEqual(new Set(Object.keys(index.search)), new Set(cards.keys()));
  assert.deepEqual(new Set(Object.keys(index.titles)), new Set(cards.keys()));

  for (const [alternate, id] of Object.entries(aliases)) {
    const archived = registry.byKey(alternate);
    const primary = registry.require("example", id);
    assert.ok(archived, alternate);
    assert.equal(registry.gameAliasFor(archived), primary.key);
    assert.deepEqual(
      registry.collectionDiscoveryFor(archived),
      registry.collectionDiscoveryFor(primary),
    );
    assert.ok(cards.has(primary.key) && !cards.has(alternate), alternate);
    assert.ok(search.has(primary.key) && !search.has(alternate), alternate);
    for (const title of registry.gameTitlesFor(primary)) {
      assert.ok(index.titles[primary.key].includes(title), title);
      assert.ok(search.get(primary.key).aliases.includes(title), title);
    }
  }
  for (const id of sourcePackages) {
    const entry = registry.require("example", id);
    const card = cards.get(entry.key);
    assert.equal(card.entry.demo.kind, "source", id);
    assert.equal(card.entry.demo.url, entry.data.demo.url, id);
    assert.ok(!card.gameLink, id);
    assert.ok(!registry.gameRedirectFor(entry), id);
  }
  for (const entry of registry.all("example")) {
    if (registry.gameAliasFor(entry)) continue;
    const card = cards.get(entry.key);
    assert.ok(card, entry.key);
    if (entry.data.intake && entry.data.tutorial.kind === "disclosure") {
      assert.ok(
        !card.entry.disclosure &&
          (!card.entry.tutorial || card.entry.projectReference),
        entry.key,
      );
    }
    assert.equal(
      Boolean(card.entry.makingOf),
      Boolean(isMakingOf(entry)),
      entry.key,
    );
    if (!isMakingOf(entry)) continue;
    assert.ok(!registry.gameRedirectFor(entry), entry.key);
    assert.equal(search.get(entry.key).url, entry.url, entry.key);
    assert.deepEqual(card.gameLink, registry.gameLinkFor(entry), entry.key);
    assert.ok(
      entry.data.evidence?.url && registry.attributionFor(entry.id).length,
      entry.key,
    );
  }
  const claude = page({ client: "claude-code" });
  const visible = new Set(claude.items.map((game) => game.entry.id));
  for (let n = 2; n <= claude.pagination.pages; n++)
    for (const game of page({ client: "claude-code", page: String(n) }).items)
      visible.add(game.entry.id);
  for (const id of engineCases) {
    assert.ok(visible.has(id), id);
    assert.ok(cards.get(`example:${id}`).entry.makingOf, id);
  }
  const isGame = (doc) =>
    ["example", "foundation", "threejs-game"].includes(doc.kind);
  const quickGames = documents.filter(isGame);
  const fullGames = (
    await siteSearch({
      request: new Request(`https://static.test/${prefix}search-index.json`),
    }).json()
  ).documents.filter(isGame);
  for (const [engine, { label, pattern }] of Object.entries(engineOptions)) {
    assert.deepEqual(page({ q: label }).stats, page({ engine }).stats, label);
    const expected = new Set(
      catalog.entries
        .filter(
          (card) =>
            card.type !== "research" &&
            pattern.test(
              card.type === "imported" ? "Three.js" : card.entry.engine,
            ),
        )
        .map((card) => card.entry.key),
    );
    for (const games of [quickGames, fullGames]) {
      const matches = rankSearchMatches(games, label, { includeText: true });
      assert.deepEqual(
        new Set(matches.map((match) => match.document.key)),
        expected,
        `${locale}: ${label} in global search`,
      );
    }
  }
  assert.equal(page({ q: "2D" }).stats.total, total.twoD);
  assert.equal(page({ q: "3D" }).stats.total, total.threeD);
  assert.equal(
    page({ q: "Secret Sugar" }).items[0].entry.id,
    "jam-secret-sugar",
  );
  assert.equal(
    page({ q: "Gothicvania" }).items[0].entry.id,
    "gothicvania-codex",
  );
  for (const q of ["Unity", "平台跳跃", "Codex", "AI", "太空"]) {
    const matches = page({ q });
    assert.ok(matches.stats.total > 0, q);
    if (bilingual.has(q)) assert.deepEqual(matches.stats, bilingual.get(q), q);
    else bilingual.set(q, matches.stats);
  }
  const fixture = cards.get("example:jam-secret-sugar");
  const mock = { entries: [fixture], agents: {} };
  const key = fixture.entry.key;
  for (const q of ["Unity", "AI", "unity game", "AI game"])
    assert.equal(
      gamePage(mock, new URLSearchParams({ q }), [], {
        titles: { [key]: ["Community train game"] },
        search: { [key]: "community train game" },
      }).stats.total,
      0,
      q,
    );
  console.log(
    `Game catalog checks passed (${locale}): ${cards.size} listings, ${catalog.entries.filter((card) => card.entry.makingOf).length} making-of pages.`,
  );
}
