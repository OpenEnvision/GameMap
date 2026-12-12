import assert from "node:assert/strict";
import test from "node:test";
import { indexResourceExamples } from "../../website/content/example-resource-links.ts";
import { loadContentRuntime } from "../../scripts/lib/content.mjs";

function example(id, engine, resourceIds = []) {
  return {
    id,
    key: "example:" + id,
    kind: "example",
    data: { engine, resourceIds, description: "Unity, Gemini and Blender" },
  };
}

test("engine and client links require explicit, unambiguous credits", () => {
  const cases = [
    example("unspecified", "Community / Phaserish"),
    example("uncertain", "Unity or Unreal Engine"),
    example("native", "UE5.4 / Wwise"),
    example("browser", "R3F + Babylon.js / TypeScript"),
    example("rust", "Rust / Bevy 0.14"),
    example("web", "Phaser 3"),
    example("game", "Unity 6 + FMOD"),
  ];
  const index = indexResourceExamples(
    cases,
    new Map(),
    {
      unspecified: ["gemini-model", "claude-model", "chatgpt", "other"],
      browser: ["copilot", "gemini-cli"],
    },
    new Set([
      "unity-engine",
      "unreal-engine",
      "wwise",
      "fmod-studio",
      "babylonjs",
      "react-three-fiber",
      "threejs",
      "bevy-engine",
      "phaser",
      "blender",
      "gemini-cli",
      "github-copilot",
      "gemini-4-neon",
      "claude-code",
      "codex",
    ]),
  );
  assert.deepEqual(
    Object.fromEntries(
      [...index].map(([id, entries]) => [id, [...entries].map((e) => e.id)]),
    ),
    {
      "unreal-engine": ["native"],
      wwise: ["native"],
      "react-three-fiber": ["browser"],
      babylonjs: ["browser"],
      "github-copilot": ["browser"],
      "gemini-cli": ["browser"],
      "bevy-engine": ["rust"],
      phaser: ["web"],
      "unity-engine": ["game"],
      "fmod-studio": ["game"],
    },
  );
});

test("aliases contribute evidence once without rewriting the canonical payload", () => {
  const original = example(
    "primary",
    "Godot 4",
    Object.freeze(["godot-engine"]),
  );
  const alias = example("alias", "Godot 4", ["codex", "tiled"]);
  const index = indexResourceExamples(
    [original, alias],
    new Map([[alias.key, original]]),
    { alias: ["codex"] },
    new Set(["godot-engine", "codex", "tiled"]),
  );
  for (const id of ["godot-engine", "codex", "tiled"])
    assert.deepEqual([...index.get(id)], [original]);
  assert.deepEqual(original.data.resourceIds, ["godot-engine"]);
});

test("the real registry preserves authored links and resolves localized game entries", async () => {
  const runtime = await loadContentRuntime("/", {});
  const en = runtime.createRegistry(runtime.sources);
  const zh = runtime.localizedRegistry(en, "zh");
  const ref = (id) => ({ kind: "resource", id });
  for (const game of en.all("example")) {
    if (en.gameAliasFor(game)) continue;
    for (const id of game.data.resourceIds)
      assert.ok(en.examplesFor(ref(id)).includes(game), game.key + " " + id);
  }
  for (const registry of [en, zh]) {
    const quetoo = registry.require("example", "open3d-quetoo");
    assert.ok(registry.examplesFor(ref("trenchbroom")).includes(quetoo));
    assert.equal(
      quetoo.url,
      (registry === zh ? "/zh" : "") + "/examples/open3d-quetoo/",
    );
    const games = registry.examplesFor(ref("threejs"));
    assert.equal(new Set(games.map((game) => game.key)).size, games.length);
    assert.ok(games.every((game) => !registry.gameAliasFor(game)));
  }
});
