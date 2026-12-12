import { Fragment, useEffect, useId, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Clapperboard,
  CodeXml,
  Download,
  Play,
} from "lucide-react";
import { Link, useSiteI18n, SourceLanguage } from "../lib/i18n";
import type {
  ContentBlock,
  ContentEntry,
  ContentKind,
  ContentSection,
  Fact,
} from "../../content/models";
import {
  contentKinds,
  hasGameMakingOf,
  originalGameLink,
} from "../../content/models";
import {
  agentActions,
  agentConnectionFacts,
  agentConnections,
} from "../../content/agent-presentation";
import { groupRecordings } from "../../content/media";
import { pages } from "../../content/site";
import { guideLibrary } from "../../content/guide-library";
import type { Resource } from "../../src/types";
import { publicAsset } from "../../src/publicAsset";
import { pillars } from "../lib/pillars";
import { typeLabels } from "../lib/catalog";
import { PixelIcon } from "./home/pixel-icon";
import { researchQuery } from "../lib/research-catalog";
import { researchReadiness } from "../../content/research-browser";
import {
  researchSnapshotKind,
  researchVersionLabels,
} from "../../content/research-evidence";

export function researchReturnPath(state: unknown) {
  if (!state || typeof state !== "object" || !("researchSearch" in state))
    return undefined;
  const search = state.researchSearch;
  if (
    typeof search !== "string" ||
    !search.startsWith("?") ||
    search.includes("#")
  )
    return undefined;
  const query = researchQuery(new URLSearchParams(search));
  return query.size ? `${pages.research.path}?${query}` : undefined;
}

export function ContentLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  if (href.startsWith("/") && href.split(/[?#]/)[0].endsWith("/"))
    return <Link to={href}>{children}</Link>;
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
export function MediaPreview({
  block,
}: {
  block: Extract<ContentBlock, { type: "video" }>;
}) {
  const { t } = useSiteI18n();
  return (
    <div
      className={`media-preview${block.mobile ? " has-mobile-preview" : ""}`}
    >
      <video
        className="preview-desktop"
        style={{ aspectRatio: block.aspectRatio }}
        controls
        playsInline
        preload="none"
        poster={block.poster ? publicAsset(block.poster) : undefined}
        src={publicAsset(block.src)}
        aria-label={block.label}
      >
        {t("Your browser does not support this preview.")}
      </video>
      {block.mobile && (
        <video
          className="preview-mobile"
          style={{ aspectRatio: block.mobile.aspectRatio }}
          controls
          playsInline
          preload="none"
          poster={publicAsset(block.mobile.poster)}
          src={publicAsset(block.mobile.src)}
          aria-label={`${block.label} — ${t("mobile preview")}`}
        >
          {t("Your browser does not support this preview.")}
        </video>
      )}
    </div>
  );
}
function Facts({ items }: { items: Fact[] }) {
  const { t } = useSiteI18n();
  return (
    <dl className="metadata-facts">
      {items.map((item, index) => (
        <div key={`${item.label}-${index}`}>
          <dt>{t(item.label)}</dt>
          <dd>
            {item.type === "group" ? (
              <Facts items={item.items} />
            ) : item.type === "link" ? (
              <ContentLink href={item.url}>
                {/^\/(?!\/)/.test(item.url)
                  ? t("Open related record")
                  : item.url}
              </ContentLink>
            ) : (
              t(item.value)
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
export function ContentBlockView({
  block,
  heading = "h1",
}: {
  block: ContentBlock;
  heading?: "h1" | "h2" | "h3";
}) {
  const { t } = useSiteI18n(),
    Heading = heading,
    Subheading = heading === "h1" ? "h2" : heading === "h2" ? "h3" : "h4";
  const language = block.language === "en" ? "en" : undefined;
  switch (block.type) {
    case "title":
      return (
        <Heading
          className="content-title"
          lang={language}
          data-content-field={block.field}
        >
          {block.value}
        </Heading>
      );
    case "lead":
      return (
        <p
          className="content-lead"
          lang={language}
          data-content-field={block.field}
        >
          {block.value}
        </p>
      );
    case "text":
      return (
        <section className="content-field" data-content-field={block.field}>
          <Subheading>{t(block.label || "")}</Subheading>
          <p lang={language}>{t(block.value)}</p>
        </section>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <section className="content-field" data-content-field={block.field}>
          <Subheading>{t(block.label)}</Subheading>
          <List lang={language}>
            {block.items.map((item, index) => (
              <li key={`${index}-${item}`}>{t(item)}</li>
            ))}
          </List>
        </section>
      );
    }
    case "links":
      return (
        <section className="content-field" data-content-field={block.field}>
          <Subheading>{t(block.label)}</Subheading>
          <ul className="content-links">
            {block.items.map((item, index) => (
              <li key={`${index}-${item.url}`}>
                <ContentLink href={item.url}>
                  {t(item.label)}
                  <ArrowUpRight size={13} />
                </ContentLink>
                {item.note && (
                  <p
                    lang={
                      item.noteLanguage === "zh" || t(item.note) !== item.note
                        ? "zh-CN"
                        : "en"
                    }
                  >
                    {t(item.note)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      );
    case "image":
      return (
        <figure className="content-image" data-content-field={block.field}>
          <img
            src={publicAsset(block.src)}
            alt={block.alt}
            width={block.width}
            height={block.height}
            loading="lazy"
          />
          <figcaption>
            <span>{t(block.label)}</span>
            {block.source ? (
              <ContentLink href={block.source}>
                {block.credit ? t(block.credit) : t("Image source")}
                <ArrowUpRight size={12} />
              </ContentLink>
            ) : (
              block.credit && <span>{t(block.credit)}</span>
            )}
          </figcaption>
        </figure>
      );
    case "facts":
      return (
        <section className="content-field" data-content-field={block.field}>
          <Subheading>{t(block.label)}</Subheading>
          <Facts items={block.items} />
        </section>
      );
    case "video":
      return (
        <figure className="content-video" data-content-field={block.field}>
          <MediaPreview block={block} />
        </figure>
      );
    default: {
      const unreachable: never = block;
      throw new Error(
        `Unregistered content block: ${JSON.stringify(unreachable)}`,
      );
    }
  }
}
/** Reader sections in page order; "metadata" blocks stay in the manifest only. */
const readerSections = [
  "intro",
  "media",
  "guidance",
  "resources",
  "provenance",
] as const;
type ReaderSection = (typeof readerSections)[number];
const sectionLabels: Record<ReaderSection, string> = {
  intro: "Overview",
  media: "Media",
  guidance: "Details",
  resources: "Links & resources",
  provenance: "Sources & evidence",
};
export function sectionOf(block: ContentBlock): ContentSection {
  return block.type === "title" || block.type === "lead"
    ? "intro"
    : block.type === "image" || block.type === "video"
      ? "media"
      : block.section || (block.type === "links" ? "resources" : "guidance");
}
export function englishSource(entry: ContentEntry) {
  return (
    entry.descriptionLanguage === "en" ||
    entry.blocks.some(
      (block) =>
        block.section !== "metadata" &&
        ((block.type === "links" &&
          block.items.some(
            (item) => item.note && item.noteLanguage === "en",
          )) ||
          (block.language === "en" &&
            ((block.type === "text" && block.value.length > 60) ||
              (block.type === "list" &&
                block.items.some((item) => item.length > 60))))),
    )
  );
}
export function ContentDocument({
  entry,
  heading = "h1",
}: {
  entry: ContentEntry;
  heading?: "h1" | "h2" | "h3";
}) {
  const { t } = useSiteI18n(),
    anchor = entry.url.split("#")[1];
  const sections = readerSections
    .map((section) => ({
      section,
      blocks: entry.blocks.filter((block) => sectionOf(block) === section),
    }))
    .filter(({ blocks }) => blocks.length > 0);
  const outline = heading === "h1" && sections.length >= 3;
  return (
    <article
      id={anchor}
      className={`content-record content-${entry.kind}`}
      data-content-key={entry.key}
      data-content-kind={entry.kind}
    >
      <span className="eyebrow">{t(contentKinds[entry.kind].label)}</span>
      <SourceLanguage
        partial={entry.descriptionLanguage !== "en"}
        english={englishSource(entry)}
      />
      {outline && (
        <nav className="record-outline" aria-label={t("On this record")}>
          {sections.map(({ section }) => (
            <a key={section} href={`#record-${section}`}>
              {t(sectionLabels[section])}
            </a>
          ))}
        </nav>
      )}
      {sections.map(({ section, blocks }) => (
        <div
          className={`record-section record-${section}`}
          id={outline ? `record-${section}` : undefined}
          key={section}
        >
          {blocks.map((block, index) => (
            <ContentBlockView
              key={`${block.field}-${index}`}
              block={block}
              heading={heading}
            />
          ))}
        </div>
      ))}
    </article>
  );
}
export function ContentCard({
  entry,
}: {
  entry: Pick<
    ContentEntry,
    "key" | "kind" | "title" | "url" | "description" | "descriptionLanguage"
  >;
}) {
  const { t } = useSiteI18n();
  const descriptionLanguage = entry.descriptionLanguage;
  return (
    <article className="content-card" data-content-ref={entry.key}>
      <span className="small-label">{t(contentKinds[entry.kind].label)}</span>
      <SourceLanguage english={entry.descriptionLanguage === "en"} />
      <h3>
        <Link to={entry.url}>
          {entry.title}
          <ArrowRight size={15} />
        </Link>
      </h3>
      <p lang={descriptionLanguage === "zh" ? "zh-CN" : descriptionLanguage}>
        {entry.description}
      </p>
    </article>
  );
}
export function RelatedDemos({ demos }: { demos: ContentEntry<"demo">[] }) {
  const { t } = useSiteI18n();
  if (!demos.length) return null;
  return (
    <section className="related-content">
      <h2>
        {t("All project recordings")}{" "}
        <span className="count-label">{demos.length}</span>
      </h2>
      <p>{t("Choose a preview or open the original recording.")}</p>
      <div className="content-grid">
        {groupRecordings(demos).map((views) => (
          <div className="recording-links" key={views[0].data.recordingId}>
            {views.map((entry) => (
              <ContentCard key={entry.key} entry={entry} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Record pages. The detail template reads the same reviewed blocks as the
   dialogs and cards; it only decides where each block sits:
   - the intro (title + lead) becomes a cinematic hero,
   - short, single-value guidance fields become an "At a glance" spec rail,
   - every other block flows through numbered reading sections.
   Every field keeps its data-content-field and stays inside the one
   [data-content-key] article.
   -------------------------------------------------------------------------- */

type HeroMedia = {
  src: string;
  width?: number;
  height?: number;
  video: boolean;
};
/** The first screenshot, or the poster of the first recording. */
function heroMedia(blocks: readonly ContentBlock[]): HeroMedia | null {
  for (const block of blocks) {
    if (block.type === "image")
      return {
        src: block.src,
        width: block.width,
        height: block.height,
        video: false,
      };
    if (block.type === "video" && block.poster)
      return { src: block.poster, video: true };
  }
  return null;
}

/** Short guidance values read better as a spec sheet than as paragraphs.
 *  Fields that also own another block stay in the flow so their order holds. */
function specBlocks(blocks: readonly ContentBlock[]) {
  const counts = new Map<string, number>();
  for (const block of blocks)
    counts.set(block.field, (counts.get(block.field) || 0) + 1);
  return blocks.filter(
    (block) =>
      counts.get(block.field) === 1 &&
      sectionOf(block) === "guidance" &&
      Boolean(block.label) &&
      ((block.type === "text" &&
        block.value.length <= 64 &&
        !block.value.includes("\n")) ||
        (block.type === "list" &&
          !block.ordered &&
          block.items.length <= 12 &&
          block.items.every((item) => item.length <= 36))),
  );
}

export type ActionIcon =
  "play" | "download" | "code" | "book" | "film" | "link";
export type HeroAction = { href: string; label: string; icon: ActionIcon };

export function resourceLinkKey(href: string) {
  return href.replace(/\/+(?=[?#]|$)/, "");
}

function resourceDestination(href: string): Omit<HeroAction, "href"> {
  const { hostname, pathname } = new URL(href, "https://gamemap.invalid");
  if (
    /^partner\./.test(hostname) ||
    (hostname.startsWith("developer.") && pathname === "/") ||
    /\/(?:developers|distribution|submit-your-game)\/?$/.test(pathname)
  )
    return { label: "Developer portal", icon: "link" };
  if (/\/releases\/download\/|\.(?:zip|tgz|exe|dmg)$/i.test(pathname))
    return { label: "Download", icon: "download" };
  if (
    /^(?:docs|doc|developer|documentation)\./.test(hostname) ||
    /\/(?:docs|doc|documentation|manual|help)(?:\/|$)/.test(pathname)
  )
    return { label: "Official documentation", icon: "book" };
  if (
    /^(?:github\.com|gitlab\.com|codeberg\.org|projects\.blender\.org)$/.test(
      hostname,
    )
  )
    return { label: "Open repository", icon: "code" };
  return { label: "Project website", icon: "link" };
}

export function resourceActions(resource: Resource): HeroAction[] {
  const guide = guideLibrary[resource.id];
  const project =
    guide?.format !== "docs" && guide?.projectUrl
      ? {
          href: guide.projectUrl,
          label: "Get project",
          icon: "download" as const,
        }
      : undefined;
  const primary: HeroAction = {
    href: resource.url,
    ...(guide?.format === "tutorial"
      ? { label: "Tutorial", icon: "book" }
      : resource.type === "paper"
        ? { label: "Read paper", icon: "book" }
        : resourceDestination(resource.url)),
  };
  const actions =
    guide?.format === "project" && project
      ? [project, primary]
      : project
        ? [primary, project]
        : [primary];
  const { access } = resource;
  if (access) {
    for (const [item, icon] of [
      [access.tutorial, "book"],
      [access.demo, access.demo.kind === "playable" ? "play" : "link"],
      [access.source, "code"],
    ] as const) {
      if (item.url) actions.push({ href: item.url, label: item.label, icon });
    }
  }
  for (const link of resource.links || []) {
    actions.push({
      href: link.url,
      label: link.label,
      icon: resourceDestination(link.url).icon,
    });
  }
  const seen = new Set<string>();
  return actions.filter(({ href }) => {
    const key = resourceLinkKey(href);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const actionFields: Partial<Record<ContentKind, readonly string[]>> = {
  example: ["demo", "source", "tutorial"],
  foundation: ["demo", "source", "tutorial"],
  "threejs-game": ["demo", "repository_url"],
  testing: ["access", "sourceUrl"],
  demo: ["originalUrl", "sourceUrl", "resourceId"],
  path: ["previewSelection"],
};
const actionIcons: Record<string, ActionIcon> = {
  demo: "play",
  game_access: "play",
  source: "code",
  repository_url: "code",
  sourceUrl: "code",
  codeUrl: "code",
  tutorial: "book",
  originalUrl: "film",
};
function firstFactLink(
  items: readonly Fact[],
): { label: string; url: string } | undefined {
  for (const item of items) {
    if (item.type === "link") return { label: item.label, url: item.url };
    if (item.type === "group") {
      const found = firstFactLink(item.items);
      if (found) return found;
    }
  }
  return undefined;
}
export function heroActions(
  entry: ContentEntry,
  t: (key: string) => string,
): HeroAction[] {
  if (entry.kind === "agent")
    return agentActions(entry.data).map((action) => ({
      ...action,
      label: t(action.label),
    }));
  if (entry.kind === "resource")
    return resourceActions(entry.data).map((action) => ({
      ...action,
      label: t(action.label),
    }));
  if (entry.kind === "repository-research") {
    const repository = entry.data.canonical_repo || entry.data.requested_repo;
    const actions: HeroAction[] = [
      {
        href: `https://github.com/${repository.split("/").map(encodeURIComponent).join("/")}`,
        label: t("Open repository"),
        icon: "code",
      },
    ];
    const access = entry.data.game_access;
    if (access)
      actions.push({
        href: access.url,
        label: t(access.kind === "download" ? "Download game" : "Play game"),
        icon: access.kind === "download" ? "download" : "play",
      });
    return actions;
  }
  const actions: HeroAction[] = [];
  for (const field of actionFields[entry.kind] || []) {
    const block = entry.blocks.find(
      (block) =>
        block.field === field &&
        (block.type === "links" || block.type === "facts"),
    );
    const link =
      block?.type === "links" && block.items.length
        ? {
            url: block.items[0].url,
            label:
              block.items.length === 1 ? block.items[0].label : block.label,
          }
        : block?.type === "facts"
          ? firstFactLink(block.items)
          : undefined;
    if (!link || actions.some((action) => action.href === link.url)) continue;
    // A demo field that only points at source or a project page is not a play
    // link (fields.ts labels those blocks "Source/Project reference — …").
    const kind = block?.label || "";
    const icon: ActionIcon = kind.startsWith("Source reference")
      ? "code"
      : kind.startsWith("Project reference")
        ? "link"
        : actionIcons[field] || "link";
    actions.push({
      href: link.url,
      label: t(link.label),
      icon: icon === "play" && /download/i.test(link.label) ? "download" : icon,
    });
  }
  return actions;
}
export function ActionGlyph({ icon }: { icon: ActionIcon }) {
  const props = { size: 17, "aria-hidden": true } as const;
  switch (icon) {
    case "play":
      return <Play {...props} fill="currentColor" />;
    case "download":
      return <Download {...props} />;
    case "code":
      return <CodeXml {...props} />;
    case "book":
      return <BookOpen {...props} />;
    case "film":
      return <Clapperboard {...props} />;
    default:
      return <ArrowUpRight {...props} />;
  }
}
export function ActionLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith("#"))
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  if (href.startsWith("/") && href.split(/[?#]/)[0].endsWith("/"))
    return (
      <Link className={className} to={href}>
        {children}
      </Link>
    );
  const external = href.startsWith("http");
  return (
    <a
      className={className}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function hashText(text: string) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Short catalogue designations ("TOOL · 6019"). */
const kindCodes: Partial<Record<ContentKind, string>> = {
  paper: "PAPER",
  "threejs-game": "GAME",
  resource: "TOOL",
  example: "GAME",
  foundation: "ENGINE",
  agent: "AGENT",
  testing: "TEST",
  "testing-pack": "TEST",
  "repository-research": "REPO",
  path: "PATH",
  step: "STEP",
  demo: "DEMO",
  collection: "SET",
};
export const catalogueCode = (entry: ContentEntry) =>
  `${kindCodes[entry.kind] || entry.kind.slice(0, 4).toUpperCase()} · ${hashText(entry.key).toString(16).slice(0, 4).toUpperCase()}`;

/** Decorative landscape for records without an archived image. */
export function RecordLandscape() {
  return (
    <img
      className="record-landscape"
      width={2021}
      height={778}
      src={publicAsset("brand/sunset-valley.webp")}
      alt=""
      decoding="async"
    />
  );
}

export const titleScale = (text: string) =>
  text.length <= 18
    ? "is-xl"
    : text.length <= 34
      ? "is-l"
      : text.length <= 64
        ? "is-m"
        : "is-s";
/** Keep repository names readable on narrow screens. */
export function DisplayTitle({ text }: { text: string }) {
  return text.split("/").map((piece, index) => (
    <Fragment key={index}>
      {index > 0 && (
        <>
          /<wbr />
        </>
      )}
      {piece}
    </Fragment>
  ));
}

function SpecItem({ block }: { block: ContentBlock }) {
  const { t } = useSiteI18n();
  const lang = block.language === "en" ? "en" : undefined;
  return (
    <div
      className={`record-spec-item is-${block.type}`}
      data-content-field={block.field}
    >
      <dt>{t(block.label || "")}</dt>
      <dd lang={lang}>
        {block.type === "list" ? (
          <ul>
            {block.items.map((item, index) => (
              <li key={`${index}-${item}`}>{t(item)}</li>
            ))}
          </ul>
        ) : block.type === "text" ? (
          t(block.value)
        ) : null}
      </dd>
    </div>
  );
}

/** A numbered section heading; the number is a CSS counter. */
export function RecordSectionHead({
  title,
  count,
  id,
}: {
  title: string;
  count?: number;
  id?: string;
}) {
  return (
    <div className="record-section-head">
      <span className="record-section-index" aria-hidden="true" />
      <h2 id={id}>
        {title}
        {count !== undefined && <span className="count-label">{count}</span>}
      </h2>
    </div>
  );
}

export type RecordOutlineItem = { id: string; label: string };

function agentRecordBlocks(
  entry: ContentEntry<"agent">,
  primaryActions: readonly HeroAction[],
  allActions: readonly HeroAction[],
  relatedResourceTitle?: string,
) {
  const seen = new Set(primaryActions.map(({ href }) => href));
  const labels = new Map(allActions.map(({ href, label }) => [href, label]));
  const blocks = entry.blocks.flatMap((block): ContentBlock[] => {
    if (block.type !== "links") return [block];
    const related = block.field === "catalogResourceId" && relatedResourceTitle;
    const items = block.items.flatMap((item) => {
      if (seen.has(item.url) && !item.note) return [];
      seen.add(item.url);
      return [
        { ...item, label: related || labels.get(item.url) || item.label },
      ];
    });
    if (!items.length) return [];
    return [
      {
        ...block,
        label: related ? "Related resources" : items[0].label,
        items,
      },
    ];
  });
  const connection = agentConnections[entry.id];
  if (connection)
    blocks.push(
      ...agentConnectionFacts(connection).map((fact) => ({
        ...fact,
        type: "text" as const,
      })),
    );
  return blocks;
}

export function RecordDocument({
  entry,
  mark,
  returnTo,
  agentResourceTitle,
  extras = [],
  children,
}: {
  entry: ContentEntry;
  mark?: ReactNode;
  returnTo?: string;
  agentResourceTitle?: string;
  extras?: RecordOutlineItem[];
  children?: ReactNode;
}) {
  const { t } = useSiteI18n();
  const specId = useId();
  const guide = entry.kind === "resource" ? guideLibrary[entry.id] : undefined;
  const kind = contentKinds[entry.kind],
    collection = pages[kind.page],
    pillar = pillars.find((item) =>
      item.links.some((link) => link.collection === kind.page),
    );
  const media = heroMedia(entry.blocks);
  const outboundActions = heroActions(entry, t);
  const actions: HeroAction[] = [
    ...(media?.video
      ? [
          {
            href: "#record-media",
            label: t("Watch the recording"),
            icon: "play" as const,
          },
        ]
      : []),
    ...outboundActions,
  ].slice(0, 3);
  const recordBlocks =
    entry.kind === "agent"
      ? agentRecordBlocks(entry, actions, outboundActions, agentResourceTitle)
      : entry.blocks;
  const spec = specBlocks(recordBlocks);
  const sections = readerSections
    .map((section) => ({
      section,
      blocks: recordBlocks.filter(
        (block) => sectionOf(block) === section && !spec.includes(block),
      ),
    }))
    .filter(({ blocks }) => blocks.length > 0);
  const intro = sections.find(({ section }) => section === "intro")?.blocks;
  const flow = sections.filter(({ section }) => section !== "intro");
  const outline: RecordOutlineItem[] = [
    { id: "record-intro", label: t(sectionLabels.intro) },
    ...flow.map(({ section }) => ({
      id: `record-${section}`,
      label: t(sectionLabels[section]),
    })),
    ...extras,
  ];
  const title = intro?.find((block) => block.type === "title");
  const heading = title?.type === "title" ? title.value : entry.title;
  const category =
    entry.kind === "resource" ? typeLabels[entry.data.type] : pillar?.label;
  const outlineKey = outline.map((item) => item.id).join(" ");
  const [active, setActive] = useState<string | null>(null);
  // The current section is the last one whose top has passed a reading line
  // a little above the middle of the screen; at the very end of the page the
  // last section that is on screen wins, so short closing sections light up.
  useEffect(() => {
    const ids = outlineKey.split(" ");
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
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
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [outlineKey]);
  return (
    <article
      id={entry.url.split("#")[1]}
      className={`content-record content-${entry.kind} record-document`}
      data-content-key={entry.key}
      data-content-kind={entry.kind}
    >
      <header
        className="record-hero"
        data-hero={media ? "media" : "art"}
        data-tone={pillar?.id}
      >
        <div className="record-hero-backdrop" aria-hidden="true">
          {media ? (
            <img
              src={publicAsset(media.src)}
              alt=""
              width={media.width}
              height={media.height}
              decoding="async"
              fetchPriority="high"
            />
          ) : (
            <RecordLandscape />
          )}
        </div>
        <div className="record-hero-inner">
          <nav
            className="content-breadcrumb record-breadcrumb"
            aria-label={t("Breadcrumb")}
          >
            <Link
              to={
                returnTo ??
                (guide
                  ? `${collection.path}?collection=learning&guideEngine=${guide.engine}`
                  : collection.path)
              }
            >
              <ArrowLeft size={15} aria-hidden="true" />
              {t(guide ? "Guides & examples" : collection.title)}
            </Link>
          </nav>
          <div className="record-hero-copy">
            <div className="record-identity">
              {mark && (
                <div className="content-resource-mark record-mark">{mark}</div>
              )}
              <p className="record-kicker">
                <span className="kicker">{t(kind.label)}</span>
                {category && category !== kind.label && (
                  <span className="record-kicker-pillar">{t(category)}</span>
                )}
                <SourceLanguage
                  partial={entry.descriptionLanguage !== "en"}
                  english={englishSource(entry)}
                />
              </p>
            </div>
            <div className="record-section record-intro" id="record-intro">
              {!title && (
                <h1
                  className={`content-title record-title ${titleScale(heading)}`}
                >
                  <DisplayTitle text={heading} />
                </h1>
              )}
              {intro?.map((block, index) =>
                block.type === "title" ? (
                  <h1
                    key={`${block.field}-${index}`}
                    className={`content-title record-title ${titleScale(block.value)}`}
                    lang={block.language === "en" ? "en" : undefined}
                    data-content-field={block.field}
                  >
                    <DisplayTitle text={block.value} />
                  </h1>
                ) : block.type === "lead" ? (
                  <p
                    key={`${block.field}-${index}`}
                    className="content-lead record-lead"
                    lang={block.language === "en" ? "en" : undefined}
                    data-content-field={block.field}
                  >
                    {block.value}
                  </p>
                ) : null,
              )}
            </div>
            {actions.length > 0 && (
              <div className="record-actions">
                {actions.map((action, index) => (
                  <ActionLink
                    key={action.href}
                    href={action.href}
                    className={`button ${index === 0 ? "button-primary" : "button-secondary"} record-action`}
                  >
                    <ActionGlyph icon={action.icon} />
                    <span>{action.label}</span>
                  </ActionLink>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>
      <div className="record-body" id="record-body">
        <aside className="record-rail" aria-label={t("Record details")}>
          {spec.length > 0 && (
            <section className="record-spec" aria-labelledby={specId}>
              <h2 id={specId} className="record-rail-title">
                {t("At a glance")}
              </h2>
              <dl>
                {entry.kind === "repository-research" && (
                  <>
                    <div className="record-spec-item">
                      <dt>{t("Review depth")}</dt>
                      <dd>{t(researchReadiness(entry).label)}</dd>
                    </div>
                    <div className="record-spec-item">
                      <dt>{t("Evidence snapshot")}</dt>
                      <dd>
                        {t(
                          researchVersionLabels[
                            researchSnapshotKind(entry.data)
                          ],
                        )}
                      </dd>
                    </div>
                  </>
                )}
                {spec.map((block, index) => (
                  <SpecItem key={`${block.field}-${index}`} block={block} />
                ))}
              </dl>
            </section>
          )}
          {outline.length > 1 && (
            <nav className="record-outline" aria-label={t("On this record")}>
              <span className="record-rail-title" aria-hidden="true">
                {t("On this record")}
              </span>
              {/* Overview returns to the hero and stays unnumbered, so the
                  outline's 01, 02… match the numbered sections in the flow. */}
              {outline.map((item) => {
                const top = item.id === "record-intro";
                const className = [
                  top ? "record-outline-top" : "",
                  active === item.id ? "is-active" : "",
                ]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={className || undefined}
                    aria-current={active === item.id ? "location" : undefined}
                  >
                    <span className="record-outline-index" aria-hidden="true">
                      {top && <ArrowUp size={12} strokeWidth={2.25} />}
                    </span>
                    {item.label}
                  </a>
                );
              })}
            </nav>
          )}
        </aside>
        <div className="record-flow">
          {flow.map(({ section, blocks }) => (
            <div
              className={`record-section record-${section}`}
              id={`record-${section}`}
              key={section}
            >
              <RecordSectionHead title={t(sectionLabels[section])} />
              <div className="record-section-body">
                {blocks.map((block, index) => (
                  <ContentBlockView
                    key={`${block.field}-${index}`}
                    block={block}
                    heading="h2"
                  />
                ))}
              </div>
            </div>
          ))}
          {children}
        </div>
      </div>
    </article>
  );
}

/** A compact, image-led link to a related record. */
export function RecordMiniCard({ entry }: { entry: ContentEntry }) {
  const { t } = useSiteI18n();
  const media = heroMedia(entry.blocks);
  const page = contentKinds[entry.kind].page;
  const tone = pillars.find((item) =>
    item.links.some((link) => link.collection === page),
  )?.id;
  const language = entry.descriptionLanguage;
  return (
    <article
      className="record-mini"
      data-content-ref={entry.key}
      data-tone={tone}
    >
      <div className="record-mini-media">
        {media ? (
          <img
            src={publicAsset(media.src)}
            alt=""
            loading="lazy"
            decoding="async"
            width={media.width || 640}
            height={media.height || 360}
          />
        ) : (
          <span className="record-mini-art">
            <PixelIcon name={tone === "games" ? "flag" : "chest"} />
          </span>
        )}
        {media?.video && (
          <span className="record-mini-play" aria-hidden="true">
            <Play size={15} fill="currentColor" />
          </span>
        )}
      </div>
      <div className="record-mini-body">
        <span className="small-label">{t(contentKinds[entry.kind].label)}</span>
        <h3>
          <Link
            to={
              hasGameMakingOf(entry)
                ? entry.url
                : originalGameLink(entry)?.url || entry.url
            }
          >
            {entry.title}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </h3>
        <p lang={language === "zh" ? "zh-CN" : language}>{entry.description}</p>
      </div>
    </article>
  );
}

/** Related examples or recordings as a numbered section of image-led cards. */
export function RecordShelf({
  id,
  title,
  note,
  entries,
  moreEntries = [],
}: {
  id: string;
  title: string;
  note?: string;
  entries: readonly ContentEntry[];
  moreEntries?: readonly { key: string; title: string; url: string }[];
}) {
  const { t } = useSiteI18n();
  if (!entries.length) return null;
  const count = entries.length + moreEntries.length;
  return (
    <section className="record-section record-shelf related-content" id={id}>
      <RecordSectionHead title={title} count={count} />
      {note && <p className="record-shelf-note">{note}</p>}
      <div className="record-mini-grid">
        {entries.map((entry) => (
          <RecordMiniCard key={entry.key} entry={entry} />
        ))}
      </div>
      {!!moreEntries.length && (
        <details className="record-shelf-more">
          <summary>{t("Show all {count} examples", { count })}</summary>
          <ul className="content-links">
            {moreEntries.map(({ key, title, url }) => (
              <li key={key}>
                <article data-content-ref={key}>
                  <ContentLink href={url}>{title}</ContentLink>
                </article>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
/** Recordings keep their grouped order (each recording's views together). */
export function recordingOrder(demos: ContentEntry<"demo">[]) {
  return groupRecordings(demos).flat();
}
