import { staticThreejsGameplaySchema } from "./contracts";
import type { StaticThreejsGameplayMedia } from "./contracts";
import type { PageCover } from "../src/data/pageCovers";
import type { GameplayScreenshot } from "../src/data/gameplayScreenshots";

export function staticThreejsGameplayAttachments(
  topics: readonly { id: string }[],
  ledger: Record<string, unknown>,
  covers: Record<string, PageCover>,
  existing: Record<string, GameplayScreenshot>,
) {
  const known = new Set(topics.map(({ id }) => `threejs-game:${id}`));
  const pageCovers = { ...covers };
  const gameplay: Record<
    string,
    { media: StaticThreejsGameplayMedia; archivedPageCover?: PageCover }
  > = {};
  for (const [key, raw] of Object.entries(ledger)) {
    if (!known.has(key)) throw new Error(`Orphan static gameplay: ${key}`);
    if (Object.hasOwn(existing, key))
      throw new Error(`Duplicate gameplay attachment: ${key}`);
    const media = staticThreejsGameplaySchema.parse(raw);
    const archivedPageCover = pageCovers[key];
    gameplay[key] = {
      media,
      ...(archivedPageCover ? { archivedPageCover } : {}),
    };
    if (archivedPageCover) delete pageCovers[key];
  }
  return { pageCovers, gameplay };
}
