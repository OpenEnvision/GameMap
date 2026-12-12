import test from "node:test";
import assert from "node:assert/strict";
import { loadCatalog } from "../../scripts/lib/guides/catalog.mjs";
import {
  gamePlatforms,
  platformFields,
} from "../../website/content/game-platforms.ts";
import { resourceTasks } from "../../website/content/resource-tasks.ts";
import zh from "../../website/content/i18n/zh.json" with { type: "json" };
import pipeline from "../../data/segments/art-pipeline-tools.json" with { type: "json" };

const resources = new Map((await loadCatalog()).map((item) => [item.id, item]));
test("platform comparison covers every listed platform in both languages", () => {
  const platforms = resourceTasks.production.find(
    (item) => item.id === "ai-game-platforms",
  ).resources;
  assert.deepEqual([...platforms].sort(), Object.keys(gamePlatforms).sort());
  for (const [id, facts] of Object.entries(gamePlatforms)) {
    const record = resources.get(id);
    assert.equal(record.category, "production");
    assert.equal(record.collection, "tools");
    assert.ok(
      record.links.some((link) => link.url.startsWith("https://")),
      id,
    );
    assert.deepEqual(
      Object.keys(facts).sort(),
      Object.keys(platformFields).sort(),
    );
    for (const value of [
      ...Object.values(platformFields),
      ...Object.values(facts),
    ]) {
      assert.ok(value.trim() && zh[value]?.trim(), id + " / " + value);
    }
  }
});
test("each production step has a localized check and selectable resources", () => {
  const reachable = new Set();
  for (const category of ["2d", "3d", "audio"]) {
    const steps = resourceTasks[category].filter((step) => step.check);
    assert.ok(steps.length);
    assert.equal(new Set(steps.map((step) => step.id)).size, steps.length);
    for (const step of steps) {
      assert.ok(zh[step.label] && zh[step.check], step.id);
      const visible = step.resources.filter((id) => {
        const item = resources.get(id);
        return (
          item?.category === category &&
          ["tools", "learning"].includes(item.collection)
        );
      });
      assert.ok(visible.length, step.id);
      visible.forEach((id) => reachable.add(id));
    }
  }
  for (const { id } of pipeline) assert.ok(reachable.has(id), id);
});
