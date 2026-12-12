import { useEffect, useMemo, useRef, useState } from "react";
import {
  useHref,
  useLoaderData,
  useSearchParams,
  type LoaderFunctionArgs,
} from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  ChevronDown,
  CodeXml,
  Download,
  FileSearch,
  GitCommitHorizontal,
  List,
  Pin,
  PinOff,
  Scale,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { publicAsset } from "../../src/publicAsset";
import { researchCatalogRoute, url } from "../../content/site";
import { researchVersionLabels } from "../../content/research-evidence";
import {
  researchIsScaffold,
  researchLicense,
  researchReadiness,
  researchTopicFor,
  researchTopics,
} from "../../content/research-browser";
import {
  CollectionPagination,
  IndexEmpty,
  IndexHero,
} from "../components/catalog-browser";
import { useHydrated } from "../lib/client-query";
import { CatalogSearchInput } from "../components/catalog-search-input";
import { updateCollectionQuery } from "../lib/collection-query";
import { Link, SourceLanguage, useSiteI18n } from "../lib/i18n";
import {
  researchFilterKeys,
  researchPage,
  researchQuery,
  type ResearchCardEntry,
  type ResearchCatalog,
} from "../lib/research-catalog";
import { researchCatalogFor } from "../lib/research-catalog.server";
export { shouldRevalidateCollection as shouldRevalidate } from "../lib/collection-query";

const description =
  "Game projects, engines, tools and references, with source evidence and review limits.";
const catalogRequests = new Map<string, Promise<ResearchCatalog>>();

function fetchResearchCatalog(href: string) {
  const existing = catalogRequests.get(href);
  if (existing) return existing;
  const request = fetch(href)
    .then(async (response) => {
      if (!response.ok) throw new Error("Repository index unavailable");
      const catalog = (await response.json()) as ResearchCatalog;
      if (!Array.isArray(catalog.entries) || !catalog.search)
        throw new Error("Invalid repository index");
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
  const catalog = researchCatalogFor(request);
  const query = researchQuery(new URL(request.url).searchParams);
  // Keep every repository reachable without JS while loading only one page
  // of cards. Sorting here keeps the index stable across browser locales.
  const titles = catalog.entries
    .map(({ key, title, url }) => ({ key, title, url }))
    .sort((a, b) => a.title.localeCompare(b.title, "en", { numeric: true }));
  return { ...researchPage(catalog, query), titles };
}

function ResearchCard({
  entry,
  query,
}: {
  entry: ResearchCardEntry;
  query: string;
}) {
  const { t } = useSiteI18n();
  const stage = researchReadiness(entry);
  const license = researchLicense(entry);
  const topic = researchTopics.find(({ id }) => id === researchTopicFor(entry));
  const repository = entry.data.canonical_repo || entry.data.requested_repo;
  const separator = entry.title.indexOf("/");
  const ReviewIcon =
    stage.id === "static"
      ? CodeXml
      : stage.id === "documentation"
        ? BookOpenText
        : FileSearch;
  const VersionIcon =
    entry.version === "commit"
      ? GitCommitHorizontal
      : entry.version === "file"
        ? FileSearch
        : PinOff;
  return (
    <article className="research-card" data-content-ref={entry.key}>
      <div className="research-card-top">
        <span>{t(topic?.label || "Repository research record")}</span>
        <SourceLanguage english={entry.descriptionLanguage === "en"} />
      </div>
      <h2>
        <Link
          to={entry.url}
          state={{ researchSearch: query ? `?${query}` : "" }}
        >
          <bdi>
            {separator > 0 && (
              <span>{entry.title.slice(0, separator + 1)}</span>
            )}
            {entry.title.slice(separator > 0 ? separator + 1 : 0)}
          </bdi>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </h2>
      <p
        className="research-card-summary"
        lang={entry.descriptionLanguage === "en" ? "en" : undefined}
      >
        {entry.description}
      </p>
      <div className="research-card-flags">
        <span data-license={license.id}>
          <Scale size={14} aria-hidden="true" />
          {t("Code license · {license}", { license: t(license.label) })}
        </span>
        <span data-review={stage.id}>
          <ReviewIcon size={14} aria-hidden="true" />
          {t(stage.label)}
        </span>
        {researchIsScaffold(entry) && <span>{t("Early scaffold")}</span>}
      </div>
      <footer className="research-card-footer">
        <p className="research-card-review">
          <time dateTime={entry.data.checked_at} title={t("Source checked")}>
            {entry.data.checked_at}
          </time>
          <span data-version={entry.version}>
            <VersionIcon size={14} aria-hidden="true" />
            {t(researchVersionLabels[entry.version])}
          </span>
        </p>
        <a
          href={`https://github.com/${repository.split("/").map(encodeURIComponent).join("/")}`}
          target="_blank"
          rel="noreferrer"
          aria-label={t("{action} for {title}", {
            action: "GitHub",
            title: entry.title,
          })}
        >
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}

export default function RepositoryResearch() {
  const initial = useLoaderData<typeof loader>();
  const { t, href } = useSiteI18n();
  const dataUrl = useHref(href(researchCatalogRoute.path));
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();
  const searchInput = useRef<HTMLInputElement>(null);
  const resultSummary = useRef<HTMLParagraphElement>(null);
  const [download, setDownload] = useState<{
    href: string;
    data: ResearchCatalog;
  }>();
  const [failure, setFailure] = useState<string>();
  const [retry, setRetry] = useState(0);
  const catalog = download?.href === dataUrl ? download.data : undefined;
  const current = hydrated ? researchQuery(params).toString() : initial.query;
  const needsCatalog = current !== initial.query;

  useEffect(() => {
    if (!needsCatalog || catalog) return;
    let mounted = true;
    void fetchResearchCatalog(dataUrl).then(
      (data) => {
        if (mounted) setDownload({ href: dataUrl, data });
      },
      () => {
        if (mounted) setFailure(dataUrl);
      },
    );
    return () => {
      mounted = false;
    };
  }, [needsCatalog, catalog, dataUrl, retry]);

  const ready = !needsCatalog || Boolean(catalog);
  const loadFailed = !ready && failure === dataUrl;
  const view = useMemo(
    () =>
      needsCatalog && catalog
        ? researchPage(catalog, new URLSearchParams(current))
        : initial,
    [needsCatalog, catalog, current, initial],
  );
  const { count, total, entries, facets, filters, pagination, invalid } = view;
  const query = new URLSearchParams(current);
  const topic = ready ? filters.topic : query.get("topic") || "all";
  const groups = {
    topic: facets.topics,
    status: facets.statuses,
    stage: facets.stages,
    snapshot: facets.snapshots,
    license: facets.licenses,
    sort: facets.sorts,
  };
  const categories = [
    { id: "all", label: "All topics", count: facets.totals.topic },
    ...facets.topics,
  ];
  const search = query.get("q") || "";
  const active = researchFilterKeys.flatMap((key) => {
    const selected = filters[key];
    if (selected === "all" || (key === "sort" && selected === "ledger"))
      return [];
    const label = groups[key].find(({ id }) => id === selected)?.label;
    return [
      {
        key,
        label: label || (selected === "scaffold" ? "Early scaffold" : selected),
      },
    ];
  });
  const hasFilters = Boolean(search || active.length || invalid.length);

  function update(key: string, value: string) {
    setParams(
      (previous) => {
        const next = updateCollectionQuery(researchQuery(previous), {
          [key]: value,
        });
        for (const invalidKey of invalid)
          if (invalidKey !== key) next.delete(invalidKey);
        if (next.get("sort") === "ledger") next.delete("sort");
        return next;
      },
      {
        replace: key !== "page" && key !== "topic",
        preventScrollReset: true,
        flushSync: true,
      },
    );
  }

  function clear() {
    searchInput.current?.focus();
    setParams(new URLSearchParams(), {
      replace: true,
      preventScrollReset: true,
      flushSync: true,
    });
  }

  function turnPage(page: number) {
    update("page", String(page));
    resultSummary.current?.focus({ preventScroll: true });
    resultSummary.current?.scrollIntoView({ block: "start" });
  }

  useEffect(() => {
    if (!hydrated || !ready) return;
    const page = params.get("page");
    if (!page || page === String(pagination.page)) return;
    const next = updateCollectionQuery(params, {
      page: String(pagination.page),
    });
    setParams(next, { replace: true, preventScrollReset: true });
  }, [hydrated, ready, params, pagination.page, setParams]);

  const paging = (label: "Collection pages" | "More collection pages") =>
    hydrated &&
    ready && (
      <CollectionPagination
        pagination={pagination}
        onPageChange={turnPage}
        label={label}
      />
    );

  return (
    <main id="main-content" className="ix-page ix-research">
      <title>{`${t("Repository research")} — GameMap`}</title>
      <meta name="description" content={t(description)} />
      <IndexHero
        chapter="research"
        title="Repository research"
        lede="Explore game repositories, their code licenses and source evidence."
      >
        <div className="research-landing-links">
          <Link to={`${url.page("examples")}#game-examples`}>
            {t("Game examples")} <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            href={publicAsset("repository-research.json")}
            download
            aria-label={t("Download full audit (JSON)")}
          >
            <Download size={15} aria-hidden="true" /> {t("Full audit (JSON)")}
          </a>
        </div>
      </IndexHero>
      <div className="ix-wrap research-workspace">
        <nav className="research-topics" aria-label={t("Research topics")}>
          <p>{t("Research topics")}</p>
          <ul>
            {categories.map(({ id, label, count }) => (
              <li key={id}>
                <Link
                  to={{
                    pathname: url.page("research"),
                    search: updateCollectionQuery(query, {
                      topic: id,
                    }).toString(),
                  }}
                  aria-current={topic === id ? "true" : undefined}
                  data-research-topic={id}
                  preventScrollReset
                  viewTransition={false}
                >
                  <span>{t(label)}</span>
                  <span>{ready ? count : ""}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="research-directory">
          <label className="research-topic-picker">
            <span className="sr-only">{t("Research topics")}</span>
            <List size={17} aria-hidden="true" />
            <select
              disabled={!hydrated}
              value={topic}
              onChange={(event) => update("topic", event.target.value)}
            >
              {categories.map(({ id, label, count }) => (
                <option key={id} value={id}>
                  {t(label)}
                  {ready && ` (${count})`}
                </option>
              ))}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </label>
          <div className="research-toolbar" role="search">
            <label className="ix-search">
              <Search size={18} aria-hidden="true" />
              <CatalogSearchInput
                type="search"
                ref={searchInput}
                disabled={!hydrated}
                aria-label={t("Search repository research")}
                placeholder={t("Repository, URL, or license")}
                value={search}
                onSearch={(value) => update("q", value)}
              />
            </label>
            <div
              className="research-shortcuts"
              role="group"
              aria-label={t("Review filters")}
            >
              {(
                [
                  ["stage", "static", CodeXml],
                  ["snapshot", "pinned", Pin],
                ] as const
              ).map(([key, id, Icon]) => {
                const option = groups[key].find((item) => item.id === id);
                const selected = (ready ? filters[key] : query.get(key)) === id;
                return (
                  option && (
                    <button
                      type="button"
                      key={key}
                      disabled={!hydrated}
                      aria-pressed={selected}
                      onClick={() => update(key, selected ? "all" : id)}
                    >
                      <Icon size={15} aria-hidden="true" />
                      {t(option.label)}
                      {ready && <span>{option.count}</span>}
                    </button>
                  )
                );
              })}
            </div>
          </div>
          <details className="research-refinements">
            <summary>
              <SlidersHorizontal size={16} aria-hidden="true" />
              {t("Filters and sorting")}
              <ChevronDown size={15} aria-hidden="true" />
            </summary>
            <div className="research-filter-fields">
              {(
                [
                  ["license", "License", "All licenses", facets.licenses],
                  ["stage", "Review depth", "All review depths", facets.stages],
                  [
                    "snapshot",
                    "Evidence snapshot",
                    "All snapshot states",
                    facets.snapshots,
                  ],
                  [
                    "status",
                    "Research disposition",
                    "All dispositions",
                    facets.statuses,
                  ],
                  ["sort", "Sort collection", null, facets.sorts],
                ] as const
              ).map(([key, label, all, values]) => (
                <label key={key}>
                  <span>{t(label)}</span>
                  <select
                    disabled={!hydrated}
                    value={filters[key] === "scaffold" ? "all" : filters[key]}
                    onChange={(event) => update(key, event.target.value)}
                  >
                    {all && <option value="all">{t(all)}</option>}
                    {values.map((option) => (
                      <option key={option.id} value={option.id}>
                        {t(option.label)}
                        {ready && "count" in option && ` · ${option.count}`}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
              <p className="research-review-note">
                {t(
                  "Inspection covers selected source files. It does not confirm that a project runs.",
                )}{" "}
                {t(
                  "Pinned evidence identifies a specific commit or file snapshot.",
                )}{" "}
                {t("Check the repository for asset and data licenses.")}
              </p>
            </div>
          </details>
          <noscript>
            <p className="research-review-note">
              {t(
                "Enable JavaScript for search, filters and more pages. The full audit is available as JSON.",
              )}
            </p>
          </noscript>
          {ready && invalid.length > 0 && (
            <p className="research-review-note" role="status">
              {t("Unknown filters were ignored.")}
            </p>
          )}
          {ready && hasFilters && (
            <div
              className="catalog-active-filters research-active-filters"
              aria-label={t("Active filters")}
            >
              {active
                .filter(({ key }) => key !== "topic")
                .map(({ key, label }) => (
                  <button
                    type="button"
                    key={key}
                    aria-label={t("Remove filter: {filter}", {
                      filter: t(label),
                    })}
                    onClick={() => {
                      searchInput.current?.focus();
                      update(key, key === "sort" ? "ledger" : "all");
                    }}
                  >
                    {t(label)}
                    <X size={13} aria-hidden="true" />
                  </button>
                ))}
              <button type="button" className="catalog-clear" onClick={clear}>
                {t("Clear filters")}
              </button>
            </div>
          )}
          <section
            className="research-results"
            aria-label={t("Repository research results")}
            aria-busy={!ready && !loadFailed}
          >
            <div className="catalog-results-bar">
              <p
                ref={resultSummary}
                id="collection-results"
                tabIndex={-1}
                aria-live="polite"
              >
                {ready
                  ? count
                    ? t("{start}–{end} of {count}", {
                        start: pagination.start,
                        end: pagination.end,
                        count,
                      })
                    : t("{count} of {total} records", { count, total })
                  : t(
                      loadFailed
                        ? "Repository index unavailable"
                        : "Loading repository index…",
                    )}
              </p>
              {paging("Collection pages")}
            </div>
            {ready && entries.length > 0 && (
              <div className="research-grid">
                {entries.map((entry) => (
                  <ResearchCard key={entry.key} entry={entry} query={current} />
                ))}
              </div>
            )}
            {ready && !count && (
              <IndexEmpty
                className="catalog-empty"
                title="No matching research records."
                body="Try another repository, category or filter."
              >
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={clear}
                >
                  {t("Clear filters")}
                </button>
              </IndexEmpty>
            )}
            {loadFailed && (
              <IndexEmpty
                className="catalog-empty"
                title="Repository index unavailable"
                body="Try again or clear the filters to see the first page."
              >
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => {
                    setFailure(undefined);
                    setRetry((value) => value + 1);
                  }}
                >
                  {t("Try again")}
                </button>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={clear}
                >
                  {t("Clear filters")}
                </button>
              </IndexEmpty>
            )}
            {hydrated && ready && pagination.pages > 1 && (
              <div className="catalog-bottom-pagination">
                {paging("More collection pages")}
              </div>
            )}
          </section>
          <details className="research-title-index">
            <summary>
              <List size={17} aria-hidden="true" />
              {t("Repository index A–Z")}
              <span>{initial.titles.length}</span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <ul>
              {initial.titles.map(({ key, title, url }) => (
                <li key={key} data-content-key={key}>
                  <Link
                    to={url}
                    discover="none"
                    state={{ researchSearch: current ? `?${current}` : "" }}
                  >
                    <bdi>{title}</bdi>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          <p className="research-review-note">
            {t(
              "Source review describes the available evidence; these projects have not been executed in this review. Check each record for implementation, license and access limits.",
            )}
          </p>
        </div>
      </div>
    </main>
  );
}
