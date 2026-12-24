import { pages, type PageId } from "../../content/site";

/** One destination inside a pillar, with its canonical collection identity. */
export type PillarLink = {
  path: string;
  title: string;
  blurb: string;
  collection?: PageId;
};
export type Pillar = {
  id: "games" | "tools" | "research";
  label: string;
  kicker: string;
  description: string;
  links: PillarLink[];
};

const collection = (
  id: PageId,
  blurb: string,
  title: string = pages[id].title,
): PillarLink => ({
  path: pages[id].path,
  title,
  blurb,
  collection: id,
});

/**
 * Shared navigation for the header, home page and footer.
 */
export const pillars: readonly Pillar[] = [
  {
    id: "games",
    label: "Games",
    kicker: "Play",
    description:
      "Real games you can play, with the build story and the source.",
    links: [
      collection(
        "examples",
        "Playable starting points with source and build stories.",
      ),
      collection(
        "posts",
        "Creator demo videos and launch posts from X, YouTube, Bilibili, and Reddit.",
      ),
    ],
  },
  {
    id: "tools",
    label: "Resources",
    kicker: "Build",
    description: "Coding agents, engines and pipelines that ship games.",
    links: [
      collection(
        "resources",
        "Curated tools, engines, models and asset pipelines.",
        "Tools",
      ),
      collection(
        "agents",
        "Tools for making games, plus agents and control interfaces for playing games.",
      ),
      collection("testing", "Projects and tools for repeatable game tests."),
    ],
  },
  {
    id: "research",
    label: "Research",
    kicker: "Study",
    description: "The papers and repositories behind the craft.",
    links: [
      collection("papers", "Papers on game generation and world models."),
      collection(
        "research",
        "Game repositories with source evidence and license notes.",
      ),
    ],
  },
];
