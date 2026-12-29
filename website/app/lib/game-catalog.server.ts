import { localizeGameplayMedia } from "../../content/localization.server";
import { normalizeSearch } from "../../content/matching";
import {
  displayedGameDemo,
  hasGameMakingOf,
  isThreejsaiReference,
  type ContentEntry,
} from "../../content/models";
import { contentFor, contentIn, sources } from "../../content/registry.server";
import type { LearningMedia } from "../../src/data/learningMedia";
import { exampleGames } from "./collection-stats";

function cover(media?: LearningMedia) {
  if (!media) return;
  const { src, alt, width, height } = media;
  return { src, alt, width, height };
}

// The browser needs display fields, not the records' full release history,
// source notes, tutorial steps, original captures or asset provenance.
function cardEntries(content: ReturnType<typeof contentFor>) {
  const { linked, imported, native } = exampleGames(content);
  function screenshot({ key, locale }: ContentEntry) {
    const capture =
      sources.gameplayScreenshots?.[key] ??
      sources.staticThreejsGameplay?.[key];
    return capture && localizeGameplayMedia(capture.media, locale || "en");
  }
  return [
    ...linked.map((entry) => {
      const { key, id, description, descriptionLanguage, url, data } = entry;
      const { game_access, canonical_repo, requested_repo } = data;
      return {
        type: "research" as const,
        entry: {
          key,
          description,
          descriptionLanguage,
          url,
          data: { game_access, canonical_repo, requested_repo },
        },
        gameLink: content.gameLinkFor(entry),
        media: cover(sources.researchGameMedia[id]),
      };
    }),
    ...imported.map((entry) => {
      const { key, description, descriptionLanguage, url, data } = entry;
      return {
        type: "imported" as const,
        entry: {
          key,
          description,
          descriptionLanguage,
          url,
          data: {
            name: data.name,
            repository_url: data.repository_url,
            stack: { three_version: data.stack.three_version },
          },
        },
        gameLink: content.gameLinkFor(entry),
        media: cover(screenshot(entry)),
      };
    }),
    ...native.map((entry) => {
      const { key, id, descriptionLanguage, data } = entry;
      const { title, description, track, engine, source, tutorial } = data;
      const demo = displayedGameDemo(data.demo);
      const gameLink = content.gameLinkFor(entry);
      const linkOnly = isThreejsaiReference(data);
      const projectReference =
        "intake" in data && !!data.intake && tutorial.kind === "disclosure";
      const disclosure =
        !linkOnly &&
        data.category === "community" &&
        !data.intake &&
        tutorial.kind === "disclosure" &&
        data.evidence &&
        (gameLink?.kind === "playable" || gameLink?.kind === "download")
          ? {
              aiUse: data.aiUse,
              language:
                entry.blocks.find((block) => block.field === "aiUse")
                  ?.language ?? "en",
              evidence: data.evidence.url,
              evidenceIsSource:
                source.scope === "complete-project" &&
                source.url === data.evidence.url,
              distribution: data.distribution,
            }
          : undefined;
      return {
        type: "native" as const,
        entry: {
          key,
          id,
          title,
          description,
          descriptionLanguage,
          track,
          engine,
          demo: { kind: demo.kind, url: demo.url },
          linkOnly,
          makingOf: hasGameMakingOf(entry) || undefined,
          sourceUrl:
            !linkOnly && source.url !== disclosure?.evidence
              ? source.url
              : undefined,
          tutorial:
            !linkOnly &&
            tutorial.url !== disclosure?.evidence &&
            !(
              projectReference &&
              (tutorial.url === source.url ||
                tutorial.url === (gameLink?.url ?? demo.url))
            )
              ? tutorial
              : undefined,
          projectReference: projectReference || undefined,
          disclosure,
        },
        gameLink,
        media: cover(screenshot(entry) || sources.learningMedia[id]),
      };
    }),
  ];
}

export type CatalogGame = ReturnType<typeof cardEntries>[number];
export type GameCatalog = {
  entries: CatalogGame[];
  agents: typeof sources.gameCaseAgents;
};

const catalogs = new WeakMap<ReturnType<typeof contentFor>, GameCatalog>();

export function gameCatalogFor(request: Request): GameCatalog {
  const registry = contentFor(request);
  const cached = catalogs.get(registry);
  if (cached) return cached;
  const entries = cardEntries(registry);
  const catalog = { entries, agents: sources.gameCaseAgents };
  catalogs.set(registry, catalog);
  return catalog;
}

export type GameSearch = {
  search: Record<string, string>;
  titles: Record<string, string[]>;
};

export function gameSearchFor(request: Request): GameSearch {
  const registry = contentFor(request);
  const { entries } = gameCatalogFor(request);
  const alternate = contentIn(registry === contentIn("en") ? "zh" : "en");
  const titles: GameSearch["titles"] = {};
  const search = Object.fromEntries(
    entries.map((card) => {
      const { key } = card.entry;
      const entry = registry.byKey(key)!;
      const other = alternate.byKey(key)!;
      const names = new Set([
        entry.title,
        other.title,
        ...registry.gameTitlesFor(entry),
      ]);
      titles[key] = [...names];
      // Index game-specific evidence, excluding templated study steps, URLs
      // and survey text such as "Unity was not identified" in renderer audits.
      const fields = [...names, entry.description, other.description];
      if (entry.kind === "threejs-game") {
        fields.push("Three.js", "3D", ...entry.data.genres);
      } else if (entry.kind === "example" || entry.kind === "foundation") {
        fields.push(entry.data.engine, entry.data.track);
        const clients = sources.gameCaseAgents[entry.id] ?? [];
        fields.push(...clients.map((id) => sources.agentLabels[id]));
        if (
          hasGameMakingOf(entry) ||
          (card.type === "native" && card.entry.disclosure)
        ) {
          fields.push("AI", entry.data.aiUse);
          if (entry.kind === "example")
            fields.push(...(entry.data.assetTools ?? []));
          if (other.kind === "example") fields.push(other.data.aiUse);
        }
      } else if (
        entry.kind === "repository-research" &&
        entry.data.game_access
      ) {
        const { title, engine, track } = entry.data.game_access;
        fields.push(title, engine, track);
      }
      const normalized = normalizeSearch(fields.join(" "));
      return [key, [...new Set(normalized.split(/\s+/))].join(" ")];
    }),
  );
  return { search, titles };
}
