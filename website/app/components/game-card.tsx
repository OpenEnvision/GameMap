import { useState, type ReactNode } from "react";
import { CodeXml, Download, ExternalLink, Play } from "lucide-react";
import { Link, SourceLanguage, useSiteI18n } from "../lib/i18n";
import { publicAsset } from "../lib/catalog";
import type { LearningMedia } from "../../src/data/learningMedia";
import { chineseMessages, type Locale } from "../../content/locale";
import type { OriginalGameLink } from "../../content/models";
import { RatingSummary } from "./community";

const accessLabels = {
  playable: "Playable build",
  download: "Downloadable build",
  source: "Source link",
  reference: "Project reference",
} as const;

const accessGlyphs = {
  playable: Play,
  download: Download,
  source: CodeXml,
  reference: ExternalLink,
} as const;

export function GameCard({
  contentKey,
  id,
  title,
  description,
  descriptionLanguage,
  track,
  engine,
  demo,
  gameLink,
  makingOf = false,
  recordUrl,
  sourceUrl,
  media,
  extraLink,
  releaseDetails,
  compact = false,
  linkOnly = false,
}: {
  contentKey: string;
  id?: string;
  title: string;
  description: string;
  descriptionLanguage?: Locale;
  track: "2d" | "3d";
  engine: string;
  demo: { url: string; kind: "playable" | "download" | "source" | "reference" };
  gameLink?: OriginalGameLink;
  makingOf?: boolean;
  recordUrl?: string;
  sourceUrl?: string;
  media?: Pick<LearningMedia, "src" | "alt" | "width" | "height">;
  extraLink?: { label: string; title?: string; url: string };
  releaseDetails?: ReactNode;
  compact?: boolean;
  linkOnly?: boolean;
}) {
  const { t, locale } = useSiteI18n();
  const [failedImage, setFailedImage] = useState<string>();
  const image = media?.src === failedImage ? undefined : media;
  const access = gameLink ?? demo;
  const direct = Boolean(gameLink) || linkOnly;
  const caseUrl = !direct || makingOf ? recordUrl : undefined;
  const showAccessLink = !direct && !image;
  const showSource =
    !linkOnly && sourceUrl && (sourceUrl !== access.url || (!direct && image));
  const showExtra =
    !linkOnly &&
    extraLink &&
    (!direct || (extraLink.url !== access.url && extraLink.url !== sourceUrl));
  const referenceOnly = access.kind === "reference";
  const AccessGlyph = accessGlyphs[access.kind];
  const accessAction = t(
    referenceOnly
      ? "View project"
      : access.kind === "source"
        ? "View source"
        : access.kind === "playable"
          ? "Play the game"
          : "Get the game",
  );
  // Build-story labels come from the records; one without a translation stays
  // English on Chinese pages, so say so for screen readers.
  const extraEnglish =
    locale === "zh" &&
    !!extraLink &&
    !Object.hasOwn(chineseMessages, extraLink.label) &&
    !/\p{Script=Han}/u.test(extraLink.label);
  return (
    <article
      className={`example-card${compact ? " compact" : ""}`}
      id={id}
      data-content-ref={contentKey}
      data-game-track={track}
      data-access-kind={access.kind}
      data-direct-link={direct || undefined}
      data-cover-kind={image ? "gameplay" : undefined}
    >
      {image && (
        <a
          className="example-image"
          href={access.url}
          target="_blank"
          rel="noreferrer"
          aria-label={t(
            referenceOnly
              ? "View project reference for {title}"
              : access.kind === "source"
                ? "View source for {title}"
                : access.kind === "playable"
                  ? "Play {title}"
                  : "Download {title}",
            { title },
          )}
        >
          <img
            src={publicAsset(image.src)}
            alt={t(image.alt)}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            ref={(element) => {
              if (element?.complete && element.naturalWidth === 0)
                setFailedImage(image.src);
            }}
            onError={() => setFailedImage(image.src)}
          />
          <span className="image-action">
            <AccessGlyph
              size={13}
              fill={access.kind === "playable" ? "currentColor" : "none"}
              aria-hidden="true"
            />
            {accessAction}
          </span>
        </a>
      )}
      <div className="example-body">
        <div className="card-meta">
          <span className="card-spec">
            <span className="card-track">{track.toUpperCase()}</span>{" "}
            <span className="card-engine" title={engine}>
              {engine === "Not disclosed" ? t("Not disclosed") : engine}
            </span>{" "}
            <SourceLanguage english={descriptionLanguage === "en"} />
          </span>{" "}
          <span className="card-access" data-access={access.kind}>
            {!image && <AccessGlyph size={14} aria-hidden="true" />}
            {t(accessLabels[access.kind])}
          </span>
        </div>
        <h3>
          <a href={access.url} target="_blank" rel="noreferrer">
            {title}
          </a>
        </h3>
        <p lang={descriptionLanguage === "en" ? "en" : undefined}>
          {description}
        </p>
        {releaseDetails}
        {caseUrl && !direct && (
          <RatingSummary gameKey={contentKey} recordUrl={caseUrl} />
        )}
        {(showAccessLink || caseUrl || showSource || showExtra) && (
          <div className="example-links">
            {showAccessLink && (
              <a
                className="example-access-link"
                href={access.url}
                target="_blank"
                rel="noreferrer"
              >
                {accessAction}
              </a>
            )}
            {caseUrl && (
              <Link className="example-record-link" to={caseUrl} reloadDocument>
                {makingOf ? t("How it was built") : t("Complete record")}
              </Link>
            )}
            {showSource && (
              <a href={sourceUrl} target="_blank" rel="noreferrer">
                {t(
                  demo.kind === "reference"
                    ? "Project reference"
                    : "Project source",
                )}
              </a>
            )}
            {showExtra && (
              <a
                href={extraLink.url}
                target="_blank"
                rel="noreferrer"
                title={t(extraLink.title ?? extraLink.label)}
                lang={extraEnglish ? "en" : undefined}
              >
                {t(extraLink.label)}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
