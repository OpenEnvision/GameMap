import "../styles/directory-art.css";
import { publicAsset } from "../lib/catalog";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { useSiteI18n } from "../lib/i18n";
import type { collectionPage } from "../lib/collection-query";

// Small 16 × 16 emblems, one per directory. The dark keyline is part of
// the drawing so these remain legible against both themes.
const emblems = {
  games: (
    <>
      <path d="M3 2h4v1h2V2h4v1h1v2h1v4h1v4h-1v1h-3v-1h-1v-1h-1v-1H6v1H5v1H4v1H1v-1H0V9h1V5h1V3h1z" />
      <path
        fill="#ad96ee"
        d="M3 4h10v1h1v4h1v4h-3v-1h-1v-1h-1v-1H6v1H5v1H4v1H1V9h1V5h1z"
      />
      <path fill="#eee4ff" d="M3 3h4v1h2V3h4v2h1v4h-2v1h-1V9H5v1H4V9H2V5h1z" />
      <path d="M4 5h1v1h1v1H5v1H4V7H3V6h1z" />
      <path fill="#fe6b58" d="M11 5h2v2h-2z" />
      <path fill="#6854ce" d="M9 7h2v2H9z" />
    </>
  ),
  posts: (
    <>
      <path d="M1 2h14v1h1v9h-1v1H6v1H5v1H3v-2H1v-1H0V3h1z" />
      <path fill="#ff7658" d="M1 3h14v9H5v1H4v-1H1z" />
      <path fill="#fff3ee" d="M2 4h12v7H5v1H4v-1H2z" />
      <path fill="#191a2b" d="M6 5h1v5H6zM7 6h1v3H7zM8 7h2v1H8z" />
    </>
  ),
  resources: (
    <>
      <path d="M2 2h12v1h1v1h1v10H0V4h1V3h1z" />
      <path fill="#dc6143" d="M2 4h12v1h1v8H1V5h1z" />
      <path fill="#9d363c" d="M1 6h14v5H1z" />
      <path
        fill="#ffb549"
        d="M2 3h12v1h-1v3h2v1h-2v4h2v1H1v-1h2V8H1V7h2V4H2z"
      />
      <path fill="#d9563b" d="M5 4h6v3H5zM5 8h6v4H5z" />
      <path d="M6 6h4v4H6z" />
      <path fill="#ffef96" d="M2 3h10v1H2zM3 4h1v2H3zM7 7h2v2H7zM1 7h4v1H1z" />
    </>
  ),
  testing: (
    <>
      <path d="M5 1h6v4h-1v1h1v1h2v1h1v5h-1v1h-1v1H4v-1H3v-1H2V8h1V7h2V6h1V5H5z" />
      <path fill="#fbab54" d="M6 2h4v2H6z" />
      <path fill="#d2f4ff" d="M5 4h6v1H9v2h1v1h2v1h1v4H3V9h1V8h2V7h1V5H5z" />
      <path fill="#149497" d="M3 10h10v3h-1v1H4v-1H3z" />
      <path fill="#42eac0" d="M3 10h3V9h3v1h2V9h1v3h-1v1H5v-1H3z" />
      <path fill="#fffded" d="M5 9h1v2H5zM8 11h1v1H8zM12 5h1v1h-1z" />
    </>
  ),
  agents: (
    <>
      <path d="M6 0h4v3H9v1h4v1h1v2h2v5h-2v1h-1v1H3v-1H2v-1H0V7h2V5h1V4h4V3H6z" />
      <path fill="#689ae0" d="M3 5h10v8H3zM1 8h1v3H1zM14 8h1v3h-1z" />
      <path fill="#ddfbff" d="M3 5h10v6H3zM5 12h6v1H5z" />
      <path d="M4 7h8v4H4z" />
      <path fill="#58edff" d="M6 8h1v2H6zM9 8h1v2H9z" />
      <path fill="#ff7754" d="M7 1h2v2H7z" />
    </>
  ),
  papers: (
    <>
      <path d="M2 0h9v1h1v1h1v1h1v13H2z" />
      <path fill="#df9968" d="M3 1h8v3h2v11H3z" />
      <path fill="#ffecae" d="M3 1h7v4h3v9H3z" />
      <path fill="#fffbe0" d="M3 1h7v1H4v11H3zM11 2h1v1h1v1h-2z" />
      <path fill="#9a5740" d="M5 4h4v1H5zM5 7h6v1H5zM5 9h6v1H5zM5 11h3v1H5z" />
      <path fill="#f45e55" d="M9 12h3v4h-1v-1h-1v1H9z" />
    </>
  ),
  research: (
    <>
      <path d="M1 2h6v1h1v1h6v1h1v2h1v4h-1v3H0V3h1z" />
      <path fill="#467cc8" d="M1 3h5v1h1v1h7v8H1z" />
      <path fill="#def9ff" d="M3 6h10v3H3z" />
      <path fill="#74caff" d="M3 7h12v3h-1v3H1v-2h1V9h1z" />
      <path fill="#a7eaff" d="M3 7h12v1H3z" />
      <path
        fill="#254581"
        d="M6 9h1v1H6zM5 10h1v1H5zM6 11h1v1H6zM10 9h1v1h-1zM11 10h1v1h-1zM10 11h1v1h-1z"
      />
    </>
  ),
};

type Chapter = keyof typeof emblems;

export function IndexTitle({
  chapter,
  title,
}: {
  chapter: Chapter;
  title: string;
}) {
  const { t } = useSiteI18n();
  return (
    <h1 className="ix-title">
      <svg
        viewBox="0 0 16 16"
        width="40"
        height="40"
        shapeRendering="crispEdges"
        fill="#241f38"
        aria-hidden="true"
      >
        {emblems[chapter]}
      </svg>
      <span>{t(title)}</span>
    </h1>
  );
}

const directoryArt: Record<Chapter, string> = {
  resources: "workshop",
  games: "sunset-valley",
  posts: "sunset-valley",
  agents: "machines",
  papers: "observatory",
  research: "archive",
  testing: "laboratory",
};

export function IndexHero({
  chapter,
  title,
  lede,
  total,
  children,
}: {
  chapter: Chapter;
  title: string;
  lede?: string;
  total?: { count: number; label: string };
  children?: ReactNode;
}) {
  const { t } = useSiteI18n();
  return (
    <header className="ix-hero ix-illustrated">
      <div className="ix-wrap ix-hero-inner">
        <img
          className="ix-scenery"
          alt=""
          decoding="async"
          src={publicAsset("brand/" + directoryArt[chapter] + ".webp")}
        />
        <div className="ix-hero-copy">
          <div className="ix-hero-title">
            <IndexTitle chapter={chapter} title={title} />
            {total && (
              <p className="ix-count collection-total">
                <strong>{total.count}</strong>
                <span>{t(total.label)}</span>
              </p>
            )}
          </div>
          {lede && <p className="ix-lede">{t(lede)}</p>}
          {children}
        </div>
      </div>
    </header>
  );
}

export function IndexEmpty({
  title,
  body,
  className = "",
  children,
}: {
  title: string;
  body: string;
  className?: string;
  children?: ReactNode;
}) {
  const { t } = useSiteI18n();
  return (
    <div className={["empty-state ix-empty", className].join(" ").trim()}>
      <div className="ix-empty-art">
        <Compass size={26} strokeWidth={1.6} aria-hidden="true" />
      </div>
      <h2>{t(title)}</h2>
      <p>{t(body)}</p>
      {children && <div className="ix-empty-actions">{children}</div>}
    </div>
  );
}

export function CollectionPagination({
  pagination,
  onPageChange,
  label = "Collection pages",
}: {
  pagination: ReturnType<typeof collectionPage>;
  onPageChange: (page: number) => void;
  label?: "Collection pages" | "More collection pages";
}) {
  const { t } = useSiteI18n();
  if (pagination.pages <= 1) return null;
  return (
    <nav className="catalog-pagination" aria-label={t(label)}>
      <button
        type="button"
        aria-label={t("Previous page")}
        disabled={pagination.page <= 1}
        onClick={() => onPageChange(pagination.page - 1)}
      >
        <ArrowLeft size={15} aria-hidden="true" />
        <span>{t("Previous")}</span>
      </button>
      <span>
        {t("Page {page} of {pages}", {
          page: pagination.page,
          pages: pagination.pages,
        })}
      </span>
      <button
        type="button"
        aria-label={t("Next page")}
        disabled={pagination.page >= pagination.pages}
        onClick={() => onPageChange(pagination.page + 1)}
      >
        <span>{t("Next")}</span>
        <ArrowRight size={15} aria-hidden="true" />
      </button>
    </nav>
  );
}
