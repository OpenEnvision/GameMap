import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { ArrowUpRight, ChevronDown, Images, Search, X } from "lucide-react";
import {
  CollectionPagination,
  IndexEmpty,
  IndexTitle,
} from "../components/catalog-browser";
import { ExampleCard } from "../components/example-card";
import { ResearchGameCard } from "../components/research-game-card";
import {
  CommunityWorkCard,
  useCommunityWorks,
} from "../components/community-work-card";
import { ImportedThreejsCard } from "../components/imported-threejs-card";
import {
  accessOptions,
  engineOptions,
  filterKeys,
  gameFilters,
  gamePage,
  withCommunityGames,
} from "../lib/game-catalog";
import { gameCatalogFor } from "../lib/game-catalog.server";
import { useGameCatalog } from "../lib/use-game-catalog";
import { useClientQuery } from "../lib/client-query";
import { CatalogSearchInput } from "../components/catalog-search-input";
import { updateCollectionQuery } from "../lib/collection-query";
import { publicAsset } from "../lib/catalog";
import { contentFor, sources } from "../../content/registry.server";
import { agentLabels } from "../../src/data/agentGameTypes";
import { ContentBlockView, ContentLink } from "../components/content";
import type { ContentEntry } from "../../content/models";
import { SourceLanguage, useSiteI18n } from "../lib/i18n";
export { shouldRevalidateCollection as shouldRevalidate } from "../lib/collection-query";

/** Reviewed gameplay captures that make up the drifting header collage.
 *  Purely decorative: every one of them also appears as a card below. */
const mosaicPicks = [
  "dragons-reach-claude",
  "jam-blub-blub-pop",
  "jam-crystal-dash",
  "jam-polygon-protocol",
  "jam-autumn-preserves",
  "jam-blackwater",
  "flux-codex-runner",
  "jam-codeware",
  "jam-enchanted-towers-realm-defenders",
  "jam-nekogotchi",
  "jam-bevy-five-bullet-heaven",
  "jam-luxel",
  "jam-cordyception",
  "jam-lovely-masqueraid",
  "jam-foursight",
  "jam-cat-crop-collector",
  "jam-marble-mechanical-flower",
  "jam-dragon-city-clone-escalopa",
];
const mosaicRows = 3;

/** Credit a GitHub list's owner beside the link. */
function collectionHost(href: string) {
  try {
    const { hostname, pathname } = new URL(href);
    const host = hostname.replace(/^www\./, "");
    const owner = pathname.split("/")[1];
    return host === "github.com" && owner ? `@${owner}` : host;
  } catch {
    return "";
  }
}

/** A community collection tile. It keeps the record contract of
 *  ContentDocument (canonical anchor, content key, one element per field) but
 *  labels its link row with where the collection lives instead of repeating
 *  the button text. */
function CollectionTile({ entry }: { entry: ContentEntry<"collection"> }) {
  const { t } = useSiteI18n();
  return (
    <article
      id={entry.url.split("#")[1]}
      className="content-record content-collection"
      data-content-key={entry.key}
      data-content-kind={entry.kind}
    >
      <SourceLanguage english={entry.descriptionLanguage === "en"} />
      {entry.blocks.map((block, index) =>
        block.type === "links" ? (
          <section
            key={`${block.field}-${index}`}
            className="content-field gallery-collection-links"
            data-content-field={block.field}
          >
            <span className="gallery-collection-host" translate="no">
              {collectionHost(block.items[0]?.url || "")}
            </span>
            <ul className="content-links">
              {block.items.map((item, itemIndex) => (
                <li key={`${itemIndex}-${item.url}`}>
                  <ContentLink href={item.url}>
                    {t(item.label)}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </ContentLink>
                  {item.note && <p lang="en">{item.note}</p>}
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <ContentBlockView
            key={`${block.field}-${index}`}
            block={block}
            heading="h3"
          />
        ),
      )}
    </article>
  );
}

/** "Real games. *Open* starting points." → one <em> accent; translators move
 *  the asterisks (Chinese keeps upright type, see gallery.css). */
function emphasize(text: string): ReactNode {
  return text
    .split(/\*([^*]+)\*/)
    .map((part, index) =>
      index % 2 ? <em key={index}>{part}</em> : part || null,
    );
}

export function loader({ request }: LoaderFunctionArgs) {
  const content = contentFor(request);
  const catalog = gameCatalogFor(request);
  const initial = gamePage(catalog, new URLSearchParams());
  // Keep every title discoverable without downloading the cards or running JS.
  // Making-of cases have a local path. Other game links keep their original URL.
  const collator = new Intl.Collator("en", {
    numeric: true,
    sensitivity: "base",
  });
  const titles = catalog.entries
    .map(({ entry: { key } }) => {
      const entry = content.byKey(key)!;
      return [
        key,
        entry.title,
        content.collectionDiscoveryFor(entry).url,
      ] as const;
    })
    .sort((a, b) => collator.compare(a[1], b[1]));
  const captures = new Map(
    Object.values(sources.learningMedia).map((media) => [
      media.src.replace(/^.*\/|\.\w+$/g, ""),
      media,
    ]),
  );
  return {
    initial,
    titles,
    clients: [
      ...new Set(
        catalog.entries.flatMap((game) =>
          game.type === "native" ? (catalog.agents[game.entry.id] ?? []) : [],
        ),
      ),
    ],
    collections: content.all("collection"),
    mosaic: mosaicPicks.flatMap((name) => {
      const media = captures.get(name);
      return media
        ? [{ src: media.src, width: media.width, height: media.height }]
        : [];
    }),
  };
}
export default function Examples() {
  const { t } = useSiteI18n(),
    { initial, titles, clients, collections, mosaic } =
      useLoaderData<typeof loader>(),
    [params, setParams, hydrated] = useClientQuery();
  const {
    works,
    error: worksUnavailable,
    refresh: refreshWorks,
  } = useCommunityWorks();
  const { query, track, client, access, engine, withImages } =
    gameFilters(params);
  const summary = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLParagraphElement>(null);
  const pending = useRef<URLSearchParams | null>(null);
  useEffect(() => {
    if (pending.current?.toString() === params.toString())
      pending.current = null;
  }, [params]);
  useEffect(() => {
    const restore = () => {
      pending.current = null;
    };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  const update = (key: string, value: string) => {
    // Compose rapid edits from the current URL; filter changes reset the page.
    const next = updateCollectionQuery(
      pending.current || new URLSearchParams(window.location.search),
      { [key]: value },
    );
    pending.current = next;
    setParams(next, {
      replace: key !== "page",
      preventScrollReset: true,
      flushSync: true,
    });
  };
  const turnPage = (page: number) => {
    update("page", String(page));
    results.current?.focus({ preventScroll: true });
    results.current?.scrollIntoView({ block: "start", behavior: "instant" });
  };
  /** Clearing from the empty state removes the control that had focus; return
   *  keyboard users to the search field just above. */
  const settleFocus = () => summary.current?.focus({ preventScroll: true });
  const removeFilter = (key: (typeof filterKeys)[number]) => {
    update(key, "");
    settleFocus();
  };
  const clearFilters = () => {
    const next = new URLSearchParams(window.location.search);
    for (const key of filterKeys) next.delete(key);
    next.delete("page");
    pending.current = next;
    setParams(next, {
      replace: true,
      preventScrollReset: true,
      flushSync: true,
    });
    settleFocus();
  };
  const activeFilters = [
    ...(query ? ([["q", `“${query}”`]] as const) : []),
    ...(track !== "all" ? ([["track", track.toUpperCase()]] as const) : []),
    ...(client !== "all"
      ? ([["client", t(agentLabels[client])]] as const)
      : []),
    ...(access !== "all"
      ? ([["access", t(accessOptions[access])]] as const)
      : []),
    ...(engine !== "all"
      ? ([["engine", engineOptions[engine].label]] as const)
      : []),
    ...(withImages ? ([["media", t("With screenshots")]] as const) : []),
  ];
  const needsCatalog =
    activeFilters.length > 0 || Number(params.get("page")) > 1;
  const { catalog, index, ready, failed, retry } = useGameCatalog(
    needsCatalog,
    Boolean(query.trim()),
  );
  const {
    items: visibleGames,
    stats: counts,
    pagination,
  } = useMemo(
    () =>
      catalog && needsCatalog && ready
        ? gamePage(catalog, params, works, index)
        : withCommunityGames(initial, works),
    [catalog, needsCatalog, ready, params, works, initial, index],
  );
  const gameCount = counts.total;
  const stats = [
    ["Playable builds", counts.playable],
    ["3D games", counts.threeD],
    ["2D games", counts.twoD],
  ] as const;
  const perRow = Math.ceil(mosaic.length / mosaicRows);
  return (
    <main
      id="main-content"
      className="site-main listing-page game-listing-page"
    >
      <title>{t("Game examples — GameMap")}</title>
      <meta
        name="description"
        content={t(
          "Play a game, follow the creator’s process, and explore the project behind it.",
        )}
      />
      <header className="gallery-hero">
        <div className="gallery-hero-backdrop" aria-hidden="true">
          <div className="gallery-mosaic">
            {Array.from({ length: mosaicRows }, (_, row) => (
              <div className="gallery-mosaic-row" key={row}>
                {mosaic
                  .slice(row * perRow, row * perRow + perRow)
                  .map((image) => (
                    <img
                      key={image.src}
                      src={publicAsset(image.src)}
                      alt=""
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
              </div>
            ))}
          </div>
        </div>
        <div className="gallery-hero-inner">
          <div className="gallery-hero-copy">
            <IndexTitle chapter="games" title="Game examples" />
            <p className="lede">
              {t(
                "Play a game, follow the creator’s process, and explore the project behind it.",
              )}
            </p>
          </div>
          <dl className="gallery-stats">
            <div className="gallery-stat-total">
              <dt>{t("Games in view")}</dt>
              <dd>{ready ? gameCount : "…"}</dd>
            </div>
            {stats.map(([label, value]) => (
              <div key={label}>
                <dt>{t(label)}</dt>
                <dd>{ready ? value : "…"}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>
      <div className="gallery-atlas">
        <div className="gallery-dock">
          <div className="gallery-controls">
            <label className="gallery-search">
              <Search size={18} aria-hidden="true" />
              <CatalogSearchInput
                ref={summary}
                aria-label={t("Search game examples")}
                placeholder={t("Search games")}
                value={query}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="search"
                onSearch={(value) => update("q", value)}
              />
            </label>
            <div className="gallery-select gallery-access">
              <select
                aria-label={t("Access type")}
                value={access}
                onChange={(event) => update("access", event.target.value)}
              >
                {Object.entries(accessOptions).map(([id, label]) => (
                  <option key={id} value={id}>
                    {t(label)}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </div>
            <div className="gallery-select">
              <select
                aria-label={t("Client or model")}
                value={client}
                onChange={(event) => update("client", event.target.value)}
              >
                <option value="all">{t("Client or model")}</option>
                {clients.map((id) => (
                  <option key={id} value={id}>
                    {t(agentLabels[id])}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </div>
            <div className="gallery-select gallery-engine">
              <select
                aria-label={t("Engine or framework")}
                value={engine}
                onChange={(event) => update("engine", event.target.value)}
              >
                <option value="all">{t("All engines")}</option>
                {Object.entries(engineOptions).map(([id, { label }]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </div>
            <div
              className="gallery-segments"
              role="group"
              aria-label={t("Game dimension")}
            >
              {[
                ["all", "All games"],
                ["2d", "2D"],
                ["3d", "3D"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  aria-pressed={track === id}
                  onClick={() => update("track", id)}
                >
                  {t(label)}
                </button>
              ))}
            </div>
          </div>
        </div>
        <noscript>
          <p className="catalog-sidebar-note">
            <a href="#game-title-index">{t("Browse all game titles")}</a>{" "}
            {t("Enable JavaScript to filter games and browse by page.")}
          </p>
        </noscript>
        {worksUnavailable && (
          <p className="community-error" role="status">
            {t(
              "Community submissions could not be loaded. Existing catalog games remain available.",
            )}{" "}
            <button onClick={() => void refreshWorks()}>{t("Retry")}</button>
          </p>
        )}
        {(!ready || gameCount > 0) && (
          <>
            <div className="catalog-results-bar gallery-results">
              <p
                id="game-results"
                ref={results}
                tabIndex={-1}
                aria-live="polite"
              >
                {!ready ? (
                  failed ? (
                    t("Game title index")
                  ) : (
                    t("Loading game catalog…")
                  )
                ) : (
                  <>
                    <span className="gallery-count-full">
                      {t("{start}–{end} of {count} records", {
                        start: pagination.start,
                        end: pagination.end,
                        count: gameCount,
                      })}
                    </span>
                    <span className="gallery-count-short" aria-hidden="true">
                      {pagination.start}–{pagination.end} / {gameCount}
                    </span>
                  </>
                )}
              </p>
              <button
                type="button"
                className="gallery-image-filter"
                aria-label={t("With screenshots")}
                title={t("With screenshots")}
                aria-pressed={withImages}
                onClick={() => update("media", withImages ? "" : "screenshots")}
              >
                <Images size={16} aria-hidden="true" />
                <span>{t("With screenshots")}</span>
              </button>
              {activeFilters.length > 0 && (
                <button
                  type="button"
                  className="gallery-clear"
                  aria-label={t("Clear filters")}
                  title={t("Clear filters")}
                  onClick={clearFilters}
                >
                  <X size={15} aria-hidden="true" />
                  <span>{t("Clear filters")}</span>
                </button>
              )}
              {hydrated && ready && (
                <CollectionPagination
                  pagination={pagination}
                  onPageChange={turnPage}
                />
              )}
            </div>
            {failed && (
              <p className="community-error" role="alert">
                {t(
                  "Could not load game cards. You can still open games from the title index.",
                )}{" "}
                <button onClick={retry}>{t("Retry")}</button>
              </p>
            )}
            {!ready && !failed && (
              <div className="gallery-loading" aria-hidden="true">
                {Array.from({ length: 4 }, (_, i) => (
                  <div key={i} />
                ))}
              </div>
            )}
            {ready && (
              <div
                id="game-examples"
                className="example-grid"
                role="region"
                aria-label={t("Game examples")}
              >
                {visibleGames.map((item) => {
                  switch (item.type) {
                    case "research":
                      return (
                        <ResearchGameCard key={item.entry.key} {...item} />
                      );
                    case "imported":
                      return (
                        <ImportedThreejsCard key={item.entry.key} {...item} />
                      );
                    case "submitted":
                      return (
                        <CommunityWorkCard
                          work={item.work}
                          key={item.work.key}
                        />
                      );
                    case "native":
                      return <ExampleCard key={item.entry.key} {...item} />;
                  }
                })}
              </div>
            )}
            {hydrated && ready && pagination.pages > 1 && (
              <div className="catalog-bottom-pagination gallery-pagination">
                <CollectionPagination
                  pagination={pagination}
                  onPageChange={turnPage}
                  label="More collection pages"
                />
              </div>
            )}
          </>
        )}
        {ready && !gameCount && (
          <IndexEmpty
            title="No games found."
            body="Try another search or change a filter."
            className="gallery-empty"
          >
            {activeFilters.length > 0 && (
              <ul
                className="gallery-empty-filters"
                aria-label={t("Active filters")}
              >
                {activeFilters.map(([key, label]) => (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => removeFilter(key)}
                      aria-label={t("Remove filter: {filter}", {
                        filter: label,
                      })}
                    >
                      <span>{label}</span>
                      <X size={13} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button
              type="button"
              className="button button-secondary"
              onClick={clearFilters}
            >
              {t("Clear filters")}
            </button>
          </IndexEmpty>
        )}
      </div>
      {(!hydrated || failed) && (
        <section className="gallery-title-index" id="game-title-index">
          <h2>{t("Game title index")}</h2>
          <div>
            {titles.map(([key, title, destination]) => (
              <article key={key} data-content-ref={key}>
                <a href={publicAsset(destination)} dir="auto">
                  {title}
                </a>
              </article>
            ))}
          </div>
        </section>
      )}
      <section id="community-collections" className="gallery-collections">
        <header className="gallery-section-head">
          <h2>{emphasize(t("Community-curated *Awesome Lists*"))}</h2>
        </header>
        <div className="content-grid community-collections">
          {collections.map((entry) => (
            <CollectionTile key={entry.key} entry={entry} />
          ))}
        </div>
      </section>
    </main>
  );
}
