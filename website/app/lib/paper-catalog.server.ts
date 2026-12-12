import type { PaperBrowserEntry } from "../../content/paper-browser";
import { paperSearchText } from "../../content/paper-browser.server";
import { contentFor } from "../../content/registry.server";
import type { PaperCatalog } from "./paper-catalog";

export function paperCatalogFor(request: Request): PaperCatalog {
  const entries = contentFor(request)
    .all("paper")
    .map((entry): PaperBrowserEntry => {
      const {
        id,
        key,
        url,
        title,
        originalTitle,
        description,
        descriptionLanguage,
      } = entry;
      const paper = entry.data;
      const { codeStatus, repositories, projects } = paper.access;
      return {
        id,
        key,
        url,
        title,
        originalTitle,
        description,
        descriptionLanguage,
        data: {
          authors: paper.authors,
          publication: paper.publication,
          year: paper.year,
          referenceType: paper.referenceType,
          arxivId: paper.arxivId,
          doi: paper.doi,
          primaryRole: paper.primaryRole,
          roles: paper.roles,
          topics: paper.topics,
          url: paper.url,
          pdfUrl: paper.pdfUrl,
          access: {
            codeStatus,
            repositories: repositories.map(({ url, kind }) => ({ url, kind })),
            projects: projects.map(({ url }) => ({ url })),
          },
        },
      };
    });
  return { entries, search: paperSearchText() };
}
