import assert from "node:assert/strict";
import { build } from "esbuild";
import { loadContentRuntime } from "../lib/content.mjs";
import { root } from "../lib/documents.mjs";

const bundle = await build({
  stdin: {
    contents:
      "export * from './website/content/agent-browser'; export * from './website/content/agent-presentation'; export { skillTopics } from './website/content/game-skill-topics';",
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  write: false,
  platform: "node",
  format: "esm",
  define: { "import.meta.env.BASE_URL": JSON.stringify("/") },
});
const browser = await import(
  "data:text/javascript;base64," +
    Buffer.from(bundle.outputFiles[0].text).toString("base64")
);
const runtime = await loadContentRuntime("/", {});
const english = runtime.createRegistry(runtime.sources, []).all("agent");
const chinese = runtime
  .localizedRegistry(runtime.createRegistry(runtime.sources, []), "zh")
  .all("agent");
const options = browser.agentBrowserOptions(english);
const search = browser.buildAgentSearchText(english, chinese);
const filters = (query) =>
  browser.normalizeAgentFilters(new URLSearchParams(query), options);
const select = (entries, query) =>
  browser.selectAgentEntries(
    entries,
    filters(query),
    search,
    options.entryEngines,
  );
const ids = (entries) => entries.map((entry) => entry.id).sort();

assert.deepEqual(
  filters(
    "client=not-real&kind=not-real&engine=not-real&purpose=not-real&q=%20Godot%20&includeGeneral=true",
  ),
  {
    query: "Godot",
    client: "all",
    kind: "all",
    engine: "all",
    purpose: "all",
    includeGeneral: false,
  },
);
assert.equal(select(english, "client=not-real").length, english.length);
assert.equal(select(english, "kind=not-real").length, english.length);
assert.equal(select(english, "purpose=not-real").length, english.length);
assert.ok(
  options.clients.every(({ id, count }) => id !== "agent-neutral" && count > 0),
);
for (const { id, count } of options.clients)
  assert.equal(
    count,
    english.filter((entry) => browser.agentClientIds(entry.data).includes(id))
      .length,
  );
for (const { id } of options.clients)
  assert.ok(
    english.some((entry) => browser.agentClientIds(entry.data).includes(id)),
  );

const qoder = english.find((entry) => entry.id === "qoder-cn-mcp-client");
assert.ok(qoder, "Keep the explicitly named Qoder client fixture");
assert.deepEqual(
  qoder.data.agents,
  ["other"],
  "Preserve frozen v1 attribution",
);
assert.deepEqual(browser.agentClientIds(qoder.data), ["qoder"]);
assert.equal(filters("client=qoder").client, "qoder");
assert.deepEqual(ids(select(english, "client=qoder")), [qoder.id]);
assert.deepEqual(ids(select(chinese, "client=qoder")), [qoder.id]);
assert.ok(
  !select(english, "client=other").some((entry) => entry.id === qoder.id),
);
assert.equal(browser.agentClientLabels.qoder, "Qoder");
assert.ok(runtime.matchesSearch(search[qoder.id], "Qoder"));
for (const entries of [english, chinese]) {
  const results = select(entries, "q=Qoder");
  assert.equal(results[0]?.id, qoder.id);
  assert.equal(
    browser.groupAgentEntries(results, options.kinds, "Qoder")[0]?.entries[0]
      ?.id,
    qoder.id,
    "An exact client title leads even when another category mentions it",
  );
  const find = (query) => select(entries, new URLSearchParams({ q: query }));
  assert.deepEqual(ids(find("GodotMCP")), ids(find("Godot MCP")));
  assert.deepEqual(ids(find("Codex，Godot")), ids(find("Codex Godot")));
  assert.deepEqual(ids(find("Codex+Godot")), ids(find("Codex Godot")));
}

const cleared = browser.updateAgentQuery(
  new URLSearchParams(
    "q=old&client=codex&kind=bridge&engine=godot&purpose=create&includeGeneral=1&utm_source=review",
  ),
  Object.fromEntries(browser.agentFilterKeys.map((key) => [key, null])),
  options,
);
assert.equal(cleared.toString(), "utm_source=review");
const typedAfterClear = browser.updateAgentQuery(
  cleared,
  { q: "Unity" },
  options,
);
assert.equal(typedAfterClear.get("q"), "Unity");
assert.equal(typedAfterClear.get("client"), null);
assert.equal(typedAfterClear.get("kind"), null);
assert.equal(typedAfterClear.get("engine"), null);
assert.equal(typedAfterClear.get("purpose"), null);
assert.equal(typedAfterClear.get("includeGeneral"), null);
assert.equal(typedAfterClear.get("utm_source"), "review");
const rapidSelection = browser.updateAgentQuery(
  browser.updateAgentQuery(new URLSearchParams(), { client: "qoder" }, options),
  { engine: "neutral", purpose: "general" },
  options,
);
assert.equal(rapidSelection.get("client"), "qoder");
assert.equal(rapidSelection.get("engine"), "neutral");
assert.equal(rapidSelection.get("purpose"), "general");
assert.equal(
  browser
    .updateAgentQuery(
      new URLSearchParams(
        "client=invalid&kind=invalid&purpose=invalid&includeGeneral=1",
      ),
      { client: "agent-neutral", q: "MCP" },
      options,
    )
    .toString(),
  "client=agent-neutral&q=MCP",
);

assert.deepEqual(options.purposes.map(({ id }) => id).sort(), [
  "create",
  "general",
  "play",
]);
assert.equal(
  options.purposes.reduce((total, option) => total + option.count, 0),
  english.length,
  "Every entry belongs to one purpose",
);
for (const { id, label, count } of options.purposes) {
  const expected = english.filter((entry) => entry.data.purpose === id);
  assert.ok(count > 0, `No empty purpose: ${id}`);
  assert.equal(count, expected.length);
  for (const entries of [english, chinese])
    assert.deepEqual(ids(select(entries, `purpose=${id}`)), ids(expected));
  const translated = runtime.translate("zh", label);
  assert.notEqual(translated, label, `Translate the ${id} purpose`);
  for (const entry of expected)
    for (const text of [label, translated])
      assert.ok(runtime.matchesSearch(search[entry.id], text), entry.id);
}
for (const [id, purpose, kind] of [
  ["gamecraft-bench", "create", "evaluation"],
  ["open-game-eval-development-benchmark", "create", "evaluation"],
  ["aura-autopilot-open-playtester", "create", "development-playtesting"],
  ["gamedriver-mcp-playtesting", "create", "development-playtesting"],
  ["orak-game-agent-benchmark", "play", "gameplay-evaluation"],
  ["lmgame-bench-gamingagent", "play", "gameplay-evaluation"],
  ["mindcraft-minecraft-agent", "play", "gameplay-agent"],
  ["mcp-official-registry", "general", "standard"],
]) {
  const record = english.find((entry) => entry.id === id);
  assert.ok(record, `Keep the ${id} classification fixture`);
  assert.equal(record.data.purpose, purpose, `Purpose of ${id}`);
  assert.equal(record.data.kind, kind, `Kind of ${id}`);
  const query = new URLSearchParams({ purpose, kind, q: record.title });
  assert.ok(select(english, query).some((entry) => entry.id === id));
}

const toolkit = browser.agentToolkitEntries(english);
const toolkitChinese = browser.agentToolkitEntries(chinese);
const toolkitOptions = browser.agentBrowserOptions(toolkit);
const legacyKinds = ["evaluation", "gameplay-evaluation", "code-example"];
const referenceOnly = [
  "aider-pong-game-editing-transcript",
  "agent-game-ci-evidence-workflow",
];
const toolkitPurpose = ({ data }) =>
  data.purpose === "general" && data.kind === "client"
    ? "create"
    : data.purpose;
const listedAsTool = (entry) =>
  toolkitPurpose(entry) !== "general" &&
  !legacyKinds.includes(entry.data.kind) &&
  !referenceOnly.includes(entry.id);
const toolkitFilters = (query) =>
  browser.normalizeAgentFilters(new URLSearchParams(query), toolkitOptions);
const selectToolkit = (entries, query) =>
  browser.selectAgentEntries(
    entries,
    toolkitFilters(query),
    search,
    toolkitOptions.entryEngines,
  );

const searchToolkit = (entries, q) =>
  selectToolkit(entries, new URLSearchParams({ q })).map(({ id }) => id);

const skills = selectToolkit(toolkit, "kind=skill");
const localizedSkills = selectToolkit(toolkitChinese, "kind=skill");
for (const entries of [toolkit, toolkitChinese]) {
  for (const [query, id, resource] of [
    [
      "engine=google-playground",
      "google-playground-design-mode",
      "google-playground",
    ],
    ["engine=astrocade&client=codex", "astrocade-mcp", "astrocade"],
  ]) {
    const matches = selectToolkit(entries, "kind=workflow&" + query);
    assert.equal(
      matches.find((entry) => entry.id === id)?.data.catalogResourceId,
      resource,
    );
  }
}
assert.deepEqual(ids(skills), ids(localizedSkills));
assert.deepEqual(
  [...new Set(browser.skillTopics.flatMap(({ ids }) => ids))].sort(),
  ids(skills),
  "Every skill must be discoverable by task and every task must reference real skills",
);
for (const topic of browser.skillTopics) {
  assert.ok(topic.ids.length > 0, topic.id);
  assert.equal(new Set(topic.ids).size, topic.ids.length, topic.id);
}
assert.equal(
  new Set(skills.map(({ data }) => data.codeUrl)).size,
  skills.length,
);
for (const entry of [...skills, ...localizedSkills]) {
  const [action] = browser.agentActions(entry.data);
  assert.equal(action.href, entry.data.codeUrl, entry.id);
  assert.equal(action.label, "Open skill");
}
for (const [query, expected] of [
  ["engine=threejs&client=codex", "openai-three-webgl"],
  ["q=threejs", "openai-three-webgl"],
  ["q=行为树", "gamedev-npc-decisions"],
  ["q=Open+Spiel", "kaggle-openspiel-games"],
  ["q=自然语言", "wyrd-interactive-fiction"],
  ["q=game-playtest", "openai-game-playtest"],
]) {
  const filter = "kind=skill&" + query;
  const matches = ids(selectToolkit(toolkit, filter));
  assert.ok(matches.includes(expected), query);
  assert.deepEqual(matches, ids(selectToolkit(toolkitChinese, filter)));
}

for (const entries of [toolkit, toolkitChinese]) {
  const find = (q) => searchToolkit(entries, q);
  assert.deepEqual(find("https"), []);
  assert.deepEqual(find("primary source"), []);
  assert.deepEqual(find("Go-playing engine"), ["katago-go-engine"]);
  assert.equal(find("Pi")[0], "godot-agent-loop");
  assert.ok(!find("Pi").includes("phaser-game-agent-bridge"));
  assert.equal(find("Unity")[0], "unity-agent-workflow-skills");
  assert.ok(!find("Unity").includes("mindcraft-minecraft-agent"));
  assert.ok(find("unit").includes("unity-agent-workflow-skills"));
  assert.deepEqual(find("Minecraft"), find("我的世界"));
  assert.ok(find("我的世界").includes("voyager-minecraft-agent"));
  assert.deepEqual(find("Roblox"), find("罗布乐思"));
  assert.ok(find("羅布樂思").includes("roblox-studio-official-mcp"));
  assert.ok(find("羅布樂思").includes("roblox-build-mobile-assistant"));
  assert.equal(find("Roblox Studio")[0], "roblox-studio-official-mcp");
  assert.equal(find("Roblox Build")[0], "roblox-build-mobile-assistant");
  assert.deepEqual(find("Pokemon"), find("Pokémon"));
  assert.deepEqual(find("Pokemon"), find("精靈寶可夢"));
  assert.ok(find("宝可梦").includes("pokechamp-showdown-agent"));
  assert.deepEqual(find("GodotMCP"), find("Godot MCP"));
  assert.equal(find("GodotMCP")[0], "coding-solo-godot-mcp");
  assert.equal(find("围棋对弈引擎")[0], "katago-go-engine");
  assert.ok(find("Bearer authentication").includes("pixellab-asset-mcp"));
  assert.deepEqual(find("俄罗斯方块"), find("Tetris"));
  assert.equal(find("Tetris")[0], "cold-clear-tetris-bot");
  assert.deepEqual(find("星际争霸2"), find("StarCraft II"));
  assert.ok(find("星际争霸").includes("brood-war-bwapi-native-toolkit"));
  assert.deepEqual(find("火箭聯盟"), find("Rocket League"));
  assert.ok(find("黑白棋").includes("edax-reversi-local-opponent"));
  assert.ok(find("红色警戒").includes("openra-red-alert-skirmish-ai"));
  assert.ok(find("NPC").includes("nobodywho-godot-npc-runtime"));
  assert.deepEqual(find("RenPy"), find("Ren'Py"));
  assert.ok(find("RenPy").includes("renforge-renpy-editor-mcp"));
}
for (const q of [
  "MCP",
  "Unity",
  "Pokémon",
  "Go-playing engine",
  "围棋对弈引擎",
])
  assert.deepEqual(
    searchToolkit(toolkit.toReversed(), q),
    searchToolkit(toolkitChinese, q),
    `Search ranking is independent of input order and display locale: ${q}`,
  );

assert.deepEqual(ids(toolkit), ids(toolkitChinese));
for (const entries of [toolkit, toolkitChinese]) {
  const codex = selectToolkit(entries, "client=codex");
  const withIndependent = selectToolkit(
    entries,
    "client=codex&includeGeneral=1",
  );
  assert.ok(withIndependent.length > codex.length);
  assert.ok(withIndependent.every(({ data }) => data.purpose === "create"));
  assert.ok(
    selectToolkit(entries, "client=agent-neutral").every(
      ({ data }) => data.purpose === "create",
    ),
  );
}
assert.deepEqual(
  toolkitOptions.purposes.map(({ id }) => id),
  ["create", "play"],
  "Toolkit choices are limited to the two user-facing purposes",
);
assert.ok(toolkitOptions.kinds.every(({ id }) => !legacyKinds.includes(id)));
assert.ok(
  toolkitOptions.clients.some(({ id }) => id === "qoder"),
  "Include coding clients in creation discovery without reclassifying their source records",
);
for (const purpose of ["create", "play"]) {
  const expected = english.filter(
    (entry) => toolkitPurpose(entry) === purpose && listedAsTool(entry),
  );
  assert.ok(expected.length > 0, `Keep tooling for ${purpose}`);
  assert.deepEqual(
    ids(selectToolkit(toolkit, `purpose=${purpose}`)),
    ids(expected),
  );
  assert.deepEqual(
    ids(selectToolkit(toolkitChinese, `purpose=${purpose}`)),
    ids(expected),
  );
}
for (const entry of english.filter((entry) => !listedAsTool(entry))) {
  const query = new URLSearchParams({ q: entry.title });
  assert.ok(
    !selectToolkit(toolkit, query).some(({ id }) => id === entry.id),
    `${entry.id} must stay out of the toolkit even when searched by its title`,
  );
}
assert.equal(toolkitFilters("purpose=general").purpose, "all");
for (const kind of legacyKinds)
  assert.equal(toolkitFilters(`kind=${kind}`).kind, "all");
for (const [id, purpose, kind, engine] of [
  ["phaser-desktop-editor-mcp", "create", "bridge", "phaser"],
  ["playcanvas-editor-mcp", "create", "bridge", "playcanvas"],
  ["codex-cli-client", "create", "client", "neutral"],
  ["comfyui-official-mcp", "create", "asset-tool", "comfyui"],
  ["gua-game-ui-playtesting", "create", "development-playtesting", "godot"],
  ["unity-spark-creation-assistant", "create", "workflow", "unity-spark"],
  ["cold-clear-tetris-bot", "play", "gameplay-agent", "tetris"],
  ["choochoo-openttd-opponent", "play", "gameplay-agent", "openttd"],
  ["bottled-ai-slay-the-spire", "play", "gameplay-agent", "slay-the-spire"],
  ["pystk2-supertuxkart-interface", "play", "gameplay-tool", "supertuxkart"],
  ["construct3-folder-mcp", "create", "bridge", "construct"],
  ["bevy-brp-agent-mcp", "create", "bridge", "bevy"],
  ["renforge-renpy-editor-mcp", "create", "bridge", "renpy"],
  ["tripo-studio-mcp", "create", "asset-tool", "tripo-studio"],
  ["nobodywho-godot-npc-runtime", "create", "framework", "godot"],
  ["kimi-code-cli-game-project-client", "create", "client", "neutral"],
  ["pyboy-game-boy-control-api", "play", "gameplay-tool", "game-boy"],
  ["bizhawk-lua-console-control", "play", "gameplay-tool", "retro"],
  ["openra-red-alert-skirmish-ai", "play", "gameplay-agent", "openra"],
  ["openai-vpt-minecraft-agent", "play", "gameplay-agent", "minecraft"],
  ["agent-game-forge-ide", "create", "framework", "web"],
  ["blender-asset-mcp", "create", "asset-tool", "blender"],
  ["stockfish-chess-engine", "play", "gameplay-agent", "board"],
  ["katago-go-engine", "play", "gameplay-agent", "board"],
  ["mindcraft-minecraft-agent", "play", "gameplay-agent", "minecraft"],
  ["voyager-minecraft-agent", "play", "gameplay-agent", "minecraft"],
  ["rlbot-rocket-league-botpack", "play", "gameplay-agent", "rocket-league"],
  ["openhyperai-dota2-coop-bots", "play", "gameplay-agent", "dota2"],
  ["bothack-nethack-agent", "play", "gameplay-agent", "nethack"],
  ["scmjs-starcraft-brood-war-bots", "play", "gameplay-agent", "brood-war"],
  ["pokemon-red-experiments-agent", "play", "gameplay-agent", "pokemon-red"],
  ["super-mario-bros-ppo-agent", "play", "gameplay-agent", "super-mario-bros"],
  ["arnold-vizdoom-agent", "play", "gameplay-agent", "doom"],
  ["ai-engineer-factorio-agent", "play", "gameplay-agent", "factorio"],
  ["hivemind-screeps-agent", "play", "gameplay-agent", "screeps"],
  ["ironbee-gamer-browser-agent", "play", "gameplay-agent", "web"],
  [
    "yapb-counter-strike-offline-bot",
    "play",
    "gameplay-agent",
    "counter-strike",
  ],
  ["mechjeb2-ksp-autopilot", "play", "gameplay-agent", "kerbal-space-program"],
  ["burnysc2-starcraft-agent", "play", "gameplay-tool", "starcraft"],
  ["poke-env-showdown", "play", "gameplay-tool", "pokemon-showdown"],
  ["vizdoom-agent-interface", "play", "gameplay-tool", "doom"],
  ["stable-retro-agent-interface", "play", "gameplay-tool", "retro"],
]) {
  const query = new URLSearchParams({ purpose, kind, engine });
  assert.equal(toolkitFilters(query).engine, engine, `Expose ${engine} facet`);
  for (const entries of [toolkit, toolkitChinese])
    assert.ok(
      selectToolkit(entries, query).some((entry) => entry.id === id),
      `${id} must be visible as ${purpose}/${kind} for ${engine} in both locales`,
    );
}
assert.equal(
  browser
    .updateAgentQuery(
      new URLSearchParams("purpose=general&kind=gameplay-evaluation"),
      { purpose: "play" },
      toolkitOptions,
    )
    .toString(),
  "purpose=play",
  "Switching purpose clears an obsolete benchmark filter from the URL",
);

const bridges = english.filter((entry) => entry.data.kind === "bridge");
const connected = english.filter((entry) =>
  Object.hasOwn(browser.agentConnections, entry.id),
);
assert.deepEqual(Object.keys(browser.agentConnections).sort(), ids(connected));
for (const entry of bridges)
  assert.ok(browser.agentConnections[entry.id], `${entry.id}: missing setup`);
for (const entry of connected) {
  assert.ok(
    [
      "bridge",
      "asset-tool",
      "development-playtesting",
      "framework",
      "workflow",
    ].includes(entry.data.kind),
    `${entry.id}: setup metadata belongs to a tool with a connection`,
  );
  const connection = browser.agentConnections[entry.id];
  assert.ok(
    connection.deployment && connection.connection && connection.prerequisites,
  );
  assert.ok(
    [entry.data.sourceUrl, entry.data.codeUrl, entry.data.evidenceUrl].includes(
      connection.setupUrl,
    ),
    `${entry.id}: setup must link a cited source rather than an inferred endpoint`,
  );
}

const codingEntries = english.filter(({ data }) => data.purpose !== "play");
const neutral = codingEntries.filter((entry) =>
  entry.data.agents.includes("agent-neutral"),
);
assert.ok(neutral.length > 0, "Keep a real general-tool fixture");
assert.deepEqual(ids(select(english, "client=agent-neutral")), ids(neutral));
const explicitCodex = codingEntries.filter((entry) =>
  entry.data.agents.includes("codex"),
);
assert.ok(
  explicitCodex.length > 0,
  "Keep a real explicitly attributed client fixture",
);
assert.deepEqual(ids(select(english, "client=codex")), ids(explicitCodex));
const withGeneral = codingEntries.filter((entry) =>
  entry.data.agents.some((id) => ["codex", "agent-neutral"].includes(id)),
);
assert.deepEqual(
  ids(select(english, "client=codex&includeGeneral=1")),
  ids(withGeneral),
);
assert.ok(withGeneral.length > explicitCodex.length);
assert.equal(select(english, "includeGeneral=1").length, english.length);

assert.deepEqual(
  browser.agentEngineFamilies(
    "Engine-neutral · headless CI / browser playtests",
  ),
  ["neutral"],
);
assert.deepEqual(
  browser.agentEngineFamilies("Engine-agnostic · primarily 3D level design"),
  ["neutral"],
);
assert.deepEqual(
  browser.agentEngineFamilies("Godot 4 · Unity · runtime instrumentation"),
  ["godot", "unity"],
);
assert.deepEqual(
  browser.agentEngineFamilies("Game backend services · AGS API / Extend SDK"),
  ["other"],
);
assert.deepEqual(
  browser.agentEngineFamilies("Unity Editor · TypeScript MCP tooling"),
  ["unity"],
  "A bridge implementation language must not imply browser-game support",
);
for (const { id, count } of options.engines) {
  assert.ok(count > 0, `Hide empty engine family: ${id}`);
  assert.equal(
    count,
    english.filter((entry) => options.entryEngines[entry.id].includes(id))
      .length,
  );
}
const combination = select(
  english,
  "client=codex&includeGeneral=1&engine=godot&kind=bridge",
);
assert.ok(
  combination.length > 0,
  "Exercise a real combined engine/client/kind filter",
);
assert.ok(combination.every((entry) => entry.data.kind === "bridge"));
assert.ok(
  combination.every((entry) =>
    options.entryEngines[entry.id].includes("godot"),
  ),
);
assert.ok(!combination.some((entry) => entry.id === "level-design-book-skill"));
assert.deepEqual(
  ids(combination),
  ids(
    select(chinese, "client=codex&includeGeneral=1&engine=godot&kind=bridge"),
  ),
  "Engine grouping uses canonical scope, independent of translated engine prose",
);
assert.deepEqual(
  ids(select(english, "engine=neutral")),
  ids(select(chinese, "engine=neutral")),
);

for (const query of [
  "Development frameworks",
  "开发框架",
  "Agent-neutral tools",
  "通用工具",
  "bridge",
  "Godot",
]) {
  const params = new URLSearchParams({ q: query }).toString();
  assert.deepEqual(
    ids(select(english, params)),
    ids(select(chinese, params)),
    `Bilingual agent search must not depend on the current page language: ${query}`,
  );
}
for (const entry of english.filter((entry) => entry.data.kind === "framework"))
  for (const query of ["Development frameworks", "开发框架"])
    assert.ok(runtime.matchesSearch(search[entry.id], query));

console.log(
  `Agent-browser regressions passed: ${toolkit.length} toolkit entries in ${toolkitOptions.purposes.length} purposes, ${english.length} total records preserved, and bilingual filtering.`,
);
