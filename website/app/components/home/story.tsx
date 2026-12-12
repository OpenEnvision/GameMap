import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useLocation } from "react-router";
import {
  ArrowUpRight,
  Play,
  Code2,
  Terminal,
  NotebookText,
} from "lucide-react";
import { Link, useSiteI18n } from "../../lib/i18n";
import { publicAsset } from "../../lib/catalog";
import { pillars, type Pillar } from "../../lib/pillars";
import { REDUCED_MOTION, matches } from "../../lib/motion";
import type { HomeTool } from "./marquee";
import { IdeaLoopCanvas } from "./idea-loop";
import { PixelIcon } from "./pixel-icon";

type Chapter = {
  pillar: Pillar["id"];
  step: string;
  title: string;
  body: string;
};
const chapters: readonly Chapter[] = [
  {
    pillar: "games",
    step: "Play",
    title: "Study a working game.",
    body: "Try a game, then follow its development notes and source code to see how the mechanics work.",
  },
  {
    pillar: "research",
    step: "Idea",
    title: "Design a simple game loop.",
    body: "Start with one room, one item and one exit. Explore how other projects handle navigation and rewards, then try a layout of your own.",
  },
  {
    pillar: "tools",
    step: "Build",
    title: "Choose your tools.",
    body: "Pick a game engine, connect a coding agent, and bring art and sound into your project.",
  },
];
const chapterId = (chapter: Chapter) => `story-${chapter.step.toLowerCase()}`;

const IDEA_PHASES = [
  { index: "01", label: "Explore" },
  { index: "02", label: "Collect" },
  { index: "03", label: "Escape" },
] as const;

function IdeaScene({ active }: { active: boolean }) {
  const { t } = useSiteI18n();
  const [phase, setPhase] = useState<0 | 1 | 2>(1);
  const progressRef = useRef<HTMLSpanElement>(null);

  const handleProgress = useCallback((progress: number) => {
    const bar = progressRef.current;
    if (bar) bar.style.transform = `scaleX(${progress.toFixed(4)})`;
  }, []);

  return (
    <div className="hm-scene-canvas hm-idea" data-phase={phase}>
      <div className="hm-idea-phases">
        {IDEA_PHASES.map((step, index) => (
          <span
            key={step.label}
            className="hm-idea-phase"
            data-on={phase === index || undefined}
          >
            <i>{step.index}</i>
            <span>{t(step.label)}</span>
          </span>
        ))}
      </div>

      <IdeaLoopCanvas
        active={active}
        onPhaseChange={setPhase}
        onProgress={handleProgress}
      />

      <div className="hm-idea-prompt">
        <div className="hm-idea-prompt-head">
          <span className="hm-idea-prompt-label">{t("Core loop")}</span>
          <span className="hm-idea-legend" aria-hidden="true">
            <i className="is-guard" />
            <i className="is-gold" />
            <i className="is-exit" />
          </span>
        </div>
        <p>
          {t("One room, three guards, a raccoon after the golden sardine.")}
          <i className="hm-caret" />
        </p>
        <span className="hm-idea-progress" aria-hidden="true">
          <span ref={progressRef} />
        </span>
      </div>
    </div>
  );
}

const AGENT_IDS = new Set(["claude-code", "codex", "antigravity"]);
const ENGINE_IDS = new Set(["godot-engine", "unity-engine", "threejs"]);
const ASSET_IDS = new Set(["blender", "meshy", "pixellab"]);

/** Concise studio chip labels so chips never clip even on 320px screens. */
const CHIP_LABELS: Record<string, string> = {
  "claude-code": "Claude Code",
  codex: "Codex",
  antigravity: "Antigravity",
  "godot-engine": "Godot",
  "unity-engine": "Unity",
  threejs: "Three.js",
  blender: "Blender",
  meshy: "Meshy",
  pixellab: "PixelLab",
};

const MCP_CALLS = [
  { call: 'scene.spawn("guard", { fov: 52 })', stage: "engine" },
  { call: 'mesh.load("sardine", { lod: 2 })', stage: "asset" },
  { call: 'build.ship("webgl", { fps: 60 })', stage: "output" },
] as const;

const FRAME_BARS = [0.64, 0.72, 0.68, 0.78, 0.66, 0.7] as const;

function BuildChip({ tool, index }: { tool: HomeTool; index: number }) {
  return (
    <span className="hm-build-chip" style={{ "--i": index } as CSSProperties}>
      <span className="hm-build-icon" data-background={tool.background}>
        <img
          src={publicAsset(tool.logo)}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          decoding="async"
        />
      </span>
      <span className="hm-build-name">
        {CHIP_LABELS[tool.id] ?? tool.short}
      </span>
    </span>
  );
}

function BuildScene({
  tools,
  active,
}: {
  tools: readonly HomeTool[];
  active: boolean;
}) {
  const { t } = useSiteI18n();
  const [callIndex, setCallIndex] = useState(0);

  useEffect(() => {
    if (!active || matches(REDUCED_MOTION, true)) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setCallIndex((current) => (current + 1) % MCP_CALLS.length);
      }
    }, 3400);
    return () => window.clearInterval(timer);
  }, [active]);

  const byIds = (ids: Set<string>) => tools.filter((tool) => ids.has(tool.id));
  const agents = (
    byIds(AGENT_IDS).length
      ? byIds(AGENT_IDS)
      : tools.filter((tool) => tool.category === "agents")
  ).slice(0, 3);
  const engines = (
    byIds(ENGINE_IDS).length
      ? byIds(ENGINE_IDS)
      : tools.filter(
          (tool) => tool.category === "engines" && !ASSET_IDS.has(tool.id),
        )
  ).slice(0, 3);
  const assets = (
    byIds(ASSET_IDS).length
      ? byIds(ASSET_IDS)
      : tools.filter(
          (tool) => !AGENT_IDS.has(tool.id) && !ENGINE_IDS.has(tool.id),
        )
  ).slice(0, 3);

  const currentCall = MCP_CALLS[callIndex];

  return (
    <div className="hm-scene-canvas hm-build" data-stage={currentCall.stage}>
      {/* Tier 1: Coding agents */}
      <div className="hm-build-tier">
        <span className="hm-build-tier-label">{t("Coding agents")}</span>
        <div className="hm-build-row is-three">
          {agents.map((tool, index) => (
            <BuildChip key={tool.id} tool={tool} index={index} />
          ))}
        </div>
      </div>

      {/* Converging Bezier bus: Agents -> MCP Protocol Bridge */}
      <svg
        className="hm-build-bus"
        viewBox="0 0 420 38"
        preserveAspectRatio="none"
        width="420"
        height="38"
      >
        <path
          d="M 70 0 C 70 22, 210 14, 210 38"
          className="hm-build-trace"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 210 0 L 210 38"
          className="hm-build-trace"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 350 0 C 350 22, 210 14, 210 38"
          className="hm-build-trace"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 70 0 C 70 22, 210 14, 210 38"
          pathLength={100}
          className="hm-build-pulse"
          style={{ "--i": 0 } as CSSProperties}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 210 0 L 210 38"
          pathLength={100}
          className="hm-build-pulse"
          style={{ "--i": 1 } as CSSProperties}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 350 0 C 350 22, 210 14, 210 38"
          pathLength={100}
          className="hm-build-pulse"
          style={{ "--i": 2 } as CSSProperties}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Protocol bridge bar tying agent actions directly into engines & assets */}
      <div className="hm-build-bridge">
        <Terminal size={13} />
        <span className="hm-build-proto">MCP</span>
        <code key={currentCall.call}>{currentCall.call}</code>
        <i className="hm-build-live" />
      </div>

      {/* Branching symmetric Bezier bus: Bridge -> Engines & Assets */}
      <svg
        className="hm-build-bus is-short"
        viewBox="0 0 420 30"
        preserveAspectRatio="none"
        width="420"
        height="30"
      >
        <path
          d="M 210 0 C 210 16, 105 12, 105 30"
          className="hm-build-trace"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 210 0 C 210 16, 315 12, 315 30"
          className="hm-build-trace"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 210 0 C 210 16, 105 12, 105 30"
          pathLength={100}
          className="hm-build-pulse"
          style={{ "--i": 3 } as CSSProperties}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 210 0 C 210 16, 315 12, 315 30"
          pathLength={100}
          className="hm-build-pulse"
          style={{ "--i": 4 } as CSSProperties}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Tier 2: Symmetric Dual Bays — Game engines & Assets */}
      <div className="hm-build-bays">
        <div
          className="hm-build-bay"
          data-hot={currentCall.stage === "engine" || undefined}
        >
          <span className="hm-build-tier-label">{t("Game engines")}</span>
          <div className="hm-build-stack">
            {engines.map((tool, index) => (
              <BuildChip key={tool.id} tool={tool} index={index + 3} />
            ))}
          </div>
        </div>
        <div
          className="hm-build-bay"
          data-hot={currentCall.stage === "asset" || undefined}
        >
          <span className="hm-build-tier-label">{t("Assets")}</span>
          <div className="hm-build-stack">
            {assets.map((tool, index) => (
              <BuildChip key={tool.id} tool={tool} index={index + 6} />
            ))}
          </div>
        </div>
      </div>

      {/* Converging symmetric Bezier bus: Bays -> Your Game */}
      <svg
        className="hm-build-bus is-short"
        viewBox="0 0 420 30"
        preserveAspectRatio="none"
        width="420"
        height="30"
      >
        <path
          d="M 105 0 C 105 16, 210 12, 210 30"
          className="hm-build-trace"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 315 0 C 315 16, 210 12, 210 30"
          className="hm-build-trace"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 105 0 C 105 16, 210 12, 210 30"
          pathLength={100}
          className="hm-build-pulse"
          style={{ "--i": 5 } as CSSProperties}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 315 0 C 315 16, 210 12, 210 30"
          pathLength={100}
          className="hm-build-pulse"
          style={{ "--i": 6 } as CSSProperties}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Tier 3: Compiled Playable Build Output Dock */}
      <div
        className="hm-build-output"
        data-hot={currentCall.stage === "output" || undefined}
      >
        <span className="hm-build-mark">
          <img
            src={publicAsset("brand/gamemap-mark.svg")}
            width="24"
            height="24"
            alt=""
          />
        </span>
        <span className="hm-build-out-text">
          <b>{t("Your game")}</b>
          <small>WebGL</small>
        </span>
        <span className="hm-build-meter" aria-hidden="true">
          {FRAME_BARS.map((height, index) => (
            <i
              key={index}
              style={{ "--h": height, "--i": index } as CSSProperties}
            />
          ))}
        </span>
        <span className="hm-build-ready">
          <i />
          {t("Playable")}
        </span>
      </div>
    </div>
  );
}

type Study = {
  id: string;
  title: string;
  engine: string;
  track: string;
  focus: string;
  prompt: string;
  context: string;
  controls: string;
  image: string;
  notes: string;
  source: string;
  url: string;
  promptFile: boolean;
};

function StudyNotes({ study }: { study: Study }) {
  const { t } = useSiteI18n();
  return (
    <>
      <div aria-live="polite" aria-atomic="true">
        <p className="hm-focus">{t(study.focus)}</p>
        <h3>{study.title}</h3>
        <p className="hm-chapter-body">{t(study.prompt)}</p>
        <p className="hm-creator-note">{t(study.context)}</p>
      </div>
      <div className="hm-study-actions">
        <a
          className="button button-primary"
          href={study.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Play size={14} fill="currentColor" aria-hidden="true" />
          {t("Play the game")}
        </a>
        <a href={study.source} target="_blank" rel="noopener noreferrer">
          <Code2 size={17} aria-hidden="true" />
          {t("Project source")}
        </a>
        <a href={study.notes} target="_blank" rel="noopener noreferrer">
          <NotebookText size={16} aria-hidden="true" />
          {t(study.promptFile ? "Creator prompt" : "Build log")}
        </a>
      </div>
    </>
  );
}

function StudyViewer({
  features,
  selected,
  onChange,
}: {
  features: Study[];
  selected: number;
  onChange: (index: number) => void;
}) {
  const { t } = useSiteI18n();
  const item = features[selected];
  return (
    <div className="hm-study">
      <a
        className="hm-study-preview"
        aria-label={t("Play {title}", { title: item.title })}
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          key={item.id}
          loading="lazy"
          src={item.image}
          alt=""
          width="1280"
          height="720"
        />
        <span>
          {item.track.toUpperCase()} · {item.engine}
        </span>
        <i aria-hidden="true">
          <Play size={21} fill="currentColor" />
        </i>
      </a>
      <p className="hm-control-tip">{t(item.controls)}</p>
      <div
        className="hm-study-choices"
        role="group"
        aria-label={t("Choose a game to study")}
      >
        {features.map((entry, index) => (
          <button
            type="button"
            key={entry.id}
            aria-pressed={selected === index}
            aria-controls="story-play"
            onClick={() => onChange(index)}
            aria-label={entry.title}
          >
            <img
              src={entry.image}
              alt=""
              width="128"
              height="72"
              loading="lazy"
            />
            <span>{entry.title.split(/[:：]/)[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function HomeStory({
  counts,
  tools,
  features,
}: {
  counts: Record<string, number>;
  tools: readonly HomeTool[];
  features: Study[];
}) {
  const { t } = useSiteI18n();
  const { hash } = useLocation();
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    const step = chapters.findIndex(
      (chapter) => hash === "#" + chapterId(chapter),
    );
    if (step >= 0) {
      setActive(step);
      document
        .getElementById("hm-story-title")
        ?.scrollIntoView({ block: "start" });
    }
  }, [hash]);
  const chapter = chapters[active];
  const study = features[selected];
  return (
    <section className="hm-story" aria-labelledby="hm-story-title">
      <header className="hm-section-head">
        <h2 id="hm-story-title" className="hm-title">
          <PixelIcon name="flag" />
          {t("From playing to building")}
        </h2>
      </header>
      <div className="hm-story-grid">
        <div className="hm-story-content">
          <div
            className="hm-story-rail"
            role="group"
            aria-label={t("From playing to building")}
          >
            {chapters.map((item, index) => (
              <button
                key={item.step}
                type="button"
                aria-pressed={index === active}
                aria-controls={chapterId(item)}
                onClick={() => setActive(index)}
              >
                <span>0{index + 1}</span>
                {t(item.step)}
              </button>
            ))}
          </div>
          {chapters.map((item, index) => {
            const pillar = pillars.find((p) => p.id === item.pillar)!;
            return (
              <article
                key={item.step}
                id={chapterId(item)}
                hidden={index !== active}
                className="hm-chapter"
              >
                {item.pillar === "games" && study ? (
                  <StudyNotes study={study} />
                ) : (
                  <>
                    <h3>{t(item.title)}</h3>
                    <p className="hm-chapter-body">{t(item.body)}</p>
                    <ul className="hm-chapter-links">
                      {pillar.links.map((link) => (
                        <li key={link.path}>
                          <Link to={link.path}>
                            <span>{t(link.title)}</span>
                            {counts[link.path] ? (
                              <b>{counts[link.path]}</b>
                            ) : null}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </article>
            );
          })}
        </div>
        <figure
          className="hm-scene"
          data-scene={chapter.pillar}
          aria-hidden={chapter.pillar === "games" ? undefined : true}
        >
          {chapter.pillar === "research" && <IdeaScene active />}
          {chapter.pillar === "tools" && <BuildScene tools={tools} active />}
          {chapter.pillar === "games" && study && (
            <StudyViewer
              features={features}
              selected={selected}
              onChange={setSelected}
            />
          )}
        </figure>
      </div>
    </section>
  );
}
