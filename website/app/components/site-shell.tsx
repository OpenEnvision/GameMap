import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useLocation } from "react-router";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { useTheme } from "next-themes";
import { useHydrated } from "../lib/client-query";
import { CommunityAccountLink } from "./community";
import { communityEnabled } from "../lib/community";
import {
  Link,
  NavLink,
  LanguageSwitcher,
  useSiteI18n,
  withTrailingSlash,
} from "../lib/i18n";
import { unlocalizedPath } from "../../content/locale";
import { pillars, type Pillar } from "../lib/pillars";

export function Brand() {
  return (
    <span className="atlas-brand">
      <img
        src={`${import.meta.env.BASE_URL}brand/gamemap-mark.svg`}
        width="29"
        height="29"
        alt=""
      />
      <span className="brand-wordmark">
        <span>
          Game<span className="brand-accent">Map</span>
        </span>
      </span>
    </span>
  );
}

/** Is the visitor somewhere inside this pillar (collection or record)? */
function usePillarActive() {
  const { pathname } = useLocation();
  const current = withTrailingSlash(unlocalizedPath(pathname));
  return (pillar: Pillar) =>
    pillar.links.some((link) => current.startsWith(link.path));
}

function HomeLinks({
  className,
  onClick,
}: {
  className: string;
  onClick?: () => void;
}) {
  const { t } = useSiteI18n();
  const { pathname, hash } = useLocation();
  const mounted = useHydrated();
  const home = unlocalizedPath(pathname) === "/";
  const about = home && mounted && hash === "#about";
  return (
    <>
      <Link
        to="/"
        className={home && !about ? className + " active" : className}
        aria-current={home && !about ? "page" : undefined}
        onClick={onClick}
      >
        {t("Home")}
      </Link>
      <Link
        to="/#about"
        className={about ? className + " active" : className}
        aria-current={about ? "location" : undefined}
        onClick={onClick}
      >
        {t("About")}
      </Link>
    </>
  );
}

export function SiteHeader() {
  const { t } = useSiteI18n(),
    [open, setOpen] = useState(false),
    mounted = useHydrated(),
    [scrolled, setScrolled] = useState(false);
  const { setOpenSearch } = useSearchContext(),
    { resolvedTheme, setTheme } = useTheme(),
    location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);
  const isActive = usePillarActive();
  const panels = () =>
    Array.from(
      navRef.current?.querySelectorAll<HTMLDetailsElement>("details") ?? [],
    );
  const closePanels = (except?: HTMLDetailsElement) =>
    panels().forEach((panel) => {
      if (panel !== except) panel.open = false;
    });

  useEffect(() => {
    const desktop = matchMedia("(min-width: 961px)");
    const reset = () => {
      window.clearTimeout(hoverTimer.current);
      closePanels();
      setOpen(false);
    };
    desktop.addEventListener("change", reset);
    return () => {
      desktop.removeEventListener("change", reset);
      window.clearTimeout(hoverTimer.current);
    };
  }, []);
  useEffect(() => {
    window.clearTimeout(hoverTimer.current);
    setOpen(false);
    closePanels();
  }, [location.pathname, location.search, location.hash]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu-open", open);
    return () => document.documentElement.removeAttribute("data-menu-open");
  }, [open]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (open) {
        setOpen(false);
        document.getElementById("mobile-navigation-button")?.focus();
      }
      const expanded = panels().find((panel) => panel.open);
      if (expanded) {
        expanded.open = false;
        expanded.querySelector("summary")?.focus();
      }
    };
    const outside = (event: globalThis.PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (!headerRef.current?.contains(event.target)) {
        setOpen(false);
        closePanels();
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  // Precise pointers open a pillar on hover; touch and keyboard use the native disclosure.
  const hoverOpen = (event: PointerEvent<HTMLDetailsElement>) => {
    if (event.pointerType !== "mouse") return;
    const panel = event.currentTarget;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      closePanels(panel);
      if (!panel.open) hoverOpenedAt.current = Date.now();
      panel.open = true;
    }, 90);
  };
  const hoverClose = (event: PointerEvent<HTMLDetailsElement>) => {
    if (event.pointerType !== "mouse") return;
    const panel = event.currentTarget;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      panel.open = false;
    }, 160);
  };

  return (
    <header
      className="site-header"
      ref={headerRef}
      data-scrolled={scrolled || undefined}
    >
      <div className="nav-pill">
        <Link to="/" className="nav-brand" aria-label={t("GameMap home")}>
          <Brand />
        </Link>
        <nav
          className="desktop-navigation"
          aria-label={t("Main navigation")}
          ref={navRef}
        >
          <HomeLinks className="nav-direct" />
          {pillars.map((pillar) =>
            pillar.links.length === 1 ? (
              <NavLink
                key={pillar.id}
                to={pillar.links[0].path}
                className="nav-direct"
                data-pillar={pillar.id}
                data-collection-id={pillar.links[0].collection}
              >
                {t(pillar.label)}
              </NavLink>
            ) : (
              <details
                key={pillar.id}
                className="nav-pillar"
                data-pillar={pillar.id}
                data-active={isActive(pillar) || undefined}
                onPointerEnter={hoverOpen}
                onPointerLeave={hoverClose}
                onToggle={(event) => {
                  if (event.currentTarget.open)
                    closePanels(event.currentTarget);
                }}
              >
                <summary
                  onClick={(event) => {
                    // A click right after hover-open confirms the panel instead of closing it.
                    if (
                      event.currentTarget.parentElement?.hasAttribute("open") &&
                      Date.now() - hoverOpenedAt.current < 600
                    )
                      event.preventDefault();
                  }}
                >
                  {t(pillar.label)} <ChevronDown size={14} aria-hidden="true" />
                </summary>
                <div className="nav-panel">
                  <div className="nav-panel-intro">
                    <span className="eyebrow">{t(pillar.kicker)}</span>
                    <p>{t(pillar.description)}</p>
                  </div>
                  <ul className="nav-panel-links">
                    {pillar.links.map((link) => (
                      <li key={link.path}>
                        <NavLink
                          to={link.path}
                          data-collection-id={link.collection}
                          onClick={() => closePanels()}
                        >
                          <strong>{t(link.title)}</strong>
                          <small>{t(link.blurb)}</small>
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ),
          )}
        </nav>
        <div className="header-controls">
          <button
            className="global-search"
            onClick={() => {
              setOpen(false);
              closePanels();
              setOpenSearch(true);
            }}
            aria-label={t("Search GameMap")}
          >
            <Search size={16} />
            <span>{t("Search GameMap")}…</span>
            <kbd>
              {mounted && !/Mac|iPhone|iPad/.test(navigator.platform)
                ? "Ctrl K"
                : "⌘ K"}
            </kbd>
          </button>
          <LanguageSwitcher />
          <button
            className="quiet-icon"
            aria-label={t("Toggle color theme")}
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun size={17} />
            ) : (
              <Moon size={17} />
            )}
          </button>
          <a
            className="quiet-icon nav-github"
            href="https://github.com/OpenEnvision/GameMap"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GameMap · GitHub"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.38.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .3Z" />
            </svg>
          </a>
          <CommunityAccountLink />
          <button
            id="mobile-navigation-button"
            className="quiet-icon mobile-navigation-button"
            aria-label={t(open ? "Close navigation" : "Open navigation")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="mobile-navigation"
          id="mobile-navigation"
          aria-label={t("Mobile navigation")}
        >
          <HomeLinks className="mobile-direct" onClick={() => setOpen(false)} />
          {pillars.map((pillar, index) =>
            pillar.links.length === 1 ? (
              <NavLink
                key={pillar.id}
                to={pillar.links[0].path}
                className="mobile-direct"
                style={{ "--i": index } as React.CSSProperties}
                onClick={() => setOpen(false)}
              >
                {t(pillar.label)}
              </NavLink>
            ) : (
              <section
                key={pillar.id}
                className="mobile-pillar"
                style={{ "--i": index } as React.CSSProperties}
              >
                <h2>{t(pillar.label)}</h2>
                {pillar.links.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setOpen(false)}
                  >
                    {t(link.title)}
                  </NavLink>
                ))}
              </section>
            ),
          )}
          {communityEnabled && (
            <div className="mobile-utility">
              <Link to="/submit/" onClick={() => setOpen(false)}>
                {t("Submit a game")}
              </Link>
              <Link to="/account/" onClick={() => setOpen(false)}>
                {t("My account")}
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { t } = useSiteI18n();
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-intro">
          <Link to="/" aria-label={t("GameMap home")}>
            <Brand />
          </Link>
          <p>
            {t("AI game development atlas")}
            <br />
            <small>OpenEnvision X Tencent</small>
          </p>
          <div className="footer-links">
            <Link to="/privacy/">{t("Privacy Policy")}</Link>
            <a
              href="https://github.com/OpenEnvision/GameMap/blob/main/docs/reference/media-sources.md"
              target="_blank"
              rel="noreferrer"
            >
              {t("Credits")}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/OpenEnvision/GameMap"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
        <nav className="footer-columns" aria-label={t("Site map")}>
          {pillars.map((pillar) => (
            <div key={pillar.id}>
              <h2>{t(pillar.label)}</h2>
              <ul>
                {pillar.links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>{t(link.title)}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
