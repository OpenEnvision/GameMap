import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  useHighlightQuery,
  type SearchResultItem,
  type SearchResultRecord,
} from "fumadocs-core/search/client";
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogListItem,
  SearchDialogOverlay,
  type SearchItemType,
  type SharedProps,
} from "fumadocs-ui/components/dialog/search";
import { ArrowUpRight, X } from "lucide-react";
import type { AtlasSearchResult } from "../lib/content-search";
import { useSiteI18n } from "../lib/i18n";
import { searchScopes, type SearchScope } from "../lib/search-scopes";
import { useAtlasSearchState } from "../lib/search-state";

const previewLimit = 6;
const suggestedQueries = [
  "Three.js prototype",
  "Graybox playtest",
  "Asset handoff",
];

type ResultRow = SearchResultRecord & AtlasSearchResult;
type ExternalSearchAction = Extract<SearchItemType, { type: "action" }> & {
  result: ResultRow;
};

function isResultRow(
  item: SearchItemType | SearchResultItem,
): item is ResultRow {
  return item.type === "page" && "label" in item;
}

function isExternalSearchAction(
  item: SearchItemType,
): item is ExternalSearchAction {
  return item.type === "action" && "result" in item;
}

// The list registers keyboard navigation on window. Preserve activation of
// focused buttons while leaving result navigation available from the input.
function keepButtonKeys(event: KeyboardEvent<HTMLElement>) {
  if (["Enter", "ArrowUp", "ArrowDown"].includes(event.key))
    event.stopPropagation();
}

function ResultContents({
  result,
  query,
  onExternalSelect,
}: {
  result: ResultRow;
  query: string;
  onExternalSelect?: () => void;
}) {
  const { t } = useSiteI18n();
  const highlight = useHighlightQuery(query);
  return (
    <>
      <div className="atlas-search-result-meta">
        <span>{result.label}</span>
        {result.textMatch && <span>{t("Page text match")}</span>}
      </div>
      <div ref={highlight}>
        <div className="atlas-search-result-title">
          {onExternalSelect ? (
            <a
              href={result.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              onClick={(event) => {
                event.stopPropagation();
                onExternalSelect();
              }}
            >
              {result.content}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            result.content
          )}
        </div>
        {result.description && (
          <div className="atlas-search-result-description">
            {result.description}
          </div>
        )}
      </div>
    </>
  );
}

export default function AtlasSearch(props: SharedProps) {
  const search = useAtlasSearchState();
  const { t } = useSiteI18n();
  const [expanded, setExpanded] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const openedAt = useRef("");
  const input = useRef<HTMLInputElement>(null);
  const query = search.search.trim();
  const pending = search.isLoading && !search.data && query !== "";
  const results = useMemo(
    () => search.data?.items.filter(isResultRow),
    [search.data],
  );
  const primaryCount = results?.filter((result) => !result.textMatch).length;
  const previewCount = Math.min(previewLimit, primaryCount || previewLimit);
  const moreCount = Math.max(0, (results?.length ?? 0) - previewCount);
  // Fumadocs actions open external links from keyboard selection without
  // sharing a window opener. The title retains native link behavior on click.
  const items = useMemo(
    () =>
      results?.slice(0, expanded ? undefined : previewCount).map((result) => {
        if (!/^https?:\/\//i.test(result.url)) return result;
        return {
          id: result.id,
          type: "action",
          result,
          node: null,
          onSelect: () =>
            window.open(result.url, "_blank", "noopener,noreferrer"),
        } satisfies ExternalSearchAction;
      }),
    [expanded, previewCount, results],
  );
  const focusInput = () => input.current?.focus();
  const changeQuery = (value: string) => {
    setExpanded(false);
    search.onSearchChange(value);
  };
  const changeScope = (scope: SearchScope) => {
    setExpanded(false);
    search.onScopeChange(scope);
    focusInput();
  };
  const changeTextSearch = () => {
    setExpanded(false);
    search.onIncludeTextChange(!search.includeText);
    focusInput();
  };
  const textSearchButton = (
    <button type="button" onClick={changeTextSearch}>
      {t(
        search.includeText
          ? "Search titles and summaries"
          : "Search page text too",
      )}
    </button>
  );
  return (
    <SearchDialog
      {...props}
      search={search.search}
      onSearchChange={changeQuery}
      isLoading={pending}
      data={search.data}
    >
      <SearchDialogOverlay className="atlas-search-overlay" />
      <SearchDialogContent
        className="atlas-search-content"
        onOpenAutoFocus={() => {
          const element = document.activeElement;
          returnFocus.current = element instanceof HTMLElement ? element : null;
          openedAt.current = window.location.href;
          setExpanded(false);
        }}
        onCloseAutoFocus={(event) => {
          const element = returnFocus.current;
          // A dismissed programmatic dialog has no Radix Trigger to restore.
          // After navigating, let the new route manage focus.
          if (
            window.location.href === openedAt.current &&
            element?.isConnected
          ) {
            event.preventDefault();
            element.focus({ preventScroll: true });
          }
          returnFocus.current = null;
        }}
      >
        <SearchDialogHeader
          className="atlas-search-header"
          onKeyDown={(event) => {
            if (event.target instanceof HTMLButtonElement)
              keepButtonKeys(event);
          }}
        >
          <SearchDialogIcon />
          <SearchDialogInput
            ref={input}
            type="search"
            aria-label={t("Search GameMap")}
            placeholder={t(
              search.scope === "docs"
                ? "Search guides and notes…"
                : "Search GameMap…",
            )}
          />
          {search.search !== "" && (
            <button
              type="button"
              className="atlas-search-clear"
              aria-label={t("Clear search")}
              onClick={() => {
                changeQuery("");
                focusInput();
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
          <SearchDialogClose aria-label={t("Close search")}>
            {t("Close")}
          </SearchDialogClose>
        </SearchDialogHeader>
        <div
          className="atlas-search-scopes"
          role="group"
          aria-label={t("Search scope")}
          onKeyDown={keepButtonKeys}
        >
          {searchScopes.map(([scope, label]) => (
            <button
              key={scope}
              type="button"
              aria-pressed={search.scope === scope}
              onClick={() => changeScope(scope)}
            >
              {t(label)}
            </button>
          ))}
        </div>
        {query === "" && (
          <div className="atlas-search-suggestions" onKeyDown={keepButtonKeys}>
            <p>{t("Try a search")}</p>
            {suggestedQueries.map((suggestion) => (
              <button
                type="button"
                key={suggestion}
                onClick={() => {
                  if (search.scope !== "all" && search.scope !== "docs")
                    changeScope("all");
                  changeQuery(t(suggestion));
                  focusInput();
                }}
              >
                {t(suggestion)}
              </button>
            ))}
          </div>
        )}
        {Boolean(items?.length) && (
          <p className="atlas-search-context" role="status">
            {t(
              expanded ? "Matches for “{query}”" : "Top matches for “{query}”",
              { query },
            )}
          </p>
        )}
        <SearchDialogList
          className="atlas-search-results"
          items={items?.length ? items : null}
          Item={({ item, ...itemProps }) => {
            const external = isExternalSearchAction(item);
            const result = external ? item.result : item;
            if (!isResultRow(result))
              return <SearchDialogListItem item={item} {...itemProps} />;
            return (
              <SearchDialogListItem
                item={result}
                {...itemProps}
                className="atlas-search-result"
              >
                <ResultContents
                  result={result}
                  query={query}
                  onExternalSelect={
                    external ? () => props.onOpenChange(false) : undefined
                  }
                />
              </SearchDialogListItem>
            );
          }}
        />
        {Boolean(items?.length) && (
          <div className="atlas-search-actions" onKeyDown={keepButtonKeys}>
            {moreCount > 0 && (
              <button
                type="button"
                aria-controls="fd-search-list"
                aria-expanded={expanded}
                onClick={() => {
                  setExpanded(!expanded);
                  focusInput();
                }}
              >
                {expanded ? t("Show fewer results") : t("Show more results")}
              </button>
            )}
            {textSearchButton}
          </div>
        )}
        {results?.length === 0 && (
          <div className="atlas-search-feedback" onKeyDown={keepButtonKeys}>
            <p role="status">{t("No matches for “{query}”", { query })}</p>
            <p>{t("Try a shorter query or use a specific title.")}</p>
            <div className="atlas-search-actions">
              {search.scope !== "all" && (
                <button type="button" onClick={() => changeScope("all")}>
                  {t("Search the entire site")}
                </button>
              )}
              {textSearchButton}
            </div>
          </div>
        )}
        {pending && (
          <p className="atlas-search-pending" role="status">
            <span className="atlas-search-spinner" aria-hidden="true" />
            {t("Searching the atlas…")}
          </p>
        )}
        {search.error && (
          <div className="atlas-search-feedback" onKeyDown={keepButtonKeys}>
            <p role="status">{t("Search is temporarily unavailable.")}</p>
            <div className="atlas-search-actions">
              <button
                type="button"
                onClick={() => {
                  search.retry();
                  focusInput();
                }}
              >
                {t("Retry search")}
              </button>
              {search.includeText && textSearchButton}
            </div>
          </div>
        )}
      </SearchDialogContent>
    </SearchDialog>
  );
}
