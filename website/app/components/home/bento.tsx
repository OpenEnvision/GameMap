import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useSiteI18n } from "../../lib/i18n";
import { categories, publicAsset } from "../../lib/catalog";
import { engineMcpDirectory } from "../../lib/engine-mcp";
import { pillars, type Pillar } from "../../lib/pillars";
import type { Category } from "../../../src/types";
import { PixelIcon } from "./pixel-icon";
import { ResourceMark } from "../resource-mark";

const scenes = {
  games: "sunset-valley",
  tools: "workshop",
  research: "observatory",
} as const;

type FeaturedBridge = {
  id: string;
  category: Category;
  title: string;
  summary: string;
  url: string;
  engine: string;
};

function PillarRow({
  pillar,
  counts,
  shortcuts,
}: {
  shortcuts: { path: string; title: string }[];
  pillar: Pillar;
  counts: Record<string, number>;
}) {
  const { t } = useSiteI18n();
  return (
    <li className="hm-pillar" data-pillar={pillar.id}>
      <div className="hm-pillar-head">
        <img
          src={publicAsset("brand/" + scenes[pillar.id] + ".webp")}
          loading="lazy"
          decoding="async"
          alt=""
        />
        <h3>{t(pillar.label)}</h3>
      </div>
      <p className="hm-pillar-text">{t(pillar.description)}</p>
      <ul className="hm-pillar-links">
        {[...pillar.links, ...shortcuts].map((link) => {
          const count = counts[link.path];
          return (
            <li key={link.path}>
              <Link to={link.path}>
                <span>{t(link.title)}</span>
                {count > 0 ? <b>{count}</b> : null}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </li>
  );
}

export function AtlasBento({ counts }: { counts: Record<string, number> }) {
  const { t } = useSiteI18n();
  const shortcuts = {
    games: [
      { path: "/examples/?access=playable", title: "Play in the browser" },
      { path: "/examples/?media=screenshots", title: "With screenshots" },
    ],
    tools: [],
    research: [{ path: "/papers/index/", title: "Paper title index" }],
  };
  return (
    <section className="hm-atlas" aria-labelledby="hm-atlas-title">
      <header className="hm-section-head">
        <h2 id="hm-atlas-title" className="hm-title">
          <PixelIcon name="gem" />
          {t("Explore the atlas")}
        </h2>
      </header>
      <ul className="hm-index">
        {pillars.map((pillar) => (
          <PillarRow
            key={pillar.id}
            pillar={pillar}
            counts={counts}
            shortcuts={shortcuts[pillar.id]}
          />
        ))}
      </ul>
    </section>
  );
}

export function EngineBridges({
  featuredBridges,
  mcpCount,
}: {
  featuredBridges: FeaturedBridge[];
  mcpCount: number;
}) {
  const { t } = useSiteI18n();
  const mcpCategory = categories.find(({ id }) => id === "engine-mcp")!;
  return (
    <section
      className="hm-engine-mcp"
      id="models-and-mcp"
      aria-labelledby="hm-engine-mcp-title"
    >
      <header className="hm-engine-mcp-head">
        <div>
          <h3 className="hm-title" id="hm-engine-mcp-title">
            <PixelIcon name="gear" />
            {t(mcpCategory.label)}
          </h3>
          <p className="hm-engine-mcp-intro">
            {t(
              "Featured servers for editing game projects and creating assets.",
            )}
          </p>
        </div>
        <Link
          className="inline-link"
          to={`${engineMcpDirectory}#resource-results`}
        >
          {t("Browse all {count} MCP servers", { count: mcpCount })}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </header>
      <ul className="hm-engine-cards">
        {featuredBridges.map((bridge) => (
          <li key={bridge.id}>
            <Link to={bridge.url}>
              <span className="hm-engine-target">
                <ResourceMark resource={bridge} decorative />
                {t("Works with {tool}", { tool: bridge.engine })}
              </span>
              <strong>{bridge.title}</strong>
              <span>{bridge.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
