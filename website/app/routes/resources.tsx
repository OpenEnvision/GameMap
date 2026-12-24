import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  useHref,
  useLocation,
  useLoaderData,
  type LoaderFunctionArgs,
} from "react-router";
import {
  BookOpen,
  ArrowDownUp,
  Bookmark,
  ChevronDown,
  Columns2,
  Compass,
  Download,
  LayoutGrid,
  Route,
  Search,
  SlidersHorizontal,
  Tags,
  X,
} from "lucide-react";
import { Link, useNavigate, useSiteI18n, SourceLanguage } from "../lib/i18n";
import {
  initialResourcePageFor,
  type ResourceCatalogPayload,
} from "../lib/resource-catalog.server";
import { matchesSearch } from "../../content/matching";
import {
  compareDirectoryTitles,
  parseDirectorySearchQuery,
} from "../../content/directory-search";
import {
  compareResourceSearchResults,
  matchesResourceSearch,
} from "../../content/resource-search";
import {
  audioResourceUses,
  type AudioResourceUse,
} from "../../content/resource-requirements";
import { ResourceAttribution } from "../../src/components/ResourceIcon";
import { ResourceMark } from "../components/resource-mark";
import { engineMcpDirectory, engineMcpTargets } from "../lib/engine-mcp";
import { resourceTasks } from "../../content/resource-tasks";
import { ProductionPaths } from "../components/production-paths";
import {
  guideEngines,
  guideFormats,
  guideLibrary,
  type GuideEngine,
  type GuideFormat,
} from "../../content/guide-library";
import {
  catalogStages,
  catalogTracks,
  listedResourceCategories as categories,
  listedResourceCollections as resourceCollections,
  type Category,
  type Resource,
  type Stage,
} from "../../src/types";
import { categoryGlyphs, stageLabels, typeLabels } from "../lib/catalog";
import {
  useComparison,
  CompareButton,
  ComparisonPanel,
} from "../components/resource-compare";
import { ResourceDetail } from "../components/resource-detail";
import { resourceCatalogRoute, url } from "../../content/site";
import { useClientQuery } from "../lib/client-query";
import { CatalogSearchInput } from "../components/catalog-search-input";
import {
  CollectionPagination,
  IndexEmpty,
  IndexHero,
} from "../components/catalog-browser";
import { ResourceOverview } from "../components/resource-overview";
import { ResourceCardInfo } from "../components/resource-card-info";
import { resourceActions } from "../components/content";
import { collectionPage } from "../lib/collection-query";
import { useResourceBookmarks } from "../lib/resource-bookmarks";
import {
  agentInterfaces,
  directoryTypeLabels,
  matchesResourceFilters,
  resourceDirectoryFilters,
  resourceFilterKeys,
  resourceQuery,
  supportedFilter,
  type ResourceDirectoryFilters,
} from "../lib/resource-directory";
export { shouldRevalidateCollection as shouldRevalidate } from "../lib/collection-query";

const agentGroupLabels = {
  agent: "Agent clients",
  model: "Coding models",
  other: "Project tools & workflows",
};
const resourcePageSize = 24;

const catalogRequests = new Map<string, Promise<ResourceCatalogPayload>>();

function fetchResourceCatalog(href: string) {
  const cached = catalogRequests.get(href);
  if (cached) return cached;
  const request = fetch(href)
    .then(async (response) => {
      if (!response.ok) throw new Error("Resource index unavailable");
      const catalog = (await response.json()) as ResourceCatalogPayload;
      if (!Array.isArray(catalog.entries))
        throw new Error("Invalid resource index");
      return catalog;
    })
    .catch((error: unknown) => {
      catalogRequests.delete(href);
      throw error;
    });
  catalogRequests.set(href, request);
  return request;
}

export function loader({ request }: LoaderFunctionArgs) {
  return initialResourcePageFor(request, resourcePageSize);
}
export default function Resources() {
  const { t, href } = useSiteI18n(),
    initial = useLoaderData<typeof loader>();
  const dataUrl = useHref(href(resourceCatalogRoute.path));
  const [download, setDownload] = useState<{
    href: string;
    data: ResourceCatalogPayload;
  }>();
  const [catalogRequested, setCatalogRequested] = useState(false);
  const [catalogFailed, setCatalogFailed] = useState<string>();
  const [catalogRetry, setCatalogRetry] = useState(0);
  const fullCatalog = download?.href === dataUrl ? download.data : undefined;
  const entries = fullCatalog?.entries ?? initial.entries;
  const alphabet = fullCatalog?.alphabet ?? initial.alphabet;
  const demos = fullCatalog?.demos ?? [];
  const identities = fullCatalog?.identities ?? initial.identities;
  const resourceSearch = fullCatalog?.resourceSearch ?? {};
  const testingLinks = fullCatalog?.testingLinks ?? [];
  const entryById = useMemo(
    () => new Map(entries.map((entry) => [entry.id, entry])),
    [entries],
  );
  const directoryKeyById = useMemo(
    () => new Map(initial.directory.map((item) => [item.id, item.key])),
    [initial.directory],
  );
  const knownIds = useMemo(
    () => new Set(initial.directory.map((item) => item.id)),
    [initial.directory],
  );
  const resources: Resource[] = useMemo(
    () =>
      fullCatalog
        ? fullCatalog.entries.map((entry) => entry.data)
        : initial.directory.map((item) => {
            const loaded = entryById.get(item.id)?.data;
            return (
              loaded ?? {
                ...item,
                summary: "",
                detail: "",
                url: "",
                verified: "",
              }
            );
          }),
    [fullCatalog, initial.directory, entryById],
  );
  const comparison = useComparison(entryById, knownIds);
  const [rawParams, , hydrated] = useClientQuery(),
    location = useLocation(),
    navigate = useNavigate();
  const urlParams = resourceQuery(rawParams);
  const savedOnly = urlParams.get("saved") === "1";
  const hasActiveQuery = hydrated && urlParams.toString() !== "";
  const hasHashDialog = hydrated && location.hash.startsWith("#resource/");
  const needsFullCatalog =
    hasActiveQuery ||
    hasHashDialog ||
    catalogRequested ||
    comparison.selectedIds.some((id) => !entryById.has(id));
  const catalogReady = !needsFullCatalog || Boolean(fullCatalog);
  const catalogLoadFailed = !catalogReady && catalogFailed === dataUrl;
  useEffect(() => {
    if (!needsFullCatalog || fullCatalog) return;
    let mounted = true;
    void fetchResourceCatalog(dataUrl).then(
      (data) => {
        if (mounted) {
          setDownload({ href: dataUrl, data });
          setCatalogFailed(undefined);
        }
      },
      () => {
        if (mounted) setCatalogFailed(dataUrl);
      },
    );
    return () => {
      mounted = false;
    };
  }, [needsFullCatalog, fullCatalog, dataUrl, catalogRetry]);
  const warmCatalog = () => {
    if (!fullCatalog) setCatalogRequested(true);
  };
  const params = savedOnly
    ? new URLSearchParams(
        [...urlParams.entries()]
          .filter(([key]) => key.startsWith("saved-"))
          .map(([key, value]) => [key.slice(6), value]),
      )
    : urlParams;
  const { saved, ready, notice, toggleSave } = useResourceBookmarks();
  const searchInput = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const query = params.get("q") || "";
  const search = parseDirectorySearchQuery(query);
  const engineNames = [
    ...new Set(
      resources.flatMap((resource) => {
        const target = engineMcpTargets[resource.id];
        return resource.category === "engine-mcp" && target
          ? [target.name]
          : [];
      }),
    ),
  ].sort();
  const filters = resourceDirectoryFilters(params, engineNames, savedOnly);
  const {
    collection,
    category,
    audioUse,
    guideEngine,
    guideFormat,
    type,
    stage,
    track,
  } = filters;
  const guideMode = collection === "learning";
  const defaultSort = search.empty ? "category" : "relevance";
  const sort = supportedFilter(
    params.get("sort"),
    search.empty ? ["category", "name"] : ["category", "name", "relevance"],
    defaultSort,
  );
  const pageKey = savedOnly ? "savedPage" : "page";

  const matchedResources = search.empty
    ? resources
    : resources.filter((resource) =>
        matchesResourceSearch(resourceSearch[resource.id] || "", search),
      );
  const selectResources = (
    overrides: Partial<ResourceDirectoryFilters> = {},
  ) => {
    const selection = { ...filters, ...overrides };
    return matchedResources.filter((resource) =>
      matchesResourceFilters(resource, selection, saved),
    );
  };
  const compareNames = (a: Resource, b: Resource) =>
    alphabet[a.id] - alphabet[b.id];
  const filtered = selectResources().sort((a, b) => {
    if (sort === "relevance")
      return compareResourceSearchResults(search, a, b, resourceSearch);
    if (sort === "name") return compareNames(a, b);
    return (
      categories.findIndex(({ id }) => id === a.category) -
        categories.findIndex(({ id }) => id === b.category) ||
      compareNames(a, b)
    );
  });

  const applyFilters = (next: URLSearchParams, replace = true) =>
    navigate(
      {
        search: next.size ? `?${next}` : "",
        hash:
          window.location.hash === "#resource-results"
            ? ""
            : window.location.hash,
      },
      { replace, preventScrollReset: true, flushSync: true },
    );
  const removeSavedFilters = (next: URLSearchParams) => {
    next.delete("savedPage");
    for (const key of [...next.keys()])
      if (key.startsWith("saved-")) next.delete(key);
  };
  const update = (key: string, value: string) => {
    const next = resourceQuery(new URLSearchParams(window.location.search));
    if (key === "saved") {
      removeSavedFilters(next);
      if (value) next.set("saved", "1");
      else next.delete("saved");
      return applyFilters(next);
    }
    next.delete(pageKey);
    if (key === "collection") {
      if (value === collection && !savedOnly) return;
      for (const filter of resourceFilterKeys)
        if (filter !== "q") next.delete(filter);
      removeSavedFilters(next);
      next.delete("page");
      next.delete("saved");
      next.set("collection", value);
      return applyFilters(next);
    }
    if (!next.has("collection") && key !== "q" && !savedOnly)
      next.set("collection", collection);
    const filterKey = (name: string) => (savedOnly ? "saved-" + name : name);
    if (key === "track") next.delete(filterKey("dimension"));
    if (key === "category" && value !== category) {
      for (const filter of ["audioUse", "interface", "engine", "task"])
        next.delete(filterKey(filter));
    }
    if (key === "guideEngine") next.delete(filterKey("task"));
    if (key === "guideFormat" && guideMode) next.delete(filterKey("type"));
    if (!value || (value === "all" && key !== "q")) next.delete(filterKey(key));
    else next.set(filterKey(key), value);
    return applyFilters(next);
  };

  const tasks = resourceTasks[category as Category] || [];
  const facet =
    category === "agents"
      ? {
          key: "interface" as const,
          label: "Agent interface",
          all: "All interfaces",
          options: agentInterfaces.map((label) => ({ id: label, label })),
        }
      : category === "engine-mcp"
        ? {
            key: "engine" as const,
            label: "Supported tool",
            all: "All supported tools",
            options: engineNames.map((label) => ({ id: label, label })),
          }
        : tasks.length
          ? {
              key: "task" as const,
              label: "Task",
              all: "All uses",
              options: tasks,
            }
          : undefined;
  const facetValue = facet ? filters[facet.key] : "all";
  const facetLabel = facet?.options.find(({ id }) => id === facetValue)?.label;
  const facetOptions = (facet?.options || []).filter(
    ({ id }) =>
      id === facetValue ||
      (facet && selectResources({ [facet.key]: id }).length),
  );
  const savedCatalogCount = resources.filter(({ id }) => saved.has(id)).length;
  let activeId = "";
  try {
    if (hydrated && location.hash.startsWith("#resource/"))
      activeId = decodeURIComponent(location.hash.slice(10));
  } catch {
    /* Ignore malformed shared links. */
  }
  const active = fullCatalog
    ? fullCatalog.entries.find((entry) => entry.id === activeId)?.data
    : undefined;
  const openResource = (id: string) => {
    warmCatalog();
    return navigate(
      {
        pathname: location.pathname,
        search: location.search,
        hash: "#resource/" + encodeURIComponent(id),
      },
      { state: { resourceDialog: id }, preventScrollReset: true },
    );
  };
  const closeResource = () => {
    if (location.state?.resourceDialog === activeId) {
      void navigate(-1);
      return;
    }
    void navigate(
      { pathname: location.pathname, search: location.search, hash: "" },
      { replace: true, preventScrollReset: true },
    );
  };
  const resourceReturnTo =
    url.page("resources") + location.search + "#resource-results";

  const exportSaved = () => {
    const selected = resources.filter((resource) => saved.has(resource.id));
    const markdown =
      "# " +
      t("My GameMap collection") +
      "\n\n" +
      selected
        .map(
          (resource) =>
            `## [${resource.name}](${resource.url})\n\n${resource.summary}\n\n${resource.detail}\n`,
        )
        .join("\n");
    const address = URL.createObjectURL(
      new Blob([markdown], { type: "text/markdown;charset=utf-8" }),
    );
    const anchor = document.createElement("a");
    anchor.href = address;
    anchor.download = "gamemap-collection.md";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(address), 1000);
  };
  const counts = Object.fromEntries(
    categories.map(({ id }) => [
      id,
      selectResources(id === category ? {} : { category: id, task: "all" })
        .length,
    ]),
  );
  const allCategoriesCount = selectResources({
    category: "all",
    task: "all",
  }).length;
  const availableCategories = categories.filter(
    ({ id }) => counts[id] > 0 || category === id,
  );
  const collectionCounts = Object.fromEntries(
    resourceCollections.map(({ id }) => [
      id,
      matchedResources.filter((resource) => resource.collection === id).length,
    ]),
  );
  const tone = (id: string) =>
    ({ "--tone": `var(--tax-${id})` }) as CSSProperties;
  const selectedCategory = categories.find((item) => item.id === category);
  const agentCategory =
    selectedCategory?.id === "agents" ? selectedCategory : undefined;
  const catalogTotal = resources.filter(
    (resource) =>
      (collection === "all" || resource.collection === collection) &&
      (category === "all" || resource.category === category) &&
      (!savedOnly || saved.has(resource.id)),
  ).length;
  const groupByPurpose = Boolean(
    agentCategory && sort === "category" && type === "all",
  );
  const resultGroups = groupByPurpose
    ? Object.entries(agentGroupLabels).map(([id, label]) => ({
        id,
        label,
        items: filtered.filter(({ type }) =>
          id === "other" ? !Object.hasOwn(agentGroupLabels, type) : type === id,
        ),
      }))
    : [{ id: "all", label: "", items: filtered }];
  const GroupContainer = groupByPurpose ? "section" : "div";

  const guideEngineTotals = new Map<GuideEngine, number>();
  const guideFormatTotals = new Map<GuideFormat, number>();
  for (const engine of Object.keys(guideEngines) as GuideEngine[]) {
    if (guideMode)
      guideEngineTotals.set(
        engine,
        selectResources({ guideEngine: engine, task: "all" }).length,
      );
  }
  for (const format of Object.keys(guideFormats) as GuideFormat[]) {
    if (guideMode)
      guideFormatTotals.set(
        format,
        selectResources({ guideFormat: format }).length,
      );
  }
  const groupByGuide = guideMode && sort === "category";
  const guideGroups = groupByGuide
    ? Object.entries(guideEngines).map(([engine, label]) => ({
        engine,
        label,
        formats: Object.entries(guideFormats).map(([format, formatLabel]) => ({
          format,
          label: formatLabel,
          items: filtered.filter(({ id }) => {
            const guide = guideLibrary[id];
            return guide?.engine === engine && guide.format === format;
          }),
        })),
      }))
    : [];
  const orderedResults = groupByGuide
    ? guideGroups.flatMap(({ formats }) =>
        formats.flatMap(({ items }) => items),
      )
    : resultGroups.flatMap(({ items }) => items);
  const pagination = collectionPage(
    urlParams.get(pageKey),
    orderedResults.length,
    resourcePageSize,
  );
  const visibleIds = new Set(
    orderedResults
      .slice(pagination.start - 1, pagination.end)
      .map(({ id }) => id),
  );
  const currentPageItems = (items: Resource[]) =>
    items.filter(({ id }) => visibleIds.has(id));
  const groups = resultGroups
    .map((group) => ({ ...group, items: currentPageItems(group.items) }))
    .filter(({ items }) => items.length);
  const engineSections = guideGroups
    .map((group) => ({
      ...group,
      formats: group.formats
        .map((format) => ({
          ...format,
          total: format.items.length,
          items: currentPageItems(format.items),
        }))
        .filter(({ items }) => items.length),
    }))
    .filter(({ formats }) => formats.length);
  const turnPage = (page: number) => {
    const next = new URLSearchParams(window.location.search);
    if (page > 1) next.set(pageKey, String(page));
    else next.delete(pageKey);
    void applyFilters(next, false);
    resultsRef.current?.focus({ preventScroll: true });
    resultsRef.current?.scrollIntoView({ block: "start" });
  };

  const selectedCollection = resourceCollections.find(
    (item) => item.id === collection,
  );
  const audioCounts = new Map<AudioResourceUse, number>();
  if (category === "audio") {
    for (const use of Object.keys(audioResourceUses) as AudioResourceUse[])
      audioCounts.set(use, selectResources({ audioUse: use }).length);
  }
  const audioUseLabel =
    audioUse === "all" ? "" : audioResourceUses[audioUse as AudioResourceUse];
  const availableTypes = Object.entries(directoryTypeLabels).filter(
    ([id]) => type === id || selectResources({ type: id }).length,
  );
  const availableStages = catalogStages.filter(
    (id) => stage === id || selectResources({ stage: id }).length,
  );
  const availableTracks = catalogTracks.filter(
    (id) => track === id || selectResources({ track: id }).length,
  );
  const otherCollectionMatches =
    !search.empty && !savedOnly && collection !== "all"
      ? selectResources({ collection: "all" }).length - filtered.length
      : 0;
  const expandSearch = () => {
    const next = resourceQuery(new URLSearchParams(window.location.search));
    next.set("collection", "all");
    next.delete(pageKey);
    void applyFilters(next);
  };
  const testingMatches =
    !search.empty && query.trim().length > 1 && !savedOnly
      ? testingLinks
          .filter((item) => matchesSearch(item.search, search))
          .sort((a, b) => compareDirectoryTitles(search, a.title, b.title))
      : [];
  const activeFilters = [
    { key: "q", value: query, label: t("Search: {query}", { query }) },
    {
      key: "guideEngine",
      value: guideEngine,
      label: t(guideEngines[guideEngine as GuideEngine] || "All engines"),
    },
    {
      key: "guideFormat",
      value: guideFormat,
      label: t(guideFormats[guideFormat as GuideFormat] || "All guide types"),
    },
    {
      key: "category",
      value: category,
      label: t(selectedCategory?.label || "All resources"),
    },
    {
      key: "audioUse",
      value: audioUse,
      label: audioUseLabel ? t(audioUseLabel) : "",
    },
    ...(facet && facetLabel
      ? [{ key: facet.key, value: facetValue, label: t(facetLabel) }]
      : []),
    {
      key: "type",
      value: type,
      label: t(
        directoryTypeLabels[type as keyof typeof directoryTypeLabels] ||
          "All types",
      ),
    },
    {
      key: "stage",
      value: stage,
      label: t(stageLabels[stage as Stage] || "All stages"),
    },
    {
      key: "track",
      value: track,
      label: track.toUpperCase(),
    },
    {
      key: "sort",
      value: sort === defaultSort ? "" : sort,
      label: t(sort === "name" ? "Name: A–Z" : "Category, then name"),
    },
  ].filter(({ value }) => value && value !== "all");
  const clearFilters = () => {
    const next = resourceQuery(new URLSearchParams(window.location.search));
    if (savedOnly) {
      removeSavedFilters(next);
    } else {
      for (const key of resourceFilterKeys) next.delete(key);
      next.delete("page");
      next.delete("sort");
    }
    void applyFilters(next);
    searchInput.current?.focus();
  };
  const editorialCollection =
    selectedCollection?.id === "learning" ? selectedCollection : undefined;
  const focusedDirectory = selectedCategory || editorialCollection;
  const title = focusedDirectory?.label || "Game development resources";
  const lede =
    focusedDirectory?.description ||
    "Explore game engines, coding agents, art tools and asset libraries.";
  const renderGrid = (items: Resource[], CardTitle: "h2" | "h3" | "h4") => (
    <div className="resource-grid">
      {items.map((resource) => {
        const entry = entryById.get(resource.id);
        const identity = identities[resource.id as keyof typeof identities];
        if (!entry || !identity) return null;
        const isSaved = saved.has(resource.id),
          engine = engineMcpTargets[resource.id]?.name;
        const [primary] = resourceActions(resource);
        const interfaces = agentInterfaces.filter((item) =>
          resource.tags.includes(item),
        );
        const origin = ["Official", "Community"].find((item) =>
          resource.tags.includes(item),
        );
        const cardLabel = engine
          ? [t("Works with {tool}", { tool: engine }), origin && t(origin)]
              .filter(Boolean)
              .join(" · ")
          : resource.type === "agent" && interfaces.length
            ? interfaces.map((item) => t(item)).join(" · ")
            : resource.category === "agents"
              ? t(typeLabels[resource.type])
              : t(categories.find(({ id }) => id === resource.category)!.label);
        return (
          <article
            className="resource-tile"
            key={resource.id}
            data-content-ref={entry.key}
            style={tone(resource.category)}
          >
            <ResourceMark
              resource={resource}
              identity={identity}
              className="resource-card-mark"
            />
            <button
              className="quiet-icon bookmark-button"
              aria-label={t(isSaved ? "Unsave {title}" : "Save {title}", {
                title: resource.name,
              })}
              aria-pressed={isSaved}
              disabled={!ready}
              onClick={() => toggleSave(resource.id)}
            >
              <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
            </button>
            <span className="small-label">{cardLabel}</span>
            <SourceLanguage english={entry.descriptionLanguage === "en"} />
            <CardTitle>
              <Link to={url.resource(resource.id)} state={{ resourceReturnTo }}>
                {resource.name}
              </Link>
            </CardTitle>
            <ResourceAttribution identity={identity} />
            <p
              className="resource-description"
              lang={entry.descriptionLanguage === "en" ? "en" : undefined}
            >
              {resource.summary}
            </p>
            <ResourceCardInfo
              entry={entry}
              showCollection={collection === "all"}
              onTopic={(topic) => update("q", topic)}
            />
            <div className="resource-card-footer">
              <button
                aria-label={t("Quick view of {title}", {
                  title: resource.name,
                })}
                onClick={() => openResource(resource.id)}
              >
                {t("Quick view")}
              </button>
              <CompareButton comparison={comparison} resource={resource} />
              <a
                href={primary.href}
                target="_blank"
                rel="noreferrer"
                aria-label={t("{action} for {title}", {
                  action: t(primary.label),
                  title: resource.name,
                })}
              >
                {t(primary.label)}
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
  return (
    <main id="main-content" className="ix-page ix-resources">
      <title>
        {focusedDirectory
          ? `${t(title)} — GameMap`
          : t("Resource library — GameMap")}
      </title>
      <meta name="description" content={t(lede)} />
      <IndexHero
        chapter="resources"
        title={title}
        lede={lede}
        total={{
          count: catalogTotal,
          label: selectedCategory
            ? "resources in this category"
            : editorialCollection
              ? "reviewed entries"
              : selectedCollection?.label || "All resources",
        }}
      >
        <div className="heading-links">
          {!focusedDirectory && comparison.canPreview && (
            <button
              type="button"
              className="compare-engines"
              aria-haspopup="dialog"
              onClick={() => comparison.open(true)}
            >
              <Columns2 size={16} aria-hidden="true" />
              {t("Compare three game engines")}
            </button>
          )}
          {focusedDirectory &&
            (guideMode ? (
              <a href="#resource-categories">{t("Browse by engine")}</a>
            ) : (
              <a href="#resource-results">{t("View matching resources")}</a>
            ))}
          {guideMode && (
            <Link to={url.page("examples")}>{t("Game examples")}</Link>
          )}
          {(agentCategory || category === "engine-mcp") && (
            <>
              <Link
                to={
                  agentCategory
                    ? engineMcpDirectory
                    : "/resources/?collection=all&category=agents"
                }
              >
                {t(
                  agentCategory
                    ? "Engine & creation MCP servers"
                    : "Coding agents",
                )}
              </Link>
              {agentCategory && <Link to="/agents/">{t("Agent toolkit")}</Link>}
            </>
          )}
        </div>
      </IndexHero>
      <div className="ix-wrap">
        <div className="resource-search" onFocusCapture={warmCatalog}>
          <label className="ix-search">
            <Search size={18} aria-hidden="true" />
            <CatalogSearchInput
              id="resource-search"
              ref={searchInput}
              type="search"
              aria-label={t("Search resources")}
              aria-describedby="resource-search-scope"
              placeholder={t("Search tools, engines, topics…")}
              value={query}
              onSearch={(value) => update("q", value)}
            />
          </label>
          <p className="resource-scope-note" id="resource-search-scope">
            {savedOnly
              ? t("Search saved resources.")
              : params.has("collection")
                ? t("Search scope is {collection}.", {
                    collection: t(selectedCollection?.label || "All resources"),
                  })
                : t("Searches all collections by default.")}
          </p>
          <div className="resource-search-count" aria-live="polite">
            {!search.empty &&
              (filtered.length ? (
                <a href="#resource-results">
                  {t(
                    filtered.length === 1
                      ? "View 1 matching resource"
                      : "View {count} matching resources",
                    { count: filtered.length },
                  )}
                </a>
              ) : (
                t("No resources match these filters.")
              ))}
          </div>
          {otherCollectionMatches > 0 && (
            <button
              type="button"
              className="resource-expand-search"
              onClick={expandSearch}
            >
              {t(
                otherCollectionMatches === 1
                  ? "Search all collections to see {count} more match"
                  : "Search all collections to see {count} more matches",
                { count: otherCollectionMatches },
              )}
            </button>
          )}
        </div>
        <section
          className="resource-collection-section"
          aria-label={t("Browse the library")}
        >
          <div className="resource-collection-heading">
            <h2>{t("Browse by collection")}</h2>
          </div>
          <div
            className="resource-collections"
            role="group"
            aria-label={t("Library collection")}
          >
            <button
              aria-pressed={collection === "all" && !savedOnly}
              onClick={() => update("collection", "all")}
            >
              <span className="resource-collection-title">
                {t("All resources")} <strong>{matchedResources.length}</strong>
              </span>
            </button>
            {resourceCollections.map((item) => (
              <button
                key={item.id}
                aria-pressed={collection === item.id}
                onClick={() => update("collection", item.id)}
              >
                <span className="resource-collection-title">
                  {t(item.label)} <strong>{collectionCounts[item.id]}</strong>
                </span>
              </button>
            ))}
          </div>
        </section>
        {guideMode ? (
          <section
            className="ix-cats guide-navigation"
            id="resource-categories"
            aria-labelledby="guide-navigation-title"
            tabIndex={-1}
          >
            <h2 id="guide-navigation-title">{t("Browse by engine")}</h2>
            <div className="guide-engine-filters">
              <div
                className="category-filters"
                role="group"
                aria-label={t("Engine shortcuts")}
              >
                <button
                  aria-pressed={guideEngine === "all"}
                  onClick={() => update("guideEngine", "all")}
                >
                  {t("All engines")}
                  <span>
                    {
                      selectResources({ guideEngine: "all", task: "all" })
                        .length
                    }
                  </span>
                </button>
                {(["unity", "unreal", "godot"] as const).map((engine) => (
                  <button
                    key={engine}
                    aria-pressed={guideEngine === engine}
                    disabled={
                      !guideEngineTotals.get(engine) && guideEngine !== engine
                    }
                    onClick={() => update("guideEngine", engine)}
                  >
                    {guideEngines[engine]}
                    <span>{guideEngineTotals.get(engine) ?? 0}</span>
                  </button>
                ))}
              </div>
              <label className="ix-select">
                <span className="sr-only">{t("Guide engine")}</span>
                <select
                  value={guideEngine}
                  onChange={(event) =>
                    update("guideEngine", event.target.value)
                  }
                >
                  <option value="all">{t("All engines")}</option>
                  {Object.entries(guideEngines).map(([id, label]) => {
                    const count = guideEngineTotals.get(id as GuideEngine) ?? 0;
                    return count || guideEngine === id ? (
                      <option value={id} key={id}>
                        {t(label)} ({count})
                      </option>
                    ) : null;
                  })}
                </select>
              </label>
            </div>
            <div
              className="category-filters guide-format-filters"
              role="group"
              aria-label={t("Guide type")}
            >
              <button
                aria-pressed={guideFormat === "all"}
                onClick={() => update("guideFormat", "all")}
              >
                {t("All guide types")}
                <span>{selectResources({ guideFormat: "all" }).length}</span>
              </button>
              {Object.entries(guideFormats).map(([id, label]) => {
                const count = guideFormatTotals.get(id as GuideFormat) ?? 0;
                return (
                  <button
                    key={id}
                    aria-pressed={guideFormat === id}
                    disabled={!count && guideFormat !== id}
                    onClick={() => update("guideFormat", id)}
                  >
                    {t(label)}
                    <span>{count}</span>
                  </button>
                );
              })}
            </div>
          </section>
        ) : (
          <div className="ix-cats" id="resource-categories" tabIndex={-1}>
            <div
              className="category-filters"
              role="group"
              aria-label={t("Resource category")}
            >
              <button
                aria-pressed={category === "all"}
                onClick={() => update("category", "all")}
              >
                <LayoutGrid size={15} aria-hidden="true" />
                {t("All tasks")}
                <span>{allCategoriesCount}</span>
              </button>
              {availableCategories.map((item) => {
                const Glyph = categoryGlyphs[item.id];
                return (
                  <button
                    key={item.id}
                    aria-pressed={category === item.id}
                    onClick={() => update("category", item.id)}
                    style={tone(item.id)}
                  >
                    <Glyph size={15} aria-hidden="true" />
                    {t(item.label)}
                    <span>{counts[item.id]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {!guideMode && !savedOnly && (
          <ProductionPaths
            category={category}
            task={filters.task}
            counts={tasks.map(({ id }) => selectResources({ task: id }).length)}
            onSelect={(id) => update("task", id)}
            compare={() => comparison.open("platforms")}
          />
        )}
        {category === "audio" && (
          <div
            className="category-filters resource-audio-uses"
            role="group"
            aria-label={t("Audio use")}
            style={tone("audio")}
          >
            <button
              aria-pressed={audioUse === "all"}
              onClick={() => update("audioUse", "all")}
            >
              {t("All audio")}
              <span>{selectResources({ audioUse: "all" }).length}</span>
            </button>
            {Object.entries(audioResourceUses).map(([id, label]) => {
              const count = audioCounts.get(id as AudioResourceUse) ?? 0;
              return (
                <button
                  key={id}
                  aria-pressed={audioUse === id}
                  disabled={count === 0 && audioUse !== id}
                  onClick={() => update("audioUse", id)}
                >
                  {t(label)}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>
        )}
        <div className="ix-bar">
          <details className="resource-advanced-filters">
            <summary>
              <SlidersHorizontal size={16} aria-hidden="true" />
              {t("Filters and sort")}
              <ChevronDown size={15} aria-hidden="true" />
            </summary>
            <div className="ix-bar-selects">
              {facet && (
                <label className="ix-select ix-select-icon">
                  <Compass size={14} aria-hidden="true" />
                  <span className="sr-only">{t(facet.label)}</span>
                  <select
                    value={facetValue}
                    onChange={(event) => update(facet.key, event.target.value)}
                  >
                    <option value="all">{t(facet.all)}</option>
                    {facetOptions.map(({ id, label }) => (
                      <option key={id} value={id}>
                        {t(label)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {guideMode ? (
                <label className="ix-select ix-select-icon">
                  <BookOpen size={14} aria-hidden="true" />
                  <span className="sr-only">{t("Guide topic")}</span>
                  <select
                    value={category}
                    onChange={(event) => update("category", event.target.value)}
                  >
                    <option value="all">{t("All topics")}</option>
                    {availableCategories.map(({ id, label }) => (
                      <option key={id} value={id}>
                        {t(label)}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <label className="ix-select ix-select-icon">
                  <Tags size={14} aria-hidden="true" />
                  <span className="sr-only">{t("Resource type")}</span>
                  <select
                    value={type}
                    onChange={(event) => update("type", event.target.value)}
                  >
                    <option value="all">{t("All types")}</option>
                    {availableTypes.map(([id, label]) => (
                      <option key={id} value={id}>
                        {t(label)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label className="ix-select ix-select-icon">
                <Route size={14} aria-hidden="true" />
                <span className="sr-only">{t("Development stage")}</span>
                <select
                  value={stage}
                  onChange={(event) => update("stage", event.target.value)}
                >
                  <option value="all">{t("All stages")}</option>
                  {availableStages.map((id) => (
                    <option key={id} value={id}>
                      {t(stageLabels[id])}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ix-select ix-select-icon">
                <Compass size={14} aria-hidden="true" />
                <span className="sr-only">{t("Development track")}</span>
                <select
                  value={track}
                  onChange={(event) => update("track", event.target.value)}
                >
                  <option value="all">{t("All tracks")}</option>
                  {availableTracks.map((id) => (
                    <option key={id} value={id}>
                      {id.toUpperCase()}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ix-select ix-select-sort">
                <ArrowDownUp size={14} aria-hidden="true" />
                <span className="sr-only">{t("Sort resources")}</span>
                <select
                  value={sort}
                  onChange={(event) => update("sort", event.target.value)}
                >
                  {!search.empty && (
                    <option value="relevance">{t("Best match")}</option>
                  )}
                  <option value="category">{t("Category, then name")}</option>
                  <option value="name">{t("Name: A–Z")}</option>
                </select>
              </label>
            </div>
          </details>
          <div className="ix-bar-actions">
            <button
              className="ix-saved"
              aria-pressed={savedOnly}
              onClick={() => update("saved", savedOnly ? "" : "1")}
            >
              <Bookmark
                size={16}
                fill={savedOnly ? "currentColor" : "none"}
                aria-hidden="true"
              />
              {t("Saved")}
              <span>{savedCatalogCount}</span>
            </button>
            {savedOnly && savedCatalogCount > 0 && (
              <button
                className="ix-icon-button"
                onClick={exportSaved}
                aria-label={t("Export saved collection as Markdown")}
              >
                <Download size={17} />
              </button>
            )}
          </div>
        </div>
        {activeFilters.length > 0 && (
          <div
            className="resource-active-filters"
            role="group"
            aria-label={t("Active filters")}
          >
            {activeFilters.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => {
                  void update(key, "");
                  searchInput.current?.focus();
                }}
                aria-label={t("Remove filter: {filter}", { filter: label })}
              >
                {label}
                <X size={12} aria-hidden="true" />
              </button>
            ))}
            <button className="resource-clear-filters" onClick={clearFilters}>
              {t("Clear filters")}
            </button>
          </div>
        )}
        {notice && (
          <p className="inline-notice" role="status">
            {t(notice)}
          </p>
        )}
        <noscript>
          <p>
            <a href="#complete-resource-directory">
              {t("Browse the complete directory")}
            </a>
          </p>
        </noscript>
        <div
          className="ix-meta"
          id="resource-results"
          ref={resultsRef}
          tabIndex={-1}
        >
          <span aria-live={query.trim() ? undefined : "polite"}>
            <strong>
              {pagination.pages > 1
                ? t("{start}–{end} of {count} records", {
                    start: pagination.start,
                    end: pagination.end,
                    count: filtered.length,
                  })
                : t(
                    filtered.length === 1
                      ? "{count} resource"
                      : "{count} resources",
                    {
                      count: filtered.length,
                    },
                  )}
            </strong>
            {savedOnly ? t(" in your collection") : ""}
          </span>
          <span className="ix-meta-rule" aria-hidden="true" />
          <span>
            {[
              savedOnly
                ? t("Saved")
                : t(selectedCollection?.label || "All resources"),
              guideEngine === "all"
                ? ""
                : t(guideEngines[guideEngine as GuideEngine]),
              guideFormat === "all"
                ? ""
                : t(guideFormats[guideFormat as GuideFormat]),
              category === "all"
                ? ""
                : t(categories.find((item) => item.id === category)!.label),
              audioUseLabel ? t(audioUseLabel) : "",
              facetLabel ? t(facetLabel) : "",
              type === "all"
                ? ""
                : t(
                    directoryTypeLabels[
                      type as keyof typeof directoryTypeLabels
                    ],
                  ),
              stage === "all" ? "" : t(stageLabels[stage as Stage]),
              track === "all" ? "" : track.toUpperCase(),
            ]
              .filter(Boolean)
              .join(" · ") || t("All resources")}
          </span>
        </div>
        {!catalogReady ? (
          <p className="inline-notice" role="status">
            {catalogLoadFailed ? (
              <>
                {t("Resource index unavailable")}{" "}
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => {
                    setCatalogFailed(undefined);
                    setCatalogRetry((value) => value + 1);
                  }}
                >
                  {t("Try again")}
                </button>
              </>
            ) : (
              t("Loading resources…")
            )}
          </p>
        ) : filtered.length ? (
          groupByGuide ? (
            engineSections.map(({ engine, label, formats }) => (
              <section
                className="guide-engine-section"
                key={engine}
                aria-labelledby={`guide-engine-${engine}`}
              >
                <h2 id={`guide-engine-${engine}`}>{t(label)}</h2>
                {formats.map(({ format, label: formatLabel, total, items }) => (
                  <section
                    className="guide-format-section"
                    key={format}
                    aria-labelledby={`guide-section-${engine}-${format}`}
                  >
                    <h3 id={`guide-section-${engine}-${format}`}>
                      {t(formatLabel)} <span>{total}</span>
                    </h3>
                    {renderGrid(items, "h4")}
                  </section>
                ))}
              </section>
            ))
          ) : (
            groups.map(({ id, label, items }) => (
              <GroupContainer
                key={id}
                className={label ? "resource-purpose-group" : undefined}
                aria-labelledby={label ? `resource-purpose-${id}` : undefined}
              >
                {label && <h2 id={`resource-purpose-${id}`}>{t(label)}</h2>}
                {renderGrid(items, groupByPurpose ? "h3" : "h2")}
              </GroupContainer>
            ))
          )
        ) : (
          <IndexEmpty
            title={
              savedOnly && !savedCatalogCount
                ? "Your collection has room to grow."
                : "No matching resources"
            }
            body={
              savedOnly && !savedCatalogCount
                ? "Save a few useful tools with the bookmark button, then find them here."
                : "Try another search or loosen the filters a little."
            }
          >
            {activeFilters.length > 0 && (
              <button
                className="button button-secondary"
                onClick={clearFilters}
              >
                {t("Clear filters")}
              </button>
            )}
          </IndexEmpty>
        )}
        <CollectionPagination pagination={pagination} onPageChange={turnPage} />
        {testingMatches.length > 0 && (
          <section
            className="resource-related-results"
            aria-labelledby="resource-related-heading"
          >
            <h2 id="resource-related-heading">{t("Testing library")}</h2>
            <ul>
              {testingMatches.slice(0, 4).map((item) => (
                <li key={item.url}>
                  <Link to={item.url}>{item.title}</Link>
                </li>
              ))}
            </ul>
            {testingMatches.length > 4 && (
              <Link
                to={`${url.page("testing")}?${new URLSearchParams({ q: query })}`}
              >
                {t("See all testing results")}
              </Link>
            )}
          </section>
        )}
        <ResourceOverview
          resources={filtered}
          total={catalogTotal}
          filters={{
            category,
            type: guideMode ? guideFormat : type,
            stage,
            track,
          }}
          onFilter={(key, value) =>
            update(guideMode && key === "type" ? "guideFormat" : key, value)
          }
        />
        <details
          className="resource-directory"
          id="complete-resource-directory"
        >
          <summary>
            {t("Browse the complete directory")}
            <span>{resources.length}</span>
          </summary>
          <div className="resource-directory-groups">
            {resourceCollections.map((item) => (
              <section key={item.id}>
                <h2>{t(item.label)}</h2>
                <ul>
                  {resources
                    .filter((resource) => resource.collection === item.id)
                    .sort(compareNames)
                    .map((resource) => (
                      <li
                        key={resource.id}
                        data-content-ref={directoryKeyById.get(resource.id)!}
                      >
                        <Link
                          to={url.resource(resource.id)}
                          state={{ resourceReturnTo }}
                        >
                          {resource.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </section>
            ))}
          </div>
        </details>
      </div>
      <ComparisonPanel comparison={comparison} identities={identities} />
      {active && (
        <ResourceDetail
          key={active.id}
          entry={entryById.get(active.id)!}
          identity={identities[active.id as keyof typeof identities]}
          demos={demos.filter((demo) => demo.data.resourceId === active.id)}
          saved={saved.has(active.id)}
          onSave={() => toggleSave(active.id)}
          onClose={closeResource}
        />
      )}
    </main>
  );
}
