import type { ContentEntry, ContentBlock, Fact } from "./models";
import { contentKinds } from "./models";

export function factText(fact: Fact): string {
  return `${fact.label} ${fact.type === "group" ? fact.items.map(factText).join(" ") : fact.type === "link" ? fact.url : fact.value}`;
}
export function blockText(block: ContentBlock): string {
  switch (block.type) {
    case "title":
    case "lead":
    case "text":
      return `${block.label || ""} ${block.value}`;
    case "list":
      return `${block.label} ${block.items.join(" ")}`;
    case "links":
      return `${block.label} ${block.items.map((item) => `${item.label} ${item.url} ${item.note || ""}`).join(" ")}`;
    case "image":
      return `${block.label} ${block.alt} ${block.credit || ""}`;
    case "video":
      return block.label;
    case "facts":
      return `${block.label} ${block.items.map(factText).join(" ")}`;
    default: {
      const missing: never = block;
      throw new Error(`Unregistered search block ${JSON.stringify(missing)}`);
    }
  }
}
export function searchableBlocks(entry: ContentEntry) {
  return entry.blocks.filter(
    (block) =>
      block.section !== "metadata" ||
      (entry.kind === "resource" &&
        ["category", "type", "collection"].includes(block.field)),
  );
}
export function searchFields(entry: ContentEntry) {
  return [
    ...new Set(
      [
        entry.title,
        entry.description,
        ...searchableBlocks(entry).map(blockText),
      ].filter(Boolean),
    ),
  ].join("\n");
}
export function searchableText(entry: ContentEntry) {
  return `${entry.title} ${contentKinds[entry.kind].plural} ${searchableBlocks(entry).map(blockText).join("\n")}`;
}

const resourceSearchAliases: Record<string, string[]> = {
  "unity-test-framework": ["Unity tests", "Unity unit tests", "Unity测试"],
  gdunit4: ["Godot unit tests", "Godot unit testing", "Godot单元测试"],
  "godot-gut": ["Godot unit tests", "Godot unit testing", "Godot单元测试"],
};

function clippedSearchDescription(value: string) {
  const characters = Array.from(value.replace(/\s+/g, " ").trim());
  if (characters.length <= 220) return characters.join("");
  const excerpt = characters.slice(0, 219).join("");
  const wordBoundary = excerpt.lastIndexOf(" ");
  return (wordBoundary >= 190 ? excerpt.slice(0, wordBoundary) : excerpt) + "…";
}

export function searchSummary(entry: ContentEntry, counterpart: ContentEntry) {
  let aliases: (string | null | undefined)[] = [];
  if (entry.kind === "resource") {
    aliases = resourceSearchAliases[entry.id] || [];
  } else if (entry.kind === "paper") {
    const { arxivId, doi } = entry.data;
    aliases = [
      arxivId,
      arxivId && `arXiv:${arxivId}`,
      doi,
      doi && `DOI:${doi}`,
    ];
  } else if (entry.kind === "repository-research") {
    aliases = [entry.data.canonical_repo, entry.data.requested_repo];
  }
  const summary = clippedSearchDescription(entry.description);
  const translated = clippedSearchDescription(counterpart.description);
  const names = [...new Set(aliases)].filter((name): name is string =>
    Boolean(name && name !== entry.title && name !== counterpart.title),
  );
  return {
    description: summary,
    ...(translated && translated !== summary
      ? { alternateDescription: translated }
      : {}),
    ...(names.length ? { aliases: names } : {}),
  };
}
