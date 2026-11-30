import type { DocumentMetadata } from "./models";
import type { Locale } from "./locale";
import { url } from "./site";

export const learningPaths = [
  {
    id: "guides/reading-guide",
    title: "Trace a claim to its source",
    action:
      "Follow a Phaser port, a failed asset import, and a world-model demo back to the evidence needed to assess each claim.",
  },
  {
    id: "evaluation/playing-policies",
    title: "Compare game-playing policies",
    action:
      "Run two controllers on five small maps. Changing the move limit reveals which failures come from the policy and which come from the evaluation.",
  },
  {
    id: "evaluation/development-evaluation",
    title: "Evaluate a game development agent",
    action:
      "Choose a game mechanic, define its expected behavior, and score the build an agent delivers. A project can compile and still implement the wrong rules.",
  },
] as const;

export const learningBlockers = [
  {
    question: "What changes when a generator adds a second route?",
    action:
      "Count the possible layouts, then measure how often each route length occurs. Two generators with the same range can favor quite different levels.",
    ids: ["ecosystem/level-generators"],
  },
  {
    question: "Who controls an NPC’s quest state?",
    action:
      "Separate the decision to grant a reward from the wording of the dialogue. Test what happens when a plausible reply conflicts with the quest log.",
    ids: ["ecosystem/runtime-npcs", "evaluation/gameplay-state"],
  },
  {
    question: "Does a generated world respond to the player?",
    action:
      "Branch from the same history, change one action, and revisit a location. The observations you can recover determine which claims about control or memory you can test.",
    ids: ["ecosystem/world-models", "evaluation/benchmarks"],
  },
] as const;

export const appliedLearningPaths = [
  {
    title: "Testing a locked exit in Three.js",
    action:
      "Replay a route through a one-room game, add a fourth fuse, and check whether the same inputs still open the exit.",
    ids: ["guides/practical-guide", "production/debugging"],
  },
  {
    title: "A first encounter with a graybox level",
    action:
      "Watch where a new player turns before offering a hint. A wrong turn can reveal a sightline problem even when the player eventually finishes.",
    ids: [
      "guides/level-design",
      "skills/level-design/templates/playtest-report",
    ],
  },
  {
    title: "An asset handoff another person can check",
    action:
      "Import the delivered file into a known scene and compare it with the source. A preview can hide changes in scale, material assignment, or animation.",
    ids: ["assets/generation-delivery", "assets/validation"],
  },
] as const;

/** Use the translated document when present, including in partial exports. */
export function learningDocument(
  manifest: readonly DocumentMetadata[],
  locale: Locale,
  id: string,
) {
  const page =
    (locale === "zh" && manifest.find((doc) => doc.slug === `zh/${id}`)) ||
    manifest.find((doc) => doc.slug === id);
  return page
    ? { slug: page.slug, label: page.label, url: url.document(page.slug) }
    : null;
}
