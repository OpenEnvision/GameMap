import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useNavigate as useRouterNavigate } from "react-router";
import { KeyRound, Mail, ShieldCheck, UserRound } from "lucide-react";
import { Link, useSiteI18n } from "../lib/i18n";
import { useClientQuery } from "../lib/client-query";
import {
  CommunityScreenshot,
  useCommunity,
  type CommunityOAuthProvider,
  type CommunityWork,
} from "../lib/community";
import { CommunityUnavailable } from "../components/community-unavailable";

function GoogleIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="community-oauth-icon"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="community-oauth-icon"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function HuggingFaceIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="community-oauth-icon"
    >
      <circle cx="12" cy="11.5" r="9.5" fill="#FFD21E" />
      <circle cx="8.6" cy="9.6" r="1.35" fill="#1F2328" />
      <circle cx="15.4" cy="9.6" r="1.35" fill="#1F2328" />
      <circle cx="6.7" cy="12.2" r="1.45" fill="#FF9D0B" opacity="0.7" />
      <circle cx="17.3" cy="12.2" r="1.45" fill="#FF9D0B" opacity="0.7" />
      <path
        d="M8.5 13.5c.9 1.6 2.1 2.4 3.5 2.4s2.6-.8 3.5-2.4"
        fill="none"
        stroke="#1F2328"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M4.2 15.8c-.9.9-1.1 2.3-.3 3.4.8 1.1 2.3 1.2 3.6.5l1.6-.9M19.8 15.8c.9.9 1.1 2.3.3 3.4-.8 1.1-2.3 1.2-3.6.5l-1.6-.9"
        fill="#FFD21E"
        stroke="#1F2328"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function safeExternalUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}

type ModerationQueue = {
  submissions: Array<{
    id: string;
    revision: number;
    payload: CommunityWork & { screenshots: string[] };
    author: string;
    createdAt: string;
  }>;
  reports: Array<{
    id: string;
    commentId: string;
    body: string;
    reason: string;
    gameKey: string;
    createdAt: string;
  }>;
  published: Array<{
    id: string;
    title: string;
    author: string;
  }>;
};

function DirectModerationPanel() {
  const community = useCommunity(),
    { t } = useSiteI18n();
  const [queue, setQueue] = useState<ModerationQueue | null>(null),
    [notes, setNotes] = useState<Record<string, string>>({}),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  const load = useCallback(async () => {
    if (!community?.user?.moderator) return;
    try {
      setQueue(await community.request<ModerationQueue>("/moderation"));
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    }
  }, [community]);
  useEffect(() => {
    void load();
  }, [load]);
  if (!community?.user?.moderator) return null;
  const run = async (work: () => Promise<void>) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await work();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setBusy(false);
    }
  };
  return (
    <section
      className="community-moderation-panel"
      aria-label={t("Moderator review")}
    >
      <div className="community-section-heading">
        <h2>
          <ShieldCheck size={18} /> {t("Moderator review")}
        </h2>
        <div className="community-account-actions">
          <button
            type="button"
            className="button button-secondary"
            disabled={busy}
            onClick={() =>
              void run(async () => {
                const res = await community.request<{ synced: number }>(
                  "/moderation/sync-games",
                  { method: "POST", body: {} },
                );
                setNotice(
                  t("Catalog game index synced ({count} games)", {
                    count: res.synced,
                  }),
                );
              })
            }
          >
            {t("Sync catalog games")}
          </button>
          <button
            type="button"
            className="button button-secondary"
            disabled={busy}
            onClick={() => void load()}
          >
            {t("Refresh")}
          </button>
        </div>
      </div>
      {error && (
        <p className="community-error" role="alert">
          {t(error)}
        </p>
      )}
      {notice && (
        <p className="community-notice" role="status">
          {notice}
        </p>
      )}
      {queue && (
        <>
          <h3>
            {t("Pending game submissions")} ({queue.submissions.length})
          </h3>
          {!queue.submissions.length && (
            <p className="community-empty">
              {t("No pending game submissions.")}
            </p>
          )}
          {queue.submissions.map((item) => {
            const noteKey = `sub:${item.id}:${item.revision}`;
            const noteValue = notes[noteKey] || "";
            return (
              <article key={noteKey} className="community-moderation-item">
                <h4>
                  {item.payload.title} · {item.author}
                </h4>
                <p>{item.payload.description}</p>
                <p>
                  {safeExternalUrl(item.payload.url) ? (
                    <a
                      href={safeExternalUrl(item.payload.url)!}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.payload.url}
                    </a>
                  ) : (
                    <span>{item.payload.url}</span>
                  )}
                </p>
                <div className="community-upload-previews">
                  {(item.payload.screenshots || []).map((sid) => (
                    <figure key={sid}>
                      <CommunityScreenshot
                        id={sid}
                        alt={t("Your submitted screenshot")}
                      />
                    </figure>
                  ))}
                </div>
                <label>
                  {t("Moderation note")}
                  <input
                    value={noteValue}
                    onChange={(event) =>
                      setNotes((old) => ({
                        ...old,
                        [noteKey]: event.target.value,
                      }))
                    }
                    placeholder={t("Provide a review note")}
                  />
                </label>
                <div className="community-account-actions">
                  <button
                    type="button"
                    className="button button-primary"
                    disabled={busy || !noteValue.trim()}
                    onClick={() =>
                      void run(async () => {
                        await community.request("/moderation/review", {
                          method: "POST",
                          body: {
                            id: item.id,
                            revision: item.revision,
                            approve: true,
                            note: noteValue.trim(),
                            screenshots: item.payload.screenshots || [],
                          },
                        });
                        setNotice(t("Submission approved"));
                      })
                    }
                  >
                    {t("Approve")}
                  </button>
                  <button
                    type="button"
                    className="button button-secondary"
                    disabled={busy || !noteValue.trim()}
                    onClick={() =>
                      void run(async () => {
                        await community.request("/moderation/review", {
                          method: "POST",
                          body: {
                            id: item.id,
                            revision: item.revision,
                            approve: false,
                            note: noteValue.trim(),
                          },
                        });
                        setNotice(t("Changes requested"));
                      })
                    }
                  >
                    {t("Request changes")}
                  </button>
                </div>
              </article>
            );
          })}
          <h3>
            {t("Open comment reports")} ({queue.reports.length})
          </h3>
          {!queue.reports.length && (
            <p className="community-empty">{t("No open comment reports.")}</p>
          )}
          {queue.reports.map((rep) => {
            const noteKey = `rep:${rep.id}`;
            const noteValue = notes[noteKey] || "";
            return (
              <article key={noteKey} className="community-moderation-item">
                <p>
                  <strong>{rep.gameKey}</strong>: {rep.body}
                </p>
                <p>
                  {t("Reason for reporting")}: {rep.reason}
                </p>
                <label>
                  {t("Moderation note")}
                  <input
                    value={noteValue}
                    onChange={(event) =>
                      setNotes((old) => ({
                        ...old,
                        [noteKey]: event.target.value,
                      }))
                    }
                    placeholder={t("Provide a review note")}
                  />
                </label>
                <div className="community-account-actions">
                  <button
                    type="button"
                    className="button button-primary"
                    disabled={busy || !noteValue.trim()}
                    onClick={() =>
                      void run(async () => {
                        await community.request("/moderation/report", {
                          method: "POST",
                          body: {
                            id: rep.id,
                            hide: true,
                            note: noteValue.trim(),
                          },
                        });
                        setNotice(t("Comment hidden"));
                      })
                    }
                  >
                    {t("Hide comment")}
                  </button>
                  <button
                    type="button"
                    className="button button-secondary"
                    disabled={busy || !noteValue.trim()}
                    onClick={() =>
                      void run(async () => {
                        await community.request("/moderation/report", {
                          method: "POST",
                          body: {
                            id: rep.id,
                            hide: false,
                            note: noteValue.trim(),
                          },
                        });
                        setNotice(t("Report dismissed"));
                      })
                    }
                  >
                    {t("Keep comment")}
                  </button>
                </div>
              </article>
            );
          })}
          {queue.published.length > 0 && (
            <>
              <h3>
                {t("Published")} ({queue.published.length})
              </h3>
              {queue.published.map((work) => {
                const noteKey = `pub:${work.id}`;
                const noteValue = notes[noteKey] || "";
                return (
                  <article key={noteKey} className="community-moderation-item">
                    <h4>
                      {work.title} · {work.author}
                    </h4>
                    <label>
                      {t("Moderation note")}
                      <input
                        value={noteValue}
                        onChange={(event) =>
                          setNotes((old) => ({
                            ...old,
                            [noteKey]: event.target.value,
                          }))
                        }
                        placeholder={t("Provide a review note")}
                      />
                    </label>
                    <div className="community-account-actions">
                      <button
                        type="button"
                        className="button button-secondary"
                        disabled={busy || !noteValue.trim()}
                        onClick={() =>
                          void run(async () => {
                            await community.request("/moderation/unpublish", {
                              method: "POST",
                              body: {
                                id: work.id,
                                note: noteValue.trim(),
                              },
                            });
                            setNotice(t("Withdrawn"));
                          })
                        }
                      >
                        {t("Withdraw")}
                      </button>
                    </div>
                  </article>
                );
              })}
            </>
          )}
        </>
      )}
    </section>
  );
}

export default function Account() {
  const community = useCommunity(),
    { locale, t } = useSiteI18n(),
    [params] = useClientQuery(),
    routerNavigate = useRouterNavigate();
  const [mode, setMode] = useState<"login" | "signup" | "magic">("login"),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [displayName, setDisplayName] = useState<string | null>(null);
  const fallback = locale === "zh" ? "/zh/examples/" : "/examples/";
  const rawReturnTo = params.get("returnTo");
  const returnTo = (() => {
    try {
      const origin =
          typeof window === "undefined"
            ? "http://localhost"
            : window.location.origin,
        url = new URL(rawReturnTo || fallback, origin);
      if (url.origin !== origin) return fallback;
      const basePrefix = String(import.meta.env?.BASE_URL || "/").replace(
        /\/$/,
        "",
      );
      const pathname =
        basePrefix && url.pathname.startsWith(basePrefix + "/")
          ? url.pathname.slice(basePrefix.length)
          : url.pathname;
      return /^\/(?:zh\/)?(?:examples|cases|research|submit|account|works)(?:\/|$)/.test(
        pathname,
      )
        ? pathname + url.search + url.hash
        : fallback;
    } catch {
      return fallback;
    }
  })();
  useEffect(() => {
    if (
      community?.ready &&
      community.user &&
      rawReturnTo &&
      !/^\/(?:zh\/)?account(?:\/|$)/.test(returnTo)
    ) {
      void routerNavigate(returnTo, { replace: true });
    }
  }, [
    community?.ready,
    community?.user,
    rawReturnTo,
    returnTo,
    routerNavigate,
  ]);
  const action = async (work: () => Promise<void>) => {
    setBusy(true);
    setError("");
    setNotice("");
    community?.clearAuthError();
    try {
      await work();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Request failed");
    } finally {
      setBusy(false);
    }
  };
  const oauthProviders: Array<{
    id: CommunityOAuthProvider;
    enabled: boolean;
    continueLabel: string;
    disabledLabel: string;
    icon: ReactNode;
  }> = [
    {
      id: "google",
      enabled: Boolean(community?.settings.google),
      continueLabel: t("Continue with Google"),
      disabledLabel: t("Google login not configured"),
      icon: <GoogleIcon />,
    },
    {
      id: "github",
      enabled: Boolean(community?.settings.github),
      continueLabel: t("Continue with GitHub"),
      disabledLabel: t("GitHub login not configured"),
      icon: <GitHubIcon />,
    },
    {
      id: "huggingface",
      enabled: Boolean(community?.settings.huggingface),
      continueLabel: t("Continue with Hugging Face"),
      disabledLabel: t("Hugging Face login not configured"),
      icon: <HuggingFaceIcon />,
    },
  ];
  const hasUnconfiguredOAuth = oauthProviders.some((item) => !item.enabled);
  const startOAuth = (provider: CommunityOAuthProvider) => {
    if (community?.startOAuthLogin) {
      return community.startOAuthLogin(provider, returnTo);
    }
    if (provider === "github" && community?.startGitHubLogin) {
      return community.startGitHubLogin(returnTo);
    }
    return Promise.resolve("");
  };
  const activeError = error || community?.authError || "";
  return (
    <main
      id="main-content"
      className="site-main community-account-page community-page"
    >
      <title>{t("Your account — GameMap")}</title>
      <span className="community-page-art" aria-hidden="true" />
      <div className="community-stage">
        <div className="community-intro">
          <header className="page-heading">
            <h1>{t("Your account")}</h1>
          </header>
          <ul className="community-perks">
            <li>
              <strong>{t("Rate games")}</strong>
              {t("Score playable records from one to five stars.")}
            </li>
            <li>
              <strong>{t("Join the discussion")}</strong>
              {t("Comment on games and flag problems for moderators.")}
            </li>
            <li>
              <strong>{t("Submit your game")}</strong>
              {t(
                "Send your own work for review; it stays private until approved.",
              )}
            </li>
          </ul>
        </div>
        <div className="community-account-card">
          {!community ? (
            <CommunityUnavailable />
          ) : !community.ready ? (
            <p role="status">{t("Checking your session…")}</p>
          ) : !community.settings.configured ? (
            <p className="community-error" role="status">
              {t(
                "Community service has not been configured. You can still browse all games.",
              )}
            </p>
          ) : community.user ? (
            <>
              <div className="community-profile-heading">
                <span className="community-avatar">
                  <UserRound size={23} />
                </span>
                <div>
                  <h2>{community.user.displayName}</h2>
                  <p>{community.user.email}</p>
                </div>
              </div>
              <form
                method="post"
                className="community-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  void action(async () => {
                    await community.request("/profile", {
                      method: "POST",
                      body: { displayName: displayName?.trim() },
                    });
                    await community.refreshSession();
                    setNotice(t("Profile updated"));
                  });
                }}
              >
                <label>
                  {t("Public display name")}
                  <input
                    autoComplete="nickname"
                    minLength={1}
                    maxLength={40}
                    value={displayName ?? community.user.displayName}
                    onChange={(event) => setDisplayName(event.target.value)}
                    required
                  />
                </label>
                <button
                  className="button button-secondary"
                  disabled={busy || !displayName?.trim()}
                >
                  {t("Save name")}
                </button>
              </form>
              <div className="community-account-actions">
                <Link className="button button-primary" to="/submit/">
                  {t("Submit your game")}
                </Link>
                <button
                  className="button button-secondary"
                  disabled={busy}
                  onClick={() =>
                    void action(async () => {
                      await community.request("/auth/logout", {
                        method: "POST",
                      });
                      await community.refreshSession();
                      setNotice(t("Signed out"));
                    })
                  }
                >
                  {t("Sign out")}
                </button>
              </div>
              <p className="community-muted">
                {t(
                  "Your email is private. Other players see only your display name.",
                )}
              </p>
              <DirectModerationPanel />
            </>
          ) : (
            <>
              <div
                className="community-auth-tabs"
                role="tablist"
                aria-label={t("Sign-in method")}
              >
                {(
                  [
                    ["login", t("Sign in")],
                    ["signup", t("Create account")],
                    ["magic", t("Email link")],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    role="tab"
                    aria-selected={mode === value}
                    onClick={() => {
                      setMode(value);
                      setError("");
                      setNotice("");
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {params.get("error") === "invalid_link" && (
                <p role="alert" className="community-error">
                  {t(
                    "This sign-in link expired or belongs to another browser. Request a fresh link here.",
                  )}
                </p>
              )}
              <form
                method="post"
                className="community-form"
                key={mode}
                onSubmit={(event) => {
                  event.preventDefault();
                  const data = new FormData(event.currentTarget),
                    email = String(data.get("email") || ""),
                    password = String(data.get("password") || "");
                  void action(async () => {
                    if (mode === "login") {
                      await community.request("/auth/login", {
                        method: "POST",
                        body: { email, password },
                      });
                      await community.refreshSession();
                      void routerNavigate(returnTo, { replace: true });
                    } else if (mode === "signup") {
                      const result = await community.request<{
                        verificationRequired: boolean;
                      }>("/auth/signup", {
                        method: "POST",
                        body: {
                          email,
                          password,
                          displayName: String(data.get("displayName") || ""),
                          returnTo,
                        },
                      });
                      if (!result.verificationRequired) {
                        await community.refreshSession();
                        void routerNavigate(returnTo, { replace: true });
                      } else
                        setNotice(
                          t(
                            "Check your inbox and open the confirmation link in this browser. Then you can rate, comment and submit.",
                          ),
                        );
                    } else {
                      await community.request("/auth/magic-link", {
                        method: "POST",
                        body: { email, returnTo },
                      });
                      setNotice(
                        t(
                          "Check your inbox. Open the sign-in link in this browser.",
                        ),
                      );
                    }
                  });
                }}
              >
                {mode === "signup" && (
                  <label>
                    {t("Display name")}
                    <input
                      name="displayName"
                      autoComplete="nickname"
                      maxLength={40}
                      required
                    />
                  </label>
                )}
                <label>
                  {t("Email")}
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
                {mode !== "magic" && (
                  <label>
                    {t("Password")}
                    <input
                      name="password"
                      type="password"
                      autoComplete={
                        mode === "signup" ? "new-password" : "current-password"
                      }
                      minLength={mode === "signup" ? 12 : 1}
                      maxLength={128}
                      required
                    />
                    {mode === "signup" && (
                      <small>
                        {t(
                          "Use at least 12 characters. Verify your email before participating.",
                        )}
                      </small>
                    )}
                  </label>
                )}
                <button
                  className="button button-primary"
                  disabled={
                    busy ||
                    (mode === "signup" && community.settings.signup === false)
                  }
                >
                  {mode === "magic" ? (
                    <Mail size={17} />
                  ) : (
                    <KeyRound size={17} />
                  )}
                  {busy
                    ? t("Please wait…")
                    : mode === "login"
                      ? t("Sign in")
                      : mode === "signup"
                        ? t("Create account")
                        : t("Send sign-in link")}
                </button>
                {mode === "signup" && community.settings.signup === false && (
                  <p className="community-error">
                    {t("Public signup is not enabled yet.")}
                  </p>
                )}
              </form>
              <div className="community-auth-divider">
                <span>{t("or")}</span>
              </div>
              <div
                className="community-oauth-list"
                aria-label={t("Third-party sign-in")}
              >
                {oauthProviders.map((provider) =>
                  provider.enabled ? (
                    community.startOAuthLogin ||
                    (provider.id === "github" && community.startGitHubLogin) ? (
                      <button
                        key={provider.id}
                        type="button"
                        className="button button-secondary community-oauth-button"
                        disabled={busy}
                        onClick={() =>
                          void action(async () => {
                            await startOAuth(provider.id);
                          })
                        }
                      >
                        {provider.icon}
                        {provider.continueLabel}
                      </button>
                    ) : (
                      <a
                        key={provider.id}
                        className="button button-secondary community-oauth-button"
                        href={`/api/community/auth/${provider.id}?returnTo=${encodeURIComponent(returnTo)}`}
                      >
                        {provider.icon}
                        {provider.continueLabel}
                      </a>
                    )
                  ) : (
                    <button
                      key={provider.id}
                      type="button"
                      className="button button-secondary community-oauth-button"
                      disabled
                    >
                      {provider.icon}
                      {provider.disabledLabel}
                    </button>
                  ),
                )}
              </div>
              {hasUnconfiguredOAuth && (
                <p className="community-muted">
                  {t(
                    "The operator must configure OAuth providers before disabled sign-in options can be used.",
                  )}
                </p>
              )}
              <p className="community-muted">
                {t("Read how account and OAuth data are handled in our")}{" "}
                <Link to="/privacy/">{t("Privacy Policy")}</Link>.
              </p>
            </>
          )}
          {activeError && (
            <p className="community-error" role="alert">
              {t(activeError)}
            </p>
          )}
          {notice && (
            <p className="community-notice" role="status">
              {notice}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
