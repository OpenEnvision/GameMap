import { Link, useSiteI18n } from "../lib/i18n";

export default function PrivacyPolicy() {
  const { t } = useSiteI18n();
  return (
    <main id="main-content" className="site-main legal-page">
      <title>{t("Privacy Policy — GameMap")}</title>
      <header className="page-heading legal-heading">
        <p className="legal-eyebrow">{t("Last updated: December 23, 2026")}</p>
        <h1>{t("Privacy Policy")}</h1>
        <p className="content-lead">
          {t(
            "GameMap is an open AI game development atlas published by OpenEnvision at openenvision.org/GameMap. This policy explains what limited information is processed when you browse the catalog or sign in to participate in community features.",
          )}
        </p>
      </header>

      <div className="legal-sections">
        <section>
          <h2>{t("1. Browsing without an account")}</h2>
          <p>
            {t(
              "You can browse all catalog games, papers, resources, and research entries without creating an account. GameMap does not run third-party advertising trackers or behavioral analytics cookies.",
            )}
          </p>
          <p>
            {t(
              "Static pages are served through GitHub Pages, which processes standard network request metadata (such as IP address and user agent) according to GitHub's privacy statement. Theme preferences and local resource bookmarks stay in your browser.",
            )}
          </p>
        </section>

        <section>
          <h2>{t("2. Information collected when you sign in")}</h2>
          <p>
            {t(
              "Community sign-in is optional and supports email (password or magic link) as well as third-party OAuth/OIDC sign-in with Google, GitHub, and Hugging Face through Supabase Auth.",
            )}
          </p>
          <ul>
            <li>
              <strong>{t("Account identifiers:")}</strong>{" "}
              {t(
                "We receive your email address and basic public profile name or username from your chosen sign-in provider (using standard openid, profile, and email scopes) to create and authenticate your GameMap account.",
              )}
            </li>
            <li>
              <strong>{t("Public vs. private fields:")}</strong>{" "}
              {t(
                "Your email address is kept private and is never shown to other visitors. Only your public display name (which you can edit at any time on the account page) appears alongside comments or approved submissions.",
              )}
            </li>
            <li>
              <strong>{t("Browser session storage:")}</strong>{" "}
              {t(
                "Your browser's localStorage stores your Supabase authentication tokens and a temporary PKCE verification value strictly to complete login and keep your session active.",
              )}
            </li>
          </ul>
        </section>

        <section>
          <h2>{t("3. Community activity and submissions")}</h2>
          <p>
            {t(
              "When signed in, we store the content you intentionally submit: 1-to-5 star game ratings, comments, abuse reports, and game submission forms with uploaded gameplay screenshots.",
            )}
          </p>
          <p>
            {t(
              "Uploaded screenshots are normalized in your browser to WebP (stripping EXIF metadata) and kept in private storage until a moderator approves the submission.",
            )}
          </p>
        </section>

        <section>
          <h2>{t("4. How we use data and third-party services")}</h2>
          <p>
            {t(
              "We use account and community data solely to authenticate users, display community ratings and discussions, review submitted games, and prevent spam or abuse. We never sell personal data or share it with advertisers.",
            )}
          </p>
          <p>
            {t(
              "Infrastructure providers involved in operating GameMap include GitHub Pages (static website hosting), Supabase Cloud (authentication, PostgreSQL database, and screenshot storage), and the OAuth provider you choose when clicking Google, GitHub, or Hugging Face sign-in.",
            )}
          </p>
        </section>

        <section>
          <h2>{t("5. Data control, deletion, and contact")}</h2>
          <p>
            {t(
              "You can change your public display name or sign out at any time from your account page, delete your own comments, or withdraw pending game submissions.",
            )}
          </p>
          <p>
            {t(
              "To request permanent deletion of your account and associated records, or for privacy questions, open an issue or contact the maintainers through the",
            )}{" "}
            <a
              href="https://github.com/OpenEnvision/GameMap/issues"
              target="_blank"
              rel="noreferrer"
            >
              {t("OpenEnvision/GameMap GitHub repository")}
            </a>
            .
          </p>
        </section>
      </div>

      <nav className="legal-back" aria-label={t("Related pages")}>
        <Link className="button button-secondary" to="/account/">
          {t("Back to account")}
        </Link>
        <Link className="button button-secondary" to="/">
          {t("GameMap home")}
        </Link>
      </nav>
    </main>
  );
}
