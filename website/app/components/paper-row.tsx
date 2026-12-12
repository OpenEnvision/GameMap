import { ArrowUpRight } from "lucide-react";
import {
  paperLinksFor,
  type PaperBrowserEntry,
} from "../../content/paper-browser";
import { useSiteI18n } from "../lib/i18n";

type PaperIndexEntry = Pick<PaperBrowserEntry, "id" | "key" | "title"> & {
  data: Pick<PaperBrowserEntry["data"], "year">;
  links: ReturnType<typeof paperLinksFor>;
};

export function PaperListHead() {
  const { t } = useSiteI18n();

  return (
    <div className="paper-list-head" aria-hidden="true">
      <span>{t("Title")}</span>
      <span className="paper-list-year">{t("Year")}</span>
      <div className="paper-list-links">
        <span className="paper-source-github">GitHub</span>
        <span className="paper-source-arxiv">arXiv</span>
      </div>
    </div>
  );
}

export function PaperRow({
  entry,
}: {
  entry: PaperBrowserEntry | PaperIndexEntry;
}) {
  const { t } = useSiteI18n();
  const { github, arxiv } =
    "links" in entry ? entry.links : paperLinksFor(entry.data);

  return (
    <article
      id={entry.id}
      className="paper-list-row"
      data-content-ref={entry.key}
      data-content-key={entry.key}
    >
      <h2 className="paper-list-title">{entry.title}</h2>
      <span className="paper-list-year">{entry.data.year}</span>
      <div className="paper-list-links">
        {github && (
          <a
            className="paper-source paper-source-github"
            href={github}
            target="_blank"
            rel="noreferrer"
            aria-label={t("{action} for {title}", {
              action: "GitHub",
              title: entry.title,
            })}
          >
            GitHub{" "}
            <ArrowUpRight
              className="paper-source-arrow"
              size={12}
              aria-hidden="true"
            />
          </a>
        )}
        {arxiv && (
          <a
            className="paper-source paper-source-arxiv"
            href={arxiv}
            target="_blank"
            rel="noreferrer"
            aria-label={t("{action} for {title}", {
              action: "arXiv",
              title: entry.title,
            })}
          >
            arXiv{" "}
            <ArrowUpRight
              className="paper-source-arrow"
              size={12}
              aria-hidden="true"
            />
          </a>
        )}
        {arxiv && !github && (
          <span
            className="paper-source-empty paper-source-github"
            aria-hidden="true"
          >
            —
          </span>
        )}
        {github && !arxiv && (
          <span
            className="paper-source-empty paper-source-arxiv"
            aria-hidden="true"
          >
            —
          </span>
        )}
        {!github && !arxiv && (
          <span className="paper-list-missing">
            {t("No GitHub or arXiv links")}
          </span>
        )}
      </div>
    </article>
  );
}
