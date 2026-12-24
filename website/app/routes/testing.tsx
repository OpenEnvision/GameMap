import {
  useLoaderData,
  useLocation,
  type LoaderFunctionArgs,
} from "react-router";
import { Box, Boxes, Globe, Layers3, Search } from "lucide-react";
import { LayoutGrid, testingKindGlyphs } from "../lib/catalog";
import { useClientQuery } from "../lib/client-query";
import { CatalogSearchInput } from "../components/catalog-search-input";
import { content, contentFor } from "../../content/registry.server";
import {
  testingBrowserOptions,
  normalizeTestingFilters,
  selectTestingEntries,
  selectTestingStarters,
} from "../../content/testing-browser";
import { testingSearchText } from "../../content/testing-browser.server";
import {
  findTestingTools,
  testingToolGroups,
} from "../../content/testing-execution-tools";
import { CatalogIcon } from "../components/catalog-icon";
import { TestingResourceCard } from "../components/testing-resource-card";
import { TestingStarterCard } from "../components/testing-starter-card";
import { Link, useNavigate, useSiteI18n } from "../lib/i18n";
import { IndexEmpty, IndexHero } from "../components/catalog-browser";
import type { CSSProperties } from "react";
export { shouldRevalidateCollection as shouldRevalidate } from "../lib/collection-query";

const engineIcons = {
  Godot: Box,
  Unity: Layers3,
  "Unreal Engine": Boxes,
  Web: Globe,
};

export function loader({ request }: LoaderFunctionArgs) {
  const localized = contentFor(request);
  const entries = localized.all("testing").map((entry) => {
    const blocks: typeof entry.blocks = [];
    for (const block of entry.blocks) {
      if (block.section === "metadata") continue;
      if (block.type === "links") {
        if (
          block.items.some((item) => item.note && item.noteLanguage === "en")
        ) {
          blocks.push({
            ...block,
            items: [{ label: "", url: "", note: "x", noteLanguage: "en" }],
          });
        }
        continue;
      }
      if ("language" in block && block.language === "en") {
        if (block.type === "text") {
          blocks.push({
            ...block,
            value: block.value.length > 60 ? "x".repeat(61) : "",
          });
        } else if (block.type === "list") {
          blocks.push({
            ...block,
            items: block.items.some((item) => item.length > 60)
              ? ["x".repeat(61)]
              : [],
          });
        }
      }
    }
    return { ...entry, blocks };
  });
  const packs = localized
    .all("testing-pack")
    .map((entry) => ({ ...entry, blocks: entry.blocks.slice(0, 0) }));
  return {
    entries,
    packs,
    options: testingBrowserOptions(content.all("testing")),
    searchText: testingSearchText(),
  };
}

export default function Testing() {
  const { t } = useSiteI18n();
  const { entries, packs, options, searchText } =
    useLoaderData<typeof loader>();
  const [params] = useClientQuery();
  const location = useLocation();
  const navigate = useNavigate();
  const filters = normalizeTestingFilters(params, options);
  const query = params.get("q") || "";
  const { kind, use, terms, dimension } = filters;
  const filtered = selectTestingEntries(entries, filters, searchText);
  const starters = selectTestingStarters(packs, filtered, filters);
  const matchingTools = findTestingTools(query);
  const invalid = (["kind", "use", "terms", "dimension"] as const).filter(
    (key) => params.has(key) && params.get(key) !== filters[key],
  );
  const active = Boolean(
    query ||
    kind !== "all" ||
    use !== "all" ||
    terms !== "all" ||
    dimension !== "all" ||
    invalid.length,
  );
  const applyFilters = (next: URLSearchParams) =>
    navigate(
      { search: next.size ? `?${next}` : "", hash: window.location.hash },
      { replace: true, preventScrollReset: true, flushSync: true },
    );
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(window.location.search);
    for (const key of invalid) next.delete(key);
    if (!value || (key !== "q" && value === "all")) next.delete(key);
    else next.set(key, value);
    return applyFilters(next);
  };
  const clear = () => {
    const next = new URLSearchParams(window.location.search);
    for (const key of ["q", "kind", "use", "terms", "dimension"])
      next.delete(key);
    return applyFilters(next);
  };
  const kindScope = selectTestingEntries(
    entries,
    { ...filters, kind: "all" },
    searchText,
  );
  const kindTones: Record<string, string> = {
    project: "var(--tax-2d)",
    environment: "var(--tax-3d)",
    asset: "var(--tax-production)",
    motion: "var(--tax-world)",
    fixture: "var(--tax-agents)",
  };
  const tone = (id: string) =>
    ({ "--tone": kindTones[id] || "var(--accent)" }) as CSSProperties;

  return (
    <main id="main-content" className="ix-page ix-testing">
      <title>{t("Testing library — GameMap")}</title>
      <meta
        name="description"
        content={t(
          "Projects, environments and assets for repeatable tests, with setup steps and case-specific checks.",
        )}
      />
      <IndexHero
        chapter="testing"
        title="Testing library"
        lede="Projects, environments and assets for repeatable tests, with setup steps and case-specific checks."
        total={{ count: entries.length, label: "testing resources" }}
      >
        <div className="heading-links">
          <a href="#testing-materials">{t("Search testing resources")}</a>
        </div>
      </IndexHero>
      <div className="ix-wrap">
        <section className="testing-task-paths" aria-labelledby="testing-tasks">
          <h2 id="testing-tasks">{t("Choose a test task")}</h2>
          <div className="testing-task-grid">
            <article>
              <h3>{t("Test an existing project")}</h3>
              <p>
                {t(
                  "Open the official project or documentation for your test runner, CI workflow or profiler.",
                )}
              </p>
              <dl className="testing-engine-tools">
                {testingToolGroups.map(({ engine, tools }) => (
                  <div key={engine}>
                    <dt className="inline-icon-label">
                      <CatalogIcon icon={engineIcons[engine]} size="small" />
                      {engine}
                    </dt>
                    <dd>
                      {tools.map((tool) => (
                        <a key={tool.url} href={tool.url}>
                          {tool.title}
                        </a>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
            <article>
              <h3>{t("Test a change or asset pipeline")}</h3>
              <p>
                {t(
                  "Choose a small project or licensed asset, then record a baseline and compare the change.",
                )}
              </p>
              <ul>
                <li>
                  <Link to="/testing/?use=coding&kind=project#pack-change-a-game">
                    {t("Game change task")}
                  </Link>
                </li>
                <li>
                  <Link to="/testing/?use=pipeline#pack-asset-through-pipeline">
                    {t("Asset and animation task")}
                  </Link>
                </li>
              </ul>
            </article>
            <article>
              <h3>{t("Evaluate an agent playing a game")}</h3>
              <p>
                {t(
                  "Set the task, observation and action interface, seed, and budget. Log each episode’s outcome.",
                )}
              </p>
              <ul>
                <li>
                  <Link to="/testing/?use=playing&kind=environment#pack-give-an-agent-a-goal">
                    {t("Agent gameplay task")}
                  </Link>
                </li>
                <li>
                  <Link to="/agents/">{t("Agent toolkit")}</Link>
                </li>
              </ul>
            </article>
          </div>
        </section>
        <div
          className="ix-bar testing-filters"
          id="testing-materials"
          tabIndex={-1}
        >
          <label className="ix-search">
            <Search size={18} aria-hidden="true" />
            <CatalogSearchInput
              type="search"
              aria-label={t("Search testing resources")}
              placeholder={t("Find a game, environment, or asset library…")}
              value={query}
              onSearch={(value) => update("q", value)}
            />
          </label>
          <div className="ix-bar-selects">
            <label className="ix-select">
              <select
                aria-label={t("Testing use")}
                value={use}
                onChange={(event) => update("use", event.target.value)}
              >
                <option value="all">{t("All testing goals")}</option>
                {options.uses.map(({ id, label, count }) => (
                  <option key={id} value={id}>
                    {t(label)} · {count}
                  </option>
                ))}
              </select>
            </label>
            <label className="ix-select">
              <select
                aria-label={t("License terms")}
                value={terms}
                onChange={(event) => update("terms", event.target.value)}
              >
                <option value="all">{t("All license terms")}</option>
                {options.terms.map(({ id, label, count }) => (
                  <option key={id} value={id}>
                    {t(label)} · {count}
                  </option>
                ))}
              </select>
            </label>
            <label className="ix-select">
              <select
                aria-label={t("Test dimension")}
                value={dimension}
                onChange={(event) => update("dimension", event.target.value)}
              >
                <option value="all">{t("All dimensions")}</option>
                {options.dimensions.map(({ id, label, count }) => (
                  <option key={id} value={id}>
                    {t(label)} · {count}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {matchingTools.length > 0 && (
          <aside className="testing-tool-search">
            <p>{t("Matching testing tools")}</p>
            <ul>
              {matchingTools.map((tool) => (
                <li key={tool.url}>
                  <a href={tool.url}>{tool.title}</a>
                </li>
              ))}
            </ul>
          </aside>
        )}
        <div className="ix-cats">
          <div
            className="category-filters"
            role="group"
            aria-label={t("Testing resource kind")}
          >
            <button
              type="button"
              aria-pressed={kind === "all"}
              onClick={() => update("kind", "all")}
            >
              <LayoutGrid size={15} aria-hidden="true" />
              {t("All resources")}
              <span>{kindScope.length}</span>
            </button>
            {options.kinds.map(({ id, label }) => {
              const Glyph =
                testingKindGlyphs[id as keyof typeof testingKindGlyphs];
              const count = kindScope.filter(
                (entry) => entry.data.kind === id,
              ).length;
              return (
                <button
                  type="button"
                  key={id}
                  aria-pressed={kind === id}
                  onClick={() => update("kind", id)}
                  style={tone(id)}
                  data-kind={id}
                >
                  <Glyph size={15} aria-hidden="true" />
                  {t(label)}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="ix-meta testing-results-meta">
          <span aria-live="polite" aria-atomic="true">
            <strong>
              {t("Showing {count} of {total} entries", {
                count: filtered.length,
                total: entries.length,
              })}
            </strong>
          </span>
          {active && (
            <button type="button" className="testing-clear" onClick={clear}>
              {t("Clear filters")}
            </button>
          )}
        </div>
        <p className="testing-scope-note">
          {t("Source-reviewed baselines; record your own runtime results.")}
        </p>
        {invalid.length > 0 && (
          <p className="testing-scope-note" role="status">
            {t("Unknown filters were ignored.")}
          </p>
        )}
        {starters.length > 0 && (
          <details
            className="testing-starter-panel"
            open={location.hash.startsWith("#pack-") || undefined}
          >
            <summary>
              {t("Suggested starter tasks ({count})", {
                count: starters.length,
              })}
            </summary>
            <div className="testing-starter-grid">
              {starters.map(({ entry, resources, total }) => (
                <TestingStarterCard
                  key={entry.key}
                  entry={entry}
                  resources={resources}
                  total={total}
                  onUse={() => update("use", entry.data.use)}
                />
              ))}
            </div>
          </details>
        )}
        {filtered.length ? (
          <div className="testing-grid">
            {filtered.map((entry) => (
              <TestingResourceCard
                key={entry.key}
                entry={entry}
                style={tone(entry.data.kind)}
              />
            ))}
          </div>
        ) : !matchingTools.length ? (
          <IndexEmpty
            title="No resources match these filters."
            body="Clear filters or try another goal, resource type, dimension or keyword."
          >
            <button type="button" className="testing-clear" onClick={clear}>
              {t("Clear filters")}
            </button>
          </IndexEmpty>
        ) : null}
      </div>
    </main>
  );
}
