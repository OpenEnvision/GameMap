import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "esbuild";
import { loadContent } from "../lib/content.mjs";
import { root } from "../lib/documents.mjs";
import {
  assertPublicFiles,
  assertPublicPaths,
  assertPublicSearch,
} from "./retired-learning.mjs";

const built = process.argv.includes("--built");
const readOutput = async (name) =>
  JSON.parse(await readFile(resolve(root, "dist", name), "utf8"));
const manifest = built ? await readOutput("site-manifest.json") : undefined;
const runtime = await loadContent(manifest?.base || "/");
const { pages, systemRoutes, searchIndexRoutes, registry } = runtime;

for (const name of ["docs", "docsZh"])
  assert.ok(!Object.hasOwn(pages, name), `Retired page: ${name}`);
assert.ok(!systemRoutes.some(({ id }) => id === "document"));
assert.deepEqual(runtime.documents, []);
assert.ok(!Object.hasOwn(runtime.contentKinds, "document"));
assert.deepEqual(runtime.documentRedirects ?? {}, {});
assert.deepEqual(searchIndexRoutes.map(({ path }) => path).sort(), [
  "/search-index.json",
  "/search-quick-index.json",
]);
assertPublicPaths(
  [...Object.values(pages), ...systemRoutes, ...runtime.detailRoutes].map(
    ({ path }) => path,
  ),
  "Site routes",
);
assertPublicPaths(runtime.staticPagePaths(registry), "Static pages");
assert.ok(
  !registry.entries.some(
    ({ kind, key }) => kind === "document" || key.startsWith("document:"),
  ),
);
const published = runtime.contentManifest(registry);
assertPublicPaths(
  published.map(({ url }) => url),
  "Public content inventory",
);
for (const { kind } of published)
  assert.ok(!["document", "path", "step"].includes(kind), kind);
const tutorials = registry
  .all("resource")
  .filter(({ data }) => data.collection === "learning");
assert.ok(tutorials.length, "Keep engine tutorials in the resource directory");
// Exercise the real directory query independently of the former reader navigation.
const bundle = await build({
  stdin: {
    contents:
      "export * from './website/app/lib/resource-directory'; export {missingPageTarget} from './website/content/missing-page';",
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  write: false,
  platform: "node",
  format: "esm",
  define: { "import.meta.env.BASE_URL": JSON.stringify("/") },
});
const directory = await import(
  "data:text/javascript;base64," +
    Buffer.from(bundle.outputFiles[0].text).toString("base64")
);
for (const base of ["/", "/GameMap/"]) {
  for (const [route, target] of [
    ["docs/", ""],
    ["docs/zh/guides/overview/", "zh/"],
    ["zh/docs/reader/", "zh/"],
    ["learn/three-room/", ""],
    ["zh/learn/", "zh/"],
    ["skills/missing/", ""],
  ]) {
    assert.equal(
      directory.missingPageTarget(base + route, base),
      base + target,
      route,
    );
  }
}
const filters = directory.resourceDirectoryFilters(
  new URLSearchParams("collection=learning"),
  [],
);
assert.equal(filters.collection, "learning");
const selected = registry
  .all("resource")
  .filter(({ data }) =>
    directory.matchesResourceFilters(data, filters, new Set()),
  );
assert.deepEqual(
  selected.map(({ key }) => key),
  tutorials.map(({ key }) => key),
);
await assertPublicFiles(resolve(root, "website/public"));

if (built) {
  assert.match(manifest.base, /^\/(?:.*\/)?$/);
  assert.deepEqual(manifest.docs, []);
  assertPublicPaths(manifest.pages, "Published pages");
  const data = await readOutput("content-manifest.json");
  assert.equal(data.totalRecords, published.length);
  assert.equal(
    Object.values(data.counts).reduce((total, n) => total + n, 0),
    published.length,
  );
  assertPublicPaths(
    data.records.map(({ url }) => url),
    "Published content inventory",
  );
  await assertPublicFiles(resolve(root, "dist"));
  for (const prefix of ["", "zh/"]) {
    for (const route of searchIndexRoutes) {
      const file = prefix + route.path.slice(1);
      const index = await readOutput(file);
      assertPublicSearch(index, file);
      const keys = new Set(index.documents.map(({ key }) => key));
      for (const tutorial of tutorials)
        assert.ok(keys.has(tutorial.key), `${file}: omitted ${tutorial.key}`);
    }
  }
}
console.log(
  `Learn removal passed: no published readers or raw downloads, ${tutorials.length} independent resource tutorials retained.`,
);
