import { useEffect, type ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Link,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useRouteError,
} from "react-router";
import { RootProvider } from "fumadocs-ui/provider/react-router";
import AtlasSearch from "./components/search";
import MissingPageRedirect from "./components/missing-page-redirect";
import { SearchStateProvider } from "./lib/search-state";
import { FrameworkLink } from "./components/framework-link";
import { SiteFooter, SiteHeader } from "./components/site-shell";
import "@fontsource-variable/inter/opsz.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";
// Cascade order is deliberate: shared component rules, then the design system,
// the shell, one stylesheet per page template, and finally all motion.
import "./styles/index.css";
import "./styles/community.css";
import "./styles/foundation.css";
import "./styles/shell.css";
import "./styles/home.css";
import "./styles/gallery.css";
import "./styles/collections.css";
import "./styles/detail.css";
import "./styles/game-detail.css";
import "./styles/motion.css";
import { CosmosEffects } from "./components/cosmos/effects";
import { CommunityProvider } from "./lib/community";
import { useHydrated } from "./lib/client-query";
import {
  languageAlternates,
  localeFromPath,
  translate,
} from "../content/locale";
import { siteOrigin } from "../content/site";
import { LocaleProvider, useSiteI18n } from "./lib/i18n";

function ThemeColor() {
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const color = getComputedStyle(root).getPropertyValue("--paper").trim();
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", color);
    };
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    update();
    return () => observer.disconnect();
  }, []);
  return null;
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation(),
    locale = localeFromPath(pathname);
  const alternates = languageAlternates(pathname);
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const absolute = (path: string) => siteOrigin + base + path;
  const canonical = alternates[locale] || alternates.en || alternates.zh;
  const socialImage = absolute("/brand/sunset-valley.webp");
  return (
    <html
      lang={locale === "zh" ? "zh-CN" : "en"}
      className="dark"
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0d0f19" />
        <meta property="og:site_name" content="GameMap" />
        <meta property="og:type" content="website" />
        <meta
          property="og:locale"
          content={locale === "zh" ? "zh_CN" : "en_US"}
        />
        {canonical && <meta property="og:url" content={absolute(canonical)} />}
        <meta property="og:image" content={socialImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={socialImage} />
        <link rel="icon" href={`${import.meta.env.BASE_URL}favicon.svg`} />
        <Meta />
        {canonical && <link rel="canonical" href={absolute(canonical)} />}
        {Object.entries(alternates).map(([language, path]) => (
          <link
            key={language}
            rel="alternate"
            hrefLang={language === "zh" ? "zh-CN" : "en"}
            href={absolute(path)}
          />
        ))}
        <Links />
      </head>
      <body>
        <LocaleProvider locale={locale}>
          <CommunityProvider>
            <SearchStateProvider>
              <RootProvider
                components={{ Link: FrameworkLink }}
                theme={{ defaultTheme: "dark" }}
                search={{ SearchDialog: AtlasSearch }}
                i18n={{
                  locale,
                  translations: {
                    "Search(search dialog)": translate(
                      locale,
                      "Search GameMap…",
                    ),
                    "Close Search(search dialog)(aria-label)": translate(
                      locale,
                      "Close search",
                    ),
                    "No results found(search dialog)": translate(
                      locale,
                      "No matches in this scope.",
                    ),
                    "Search failed(search dialog)": translate(
                      locale,
                      "Search is temporarily unavailable.",
                    ),
                  },
                }}
              >
                <ThemeColor />
                {children}
              </RootProvider>
            </SearchStateProvider>
          </CommunityProvider>
        </LocaleProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { t } = useSiteI18n();
  const hydrated = useHydrated();
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t("Skip to content")}
      </a>
      {/* Static reading and native links work immediately. Form controls must wait
          for hydration so a placeholder query state cannot consume an action. */}
      <fieldset
        className="interactive-surface"
        role="presentation"
        disabled={!hydrated}
        data-client-ready={hydrated}
      >
        <CosmosEffects />
        <SiteHeader />
        <Outlet />
        <SiteFooter />
      </fieldset>
    </>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const { t, href } = useSiteI18n();
  if (isRouteErrorResponse(error) && error.status === 404)
    return <MissingPageRedirect />;
  return (
    <main id="main-content" className="error-page">
      <span className="eyebrow">{t("SOMETHING WENT WRONG")}</span>
      <h1>{t("We could not load this page.")}</h1>
      <p>
        {t(
          "Refresh the page and try again. Your saved collection stays in this browser.",
        )}
      </p>
      <Link className="button button-primary" to={href("/")}>
        {t("Back to GameMap")}
      </Link>
    </main>
  );
}
