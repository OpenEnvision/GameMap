import {
  Fragment,
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Calendar,
  Gamepad2,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import { Link, SourceLanguage, useSiteI18n } from "../lib/i18n";
import type { ContentBlock, ContentEntry, Fact } from "../../content/models";
import {
  contentKinds,
  displayedGameDemo,
  hasGameMakingOf,
} from "../../content/models";
import {
  deduplicateGameLinks,
  linkEngineResources,
  normalizeGameUrl,
  selectWorkflowHighlightIndices,
  tokenizeStepWithSourceLinks,
  type GameReferenceInput,
  type InlineResourceTarget,
  type MergedGameReference,
} from "../../content/game-detail";
import { pages } from "../../content/site";
import { creatorScreenshots } from "../../content/creator-screenshots";
import { publicAsset } from "../../src/publicAsset";
import type { Resource } from "../../src/types";
import type { ResourceIdentity } from "../../src/data/resourceIdentities";
import {
  ActionGlyph,
  ActionLink,
  ContentBlockView,
  ContentLink,
  DisplayTitle,
  MediaPreview,
  RecordLandscape,
  catalogueCode,
  englishSource,
  heroActions,
  titleScale,
  type RecordOutlineItem,
} from "./content";

export type LinkedResourceInfo = {
  id: string;
  name: string;
  summary: string;
  category: string;
  resource: Resource;
  identity: ResourceIdentity | null;
};

export type RelatedGameCard = {
  key: string;
  url: string;
  title: string;
  engine: string;
  track: string;
  imageSrc: string | null;
  imageWidth?: number;
  imageHeight?: number;
};

type GameEntry =
  | ContentEntry<"example">
  | ContentEntry<"foundation">
  | ContentEntry<"threejs-game">;

function hostLabel(href: string) {
  try {
    const { hostname, pathname } = new URL(href);
    const host = hostname.replace(/^www\./, "");
    const owner = pathname.split("/")[1];
    return host === "github.com" && owner ? `${host}/${owner}` : host;
  } catch {
    return "";
  }
}

function resourceIdFromUrl(href: string) {
  const clean = href.split(/[?#]/)[0].replace(/\/+$/, "");
  return clean.split("/").pop() || "";
}

function trackBadge(entry: GameEntry): string | null {
  if (entry.kind === "threejs-game") {
    return entry.data.dimension ? entry.data.dimension.toUpperCase() : "3D";
  }
  const value: string | undefined = entry.data.track;
  if (!value) return null;
  return value === "world" ? "World" : value.toUpperCase();
}

const gameAccessIcons = {
  playable: "play",
  download: "download",
  source: "code",
  reference: "link",
} as const;

type TextContentBlock = Extract<
  ContentBlock,
  { type: "title" | "lead" | "text" }
>;

function referenceHeadingFor(
  field: GameReferenceInput["field"],
  blockLabel: string,
): string {
  switch (field) {
    case "tutorial":
      return blockLabel === "Project reference"
        ? "Project reference"
        : "Build story";
    case "evidence":
      return "Creator evidence";
    case "source":
      return blockLabel || "Project source";
    case "distribution":
      return "Distribution";
    case "demo":
      return blockLabel || "Play or run";
  }
}

function GameReferenceRow({ item }: { item: MergedGameReference }) {
  const { t } = useSiteI18n();
  const host = hostLabel(item.url);
  return (
    <section
      className={`game-dest-card is-${item.fields[0]}`}
      data-content-field={item.fields[0]}
    >
      <div className="game-dest-head">
        <h3 className="game-dest-kicker">
          <ActionGlyph icon={item.icon} />
          <span>{t(item.heading)}</span>
        </h3>
      </div>

      <div className="game-dest-links">
        <div className="game-dest-link-row">
          <ContentLink href={item.url}>
            <span className="game-dest-link-text">{t(item.label)}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </ContentLink>
          {host && (
            <span className="game-dest-host" translate="no">
              {host}
            </span>
          )}
        </div>
        {item.notes.map((note, index) => {
          const rendered = t(note.text);
          return (
            <p
              key={`${item.key}-note-${index}`}
              className="game-dest-note"
              lang={
                note.language === "zh" || rendered !== note.text
                  ? undefined
                  : "en"
              }
            >
              {rendered}
            </p>
          );
        })}
      </div>
    </section>
  );
}

function StepHighlightItem({
  text,
  sourceUrl,
}: {
  text: string;
  sourceUrl?: string;
}) {
  const segments = tokenizeStepWithSourceLinks(text, sourceUrl);
  return (
    <li>
      {segments.map((segment, index) =>
        segment.type === "file" ? (
          <a
            key={`${index}-${segment.text}`}
            className="game-step-file-link"
            href={segment.href}
            target="_blank"
            rel="noreferrer"
          >
            <code>{segment.text}</code>
          </a>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        ),
      )}
    </li>
  );
}

function ProvenanceFacts({ items }: { items: Fact[] }) {
  const { t } = useSiteI18n();
  return (
    <dl className="game-facts-grid">
      {items.map((item, index) => (
        <div
          key={`${item.label}-${index}`}
          className={item.type === "group" ? "is-group" : undefined}
        >
          <dt>{t(item.label)}</dt>
          <dd>
            {item.type === "group" ? (
              <ProvenanceFacts items={item.items} />
            ) : item.type === "link" ? (
              <ContentLink href={item.url}>
                <span>{item.url}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </ContentLink>
            ) : (
              <span
                className={
                  /sha-?256|hash/i.test(item.label)
                    ? "game-mono-value"
                    : undefined
                }
              >
                {t(item.value)}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function GameSectionHeader({
  index,
  title,
  count,
  id,
}: {
  index: number;
  title: string;
  count?: string | number;
  id?: string;
}) {
  return (
    <div className="game-section-head">
      <span className="game-section-index" aria-hidden="true">
        {String(index).padStart(2, "0")}
      </span>
      <h2 id={id}>
        {title}
        {count !== undefined && (
          <span className="game-section-count">{count}</span>
        )}
      </h2>
    </div>
  );
}

export function GameDocument({
  entry,
  englishSteps = [],
  linkedResources = {},
  attributionTargets = [],
  relatedGames = [],
  hasCommunity = false,
  children,
}: {
  entry: GameEntry;
  englishSteps?: string[];
  linkedResources?: Record<string, LinkedResourceInfo>;
  attributionTargets?: string[];
  relatedGames?: RelatedGameCard[];
  hasCommunity?: boolean;
  children?: ReactNode;
}) {
  const { t } = useSiteI18n();
  const kind = contentKinds[entry.kind];
  const makingOf = hasGameMakingOf(entry);
  const collection = pages[kind.page];
  const track = trackBadge(entry);
  const code = catalogueCode(entry);
  const specHeadingId = useId();
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const expandButtonRef = useRef<HTMLButtonElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const subnavRef = useRef<HTMLElement>(null);

  const visibleBlocks = entry.blocks.filter(
    (block) => block.section !== "metadata",
  );
  const claimed = new Set<ContentBlock>();
  const take = (predicate: (block: ContentBlock) => boolean) => {
    const matched = visibleBlocks.filter(
      (block) => !claimed.has(block) && predicate(block),
    );
    matched.forEach((block) => claimed.add(block));
    return matched;
  };

  // 1. Intro (title + lead)
  const titleBlock = take((block) => block.type === "title")[0];
  const leadBlocks = take((block) => block.type === "lead");
  const headingText =
    titleBlock?.type === "title" ? titleBlock.value : entry.title;

  // 2. Media + direct screenshot provenance
  const mediaBlocks = take(
    (block) => block.type === "image" || block.type === "video",
  );
  const primaryImage = mediaBlocks.find(
    (block): block is Extract<ContentBlock, { type: "image" }> =>
      block.type === "image",
  );
  const primaryVideo = mediaBlocks.find(
    (block): block is Extract<ContentBlock, { type: "video" }> =>
      block.type === "video",
  );
  const extraMedia = mediaBlocks.filter(
    (block) => block !== primaryImage && block !== primaryVideo,
  );
  const creatorScreenshot =
    makingOf && !primaryImage && !primaryVideo
      ? creatorScreenshots[entry.id]
      : undefined;
  const creatorNote = creatorScreenshot
    ? take((block) => block.type === "text" && block.field === "aiUse")[0]
    : undefined;
  const mediaMetaBlocks = take((block) =>
    ["captureDate", "mediaReviewed", "originalImage"].includes(block.field),
  );

  // 3. At-a-glance facts
  const specFieldOrder = [
    "engine",
    ...(makingOf ? ["category"] : []),
    "attribution",
    "assetTools",
    "genres",
    "dimension",
  ];
  const heroSpecBlocks = specFieldOrder.flatMap((field) =>
    take(
      (block) =>
        block.field === field &&
        (block.type === "text" || block.type === "list"),
    ),
  );

  // Imported records repeat survey boilerplate in these fields; authored cases publish their own.
  if (!makingOf) {
    take(
      (block) =>
        block.field === "aiUse" ||
        block.field === "steps" ||
        block.field === "category",
    );
  }

  // 4. Making-of build narrative & workflow highlights
  const aiUseBlock = take(
    (block) => block.field === "aiUse" && block.type === "text",
  )[0];
  const stepsBlock = take(
    (block) => block.field === "steps" && block.type === "list",
  )[0];

  // 5. External reference links (demo, source, tutorial, evidence, distribution)
  const linkFields = [
    "source",
    "tutorial",
    "evidence",
    "distribution",
    "demo",
  ] as const;
  const linkBlocksByField = new Map<
    (typeof linkFields)[number],
    ContentBlock[]
  >();
  for (const field of linkFields) {
    linkBlocksByField.set(
      field,
      take(
        (block) =>
          block.field === field &&
          (block.type === "links" ||
            (block.type === "text" && entry.kind !== "threejs-game")),
      ),
    );
  }

  // 6. Related resources fold cleanly into At a glance (Engine inline links + compact Tools chips)
  const resourceIdsBlock = take(
    (block) => block.field === "resourceIds" && block.type === "links",
  )[0];

  // Remaining structured blocks (primarily Three.js technical facts)
  const remainingBlocks = take(() => true);

  // Primary Hero CTA only — secondary external links stay once in the body below.
  const demoIcon =
    entry.kind === "threejs-game"
      ? "play"
      : gameAccessIcons[displayedGameDemo(entry.data.demo).kind];
  const allHeroActions = heroActions(entry, t).map((action) =>
    entry.kind !== "threejs-game" && action.href === entry.data.demo.url
      ? { ...action, icon: demoIcon }
      : action,
  );
  if (primaryVideo) {
    const playFirst =
      entry.kind !== "threejs-game" &&
      entry.data.demo.kind === "playable" &&
      allHeroActions[0]?.href === entry.data.demo.url;
    allHeroActions.splice(playFirst ? 1 : 0, 0, {
      href: "#record-media-stage",
      label: t("Watch the recording"),
      icon: "play",
    });
  }
  const primaryAction = allHeroActions[0];
  const recordingAction =
    primaryVideo && primaryAction?.href !== "#record-media-stage"
      ? allHeroActions.find((action) => action.href === "#record-media-stage")
      : undefined;

  // Deduplicate all external links across Hero + Body so every URL appears once.
  const referenceInputs: GameReferenceInput[] = [];
  const textOnlyReferences: TextContentBlock[] = [];
  for (const field of linkFields) {
    const blocks = linkBlocksByField.get(field) || [];
    for (const block of blocks) {
      if (block.type === "links") {
        const icon =
          field === "demo"
            ? demoIcon
            : field === "source"
              ? "code"
              : field === "distribution"
                ? "link"
                : "book";
        for (const item of block.items) {
          referenceInputs.push({
            field,
            heading: referenceHeadingFor(field, block.label),
            label: item.label,
            url: item.url,
            note: item.note,
            noteLanguage: item.noteLanguage,
            icon,
          });
        }
      } else if (block.type === "text") {
        textOnlyReferences.push(block);
      }
    }
  }
  const { heroNotes, references: uniqueReferences } = deduplicateGameLinks(
    primaryAction?.href,
    referenceInputs,
  );

  // Resource links fold into At a glance: skip items already linked by attribution,
  // auto-link matching engines inside Engine, and keep any extra tools as compact chips.
  const attributionResourceIds = new Set(
    attributionTargets
      .filter((href) => href.includes("/resources/"))
      .map(resourceIdFromUrl),
  );
  const allResourceItems: InlineResourceTarget[] =
    resourceIdsBlock?.type === "links"
      ? resourceIdsBlock.items.map((item) => {
          const id = resourceIdFromUrl(item.url);
          return {
            id,
            label: item.label,
            url: item.url,
            name: linkedResources[id]?.name,
          };
        })
      : [];
  const resourceCandidates = allResourceItems.filter(
    (item) => !attributionResourceIds.has(item.id),
  );
  const engineBlock = heroSpecBlocks.find(
    (block): block is TextContentBlock =>
      block.field === "engine" && block.type === "text",
  );
  const engineLinkResult = linkEngineResources(
    engineBlock?.value || "",
    resourceCandidates,
  );
  const extraToolResources = resourceCandidates.filter(
    (item) => !engineLinkResult.linkedUrls.has(normalizeGameUrl(item.url)),
  );

  // Filter workflow steps to high-signal highlights using canonical English indices
  const highlightSteps =
    stepsBlock?.type === "list"
      ? selectWorkflowHighlightIndices(
          englishSteps.length === stepsBlock.items.length
            ? englishSteps
            : stepsBlock.items,
        ).map((index) => stepsBlock.items[index])
      : [];
  const sourceRepoUrl =
    entry.kind === "threejs-game"
      ? entry.data.repository_url
      : entry.data.source.url;

  const hasBodyDetails = Boolean(
    aiUseBlock ||
    highlightSteps.length > 0 ||
    uniqueReferences.length > 0 ||
    textOnlyReferences.length > 0 ||
    remainingBlocks.length > 0,
  );
  const bodySectionTitle = makingOf
    ? t("How it was built")
    : entry.kind === "threejs-game"
      ? t("Details")
      : t("Links & source");

  // Consolidated section numbers: 01 Build / Details, 02 Ratings & discussion
  let sectionNo = 0;
  const detailsNo = hasBodyDetails ? ++sectionNo : 0;
  const communityNo = hasCommunity ? ++sectionNo : 0;

  const outline: RecordOutlineItem[] = [
    { id: "record-intro", label: t("Overview") },
    ...(hasBodyDetails
      ? [{ id: "record-guidance", label: bodySectionTitle }]
      : []),
    ...(hasCommunity
      ? [{ id: "community", label: t("Ratings & discussion") }]
      : []),
    ...(relatedGames.length > 0
      ? [{ id: "record-related", label: t("More game examples") }]
      : []),
  ];

  // Scroll spy for section navigation
  const outlineKey = outline.map((item) => item.id).join(" ");
  const [active, setActive] = useState<string>("record-intro");
  const [heroPast, setHeroPast] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const ids = outlineKey.split(" ");
    const bar = subnavRef.current?.closest(".game-subnav");
    let stickyTop = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const heroBottom = heroRef.current?.getBoundingClientRect().bottom ?? 999;
      setHeroPast(heroBottom <= stickyTop + 1);
      const line = window.innerHeight * 0.36;
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 6;
      let current = ids[0];
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top === undefined) continue;
        if (top <= line || (atEnd && top < window.innerHeight)) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      stickyTop = bar ? parseFloat(getComputedStyle(bar).top) : 0;
      schedule();
    };
    resize();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
    };
  }, [outlineKey]);

  useEffect(() => {
    const nav = subnavRef.current;
    const tab = nav?.querySelector('[aria-current="location"]');
    if (!nav || !tab || nav.scrollWidth <= nav.clientWidth) return;
    const bounds = nav.getBoundingClientRect();
    const selected = tab.getBoundingClientRect();
    if (selected.left < bounds.left)
      nav.scrollLeft += selected.left - bounds.left;
    else if (selected.right > bounds.right)
      nav.scrollLeft += selected.right - bounds.right;
  }, [active]);

  useEffect(() => {
    if (lightboxOpen) lightboxRef.current?.showModal();
  }, [lightboxOpen]);

  const engineText = engineBlock?.value;

  return (
    <article
      id={entry.url.split("#")[1]}
      className={`content-record content-${entry.kind} game-doc`}
      data-content-key={entry.key}
      data-content-kind={entry.kind}
    >
      {/* Game overview and media stage */}
      <header
        ref={heroRef}
        id="record-intro"
        className="game-hero"
        data-has-media={primaryImage || primaryVideo ? "true" : "false"}
      >
        <div className="game-hero-backdrop" aria-hidden="true">
          {primaryImage ? (
            <img
              className="game-hero-aura"
              src={publicAsset(primaryImage.src)}
              alt=""
              decoding="async"
            />
          ) : (
            <span className="game-hero-grid" />
          )}
        </div>

        <div className="game-wrap game-hero-inner">
          <div className="game-hero-bar">
            <nav
              className="content-breadcrumb game-breadcrumb"
              aria-label={t("Breadcrumb")}
            >
              <Link to={collection.path}>
                <ArrowLeft size={15} aria-hidden="true" />
                <span>{t(collection.title)}</span>
              </Link>
            </nav>

            <div className="game-telemetry">
              <span className="kicker game-kind-badge">{t(kind.label)}</span>
              {track && <span className="game-track-pill">{track}</span>}
              <SourceLanguage
                partial={entry.descriptionLanguage !== "en"}
                english={englishSource(entry)}
              />
              <span className="game-catalogue-code" translate="no">
                {code}
              </span>
            </div>
          </div>

          <div className="game-masthead">
            <h1
              className={`content-title game-title ${titleScale(headingText)}`}
              lang={titleBlock?.language === "en" ? "en" : undefined}
              data-content-field={titleBlock?.field || "title"}
            >
              <DisplayTitle text={headingText} />
            </h1>
            {leadBlocks.map((block, index) => (
              <p
                key={`${block.field}-${index}`}
                className="content-lead game-lead"
                lang={block.language === "en" ? "en" : undefined}
                data-content-field={block.field}
              >
                {block.type === "lead" ? block.value : ""}
              </p>
            ))}
          </div>

          <div className="game-stage" id="record-media-stage">
            <div className="game-stage-media">
              {primaryImage ? (
                <figure
                  className="game-media-frame"
                  data-content-field={primaryImage.field}
                >
                  <div className="game-media-canvas">
                    <img
                      src={publicAsset(primaryImage.src)}
                      alt={primaryImage.alt}
                      width={primaryImage.width}
                      height={primaryImage.height}
                      decoding="async"
                      fetchPriority="high"
                    />
                  </div>
                  <figcaption className="game-media-caption">
                    <span className="game-media-caption-copy">
                      <span className="game-media-caption-text">
                        {t(primaryImage.label)}
                      </span>
                      {(primaryImage.source || primaryImage.credit) && (
                        <span className="game-media-credit">
                          {primaryImage.source ? (
                            <ContentLink href={primaryImage.source}>
                              {primaryImage.credit
                                ? t(primaryImage.credit)
                                : t("Image source")}
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </ContentLink>
                          ) : (
                            t(primaryImage.credit || "")
                          )}
                        </span>
                      )}
                    </span>
                    <button
                      ref={expandButtonRef}
                      type="button"
                      className="game-media-expand"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={t("Inspect screenshot")}
                      aria-haspopup="dialog"
                    >
                      <Maximize2 size={15} aria-hidden="true" />
                      <span>{t("Inspect screenshot")}</span>
                    </button>
                  </figcaption>
                </figure>
              ) : primaryVideo ? (
                <figure
                  className="game-media-frame is-video"
                  data-content-field={primaryVideo.field}
                >
                  <MediaPreview block={primaryVideo} />
                </figure>
              ) : creatorScreenshot && creatorNote?.type === "text" ? (
                <section
                  className="game-creator-note"
                  data-content-field={creatorNote.field}
                >
                  <h2>
                    <Layers size={21} aria-hidden="true" />
                    {t("AI assistance in this project")}
                  </h2>
                  <p lang={creatorNote.language}>{creatorNote.value}</p>
                  <ContentLink href={creatorScreenshot}>
                    {t("View the creator’s screenshot")}{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </ContentLink>
                </section>
              ) : (
                <div className="game-blueprint-stage" aria-hidden="true">
                  <RecordLandscape />
                  <div className="game-blueprint-hud">
                    <span className="game-blueprint-tag">
                      <Gamepad2 size={14} aria-hidden="true" />
                      <span>{t("No gameplay screenshot archived yet")}</span>
                    </span>
                    <div className="game-blueprint-meta">
                      {engineText && <span>{engineText}</span>}
                      {track &&
                        (!engineText ||
                          !new RegExp(`\\b${track}\\b`, "i").test(
                            engineText,
                          )) && <span>{track}</span>}
                      <span>{code}</span>
                    </div>
                  </div>
                </div>
              )}

              {mediaMetaBlocks.length > 0 && (
                <div className="game-media-meta">
                  {mediaMetaBlocks.map((block, index) =>
                    block.type === "text" ? (
                      <div
                        key={`${block.field}-${index}`}
                        className="game-media-meta-item"
                        data-content-field={block.field}
                      >
                        <Calendar size={12} aria-hidden="true" />
                        <span className="game-media-meta-label">
                          {t(block.label || "")}
                        </span>
                        <span
                          className="game-media-meta-value"
                          lang={block.language === "en" ? "en" : undefined}
                        >
                          {t(block.value)}
                        </span>
                      </div>
                    ) : block.type === "links" ? (
                      <div
                        key={`${block.field}-${index}`}
                        className="game-media-meta-item is-link"
                        data-content-field={block.field}
                      >
                        {block.items.map((item, itemIndex) => (
                          <ContentLink
                            key={`${itemIndex}-${item.url}`}
                            href={item.url}
                          >
                            <span>{t(item.label)}</span>
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </ContentLink>
                        ))}
                      </div>
                    ) : null,
                  )}
                </div>
              )}

              {extraMedia.length > 0 && (
                <div className="game-extra-media">
                  {extraMedia.map((block, index) => (
                    <ContentBlockView
                      key={`${block.field}-${index}`}
                      block={block}
                      heading="h2"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Single primary action + At-a-glance specs with integrated tool links */}
            <aside className="game-console" aria-labelledby={specHeadingId}>
              <div className="game-console-top">
                {primaryAction && (
                  <div className="game-console-actions">
                    <ActionLink
                      href={primaryAction.href}
                      className="button button-primary game-cta-primary"
                    >
                      <ActionGlyph icon={primaryAction.icon} />
                      <span>{primaryAction.label}</span>
                      <ArrowUpRight
                        size={16}
                        className="game-cta-arrow"
                        aria-hidden="true"
                      />
                    </ActionLink>
                    {recordingAction && (
                      <ActionLink
                        href={recordingAction.href}
                        className="game-cta-secondary"
                      >
                        <ActionGlyph icon={recordingAction.icon} />
                        <span>{recordingAction.label}</span>
                      </ActionLink>
                    )}
                    {heroNotes.map((note, index) => {
                      const rendered = t(note.text);
                      return (
                        <p
                          key={`hero-note-${index}`}
                          className="game-cta-note"
                          lang={
                            note.language === "zh" || rendered !== note.text
                              ? undefined
                              : "en"
                          }
                        >
                          {rendered}
                        </p>
                      );
                    })}
                  </div>
                )}

                <div className="game-console-specs">
                  <div className="game-console-specs-head">
                    <h2 id={specHeadingId} className="game-console-label">
                      {t("At a glance")}
                    </h2>
                  </div>

                  <dl className="game-spec-list">
                    {heroSpecBlocks.map((block, index) => (
                      <div
                        key={`${block.field}-${index}`}
                        className={`game-spec-row is-${block.type}`}
                        data-content-field={block.field}
                      >
                        <dt>{t(block.label || "")}</dt>
                        <dd lang={block.language === "en" ? "en" : undefined}>
                          {block.field === "engine" && block.type === "text" ? (
                            engineLinkResult.segments.map((segment, segIdx) =>
                              segment.type === "link" ? (
                                <span
                                  key={`${segIdx}-${segment.url}`}
                                  className="game-spec-engine-link"
                                >
                                  <ContentLink href={segment.url}>
                                    {segment.text}
                                  </ContentLink>
                                </span>
                              ) : (
                                <Fragment key={segIdx}>
                                  {t(segment.text)}
                                </Fragment>
                              ),
                            )
                          ) : block.type === "list" ? (
                            <ul className="game-spec-chips">
                              {block.items.map((item, itemIndex) => {
                                const to =
                                  block.field === "attribution" &&
                                  attributionTargets[itemIndex];
                                return (
                                  <li key={`${itemIndex}-${item}`}>
                                    {to ? (
                                      <Link to={to}>{t(item)}</Link>
                                    ) : (
                                      t(item)
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          ) : block.type === "text" ? (
                            t(block.value)
                          ) : null}
                        </dd>
                      </div>
                    ))}
                    {extraToolResources.length > 0 && (
                      <div
                        className="game-spec-row is-list"
                        data-content-field="resourceIds"
                      >
                        <dt>{t("Tools")}</dt>
                        <dd>
                          <ul className="game-spec-chips">
                            {extraToolResources.map((item) => (
                              <li key={item.id}>
                                <ContentLink href={item.url}>
                                  {t(item.label)}
                                </ContentLink>
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    )}
                    {track && entry.kind !== "threejs-game" && (
                      <div className="game-spec-row is-track">
                        <dt>{t("Track")}</dt>
                        <dd>{track}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Slim section navigation (no duplicate Play button) */}
      {outline.length > 1 && (
        <div
          className={`game-subnav${heroPast ? " is-stuck" : ""}`}
          data-stuck={heroPast || undefined}
        >
          <div className="game-wrap game-subnav-inner">
            <nav
              ref={subnavRef}
              className="game-subnav-nav"
              aria-label={t("On this record")}
            >
              {outline.map((item, idx) => {
                const isTop = item.id === "record-intro";
                const isActive = active === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`game-subnav-link${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <span className="game-subnav-num" aria-hidden="true">
                      {isTop ? (
                        <ArrowUp size={12} strokeWidth={2.25} />
                      ) : item.id === "record-related" ? (
                        <ArrowRight size={12} />
                      ) : (
                        String(idx).padStart(2, "0")
                      )}
                    </span>
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Consolidated reading sections */}
      <div className="game-wrap game-sections">
        {/* SECTION 01: Build notes, unique highlights, and deduplicated links */}
        {hasBodyDetails && (
          <section
            className="game-section game-workflow record-section record-guidance"
            id="record-guidance"
            aria-labelledby="game-workflow-heading"
          >
            <GameSectionHeader
              index={detailsNo}
              id="game-workflow-heading"
              title={bodySectionTitle}
            />

            {(aiUseBlock ||
              highlightSteps.length > 0 ||
              uniqueReferences.length > 0 ||
              textOnlyReferences.length > 0) && (
              <div className="game-ledger">
                {aiUseBlock && aiUseBlock.type === "text" && (
                  <section
                    className="game-dest-card is-narrative"
                    data-content-field={aiUseBlock.field}
                  >
                    <div className="game-dest-head">
                      <h3 className="game-dest-kicker">
                        <span>{t(aiUseBlock.label || "")}</span>
                      </h3>
                    </div>
                    <p
                      className="game-narrative-copy"
                      lang={aiUseBlock.language === "en" ? "en" : undefined}
                    >
                      {t(aiUseBlock.value)}
                    </p>
                  </section>
                )}

                {highlightSteps.length > 0 && (
                  <section
                    className="game-dest-card is-highlights"
                    data-content-field="steps"
                  >
                    <div className="game-dest-head">
                      <h3 className="game-dest-kicker">
                        <span>{t("What’s worth inspecting")}</span>
                      </h3>
                    </div>
                    <ul
                      className="game-highlights-list"
                      lang={stepsBlock?.language === "en" ? "en" : undefined}
                    >
                      {highlightSteps.map((step, index) => (
                        <StepHighlightItem
                          key={`${index}-${step}`}
                          text={t(step)}
                          sourceUrl={sourceRepoUrl}
                        />
                      ))}
                    </ul>
                  </section>
                )}

                {uniqueReferences.map((item) => (
                  <GameReferenceRow key={item.key} item={item} />
                ))}

                {textOnlyReferences.map((block, index) => (
                  <section
                    key={`${block.field}-text-${index}`}
                    className={`game-dest-card is-${block.field}`}
                    data-content-field={block.field}
                  >
                    <div className="game-dest-head">
                      <h3 className="game-dest-kicker">
                        <span>{t(block.label || "")}</span>
                      </h3>
                    </div>
                    <p
                      className="game-dest-note"
                      lang={block.language === "en" ? "en" : undefined}
                    >
                      {t(block.value)}
                    </p>
                  </section>
                ))}
              </div>
            )}

            {remainingBlocks.length > 0 && (
              <div className="game-tech-grid">
                {remainingBlocks.map((block, index) =>
                  block.type === "facts" ? (
                    <section
                      key={`${block.field}-${index}`}
                      className="game-tech-card"
                      data-content-field={block.field}
                    >
                      <h3 className="game-card-title">{t(block.label)}</h3>
                      <ProvenanceFacts items={block.items} />
                    </section>
                  ) : (
                    <div
                      key={`${block.field}-${index}`}
                      className="game-tech-card"
                    >
                      <ContentBlockView block={block} heading="h3" />
                    </div>
                  ),
                )}
              </div>
            )}
          </section>
        )}

        {/* SECTION 02: Compact Ratings & Discussion */}
        {isValidElement(children)
          ? cloneElement(children as ReactElement<{ sectionIndex?: number }>, {
              sectionIndex: communityNo || undefined,
            })
          : children}

        {/* KEEP EXPLORING — RELATED GAMES */}
        {relatedGames.length > 0 && (
          <section
            id="record-related"
            className="game-section game-more"
            aria-labelledby="game-more-heading"
          >
            <div className="game-more-head">
              <div>
                <span className="kicker">{t("Keep exploring")}</span>
                <h2 id="game-more-heading">{t("More game examples")}</h2>
              </div>
              <Link to={collection.path} className="inline-link game-more-all">
                <span>{t("Browse all games")}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="game-more-grid">
              {relatedGames.map((item) => (
                <article
                  key={item.key}
                  className="game-more-card"
                  data-content-ref={item.key}
                >
                  <Link
                    to={item.url}
                    className="game-more-link"
                    title={item.title}
                  >
                    <div className="game-more-media">
                      {item.imageSrc ? (
                        <img
                          src={publicAsset(item.imageSrc)}
                          alt=""
                          width={item.imageWidth || 640}
                          height={item.imageHeight || 360}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <span className="game-more-placeholder" />
                      )}
                    </div>
                    <div className="game-more-body">
                      <h3>
                        <span>{item.title}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </h3>
                      <div className="game-more-meta">
                        {item.engine && (
                          <span className="game-more-engine">
                            {item.engine}
                          </span>
                        )}
                        {item.track && (
                          <span className="game-more-track">{item.track}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      {lightboxOpen && primaryImage && (
        <dialog
          ref={lightboxRef}
          className="game-lightbox"
          aria-label={headingText}
          onClose={() => {
            setLightboxOpen(false);
            expandButtonRef.current?.focus({ preventScroll: true });
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              event.currentTarget.close();
            }
          }}
        >
          <div className="game-lightbox-shell">
            <div className="game-lightbox-bar">
              <span className="game-lightbox-title">{headingText}</span>
              <button
                type="button"
                className="game-lightbox-close"
                onClick={() => lightboxRef.current?.close()}
                aria-label={t("Close preview")}
              >
                <X size={18} aria-hidden="true" />
                <span>{t("Close preview")}</span>
              </button>
            </div>
            <div className="game-lightbox-stage">
              <img
                src={publicAsset(primaryImage.src)}
                alt={primaryImage.alt}
                width={primaryImage.width}
                height={primaryImage.height}
              />
            </div>
            <p className="game-lightbox-caption">{t(primaryImage.label)}</p>
          </div>
        </dialog>
      )}
    </article>
  );
}
