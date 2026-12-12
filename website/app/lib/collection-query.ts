import type { ShouldRevalidateFunctionArgs } from "react-router";
export const collectionPageSize = 24;
// These immutable collection loaders do not depend on URL filters. Avoid
// downloading the entire catalog again on every keystroke or page change.
export function shouldRevalidateCollection({
  currentUrl,
  nextUrl,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
  return currentUrl.pathname === nextUrl.pathname &&
    currentUrl.search !== nextUrl.search
    ? false
    : defaultShouldRevalidate;
}
export function collectionPage(
  value: string | null,
  total: number,
  size = collectionPageSize,
) {
  const pages = Math.max(1, Math.ceil(total / size));
  const requested = value && /^\d{1,7}$/.test(value) ? Number(value) : 1;
  const page = Math.min(pages, Math.max(1, requested));
  return {
    page,
    pages,
    start: total ? (page - 1) * size + 1 : 0,
    end: Math.min(page * size, total),
  };
}
export function updateCollectionQuery(
  previous: URLSearchParams,
  values: Record<string, string>,
) {
  const next = new URLSearchParams(previous);
  if (!Object.hasOwn(values, "page")) next.delete("page");
  for (const [key, value] of Object.entries(values)) {
    if (
      !value ||
      (key !== "q" && value === "all") ||
      (key === "page" && value === "1")
    )
      next.delete(key);
    else next.set(key, value);
  }
  return next;
}
