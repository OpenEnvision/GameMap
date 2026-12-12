import {
  compareDirectoryTitles,
  parseDirectorySearchQuery,
} from "./directory-search";
import { matchesSearch } from "./matching";

export const testingToolGroups = [
  {
    engine: "Godot",
    tools: [
      {
        title: "GUT · Godot Unit Test",
        url: "https://github.com/bitwes/Gut",
        keywords: "GDScript unit tests test runner 单元测试 测试运行器",
      },
      {
        title: "GdUnit4",
        url: "https://github.com/godot-gdunit-labs/gdUnit4",
        keywords:
          "Godot 4 GDScript C# unit tests scene testing 单元测试 场景测试",
      },
    ],
  },
  {
    engine: "Unity",
    tools: [
      {
        title: "Unity Test Framework",
        url: "https://docs.unity3d.com/Packages/com.unity.test-framework@1.4/manual/index.html",
        keywords:
          "NUnit unit tests Edit Mode Play Mode 单元测试 编辑模式 运行模式",
      },
      {
        title: "GameCI",
        url: "https://game.ci/docs/",
        keywords:
          "continuous integration automated tests builds 持续集成 自动化测试 构建",
      },
    ],
  },
  {
    engine: "Unreal Engine",
    tools: [
      {
        title: "Automation Test Framework",
        url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine",
        keywords: "C++ unit tests functional automation 自动化测试 功能测试",
      },
      {
        title: "Gauntlet",
        url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/gauntlet-automation-framework-overview-in-unreal-engine",
        keywords: "AutomationTool packaged build sessions 打包构建 测试会话",
      },
      {
        title: "Unreal Insights",
        url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-insights-in-unreal-engine",
        keywords: "profiling CPU trace timing performance 性能分析 追踪 帧耗时",
      },
    ],
  },
  {
    engine: "Web",
    tools: [
      {
        title: "Playwright Test",
        url: "https://playwright.dev/docs/test-snapshots",
        keywords:
          "browser screenshot snapshot visual regression 浏览器 截图 快照 视觉回归",
      },
    ],
  },
] as const;

const testingTools = testingToolGroups.flatMap(({ engine, tools }) =>
  tools.map((tool) => ({
    ...tool,
    searchText: [engine, tool.title, tool.keywords].join(" "),
  })),
);

export function findTestingTools(value: string) {
  const query = parseDirectorySearchQuery(value);
  if (query.empty) return [];
  return testingTools
    .filter((tool) => matchesSearch(tool.searchText, query))
    .sort((a, b) => compareDirectoryTitles(query, a.title, b.title));
}
