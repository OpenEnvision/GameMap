import assert from "node:assert/strict";
import { readFile, readdir, realpath } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
import {
  imageOriginAllowed,
  publicMediaURL,
  reviewFrame,
  normalizeScreenshot,
} from "./example-media.mjs";

const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));
// Exact canonical parse rejects duplicate JSON keys at any depth (JSON.parse alone overwrites them).
export function parseCanonicalJson(bytes) {
  const text = bytes.toString("utf8");
  const parsed = JSON.parse(text);
  assert.equal(
    text,
    JSON.stringify(parsed, null, 2) + "\n",
    "Noncanonical or duplicate JSON keys",
  );
  return parsed;
}
const checkHash = (bytes, metadata) => {
  assert.equal(bytes.length, metadata.bytes);
  assert.equal(sha(bytes), metadata.sha256);
};
async function exactLocal(root, relative) {
  const absolute = resolve(root, relative);
  assert.ok(absolute.startsWith(root + sep));
  assert.equal(await realpath(absolute), absolute, "No symlink asset paths");
  return readFile(absolute);
}

/** Reproduce only a preapproved, immutable creator frame; no fetching or runtime. */
export async function replayPrivateScreenshot(path, m) {
  const original = await readFile(path);
  checkHash(original, m.original);
  const frame = await reviewFrame(original);
  assert.deepEqual(
    [
      frame.width,
      frame.height,
      frame.originalFormat,
      frame.frameIndex,
      frame.frames,
    ],
    [m.original.width, m.original.height, m.original.format, 0, 1],
  );
  checkHash(frame.png, m.frame);
  const frameMeta = await sharp(frame.png).metadata();
  assert.deepEqual(
    [frameMeta.width, frameMeta.height, frameMeta.format],
    [m.frame.width, m.frame.height, "png"],
  );
  const normalized = await normalizeScreenshot(frame.png);
  checkHash(normalized, m);
  return normalized;
}

/** Check the exact existing card projection; no route or presentation changes. */
export function assertStaticGameplayCard(catalog, key, media, locale) {
  const matches = catalog.entries.filter((row) => row.entry.key === key);
  assert.equal(
    matches.length,
    1,
    `Missing/duplicate static gameplay card: ${key}`,
  );
  assert.equal(matches[0].type, "imported");
  assert.deepEqual(
    matches[0].media,
    {
      src: media.src,
      alt: locale === "zh" ? media.localizations.zh.alt : media.alt,
      width: media.width,
      height: media.height,
    },
    `Missing/mismatched reviewed gameplay card: ${key} ${locale}`,
  );
}

/** Offline static validation. Optional privateOriginals maps full key to local evidence. */
export async function verifyStaticThreejsGameplay(
  root,
  { built = false, privateOriginals = {}, prepareMissing = false } = {},
) {
  root = await realpath(root);
  const ledger = parseCanonicalJson(
    await readFile(
      resolve(root, "data/segments/approved-threejs-gameplay-media.json"),
    ),
  );
  const topics = await readJson(
    resolve(root, "data/segments/approved-threejs-games.json"),
  );
  const keys = new Set(topics.map(({ id }) => `threejs-game:${id}`));
  const publicRoot = resolve(root, "website/public");
  const dirname = "media/threejs-gameplay";
  const expected = [];
  for (const [key, m] of Object.entries(ledger)) {
    assert.ok(keys.has(key), `Orphan static gameplay: ${key}`);
    const id = key.slice("threejs-game:".length);
    assert.match(id, /^[a-z0-9][a-z0-9-]*$/);
    const dir = `${dirname}/${id}`;
    expected.push(id);
    assert.equal(m.src, `${dir}/preview.webp`);
    assert.equal(m.provenance.src, `${dir}/provenance.json`);
    assert.deepEqual(
      [m.origin, m.width, m.height],
      ["creator-screenshot", 1280, 720],
    );
    assert.ok(!Object.hasOwn(m, "capturedAt"));
    assert.ok(
      !Object.hasOwn(m.original, "src") && !Object.hasOwn(m.frame, "src"),
    );
    assert.ok(imageOriginAllowed(m.originalImageUrl, m.sourceUrl));
    assert.match(m.reviewedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(
      new Date(m.reviewedAt).toISOString().slice(0, 10),
      m.reviewedAt,
    );
    assert.equal(
      m.localizations.zh.sourceHash,
      sha(JSON.stringify({ alt: m.alt, caption: m.caption })),
    );
    let normalized,
      missing = false;
    try {
      normalized = await exactLocal(publicRoot, m.src);
    } catch (error) {
      if (!(
        prepareMissing &&
        privateOriginals[key] &&
        !built &&
        error.code === "ENOENT"
      ))
        throw error;
      missing = true;
      normalized = await replayPrivateScreenshot(privateOriginals[key], m);
    }
    const receipt = await exactLocal(publicRoot, m.provenance.src);
    checkHash(normalized, m);
    checkHash(receipt, m.provenance);
    const meta = await sharp(normalized).metadata();
    assert.deepEqual(
      [meta.format, meta.width, meta.height],
      ["webp", 1280, 720],
    );
    assert.ok(normalized.length > 512 && normalized.length < 2_000_000);
    const r = parseCanonicalJson(receipt);
    assert.deepEqual(r.key, key);
    for (const field of [
      "sourceUrl",
      "originalImageUrl",
      "reviewedAt",
      "rights",
      "origin",
      "original",
      "frame",
    ])
      assert.deepEqual(r[field], m[field], `Receipt differs: ${key} ${field}`);
    assert.deepEqual(r.normalized, {
      sha256: m.sha256,
      bytes: m.bytes,
      width: 1280,
      height: 720,
      format: "webp",
    });
    assert.ok(r.visualReview?.trim() && r.rights?.trim());
    publicMediaURL(r.rightsEvidenceUrl);
    assert.deepEqual(r.processing, {
      crop: false,
      generatedSceneContent: false,
      fit: "contain",
      frameIndex: 0,
      frames: 1,
    });
    // Preserve exact author pin: static additions are presently pinned repository media only.
    const source = publicMediaURL(m.sourceUrl),
      orig = publicMediaURL(m.originalImageUrl),
      rights = publicMediaURL(r.rightsEvidenceUrl);
    for (const u of [source, orig, rights])
      assert.ok(
        !u.search && !u.hash && !u.username && !u.password && !u.port,
        "Only exact immutable HTTPS URLs",
      );
    assert.equal(source.hostname, "github.com");
    assert.equal(orig.hostname, "raw.githubusercontent.com");
    const [owner, repo, blob, pin, ...tail] = source.pathname
      .slice(1)
      .split("/");
    assert.equal(blob, "blob");
    assert.match(pin, /^[a-f0-9]{40}$/);
    assert.ok(tail.length && tail.every((x) => /^[a-zA-Z0-9._-]+$/.test(x)));
    assert.equal(
      orig.pathname,
      `/${owner}/${repo}/${pin}/${tail.join("/")}`,
      "Author image path mismatch",
    );
    assert.equal(rights.hostname, "github.com");
    assert.ok(
      rights.pathname.startsWith(`/${owner}/${repo}/blob/${pin}/`) &&
        rights.pathname.length > `/${owner}/${repo}/blob/${pin}/`.length,
      "Rights evidence pin mismatch",
    );
    // The actual immutable license and screenshot-specific grant are retained in full.
    assert.deepEqual(Object.keys(r.rightsEvidence).sort(), [
      "credits",
      "license",
    ]);
    for (const evidence of Object.values(r.rightsEvidence)) {
      const u = publicMediaURL(evidence.url);
      assert.ok(!u.search && !u.hash && !u.username && !u.password && !u.port);
      assert.equal(u.hostname, "github.com");
      assert.ok(
        u.pathname.startsWith(`/${owner}/${repo}/blob/${pin}/`),
        "Rights evidence pin mismatch",
      );
      const bytes = Buffer.from(evidence.text, "utf8");
      checkHash(bytes, evidence);
      assert.equal(
        createHash("sha1")
          .update(`blob ${bytes.length}\0`)
          .update(bytes)
          .digest("hex"),
        evidence.gitBlob,
      );
    }
    assert.equal(r.rightsEvidence.credits.url, r.rightsEvidenceUrl);
    assert.equal(
      r.rightsEvidence.license.url,
      `https://github.com/${owner}/${repo}/blob/${pin}/LICENSE`,
    );
    assert.match(
      r.rightsEvidence.license.text,
      /MIT License[\s\S]+Copyright[\s\S]+Permission is hereby granted[\s\S]+THE SOFTWARE IS PROVIDED/,
    );
    assert.match(
      r.rightsEvidence.credits.text,
      /Game art and screenshots:.*MIT License/,
    );
    assert.equal(
      topics.find((x) => x.id === id).repository_url.toLowerCase(),
      `https://github.com/${owner}/${repo}`.toLowerCase(),
    );
    assert.deepEqual(
      (await readdir(resolve(publicRoot, dir))).sort(),
      missing ? ["provenance.json"] : ["preview.webp", "provenance.json"],
    );
    for (const path of [
      "docs/reference/media-sources.md",
      "docs/zh/reference/media-sources.md",
    ]) {
      const text = await readFile(resolve(root, path), "utf8");
      for (const value of [
        m.sourceUrl,
        m.originalImageUrl,
        m.src,
        m.provenance.src,
        m.reviewedAt,
        r.rightsEvidenceUrl,
        r.rightsEvidence.license.url,
      ])
        assert.ok(
          text.includes(value),
          `Missing static screenshot attribution ${key} in ${path}`,
        );
    }
    if (privateOriginals[key]) {
      assert.deepEqual(
        await replayPrivateScreenshot(privateOriginals[key], m),
        normalized,
      );
    }
    if (built) {
      for (const [locale, path] of [
        ["en", "examples/catalog.json"],
        ["zh", "zh/examples/catalog.json"],
      ])
        assertStaticGameplayCard(
          await readJson(resolve(root, "dist", path)),
          key,
          m,
          locale,
        );
      assert.deepEqual(
        await exactLocal(resolve(root, "dist"), m.src),
        normalized,
      );
      assert.deepEqual(
        await exactLocal(resolve(root, "dist"), m.provenance.src),
        receipt,
      );
    }
  }
  assert.deepEqual(
    (await readdir(resolve(publicRoot, dirname))).sort(),
    expected.sort(),
  );
  return expected.length;
}
