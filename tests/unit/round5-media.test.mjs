import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import test from "node:test";
import sharp from "sharp";
import { loadLearningContent } from "../../scripts/lib/guides/learning.mjs";
import { validateMediaLedger } from "../../scripts/lib/round5-media.mjs";

const root = new URL("../../", import.meta.url);
const read = async (path) => readFile(new URL(path, root));
const readJSON = async (path) => JSON.parse(await read(path));
const ledger = await readJSON("data/segments/open-3d-round5-media.json");
const frozen = await readJSON("website/content/round5-media.config.json");
const scope = [...frozen.round5Ids, ...frozen.priorMissingIds];
const { learningPaths } = await loadLearningContent();
const learningById = new Map(learningPaths.map((row) => [row.id, row]));

test("accounts for every frozen example and mirrors the public review ledger", async () => {
  validateMediaLedger(ledger, learningPaths, scope);
  assert.deepEqual(
    await readJSON("website/public/open-3d-round5-media-sources.json"),
    ledger,
  );
  for (const row of ledger.demos.records) {
    assert.deepEqual(learningById.get(row.id).demo, row.demo);
  }
  for (const row of [...ledger.missing, ...ledger.demos.missing]) {
    assert.ok(row.reason.trim() && row.checkedSources.length);
  }
});

test("published frames match their digests and 1280×720 WebP contracts", async () => {
  for (const row of ledger.records) {
    const bytes = await read("website/public/" + row.media.src);
    assert.equal(bytes.length, row.bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), row.sha256);
    const { format, width, height } = await sharp(bytes).metadata();
    assert.deepEqual([format, width, height], ["webp", 1280, 720]);
  }
});

test("rejects a playable upgrade without rendered gameplay", () => {
  const invalid = structuredClone(ledger);
  invalid.demos.records.find(
    ({ demo }) => demo.kind === "playable",
  ).evidence.renderedGame = false;
  assert.throws(
    () => validateMediaLedger(invalid, learningPaths, scope),
    /rendered gameplay/,
  );
});
