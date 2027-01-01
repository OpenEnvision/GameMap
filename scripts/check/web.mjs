import assert from "node:assert/strict";
import { readFile, readdir, stat, access } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { runInNewContext } from "node:vm";
import { parse } from "parse5";
import { loadContent } from "../lib/content.mjs";
import {
  assertPublicPaths,
  assertPublicSearch,
  assertPublicFiles,
} from "./retired-learning.mjs";
import {
  agentDiscoveryPurpose,
  isMakingOf,
} from "../lib/rendered-coverage.mjs";
import gameAudit from "../../data/segments/threejsai-game-audit.json" with { type: "json" };

const root = resolve("dist");
const site = JSON.parse(
  await readFile(resolve(root, "site-manifest.json"), "utf8"),
);
const { registry, translate } = await loadContent(site.base);
assert.deepEqual(site.docs, []);
assertPublicPaths(site.pages, "Published pages");
await assertPublicFiles(root);
const papers = registry.all("paper");
const origin = "https://static.test";
const missing = new Set();
let checked = 0;
const files = new Map();
const auditedGameUrls = new Map(
  gameAudit.rows
    .filter((row) => row.status === "accepted")
    .map((row) => [`example:${row.example}`, row.gameUrl]),
);

async function targetExists(path) {
  if (files.has(path)) return files.get(path);
  let file = resolve(root, decodeURIComponent(path));
  if (file !== root && !file.startsWith(root + sep)) return false;
  try {
    const info = await stat(file);
    if (info.isDirectory()) file = resolve(file, "index.html");
    await access(file);
    files.set(path, true);
    return true;
  } catch {
    files.set(path, false);
    return false;
  }
}
function textContent(node) {
  return node.nodeName === "#text"
    ? node.value
    : (node.childNodes || []).map(textContent).join(" ");
}
function elements(node, out = []) {
  if (node.tagName) out.push(node);
  for (const child of node.childNodes || []) elements(child, out);
  return out;
}
const attribute = (node, name) =>
  node.attrs?.find((item) => item.name === name)?.value;
const hasClass = (node, name) =>
  attribute(node, "class")?.split(/\s+/).includes(name);

for (const prefix of ["", "zh/"]) {
  const path = `${prefix}papers/`;
  assert.deepEqual(
    site.pages.filter((page) => page.startsWith(path) && page !== path),
    [`${path}index/`],
    `${path}: the title index is the only nested static page`,
  );
  const generated = await readdir(resolve(root, path), { withFileTypes: true });
  assert.deepEqual(
    generated.filter((entry) => entry.isDirectory()).map((entry) => entry.name),
    ["index"],
    `${path}: no per-paper folders in the build output`,
  );
}

function assertAgentToolkit(tree, path) {
  const locale = path.startsWith("zh/") ? "zh" : "en";
  const agents = registry.all("agent").filter(agentDiscoveryPurpose);
  const skillLink = tree.find(
    (node) => node.tagName === "a" && hasClass(node, "agent-skills-link"),
  );
  assert.ok(skillLink, `${path}: link to the game skills collection`);
  assert.ok(attribute(skillLink, "href")?.endsWith(`/${path}?kind=skill`));
  const skillCount = agents.filter(({ data }) => data.kind === "skill").length;
  assert.equal(
    textContent(skillLink).trim().replace(/\s+/g, " "),
    `${translate(locale, "Skills")} ${skillCount}`,
  );
  const results = tree.find(
    (node) => attribute(node, "id") === "agent-toolkit-results",
  );
  assert.ok(results, `${path}: missing toolkit results`);
  const sections = elements(results).filter(
    (node) =>
      node.tagName === "section" &&
      attribute(node, "id")?.startsWith("agent-purpose-"),
  );
  assert.deepEqual(
    sections.map((section) => attribute(section, "id")),
    ["agent-purpose-create", "agent-purpose-play"],
    `${path}: list Create games and Play games as separate sections`,
  );
  const purposeFilters = tree.filter(
    (node) =>
      node.tagName === "button" &&
      attribute(node, "aria-controls") === "agent-toolkit-results",
  );
  assert.deepEqual(
    purposeFilters.map((node) => attribute(node, "data-purpose") ?? "all"),
    ["all", "create", "play"],
    `${path}: offer only creation, gameplay and all tools in purpose controls`,
  );
  assert.deepEqual(
    purposeFilters
      .filter((node) => attribute(node, "aria-pressed") === "true")
      .map((node) => attribute(node, "data-purpose") ?? "all"),
    ["all"],
    `${path}: show both purposes on first visit`,
  );
  const kindFilter = tree.find(
    (node) =>
      node.tagName === "select" &&
      attribute(node, "aria-label") ===
        translate(locale, "Agent resource kind"),
  );
  assert.ok(kindFilter, `${path}: keep the kind filter`);
  assert.deepEqual(
    elements(kindFilter)
      .filter((node) => node.tagName === "option")
      .map((node) => attribute(node, "value"))
      .sort(),
    [...new Set(["all", ...agents.map(({ data }) => data.kind)])].sort(),
    `${path}: show only kinds available in the toolkit`,
  );
  const usageLabels = {
    "development-playtesting": "Development playtesting",
    "gameplay-agent": "Runnable game agent",
    "gameplay-tool": "Game control toolkit",
  };
  const labels = { create: "Create games", play: "Play games" };
  for (const section of sections) {
    const purpose = attribute(section, "id").replace("agent-purpose-", "");
    const parts = elements(section);
    const heading = parts.find((node) => node.tagName === "h2");
    assert.ok(heading, `${path}: missing ${purpose} heading`);
    assert.equal(
      textContent(heading).trim(),
      translate(locale, labels[purpose]),
    );
    const cards = parts.filter(
      (node) =>
        node.tagName === "article" &&
        attribute(node, "data-content-ref")?.startsWith("agent:"),
    );
    const expected = agents.filter(
      (entry) => agentDiscoveryPurpose(entry) === purpose,
    );
    assert.deepEqual(
      cards.map((card) => attribute(card, "data-content-ref")).sort(),
      expected.map((entry) => entry.key).sort(),
      `${path}: ${purpose} renders each matching card once`,
    );
    for (const card of cards) {
      const key = attribute(card, "data-content-ref");
      const entry = registry.byKey(key);
      const cardParts = elements(card);
      assert.ok(
        cardParts.some(
          (node) =>
            node.tagName === "time" &&
            attribute(node, "datetime") === entry.data.reviewed,
        ),
        `${path}: ${key} must show its review date`,
      );
      assert.ok(
        cardParts.some(
          (node) =>
            node.tagName === "a" &&
            attribute(node, "href")?.endsWith(`/agents/${entry.id}/`),
        ),
        `${path}: ${key} must link to its source-backed record`,
      );
      assert.ok(
        cardParts.some(
          (node) =>
            node.tagName === "a" &&
            [
              entry.data.sourceUrl,
              entry.data.codeUrl,
              entry.data.evidenceUrl,
            ].includes(attribute(node, "href")),
        ),
        `${path}: ${key} must link to a cited source or setup`,
      );
      if (entry.data.kind === "skill") {
        const primary = cardParts.find(
          (node) => node.tagName === "a" && hasClass(node, "agent-entry-setup"),
        );
        assert.ok(primary, `${path}: ${key} needs a direct skill link`);
        assert.equal(attribute(primary, "href"), entry.data.codeUrl);
        const origin = entry.data.official
          ? "Official skill"
          : "Community skill";
        assert.ok(textContent(card).includes(translate(locale, origin)));
      }
      const usage = usageLabels[entry.data.kind];
      if (usage) {
        const usageLabel = translate(locale, usage);
        if (locale === "zh")
          assert.notEqual(usageLabel, usage, `${path}: translate ${usage}`);
        assert.ok(
          textContent(card).includes(usageLabel),
          `${path}: ${key} must show its gameplay or testing role`,
        );
        assert.ok(
          cardParts.some(
            (node) =>
              node.tagName === "summary" &&
              textContent(node).trim() === translate(locale, "Setup & limits"),
          ),
          `${path}: ${key} must expose its setup limitations`,
        );
      }
    }
  }
}

async function assertGameGallery(tree, path) {
  const catalog = JSON.parse(
    await readFile(resolve(root, path, "catalog.json"), "utf8"),
  );
  const index = JSON.parse(
    await readFile(resolve(root, path, "search.json"), "utf8"),
  );
  const expectedKeys = catalog.entries.map(({ entry }) => entry.key).sort();
  const titleIndex = tree.find(
    (node) => attribute(node, "id") === "game-title-index",
  );
  assert.ok(titleIndex, `${path}: static game directory`);
  const listedKeys = elements(titleIndex)
    .map((node) => attribute(node, "data-content-ref"))
    .filter(Boolean)
    .sort();
  assert.deepEqual(
    listedKeys,
    expectedKeys,
    `${path}: static and interactive directories agree`,
  );
  assert.deepEqual(
    Object.keys(index.search).sort(),
    expectedKeys,
    `${path}: search every listed game once`,
  );
  assert.deepEqual(
    Object.keys(index.titles).sort(),
    expectedKeys,
    `${path}: no stale title aliases`,
  );
  for (const { entry } of catalog.entries) {
    const record = registry.byKey(entry.key);
    assert.ok(
      record && !registry.gameAliasFor(record),
      `${path}: unknown or duplicate game ${entry.key}`,
    );
    assert.equal(
      Boolean(entry.makingOf),
      Boolean(isMakingOf(record)),
      entry.key,
    );
  }
  const grid = tree.find((node) => attribute(node, "id") === "game-examples");
  assert.ok(grid, `${path} must render the game gallery`);
  const cards = grid.childNodes.filter((node) =>
    hasClass(node, "example-card"),
  );
  assert.ok(cards.length, `${path} must render game cards`);
  assert.equal(
    attribute(cards[0], "data-cover-kind"),
    "gameplay",
    `${path} must open with gameplay screenshots`,
  );
  let reachedTextCard = false;
  for (const card of cards) {
    const record = attribute(card, "data-content-ref");
    const key = `${path} ${record}`;
    const parts = elements(card);
    const poster = parts.find((node) => hasClass(node, "example-image"));
    const cover = attribute(card, "data-cover-kind");
    const direct = attribute(card, "data-direct-link") === "true";
    const entry = registry.byKey(record);
    assert.ok(entry, `${key} must have a content record`);
    assert.ok(
      !registry.gameAliasFor(entry),
      `${key}: alternate record in gallery`,
    );
    const makingOf = isMakingOf(entry);
    const gameLink = registry.gameLinkFor(entry);
    assert.equal(direct, Boolean(gameLink), `${key}: original game link`);
    const cases = parts.filter((node) => hasClass(node, "example-record-link"));
    if (makingOf) {
      const zh = path.startsWith("zh/");
      assert.equal(cases.length, 1, `${key}: one making-of link`);
      assert.equal(cases[0].tagName, "a", key);
      assert.equal(
        attribute(cases[0], "href"),
        site.base + (zh ? "zh/" : "") + entry.url.slice(1),
        `${key}: localized making-of URL`,
      );
      assert.equal(
        textContent(cases[0]).trim(),
        translate(zh ? "zh" : "en", "How it was built"),
        key,
      );
    } else if (direct) {
      assert.equal(cases.length, 0, `${key}: direct game links only`);
    }
    assert.ok(
      !parts.some((node) => hasClass(node, "game-preview-unavailable")),
      `${key} must not show a placeholder cover`,
    );
    if (cover) {
      assert.equal(cover, "gameplay", `${key} must use a gameplay cover`);
      assert.ok(!reachedTextCard, `${key} must appear before text-only cards`);
      assert.ok(
        poster?.childNodes.some((node) => node.tagName === "img"),
        `${key} must show a real image`,
      );
    } else {
      reachedTextCard = true;
      assert.ok(!poster, `${key} must not reserve a cover area`);
    }
    if (gameLink) {
      const links = parts.filter((node) => node.tagName === "a");
      const titles = links.filter((node) => node.parentNode.tagName === "h3");
      assert.equal(titles.length, 1, `${key} must have exactly one title link`);
      const target = attribute(titles[0], "href");
      assert.equal(target, gameLink.url, `${key}: original game URL`);
      assert.equal(
        attribute(card, "data-access-kind"),
        gameLink.kind,
        `${key}: game access kind`,
      );
      assert.match(new URL(target).protocol, /^https?:$/, `${key}: game URL`);
      if (poster) {
        assert.equal(poster.tagName, "a", `${key}: cover must be a link`);
        assert.equal(attribute(poster, "href"), target, `${key}: cover URL`);
      }
      assert.equal(
        links.filter((link) => attribute(link, "href") === target).length,
        poster ? 2 : 1,
        `${key} must not add another game action`,
      );
      assert.ok(
        links.every(
          (link) =>
            cases.includes(link) ||
            /^https?:\/\//i.test(attribute(link, "href")),
        ),
        `${key}: local links must point to the making-of page`,
      );
      assert.ok(
        !parts.some((node) =>
          ["example-access-link", "game-rating-summary"].some((name) =>
            hasClass(node, name),
          ),
        ),
        `${key} must not show separate access or rating controls`,
      );
      const disclosure = parts.find((node) =>
        hasClass(node, "game-ai-disclosure"),
      );
      if (disclosure) {
        const data = entry.data;
        assert.equal(
          disclosure.tagName,
          "details",
          `${key}: native disclosure`,
        );
        assert.equal(
          attribute(disclosure, "open"),
          undefined,
          `${key}: collapsed by default`,
        );
        const metadata = elements(disclosure);
        assert.ok(
          metadata.some((node) => node.tagName === "summary"),
          key,
        );
        assert.ok(
          metadata.some(
            (node) =>
              attribute(node, "data-content-field") === "aiUse" &&
              textContent(node).trim(),
          ),
          `${key}: AI use text`,
        );
        const urls = [
          ...new Set([
            data.evidence.url,
            ...(data.distribution ?? []).map(({ url }) => url),
          ]),
        ].filter((url) => url !== target);
        assert.deepEqual(
          metadata
            .filter((node) => node.tagName === "a")
            .map((node) => attribute(node, "href")),
          urls,
          `${key}: unique evidence and alternate releases`,
        );
      }
      const auditedUrl = auditedGameUrls.get(record);
      if (auditedUrl) {
        assert.equal(target, auditedUrl, `${key}: original audited game URL`);
        assert.equal(links.length, poster ? 2 : 1, `${key}: game links only`);
      }
    } else if (!cover) {
      assert.ok(
        parts.some((node) => hasClass(node, "example-access-link")),
        `${key} must still link to the game or project`,
      );
    }
  }
}

function assertSocialShowcase(tree, path) {
  const platformButtons = tree.filter(
    (node) =>
      node.tagName === "button" &&
      hasClass(node, "social-platform-pill") &&
      attribute(node, "aria-controls") === "social-showcase-results",
  );
  assert.deepEqual(
    platformButtons.map((node) => attribute(node, "data-platform")),
    ["all", "x", "youtube", "bilibili", "reddit"],
    `${path}: expose all four social platform filters`,
  );
  const results = tree.find(
    (node) => attribute(node, "id") === "social-showcase-results",
  );
  assert.ok(results, `${path}: missing social showcase results`);
  const cards = elements(results).filter(
    (node) => node.tagName === "article" && hasClass(node, "social-card"),
  );
  const standaloneKeys = cards
    .map((card) => attribute(card, "data-content-key"))
    .filter((key) => key?.startsWith("social-post:"))
    .sort();
  assert.deepEqual(
    standaloneKeys,
    registry
      .all("social-post")
      .map((entry) => entry.key)
      .sort(),
    `${path}: render every standalone social-post record once`,
  );
  assert.ok(
    cards.length > standaloneKeys.length,
    `${path}: include existing games with verified social launch posts`,
  );
  const platformsPresent = new Set(
    cards.map((card) => attribute(card, "data-platform")),
  );
  for (const platform of ["x", "youtube", "bilibili", "reddit"]) {
    assert.ok(
      platformsPresent.has(platform),
      `${path}: expected showcase cards for platform ${platform}`,
    );
  }
}

function assertHomeAbout(tree, path) {
  const locale = path.startsWith("zh/") ? "zh" : "en";
  const [section] = tree.filter((node) => attribute(node, "id") === "about");
  assert.ok(section, "Missing homepage introduction");
  assert.ok(
    tree.indexOf(section) <
      tree.findIndex((node) => hasClass(node, "game-wall")),
  );
  const name = elements(section).find((node) => node.tagName === "strong");
  assert.equal(textContent(name), "OpenEnvision X Tencent");
  const nav = tree.find((node) => hasClass(node, "desktop-navigation"));
  const links = elements(nav).filter((node) => hasClass(node, "nav-direct"));
  assert.equal(textContent(links[1]).trim(), translate(locale, "About"));
  assert.equal(attribute(links[1], "href"), site.base + path + "#about");
  const gamesPillar = elements(nav).find(
    (node) => attribute(node, "data-pillar") === "games",
  );
  assert.ok(gamesPillar, `${path}: games navigation pillar`);
  assert.deepEqual(
    elements(gamesPillar)
      .filter((node) => node.tagName === "a")
      .map((node) => attribute(node, "href")),
    [`${site.base}${path}examples/`, `${site.base}${path}posts/`],
    `${path}: games pillar links to Game examples and Social showcase`,
  );
  assert.deepEqual(
    elements(nav)
      .map((node) => attribute(node, "data-pillar"))
      .filter(Boolean),
    ["games", "tools", "research"],
    `${path}: keep the remaining navigation groups`,
  );
  const credits = tree.find(
    (node) =>
      node.tagName === "a" &&
      attribute(node, "href") ===
        "https://github.com/OpenEnvision/GameMap/blob/main/docs/reference/media-sources.md",
  );
  assert.ok(credits, `${path}: preserve the media attribution link`);
  assert.equal(textContent(credits).trim(), translate(locale, "Credits"));
}

function assertHomeMcp(tree, path) {
  const locale = path.startsWith("zh/") ? "zh" : "en";
  const prefix = site.base + path;
  assert.ok(
    !tree.some((node) => hasClass(node, "hm-dirs")),
    `${prefix}: the homepage must not show the task-category grid`,
  );
  const section = tree.find(
    (node) => attribute(node, "id") === "models-and-mcp",
  );
  assert.ok(section, `${prefix}: missing featured MCP section`);
  const links = elements(section)
    .filter((node) => node.tagName === "a")
    .map((node) => attribute(node, "href"));
  const catalog = registry
    .all("resource")
    .filter(({ data }) => data.category === "engine-mcp");
  const featured = [
    "unity-cli-mcp",
    "unreal-editor-mcp",
    "godot-mcp",
    "roblox-studio-mcp",
    "mcp-for-blender",
    "phaser-editor-mcp",
    "cocos-creator-mcp",
    "gdevelop-ai-mcp",
  ];
  const directory = `${prefix}resources/?collection=all&category=engine-mcp#resource-results`;
  assert.deepEqual(links, [
    directory,
    ...featured.map((id) => `${prefix}resources/${id}/`),
  ]);
  for (const id of featured)
    assert.ok(
      catalog.some((entry) => entry.id === id),
      id,
    );
  const browse = elements(section).find(
    (node) => attribute(node, "href") === directory,
  );
  assert.equal(
    textContent(browse).trim(),
    translate(locale, "Browse all {count} MCP servers", {
      count: catalog.length,
    }),
  );
}

function assertHomeToolkit(tree, path) {
  const section = tree.find(
    (node) => attribute(node, "aria-labelledby") === "hm-toolkit-title",
  );
  assert.ok(section, `${path}: missing the homepage toolkit`);
  const groups = elements(section).filter((node) =>
    attribute(node, "data-group"),
  );
  assert.deepEqual(
    groups.map((node) => attribute(node, "data-group")),
    ["code", "engines", "art", "production"],
  );
  const cards = groups.flatMap((node) =>
    elements(node).filter(
      (child) => child.tagName === "a" && hasClass(child, "hm-tool"),
    ),
  );
  assert.equal(cards.length, 28, `${path}: keep all featured tools`);
  const featuredUrls = new Set(cards.map((card) => attribute(card, "href")));
  assert.equal(featuredUrls.size, cards.length);
  for (const id of ["google-playground", "astrocade"])
    assert.ok(featuredUrls.has(`${site.base}${path}resources/${id}/`), id);
  for (const card of cards) {
    const imgs = elements(card).filter((node) => node.tagName === "img");
    assert.equal(imgs.length, 1, `${path}: one brand logo per tool`);
    assert.equal(attribute(imgs[0], "loading"), "eager");
  }
}

async function assertHomeDirectoryCounts(tree, path) {
  const games = JSON.parse(
    await readFile(resolve(root, path, "examples/catalog.json"), "utf8"),
  ).entries;
  const playable = games.filter(
    (game) => game.gameLink?.kind === "playable",
  ).length;
  const gameTotal = tree.find(
    (node) =>
      hasClass(node, "hm-stat") &&
      attribute(node, "href") === `${site.base}${path}examples/`,
  );
  assert.ok(gameTotal, `${path}: total games link`);
  assert.equal(
    textContent(
      elements(gameTotal).find((node) => node.tagName === "strong"),
    ).trim(),
    games.length.toLocaleString("en-US"),
  );
  const playableTotal = tree.find(
    (node) =>
      node.tagName === "a" &&
      attribute(node, "href") ===
        `${site.base}${path}examples/?access=playable` &&
      elements(node).some((child) => child.tagName === "b"),
  );
  assert.ok(playableTotal, `${path}: browser-playable count`);
  assert.equal(
    Number(
      textContent(
        elements(playableTotal).find((node) => node.tagName === "b"),
      ).trim(),
    ),
    playable,
  );
  const loadPage = async (page) =>
    elements(
      parse(await readFile(resolve(root, path, page, "index.html"), "utf8")),
    );
  const [resources, agents] = await Promise.all([
    loadPage("resources"),
    loadPage("agents"),
  ]);
  const collections = elements(
    resources.find((node) => hasClass(node, "resource-collections")),
  );
  const allResources = collections.find((node) => node.tagName === "button");
  const defaultTools = collections.find(
    (node) =>
      node.tagName === "button" && attribute(node, "aria-pressed") === "true",
  );
  const allAgents = agents.find(
    (node) => attribute(node, "data-purpose") === "all",
  );
  const countIn = (node, predicate) => {
    const value = textContent(elements(node).find(predicate)).trim();
    assert.match(value, /^(?:\d+|\d{1,3}(?:,\d{3})+)$/u);
    return Number(value.replaceAll(",", ""));
  };
  const strong = (node) => node.tagName === "strong";
  const allResourcesCount = countIn(allResources, strong);
  const expected = new Map([
    ["resources/", countIn(defaultTools, strong)],
    [
      "agents/",
      countIn(allAgents, (node) => hasClass(node, "agent-purpose-total")),
    ],
  ]);

  for (const group of ["hm-chapter-links", "hm-pillar-links"]) {
    const links = tree
      .filter((node) => hasClass(node, group))
      .flatMap((node) =>
        elements(node).filter((child) => child.tagName === "a"),
      );
    const counts = new Map(expected);
    // The story's games chapter features one selected case instead of a directory.
    if (group === "hm-pillar-links") counts.set("examples/", games.length);
    for (const [destination, count] of counts) {
      const link = links.find(
        (item) =>
          attribute(item, "href") === `${site.base}${path}${destination}`,
      );
      assert.ok(
        link && count > 0,
        `${path}${group}: ${destination} default scope`,
      );
      assert.equal(
        countIn(link, (node) => node.tagName === "b"),
        count,
      );
    }
  }
  const hero = tree.find(
    (node) =>
      hasClass(node, "hm-stat") &&
      attribute(node, "href") ===
        `${site.base}${path}resources/?collection=all`,
  );
  assert.ok(
    hero && allResourcesCount > 0,
    `${path}: homepage total resources scope`,
  );
  assert.equal(countIn(hero, strong), allResourcesCount);
}

for (const path of site.pages) {
  const file = resolve(root, path, "index.html");
  const html = await readFile(file, "utf8");
  const tree = elements(parse(html));
  assert.equal(
    tree.filter((node) => node.tagName === "h1").length,
    path === "zh/404/" ? 0 : 1,
    `One clear page title: ${path || "/"}`,
  );
  assert.ok(
    !tree.some(
      (node) =>
        ["learn", "docs"].includes(attribute(node, "data-pillar")) ||
        attribute(node, "data-document-redirect") !== undefined ||
        hasClass(node, "learning-hub"),
    ),
    `${path}: retired learning navigation or reader`,
  );
  if (path === "papers/" || path === "zh/papers/") {
    const prefix = path.startsWith("zh/") ? "zh/" : "";
    const cards = tree.filter(
      (node) =>
        node.tagName === "article" &&
        attribute(node, "data-content-ref")?.startsWith("paper:"),
    );
    assert.equal(
      cards.length,
      Math.min(24, papers.length),
      `${path}: render only the initial paper page`,
    );
    assert.ok(
      tree.some(
        (node) =>
          node.tagName === "a" &&
          attribute(node, "data-paper-title-index") !== undefined &&
          attribute(node, "href") === `${site.base}${prefix}papers/index/`,
      ),
      `${path}: link to the full paper title index`,
    );
    const catalog = JSON.parse(
      await readFile(resolve(root, prefix, "papers/catalog.json"), "utf8"),
    );
    assert.deepEqual(
      catalog.entries.map(({ key }) => key).sort(),
      papers.map(({ key }) => key).sort(),
      `${path}: retain every paper for lazy discovery`,
    );
  }
  if (path === "" || path === "zh/") {
    assertHomeAbout(tree, path);
    assertHomeMcp(tree, path);
    assertHomeToolkit(tree, path);
    await assertHomeDirectoryCounts(tree, path);
  }
  if (path === "examples/" || path === "zh/examples/")
    await assertGameGallery(tree, path);
  if (path === "posts/" || path === "zh/posts/")
    assertSocialShowcase(tree, path);
  if (path === "agents/" || path === "zh/agents/")
    assertAgentToolkit(tree, path);
  for (const node of tree) {
    const attrs = Object.fromEntries(
      node.attrs.map((attr) => [attr.name, attr.value]),
    );
    const href = ["a", "link"].includes(node.tagName)
      ? attrs.href
      : ["img", "script", "source", "video"].includes(node.tagName)
        ? attrs.src
        : undefined;
    if (
      !href ||
      href.startsWith("#") ||
      /^(?:data:|mailto:|tel:|javascript:)/i.test(href)
    )
      continue;
    const url = new URL(href, origin + site.base + path);
    if (url.origin !== origin) continue;
    checked++;
    if (!url.pathname.startsWith(site.base)) {
      missing.add(`${path || "/"} → outside base: ${href}`);
      continue;
    }
    const relative = url.pathname.slice(site.base.length);
    assertPublicPaths([relative], path || "/");
    if (!(await targetExists(relative)))
      missing.add(`${path || "/"} → missing: ${href}`);
  }
}
const search = JSON.parse(
  await readFile(resolve(root, "search-index.json"), "utf8"),
);
assert.ok(Object.keys(search).length > 0, "A static search index is required");
for (const locale of ["", "zh/"]) {
  const full = locale
    ? JSON.parse(
        await readFile(resolve(root, locale, "search-index.json"), "utf8"),
      )
    : search;
  const quick = JSON.parse(
    await readFile(resolve(root, locale, "search-quick-index.json"), "utf8"),
  );
  assertPublicSearch(full, locale + "search-index.json");
  assertPublicSearch(quick, locale + "search-quick-index.json");
  assert.equal(quick.version, full.version);
  assert.deepEqual(
    quick.documents,
    full.documents.map(({ text, alternateText, ...summary }) => summary),
    `${locale || "en"}: quick search must keep full index identities and summaries without body text`,
  );
}
const sitemap = await readFile(resolve(root, "sitemap.xml"), "utf8");
const sitemapPaths = new Set(
  Array.from(
    sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
    ([, href]) => new URL(href).pathname,
  ),
);
assert.ok(sitemapPaths.size > 0, "Public pages need a sitemap");
for (const path of sitemapPaths) {
  assert.ok(
    path.startsWith(site.base),
    `Sitemap path outside deployment base: ${path}`,
  );
  assertPublicPaths([path.slice(site.base.length)], "Sitemap");
}

const oldPaper = papers.find(({ id }) => id === "paper-arxiv-2611-30771");
assert.ok(oldPaper, "Use an approved paper to verify legacy bookmarks");
for (const [file, fallback] of [
  ["404.html", site.base],
  ["404/index.html", site.base],
  ["zh/404/index.html", site.base + "zh/"],
]) {
  const html = await readFile(resolve(root, file), "utf8");
  const nodes = elements(parse(html, { scriptingEnabled: false }));
  const hasMeta = (name, value, content) =>
    nodes.some((node) => {
      const attrs = Object.fromEntries(
        node.attrs.map((attr) => [attr.name, attr.value]),
      );
      return (
        node.tagName === "meta" &&
        attrs[name] === value &&
        attrs.content === content
      );
    });
  assert.ok(!nodes.some((node) => node.tagName === "h1"), file);
  const script = nodes.find(
    (node) => node.tagName === "script" && !node.attrs.length,
  );
  assert.ok(script, file);
  const checkRedirect = (pathname, target) => {
    const redirects = [];
    runInNewContext(
      textContent(script),
      {
        location: { pathname, replace: (value) => redirects.push(value) },
      },
      { timeout: 100 },
    );
    assert.deepEqual(redirects, [target], `${file}: ${pathname}`);
  };
  checkRedirect(site.base + "docs/zh/guides/overview/", site.base + "zh/");
  for (const locale of ["", "zh/"]) {
    const home = site.base + locale;
    for (const stale of [
      "docs/",
      "docs/reader/",
      "learn/three-room/",
      "skills/missing/",
    ])
      checkRedirect(home + stale, home);
    const path = `${site.base}${locale}papers/`;
    for (const [suffix, target] of [
      [`${oldPaper.id}/`, `${path}index/#${oldPaper.id}`],
      ["paper-nonexistent-record/", path],
      ["index/", path],
    ])
      checkRedirect(path + suffix, target);
  }
  assert.ok(hasMeta("name", "robots", "noindex"), file);
  assert.ok(hasMeta("http-equiv", "refresh", `0;url=${fallback}`), file);
}
await access(resolve(root, ".nojekyll"));
const notices = await readFile(
  resolve(root, "THIRD-PARTY-NOTICES.txt"),
  "utf8",
);
assert.ok(
  notices.includes("SIL OPEN FONT LICENSE") && notices.includes("fumadocs-ui"),
  "Keep upstream font and framework license notices with the built site",
);
assert.equal(
  missing.size,
  0,
  `Broken static routes or assets:\n${[...missing].join("\n")}`,
);
console.log(
  `Static-site checks passed: ${site.pages.length} pre-rendered pages, ${checked} internal links/assets, offline search, and missing-link redirects. Base: ${site.base}`,
);
