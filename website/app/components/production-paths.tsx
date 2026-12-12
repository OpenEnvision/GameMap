import {
  AudioLines,
  Box,
  CheckCircle2,
  Columns2,
  Layers3,
  Sparkles,
  ArrowDown,
} from "lucide-react";
import { resourceTasks } from "../../content/resource-tasks";
import type { Category } from "../../src/types";
import { Link, useSiteI18n } from "../lib/i18n";
import "../styles/production-paths.css";

const paths = [
  [
    "production",
    "AI game platforms",
    Sparkles,
    "collection=tools&category=production&task=ai-game-platforms",
  ],
  ["2d", "2D asset workflow", Layers3, "collection=all&category=2d"],
  ["3d", "3D asset workflow", Box, "collection=all&category=3d"],
  [
    "audio",
    "Interactive audio",
    AudioLines,
    "collection=all&category=audio&task=audio-layers",
  ],
] as const;

export function ProductionPaths({
  category,
  task,
  counts,
  onSelect,
  compare,
}: {
  category: string;
  task: string;
  counts: number[];
  onSelect: (id: string) => void;
  compare: () => void;
}) {
  const { t } = useSiteI18n();
  if (category !== "all" && !paths.some(([id]) => id === category)) return null;
  const isPlatform = category === "production" && task === "ai-game-platforms";
  const steps = (resourceTasks[category as Category] ?? []).flatMap(
    (step, i) =>
      step.check && (counts[i] || step.id === task)
        ? [{ ...step, count: counts[i] }]
        : [],
  );
  const active = steps.find((step) => step.id === task);
  return (
    <div className="production-paths" id="production-paths">
      <nav aria-label={t("Find a starting point")}>
        {paths.map(([id, title, Icon, query]) => (
          <Link
            key={id}
            to={"/resources/?" + query + "#production-paths"}
            aria-current={
              (id === "production" ? isPlatform : id === category)
                ? "location"
                : undefined
            }
          >
            <Icon size={16} aria-hidden="true" />
            {t(title)}
          </Link>
        ))}
      </nav>
      {isPlatform && (
        <div className="production-callout">
          <span>
            {t(
              "Select up to three platforms to compare editing, export, multiplayer, publishing and costs.",
            )}
          </span>
          <button type="button" aria-haspopup="dialog" onClick={compare}>
            <Columns2 size={16} aria-hidden="true" />
            {t("Compare three platforms")}
          </button>
        </div>
      )}
      {steps.length > 0 && (
        <>
          <div
            className="production-steps"
            role="group"
            aria-label={t("Choose a production step")}
          >
            {steps.map(({ id, label, count }, i) => (
              <button
                type="button"
                key={id}
                aria-pressed={task === id}
                onClick={() => onSelect(task === id ? "all" : id)}
              >
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {t(label)} <small>{count}</small>
              </button>
            ))}
          </div>
          <div className="production-callout" aria-live="polite">
            {active?.check ? (
              <>
                <span>
                  <strong>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    {t("Check in game")}
                  </strong>{" "}
                  {t(active.check)}
                </span>
                <button type="button" onClick={() => onSelect("all")}>
                  {t("View all steps")}
                </button>
              </>
            ) : (
              <span>
                {t(
                  "Select a step to filter tools and examples and see what to check in game.",
                )}
              </span>
            )}
            <a href="#resource-results">
              {t("View results")}
              <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
        </>
      )}
    </div>
  );
}
