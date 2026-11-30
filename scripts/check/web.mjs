import assert from "node:assert/strict";
import { readFile, stat, access } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { parse } from "parse5";
import { loadContent } from "../lib/content.mjs";
import { assertHistoricalDocumentEvidence } from "../lib/remote-document-evidence.mjs";
import gameAudit from "../../data/segments/threejsai-game-audit.json" with { type: "json" };

const root = resolve("dist");
const site = JSON.parse(
  await readFile(resolve(root, "site-manifest.json"), "utf8"),
);
const { registry } = await loadContent(site.base);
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
function assertGameGallery(tree, path) {
  const attribute = (node, name) =>
    node.attrs?.find((item) => item.name === name)?.value;
  const hasClass = (node, name) =>
    attribute(node, "class")?.split(/\s+/).includes(name);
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
    const gameLink = registry.gameLinkFor(entry);
    assert.equal(direct, Boolean(gameLink), `${key}: original game link`);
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
        links.every((link) => /^https?:\/\//i.test(attribute(link, "href"))),
        `${key} must not link to a local case page`,
      );
      assert.ok(
        !parts.some((node) =>
          [
            "example-access-link",
            "example-record-link",
            "game-rating-summary",
          ].some((name) => hasClass(node, name)),
        ),
        `${key} must not show separate access or case controls`,
      );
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

for (const path of site.pages) {
  const file = resolve(root, path, "index.html");
  const html = await readFile(file, "utf8");
  const tree = elements(parse(html));
  assert.equal(
    tree.filter((node) => node.tagName === "h1").length,
    path === "zh/404/" ? 0 : 1,
    `One clear page title: ${path || "/"}`,
  );
  assertHistoricalDocumentEvidence(html, path);
  if (path === "examples/" || path === "zh/examples/")
    assertGameGallery(tree, path);
  if (site.docs.some((document) => path === `docs/${document.slug}/`)) {
    const body = tree.find((node) =>
      node.attrs.some(
        (attr) =>
          attr.name === "class" && attr.value.split(/\s+/).includes("prose"),
      ),
    );
    assert.ok(
      body && textContent(body).trim().length > 80,
      `Document body must be rendered into HTML, not a client-only placeholder: ${path}`,
    );
    for (let parent = body; parent; parent = parent.parentNode)
      assert.ok(
        !parent.attrs?.some((attr) => attr.name === "hidden"),
        `Article must not require a script to reveal a streamed hidden chunk: ${path}`,
      );
    const dataPath = path.replace(/\/$/, "") + ".data";
    await access(resolve(root, dataPath));
  }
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
    if (!(await targetExists(url.pathname.slice(site.base.length))))
      missing.add(`${path || "/"} → missing: ${href}`);
  }
}
const search = JSON.parse(
  await readFile(resolve(root, "search-index.json"), "utf8"),
);
assert.ok(Object.keys(search).length > 0, "A static search index is required");
assert.ok(
  JSON.stringify(search).includes("/docs/guides/practical-guide"),
  "Search must index the document content",
);
for (const locale of ["", "zh/"]) {
  const full = locale
    ? JSON.parse(
        await readFile(resolve(root, locale, "search-index.json"), "utf8"),
      )
    : search;
  const docs = JSON.parse(
    await readFile(resolve(root, locale, "docs-search-index.json"), "utf8"),
  );
  const quick = JSON.parse(
    await readFile(resolve(root, locale, "search-quick-index.json"), "utf8"),
  );
  assert.equal(docs.version, full.version);
  assert.equal(quick.version, full.version);
  assert.deepEqual(
    docs.documents,
    full.documents.filter((entry) => entry.kind === "document"),
    `${locale || "en"}: documentation search must export the full set of indexed documents`,
  );
  assert.deepEqual(
    quick.documents,
    full.documents.map(({ text, alternateText, ...summary }) => summary),
    `${locale || "en"}: quick search must keep full index identities and reader summaries without article text`,
  );
  for (const [slug, chinese, english] of [
    ["guides/practical-guide", "Three.js 原型", "Three.js prototype"],
    ["guides/level-design", "灰盒盲测", "blind playtest"],
    ["assets/generation-delivery", "资产交付", "asset handoff"],
  ]) {
    const guide = quick.documents.find(
      ({ key }) => key === `document:${locale}${slug}`,
    );
    assert.ok(guide?.description && guide.alternateDescription, slug);
    assert.ok(
      guide.aliases.includes(chinese) && guide.aliases.includes(english),
      slug,
    );
  }
}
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
  assert.ok(
    nodes.some((node) => node.tagName === "script" && !node.attrs.length),
    file,
  );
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
  `Static-site checks passed: ${site.pages.length} pre-rendered pages, ${site.docs.length} documents, ${checked} internal links/assets, offline search, and missing-link redirects. Base: ${site.base}`,
);
