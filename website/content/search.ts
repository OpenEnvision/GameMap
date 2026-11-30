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

const guideSearch: Record<
  string,
  { en: string; zh: string; aliases: string[] }
> = {
  "guides/practical-guide": {
    en: "Run a Three.js room in the browser. Add a fourth fuse to the rules, replay the same route, and test the locked exit and round reset.",
    zh: "在浏览器里运行 Three.js 单房间原型。加入第四枚保险丝，重走同一路线，检查出口的解锁条件与重开状态。",
    aliases: [
      "Three.js prototype",
      "threejs prototype",
      "Three.js tutorial",
      "Three.js starter project",
      "Three.js 原型",
      "threejs 教程",
      "Three.js 入门",
    ],
  },
  "guides/level-design": {
    en: "Build an out-and-back route, observe a first-time player, and document one layout revision.",
    zh: "搭建一段往返路线，观察初次玩家，并记录一次布局修订。",
    aliases: [
      "playtest",
      "playtesting",
      "graybox playtest",
      "greybox playtest",
      "blind playtest",
      "graybox testing",
      "灰盒盲测",
      "灰盒试玩",
      "灰盒测试",
      "关卡盲测",
      "试玩测试",
    ],
  },
  "assets/generation-delivery": {
    en: "Track generation jobs, archive outputs with hashes, and define acceptance in the receiving project.",
    zh: "跟踪生成任务，归档文件及其哈希，并定义接收项目的验收条件。",
    aliases: [
      "asset delivery",
      "asset handoff",
      "asset delivery lab",
      "资产交付",
      "资产验收",
      "资产导入练习",
    ],
  },
  "assets/validation": {
    en: "Validate a portable asset and check its scale, materials, and behavior after import.",
    zh: "验证可移植资产的文件，并在导入后检查比例、材质与运行表现。",
    aliases: ["asset validation", "glTF validation", "资产导入", "资产验证"],
  },
  "skills/level-design/templates/playtest-report": {
    en: "Record a playtest session, distinguish observations from interpretation, and track one design change through its retest.",
    zh: "记录一场试玩，区分现场观察与设计解释，并跟踪一项修改及其复验结果。",
    aliases: ["playtest report", "试玩报告"],
  },
};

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

export function searchSummary(
  entry: ContentEntry,
  counterpart: ContentEntry,
  searchLeads: Record<string, string>,
) {
  let description = entry.description;
  let alternateDescription = counterpart.description;
  let aliases: (string | null | undefined)[] = [];
  if (entry.kind === "document" && counterpart.kind === "document") {
    const slug = entry.id.replace(/^zh\//, "");
    const guide = guideSearch[slug];
    if (guide) {
      description = guide[entry.id.startsWith("zh/") ? "zh" : "en"];
      alternateDescription =
        guide[counterpart.id.startsWith("zh/") ? "zh" : "en"];
    } else {
      description = searchLeads[entry.id] || "";
      alternateDescription = searchLeads[counterpart.id] || "";
    }
    aliases = [
      entry.data.label,
      counterpart.data.label,
      ...(guide?.aliases || []),
    ];
  } else if (entry.kind === "resource") {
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
  const summary = clippedSearchDescription(description);
  const translated = clippedSearchDescription(alternateDescription);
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
