import "../styles/social-showcase.css";
import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { Link, SourceLanguage, useNavigate, useSiteI18n } from "../lib/i18n";
import { localeFromPath } from "../../content/locale";
import { contentFor, contentIn } from "../../content/registry.server";
import {
  collectSocialShowcaseItems,
  filterSocialShowcaseItems,
  normalizeSocialFilters,
  socialPlatformOrder,
  type SocialShowcaseItem,
  type SocialShowcaseScope,
} from "../../content/social-showcase";
import {
  socialPlatforms,
  type SocialPlatform,
} from "../../src/data/socialPostTypes";
import type { Dimension } from "../../src/types";
import { useClientQuery } from "../lib/client-query";
import { CatalogSearchInput } from "../components/catalog-search-input";
import { IndexEmpty, IndexHero } from "../components/catalog-browser";
import { publicAsset } from "../../src/publicAsset";
import taxonomy from "../../content/taxonomy.json";
export { shouldRevalidateCollection as shouldRevalidate } from "../lib/collection-query";

const platformActionLabels: Record<SocialPlatform, string> = {
  x: "View on X",
  youtube: "Watch on YouTube",
  bilibili: "Watch on Bilibili",
  reddit: "Read on Reddit",
};

function PlatformIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "x":
      return (
        <svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true">
          <path
            fill="currentColor"
            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path
            fill="currentColor"
            d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.3-1.9.5-3.8.5-5.8s-.2-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"
          />
        </svg>
      );
    case "bilibili":
      return (
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.4 2.6a1 1 0 0 1 1.4.2L9.6 5h4.8l1.8-2.2a1 1 0 1 1 1.6 1.2L16.9 5H19a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h2.1l-.9-1.1a1 1 0 0 1 .2-1.3zM5 7a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1H5zm3.5 3.5a1.25 1.25 0 0 1 1.25 1.25v1.5a1.25 1.25 0 1 1-2.5 0v-1.5A1.25 1.25 0 0 1 8.5 10.5zm7 0a1.25 1.25 0 0 1 1.25 1.25v1.5a1.25 1.25 0 1 1-2.5 0v-1.5a1.25 1.25 0 0 1 1.25-1.25z"
          />
        </svg>
      );
    case "reddit":
      return (
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm5.8 11.4a1.4 1.4 0 0 1-.4 1c0 2-2.4 3.6-5.4 3.6s-5.4-1.6-5.4-3.6a1.4 1.4 0 0 1-.4-1 1.4 1.4 0 0 1 2.4-1 6.7 6.7 0 0 1 3.1-.8l.7-3.2a.4.4 0 0 1 .5-.3l2.2.5a1 1 0 1 1-.2.8l-1.9-.4-.6 2.6a6.7 6.7 0 0 1 3 .8 1.4 1.4 0 0 1 2.2 1zM9.8 13.2a1 1 0 1 0 1 1 1 1 0 0 0-1-1zm4.4 0a1 1 0 1 0 1 1 1 1 0 0 0-1-1zm-4.1 2.5a3.7 3.7 0 0 0 3.8 0 .4.4 0 0 1 .4.7 4.5 4.5 0 0 1-4.6 0 .4.4 0 0 1 .4-.7z"
          />
        </svg>
      );
  }
}

export function loader({ request }: LoaderFunctionArgs) {
  const locale = localeFromPath(new URL(request.url).pathname);
  const localized = contentFor(request);
  const counterpart = contentIn(locale === "zh" ? "en" : "zh");
  const items = collectSocialShowcaseItems(localized, counterpart);
  return { items };
}

function SocialPostCard({ item }: { item: SocialShowcaseItem }) {
  const { t } = useSiteI18n();
  const isStandaloneRecord = Boolean(item.recordKey);
  const trackLabel =
    taxonomy.dimensions[item.track as keyof typeof taxonomy.dimensions] ||
    item.track.toUpperCase();
  const actionLabel = t(platformActionLabels[item.platform]);

  return (
    <article
      id={item.anchorId}
      className={`social-card has-cover${item.imageSrc ? "" : " is-editorial-cover"}`}
      data-content-key={item.recordKey}
      data-content-kind={isStandaloneRecord ? "social-post" : undefined}
      data-content-ref={item.sourceRefKey}
      data-platform={item.platform}
      data-scope={item.scope}
    >
      {item.imageSrc ? (
        <a
          className="social-card-media"
          href={item.postUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={publicAsset(item.imageSrc)}
            alt={item.imageAlt || ""}
            width={item.imageWidth || 640}
            height={item.imageHeight || 360}
            loading="lazy"
            decoding="async"
          />
        </a>
      ) : (
        <a
          className={`social-card-media is-editorial is-${item.platform}`}
          href={item.postUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <span className="social-editorial-top">
            <span className="social-editorial-platform">
              <PlatformIcon platform={item.platform} />
              <span>{item.creator}</span>
            </span>
            <span className="social-editorial-track">{t(trackLabel)}</span>
          </span>
          <span className="social-editorial-headline">{item.title}</span>
          <span className="social-editorial-meta">{item.engine}</span>
        </a>
      )}

      <div className="social-card-body">
        <div className="social-card-top">
          <span
            className={`social-platform-badge is-${item.platform}`}
            data-content-field={isStandaloneRecord ? "platform" : undefined}
          >
            <PlatformIcon platform={item.platform} />
            <span>{t(socialPlatforms[item.platform])}</span>
          </span>

          <span className={`social-scope-pill is-${item.scope}`}>
            {item.scope === "social-only"
              ? t("Social showcase only")
              : t("Playable / source")}
          </span>

          {item.publishedAt && (
            <time
              className="social-card-date"
              dateTime={item.publishedAt}
              data-content-field={
                isStandaloneRecord ? "publishedAt" : undefined
              }
            >
              {item.publishedAt}
            </time>
          )}
        </div>

        <SourceLanguage english={item.descriptionLanguage === "en"} />

        <h2
          className="social-card-title"
          data-content-field={isStandaloneRecord ? "title" : undefined}
        >
          <a href={item.postUrl} target="_blank" rel="noreferrer">
            <span>{item.title}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </h2>

        <div className="social-card-byline">
          <span
            className="social-card-creator"
            data-content-field={isStandaloneRecord ? "creator" : undefined}
          >
            {item.creator}
          </span>
          <span className="social-dot" aria-hidden="true">
            ·
          </span>
          <span
            className="social-card-engine"
            data-content-field={isStandaloneRecord ? "engine" : undefined}
          >
            {item.engine}
          </span>
          <span className="social-dot" aria-hidden="true">
            ·
          </span>
          <span
            className="social-card-track"
            data-content-field={isStandaloneRecord ? "track" : undefined}
          >
            {t(trackLabel)}
          </span>
        </div>

        <p
          className="social-card-summary"
          lang={item.descriptionLanguage === "zh" ? "zh-CN" : "en"}
          data-content-field={isStandaloneRecord ? "summary" : undefined}
        >
          {item.summary}
        </p>

        {item.tools.length > 0 && (
          <ul
            className="social-card-tools"
            data-content-field={isStandaloneRecord ? "tools" : undefined}
          >
            {item.tools.map((tool) => (
              <li key={tool}>{t(tool)}</li>
            ))}
          </ul>
        )}

        <div className="social-card-footer">
          <span
            className="social-card-primary"
            data-content-field={isStandaloneRecord ? "postUrl" : undefined}
          >
            <a href={item.postUrl} target="_blank" rel="noreferrer">
              <PlatformIcon platform={item.platform} />
              <span>{actionLabel}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </span>

          {item.gameUrl && item.gameLabel && (
            <span className="social-card-secondary">
              {item.gameExternal ? (
                <a href={item.gameUrl} target="_blank" rel="noreferrer">
                  <span>{t(item.gameLabel)}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ) : (
                <Link to={item.gameUrl}>
                  <span>{t(item.gameLabel)}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              )}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function SocialShowcasePage() {
  const { t } = useSiteI18n();
  const { items } = useLoaderData<typeof loader>();
  const [params] = useClientQuery();
  const navigate = useNavigate();

  const filters = normalizeSocialFilters(params);
  const filtered = filterSocialShowcaseItems(items, filters);

  // Counts for platform pills respect current scope, track, and query.
  const platformBase = filterSocialShowcaseItems(items, {
    ...filters,
    platform: "all",
  });
  const platformCounts = new Map<SocialPlatform, number>();
  for (const platform of socialPlatformOrder) {
    platformCounts.set(
      platform,
      platformBase.filter((item) => item.platform === platform).length,
    );
  }

  // Counts for scope buttons respect current platform, track, and query.
  const scopeBase = filterSocialShowcaseItems(items, {
    ...filters,
    scope: "all",
  });
  const socialOnlyCount = scopeBase.filter(
    (item) => item.scope === "social-only",
  ).length;
  const withGameCount = scopeBase.filter(
    (item) => item.scope === "with-game",
  ).length;

  // Counts for track buttons respect current platform, scope, and query.
  const trackBase = filterSocialShowcaseItems(items, {
    ...filters,
    track: "all",
  });
  const trackOptions: {
    id: Dimension | "all";
    label: string;
    count: number;
  }[] = [
    { id: "all", label: "All tracks", count: trackBase.length },
    {
      id: "3d",
      label: "3D",
      count: trackBase.filter((item) => item.track === "3d").length,
    },
    {
      id: "2d",
      label: "2D",
      count: trackBase.filter((item) => item.track === "2d").length,
    },
    {
      id: "world",
      label: "World",
      count: trackBase.filter((item) => item.track === "world").length,
    },
  ];

  const active = Boolean(
    filters.q ||
    filters.platform !== "all" ||
    filters.scope !== "all" ||
    filters.track !== "all",
  );

  const applyFilters = (next: URLSearchParams) =>
    navigate(
      { search: next.size ? `?${next}` : "", hash: "" },
      { replace: true, preventScrollReset: true, flushSync: true },
    );

  const update = (key: "platform" | "scope" | "track" | "q", value: string) => {
    const next = new URLSearchParams(window.location.search);
    const clean = key === "q" ? value.trim() : value;
    if (!clean || (key !== "q" && clean === "all")) next.delete(key);
    else next.set(key, clean);
    return applyFilters(next);
  };

  const clear = () => applyFilters(new URLSearchParams());

  const scopeOptions: {
    id: SocialShowcaseScope;
    label: string;
    count: number;
  }[] = [
    { id: "all", label: "All posts", count: scopeBase.length },
    { id: "social-only", label: "Social only", count: socialOnlyCount },
    { id: "with-game", label: "With playable / source", count: withGameCount },
  ];

  return (
    <main id="main-content" className="ix-page ix-posts">
      <title>{t("Social showcase — GameMap")}</title>
      <meta
        name="description"
        content={t(
          "Creator demo videos, work-in-progress clips, and launch posts from X, YouTube, Bilibili, and Reddit — combining standalone social demos with playable GameMap entries.",
        )}
      />

      <IndexHero
        chapter="posts"
        title="Social showcase"
        lede="Creator demo videos, work-in-progress clips, and launch posts from X, YouTube, Bilibili, and Reddit — combining standalone social demos with playable GameMap entries."
        total={{ count: items.length, label: "showcase posts" }}
      >
        <div className="heading-links">
          <Link to="/examples/">
            <span>{t("Browse playable games")}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </IndexHero>

      <div className="ix-wrap">
        <div
          className="social-platform-bar"
          role="group"
          aria-label={t("Filter by platform")}
        >
          <button
            type="button"
            className="social-platform-pill"
            data-platform="all"
            aria-pressed={filters.platform === "all"}
            aria-controls="social-showcase-results"
            onClick={() => update("platform", "all")}
          >
            <span>{t("All platforms")}</span>
            <b>{platformBase.length}</b>
          </button>
          {socialPlatformOrder.map((platform) => (
            <button
              key={platform}
              type="button"
              className={`social-platform-pill is-${platform}`}
              data-platform={platform}
              aria-pressed={filters.platform === platform}
              aria-controls="social-showcase-results"
              onClick={() => update("platform", platform)}
            >
              <PlatformIcon platform={platform} />
              <span>{t(socialPlatforms[platform])}</span>
              <b>{platformCounts.get(platform) || 0}</b>
            </button>
          ))}
        </div>

        <div className="ix-bar social-filters" id="social-filters">
          <label className="ix-search">
            <Search size={18} aria-hidden="true" />
            <CatalogSearchInput
              type="search"
              aria-label={t("Search social showcase")}
              placeholder={t("Search titles, creators, engines, or models…")}
              value={filters.q}
              onSearch={(value) => update("q", value)}
            />
          </label>

          <div className="ix-bar-selects">
            <div
              className="social-scope-tabs"
              role="group"
              aria-label={t("Post scope")}
            >
              {scopeOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={filters.scope === option.id}
                  aria-controls="social-showcase-results"
                  onClick={() => update("scope", option.id)}
                >
                  <span>{t(option.label)}</span>
                  <small>{option.count}</small>
                </button>
              ))}
            </div>

            <div
              className="social-scope-tabs social-track-tabs"
              role="group"
              aria-label={t("Track")}
            >
              {trackOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={filters.track === option.id}
                  aria-controls="social-showcase-results"
                  onClick={() => update("track", option.id)}
                >
                  <span>{t(option.label)}</span>
                  <small>{option.count}</small>
                </button>
              ))}
            </div>

            {active && (
              <button
                type="button"
                className="social-clear-button"
                onClick={clear}
              >
                <X size={14} aria-hidden="true" />
                <span>{t("Clear filters")}</span>
              </button>
            )}
          </div>
        </div>

        <div className="social-results-meta" role="status" aria-live="polite">
          <span>
            {t("Showing {shown} of {total} posts", {
              shown: filtered.length,
              total: items.length,
            })}
          </span>
          <span className="social-results-note">
            {t(
              "External posts open directly on X, YouTube, Bilibili, or Reddit.",
            )}
          </span>
        </div>

        <section
          id="social-showcase-results"
          aria-label={t("Social showcase posts")}
        >
          {filtered.length > 0 ? (
            <div className="social-grid">
              {filtered.map((item) => (
                <SocialPostCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <IndexEmpty
              title={t("No matching showcase posts")}
              body={t(
                "Try another platform, switch scope to all posts, or clear your search terms.",
              )}
            >
              <button
                type="button"
                className="button button-secondary"
                onClick={clear}
              >
                {t("Show all posts")}
              </button>
            </IndexEmpty>
          )}
        </section>
      </div>
    </main>
  );
}
