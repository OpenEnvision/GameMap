// Re-materialize a previously reviewed static WebP from its exact private original.
// This is not an auto-admission tool; it cannot assign a new key or rights.
import assert from "node:assert/strict";
import { readFile, realpath, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import {
  replayPrivateScreenshot,
  parseCanonicalJson,
  verifyStaticThreejsGameplay,
} from "../lib/threejs-gameplay-media.mjs";

const [key, original] = process.argv.slice(2);
assert.ok(
  key && original && process.argv.length === 4,
  "Usage: node scripts/import/threejs-gameplay-media.mjs threejs-game:<id> <private-original>",
);
assert.match(key, /^threejs-game:[a-z0-9]+(?:-[a-z0-9]+)*$/);
const root = await realpath(fileURLToPath(new URL("../../", import.meta.url)));
const json = async (p) => JSON.parse(await readFile(resolve(root, p), "utf8"));
const ledger = parseCanonicalJson(
  await readFile(
    resolve(root, "data/segments/approved-threejs-gameplay-media.json"),
  ),
);
const topics = await json("data/segments/approved-threejs-games.json");
assert.ok(
  Object.hasOwn(ledger, key) &&
    topics.some((x) => `threejs-game:${x.id}` === key),
  "Unknown reviewed entry",
);
const m = ledger[key],
  id = key.split(":")[1];
assert.equal(m.src, `media/threejs-gameplay/${id}/preview.webp`);
assert.equal(m.provenance.src, `media/threejs-gameplay/${id}/provenance.json`);
const dst = resolve(root, "website/public", m.src);
const receiptPath = resolve(root, "website/public", m.provenance.src);
assert.equal(await realpath(receiptPath), receiptPath);
const receipt = await readFile(receiptPath);
assert.equal(receipt.length, m.provenance.bytes);
assert.equal(
  createHash("sha256").update(receipt).digest("hex"),
  m.provenance.sha256,
);
const r = parseCanonicalJson(receipt);
assert.equal(r.key, key);
assert.deepEqual(r.original, m.original);
assert.deepEqual(r.frame, m.frame);
assert.equal(r.rights, m.rights);
const bytes = await replayPrivateScreenshot(original, m);
// Check all metadata/rights/attribution before any write, including when re-materializing a missing WebP.
await verifyStaticThreejsGameplay(root, {
  privateOriginals: { [key]: original },
  prepareMissing: true,
});
// Rebuild exact bytes, never overwrite a differing existing file.
let current;
try {
  assert.equal(await realpath(dst), dst);
  current = await readFile(dst);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
if (current) assert.deepEqual(current, bytes);
else await writeFile(dst, bytes, { flag: "wx" });
await verifyStaticThreejsGameplay(root, {
  privateOriginals: { [key]: original },
});
console.log(
  `Verified exact creator original, reviewed frame and WebP for ${key}`,
);
