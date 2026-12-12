import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Link, useSiteI18n } from "../../lib/i18n";
import { PixelIcon } from "./pixel-icon";
import "../../styles/home-wall.css";

export type WallGame = {
  id: string;
  title: string;
  src: string;
  track: string;
  engine: string;
  url: string;
};

/** Native scroll snapping supports touch, keyboard focus and page controls. */
export function GameWall({ games }: { games: readonly WallGame[] }) {
  const { t } = useSiteI18n();
  const row = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const node = row.current;
    if (!node || !node.firstElementChild) return;
    const max = node.scrollWidth - node.clientWidth;
    const stride =
      node.firstElementChild.getBoundingClientRect().width +
      parseFloat(getComputedStyle(node).columnGap);
    const page = Math.max(1, Math.round(node.clientWidth / stride));
    const from = Math.round(node.scrollLeft / stride);
    const left =
      direction > 0 && node.scrollLeft >= max - 2
        ? 0
        : direction < 0 && node.scrollLeft < 2
          ? max
          : (from + page * direction) * stride;
    node.scrollTo({ left });
  }
  if (!games.length) return null;
  return (
    <section className="game-wall" aria-labelledby="game-wall-title">
      <header className="hm-section-head">
        <h2 id="game-wall-title" className="hm-title">
          <PixelIcon name="flame" />
          {t("Featured games")}
        </h2>
        <div className="game-wall-controls">
          <Link className="inline-link" to="/examples/">
            {t("View all games")}
            <ArrowRight size={16} />
          </Link>
          <button
            type="button"
            aria-label={t("Previous games")}
            aria-controls="game-wall-row"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label={t("Next games")}
            aria-controls="game-wall-row"
            onClick={() => move(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </header>
      <div className="game-wall-row" id="game-wall-row" ref={row}>
        {games.map((game, index) => (
          <a
            key={game.id}
            className="game-wall-card"
            data-content-ref={`example:${game.id}`}
            href={game.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("Play {title}", { title: game.title })}
          >
            <div className="game-wall-picture">
              <img
                src={game.src}
                width="1280"
                height="720"
                alt=""
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
              />
              <span>{game.track.toUpperCase()}</span>
            </div>
            <div className="game-wall-caption">
              <h3>{game.title}</h3>
              <span>{game.engine}</span>
              <i aria-hidden="true">
                <Play fill="currentColor" size={14} />
              </i>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
