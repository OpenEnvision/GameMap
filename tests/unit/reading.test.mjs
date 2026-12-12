import assert from "node:assert/strict";
import test from "node:test";
import { loadContentRuntime } from "../../scripts/lib/content.mjs";
import {
  isRetiredLearningPath,
  assertPublicSearch,
} from "../../scripts/check/retired-learning.mjs";

test("retired learning routes, raw mirrors and search files cannot be published", () => {
  for (const path of [
    "/docs",
    "/docs/zh/overview/",
    "zh/docs/guides/a/",
    "/learn/three-room.zip",
    "/paths/2d/#scope",
    "/zh/paths/world/",
    "skills/game/SKILL.md",
    "zh/docs-search-index.json",
    "docs-search-quick-index.json",
    "practical-guide.md",
    "docs-assets/figure.webp",
    "/zh/%64ocs/a/?lang=zh#b",
    "docs.data",
  ])
    assert.ok(isRetiredLearningPath(path), path);
  for (const path of [
    "/resources/?collection=learning",
    "zh/resources/docs/",
    "media/learning/manifest.json",
    "media/imports/revision/learning/item.webp",
    "zh/search-index.json",
    "search-quick-index.json",
  ])
    assert.ok(!isRetiredLearningPath(path), path);
});

test("global search preserves tutorials while excluding archived readers", () => {
  const record = {
    kind: "resource",
    key: "resource:tutorial",
    url: "/resources/tutorial/",
  };
  const check = (fields) =>
    assertPublicSearch(
      { version: 2, documents: [{ ...record, ...fields }] },
      "test",
    );
  check({});
  for (const bad of [
    { kind: "document" },
    { kind: "step" },
    { kind: "path" },
    { key: "document:reader" },
    { url: "/docs/reader/" },
  ])
    assert.throws(() => check(bad), assert.AssertionError);
});

test("only game actions with a matching title receive the translated template", async () => {
  const { translate, translateGameAction } = await loadContentRuntime();
  const title = "Play Together";
  for (const [label, translated] of [
    ["Play Play Together", "试玩 Play Together"],
    ["Download Play Together", "下载 Play Together"],
    ["View source for Play Together", "查看 Play Together 的源码"],
    [
      "View project reference for Play Together",
      "查看 Play Together 的项目参考",
    ],
  ]) {
    assert.equal(translateGameAction("zh", label, title), translated);
    assert.equal(translateGameAction("en", label, title), label);
    assert.equal(translateGameAction("zh", label, "Other game"), label);
    assert.equal(translate("zh", label), label);
  }
  assert.equal(translateGameAction("zh", title, title), title);
});
