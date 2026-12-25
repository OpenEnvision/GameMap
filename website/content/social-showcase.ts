import type { ContentEntry, ContentRegistry } from "./models";
import { hasGameMakingOf } from "./models";
import type { Dimension } from "../src/types";
import {
  socialPlatforms,
  type SocialMediaFormat,
  type SocialPlatform,
} from "../src/data/socialPostTypes";
import { socialMedia } from "../src/data/socialMedia";
import { normalizeGameUrl } from "./game-detail";
import { matchesSearch } from "./matching";

export const socialPlatformOrder: readonly SocialPlatform[] = [
  "x",
  "youtube",
  "bilibili",
  "reddit",
];

export type SocialShowcaseScope = "all" | "social-only" | "with-game";

export interface SocialShowcaseItem {
  id: string;
  /** Canonical content key when backed by a first-class social-post record. */
  recordKey?: `social-post:${string}`;
  /** Reference content key when aggregated from an existing catalog game. */
  sourceRefKey?: string;
  anchorId: string;
  scope: "social-only" | "with-game";
  platform: SocialPlatform;
  mediaFormat?: SocialMediaFormat;
  title: string;
  summary: string;
  descriptionLanguage?: "en" | "zh";
  postUrl: string;
  creator: string;
  creatorUrl?: string;
  engine: string;
  track: Dimension;
  tools: string[];
  publishedAt?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  gameUrl?: string;
  gameLabel?: "How it was built" | "Play game" | "Download game" | "Open game";
  gameExternal?: boolean;
  searchText: string;
}

export function detectSocialPlatform(href: string): SocialPlatform | null {
  try {
    const parsed = new URL(href);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (
      (host === "x.com" ||
        host === "mobile.x.com" ||
        host === "twitter.com" ||
        host === "mobile.twitter.com") &&
      /\/status\/\d+/.test(parsed.pathname)
    ) {
      return "x";
    }
    if (
      (host === "youtube.com" || host === "m.youtube.com") &&
      (/^\/watch/.test(parsed.pathname) || /^\/shorts\//.test(parsed.pathname))
    ) {
      return "youtube";
    }
    if (host === "youtu.be" && parsed.pathname.length > 1) {
      return "youtube";
    }
    if (
      (host === "bilibili.com" || host === "m.bilibili.com") &&
      /^\/video\/(?:BV|av)/i.test(parsed.pathname)
    ) {
      return "bilibili";
    }
    if (host === "b23.tv" && parsed.pathname.length > 1) {
      return "bilibili";
    }
    if (
      (host === "reddit.com" ||
        host === "old.reddit.com" ||
        host === "m.reddit.com") &&
      /\/comments\//.test(parsed.pathname)
    ) {
      return "reddit";
    }
  } catch {
    return null;
  }
  return null;
}

export function canonicalSocialPostKey(
  href: string,
  platform?: SocialPlatform | null,
): string {
  const detected = platform ?? detectSocialPlatform(href);
  try {
    const parsed = new URL(href);
    if (detected === "x") {
      const match = parsed.pathname.match(/\/status\/(\d+)/);
      if (match) return `x:${match[1]}`;
    } else if (detected === "youtube") {
      const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
      const id =
        host === "youtu.be"
          ? parsed.pathname.slice(1).split("/")[0]
          : parsed.pathname.startsWith("/shorts/")
            ? parsed.pathname.split("/")[2]
            : parsed.searchParams.get("v");
      if (id) return `youtube:${id}`;
    } else if (detected === "bilibili") {
      const bv = parsed.pathname.match(/\/video\/(BV[0-9A-Za-z]+)/i);
      if (bv) return `bilibili:${bv[1].toUpperCase()}`;
      const av = parsed.pathname.match(/\/video\/(av\d+)/i);
      if (av) return `bilibili:${av[1].toLowerCase()}`;
    } else if (detected === "reddit") {
      const post = parsed.pathname.match(/\/comments\/([a-z0-9]+)/i);
      if (post) return `reddit:${post[1].toLowerCase()}`;
    }
  } catch {
    // Fall back to generic URL normalization.
  }
  return normalizeGameUrl(href);
}

export function decodeXSnowflakeDate(href: string): string | undefined {
  const match = href.match(/\/status\/(\d{15,22})\b/);
  if (!match) return undefined;
  try {
    const ms = Number((BigInt(match[1]) >> 22n) + 1288834974657n);
    const date = new Date(ms);
    const year = date.getUTCFullYear();
    if (Number.isNaN(year) || year < 2010 || year > 2035) return undefined;
    return date.toISOString().slice(0, 10);
  } catch {
    return undefined;
  }
}

export function extractSocialCreator(
  href: string,
  platform: SocialPlatform,
): { creator: string; creatorUrl?: string } {
  try {
    const parsed = new URL(href);
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (platform === "x" && segments[0] && segments[0].toLowerCase() !== "i") {
      return {
        creator: `@${segments[0]}`,
        creatorUrl: `https://x.com/${encodeURIComponent(segments[0])}`,
      };
    }
    if (platform === "reddit" && segments[0] === "r" && segments[1]) {
      return {
        creator: `r/${segments[1]}`,
        creatorUrl: `https://www.reddit.com/r/${encodeURIComponent(segments[1])}/`,
      };
    }
  } catch {
    // Fallback below.
  }
  return { creator: socialPlatforms[platform] };
}

function extractUrlsFromText(value?: string): string[] {
  if (!value) return [];
  return [...value.matchAll(/https?:\/\/[^\s"<>]+/g)].map((match) =>
    match[0].replace(/[.,;)]+$/, ""),
  );
}

function findGameSocialPost(
  entry: ContentEntry<"example"> | ContentEntry<"foundation">,
): { platform: SocialPlatform; url: string } | null {
  const data = entry.data;
  const candidates: string[] = [];
  if (data.evidence?.url) candidates.push(data.evidence.url);
  if (data.tutorial?.url) candidates.push(data.tutorial.url);
  if ("intake" in data && data.intake?.homepage) {
    candidates.push(data.intake.homepage);
  }
  if (data.demo?.url) candidates.push(data.demo.url);
  if (data.source?.url) candidates.push(data.source.url);
  if ("distribution" in data && data.distribution) {
    for (const item of data.distribution) candidates.push(item.url);
  }
  if (data.evidence?.note) {
    candidates.push(...extractUrlsFromText(data.evidence.note));
  }
  for (const href of candidates) {
    const platform = detectSocialPlatform(href);
    if (platform) return { platform, url: href };
  }
  return null;
}

function gameActionTarget(
  registry: ContentRegistry,
  entry: ContentEntry<"example"> | ContentEntry<"foundation">,
): {
  gameUrl?: string;
  gameLabel?: SocialShowcaseItem["gameLabel"];
  gameExternal?: boolean;
} {
  if (hasGameMakingOf(entry)) {
    return {
      gameUrl: entry.url,
      gameLabel: "How it was built",
      gameExternal: false,
    };
  }
  const direct = registry.gameLinkFor(entry);
  if (!direct) return {};
  return {
    gameUrl: direct.url,
    gameLabel:
      direct.kind === "playable"
        ? "Play game"
        : direct.kind === "download"
          ? "Download game"
          : "Open game",
    gameExternal: true,
  };
}

function imageFromEntry(entry?: ContentEntry) {
  const image = entry?.blocks.find((block) => block.type === "image");
  if (!image || image.type !== "image") return {};
  return {
    imageSrc: image.src,
    imageAlt: image.alt,
    imageWidth: image.width,
    imageHeight: image.height,
  };
}

function resolveShowcaseImage(
  itemId: string,
  title: string,
  entry?: ContentEntry,
) {
  const existing = imageFromEntry(entry);
  if (existing.imageSrc) return existing;
  const archived = socialMedia[itemId];
  if (!archived) return {};
  return {
    imageSrc: archived.src,
    imageAlt: title,
    imageWidth: archived.width,
    imageHeight: archived.height,
  };
}

function dateFromGameEntry(
  entry: ContentEntry<"example"> | ContentEntry<"foundation">,
  postUrl: string,
  platform: SocialPlatform,
): string | undefined {
  if (platform === "x") {
    const decoded = decodeXSnowflakeDate(postUrl);
    if (decoded) return decoded;
  }
  if ("intake" in entry.data && entry.data.intake?.sourceDate) {
    return entry.data.intake.sourceDate;
  }
  const capture = entry.blocks.find(
    (block) =>
      block.type === "text" &&
      (block.field === "captureDate" || block.field === "mediaReviewed"),
  );
  if (capture?.type === "text" && /^\d{4}-\d{2}-\d{2}/.test(capture.value)) {
    return capture.value.slice(0, 10);
  }
  return undefined;
}

function gameTools(
  entry: ContentEntry<"example"> | ContentEntry<"foundation">,
): string[] {
  const attribution = entry.blocks.find(
    (block) => block.field === "attribution" && block.type === "list",
  );
  const tools = new Set<string>();
  if (attribution?.type === "list") {
    for (const item of attribution.items) tools.add(item);
  }
  const primaryEngine = entry.data.engine.split(/\s*[·/,]\s*/)[0]?.trim();
  if (
    primaryEngine &&
    primaryEngine.length <= 28 &&
    !/^not identified/i.test(primaryEngine)
  ) {
    tools.add(primaryEngine);
  }
  return [...tools].slice(0, 4);
}

/**
 * Combines curated standalone social-post records with existing GameMap games
 * that publish creator launch/demo posts on X, YouTube, Bilibili, or Reddit.
 */
export function collectSocialShowcaseItems(
  registry: ContentRegistry,
  counterpart?: ContentRegistry,
): SocialShowcaseItem[] {
  const items: SocialShowcaseItem[] = [];
  const seenUrls = new Set<string>();
  const seenExampleIds = new Set<string>();

  for (const entry of registry.all("social-post")) {
    const data = entry.data;
    const alt = counterpart?.get("social-post", entry.id);
    const canonicalKey = canonicalSocialPostKey(data.postUrl, data.platform);
    seenUrls.add(canonicalKey);
    const related = data.relatedExampleId
      ? registry.get("example", data.relatedExampleId)
      : undefined;
    if (data.relatedExampleId) seenExampleIds.add(data.relatedExampleId);
    const action = related ? gameActionTarget(registry, related) : {};
    const image = resolveShowcaseImage(entry.id, entry.title, related);
    items.push({
      id: entry.id,
      recordKey: entry.key,
      anchorId: entry.id,
      scope: related ? "with-game" : "social-only",
      platform: data.platform,
      mediaFormat: data.mediaFormat,
      title: entry.title,
      summary: entry.description,
      descriptionLanguage: entry.descriptionLanguage,
      postUrl: data.postUrl,
      creator: data.creator,
      creatorUrl: data.creatorUrl,
      engine: data.engine,
      track: data.track,
      tools: data.tools,
      publishedAt: data.publishedAt,
      ...image,
      ...action,
      searchText: [
        entry.title,
        entry.description,
        alt?.title,
        alt?.description,
        data.creator,
        alt?.data.creator,
        data.engine,
        socialPlatforms[data.platform],
        data.platform,
        data.track,
        ...data.tools,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase(),
    });
  }

  for (const entry of [
    ...registry.all("example"),
    ...registry.all("foundation"),
  ]) {
    if (registry.gameAliasFor(entry)) continue;
    if (seenExampleIds.has(entry.id)) continue;
    const social = findGameSocialPost(entry);
    if (!social) continue;
    const canonicalKey = canonicalSocialPostKey(social.url, social.platform);
    if (seenUrls.has(canonicalKey)) continue;
    seenUrls.add(canonicalKey);

    const alt = counterpart?.byKey(entry.key);
    const { creator, creatorUrl } = extractSocialCreator(
      social.url,
      social.platform,
    );
    const tools = gameTools(entry);
    const publishedAt = dateFromGameEntry(entry, social.url, social.platform);
    const action = gameActionTarget(registry, entry);
    const itemId = `game-${entry.id}`;
    const image = resolveShowcaseImage(itemId, entry.title, entry);

    items.push({
      id: itemId,
      sourceRefKey: entry.key,
      anchorId: itemId,
      scope: "with-game",
      platform: social.platform,
      title: entry.title,
      summary: entry.description,
      descriptionLanguage: entry.descriptionLanguage,
      postUrl: social.url,
      creator,
      creatorUrl,
      engine: entry.data.engine,
      track: entry.data.track,
      tools,
      publishedAt,
      ...image,
      ...action,
      searchText: [
        entry.title,
        entry.description,
        alt?.title,
        alt?.description,
        creator,
        entry.data.engine,
        socialPlatforms[social.platform],
        social.platform,
        entry.data.track,
        ...tools,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase(),
    });
  }

  items.sort((a, b) => {
    const dateCmp = (b.publishedAt || "").localeCompare(a.publishedAt || "");
    if (dateCmp !== 0) return dateCmp;
    const imgCmp = Number(Boolean(b.imageSrc)) - Number(Boolean(a.imageSrc));
    if (imgCmp !== 0) return imgCmp;
    const standaloneCmp =
      Number(Boolean(b.recordKey)) - Number(Boolean(a.recordKey));
    if (standaloneCmp !== 0) return standaloneCmp;
    return a.title.localeCompare(b.title);
  });

  return items;
}

export interface SocialShowcaseFilters {
  platform: "all" | SocialPlatform;
  scope: SocialShowcaseScope;
  track: "all" | Dimension;
  q: string;
}

export function normalizeSocialFilters(
  params: URLSearchParams,
): SocialShowcaseFilters {
  const rawPlatform = (params.get("platform") || "all").toLowerCase();
  const platform: SocialShowcaseFilters["platform"] =
    rawPlatform in socialPlatforms ? (rawPlatform as SocialPlatform) : "all";

  const rawScope = (params.get("scope") || "all").toLowerCase();
  const scope: SocialShowcaseScope =
    rawScope === "social-only" || rawScope === "with-game" ? rawScope : "all";

  const rawTrack = (params.get("track") || "all").toLowerCase();
  const track: SocialShowcaseFilters["track"] =
    rawTrack === "2d" || rawTrack === "3d" || rawTrack === "world"
      ? rawTrack
      : "all";

  return {
    platform,
    scope,
    track,
    q: (params.get("q") || "").trim(),
  };
}

export function filterSocialShowcaseItems(
  items: readonly SocialShowcaseItem[],
  filters: SocialShowcaseFilters,
): SocialShowcaseItem[] {
  return items.filter((item) => {
    if (filters.platform !== "all" && item.platform !== filters.platform) {
      return false;
    }
    if (filters.scope !== "all" && item.scope !== filters.scope) {
      return false;
    }
    if (filters.track !== "all" && item.track !== filters.track) {
      return false;
    }
    if (filters.q && !matchesSearch(item.searchText, filters.q)) {
      return false;
    }
    return true;
  });
}
