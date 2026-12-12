import { IndexHero } from "../components/catalog-browser";
import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { ArrowLeft } from "lucide-react";
import { paperLinksFor } from "../../content/paper-browser";
import { contentFor } from "../../content/registry.server";
import { url } from "../../content/site";
import { PaperListHead, PaperRow } from "../components/paper-row";
import { Link, useSiteI18n } from "../lib/i18n";

export function loader({ request }: LoaderFunctionArgs) {
  return [...contentFor(request).all("paper")]
    .sort(
      (a, b) =>
        b.data.year - a.data.year ||
        (a.originalTitle || a.title).localeCompare(
          b.originalTitle || b.title,
          "en",
        ) ||
        a.id.localeCompare(b.id),
    )
    .map(({ id, key, title, data }) => ({
      id,
      key,
      title,
      data: { year: data.year },
      links: paperLinksFor(data),
    }));
}

export default function PaperIndex() {
  const entries = useLoaderData<typeof loader>();
  const { t } = useSiteI18n();
  return (
    <main id="main-content" className="ix-page paper-collection">
      <title>{`${t("Paper title index")} — GameMap`}</title>
      <IndexHero chapter="papers" title="Paper title index">
        <Link className="paper-index-link" to={url.page("papers")}>
          <ArrowLeft size={15} aria-hidden="true" /> {t("Papers")}
        </Link>
      </IndexHero>
      <div className="ix-wrap paper-index-list">
        <div className="paper-list">
          <PaperListHead />
          {entries.map((entry) => (
            <PaperRow entry={entry} key={entry.key} />
          ))}
        </div>
      </div>
    </main>
  );
}
