import { useEffect } from "react";
import {
  useLocation,
  useLoaderData,
  type LoaderFunctionArgs,
} from "react-router";
import { ArrowRight, ArrowUpRight, Gamepad2, Layers3 } from "lucide-react";
import { Link, useNavigate, useSiteI18n } from "../lib/i18n";
import { contentFor, sources, url } from "../../content/registry.server";
import { categories, publicAsset, typeLabels } from "../lib/catalog";
import { isCatalogResource } from "../../src/types";
import { agentToolkitEntries } from "../../content/agent-browser";
import { engineMcpDirectory, engineMcpTargets } from "../lib/engine-mcp";
import {
  allResourcesDirectory,
  matchesResourceFilters,
  resourceDirectoryFilters,
} from "../lib/resource-directory";
import { communityEnabled } from "../lib/community";
import {
  exampleGameFacets,
  exampleGames,
  gameStats,
  researchLedger,
} from "../lib/collection-stats";
import { collectSocialShowcaseItems } from "../../content/social-showcase";
import { researchRecordVisible } from "../../content/research-visibility";
import { PixelIcon } from "../components/home/pixel-icon";
import { HomeStory } from "../components/home/story";
import { GameWall, type WallGame } from "../components/home/game-wall";
import { AtlasBento, EngineBridges } from "../components/home/bento";
import { ToolShowcase, type HomeTool } from "../components/home/marquee";
import { useCommunityWorks } from "../components/community-work-card";

// Each feature ties a short exercise to an actual build and its author's notes.
const studies = [
  {
    id: "long-wind-claude",
    focus: "Timing a parry",
    prompt:
      "Face the first boss and guard early, then try just before impact. Watch how the character reacts. Can you tell when the timing was right?",
    context:
      "The creator describes playtesting Claude Code’s changes and using Tripo and Mixamo for characters and animation.",
    controls: "WASD to move · Q to lock on · Space to dodge",
  },
  {
    id: "dragons-reach-claude",
    focus: "Designing a glide",
    prompt:
      "Jump from the same ledge twice. Start gliding at different heights and compare your landing spots. Which islands can you reach?",
    context:
      "Read the initial prompt alongside the creator’s follow-up changes to see where the generated terrain needed work.",
    controls: "WASD to move · Space to jump and glide",
  },
  {
    id: "flux-codex-runner",
    focus: "A one-button game",
    prompt:
      "Flip gravity early, then late, as you approach an obstacle. Notice what the animation and sound tell you about a collision.",
    context:
      "The creator documents seven milestones with Codex, from collision handling to sound, controls and visual feedback.",
    controls: "Tap or press Space to flip · P to pause",
  },
];
/** The gallery uses verified playable links and each project's own screenshot. */
const featuredGames = [
  "open3d-unsung-vale",
  "open3d-neon-racer",
  "jam-omens-ascent",
  "jam-absurd-herd",
  "long-wind-claude",
  "jam-bubble-bubble",
  "open3d-palmera-bay",
  "open3d-gist-minecraft",
  "jam-big-black-book-of-magic",
  "open3d-langenium",
  "open3d-iridium-reach-demo",
  "open3d-forget-to-foresee",
];
const featuredEngineIds = [
  "unity-cli-mcp",
  "unreal-editor-mcp",
  "godot-mcp",
  "roblox-studio-mcp",
  "mcp-for-blender",
  "phaser-editor-mcp",
  "cocos-creator-mcp",
  "gdevelop-ai-mcp",
];
const buildToolIds = [
  "claude-code",
  "codex",
  "antigravity",
  "godot-engine",
  "unity-engine",
  "threejs",
  "blender",
  "meshy",
  "pixellab",
];
const toolGroups = [
  {
    id: "code",
    label: "Coding agents",
    ids: [
      "codex",
      "claude-code",
      "antigravity",
      "qwen-code",
      "cline",
      "openhands",
    ],
  },
  {
    id: "engines",
    label: "Engines & rendering",
    ids: [
      "godot-engine",
      "unity-engine",
      "unreal-engine",
      "threejs",
      "phaser",
      "cocos-creator",
      "defold",
    ],
  },
  {
    id: "art",
    label: "Art & animation",
    ids: [
      "pixellab",
      "pixelorama",
      "aseprite",
      "blender",
      "meshy",
      "material-maker",
      "mixamo",
      "spine",
    ],
  },
  {
    id: "production",
    label: "Game design & audio",
    ids: [
      "google-playground",
      "astrocade",
      "tiled",
      "ink",
      "elevenlabs-sfx",
      "chiptone",
      "fmod-studio",
    ],
  },
];
const heroStats = [
  { path: "/examples/", label: "Games" },
  { path: allResourcesDirectory, label: "Resources" },
  { path: "/papers/", label: "Papers" },
  { path: "/research/", label: "Repositories" },
  { path: "/agents/", label: "Agent toolkit" },
];
/** A chip names the product, not the page: "Godot Engine · Official
 *  Documentation" and "Genie: Generative Interactive Environments" read as
 *  "Godot Engine" and "Genie" (the full title stays on the link). */
const productName = (title: string) =>
  title.split(/\s+·\s+|:\s+/)[0]?.trim() || title;

export function loader({ request }: LoaderFunctionArgs) {
  const content = contentFor(request);
  const total = (kind: Parameters<typeof content.all>[0]) =>
    content.all(kind).length;
  const media = sources.learningMedia;
  const examples = content.all("example");
  const exampleById = new Map(examples.map((entry) => [entry.id, entry]));
  const wall: WallGame[] = featuredGames.flatMap((id) => {
    const entry = exampleById.get(id);
    if (!entry || !media[id]) return [];
    const link = content.gameLinkFor(entry);
    if (link?.kind !== "playable") return [];
    return [
      {
        id,
        title: entry.title,
        src: publicAsset(media[id].src),
        engine: entry.data.engine,
        track: entry.data.track,
        url: link.url,
      },
    ];
  });
  // Every figure is counted the way the page it links to counts it.
  const games = exampleGames(content);
  const gameFigures = gameStats(exampleGameFacets(games));
  const catalogResources = content
    .all("resource")
    .filter(({ data }) => isCatalogResource(data));
  const countResourcesAt = (path: string) => {
    const filters = resourceDirectoryFilters(
      new URLSearchParams(path.split("?")[1]),
      [],
    );
    const saved = new Set<string>();
    return catalogResources.filter(({ data }) =>
      matchesResourceFilters(data, filters, saved),
    ).length;
  };
  const counts: Record<string, number> = {
    "/examples/": gameFigures.total,
    "/posts/": collectSocialShowcaseItems(content).length,
    "/resources/": countResourcesAt("/resources/"),
    [allResourcesDirectory]: countResourcesAt(allResourcesDirectory),
    "/agents/": agentToolkitEntries(content.all("agent")).length,
    "/testing/": total("testing"),
    "/papers/": total("paper"),
    "/research/": researchLedger(content).filter((entry) =>
      researchRecordVisible("repository-research", entry.data),
    ).length,
  };
  const resources = new Map(catalogResources.map((entry) => [entry.id, entry]));
  const tool = (id: string): HomeTool | null => {
    const entry = resources.get(id);
    const identity = sources.identities[id as keyof typeof sources.identities];
    if (!entry || entry.data.collection !== "tools" || !identity?.asset)
      return null;
    return {
      id,
      name: entry.title,
      short: productName(entry.title),
      url: url.resource(id),
      logo: identity.asset,
      background: identity.background === "dark" ? "dark" : "light",
      wide: Boolean(identity.wide),
      category: entry.data.category,
      label:
        entry.data.category === "agents"
          ? typeLabels[entry.data.type]
          : categories.find((category) => category.id === entry.data.category)!
              .label,
    };
  };
  const tools = (ids: readonly string[]) =>
    ids.map(tool).filter((value): value is HomeTool => value !== null);
  const features = studies.flatMap(({ id, ...study }) => {
    const entry = exampleById.get(id);
    if (!entry || !media[id]) return [];
    const game = content.gameLinkFor(entry);
    const { source, tutorial, engine, track } = entry.data;
    if (game?.kind !== "playable" || !source?.url || !tutorial?.url) return [];
    return [
      {
        ...study,
        id,
        title: entry.title,
        engine,
        track,
        image: publicAsset(media[id].src),
        url: game.url,
        source: source.url,
        notes: tutorial.url,
        promptFile: tutorial.kind === "prompt",
      },
    ];
  });
  return {
    featuredBridges: featuredEngineIds.flatMap((id) => {
      const entry = resources.get(id);
      const engine = engineMcpTargets[id];
      if (entry?.data.category !== "engine-mcp" || !engine) return [];
      return [
        {
          id,
          category: entry.data.category,
          title: entry.title,
          summary: entry.description,
          url: entry.url,
          engine: engine.name,
        },
      ];
    }),
    wall,
    wallStats: gameFigures,
    counts,
    mcpCount: countResourcesAt(engineMcpDirectory),
    story: {
      tools: tools(buildToolIds),
      features,
    },
    toolkit: toolGroups.map(({ id, label, ids }) => ({
      id,
      label,
      tools: tools(ids),
    })),
  };
}

export default function Home() {
  const { t } = useSiteI18n();
  const data = useLoaderData<typeof loader>();
  const { works } = useCommunityWorks();
  const wallStats = gameStats(
    works.map(({ track, accessKind }) => [track, accessKind]),
    data.wallStats,
  );
  const counts: Record<string, number> = {
    ...data.counts,
    "/examples/": wallStats.total,
    "/examples/?access=playable": wallStats.playable,
  };
  const stats = heroStats.filter(({ path }) => counts[path] > 0).slice(0, 4);
  const [aboutPrefix, aboutSuffix] = t(
    "GameMap is an AI gaming platform by {partners}.",
  ).split("{partners}");
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const view = query.get("view");
    const routes: Record<string, string> = {
      library: "/resources/",
      saved: "/resources/?saved=1",
      test: "/testing/",
    };
    if (view && routes[view]) {
      query.delete("view");
      if (view === "saved") query.set("saved", "1");
      navigate(
        {
          pathname: routes[view].split("?")[0],
          search: query.toString(),
          hash: location.hash,
        },
        { replace: true },
      );
    } else if (location.hash.startsWith("#resource/"))
      navigate("/resources/" + location.hash, { replace: true });
    else if (location.hash === "#models-and-mcp") {
      const frame = requestAnimationFrame(() =>
        document
          .getElementById("toolkit")
          ?.scrollIntoView({ behavior: "instant" }),
      );
      return () => cancelAnimationFrame(frame);
    }
  }, [location.search, location.hash, navigate]);

  return (
    <main id="main-content" className="site-main home-page">
      <title>{t("GameMap — AI game development atlas")}</title>
      <meta
        name="description"
        content={t(
          "Explore playable games, developer tools, and research for building games with AI.",
        )}
      />
      <section className="hm-hero" aria-labelledby="hm-hero-title">
        <img
          className="hm-landscape"
          fetchPriority="high"
          src={publicAsset("brand/sunset-valley.webp")}
          width="2021"
          height="778"
          alt=""
        />
        <div className="hm-fireflies" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="hm-hero-copy">
          <p className="hm-eyebrow">
            <PixelIcon name="spark" />
            {t("AI game development atlas")}
          </p>
          <h1 id="hm-hero-title" className="hm-hero-title">
            <img
              src={publicAsset("brand/gamemap-pixel.svg")}
              width="546"
              height="112"
              alt="GameMap"
            />
          </h1>
          <p className="hm-hero-lede">
            {t(
              "Explore playable games, developer tools, and research for building games with AI.",
            )}
          </p>
          <div className="hm-hero-actions">
            <Link
              className="button button-primary"
              to="/examples/?access=playable"
            >
              <Gamepad2 size={21} />
              {t("Play {count} games", { count: wallStats.playable })}
            </Link>
            <Link
              className="button button-secondary"
              to={allResourcesDirectory}
            >
              <Layers3 size={19} />
              {t("Browse resources")}
            </Link>
          </div>
          <nav className="hm-stats" aria-label={t("The atlas at a glance")}>
            {stats.map((stat) => (
              <Link key={stat.path} to={stat.path} className="hm-stat">
                <strong>{counts[stat.path].toLocaleString("en-US")}</strong>
                <span>{t(stat.label)}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <section
        id="about"
        className="hm-about"
        aria-labelledby="hm-about-title"
        tabIndex={-1}
      >
        <h2 id="hm-about-title" className="hm-title">
          <PixelIcon name="map" />
          {t("About GameMap")}
        </h2>
        <div className="hm-about-copy">
          <p>
            {aboutPrefix}
            <strong>OpenEnvision X Tencent</strong>
            {aboutSuffix}
          </p>
          <p>
            {t(
              "It brings together AI games, source code, development tools and research papers.",
            )}
          </p>
        </div>
      </section>
      <GameWall games={data.wall} />
      <HomeStory
        counts={counts}
        tools={data.story.tools}
        features={data.story.features}
      />

      <section
        className="hm-toolkit"
        id="toolkit"
        aria-labelledby="hm-toolkit-title"
      >
        <div className="hm-section-head">
          <h2 id="hm-toolkit-title" className="hm-title">
            <PixelIcon name="chest" />
            {t("Developer tools")}
          </h2>
          <Link className="inline-link" to={allResourcesDirectory}>
            {counts[allResourcesDirectory]
              ? t("Browse all {count} resources", {
                  count: counts[allResourcesDirectory],
                })
              : t("Browse all resources")}
            <ArrowRight size={16} />
          </Link>
        </div>
        <ToolShowcase groups={data.toolkit}>
          <EngineBridges
            featuredBridges={data.featuredBridges}
            mcpCount={data.mcpCount}
          />
        </ToolShowcase>
      </section>

      <AtlasBento counts={counts} />
      <section className="hm-closing" aria-labelledby="hm-closing-title">
        <div className="hm-closing-inner">
          <img
            className="hm-camp"
            src={publicAsset("brand/night-camp.webp")}
            width="1640"
            height="631"
            loading="lazy"
            decoding="async"
            alt=""
          />
          <div className="hm-embers" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <h2 id="hm-closing-title" className="hm-outro">
            {communityEnabled
              ? t("Made something playable?")
              : t("Pick a game.")}
            <br />
            <em>
              {communityEnabled
                ? t("Put it on the map.")
                : t("See how it works.")}
            </em>
          </h2>
          {communityEnabled ? (
            <>
              <p>
                {t(
                  "Share your game, its source code and the story behind it. Other creators can play it, rate it and leave feedback.",
                )}
              </p>
              <div className="hm-closing-actions">
                <Link className="button button-primary" to="/submit/">
                  {t("Submit your game")}
                  <ArrowUpRight size={16} />
                </Link>
                <Link className="button button-secondary" to="/examples/">
                  {t("All game examples")}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </>
          ) : (
            <>
              <p>
                {t(
                  "Explore playable demos, source code and development notes in the game collection.",
                )}
              </p>
              <div className="hm-closing-actions">
                <Link className="button button-primary" to="/examples/">
                  {t("Browse all games")}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
