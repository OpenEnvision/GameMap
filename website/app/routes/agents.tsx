import { useRef } from "react";
import {
  useLoaderData,
  useLocation,
  useNavigate,
  type LoaderFunctionArgs,
} from "react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  CircuitBoard,
  FlaskConical,
  Gamepad,
  Layers3,
  LayoutGrid,
  Terminal,
  Gamepad2,
  Hammer,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { content, contentFor, sources } from "../../content/registry.server";
import { url } from "../../content/site";
import {
  agentBrowserOptions,
  agentFilterKeys,
  agentToolkitEntries,
  groupAgentEntries,
  normalizeAgentFilters,
  selectAgentEntries,
  updateAgentQuery,
  type AgentBrowserFilters,
  type AgentBrowserOption,
} from "../../content/agent-browser";
import { agentClientIds } from "../../content/agent-presentation";
import { skillTopics } from "../../content/game-skill-topics";
import { agentLabels } from "../../src/data/agentGameTypes";
import { agentSearchText } from "../../content/agent-browser.server";
import { AgentToolCard } from "../components/agent-tool-card";
import { useClientQuery } from "../lib/client-query";
import { CatalogSearchInput } from "../components/catalog-search-input";
import { engineMcpDirectory } from "../lib/engine-mcp";
import { Link, useSiteI18n } from "../lib/i18n";
import {
  CollectionPagination,
  IndexEmpty,
  IndexHero,
} from "../components/catalog-browser";
import { collectionPage } from "../lib/collection-query";
export { shouldRevalidateCollection as shouldRevalidate } from "../lib/collection-query";

const toolkitDescription =
  "Find skills, coding clients, editor bridges and game bots.";
const skillDescription =
  "Find skill files by task, publisher, game engine or coding client.";
const skillOrigins = [
  { id: "official", label: "Official skills", official: true },
  { id: "community", label: "Community skills", official: false },
] as const;
const purposeDetails = {
  all: { label: "All tools", icon: LayoutGrid },
  create: { label: "Create games", icon: Hammer },
  play: { label: "Play games", icon: Gamepad2 },
} as const;
type ToolkitPurpose = keyof typeof purposeDetails;

const taskPaths = [
  {
    kind: "client",
    purpose: "create",
    label: "Choose a client",
    icon: Terminal,
  },
  {
    kind: "bridge",
    purpose: "create",
    label: "Connect an editor",
    icon: CircuitBoard,
  },
  {
    kind: "asset-tool",
    purpose: "create",
    label: "Make assets",
    icon: Layers3,
  },
  {
    kind: "development-playtesting",
    purpose: "create",
    label: "Test a build",
    icon: FlaskConical,
  },
  {
    kind: "gameplay-agent",
    purpose: "play",
    label: "Run a game bot",
    icon: Gamepad2,
  },
  {
    kind: "gameplay-tool",
    purpose: "play",
    label: "Connect a game API",
    icon: Gamepad,
  },
] as const;
const groupPreviews = 3;
const resultsPerPage = 18;
const kindOrder: readonly string[] = [
  "skill",
  ...taskPaths.map(({ kind }) => kind),
  "framework",
  "workflow",
];
const startingPoints = [
  "openai-game-playtest",
  "gamedev-npc-decisions",
  "wyrd-interactive-fiction",
  "codex-cli-client",
  "claude-code-client",
  "opencode-editor-client",
  "unity-ai-official-mcp",
  "coding-solo-godot-mcp",
  "playcanvas-editor-mcp",
];
const previewRank = (id: string) => {
  const index = startingPoints.indexOf(id);
  return index === -1 ? startingPoints.length : index;
};
const accessLabels: Readonly<Record<string, string>> = {
  "google-playground-design-mode": "Regional rollout",
  "unity-spark-creation-assistant": "Invitation only",
  "roblox-build-mobile-assistant": "Regional rollout",
  "renforge-renpy-editor-mcp": "Alpha release",
  "cryengine-sandbox-community-mcp": "Source build required",
  "modl-visual-game-qa": "Vendor onboarding",
  "cold-clear-tetris-bot": "Alpha release",
  "df-ai-dwarf-fortress-agent": "Legacy version",
  "brood-war-bwapi-native-toolkit": "Legacy version",
  "openai-vpt-minecraft-agent": "Legacy version",
  "rlbot-v5-local-rocket-league-sdk": "Beta release",
};

const facetLabels = {
  client: "Coding client",
  engine: "Game or engine",
  kind: "Agent resource kind",
} as const;
type Facet = keyof typeof facetLabels;

export function loader({ request }: LoaderFunctionArgs) {
  const tools = agentToolkitEntries(contentFor(request).all("agent")).map(
    (entry) => ({ ...entry, blocks: entry.blocks.slice(0, 0) }),
  );
  const searchText = agentSearchText();
  return {
    tools,
    options: agentBrowserOptions(agentToolkitEntries(content.all("agent"))),
    searchText: Object.fromEntries(tools.map(({ id }) => [id, searchText[id]])),
    identities: Object.fromEntries(
      tools.flatMap(({ id, data }) => {
        const identity = data.catalogResourceId
          ? sources.identities[
              data.catalogResourceId as keyof typeof sources.identities
            ]
          : undefined;
        return identity ? [[id, identity] as const] : [];
      }),
    ),
  };
}

export default function Agents() {
  const { t } = useSiteI18n();
  const {
    tools: allTools,
    options,
    searchText,
    identities,
  } = useLoaderData<typeof loader>();
  const [params, , hydrated] = useClientQuery();
  const navigate = useNavigate();
  const location = useLocation();
  const searchInput = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const normalized = normalizeAgentFilters(params, options);
  const skillMode = normalized.kind === "skill";
  const playMode = !skillMode && normalized.purpose === "play";
  const filters = skillMode
    ? { ...normalized, purpose: "all" }
    : playMode
      ? { ...normalized, client: "all", includeGeneral: false }
      : normalized;
  const { client, kind, engine, purpose, includeGeneral } = filters;
  const topic = skillMode
    ? skillTopics.find(({ id }) => id === params.get("topic"))
    : undefined;
  const origin = skillMode
    ? skillOrigins.find(({ id }) => id === params.get("origin"))
    : undefined;
  const query = params.get("q") || "";
  const searching = Boolean(filters.query);
  const rankedTools = searching
    ? selectAgentEntries(
        allTools,
        {
          query: filters.query,
          client: "all",
          kind: "all",
          engine: "all",
          purpose: "all",
          includeGeneral: false,
        },
        searchText,
        options.entryEngines,
      )
    : allTools;
  // Topic counts use the full skill selection. Other categories must remain
  // selectable even if none of their entries belong to the active topic.
  const originTools = origin
    ? rankedTools.filter(({ data }) => data.official === origin.official)
    : rankedTools;
  const topicTools = topic
    ? originTools.filter(({ id }) => topic.ids.includes(id))
    : originTools;
  const select = (
    overrides: Partial<AgentBrowserFilters> = {},
    pool = (overrides.kind ?? kind) === "skill" ? topicTools : rankedTools,
  ) =>
    selectAgentEntries(
      pool,
      { ...filters, ...overrides, query: "" },
      undefined,
      options.entryEngines,
    );
  const tools = select();
  const skillMatches = topic ? select({}, originTools) : tools;
  const originMatches = origin
    ? select({}, rankedTools).filter(
        ({ id }) => !topic || topic.ids.includes(id),
      )
    : tools;
  const topicOptions = skillMode
    ? [
        { id: "all", label: "All skills", count: skillMatches.length },
        ...skillTopics.map(({ id, label, ids }) => ({
          id,
          label,
          count: skillMatches.filter((entry) => ids.includes(entry.id)).length,
        })),
      ]
    : [];
  const flatResults =
    searching || client !== "all" || kind !== "all" || engine !== "all";
  const pagination = collectionPage(
    params.get("page"),
    tools.length,
    resultsPerPage,
  );
  const visibleTools = flatResults
    ? tools.slice(pagination.start - 1, pagination.end)
    : tools;
  const invalidFilters =
    (params.has("origin") && !origin) ||
    (params.has("topic") && !topic) ||
    (["purpose", "client", "kind", "engine"] as const).some((key) => {
      const value = params.get(key);
      return value !== null && value !== normalized[key];
    });
  const active = Boolean(
    searching ||
    client !== "all" ||
    (!skillMode && kind !== "all") ||
    topic ||
    origin ||
    engine !== "all" ||
    purpose !== "all" ||
    includeGeneral ||
    invalidFilters,
  );
  const specificClient = client !== "all" && client !== "agent-neutral";
  const isGeneralMatch = (entry: (typeof allTools)[number]) =>
    specificClient && !agentClientIds(entry.data).includes(client);
  const generalCount = tools.filter(isGeneralMatch).length;
  const changeQuery = ({
    topic: nextTopic,
    origin: nextOrigin,
    ...changes
  }: Partial<
    Record<(typeof agentFilterKeys)[number] | "topic" | "origin", string | null>
  >) => {
    const current = new URLSearchParams(window.location.search);
    const next = updateAgentQuery(current, changes, options);
    if (next.get("kind") === "skill") next.delete("purpose");
    for (const [key, value, choices] of [
      ["topic", nextTopic, skillTopics],
      ["origin", nextOrigin, skillOrigins],
    ] as const) {
      const requested =
        value === undefined && current.get("kind") === "skill"
          ? current.get(key)
          : value;
      if (
        next.get("kind") === "skill" &&
        requested &&
        choices.some(({ id }) => id === requested)
      )
        next.set(key, requested);
      else next.delete(key);
    }
    next.delete("page");
    void navigate(
      { search: next.size ? `?${next}` : "", hash: "" },
      { replace: true, preventScrollReset: true, flushSync: true },
    );
  };
  const change = (
    key: (typeof agentFilterKeys)[number] | "origin",
    value: string,
  ) => changeQuery({ [key]: value });
  const filtersForPurpose = (value: string) => {
    if (value === purpose) return filters;
    const potential = allTools.filter(
      ({ data }) => value === "all" || data.purpose === value,
    );
    return {
      ...normalized,
      purpose: value,
      client: value === "play" ? "all" : normalized.client,
      includeGeneral: value === "play" ? false : normalized.includeGeneral,
      kind: potential.some(({ data }) => data.kind === kind) ? kind : "all",
      engine: potential.some(({ id }) =>
        options.entryEngines[id].includes(engine),
      )
        ? engine
        : "all",
    };
  };
  const changePurpose = (value: string) => {
    if (value === purpose) return;
    const next = filtersForPurpose(value);
    changeQuery({ purpose: value, kind: next.kind, engine: next.engine });
  };
  const clear = () => {
    changeQuery({
      ...Object.fromEntries(agentFilterKeys.map((key) => [key, null])),
      kind: skillMode ? "skill" : null,
      topic: null,
      origin: null,
    });
    searchInput.current?.focus();
  };
  const turnPage = (page: number) => {
    const next = new URLSearchParams(location.search);
    if (!topic) next.delete("topic");
    if (!origin) next.delete("origin");
    if (page > 1) next.set("page", String(page));
    else next.delete("page");
    void navigate(
      { search: next.size ? `?${next}` : "", hash: "" },
      { preventScrollReset: true, flushSync: true },
    );
    resultsRef.current?.focus({ preventScroll: true });
    resultsRef.current?.scrollIntoView({ block: "start" });
  };
  const kinds = [...options.kinds].sort(
    (a, b) => kindOrder.indexOf(a.id) - kindOrder.indexOf(b.id),
  );
  const skills = kinds.find(({ id }) => id === "skill");
  const taskSelection = (task: (typeof taskPaths)[number]) => {
    const target = filtersForPurpose(task.purpose);
    const fitsEngine = allTools.some(
      ({ id, data }) =>
        data.purpose === task.purpose &&
        data.kind === task.kind &&
        options.entryEngines[id].includes(target.engine),
    );
    return {
      ...target,
      kind: task.kind,
      engine: fitsEngine ? target.engine : "all",
    };
  };
  const clients = [
    ...options.clients,
    {
      id: "agent-neutral",
      label: "Client-independent creation tools",
      count: 0,
    },
  ];
  const facetOptions = (key: Facet, items: readonly AgentBrowserOption[]) =>
    items
      .map((option) => ({
        ...option,
        count: select({ [key]: option.id }).length,
      }))
      .filter((option) => option.count > 0 || option.id === filters[key]);
  const activeFacets: { key: Facet | "origin"; label: string }[] = (
    [
      ["client", clients],
      ["engine", options.engines],
      ["kind", options.kinds],
    ] as const
  ).flatMap(([key, items]) => {
    if (skillMode && key === "kind") return [];
    const selected = items.find(({ id }) => id === filters[key]);
    return selected ? [{ key, label: selected.label }] : [];
  });
  if (origin) activeFacets.push({ key: "origin", label: origin.label });
  const purposeGroups = flatResults
    ? []
    : options.purposes.flatMap((option) => {
        const entries = tools.filter(
          (entry) => entry.data.purpose === option.id,
        );
        return entries.length
          ? [
              {
                ...option,
                entries,
                groups: groupAgentEntries(entries, kinds, "").map((group) => ({
                  ...group,
                  entries: [...group.entries].sort(
                    (a, b) => previewRank(a.id) - previewRank(b.id),
                  ),
                })),
              },
            ]
          : [];
      });
  const listPath = url.page("agents") + location.search;
  const renderCard = (
    entry: (typeof allTools)[number],
    heading: "h3" | "h4",
    anchor = "agent-toolkit-results",
  ) => (
    <AgentToolCard
      key={entry.key}
      entry={entry}
      heading={heading}
      returnTo={listPath + "#" + anchor}
      identity={identities[entry.id]}
      accessLabel={accessLabels[entry.id]}
      activeTopic={topic}
      matchedClient={specificClient ? client : undefined}
      generalMatch={isGeneralMatch(entry)}
    />
  );

  return (
    <main
      id="main-content"
      className="ix-page ix-agents"
      data-skills={skillMode || undefined}
    >
      <title>
        {t(skillMode ? "Game dev skills — GameMap" : "Agent toolkit — GameMap")}
      </title>
      <meta
        name="description"
        content={t(skillMode ? skillDescription : toolkitDescription)}
      />
      <IndexHero
        chapter="agents"
        title={skillMode ? "Game dev skills" : "Agent toolkit"}
        lede={skillMode ? skillDescription : toolkitDescription}
      >
        <nav className="agent-hub-links" aria-label={t("Related resources")}>
          {skillMode ? (
            <Link className="agent-skills-link" to="/agents/">
              <ArrowLeft size={15} aria-hidden="true" />
              {t("All tools")} <span>{allTools.length}</span>
            </Link>
          ) : (
            skills && (
              <Link className="agent-skills-link" to="/agents/?kind=skill">
                <BookOpen size={15} aria-hidden="true" />
                {t("Skills")} <span>{skills.count}</span>
              </Link>
            )
          )}
          <Link to="/resources/?collection=all&category=agents">
            {t("Clients")} <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link to={engineMcpDirectory}>
            {t("MCP tools")} <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link
            to={
              url.page("examples") +
              (specificClient && Object.hasOwn(agentLabels, client)
                ? `?client=${encodeURIComponent(client)}`
                : "")
            }
          >
            {t("Game examples")} <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </nav>
      </IndexHero>
      <div className="ix-wrap agent-workspace">
        <div className="agent-discovery">
          {!skillMode && (
            <div
              className="agent-purpose-options"
              role="group"
              aria-label={t("Filter by purpose")}
            >
              {Object.entries(purposeDetails).map(
                ([id, { label, icon: Icon }]) => (
                  <button
                    type="button"
                    key={id}
                    data-purpose={id}
                    className="agent-purpose-button"
                    aria-pressed={purpose === id}
                    aria-controls="agent-toolkit-results"
                    onClick={() => changePurpose(id as ToolkitPurpose)}
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span>{t(label)}</span>
                    <span className="agent-purpose-total">
                      {select(filtersForPurpose(id)).length}
                    </span>
                  </button>
                ),
              )}
            </div>
          )}
          {skillMode ? (
            <div
              className="agent-task-paths agent-skill-topics"
              role="group"
              aria-label={t("Filter skills by task")}
            >
              {topicOptions.map(({ id, label, count }) => {
                const selected = (topic?.id ?? "all") === id;
                return (
                  <button
                    type="button"
                    key={id}
                    data-topic={id}
                    aria-pressed={selected}
                    disabled={!count && !selected && id !== "all"}
                    onClick={() =>
                      changeQuery({ topic: id === "all" ? null : id })
                    }
                  >
                    <span>{t(label)}</span>{" "}
                    <span className="agent-topic-count">{count}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              className="agent-task-paths"
              role="group"
              aria-label={t("Browse by task")}
            >
              {taskPaths
                .filter((task) => purpose === "all" || task.purpose === purpose)
                .map((task) => {
                  const target = taskSelection(task);
                  const Icon = task.icon;
                  const selected =
                    purpose === task.purpose && kind === task.kind;
                  return (
                    <button
                      type="button"
                      key={task.kind}
                      data-kind={task.kind}
                      data-purpose={task.purpose}
                      aria-pressed={selected}
                      onClick={() =>
                        changeQuery({
                          purpose: target.purpose,
                          engine: target.engine,
                          kind: selected ? "all" : target.kind,
                        })
                      }
                    >
                      <Icon size={17} aria-hidden="true" />
                      <span>{t(task.label)}</span>
                    </button>
                  );
                })}
            </div>
          )}
          <div className="ix-bar agent-filters" data-purpose={purpose}>
            <label className="ix-search">
              <Search size={18} aria-hidden="true" />
              <CatalogSearchInput
                type="search"
                ref={searchInput}
                aria-label={t(
                  skillMode ? "Search skills" : "Search agent resources",
                )}
                placeholder={t(skillMode ? "Search skills" : "Search")}
                value={query}
                onSearch={(value) => change("q", value)}
              />
            </label>
            <details className="agent-advanced-filters">
              <summary>
                <SlidersHorizontal size={16} aria-hidden="true" />
                {t("Filters")}
                {activeFacets.length > 0 && (
                  <span className="agent-filter-total">
                    {activeFacets.length}
                  </span>
                )}
                <ChevronDown size={15} aria-hidden="true" />
              </summary>
              <div className="ix-bar-selects">
                {!playMode && (
                  <label className="ix-select">
                    <select
                      aria-label={t(facetLabels.client)}
                      value={client}
                      onChange={(event) => change("client", event.target.value)}
                    >
                      <option value="all">{t("All documented clients")}</option>
                      {facetOptions("client", clients).map((item) => (
                        <option key={item.id} value={item.id}>
                          {t(item.label)} · {item.count}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="ix-select">
                  <select
                    aria-label={t(facetLabels.engine)}
                    value={engine}
                    onChange={(event) => change("engine", event.target.value)}
                  >
                    <option value="all">{t("All games and engines")}</option>
                    {facetOptions("engine", options.engines).map((item) => (
                      <option key={item.id} value={item.id}>
                        {t(item.label)} · {item.count}
                      </option>
                    ))}
                  </select>
                </label>
                {skillMode ? (
                  <label className="ix-select">
                    <select
                      aria-label={t("Skill source")}
                      value={origin?.id ?? "all"}
                      onChange={(event) => change("origin", event.target.value)}
                    >
                      <option value="all">{t("All skill sources")}</option>
                      {skillOrigins.map(({ id, label, official }) => {
                        const count = originMatches.filter(
                          ({ data }) => data.official === official,
                        ).length;
                        return (
                          <option
                            key={id}
                            value={id}
                            disabled={!count && id !== origin?.id}
                          >
                            {t(label)} · {count}
                          </option>
                        );
                      })}
                    </select>
                  </label>
                ) : (
                  <label className="ix-select">
                    <select
                      aria-label={t(facetLabels.kind)}
                      value={kind}
                      onChange={(event) => change("kind", event.target.value)}
                    >
                      <option value="all">{t("All toolkit categories")}</option>
                      {facetOptions("kind", options.kinds).map((item) => (
                        <option key={item.id} value={item.id}>
                          {t(item.label)} · {item.count}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
              {!playMode && (
                <div className="agent-filter-context">
                  {specificClient && (
                    <label className="agent-general-toggle">
                      <input
                        type="checkbox"
                        checked={includeGeneral}
                        onChange={(event) =>
                          change(
                            "includeGeneral",
                            event.target.checked ? "1" : "",
                          )
                        }
                      />
                      {t("Include client-independent creation tools")}
                    </label>
                  )}
                  <p>
                    {t(
                      "Client tags follow the cited sources; they do not mean every integration has been tested.",
                    )}
                  </p>
                </div>
              )}
            </details>
          </div>
        </div>
        {activeFacets.length > 0 && (
          <div
            className="resource-active-filters"
            role="group"
            aria-label={t("Active filters")}
          >
            {activeFacets.map(({ key, label }) => (
              <button
                type="button"
                key={key}
                aria-label={t("Remove filter: {filter}", { filter: t(label) })}
                onClick={() => {
                  change(key, "all");
                  searchInput.current?.focus();
                }}
              >
                {t(label)}
                <X size={12} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
        <div className={active || skillMode ? "agent-results-meta" : "sr-only"}>
          <div aria-live="polite" aria-atomic="true">
            <strong>
              {flatResults && pagination.pages > 1
                ? t(
                    skillMode
                      ? "{start}–{end} of {count} skills"
                      : "{start}–{end} of {count} tools",
                    {
                      start: pagination.start,
                      end: pagination.end,
                      count: tools.length,
                    },
                  )
                : t("Showing {count} of {total} entries", {
                    count: tools.length,
                    total: skillMode && skills ? skills.count : allTools.length,
                  })}
            </strong>
            {generalCount > 0 && (
              <span className="agent-general-count">
                {t("{count} client-independent creation tools included", {
                  count: generalCount,
                })}
              </span>
            )}
          </div>
          {active && (
            <button type="button" className="agent-clear" onClick={clear}>
              {t("Clear filters")}
            </button>
          )}
        </div>
        {invalidFilters && (
          <p className="agent-filter-notice" role="status">
            {t("Unknown filters were ignored.")}
          </p>
        )}
        <div
          className="agent-purpose-results"
          id="agent-toolkit-results"
          ref={resultsRef}
          tabIndex={-1}
        >
          {flatResults && tools.length > 0 && (
            <section aria-labelledby="agent-search-results-title">
              <h2 id="agent-search-results-title" className="sr-only">
                {t(searching ? "Search results" : "Toolkit results")}
              </h2>
              <div className="agent-tool-list">
                {visibleTools.map((entry) => renderCard(entry, "h3"))}
              </div>
              <CollectionPagination
                pagination={pagination}
                onPageChange={turnPage}
              />
            </section>
          )}
          {purposeGroups.map((item) => (
            <section
              className="agent-purpose-section"
              data-purpose={item.id}
              id={`agent-purpose-${item.id}`}
              key={item.id}
              aria-labelledby={`agent-purpose-title-${item.id}`}
            >
              <header className="agent-purpose-heading">
                <h2 id={`agent-purpose-title-${item.id}`}>{t(item.label)}</h2>
                <span>
                  {t("{count} toolkit entries", { count: item.entries.length })}
                </span>
              </header>
              {item.groups.map((group) => {
                const moreId = `agent-more-${item.id}-${group.id}`;
                return (
                  <section
                    className="agent-kind-group"
                    key={group.id}
                    aria-labelledby={`agent-kind-${item.id}-${group.id}`}
                  >
                    <header className="agent-kind-heading">
                      <h3 id={`agent-kind-${item.id}-${group.id}`}>
                        {t(group.label)}
                      </h3>
                      <span>{group.entries.length}</span>
                    </header>
                    <div className="agent-tool-list">
                      {group.entries
                        .slice(0, groupPreviews)
                        .map((entry) => renderCard(entry, "h4"))}
                    </div>
                    {group.entries.length > groupPreviews && (
                      <details
                        className="agent-more-tools"
                        id={moreId}
                        open={
                          hydrated && location.hash === "#" + moreId
                            ? true
                            : undefined
                        }
                      >
                        <summary>
                          <span className="agent-more-open-label">
                            {t("Show {count} more", {
                              count: group.entries.length - groupPreviews,
                            })}
                          </span>
                          <span className="agent-more-close-label">
                            {t("Show fewer results")}
                          </span>
                          <ChevronDown size={16} aria-hidden="true" />
                        </summary>
                        <div className="agent-tool-list">
                          {group.entries
                            .slice(groupPreviews)
                            .map((entry) => renderCard(entry, "h4", moreId))}
                        </div>
                      </details>
                    )}
                  </section>
                );
              })}
            </section>
          ))}
          {!tools.length && (
            <IndexEmpty
              title="No entries match these filters."
              body="Clear filters or try another purpose, client, engine, category or keyword."
            >
              <button type="button" className="agent-clear" onClick={clear}>
                {t("Clear filters")}
              </button>
            </IndexEmpty>
          )}
        </div>
      </div>
    </main>
  );
}
