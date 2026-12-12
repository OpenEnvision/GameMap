import {
  pages,
  detailRoutes,
  canonicalGamePath,
  searchIndexRoutes,
} from "./site";
import chinese from "./i18n/zh.json";
export type Locale = "en" | "zh";
export const locales = ["en", "zh"] as const;
export function localeFromPath(path: string, base = "/"): Locale {
  const prefix = base === "/" ? "" : base.replace(/\/$/, "");
  const logical =
    prefix && path.startsWith(prefix + "/") ? path.slice(prefix.length) : path;
  return /^\/zh(?:\/|$)/.test(logical) ? "zh" : "en";
}
export function unlocalizedPath(path: string) {
  return path.replace(/^\/zh(?=\/|$)/, "") || "/";
}
/** Router-relative URLs only. Source URLs, media, downloads and fragments stay untouched. */
export function localizedPath(value: string, locale: Locale): string {
  if (!value.startsWith("/") || value.startsWith("//")) return value;
  const split = value.search(/[?#]/),
    pathname = split < 0 ? value : value.slice(0, split),
    suffix = split < 0 ? "" : value.slice(split);
  const path = unlocalizedPath(pathname),
    root = path.split("/")[1];
  const isApp =
    path === "/" ||
    /^\/404\/?$/.test(path) ||
    Object.values(pages).some((page) => page.path.split("/")[1] === root) ||
    detailRoutes.some((page) => page.path.split("/")[1] === root) ||
    searchIndexRoutes.some((page) => page.path === path);
  if (!isApp) return value;
  return (
    (locale === "zh" ? (path === "/" ? "/zh/" : "/zh" + path) : path) + suffix
  );
}
export function languageAlternates(
  path: string,
): Partial<Record<Locale, string>> {
  path = canonicalGamePath(path);
  const canonicalPath = path.endsWith("/") ? path : path + "/";
  return {
    en: localizedPath(canonicalPath, "en"),
    zh: localizedPath(canonicalPath, "zh"),
  };
}
export function isEnglishSourceLabel(label: string) {
  return (
    label.includes(chineseMessages["English link marker"] || "\u0000") ||
    /\(English\)/.test(label)
  );
}
export function translate(
  locale: Locale,
  key: string,
  values: Record<string, string | number> = {},
): string {
  const template = locale === "zh" ? (chineseMessages[key] ?? key) : key;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    String(values[name] ?? match),
  );
}
/** Only expand action templates for labels containing the exact game name.
 * A title such as “Play Together” is never parsed as an imperative. */
export function translateGameAction(
  locale: Locale,
  label: string,
  title: string,
) {
  if (locale === "en" || !title || chineseMessages[label]) {
    return translate(locale, label);
  }
  for (const prefix of [
    "Play ",
    "Download ",
    "View source for ",
    "View project reference for ",
  ]) {
    if (label === prefix + title) {
      return translate(locale, prefix + "{title}", { title });
    }
  }
  return label;
}

export const chineseMessages: Record<string, string> = chinese;
