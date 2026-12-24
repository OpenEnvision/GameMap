export function normalizeGameUrl(href: string): string {
  const trimmed = href.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed, "https://gamemap.invalid");
    const pathname = parsed.pathname.replace(/\/+$/, "") || "/";
    const hash = parsed.hash ? safeDecodeURI(parsed.hash) : "";
    const search = parsed.search;
    if (parsed.origin === "https://gamemap.invalid") {
      return `${pathname}${search}${hash}`;
    }
    return `${parsed.origin.toLowerCase()}${pathname}${search}${hash}`;
  } catch {
    return safeDecodeURI(trimmed).replace(/\/+(?=[?#]|$)/, "");
  }
}

function safeDecodeURI(value: string): string {
  try {
    return decodeURI(value);
  } catch {
    return value;
  }
}

const genericReadStep =
  /^(?:read|visit|check|review|follow)\s+(?:the\s+)?(?:original\s+)?(?:request|brief|prompt|build\s+account|creator[’']s\s+(?:build|post|x\s+post|devlog|notes|tutorial)|author[’']s\s+(?:post|notes|devlog)|@[\w-]+[’']s\s+x\s+post|issue\s+#\d+)\b/i;

const genericPlayStep =
  /^(?:play|start|open|launch)\s+(?:a\s+|the\s+|an\s+)?(?:mission|round|game|finished\s+game|live\s+(?:web\s+|browser\s+)?build|browser\s+build|web\s+build|hosted\s+browser\s+build|github\s+pages\s+(?:build|demo)|vercel\s+(?:build|deployment)|itch\.io\s+build|free\s+embedded\s+browser\s+build|first\s+|single\s+|[A-Z][\w\s/&-]{1,28}\s+(?:in\s+the\s+browser|on\s+itch\.io|and\s+(?:click|press|steer|walk|fly|enter)))/i;

const technicalHighlightSignal =
  /(?:[a-zA-Z0-9_-]+\/[a-zA-Z0-9_./-]+\.[a-zA-Z0-9]+|\b(?:CLAUDE|PROMPTS?|SPEC|MAKING-OF|README|AGENTS|ARCHITECTURE|DEVLOG)\.md\b|\b(?:main|script|index|app|game|server|engine|level|boss|world|audio)\.(?:js|mjs|ts|tsx|go|py|cs|cpp|gd|rs|html)\b|\?[a-z]+=|\b(?:shader|procedural|verlet|autopilot|frame-step|subagent|mcp|blender|voxel|wasm|webgpu|web\s+audio|canvas\s+combat|pipeline|governor|ecs|physics|collision|telemetry|transcript|commit\s+history|review\s+did\s+not|go\s+run|npm\s+|python3|localhost|F5|project\.godot|single-file|html\s+source|source\s+code|repository)\b)/i;

/**
 * Keeps only game-specific technical highlights from canonical English steps.
 * Returns indices into the steps array so EN and ZH stay aligned.
 * Always keeps at least one item when input is non-empty.
 */
export function selectWorkflowHighlightIndices(
  englishSteps: readonly string[],
): number[] {
  if (englishSteps.length <= 1) return englishSteps.map((_, index) => index);
  const kept: number[] = [];
  englishSteps.forEach((step, index) => {
    const trimmed = step.trim();
    const isBoilerplate =
      trimmed.length <= 155 &&
      !technicalHighlightSignal.test(trimmed) &&
      (genericReadStep.test(trimmed) || genericPlayStep.test(trimmed));
    if (!isBoilerplate) kept.push(index);
  });
  return kept.length > 0 ? kept : englishSteps.map((_, index) => index);
}

export type GitHubRepoBase = {
  owner: string;
  repo: string;
  ref: string;
  subdir: string;
};

export function parseGitHubRepoBase(sourceUrl?: string): GitHubRepoBase | null {
  if (!sourceUrl) return null;
  try {
    const parsed = new URL(sourceUrl);
    if (parsed.hostname.toLowerCase() !== "github.com") return null;
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 2) return null;
    const [owner, rawRepo, mode, ref, ...rest] = parts;
    const repo = rawRepo.replace(/\.git$/i, "");
    if (!owner || !repo) return null;
    if (mode === "tree" && ref) {
      return { owner, repo, ref, subdir: rest.join("/") };
    }
    if (mode === "blob" && ref) {
      return { owner, repo, ref, subdir: rest.slice(0, -1).join("/") };
    }
    if (mode && mode !== "tree" && mode !== "blob") {
      return null;
    }
    return { owner, repo, ref: "HEAD", subdir: "" };
  } catch {
    return null;
  }
}

export function buildGitHubFileUrl(
  base: GitHubRepoBase,
  filePath: string,
): string {
  const cleaned = filePath.replace(/^\/+/, "");
  const fullPath =
    base.subdir &&
    cleaned !== base.subdir &&
    !cleaned.startsWith(`${base.subdir}/`)
      ? `${base.subdir}/${cleaned}`
      : cleaned;
  const encodedPath = fullPath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `https://github.com/${encodeURIComponent(base.owner)}/${encodeURIComponent(base.repo)}/blob/${encodeURIComponent(base.ref)}/${encodedPath}`;
}

const nonFileTokens = new Set([
  "three.js",
  "babylon.js",
  "node.js",
  "howler.js",
  "p5.js",
  "pixi.js",
  "react.js",
  "next.js",
  "vue.js",
  "tone.js",
  "cannon.js",
  "matter.js",
  "ammo.js",
  "rapier.js",
  "playcanvas.js",
  "itch.io",
  "github.io",
  "vercel.app",
  "netlify.app",
  "pages.dev",
  "x.com",
]);

const stepFilePattern =
  /(?<![A-Za-z0-9_./:-])((?:[A-Za-z0-9_.-]+\/)+[A-Za-z0-9_.-]+\.(?:js|mjs|cjs|ts|tsx|jsx|py|go|java|cs|cpp|hpp|c|h|gd|rs|html|css|json|md|scene|godot|glsl|wgsl|frag|vert|toml|ya?ml)|(?:CLAUDE|PROMPTS?|MAKING-OF|SPEC|AGENTS|README|CHANGELOG|ARCHITECTURE|DESIGN|DEVLOG|CREDITS|ORIGINALS|CREATION)\.md|(?:index\.html|script\.js|style\.css|main\.go|main\.py|main\.ts|main\.js|transcript\.md))(?![A-Za-z0-9_/-]|\.[A-Za-z0-9])/g;

export type StepSegment =
  { type: "text"; text: string } | { type: "file"; text: string; href: string };

/**
 * Splits a workflow highlight sentence into plain text and clickable GitHub
 * source file links whenever the step explicitly cites repository files.
 */
export function tokenizeStepWithSourceLinks(
  step: string,
  sourceUrl?: string,
): StepSegment[] {
  const base = parseGitHubRepoBase(sourceUrl);
  if (!base) return [{ type: "text", text: step }];

  const segments: StepSegment[] = [];
  let cursor = 0;

  for (const match of step.matchAll(stepFilePattern)) {
    const token = match[1];
    const start = match.index ?? -1;
    if (!token || start < 0) continue;

    const lower = token.toLowerCase();
    if (nonFileTokens.has(lower)) continue;
    // Skip generated outputs or paths inside shell copy/build commands.
    if (lower.startsWith("dist/") || lower.startsWith("lib/wasm/")) continue;
    const before = step.slice(Math.max(0, start - 80), start);
    const clause = before.split(/[.;]\s+/).pop() || before;
    if (
      /(?:\$\(|\/\/|:\/\/|\b(?:cp|mkdir|mv)\s+|\bgo\s+build\b|-o\s+)/i.test(
        clause,
      )
    ) {
      continue;
    }

    if (start > cursor) {
      segments.push({ type: "text", text: step.slice(cursor, start) });
    }
    segments.push({
      type: "file",
      text: token,
      href: buildGitHubFileUrl(base, token),
    });
    cursor = start + token.length;
  }

  if (cursor === 0) return [{ type: "text", text: step }];
  if (cursor < step.length) {
    segments.push({ type: "text", text: step.slice(cursor) });
  }
  return segments;
}

export type InlineResourceTarget = {
  id: string;
  label: string;
  url: string;
  name?: string;
};

export type EngineSegment =
  { type: "text"; text: string } | { type: "link"; text: string; url: string };

function engineAliases(item: InlineResourceTarget): string[] {
  const raw = [item.name, item.label].filter((v): v is string => Boolean(v));
  const candidates = new Set<string>();
  for (const value of raw) {
    candidates.add(value);
    const trimmedEngine = value
      .replace(/\s+(?:Engine|Framework|Studio|3D)$/i, "")
      .trim();
    if (trimmedEngine.length >= 3) candidates.add(trimmedEngine);
  }
  return [...candidates].sort((a, b) => b.length - a.length);
}

/**
 * Links matching engine/runtime resources directly inside the "Engine" spec
 * text (e.g. "Three.js" inside "Three.js · Browser") and returns which
 * resource URLs were consumed so they are not duplicated in a Tools row.
 */
export function linkEngineResources(
  engineText: string,
  resources: readonly InlineResourceTarget[],
): { segments: EngineSegment[]; linkedUrls: Set<string> } {
  const linkedUrls = new Set<string>();
  if (!engineText || !resources.length) {
    return { segments: [{ type: "text", text: engineText }], linkedUrls };
  }

  const hits: { start: number; end: number; url: string }[] = [];
  const lowerEngine = engineText.toLowerCase();

  for (const resource of resources) {
    for (const alias of engineAliases(resource)) {
      const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(
        `(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`,
        "i",
      );
      const match = pattern.exec(lowerEngine);
      if (!match) continue;
      const start = match.index;
      const end = start + match[0].length;
      const overlaps = hits.some((hit) => start < hit.end && end > hit.start);
      if (!overlaps) {
        hits.push({ start, end, url: resource.url });
        linkedUrls.add(normalizeGameUrl(resource.url));
        break;
      }
    }
  }

  if (!hits.length) {
    return { segments: [{ type: "text", text: engineText }], linkedUrls };
  }

  hits.sort((a, b) => a.start - b.start);
  const segments: EngineSegment[] = [];
  let cursor = 0;
  for (const hit of hits) {
    if (hit.start > cursor) {
      segments.push({
        type: "text",
        text: engineText.slice(cursor, hit.start),
      });
    }
    segments.push({
      type: "link",
      text: engineText.slice(hit.start, hit.end),
      url: hit.url,
    });
    cursor = hit.end;
  }
  if (cursor < engineText.length) {
    segments.push({ type: "text", text: engineText.slice(cursor) });
  }
  return { segments, linkedUrls };
}

export type GameReferenceInput = {
  field: "demo" | "source" | "tutorial" | "evidence" | "distribution";
  heading: string;
  label: string;
  url: string;
  note?: string;
  noteLanguage?: "en" | "zh";
  icon: "play" | "download" | "code" | "book" | "link";
};

export type MergedGameReference = {
  key: string;
  fields: GameReferenceInput["field"][];
  heading: string;
  label: string;
  url: string;
  icon: GameReferenceInput["icon"];
  notes: { text: string; language?: "en" | "zh" }[];
};

export type DeduplicatedGameLinks = {
  heroNotes: { text: string; language?: "en" | "zh" }[];
  references: MergedGameReference[];
};

function appendDistinctNote(
  target: { text: string; language?: "en" | "zh" }[],
  text?: string,
  language?: "en" | "zh",
) {
  const cleaned = text?.trim();
  if (!cleaned) return;
  const normalized = cleaned.replace(/\s+/g, " ");
  if (target.some((item) => item.text.replace(/\s+/g, " ") === normalized)) {
    return;
  }
  target.push({ text: cleaned, language });
}

/**
 * Deduplicates all external links on a game detail page so each unique URL
 * appears once. Notes from links matching the hero CTA stay beside the hero
 * button; notes from identical body links (e.g. tutorial === evidence) merge
 * cleanly under one reference row.
 */
export function deduplicateGameLinks(
  primaryHeroUrl: string | undefined,
  inputs: readonly GameReferenceInput[],
): DeduplicatedGameLinks {
  const heroKey = primaryHeroUrl ? normalizeGameUrl(primaryHeroUrl) : "";
  const heroNotes: { text: string; language?: "en" | "zh" }[] = [];
  const references: MergedGameReference[] = [];
  const byKey = new Map<string, MergedGameReference>();

  for (const input of inputs) {
    const key = normalizeGameUrl(input.url);
    if (!key) continue;
    if (heroKey && key === heroKey) {
      appendDistinctNote(heroNotes, input.note, input.noteLanguage);
      continue;
    }
    const existing = byKey.get(key);
    if (existing) {
      if (!existing.fields.includes(input.field)) {
        existing.fields.push(input.field);
      }
      appendDistinctNote(existing.notes, input.note, input.noteLanguage);
      continue;
    }
    const merged: MergedGameReference = {
      key,
      fields: [input.field],
      heading: input.heading,
      label: input.label,
      url: input.url,
      icon: input.icon,
      notes: [],
    };
    appendDistinctNote(merged.notes, input.note, input.noteLanguage);
    byKey.set(key, merged);
    references.push(merged);
  }

  return { heroNotes, references };
}
