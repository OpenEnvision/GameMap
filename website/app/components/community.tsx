import { useCallback, useEffect, useState } from "react";
import { MessageCircle, Star, UserRound, Plus } from "lucide-react";
import { useLocation } from "react-router";
import { useHydrated } from "../lib/client-query";
import { Link, useSiteI18n } from "../lib/i18n";
import { useCommunity, type GameStats } from "../lib/community";

export function CommunityAccountLink() {
  const community = useCommunity(),
    { t } = useSiteI18n();
  if (!community) return null;
  return (
    <>
      <Link className="community-submit-link" to="/submit/">
        <Plus size={15} />
        <span>{t("Submit a game")}</span>
      </Link>
      <Link className="community-account-link" to="/account/">
        <UserRound size={16} />
        <span>{community.user?.displayName || t("Sign in")}</span>
      </Link>
    </>
  );
}
export function RatingSummary({
  gameKey,
  recordUrl,
}: {
  gameKey: string;
  recordUrl: string;
}) {
  const community = useCommunity(),
    { t } = useSiteI18n(),
    userId = community?.user?.id,
    load = community?.loadStats;
  useEffect(() => {
    load?.([gameKey]);
  }, [load, gameKey, userId, community?.version]);
  if (!community) return null;
  const score = community.stats[gameKey];
  return (
    <Link
      className="game-rating-summary"
      to={recordUrl + (recordUrl.includes("#") ? "" : "#community")}
      aria-label={t("Ratings and comments")}
      data-community-game={gameKey}
    >
      <Star
        size={14}
        fill={score?.count ? "currentColor" : "none"}
        aria-hidden="true"
      />
      <span>
        {score
          ? score.count
            ? `${Number(score.average).toFixed(1)} / 5`
            : t("Not rated yet")
          : community.unavailable
            ? t("Ratings unavailable")
            : t("Ratings & comments")}
      </span>
      {score && <small>{t("{count} ratings", { count: score.count })}</small>}
      {score && score.comments > 0 && (
        <small>
          <MessageCircle size={12} />
          {score.comments}
        </small>
      )}
    </Link>
  );
}

type Comment = {
  id: string;
  body: string;
  createdAt: string;
  author: string;
  mine: boolean;
};
type Discussion = {
  game: { title: string };
  stats: GameStats;
  comments: Comment[];
};
export function CommunityPanel({
  gameKey,
  sectionIndex,
}: {
  gameKey: string;
  sectionIndex?: number;
}) {
  const community = useCommunity(),
    { locale, t } = useSiteI18n();
  const request = community?.request,
    updateStats = community?.updateStats,
    userId = community?.user?.id;
  const [discussion, setDiscussion] = useState<Discussion | null>(null),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  const [hasMore, setHasMore] = useState(false);
  const [body, setBody] = useState(""),
    [composerOpen, setComposerOpen] = useState(false),
    [reportId, setReportId] = useState(""),
    [reason, setReason] = useState(""),
    [pendingScore, setPendingScore] = useState(0);
  const reload = useCallback(async () => {
    if (!request) {
      setLoading(false);
      return;
    }
    try {
      const value = await request<Discussion>(
        "/games/" + encodeURIComponent(gameKey),
      );
      setDiscussion(value);
      setHasMore(value.comments.length === 30);
      updateStats?.(gameKey, value.stats);
      setError("");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Community unavailable",
      );
    } finally {
      setLoading(false);
    }
  }, [request, gameKey, updateStats]);
  useEffect(() => {
    setLoading(true);
    setDiscussion(null);
    setComposerOpen(false);
    void reload();
  }, [reload, userId]);
  const action = async (work: () => Promise<void>) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await work();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Request failed");
    } finally {
      setBusy(false);
    }
  };
  const score = discussion?.stats;
  const location = useLocation(),
    hydrated = useHydrated();
  const loginURL =
    "/account/?returnTo=" +
    encodeURIComponent(
      location.pathname + (hydrated ? location.search : "") + "#community",
    );
  if (!community) return null;
  const rated = Boolean(score?.count);
  const hasComments = Boolean(discussion?.comments.length);
  const showThread = hasComments || composerOpen;
  const compactBar = !rated && !showThread;
  const activeScore = pendingScore || score?.mine || 0;
  const ratingStars = (inline = false) => (
    <fieldset
      className={`community-stars${inline ? " is-inline" : ""}`}
      disabled={busy}
      onMouseLeave={() => setPendingScore(0)}
    >
      <legend className={inline ? "sr-only" : undefined}>
        {t("Your rating · you can change it")}
      </legend>
      {[1, 2, 3, 4, 5].map((value) => (
        <label
          key={value}
          className={activeScore >= value ? "is-lit" : undefined}
          title={t("{count} stars", { count: value })}
          onMouseEnter={() => setPendingScore(value)}
        >
          <input
            type="radio"
            name={`rating-${gameKey}`}
            aria-label={t("{count} stars", { count: value })}
            checked={score?.mine === value}
            onChange={() =>
              void action(async () => {
                const next = await request!<GameStats>(
                  "/games/" + encodeURIComponent(gameKey) + "/rating",
                  { method: "POST", body: { score: value } },
                );
                setDiscussion((old) => (old ? { ...old, stats: next } : old));
                updateStats?.(gameKey, next);
                setNotice(t("Rating saved"));
                setPendingScore(0);
              })
            }
          />
          <Star
            size={inline ? 16 : 18}
            fill={activeScore >= value ? "currentColor" : "none"}
            aria-hidden="true"
          />
        </label>
      ))}
    </fieldset>
  );

  if (compactBar) {
    return (
      <section
        id="community"
        className="community-panel is-compact"
        aria-labelledby="community-heading"
      >
        <div className="community-compact-bar">
          <div className="community-compact-lead">
            {sectionIndex ? (
              <span className="game-section-index" aria-hidden="true">
                {String(sectionIndex).padStart(2, "0")}
              </span>
            ) : null}
            <h2 id="community-heading" className="community-compact-heading">
              {t("Ratings & discussion")}
            </h2>
            {loading && !discussion ? (
              <span className="community-compact-status" role="status">
                {t("Loading discussion…")}
              </span>
            ) : discussion ? (
              <span className="community-compact-status">
                {t("Not rated yet")}
              </span>
            ) : null}
          </div>

          {discussion && (
            <div className="community-compact-actions">
              {community.user ? (
                <>
                  {ratingStars(true)}
                  <button
                    type="button"
                    className="community-text-button"
                    onClick={() => setComposerOpen(true)}
                  >
                    {t("Write a comment")}
                  </button>
                </>
              ) : (
                <Link to={loginURL} className="community-login-prompt">
                  {t("Sign in to rate or comment")}
                </Link>
              )}
            </div>
          )}
        </div>
        <noscript>
          <p className="community-compact-noscript">
            {t(
              "Enable JavaScript to sign in, rate and comment. Game information remains readable without it.",
            )}
          </p>
        </noscript>
        {error && (
          <p className="community-error" role="alert">
            {t(error)}{" "}
            <button
              type="button"
              className="community-text-button"
              onClick={() => void reload()}
              disabled={busy || loading}
            >
              {t("Retry")}
            </button>
          </p>
        )}
        {notice && (
          <p className="community-notice" role="status">
            {notice}
          </p>
        )}
      </section>
    );
  }

  return (
    <section
      id="community"
      className="community-panel"
      aria-labelledby="community-heading"
    >
      <div
        className={sectionIndex ? "game-section-head" : "record-section-head"}
      >
        {sectionIndex ? (
          <span className="game-section-index" aria-hidden="true">
            {String(sectionIndex).padStart(2, "0")}
          </span>
        ) : (
          <span className="record-section-index" aria-hidden="true" />
        )}
        <h2 id="community-heading">{t("Ratings & discussion")}</h2>
      </div>
      <noscript>
        <p>
          {t(
            "Enable JavaScript to sign in, rate and comment. Game information remains readable without it.",
          )}
        </p>
      </noscript>
      {error && (
        <p className="community-error" role="alert">
          {t(error)}{" "}
          <button
            type="button"
            className="community-text-button"
            onClick={() => void reload()}
            disabled={busy || loading}
          >
            {t("Retry")}
          </button>
        </p>
      )}
      {notice && (
        <p className="community-notice" role="status">
          {notice}
        </p>
      )}
      {discussion && (
        <>
          <section className="content-field">
            <h3>{t("Rating")}</h3>
            <div className="community-rating">
              {rated && (
                <div className="community-rating-figure">
                  <strong>{Number(score?.average).toFixed(1)}</strong>
                  <span>/ 5</span>
                </div>
              )}
              <p className="community-rating-line">
                <span>
                  {rated
                    ? t("{count} player ratings", { count: score?.count || 0 })
                    : t("Not rated yet")}
                </span>
                {community.user && !showThread && (
                  <button
                    type="button"
                    className="community-text-button"
                    onClick={() => setComposerOpen(true)}
                  >
                    {t("Write a comment")}
                  </button>
                )}
              </p>
              {community.user ? (
                ratingStars(false)
              ) : (
                <Link to={loginURL} className="community-login-prompt">
                  {t("Sign in to rate or comment")}
                </Link>
              )}
            </div>
          </section>
          {showThread && (
            <section className="content-field">
              <h3>
                {t("Comments")}
                {(score?.comments || 0) > 0 && (
                  <span className="community-count">{score?.comments}</span>
                )}
              </h3>
              <div className="community-thread">
                {community.user && (
                  <form
                    method="post"
                    className="community-comment-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      void action(async () => {
                        await request!(
                          "/games/" + encodeURIComponent(gameKey) + "/comments",
                          { method: "POST", body: { body } },
                        );
                        setBody("");
                        await reload();
                        setNotice(t("Comment published"));
                      });
                    }}
                  >
                    <label htmlFor="new-game-comment">
                      {t("Be constructive and respectful.")}
                    </label>
                    <textarea
                      id="new-game-comment"
                      value={body}
                      onChange={(event) => setBody(event.target.value)}
                      minLength={1}
                      maxLength={2000}
                      rows={3}
                      required
                      placeholder={t(
                        "What did you enjoy? What could be improved?",
                      )}
                    />
                    <div>
                      <small>{body.length} / 2000</small>
                      <div className="community-comment-form-actions">
                        {!hasComments && (
                          <button
                            type="button"
                            className="community-text-button"
                            onClick={() => setComposerOpen(false)}
                          >
                            {t("Cancel")}
                          </button>
                        )}
                        <button
                          className="button button-primary"
                          disabled={busy || !body.trim()}
                        >
                          {busy ? t("Sending…") : t("Post comment")}
                        </button>
                      </div>
                    </div>
                  </form>
                )}
                <div className="community-comment-list">
                  {discussion.comments.map((comment) => (
                    <article
                      key={comment.id}
                      className="community-comment"
                      data-comment-id={comment.id}
                    >
                      <div>
                        <span className="community-avatar" aria-hidden="true">
                          {comment.author.slice(0, 1).toUpperCase()}
                        </span>
                        <strong>{comment.author}</strong>
                        <time dateTime={comment.createdAt}>
                          {new Intl.DateTimeFormat(
                            locale === "zh" ? "zh-CN" : "en",
                            {
                              dateStyle: "medium",
                              timeStyle: "short",
                            },
                          ).format(new Date(comment.createdAt))}
                        </time>
                      </div>
                      <p>{comment.body}</p>
                      {community?.user && (
                        <div className="community-comment-actions">
                          {comment.mine ? (
                            <button
                              disabled={busy}
                              onClick={() => {
                                if (window.confirm(t("Delete your comment?")))
                                  void action(async () => {
                                    await request!("/comments/" + comment.id, {
                                      method: "DELETE",
                                    });
                                    await reload();
                                  });
                              }}
                            >
                              {t("Delete")}
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setReportId(
                                  reportId === comment.id ? "" : comment.id,
                                );
                                setReason("");
                              }}
                            >
                              {t("Report")}
                            </button>
                          )}
                        </div>
                      )}
                      {reportId === comment.id && (
                        <form
                          method="post"
                          className="community-report"
                          onSubmit={(event) => {
                            event.preventDefault();
                            void action(async () => {
                              await request!(
                                "/comments/" + comment.id + "/report",
                                {
                                  method: "POST",
                                  body: { reason },
                                },
                              );
                              setReportId("");
                              setNotice(t("Report sent to moderators"));
                            });
                          }}
                        >
                          <label>
                            {t("Reason for reporting")}
                            <textarea
                              minLength={5}
                              maxLength={1000}
                              value={reason}
                              onChange={(event) =>
                                setReason(event.target.value)
                              }
                              required
                            />
                          </label>
                          <button
                            className="button button-secondary"
                            disabled={busy}
                          >
                            {t("Submit report")}
                          </button>
                        </form>
                      )}
                    </article>
                  ))}
                </div>
                {hasMore && (
                  <button
                    type="button"
                    className="community-text-button"
                    disabled={busy}
                    onClick={() =>
                      void action(async () => {
                        const before = discussion.comments.at(-1)!.createdAt;
                        const next = await request!<Discussion>(
                          "/games/" +
                            encodeURIComponent(gameKey) +
                            "?before=" +
                            encodeURIComponent(before),
                        );
                        setDiscussion((old) =>
                          old
                            ? {
                                ...old,
                                comments: [...old.comments, ...next.comments],
                              }
                            : old,
                        );
                        setHasMore(next.comments.length === 30);
                      })
                    }
                  >
                    {t("Load earlier comments")}
                  </button>
                )}
              </div>
            </section>
          )}
        </>
      )}
    </section>
  );
}
