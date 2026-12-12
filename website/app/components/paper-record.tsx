import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy } from "lucide-react";
import {
  paperAreaLabels,
  paperLinksFor,
  paperTypeLabels,
  type PaperBrowserEntry,
} from "../../content/paper-browser";
import { useSiteI18n } from "../lib/i18n";
import { paperReaderSummary } from "../lib/paper-summary";

type Paper = PaperBrowserEntry["data"];
const codeLabels: Record<Paper["access"]["codeStatus"], string> = {
  "open-source": "Open source",
  "source-available": "Source available",
  "not-released": "Not released",
  "not-found": "Implementation not located",
  restricted: "Restricted",
  unverified: "Unverified",
};

function citationSentence(text: string) {
  return /[.?!]$/.test(text) ? text : `${text}.`;
}

function SourceLink({
  href,
  label,
  title,
}: {
  href: string;
  label: string;
  title: string;
}) {
  const { t } = useSiteI18n();
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="paper-source"
      aria-label={t("{action} for {title}", { action: label, title })}
    >
      {label}
      <ArrowUpRight size={13} aria-hidden="true" />
    </a>
  );
}

function PaperDetails({ entry }: { entry: PaperBrowserEntry }) {
  const { t } = useSiteI18n();
  const { data } = entry;
  const { github, arxiv } = paperLinksFor(data);
  const summary = paperReaderSummary(entry.description, data.publication);
  const [copy, setCopy] = useState<"idle" | "done" | "manual">("idle");
  const additional = new Map<string, string>();
  if (data.pdfUrl) additional.set(data.pdfUrl, "PDF");
  if (arxiv) additional.set(arxiv, "arXiv");
  if (data.doi && !data.url.startsWith("https://doi.org/"))
    additional.set(`https://doi.org/${data.doi}`, "DOI");
  for (const { url } of data.access.repositories)
    additional.set(url, new URL(url).pathname.slice(1) || t("Repository"));
  for (const { url } of data.access.projects)
    if (!additional.has(url)) additional.set(url, new URL(url).hostname);
  additional.delete(data.url);
  if (github) additional.delete(github);

  const title = entry.originalTitle || entry.title;
  const citation = [
    citationSentence(data.authors),
    citationSentence(title),
    citationSentence(data.publication),
    data.publication.includes(String(data.year)) ? "" : `${data.year}.`,
    data.url,
  ]
    .filter(Boolean)
    .join(" ");

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(citation);
      setCopy("done");
    } catch {
      setCopy("manual");
    }
  }

  return (
    <>
      {summary && (
        <p className="paper-record-summary" lang={entry.descriptionLanguage}>
          <span className="sr-only">{t("Research summary")}</span>
          {summary}
        </p>
      )}
      <dl>
        {entry.originalTitle && entry.originalTitle !== entry.title && (
          <>
            <dt>{t("Original title")}</dt>
            <dd lang="en">{entry.originalTitle}</dd>
          </>
        )}
        <dt>{t("Authors")}</dt>
        <dd>{data.authors}</dd>
        <dt>{t("Publication")}</dt>
        <dd>{data.publication}</dd>
        <dt>{t("Research area")}</dt>
        <dd>{t(paperAreaLabels[data.primaryRole])}</dd>
        <dt>{t("Code availability")}</dt>
        <dd data-code={data.access.codeStatus}>
          {t(codeLabels[data.access.codeStatus])}
        </dd>
      </dl>
      <div className="paper-record-actions">
        <button className="paper-source" type="button" onClick={copyCitation}>
          {copy === "done" ? (
            <Check size={14} aria-hidden="true" />
          ) : (
            <Copy size={14} aria-hidden="true" />
          )}
          <span aria-live="polite">
            {t(copy === "done" ? "Citation copied" : "Copy citation")}
          </span>
        </button>
        {Array.from(additional, ([href, label]) => (
          <SourceLink
            key={href}
            title={entry.title}
            href={href}
            label={label}
          />
        ))}
      </div>
      {copy === "manual" && (
        <label className="paper-record-citation">
          {t("Select the citation to copy it manually.")}
          <textarea
            readOnly
            value={citation}
            rows={4}
            onFocus={(event) => event.target.select()}
          />
        </label>
      )}
    </>
  );
}

// The interactive catalog can link the primary record directly. The static
// title index deliberately has a separate GitHub/arXiv-only link contract.
export function PaperRecord({ entry }: { entry: PaperBrowserEntry }) {
  const { t } = useSiteI18n();
  const { data } = entry;
  const { github, arxiv } = paperLinksFor(data);
  const [open, setOpen] = useState(false);
  const sourceLabel =
    data.url === arxiv
      ? "arXiv"
      : data.url.startsWith("https://doi.org/")
        ? "DOI"
        : t("Read source");

  return (
    <article
      id={entry.id}
      className="paper-list-row paper-record"
      data-content-ref={entry.key}
      data-content-key={entry.key}
    >
      <h2 className="paper-list-title">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${entry.id}-details`}
          onClick={() => setOpen(!open)}
        >
          <ChevronDown size={16} aria-hidden="true" />
          <span>{entry.title}</span>
          <span className="paper-record-meta" aria-hidden="true">
            <span>{t(paperTypeLabels[data.referenceType])}</span>
            {!open && <bdi>{data.authors}</bdi>}
          </span>
        </button>
      </h2>
      <span className="paper-list-year">{data.year}</span>
      <div className="paper-record-links">
        <SourceLink title={entry.title} href={data.url} label={sourceLabel} />
        {github && github !== data.url && (
          <SourceLink title={entry.title} href={github} label="GitHub" />
        )}
      </div>
      <div
        id={`${entry.id}-details`}
        className="paper-record-details"
        hidden={!open}
      >
        {open && <PaperDetails entry={entry} />}
      </div>
    </article>
  );
}
