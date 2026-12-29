import assert from "node:assert/strict";
import test from "node:test";
import {
  readFile,
  writeFile,
  mkdir,
  mkdtemp,
  rm,
  copyFile,
} from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { loadContent } from "../../scripts/lib/content.mjs";
import {
  parseCanonicalJson,
  assertStaticGameplayCard,
  verifyStaticThreejsGameplay,
} from "../../scripts/lib/threejs-gameplay-media.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const json = async (p) => JSON.parse(await readFile(resolve(root, p), "utf8"));
const ledger = await json("data/segments/approved-threejs-gameplay-media.json");
const topics = await json("data/segments/approved-threejs-games.json");
const key = "threejs-game:otterpuck";
const row = ledger[key];
const receipt = await json("website/public/" + row.provenance.src);
const writeJson = async (p, v) =>
  writeFile(p, JSON.stringify(v, null, 2) + "\n");
const sha = (b) => createHash("sha256").update(b).digest("hex");
const compiled = await build({
  stdin: {
    contents: `export * from "./website/content/contracts"; export * from "./website/content/git-threejs-gameplay"; export * from "./website/content/registry-core";`,
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
  logLevel: "silent",
  define: { "import.meta.env.BASE_URL": JSON.stringify("/") },
});
const {
  gameplayMediaSchema,
  staticThreejsGameplaySchema,
  staticThreejsGameplayAttachments,
  createRegistry,
} = await import(
  "data:text/javascript;base64," +
    Buffer.from(compiled.outputFiles[0].text).toString("base64")
);

test("complete DB schema and static reviewed schema are distinct", () => {
  assert.ok(staticThreejsGameplaySchema.safeParse(row).success);
  assert.ok(!gameplayMediaSchema.safeParse(row).success);
  const complete = structuredClone(row);
  complete.original.src = "media/private-test/original.jpg";
  complete.frame.src = "media/private-test/frame.png";
  assert.deepEqual(gameplayMediaSchema.parse(complete), complete);
  assert.ok(!staticThreejsGameplaySchema.safeParse(complete).success);
  assert.ok(
    !staticThreejsGameplaySchema.safeParse({ ...row, capturedAt: "2026-12-29" })
      .success,
  );
});

test("Git static adapter only archives its matching cover, rejects duplicate DB key", async () => {
  const covers = await json("data/segments/approved-threejs-page-covers.json");
  const old = structuredClone(covers),
    existing = {};
  const result = staticThreejsGameplayAttachments(
    topics,
    ledger,
    covers,
    existing,
  );
  assert.deepEqual(covers, old);
  assert.deepEqual(existing, {});
  assert.deepEqual(result.gameplay[key].archivedPageCover, covers[key]);
  assert.ok(!Object.hasOwn(result.pageCovers, key));
  const expected = { ...covers };
  delete expected[key];
  assert.deepEqual(result.pageCovers, expected);
  assert.throws(
    () =>
      staticThreejsGameplayAttachments(topics, ledger, covers, {
        [key]: { media: row },
      }),
    /Duplicate gameplay/,
  );
  assert.throws(
    () =>
      staticThreejsGameplayAttachments(
        topics,
        { "threejs-game:../unsafe": row },
        covers,
        existing,
      ),
    /Orphan/,
  );
  assert.throws(
    () =>
      staticThreejsGameplayAttachments(
        topics,
        { "example:otterpuck": row },
        covers,
        existing,
      ),
    /Orphan/,
  );
});

test("canonical JSON detects duplicate keys", () => {
  assert.throws(
    () => parseCanonicalJson(Buffer.from('{"x": 1, "x": 2}\n')),
    /duplicate JSON keys/,
  );
  assert.deepEqual(parseCanonicalJson(Buffer.from('{\n  "x": 1\n}\n')), {
    x: 1,
  });
});

test("checked-in creator image and provenance validate offline", async () => {
  assert.ok((await verifyStaticThreejsGameplay(root)) >= 1);
});

async function fixture(t, change) {
  const dir = await mkdtemp(resolve(tmpdir(), "static-gameplay-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const base = resolve(dir, "website/public"),
    media = resolve(base, "media/threejs-gameplay/otterpuck");
  await mkdir(media, { recursive: true });
  await mkdir(resolve(dir, "data/segments"), { recursive: true });
  await copyFile(
    resolve(root, "website/public", row.src),
    resolve(base, row.src),
  );
  const m = structuredClone(row),
    r = structuredClone(receipt),
    topic = topics.find((x) => x.id === "otterpuck");
  await change?.(m, r, media);
  const bytes = Buffer.from(JSON.stringify(r, null, 2) + "\n");
  await writeFile(resolve(base, row.provenance.src), bytes);
  m.provenance.sha256 = sha(bytes);
  m.provenance.bytes = bytes.length;
  await writeJson(
    resolve(dir, "data/segments/approved-threejs-gameplay-media.json"),
    { [key]: m },
  );
  await writeJson(resolve(dir, "data/segments/approved-threejs-games.json"), [
    topic,
  ]);
  return dir;
}

test("rejects same pinned repository but different raw image", async (t) => {
  const dir = await fixture(t, (m, r) => {
    m.originalImageUrl = m.originalImageUrl.replace(
      "first-person-faceoff.jpg",
      "different.jpg",
    );
    r.originalImageUrl = m.originalImageUrl;
  });
  await assert.rejects(
    () => verifyStaticThreejsGameplay(dir),
    /Author image path mismatch/,
  );
});
test("rejects wrong-pin rights evidence and URL credentials/query", async (t) => {
  const dir = await fixture(t, (m, r) => {
    r.rightsEvidenceUrl = r.rightsEvidenceUrl.replace(
      /\/blob\/[\da-f]{40}\//,
      "/blob/" + "0".repeat(40) + "/",
    );
  });
  await assert.rejects(
    () => verifyStaticThreejsGameplay(dir),
    /Rights evidence pin mismatch/,
  );
  const dir2 = await fixture(t, (m, r) => {
    m.originalImageUrl += "?x=1";
    r.originalImageUrl = m.originalImageUrl;
  });
  await assert.rejects(
    () => verifyStaticThreejsGameplay(dir2),
    /immutable HTTPS/,
  );
});
test("rejects stale localization and tampered receipt/digests", async (t) => {
  const dir = await fixture(t, (m) => {
    m.alt += " changed";
  });
  await assert.rejects(() => verifyStaticThreejsGameplay(dir));
  const dir2 = await fixture(t, (m, r) => {
    r.visualReview += " changed";
  });
  const path = resolve(dir2, "website/public", row.provenance.src);
  await writeFile(path, "{}\n");
  await assert.rejects(() => verifyStaticThreejsGameplay(dir2));
});
test("rejects malformed/orphan keys and extra public files", async (t) => {
  const dir = await fixture(t);
  await writeJson(
    resolve(dir, "data/segments/approved-threejs-gameplay-media.json"),
    { "threejs-game:../unsafe": row },
  );
  await assert.rejects(() => verifyStaticThreejsGameplay(dir), /Orphan/);
  const dir2 = await fixture(t, async (m, r, media) =>
    writeFile(resolve(media, "original.jpg"), "not allowed"),
  );
  await assert.rejects(() => verifyStaticThreejsGameplay(dir2));
});

test("registry keeps DB original/frame/provenance links and static adds only verified public provenance", async () => {
  const { sources } = await loadContent("/");
  const covers = await json("data/segments/approved-threejs-page-covers.json");
  const priorSources = {
    ...sources,
    pageCovers: covers,
    gameplayScreenshots: {},
    staticThreejsGameplay: {},
  };
  const old = createRegistry(priorSources);
  const staticMedia = staticThreejsGameplayAttachments(
    topics,
    ledger,
    covers,
    {},
  );
  const current = createRegistry({
    ...priorSources,
    pageCovers: staticMedia.pageCovers,
    staticThreejsGameplay: staticMedia.gameplay,
  });
  const target = new Set(Object.keys(ledger));
  assert.deepEqual(
    current.entries.filter((x) => !target.has(x.key)),
    old.entries.filter((x) => !target.has(x.key)),
  );
  const entry = current.entries.find((x) => x.key === key);
  assert.equal(entry.blocks.filter((b) => b.field === "gameplay").length, 1);
  assert.ok(!entry.blocks.some((b) => b.field === "pageCover"));
  assert.ok(entry.blocks.some((b) => b.field === "archivedPageCover"));
  assert.deepEqual(
    entry.blocks.find((b) => b.field === "gameplayOriginalFiles").items,
    [{ label: "Screenshot provenance", url: "/" + row.provenance.src }],
  );
  const complete = structuredClone(row);
  complete.original.src = "media/test/original.jpg";
  complete.frame.src = "media/test/frame.png";
  const { [key]: archivedPageCover, ...otherCovers } = covers;
  const db = createRegistry({
    ...priorSources,
    pageCovers: otherCovers,
    gameplayScreenshots: { [key]: { media: complete, archivedPageCover } },
  });
  const dbEntry = db.entries.find((x) => x.key === key);
  assert.deepEqual(
    dbEntry.blocks.find((b) => b.field === "gameplayOriginalFiles").items,
    [
      {
        label: "Preserved original screenshot",
        url: "/media/test/original.jpg",
      },
      { label: "Complete screenshot frame", url: "/media/test/frame.png" },
      { label: "Screenshot provenance", url: "/" + row.provenance.src },
    ],
  );
});

test("built card projection rejects missing or wrong-locale media and keeps non-visual data", () => {
  const entry = {
    key,
    description: "Author source reference",
    data: { name: "Otterpuck" },
  };
  const card = {
    type: "imported",
    entry,
    media: { src: row.src, alt: row.alt, width: row.width, height: row.height },
  };
  assertStaticGameplayCard({ entries: [card] }, key, row, "en");
  assert.throws(
    () =>
      assertStaticGameplayCard(
        { entries: [{ type: "imported", entry }] },
        key,
        row,
        "en",
      ),
    /Missing\/mismatched reviewed gameplay card/,
  );
  assert.throws(
    () => assertStaticGameplayCard({ entries: [card] }, key, row, "zh"),
    /Missing\/mismatched reviewed gameplay card/,
  );
  assertStaticGameplayCard(
    {
      entries: [
        { ...card, media: { ...card.media, alt: row.localizations.zh.alt } },
      ],
    },
    key,
    row,
    "zh",
  );
  assert.deepEqual(card.entry, entry);
});
