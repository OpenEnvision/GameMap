import assert from "node:assert/strict";
import { parse } from "parse5";
import resourceTaxonomy from "../../website/content/taxonomy.json" with { type: "json" };
import {
  normalizeGameUrl,
  selectWorkflowHighlightIndices,
} from "../../website/content/game-detail.ts";

export const attributes = (node) =>
  Object.fromEntries((node.attrs || []).map((attr) => [attr.name, attr.value]));
export const textContent = (node) =>
  node.nodeName === "#text"
    ? node.value
    : (node.childNodes || []).map(textContent).join("");
const normalizeText = (text) => text.replace(/\s+/g, " ").trim();
// Paths and steps remain authoring records but have no public pages or search results.
export const publicEntries = (registry) =>
  registry.entries.filter(
    (entry) => entry.kind !== "path" && entry.kind !== "step",
  );
export function researchRecordVisible(kind, data) {
  if (kind !== "repository-research" || !data || typeof data !== "object")
    return true;
  return !(
    data.disposition === "unavailable" ||
    data.review_status !== "source-reviewed" ||
    (data.availability !== "available" &&
      data.availability !== "public_available") ||
    data.archived === true ||
    data.is_fork === true ||
    /placeholder|unavailable/i.test(data.inspection_scope ?? "")
  );
}
function collectionRecordVisible({ kind, data }) {
  if (kind === "resource")
    return (
      resourceTaxonomy.categories[data.category]?.listed !== false &&
      resourceTaxonomy.collections[data.collection]?.listed !== false
    );
  return researchRecordVisible(kind, data);
}
export function agentDiscoveryPurpose({ id, data }) {
  if (data.purpose === "general")
    return data.kind === "client" ? "create" : undefined;
  if (
    ["evaluation", "gameplay-evaluation", "code-example"].includes(data.kind) ||
    [
      "aider-pong-game-editing-transcript",
      "agent-game-ci-evidence-workflow",
    ].includes(id)
  )
    return undefined;
  return data.purpose;
}
function hasCollectionDiscovery(entry) {
  return entry.kind === "agent"
    ? Boolean(agentDiscoveryPurpose(entry))
    : collectionRecordVisible(entry);
}
const collectionInventory = (entry, collectionUrl) =>
  entry.kind === "paper" ? `${collectionUrl}index/` : collectionUrl;
export function elements(node, result = []) {
  if (node.tagName) result.push(node);
  for (const child of node.childNodes || []) elements(child, result);
  return result;
}
export function parsePage(html) {
  const tree = parse(html);
  return { tree, nodes: elements(tree) };
}
function visibilityProblem(node) {
  for (let parent = node; parent; parent = parent.parentNode) {
    const attrs = attributes(parent);
    if (["script", "style", "template"].includes(parent.tagName))
      return "cannot be serialized data or a template";
    if (
      Object.hasOwn(attrs, "hidden") ||
      Object.hasOwn(attrs, "inert") ||
      attrs["aria-hidden"] === "true" ||
      /(?:display\s*:\s*none|visibility\s*:\s*hidden)/.test(
        attrs.style || "",
      ) ||
      (attrs.class || "")
        .split(/\s+/)
        .some((token) => ["hidden", "sr-only"].includes(token))
    )
      return "must be readable without JavaScript";
  }
}
function visible(node, context) {
  const problem = visibilityProblem(node);
  assert.ok(!problem, `${context} ${problem}`);
}
function address(value, base, page) {
  const url = new URL(
    value,
    "https://content.test" + base + page.replace(/^\//, ""),
  );
  if (
    url.origin === "https://content.test" &&
    base !== "/" &&
    url.pathname.startsWith(base)
  )
    url.pathname = "/" + url.pathname.slice(base.length);
  return url.href;
}
function containsText(nodes, value, context) {
  assert.ok(
    normalizeText(nodes.map(textContent).join(" ")).includes(
      normalizeText(value),
    ),
    `${context}: missing visible text ${JSON.stringify(value).slice(0, 160)}`,
  );
}
function containsURL(
  nodes,
  value,
  context,
  base,
  page,
  attr = "href",
  normalize = (url) => url,
) {
  assert.ok(
    nodes.some(
      (node) =>
        attributes(node)[attr] &&
        normalize(address(attributes(node)[attr], base, page)) ===
          normalize(address(value, base, page)),
    ),
    `${context}: missing ${attr} ${value}`,
  );
}
// Imported records repeat survey metadata. Authored AI cases must publish
// their own category, account of AI use, and project-specific steps.
export const isMakingOf = (entry) =>
  entry.kind === "example" &&
  (["ai-generated", "ai-assisted"].includes(entry.data.category) ||
    (entry.data.category === "community" &&
      !entry.data.intake &&
      entry.data.evidence &&
      entry.blocks.some((block) => block.field === "attribution")));
const gamePageOmission = new Set(["category", "aiUse", "steps"]);
const gamePageKinds = new Set(["example", "foundation", "threejs-game"]);
const gameDeduplicatedLinkFields = new Set([
  "demo",
  "source",
  "tutorial",
  "evidence",
  "distribution",
  "resourceIds",
]);
const gamePageOmits = (entry, block) =>
  !isMakingOf(entry) &&
  gamePageKinds.has(entry.kind) &&
  gamePageOmission.has(block.field);
function factProof(fact, nodes, context, base, page) {
  containsText(nodes, fact.label, context);
  if (fact.type === "group")
    fact.items.forEach((item) => factProof(item, nodes, context, base, page));
  else if (fact.type === "link")
    containsURL(nodes, fact.url, context, base, page);
  else containsText(nodes, fact.value, context);
}
function visibleText(node) {
  if (visibilityProblem(node)) return "";
  if (node.nodeName === "#text") return node.value;
  return (node.childNodes || []).map(visibleText).join("");
}

function insideSection(node, sectionId) {
  for (let parent = node; parent; parent = parent.parentNode) {
    if (attributes(parent).id === sectionId) return true;
  }
  return false;
}

function hasClassName(node, name) {
  return (attributes(node).class || "").split(/\s+/).includes(name);
}

function insideClass(node, name) {
  for (let parent = node; parent; parent = parent.parentNode) {
    if (hasClassName(parent, name)) return true;
  }
  return false;
}

function agentLinkProof(item, links, context, base, page) {
  const destination = address(item.url, base, page);
  const matches = links.filter(
    (link) => address(attributes(link).href, base, page) === destination,
  );
  assert.ok(matches.length, `${context}: missing visible link to ${item.url}`);
  if (item.note)
    assert.ok(
      matches.some((link) =>
        normalizeText(visibleText(link.parentNode)).includes(
          normalizeText(item.note),
        ),
      ),
      `${context}: missing visible note for ${item.url}`,
    );
}

function gameLinkProof(item, links, recordText, context, base, page) {
  const destination = normalizeGameUrl(address(item.url, base, page));
  const matches = links.filter(
    (link) =>
      normalizeGameUrl(address(attributes(link).href, base, page)) ===
      destination,
  );
  assert.ok(matches.length, `${context}: missing visible link to ${item.url}`);
  if (item.note)
    assert.ok(
      recordText.includes(normalizeText(item.note)),
      `${context}: missing visible note for ${item.url}`,
    );
}

export function assertRecordFields(
  entry,
  record,
  base = "/",
  englishEntry = entry,
) {
  visible(record, entry.key);
  const nodes = elements(record);
  const isGamePage = gamePageKinds.has(entry.kind);
  // Agent links can move into the hero or share a single action with another field.
  const agentLinks =
    entry.kind === "agent"
      ? nodes.filter(
          (node) =>
            node.tagName === "a" &&
            attributes(node).href &&
            normalizeText(visibleText(node)),
        )
      : undefined;
  // Game detail pages deduplicate links across Hero, At a glance, and the unified build ledger.
  const gameLinks = isGamePage
    ? nodes.filter(
        (node) =>
          node.tagName === "a" &&
          attributes(node).href &&
          !insideSection(node, "record-related") &&
          normalizeText(visibleText(node)),
      )
    : undefined;
  const gameRecordText = isGamePage
    ? normalizeText(
        nodes
          .filter(
            (node) =>
              node.tagName !== "section" &&
              !insideSection(node, "record-related"),
          )
          .map(visibleText)
          .join(" "),
      )
    : "";
  if (isGamePage && gameLinks) {
    const primaryAndLedgerLinks = gameLinks.filter(
      (link) =>
        (insideClass(link, "game-console-actions") ||
          insideClass(link, "game-ledger")) &&
        !hasClassName(link, "game-step-file-link") &&
        /^https?:\/\//i.test(attributes(link).href),
    );
    const seenExternal = new Set();
    for (const link of primaryAndLedgerLinks) {
      const key = normalizeGameUrl(attributes(link).href);
      assert.ok(
        !seenExternal.has(key),
        `${entry.key}: duplicate external link in hero/body ledger (${attributes(link).href})`,
      );
      seenExternal.add(key);
    }
  }
  for (const block of entry.blocks) {
    if (block.section === "metadata") continue; // Source-only fields remain in the manifest, not the reader interface.
    if (gamePageOmits(entry, block)) continue;
    const context = `${entry.key}.${block.field}`;
    if (agentLinks && block.type === "links") {
      for (const item of block.items)
        agentLinkProof(item, agentLinks, context, base, entry.url);
      continue;
    }
    if (
      gameLinks &&
      block.type === "links" &&
      gameDeduplicatedLinkFields.has(block.field)
    ) {
      for (const item of block.items)
        gameLinkProof(
          item,
          gameLinks,
          gameRecordText,
          context,
          base,
          entry.url,
        );
      continue;
    }
    const fields = nodes.filter(
      (node) => attributes(node)["data-content-field"] === block.field,
    );
    assert.ok(
      fields.length,
      `${entry.key}: missing rendered field ${block.field}`,
    );
    fields.forEach((field) => visible(field, `${entry.key}.${block.field}`));
    const descendants = fields.flatMap((field) => elements(field));
    if (
      isMakingOf(entry) &&
      block.field === "attribution" &&
      block.type === "list"
    ) {
      const targets = descendants.filter(
        (node) => node.tagName === "a" && attributes(node).href,
      );
      assert.equal(
        targets.length,
        block.items.length,
        `${context}: link each client or model`,
      );
      targets.forEach((node, index) => {
        visible(node, context);
        containsText([node], block.items[index], context);
      });
    }
    switch (block.type) {
      case "title":
      case "lead":
      case "text":
        containsText(fields, block.value, context);
        break;
      case "list": {
        const expectedItems =
          isGamePage && block.field === "steps"
            ? (() => {
                const canonical = englishEntry?.data?.steps;
                const source =
                  Array.isArray(canonical) &&
                  canonical.length === block.items.length
                    ? canonical
                    : block.items;
                return selectWorkflowHighlightIndices(source).map(
                  (index) => block.items[index],
                );
              })()
            : block.items;
        expectedItems.forEach((value) => containsText(fields, value, context));
        break;
      }
      case "links":
        for (const item of block.items) {
          containsText(fields, item.label, context);
          if (item.note) containsText(fields, item.note, context);
          containsURL(descendants, item.url, context, base, entry.url);
        }
        break;
      case "facts":
        block.items.forEach((item) =>
          factProof(item, descendants, context, base, entry.url),
        );
        break;
      case "image": {
        containsURL(descendants, block.src, context, base, entry.url, "src");
        assert.ok(
          descendants.some(
            (node) =>
              node.tagName === "img" && attributes(node).alt === block.alt,
          ),
          `${context}: preserve image alt text`,
        );
        containsText(fields, block.label, context);
        if (block.credit) containsText(fields, block.credit, context);
        if (block.source)
          containsURL(descendants, block.source, context, base, entry.url);
        for (const dimension of ["width", "height"])
          if (block[dimension])
            assert.ok(
              descendants.some(
                (node) =>
                  node.tagName === "img" &&
                  attributes(node)[dimension] === String(block[dimension]),
              ),
              `${context}: preserve ${dimension}`,
            );
        break;
      }
      case "video": {
        const videos = descendants.filter((node) => node.tagName === "video");
        containsURL(videos, block.src, context, base, entry.url, "src");
        if (block.poster)
          containsURL(videos, block.poster, context, base, entry.url, "poster");
        if (block.mobile) {
          containsURL(
            videos,
            block.mobile.src,
            context,
            base,
            entry.url,
            "src",
          );
          containsURL(
            videos,
            block.mobile.poster,
            context,
            base,
            entry.url,
            "poster",
          );
        }
        for (const video of videos) {
          assert.equal(
            attributes(video).preload,
            "none",
            `${context}: no automatic video download`,
          );
          assert.ok(
            !Object.hasOwn(attributes(video), "autoplay"),
            `${context}: no autoplay`,
          );
          assert.ok(
            Object.hasOwn(attributes(video), "controls"),
            `${context}: playback must be accessible`,
          );
        }
        break;
      }
      default:
        assert.fail(`Missing coverage proof for block type: ${block.type}`);
    }
  }
}

function assertPaperIndexRow(entry, record) {
  visible(record, entry.key);
  const nodes = elements(record);
  assert.deepEqual(
    nodes
      .filter((node) => node.tagName === "h2")
      .map((node) => normalizeText(visibleText(node))),
    [normalizeText(entry.title)],
    `${entry.key}: expected its title in the index row heading`,
  );
  const links = nodes.filter(
    (node) => node.tagName === "a" && attributes(node).href,
  );
  const hosts = new Set();
  for (const link of links) {
    visible(link, `${entry.key}: paper source link`);
    const href = attributes(link).href;
    assert.ok(URL.canParse(href), `${entry.key}: use an absolute source URL`);
    const { hostname } = new URL(href);
    assert.ok(
      hostname === "github.com" || hostname === "arxiv.org",
      `${entry.key}: unexpected paper source host ${hostname}`,
    );
    assert.ok(!hosts.has(hostname), `${entry.key}: duplicate ${hostname} link`);
    hosts.add(hostname);
  }
  if (!links.length) {
    const marker = nodes.find((node) =>
      attributes(node).class?.split(/\s+/).includes("paper-list-missing"),
    );
    assert.ok(
      marker && visibleText(marker).trim(),
      `${entry.key}: missing source availability marker`,
    );
  }
}

export async function assertRenderedCoverage(
  registry,
  readPage,
  base = "/",
  indexUrl = "/",
  englishRegistry = registry,
) {
  const entries = publicEntries(registry);
  const hits = new Map();
  const countPath = (url) => {
    const path = url.split("#")[0];
    hits.set(path, (hits.get(path) || 0) + 1);
  };
  countPath(indexUrl);
  for (const entry of entries) {
    countPath(entry.url);
    assert.notEqual(
      entry.kind,
      "document",
      "The learning archive cannot own a public page",
    );
    if (hasCollectionDiscovery(entry)) {
      const discovery = registry.collectionDiscoveryFor?.(entry) ?? {
        key: entry.key,
        url: entry.url,
        collectionUrl: entry.collectionUrl,
      };
      countPath(collectionInventory(entry, discovery.collectionUrl));
    }
  }
  const visited = new Set();
  const checkedIndexes = new Set();
  const cache = new Map();
  const page = async (url) => {
    const path = url.split("#")[0];
    visited.add(path);
    const remaining = (hits.get(path) || 1) - 1;
    if (remaining <= 0) hits.delete(path);
    else hits.set(path, remaining);
    if (cache.has(path)) {
      const parsed = cache.get(path);
      if (remaining <= 0) cache.delete(path);
      return parsed;
    }
    const parsed = parsePage(await readPage(path));
    if (remaining > 0) cache.set(path, parsed);
    return parsed;
  };
  const index = await page(indexUrl);
  // The retired directory is replaced by real homepage navigation links. Canonical
  // field proofs and each record's owning/discovery collection remain mandatory.
  const directories = index.nodes.filter(
    (node) => attributes(node)["data-collection-id"],
  );
  assert.equal(
    new Set(directories.map((node) => attributes(node)["data-collection-id"]))
      .size,
    directories.length,
    "Each collection must have only one primary navigation entrance",
  );
  directories.forEach((node) => {
    assert.ok(
      node.tagName === "a" && attributes(node).href,
      "A collection navigation entrance must be a native link",
    );
    visible(node, "Collection navigation entrance");
  });
  const directoryLinks = directories.flatMap((node) =>
    elements(node).flatMap((element) => {
      const href = attributes(element).href;
      return href ? [new URL(address(href, base, indexUrl))] : [];
    }),
  );
  for (const entry of entries) {
    const canonical = await page(entry.url);
    const records = canonical.nodes.filter(
      (node) => attributes(node)["data-content-key"] === entry.key,
    );
    const gameLink = isMakingOf(entry)
      ? undefined
      : registry.gameLinkFor(entry);
    assert.deepEqual(
      registry.gameRedirectFor(entry),
      gameLink,
      `${entry.key}: redirect policy`,
    );
    if (isMakingOf(entry))
      assert.ok(
        !canonical.nodes.some(
          (node) =>
            node.tagName === "meta" &&
            attributes(node)["http-equiv"] === "refresh",
        ),
        `${entry.key}: making-of page must remain readable`,
      );
    if (gameLink) {
      const target = gameLink.url;
      const redirect = canonical.nodes.find(
        (node) =>
          node.tagName === "main" &&
          attributes(node)["data-game-redirect"] === entry.key,
      );
      assert.ok(redirect, `${entry.key}: missing direct game redirect`);
      assert.equal(records.length, 0, `${entry.key}: no local case body`);
      const links = elements(redirect).filter((node) => node.tagName === "a");
      assert.equal(links.length, 1, `${entry.key}: one fallback link`);
      visible(links[0], `${entry.key}: fallback link`);
      assert.equal(
        attributes(links[0]).href,
        target,
        `${entry.key}: fallback URL`,
      );
      const metas = canonical.nodes
        .filter((node) => node.tagName === "meta")
        .map(attributes);
      assert.deepEqual(
        metas
          .filter((meta) => meta["http-equiv"] === "refresh")
          .map((meta) => meta.content),
        [`0;url=${target}`],
        `${entry.key}: exact automatic redirect URL`,
      );
      assert.ok(
        metas.some(
          (meta) => meta.name === "robots" && meta.content === "noindex",
        ),
        `${entry.key}: fallback page must be noindex`,
      );
    } else {
      assert.equal(
        records.length,
        1,
        `${entry.key}: exactly one record must be present at ${entry.url}`,
      );
      const anchor = entry.url.split("#")[1];
      if (entry.kind === "paper") {
        assert.ok(anchor, `${entry.key}: expected an index fragment`);
        assert.equal(
          attributes(records[0]).id,
          decodeURIComponent(anchor),
          `${entry.key}: missing canonical anchor on its paper index row`,
        );
        assertPaperIndexRow(entry, records[0]);
      } else {
        if (anchor)
          assert.ok(
            canonical.nodes.some(
              (node) => attributes(node).id === decodeURIComponent(anchor),
            ),
            `${entry.key}: missing canonical anchor ${anchor}`,
          );
        assertRecordFields(
          entry,
          records[0],
          base,
          englishRegistry?.byKey?.(entry.key) ?? entry,
        );
      }
    }
    // Canonical links still resolve for records outside the public collections.
    if (!hasCollectionDiscovery(entry)) continue;
    const discovery = registry.collectionDiscoveryFor?.(entry) ?? {
      key: entry.key,
      url: entry.url,
      collectionUrl: entry.collectionUrl,
    };
    const ownerAddress = new URL(
      address(discovery.collectionUrl, base, indexUrl),
    );
    assert.ok(
      directoryLinks.some(
        (link) =>
          link.origin === ownerAddress.origin &&
          link.pathname !== "/" &&
          ownerAddress.pathname.startsWith(link.pathname),
      ),
      `${entry.key}: missing owning collection entrance in site navigation`,
    );
    const inventory = collectionInventory(entry, discovery.collectionUrl);
    if (
      inventory !== discovery.collectionUrl &&
      !checkedIndexes.has(inventory)
    ) {
      const owner = await page(discovery.collectionUrl);
      const links = owner.nodes.filter(
        (node) =>
          node.tagName === "a" &&
          Object.hasOwn(attributes(node), "data-paper-title-index"),
      );
      links.forEach((node) => visible(node, "Paper title index entrance"));
      containsURL(
        links,
        inventory,
        "Paper title index entrance",
        base,
        discovery.collectionUrl,
      );
      checkedIndexes.add(inventory);
    }
    const collection = await page(inventory);
    const owners = collection.nodes.filter(
      (node) =>
        attributes(node)["data-content-ref"] === discovery.key ||
        attributes(node)["data-content-key"] === discovery.key,
    );
    assert.ok(
      owners.length,
      `${entry.key}: missing from ${discovery.collectionUrl === entry.collectionUrl ? "owning" : "discovery"} collection ${discovery.collectionUrl}`,
    );
    owners.forEach((node) =>
      visible(node, `Collection discovery ${entry.key}`),
    );
    for (const owner of owners)
      if (entry.kind !== "paper" && attributes(owner)["data-content-ref"])
        containsURL(
          elements(owner),
          discovery.url,
          `Collection discovery ${entry.key}`,
          base,
          inventory,
        );
  }
  return { records: entries.length, pages: visited.size };
}
export function assertSearchCoverage(
  registry,
  index,
  blockText,
  alternateRegistry,
) {
  assert.equal(index.version, 2, "Explicit compact search format");
  const pages = new Map(
    index.documents.map((document) => [document.key, document]),
  );
  assert.equal(
    pages.size,
    index.documents.length,
    "Search identities must be unique",
  );
  const entries = publicEntries(registry)
    .filter(collectionRecordVisible)
    .filter((entry) => {
      const owner = registry.gameAliasFor(entry);
      if (!owner) return true;
      assert.ok(
        !pages.has(entry.key),
        `Duplicate game in search: ${entry.key}`,
      );
      assert.ok(pages.has(owner), `Missing primary game: ${owner}`);
      return false;
    });
  for (const entry of entries) {
    const document = pages.get(entry.key);
    assert.ok(document, `Search omits ${entry.key}`);
    if (gamePageKinds.has(entry.kind))
      assert.equal(
        document.gameEngine,
        entry.kind === "threejs-game" ? "Three.js" : entry.data.engine,
        `Search engine mismatch: ${entry.key}`,
      );
    else
      assert.equal(
        document.gameEngine,
        undefined,
        `Game engine filter on non-game record: ${entry.key}`,
      );
    assert.equal(
      document.kind,
      entry.kind,
      `Search kind mismatch: ${entry.key}`,
    );
    assert.equal(
      document.title,
      entry.title,
      `Search title mismatch: ${entry.key}`,
    );
    assert.equal(
      document.url,
      isMakingOf(entry)
        ? entry.url
        : registry.gameLinkFor(entry)?.url || entry.url,
      `Search destination mismatch: ${entry.key}`,
    );
    assert.ok(
      document.text.includes(entry.title),
      `Search text omits title: ${entry.key}`,
    );
    // Check the serialized export independently of the route's block selection.
    // Resource facets are reader-visible search fields; other metadata stays out.
    const readerBlocks = (record) => {
      const blocks = record.blocks.filter(
        (block) =>
          block.section !== "metadata" ||
          (record.kind === "resource" &&
            ["category", "type", "collection"].includes(block.field)),
      );
      if (record.kind === "resource")
        assert.ok(
          blocks.every((block) => !["verified", "year"].includes(block.field)),
          `Resource search must exclude review-date and year fields: ${record.key}`,
        );
      return blocks;
    };
    const fields = [
      ...new Set(
        [
          entry.title,
          entry.description,
          ...readerBlocks(entry).map(blockText),
        ].filter(Boolean),
      ),
    ].join("\n");
    assert.notEqual(entry.kind, "document");
    assert.equal(
      document.text,
      fields,
      `Search must include reader fields and resource facets, excluding review/year and other source-only metadata: ${entry.key}`,
    );
    if (alternateRegistry) {
      const other = alternateRegistry.byKey(entry.key);
      assert.ok(other, `Search alternate language omits ${entry.key}`);
      const otherFields = [
        ...new Set(
          [
            other.title,
            other.description,
            ...readerBlocks(other).map(blockText),
          ].filter(Boolean),
        ),
      ].join("\n");
      assert.equal(
        document.alternateText || "",
        otherFields === fields ? "" : otherFields,
        `Search alternate reader fields must include resource facets and exclude review/year and other source-only metadata: ${entry.key}`,
      );
      assert.equal(
        document.alternateTitle,
        other.title === entry.title ? undefined : other.title,
        `Search alternate title must match the counterpart reader: ${entry.key}`,
      );
    } else {
      assert.equal(
        document.alternateText,
        undefined,
        `Search alternate fields need an explicit source registry: ${entry.key}`,
      );
      assert.equal(
        document.alternateTitle,
        undefined,
        `Search alternate title needs an explicit source registry: ${entry.key}`,
      );
    }
  }
  assert.equal(
    pages.size,
    entries.length,
    "Search contains unregistered or non-public page identities",
  );
}
