import assert from "node:assert/strict";
import test from "node:test";
import {
  buildGitHubFileUrl,
  deduplicateGameLinks,
  linkEngineResources,
  normalizeGameUrl,
  parseGitHubRepoBase,
  selectWorkflowHighlightIndices,
  tokenizeStepWithSourceLinks,
} from "../../website/content/game-detail.ts";

test("normalizeGameUrl strips trailing slashes and decodes fragments consistently", () => {
  assert.equal(
    normalizeGameUrl(
      "https://github.com/tanuu5/nova-lancer/#%E5%88%B6%E4%BD%9C%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6",
    ),
    normalizeGameUrl("https://github.com/tanuu5/nova-lancer#制作について"),
  );
  assert.equal(
    normalizeGameUrl("https://tanuu5.github.io/nova-lancer/"),
    normalizeGameUrl("https://tanuu5.github.io/nova-lancer"),
  );
});

test("deduplicateGameLinks moves hero-matching notes to hero and merges tutorial/evidence duplicates", () => {
  const result = deduplicateGameLinks("https://tanuu5.github.io/nova-lancer/", [
    {
      field: "source",
      heading: "Project source",
      label: "Open the complete game project",
      url: "https://github.com/tanuu5/nova-lancer",
      note: "Modular source and single-file build.",
      icon: "code",
    },
    {
      field: "tutorial",
      heading: "Build story",
      label: "Read the original brief and build account",
      url: "https://github.com/tanuu5/nova-lancer#%E5%88%B6%E4%BD%9C%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6",
      icon: "book",
    },
    {
      field: "evidence",
      heading: "Creator evidence",
      label: "Read the creator’s AI build record",
      url: "https://github.com/tanuu5/nova-lancer#%E5%88%B6%E4%BD%9C%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6",
      note: "Original prompt and testing explanation.",
      icon: "book",
    },
    {
      field: "demo",
      heading: "Play or run",
      label: "Play NOVA LANCER",
      url: "https://tanuu5.github.io/nova-lancer/",
      note: "WASD moves; Space shoots.",
      icon: "play",
    },
  ]);

  assert.deepEqual(result.heroNotes, [
    { text: "WASD moves; Space shoots.", language: undefined },
  ]);
  assert.equal(result.references.length, 2);
  assert.equal(
    result.references[0].url,
    "https://github.com/tanuu5/nova-lancer",
  );
  assert.deepEqual(result.references[1].fields, ["tutorial", "evidence"]);
  assert.equal(
    result.references[1].label,
    "Read the original brief and build account",
  );
  assert.deepEqual(result.references[1].notes, [
    { text: "Original prompt and testing explanation.", language: undefined },
  ]);
});

test("linkEngineResources links matching engines inline and skips unmatched tools", () => {
  const linked = linkEngineResources("Three.js · Browser", [
    {
      id: "threejs",
      label: "Three.js",
      url: "/resources/threejs/",
      name: "Three.js",
    },
    {
      id: "godot-mcp",
      label: "Godot MCP",
      url: "/resources/godot-mcp/",
      name: "Godot MCP",
    },
  ]);

  assert.deepEqual(linked.segments, [
    { type: "link", text: "Three.js", url: "/resources/threejs/" },
    { type: "text", text: " · Browser" },
  ]);
  assert.ok(linked.linkedUrls.has("/resources/threejs"));
  assert.ok(!linked.linkedUrls.has("/resources/godot-mcp"));
});

test("selectWorkflowHighlightIndices removes generic play/read filler while preserving technical highlights", () => {
  const steps = [
    "Play a mission and try charge shots, rolls, and bombs.",
    "Read the original request and development account.",
    "Inspect src/main.js for the __step and __bot testing hooks.",
  ];
  assert.deepEqual(selectWorkflowHighlightIndices(steps), [2]);

  // Never empties a list if every step looks generic.
  const onlyGeneric = [
    "Play the game in the browser.",
    "Read the creator's post.",
  ];
  assert.deepEqual(selectWorkflowHighlightIndices(onlyGeneric), [0, 1]);
});

test("tokenizeStepWithSourceLinks links repo files and ignores libraries and shell outputs", () => {
  const base = parseGitHubRepoBase(
    "https://github.com/littleearth/vibe-coded-games/tree/main/shooter",
  );
  assert.ok(base);
  assert.equal(
    buildGitHubFileUrl(base, "shooter/game.js"),
    "https://github.com/littleearth/vibe-coded-games/blob/main/shooter/game.js",
  );
  assert.equal(
    buildGitHubFileUrl(base, "game.js"),
    "https://github.com/littleearth/vibe-coded-games/blob/main/shooter/game.js",
  );

  const segments = tokenizeStepWithSourceLinks(
    "Inspect src/main.js and CLAUDE.md while leaving Three.js and Node.js as plain text, and check index.html.",
    "https://github.com/tanuu5/nova-lancer",
  );
  assert.deepEqual(segments, [
    { type: "text", text: "Inspect " },
    {
      type: "file",
      text: "src/main.js",
      href: "https://github.com/tanuu5/nova-lancer/blob/HEAD/src/main.js",
    },
    { type: "text", text: " and " },
    {
      type: "file",
      text: "CLAUDE.md",
      href: "https://github.com/tanuu5/nova-lancer/blob/HEAD/CLAUDE.md",
    },
    {
      type: "text",
      text: " while leaving Three.js and Node.js as plain text, and check ",
    },
    {
      type: "file",
      text: "index.html",
      href: "https://github.com/tanuu5/nova-lancer/blob/HEAD/index.html",
    },
    { type: "text", text: "." },
  ]);

  const shellStep = tokenizeStepWithSourceLinks(
    'cp "$(go env GOROOT)/lib/wasm/wasm_exec.js" public/wasm_exec.js and compile to dist/index.html.',
    "https://github.com/owner/repo",
  );
  assert.equal(
    shellStep.filter((segment) => segment.type === "file").length,
    0,
  );
});
