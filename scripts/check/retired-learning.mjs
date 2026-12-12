import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { resolve } from "node:path";

// Called with site-relative paths after stripping the deployment prefix.
// Engine tutorials and provenance under media/learning stay independently available.
export function isRetiredLearningPath(path) {
  const name = decodeURIComponent(path.split(/[?#]/, 1)[0])
    .replaceAll("\\", "/")
    .replace(/\/+/g, "/")
    .replace(/^\/?(?:zh\/)?/i, "");
  return /^(?:(?:docs|docs-assets|learn|paths|skills)(?:\/|\.|$)|docs-search[^/]*\.json$|[^/]+\.md$)/i.test(
    name,
  );
}

export function assertPublicPaths(paths, location) {
  const retired = paths.filter(isRetiredLearningPath);
  if (!retired.length) return;
  assert.deepEqual(
    retired,
    [],
    `${location}: retired learning URLs or downloads`,
  );
}

export async function assertPublicFiles(directory) {
  for (const prefix of ["", "zh/"]) {
    let files;
    try {
      files = await readdir(resolve(directory, prefix));
    } catch (error) {
      if (prefix && error.code === "ENOENT") continue;
      throw error;
    }
    assertPublicPaths(
      files.map((name) => prefix + name),
      directory,
    );
  }
}

export function assertPublicSearch(index, location) {
  assert.equal(index.version, 2, location);
  assert.ok(index.documents.length, `${location}: missing search entries`);
  for (const record of index.documents) {
    assert.ok(!["document", "path", "step"].includes(record.kind), location);
    assert.ok(
      !Object.hasOwn(record, "sections"),
      `${location}: archived text sections`,
    );
    assert.ok(
      !record.key.startsWith("document:"),
      `${location}: ${record.key}`,
    );
    assertPublicPaths([record.url], location);
  }
}
