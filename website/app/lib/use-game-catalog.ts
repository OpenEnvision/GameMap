import { useEffect, useState } from "react";
import { useHref } from "react-router";
import { gameCatalogRoute, gameSearchRoute } from "../../content/site";
import type { GameCatalog, GameSearch } from "./game-catalog.server";
import { useSiteI18n } from "./i18n";

// Requests are shared across keystrokes and back/forward navigation. A failed
// request is evicted immediately so retry does not need a full page refresh.
function resource<T>(valid: (data: T) => boolean) {
  const requests = new Map<string, Promise<T>>();
  return (url: string) => {
    const cached = requests.get(url);
    if (cached) return cached;
    const request = fetch(url)
      .then(async (response) => {
        if (!response.ok) throw new Error("Game catalog unavailable");
        const data = (await response.json()) as T;
        if (!valid(data)) throw new Error("Invalid game catalog");
        return data;
      })
      .catch((error: unknown) => {
        requests.delete(url);
        throw error;
      });
    requests.set(url, request);
    return request;
  };
}
const fetchCatalog = resource<GameCatalog>(
  (data) => Array.isArray(data?.entries) && Boolean(data.agents),
);
const fetchIndex = resource<GameSearch>((data) =>
  Boolean(data?.search && data.titles),
);

export function useGameCatalog(needed: boolean, searching: boolean) {
  const { href } = useSiteI18n();
  const url = useHref(href(gameCatalogRoute.path));
  const searchUrl = useHref(href(gameSearchRoute.path));
  const requestUrl = searching ? searchUrl : url;
  const [download, setDownload] = useState<{
    url: string;
    catalog: GameCatalog;
    index?: GameSearch;
  }>();
  const [failure, setFailure] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const catalog = download?.url === url ? download.catalog : undefined;
  const index = download?.url === url ? download.index : undefined;
  const ready = !needed || Boolean(catalog && (!searching || index));

  useEffect(() => {
    if (ready) return;
    let current = true;
    void Promise.all([
      fetchCatalog(url),
      searching ? fetchIndex(searchUrl) : undefined,
    ]).then(
      ([catalog, index]) => {
        if (current) setDownload({ url, catalog, index });
      },
      () => {
        if (current) setFailure(requestUrl);
      },
    );
    return () => {
      current = false;
    };
  }, [ready, searching, url, searchUrl, requestUrl, attempt]);

  return {
    catalog,
    index,
    ready,
    failed: !ready && failure === requestUrl,
    retry() {
      setFailure(undefined);
      setAttempt((value) => value + 1);
    },
  };
}
