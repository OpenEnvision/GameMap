import { useEffect, useMemo, useRef, useState } from "react";
import {
  useHref,
  useLoaderData,
  useSearchParams,
  type LoaderFunctionArgs,
} from "react-router";
import {
  ArrowDownWideNarrow,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  List,
  Search,
  X,
} from "lucide-react";
import { paperCatalogRoute, url } from "../../content/site";
import {
  CollectionPagination,
  IndexEmpty,
  IndexHero,
} from "../components/catalog-browser";
import { PaperRecord } from "../components/paper-record";
import { useHydrated } from "../lib/client-query";
import { CatalogSearchInput } from "../components/catalog-search-input";
import { updateCollectionQuery } from "../lib/collection-query";
import { Link, useSiteI18n } from "../lib/i18n";
import {
  paperPage,
  paperQuery,
  type PaperCatalog,
  type PaperFilterKey,
} from "../lib/paper-catalog";
import { paperCatalogFor } from "../lib/paper-catalog.server";
export { shouldRevalidateCollection as shouldRevalidate } from "../lib/collection-query";

const catalogRequests = new Map<string, Promise<PaperCatalog>>();

function fetchCatalog(href: string) {
  const cached = catalogRequests.get(href);
  if (cached) return cached;
  const request = fetch(href)
    .then(async (response) => {
      if (!response.ok) throw new Error("Paper index unavailable");
      const catalog = (await response.json()) as PaperCatalog;
      if (!Array.isArray(catalog.entries))
        throw new Error("Invalid paper index");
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
  return paperPage(
    paperCatalogFor(request),
    paperQuery(new URL(request.url).searchParams),
  );
}

export default function Papers() {
  const initial = useLoaderData<typeof loader>();
  const { t, href } = useSiteI18n();
  const dataUrl = useHref(href(paperCatalogRoute.path));
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();
  const searchInput = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLParagraphElement>(null);
  const [download, setDownload] = useState<{
    href: string;
    data: PaperCatalog;
  }>();
  const [failed, setFailed] = useState<string>();
  const [retry, setRetry] = useState(0);
  const catalog = download?.href === dataUrl ? download.data : undefined;
  const current = hydrated ? paperQuery(params).toString() : initial.query;
  const needsCatalog = current !== initial.query;

  useEffect(() => {
    if (!needsCatalog || catalog) return;
    let mounted = true;
    void fetchCatalog(dataUrl).then(
      (data) => {
        if (mounted) setDownload({ href: dataUrl, data });
      },
      () => {
        if (mounted) setFailed(dataUrl);
      },
    );
    return () => {
      mounted = false;
    };
  }, [needsCatalog, catalog, dataUrl, retry]);

  const ready = !needsCatalog || Boolean(catalog);
  const loadFailed = !ready && failed === dataUrl;
  const view = useMemo(
    () =>
      needsCatalog && catalog
        ? paperPage(catalog, new URLSearchParams(current))
        : initial,
    [needsCatalog, catalog, current, initial],
  );
  const { entries, filters, facets, pagination, count, total } = view;
  const query = new URLSearchParams(current);
  const search = query.get("q") || "";
  const code = ready ? filters.code : (query.get("code") ?? "all");
  const area = ready ? filters.area : (query.get("area") ?? "all");
  const year = ready ? filters.year : (query.get("year") ?? "all");
  const sort = ready
    ? filters.sort
    : (query.get("sort") ?? (search ? "relevance" : "recent"));
  const hasFilters = Boolean(
    search ||
    code !== "all" ||
    area !== "all" ||
    year !== "all" ||
    query.has("sort"),
  );
  const categories = [
    {
      id: "all",
      label: "All papers",
      count: facets.areas.reduce((sum, category) => sum + category.count, 0),
      number: "",
    },
    ...facets.areas.map((category, index) => ({
      ...category,
      number: String(index + 1).padStart(2, "0"),
    })),
  ];

  function update(key: PaperFilterKey, value: string) {
    setParams(
      (previous) => {
        const next = updateCollectionQuery(paperQuery(previous), {
          [key]: value,
        });
        if (!next.get("q")?.trim() && next.get("sort") === "relevance")
          next.delete("sort");
        return next;
      },
      {
        replace: key !== "page" && key !== "area",
        preventScrollReset: true,
        flushSync: true,
      },
    );
  }

  function clear() {
    setParams(
      (previous) =>
        updateCollectionQuery(paperQuery(previous), {
          q: "",
          area: "all",
          code: "all",
          year: "all",
          sort: "all",
        }),
      { replace: true, preventScrollReset: true, flushSync: true },
    );
    searchInput.current?.focus();
  }

  function turnPage(page: number) {
    update("page", String(page));
    summary.current?.focus({ preventScroll: true });
    summary.current?.scrollIntoView({ block: "start" });
  }

  useEffect(() => {
    if (!hydrated || !ready) return;
    const page = params.get("page");
    if (!page || page === String(pagination.page)) return;
    const next = updateCollectionQuery(params, {
      page: String(pagination.page),
    });
    setParams(next, { replace: true, preventScrollReset: true });
  }, [hydrated, ready, pagination.page, params, setParams]);

  const paging = (label: "Collection pages" | "More collection pages") => (
    <CollectionPagination
      pagination={pagination}
      onPageChange={turnPage}
      label={label}
    />
  );

  return (
    <main
      id="main-content"
      className="ix-page collection-page paper-collection"
    >
      <title>{`${t("Papers")} — GameMap`}</title>
      <meta
        name="description"
        content={t(
          "Browse game AI papers by research area and code availability.",
        )}
      />
      <IndexHero
        chapter="papers"
        title="Papers"
        lede="Browse game AI papers by research area and code availability."
      >
        <Link
          className="paper-index-link"
          data-paper-title-index=""
          to={url.page("paperIndex")}
        >
          {t("Title index")} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </IndexHero>

      <div className="ix-wrap paper-workspace">
        <nav className="paper-categories" aria-label={t("Research areas")}>
          <p>{t("Research areas")}</p>
          <ul>
            {categories.map(({ id, label, count, number }) => (
              <li key={id}>
                <Link
                  className="paper-category-link"
                  aria-current={id === area ? "true" : undefined}
                  preventScrollReset
                  viewTransition={false}
                  to={{
                    pathname: url.page("papers"),
                    search: updateCollectionQuery(query, {
                      area: id,
                    }).toString(),
                  }}
                >
                  <span className="paper-category-number" aria-hidden="true">
                    {number || <List size={16} />}
                  </span>
                  <span>{t(label)}</span>
                  <span className="paper-category-count">
                    {ready ? count : ""}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="paper-directory">
          <label className="paper-category-picker">
            <span className="sr-only">{t("Research area")}</span>
            <List size={18} aria-hidden="true" />
            <select
              value={area}
              onChange={(event) => update("area", event.target.value)}
            >
              {categories.map(({ id, label, count, number }) => (
                <option key={id} value={id}>
                  {number && `${number} · `}
                  {t(label)}
                  {ready && ` (${count})`}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>

          <div className="paper-discovery" role="search">
            <label className="ix-search">
              <Search size={18} aria-hidden="true" />
              <CatalogSearchInput
                type="search"
                ref={searchInput}
                aria-label={t("Search papers")}
                placeholder={t("Title, author, topic, DOI")}
                value={search}
                onSearch={(value) => update("q", value)}
              />
            </label>
            {ready && hasFilters && (
              <button
                className="paper-clear"
                type="button"
                onClick={clear}
                aria-label={t("Clear filters")}
                title={t("Clear filters")}
              >
                <X size={17} aria-hidden="true" />
              </button>
            )}
            <div
              className="paper-code-filters"
              role="group"
              aria-label={t("Code availability")}
            >
              {facets.codes.map(({ id, label, count }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={id === code}
                  onClick={() => update("code", code === id ? "all" : id)}
                >
                  {t(label)}
                  {ready && <span>{count}</span>}
                </button>
              ))}
            </div>
          </div>

          <noscript>
            <p className="catalog-sidebar-note">
              {t("For browsing without JavaScript, use the paper title index.")}
            </p>
          </noscript>

          {code === "not-released" && (
            <p className="paper-code-note">
              {t(
                "Closed source shows papers whose implementation code is marked unreleased.",
              )}
            </p>
          )}

          <div className="paper-results" aria-busy={!ready && !loadFailed}>
            <div className="catalog-results-bar">
              <p
                id="collection-results"
                ref={summary}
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
                  : loadFailed
                    ? t("Paper index unavailable")
                    : t("Loading paper index…")}
              </p>
              <div className="paper-order">
                <label>
                  <CalendarDays size={15} aria-hidden="true" />
                  <select
                    aria-label={t("Record or venue year")}
                    value={year}
                    onChange={(event) => update("year", event.target.value)}
                  >
                    <option value="all">{t("All years")}</option>
                    {facets.years.map(({ id, label, count }) => (
                      <option key={id} value={id}>
                        {label}
                        {ready && ` · ${count}`}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} aria-hidden="true" />
                </label>
                <label>
                  <ArrowDownWideNarrow size={15} aria-hidden="true" />
                  <select
                    aria-label={t("Sort collection")}
                    value={sort}
                    onChange={(event) => update("sort", event.target.value)}
                  >
                    <option value="recent">{t("Newest year first")}</option>
                    <option value="oldest">{t("Oldest year first")}</option>
                    <option value="title">{t("Title A–Z")}</option>
                    <option value="relevance" disabled={!search.trim()}>
                      {t("Most relevant")}
                    </option>
                  </select>
                  <ChevronDown size={14} aria-hidden="true" />
                </label>
              </div>
              {ready && paging("Collection pages")}
            </div>
            {ready && entries.length > 0 && (
              <div className="paper-list">
                <div className="paper-list-head" aria-hidden="true">
                  <span>{t("Title and authors")}</span>
                  <span className="paper-list-year">{t("Year")}</span>
                  <span className="paper-record-links">
                    {t("Source and code")}
                  </span>
                </div>
                {entries.map((entry) => (
                  <PaperRecord key={entry.key} entry={entry} />
                ))}
              </div>
            )}
            {ready && !count && (
              <IndexEmpty
                className="catalog-empty"
                title="No matching records."
                body="Try a different search, research area, or code filter."
              >
                {hasFilters && (
                  <button
                    type="button"
                    className="button button-secondary"
                    onClick={clear}
                  >
                    {t("Clear filters")}
                  </button>
                )}
              </IndexEmpty>
            )}
            {loadFailed && (
              <IndexEmpty
                className="catalog-empty"
                title="Paper index unavailable"
                body="Try again or browse papers by title."
              >
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => {
                    setFailed(undefined);
                    setRetry((value) => value + 1);
                  }}
                >
                  {t("Try again")}
                </button>
                <Link
                  className="button button-secondary"
                  to={url.page("paperIndex")}
                >
                  {t("Paper title index")}
                </Link>
              </IndexEmpty>
            )}
            {ready && pagination.pages > 1 && (
              <div className="catalog-bottom-pagination">
                {paging("More collection pages")}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
