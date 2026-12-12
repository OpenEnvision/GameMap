import assert from "node:assert/strict";
import summaries from "../../website/content/guide-summaries.json" with { type: "json" };
import { readFile } from "node:fs/promises";
import { readDocuments } from "../lib/documents.mjs";
import { assertFormalDocumentTranslations } from "../lib/document-translations.mjs";

const fingerprints = JSON.parse(
  await readFile(
    new URL("../../website/content/i18n/docs.zh.sources.json", import.meta.url),
    "utf8",
  ),
);
// Repository archives retain independent checks even when the public registry is empty.
const archive = await readDocuments();
assert.ok(archive.length > 0, "The repository archive cannot be empty");
const descriptions = new Set();
for (const { slug, description } of archive) {
  const source = slug.replace(/^zh\//, "");
  const lang = slug.startsWith("zh/") ? "zh" : "en";
  assert.ok(description.trim(), slug);
  assert.equal(description, summaries[source]?.[lang], slug);
  assert.ok(!descriptions.has(description), slug);
  descriptions.add(description);
}
const count = await assertFormalDocumentTranslations(archive, fingerprints);
console.log(
  `Repository archive translations passed: ${count} complete English/Chinese pairs; sections, lists, tables, code, links and reviewed source hashes match. Remote historical archives retain their originals.`,
);
