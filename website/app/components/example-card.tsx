import { url } from "../../content/site";
import type { CatalogGame } from "../lib/game-catalog.server";
import { useSiteI18n } from "../lib/i18n";
import { GameCard } from "./game-card";

// Keep actions short enough for a phone and localizable even when the
// creator's link title has only been published in English.
const tutorialActions = {
  "build-log": "Build story",
  prompt: "Creator prompt",
  disclosure: "AI disclosure source",
  tutorial: "Tutorial",
  quickstart: "Instructions",
};

type Game = Extract<CatalogGame, { type: "native" }>;

function GameAiDisclosure({
  game,
  gameUrl,
}: {
  game: NonNullable<Game["entry"]["disclosure"]>;
  gameUrl: string;
}) {
  const { t, locale } = useSiteI18n();

  const seen = new Set([gameUrl, game.evidence]);
  const otherReleases = (game.distribution || []).filter(({ url }) => {
    if (seen.has(url)) return false;
    seen.add(url);
    return true;
  });
  return (
    <details className="game-ai-disclosure">
      <summary>{t("How this game uses AI")}</summary>
      <p data-content-field="aiUse" lang={game.language}>
        {game.aiUse}
      </p>
      <div className="game-ai-evidence">
        {game.evidence === gameUrl ? (
          <span>{t("AI disclosure on the game page")}</span>
        ) : (
          <a href={game.evidence} target="_blank" rel="noreferrer">
            {game.evidenceIsSource
              ? t("AI disclosure and project source")
              : t("AI disclosure source")}
          </a>
        )}
      </div>
      {otherReleases.length > 0 && (
        <ul className="game-ai-distribution" aria-label={t("Distribution")}>
          {otherReleases.map((release) => {
            const label = t(release.platform);
            return (
              <li key={release.url}>
                <a href={release.url} target="_blank" rel="noreferrer">
                  {label}
                </a>
                {release.note && (
                  <span lang={locale === "zh" ? "en" : undefined}>
                    {release.note}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </details>
  );
}

export function ExampleCard({ entry: game, media, gameLink }: Game) {
  const { linkOnly, tutorial, disclosure } = game;
  return (
    <GameCard
      contentKey={game.key}
      id={game.id}
      title={game.title}
      description={game.description}
      descriptionLanguage={game.descriptionLanguage}
      track={game.track}
      engine={game.engine}
      demo={game.demo}
      gameLink={gameLink}
      makingOf={game.makingOf}
      recordUrl={linkOnly ? undefined : url.example(game.id)}
      sourceUrl={game.sourceUrl}
      media={media}
      linkOnly={linkOnly}
      releaseDetails={
        disclosure && gameLink ? (
          <GameAiDisclosure game={disclosure} gameUrl={gameLink.url} />
        ) : undefined
      }
      extraLink={
        tutorial && {
          label: game.projectReference
            ? "Project reference"
            : tutorial.kind
              ? tutorialActions[tutorial.kind]
              : tutorial.label,
          title: tutorial.label,
          url: tutorial.url,
        }
      }
    />
  );
}
