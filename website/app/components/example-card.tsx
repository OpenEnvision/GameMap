import { url } from "../../content/site";
import type { LearningMedia } from "../../src/data/learningMedia";
import type { LearningPath } from "../../src/data/learningTypes";
import type { Locale } from "../../content/locale";
import {
  isThreejsaiReference,
  type OriginalGameLink,
} from "../../content/models";
import { GameCard } from "./game-card";

export function ExampleCard({
  game,
  compact = false,
  media,
  descriptionLanguage,
  gameLink,
}: {
  game: LearningPath;
  compact?: boolean;
  media?: LearningMedia;
  descriptionLanguage?: Locale;
  gameLink?: OriginalGameLink;
}) {
  const linkOnly = isThreejsaiReference(game);
  return (
    <GameCard
      contentKey={`${game.category === "foundation" ? "foundation" : "example"}:${game.id}`}
      id={game.id}
      title={game.title}
      description={game.description}
      descriptionLanguage={descriptionLanguage}
      track={game.track}
      engine={game.engine}
      demo={game.demo}
      gameLink={gameLink}
      recordUrl={linkOnly ? undefined : url.example(game.id)}
      sourceUrl={linkOnly ? undefined : game.source.url}
      media={media}
      compact={compact}
      linkOnly={linkOnly}
      extraLink={
        linkOnly
          ? undefined
          : {
              label: compact ? "Build story" : game.tutorial.label,
              url: game.tutorial.url,
            }
      }
    />
  );
}
