import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useHref, useLocation } from "react-router";
import { Link, useSiteI18n, LanguageSwitcher } from "../lib/i18n";
import {
  ArrowUpRight,
  Bookmark,
  Boxes,
  Check,
  Link2,
  Route,
  X,
} from "lucide-react";
import { resourceCollections, type Resource } from "../../src/types";
import type { ResourceIdentity } from "../../src/data/resourceIdentities";
import { ResourceMark } from "./resource-mark";
import type { ContentEntry } from "../../content/models";
import { pages } from "../../content/site";
import {
  guideEngines,
  guideFormats,
  guideLibrary,
} from "../../content/guide-library";
import {
  ContentBlockView,
  ContentDocument,
  RelatedDemos,
  MediaPreview,
  resourceActions,
} from "./content";
import {
  categories,
  dimensionGlyphs,
  stageGlyphs,
  stageLabels,
  typeGlyphs,
  typeLabels,
} from "../lib/catalog";

export function ResourceDetail({
  entry,
  identity,
  demos,
  saved,
  onSave,
  onClose,
}: {
  entry: ContentEntry<"resource">;
  identity: ResourceIdentity;
  demos: ContentEntry<"demo">[];
  saved: boolean;
  onSave: () => void;
  onClose: () => void;
}) {
  const { t } = useSiteI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const [copy, setCopy] = useState("");
  const resource: Resource = entry.data;
  const guide = guideLibrary[resource.id];
  const actions = resourceActions(resource).slice(0, 3);
  const permalink = useHref(entry.url);
  const { search } = useLocation();
  const [selected, setSelected] = useState("");
  const demo = demos.find((entry) => entry.key === selected) || demos[0];
  const video = demo?.blocks.find((block) => block.type === "video");
  useEffect(() => {
    const node = dialog.current;
    // Remember the control that opened the record so closing returns there.
    const opener =
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
        ? document.activeElement
        : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    node?.showModal();
    return () => {
      node?.close();
      document.body.style.overflow = overflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);
  const category = categories.find((item) => item.id === resource.category);
  const TypeGlyph = typeGlyphs[resource.type];
  const TrackGlyph =
    resource.dimensions.length === 1
      ? dimensionGlyphs[resource.dimensions[0]]
      : Boxes;
  // The record's title and summary lead the dialog on every screen; the rest
  // of the record reads below them.
  const intro = entry.blocks.filter(
    (block) => block.type === "title" || block.type === "lead",
  );
  const heading = intro.find((block) => block.type === "title");
  const record = {
    ...entry,
    blocks: entry.blocks.filter((block) => !intro.includes(block)),
  };
  return (
    <dialog
      ref={dialog}
      className="resource-dialog"
      aria-label={t("{title} details", { title: resource.name })}
      style={{ "--tone": `var(--tax-${resource.category})` } as CSSProperties}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          onClose();
      }}
    >
      <div className="detail-toolbar">
        <span className="eyebrow">{t("PROJECT RECORD")}</span>
        <LanguageSwitcher />
        <button
          className="quiet-icon rd-close"
          onClick={onClose}
          aria-label={t("Close resource details")}
        >
          <X size={20} />
        </button>
      </div>
      <div className="rd-layout">
        <div className="rd-head">
          <ResourceMark resource={resource} identity={identity} />
          <div className="rd-head-text">
            {category && (
              <span className="small-label rd-category">
                {t(category.label)}
              </span>
            )}
            {heading ? (
              <ContentBlockView block={heading} heading="h2" />
            ) : (
              <h2 className="content-title">{resource.name}</h2>
            )}
            <span className="rd-organization">{identity.organization}</span>
          </div>
          {intro
            .filter((block) => block.type === "lead")
            .map((block, index) => (
              <ContentBlockView
                key={`${block.field}-${index}`}
                block={block}
                heading="h2"
              />
            ))}
        </div>
        <aside className="rd-rail">
          <div className="detail-actions">
            {actions.map(({ href, label }, index) => (
              <a
                key={href}
                className={`button ${index === 0 ? "button-primary" : "button-secondary"}`}
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                {t(label)}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
            <button
              className="button button-secondary"
              aria-pressed={saved}
              onClick={onSave}
            >
              <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
              {t(saved ? "Saved" : "Save resource")}
            </button>
          </div>
          <dl className="rd-facts">
            <div>
              <dt>{t("Library collection")}</dt>
              <dd>
                {t(
                  resourceCollections.find(
                    ({ id }) => id === resource.collection,
                  )!.label,
                )}
              </dd>
            </div>
            <div>
              <dt>
                <TypeGlyph size={13} aria-hidden="true" />
                {t("Resource type")}
              </dt>
              <dd>
                {t(
                  guide
                    ? guideFormats[guide.format]
                    : typeLabels[resource.type],
                )}
              </dd>
            </div>
            {guide && (
              <div>
                <dt>{t("Guide engine")}</dt>
                <dd>{t(guideEngines[guide.engine])}</dd>
              </div>
            )}
            <div>
              <dt>
                <TrackGlyph size={13} aria-hidden="true" />
                {t("Development track")}
              </dt>
              <dd>
                {resource.dimensions.length === 3
                  ? t("All tracks")
                  : resource.dimensions
                      .map((track) =>
                        track === "world"
                          ? t("World models")
                          : track.toUpperCase(),
                      )
                      .join(" / ")}
              </dd>
            </div>
            {resource.stages.length > 0 && (
              <div>
                <dt>
                  <Route size={13} aria-hidden="true" />
                  {t("Development stage")}
                </dt>
                <dd className="rd-stage-tags">
                  {resource.stages.map((stage) => {
                    const Glyph = stageGlyphs[stage];
                    return (
                      <span key={stage}>
                        <Glyph size={12} aria-hidden="true" />
                        {t(stageLabels[stage])}
                      </span>
                    );
                  })}
                </dd>
              </div>
            )}
          </dl>
          <div className="detail-footer">
            <Link
              className="inline-link"
              to={entry.url}
              state={{
                resourceReturnTo:
                  pages.resources.path + search + "#resource-results",
              }}
            >
              {t("Open complete project record")}
              <ArrowUpRight size={14} />
            </Link>
            <button
              className="inline-link"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    new URL(permalink, window.location.origin).href,
                  );
                  setCopy("Link copied.");
                } catch {
                  setCopy(
                    "Could not copy. Open the complete record and use its address.",
                  );
                }
              }}
            >
              {copy === "Link copied." ? (
                <Check size={14} />
              ) : (
                <Link2 size={14} />
              )}
              {t("Copy link")}
            </button>
          </div>
          {copy && (
            <p className="copy-notice" role="status">
              {t(copy)}
            </p>
          )}
        </aside>
        <div className="rd-main">
          {video?.type === "video" && (
            <figure className="detail-media">
              <label className="preview-selector">
                {t("Recording")}
                <select
                  aria-label={t("Project recording")}
                  value={demo.key}
                  onChange={(event) => setSelected(event.target.value)}
                >
                  {demos.map((entry) => (
                    <option key={entry.key} value={entry.key}>
                      {entry.title} —{" "}
                      {t(
                        entry.data.role === "excerpt"
                          ? "excerpt"
                          : "source recording",
                      )}
                    </option>
                  ))}
                </select>
              </label>
              <MediaPreview block={video} />
              <figcaption>
                <a href={demo.data.sourceUrl} target="_blank" rel="noreferrer">
                  {demo.data.credit}
                  <ArrowUpRight size={12} />
                </a>
                <a
                  href={demo.data.originalUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Original video")}
                  <ArrowUpRight size={12} />
                </a>
              </figcaption>
              <p>{demo.description}</p>
            </figure>
          )}
          <ContentDocument entry={record} heading="h2" />
          <RelatedDemos demos={demos} />
        </div>
      </div>
    </dialog>
  );
}
