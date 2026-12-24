import { useEffect } from "react";
import {
  useLoaderData,
  useLocation,
  type LoaderFunctionArgs,
} from "react-router";
import { Link, useSiteI18n } from "../lib/i18n";
import { gamePlatforms } from "../../content/game-platforms";
import { PlatformFacts } from "../components/platform-facts";
import { useHydrated } from "../lib/client-query";
import {
  content as englishContent,
  contentFor,
  sources,
} from "../../content/registry.server";
import type { ContentEntry } from "../../content/models";
import { researchRecordVisible } from "../../content/research-visibility";
import { isCatalogResource } from "../../src/types";
import { detailRoutes, pages } from "../../content/site";
import { unlocalizedPath } from "../../content/locale";
import {
  RecordDocument,
  RecordSectionHead,
  RecordShelf,
  recordingOrder,
  researchReturnPath,
  type RecordOutlineItem,
} from "../components/content";
import { CatalogIcon } from "../components/catalog-icon";
import { ResourceMark } from "../components/resource-mark";
import { agentKindGlyphs, testingKindGlyphs } from "../lib/catalog";
import {
  GameDocument,
  type LinkedResourceInfo,
  type RelatedGameCard,
} from "../components/game-document";
import { CommunityPanel } from "../components/community";
import { communityEnabled } from "../lib/community";

function isGameEntry(
  entry: ContentEntry,
): entry is
  | ContentEntry<"example">
  | ContentEntry<"foundation">
  | ContentEntry<"threejs-game"> {
  return (
    entry.kind === "example" ||
    entry.kind === "foundation" ||
    entry.kind === "threejs-game"
  );
}

function engineToken(value: string) {
  return value.toLowerCase().split(/[·/,(\s]+/)[0] || "";
}

function collectionReturnPath(state: unknown, kind: "agent" | "resource") {
  if (!state || typeof state !== "object") return undefined;
  const field = `${kind}ReturnTo`;
  const value = (state as Record<string, unknown>)[field];
  if (typeof value !== "string") return undefined;
  const pathname = value.split(/[?#]/)[0];
  const path = unlocalizedPath(pathname);
  const collection = {
    agent: pages.agents.path,
    resource: pages.resources.path,
  }[kind];
  if (path !== collection && path + "/" !== collection) return undefined;
  return collection + value.slice(pathname.length);
}

function resourceExamples(
  content: ReturnType<typeof contentFor>,
  resourceId: string,
) {
  const examples = content.examplesFor({ kind: "resource", id: resourceId });
  const ranked = examples.map((example) => ({
    example,
    score:
      (example.blocks.some((block) => block.type === "image") ? 4 : 0) +
      (example.data.intake ? 0 : 2) +
      (example.data.demo.kind === "playable" ? 1 : 0),
  }));
  ranked.sort((a, b) => b.score - a.score);
  const featured = ranked.slice(0, 6).map(({ example }) => example);
  const featuredKeys = new Set(featured.map(({ key }) => key));
  const more = examples
    .filter(({ key }) => !featuredKeys.has(key))
    .map((example) => ({
      key: example.key,
      title: example.title,
      url: content.gameRedirectFor(example)?.url || example.url,
    }));
  return { featured, more };
}

function pickRelatedGames(
  content: ReturnType<typeof contentFor>,
  current:
    | ContentEntry<"example">
    | ContentEntry<"foundation">
    | ContentEntry<"threejs-game">,
): RelatedGameCard[] {
  const currentTrack =
    current.kind === "threejs-game" ? "3d" : current.data.track;
  const currentEngine =
    current.kind === "threejs-game"
      ? "three.js"
      : engineToken(current.data.engine || "");
  const currentResources = new Set(
    current.kind === "threejs-game" ? [] : current.data.resourceIds || [],
  );

  const candidates = [
    ...content.all("example"),
    ...content.all("foundation"),
  ].filter(
    (other) => other.key !== current.key && !content.gameAliasFor(other),
  );

  const scored = candidates.map((other, order) => {
    const image = other.blocks.find((block) => block.type === "image");
    let score = 0;
    if (image) score += 100;
    if (!("intake" in other.data && other.data.intake)) score += 40;
    if (other.data.track === currentTrack) score += 30;
    if (currentEngine && engineToken(other.data.engine || "") === currentEngine)
      score += 18;
    let sharedResources = 0;
    for (const id of other.data.resourceIds || []) {
      if (currentResources.has(id)) sharedResources++;
    }
    score += Math.min(sharedResources, 3) * 16;
    if (other.data.demo.kind === "playable") score += 12;
    return { other, image, score, order };
  });

  scored.sort((a, b) => b.score - a.score || a.order - b.order);

  return scored.slice(0, 20).map(({ other, image }) => ({
    key: other.key,
    url: content.gameRedirectFor(other)?.url || other.url,
    title: other.title,
    engine: other.data.engine,
    track: other.data.track.toUpperCase(),
    imageSrc: image?.type === "image" ? image.src : null,
    imageWidth: image?.type === "image" ? image.width : undefined,
    imageHeight: image?.type === "image" ? image.height : undefined,
  }));
}

export function loader({ params, request }: LoaderFunctionArgs) {
  const content = contentFor(request);
  const route = detailRoutes.find((route) => params[route.param]);
  const id = route && params[route.param];
  const entry =
    route && id
      ? route.kinds
          .map((kind) => content.get(kind, id.replace(/\/$/, "")))
          .find(Boolean)
      : undefined;
  if (!entry) throw new Response("Content not found", { status: 404 });
  const gameLink = content.gameRedirectFor(entry);
  if (gameLink)
    return {
      gameRedirect: {
        target: gameLink.url,
        title: entry.title,
        contentKey: entry.key,
      },
    };

  const linkedResources: Record<string, LinkedResourceInfo> = {};
  if (entry.kind === "example" || entry.kind === "foundation") {
    for (const resourceId of entry.data.resourceIds || []) {
      const resource = content.get("resource", resourceId);
      if (!resource) continue;
      linkedResources[resourceId] = {
        id: resourceId,
        name: resource.title,
        summary: resource.description,
        category: resource.data.category,
        resource: resource.data,
        identity:
          sources.identities[resourceId as keyof typeof sources.identities] ||
          null,
      };
    }
  }
  const agentResource =
    entry.kind === "agent" && entry.data.catalogResourceId
      ? content.get("resource", entry.data.catalogResourceId)
      : undefined;

  const canonicalEntry =
    entry.kind === "example" || entry.kind === "foundation"
      ? englishContent.get(entry.kind, entry.id)
      : undefined;

  return {
    entry,
    englishSteps: canonicalEntry?.data.steps ?? [],
    agentResourceTitle: agentResource?.title,
    identity:
      entry.kind === "resource"
        ? sources.identities[entry.id as keyof typeof sources.identities]
        : undefined,
    communityKey: isGameEntry(entry)
      ? entry.key
      : entry.kind === "repository-research" && entry.data.game_access
        ? content.collectionDiscoveryFor(entry).key
        : null,
    linkedResources,
    attributionTargets:
      entry.kind === "example"
        ? content
            .attributionFor(entry.id)
            .map(
              (id) =>
                content.get("resource", id)?.url ??
                `${pages.examples.path}?client=${encodeURIComponent(id)}`,
            )
        : [],
    relatedGames: isGameEntry(entry) ? pickRelatedGames(content, entry) : [],
    cases:
      entry.kind === "resource" ? resourceExamples(content, entry.id) : null,
    demos: entry.kind === "resource" ? content.demosFor(entry.id) : [],
  };
}

function ExternalGameRedirect({
  target,
  title,
  contentKey,
}: {
  target: string;
  title: string;
  contentKey: string;
}) {
  const { t } = useSiteI18n();
  useEffect(() => {
    window.location.replace(target);
  }, [target]);
  return (
    <main
      id="main-content"
      className="site-main game-redirect"
      data-game-redirect={contentKey}
    >
      <title>{`${title} — GameMap`}</title>
      <meta name="robots" content="noindex" />
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <h1>{title}</h1>
      <a className="button button-primary" href={target}>
        {t("Open game")}
      </a>
    </main>
  );
}

export default function ContentPage() {
  const { t } = useSiteI18n();
  const data = useLoaderData<typeof loader>();
  const { state } = useLocation();
  const hydrated = useHydrated();
  if (data.gameRedirect) return <ExternalGameRedirect {...data.gameRedirect} />;
  const { entry, linkedResources, relatedGames, cases, demos, communityKey } =
    data;
  // Static builds have no community server: no panel, so no outline link to it.
  const discussionKey = communityEnabled ? communityKey : null;
  if (isGameEntry(entry))
    return (
      <main
        id="main-content"
        className={`site-main content-page game-detail-page game-detail-${entry.kind}`}
      >
        <title>{`${entry.title} — GameMap`}</title>
        <meta name="description" content={entry.description} />
        <GameDocument
          entry={entry}
          englishSteps={data.englishSteps}
          linkedResources={linkedResources}
          attributionTargets={data.attributionTargets}
          relatedGames={relatedGames}
          hasCommunity={Boolean(discussionKey)}
        >
          {discussionKey && <CommunityPanel gameKey={discussionKey} />}
        </GameDocument>
      </main>
    );
  const recordings = recordingOrder(demos);
  const Mark =
    entry.kind === "testing"
      ? testingKindGlyphs[entry.data.kind]
      : entry.kind === "agent"
        ? agentKindGlyphs[entry.data.kind]
        : undefined;
  const platform = entry.kind === "resource" && gamePlatforms[entry.id];
  const extras: RecordOutlineItem[] = [
    ...(platform
      ? [{ id: "record-platform", label: t("Platform features & limits") }]
      : []),
    ...(recordings.length
      ? [{ id: "record-recordings", label: t("All project recordings") }]
      : []),
    ...(discussionKey
      ? [{ id: "community", label: t("Ratings & discussion") }]
      : []),
    ...(cases?.featured.length
      ? [{ id: "record-related", label: t("Related examples") }]
      : []),
  ];
  return (
    <main
      id="main-content"
      className={`site-main content-page record-page record-page-${entry.kind}`}
    >
      <title>{`${entry.title} — GameMap`}</title>
      <meta name="description" content={entry.description} />
      {(!researchRecordVisible(entry.kind, entry.data) ||
        (entry.kind === "resource" && !isCatalogResource(entry.data))) && (
        <meta name="robots" content="noindex" />
      )}
      <RecordDocument
        entry={entry}
        agentResourceTitle={data.agentResourceTitle}
        returnTo={
          hydrated
            ? entry.kind === "repository-research"
              ? researchReturnPath(state)
              : entry.kind === "agent" || entry.kind === "resource"
                ? collectionReturnPath(state, entry.kind)
                : undefined
            : undefined
        }
        extras={extras}
        mark={
          entry.kind === "resource" ? (
            <ResourceMark resource={entry.data} identity={data.identity} />
          ) : (
            Mark && <CatalogIcon icon={Mark} />
          )
        }
      >
        {platform && (
          <section
            className="record-section record-platform"
            id="record-platform"
          >
            <RecordSectionHead title={t("Platform features & limits")} />
            <PlatformFacts id={entry.id} />
            <Link to="/resources/?collection=tools&category=production&task=ai-game-platforms#production-paths">
              {t("Compare AI game platforms")}
            </Link>
          </section>
        )}
        <RecordShelf
          id="record-recordings"
          title={t("All project recordings")}
          note={t("Choose a preview or open the original recording.")}
          entries={recordings}
        />
        {discussionKey && <CommunityPanel gameKey={discussionKey} />}
        <RecordShelf
          id="record-related"
          title={t("Related examples")}
          entries={cases?.featured || []}
          moreEntries={cases?.more}
        />
      </RecordDocument>
    </main>
  );
}
