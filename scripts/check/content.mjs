import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { loadContent, contentDigest } from "../lib/content.mjs";
import {
  publicEntries,
  assertRenderedCoverage,
  assertSearchCoverage,
} from "../lib/rendered-coverage.mjs";
const built = process.argv.includes("--built");
const site = built
  ? JSON.parse(await readFile("dist/site-manifest.json", "utf8"))
  : undefined;
const context = await loadContent(site?.base || "/");
const { registry, documents, sources, contentManifest, staticPagePaths } =
  context;
assert.deepEqual(documents, [], "The archive stays outside the site registry");
const counts = Object.fromEntries(
  Object.keys(context.contentKinds).map((kind) => [
    kind,
    registry.all(kind).length,
  ]),
);
console.log(
  context.inputMode === "release"
    ? `Verified release coverage passed: ${registry.entries.length} selected records; no Git business-row fallback. ${JSON.stringify(counts)}`
    : `Source coverage passed: ${registry.entries.length} records, ${Object.keys(context.contracts).length} data modules, ${context.sourceRows} independently checked source references. ${JSON.stringify(counts)}`,
);
if (built) {
  const manifest = JSON.parse(
    await readFile("dist/content-manifest.json", "utf8"),
  );
  const expected = contentManifest(registry);
  assert.deepEqual(
    expected.map(({ key }) => key),
    publicEntries(registry).map(({ key }) => key),
    "The public manifest must cover every published record exactly once",
  );
  assert.equal(
    manifest.sourceDigest,
    contentDigest({ sources, documents }),
    "Stale source snapshot: rebuild the website",
  );
  assert.equal(
    manifest.contentDigest,
    contentDigest(expected),
    "Stale content snapshot: rebuild the website",
  );
  assert.equal(
    contentDigest(manifest.records),
    contentDigest(expected),
    "Published content manifest must include every public record and presentation field",
  );
  assert.deepEqual(
    site.pages,
    staticPagePaths(registry).map((path) => path.replace(/^\//, "")),
    "Static route inventory differs from the registry",
  );
  const readPage = (path) =>
    readFile(resolve("dist", path.replace(/^\//, ""), "index.html"), "utf8");
  const result = await assertRenderedCoverage(registry, readPage, site.base);
  assertSearchCoverage(
    registry,
    JSON.parse(await readFile("dist/search-index.json", "utf8")),
    context.blockText,
    context.localizedRegistry(registry, "zh"),
  );
  console.log(
    `Rendered coverage passed: ${result.records} canonical records with field-level proofs, owning collections, collection-directory entrances, static search, and matching source digests.`,
  );
}
