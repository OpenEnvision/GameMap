import type { CatalogGame } from "../lib/game-catalog.server";
import { GameCard } from "./game-card";

export function ResearchGameCard({
  entry,
  media,
  gameLink,
}: Extract<CatalogGame, { type: "research" }>) {
  const game = entry.data.game_access;
  return (
    <GameCard
      contentKey={entry.key}
      title={game.title}
      description={entry.description}
      descriptionLanguage={entry.descriptionLanguage}
      track={game.track}
      engine={game.engine}
      demo={game}
      gameLink={gameLink}
      recordUrl={entry.url}
      sourceUrl={`https://github.com/${entry.data.canonical_repo || entry.data.requested_repo}`}
      media={media}
      extraLink={{ label: "Build link evidence", url: game.source_url }}
    />
  );
}
