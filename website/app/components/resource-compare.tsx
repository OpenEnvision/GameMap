import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Columns2, Check, X } from "lucide-react";
import type { Resource } from "../../src/types";
import { resourceRequirements } from "../../content/resource-requirements";
import { gamePlatforms, platformFields } from "../../content/game-platforms";
import { url } from "../../content/site";
import { Link, useSiteI18n } from "../lib/i18n";
import { stageLabels, typeLabels } from "../lib/catalog";
import { accessLabels, requirementLabels } from "./resource-card-info";
import { ResourceMark } from "./resource-mark";
import type { ResourceIdentity } from "../../src/data/resourceIdentities";
import "../styles/resource-compare.css";

const storageKey = "gamemap-compare-v1";
const limit = 3;
const engineIds = ["godot-engine", "playcanvas", "construct-3"];
const platformIds = [
  "google-playground",
  "rosebud-ai",
  "google-ai-studio-build",
];
type Directory = Map<string, { data: Resource }>;

export function useComparison(
  directory: Directory,
  knownIds?: ReadonlySet<string>,
) {
  const [ids, setIds] = useState<string[]>([]);
  const [example, setExample] = useState<boolean | "platforms">(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(
        sessionStorage.getItem(storageKey) ?? "[]",
      );
      if (Array.isArray(saved))
        setIds(
          [...new Set<string>(saved)]
            .filter((id) => (knownIds ? knownIds.has(id) : directory.has(id)))
            .slice(0, limit),
        );
    } catch {
      // The tray also works in a tab with storage disabled.
    }
  }, []);
  function select(next: string[]) {
    setIds(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* in memory only */
    }
  }
  function toggle(id: string) {
    if (ids.includes(id)) select(ids.filter((item) => item !== id));
    else if (ids.length < limit) select([...ids, id]);
  }
  function open(preset: boolean | "platforms") {
    setExample(preset);
    dialog.current?.showModal();
    dialog.current?.querySelector(".comparison-body")?.scrollTo(0, 0);
  }
  const items = (keys: string[]) =>
    keys.flatMap((id) => directory.get(id)?.data ?? []);
  const selected = items(ids);
  const engines = items(engineIds);
  return {
    selectedIds: ids,
    selected,
    toggle,
    full: ids.length === limit,
    dialog,
    open,
    clear: () => select([]),
    canPreview: engines.length === limit,
    columns:
      example === "platforms"
        ? items(platformIds)
        : example
          ? engines
          : selected,
  };
}

type Comparison = ReturnType<typeof useComparison>;

export function CompareButton({
  comparison,
  resource,
}: {
  comparison: Comparison;
  resource: Resource;
}) {
  const { t } = useSiteI18n();
  const selected = comparison.selected.some((item) => item.id === resource.id);
  const blocked = !selected && comparison.full;
  const Icon = selected ? Check : Columns2;
  const label = blocked
    ? t("Remove an item to compare another.")
    : t(
        selected
          ? "Remove {title} from comparison"
          : "Add {title} to comparison",
        { title: resource.name },
      );
  return (
    <button
      type="button"
      className="compare-toggle"
      disabled={blocked}
      title={label}
      aria-label={label}
      aria-pressed={selected}
      onClick={() => comparison.toggle(resource.id)}
    >
      <Icon size={15} aria-hidden="true" />
      {t("Compare")}
    </button>
  );
}

export function ComparisonPanel({
  comparison,
  identities,
}: {
  comparison: Comparison;
  identities: Record<string, ResourceIdentity>;
}) {
  const { t } = useSiteI18n();
  const { selected, columns, dialog } = comparison;
  const [differences, setDifferences] = useState(false);
  const rows: [string, (r: Resource) => string | undefined][] = [
    [t("What it does"), (r) => r.summary],
    ...Object.entries(platformFields).map(
      ([field, label]): [string, (r: Resource) => string | undefined] => [
        t(label),
        (r) => {
          const value =
            gamePlatforms[r.id]?.[field as keyof typeof platformFields];
          return value ? t(value) : undefined;
        },
      ],
    ),
    [t("Resource type"), (r) => t(typeLabels[r.type])],
    [
      t("Development stages"),
      (r) => r.stages.map((s) => t(stageLabels[s])).join(" · "),
    ],
    [
      t("Tracks"),
      (r) =>
        r.dimensions
          .map((d) => (d === "world" ? t("World models") : d.toUpperCase()))
          .join(" / "),
    ],
    ...Object.entries(requirementLabels).map(
      ([field, label]): [string, (r: Resource) => string | undefined] => [
        t(label),
        (r) => {
          const value =
            resourceRequirements[r.id]?.[
              field as keyof typeof requirementLabels
            ];
          return value ? t(value) : undefined;
        },
      ],
    ),
    [
      t("Demo & access"),
      (r) => (r.access ? t(accessLabels[r.access.demo.kind]) : undefined),
    ],
    [
      t("Source & integration"),
      (r) => (r.access ? t(accessLabels[r.access.source.kind]) : undefined),
    ],
    [t("Topics"), (r) => r.tags.map((tag) => t(tag)).join(" · ")],
  ];
  const fields = rows
    .map(([label, get]) => ({ label, values: columns.map(get) }))
    .filter(
      ({ values }) =>
        values.some(Boolean) && (!differences || new Set(values).size > 1),
    );
  return (
    <>
      {selected.length > 0 && (
        <aside className="compare-tray" aria-label={t("Compare resources")}>
          <strong aria-live="polite">
            {selected.length} / {limit}
          </strong>
          <div className="compare-chips">
            {selected.map((r) => (
              <button
                key={r.id}
                type="button"
                title={r.name}
                aria-label={t("Remove {title} from comparison", {
                  title: r.name,
                })}
                onClick={() => comparison.toggle(r.id)}
              >
                <span>{r.name}</span>
                <X size={14} aria-hidden="true" />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="compare-clear"
            onClick={comparison.clear}
          >
            {t("Clear")}
          </button>
          <button
            type="button"
            className="button button-primary"
            disabled={selected.length < 2}
            onClick={() => comparison.open(false)}
            aria-haspopup="dialog"
          >
            {selected.length === 1 ? t("Pick one more") : t("Compare")}
          </button>
        </aside>
      )}
      <dialog
        className="comparison"
        aria-labelledby="compare-title"
        ref={dialog}
        onClose={() => setDifferences(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="comparison-shell">
          <header>
            <h2 id="compare-title">
              <Columns2 size={20} aria-hidden="true" />
              {t("Compare resources")}
            </h2>
            <label className="comparison-diff">
              <input
                type="checkbox"
                checked={differences}
                onChange={(event) => setDifferences(event.target.checked)}
              />
              {t("Differences only")}
            </label>
            <button
              className="quiet-icon"
              type="button"
              aria-label={t("Close")}
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </header>
          <div className="comparison-body" tabIndex={0}>
            <table aria-labelledby="compare-title">
              <thead>
                <tr>
                  <td></td>
                  {columns.map((r) => (
                    <th key={r.id} scope="col">
                      <ResourceMark
                        resource={r}
                        identity={identities[r.id]}
                        decorative
                      />
                      <Link to={url.resource(r.id)}>
                        {r.name} <ArrowUpRight aria-hidden="true" size={15} />
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fields.length === 0 && differences && (
                  <tr>
                    <td colSpan={columns.length + 1}>
                      {t("No differences in the listed fields.")}
                    </td>
                  </tr>
                )}
                {fields.map(({ label, values }) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {columns.map((r, i) => (
                      <td key={r.id}>
                        <b aria-hidden="true">{r.name}</b>
                        {values[i] || (
                          <span className="compare-missing">
                            {t("Not listed")}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </>
  );
}
