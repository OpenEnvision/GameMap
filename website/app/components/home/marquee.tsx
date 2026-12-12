import { useCallback, useState, useEffect, type ReactNode } from "react";
import { useLocation } from "react-router";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "../../../src/types";
import { categoryGlyphs, publicAsset } from "../../lib/catalog";
import { Link, useSiteI18n } from "../../lib/i18n";

export type HomeTool = {
  id: string;
  /** The resource title, e.g. "Godot Engine · Official Documentation". */
  name: string;
  /** The product alone ("Godot Engine"), for cards and orbit labels. */
  short: string;
  url: string;
  logo: string;
  background: "light" | "dark";
  wide: boolean;
  category: Category;
  label: string;
};

type ToolGroup = {
  id: string;
  label: string;
  tools: readonly HomeTool[];
};

function ToolLogo({ tool }: { tool: HomeTool }) {
  const [failed, setFailed] = useState(false);
  const checkImage = useCallback((image: HTMLImageElement | null) => {
    // An eager request can fail before React hydrates the static homepage.
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, []);
  const Glyph = categoryGlyphs[tool.category];
  return (
    <span
      className="hm-tool-logo"
      data-background={failed ? undefined : tool.background}
      data-wide={(!failed && tool.wide) || undefined}
      data-fallback={failed || undefined}
      aria-hidden="true"
    >
      {failed ? (
        <Glyph size={22} strokeWidth={1.6} />
      ) : (
        <img
          ref={checkImage}
          src={publicAsset(tool.logo)}
          alt=""
          width={tool.wide ? 52 : 36}
          height={36}
          loading="eager"
          fetchPriority="low"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

/** A fixed showcase: one visible, keyboard-accessible link per tool. */
export function ToolShowcase({
  groups,
  children,
}: {
  groups: readonly ToolGroup[];
  children: ReactNode;
}) {
  const { t } = useSiteI18n();
  const { hash } = useLocation();
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    setActive(hash === "#models-and-mcp" ? "mcp" : "code");
  }, [hash]);
  const tabs = [...groups, { id: "mcp", label: "Engine MCP" }];
  return (
    <div className="hm-tool-showcase" data-ready={active !== null || undefined}>
      {active !== null && (
        <div
          role="group"
          aria-label={t("Developer tools")}
          className="hm-tool-tabs"
        >
          {tabs.map(({ id, label }) => (
            <button
              type="button"
              key={id}
              aria-pressed={active === id}
              aria-controls={"tools-" + id}
              onClick={() => setActive(id)}
            >
              {t(label)}
            </button>
          ))}
        </div>
      )}
      {groups.map(({ id, label, tools }) => (
        <section
          key={id}
          className="hm-tool-group"
          data-group={id}
          id={"tools-" + id}
          hidden={active !== null && active !== id}
          aria-labelledby={`hm-tools-${id}`}
        >
          <h3 id={`hm-tools-${id}`}>{t(label)}</h3>
          <ul className="hm-tool-grid">
            {tools.map((tool) => (
              <li key={tool.id}>
                <Link
                  className="hm-tool"
                  to={tool.url}
                  title={tool.short === tool.name ? undefined : tool.name}
                >
                  <ToolLogo tool={tool} />
                  <span className="hm-tool-text">
                    <strong>{tool.short}</strong>
                    <small>{t(tool.label)}</small>
                  </span>
                  <ArrowUpRight
                    className="hm-tool-arrow"
                    size={15}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div id="tools-mcp" hidden={active !== null && active !== "mcp"}>
        {children}
      </div>
    </div>
  );
}
