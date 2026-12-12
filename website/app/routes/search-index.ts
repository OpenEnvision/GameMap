import type { LoaderFunctionArgs } from "react-router";
import { content, contentFor, contentIn } from "../../content/registry.server";
import { isSiteEntry } from "../../content/models";
import { researchRecordVisible } from "../../content/research-visibility";
import { searchFields, searchSummary } from "../../content/search";
import type { SearchDocument, SearchIndex } from "../../content/matching";
import { isCatalogResource } from "../../src/types";

export function loader({ request }: LoaderFunctionArgs) {
  const current = contentFor(request);
  const alternate = current === content ? contentIn("zh") : content;
  const quick = new URL(request.url).pathname.endsWith(
    "/search-quick-index.json",
  );
  const documents: SearchDocument[] = [];

  for (const entry of current.entries) {
    if (
      !isSiteEntry(entry) ||
      current.gameAliasFor(entry) ||
      (entry.kind === "resource" && !isCatalogResource(entry.data)) ||
      !researchRecordVisible(entry.kind, entry.data)
    )
      continue;
    const counterpart = alternate.byKey(entry.key) ?? entry;
    const document: SearchDocument = {
      key: entry.key,
      kind: entry.kind,
      title: entry.title,
      url: current.gameRedirectFor(entry)?.url || entry.url,
      ...searchSummary(entry, counterpart),
    };
    const titles = current.gameTitlesFor(entry);
    if (titles.length) document.aliases = [...titles];
    if (entry.kind === "example" || entry.kind === "foundation")
      document.gameEngine = entry.data.engine;
    else if (entry.kind === "threejs-game") document.gameEngine = "Three.js";
    if (counterpart.title !== entry.title)
      document.alternateTitle = counterpart.title;
    if (!quick) {
      document.text = searchFields(entry);
      const otherText = searchFields(counterpart);
      if (otherText !== document.text) document.alternateText = otherText;
    }
    documents.push(document);
  }
  return Response.json({ version: 2, documents } satisfies SearchIndex);
}
