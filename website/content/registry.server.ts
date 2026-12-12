import { sources, catalogs } from "./source-data";
import { createRegistry } from "./registry-core";
import { localizedRegistry } from "./localization.server";
import { localeFromPath, type Locale } from "./locale";
import type { ContentRegistry } from "./models";

export { sources };
export const content = createRegistry(sources);
const localized = new Map<string, ContentRegistry>();
export function contentIn(locale: Locale) {
  if (!localized.has(locale))
    localized.set(locale, localizedRegistry(content, locale, catalogs));
  return localized.get(locale)!;
}
export function contentFor(request: Request) {
  return contentIn(
    localeFromPath(new URL(request.url).pathname, import.meta.env.BASE_URL),
  );
}
export { contentKinds } from "./models";
export { pages, navigation, url } from "./site";
