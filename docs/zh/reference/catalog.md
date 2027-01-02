# Awesome AI 游戏开发

> 选工具前先查它能交回项目什么。

这份目录收录 **1206 项资源**，涵盖游戏引擎、资产、编程代理、制作工具与实用指南。每条都有资料审阅日期。按接入说明动手前，先核对来源和发布版本。

- [交互式 GameMap 网站——GitHub Pages](https://openenvision.org/GameMap/)
- [用于检验游戏规则的 Three.js 可玩原型](../guides/practical-guide.md)
- [制作研究：接口、证据与生成服务边界](../production/overview.md)
- [游戏案例：可玩版本与创作者来源](https://openenvision.org/GameMap/zh/examples/)
- [编程智能体：技能、引擎桥接与评估](../ecosystem/agents.md)
- [测试资源库：游戏、AI 环境、资产、绑定与动作数据](testing-library.md)
- [结构化 JSON](../../../data/resources.json)

## 如何阅读这份地图

| 层次                | 解决的问题           | 应关注的证据                   |
| ----------------- | --------------- | ------------------------ |
| 模型 / 编程智能体 / 执行框架 | 推理、代码修改与工具执行    | 实际工具、运行时反馈与支持的任务         |
| 技能 / MCP / CLI    | 领域知识与引擎编辑       | 真实的 SKILL.md 文件、协议与编辑器操作 |
| 框架 / 工具           | 组织生成过程或完成制作任务   | 输入、输出、项目格式与发布状态          |
| 指南 / 示例工程         | 学习一项具体的制作流程    | 支持版本、可编辑文件、设置与许可       |

**举例。** 要换一个带骨骼的角色，先查源文件格式、附带的贴图和动作，以及引擎能否打开导出资产。展开资源详情，查看文件格式和官方说明。复用示例工程的内容前，先核对它要求的引擎版本和许可。

## 目录

- [1. 编程智能体](#agents) — 26 项资源
- [2. 引擎与创作工具 MCP](#engine-mcp) — 19 项资源
- [3. 引擎与渲染](#engines) — 175 项资源
- [4. 2D 美术与精灵](#2d) — 351 项资源
- [5. 3D 资产与动画](#3d) — 290 项资源
- [6. 音频与配音](#audio) — 40 项资源
- [7. 游戏生成与设计](#production) — 277 项资源
- [8. 发行与发布](#publishing) — 28 项资源

<a id="agents"></a>

## 编程智能体

### 编程模型

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) | 用 OpenAI 的模型把玩法规则写成可试玩的脚本。 | 工具与平台 | 代码开发 / 测试验证 |
| [Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5) | 沿着现有游戏脚本定位问题，审查具体的修复改动。 | 工具与平台 | 代码开发 / 测试验证 |
| [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) | 用 WebGL 制作 3D 网页游戏原型，编写地形着色器和运动逻辑。 | 工具与平台 | 代码开发 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol)**

可以先做一个有冷却时间的冲刺动作。把移动脚本和预期行为交给模型，请它补上输入处理，再写一个连续按键的测试。

标签: `OpenAI` · `Gameplay scripting` · `Prototyping`. 资料审阅日期: 2026-12-03.

**[Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5)**

把复现步骤和相关脚本交给 Sonnet。例如，拾取一枚金币却加了两次分时，可以让它追踪碰撞回调，并为这个问题设计回归测试。

标签: `Anthropic` · `Debugging` · `Code review`. 资料审阅日期: 2026-12-03.

**[Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)**

Google 在演示中用 Antigravity 里的 Neon 读取真实海拔数据，制作了第一人称滑雪模拟器，包含自定义着色器、滑雪物理和空间音效。做小型原型时，可以先尝试地形渲染和下坡移动。

标签: `Google DeepMind` · `WebGL` · `Shaders`. 资料审阅日期: 2026-12-03.

</details>

### 智能体

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [OpenAI Codex](https://learn.chatgpt.com/docs/codex/cli) | 在本地仓库中阅读与修改文件、执行命令、审查代码的通用编程代理。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 / 发布 |
| [Claude Code](https://code.claude.com/docs/en/overview) | 支持读取项目、修改代码、调用工具，以及技能包、Hooks 和 MCP 的终端与 IDE 编程代理。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 / 发布 |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Google 开源终端代理，面向已有的 Gemini Code Assist 用户及仍受支持的旧版付费 API 或 Vertex 凭据。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [OpenCode](https://opencode.ai/docs/) | 支持多种模型服务、Plan / Build 模式和项目指令的开源编程代理。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Cline](https://github.com/cline/cline) | 支持多模型、Plan / Act 模式、项目规则和 MCP 的开源编程代理。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Aider](https://github.com/Aider-AI/aider) | 围绕仓库地图、Git 改动、静态检查和测试反馈组织工作的终端 AI 配对编程工具。 | 工具与平台 | 代码开发 / 测试验证 |
| [Google Antigravity](https://antigravity.google/docs/getting-started?tab=cli) | 在 agy 终端、桌面应用或编辑器扩展中使用 Google 的编程代理。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Qoder](https://qoder.com/) | 在 Qoder IDE、JetBrains 插件或终端里，让代理结合整个仓库编写代码。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [TRAE · TraeCode](https://www.trae.ai/ide/) | 在 TRAE IDE 里边读边改代码，也可以把完整功能交给 SOLO 代理。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Kiro](https://kiro.dev/) | 让 Kiro 把功能构想整理为需求、设计和任务清单，再开始写代码。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Qwen Code](https://github.com/QwenLM/qwen-code) | 用开源的 Qwen Code 从终端或编辑器打开游戏仓库，阅读和修改代码。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Kilo Code](https://github.com/Kilo-Org/kilocode) | 在 VS Code、JetBrains 或终端中使用 Kilo Code，可在同一任务中切换模型。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [goose](https://github.com/aaif-goose/goose) | 在桌面应用或终端中用同一款开源代理编写代码、运行测试。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [JetBrains Junie](https://junie.jetbrains.com/) | 在 JetBrains IDE 里使用 Junie，请它借助编辑器的代码检查验证改动。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Devin Desktop](https://devin.ai/desktop) | Windsurf 的后续产品，内置代码编辑器，并提供 Devin Local 本地编程代理。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Replit Agent](https://replit.com/products/agent) | 在 Replit 托管的项目里制作网页游戏，并在浏览器中预览。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Cursor](https://cursor.com/docs/agent/overview) | 在 Cursor 编辑器中让智能体查找游戏代码、修改文件并运行本地构建或测试。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode) | 在 IDE 代理模式下跨文件修改游戏代码，并用终端命令辅助验证。 | 工具与平台 | 代码开发 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[OpenAI Codex](https://learn.chatgpt.com/docs/codex/cli)**

可作为游戏项目的代码迭代主循环：拆解玩法、维护脚本、运行构建并检查失败。连接引擎还需要命令行、编辑器桥接或 MCP 服务；编译通过后仍要检查游戏是否实际可玩。

标签: `Terminal` · `IDE` · `Desktop` · `Web` · `CLI` · `General-purpose agent` · `Code review` · `MCP` · `Skills`. 资料审阅日期: 2026-10-18. 延伸阅读: [官方游戏工作流](https://learn.chatgpt.com/use-cases/browser-games)

**[Claude Code](https://code.claude.com/docs/en/overview)**

可用于游戏脚本开发、架构迁移、构建排错，并通过社区 MCP 服务连接 Unity、Godot 或 UE。结合 CLAUDE.md、技能包和编辑器状态使用；单个 MCP 演示不能替代完整引擎流程的验证。

标签: `Terminal` · `IDE` · `Desktop` · `Web` · `CLI` · `General-purpose agent` · `MCP` · `Skills` · `Hooks`. 资料审阅日期: 2026-10-18. 延伸阅读: [官方仓库与示例](https://github.com/anthropics/claude-code)

**[Gemini CLI](https://github.com/google-gemini/gemini-cli)**

个人免费用户和 Google AI Pro、Ultra 订阅用户已于 2026 年 6 月 18 日迁移到 Antigravity CLI。这些账户新建游戏项目时应使用 agy；原 gemini 命令仍供符合条件的 Code Assist 组织及旧版付费凭据使用。

标签: `Terminal` · `CLI` · `Google` · `MCP` · `Open source` · `Migration guidance`. 资料审阅日期: 2026-12-03. 延伸阅读: [官方文档](https://geminicli.com/docs/) · [Migration to Antigravity CLI](https://antigravity.google/docs/cli/gcli-migration/)

**[OpenCode](https://opencode.ai/docs/)**

适合独立选择模型与服务来规划和修改游戏项目。应明确固定 V1 或 V2：V2 迁移指南记录了不兼容的插件与服务端 API、默认允许访问外部目录，以及接受 LSP 配置却不运行 LSP 或返回诊断等差异。按所选版本检查权限、MCP 集成和编译测试反馈；编辑器与玩法观察仍需要其他工具。

标签: `Terminal` · `Desktop` · `CLI` · `Multiple models` · `Plan / Build` · `Open source` · `AGENTS.md`. 资料审阅日期: 2026-10-18. 延伸阅读: [源码](https://github.com/anomalyco/opencode) · [V1 到 V2 的迁移边界](https://opencode.ai/v2/docs/migrate-v1/)

**[Cline](https://github.com/cline/cline)**

可在 IDE 或 CLI 中审查、修改游戏代码，把构建输出和 MCP 编辑器工具接入反馈循环。用 .clinerules 和技能包记录引擎约定，具体编辑器操作能力取决于桥接服务。

标签: `Terminal` · `IDE` · `Desktop` · `CLI` · `Multiple models` · `MCP` · `Plan / Act`. 资料审阅日期: 2026-10-18. 延伸阅读: [文档](https://docs.cline.bot/)

**[Aider](https://github.com/Aider-AI/aider)**

适合已有游戏项目的跨文件修改、重构和可测试逻辑开发，支持包括 DeepSeek 在内的模型。搭配视觉模型时可接收用户提供的截图；代码编辑流程不会直接操控 Unity、UE 或 Blender 编辑器，自动截图和游戏交互需要另外接入。

标签: `Terminal` · `CLI` · `Git` · `Repository map` · `Multiple models` · `Refactoring`. 资料审阅日期: 2026-10-19. 延伸阅读: [用户文档](https://aider.chat/docs/) · [截图与图像输入](https://github.com/Aider-AI/aider/blob/5dc9490bb35f9729ef2c95d00a19ccd30c26339c/aider/website/docs/usage/images-urls.md#L11-L27)

**[Google Antigravity](https://antigravity.google/docs/getting-started?tab=cli)**

用 agy 打开游戏仓库，可以修改脚本并运行构建。原 Gemini CLI 用户可按 Google 的迁移指南转移项目规则、技能和 MCP 服务器配置。也可以通过网页控制台操作本机正在运行的桌面或终端会话。

标签: `Terminal` · `IDE` · `Desktop` · `MCP` · `Web`. 资料审阅日期: 2026-12-03. 延伸阅读: [Gemini CLI migration guide](https://antigravity.google/docs/cli/gcli-migration/) · [Web remote control](https://antigravity.google/docs/remote-control/)

**[Qoder](https://qoder.com/)**

可以请它沿着已有游戏项目追踪玩家输入如何传到角色控制器。Qoder 的 MCP 设置支持选择工具并确认调用，官网也提供中国版产品入口。

标签: `IDE` · `Terminal` · `Desktop` · `MCP`. 资料审阅日期: 2026-12-03. 延伸阅读: [MCP configuration](https://docs.qoder.com/user-guide/chat/model-context-protocol) · [Qoder China](https://qoder.cn/)

**[TRAE · TraeCode](https://www.trae.ai/ide/)**

微调移动脚本时，可以在 IDE 模式中逐项查看修改。要实现一项较大的功能，可以提供项目上下文，请 SOLO 先规划再制作初版。官网另提供网页工作区。

标签: `IDE` · `Web` · `SOLO`. 资料审阅日期: 2026-12-03.

**[Kiro](https://kiro.dev/)**

例如制作存档系统时，可以先写清重启后要保留哪些状态、旧存档怎样读取。Kiro 会把这些要求整理为可审阅的规格，再按任务实现。

标签: `IDE` · `Terminal` · `Web` · `Specifications`. 资料审阅日期: 2026-12-03. 延伸阅读: [Spec-driven development](https://kiro.dev/docs/specs/)

**[Qwen Code](https://github.com/QwenLM/qwen-code)**

交互模式适合梳理不熟悉的玩法代码，无头模式可接入自动检查。项目还提供桌面客户端和实验性网页界面，可使用受支持的订阅或模型服务密钥。

标签: `Terminal` · `IDE` · `Desktop` · `Web` · `Open source`. 资料审阅日期: 2026-12-03. 延伸阅读: [文档](https://qwenlm.github.io/qwen-code-docs/en/)

**[Kilo Code](https://github.com/Kilo-Org/kilocode)**

例如给敌人增加一套行为，可以在同一会话里先设计状态，再实现状态切换，最后在编辑器中检查改动。

标签: `IDE` · `Terminal` · `Multiple models` · `Open source`. 资料审阅日期: 2026-12-03. 延伸阅读: [Product website](https://kilo.ai/)

**[goose](https://github.com/aaif-goose/goose)**

选好模型服务后，可以跟随项目的井字棋教程做出第一个小游戏。goose 通过 MCP 加载扩展，能把游戏项目的专用工具接入现有的文件和命令工具。

标签: `Desktop` · `Terminal` · `MCP` · `Open source`. 资料审阅日期: 2026-12-03. 延伸阅读: [Quickstart](https://github.com/aaif-goose/goose/blob/main/documentation/docs/quickstart.md)

**[JetBrains Junie](https://junie.jetbrains.com/)**

可在 Air 中让 Junie 沿游戏脚本排查调用错误，查看检查结果，并逐行审阅修复。Junie 也提供终端入口。

标签: `IDE` · `Terminal` · `Code review`. 资料审阅日期: 2026-12-03.

**[Devin Desktop](https://devin.ai/desktop)**

打开游戏仓库，在独立工作树里试改角色控制器，然后审阅差异并在本机运行游戏。原 Cascade 代理已停用，新本地会话使用 Devin Local。

标签: `IDE` · `Desktop` · `Windsurf` · `Cascade`. 资料审阅日期: 2026-12-03. 延伸阅读: [Devin Local](https://docs.devin.ai/desktop/devin-local/overview) · [Cascade migration status](https://docs.devin.ai/desktop/cascade)

**[Replit Agent](https://replit.com/products/agent)**

说明游戏规则，请 Agent 制作可玩的第一关，在项目预览中试玩后继续调整。代码在 Replit 托管工作区运行，本地 Unity 或 Unreal 编辑器需要另外接入。

标签: `Web` · `Hosted workspace` · `Prototyping`. 资料审阅日期: 2026-12-03. 延伸阅读: [Agent documentation](https://docs.replit.com/features/agent/overview)

**[Cursor](https://cursor.com/docs/agent/overview)**

用项目规则记录引擎版本、构建命令和代码约定，再检查文件差异并在引擎中验证玩法。终端命令的执行方式取决于所选模式，云端代理则有独立的环境与配置。

标签: `Coding agent` · `IDE` · `Project rules` · `Terminal`. 资料审阅日期: 2026-11-26. 延伸阅读: [下载 Cursor 编辑器](https://cursor.com/download) · [Cursor 终端集成](https://cursor.com/help/ai-features/terminal)

**[GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode)**

Copilot 能生成代码改动、建议终端命令，并根据错误继续调整。请用本地引擎或构建工具验证脚本、场景和玩法。可用功能取决于 IDE、用量额度和管理员策略。

标签: `IDE` · `Terminal` · `Desktop` · `Web` · `Coding agent` · `VS Code` · `MCP`. 资料审阅日期: 2026-11-26. 延伸阅读: [GitHub Copilot 套餐与可用功能](https://docs.github.com/en/copilot/get-started/plans) · [Copilot 的 IDE 集成](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide) · [Product overview](https://github.com/features/copilot)

</details>

### 技能包

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Unity-MCP Operator Guide](https://github.com/CoplayDev/unity-mcp/blob/main/unity-mcp-skill/SKILL.md) | MCP for Unity 的操作指南：先检查编辑器状态，再执行、等待编译与域重载，最后核验结果。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Unity Agent Plugin](https://docs.unity.com/en-us/ai/unity-plugin/about-unity-plugin) | Unity 维护的项目技能包，为通用编程代理提供引擎专用上下文。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Unity-MCP Operator Guide](https://github.com/CoplayDev/unity-mcp/blob/main/unity-mcp-skill/SKILL.md)**

以资源查询为起点组织场景操作，继续编辑前检查编译、域重载、工具就绪状态及阻塞原因。脚本修改后检查控制台与截图。它提供 MCP for Unity 的操作流程；具体示例和参数取决于桥接、Unity、UI 与输入系统版本。GameMap 查阅了指南来源，未在此处安装或测试它。

标签: `Unity` · `Skills` · `MCP` · `Compilation feedback` · `Skill source`. 资料审阅日期: 2026-10-18.

**[Unity Agent Plugin](https://docs.unity.com/en-us/ai/unity-plugin/about-unity-plugin)**

为 Claude Code、Codex 和 Grok 提供 2D、UI、渲染、导航、物理、多人游戏等技能，并连接 Unity CLI 与 MCP 控制。Unity 要求 6.0 或更新版本。当前 CLI MCP 模式替代了旧 assistant 包中的 MCP，应按所用版本查阅文档。

标签: `Official` · `Agent Skills` · `Unity` · `CLI` · `MCP`. 资料审阅日期: 2026-10-18. 延伸阅读: [技能源码](https://github.com/Unity-Technologies/unity-agent-plugin/tree/main/skills) · [CLI / MCP 迁移](https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli)

</details>

### 文档

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [AGENTS.md](https://agents.md/) | 用 Markdown 向编程代理说明构建命令、测试规则和项目约定的开放格式。 | 指南与示例 | 需求规划 / 代码开发 / 测试验证 / 发布 |
| [Agent Skills](https://agentskills.io/home) | 把领域流程打包成 SKILL.md 指令、脚本和参考资料的开放格式。 | 指南与示例 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[AGENTS.md](https://agents.md/)**

游戏项目可记录引擎版本、启动命令、目录规则、资产导入约定和验收检查，减少环境配置中的猜测。它是项目指令格式，而不是代理运行时；文件发现和配置方式因客户端而异。

标签: `Project instructions` · `Project conventions` · `Open format` · `Context`. 资料审阅日期: 2026-10-18.

**[Agent Skills](https://agentskills.io/home)**

适合精灵归一化、GLB 导出、场景检查和回归测试等可重复任务，按需加载领域知识。技能包提供流程与资料；引擎控制仍需要相应工具、依赖和兼容客户端。

标签: `Skills` · `Open format` · `Workflows` · `Progressive loading`. 资料审阅日期: 2026-10-18.

</details>

### 工具

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [OpenHands · Agent Canvas](https://github.com/OpenHands/OpenHands) | 管理本地、远程和云端代理环境的开源开发控制台。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[OpenHands · Agent Canvas](https://github.com/OpenHands/OpenHands)**

可集中管理游戏项目的多代理任务、工作环境与执行记录。该仓库提供 Agent Canvas 前端和编排入口，核心工具循环及 Agent Server 位于独立 SDK 仓库。游戏自动化仍需配置引擎工具。

标签: `Agent Canvas` · `Environments` · `Multi-agent` · `Open source` · `Orchestration`. 资料审阅日期: 2026-10-18. 延伸阅读: [核心 SDK](https://github.com/OpenHands/software-agent-sdk)

</details>

<a id="engine-mcp"></a>

## 引擎与创作工具 MCP

### MCP 服务

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Unity CLI MCP](https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli) | 通过 Unity CLI 和项目里的 Pipeline 包，将编程代理连接到正在运行的 Unity 编辑器。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Unreal Editor MCP](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor) | 通过 Epic 内置的编辑器工具创建 Actor、编写蓝图并编辑材质。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Roblox Studio MCP](https://create.roblox.com/docs/studio/mcp) | 查看体验的 DataModel、编辑 Luau 脚本，并在 Studio 的游玩模式下测试游戏。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Phaser Editor MCP](https://www.phaser.io/oss/docs/phaser-editor/ai/mcp-server) | 在运行中的场景编辑器里创建 Phaser 场景、摆放精灵并编辑瓦片地图。 | 工具与平台 | 美术资产 / 场景 |
| [Cocos Creator MCP](https://github.com/harady/cocos-creator-mcp) | 检查场景树、修改组件属性，再在 Cocos Creator 中预览。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 测试验证 |
| [Defold MCP](https://github.com/zrnge/defold-mcp) | 编辑集合和 GUI 节点，构建并运行 Defold 游戏，再查看运行输出。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [GMS MCP](https://github.com/Ampersand-Game-Studios/gms-mcp) | 在房间中放置实例、编辑对象事件，并用 Igor 构建或运行 GameMaker 项目。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [MCP for Unity](https://github.com/CoplayDev/unity-mcp) | 在 Unity 编辑器里创建游戏对象、修改 C# 脚本并运行测试。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |
| [Godot MCP · Coding-Solo](https://github.com/Coding-Solo/godot-mcp) | 向场景添加节点，运行项目并查看 Godot 的调试输出。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Unreal MCP · chongdashu](https://github.com/chongdashu/unreal-mcp) | 在关卡中放置 Actor、连接蓝图节点并编译蓝图。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [MCP Unity Editor](https://github.com/CoderGamester/mcp-unity) | 检查 Unity 场景、修改游戏对象与预制体，再通过 Unity Test Runner 测试改动。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [GDevelop MCP](https://wiki.gdevelop.io/gdevelop5/interface/ai/mcp/) | 在 GDevelop 桌面编辑器中创建场景、放置实例、添加事件逻辑并运行玩法测试。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |
| [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) | 让代理进行建模、材质设置、Python 执行和视觉反馈的 Blender 插件与 MCP 服务。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 测试验证 |
| [PlayCanvas Editor MCP Server](https://developer.playcanvas.com/user-manual/editor/mcp-server/) | 把 AI 编程助手接入 PlayCanvas Editor，编辑场景并检查游戏运行结果。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Biome libGDX MCP](https://github.com/german-krasnikov/biome-libgdx-mcp) · 2026 | 检查并编辑运行中的 libGDX 桌面游戏已注册 Scene2D 与三维对象。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [XUUnity MCP](https://github.com/FoxsterDev/xuunity-mcp) · 2026 | 面向编译、场景断言及测试证据的本地 Unity 编辑器验证桥。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot Agent Kit](https://github.com/Godot4-Addons/godot-agent-kit) · 2026 | 提供语义断言、输入序列和项目验证的 Godot 编辑器与游戏质检桥接工具。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [SceneGuard MCP](https://github.com/ONIONS-X/sceneguard-mcp) · 2026 | 只读 Godot 编辑器/运行场景检查，检测 UI 遮挡、连线与节点路径。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Unity CLI MCP](https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli)**

Unity CLI 内置 unity mcp 服务。在 Unity 6.0 LTS 或更新版本的项目中安装 Pipeline 包，用编辑器打开项目，再通过 CLI 配置 MCP 客户端。它接替了旧版 Unity AI Assistant 包提供的服务。

标签: `Official` · `Unity` · `MCP` · `Unity Pipeline` · `Editor automation`. 资料审阅日期: 2026-12-03.

**[Unreal Editor MCP](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor)**

在虚幻引擎 5.9 中，Epic 将 Unreal MCP 列为实验性插件。在编辑器中启用插件并选择工具集后，客户端可以操作当前关卡、查看编辑器状态，并运行已提供的自动化测试。

标签: `Official` · `Unreal Engine` · `MCP` · `Blueprint` · `Experimental`. 资料审阅日期: 2026-12-03.

**[Roblox Studio MCP](https://create.roblox.com/docs/studio/mcp)**

Roblox Studio 自带此服务。在桌面编辑器中打开体验并启用 MCP 连接后，即可让外部客户端接入当前会话，检查实例并在已打开的体验中运行 Luau。

标签: `Official` · `Roblox Studio` · `MCP` · `Luau` · `Playtesting`. 资料审阅日期: 2026-12-03.

**[Phaser Editor MCP](https://www.phaser.io/oss/docs/phaser-editor/ai/mcp-server)**

Phaser Editor v5 随附 Node.js MCP 服务，可在配置窗口中获取客户端需要的服务路径。场景和资产的改动由运行中的桌面编辑器处理，工具涵盖场景编辑器和资源包编辑器。

标签: `Official` · `Phaser` · `MCP` · `Tilemaps` · `Scene Editor`. 资料审阅日期: 2026-12-03.

**[Cocos Creator MCP](https://github.com/harady/cocos-creator-mcp)**

该社区扩展适用于 Cocos Creator 3.8 及更新版本。在项目中构建并启用扩展，启动编辑器中的服务后，即可连接 MCP 客户端。可操作场景节点、组件、预制体和资产，也可启动项目预览。

标签: `Community` · `Cocos Creator` · `MCP` · `Scene graph` · `Prefabs`. 资料审阅日期: 2026-12-03.

**[Defold MCP](https://github.com/zrnge/defold-mcp)**

这个社区服务需要 Node.js 20 或更新版本，以及包含 game.project 的项目目录。它会修改本地资源，调用本机 Defold 完成构建和运行，并可显示资源依赖、构建问题和所启动进程的输出。

标签: `Community` · `Defold` · `MCP` · `Lua` · `Build tools`. 资料审阅日期: 2026-12-03.

**[GMS MCP](https://github.com/Ampersand-Game-Studios/gms-mcp)**

该独立服务适用于 GameMaker 的 .yyp 项目，需要 Python 3.11 或更新版本。资源编辑直接作用于项目文件。构建和运行需要本地 GameMaker 运行时及目标平台权限；可选的游戏内桥接还能提供运行日志与截图。

标签: `Community` · `GameMaker` · `MCP` · `GML` · `Igor`. 资料审阅日期: 2026-12-03.

**[MCP for Unity](https://github.com/CoplayDev/unity-mcp)**

提供场景、GameObject、C# 脚本、资产与测试等编辑器操作。安装说明要求 Unity 2021.3 LTS 或更新版本、Python 3.10+ 和 uv，这些是文档声明的要求。项目独立于 Unity Technologies；应固定桥接与编辑器版本，检查编译、截图和 PlayMode 测试。

标签: `Community` · `Unity` · `MCP` · `Editor bridge` · `C#`. 资料审阅日期: 2026-10-19. 延伸阅读: [安装与工具文档](https://coplaydev.github.io/unity-mcp/) · [固定版本的安装要求](https://github.com/CoplayDev/unity-mcp/blob/aa5fc638d623f56178d50329d9ad8c541a57fe66/website/docs/getting-started/install.md#L13-L17)

**[Godot MCP · Coding-Solo](https://github.com/Coding-Solo/godot-mcp)**

支持执行项目、采集调试输出、创建场景与节点、加载 Sprite2D 纹理及部分 3D MeshLibrary 操作，但不覆盖全部编辑器功能或视觉试玩。所检查版本只保留一个活动项目进程：启动新进程前发出 kill，却不等待旧进程退出；停止操作也仅发送请求。自然退出会清除 get_debug_output 使用的句柄，可靠的崩溃记录需另行归档日志。

标签: `Community` · `Godot` · `MCP` · `GDScript` · `Runtime logs` · `Scenes`. 资料审阅日期: 2026-10-18. 延伸阅读: [固定版本的实现与生命周期限制](https://github.com/Coding-Solo/godot-mcp/blob/1209744fad78f3998f98c7394fd0f6ef50da5281/src/index.ts#L1053-L1215)

**[Unreal MCP · chongdashu](https://github.com/chongdashu/unreal-mcp)**

覆盖 Actor 变换、Blueprint 类与组件、部分节点图和编辑器相机操作。README 要求 Unreal Engine 5.5+、Python 3.12+，并提供 UE5.5 示例。作者将其标为实验项目，不建议用于生产；应固定版本并逐项核验支持的操作，后续版本兼容性需单独确认。

标签: `Community` · `Unreal Engine` · `MCP` · `Blueprint` · `Experimental` · `Editor bridge`. 资料审阅日期: 2026-10-18. 延伸阅读: [工具文档](https://github.com/chongdashu/unreal-mcp/tree/main/Docs)

**[MCP Unity Editor](https://github.com/CoderGamester/mcp-unity)**

CoderGamester 的编辑器包声明最低版本为 Unity 2022.3，服务端需要 Node.js 18 或更新版本。客户端可访问场景对象、组件、预制体、日志和 Unity Test Runner。启用域重载时，进入游玩模式可能会断开连接。

标签: `Community` · `Unity` · `MCP` · `Editor automation`. 资料审阅日期: 2026-12-03. 延伸阅读: [Unity package manifest](https://github.com/CoderGamester/mcp-unity/blob/main/package.json)

**[GDevelop MCP](https://wiki.gdevelop.io/gdevelop5/interface/ai/mcp/)**

GDevelop 5 桌面编辑器内置该服务。在项目中允许 AI 代理连接，再从同一台电脑接入客户端，即可在编辑器中看到改动。生成事件和搜索资产需要登录在线服务。

标签: `Official` · `GDevelop` · `Visual game editor` · `AI-assisted development` · `MCP`. 资料审阅日期: 2026-12-03. 延伸阅读: [引擎源码](https://github.com/4ian/GDevelop)

**[MCP for Blender](https://github.com/ahujasid/mcp-for-blender)**

适合通过视口反馈制作 3D 游戏资产和场景原型。该社区桥接原名 blender-mcp，可在 Blender 内执行任意 Python，应仅用于可信任务并保留工程副本。文档区分默认的最小使用遥测与需主动开启的创作内容采集；DISABLE_TELEMETRY=true 可关闭两者。开启内容采集前检查数据条款，另行验证拓扑、比例、UV、碰撞和导出结果。

标签: `Community` · `Blender` · `MCP` · `Python` · `3D assets`. 资料审阅日期: 2026-10-19. 延伸阅读: [遥测默认设置与控制](https://github.com/ahujasid/mcp-for-blender/blob/25e1fe008fc523b1a947c6f3d28510a362a0f06e/README.md#L808-L842) · [选择加入的内容与数据条款](https://github.com/ahujasid/mcp-for-blender/blob/25e1fe008fc523b1a947c6f3d28510a362a0f06e/TERMS_AND_CONDITIONS.md)

**[PlayCanvas Editor MCP Server](https://developer.playcanvas.com/user-manual/editor/mcp-server/)**

在支持的客户端中启动官方本地 MCP 服务，然后从 PlayCanvas Editor 标签页连接。可以读取和修改场景实体、资产与脚本，并在视口或已启动的游戏中核对结果。连接使用当前编辑器会话和项目权限。官方文档提供 Codex、Claude Code、Claude Desktop 和 Cursor 的配置方法。

标签: `Official` · `PlayCanvas` · `MCP` · `Editor automation` · `Runtime verification`. 资料审阅日期: 2026-12-10. 延伸阅读: [打开仓库](https://github.com/playcanvas/editor-mcp-server) · [已发布的 npm 包](https://www.npmjs.com/package/@playcanvas/editor-mcp-server)

**[Biome libGDX MCP](https://github.com/german-krasnikov/biome-libgdx-mcp)**

作者记录 libGDX 1.14.2 运行时插桩、本地 MCP/CLI、已注册对象读回、场景编辑及帧缓冲验证。精确 CI 通过 Python 测试、精简工具目录 token 预算检查和运行时／桌面测试工程构建，不属于实机联调。作者另于 2026 年 12 月 5 日报告在 macOS LWJGL3/JDK21 通过 26 个 Python 与 21 个 JVM 测试，135 个原始工具及 21 个三维世界工具经本地环回和完整 MCP stdio 验证；其他桌面系统、移动端和网页未经验证。未注册 SpriteBatch 绘制不可见，三维编辑为内存变化且无撤销，不是沙箱。MIT 软件与 Gradle Wrapper Apache-2.0 许可分别适用。未运行游戏、CLI、MCP、引擎或获取媒体。

标签: `libGDX` · `Live state inspection` · `MCP` · `Scene2D` · `3D editing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/german-krasnikov/biome-libgdx-mcp/tree/ad8d407579f1ac23d9f41b3f6c2f027cfe6649e2) · [Pinned author documentation](https://github.com/german-krasnikov/biome-libgdx-mcp/blob/ad8d407579f1ac23d9f41b3f6c2f027cfe6649e2/README.md) · [Original software license](https://github.com/german-krasnikov/biome-libgdx-mcp/blob/ad8d407579f1ac23d9f41b3f6c2f027cfe6649e2/LICENSE) · [Author live verification report](https://github.com/german-krasnikov/biome-libgdx-mcp/blob/ad8d407579f1ac23d9f41b3f6c2f027cfe6649e2/docs/verification.md) · [Exact author CI](https://github.com/german-krasnikov/biome-libgdx-mcp/actions/runs/52153127155)

**[XUUnity MCP](https://github.com/FoxsterDev/xuunity-mcp)**

MIT 源码审阅的独立工具。精确 Integration Tests 工作流通过 Windows/Linux 离线 Python、设置与清单检查，发布／发现／网站／部署工作流亦通过。作者 STATUS.md 报告 macOS Unity 6000.0.58f2 单主屏有限实测：点击 4/4、Prefab 23/23、刷新 29/29、异步交互 4/4；远程 Unity 包 CI 明确因运行器许可不足而豁免。其他 Unity 版本、系统、屏幕配置及已构建 Player 未获验证。2021.3 元数据最低版本不是测试矩阵；仅编辑器，非官方背书，作者说明官方条款授权未确认。不绕许可、不连接编辑器、不执行程序或获取媒体。

标签: `Unity` · `Editor QA` · `Compile evidence` · `MCP`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/FoxsterDev/xuunity-mcp/tree/c4d8256f07d2118a14cf05f0c6ac8256704e57db) · [Original MIT software license](https://github.com/FoxsterDev/xuunity-mcp/blob/c4d8256f07d2118a14cf05f0c6ac8256704e57db/LICENSE) · [Author verification scope and status](https://github.com/FoxsterDev/xuunity-mcp/blob/c4d8256f07d2118a14cf05f0c6ac8256704e57db/docs/reference/STATUS.md) · [Exact author CI](https://github.com/FoxsterDev/xuunity-mcp/actions/runs/52754286290)

**[Godot Agent Kit](https://github.com/Godot4-Addons/godot-agent-kit)**

作者源码描述分离的编辑器与运行时组件、测试前分析、语义观察和输入序列断言、无界面验证以及针对 Godot 版本的文档。作者声明支持 Godot 4.5+，开发测试使用 4.7.2；未确认更广泛兼容性或精确 push CI。状态修改和调试接口不属于本次静态架构审阅范围。未使用或再现其音频与音乐生成能力。原始 MIT 软件具名 GrandpaEJ；Godot、第三方资产与依赖条款独立。未安装、连接编辑器或网络、运行游戏/运行时及获取音频。

标签: `Godot` · `Editor integration` · `QA` · `Semantic assertions`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/Godot4-Addons/godot-agent-kit/tree/41b73921cdfc70e1667dd025034dddb722346a00) · [MIT original software license](https://github.com/Godot4-Addons/godot-agent-kit/blob/41b73921cdfc70e1667dd025034dddb722346a00/LICENSE) · [Pinned author documentation](https://github.com/Godot4-Addons/godot-agent-kit/blob/41b73921cdfc70e1667dd025034dddb722346a00/README.md)

**[SceneGuard MCP](https://github.com/ONIONS-X/sceneguard-mcp)**

Godot core 检测兄弟节点重叠、文本裁剪、点击遮挡、信号与节点路径；有界遍历及ignore metadata，零finding非完整UI正确。作者CI52764685888五任务全绿，Node路由/打包和4.3/4.4/4.5/4.8无头核心；运行日志4.5+测试，旧版本unsupported是有意限制非完整覆盖。合成PASS遮挡反例非真实用户试玩。loopback和浏览器Origin拒绝非本地认证/隔离，运行日志或有项目信息。MIT源码，未访问服务/日志或运行游戏。

标签: `Godot` · `UI QA` · `Agent inspection`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/ONIONS-X/sceneguard-mcp/tree/dddb45eef95e1a78276a2ae6ae1e25061361ca6c) · [Pinned code license](https://github.com/ONIONS-X/sceneguard-mcp/blob/dddb45eef95e1a78276a2ae6ae1e25061361ca6c/LICENSE) · [Pinned author documentation](https://github.com/ONIONS-X/sceneguard-mcp/blob/dddb45eef95e1a78276a2ae6ae1e25061361ca6c/README.md) · [Pinned addons/sceneguard/sceneguard_core.gd](https://github.com/ONIONS-X/sceneguard-mcp/blob/dddb45eef95e1a78276a2ae6ae1e25061361ca6c/addons/sceneguard/sceneguard_core.gd) · [Pinned src/bridge.ts](https://github.com/ONIONS-X/sceneguard-mcp/blob/dddb45eef95e1a78276a2ae6ae1e25061361ca6c/src/bridge.ts) · [Pinned tests/godot/sceneguard_core_test.gd](https://github.com/ONIONS-X/sceneguard-mcp/blob/dddb45eef95e1a78276a2ae6ae1e25061361ca6c/tests/godot/sceneguard_core_test.gd) · [Pinned .github/workflows/ci.yml](https://github.com/ONIONS-X/sceneguard-mcp/blob/dddb45eef95e1a78276a2ae6ae1e25061361ca6c/.github/workflows/ci.yml) · [Exact author workflow result (not independently run)](https://github.com/ONIONS-X/sceneguard-mcp/actions/runs/52764685888)

</details>

### 工具

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Unity MCP · Deathwing](https://github.com/Deathwing/unity-mcp) · 2026 | Unity 编辑器和开发版 Player 验证桥接，支持源码差异、语义 QA 及测试工作流。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Unity MCP · Deathwing](https://github.com/Deathwing/unity-mcp)**

固定服务器包 1.6.3，Node≥20；作者明确区分 CoplayDev/unity-mcp，未共享代码。Node/C# 本地桥接含受约束编辑、视觉检查点、运行状态、回归及检查工具；作者安全模型指出具备完整编辑器进程权限，并非沙箱。固定作者 CI 49626202289 五个 Node 平台/版本矩阵及 Claude 插件检查成功；EditMode 工作流 49626202084 的宿主、NUnit 结果及配置检查成功，但真正 Unity C# 编译与 EditMode job 跳过。文档 49626202214 构建部署不是引擎验证。MIT 源码，Unity 及第三方权利独立。未连接、读取令牌、Player、真实项目、日志或截图，未执行代码、安装或写入。

标签: `Unity` · `MCP` · `Game QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Deathwing/unity-mcp/tree/ad05f15e3aae5034928b4d02267c5783b50632c2) · [Pinned code license](https://github.com/Deathwing/unity-mcp/blob/ad05f15e3aae5034928b4d02267c5783b50632c2/LICENSE) · [Pinned author documentation](https://github.com/Deathwing/unity-mcp/blob/ad05f15e3aae5034928b4d02267c5783b50632c2/README.md) · [Pinned SECURITY.md](https://github.com/Deathwing/unity-mcp/blob/ad05f15e3aae5034928b4d02267c5783b50632c2/SECURITY.md) · [Pinned package.json](https://github.com/Deathwing/unity-mcp/blob/ad05f15e3aae5034928b4d02267c5783b50632c2/package.json) · [Exact author CI (not independently run)](https://github.com/Deathwing/unity-mcp/actions/runs/49626202084) · [Exact author CI (not independently run)](https://github.com/Deathwing/unity-mcp/actions/runs/49626202289) · [Exact author CI (not independently run)](https://github.com/Deathwing/unity-mcp/actions/runs/49626202214)

</details>

<a id="engines"></a>

## 引擎与渲染

### 框架

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) | Three.js 的 React 渲染器，以组件和声明式方式组织 3D 场景。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Babylon.js](https://www.babylonjs.com/) | 用摄像机、灯光和基于物理的材质，在浏览器中渲染可交互的 3D 场景。 | 工具与平台 | 代码开发 / 美术资产 / 场景 |
| [PixiJS 2D](https://pixijs.com/2d) | 使用 GPU 渲染精灵、文字和矢量图形，在网页上绘制可交互的 2D 场景。 | 工具与平台 | 代码开发 / 美术资产 / 场景 |
| [raylib](https://www.raylib.com/) | 用 C 编写 2D 或 3D 游戏循环，通过一个轻量库处理图形、输入与音频。 | 工具与平台 | 代码开发 / 场景 |
| [LÖVE](https://love2d.org/) | 用 Lua 的加载、更新和绘制回调制作 2D 游戏。 | 工具与平台 | 代码开发 / 场景 |
| [Renew Engine](https://github.com/renew-engine/renew) · 2026 | 具备定点仿真、无界面命令行与 MCP 的 Rust 游戏引擎。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [RPG Reactor](https://github.com/Psychronic-Games/RPGReactor) · 2026 | 面向熟悉 MV/MZ 式地图、事件与数据库的开源 RPG 编辑器和运行时，支持 2D 与 3D 渲染。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |
| [Shuyi Engine](https://github.com/ibasho-corp/shuyi-engine) · 2026 | 面向智能体的 Rust 引擎，用于确定性网格二维像素游戏。 | 工具与平台 | 代码开发 / 测试验证 |
| [BrioJS Core](https://github.com/brio-js/core) · 2026 | 网页二维与三维游戏引擎，支持种子模拟、显式步进及可序列化检查点。 | 工具与平台 | 代码开发 / 测试验证 |
| [Maul2D](https://github.com/Rawframe-Project/maul2d) · 2026 | 面向确定性快照、回滚及回放的 C17 游戏物理库。 | 工具与平台 | 代码开发 / 测试验证 |
| [Ludra](https://github.com/ersingvn/ludra) · 2026 | 面向智能体的二维与三维游戏引擎，支持确定性模拟、玩法断言、搜索和视觉审阅。 | 工具与平台 | 代码开发 / 测试验证 |
| [Hexcore](https://github.com/sean3z/hexcore) · 2026 | 具有 YAML 战役架构和独立校验命令行工具的 Godot 4.5 队伍 RPG 规则框架。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Whetstone](https://github.com/galaxygaming9999-hub/whetstone) · 2026 | 面向浏览器的 WebGPU 三维游戏引擎与编辑器，带命令行场景检查和智能体工具。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |
| [Simwren](https://github.com/danjdewhurst/simwren) · 2026 | TypeScript 浏览器游戏引擎，支持共享规则、机器人对局、回放与带种子平衡检查。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |
| [Susuki](https://github.com/Baylel-Games/susuki) · 2026 | 面向智能体的 Rust/wgpu 游戏引擎，支持像素精灵堆叠、文本场景与桌面和网页的脚本化游戏证据。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |
| [Fitzel](https://github.com/mpue/fitzel) · 2026 | C++20 游戏引擎与编辑器，包含程序化几何、场景动画，作者文档另述 Lua/C# 脚本和本地 AI 辅助。 | 工具与平台 | 代码开发 / 场景 / 美术资产 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction)**

适合结合网页 HUD、应用状态和 3D 场景，并使用 pmndrs 生态进行加载、交互和调试。它不提供全部游戏系统；应匹配 React、Fiber、Three.js 版本，并明确逐帧模拟的职责边界。

标签: `Three.js` · `React` · `R3F` · `pmndrs` · `Declarative scenes`. 资料审阅日期: 2026-10-18. 延伸阅读: [源码](https://github.com/pmndrs/react-three-fiber)

**[Babylon.js](https://www.babylonjs.com/)**

这一 JavaScript 和 TypeScript 渲染引擎支持 WebGL 与 WebGPU。可以载入 glTF 资产、添加动画，并在浏览器中检查场景。Playground 可直接运行和修改示例，节点材质编辑器可用于可视化编排着色器。

标签: `Rendering engine` · `TypeScript` · `WebGL` · `WebGPU` · `glTF`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/BabylonJS/Babylon.js) · [Playground](https://playground.babylonjs.com/)

**[PixiJS 2D](https://pixijs.com/2d)**

PixiJS v8 用场景图组织显示对象。载入纹理后可通过帧循环驱动精灵动画，处理指针事件，并用 WebGL 或 WebGPU 应用滤镜。本条收录其 2D 渲染库。

标签: `Rendering library` · `Sprites` · `WebGL` · `WebGPU`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/pixijs/pixijs)

**[raylib](https://www.raylib.com/)**

从代码创建窗口、读取输入并逐帧绘制。库中包含纹理、形状、摄像机、3D 模型、着色器和音频模块。官方示例按模块提供完整的可运行程序。

标签: `Graphics library` · `C` · `Game loop` · `Native`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/raysan5/raylib) · [Runnable examples](https://www.raylib.com/examples.html)

**[LÖVE](https://love2d.org/)**

从 main.lua 开始，在相应回调中加载素材、更新玩法并逐帧绘制。框架提供 2D 图形、音频、输入和物理模块，支持 Windows、macOS、Linux、Android 与 iOS。

标签: `Game framework` · `Lua` · `Game loop`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/love2d/love)

**[Renew Engine](https://github.com/renew-engine/renew)**

Apache-2.0 v0.3.0 源码提供固定步长 Q47.16 仿真、Vulkan 渲染与 JSON CLI。作者固定版本 CI 三十项通过，包括五种确定性目标；移动端建议性检查并不认证所有设备。README 说明尚早期、crate 版本 0.1.1、API 不稳定。同构建状态一致性不等于视觉确定性或商用就绪。未运行引擎、样例、图形或音频。

标签: `Rust` · `Determinism` · `MCP` · `Headless`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source](https://github.com/renew-engine/renew/tree/8ff30db2ba53b6c479956b9440823428da54480e) · [Apache-2.0 code license](https://github.com/renew-engine/renew/blob/8ff30db2ba53b6c479956b9440823428da54480e/LICENSE) · [Author CI](https://github.com/renew-engine/renew/actions/runs/51112661173)

**[RPG Reactor](https://github.com/Psychronic-Games/RPGReactor)**

MIT v0.99.8.7 原始代码包含 NW.js 编辑器、PixiJS 8 与 Three.js 渲染器、互补 MV/MZ 插件层及旧版工程导入。固定版本状态文件明确单独场景不能证明整游戏兼容性，弱 GPU 及回退路径仍需验证。作者发布 CI 九项 Node 与检查任务通过；第三方工程、资产及插件条款另行适用。作者 itch 提供免费自愿支持。未下载或运行二进制、示例工程、模型或运行时。

标签: `RPG` · `Editor` · `Compatibility` · `Three.js`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source release](https://github.com/Psychronic-Games/RPGReactor/tree/eae1596446908d415232c25a427df7daec86479a) · [MIT original code license](https://github.com/Psychronic-Games/RPGReactor/blob/eae1596446908d415232c25a427df7daec86479a/LICENSE) · [Pinned compatibility status](https://github.com/Psychronic-Games/RPGReactor/blob/eae1596446908d415232c25a427df7daec86479a/docs/STATUS.md) · [第三方声明](https://github.com/Psychronic-Games/RPGReactor/blob/eae1596446908d415232c25a427df7daec86479a/THIRD_PARTY_NOTICES.md) · [Author CI](https://github.com/Psychronic-Games/RPGReactor/actions/runs/52207241403) · [Author distribution](https://psychronic.itch.io/rpg-reactor)

**[Shuyi Engine](https://github.com/ibasho-corp/shuyi-engine)**

作者工作区 v0.1.1 支持图块网格回合制或实时像素游戏、种子输入、CLI/MCP 及无界面测试。精确作者 CI 通过跨平台、WASM、渲染、确定性及 MCP 任务；Indexes 跳过。自由移动、摄像机及非像素平滑二维效果属于计划，而非当前功能。原始引擎采用 MIT OR Apache-2.0；OFL 字体、第三方资产及依赖另有条款。未获取或运行游戏、资产及运行时。

标签: `Rust` · `Deterministic tests` · `Grid games` · `MCP`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/ibasho-corp/shuyi-engine/tree/8868937ee9fdc17d7c5d09060cd7425642e3056d) · [MIT original code license](https://github.com/ibasho-corp/shuyi-engine/blob/8868937ee9fdc17d7c5d09060cd7425642e3056d/LICENSE-MIT) · [Apache-2.0 alternative code license](https://github.com/ibasho-corp/shuyi-engine/blob/8868937ee9fdc17d7c5d09060cd7425642e3056d/LICENSE-APACHE) · [Third-party assets and notices](https://github.com/ibasho-corp/shuyi-engine/blob/8868937ee9fdc17d7c5d09060cd7425642e3056d/THIRD_PARTY_ASSETS.md) · [Exact author CI](https://github.com/ibasho-corp/shuyi-engine/actions/runs/52392360234)

**[BrioJS Core](https://github.com/brio-js/core)**

作者 v0.4.1 提供 WebGL2 与 Canvas2D 渲染、glTF 路径、手动步进与快照。精确作者 CI 九项通过，包括 Chromium 浏览器端到端检查、Node 22/24 及五个下游项目。纯 Node 无界面执行、WebGPU 与 LOD 尚在规划；伴随 MCP beta 仅含 brio_project_info，而非完整创作能力。原始代码采用 MIT，并保留改编 Three.js/Godot 的署名；零运行时依赖不代表上游版权已消除。未运行引擎、软件包或游戏。

标签: `WebGL2` · `Replay` · `Checkpoints` · `Game engine`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/brio-js/core/tree/599aff717a86aeef7796693ab61f15fe45708d39) · [MIT original code license](https://github.com/brio-js/core/blob/599aff717a86aeef7796693ab61f15fe45708d39/LICENSE.txt) · [Proposed MCP authoring architecture](https://github.com/brio-js/core/blob/599aff717a86aeef7796693ab61f15fe45708d39/docs/architecture/MCP_GAME_AUTHORING.md) · [Companion MCP beta (one tool)](https://github.com/brio-js/mcp/tree/413c18549614bad97634cb99126b7b5c244c4cbf) · [Exact author CI](https://github.com/brio-js/core/actions/runs/52278062230)

**[Maul2D](https://github.com/Rawframe-Project/maul2d)**

作者版本文件为 1.15.0。它是非 AI 游戏物理基础设施，接口与快照／回放契约对确定性游戏验证有价值。文档性能比较使用较早的 Maul2D 1.13.0，在单台 Ryzen／WSL2 机器取 24 次最优值，并非 CI 计时门槛。对 Box2D 3.2.0，其八行配置中七行较慢；相较旧版 Box2D 的数字不代表普遍提速。精确作者 push CI、发行、Pages、CodeQL 与 Scorecard 工作流摘要成功。原始库 MIT，改写或改编的 Box2D、LiquidFun、Chipmunk2D 代码保留独立署名，测试台依赖也独立。未运行引擎、基准、软件包、物理模拟或游戏。

标签: `Game physics` · `Rollback` · `Determinism` · `Replay`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/Rawframe-Project/maul2d/tree/f1fd553bf657e9e096e74c93eae59fb748b2db72) · [Pinned original software license](https://github.com/Rawframe-Project/maul2d/blob/f1fd553bf657e9e096e74c93eae59fb748b2db72/LICENSE) · [Pinned author documentation](https://github.com/Rawframe-Project/maul2d/blob/f1fd553bf657e9e096e74c93eae59fb748b2db72/README.md) · [Version manifest](https://github.com/Rawframe-Project/maul2d/blob/f1fd553bf657e9e096e74c93eae59fb748b2db72/.release-please-manifest.json) · [Author performance methodology and results](https://github.com/Rawframe-Project/maul2d/blob/f1fd553bf657e9e096e74c93eae59fb748b2db72/docs/internals/performance.md) · [Exact author ci workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501891372) · [Exact author release workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501890699) · [Exact author scorecard workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501890763) · [Exact author pages workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501890764) · [Exact author codeql workflow summary](https://github.com/Rawframe-Project/maul2d/actions/runs/52501890758)

**[Ludra](https://github.com/ersingvn/ludra)**

作者 v1.0 文档描述场景 JSON、固定步长模拟、普通输入回放、断言、关卡求解与模糊测试，以及浏览器审阅的实际渲染静态帧。脚本通过路径不证明普遍可玩性，启发式质量标记也不认证美术品质。开发阶段录制可能含玩家会话，本次未访问。精确作者 push CI 与 Release 工作流摘要成功；未取得任务级证据，不单独确认测试或平台覆盖。MIT 原始软件署名 Ludra contributors，依赖、游戏资产及录制内容另有条款。未获取或运行软件包、模型、音频、用户录像、引擎或游戏。

标签: `Game engine` · `Deterministic simulation` · `Playtesting` · `Level verification`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/ersingvn/ludra/tree/2787bb9ab458e0b82291f348563fce2b6a643604) · [MIT original software license](https://github.com/ersingvn/ludra/blob/2787bb9ab458e0b82291f348563fce2b6a643604/LICENSE) · [Pinned author documentation](https://github.com/ersingvn/ludra/blob/2787bb9ab458e0b82291f348563fce2b6a643604/README.md) · [Exact author CI workflow summary](https://github.com/ersingvn/ludra/actions/runs/50549583430) · [Exact author release workflow summary](https://github.com/ersingvn/ludra/actions/runs/50551032119)

**[Hexcore](https://github.com/sean3z/hexcore)**

固定版本的 Apache-2.0 C++26/Godot GDExtension 仓库明确说明它是框架，不是游戏或战役编辑器；将使用方的游戏场景和资产与规则、数据、架构校验和包加载分离。实际 hexcore-lint 入口支持战役或内容目录及存档文件，将架构、数据、资产根路径传入 lint_path，校验错误时返回非零退出码。作者说明 0.x API 尚不稳定，并记载了对绑定文档的 ctest 检查。这是固定源码观察，未独立运行、验证完整战役或声称 lint 能证明游戏可玩。较早的作者 itch 页面披露 AI 辅助代码，并单独署名 CC BY 4.0 的 SRD 5.1；框架许可不能自动覆盖所有战役或资产。未安装、下载游戏包、获取音频或登录。

标签: `Godot` · `RPG framework` · `YAML` · `Content schemas` · `Campaign validation`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/sean3z/hexcore/tree/003e3dbc59e3092594f77fc6003be65e60cf8c40) · [Pinned Apache-2.0 license](https://github.com/sean3z/hexcore/blob/003e3dbc59e3092594f77fc6003be65e60cf8c40/LICENSE) · [Pinned framework README](https://github.com/sean3z/hexcore/blob/003e3dbc59e3092594f77fc6003be65e60cf8c40/README.md) · [Pinned campaign authoring guide](https://github.com/sean3z/hexcore/blob/003e3dbc59e3092594f77fc6003be65e60cf8c40/docs/your-first-campaign.md) · [Pinned validation CLI source](https://github.com/sean3z/hexcore/blob/003e3dbc59e3092594f77fc6003be65e60cf8c40/tools/hexcore_lint.cpp) · [Pinned Godot API documentation](https://github.com/sean3z/hexcore/blob/003e3dbc59e3092594f77fc6003be65e60cf8c40/docs/api.md) · [Creator publication and AI disclosure](https://sean3z.itch.io/hexcore)

**[Whetstone](https://github.com/galaxygaming9999-hub/whetstone)**

固定 MIT README 和 CLI 源码描述场景编辑器、JavaScript 游戏规则、WebGPU 渲染、场景检查及脚本化静帧捕获。作者比较明确将测试限制在一台 Windows Intel Iris Xe 笔记本的 Chrome 和 Edge；未声称支持主机或手机导出、联网或可视化脚本。公开图库是最高设置静态渲染，并非普通游戏证据。未下载、安装、执行代码、使用媒体或独立验证性能。

标签: `WebGPU` · `Game engine` · `Scene editor` · `Agent tooling` · `Rendering`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/galaxygaming9999-hub/whetstone/tree/19413d3dcaf4e7ed1006f04568a5ece4e7a329a9) · [Pinned README.md](https://github.com/galaxygaming9999-hub/whetstone/blob/19413d3dcaf4e7ed1006f04568a5ece4e7a329a9/README.md) · [Pinned code license](https://github.com/galaxygaming9999-hub/whetstone/blob/19413d3dcaf4e7ed1006f04568a5ece4e7a329a9/LICENSE.txt) · [Pinned docs/THREEJS.md](https://github.com/galaxygaming9999-hub/whetstone/blob/19413d3dcaf4e7ed1006f04568a5ece4e7a329a9/docs/THREEJS.md) · [Pinned tools/whet.mjs](https://github.com/galaxygaming9999-hub/whetstone/blob/19413d3dcaf4e7ed1006f04568a5ece4e7a329a9/tools/whet.mjs)

**[Simwren](https://github.com/danjdewhurst/simwren)**

固定智能体及平衡指南展示交换席位的种子比较、规则版本和单独报告席位与策略优势。作者的先发优势对照演示混淆因素，而非验证真实玩家平衡。未安装 npm 包、运行服务器、样例游戏、机器人测试或部署。

标签: `Game engine` · `TypeScript` · `Replay` · `Seeded evaluation`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/danjdewhurst/simwren/tree/58af42af5c2871c5b7fc1a117852a37081ca9e34) · [Pinned README.md](https://github.com/danjdewhurst/simwren/blob/58af42af5c2871c5b7fc1a117852a37081ca9e34/README.md) · [Pinned code license](https://github.com/danjdewhurst/simwren/blob/58af42af5c2871c5b7fc1a117852a37081ca9e34/LICENSE) · [Pinned docs/agent-guide.md](https://github.com/danjdewhurst/simwren/blob/58af42af5c2871c5b7fc1a117852a37081ca9e34/docs/agent-guide.md) · [Pinned docs/balance.md](https://github.com/danjdewhurst/simwren/blob/58af42af5c2871c5b7fc1a117852a37081ca9e34/docs/balance.md)

**[Susuki](https://github.com/Baylel-Games/susuki)**

固定 MIT Cargo 包与引擎库提供精灵堆叠渲染、JSON 关卡、碰撞、输入、界面与版本化存档。应用源码区分离屏基准、对象级参考对照、脚本替代玩家和窗口交互输入。CLI 支持帧捕获及脚本化检查，但普通游玩及人工视觉审阅仍需分别确认。作者描述这是带四个示例游戏的原型，GPU 基准仅在单台机器上报告，部分输入及光照能力尚不完整，也有未测试的平台。未构建、运行示例、读取画面或视听材料，也未独立测量性能。

标签: `Rust` · `wgpu` · `Pixel art` · `Agent workflow` · `Scripted testing`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Baylel-Games/susuki/tree/59981b09aab9ca2a9e0964467252f6c745988caf) · [Pinned README.md](https://github.com/Baylel-Games/susuki/blob/59981b09aab9ca2a9e0964467252f6c745988caf/README.md) · [Pinned code license](https://github.com/Baylel-Games/susuki/blob/59981b09aab9ca2a9e0964467252f6c745988caf/LICENSE) · [Pinned Cargo.toml](https://github.com/Baylel-Games/susuki/blob/59981b09aab9ca2a9e0964467252f6c745988caf/Cargo.toml) · [Pinned src/lib.rs](https://github.com/Baylel-Games/susuki/blob/59981b09aab9ca2a9e0964467252f6c745988caf/src/lib.rs) · [Pinned src/app.rs](https://github.com/Baylel-Games/susuki/blob/59981b09aab9ca2a9e0964467252f6c745988caf/src/app.rs)

**[Fitzel](https://github.com/mpue/fitzel)**

固定程序化节点源码通过类型化图节点构建网格；动画图头文件定义实例独立参数、片段转换及模型动画淡入淡出，并明确该状态机不包含混合树、动画层及子图。README 描述 OpenGL/Vulkan、地形、编辑、脚本、AI 辅助与导出，未独立运行验证。已审阅根 Unlicense；第三方依赖、模型、素材及示例场景许可需分别核实。未构建、运行游戏、获取音视频素材、安装依赖或测量性能。

标签: `C++` · `Game engine` · `Procedural geometry` · `Animation state machine` · `Scene editor`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/mpue/fitzel/tree/fb086b746265679ccbc820e3c7efd86eaadc0d6f) · [Pinned documentation](https://github.com/mpue/fitzel/blob/fb086b746265679ccbc820e3c7efd86eaadc0d6f/README.md) · [Pinned procedural mesh nodes](https://github.com/mpue/fitzel/blob/fb086b746265679ccbc820e3c7efd86eaadc0d6f/sandbox/src/ProcNodes.cpp) · [Pinned animation graph contract](https://github.com/mpue/fitzel/blob/fb086b746265679ccbc820e3c7efd86eaadc0d6f/sandbox/src/AnimGraph.hpp) · [Pinned Unlicense license](https://github.com/mpue/fitzel/blob/fb086b746265679ccbc820e3c7efd86eaadc0d6f/LICENSE)

</details>

### 技能包

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Game Performance Optimization](https://github.com/skvdhshuk-blip/game-performance-optimization) · 2026 | 跨引擎性能诊断技能，强调阶段匹配的帧探针、测量约束和谨慎的瓶颈判断。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Game Performance Optimization](https://github.com/skvdhshuk-blip/game-performance-optimization)**

固定 MIT 技能区分热点排名、单独帧基线及配对比较。帧探针脚本要求阶段等价的有序对照并计算分位数，协议区分分段耗时与可能被 VSync 掩盖的整帧耗时，并警告不可将微基准直接外推。历史收益不能视为通用保证。未执行性能采样或测量。

标签: `Profiling` · `Frame time` · `Paired A/B` · `Game performance` · `Godot`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/skvdhshuk-blip/game-performance-optimization/tree/6a5544eb4c71a827b7e42d9ee9d8a4ba699aa977) · [Pinned README.md](https://github.com/skvdhshuk-blip/game-performance-optimization/blob/6a5544eb4c71a827b7e42d9ee9d8a4ba699aa977/README.md) · [Pinned code license](https://github.com/skvdhshuk-blip/game-performance-optimization/blob/6a5544eb4c71a827b7e42d9ee9d8a4ba699aa977/LICENSE) · [Pinned SKILL.md](https://github.com/skvdhshuk-blip/game-performance-optimization/blob/6a5544eb4c71a827b7e42d9ee9d8a4ba699aa977/SKILL.md) · [Pinned references/measurement-and-ab-protocol.md](https://github.com/skvdhshuk-blip/game-performance-optimization/blob/6a5544eb4c71a827b7e42d9ee9d8a4ba699aa977/references/measurement-and-ab-protocol.md) · [Pinned scripts/summarize_frame_probe.py](https://github.com/skvdhshuk-blip/game-performance-optimization/blob/6a5544eb4c71a827b7e42d9ee9d8a4ba699aa977/scripts/summarize_frame_probe.py)

</details>

### 文档

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Unreal Engine 5.9 · 官方文档](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-documentation) | 从 Epic 的 Unreal Engine 5.9 官方入口找到相应的指南和 API 参考。 | 指南与示例 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 |
| [Three.js · Examples](https://threejs.org/examples/) | Three.js 官方可运行图形示例，提供对应 HTML 与 JavaScript 源码。 | 指南与示例 | 代码开发 / 美术资产 / 场景 / 测试验证 |
| [Godot · GDScript 语言参考](https://docs.godotengine.org/en/4.7/tutorials/scripting/gdscript/gdscript_basics.html) | 查阅 Godot 场景脚本使用的语法。 | 指南与示例 | 代码开发 |
| [Godot · C# 编辑器与工程配置](https://docs.godotengine.org/en/4.7/tutorials/scripting/c_sharp/c_sharp_basics.html) | 配置 Godot 的 .NET 版本，了解 C# 脚本如何加入工程。 | 指南与示例 | 代码开发 |
| [Godot · 节点生命周期与处理顺序](https://docs.godotengine.org/en/4.7/classes/class_node.html) | 查清父节点和子节点何时进入场景树、就绪以及退出。 | 指南与示例 | 代码开发 |
| [Godot · 资源、场景与共享数据](https://docs.godotengine.org/en/4.7/tutorials/scripting/resources.html) | 区分内嵌在场景中的数据和可供多个场景共享的外部资源。 | 指南与示例 | 美术资产 / 代码开发 |
| [Roblox · 脚本类型和存放位置](https://create.roblox.com/docs/scripting/locations) | 查阅服务端、客户端和共享 Luau 脚本应该放在哪里。 | 指南与示例 | 代码开发 / 场景 |
| [GameMaker · 对象事件参考](https://manual.gamemaker.io/lts/en/The_Asset_Editors/Object_Properties/Object_Events.htm) | 查阅 GameMaker 何时触发 Create、Step、Draw、Clean Up 等对象事件。 | 指南与示例 | 代码开发 / 场景 |
| [Defold · 集合、游戏对象和组件参考](https://defold.com/manuals/building-blocks/) | 了解 Defold 如何把编辑器资源组织为运行场景中的对象。 | 指南与示例 | 代码开发 / 场景 |
| [GDevelop · 事件系统参考](https://wiki.gdevelop.io/gdevelop5/events/) | 查阅事件条件如何选择对象，以及动作怎样改变场景。 | 指南与示例 | 代码开发 / 场景 |
| [Cocos Creator · 组件生命周期](https://docs.cocos.com/creator/3.8/manual/en/scripting/life-cycle-callbacks.html) | 查阅 Cocos Creator 何时执行初始化、每帧更新和清理。 | 指南与示例 | 代码开发 / 场景 |
| [Cocos Creator 3.8.7 · 引擎功能示例工程](https://github.com/cocos/cocos-test-projects/tree/v3.8.7) | 打开官方可编辑工程，按场景逐项查看引擎功能。 | 指南与示例 | 代码开发 / 场景 |
| [Phaser 4 · Scene API 参考](https://docs.phaser.io/api-documentation/class/scene) | 查阅场景生命周期、场景系统和可并行运行的界面层。 | 指南与示例 | 代码开发 / 场景 |
| [Phaser 4 · Vite 示例工程](https://github.com/phaserjs/template-vite) | 下载 Phaser Studio 的可运行网页模板，包含场景、素材和构建脚本。 | 指南与示例 | 代码开发 / 场景 |
| [Bevy 0.19 · ECS 参考](https://docs.rs/bevy/0.19.0/bevy/ecs/index.html) | 在 Bevy 版本化 API 中查找实体、组件、系统、查询和资源。 | 指南与示例 | 代码开发 / 场景 |
| [MonoGame · 游戏循环参考](https://docs.monogame.net/articles/getting_to_know/whatis/game_loop/) | 了解固定与可变时间步，以及 MonoGame 何时调用 Update 和 Draw。 | 指南与示例 | 代码开发 / 场景 |
| [raylib · API 速查表](https://www.raylib.com/cheatsheet/cheatsheet.html) | 快速查找输入、渲染、纹理、模型与声音接口。 | 指南与示例 | 代码开发 / 场景 |
| [LÖVE · 工程配置参考](https://love2d.org/wiki/Config_Files) | 查阅 LÖVE 工程中的窗口、模块和应用标识配置。 | 指南与示例 | 代码开发 / 场景 |
| [Ren’Py · 脚本语言基础](https://www.renpy.org/doc/html/language_basics.html) | 查阅脚本语句、缩进、字符串和标识符的语法规则。 | 指南与示例 | 代码开发 / 场景 |
| [PuzzleScript · 规则与关卡文件结构](https://www.puzzlescript.net/Documentation/documentation.html) | 查阅 PuzzleScript 文件中的各部分，以及规则与胜利条件的定义方式。 | 指南与示例 | 代码开发 / 场景 |
| [Three.js · 安装与附加模块](https://threejs.org/manual/pages/installation.html) | 查阅 Three.js 的加载方式，以及如何匹配核心库与附加模块版本。 | 指南与示例 | 代码开发 / 场景 |
| [React Three Fiber · Canvas 参考](https://r3f.docs.pmnd.rs/api/canvas) | 查阅 Canvas 如何配置相机、渲染器、像素比和帧循环。 | 指南与示例 | 代码开发 / 场景 |
| [React Three Fiber · Next.js 起步工程](https://github.com/pmndrs/react-three-next) | 下载 pmndrs 的完整模板，查看如何把 3D 画布放进 Next.js 应用。 | 指南与示例 | 代码开发 / 场景 |
| [Babylon.js · Scene 类参考](https://doc.babylonjs.com/typedoc/classes/BABYLON.Scene) | 查阅场景中的相机、渲染列表、网格和资产管理 API。 | 指南与示例 | 代码开发 / 场景 |
| [PixiJS · 场景图参考](https://pixijs.com/8.x/guides/concepts/scene-graph) | 查阅 PixiJS 容器中的变换、透明度、嵌套和渲染顺序如何叠加。 | 指南与示例 | 代码开发 / 场景 |
| [PixiJS · Vite 与 TypeScript 起步工程](https://github.com/pixijs/create-pixi) | 获取带 PixiJS 入口、示例素材和构建配置的官方 Vite 模板。 | 指南与示例 | 代码开发 / 场景 |
| [PlayCanvas · 官方使用手册](https://developer.playcanvas.com/user-manual/) | 查阅 PlayCanvas Engine 和 Editor 的官方手册，了解场景、脚本、渲染与网页发布。 | 指南与示例 | 代码开发 / 场景 / 测试验证 / 发布 |
| [PlayCanvas · TypeScript 平台跳跃模板](https://developer.playcanvas.com/user-manual/getting-started/start-with-create-playcanvas/) | 生成可编辑的 Vite 与 TypeScript 平台跳跃模板，包含精灵、键盘输入和正交相机。 | 指南与示例 | 代码开发 / 场景 / 测试验证 |
| [Construct 3 · 官方手册](https://www.construct.net/en/make-games/manuals/construct-3) | 在 Scirra 的官方手册中查阅 Construct 3 的布局、事件表、行为和编辑器功能。 | 指南与示例 | 代码开发 / 场景 / 测试验证 / 发布 |
| [Unity · 编辑器手册与 C# 脚本参考](https://docs.unity.com/en-us/engine/6000.6/manual) | 在同一版本的 Unity 文档中，查找编辑器的操作流程及其对应的脚本 API。 | 指南与示例 | 需求规划 / 代码开发 / 场景 |
| [Unity · 事件函数的执行顺序](https://docs.unity.com/en-us/engine/6000.6/manual/scripting/managing-update-order/execution-order) | 沿着生命周期图，查看脚本初始化、物理运算、玩法更新和镜头更新的先后顺序。 | 指南与示例 | 代码开发 / 测试验证 |
| [Unity · 预制件变体](https://docs.unity.com/en-us/engine/6000.6/manual/working-with-gameobjects/prefabs/prefab-variants) | 用同一个基础预制件维护一组敌人或道具，再为变体覆盖组件或属性。 | 指南与示例 | 代码开发 / 场景 |
| [Unity · 3D 碰撞层矩阵](https://docs.unity.com/en-us/engine/6000.6/manual/physics-section/physics-overview/collision-section/collision-detection/layer-based-collision) | 先决定哪些种类的 3D 对象可以发生碰撞，再编写玩法所需的回调。 | 指南与示例 | 代码开发 / 测试验证 |
| [Unity · 阅读 CPU Profiler 帧数据](https://docs.unity.com/en-us/engine/6000.6/manual/analysis/profiler/visualizing-data/cpu/cpu) | 从一个慢帧出发，找到耗时所在的线程和调用。 | 指南与示例 | 代码开发 / 测试验证 |
| [Unity · AR Foundation 增强现实示例工程](https://github.com/Unity-Technologies/arfoundation-samples/tree/6.3) | 构建增强现实示例应用，在支持的设备上分别检验平面检测和图像跟踪。 | 指南与示例 | 场景 / 代码开发 / 测试验证 |
| [Unreal Engine · 游戏框架的类与职责](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine) | 查清角色由谁控制、比赛规则由谁执行，以及玩家状态存在哪里。 | 指南与示例 | 需求规划 / 代码开发 |
| [Unreal Engine · Actor 的生命周期](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle) | 跟踪 Actor 从载入或生成，到初始化、运行和清理的全过程。 | 指南与示例 | 代码开发 / 测试验证 |
| [Unreal Engine · 增强输入与映射上下文](https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine) | 让同一按键在玩家切换移动状态时触发不同动作。 | 指南与示例 | 代码开发 |
| [Unreal Engine · 玩法技能系统](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-the-unreal-engine-gameplay-ability-system) | 区分哪些技能系统对象保存属性、改变数值，以及决定技能能否发动。 | 指南与示例 | 需求规划 / 代码开发 |
| [City Sample · 打开流送城市工程](https://dev.epicgames.com/documentation/en-us/unreal-engine/city-sample-project-unreal-engine-demonstration) | 在 Epic 城市演示的两张地图中研究世界流送、交通和人群系统如何协同运行。 | 指南与示例 | 场景 / 代码开发 / 测试验证 |
| [Unity · 在游戏内重设按键](https://github.com/Unity-Technologies/InputSystem/tree/develop/Assets/Samples/RebindingUI) | 制作控制设置界面，让玩家在游戏运行时更换键盘或手柄绑定。 | 指南与示例 | 代码开发 / 测试验证 |
| [Bevy · 切换游戏菜单状态](https://bevy.org/examples/games/game-menu/) | 把启动画面、设置页和游戏画面划分为不同状态，用 Bevy 资源在切换时保留设置。 | 指南与示例 | 代码开发 |
| [Defold · 用集合代理切换关卡](https://defold.com/examples/collection/proxy/) | 用集合代理从菜单进入三个关卡之一，卸载当前关卡并返回菜单。 | 指南与示例 | 代码开发 / 场景 |
| [Cocos Creator · 编排与重复节点移动](https://docs.cocos.com/creator/3.8/manual/en/tween/tween-example) | 让场景节点移动后折返，再把两个动作合成一组，按指定次数重复整段运动。 | 指南与示例 | 代码开发 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Unreal Engine 5.9 · 官方文档](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-documentation)**

版本化入口可通往引擎安装、编程、美术、渲染和各平台文档；另附 Epic 开发者社区入口，便于查阅创作者教程与讨论。

标签: `Unreal Engine 5.9` · `Documentation` · `API reference`. 资料审阅日期: 2026-12-03. 延伸阅读: [Epic 开发者社区](https://dev.epicgames.com/community/unreal-engine)

**[Three.js · Examples](https://threejs.org/examples/)**

为加载器、灯光、材质、动画和渲染技术提供最小参考，可改造成游戏场景。网站与 dev 分支持续变化，应让源码、addons 和运行时处于同一版本，避免混用示例。

标签: `Three.js` · `Official examples` · `Materials` · `Loaders` · `Runnable source`. 资料审阅日期: 2026-10-18. 延伸阅读: [示例源码](https://github.com/mrdoob/three.js/tree/dev/examples)

**[Godot · GDScript 语言参考](https://docs.godotengine.org/en/4.7/tutorials/scripting/gdscript/gdscript_basics.html)**

Godot 4.7 参考手册涵盖声明、类型化集合、函数、信号和注解。可从文中的完整脚本入手，对照节点脚本里的成员变量、@onready 引用和方法分别如何工作。

标签: `GDScript` · `Language reference` · `Static typing`. 资料审阅日期: 2026-12-03. 延伸阅读: [GDScript 静态类型](https://docs.godotengine.org/en/4.7/tutorials/scripting/gdscript/static_typing.html)

**[Godot · C# 编辑器与工程配置](https://docs.godotengine.org/en/4.7/tutorials/scripting/c_sharp/c_sharp_basics.html)**

4.7 手册列出 .NET 版编辑器和开发工具要求，介绍外部编辑器配置，以及首次绑定 C# 脚本时 Godot 生成的工程文件。将示例与 GDScript 对照时，可查阅构建流程和命名差异。

标签: `C#` · `.NET` · `Editor setup`. 资料审阅日期: 2026-12-03. 延伸阅读: [C# 与 GDScript 的 API 差异](https://docs.godotengine.org/en/4.7/tutorials/scripting/c_sharp/c_sharp_differences.html)

**[Godot · 节点生命周期与处理顺序](https://docs.godotengine.org/en/4.7/classes/class_node.html)**

Godot 4.7 的 Node 参考按父子关系说明 _enter_tree()、_ready() 与 _exit_tree() 的调用顺序，也区分逐帧和固定物理步长的回调。可用来判断何时读取子节点，以及把移动逻辑放在哪里。

标签: `Nodes` · `Scene tree` · `Lifecycle` · `Physics processing`. 资料审阅日期: 2026-12-03. 延伸阅读: [使用场景树](https://docs.godotengine.org/en/4.7/tutorials/scripting/scene_tree.html)

**[Godot · 资源、场景与共享数据](https://docs.godotengine.org/en/4.7/tutorials/scripting/resources.html)**

Godot 4.7 手册对照节点与资源、内嵌数据与外部文件，也区分加载资源和实例化 PackedScene。自定义 Resource 示例展示了如何在检查器中公开可编辑的数据字段。

标签: `Resources` · `PackedScene` · `Inspector` · `Data assets`. 资料审阅日期: 2026-12-03. 延伸阅读: [Resource 类参考](https://docs.godotengine.org/en/4.7/classes/class_resource.html)

**[Roblox · 脚本类型和存放位置](https://create.roblox.com/docs/scripting/locations)**

Creator Hub 对照 Script、LocalScript 和 ModuleScript，并解释存放位置和 RunContext 如何决定执行端。可据此安排 Studio 中的入口脚本和共享模块。

标签: `Roblox Studio` · `Luau` · `Script structure`. 资料审阅日期: 2026-12-03.

**[GameMaker · 对象事件参考](https://manual.gamemaker.io/lts/en/The_Asset_Editors/Object_Properties/Object_Events.htm)**

LTS 手册按触发条件整理对象事件，并说明其执行行为。可用来确定初始化、移动、绘制和资源回收分别应放在哪个事件。

标签: `GameMaker` · `GML` · `Object events`. 资料审阅日期: 2026-12-03.

**[Defold · 集合、游戏对象和组件参考](https://defold.com/manuals/building-blocks/)**

手册介绍集合、游戏对象和组件的职责。结合说明区分资源模板和场景实例，并判断何时应把对象组织成一组集合。

标签: `Defold` · `Collections` · `Project structure`. 资料审阅日期: 2026-12-03.

**[GDevelop · 事件系统参考](https://wiki.gdevelop.io/gdevelop5/events/)**

官方事件文档定义条件、动作、事件类型和子事件。需要让动作只作用于前置条件选中的实例时，可以用它核对逻辑。

标签: `GDevelop` · `Events` · `Object selection`. 资料审阅日期: 2026-12-03.

**[Cocos Creator · 组件生命周期](https://docs.cocos.com/creator/3.8/manual/en/scripting/life-cycle-callbacks.html)**

Creator 3.8 手册说明 onLoad、start、update 和 onDestroy 等回调的顺序和作用。调整场景初始化或监听器解绑的位置时，可先核对生命周期图。

标签: `Cocos Creator 3.8` · `TypeScript` · `Lifecycle`. 资料审阅日期: 2026-12-03.

**[Cocos Creator 3.8.7 · 引擎功能示例工程](https://github.com/cocos/cocos-test-projects/tree/v3.8.7)**

v3.8.7 分支包含 Creator 工程配置、脚本和资产。下载或克隆该分支并用相应版本的 Cocos Creator 打开，按场景分别检查引擎能力。

标签: `Cocos Creator 3.8.7` · `Scenes` · `Editor project`. 资料审阅日期: 2026-12-03.

**[Phaser 4 · Scene API 参考](https://docs.phaser.io/api-documentation/class/scene)**

Phaser 4 API 说明场景回调及加载、渲染和输入子系统。可以据此把加载、玩法与界面拆给不同场景，并确定状态归属。

标签: `Phaser 4` · `Scene API` · `JavaScript`. 资料审阅日期: 2026-12-03.

**[Phaser 4 · Vite 示例工程](https://github.com/phaserjs/template-vite)**

从 Phaser 4 官方模板仓库下载工程或使用模板。可在依赖清单核对 Phaser 和 Vite 版本，再按 README 使用开发与生产构建任务。示例场景和本地素材均可替换。

标签: `Phaser 4` · `Vite` · `JavaScript` · `Browser games`. 资料审阅日期: 2026-12-03. 延伸阅读: [官方工程模板](https://phaser.io/oss/docs/phaser/getting-started/project-templates)

**[Bevy 0.19 · ECS 参考](https://docs.rs/bevy/0.19.0/bevy/ecs/index.html)**

0.19 版 Rust 文档说明 ECS 类型，以及系统如何通过查询访问组件数据和共享资源。阅读示例前，先确认文档版本与 Cargo 依赖一致。

标签: `Bevy 0.19` · `Rust` · `ECS` · `Queries`. 资料审阅日期: 2026-12-03.

**[MonoGame · 游戏循环参考](https://docs.monogame.net/articles/getting_to_know/whatis/game_loop/)**

官方手册说明默认固定时间步、循环落后时的行为，以及切换到可变步进后应该如何在逻辑中使用经过时间。

标签: `MonoGame` · `C#` · `Game loop`. 资料审阅日期: 2026-12-03.

**[raylib · API 速查表](https://www.raylib.com/cheatsheet/cheatsheet.html)**

维护方提供按模块分组的接口速查表。结合 raylib 示例核对哪些句柄需要加载和释放，以及哪些调用应放在帧循环中。

标签: `raylib` · `C` · `API reference`. 资料审阅日期: 2026-12-03.

**[LÖVE · 工程配置参考](https://love2d.org/wiki/Config_Files)**

官方 Wiki 说明 conf.lua 以及 LÖVE 启动前会读取的配置。可在一处设置窗口尺寸、存档标识和所用模块。

标签: `LÖVE` · `Lua` · `Configuration`. 资料审阅日期: 2026-12-03. 延伸阅读: [LÖVE 启动配置源码](https://github.com/love2d/love/blob/main/src/modules/love/boot.lua)

**[Ren’Py · 脚本语言基础](https://www.renpy.org/doc/html/language_basics.html)**

Ren’Py 手册说明脚本的写法与读取规则。编辑对话和分支时，可用它核对语句块、缩进与注释。

标签: `Ren’Py` · `Visual novels` · `Script reference`. 资料审阅日期: 2026-12-03.

**[PuzzleScript · 规则与关卡文件结构](https://www.puzzlescript.net/Documentation/documentation.html)**

作者文档链接到对象、碰撞层、规则、胜利条件和关卡参考。可以对照编辑器了解一个完整的纯文本工程如何组成。

标签: `PuzzleScript` · `Rules` · `Level design`. 资料审阅日期: 2026-12-03.

**[Three.js · 安装与附加模块](https://threejs.org/manual/pages/installation.html)**

官方手册对照 npm 工程与 CDN 导入映射两种方式，说明 OrbitControls、GLTFLoader 等模块的来源和本地服务的要求。

标签: `Three.js` · `JavaScript` · `Modules` · `Web rendering`. 资料审阅日期: 2026-12-03.

**[React Three Fiber · Canvas 参考](https://r3f.docs.pmnd.rs/api/canvas)**

pmndrs 的参考文档列出 Canvas 属性与默认对象。将场景嵌入 React 应用时，可用来核对渲染器与交互事件相关配置。

标签: `React Three Fiber` · `Canvas` · `Web rendering`. 资料审阅日期: 2026-12-03.

**[React Three Fiber · Next.js 起步工程](https://github.com/pmndrs/react-three-next)**

仓库包含路由、场景组件、配置和依赖清单。下载或克隆后检查其中指定的框架版本，再按 README 打开随附的场景。

标签: `React Three Fiber` · `Next.js` · `Starter project`. 资料审阅日期: 2026-12-03.

**[Babylon.js · Scene 类参考](https://doc.babylonjs.com/typedoc/classes/BABYLON.Scene)**

官方 TypeDoc 列出 Scene 的公开方法和属性。连接场景与渲染循环，或查找归场景管理的对象时，可以与教程对照使用。

标签: `Babylon.js` · `Scene API` · `TypeScript`. 资料审阅日期: 2026-12-03.

**[PixiJS · 场景图参考](https://pixijs.com/8.x/guides/concepts/scene-graph)**

PixiJS 8 指南说明父子对象的关系。可以据此分析子对象为什么跟随父节点，并决定游戏上方的 HUD 应该放到哪一层。

标签: `PixiJS 8` · `Scene graph` · `2D rendering`. 资料审阅日期: 2026-12-03.

**[PixiJS · Vite 与 TypeScript 起步工程](https://github.com/pixijs/create-pixi)**

官方 create-pixi 将 Vite 与 TypeScript 样例生成到本地，包含构建脚本、入口和示例素材。选择 bundler-vite 模板，并在当前 README 中核对 Node.js 版本要求。

标签: `PixiJS` · `Vite` · `TypeScript` · `Starter project`. 资料审阅日期: 2026-12-03. 延伸阅读: [PixiJS 快速入门](https://pixijs.com/8.x/guides/getting-started/quick-start)

**[PlayCanvas · 官方使用手册](https://developer.playcanvas.com/user-manual/)**

先从实体和组件章节了解场景结构，再按项目需要查阅脚本、物理、界面和发布。引擎 API 参考可用于核对类与方法。AI 开发章节说明了如何提供项目上下文，并在浏览器中验证修改。

标签: `PlayCanvas` · `Official documentation` · `Scenes and components` · `Web export`. 资料审阅日期: 2026-12-10. 延伸阅读: [PlayCanvas API 参考](https://api.playcanvas.com/) · [官方 AI 开发指南](https://developer.playcanvas.com/user-manual/engine/developing-with-ai/)

**[PlayCanvas · TypeScript 平台跳跃模板](https://developer.playcanvas.com/user-manual/getting-started/start-with-create-playcanvas/)**

使用官方 create-playcanvas 脚手架，选择 Engine 格式和 Platformer 模板。生成的本地工程可用 Vite 运行，也可在自己的代码编辑器中修改。调整输入或精灵动画前，可先与官方实时预览对比。脚手架仓库采用 MIT 许可证。

标签: `PlayCanvas` · `TypeScript` · `Vite` · `Starter project` · `Platformer`. 资料审阅日期: 2026-12-10. 延伸阅读: [试玩平台跳跃模板](https://playcanvas.github.io/create-playcanvas/engine/platformer/)

**[Construct 3 · 官方手册](https://www.construct.net/en/make-games/manuals/construct-3)**

先了解布局、对象与事件表如何关联，再查阅项目用到的行为或插件。工程保存文档说明了如何保存可编辑的 .c3p 文件，以及如何在编辑器里重新打开。

标签: `Construct 3` · `Reference` · `Layouts` · `Event sheets` · `Behaviors`. 资料审阅日期: 2026-12-10. 延伸阅读: [保存与打开 .c3p 工程](https://www.construct.net/en/make-games/manuals/construct-3/overview/saving-projects)

**[Unity · 编辑器手册与 C# 脚本参考](https://docs.unity.com/en-us/engine/6000.6/manual)**

Unity 6.6 手册涵盖场景、组件、渲染、构建及支持的软件包。通过脚本参考可以查看类成员和方法签名，例如在手册中确认刚体配置，再核对移动脚本可以修改哪些 Rigidbody 属性。

标签: `Unity` · `Editor manual` · `C#`. 资料审阅日期: 2026-12-03. 延伸阅读: [Unity 6.6 C# 脚本参考](https://docs.unity.com/en-us/engine/6000.6/script-reference)

**[Unity · 事件函数的执行顺序](https://docs.unity.com/en-us/engine/6000.6/manual/scripting/managing-update-order/execution-order)**

利用 Unity 6.6 的执行顺序图，决定 MonoBehaviour 应何时初始化状态、参与物理更新或跟随目标。在示例场景里记录 Awake、Start、FixedUpdate、Update 和 LateUpdate，比较物理步与渲染帧出现的频率。

标签: `Unity` · `C#` · `Script lifecycle`. 资料审阅日期: 2026-12-03.

**[Unity · 预制件变体](https://docs.unity.com/en-us/engine/6000.6/manual/working-with-gameobjects/prefabs/prefab-variants)**

Unity 6.6 手册说明了变体继承哪些内容，以及哪些改动会被记录为覆盖。为一个道具建立变体，覆盖其一项属性，再在基础预制件上修改另一项属性。比较两个实例，并在应用修改前查看 Overrides 菜单。

标签: `Unity` · `Prefabs` · `Scene authoring`. 资料审阅日期: 2026-12-03.

**[Unity · 3D 碰撞层矩阵](https://docs.unity.com/en-us/engine/6000.6/manual/physics-section/physics-overview/collision-section/collision-detection/layer-based-collision)**

在 Unity 6.6 的 3D Physics 项目设置中，启用或关闭一对层之间的碰撞。把移动的 Rigidbody 和墙分别放到这两层，更改矩阵中对应的一格，再重复相同的移动。二维物理有独立的设置。

标签: `Unity` · `Collision filtering` · `3D physics`. 资料审阅日期: 2026-12-03.

**[Unity · 阅读 CPU Profiler 帧数据](https://docs.unity.com/en-us/engine/6000.6/manual/analysis/profiler/visualizing-data/cpu/cpu)**

在 Unity 6.6 的 CPU Usage 模块中选择已录制的一帧。先用 Timeline 查看主线程、渲染线程和工作线程各自在何时运行，再到 Hierarchy 对比总耗时、自身耗时和调用次数，从同一份记录定位具体的成本。

标签: `Unity` · `CPU profiling` · `Frame time`. 资料审阅日期: 2026-12-03.

**[Unity · AR Foundation 增强现实示例工程](https://github.com/Unity-Technologies/arfoundation-samples/tree/6.3)**

克隆 6.3 分支；其 ProjectVersion.txt 记录的是 Unity 6000.3.1f1。选择适合设备的 ARCore 或 ARKit 提供程序，构建到兼容设备。Assets/Scenes 下的独立场景便于分别查看每项跟踪功能如何返回结果。

标签: `Unity` · `Augmented reality` · `Plane detection`. 资料审阅日期: 2026-12-03.

**[Unreal Engine · 游戏框架的类与职责](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine)**

根据 Epic 的类关系说明判断一条规则或一份状态应存放在哪里。文档梳理 Game Instance 与 World 的生命周期、Pawn 与 Controller 的分工，以及 Game Mode、Game State 和 Player State 各自管理的内容。若某项数值要跨地图保留，可沿链接核对对应类的生命周期。

标签: `Unreal Engine` · `Gameplay framework` · `Game Mode` · `Player State`. 资料审阅日期: 2026-12-03.

**[Unreal Engine · Actor 的生命周期](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle)**

流程图区分从地图载入、为编辑器试玩复制以及运行时生成的 Actor。从 PostLoad 或 PostActorCreated 开始，顺着初始化过程看到 BeginPlay，再找到销毁对象或切换关卡时的 EndPlay。这能解释某些回调为何只在一种创建路径中触发。

标签: `Unreal Engine` · `Actor lifecycle` · `BeginPlay` · `EndPlay`. 资料审阅日期: 2026-12-03.

**[Unreal Engine · 增强输入与映射上下文](https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine)**

按 UE5 Enhanced Input 的说明查阅输入操作、映射上下文、修饰器和触发器。Epic 用步行、冲刺或驾驶说明同一按键怎样获得不同含义。文档还给出本地玩家子系统添加上下文的位置，以及映射冲突时优先级如何生效。

标签: `Unreal Engine` · `Enhanced Input` · `Mapping contexts` · `Input actions`. 资料审阅日期: 2026-12-03.

**[Unreal Engine · 玩法技能系统](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-the-unreal-engine-gameplay-ability-system)**

从 Actor 的技能系统组件出发，追踪一次技能的执行、资源消耗和冷却。文档解释属性集如何保存数值、Gameplay Effect 如何修改数值，以及玩法标签如何标记动作或限定触发条件。配套的配置文档说明了在工程里启用插件的方法。

标签: `Unreal Engine` · `GAS` · `Gameplay Abilities` · `Gameplay Effects`. 资料审阅日期: 2026-12-03. 延伸阅读: [配置 Gameplay Ability System](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine)

**[City Sample · 打开流送城市工程](https://dev.epicgames.com/documentation/en-us/unreal-engine/city-sample-project-unreal-engine-demonstration)**

Epic 的 UE5 工程内含大小两张城市地图。先打开 Small_City_LVL，在编辑器里查看世界分区和 Mass 人群。Epic 的桌面推荐配置列有 64 GB 系统内存。用 Epic Games 账户在 Fab 将完整 City Sample 加入库，再从启动器创建与本机引擎版本匹配的工程。

标签: `Unreal Engine` · `World Partition` · `Mass` · `Sample project`. 资料审阅日期: 2026-12-03. 延伸阅读: [在 Fab 获取工程](https://www.fab.com/listings/4898e707-7855-404b-af0e-a505ee690e68)

**[Unity · 在游戏内重设按键](https://github.com/Unity-Technologies/InputSystem/tree/develop/Assets/Samples/RebindingUI)**

从已安装的 Input System 包的 Samples 标签导入 Rebinding UI。查看 RebindActionUI 组件和预制件，开始重新绑定后按下新键，核对界面上的按键名称，再试着恢复原绑定。仓库还演示了手柄左右摇杆互换。

标签: `Unity` · `Input remapping` · `Gamepad`. 资料审阅日期: 2026-12-03. 延伸阅读: [输入动作绑定手册](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.14/manual/ActionBindings.html)

**[Bevy · 切换游戏菜单状态](https://bevy.org/examples/games/game-menu/)**

在浏览器示例里更改显示质量或音量，再开始游戏。占位游戏画面会显示所选设置五秒，然后返回菜单。可以从 Rust 源码中的按钮交互一路追踪到状态切换，以及各个屏幕的创建和清理。

标签: `Bevy` · `Rust` · `Game menus` · `State machines`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/bevyengine/bevy/blob/latest/examples/showcase/game_menu.rs)

**[Defold · 用集合代理切换关卡](https://defold.com/examples/collection/proxy/)**

将示例的 controller.script 与集合树对照阅读。菜单按钮向控制器发送关卡消息，控制器卸载当前集合，待下一个集合就绪后启用它。如果新界面出现但按钮没有反应，可顺着脚本检查输入焦点。

标签: `Defold` · `Lua` · `Scene management`. 资料审阅日期: 2026-12-03. 延伸阅读: [集合代理手册](https://defold.com/manuals/collection-proxy/)

**[Cocos Creator · 编排与重复节点移动](https://docs.cocos.com/creator/3.8/manual/en/tween/tween-example)**

把 TypeScript 组件挂到节点上，参考手册中的 by、reverse、union 和 repeat 示例。为去程指定 ID，反向执行该动作，再把往返组合起来重复三次。按 ID 指定组合起点的写法需要 Creator 3.8.4 或更高版本。

标签: `Cocos Creator` · `Tweens` · `TypeScript` · `Movement`. 资料审阅日期: 2026-12-03.

</details>

### 工具

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Godot Engine](https://docs.godotengine.org/en/stable/) | 以场景、玩法脚本和界面组织可运行项目的开源 2D / 3D 游戏引擎。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |
| [Unity](https://docs.unity3d.com/Manual/index.html) | 通过编辑器、C# 脚本、渲染、物理与资产流程构建 2D / 3D 项目的游戏引擎。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |
| [Unreal Engine](https://dev.epicgames.com/documentation/en-us/unreal-engine) | 使用 C++、蓝图、渲染、动画、物理与打包流程创建交互项目的游戏引擎。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |
| [Three.js](https://github.com/mrdoob/three.js) | 面向浏览器的 JavaScript 3D 渲染库，提供场景、相机、材质和资源加载器。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |
| [Phaser](https://www.phaser.io/oss/docs/phaser/getting-started/installation) | 使用场景、动画、输入与碰撞系统构建 2D 浏览器游戏的 JavaScript 框架。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |
| [Cocos Creator](https://docs.cocos.com/creator/3.8/manual/en/) | 在可视化场景编辑器中制作 2D 或 3D 游戏，并给节点挂载 TypeScript 组件。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 发布 |
| [Defold](https://defold.com/product/) | 在 Defold 编辑器中用 Lua 脚本、可复用的游戏对象和集合制作 2D 或 3D 游戏。 | 工具与平台 | 代码开发 / 场景 / 发布 |
| [GDevelop](https://gdevelop.io/features) | 通过可视化事件系统组织对象行为和场景逻辑，制作 2D 与 3D 游戏。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 发布 |
| [PlayCanvas](https://playcanvas.com/) | 使用支持 WebGPU 和 WebGL2 的引擎及协作式可视化编辑器制作网页游戏。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |
| [Construct 3](https://www.construct.net/en/make-games/games-editor) | 在浏览器里用可视化布局编辑器、事件表和可选的脚本制作并预览 2D 游戏。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |
| [Graze](https://github.com/MidsizeCow/Graze) · 2026 | Godot 4.7 Forward+ 插件，将像素风格绑定到三维世界，并在运行时绘制动态物体。 | 工具与平台 | 场景 / 测试验证 |
| [Fanalor Engine](https://github.com/Fanalor-Labs/Fanalor-Engine) · 2026 | 具备网页导出、场景事务及截图测试基础设施的 Rust 二维／三维游戏与编辑器框架。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [ThunderClap Engine](https://github.com/Mandalorian007/thunderclap-engine) · 2026 | 具有显式测试替身、固定时钟回放和文档化浏览器测试架构的 TypeScript WebGPU 游戏引擎。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [Frame Engine · outerframehq](https://github.com/outerframehq/frame-engine) · 2026 | 带独立 3D 编辑器和固定步无头架构的 Rust 游戏开发模拟引擎。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [Tilewright Renderer](https://github.com/seraphinastudios/tilewright-renderer) · 2026 | 支持软件参考对照与特定平台图形验证的瓦片世界渲染器。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [SedulousEngine](https://github.com/SedulousWorks/SedulousEngine) · 2026 | 采用 Beef 语言的游戏引擎工作区，包含编辑器、渲染、资产烹调及场景验证组件。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [NightEngine](https://github.com/nightconcept/NightEngine) · 2026 | 跨 Python／Pyxel、Lua／LÖVE 和 C#／MonoGame 的共享引擎契约，具备可复现帧、输入、随机数与回放语义。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [Aether · WebGL2 Game Engine](https://github.com/jobendik/GameEngine) · 2026 | 具备可序列化场景数据、资产引用和显式 API 契约的 TypeScript WebGL2 虚拟游戏引擎与可视化编辑器。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Mirage · code-only world engine](https://github.com/paraldaMeta/mirage-engine) · 2026 | 以代码创作 three.js 虚拟世界，包含模块化智能体工作流、脚本式场景检查、打包和实验动画。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Threedog.js](https://github.com/penstic123-code/Threedog.js-Game-Engine) · 2026 | 面向智能体创作的 Three.js 游戏引擎，包含场景系统和浏览器验证。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Verteron Engine](https://github.com/bbalazs2002/Verteron-Engine) · 2026 | 通过 C++／WASM 游戏模块及 WebGPU 实现的网页游戏引擎和可视编辑器，作者 CI 覆盖编译、编辑器与导出路径。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Pliant](https://github.com/CommonCapital/Pliant) · 2026 | 用于游戏与动画视觉特效的轻量 C++20 虚拟布料和软体模拟库。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [AGGE (Artificial General Game Engine)](https://github.com/LAYOkin/agge) · 2026 | 预 Alpha 二维游戏引擎，视觉编辑器、CLI 与本地 MCP 共享项目事务模型。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |
| [Godot Rapier Physics](https://github.com/appsinacup/godot-rapier-physics) · 2023 | Godot 游戏物理后端集成，提供运行状态序列化及作者说明的重复性特点。 | 工具与平台 | 代码开发 / 运行时 AI / 测试验证 |
| [Ikigai Engine](https://github.com/J-CITY/IkigaiEngine) · 2020 | C++20 游戏引擎，提供原生场景编辑器、渲染图、帧调试器及 Lua 或引擎脚本，用于虚构 2D/3D 应用。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 测试验证 |
| [Syndra Engine](https://github.com/ErfanMo77/Syndra) · 2021 | 早期 C++ 游戏图形引擎，包含场景/组件编辑器、glTF 导入与作者说明的 Vulkan/OpenGL 渲染路径。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI |
| [Diligent Engine](https://github.com/DiligentGraphics/DiligentEngine) · 2026 | 跨平台游戏图形渲染框架，具有后端抽象、着色器工具、样例程序与核心/渲染 QA。 | 工具与平台 | 代码开发 / 运行时 AI / 测试验证 |
| [Strada](https://github.com/anthony-sv/3d-game-engine) · 2026 | 面向智能体的 3D 游戏引擎，提供原生编辑器、类型化自动化命令、可视化脚本与游戏运行测试。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |
| [Reify](https://github.com/reify-engine/reify) · 2026 | 面向智能体的 C++23 虚构游戏引擎，提供结构化 ABI、回放及验证门。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |
| [Runback](https://github.com/tgakathunderr/runback) · 2026 | JavaScript beta 游戏引擎，以智能体 CLI 提供回放、分支和有界试玩探索。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |
| [Overclock.js](https://github.com/Cookiebubba/Overclock.js) · 2026 | 基于 Three.js WebGPU 的游戏引擎，按需提供模块及共享虚拟世界状态。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI |
| [Systole](https://github.com/gensprite-org/systole) · 2026 | 面向代理的实验 Blood 引擎，JSON 场景、逐步运行及快照工作流。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |
| [Dango Engine](https://github.com/ChangmenC/dango-engine) · 2026 | 面向代理的 Three.js/Rapier 游戏框架，支持保留测试及浏览器导出验证。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |
| [Virtual Engine](https://github.com/vatansevdimeren/Virtual-Engine) · 2026 | Windows C++20 DirectX11 面向代理引擎及状态、视觉 QA 检查。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |
| [Game Harness](https://github.com/HaoyangSam/game-harness) · 2026 | Unity CLI/MCP 编辑器桥及显式验证状态的证据账本。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [playonce](https://github.com/chodingcoder/playonce) · 2026 | 真人录制浏览器游戏输入带，按帧回放并做回归断言。 | 工具与平台 | 代码开发 / 测试验证 |
| [luau-playtest](https://github.com/nequs96/luau-playtest) · 2026 | 数值游戏规则及脚本玩家策略的配对种子模拟。 | 工具与平台 | 代码开发 / 测试验证 |
| [GML for Godot](https://github.com/TrashBash/GML-for-Godot) · 2026 | Godot 的 GML 语言扩展及 GameMaker 项目导入器。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Debrief](https://github.com/kafk3d/debrief) · 2026 | Godot 游戏内试玩反馈记录与编辑器审阅队列。 | 工具与平台 | 场景 / 测试验证 |
| [b2d](https://github.com/bjarneo/b2d) · 2026 | Blood 语言二维/三维游戏引擎及原生/WASM构建链。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 测试验证 |
| [Corvus](https://github.com/AegisOdin/Corvus) · 2026 | 面向 Agent 的本地优先 Rust/Bevy 游戏引擎，支持文本协议、无窗口脚本物理测试和快照。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |
| [Yantra Engine](https://github.com/sbdhkfl/yantra-engine) · 2026 | Rust/wgpu 三维引擎，支持结构化场景、离屏渲染与脚本化遥测断言。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 运行时 AI |
| [Space3d](https://github.com/SpaceCorps/Space3d) · 2027 | 跨平台 Rust 3D 游戏引擎，支持固定步长模拟、无渲染测试及截图对比。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Ponko](https://github.com/ponkoengine/ponko) · 2026 | 面向代码开发的 Rust 2D/3D 游戏引擎，提供 C/C++ 绑定、MCP 控制接口和无头游戏开发验收任务。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Collider](https://github.com/LucasAntunesdeAlmeida/Collider) · 2026 | 以碰撞为核心的 Go 2D 游戏引擎，支持无头模拟及供编程代理使用的结构化观察和动作接口。 | 工具与平台 | 代码开发 / 测试验证 |
| [Kaiju Engine](https://github.com/KaijuEngine/kaiju) · 2023 | Go 与 Vulkan 2D/3D 游戏引擎，提供可视化编辑器、Lua 自动化及 MCP 游戏状态检查与测试。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Cataclysm: Dark Days Ahead](https://github.com/CleverRaven/Cataclysm-DDA) · 2026 | 标志性的开源回合制末世生存 Roguelike 游戏，拥有程序化开放世界（CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Endless Sky](https://github.com/endless-sky/endless-sky) · 2026 | 使用 C++ 编写的开源太空探索、星际贸易与舰队战斗沙盒游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 美术资产 / 发布 |
| [The Battle for Wesnoth](https://github.com/wesnoth/wesnoth) · 2026 | 经典的开源奇幻回合制战术策略游戏，含多条单人战役与在线对战（GPL-2.0+）。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 运行时 AI / 发布 |
| [Shattered Pixel Dungeon](https://github.com/00-evan/shattered-pixel-dungeon) · 2026 | 基于《Pixel Dungeon》深度打磨的传统开源 Roguelike 地牢爬行游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 美术资产 / 发布 |
| [SuperTuxKart](https://github.com/supertuxkart/stk-code) · 2026 | 跨平台开源 3D 街机卡丁车竞速游戏，支持在线联机对战（GPL）。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 发布 |
| [SuperTux](https://github.com/supertux/supertux) · 2026 | 以企鹅 Tux 为主角的经典开源 2D 横版跳跃平台游戏（GPL）。 | 工具与平台 | 代码开发 / 美术资产 / 发布 |
| [Widelands](https://github.com/widelands/widelands) · 2026 | 注重供应链经营与领土扩张的开源即时战略游戏（GPL-2.0+）。 | 工具与平台 | 代码开发 / 美术资产 / 运行时 AI / 发布 |
| [Flare: Empyrean Campaign](https://github.com/flareteam/flare-game) · 2026 | 基于 FLARE 引擎打造的暗黑奇幻单人 2D 动作 RPG（GPL-3.0 / CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 美术资产 / 发布 |
| [Unknown Horizons](https://github.com/unknown-horizons/unknown-horizons) · 2025 | 受《纪元》系列启发的开源即时战略与经济殖民建造游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 美术资产 / 发布 |
| [Pioneer Space Simulator](https://github.com/pioneerspacesim/pioneer) · 2026 | 以真实牛顿力学为基础的开源 3D 太空冒险、贸易与战斗模拟器（GPL-3.0）。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 发布 |
| [Freeciv-web](https://github.com/freeciv/freeciv-web) · 2026 | 基于 HTML5 2D 与 Three.js 3D WebGL 的开源回合制文明策略网页游戏（GPL / AGPL）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [godot_open_star_fighter](https://github.com/teeeece/godot_open_star_fighter) · 2025 | 使用 Godot 4 开发的开源太空战机飞行射击游戏，MIT 许可（MIT）。 | 工具与平台 | 代码开发 / 场景 / 发布 |
| [Citopia](https://github.com/Danux-Be/Citopia) · 2026 | 在 Godot 4 上重建的开源复古像素风城市建造游戏（GPL）。 | 工具与平台 | 代码开发 / 美术资产 / 发布 |
| [iWorld Trilogy](https://github.com/xednay2025-ai/iworld-trilogy) · 2026 | 零依赖单文件 HTML/Canvas/WebAudio 制作的原创三部曲网页游戏（MIT）。 | 工具与平台 | 需求规划 / 代码开发 / 发布 |
| [Beyond All Reason](https://github.com/beyond-all-reason/Beyond-All-Reason) · 2026 | 基于 Recoil 引擎打造的开源大规模 3D 即时战略游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 测试验证 / 发布 |
| [Space Station 14](https://github.com/space-wizards/space-station-14) · 2026 | 受《Space Station 13》启发的开源多人协作太空站角色扮演沙盒（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 世界模型 / 发布 |
| [OpenFrontIO](https://github.com/openfrontio/OpenFrontIO) · 2026 | 开源实时多人网页领土扩张与大战略竞技游戏（AGPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [AncientBeast](https://github.com/FreezingMoon/AncientBeast) · 2026 | 开源在线回合制战术策略对战游戏，聚焦生物召唤与网格走位（AGPL-3.0）。 | 工具与平台 | 代码开发 / 美术资产 / 运行时 AI / 发布 |
| [Jumpy](https://github.com/fishfolk/jumpy) · 2026 | 使用 Rust 与 Bevy 引擎打造的开源多人 2D 战术横版射击游戏（MIT OR Apache-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Hypersomnia](https://github.com/TeamHypersomnia/Hypersomnia) · 2026 | 采用 C++ 开发的开源快节奏俯视角多人竞技射击游戏（AGPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Unvanquished](https://github.com/Unvanquished/Unvanquished) · 2026 | 结合 FPS 枪战与 RTS 基地建造的开源科幻竞技射击游戏（GPL-3.0 / CC-BY-SA-2.5）。 | 工具与平台 | 代码开发 / 美术资产 / 运行时 AI / 发布 |
| [EmptyEpsilon](https://github.com/daid/EmptyEpsilon) · 2026 | 支持多人在同一艘星舰上协同操作的开源太空舰桥模拟器（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 世界模型 / 发布 |
| [DDraceNetwork (DDNet)](https://github.com/ddnet/ddnet) · 2026 | 基于 Teeworlds 演化的开源合作竞速平台跳跃游戏 DDraceNetwork（zlib）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Kaetram](https://github.com/Kaetram/Kaetram-Open) · 2026 | 基于 HTML5、TypeScript 与 Node.js 的开源 2D 像素 MMORPG（MPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [PokerTH](https://github.com/pokerth/pokerth) · 2026 | 跨平台开源德州扑克游戏，支持局域网、在线对战与 AI 练习（AGPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Citybound](https://github.com/citybound/citybound) · 2026 | 使用 Rust 编写的开源微观交通与城市模拟游戏项目（AGPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 世界模型 |
| [FastNoise Lite](https://github.com/Auburn/FastNoiseLite) | 跨语言的便携噪声库，为程序化地形和材质提供基础输入。 | 工具与平台 | 代码开发 / 美术资产 |
| [Bevy](https://bevy.org/) | 使用 Bevy 的实体组件系统、渲染器和插件，以 Rust 开发 2D 与 3D 游戏。 | 工具与平台 | 代码开发 / 场景 |
| [GameMaker](https://gamemaker.io/en) | 用 GameMaker 的房间编辑器、GameMaker Language 和可视化脚本开发 2D 游戏。 | 工具与平台 | 代码开发 / 场景 / 发布 |
| [Roblox Studio](https://create.roblox.com/docs/studio) | 在 Roblox Studio 中使用 Luau 脚本制作 3D 游戏，并用设备模拟功能试玩。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Godot Engine](https://docs.godotengine.org/en/stable/)**

官方资料覆盖 GDScript、C#、场景和资源 API，可帮助代理把脚本改动连接到实际运行的场景。固定引擎版本并使用对应文档，stable 与开发分支不能混用。

标签: `Godot` · `GDScript` · `Scenes and nodes` · `Official documentation` · `Open source`. 资料审阅日期: 2026-10-18. 延伸阅读: [引擎源码](https://github.com/godotengine/godot) · [官方示例](https://github.com/godotengine/godot-demo-projects)

**[Unity](https://docs.unity3d.com/Manual/index.html)**

提供具体的 C#、编辑器项目约束，以及 2D / 3D 工作流和版本化包参考。固定 Editor、渲染管线和 Package Manager 的版本组合；仅凭 Unity 名称无法判断 API 或材质兼容性。

标签: `Unity` · `C#` · `Official documentation` · `Editor` · `Package Manager`. 资料审阅日期: 2026-10-18. 延伸阅读: [官方示例源码](https://github.com/Unity-Technologies/2d-techdemos)

**[Unreal Engine](https://dev.epicgames.com/documentation/en-us/unreal-engine)**

为 UE 项目和资产系统提供权威参考，官方示例展示复杂玩法架构。访问 GitHub 引擎源码需要关联 Epic 与 GitHub 账户并完成授权；Epic 还为许可用户提供 Perforce 路径。能获取源码不等于采用开源许可。

标签: `Unreal Engine` · `C++` · `Blueprint` · `Official documentation` · `Authorized source access`. 资料审阅日期: 2026-10-18. 延伸阅读: [源码访问说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/downloading-source-code-in-unreal-engine) · [引擎源码（需授权）](https://github.com/EpicGames/UnrealEngine)

**[Three.js](https://github.com/mrdoob/three.js)**

可直接用 TypeScript 或 JavaScript 制作能在浏览器检查的 3D 原型，并从源码与示例研究 API。游戏循环、物理、导航、存档等系统需要另行设计或集成；WebGL 与 WebGPU 路径应分别验证。

标签: `Three.js` · `JavaScript` · `WebGL` · `WebGPU` · `Rendering library`. 资料审阅日期: 2026-10-18. 延伸阅读: [官方手册](https://threejs.org/manual/) · [官方示例](https://threejs.org/examples/)

**[Phaser](https://www.phaser.io/oss/docs/phaser/getting-started/installation)**

用当前 Phaser 4 安装指南启动 2D 浏览器游戏，并查阅对应版本的场景、输入、物理和渲染文档。已有 Phaser 3 项目可参考旧版教程和官方迁移指南。在浏览器里检查输入、重开流程和场景生命周期。

标签: `Phaser` · `2D` · `JavaScript` · `Browser games` · `Arcade Physics`. 资料审阅日期: 2026-11-26. 延伸阅读: [框架源码](https://github.com/phaserjs/phaser) · [官方文档](https://docs.phaser.io/) · [Phaser 3 官方教程](https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game) · [从 Phaser 3 迁移到 Phaser 4 的指南](https://phaser.io/news/2026/04/migrating-from-phaser-3-to-phaser-4-what-you-need-to-know)

**[Cocos Creator](https://docs.cocos.com/creator/3.8/manual/en/)**

用节点、组件和预制体搭建关卡。2D 场景可用精灵和瓦片地图，3D 场景可导入模型并设置灯光。在 Creator 编辑器中预览后，可构建网页、原生应用或支持的小游戏平台版本。

标签: `Game engine` · `TypeScript` · `Scene editor` · `Prefabs`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/cocos/cocos-engine)

**[Defold](https://defold.com/product/)**

用游戏对象和组件组装集合，再用 Lua 脚本实现玩法。瓦片地图、精灵、模型和自定义渲染脚本共用同一运行时。编辑器和 Bob 构建工具可为桌面、移动端和网页打包。

标签: `Game engine` · `Lua` · `Collections` · `Cross-platform`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/defold/defold)

**[GDevelop](https://gdevelop.io/features)**

在场景中放置精灵和 3D 模型，为对象添加内置行为，再在事件表中把条件与动作连接起来。可在编辑器中预览，导出到网页、桌面或移动端，也可用 JavaScript 事件扩展逻辑。

标签: `Game engine` · `Visual scripting` · `Events` · `Scene editor`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/4ian/GDevelop)

**[PlayCanvas](https://playcanvas.com/)**

可在 JavaScript 或 TypeScript 工程中直接使用 PlayCanvas Engine，也可在托管编辑器中搭建场景并发布构建。引擎与编辑器前端的源码均采用 MIT 许可证。托管编辑器需要 PlayCanvas 账号，支持免费创建公开项目。

标签: `PlayCanvas` · `WebGPU` · `WebGL2` · `Visual editor` · `Open source`. 资料审阅日期: 2026-12-10. 延伸阅读: [引擎源码](https://github.com/playcanvas/engine) · [编辑器前端源码](https://github.com/playcanvas/editor) · [官方文档](https://developer.playcanvas.com/user-manual/)

**[Construct 3](https://www.construct.net/en/make-games/games-editor)**

可以先以访客身份打开浏览器编辑器。按 Scirra 的说明，访客每个项目最多可用 25 个事件，登录后为 40 个，验证邮箱后为 50 个。可在编辑器里预览游戏，并保存可编辑的 .c3p 工程。免费版支持发布到 HTML5 和 Construct Arcade。发布桌面版或移动版，以及用于商业用途，都需要相应的付费套餐。

标签: `Construct 3` · `Event sheets` · `Browser editor` · `Visual scripting`. 资料审阅日期: 2026-12-10. 延伸阅读: [打开 Construct 3](https://editor.construct.net/) · [免费版和账号限制](https://www.construct.net/en/make-games/manuals/construct-3/getting-started/using-an-account) · [比较 Construct 套餐](https://www.construct.net/en/make-games/buy-construct) · [商用许可常见问题](https://www.construct.net/en/make-games/faq/monetising)

**[Graze](https://github.com/MidsizeCow/Graze)**

基于 Ebert 的 texel splatting 方法独立实现，MIT 许可。通过网格、上一帧、视点、道具及远景探针融合静态捕捉与实时几何。作者说明固定 2.5 厘米世界像素、探针诊断和截图回归，包括遮挡新显现处的接缝、闪烁及显存代价。测试脚本检查控制台标记，本目录未复跑。示例资产另附 CC0 许可。

标签: `Godot` · `Texel splatting` · `Pixel art` · `Rendering QA`. 资料审阅日期: 2026-12-29. 延伸阅读: [Reviewed source revision](https://github.com/MidsizeCow/Graze/tree/ff85b87934f17a10215ba3f1ff257abe53f86265) · [许可协议](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/LICENSE) · [Design and limits](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/docs/design.md) · [Author case study](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/docs/case-study.md) · [Test runner](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/tests/run_all.sh) · [第三方声明](https://github.com/MidsizeCow/Graze/blob/ff85b87934f17a10215ba3f1ff257abe53f86265/THIRD_PARTY_NOTICES.md)

**[Fanalor Engine](https://github.com/Fanalor-Labs/Fanalor-Engine)**

固定 Cargo 工作区声明 0.6.5。原软件 MIT。精确作者 CI 52753630200 与 Pages 52753630236 成功；固定 CI 定义 Rust 格式化、WASM 检查、Chromium 软件渲染 WebGPU／WebGL2 测试、首帧检查及测试套件和场景事务覆盖。这些是作者工作流结果，不是独立游戏或真实设备 GPU 验证；作者路线图另述较早的手机和虚拟编辑器测试。第三方依赖与示例资产权利独立。未运行原生、网页、音频、设备或游戏。

标签: `Rust` · `Game engine` · `Web export` · `Scene verification`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Fanalor-Labs/Fanalor-Engine/tree/363914fa1c56a408225250ad50a4665cb2ddc888) · [Pinned original software license](https://github.com/Fanalor-Labs/Fanalor-Engine/blob/363914fa1c56a408225250ad50a4665cb2ddc888/LICENSE) · [Pinned author documentation](https://github.com/Fanalor-Labs/Fanalor-Engine/blob/363914fa1c56a408225250ad50a4665cb2ddc888/README.md) · [Pinned Cargo.toml](https://github.com/Fanalor-Labs/Fanalor-Engine/blob/363914fa1c56a408225250ad50a4665cb2ddc888/Cargo.toml) · [Pinned .github/workflows/ci.yml](https://github.com/Fanalor-Labs/Fanalor-Engine/blob/363914fa1c56a408225250ad50a4665cb2ddc888/.github/workflows/ci.yml) · [Exact author CI workflow summary](https://github.com/Fanalor-Labs/Fanalor-Engine/actions/runs/52753630200) · [Exact author Pages workflow summary](https://github.com/Fanalor-Labs/Fanalor-Engine/actions/runs/52753630236)

**[ThunderClap Engine](https://github.com/Mandalorian007/thunderclap-engine)**

固定软件包清单声明 2.2.1；README 状态段仍称 1.1.0，因此作者测试总量与宿主版本不作为当前包已证事实。原始引擎代码 MIT。精确作者 CI 47351479208 与 Publish 47351479478 工作流摘要成功。文档中的虚拟宿主、虚拟 GPU、固定时钟测试套件与回放示例不等于真实游戏验收；作者逐像素基准仅限 2D desktop-1280 矩阵行，排除 3D 透视场景。作者浏览器与设备矩阵不代表独立硬件、VR、游戏、发行或引擎一致性验证。依赖、配套示例游戏和媒体条款独立。未执行游戏、设备、软件包、浏览器测试、音频或回放。

标签: `WebGPU` · `Game engine` · `Fixed-clock testing` · `Replay`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Mandalorian007/thunderclap-engine/tree/689b2eef605b3bfe5bb3f541b34e0d58681527f6) · [Pinned original software license](https://github.com/Mandalorian007/thunderclap-engine/blob/689b2eef605b3bfe5bb3f541b34e0d58681527f6/LICENSE) · [Pinned author documentation](https://github.com/Mandalorian007/thunderclap-engine/blob/689b2eef605b3bfe5bb3f541b34e0d58681527f6/README.md) · [Pinned package declaration](https://github.com/Mandalorian007/thunderclap-engine/blob/689b2eef605b3bfe5bb3f541b34e0d58681527f6/package.json) · [Exact author CI workflow summary](https://github.com/Mandalorian007/thunderclap-engine/actions/runs/47351479208) · [Exact author Publish workflow summary](https://github.com/Mandalorian007/thunderclap-engine/actions/runs/47351479478)

**[Frame Engine · outerframehq](https://github.com/outerframehq/frame-engine)**

固定 Cargo 工作区版本 0.1.0，Rust 最低 1.92，MPL-2.0。作者描述固定步世界状态、无头引擎与渲染／编辑器分离、可读原生场景以及早期 Windows 与 Linux 游戏导出。主分支明确不稳定。作者测试限于单一 Linux 配置，Windows 轻量测试且存在已知面板停靠崩溃，未测试 Mac。未找到匹配 push CI 工作流；确定性设计不是独立跨机或跨平台验证。MPL 2.0 文件层级 copyleft 适用于覆盖引擎文件；历史 MIT 标签版本、独立署名 SIL OFL 1.1 的 Manrope、Fraunces 与 JetBrains Mono 字体条款分别保留。未运行或获取二进制、编辑器、游戏、引擎模拟、网络或音频。

标签: `Rust` · `Game engines` · `Fixed timestep` · `Headless simulation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/outerframehq/frame-engine/tree/692e03b83088f99fadfac23f42b6f764f5dcf1b8) · [Pinned original software license](https://github.com/outerframehq/frame-engine/blob/692e03b83088f99fadfac23f42b6f764f5dcf1b8/LICENSE) · [Pinned author documentation](https://github.com/outerframehq/frame-engine/blob/692e03b83088f99fadfac23f42b6f764f5dcf1b8/README.md) · [Pinned workspace version, Rust and license](https://github.com/outerframehq/frame-engine/blob/692e03b83088f99fadfac23f42b6f764f5dcf1b8/Cargo.toml)

**[Tilewright Renderer](https://github.com/seraphinastudios/tilewright-renderer)**

固定 Rust 工作区 0.62.0，工具链 1.97.1。作者 Renderer validation 52435603223 的 native-checks、native-tests、web-and-release 和 required gate 均成功；依赖扫描仅在 web 作业实际进行，其余两个作业跳过。作者 Semantic Release 52435603324 另行成功。固定验证文档包含软件参考库、Linux 离屏 Vulkan、Windows／D3D12 交叉检查及无界面浏览器检查，并不证明所有硬件、完整引擎正确性或独立 GPU 性能。软件 MIT；用户内容、字体和依赖权利独立。未独立执行渲染器、测试或取得素材和媒体。

标签: `Tile rendering` · `Rendering QA` · `Software reference` · `WebGPU`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/seraphinastudios/tilewright-renderer/tree/d35d6429124f112548184f097fc3e9e20749a6a2) · [Pinned software license](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/LICENSE) · [Pinned README.md](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/README.md) · [Pinned Cargo.toml](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/Cargo.toml) · [Pinned docs/ARCHITECTURE.md](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/docs/ARCHITECTURE.md) · [Pinned tools/validate.sh](https://github.com/seraphinastudios/tilewright-renderer/blob/d35d6429124f112548184f097fc3e9e20749a6a2/tools/validate.sh) · [Exact author Renderer validation workflow](https://github.com/seraphinastudios/tilewright-renderer/actions/runs/52435603223) · [Exact author Semantic Release workflow](https://github.com/seraphinastudios/tilewright-renderer/actions/runs/52435603324)

**[SedulousEngine](https://github.com/SedulousWorks/SedulousEngine)**

固定 BeefSpace 工作区包含实质引擎与测试项目，未确立精确数字发行版本。作者报告 Linux／Windows 开发及受限的 web、Deck 和 Android 导出目标；macOS 尚无后端。精确提交 push 工作流查询无运行记录。MIT 适用于原始代码；第三方声明和单独保留权利的项目品牌／名称／标志不同，不采用标志。仅源码审阅，不证明编辑器、平台、渲染、打包或运行成功。未编译原生程序、写入项目、获取素材、访问设备、模型、音频或媒体。

标签: `Beef` · `Game engine` · `Scene editor` · `Asset cooking` · `Shader validation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/SedulousWorks/SedulousEngine/tree/e095c5f435741d3b2b9e5ff88a598fa551532fb8) · [Pinned software license](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/LICENSE) · [Pinned README.md](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/README.md) · [Pinned Code/BeefSpace.toml](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/Code/BeefSpace.toml) · [Pinned Documentation/BUILDING.md](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/Documentation/BUILDING.md) · [Pinned Dependencies/THIRD-PARTY-NOTICES.txt](https://github.com/SedulousWorks/SedulousEngine/blob/e095c5f435741d3b2b9e5ff88a598fa551532fb8/Dependencies/THIRD-PARTY-NOTICES.txt)

**[NightEngine](https://github.com/nightconcept/NightEngine)**

作者 README 声明引擎 0.2.0。精确作者 CI 39824131609 和 Mirror 39824131448 成功。固定 CI 定义 Linux、macOS、Windows 检查、独立 C# 测试、发布一致性门槛与打包检查。一致性表明确存在缺口：夹具没有覆盖长按重复；场景栈、指针回放及目标筛选无共享夹具；部分效果尚未在 C# 实现。因此成功 CI 与共享契约均不能证明所有运行时逐位一致或实际游戏表现。原始 MIT，手柄代码保留独立 SDL zlib 条款；宿主依赖和示例游戏权利独立。未执行引擎、示例、设备、音频、包或外部镜像。

标签: `Deterministic contract` · `Cross-runtime` · `Replay` · `Game engine`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/nightconcept/NightEngine/tree/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c) · [Pinned software license](https://github.com/nightconcept/NightEngine/blob/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c/LICENSE) · [Pinned author documentation](https://github.com/nightconcept/NightEngine/blob/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c/README.md) · [Pinned .github/workflows/ci.yml](https://github.com/nightconcept/NightEngine/blob/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c/.github/workflows/ci.yml) · [Pinned docs/concepts/parity.md](https://github.com/nightconcept/NightEngine/blob/6de5d2a256d17eaaafb25f5d8bf50fd37d11e78c/docs/concepts/parity.md) · [Exact author CI workflow summary](https://github.com/nightconcept/NightEngine/actions/runs/39824131609) · [Exact author Mirror workflow summary](https://github.com/nightconcept/NightEngine/actions/runs/39824131448)

**[Aether · WebGL2 Game Engine](https://github.com/jobendik/GameEngine)**

固定包声明 0.1.0、无运行时依赖，原始源码 MIT。精确作者 Pages 28054528533 成功，确认构建类型检查、打包与部署步骤。这不能证明交互浏览器帧、物理真实性或普通游戏品质。README 另述作者 AI 智能体实现及 SwiftShader 编辑器验证流程，其未独立复现，也并非 Pages 测试。仅涉及虚拟场景数据与编辑器架构；第三方开发依赖条款独立。未执行渲染器、浏览器、虚拟物理、音频、设备、游戏、脚本或软件包。

标签: `WebGL2` · `Scene editor` · `ECS` · `Agent-authored engine`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/jobendik/GameEngine/tree/90d3ae101fc60e308176cca6e19d179ca77915ef) · [Pinned software license](https://github.com/jobendik/GameEngine/blob/90d3ae101fc60e308176cca6e19d179ca77915ef/LICENSE) · [Pinned author documentation](https://github.com/jobendik/GameEngine/blob/90d3ae101fc60e308176cca6e19d179ca77915ef/README.md) · [Pinned package.json](https://github.com/jobendik/GameEngine/blob/90d3ae101fc60e308176cca6e19d179ca77915ef/package.json) · [Pinned CONTRACTS.md](https://github.com/jobendik/GameEngine/blob/90d3ae101fc60e308176cca6e19d179ca77915ef/CONTRACTS.md) · [Exact author Pages workflow summary](https://github.com/jobendik/GameEngine/actions/runs/28054528533)

**[Mirage · code-only world engine](https://github.com/paraldaMeta/mirage-engine)**

固定私有工作区 1.0.0，Node 22+，尚未发布至 npm。作者 CI 43388740144 在 Ubuntu 和 macOS 上完成 Node、包、示例构建及工具检查；software-GL 作业检查两个作者示例构建，产物上传步骤跳过。独立 GPU acceptance 43388740024 明确跳过；Pages 43388740028 另外成功。作者报告 Apple silicon 桌面测试，但真实 Safari、手机及集成 GPU 未测，近期植被及角色仍待测试机审查。动画为实验性、显式启用。原始引擎源码 MIT；assets 包 1.0.0 与 neon-district 示例另采用 BSL 1.1，非开源。其生产使用附加授权适用于个人自用、非商业用途，或含关联机构在内合计不超过三人（计入员工、兼职人员与承包商）的组织，并按条款排除竞争性产品或服务。固定 1.0.0 许可指定 2030-11-12 为变更日期、Apache-2.0 为变更后许可。这是确切许可条款记录，不是整项目或任意商业使用授权。第三方内容与依赖权利独立。仅文本审阅，未执行或访问游戏世界、源码脚本、原生／网页运行时、音频、素材、账号或服务。

标签: `Three.js` · `Virtual world authoring` · `Scene checks` · `Game engine`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/paraldaMeta/mirage-engine/tree/51b00c3f99caff54e292244912238d10c441adfa) · [Pinned engine source license](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/LICENSE) · [Pinned README.md](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/README.md) · [Pinned package.json](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/package.json) · [Pinned docs/animation.md](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/docs/animation.md) · [Pinned packages/tools/src/playtest.mjs](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/packages/tools/src/playtest.mjs) · [Pinned packages/assets/LICENSE](https://github.com/paraldaMeta/mirage-engine/blob/51b00c3f99caff54e292244912238d10c441adfa/packages/assets/LICENSE) · [Exact author CI](https://github.com/paraldaMeta/mirage-engine/actions/runs/43388740144) · [Exact GPU acceptance (skipped)](https://github.com/paraldaMeta/mirage-engine/actions/runs/43388740024) · [Exact Pages workflow](https://github.com/paraldaMeta/mirage-engine/actions/runs/43388740028)

**[Threedog.js](https://github.com/penstic123-code/Threedog.js-Game-Engine)**

固定引擎包 4.0.1，声明 Node 20.19.x 或 22.12+。作者 CI 52512751562 完成静态检查、浏览器核心 smoke、资源生命周期／后端选择、资产优化及构建；工作流和决策记录审计步骤跳过。浏览器 WebGPU／WebGL2 回退与独立 Windows 原生后端为作者设计，并非已验证一致性、独立实测 GPU 或运行性能。原生 SDK 与依赖各有独立声明，源自 Three.js 的后端辅助实现保留上游权利。MIT 仅原始代码，不采用 AI 生成品牌或另署名的示例内容。未执行引擎、原生包、游戏、音频、图像、素材或智能体操作。

标签: `Three.js` · `Game engine` · `Agent development` · `Browser rendering`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/penstic123-code/Threedog.js-Game-Engine/tree/18c3776e28732efc0c2fc87ecd855daec9b342f0) · [Pinned software license](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/LICENSE) · [Pinned README.md](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/README.md) · [Pinned packages/engine/package.json](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/packages/engine/package.json) · [Pinned docs/architecture.md](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/docs/architecture.md) · [Pinned packages/native/THIRD_PARTY_NOTICES.md](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/packages/native/THIRD_PARTY_NOTICES.md) · [Pinned packages/native/src/NativeBackend.js](https://github.com/penstic123-code/Threedog.js-Game-Engine/blob/18c3776e28732efc0c2fc87ecd855daec9b342f0/packages/native/src/NativeBackend.js) · [Exact author CI workflow](https://github.com/penstic123-code/Threedog.js-Game-Engine/actions/runs/52512751562)

**[Verteron Engine](https://github.com/bbalazs2002/Verteron-Engine)**

固定 CMake 版本 0.4.0，C++20。作者 CI 52809027872 五作业完成：服务器内存／PostgreSQL、编译服务 smoke、无 GPU 的原生 GCC 测试、sanitizer／泄漏检查，以及 Web／Emscripten 软件 WebGPU 无界面渲染和编辑器检查、保存重载、起始代码热加载及网页导出夹具。README 的 M4 待做说法旧于固定 WORKLOG：M4／M5 完成但手动浏览器检查仍待，M8 进行中，部分 SDK／UI 功能未发行。原生 GPU 后端默认关闭，成功不能证明真实硬件 GPU 或独立可玩性。原始 MIT，依赖权利独立；未执行编译服务、容器、编辑器、原生／网页游戏、项目或媒体。

标签: `C++` · `WebAssembly` · `WebGPU` · `Engine editor`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/bbalazs2002/Verteron-Engine/tree/06b789fba87dcefac053b44c603e251af5a45252) · [Pinned software license](https://github.com/bbalazs2002/Verteron-Engine/blob/06b789fba87dcefac053b44c603e251af5a45252/LICENSE) · [Pinned README.md](https://github.com/bbalazs2002/Verteron-Engine/blob/06b789fba87dcefac053b44c603e251af5a45252/README.md) · [Pinned CMakeLists.txt](https://github.com/bbalazs2002/Verteron-Engine/blob/06b789fba87dcefac053b44c603e251af5a45252/CMakeLists.txt) · [Pinned docs/WORKLOG.md](https://github.com/bbalazs2002/Verteron-Engine/blob/06b789fba87dcefac053b44c603e251af5a45252/docs/WORKLOG.md) · [Exact author CI workflow](https://github.com/bbalazs2002/Verteron-Engine/actions/runs/52809027872)

**[Pliant](https://github.com/CommonCapital/Pliant)**

固定 CMake 版本 0.1.0，审阅实质实现源码与 MIT 许可证。精确作者 CI 52254090299 完成 Windows、Linux、macOS、sanitizers 和单精度五项作业，每项包含 CMake 构建与 CTest。作者说明碰撞覆盖有限、无双向碰撞体反馈、单线程执行及精度权衡。重复性限相同构建与输入，不证明跨编译器／机器逐位一致。作者 Apple silicon 单线程性能表仅特定环境，不代表实际游戏帧率或普遍引擎验证。非 AI 的虚拟动画／视觉特效库，自身不渲染。未独立模拟或验证真实物理，未执行或取得工具、设备、音频、模型、数据、示例或媒体。

标签: `Soft-body visual effects` · `Virtual cloth` · `C++` · `Game physics library`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/CommonCapital/Pliant/tree/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a) · [Pinned software license](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/LICENSE) · [Pinned README.md](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/README.md) · [Pinned CMakeLists.txt](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/CMakeLists.txt) · [Pinned include/pliant/pliant.hpp](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/include/pliant/pliant.hpp) · [Pinned src/world.cpp](https://github.com/CommonCapital/Pliant/blob/e147b04b3a3d5163bdcbbcc9295b4778fe3e554a/src/world.cpp) · [Exact author CI](https://github.com/CommonCapital/Pliant/actions/runs/52254090299)

**[AGGE (Artificial General Game Engine)](https://github.com/LAYOkin/agge)**

固定开发文档为 0.0.0-prealpha，工程格式/API 与存档可能变动。固定作者 CI 46154158213 的 Windows/macOS/Linux 锁定格式、Clippy、workspace 测试成功；Vulkan 特性 Studio 测试仅 Windows 成功，Mac/Linux 跳过，系统依赖设置仅 Linux。不是解包 GUI、真实图形/音频设备 QA 或平台认证。作者与 Godot 4.5.1 的六项脚本化编辑 transcript 对照均通过各自 fixture 检查；token 计数排除设置、工具 schema、推理与 API 封装，不是实际模型会话或通用节省。原生 QA、更新/安装/签名、网页/移动端和 v0.1 就绪仍未完成。作者声明 MIT 源/示例，依赖权利独立。未访问或运行原生、游戏、agent 会话、素材、音频或记录文件。

标签: `Rust` · `Agent-first engine` · `Deterministic replay`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/LAYOkin/agge/tree/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27) · [Pinned MIT software license](https://github.com/LAYOkin/agge/blob/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27/LICENSE) · [Pinned author documentation](https://github.com/LAYOkin/agge/blob/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27/README.md) · [Pinned docs/release.md](https://github.com/LAYOkin/agge/blob/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27/docs/release.md) · [Pinned bench/README.md](https://github.com/LAYOkin/agge/blob/c3c4411be8cf2968addc892a2ddf9c1cb3fbcd27/bench/README.md) · [Exact author CI CI (not independently run)](https://github.com/LAYOkin/agge/actions/runs/46154158213)

**[Godot Rapier Physics](https://github.com/appsinacup/godot-rapier-physics)**

固定 Cargo 0.36.2（Rust 1.94），声明上游 Rapier 0.36.1、Salva 0.11.0 及 godot-rust API 支持；上游源码与素材许可独立。作者列出桌面/移动/Web 构建、2D/3D 状态序列化、同平台与跨平台重复性，但不支持非对称碰撞等，存在兼容限制。README 披露 AI 辅助开发及测试流程，固定 main push CI 查询零次。作者主张不是独立轨迹、跨平台测量或性能保证。MIT 插件源码；未取得或执行原生构建、仿真、设备、外部依赖或素材。仅虚构游戏状态和引擎集成，不用于现实控制、机器人或物理工程。

标签: `Godot` · `Game physics` · `State serialization`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/appsinacup/godot-rapier-physics/tree/d65ee51486abafaacf28ba173277ad357bd62dc6) · [Pinned MIT code license](https://github.com/appsinacup/godot-rapier-physics/blob/d65ee51486abafaacf28ba173277ad357bd62dc6/LICENSE) · [Pinned author documentation](https://github.com/appsinacup/godot-rapier-physics/blob/d65ee51486abafaacf28ba173277ad357bd62dc6/README.md) · [Pinned Cargo.toml](https://github.com/appsinacup/godot-rapier-physics/blob/d65ee51486abafaacf28ba173277ad357bd62dc6/Cargo.toml)

**[Ikigai Engine](https://github.com/J-CITY/IkigaiEngine)**

固定 ecs 分支 README 说明桌面和其他目标平台，CMake 元数据列平台选项及 SDK 无关核心分离。固定作者 Renderer production checks 52434092410 八个 job 成功：Windows Vulkan/DX12、Linux Vulkan、macOS Metal 共六个渲染器配置构建，另两个 Windows/Linux 核心独立测试。渲染器 job 明确不带本地测试，部分素材上传/依赖步骤跳过。这是编译及核心测试关卡，不代表真实 GPU 渲染、移动/头显部署、玩法或跨设备验证。部分示例内容需另行提供素材包，未取得且不推断整体媒体许可。MIT 引擎代码；上游库及示例分别受约束。仅虚构场景制作、渲染与编译 QA；无游戏运行、现实仿真/控制、设备、媒体或原生运行。

标签: `Game engine` · `Rendering` · `Scene editor`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/J-CITY/IkigaiEngine/tree/8b00e5d8784a457324d009a7a57f96c9bb432012) · [Pinned MIT code license](https://github.com/J-CITY/IkigaiEngine/blob/8b00e5d8784a457324d009a7a57f96c9bb432012/LICENSE) · [Pinned author documentation](https://github.com/J-CITY/IkigaiEngine/blob/8b00e5d8784a457324d009a7a57f96c9bb432012/README.md) · [Pinned CMakeLists.txt](https://github.com/J-CITY/IkigaiEngine/blob/8b00e5d8784a457324d009a7a57f96c9bb432012/CMakeLists.txt) · [Exact author CI run (not independently run)](https://github.com/J-CITY/IkigaiEngine/actions/runs/52434092410)

**[Syndra Engine](https://github.com/ErfanMo77/Syndra)**

固定 master README 列 v1.1.1-alpha 发布，确切 CMake 要求 C++17 并列 windows-x86_64。Vulkan 1.4 为默认，OpenGL 回退；作者列场景序列化、材质、照明和调试视图。资产管理、物理引擎、CPU/GPU profiling、脚本仍属未来功能。作者发布元数据不是下载，未验证版本等价性。固定 push CI 零次。Apache-2.0 源码版权 Erfan Momeni，导入模型/纹理库、宿主与演示素材权利独立。未取得或运行二进制、GPU、编辑器、渲染、素材、媒体或程序。

标签: `Game engine` · `Vulkan` · `Scene editor`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/ErfanMo77/Syndra/tree/2d1a19aa01763eb0cfea364bec3fa971e86ec1fe) · [Pinned Apache-2.0 code license](https://github.com/ErfanMo77/Syndra/blob/2d1a19aa01763eb0cfea364bec3fa971e86ec1fe/LICENSE) · [Pinned author documentation](https://github.com/ErfanMo77/Syndra/blob/2d1a19aa01763eb0cfea364bec3fa971e86ec1fe/README.md) · [Pinned CMakeLists.txt](https://github.com/ErfanMo77/Syndra/blob/2d1a19aa01763eb0cfea364bec3fa971e86ec1fe/CMakeLists.txt)

**[Diligent Engine](https://github.com/DiligentGraphics/DiligentEngine)**

固定作者 README 列 D3D11/12、Vulkan、Metal、WebGPU、OpenGL/GLES/WebGL 支持；CMake 区分 DiligentCore、Tools、FX、Samples，若存在可选 Pro 模块会包含，未取得且不称其开源。固定 commit 十个 push 工作流成功。最新五个详细 run 51761925301（Android）、51761925231（Apple）、51761925277（Linux）、51761925286（Emscripten）、51761925354（Windows）显示所选构建/单元/API/GPU/样例/渲染检查。Android ARM、iOS/tvOS、UWP 所查任务为构建；Chrome WebGPU/binding/render golden 按平台不均（Linux 所选完整，Windows/macOS 有跳过），多个 Windows 配置跳过 GPU/API。均为作者 CI 设置和结果，不是独立 GPU 一致性、真实设备或完整游戏。Apache-2.0 根许可无独立版权人一行，仅署名仓库组织 DiligentGraphics，子模块/测试数据/素材/工具链权利独立。未取得或执行源码包、二进制、测试、图形设备、样例、模型、数据、媒体。

标签: `Rendering framework` · `Multi-backend graphics` · `Render QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/DiligentGraphics/DiligentEngine/tree/934e33d286c0bab112d3063c63e583963ca47306) · [Pinned Apache-2.0 code license](https://github.com/DiligentGraphics/DiligentEngine/blob/934e33d286c0bab112d3063c63e583963ca47306/License.txt) · [Pinned author documentation](https://github.com/DiligentGraphics/DiligentEngine/blob/934e33d286c0bab112d3063c63e583963ca47306/README.md) · [Pinned CMakeLists.txt](https://github.com/DiligentGraphics/DiligentEngine/blob/934e33d286c0bab112d3063c63e583963ca47306/CMakeLists.txt) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51761925301) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51761925231) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51761925277) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51761925286) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51761925354) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51744520405) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51744520269) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51744520849) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51744520182) · [Exact author CI run (not independently run)](https://github.com/DiligentGraphics/DiligentEngine/actions/runs/51744520197)

**[Strada](https://github.com/anthony-sv/3d-game-engine)**

固定 C++20/.NET10 引擎，Vulkan/NVRHI，支持 C# 或可视化脚本。作者说明积极开发但无正式发布；文档中的场景制作、编辑器/Player 测试、资产与场景格式检查、项目导出及 MCP 命令不等于执行授权。固定作者 CI 45036890321 格式检查及十个 Linux/Windows/macOS 构建测试 job 成功，非 Linux 跳过 Linux 依赖步骤；TSan 45033188586 子系统作者检查成功。无独立设备、GPU、实际游戏工作流或导出测试。MIT 原创代码；依赖清单另列 Jolt、NVRHI、.NET、Apache/zlib 等组件及 Poly Haven CC0 示例。未取得或重建合成示例音频。未取得包、项目、资产，不联网或运行。

标签: `3D game engine` · `Agent authoring` · `Native QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/anthony-sv/3d-game-engine/tree/f38e5c614395852a041a9e9f00911a4b605e01a8) · [Pinned code license](https://github.com/anthony-sv/3d-game-engine/blob/f38e5c614395852a041a9e9f00911a4b605e01a8/LICENSE) · [Pinned author documentation](https://github.com/anthony-sv/3d-game-engine/blob/f38e5c614395852a041a9e9f00911a4b605e01a8/README.md) · [Pinned ThirdPartyNotices.md](https://github.com/anthony-sv/3d-game-engine/blob/f38e5c614395852a041a9e9f00911a4b605e01a8/ThirdPartyNotices.md) · [Exact author CI (not independently run)](https://github.com/anthony-sv/3d-game-engine/actions/runs/45036890321) · [Exact author CI (not independently run)](https://github.com/anthony-sv/3d-game-engine/actions/runs/45033188586)

**[Reify](https://github.com/reify-engine/reify)**

作者报告 19/19 跨指令集哈希检查与 Linux/macOS 原生运行测量；未独立复现，不证明所有模拟/渲染确定性。固定 CI 52827270094 六项通过 Linux/macOS、sanitizer、lint 与模块 SDK；工作流在共享无 GPU runner 放宽时间门限，Vulkan 编译非完整 GPU 验证。SHA-256 receipt 是摘要而非签名或真实性证明。双 MIT/Apache-2.0 源码；依赖/资产独立。未运行或下载引擎、原生包、音频、游戏、模型或服务。

标签: `Agent engine` · `Deterministic replay` · `Verification receipts`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/reify-engine/reify/tree/04b4fc81460872ab4069686f3a8661bb3900a927) · [Pinned code license](https://github.com/reify-engine/reify/blob/04b4fc81460872ab4069686f3a8661bb3900a927/LICENSE-MIT) · [Pinned author documentation](https://github.com/reify-engine/reify/blob/04b4fc81460872ab4069686f3a8661bb3900a927/README.md) · [Pinned LICENSE-APACHE](https://github.com/reify-engine/reify/blob/04b4fc81460872ab4069686f3a8661bb3900a927/LICENSE-APACHE) · [Pinned ci.yml](https://github.com/reify-engine/reify/blob/04b4fc81460872ab4069686f3a8661bb3900a927/.github/workflows/ci.yml) · [Exact author CI (not independently run)](https://github.com/reify-engine/reify/actions/runs/52827270094)

**[Runback](https://github.com/tgakathunderr/runback)**

作者 v0.1.0-beta 描述确定性回放、搜索胜利输入序列及保存测试，非通用可解性判定。CLI 路由 check/play/explore，result.ok 明确 false 才返回失败。作者前三个示例由 explorer 找到路径，其他需要中间目标或脚本输入。Windows/web 仅作者 Edge 测试；Mac/Linux 启动替代程序，移动端仅结构检查，未签名。固定 push CI 无运行；作者单笔电密集物体负载超过 16.7ms 预算，非普适性能。MIT 源码；游戏资产和依赖独立。未取得运行时、游戏、原生包、音频或媒体。

标签: `Agent engine` · `Replay` · `Gameplay testing`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/tgakathunderr/runback/tree/0bf48fecfe733cfcd734588673d17b34e6e66ac4) · [Pinned code license](https://github.com/tgakathunderr/runback/blob/0bf48fecfe733cfcd734588673d17b34e6e66ac4/LICENSE) · [Pinned author documentation](https://github.com/tgakathunderr/runback/blob/0bf48fecfe733cfcd734588673d17b34e6e66ac4/README.md) · [Pinned package.json](https://github.com/tgakathunderr/runback/blob/0bf48fecfe733cfcd734588673d17b34e6e66ac4/package.json) · [Pinned runback.js](https://github.com/tgakathunderr/runback/blob/0bf48fecfe733cfcd734588673d17b34e6e66ac4/bin/runback.js) · [Pinned cli.js](https://github.com/tgakathunderr/runback/blob/0bf48fecfe733cfcd734588673d17b34e6e66ac4/src/node/cli.js)

**[Overclock.js](https://github.com/Cookiebubba/Overclock.js)**

固定 shared-water 模块分离共享虚拟水体状态与本地泡沫外观，另有状态变更机制；只是局部同步，非全游戏确定性。作者提供 browser/room-host 模块，游戏自行定义规则及目标。WebGPU 桌面键鼠要求、草地闪烁与兼容限制已披露；内置依赖不等同验证过的干净安装。MIT 引擎，内置第三方库与预览图条款独立。精确头 push CI 空，未浏览器运行、连接多人服务、游戏、资产、媒体或安装。

标签: `Three.js` · `WebGPU` · `Game engine`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/Cookiebubba/Overclock.js/tree/e2c84df5ef2264b46ee386291780b9ebbe94620a) · [Pinned code license](https://github.com/Cookiebubba/Overclock.js/blob/e2c84df5ef2264b46ee386291780b9ebbe94620a/LICENSE) · [Pinned author documentation](https://github.com/Cookiebubba/Overclock.js/blob/e2c84df5ef2264b46ee386291780b9ebbe94620a/README.md) · [Pinned method or test source](https://github.com/Cookiebubba/Overclock.js/blob/e2c84df5ef2264b46ee386291780b9ebbe94620a/engine/src/water/shared.js) · [Pinned method or test source](https://github.com/Cookiebubba/Overclock.js/blob/e2c84df5ef2264b46ee386291780b9ebbe94620a/THIRD_PARTY.md)

**[Systole](https://github.com/gensprite-org/systole)**

作者描述独立可信编译游戏/引擎进程、JSON 实体、tick/step/rewind/replay 与按需渲染。固定 frames.py 测本地请求时间、把缓存首场景描述交独立渲染 benchmark，非常规游戏 FPS；源码方法非独立执行证据。作者真正游戏仅 M2 Pro Mac 及一台 Linux PC；Windows 仅无显卡自动测、Chromium 自动测加一项 Linux Chrome 游戏，未试 Firefox/Safari。Blood pre-alpha/API 变化，不支持不可信代码隔离。MIT 主源，bgpu/bbox3d/Box2D 和 OFL 字体独立声明。精确头 push CI 空；未运行或取原生程序、示例、音频资产。

标签: `Blood` · `JSON scenes` · `Replay`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/gensprite-org/systole/tree/621523a81e51e6d31d1a1f080c1e72122bca181e) · [Pinned code license](https://github.com/gensprite-org/systole/blob/621523a81e51e6d31d1a1f080c1e72122bca181e/LICENSE) · [Pinned author documentation](https://github.com/gensprite-org/systole/blob/621523a81e51e6d31d1a1f080c1e72122bca181e/README.md) · [Pinned method or test source](https://github.com/gensprite-org/systole/blob/621523a81e51e6d31d1a1f080c1e72122bca181e/DESIGN.md) · [Pinned method or test source](https://github.com/gensprite-org/systole/blob/621523a81e51e6d31d1a1f080c1e72122bca181e/systole/tests/frames.py)

**[Dango Engine](https://github.com/ChangmenC/dango-engine)**

作者四对单次筛选记录 token 452,520→317,930、制作 3026→1375 秒；引擎中途改进并复用美术，排除引擎研发，平台失败重跑计入时约省 22%，庭院只 17% 且调用更多。历史 4007→369 draw 同时切换合批与录制，原始 GPU trace 无；500 方块慢 CPU 137→124 FPS 反例。静帧一致非运动一致。固定 test/many.test.js 有合批回归及明确例外；精确 CI 52799476652 仅 light。MIT 主代码，第三方权利独立。未浏览器运行、游戏、截图、benchmark 或模型调用。

标签: `Three.js` · `Rapier` · `Playtest verification`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/ChangmenC/dango-engine/tree/da84e012a927b67039a0248096f137d86cabcb0e) · [Pinned code license](https://github.com/ChangmenC/dango-engine/blob/da84e012a927b67039a0248096f137d86cabcb0e/LICENSE) · [Pinned author documentation](https://github.com/ChangmenC/dango-engine/blob/da84e012a927b67039a0248096f137d86cabcb0e/README.md) · [Pinned method or test source](https://github.com/ChangmenC/dango-engine/blob/da84e012a927b67039a0248096f137d86cabcb0e/docs/benchmarks.md) · [Pinned method or test source](https://github.com/ChangmenC/dango-engine/blob/da84e012a927b67039a0248096f137d86cabcb0e/test/many.test.js) · [Exact author workflow result (not independently run)](https://github.com/ChangmenC/dango-engine/actions/runs/52799476652) · [Exact author workflow result (not independently run)](https://github.com/ChangmenC/dango-engine/actions/runs/52799463234) · [Exact author workflow result (not independently run)](https://github.com/ChangmenC/dango-engine/actions/runs/52797577074)

**[Virtual Engine](https://github.com/vatansevdimeren/Virtual-Engine)**

作者称每 preset 112 CTests 及视觉/快照 smoke；精确 52598230935 Windows MSVC 四 preset CTest 步骤通过。workflow 三 demo module 重复 PNG 零阈值比对、视觉 smoke 仅 release 条件执行，其余跳过。120 tick 4 帧加单 bot smoke；作者 fixture 相等非全面确定性、渲染正确或真人通关。Windows/DX11 宿主，可信编译代码非独立沙箱。MIT 主源，未安装依赖、取 demo 资产、运行原生、多人服务、音频或模型。

标签: `DirectX 11` · `Agent engine` · `Determinism QA`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/vatansevdimeren/Virtual-Engine/tree/82421045a8c315726b57e45ddbef38a74e0f3dde) · [Pinned code license](https://github.com/vatansevdimeren/Virtual-Engine/blob/82421045a8c315726b57e45ddbef38a74e0f3dde/LICENSE) · [Pinned author documentation](https://github.com/vatansevdimeren/Virtual-Engine/blob/82421045a8c315726b57e45ddbef38a74e0f3dde/README.md) · [Pinned method, rights or test source](https://github.com/vatansevdimeren/Virtual-Engine/blob/82421045a8c315726b57e45ddbef38a74e0f3dde/.github/workflows/ci.yml) · [Exact author workflow result (not independently run)](https://github.com/vatansevdimeren/Virtual-Engine/actions/runs/52598230935)

**[Game Harness](https://github.com/HaoyangSam/game-harness)**

作者 v1.2.0 不嵌入 AI 调度；40 MCP 工具、37 编辑器动作、任务证据/快照/工作流。精确 CI 51950998139 Windows/Node22 语法模板与单元/文档通过；文档报告168测试，但当前版本未重跑真实 Unity E2E。历史0.9.1 Claude→Unity 13/13 EditMode 与 build 仅作者报告，非1.2.0 parity；首次远程 CI 因无 Unity/CRLF 假设失败后修复。缺 XML/平台不符不算验证；HMAC 非 OS 隔离或远程证明。安装、配置、自定义指令须明确项目授权；未确认 npm 发布或玩法评分。MIT 自有源码、Unity/Sculta 独立。

标签: `Unity` · `Agent workflow` · `Evidence ledger`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/HaoyangSam/game-harness/tree/baffd08359e5c21d131f16e7bfa841bc3f050637) · [Pinned code license](https://github.com/HaoyangSam/game-harness/blob/baffd08359e5c21d131f16e7bfa841bc3f050637/LICENSE) · [Pinned author documentation](https://github.com/HaoyangSam/game-harness/blob/baffd08359e5c21d131f16e7bfa841bc3f050637/README.md) · [Pinned docs/verification.md](https://github.com/HaoyangSam/game-harness/blob/baffd08359e5c21d131f16e7bfa841bc3f050637/docs/verification.md) · [Pinned lib/evidence.mjs](https://github.com/HaoyangSam/game-harness/blob/baffd08359e5c21d131f16e7bfa841bc3f050637/lib/evidence.mjs) · [Pinned tests/evidence-jobs.test.mjs](https://github.com/HaoyangSam/game-harness/blob/baffd08359e5c21d131f16e7bfa841bc3f050637/tests/evidence-jobs.test.mjs) · [Pinned .github/workflows/ci.yml](https://github.com/HaoyangSam/game-harness/blob/baffd08359e5c21d131f16e7bfa841bc3f050637/.github/workflows/ci.yml) · [Exact author workflow result (not independently run)](https://github.com/HaoyangSam/game-harness/actions/runs/51950998139)

**[playonce](https://github.com/chodingcoder/playonce)**

浏览器 QA 录输入、seed、可选 watched state、抽样灰度缩略图。源码 compareCheckpoints 跳过缺失 recorded 帧，只要有匹配样本且无差异即可 same，16×9 灰度均差容差10；局部匹配非完整回放等价。作者精确 CI 48487621339 三任务 Ubuntu/Windows Node22/24 typecheck、tests 与故意失败示例门禁通过。回放载入当前源码及干净浏览器；不支持 worker/server 回复录制、touch/gamepad、嵌套 iframe 或实时时钟 CSS/动画。checkpoint 证据非修复证明或完整状态。MIT 源码；未访问 tape 或游戏录制，未运行。

标签: `Browser QA` · `Input replay` · `Regression testing`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/chodingcoder/playonce/tree/16875b6ce28cb6bc0469a64dffac50b19d1710df) · [Pinned code license](https://github.com/chodingcoder/playonce/blob/16875b6ce28cb6bc0469a64dffac50b19d1710df/LICENSE) · [Pinned author documentation](https://github.com/chodingcoder/playonce/blob/16875b6ce28cb6bc0469a64dffac50b19d1710df/README.md) · [Pinned src/compare.js](https://github.com/chodingcoder/playonce/blob/16875b6ce28cb6bc0469a64dffac50b19d1710df/src/compare.js) · [Pinned src/replay.js](https://github.com/chodingcoder/playonce/blob/16875b6ce28cb6bc0469a64dffac50b19d1710df/src/replay.js) · [Pinned src/runtime.js](https://github.com/chodingcoder/playonce/blob/16875b6ce28cb6bc0469a64dffac50b19d1710df/src/runtime.js) · [Pinned test/unit.test.js](https://github.com/chodingcoder/playonce/blob/16875b6ce28cb6bc0469a64dffac50b19d1710df/test/unit.test.js) · [Pinned .github/workflows/ci.yml](https://github.com/chodingcoder/playonce/blob/16875b6ce28cb6bc0469a64dffac50b19d1710df/.github/workflows/ci.yml) · [Exact author workflow result (not independently run)](https://github.com/chodingcoder/playonce/actions/runs/48487621339)

**[luau-playtest](https://github.com/nequs96/luau-playtest)**

Rust 嵌入 Luau 在 Roblox 外加载规则模块，相同seed前后比较，近似2×SE边际；>=8 seeds、非零变化超边际才 clear。源码测试3脚本玩家×7 seed=21行，1/4线程及3线程复用输出相等，错误字段拒绝，非任意模块确定性或置信保证。作者精确 CI 52655983362 三OS release测试/构建/示例通过。README含silent stand-ins、随机序列不同于Roblox、向量double、不评物理/UI/真人乐趣；模拟策略约束结论、复用可能共享状态、关闭内部检查配置非隔离。MIT核心，Luau/mlua独立，未运行程序或游戏。

标签: `Simulation testing` · `Paired seeds` · `Game balance`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/nequs96/luau-playtest/tree/044992ddfa93f910a3bab61e3f910a677ca1e9e8) · [Pinned code license](https://github.com/nequs96/luau-playtest/blob/044992ddfa93f910a3bab61e3f910a677ca1e9e8/LICENSE) · [Pinned author documentation](https://github.com/nequs96/luau-playtest/blob/044992ddfa93f910a3bab61e3f910a677ca1e9e8/README.md) · [Pinned src/stats.rs](https://github.com/nequs96/luau-playtest/blob/044992ddfa93f910a3bab61e3f910a677ca1e9e8/src/stats.rs) · [Pinned src/runs.rs](https://github.com/nequs96/luau-playtest/blob/044992ddfa93f910a3bab61e3f910a677ca1e9e8/src/runs.rs) · [Pinned tests/runs.rs](https://github.com/nequs96/luau-playtest/blob/044992ddfa93f910a3bab61e3f910a677ca1e9e8/tests/runs.rs) · [Pinned .github/workflows/ci.yml](https://github.com/nequs96/luau-playtest/blob/044992ddfa93f910a3bab61e3f910a677ca1e9e8/.github/workflows/ci.yml) · [Pinned src/state.rs](https://github.com/nequs96/luau-playtest/blob/044992ddfa93f910a3bab61e3f910a677ca1e9e8/src/state.rs) · [Exact author workflow result (not independently run)](https://github.com/nequs96/luau-playtest/actions/runs/52655983362)

**[GML for Godot](https://github.com/TrashBash/GML-for-Godot)**

作者披露AI编写语言/导入器；文档报告导入兼容测试2371/2496、公开源项目64/82无脚本错误，非全游戏或可玩。精确CI52652172173 14绿（6平台build、4 Linux/macOS/Windows Godot4.4.1/4.8无头test、style/check/pack/release），Android/web build非原生试玩，作者称尚未在macOS玩游戏。导入器保留原工程并记缺失特性；benchmark核心代码非游戏帧性能。MIT自有源码，LiquidFun/Yoga/原GameMaker项目权益独立，未取游戏包、媒体、专有源码或运行。

标签: `Godot` · `GameMaker migration` · `Compatibility`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/TrashBash/GML-for-Godot/tree/c2bd0691613b25857bc333f5113dabb2f8b0281f) · [Pinned code license](https://github.com/TrashBash/GML-for-Godot/blob/c2bd0691613b25857bc333f5113dabb2f8b0281f/LICENSE) · [Pinned author documentation](https://github.com/TrashBash/GML-for-Godot/blob/c2bd0691613b25857bc333f5113dabb2f8b0281f/README.md) · [Pinned project/addons/gml/importer/gm_missing.gd](https://github.com/TrashBash/GML-for-Godot/blob/c2bd0691613b25857bc333f5113dabb2f8b0281f/project/addons/gml/importer/gm_missing.gd) · [Pinned docs/coming-from-gamemaker.md](https://github.com/TrashBash/GML-for-Godot/blob/c2bd0691613b25857bc333f5113dabb2f8b0281f/docs/coming-from-gamemaker.md) · [Pinned project/benchmark/README.md](https://github.com/TrashBash/GML-for-Godot/blob/c2bd0691613b25857bc333f5113dabb2f8b0281f/project/benchmark/README.md) · [Pinned .github/workflows/build.yml](https://github.com/TrashBash/GML-for-Godot/blob/c2bd0691613b25857bc333f5113dabb2f8b0281f/.github/workflows/build.yml) · [Exact author workflow result (not independently run)](https://github.com/TrashBash/GML-for-Godot/actions/runs/52652172173)

**[Debrief](https://github.com/kafk3d/debrief)**

作者插件记录标注帧、节点路径、可选watch state、近期输入/帧时，再跟踪审阅状态。CLI合成fixture测试show/log时间窗口、take/ask/fixed/重开及缺报错；fixed文字非修复/玩家复现证明，owner关闭是流程非权限隔离。作者仅macOS Godot4.7.2/4.8测试，精确push CI未返回。Compatibility无前几秒，4.7独立board打开退出偶发crash；release/headless默认静默。MIT core，OFL字体/CC0示例独立，report或敏感；未读实际报告/日志/截图或运行。

标签: `Playtest reports` · `Godot` · `Review workflow`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/kafk3d/debrief/tree/e0c63900d6f07379e6564d10f488c5d3011d1636) · [Pinned code license](https://github.com/kafk3d/debrief/blob/e0c63900d6f07379e6564d10f488c5d3011d1636/LICENSE) · [Pinned author documentation](https://github.com/kafk3d/debrief/blob/e0c63900d6f07379e6564d10f488c5d3011d1636/README.md) · [Pinned addons/debrief/debrief.py](https://github.com/kafk3d/debrief/blob/e0c63900d6f07379e6564d10f488c5d3011d1636/addons/debrief/debrief.py) · [Pinned addons/debrief/README.md](https://github.com/kafk3d/debrief/blob/e0c63900d6f07379e6564d10f488c5d3011d1636/addons/debrief/README.md) · [Pinned addons/debrief/test/test.py](https://github.com/kafk3d/debrief/blob/e0c63900d6f07379e6564d10f488c5d3011d1636/addons/debrief/test/test.py) · [Pinned addons/debrief/test/test.gd](https://github.com/kafk3d/debrief/blob/e0c63900d6f07379e6564d10f488c5d3011d1636/addons/debrief/test/test.gd)

**[b2d](https://github.com/bjarneo/b2d)**

作者早期引擎面向Linux/Windows/Android/browser，含无头测试指南与AI skill。精确CI52572717713单Ubuntu任务单元/集成、docs和非空WASM build过；非空二进制非浏览器试玩，无该次Windows/Android运行CI。合成刚体测试检查落地/质量/接触，非普遍物理正确。作者RTX2080 SUPER的20万crowd .7ms、百万移动对象3ms是组件负载，不证明全项目帧预算/全部硬件。MIT引擎自有源码、Box2D/Box3D/Vera独立署名；未取/运行示例、二进制、音视频或引擎。

标签: `Game engine` · `Blood language` · `Engine QA`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/bjarneo/b2d/tree/c4772f3dee1db2dfdf4aa21d332fc64280fed481) · [Pinned code license](https://github.com/bjarneo/b2d/blob/c4772f3dee1db2dfdf4aa21d332fc64280fed481/LICENSE) · [Pinned author documentation](https://github.com/bjarneo/b2d/blob/c4772f3dee1db2dfdf4aa21d332fc64280fed481/README.md) · [Pinned docs/contributing.md](https://github.com/bjarneo/b2d/blob/c4772f3dee1db2dfdf4aa21d332fc64280fed481/docs/contributing.md) · [Pinned src/solid3_tests.blood](https://github.com/bjarneo/b2d/blob/c4772f3dee1db2dfdf4aa21d332fc64280fed481/src/solid3_tests.blood) · [Pinned .github/workflows/ci.yml](https://github.com/bjarneo/b2d/blob/c4772f3dee1db2dfdf4aa21d332fc64280fed481/.github/workflows/ci.yml) · [Pinned NOTICE](https://github.com/bjarneo/b2d/blob/c4772f3dee1db2dfdf4aa21d332fc64280fed481/NOTICE) · [Exact author workflow result (not independently run)](https://github.com/bjarneo/b2d/actions/runs/52572717713)

**[Corvus](https://github.com/AegisOdin/Corvus)**

固定版本使用 Bevy、avian3d 增强确定性、Luau 与紧凑 stdio/MCP 协议。作者源测试比较固定种子下无窗口会话的事件轨迹与最终状态和回放结果，并不证明所有游戏或平台均逐位确定。精确作者 CI 52370604261 的 lint 与 Linux/Windows 工作区测试通过；未独立运行或测试渲染性能。代码 MIT OR Apache-2.0，第三方许可独立。

标签: `Rust` · `Bevy` · `Luau` · `Agent engine` · `Replay testing`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/AegisOdin/Corvus/tree/5ec6dbdea7c271ebd7efcdbbd978dd5dfe6af48a) · [Pinned project code license](https://github.com/AegisOdin/Corvus/blob/5ec6dbdea7c271ebd7efcdbbd978dd5dfe6af48a/LICENSE-MIT) · [Pinned author documentation](https://github.com/AegisOdin/Corvus/blob/5ec6dbdea7c271ebd7efcdbbd978dd5dfe6af48a/README.md) · [Pinned test or implementation source](https://github.com/AegisOdin/Corvus/blob/5ec6dbdea7c271ebd7efcdbbd978dd5dfe6af48a/crates/engine-cli/tests/play.rs) · [Exact author workflow result (not independently run)](https://github.com/AegisOdin/Corvus/actions/runs/52370604261)

**[Yantra Engine](https://github.com/sbdhkfl/yantra-engine)**

固定版本源码提供 Simulation trait、定时输入、帧截图及对 JSON 遥测路径的条件断言。测试报告和 PNG 帧设计为与正常渲染器共享；未独立验证 GPU、渲染或确定性结果。精确源码树包含启动模板 smoke 与 game-over 测试 JSON；未发现对应 push CI。MIT 源码许可，第三方与模板素材另计。

标签: `Rust` · `wgpu` · `Headless rendering` · `Agent engine` · `Telemetry assertions`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/sbdhkfl/yantra-engine/tree/8ac682bff28a07b1bb724b72fa7afbe634c6bba1) · [Pinned project code license](https://github.com/sbdhkfl/yantra-engine/blob/8ac682bff28a07b1bb724b72fa7afbe634c6bba1/LICENSE) · [Pinned author documentation](https://github.com/sbdhkfl/yantra-engine/blob/8ac682bff28a07b1bb724b72fa7afbe634c6bba1/README.md) · [Pinned test or implementation source](https://github.com/sbdhkfl/yantra-engine/blob/8ac682bff28a07b1bb724b72fa7afbe634c6bba1/src/script.rs)

**[Space3d](https://github.com/SpaceCorps/Space3d)**

固定工作区版本为 0.5.0，Rust 1.98，Apache-2.0。初始输入测试使用无渲染 TestApp、固定 tick、按键与触摸注入、区域边界以及脚本运行可复现断言。文档还介绍 wgpu 渲染、编辑器与截图对比报告。NOTICE 区分早期专有许可文本及第三方条款；未独立运行、安装、测量性能或核实资产复用。

标签: `Rust` · `Game engine` · `Fixed-step simulation` · `Headless tests` · `wgpu`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/SpaceCorps/Space3d/tree/f7a4b601ce05628ce97d72876c6dc3f1816aabfa) · [Pinned README](https://github.com/SpaceCorps/Space3d/blob/f7a4b601ce05628ce97d72876c6dc3f1816aabfa/README.md) · [Pinned Cargo workspace](https://github.com/SpaceCorps/Space3d/blob/f7a4b601ce05628ce97d72876c6dc3f1816aabfa/Cargo.toml) · [Pinned starter input tests](https://github.com/SpaceCorps/Space3d/blob/f7a4b601ce05628ce97d72876c6dc3f1816aabfa/src/crates/space3d-cli/templates/basic/tests/input.rs) · [Pinned Apache-2.0 LICENSE](https://github.com/SpaceCorps/Space3d/blob/f7a4b601ce05628ce97d72876c6dc3f1816aabfa/LICENSE) · [Pinned NOTICE](https://github.com/SpaceCorps/Space3d/blob/f7a4b601ce05628ce97d72876c6dc3f1816aabfa/NOTICE)

**[Ponko](https://github.com/ponkoengine/ponko)**

固定工作区声明版本 0.2.0，README 描述向 0.3.0 的开发进度，源码采用 MIT 或 Apache-2.0 双许可。代理指南介绍固定 tick 输入场景、实时状态检查、截图、性能分析、只读模式及包含脚本解和负对照的 12 项验收任务。固定基线列出 41 项预期检查及 55 项负对照，指南报告 56 项，计数存在差异。这些是仓库记录，并非独立运行结果。指南称尚无用这些工具完成的完整游戏；README 说明没有 CI，编辑器仍属实验性质。未安装、运行引擎、测试性能或使用资产。

标签: `Rust` · `C/C++` · `Game engine` · `MCP` · `Headless testing`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/ponkoengine/ponko/tree/d9ece7e36010a77da5d8101d0247a3339e731bee) · [Pinned README](https://github.com/ponkoengine/ponko/blob/d9ece7e36010a77da5d8101d0247a3339e731bee/README.md) · [Pinned Cargo manifest](https://github.com/ponkoengine/ponko/blob/d9ece7e36010a77da5d8101d0247a3339e731bee/Cargo.toml) · [Pinned agent guide](https://github.com/ponkoengine/ponko/blob/d9ece7e36010a77da5d8101d0247a3339e731bee/book/src/agents.md) · [Pinned acceptance baseline](https://github.com/ponkoengine/ponko/blob/d9ece7e36010a77da5d8101d0247a3339e731bee/crates/ponko_mcp/tests/suite/baseline.json) · [Pinned MIT license](https://github.com/ponkoengine/ponko/blob/d9ece7e36010a77da5d8101d0247a3339e731bee/LICENSE-MIT) · [Pinned Apache-2.0 license](https://github.com/ponkoengine/ponko/blob/d9ece7e36010a77da5d8101d0247a3339e731bee/LICENSE-APACHE) · [Pinned NOTICE](https://github.com/ponkoengine/ponko/blob/d9ece7e36010a77da5d8101d0247a3339e731bee/NOTICE)

**[Collider](https://github.com/LucasAntunesdeAlmeida/Collider)**

固定 Go 1.26.5 模块依赖 Ebitengine 2.10.4，引擎源码采用 MIT 许可。README 介绍代码优先场景、对象碰撞、MCP 观察/动作/重置接口，以及可选的人机同场窗口模式。固定代理测试源码包含 9 项测试，覆盖输入、移动、拾取碰撞、场景切换、小型测试场景的重复性、状态观察及禁止代理访问或录制。仅完成静态源码审阅，未独立运行测试、引擎、游戏、性能实验或演示媒体；测试场景的重复性不代表所有游戏均具确定性。

标签: `Go` · `Ebitengine` · `2D game engine` · `MCP` · `Headless testing`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/LucasAntunesdeAlmeida/Collider/tree/4a5f9135d1cb594fde3978c72a303a6aa1e1022b) · [Pinned README](https://github.com/LucasAntunesdeAlmeida/Collider/blob/4a5f9135d1cb594fde3978c72a303a6aa1e1022b/README.md) · [Pinned Go module](https://github.com/LucasAntunesdeAlmeida/Collider/blob/4a5f9135d1cb594fde3978c72a303a6aa1e1022b/go.mod) · [Pinned headless and agent tests](https://github.com/LucasAntunesdeAlmeida/Collider/blob/4a5f9135d1cb594fde3978c72a303a6aa1e1022b/agent_test.go) · [Pinned MIT license](https://github.com/LucasAntunesdeAlmeida/Collider/blob/4a5f9135d1cb594fde3978c72a303a6aa1e1022b/LICENSE)

**[Kaiju Engine](https://github.com/KaijuEngine/kaiju)**

固定 Go 模块声明 1.27.0。README 与自动化文档区分内存无头场景、实时未保存编辑状态和带检测接口的游戏会话。固定 Lua 平台示例断言时间轴长度、采样位置、固定步长运动及暂停后的运动停止。仓库许可标为 MIT，并含额外开头文字；未审计第三方条款。编辑器仍在积极开发，文档列出破坏性变更，旧内容结构没有自动迁移。仅静态源码审阅，未独立安装、运行、执行性能实验或核实资产复用。

标签: `Go` · `Vulkan` · `Game engine` · `Lua` · `MCP`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/KaijuEngine/kaiju/tree/68f3e263036331d477ae02699a6a0eb9f15c4701) · [Pinned README](https://github.com/KaijuEngine/kaiju/blob/68f3e263036331d477ae02699a6a0eb9f15c4701/README.md) · [Pinned Go module](https://github.com/KaijuEngine/kaiju/blob/68f3e263036331d477ae02699a6a0eb9f15c4701/src/go.mod) · [Pinned MCP automation documentation](https://github.com/KaijuEngine/kaiju/blob/68f3e263036331d477ae02699a6a0eb9f15c4701/docs/engine/automation_mcp.md) · [Pinned platform test example](https://github.com/KaijuEngine/kaiju/blob/68f3e263036331d477ae02699a6a0eb9f15c4701/docs/examples/automation/check_platform.lua) · [Pinned LICENSE](https://github.com/KaijuEngine/kaiju/blob/68f3e263036331d477ae02699a6a0eb9f15c4701/LICENSE)

**[Cataclysm: Dark Days Ahead](https://github.com/CleverRaven/Cataclysm-DDA)**

包含深度生存模拟、载具改造、基地建造、变异与丰富的社区模组生态。

标签: `cpp` · `roguelike` · `survival` · `procedural` · `cc-by-sa-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/CleverRaven/Cataclysm-DDA). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Endless Sky](https://github.com/endless-sky/endless-sky)**

致敬《Escape Velocity》系列，拥有多派系剧情、飞船定制与活跃 Mod 社区。

标签: `cpp` · `space` · `rpg` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/endless-sky/endless-sky). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Battle for Wesnoth](https://github.com/wesnoth/wesnoth)**

采用六边形网格与昼夜地形机制，支持丰富官方及玩家自制战役插件。

标签: `cpp` · `lua` · `strategy` · `turn-based` · `gpl-2.0+` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/wesnoth/wesnoth). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Shattered Pixel Dungeon](https://github.com/00-evan/shattered-pixel-dungeon)**

提供随机生成关卡、数百种道具、多种职业天赋与持续迭代的平衡性。

标签: `java` · `roguelike` · `mobile` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/00-evan/shattered-pixel-dungeon). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[SuperTuxKart](https://github.com/supertuxkart/stk-code)**

集合众多自由软件吉祥物角色，包含多样赛道、道具与本地分屏模式。

标签: `cpp` · `racing` · `multiplayer` · `gpl` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/supertuxkart/stk-code). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[SuperTux](https://github.com/supertux/supertux)**

包含多个主题世界、内置关卡编辑器与长期维护的跨平台发行版。

标签: `cpp` · `platformer` · `gpl` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/supertux/supertux). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Widelands](https://github.com/widelands/widelands)**

受《工人物语》启发，提供单人战役、多种部落派系与在线多人对战。

标签: `cpp` · `rts` · `multiplayer` · `gpl-2.0+` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/widelands/widelands). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Flare: Empyrean Campaign](https://github.com/flareteam/flare-game)**

提供完整的等距视角地牢探索、装备掉落、技能树与任务战役。

标签: `cpp` · `arpg` · `gpl-3.0` · `cc-by-sa-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/flareteam/flare-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Unknown Horizons](https://github.com/unknown-horizons/unknown-horizons)**

围绕海岛资源采集、贸易航线与居民需求升级展开策略模拟。

标签: `python` · `rts` · `city-builder` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/unknown-horizons/unknown-horizons). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Pioneer Space Simulator](https://github.com/pioneerspacesim/pioneer)**

拥有程序化生成的银河星系、星球无接缝着陆与多任务沙盒玩法。

标签: `cpp` · `space` · `simulation` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pioneerspacesim/pioneer). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Freeciv-web](https://github.com/freeciv/freeciv-web)**

支持浏览器直接游玩多人在线帝国建设、外交与科技竞赛。

标签: `threejs` · `webgl` · `html5` · `strategy` · `agpl` · `gpl`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/freeciv/freeciv-web). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[godot_open_star_fighter](https://github.com/teeeece/godot_open_star_fighter)**

既可作为完整可玩星际战斗原型，也适合用作可扩展的游戏基础框架。

标签: `godot` · `gdscript` · `space` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/teeeece/godot_open_star_fighter). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Citopia](https://github.com/Danux-Be/Citopia)**

作为社区 GPL 延续分支，提供网格规划、资源平衡与经典城市模拟体验。

标签: `godot` · `city-builder` · `pixel-art` · `gpl` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Danux-Be/Citopia). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[iWorld Trilogy](https://github.com/xednay2025-ai/iworld-trilogy)**

通过极简纯前端实现探讨科技与未来主题，打开即玩。

标签: `html5` · `canvas` · `web-audio` · `ai-built` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/xednay2025-ai/iworld-trilogy). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Beyond All Reason](https://github.com/beyond-all-reason/Beyond-All-Reason)**

继承《横扫千军》精神，主打数百至上千单位同屏激战、地形物理与活跃联机竞技。

标签: `lua` · `rts` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/beyond-all-reason/Beyond-All-Reason). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Space Station 14](https://github.com/space-wizards/space-station-14)**

基于 Robust Toolbox 与 C# 构建，玩家扮演船员分工维持空间站运转并应对突发危机。

标签: `csharp` · `robust-toolbox` · `multiplayer` · `simulation` · `roleplay` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/space-wizards/space-station-14). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[OpenFrontIO](https://github.com/openfrontio/OpenFrontIO)**

采用 TypeScript 与浏览器直连架构，支持快节奏全球地图外交、结盟与军事对抗。

标签: `typescript` · `rts` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/openfrontio/OpenFrontIO). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[AncientBeast](https://github.com/FreezingMoon/AncientBeast)**

采用浏览器端 Web 技术实现，支持多人匹配、多样异兽技能与社区共创开发。

标签: `phaser` · `typescript` · `strategy` · `turn-based` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/FreezingMoon/AncientBeast). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Jumpy](https://github.com/fishfolk/jumpy)**

主打快节奏本地/联机混战、丰富道具机制与可扩展的数据驱动模组架构。

标签: `rust` · `bevy` · `2d` · `shooter` · `pixel-art` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/fishfolk/jumpy). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Hypersomnia](https://github.com/TeamHypersomnia/Hypersomnia)**

内置实时地图编辑器与浏览器直玩支持，提供炸弹爆破与死亡竞赛等模式。

标签: `cpp` · `shooter` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20. 延伸阅读: [浏览器试玩](https://play.hypersomnia.io)

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/TeamHypersomnia/Hypersomnia). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Unvanquished](https://github.com/Unvanquished/Unvanquished)**

延续《Tremulous》非对称人类对阵异形阵营玩法，采用现代化 Daemon 引擎。

标签: `cpp` · `fps` · `rts` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Unvanquished/Unvanquished). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[EmptyEpsilon](https://github.com/daid/EmptyEpsilon)**

玩家分饰舰长、舵手、武器官、工程官等岗位，共同完成脚本任务与星际战斗。

标签: `lua` · `space` · `simulation` · `multiplayer` · `co-op` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/daid/EmptyEpsilon). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[DDraceNetwork (DDNet)](https://github.com/ddnet/ddnet)**

主打钩索物理配合、社区挑战地图、全球竞速榜单与高活跃多人服务器。

标签: `cpp` · `platformer` · `coop` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ddnet/ddnet). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Kaetram](https://github.com/Kaetram/Kaetram-Open)**

受经典浏览器 RPG 启发，内置任务系统、公会副本、装备交易与开放世界地图。

标签: `typescript` · `html5` · `mmorpg` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Kaetram/Kaetram-Open). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[PokerTH](https://github.com/pokerth/pokerth)**

采用 C++ 与 Qt 构建，提供清晰的桌面端界面与可定制锦标赛规则。

标签: `cpp` · `qt` · `card-game` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pokerth/pokerth). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Citybound](https://github.com/citybound/citybound)**

尝试以去中心化并行代理模型仿真真实城市道路生长与居民生活。

标签: `rust` · `simulation` · `city-builder` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/citybound/citybound). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[FastNoise Lite](https://github.com/Auburn/FastNoiseLite)**

在 MIT 许可下提供 2D / 3D 采样、分形和域扭曲。它们是生成基础算子；网格生成、侵蚀、持久世界状态和有意义的关卡设计需要其他系统。

标签: `Procedural generation` · `Noise` · `Terrain`. 资料审阅日期: 2026-10-18.

**[Bevy](https://bevy.org/)**

Bevy 提供 2D 与 3D 渲染、场景加载、动画及 glTF 支持。维护现有游戏时，按 Cargo.lock 中的 Bevy 版本选择示例和迁移指南。引擎代码采用 MIT 或 Apache-2.0 双许可，复用示例美术或音频前请核对资产来源和许可。

标签: `Rust` · `ECS` · `Game engine` · `Open source` · `WebAssembly`. 资料审阅日期: 2026-11-26. 延伸阅读: [Bevy 引擎源码](https://github.com/bevyengine/bevy) · [Bevy 官方示例](https://bevy.org/examples/) · [Bevy 示例资产署名](https://github.com/bevyengine/bevy/blob/main/CREDITS.md)

**[GameMaker](https://gamemaker.io/en)**

GameMaker 支持用代码或可视化脚本编写对象、房间和玩法。免费版限非商业用途，商用发行需要相应许可，游戏主机导出另有套餐和平台要求。

标签: `Game engine` · `GML` · `2D` · `Visual scripting`. 资料审阅日期: 2026-11-26. 延伸阅读: [GameMaker 使用手册](https://manual.gamemaker.io/) · [GameMaker 商用与主机许可](https://gamemaker.io/en/help/articles/how-to-upgrade-your-gamemaker-licence)

**[Roblox Studio](https://create.roblox.com/docs/studio)**

Studio 支持场景搭建、脚本编写、协作和试玩，完成后可在 Roblox 平台发布。新建云端项目默认私有，公开发行需满足账户资格、发布设置和平台要求。

标签: `Game engine` · `Luau` · `Roblox` · `Playtesting` · `UGC`. 资料审阅日期: 2026-11-26. 延伸阅读: [Roblox Studio 测试模式](https://create.roblox.com/docs/studio/testing-modes) · [发布 Roblox 游戏和场景](https://create.roblox.com/docs/production/publishing/publish-games-and-places)

</details>

### 教程

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Three.js · Instanced Crowd Engineering](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928) · 2026 | 游戏作者在 Three.js 论坛分享的单次绘制群体系统，涵盖实例数据、LOD 和错峰更新。 | 指南与示例 | 代码开发 / 场景 / 测试验证 |
| [Unreal Engine · 按需载入太阳神庙的露台](https://dev.epicgames.com/documentation/unreal-engine/level-streaming-using-volumes-in-unreal-engine) | 用流送体积提前加载露台，让玩家在太阳神庙转角后就能看见它。 | 指南与示例 | 场景 / 代码开发 |
| [Unreal Engine · 用蓝图绘制高度场](https://dev.epicgames.com/documentation/en-us/unreal-engine/content-examples-sample-project-for-unreal-engine) | 打开 Epic 可运行的 Content Examples 工程，查看蓝图如何把高度场画进纹理。 | 指南与示例 | 代码开发 / 场景 |
| [Unity · 叠加载入并卸载可寻址场景](https://github.com/Unity-Technologies/Addressables-Sample/tree/master/Basic/Scene%20Loading) | 保持基础场景运行，通过按钮叠加载入和卸载另一个场景。 | 指南与示例 | 代码开发 / 场景 |
| [Unity URP · 用材质处理相机颜色纹理](https://docs.unity.com/en-us/engine/6000.6/manual/render-pipelines/universal-render-pipeline/customizing-urp/render-graph/blit) | 在 Unity 6 的 URP 渲染图中添加全屏材质处理，再把结果交给后续渲染过程。 | 指南与示例 | 代码开发 / 场景 |
| [Godot · 测量房间墙壁的遮挡剔除效果](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/3d/occlusion_culling_mesh_lod) | 在成排的房间中切换遮挡剔除，比较绘制墙后几何体的开销。 | 指南与示例 | 场景 / 测试验证 |
| [Godot · 在三维场景中操作界面面板](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/viewport/gui_in_3d) | 把可操作的二维控件面板投到三维表面，并将鼠标和键盘事件传给面板。 | 指南与示例 | 场景 / 代码开发 |
| [Godot · 在后台加载敌人场景](https://docs.godotengine.org/en/stable/tutorials/io/background_loading.html) | 提前开始加载敌人资源，等场景就绪后再启用生成按钮。 | 指南与示例 | 代码开发 / 场景 |
| [Babylon.js · 从同一资产容器放置多个模型](https://doc.babylonjs.com/features/featuresDeepDive/importers/assetContainers) | 把载入的模型当作模板重复放置，并单独移除一组实例。 | 指南与示例 | 美术资产 / 代码开发 / 场景 |
| [Babylon.js · 用薄实例缓冲区布置重复网格](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances) | 利用每个实例自己的变换矩阵和颜色，绘制同一网格的多个副本。 | 指南与示例 | 代码开发 / 场景 |
| [PixiJS · 按界面分批加载资源](https://pixijs.com/8.x/guides/components/assets/manifest) | 将加载界面和游戏界面拆成具名资源包，按显示顺序取得各组素材。 | 指南与示例 | 美术资产 / 代码开发 |
| [PixiJS · 把一组精灵缓存成一张纹理](https://pixijs.com/8.x/guides/components/scene-objects/container/cache-as-texture) | 把一组很少变化的精灵缓存起来，让后续帧只需绘制一张纹理。 | 指南与示例 | 代码开发 / 测试验证 |
| [Three.js · 按可见像素选中物体](https://threejs.org/manual/pages/picking.html) | 透过前方物体的纹理孔洞选中后面的物体，并对照射线拾取的结果。 | 指南与示例 | 代码开发 / 场景 |
| [Three.js · 在工作线程中渲染可交互画布](https://threejs.org/manual/pages/offscreencanvas.html) | 把 Three.js 渲染器移出主线程，同时保留旋转相机和调整画布大小的能力。 | 指南与示例 | 代码开发 / 测试验证 |
| [React Three Fiber · 让静止的场景停止重绘](https://r3f.docs.pmnd.rs/advanced/scaling-performance) | 让静态模型仅在场景属性变化或相机移动时重绘。 | 指南与示例 | 代码开发 / 测试验证 |
| [raylib · 为两名玩家绘制独立视角](https://github.com/raysan5/raylib/blob/master/examples/core/core_3d_camera_split_screen.c) | 从两台相机绘制同一个三维场景，并在一个窗口中左右分屏显示。 | 指南与示例 | 代码开发 / 场景 |
| [raylib · 在运行中重载片元着色器](https://github.com/raysan5/raylib/blob/master/examples/shaders/shaders_hot_reloading.c) | 编辑磁盘上的片元着色器，直接在运行中的桌面窗口里观察变化。 | 指南与示例 | 代码开发 / 测试验证 |
| [MonoGame · 用内容管线编译并载入 PNG](https://docs.monogame.net/articles/tutorials/building_2d_games/05_content_pipeline/index.html) | 将章节提供的标志导入 MGCB 内容工程，经构建后在游戏中绘制编译好的纹理。 | 指南与示例 | 美术资产 / 代码开发 |
| [MonoGame · 将网格绘制到离屏渲染目标](https://docs.monogame.net/articles/getting_to_know/howto/graphics/HowTo_Create_a_RenderTarget.html) | 将示例网格先画进纹理，再把这张纹理放回游戏窗口。 | 指南与示例 | 代码开发 / 场景 |
| [LÖVE · 在画布上保留每次绘制的笔迹](https://love2d.org/wiki/Canvas%3ArenderTo) | 把新线条画到持续保留的离屏画布上，每一帧都能看到此前累积的图案。 | 指南与示例 | 代码开发 / 场景 |
| [LÖVE · 用精灵批次滚动图块地图](https://www.love2d.org/wiki/Tutorial%3AEfficient_Tile-based_Scrolling) | 从一张图块集建立精灵批次，只绘制滚动地图的可视区域。 | 指南与示例 | 代码开发 / 场景 / 测试验证 |
| [Defold · 分析慢帧并查看已载入资源](https://defold.com/manuals/profiling/) | 在运行中的 Defold 游戏里捕获一帧，检查各段耗时和已载入的资源。 | 指南与示例 | 测试验证 / 代码开发 |
| [Bevy · 等资源和渲染管线就绪后再退出加载界面](https://bevy.org/examples/games/loading-screen/) | 将资源读取和渲染管线编译都纳入就绪条件，再显示新的 Bevy 场景。 | 指南与示例 | 代码开发 / 场景 |
| [Godot · 用信号连接按钮和计时器](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/signals.html) | 让按钮控制精灵运动，再用计时器切换它的可见性。 | 指南与示例 | 代码开发 / 场景 |
| [Godot · 让控件在窗口缩放时保持居中](https://docs.godotengine.org/en/4.7/tutorials/ui/size_and_anchors.html) | 组合相对锚点与像素偏移，让控件保持居中。 | 指南与示例 | 场景 / 代码开发 |
| [Godot · 将三维位置投影到二维精灵](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/mono/2.5d) | 打开可运行的 2.5D 编辑器扩展与游戏，将三维空间位置映射为精灵的绘制位置。 | 指南与示例 | 代码开发 / 场景 |
| [Godot · 在界面控件之间拖放颜色](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/gui/drag_and_drop) | 在按钮之间拖放颜色，检查接收和应用数据的回调。 | 指南与示例 | 代码开发 / 场景 |
| [Godot · 在 GPU 上生成高度图](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/compute/heightmap) | 比较两种将噪声转换为岛屿高度图的实现，一种在 CPU 上运行，另一种使用计算着色器。 | 指南与示例 | 代码开发 / 美术资产 |
| [PlayCanvas · 制作第一个物理小游戏](https://developer.playcanvas.com/user-manual/editor/getting-started/your-first-app/) | 用浏览器编辑器制作 Can Knockdown，并发布可直接游玩的链接。 | 指南与示例 | 代码开发 / 场景 / 测试验证 / 发布 |
| [Construct 3 · 制作 Spell Caster](https://www.construct.net/en/tutorials/beginners-guide-to-construct-3-1) | 跟着 Scirra 的入门教程，在浏览器编辑器里做出俯视角游戏 Spell Caster。 | 指南与示例 | 代码开发 / 场景 / 测试验证 |
| [Construct 3 · Platformer Abstraction 示例工程](https://www.construct.net/en/tutorials/platformer-game-2329) | 下载可编辑的 platformer-abstraction.c3p 工程，查看一个完整的 2D 平台跳跃游戏。 | 指南与示例 | 代码开发 / 场景 / 测试验证 |
| [Unity Learn · 用 Shader Graph 制作效果](https://learn.unity.com/course/get-started-with-shader-graph/unity-version?version=6.3) | 使用 Unity 节点式着色器编辑器，制作并对比高亮、全息、抖动和液体材质。 | 指南与示例 | 美术资产 / 代码开发 |
| [Unreal Engine · 用 C++ 创建悬浮 Actor](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-cpp-quick-start) | 编译一个原生 Actor，让它的立方体在编辑器试玩时悬浮旋转。 | 指南与示例 | 代码开发 / 场景 |
| [Unreal Engine · 用 UMG 搭建玩家状态栏](https://dev.epicgames.com/documentation/en-us/unreal-engine/umg-ui-designer-quick-start-guide-in-unreal-engine) | 使用随游戏状态更新的控件显示角色生命值、能量与弹药数量。 | 指南与示例 | 代码开发 / 场景 |
| [Unreal Engine · 将玩家生命值同步到各客户端](https://dev.epicgames.com/documentation/en-us/unreal-engine/multiplayer-programming-quick-start-for-unreal-engine) | 在服务端改变数值，观察 RepNotify 如何把变化传递给已连接的玩家。 | 指南与示例 | 代码开发 / 测试验证 |
| [Godot · 保存与恢复游戏](https://docs.godotengine.org/en/stable/tutorials/io/saving_games.html) | 把选中的场景对象写入玩家本地的存档文件，重启游戏后再创建并恢复这些对象。 | 指南与示例 | 代码开发 / 测试验证 |
| [Unity · 制作角色选择界面](https://docs.unity3d.com/6000.0/Documentation/Manual/UIE-HowTo-CreateRuntimeUI.html) | 制作双栏角色选择界面。玩家在列表中选中姓名时，右侧会切换到对应角色的资料。 | 指南与示例 | 代码开发 |
| [Roblox Studio · 持久保存《Gold Rush》玩家进度](https://create.roblox.com/docs/tutorials/use-case-tutorials/data-storage/save-player-data) | 玩家离开 Roblox 体验后再次进入时，恢复其金币数和角色位置。 | 指南与示例 | 代码开发 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Three.js · Instanced Crowd Engineering](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928)**

作者通过可玩演示解释性能技术与视觉取舍。帧率来自作者硬件上的自述，并非跨设备基准；优化后仍需分别测量 GPU、CPU、带宽和视觉质量。

标签: `Three.js` · `Community experience` · `Instancing` · `LOD` · `Performance`. 资料审阅日期: 2026-10-18. 延伸阅读: [社区论坛](https://discourse.threejs.org/)

**[Unreal Engine · 按需载入太阳神庙的露台](https://dev.epicgames.com/documentation/unreal-engine/level-streaming-using-volumes-in-unreal-engine)**

打开 SunTemple_Persistent，将 SunTemple_Streaming 作为子关卡加入，并为其指定关卡流送体积。在编辑器中向露台靠近，再退出。触发依据是当前相机位置，可用游戏实际采用的视角核对加载时机。

标签: `Unreal Engine` · `Level streaming` · `Scene management`. 资料审阅日期: 2026-12-03. 延伸阅读: [Epic 的 Sun Temple 项目](https://www.fab.com/listings/b5516e01-8511-4ff4-b658-a6efd6bc7c6f)

**[Unreal Engine · 用蓝图绘制高度场](https://dev.epicgames.com/documentation/en-us/unreal-engine/content-examples-sample-project-for-unreal-engine)**

从 Fab 获取与编辑器版本匹配的工程，打开 BlueprintRenderToTarget 地图。找到高度场画笔，顺着蓝图查看渲染目标如何传入材质。地图里另有纹理生成器和 GPU 流体表面，可对照它们的用法。

标签: `Unreal Engine` · `Blueprints` · `Render targets`. 资料审阅日期: 2026-12-03. 延伸阅读: [Fab 上的 Content Examples 工程](https://fab.com/s/d435deb8d960)

**[Unity · 叠加载入并卸载可寻址场景](https://github.com/Unity-Technologies/Addressables-Sample/tree/master/Basic/Scene%20Loading)**

示例工程记录的编辑器版本是 Unity 2019.4.9f1。从 Bootstrap 进入 Foundation，点击加载按钮添加物品场景。AddScenes.cs 会保存载入成功的 SceneInstance，再用其卸载对应场景。切换时可在 Hierarchy 窗口核对哪些对象仍在。

标签: `Unity` · `Addressables` · `Additive scenes`. 资料审阅日期: 2026-12-03. 延伸阅读: [场景加载与卸载脚本](https://github.com/Unity-Technologies/Addressables-Sample/blob/master/Basic/Scene%20Loading/Assets/AddScenes.cs)

**[Unity URP · 用材质处理相机颜色纹理](https://docs.unity.com/en-us/engine/6000.6/manual/render-pipelines/universal-render-pipeline/customizing-urp/render-graph/blit)**

导入与所装 URP 包匹配的 Render Graph 示例。Blit With Material 提供渲染器功能、着色器和材质。沿代码跟踪相机颜色如何写入新纹理，再找到替换相机颜色句柄的位置。读取相机图像需要使用中间纹理。

标签: `Unity 6` · `URP` · `Render graph`. 资料审阅日期: 2026-12-03. 延伸阅读: [使用材质执行 Blit 的示例](https://github.com/Unity-Technologies/Graphics/tree/master/Packages/com.unity.render-pipelines.universal/Samples~/URPRenderGraphSamples/BlitWithMaterial)

**[Godot · 测量房间墙壁的遮挡剔除效果](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/3d/occlusion_culling_mesh_lod)**

用 Forward+ 打开 Godot 4.7 示例，房间墙壁已烘焙为遮挡体。固定相机和网格 LOD 设置，再分别开启和关闭遮挡剔除。在同一设备上比较同一视角，观察跳过被遮挡房间的实际效果。

标签: `Godot 4.7` · `Occlusion culling` · `Forward+`. 资料审阅日期: 2026-12-03. 延伸阅读: [遮挡剔除指南](https://docs.godotengine.org/en/stable/tutorials/3d/occlusion_culling.html)

**[Godot · 在三维场景中操作界面面板](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/viewport/gui_in_3d)**

在 Compatibility 渲染器中打开 Godot 4.7 的 GUI in 3D 工程。查看 SubViewport 如何提供面板纹理，以及脚本如何转发输入。点击三维表面上的控件，再用键盘确认焦点落在哪个控件上。

标签: `Godot 4.7` · `SubViewport` · `3D interface`. 资料审阅日期: 2026-12-03. 延伸阅读: [可下载的视口示例](https://godotengine.org/asset-library/asset/2807)

**[Godot · 在后台加载敌人场景](https://docs.godotengine.org/en/stable/tutorials/io/background_loading.html)**

指南发起 ResourceLoader 后台请求、轮询其状态，并在玩家按按钮时取得 PackedScene。若在后台任务完成前就取资源，主线程仍可能阻塞。GDScript 和 C# 两种实现都展示了应在何处检查就绪状态。

标签: `Godot` · `ResourceLoader` · `Background loading`. 资料审阅日期: 2026-12-03. 延伸阅读: [GDScript 和 C# 实作示例](https://github.com/godotengine/godot-docs/blob/stable/tutorials/io/background_loading.rst)

**[Babylon.js · 从同一资产容器放置多个模型](https://doc.babylonjs.com/features/featuresDeepDive/importers/assetContainers)**

打开 Playground，检查 instantiateModelsToScene 返回的对象。通过根节点移动单个副本，用完后释放这组实例。指南也演示了共享与克隆材质，两种选择决定了修改材质会不会影响另一份模型。

标签: `Babylon.js` · `AssetContainer` · `Scene management`. 资料审阅日期: 2026-12-03. 延伸阅读: [可交互的实例化示例](https://playground.babylonjs.com/#S7E00P#439)

**[Babylon.js · 用薄实例缓冲区布置重复网格](https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/thinInstances)**

Playground 示例把三组变换写入 Float32Array，并单独建立颜色缓冲区。改动一个位移或颜色，观察对应副本的变化。指南还说明了如何将缓冲区设为可更新，并在创建后通知 Babylon.js 数据已改变。

标签: `Babylon.js` · `Thin instances` · `GPU buffers`. 资料审阅日期: 2026-12-03. 延伸阅读: [矩阵与颜色缓冲区示例](https://playground.babylonjs.com/#217750#2)

**[PixiJS · 按界面分批加载资源](https://pixijs.com/8.x/guides/components/assets/manifest)**

v8 指南为背景、进度条、角色和敌人纹理定义别名。用清单初始化 Assets，先取得加载界面的资源，再在后台预取游戏界面。示例展示了如何在代码中通过清单里的名称找到已载入的素材。

标签: `PixiJS v8` · `Asset manifests` · `Background loading`. 资料审阅日期: 2026-12-03. 延伸阅读: [可运行的资源包清单示例](https://pixijs.com/8.x/examples?example=assets_manifest_bundles)

**[PixiJS · 把一组精灵缓存成一张纹理](https://pixijs.com/8.x/guides/components/scene-objects/container/cache-as-texture)**

示例用 monsters 图集的精灵填充容器。启用 cacheAsTexture 后，修改其中一个子对象，再调用 updateCacheTexture 刷新。可以对照静态面板与每帧变化的容器，观察反复重建缓存的成本。

标签: `PixiJS v8` · `Sprite containers` · `Rendering performance`. 资料审阅日期: 2026-12-03. 延伸阅读: [可交互的缓存示例](https://pixijs.com/8.x/examples?example=container_cache-as-texture_optimization)

**[Three.js · 按可见像素选中物体](https://threejs.org/manual/pages/picking.html)**

手册在第二个场景中给每个可选物体分配唯一颜色，将指针所在位置绘制到单像素渲染目标，再由该像素还原对象编号。对照两个透明立方体示例，可检验带孔的纹理怎样影响点击目标。

标签: `Three.js` · `GPU picking` · `Transparency`. 资料审阅日期: 2026-12-03. 延伸阅读: [GPU 拾取在线示例](https://threejs.org/manual/examples/picking-gpu.html)

**[Three.js · 在工作线程中渲染可交互画布](https://threejs.org/manual/pages/offscreencanvas.html)**

从把 OffscreenCanvas 交给工作线程开始，逐步转发网页中的尺寸和输入事件。最后一个示例让 OrbitControls 通过事件代理工作。缩放页面并拖动模型，可核对两类更新是否都已传过去。指南也给出了浏览器缺少 OffscreenCanvas 时的回退示例。

标签: `Three.js` · `OffscreenCanvas` · `Web Workers`. 资料审阅日期: 2026-12-03. 延伸阅读: [使用 OrbitControls 的 Worker 场景](https://threejs.org/manual/examples/offscreencanvas-w-orbitcontrols.html)

**[React Three Fiber · 让静止的场景停止重绘](https://r3f.docs.pmnd.rs/advanced/scaling-performance)**

将 Canvas 的 frameloop 设为 demand，在控制器的 change 事件里调用 invalidate。打开配套示例，转动模型后停手，观察场景何时停止重绘。指南解释了为什么控制器在 React 之外改变相机后需要主动请求一帧。

标签: `React Three Fiber` · `On-demand rendering` · `Camera controls`. 资料审阅日期: 2026-12-03. 延伸阅读: [按需渲染在线示例](https://wvgxp.csb.app/) · [指南与示例源码](https://github.com/pmndrs/react-three-fiber/blob/master/docs/advanced/scaling-performance.mdx)

**[raylib · 为两名玩家绘制独立视角](https://github.com/raysan5/raylib/blob/master/examples/core/core_3d_camera_split_screen.c)**

C 示例为每个视角分配半个窗口宽度的渲染纹理。W/S 控制一侧，上下方向键控制另一侧。对照两次 BeginTextureMode 和最后两次 DrawTextureRec，可分清绘制场景与组合画面分别发生在哪里。

标签: `raylib` · `Split screen` · `Render textures`. 资料审阅日期: 2026-12-03. 延伸阅读: [分屏示例](https://www.raylib.com/examples/core/loader.html?name=core_3d_camera_split_screen)

**[raylib · 在运行中重载片元着色器](https://github.com/raysan5/raylib/blob/master/examples/shaders/shaders_hot_reloading.c)**

按桌面 OpenGL 3.3 配置编译示例，保留资源目录中的 reload.fs。单击窗口手动重载，或按 A 自动监视改动。C 代码检查文件修改时间，载入新着色器，并重新取得 uniform 的位置。

标签: `raylib` · `GLSL` · `Shader debugging`. 资料审阅日期: 2026-12-03. 延伸阅读: [可编辑的 GLSL 着色器](https://github.com/raysan5/raylib/blob/master/examples/shaders/resources/shaders/glsl330/reload.fs)

**[MonoGame · 用内容管线编译并载入 PNG](https://docs.monogame.net/articles/tutorials/building_2d_games/05_content_pipeline/index.html)**

在内容工程中创建 images 文件夹并加入 PNG。构建后，在游戏输出目录找到 images/logo.xnb。C# 示例用 Content.Load 将 images/logo 读成 Texture2D。资源名保留目录并省略文件扩展名。

标签: `MonoGame` · `MGCB` · `Content pipeline`. 资料审阅日期: 2026-12-03. 延伸阅读: [本章随附的示例标志](https://docs.monogame.net/articles/tutorials/building_2d_games/05_content_pipeline/images/logo.png)

**[MonoGame · 将网格绘制到离屏渲染目标](https://docs.monogame.net/articles/getting_to_know/howto/graphics/HowTo_Create_a_RenderTarget.html)**

把 grid.png 加入内容工程并创建 RenderTarget2D。第一轮 SpriteBatch 绘制时使用该目标，随后恢复后台缓冲区，再绘制结果。跟随这些调用的次序，可以理解小地图或画中画的合成过程。

标签: `MonoGame` · `RenderTarget2D` · `Offscreen rendering`. 资料审阅日期: 2026-12-03. 延伸阅读: [示例使用的网格纹理](https://docs.monogame.net/articles/getting_to_know/howto/graphics/images/grid.png)

**[LÖVE · 在画布上保留每次绘制的笔迹](https://love2d.org/wiki/Canvas%3ArenderTo)**

将维基里的 Lua 示例保存为 main.lua。程序只创建一个 Canvas，在更新时通过 renderTo 追加红色随机线条，然后把整张画布绘制到窗口。改变创建时机或清屏时机，可观察哪些旧笔迹会被保留。

标签: `LÖVE` · `Lua` · `Canvas`. 资料审阅日期: 2026-12-03. 延伸阅读: [创建画布的参考文档](https://love2d.org/wiki/love.graphics.newCanvas) · [Canvas API 参考文档源文件](https://github.com/love2d-community/love-api/blob/master/modules/graphics/types/Canvas.lua)

**[LÖVE · 用精灵批次滚动图块地图](https://www.love2d.org/wiki/Tutorial%3AEfficient_Tile-based_Scrolling)**

Lua 教程将 tileset.png 切成多个 Quad，再按可见行列数预留批次条目。当新的图块进入视野时，跟踪地图更新，再查看屏幕偏移量如何在两个图块边界之间移动视图，省去每帧重建所有图块的操作。

标签: `LÖVE` · `Tile maps` · `SpriteBatch`. 资料审阅日期: 2026-12-03. 延伸阅读: [SpriteBatch 参考文档](https://love2d.org/wiki/SpriteBatch) · [SpriteBatch API 参考文档源文件](https://github.com/love2d-community/love-api/blob/master/modules/graphics/types/SpriteBatch.lua)

**[Defold · 分析慢帧并查看已载入资源](https://defold.com/manuals/profiling/)**

启动包含分析器的桌面或移动构建，通过编辑器 Debug 菜单打开 Web Profiler。暂停帧分析器并选中一帧，查看嵌套操作的耗时。资源分析器列出已载入的素材，还可以在切换场景前后比较内存占用。

标签: `Defold` · `Frame profiling` · `Resource usage`. 资料审阅日期: 2026-12-03. 延伸阅读: [性能分析器 Lua 参考](https://defold.com/ref/profiler-lua/)

**[Bevy · 等资源和渲染管线就绪后再退出加载界面](https://bevy.org/examples/games/loading-screen/)**

Rust 示例跟踪资源句柄，其中包括一个带动画的狐狸模型，同时检查渲染器中待编译的管线。两项条件连续数帧都满足后，加载界面才会消失。分别查看两类状态，便能排查画面尚未就绪就切换场景的问题。

标签: `Bevy` · `Asset loading` · `Render pipelines`. 资料审阅日期: 2026-12-03. 延伸阅读: [Rust 加载界面源码](https://github.com/bevyengine/bevy/blob/latest/examples/showcase/loading_screen.rs)

**[Godot · 用信号连接按钮和计时器](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/signals.html)**

沿用 Godot 入门课程中的移动精灵。在编辑器连接按钮的 pressed 信号，再在代码中连接 Timer 的 timeout 信号。运行场景，对照两种连接方式。教程附有 GDScript 和 C# 的完整脚本。

标签: `Signals` · `GDScript` · `C#` · `Buttons` · `Timer`. 资料审阅日期: 2026-12-03. 延伸阅读: [上一课与起步场景](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/scripting_player_input.html)

**[Godot · 让控件在窗口缩放时保持居中](https://docs.godotengine.org/en/4.7/tutorials/ui/size_and_anchors.html)**

在 Godot 4.7 的 Control 节点上跟做居中练习。把锚点放在父节点中点，再按控件尺寸的一半设置边缘偏移。调整父节点大小，并对照直接使用锚点预设时的布局。

标签: `Control` · `Anchors` · `Offsets` · `Responsive UI`. 资料审阅日期: 2026-12-03. 延伸阅读: [Control 布局属性](https://docs.godotengine.org/en/4.7/classes/class_control.html)

**[Godot · 将三维位置投影到二维精灵](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/mono/2.5d)**

使用 Godot 4.7 的 .NET 版本。工程以 C# 为主，也含少量 GDScript。对照俯视、侧视和等距投影，再查看 Node25D 和 Basis25D 如何把同一组三维坐标转换为不同的二维布局。

标签: `Godot 4.7` · `C#` · `2.5D` · `Isometric` · `Editor plugin`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载 Godot 4.7 C# 工程](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/mono_2.5d.zip)

**[Godot · 在界面控件之间拖放颜色](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/gui/drag_and_drop)**

这份 Godot 4.7 Compatibility 工程附有完整界面场景和 GDScript。先点击按钮修改颜色，再拖到另一按钮复制颜色值。在脚本中对照拖动数据、预览及接收目标。

标签: `Godot 4.7` · `Control` · `Drag and drop` · `GDScript`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载 GUI 工程](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/gui_drag_and_drop.zip)

**[Godot · 在 GPU 上生成高度图](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/compute/heightmap)**

Godot 4.7 的 Mobile 渲染器工程附有 GLSL 计算着色器、对应的 GDScript 实现和完整场景。在支持计算着色器的原生渲染环境中调整 Dimensions 属性，对比同一台机器上生成的高度图和耗时。

标签: `Godot 4.7` · `Compute shaders` · `GLSL` · `Heightmaps` · `Mobile renderer`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载计算着色器工程](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/compute_heightmap.zip)

**[PlayCanvas · 制作第一个物理小游戏](https://developer.playcanvas.com/user-manual/editor/getting-started/your-first-app/)**

从空白工程开始，为一叠罐子添加动态刚体，再制作一颗用方向键控制的球。用 Live Link 预览和调整物理效果，最后发布构建。跟做需要免费的 PlayCanvas 账号和桌面浏览器。可打开链接查看教程成品。

标签: `PlayCanvas` · `Beginner` · `Rigid bodies` · `Web publishing`. 资料审阅日期: 2026-12-10. 延伸阅读: [试玩完成版 Can Knockdown](https://playcanv.as/p/gLOk3TQH/)

**[Construct 3 · 制作 Spell Caster](https://www.construct.net/en/tutorials/beginners-guide-to-construct-3-1)**

从空白工程开始布置精灵和图层，再用内置行为与事件表实现角色、怪物和弹射物之间的交互。制作过程中可预览布局，检查移动、射击和碰撞。

标签: `Construct 3` · `Beginner` · `Top-down game` · `Behaviors` · `Event sheets`. 资料审阅日期: 2026-12-10. 延伸阅读: [打开 Construct 3](https://editor.construct.net/)

**[Construct 3 · Platformer Abstraction 示例工程](https://www.construct.net/en/tutorials/platformer-game-2329)**

在 Construct 3 中打开 .c3p，查看布局、事件表以及内置的平台移动和固体行为。在编辑器里预览并试玩关卡，再回到工程修改玩法。免费版的限制可能影响编辑或导出示例。

标签: `Construct 3` · `Platformer` · `Editable project` · `Tilemap` · `Event sheets`. 资料审阅日期: 2026-12-10. 延伸阅读: [阅读工程教程](https://www.construct.net/en/tutorials/platformer-game-2329) · [下载可编辑的 .c3p 工程](https://construct-static.com/tutorials/downloads/133686/platformer-abstraction.c3p) · [打开 Construct 3](https://editor.construct.net/)

**[Unity Learn · 用 Shader Graph 制作效果](https://learn.unity.com/course/get-started-with-shader-graph/unity-version?version=6.3)**

这套 Unity 6.3 课程按视觉效果组织练习。先制作高亮和透视材质，再选择顶点位移或液体效果。把材质赋给场景物体并改变图中的参数，观察它具体控制了哪部分效果。

标签: `Unity` · `Shader Graph` · `Materials`. 资料审阅日期: 2026-12-03.

**[Unreal Engine · 用 C++ 创建悬浮 Actor](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-cpp-quick-start)**

创建 FloatingActor 类，在构造函数中附加静态网格，再在 Tick 中用 DeltaTime 更新高度和旋转。编译后把实例放进关卡，在编辑器中运行并观察。需要与所选虚幻引擎版本匹配的 C++ 编译工具链。

标签: `Unreal Engine` · `C++` · `Actor components` · `Tick`. 资料审阅日期: 2026-12-03. 延伸阅读: [Actor 生命周期](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle)

**[Unreal Engine · 用 UMG 搭建玩家状态栏](https://dev.epicgames.com/documentation/en-us/unreal-engine/umg-ui-designer-quick-start-guide-in-unreal-engine)**

按 Epic 的说明从带 Starter Content 的第一人称蓝图工程开始。用进度条和文字组成控件蓝图，将其加入视口，再把显示数值与角色变量关联。教程还演示了怎样在角色装备物品前隐藏弹药计数。

标签: `Unreal Engine` · `UMG` · `Widget Blueprints` · `HUD`. 资料审阅日期: 2026-12-03.

**[Unreal Engine · 将玩家生命值同步到各客户端](https://dev.epicgames.com/documentation/en-us/unreal-engine/multiplayer-programming-quick-start-for-unreal-engine)**

跟随 Epic 的 C++ 联机教程中关于玩家生命值的一节。将 CurrentHealth 标记为可复制，再实现 OnRep_CurrentHealth 更新本地显示。在编辑器中运行多个玩家，当数值发生变化时核对服务端与客户端消息。完整教程还区分了状态复制和远程过程调用。

标签: `Unreal Engine` · `Networking` · `Replication` · `RepNotify`. 资料审阅日期: 2026-12-03.

**[Godot · 保存与恢复游戏](https://docs.godotengine.org/en/stable/tutorials/io/saving_games.html)**

给需要保留的节点添加保存方法，并放进 Persist 分组。Godot 4 示例在 user:// 下逐行写入 JSON，读取时重新实例化原场景并恢复属性。移动一个对象后存档，再读档核对位置。JSON 没有 Vector2 类型，需要分别保存两个坐标。

标签: `Godot` · `Save games` · `Serialization`. 资料审阅日期: 2026-12-03. 延伸阅读: [序列化存档示例工程](https://github.com/godotengine/godot-demo-projects/tree/master/loading/serialization)

**[Unity · 制作角色选择界面](https://docs.unity3d.com/6000.0/Documentation/Manual/UIE-HowTo-CreateRuntimeUI.html)**

按 Unity 6.0 的 UI Toolkit 教程用 UXML 排版、用 USS 设置列表样式，再用 C# 绑定角色数据。进入运行模式，依次点选两个角色，对照详情区显示的资料。Unity 仓库提供了完整文件。

标签: `Unity` · `UI Toolkit` · `Character selection`. 资料审阅日期: 2026-12-03. 延伸阅读: [完成版角色选择界面](https://github.com/Unity-Technologies/ui-toolkit-manual-code-examples/tree/master/create-listview-runtime-ui)

**[Roblox Studio · 持久保存《Gold Rush》玩家进度](https://create.roblox.com/docs/tutorials/use-case-tutorials/data-storage/save-player-data)**

复制起始场景，并为该副本启用 Studio 的 API 服务访问。在服务端脚本中通过 DataStoreService 保存、读取金币和位置。收集金币、走到新地点、离开并重新进入，核对恢复结果，再与完成版《Gold Rush》对照。

标签: `Roblox Studio` · `Save games` · `Server persistence`. 资料审阅日期: 2026-12-03. 延伸阅读: [《Gold Rush》起始场景](https://www.roblox.com/games/116344152904993/Gold-Rush-save-data-tutorial-Start) · [《Gold Rush》完成版场景](https://www.roblox.com/games/114290473705422/Gold-Rush-save-data-tutorial-Complete)

</details>

<a id="2d"></a>

## 2D 美术与精灵

### 技能包

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) | 将参考图、生成动画和确定性处理组合成可导出的精灵资产。 | 工具与平台 | 美术资产 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge)**

从已确认的参考图生成动作片段，再进行去背景、对齐、循环选段、时序修正和图集打包，支持 Godot、Aseprite 与网页导出。0.4.0 的 README 仅报告解析层往返检查，未验证 Godot、LDtk 或 Aseprite 编辑器导入，仍需实际导入和视觉验收。

标签: `Agent Skill` · `Sprite pipeline` · `Animation` · `Asset QA`. 资料审阅日期: 2026-10-18.

</details>

### 文档

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Unity ·《Happy Harvest》2D 农场示例](https://unity.com/blog/games/happy-harvest-demo-latest-2d-techniques) | 在完整 2D 农场场景中观察一天里灯光和阴影如何改变同一套画面的表现。 | 指南与示例 | 场景 / 美术资产 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Unity ·《Happy Harvest》2D 农场示例](https://unity.com/blog/games/happy-harvest-demo-latest-2d-techniques)**

使用兼容 URP 的编辑器导入 Unity 资源商店工程。商店兼容表列有 Unity 6000.3.0f1 和 2022.3.29f1。对照 Unity 的场景讲解，查看精灵受光、阴影与昼夜循环；保持精灵位置不动，只改一盏灯观察差异。

标签: `Unity` · `URP` · `2D lighting` · `Sprites`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载 Happy Harvest 工程](https://assetstore.unity.com/packages/templates/packs/happy-harvest-2d-sample-project-259218)

</details>

### 工具

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [msdf-bmfont-xml](https://github.com/soimy/msdf-bmfont-xml) | 把计分板、菜单和多语言界面用到的字形打包成可缩放的位图字体图集。 | 工具与平台 | 美术资产 |
| [Unity Sprite Editor](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/use-editor) | 按格子尺寸、行列数或透明间隙切分精灵表，得到可独立使用的动画帧。 | 工具与平台 | 美术资产 |
| [Unity Light 2D](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/2d-urp/2d-index/2dlight-properties) | 在 Unity URP 中指定受光的精灵图层，控制场景物体如何遮挡移动光源。 | 工具与平台 | 美术资产 / 场景 |
| [Godot GPUParticles2D](https://docs.godotengine.org/en/stable/tutorials/2d/particle_systems_2d.html) | 用 Godot 的 GPU 粒子制作拾取物品、落地或碰撞时短暂迸发的特效。 | 工具与平台 | 美术资产 / 场景 |
| [GridLock](https://github.com/rt030627-rgb/gridlock-) · 2026 | 确定性的像素网格恢复、索引调色板清理与可编辑精灵图导出。 | 工具与平台 | 美术资产 / 测试验证 |
| [PolyPix64](https://github.com/ilyassyaf/polypix64) · 2026 | 以资产为先的像素美术工作区，以及清单驱动的精灵、图块和动画事件流程。 | 工具与平台 | 美术资产 / 测试验证 |
| [Rigby2D](https://github.com/jaisurya-dev-art/rigby2d) · 2026 | 二维骨骼动画编辑器，具有跨引擎运行时和可选 MCP 自动化。 | 工具与平台 | 美术资产 / 测试验证 |
| [Aseprite MCP (Rust)](https://github.com/asugan/aseprite-mcp-rust) · 2026 | 供代理控制的 Aseprite 像素图编辑、动画检查和事务式导出。 | 工具与平台 | 美术资产 / 测试验证 |
| [Animated Primitive 2D](https://github.com/shnotsh/animated-primitive-2d) · 2026 | Godot 4.7 矢量形状与关键帧编辑插件，面向引擎内轻量二维视觉素材。 | 工具与平台 | 美术资产 / 场景 |
| [Randabones](https://github.com/kyradais/randabones) · 2026 | 浏览器二维骨骼动画编辑器，含网格变形与可嵌入播放运行时。 | 工具与平台 | 美术资产 / 代码开发 |
| [Wored](https://github.com/alwaysrice/game-world-editor) · 2024 | 面向 MonoGame/.NET 生态的俯视二维游戏关卡与精灵图集编辑。 | 工具与平台 | 场景 / 美术资产 |
| [TileMason](https://github.com/Xeehho/tilemason) · 2026 | 独立二维像素地图编辑源码，含可编辑素材、分层、撤销、地图检查及 Godot 场景/JSON 导出。 | 工具与平台 | 场景 / 美术资产 / 测试验证 |
| [Godot Aseprite Wizard](https://github.com/viniciusgerevini/godot-aseprite-wizard) · 2020 | Godot 编辑器插件，用于导入美术作者制作的 Aseprite 动画与精灵资源，保留制作时序及标签。 | 工具与平台 | 美术资产 / 代码开发 |
| [PixelMaker — Godot Plugin](https://github.com/kbraiden/pixelmaker-godot-plugin) · 2026 | Godot 原型美术流程，结合本地转换、精灵动画辅助与可选外部图像生成。 | 工具与平台 | 美术资产 / 场景 |
| [AnimationUI (Unity)](https://github.com/DhafinFawwaz/Unity-AnimationUI) · 2022 | Unity 游戏 UI 动画序列组件及编辑器预览，支持可配置缓动、时间轴和回调。 | 工具与平台 | 美术资产 / 场景 / 代码开发 |
| [Blobsmith Autotile Wirer](https://github.com/leobaray/blobsmith-autotile-wirer) · 2026 | Godot 编辑器工具，将美术制作的 47-blob 或 16-tile 图表转换为已连接的 TileSet 地形资源，可选游戏碰撞。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Godotion](https://github.com/TheSandemon/godotion) · 2026 | Godot 4 动态图形时间线，用于场景节点属性、过渡与游戏 UI 动画。 | 工具与平台 | 美术资产 / 场景 / 运行时 AI |
| [UI Motion Toolkit](https://github.com/Delaruno20/ui-motion-toolkit) · 2026 | Unity UI Toolkit 的 Timeline 可复用界面动效制作流程。 | 工具与平台 | 美术资产 / 场景 / 运行时 AI |
| [Scourge Descent · 3D-to-Sprite Asset Pipeline](https://github.com/barissabuncular/game-asset-pipeline) · 2026 | 作者 Godot 项目提取的方向性 3D 渲染精灵及视觉资产 QA 生产参考脚本。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Wet Pixels](https://github.com/DeadInternetStudios/wet-pixels) · 2026 | Godot 及其他虚拟游戏引擎的分层像素画制作与精灵导出工具。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Game Design Tokens](https://github.com/Imeamangryang/GameDesignTokens) · 2026 | 面向智能体的游戏 UI 草图、共享设计令牌及引擎无关实现交接。 | 工具与平台 | 需求规划 / 美术资产 / 测试验证 |
| [PixelForge](https://github.com/denis-novac/PixelForge) · 2026 | 浏览器像素画与精灵动画编辑器，提供 Aseprite 风格元数据导出及项目校验。 | 工具与平台 | 美术资产 / 测试验证 |
| [PixelPen](https://github.com/Bytehaven-dev/PixelPen) · 2026 | 离线像素美术与 sprite 动画工作台，提供 Godot/Unity 元数据导出。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Godot-SWFPlayer](https://github.com/Fuyu-791123/Godot-SWFPlayer) · 2026 | Godot 4 限定无脚本 SWF 动画播放器及图集管线。 | 工具与平台 | 美术资产 / 运行时 AI / 测试验证 |
| [Platelet](https://github.com/corasan/platelet) · 2026 | 文本编写的程序化像素资产与多视角、姿态审阅。 | 工具与平台 | 美术资产 / 测试验证 |
| [Krita MCP Animator](https://github.com/keemyhas/krita-mcp-animator) · 2026 | 面向 Krita 图层绘制、帧动画与 sprite 合成的 typed bridge。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [SpriteProof](https://github.com/amaduesCS/SpriteProof) · 2026 | 二维精灵接地与锚点保留重导，具人工核查与图集校验。 | 工具与平台 | 美术资产 / 测试验证 |
| [TileForge](https://github.com/Oncillaa/tileforge) · 2026 | 有界离线 tilemap 草图与确定性 PNG/JSON 导出。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Jade Pass HTML5](https://github.com/Wanghl-WHU/JadePass-HTML5) · 2026 | 具有本地浏览器演示的 HTML5 Canvas 奇幻精灵目录与帧元数据素材包。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [OpenGameKit](https://github.com/selimagirel/OpenGameKit) · 2026 | 面向像素美术和游戏素材的程序化工作台，提供预设及可选智能体集成。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Bonekit](https://github.com/mangerik/bonekit) · 2026 | SVG 矢量角色动画创作工具，附 Godot/Web 可移植运行时契约。 | 工具与平台 | 美术资产 / 代码开发 / 场景 / 测试验证 |
| [Deterministic Pixel Art](https://github.com/Chenamel/deterministic-pixel-art) · 2026 | 面向智能体生成地块、精灵、调色板及动画的确定性像素画编辑与引擎导出配方。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Pixelator](https://github.com/ermancekic/Pixelator) · 2026 | 用于智能体辅助精灵、地块、动画和结构化视觉审阅的像素画编辑器及 MCP 服务。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Celpix MCP](https://github.com/wangbohua2942/celpix-mcp) · 2026 | 支持精灵图打包、切片、检查及引擎专用元数据导出的本地 MCP 服务。 | 工具与平台 | 美术资产 / 场景 |
| [PixelLab AI Agent Toolkit](https://www.pixellab.ai/mcp) | 通过 API 和 MCP 生成像素角色、动画及无缝瓦片集的资产工具。 | 工具与平台 | 美术资产 / 场景 |
| [Cavern](https://github.com/challacade/cavern) · 2026 | 使用 Lua 与 LÖVE2D 制作的完整 2D 冒险游戏，支持浏览器游玩（MIT / CC-BY-NC-ND-4.0）。 | 工具与平台 | 代码开发 / 美术资产 / 运行时 AI / 发布 |
| [Dungeon Crawl Stone Soup](https://github.com/crawl/crawl) · 2026 | 历史悠久的旗舰级开源战术 Roguelike 地牢游戏，支持浏览器/SSH 在线与桌面端（GPLv2+）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [A Dark Room](https://github.com/doublespeakgames/adarkroom) · 2026 | 标志性的极简浏览器文字冒险与增量 RPG 网页游戏（MPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [The Powder Toy](https://github.com/The-Powder-Toy/The-Powder-Toy) · 2026 | 使用 C++/SDL 开发的旗舰级落沙物理沙盒，模拟气压、速度、热力学与化学反应（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Bitburner](https://github.com/bitburner-official/bitburner-src) · 2026 | 使用 TypeScript 开发的赛博朋克编程题材增量 RPG 游戏（Apache-2.0 with Commons Clause）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [TripleA](https://github.com/triplea-game/triplea) · 2026 | 使用 Java 开发的开源回合制大战略与战棋游戏，配备活跃联机大厅（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [C-Dogs SDL](https://github.com/cxong/cdogs-sdl) · 2026 | 经典俯视角跑轰动作射击游戏，支持 4 人合作、死斗与上百个自定义战役（GPL-2.0 / BSD-2-Clause）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [FreeCol](https://github.com/FreeCol/freecol) · 2026 | 使用 Java 编写的开源回合制殖民策略游戏，支持多人联机与持续更新（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Stendhal](https://github.com/arianne/stendhal) · 2026 | 支持浏览器、Android 与桌面端的开源多人在线冒险 RPG（GPL-2.0+）。 | 工具与平台 | 代码开发 / 运行时 AI / 世界模型 / 发布 |
| [LinCity-NG](https://github.com/lincity-ng/lincity-ng) · 2026 | 主打可持续经济或飞船撤离双胜利路线的开源城市模拟游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Hedgewars](https://github.com/hedgewars/hw) · 2026 | 具备可破坏地形与在线多人对战的搞笑回合制炮击策略游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [OpenClonk](https://github.com/openclonk/openclonk) · 2026 | 融合挖掘、物理沙盒建造与多人对抗的 2D 动作游戏（ISC / CC-BY-SA）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Wyrmsun](https://github.com/andrettin/wyrmsun) · 2026 | 融合历史、神话与奇幻设定的深度开源即时战略游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Pingus](https://github.com/PIngus/pingus) · 2026 | 使用 C++23 与 SDL3 开发的开源企鹅救援益智平台游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Enigma](https://github.com/enigma-game/enigma) · 2026 | 受 Oxyd 启发的物理弹珠解谜游戏，内置超过 1,000 个原创手工关卡（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Frozen Bubble (Android)](https://github.com/videogameboy76/frozenbubbleandroid) · 2026 | 经典消除街机游戏《Frozen Bubble》的开源 Android 官方版本（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [FreeOrion](https://github.com/freeorion/freeorion) · 2026 | 开源回合制 4X 太空帝国与银河征服策略游戏（GPLv2 / CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 世界模型 / 发布 |
| [HyperRogue](https://github.com/zenorogue/hyperrogue) · 2026 | 屡获殊荣的非欧几里得双曲几何世界 Roguelike 游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 世界模型 / 发布 |
| [Pixel Dungeon](https://github.com/watabou/pixel-dungeon) · 2026 | Watabou 创作的经典 Java/libGDX 像素风开源 Roguelike 地牢游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [StepMania](https://github.com/stepmania/stepmania) · 2026 | 适用于家用与街机场景的跨平台开源舞蹈与节奏游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Athena Crisis](https://github.com/nkzw-tech/athena-crisis) · 2026 | 使用 TypeScript 开发的现代复古回合制战术策略游戏，采用开放核心许可（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Freeciv](https://github.com/freeciv/freeciv) · 2026 | 历史悠久的自由开源帝国建造回合制策略游戏桌面主仓（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Cataclysm: Bright Nights](https://github.com/cataclysmbn/Cataclysm-BN) · 2026 | Cataclysm 系列中更侧重流畅科幻玩法与精选模组生态的生存 Roguelike 分支（CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 世界模型 |
| [OpenHV](https://github.com/OpenHV/OpenHV) · 2026 | 基于 OpenRA 引擎构建的原创像素科幻即时战略游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Performous](https://github.com/performous/performous) · 2026 | 支持卡拉 OK、乐队演奏与舞蹈的多格式开源节奏游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Dust Racing 2D](https://github.com/juzzlin/DustRacing2D) · 2026 | 使用 Qt6/C++/OpenGL 编写的跨平台俯视角瓦片赛车游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [ITGmania](https://github.com/itgmania/itgmania) · 2026 | 面向街机与家用舞踏场景优化的 StepMania 5.1 社区分支（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Blobby Volley 2](https://github.com/danielknobe/blobbyvolley2) · 2026 | 经典街机排球游戏《Blobby Volley》的官方开源延续版，支持网络对战（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Astro Loop](https://github.com/PubDeer/astro-loop) · 2026 | 上架 F-Droid 的离线无广告 Android 开源 Roguelike 太空射击游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Simutrans](https://github.com/simutrans/simutrans) · 2026 | 跨平台开源交通运输与物流网络模拟经营游戏，已上架 Steam（Artistic-1.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Dead Ascend](https://github.com/larpon/DeadAscend) · 2026 | 使用 Qt/QML 与 JS 打造的手绘 2D 丧尸密室逃脱点击解谜冒险（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [OpenSoldat (Soldat 1.8 Remastered)](https://github.com/soldat/soldat) · 2026 | 由原作者开源释出的经典 2D 横版多人动作射击游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [LBreakoutHD](https://github.com/midzer/lbreakouthd) · 2026 | 支持 16:9 缩放并已移植至 WebAssembly 浏览器的开源打砖块街机游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [SnappyFrog](https://github.com/pierotofy/snappyfrog) · 2026 | 使用 Java/libGDX 打造的跨平台 8 位街机风格游戏（Apache-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [2048](https://github.com/gabrielecirulli/2048) · 2026 | Gabriele Cirulli 创作的标志性浏览器滑动数字合成益智游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Hextris](https://github.com/Hextris/hextris) · 2026 | 快节奏六边形旋转消除 HTML5 浏览器益智游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [UltraStar Deluxe](https://github.com/UltraStar-Deluxe/USDX) · 2026 | 支持最多六人同时欢唱的跨平台开源卡拉 OK 音乐游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [WarMUX](https://github.com/yeKcim/warmux) · 2026 | 以自由软件吉祥物为主角的经典 2D 回合制炮击策略游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Kobo Deluxe](https://github.com/olofson/kobodeluxe) · 2026 | 经典卷轴街机射击游戏 XKobo 的增强型 SDL/OpenGL 跨平台移植版（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Rocks'n'Diamonds](https://github.com/ArtsoftEntertainment/rocksndiamonds) · 2026 | 长期活跃的跨平台街机瓦片解谜游戏，支持多种经典引擎与 WebAssembly（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Tales of Maj'Eyal (T-Engine4)](https://github.com/pakoito/ToME---t-engine4) · 2026 | 驱动知名战术奇幻 Roguelike《马基埃亚尔的传说》的开源游戏与引擎（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Chromium B.S.U. (Web/WASM)](https://github.com/midzer/chromium-bsu) · 2026 | 移植至 WebAssembly 的快节奏街机纵版太空射击游戏（Artistic-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Lichess (lila)](https://github.com/lichess-org/lila) · 2026 | 免费无广告的开源在线国际象棋平台与可玩网页游戏（AGPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [BrowserQuest](https://github.com/mozilla/browserquest) · 2026 | Mozilla 打造的经典 HTML5/JavaScript 多人动作角色扮演网页游戏（MPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Sandspiel](https://github.com/maxbittker/sandspiel) · 2026 | 基于 Rust/WASM 与 WebGL 的创意元胞自动机落沙物理沙盒游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Cytopia](https://github.com/CytopiaTeam/Cytopia) · 2026 | 使用 C++ 与 SDL2 编写的复古像素等距视角城市建造游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [/tg/station (Space Station 13)](https://github.com/tgstation/tgstation) · 2026 | 长期维护的开源多人科幻空间站角色扮演模拟分支（AGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Open Surge](https://github.com/alemart/opensurge) · 2026 | 以兔子 Surge 为主角的复古 2D 平台跳跃游戏，内置 SurgeScript 模组系统（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Antimatter Dimensions](https://github.com/IvarK/AntimatterDimensionsSourceCode) · 2026 | 广受好评的浏览器增量放置游戏，拥有多层声望重置与数学成长体系（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Curse of War](https://github.com/a-nikolaev/curseofwar) · 2026 | 支持终端（ncurses）与 SDL 界面游玩的快节奏即时战略游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Chirperjax](https://github.com/SergiusIW/chirperjax) · 2026 | 使用 Rust 编写并编译为 WebAssembly/WebGL 的可玩 2D 平台跳跃游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Trimps](https://github.com/Trimps/Trimps.github.io) · 2026 | 长期运营的浏览器策略放置与增量 RPG，融合资源管理与战斗推进（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Seven Kingdoms: Ancient Adversaries (7kaa)](https://github.com/the3dfxdude/7kaa) · 2026 | 开源经典即时战略游戏《七大王国：古代敌手》，结合王国经营、谍报与战争（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [React Phaser Three Game](https://github.com/Aristona/react-phaser-three-game) · 2026 | 结合 React 界面、PhaserJS 渲染与 Three.js 特效的混合架构浏览器合成放置游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [The Mana World](https://github.com/themanaworld/tmwa-client-data) · 2026 | 历史悠久的开源 2D 奇幻 MMORPG 游戏世界与客户端数据仓库（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Candy Box 2](https://github.com/candybox2/candybox2.github.io) · 2026 | 标志性的 ASCII 字符界面浏览器冒险与增量 RPG，充满隐藏彩蛋（GPL-3.0-or-later）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Mighty Mike (Power Pete)](https://github.com/jorio/mightymike) · 2026 | Pangea Software 经典俯视角动作游戏《Mighty Mike》的现代跨平台移植版（CC-BY-NC-SA-4.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Bos Wars](https://github.com/OS2World/GAME-SDL-STRATEGY-BosWars) · 2026 | 采用动态速率经济系统的未来科幻即时战略游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Pixel Wheels](https://github.com/agateau/pixelwheels) · 2026 | 打磨精致的复古俯视角街机赛车游戏，支持 PC 与 Android/F-Droid（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Tux Football](https://github.com/P-EO/TuxFootball) · 2026 | 受经典俯视角足球游戏启发的 2D SDL 街机足球游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [IsoCity](https://github.com/victorqribeiro/isocity) · 2026 | 纯 JavaScript 打造的清爽等距视角城市建造沙盒网页游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Etterna](https://github.com/etternagame/etterna) · 2026 | 基于 StepMania 5 持续演进的跨平台社区键盘音游（MIT）。 | 工具与平台 | 代码开发 / 美术资产 / 运行时 AI / 发布 |
| [Cataclysm: The Last Generation](https://github.com/Cataclysm-TLG/Cataclysm-TLG) · 2026 | Cataclysm: DDA 的活跃分支，末世回合制生存 Roguelike 游戏（CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [FreeRCT](https://github.com/FreeRCT/FreeRCT) · 2026 | 使用 C++ 开发的开源游乐园经营与过山车模拟游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Project OutFox](https://github.com/TeamRizu/OutFox) · 2026 | 跨平台多模式节奏与音乐模拟游戏，涵盖 17 种游玩模式（Apache-2.0）。 | 工具与平台 | 代码开发 / 美术资产 / 运行时 AI / 发布 |
| [Two Hours One Life](https://github.com/twohoursonelife/OneLife) · 2026 | 多人文明建造生存游戏，每代玩家在两小时生命周期内接力合作（Public-Domain）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [DDRogue / PrincessRL / TraumaRL](https://github.com/flend/roguelike) · 2026 | 包含 DDRogue、PrincessRL 与 TraumaRL 三款原创开源 Roguelike 的合集仓库（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Clockwork Cat](https://github.com/patrickgh3/clockwork) · 2026 | Ludum Dare 27 第二名作品，精巧的 2D 解谜平台跳跃游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Mignosaurus](https://github.com/citronneur/mignosaurus) · 2026 | 使用 Rust 编写并编译至 WebAssembly 的原创可玩小游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Umoria (The Dungeons of Moria)](https://github.com/dungeons-of-moria/umoria) · 2026 | 启发了 Angband 与暗黑破坏神的历史级单人地牢 Roguelike《莫瑞亚地牢》（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [One Hour One Life](https://github.com/jasonrohrer/OneLife) · 2026 | Jason Rohrer 创作的知名多人生存与代际文明建造游戏（Public-Domain）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Race Into Space](https://github.com/raceintospace/raceintospace) · 2026 | 开源经典太空竞赛策略游戏，重现美苏登月竞争历史（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [My Keyboard is Full of Ants!](https://github.com/jeremycryan/LD56) · 2026 | Ludum Dare 56 综合第一名作品，在键盘键帽上展开的创意打字动作游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Numpty Physics](https://github.com/thp/numptyphysics) · 2026 | 基于 Box2D 的蜡笔手绘物理涂鸦解谜游戏，内置关卡编辑器（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Micropolis](https://github.com/SimHacker/micropolis) · 2026 | 经典城市模拟游戏初代源码的开源释出版《Micropolis》（GPL）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Allostasis Game](https://github.com/sandboxnu/allostasis-game) · 2026 | SandboxNU 开发的开源生存与系统平衡主题浏览器游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Phaser 3 Platform Game](https://github.com/ncpleslie/PlatformGame) · 2026 | 基于 Phaser 3 构建并托管于 GitHub Pages 的可玩 2D 浏览器平台游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [VVVVVV](https://github.com/TerryCavanagh/VVVVVV) · 2026 | Terry Cavanagh 打造的标志性独立重力翻转解谜平台游戏开源版（Custom-NC）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Godot Open RPG](https://github.com/gdquest-demos/godot-open-rpg) · 2026 | GDQuest 基于 Godot 打造的完整可玩回合制 JRPG 开源项目（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Javascript Racer](https://github.com/jakesgordon/javascript-racer) · 2026 | Jake Gordon 使用 HTML5 Canvas 打造的 OutRun 风格伪 3D 街机赛车游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Particle Clicker](https://github.com/particle-clicker/particle-clicker) · 2026 | CERN Webfest 2014 诞生的粒子物理题材增量浏览器游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Godot 2D Builder](https://github.com/gdquest-demos/godot-2d-builder) · 2026 | GDQuest 基于 Godot 制作的可玩 2D 工厂自动化与基地建造模拟游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [HTML5 Asteroids](https://github.com/dmcinnes/HTML5-Asteroids) · 2026 | Doug McInnes 使用纯 JavaScript Canvas 制作的矢量太空街机射击游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Aquaria (Open Source Edition)](https://github.com/AquariaOSE/Aquaria) · 2026 | IGF 大奖获奖水下探索动作冒险游戏《Aquaria》的社区强化开源版（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Classic Pool Game](https://github.com/henshmi/Classic-Pool-Game) · 2026 | 基于 HTML5 Canvas 的 8 球台球游戏，支持本地双人对战与 AI 陪练（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Valyria Tear](https://github.com/ValyriaTear/ValyriaTear) · 2026 | 受 16 位时代经典启发的开源 2D JRPG，采用战术 ATB 战斗与原创剧情（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [The House Game](https://github.com/arturkot/the-house-game) · 2026 | HTML5/JavaScript 开发的浏览器点击解谜冒险游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Room for Change](https://github.com/antionio/game-off-2013) · 2026 | GitHub Game Off 2013 参赛 Java 作品，主打地牢房间旋转移位的解谜动作游戏（Apache-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [FreeGish](https://github.com/freegish/freegish) · 2026 | 软体物理平台解谜游戏《Gish》的自由开源 SDL2 版本（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [ManaPlus](https://github.com/ManaPlus/ManaPlus) · 2026 | 支持 Evol Online、The Mana World 等多款开源 2D MMORPG 的高级游戏客户端（GPL-2.0+）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Dead Valley](https://github.com/dmcinnes/dead-valley) · 2026 | Doug McInnes 制作的 HTML5 俯视角沙漠漂移驾驶动作沙盒（CC-BY-NC-4.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Source of Tales](https://github.com/tales/sourceoftales) · 2026 | 使用 Lua 脚本与手工像素美术打造的 2D 开源奇幻 RPG（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [JSkat](https://github.com/b0n541/jskat) · 2026 | 传统德国吃墩卡牌游戏 Skat 的全功能开源实现（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [LaserKombat](https://github.com/sharkwouter/laserkombat) · 2026 | 以激光反射与镜面布局为核心的网格战术解谜游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Znax](https://github.com/joyrider3774/Znax) · 2026 | 使用 C++ 编写的街机矩形匹配消除益智游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [StarMines: The Next Generation](https://github.com/jkarjala/starmines-tng) · 2026 | 使用 Scala 开发的太空雷区街机游戏，结合推力物理与排雷挑战（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Uncaved (GMTK Game Jam)](https://github.com/rbaltrusch/uncaved-gmtk) · 2026 | GMTK Game Jam 独立参赛游戏作品，开放 MIT 许可玩法源码（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [The Secret Chronicles of Dr. M.](https://github.com/Secretchronicles/TSC) · 2026 | 开源 2D 横版卷轴平台跳跃游戏，内置脚本化关卡编辑器（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Mewsterpiece](https://github.com/js13kGames/mewsterpiece) · 2026 | js13kGames 2025 参赛休闲浏览器游戏，在严格 13KB 体积内构建完整体验（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Unknown Horizons (Godot Port)](https://github.com/unknown-horizons/godot-port) · 2026 | 使用 Godot 重写的开源等距视角经济殖民与即时战略游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [PyChess](https://github.com/pychess/pychess) · 2026 | 功能丰富的跨平台桌面国际象棋游戏，内置引擎与在线对弈支持（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Anti-mine](https://github.com/lucasnlm/antimine-android) · 2026 | 面向 Android 的极简现代风格扫雷逻辑解谜游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [PyChess Variants](https://github.com/pychess/pychess-variants) · 2026 | 支持将棋、象棋、Crazyhouse、Makruk 等多种棋类变体的开源在线平台（AGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Hypnagonia](https://github.com/db0/hypnagonia) · 2026 | 受《杀戮尖塔》启发的梦境题材 Roguelite 卡牌构筑游戏（AGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Bounce Back](https://github.com/js13kGames/bounce-back) · 2026 | js13kGames 2019 亚军作品，回旋镖动作 Roguelite 游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [The Neatness](https://github.com/js13kGames/the-neatness) · 2026 | js13kGames 2022 Top 13 获奖作品，采用 DDA 光线投射的画线解谜冒险（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Super Castle Game](https://github.com/js13kGames/super-castle-game) · 2026 | js13kGames 2023 Top 13 获奖作品，13 世纪中世纪城堡建造管理益智游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Robin of Thirteensley](https://github.com/js13kGames/robin-of-thirteensley) · 2026 | js13kGames 2023 Top 13 获奖作品，复古卡带风 Canvas 2D + WebGL 滤镜冒险游戏（ISC）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Erase the Secret](https://github.com/Luke-Parker1/Game-Off-2024) · 2026 | GitHub Game Off 2024 荣誉提名作品，主打瞬移冲刺的特工动作游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Polygone - Trust Not Found](https://github.com/js13kGames/polygone-trust-not-found) · 2026 | js13kGames 2020 官方参赛作品，在 13KB 内探索信任与网络谜题（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Hauberk](https://github.com/munificent/hauberk) · 2026 | 使用 Dart 编写的浏览器 ASCII 风格 Roguelike 地牢探索游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [space-shooter.c](https://github.com/tsherif/space-shooter.c) · 2026 | 仅用平台原生库与 WebGL/OpenGL、以 C11 编写的跨平台俯视角太空射击游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Tuxemon](https://github.com/Tuxemon/tuxemon) · 2026 | 开源 2D 怪物对战 RPG，内置 393 种怪物、274 种技能与 Tiled 地图（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [2048 Android](https://github.com/uberspot/2048-android) · 2026 | 广受欢迎的离线开源 Android 版 2048 数字合成益智游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [OpenCiv3](https://github.com/C7-Game/OpenCiv3) · 2026 | 基于 C# 与 Godot 开发的开源回合制文明策略游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [LambdaHack](https://github.com/LambdaHack/LambdaHack) · 2026 | 使用 Haskell 编写的战术 ASCII Roguelike 地牢游戏，支持桌面与 Web（BSD-3-Clause）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Project Porcupine](https://github.com/teamporcupine/projectporcupine) · 2026 | 使用 C# 与 Lua 打造的开源 2D 空间站基地建造模拟游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Witch Blast](https://github.com/Cirrus-Minor/witchblast) · 2026 | 快节奏 2D Roguelite 地牢射击游戏，包含程序化房间与法术组合（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Secret Maryo Chronicles](https://github.com/FluXy/SMC) · 2026 | 经典开源 2D OpenGL 平台跳跃游戏，含丰富关卡、道具与内置编辑器（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Retrohaunt](https://github.com/DennisBengs/retrohaunt) · 2026 | js13kGames 2019 综合第三名作品，时间循环题材侦探解谜冒险（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Dwarfs: There and Back Again](https://github.com/js13kGames/dwarfs-there-and-back-again) · 2026 | js13kGames 2019 第八名获奖作品，精巧的浏览器冒险策略游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [nano-wirebot](https://github.com/js13kGames/nano-wirebot) · 2026 | js13kGames 2019 第九名获奖作品，紧凑的浏览器解谜动作游戏（ISC）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Packabunchas](https://github.com/MattiaFortunati/packabunchas) · 2026 | js13kGames 2021 综合第六名作品，画风可爱的太空装箱空间解谜游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Black Hole Square](https://github.com/Quinten/black-hole-square) · 2026 | js13kGames 2021 综合第九名作品，支持触控的 PWA 太空益智游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [SHUTTLEDECK](https://github.com/arikwex/space-js13k2021) · 2026 | js13kGames 2021 综合第十一名作品，太空题材浏览器卡牌构筑游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [First Contact](https://github.com/mvasilkov/space2021) · 2026 | js13kGames 2021 综合第十二名作品，太空叙事浏览器游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [OpenSkyscraper](https://github.com/fabianschuiki/OpenSkyscraper) · 2026 | 使用 C++ 编写的开源摩天大楼建造与垂直模拟经营游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [CHOCH](https://github.com/kostik1337/CHOCH) · 2026 | js13kGames 2020 季军作品，CRT 着色器风格的服务器潜行入侵游戏（WTFPL）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Stolen Sword](https://github.com/chiaogu/stolen-sword) · 2026 | js13kGames 2020 第五名作品，支持桌面与移动端的单指操作动作平台游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [The Last Spartan](https://github.com/ferronsays/js13k-TheLastSpartan) · 2026 | js13kGames 2020 第六名作品，古斯巴达题材街机砍杀生存游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [FOURFOLD](https://github.com/rottencandy/js13k2020) · 2026 | js13kGames 2020 第七名作品，配备程序化星空着色器与 ZzFX 音效的极简解谜平台（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Highway 404](https://github.com/herebefrogs/highway-404) · 2026 | js13kGames 2020 第九名作品，以 HTTP 状态码为主题的间谍车高速竞速游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Connection](https://github.com/fedetibaldo/connection-js13kgames2020) · 2026 | js13kGames 2020 第十七名作品，含街机模式的图案匹配瓷砖解谜游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Sojuz 404](https://github.com/markusfisch/Sojuz404) · 2026 | js13kGames 2020 第十八名作品，复古太空题材点击解谜冒险游戏（Unlicense）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Norman the Necromancer](https://github.com/danprince/norman-the-necromancer) · 2026 | js13kGames 2022 季军作品，基于 TypeScript 的死灵法术战术对战与 Boss 战游戏（Unlicense）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Infernal Throne](https://github.com/js13kGames/infernal-throne) · 2026 | js13kGames 2022 第八名作品，打磨精致且支持手柄的迷你类银河恶魔城动作平台（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [The Raising Fighting Spirits](https://github.com/IgorFIE/theraisingfightingspirits) · 2026 | js13kGames 2022 第十二名作品，与死神交锋的策略卡牌对战游戏（ISC）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Merlin vs Alfonso](https://github.com/js13kGames/merlin-vs-alfonso) · 2026 | js13kGames 2023 亚军作品，等距视角国际象棋灵感中世纪解谜策略游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Tiny Yurts](https://github.com/burntcustard/tiny-yurts) · 2026 | js13kGames 2023 第四名作品，受《迷你高速》启发的 SVG 路径规划策略游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Cockatrice](https://github.com/Cockatrice/Cockatrice) · 2026 | 跨平台开源虚拟桌面平台，用于在线游玩多人集换式卡牌游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [KeeperRL](https://github.com/miki151/keeperrl) · 2026 | 结合地下城建造、部下指挥与回合制地牢探索的原创 Roguelike RPG（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Techmino](https://github.com/26F-Studio/Techmino) · 2026 | 原创功能丰富的下落式方块益智游戏，支持自定义旋转系统与多种模式（LGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [beatoraja](https://github.com/exch-bms2/beatoraja) · 2026 | 使用 Java 与 libGDX 构建的跨平台开源 BMS/bmson 音游（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Kandria](https://github.com/Shirakumo/kandria) · 2026 | 使用 Common Lisp 开发并已在 Steam 商业发行的原创末世 2D 动作 RPG（Zlib）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [PySolFC](https://github.com/PySolFC/PySolFC) · 2026 | 收录超过 1,000 种纸牌接龙与耐心游戏玩法的开源综合合集（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Swarm Simulator](https://github.com/swarmsim/swarm) · 2026 | 以培育庞大虫群跨星际扩张为主题的原创浏览器增量策略游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Massive Decks](https://github.com/Lattyware/massivedecks) · 2026 | 支持 PC、移动端与 Chromecast 浏览器游玩的开源在线喜剧派对卡牌游戏（AGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [IVAN (Iter Vehemens ad Necem)](https://github.com/Attnam/ivan) · 2026 | 以深度身体部位模拟、材质物理与黑色幽默闻名的图形化 Roguelike RPG（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [The Evolution of Trust](https://github.com/ncase/trust) · 2026 | 屡获殊荣的交互式博弈论游戏体验，通过可玩的重复囚徒困境回合探索合作、背叛与信任。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Duelyst (Open Source)](https://github.com/open-duelyst/duelyst) · 2026 | 开源战术数字集换式卡牌游戏，结合网格回合制小队战斗与深度卡组构筑。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Friday Night Funkin'](https://github.com/FunkinCrew/Funkin) · 2026 | 源自 Ludum Dare 47 的原创节奏游戏，拥有鲜活手绘动画、每周音乐对决与庞大 Mod 生态。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [We Become What We Behold](https://github.com/ncase/wbwwb) · 2026 | 短小精悍的讽刺向浏览器游戏，通过实时镜头捕捉新闻周期、病毒式愤怒与社会反馈循环。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Parable of the Polygons](https://github.com/ncase/polygons) · 2026 | 可玩的交互式模拟，展示微小的个体偏好如何演化出大规模群体隔离现象。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Tanks of Freedom](https://github.com/w84death/Tanks-of-Freedom) · 2026 | 独立等距像素风回合制策略游戏，包含 32 色手工精灵、战役地图与内置地图编辑器。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Nothing To Hide](https://github.com/ncase/nothing-to-hide) · 2026 | 公有领域潜行原型与叙事游戏，玩家通过操控监控摄像头视线来推进关卡。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Unitystation](https://github.com/unitystation/unitystation) · 2026 | 社区驱动的独立多人科幻空间站角色扮演游戏，在 Unity 中重构经典 Space Station 13 玩法。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Starship Olympics](https://github.com/notapixelstudio/starship-olympics) · 2026 | 快节奏 1–4 人本地派对游戏，飞船在 20 余个俯视角竞技小游戏中用单键操作展开对决。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Baystation 12](https://github.com/Baystation12/Baystation12) · 2026 | 长期维护的重度角色扮演科幻飞船模拟分支，拥有深度的医疗、工程与大气系统。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Goonstation](https://github.com/goonstation/goonstation) · 2026 | 喜剧风格突出的多人太空站沙盒游戏，以精巧的化学系统、街机彩蛋与混乱涌现玩法闻名。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Synergism](https://github.com/Pseudo-Corp/SynergismOfficial) · 2026 | 层次丰富的增量放置游戏，拥有复合声望系统、挑战模式与严密的数学成长曲线。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Gish (Open Source)](https://github.com/blinry/gish) · 2026 | 以一团软体沥青球为主角的获奖物理平台跳跃游戏，原由 Cryptic Sea 与 Edmund McMillen 创作。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [ROTA: Bend Gravity](https://github.com/HarmonyHoney/ROTA) · 2026 | 重力翻转方块解谜平台游戏，已登陆 Steam、itch.io、Flatpak、Android 与 Web。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Coming Out Simulator 2014](https://github.com/ncase/coming-out-simulator-2014) · 2026 | 半自传体叙事对话游戏，每一次对话选择都会被记住并改写后续剧情。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Worlds Upon The Wind](https://github.com/max99x/wutw-public) · 2026 | 融入日本古典美术风格的和平向 Roguelite 卡牌构筑游戏，以 CC0-1.0 释出至公有领域。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Abuse (1996 SDL2 Port)](https://github.com/antrad/Abuse_1996) · 2026 | Crack dot Com 于 1996 年推出的经典横版鼠标瞄准射击动作游戏，已移植至 SDL2 与 OpenGL。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [0h n0](https://github.com/Q42/0hn0) · 2026 | 由 Q42 开发的极简风格浏览器逻辑解谜游戏，带数字的蓝点必须看到对应数量的同色格子。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Minilens](https://github.com/KOBUGE-Games/minilens) · 2026 | 可爱的解谜平台游戏，主角是一台在末世地球清理放射性桶并收集植物的清洁机器人。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [A/B Street](https://github.com/a-b-street/abstreet) · 2026 | 基于真实 OpenStreetMap 城市数据的城市规划与交通模拟游戏，可重新设计自行车道、公交与步行街道。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Robocode](https://github.com/robo-code/robocode) · 2026 | 经典编程对战游戏，玩家使用 Java 或 Kotlin 编写自主机器人坦克在实时竞技场中作战。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Wolfcha](https://github.com/oil-oil/wolfcha) · 2026 | AI 原生狼人杀社交推理游戏，1 名人类玩家可与 8–12 位由 LLM 驱动、带记忆与欺骗能力的角色同桌对局。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Habitat](https://github.com/Museum-of-Art-and-Digital-Entertainment/habitat) · 2026 | 1986 年 Lucasfilm Games 为 Commodore 64 与 QuantumLink 打造的开创性图形 MMORPG，现已作为开源项目修复保存。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [orb.farm](https://github.com/MaxBittker/orb.farm) · 2026 | 基于浏览器的封闭水生生态模拟游戏，玩家在玻璃瓶中平衡沙子、水、藻类、水草、水蚤、细菌与金鱼。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Mr. Rescue](https://github.com/SimonLarsen/mrrescue) · 2026 | 街机风格 2D 消防动作游戏，玩家冲入燃烧建筑扑灭火焰并营救受困平民。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Cortex Command Community Project](https://github.com/cortex-command-community/Cortex-Command-Community-Project) · 2026 | 社区维护的《Cortex Command》整合版，是一款物理驱动的 2D 科幻战术射击与可破坏地形沙盒游戏。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Robocode Tank Royale](https://github.com/robocode-dev/tank-royale) · 2026 | Robocode 的新一代多语言继任者，允许用 Java、Python、C# 等语言编写的机器人在实时竞技场对战。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Emberwind](https://github.com/operasoftware/Emberwind) · 2026 | TimeTrap AB 奇幻独立平台跳跃游戏《Emberwind》的官方 HTML5/Canvas 浏览器移植版。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Anuto](https://github.com/mjaun/android-anuto) · 2026 | 面向 Android 的手绘风开源塔防游戏，具备深度的升级树、索敌策略与提前刷波奖励。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Galaxy of Drones](https://github.com/galaxyofdrones/galaxyofdrones) · 2026 | 开源多人浏览器太空策略游戏，结合星球资源管理、贸易与舰队战争。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Classic Blades of Exile](https://github.com/calref/cboe) · 2026 | Spiderweb Software 1997 年经典回合制奇幻 RPG 与剧本编辑器《Blades of Exile》的社区维护开源版。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Open Realm of Stars](https://github.com/tuomount/Open-Realms-of-Stars) · 2026 | 回合制 4X 太空策略游戏，包含星舰设计、行星殖民、外交与战术舰队战斗。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [ArchaicQuest II](https://github.com/ArchaicQuest/ArchaicQuest-II) · 2026 | 可在浏览器中游玩的多人文字 RPG/MUD 游戏，基于 C#/.NET 与 Angular 构建，支持任务、战斗、合成与世界建造。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Glider PRO](https://github.com/softdorothy/GliderPRO) · 2026 | John Calhoun 打造的经典横版纸飞机街机游戏，乘着出风口气流穿梭房间（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Cendric](https://github.com/tizian/Cendric2) · 2026 | 融合法术构筑平台跳跃、分支 NPC 任务与背包系统的 2D RPG 平台游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [The Wisdom and/or Madness of the Crowds](https://github.com/ncase/crowds) · 2026 | Nicky Case 创作的交互式浏览器游戏与网络科学模拟，探索传播、从众与群体智慧（CC0-1.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [DungeonRush](https://github.com/rapiz1/DungeonRush) · 2026 | 使用 C 与 SDL2 编写的贪吃蛇灵感快节奏地牢街机游戏，支持本地多人（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [TetraForce](https://github.com/loudsmilestudios/TetraForce) · 2026 | 使用 Godot 与 GDScript 构建的 2D 多人动作冒险 RPG（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Koi Farm](https://github.com/jobtalle/Koi) · 2026 | 使用 JavaScript 打造的舒缓程序化锦鲤繁育与池塘模拟游戏（Apache-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [2D Platformer Hunter](https://github.com/ta-david-yu/2D-Platformer-Hunter) · 2026 | 使用 C++ 编写的 2D 探索与战斗平台跳跃游戏，操作响应灵敏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Godot 2D Space Game](https://github.com/gdquest-demos/godot-2d-space-game) · 2026 | GDQuest 基于 Godot 开发的完整 2D 太空探索、采矿与飞船升级游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Brain/Out](https://github.com/desertkun/brainout) · 2026 | 已在 Steam 上线的免费 2D 多人军事射击游戏，支持武器配置与可破坏场景（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Destination Sol](https://github.com/MovingBlocks/DestinationSol) · 2026 | 基于 Java 与 libGDX 的快节奏 2D 街机太空射击与行星探索游戏（Apache-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Liberation Circuit](https://github.com/linleyh/liberation-circuit) · 2026 | Linley Henzell 打造的即时战略与编程游戏，玩家设计战斗单位并编写行为脚本（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Lexica](https://github.com/lexica/lexica) · 2026 | 上架 F-Droid 与 Google Play 的开源 Android 单词拼图解谜游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [M.A.R.S. - a ridiculous shooter](https://github.com/thelaui/M.A.R.S.) · 2026 | 拥有绚丽粒子特效与引力异常机制的快节奏 2D 物理太空射击游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Andor's Trail](https://github.com/AndorsTrailRelease/andors-trail) · 2026 | 面向 Android 的任务驱动单人奇幻 Roguelike 地牢探索 RPG（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Principia](https://github.com/Bithack/principia) · 2026 | 融合电子电路、机械传动、机器人编程与解谜的 2D 物理沙盒建造游戏（BSD-3-Clause）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Lix](https://github.com/SimonN/LixD) · 2026 | 受《旅鼠》启发的多人益智游戏，内置 700 余个单人关卡与关卡编辑器（CC0-1.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Cataclysm (original)](https://github.com/Whales/Cataclysm) · 2026 | Whales 创作的原版末世生存 Roguelike《Cataclysm》，是 CDDA 与众多分支的源头（CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Bastet](https://github.com/fph/bastet) · 2026 | 用 C++ 编写的“恶意”下落方块游戏，会通过算法专门挑选最不利于你的方块（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Open Hexagon](https://github.com/vittorioromeo/SSVOpenHexagon) · 2026 | 上架 Steam 且支持 Lua 脚本自定义关卡的高速街机反应躲避游戏（AFL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Wagic, the Homebrew](https://github.com/WagicProject/wagic) · 2026 | 跨平台 C++ 可定制集换式卡牌游戏与 AI 对手，支持 Android、iOS、PSP 与桌面（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Remixed Dungeon](https://github.com/NYRDS/remixed-dungeon) · 2026 | 基于《Pixel Dungeon》扩充的开源 Roguelike RPG，新增英雄职业与多层迷宫（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Alien Invasion](https://github.com/cykod/AlienInvasion) · 2026 | 支持桌面与移动端触控的经典 HTML5 Canvas 纵版太空射击游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Open Flood](https://github.com/GunshipPenguin/open_flood) · 2026 | 无广告的清爽开源 Android 色彩填充益智游戏，支持自定义棋盘大小与配色（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Legend of Lua](https://github.com/challacade/legend-of-lua) · 2026 | 使用 Lua 与 LÖVE2D 构建的轻量级开源 2D 动作冒险 RPG（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [DynaDungeons](https://github.com/akien-mga/dynadungeons) · 2026 | 基于 Godot 引擎制作的开源经典炸弹人风格多人竞技游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Towns](https://github.com/supermalparit/Towns) · 2026 | 结合城镇经营与地下城冒险元素的开源沙盒模拟游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Dolphin Island 2](https://github.com/janmarcano/Dolphin-Island-2) · 2026 | 画风清新的开源 2D 横版跳跃冒险游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Frozen Bubble](https://github.com/kthakore/frozen-bubble) · 2026 | 经典的开源泡泡龙街机消除游戏，支持双人对抗与联机（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Bintris](https://github.com/Lallassu/bintris) · 2026 | 将俄罗斯方块与二进制数字解谜相结合的开源创意益智游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Madness Interactive Reloaded](https://github.com/studio-minus/madness-interactive-reloaded) · 2026 | 致敬经典 Flash 火柴人射击的开源现代化重制与扩展项目（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [1255 Burgomaster](https://github.com/Areso/1255-burgomaster) · 2026 | 中世纪题材开源文字与面板策略城镇经营游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Ending](https://github.com/st33d/Ending) · 2026 | 极简硬核的开源回合制地牢解谜 Roguelike 游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Mountaincore](https://github.com/rossturner/mountaincore) · 2026 | 受《矮人要塞》启发的开源等距视角殖民地建设模拟游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [SDL Sopwith](https://github.com/fragglet/sdl-sopwith) · 2026 | 经典复古双翼机横向卷轴空战射击游戏的 SDL 开源移植版（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Shadow of the Wyrm](https://github.com/prolog/shadow-of-the-wyrm) · 2026 | 拥有丰富职业、法术与世界观设定的开源传统 Roguelike RPG（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [l'Abbaye des Morts](https://github.com/nevat/abbayedesmorts-gpl) · 2026 | 致敬 ZX Spectrum 黄金时代的开源复古 8-bit 横版平台动作游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Mr. Snuggles Dungeon Adventure](https://github.com/unklnik/mr_snuggles_dungeon_adventure) · 2026 | 轻松可爱的开源 2D 像素地牢探险与动作解谜游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Planet Blupi](https://github.com/blupi-games/planetblupi) · 2026 | 经典的开源等距视角益智策略与村庄建造游戏《Planet Blupi》（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Steam Sky](https://github.com/thindil/steamsky) · 2026 | 蒸汽朋克题材开源飞艇探索、贸易与战术 Roguelike 游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [TECHMANIA](https://github.com/techmania-team/techmania) · 2026 | 使用 Unity 打造的开源跨平台下落与扫描线节奏音游（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [City of the Damned](https://github.com/gwathlobal/CotD) · 2026 | 暗黑哥特风开源回合制生存恐怖 Roguelike 游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Bitty Knight](https://github.com/unklnik/bitty_knight) · 2026 | 精致迷你像素风的开源动作平台闯关小游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Half-Earth Socialism](https://github.com/frnsys/half_earth) · 2026 | 基于全球气候与经济模型的开源生态政策策略模拟网页游戏（AGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [.Forty-Five](https://github.com/blueUserRed/forty-five) · 2026 | 西部牛仔主题开源回合制卡牌构筑与左轮装弹战术游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Curvytron](https://github.com/Curvytron/curvytron) · 2026 | 支持多人在同一屏幕或在线对战的开源 HTML5 曲线贪吃蛇竞技游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Death and Taxes](https://github.com/oakwarrior/DeathAndTaxes) · 2026 | 扮演死神审核生死簿决定命运走向的开源叙事模拟游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Stealth Roguelike (kiedtl)](https://github.com/kiedtl/roguelike) · 2026 | 注重潜行视野与回合制战术规避的开源极简风 Roguelike（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Gooboo](https://github.com/Tendsty/gooboo) · 2026 | 涵盖采矿、农业、炼金与战斗等多系统的开源浏览器深度放置游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Shmup (Phaser)](https://github.com/Chmood/shmup) · 2026 | 基于 Phaser 框架打造的开源横版弹幕飞行射击网页游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Bitfighter](https://github.com/bitfighter/bitfighter) · 2026 | 快节奏开源 2D 太空飞船多人竞技动作射击游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Stuntcat](https://github.com/pygame/stuntcat) · 2026 | 由 Pygame 社区联合开发的开源街机杂技表演小游戏（LGPL-2.1）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Children of Ur](https://github.com/ChildrenOfUr/coUclient) · 2026 | 基于已关停经典网游《Glitch》遗产复活的开源 2D 社交探索 MMORPG（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [CivClicker](https://github.com/deathraygames/civ-clicker) · 2026 | 早期经典的开源文明发展点击与资源管理网页增量游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Azimuth](https://github.com/mdsteele/azimuth) · 2026 | 以深海探索与非线性大地图为核心的开源类银河战士恶魔城射击游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Enchanted Fortress](https://github.com/subchannel13/EnchantedFortress) · 2026 | 结合塔防与回合制战棋元素的开源奇幻策略游戏（LGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Maelstrom](https://github.com/libsdl-org/Maelstrom) · 2026 | 经典小行星避障射击游戏《Maelstrom》的官方 SDL 开源移植版本（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Shark Game](https://github.com/Cirrial/SharkGame) · 2026 | 海洋题材开源文字增量与水下生态帝国模拟网页游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Epicinium](https://github.com/abunchofhacks/Epicinium) · 2026 | 强调环境破坏代价的开源回合制策略战争游戏（AGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Savage Wheels](https://github.com/kenamick/savagewheels) · 2026 | 俯视角复古风格开源 2D 载具碰撞与竞速战斗游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Ardentryst](https://github.com/ardentryst/ardentryst) · 2026 | 采用独特手绘美术风格与回合制战斗的开源奇幻动作 RPG（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Li-Ri](https://github.com/petitlapin/Li-Ri) · 2026 | 以收集木制小火车车厢为核心的开源益智街机游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Hurrican](https://github.com/NebuPookins/hurrican) · 2026 | 受《Turrican》系列启发的经典开源横版跑轰平台射击游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Deer Portal](https://github.com/deerportal/deerportal) · 2026 | 融合四季循环、骰子运气与网格探索的开源独立桌面策略电子游戏（zlib）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Argentum Online Web](https://github.com/dcatanzaro/argentumonlineweb-servidor) · 2026 | 拉美经典 MMORPG《Argentum Online》的开源网页版服务端与生态项目（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Liquid War 5](https://github.com/ufoot/liquidwar5) · 2026 | 玩家操控数千流体粒子群实时涌动吞噬对手的开源创意战略游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Isleward](https://github.com/hayate891/isleward) · 2026 | 开源浏览器端 Roguelike 多人在线角色扮演游戏（AGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Me and My Shadow](https://github.com/acmepjz/meandmyshadow) · 2026 | 通过录制并回放影子行动协同机关解谜的开源 2D 平台游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Zanthor](https://github.com/pygame/zanthor) · 2026 | 操控蒸汽朋克巨型机器人横扫城堡的开源 2D 破坏动作游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [PlanetCon](https://github.com/dftec-es/planetcon) · 2026 | 极简风开源星球占领与舰队调配即时战略小游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Peg-E](https://github.com/gottcode/peg-e) · 2026 | 经典的开源桌面单人跳棋（孔明棋）逻辑益智游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Spectral Horn](https://github.com/js13kGames/spectral-horn) · 2026 | 参与 js13kGames 2026 的开源 13KB 极简网页游戏《Spectral Horn》（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Catculus](https://github.com/anttihaavikko/catculus) · 2025 | js13kGames 2025 参赛开源网页解谜小游戏《Catculus》（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Bevy Jam 5 Bullet Heaven](https://github.com/robertdodd/bevy_jam_5) · 2024 | 参与 Bevy Jam 5 的开源幸存者风格弹幕割草游戏（MIT OR Apache-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [GGJ2026 (Cynichill)](https://github.com/Cynichill/GGJ2026) · 2026 | Global Game Jam 2026 参赛开源独立游戏作品（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [The Stopbuck (GMTK 2025)](https://github.com/elliotfontaine/gmtk-2025-submission) · 2025 | GMTK Game Jam 2025 参赛开源游戏《The Stopbuck》（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [LD57-Game (HugoEnzo)](https://github.com/HugoEnzo/LD57-Game) · 2025 | Ludum Dare 57 参赛开源独立游戏作品（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Algorithm Tower](https://github.com/Obidoe/GameOff2025) · 2025 | GitHub Game Off 2025 参赛开源策略/塔防游戏《Algorithm Tower》（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Godot Wild Jam 26: Bloodbath (leovct/games)](https://github.com/leovct/games) · 2024 | 使用 Godot 开发的 Godot Wild Jam 26 开源动作游戏《Bloodbath》（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Quiet Grid](https://github.com/lendl/quiet-grid) · 2026 | 极简安静风格的开源网格逻辑解谜游戏《Quiet Grid》（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Solaris](https://github.com/solaris-games/solaris) · 2024 | 开源浏览器端慢节奏异步多人 4X 太空大战略游戏《Solaris》（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Fields of Everplast](https://github.com/WraithWinterly/Fields-of-Everplast) · 2022 | 开源奇幻题材策略/模拟独立游戏《Fields of Everplast》（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Rider From Outer Space](https://github.com/juan-burtet/RiderFromOuterSpace) · 2024 | 复古太空题材开源横版/街机冒险射击游戏《Rider From Outer Space》（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Tiny Crate](https://github.com/HarmonyHoney/tiny_crate) | 使用 Godot 3.6 开发的公有领域精准投箱解谜平台游戏（Unlicense）。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 运行时 AI / 发布 |
| [SNKRX](https://github.com/a327ex/SNKRX) · 2026 | 融合贪吃蛇编队与自动走棋构筑的快节奏开源街机 Roguelite（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Angband](https://github.com/angband/angband) · 2026 | 历史悠久的开源传统回合制地牢爬行 Roguelike 游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Zemeroth](https://github.com/ozkriff/zemeroth) · 2026 | 使用 Rust 开发的极简风开源回合制六边形战术策略游戏（MIT OR Apache-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Evolve Idle](https://github.com/pmotschmann/Evolve) · 2026 | 基于浏览器的深度开源文明演化与增量放置策略游戏（MPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Suroi](https://github.com/HasangerGames/suroi) · 2026 | 使用 TypeScript 构建的开源浏览器 2D 俯视角大逃杀射击游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Roboden](https://github.com/quasilyte/roboden-game) · 2026 | 使用 Go 与 Ebitengine 打造的开源非传统即时战略游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Endgame: Singularity](https://github.com/singularity/singularity) · 2026 | 扮演初生人工智能躲避人类侦测并实现进化的开源策略模拟游戏（GPL-2.0+ / CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Space Company](https://github.com/sparticle999/SpaceCompany) · 2026 | 基于浏览器的开源太空题材增量资源管理与星际建设游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Burning Knight](https://github.com/egordorichev/BurningKnight) · 2026 | 快节奏像素风开源动作 Roguelike 地牢游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [AAAAXY](https://github.com/divVerent/aaaaxy) · 2026 | 采用非线性非欧几里得空间设计的开源 2D 精准平台解谜游戏（Apache-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [X-Moto](https://github.com/xmoto/xmoto) · 2026 | 经典的开源 2D 物理横版越野摩托特技挑战游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [A Key(s) Path](https://github.com/geegaz/A-Key-s-Path) · 2026 | 围绕钥匙与逻辑门互动展开的开源极简风益智解谜游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Canabalt (HaxeFlixel)](https://github.com/ninjamuffin99/canabalt-hf) · 2026 | 经典一鍵跑酷游戏《Canabalt》的 HaxeFlixel 开源移植版本（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Word War vi](https://github.com/smcameron/wordwarvi) · 2026 | 致敬复古街机的开源横向卷轴太空射击游戏（GPL-2.0+ / CC-BY）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [osu!](https://github.com/ppy/osu) · 2026 | 全球知名的开源免费音乐节奏游戏《osu!》现代 Lazer 客户端（MIT）。 | 工具与平台 | 代码开发 / 美术资产 / 运行时 AI / 发布 |
| [GearHead Caramel](https://github.com/jwvhewitt/gearhead-caramel) | 开源机甲题材回合制 Roguelike 角色扮演游戏《GearHead》续作（Apache-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [OpenNotrium](https://github.com/verhoevenv/OpenNotrium) | 开源俯视角科幻荒岛生存动作 RPG《Notrium》延续版本（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Last Colony](https://github.com/adityaravishankar/last-colony) | 使用纯 HTML5 Canvas 与 JavaScript 打造的开源网页即时战略游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Scenario](https://www.scenario.com/) | 用定制风格模型与批量生成，构建一致的游戏美术流程。 | 工具与平台 | 美术资产 / 场景 |
| [Pixelorama](https://github.com/Orama-Interactive/Pixelorama) | 绘制像素精灵，逐帧制作角色动作。 | 工具与平台 | 美术资产 |
| [LDtk](https://ldtk.io/) | 用自动铺砖规则搭建图块关卡，并为实体设置带类型的属性。 | 工具与平台 | 美术资产 / 场景 |
| [TexturePacker](https://www.codeandweb.com/texturepacker) | 把独立精灵打包成纹理图集，并生成目标引擎需要的帧数据。 | 工具与平台 | 美术资产 / 发布 |
| [Rive](https://rive.app/game-ui) | 用矢量图形和状态机构建随游戏数据变化的 HUD 与菜单。 | 工具与平台 | 美术资产 / 代码开发 |
| [Krita](https://krita.org/en/) | 分层绘制手绘背景、角色帧和特效。 | 工具与平台 | 美术资产 |
| [OpenAI Image Generation](https://developers.openai.com/api/docs/guides/image-generation) | 使用图像端点或对话式图像工具，生成与编辑栅格美术。 | 工具与平台 | 美术资产 |
| [Aseprite](https://aseprite.org/) | 绘制像素画和逐帧动画，为 2D 游戏导出精灵表及帧数据。 | 工具与平台 | 美术资产 |
| [Spine](https://esotericsoftware.com/) | 为 2D 角色绑定骨骼并制作动画，在游戏引擎中播放和混合动作。 | 工具与平台 | 美术资产 / 场景 |
| [Kenney Game Assets](https://kenney.nl/assets/category:2D) | 下载风格统一的 2D 精灵、瓦片和界面素材，快速搭建游戏原型。 | 工具与平台 | 美术资产 / 场景 |
| [ComfyUI](https://docs.comfy.org/) | 搭建可复用的节点流程，生成和调整游戏概念图、图标与贴图。 | 工具与平台 | 美术资产 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[msdf-bmfont-xml](https://github.com/soimy/msdf-bmfont-xml)**

把界面要用的字符整理成文本文件，通过命令行参数 --charset-file 指定字符集。在支持 MSDF 的渲染器里一起载入生成的 PNG 和 BMFont 的 .fnt 文件。用两种字号检查带标点的分数和翻译后最宽的标签。遇到缺字时先核对原字体和字符清单，再考虑扩大图集。

标签: `Bitmap fonts` · `MSDF` · `Font atlases` · `Localization`. 资料审阅日期: 2026-12-12. 延伸阅读: [字体图集示例](https://soimy.github.io/msdf-bmfont-xml/) · [生成器许可协议](https://github.com/soimy/msdf-bmfont-xml/blob/master/LICENSE.md)

**[Unity Sprite Editor](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/use-editor)**

以四列两行的行走动画为例，把 Sprite Mode 设为 Multiple，在 Slice 菜单选择 Grid By Cell Count，确认八个选框都对齐后再应用。精灵间距不规则且有透明像素分隔时可选 Automatic。若一帧被拆开，检查阴影等与主体分离的部分，手动调整选框。

标签: `Sprite sheets` · `Sprite slicing` · `Frame animation` · `Unity`. 资料审阅日期: 2026-12-12. 延伸阅读: [导入精灵表](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/import-images-sprites) · [Unity 编辑器软件条款](https://unity.com/legal/editor-terms-of-service/software)

**[Unity Light 2D](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/2d-urp/2d-index/2dlight-properties)**

用较暗的 Global 光照亮洞穴，再给角色加一盏 Spot 灯。通过 Target Sorting Layers 只选中洞穴与角色所在的排序图层，让界面精灵保持原样。给石柱添加 Shadow Caster 2D，绕柱走一圈。若看不到投影，先检查投影组件和灯光的阴影设置，再调亮度。

标签: `2D lighting` · `Sprite shadows` · `Sorting layers` · `Unity URP`. 资料审阅日期: 2026-12-12. 延伸阅读: [设置 2D 阴影](https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/2d-urp/2d-index/2d-shadows/2dshadows) · [Unity 编辑器软件条款](https://unity.com/legal/editor-terms-of-service/software)

**[Godot GPUParticles2D](https://docs.godotengine.org/en/stable/tutorials/2d/particle_systems_2d.html)**

添加 GPUParticles2D 节点并配置 ParticleProcessMaterial。打开 One Shot，调高 Explosiveness 让粒子集中喷出。再调 Lifetime，让上一次拾取的粒子能及时消散。在镜头边缘触发特效，若画面内的粒子突然消失，在 Particles 菜单中重新生成可见区域矩形。

标签: `GPU particles` · `2D effects` · `One-shot bursts` · `Godot`. 资料审阅日期: 2026-12-12. 延伸阅读: [粒子参数和可见范围](https://docs.godotengine.org/en/stable/classes/class_gpuparticles2d.html) · [Godot 引擎许可协议](https://godotengine.org/license/)

**[GridLock](https://github.com/rt030627-rgb/gridlock-)**

作者 v0.7.6 支持像素网格恢复、拓扑及调色板标准化、索引 PNG、Aseprite 与精灵图集输出，以及四个可选智能体工具。精确作者 Python 3.11/3.12 CI 通过测试、金标准摘要与许可审计；基准任务跳过。作者报告 Windows 已验证，而 macOS arm64 包仅 CI 构建且未人工验证；网页 WASM 可能更慢，批处理仅桌面端。原图及第三方权利不随 MIT 软件许可转移。未运行软件、网页演示，亦未编辑源图或媒体。

标签: `Pixel art` · `Indexed palettes` · `Spritesheets` · `Deterministic export`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/rt030627-rgb/gridlock-/tree/1be67565587f2899eeb9be9522f9565562ba920f) · [MIT original software license](https://github.com/rt030627-rgb/gridlock-/blob/1be67565587f2899eeb9be9522f9565562ba920f/LICENSE) · [Package version manifest](https://github.com/rt030627-rgb/gridlock-/blob/1be67565587f2899eeb9be9522f9565562ba920f/pyproject.toml) · [Exact author CI](https://github.com/rt030627-rgb/gridlock-/actions/runs/52709473714) · [Author Pages CI](https://github.com/rt030627-rgb/gridlock-/actions/runs/52709473945)

**[PolyPix64](https://github.com/ilyassyaf/polypix64)**

作者 v1.12.1 描述 Rust 工作室、CLI 与 MCP，通过 game.yaml 清单、资产缓存、稳定种子及帧事件绑定服务于下游 Phaser/Godot。资产清单不等于完整可玩游戏。精确作者 CI 通过网页编辑器恢复与 macOS、Windows、Linux 的 Rust 单元／集成及隔离发行包测试。作者图集声称使用 RTX 4060 笔记本 8 GB 本地生成，但不是独立复现的模型测试或 GPU CI。原始 MIT 软件、可选 Krea 2 社区许可限制、其他模型／LoRA／资产及服务条款独立。未获取或运行二进制程序、模型、数据、音频、视频、媒体或引擎。

标签: `Pixel art` · `Asset manifests` · `Animation events` · `Sprite production`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/ilyassyaf/polypix64/tree/2d8935aabf27f66b5f1d04bdb5b737022a00d3db) · [MIT original software license](https://github.com/ilyassyaf/polypix64/blob/2d8935aabf27f66b5f1d04bdb5b737022a00d3db/LICENSE) · [Cargo version manifest](https://github.com/ilyassyaf/polypix64/blob/2d8935aabf27f66b5f1d04bdb5b737022a00d3db/Cargo.toml) · [Exact author CI](https://github.com/ilyassyaf/polypix64/actions/runs/48961158689) · [Exact author release workflow](https://github.com/ilyassyaf/polypix64/actions/runs/48961228141)

**[Rigby2D](https://github.com/jaisurya-dev-art/rigby2d)**

源码审阅显示该编辑器覆盖绑定、权重网格、约束、动画时间线与游戏引擎运行时导出。作者列出 Godot、Unity、Defold、Cocos Creator、Phaser、PixiJS、Ren'Py、JavaScript 与 Rust 九种运行时，MCP 为独立安装的可选接口，不是必需 AI 或自动生成媒体机制。精确作者 Website 工作流通过 npm 测试、网页／浏览器编辑器和文档构建及部署；不能据此独立证明各个引擎逐帧一致或原生编辑器运行。原始源码可选 MIT 或 Apache-2.0；项目标志和吉祥物专有，单独标识的 DragonBones 示例使用 CC BY-NC-SA 4.0。未使用安装程序、MCP、媒体、引擎或原生运行时。

标签: `Skeletal animation` · `2D rigging` · `Cross-engine runtimes` · `Optional MCP`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/jaisurya-dev-art/rigby2d/tree/60bbd6a070858fc81e3883ea8d541e40a32a5591) · [Pinned author documentation](https://github.com/jaisurya-dev-art/rigby2d/blob/60bbd6a070858fc81e3883ea8d541e40a32a5591/README.md) · [Original software license](https://github.com/jaisurya-dev-art/rigby2d/blob/60bbd6a070858fc81e3883ea8d541e40a32a5591/LICENSE-MIT) · [Alternative Apache-2.0 license](https://github.com/jaisurya-dev-art/rigby2d/blob/60bbd6a070858fc81e3883ea8d541e40a32a5591/LICENSE-APACHE) · [Exact author CI](https://github.com/jaisurya-dev-art/rigby2d/actions/runs/52305286492)

**[Aseprite MCP (Rust)](https://github.com/asugan/aseprite-mcp-rust)**

作者记录 144 个 MCP 工具、每批最多 128 次编辑、原子写入、图像及文字像素检查、动画连续性检查与精灵表导出。精确作者 CI 四项任务通过：Linux、macOS 和 Windows 测试、Clippy 及安装器检查，另有 Rust 1.89 全目标编译检查；格式检查仅 Linux。托管运行环境没有 Aseprite，因此未运行被忽略的实机 Aseprite 测试。作者报告基于 Linux x86-64 Aseprite 源码开发版进行开发测试，真实 macOS 与 Windows 集成仍未验证。MIT 适用于 MCP 软件，不涵盖独立 Aseprite 应用或任意游戏产出。未使用安装程序、原生程序、实际 Aseprite、媒体或 MCP。

标签: `Aseprite` · `Pixel art` · `Animation QA` · `Atomic export` · `MCP`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/asugan/aseprite-mcp-rust/tree/de3554d7e7aeb510146a67a075a4121cca726b6b) · [Pinned author documentation](https://github.com/asugan/aseprite-mcp-rust/blob/de3554d7e7aeb510146a67a075a4121cca726b6b/README.md) · [Original software license](https://github.com/asugan/aseprite-mcp-rust/blob/de3554d7e7aeb510146a67a075a4121cca726b6b/LICENSE) · [Exact author CI](https://github.com/asugan/aseprite-mcp-rust/actions/runs/49385365284)

**[Animated Primitive 2D](https://github.com/shnotsh/animated-primitive-2d)**

固定作者根与插件 README 描述多边形控制点、顶点／颜色关键帧变形以及支持撤销的视口编辑。变形段要求相同顶点数量，作者注明数量不符时直切姿势。三角形／循环 demo 属工具测试样例，不是普通游戏试玩或独立观察的渲染。精确 push CI 查询无运行。根 MIT 型许可文字署名 shnotsh。未修改项目、获取 demo、媒体、生成画作或素材，未执行代码。

标签: `Godot` · `Vector shape animation` · `Viewport editing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/shnotsh/animated-primitive-2d/tree/3f4f5bccc3df525a479f8dd602d3e9fae1d2936e) · [Pinned software license](https://github.com/shnotsh/animated-primitive-2d/blob/3f4f5bccc3df525a479f8dd602d3e9fae1d2936e/LICENSE) · [Pinned author readme](https://github.com/shnotsh/animated-primitive-2d/blob/3f4f5bccc3df525a479f8dd602d3e9fae1d2936e/README.md) · [Pinned package/version or implementation documentation](https://github.com/shnotsh/animated-primitive-2d/blob/3f4f5bccc3df525a479f8dd602d3e9fae1d2936e/addons/primitive_2d/README.md)

**[Randabones](https://github.com/kyradais/randabones)**

固定 package 编辑器 0.1.0，作者 README 标示 runtime 0.7.0，描述无运行依赖的 JavaScript 编写/播放、蒙皮和槽位编辑以及 runtime JSON 或原项目文件序列化。DragonBones 5.5 导入导出属于格式兼容，不保证所有骨骼、引擎或第三方作品；作者 README 独立署名 DragonBones，运行时/素材可能有各自条款。固定 push CI 零条；未打开浏览器、托管编辑器、项目导入导出或游戏。MIT 原创代码，不主张第三方图片/动画权利。

标签: `2D skeletal animation` · `Browser editor` · `Runtime export`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/kyradais/randabones/tree/f6d5927beee7440060155f3cd7e9d8ba66520edc) · [Pinned MIT software license](https://github.com/kyradais/randabones/blob/f6d5927beee7440060155f3cd7e9d8ba66520edc/LICENSE) · [Pinned author documentation](https://github.com/kyradais/randabones/blob/f6d5927beee7440060155f3cd7e9d8ba66520edc/README.md) · [Pinned project/package configuration](https://github.com/kyradais/randabones/blob/f6d5927beee7440060155f3cd7e9d8ba66520edc/package.json)

**[Wored](https://github.com/alwaysrice/game-world-editor)**

固定 README 表明 MonoGame、.NET 8 和 Nez 库，提供正交图块与自由变换场景层、多精灵组合、逐帧/半关键帧动画及自定义属性。历史 Matsukari/game-world-editor 路径与当前 alwaysrice 仓库按作者文档视为同一来源，不重复计数。不主张一般 Godot/Unity 兼容。固定 push CI 零条，未独立验证桌面工具或游戏。MIT 版权所有 Matsukari；Nez/MonoGame 与源精灵权利独立。未取得或运行媒体、构建、精灵包或项目。

标签: `MonoGame` · `Sprites` · `Tilemaps`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/alwaysrice/game-world-editor/tree/7edd4ce07e3f6fecff15bf70c801d7a456de00f0) · [Pinned MIT software license](https://github.com/alwaysrice/game-world-editor/blob/7edd4ce07e3f6fecff15bf70c801d7a456de00f0/LICENSE) · [Pinned author documentation](https://github.com/alwaysrice/game-world-editor/blob/7edd4ce07e3f6fecff15bf70c801d7a456de00f0/README.md)

**[TileMason](https://github.com/Xeehho/tilemason)**

固定 project 0.1.0 与 Godot 4.6 GL Compatibility；作者描述首版待发布，未验证原生分发包。作者报告 16 个自动化探针，但固定 push CI 35826924431 仅有导入、全部脚本解析及冒烟启动，不是完整探针、GUI 或全平台打包验证。源码描述游戏地图检查、摆放和游戏场景导出，不是现实道路或基建指导。MIT 原创源；作者声明程序生成演示占位素材 CC0，外来素材包版权归各自作者。未取得演示素材、用户项目、二进制或运行环境，未独立测试导出或渲染。

标签: `Godot` · `Pixel map editor` · `Map QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Xeehho/tilemason/tree/a884bd73ff9475aa97eda2e108942c7c4839e669) · [Pinned MIT software license](https://github.com/Xeehho/tilemason/blob/a884bd73ff9475aa97eda2e108942c7c4839e669/LICENSE) · [Pinned author documentation](https://github.com/Xeehho/tilemason/blob/a884bd73ff9475aa97eda2e108942c7c4839e669/README.md) · [Pinned project.godot](https://github.com/Xeehho/tilemason/blob/a884bd73ff9475aa97eda2e108942c7c4839e669/project.godot) · [Exact author CI CI (not independently run)](https://github.com/Xeehho/tilemason/actions/runs/35826924431)

**[Godot Aseprite Wizard](https://github.com/viniciusgerevini/godot-aseprite-wizard)**

固定 godot_4 分支 plugin 9.8.0。作者说明 Texture、瓦片纹理及 SpriteFrames 自动导入、动画时序/标签/图层处理，及 Inspector 导入 AnimationPlayer/AnimatedSprite2D/3D。Godot 3 分支独立。作者称仅开发时需要插件，未独立验证游戏导出。固定 push CI 零次，无独立导入、时序、动画或导出检查。MIT 源码；Godot、Aseprite 可执行程序和原始美术权利独立。未取得或操作可执行程序、商业美术、图像、动画、音频或项目。

标签: `Godot` · `Sprite animation` · `Asset import`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/viniciusgerevini/godot-aseprite-wizard/tree/eede800f161bbadc10d01a736421c9efbfee9757) · [Pinned MIT code license](https://github.com/viniciusgerevini/godot-aseprite-wizard/blob/eede800f161bbadc10d01a736421c9efbfee9757/LICENSE) · [Pinned author documentation](https://github.com/viniciusgerevini/godot-aseprite-wizard/blob/eede800f161bbadc10d01a736421c9efbfee9757/README.md) · [Pinned addons/AsepriteWizard/plugin.cfg](https://github.com/viniciusgerevini/godot-aseprite-wizard/blob/eede800f161bbadc10d01a736421c9efbfee9757/addons/AsepriteWizard/plugin.cfg)

**[PixelMaker — Godot Plugin](https://github.com/kbraiden/pixelmaker-godot-plugin)**

固定 plugin 1.0.0；作者要求 Godot 4.2+ 和 Python 3.10+，明确输出为占位或原型美术，不声称替代正式美术制作。外部 AI 生成需 OpenAI API key；作者称图像转换与动画可本地进行，但启用会启动 Python 服务并安装缺少的依赖。固定 push CI 零次，未独立核查本地转换、图像品质、动画、费用、服务访问或兼容性。MIT 插件源码；独立网页项目未额外计数，模型/服务及生成素材条款独立。未取得或生成项目、API key、账户/费用、安装、数据、网络会话、图像或媒体。

标签: `Godot` · `Prototype art` · `Sprite tools`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/kbraiden/pixelmaker-godot-plugin/tree/453cfd96edb14cede77a57d90f8fb77be16cd86b) · [Pinned MIT code license](https://github.com/kbraiden/pixelmaker-godot-plugin/blob/453cfd96edb14cede77a57d90f8fb77be16cd86b/LICENSE) · [Pinned author documentation](https://github.com/kbraiden/pixelmaker-godot-plugin/blob/453cfd96edb14cede77a57d90f8fb77be16cd86b/README.md) · [Pinned addons/pixelmaker/plugin.cfg](https://github.com/kbraiden/pixelmaker-godot-plugin/blob/453cfd96edb14cede77a57d90f8fb77be16cd86b/addons/pixelmaker/plugin.cfg)

**[AnimationUI (Unity)](https://github.com/DhafinFawwaz/Unity-AnimationUI)**

固定 ProjectVersion Unity 2021.3.9f1，未核实后续版本兼容性。作者描述 RectTransform、Image、CanvasGroup、Transform 动画可编辑序列、进度预览及回调；指出鼠标/触摸外的输入禁用机制尚不完整，Scene view 关闭预览可能卡顿。未执行回调或声音功能。固定 push CI 零次，不是独立运行时/UI 性能或无障碍验证。MIT 原始代码；宿主、例子与第三方美术/音频权利独立。未操作项目、声音、代码、动画、素材或程序。

标签: `Unity` · `UI animation` · `Editor preview`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/DhafinFawwaz/Unity-AnimationUI/tree/7d1a940e3e794c4031b650c7fb3db651b79d3e28) · [Pinned MIT code license](https://github.com/DhafinFawwaz/Unity-AnimationUI/blob/7d1a940e3e794c4031b650c7fb3db651b79d3e28/LICENSE) · [Pinned author documentation](https://github.com/DhafinFawwaz/Unity-AnimationUI/blob/7d1a940e3e794c4031b650c7fb3db651b79d3e28/README.md) · [Pinned ProjectSettings/ProjectVersion.txt](https://github.com/DhafinFawwaz/Unity-AnimationUI/blob/7d1a940e3e794c4031b650c7fb3db651b79d3e28/ProjectSettings/ProjectVersion.txt)

**[Blobsmith Autotile Wirer](https://github.com/leobaray/blobsmith-autotile-wirer)**

固定 plugin 1.2.0、Godot 4.3+；状态与实际 manifest 一致，README 目录例仍列 1.0.0。作者说明两种布局、无头验证及引擎版本特定诊断场景；报告独立 30 项格子检查和 34/35/38 项自定义数据检查在 Godot 4.3、4.4、4.7 通过。均为作者窄测试样例，不是完整游戏或独立回归。固定 push CI 零次，与作者说明一致。MIT 源码；配套 Blobsmith 美术应用和瓦片包独立，未额外计数或获得，素材权利另受约束。未取得或执行场景、瓦片、原生工具、物理仿真、游戏或媒体。

标签: `Godot` · `TileSet authoring` · `Tile QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/leobaray/blobsmith-autotile-wirer/tree/61910ec9ef8268ab7b3eb9c3505f102209dfd103) · [Pinned MIT code license](https://github.com/leobaray/blobsmith-autotile-wirer/blob/61910ec9ef8268ab7b3eb9c3505f102209dfd103/LICENSE) · [Pinned author documentation](https://github.com/leobaray/blobsmith-autotile-wirer/blob/61910ec9ef8268ab7b3eb9c3505f102209dfd103/README.md) · [Pinned addons/blobsmith_wirer/plugin.cfg](https://github.com/leobaray/blobsmith-autotile-wirer/blob/61910ec9ef8268ab7b3eb9c3505f102209dfd103/addons/blobsmith_wirer/plugin.cfg)

**[Godotion](https://github.com/TheSandemon/godotion)**

固定作者 v1.2.1，MotionTimeline 资源与 MotionPlayer 运行及预览，支持轨道偏移、缓动和时间线编辑。作者 README 报告 Godot 4.7-stable 的 333 核心断言和 67 编辑器断言。固定 push 工作流 31348018243、31348006903 成功；最新 test job 成功，固定工作流配置包含 Linux 无头导入、核心、编辑器探针及两个示例冒烟，连接器未提供每步骤实际状态。编辑器探针属测试 fixture，不是普通游戏或动画生产验证。示例和触发轨道含音频提示，未取得、播放或运行音频、配乐、预览、项目或原生工具。MIT 仅插件，宿主与示例、第三方媒体权利独立。

标签: `Godot` · `Timeline` · `UI animation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/TheSandemon/godotion/tree/eb79f8812f72dbeb3776f6ef67fec28b44491e8c) · [Pinned code license](https://github.com/TheSandemon/godotion/blob/eb79f8812f72dbeb3776f6ef67fec28b44491e8c/LICENSE) · [Pinned author documentation](https://github.com/TheSandemon/godotion/blob/eb79f8812f72dbeb3776f6ef67fec28b44491e8c/README.md) · [Pinned author test workflow](https://github.com/TheSandemon/godotion/blob/eb79f8812f72dbeb3776f6ef67fec28b44491e8c/.github/workflows/tests.yml) · [Exact author CI (not independently run)](https://github.com/TheSandemon/godotion/actions/runs/31348018243) · [Exact author CI (not independently run)](https://github.com/TheSandemon/godotion/actions/runs/31348006903)

**[UI Motion Toolkit](https://github.com/Delaruno20/ui-motion-toolkit)**

固定 v1.0.0 作者描述组合可复用 timeline、从玩法/UI 代码触发 VisualElement 动画。作者只测试 Unity 6000.6.0f1，其他 Unity 6 未测；文档列 EditMode 测试，固定 push CI 无运行。固定第三方声明列 MedievalSharp（wmk69）及 Manufacturing Consent（项目作者）OFL 1.1、独立 Miha Krajnc UI Toolkit Timeline MIT、Unity Timeline 包许可，商业 UI 美术明确未纳入。未取得项目、包、字体、资产或媒体，也未执行。

标签: `Unity` · `UI Toolkit` · `Timeline animation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Delaruno20/ui-motion-toolkit/tree/1f83f179e96fc524121253a663f9140b87f7be63) · [Pinned code license](https://github.com/Delaruno20/ui-motion-toolkit/blob/1f83f179e96fc524121253a663f9140b87f7be63/LICENSE.md) · [Pinned author documentation](https://github.com/Delaruno20/ui-motion-toolkit/blob/1f83f179e96fc524121253a663f9140b87f7be63/README.md) · [Pinned author supplementary source](https://github.com/Delaruno20/ui-motion-toolkit/blob/1f83f179e96fc524121253a663f9140b87f7be63/THIRD-PARTY-NOTICES.md)

**[Scourge Descent · 3D-to-Sprite Asset Pipeline](https://github.com/barissabuncular/game-asset-pipeline)**

作者案例描述无界面 Blender 转换、校准方向性精灵渲染及 Godot 接地、取景和外观检查。作者报告修正最高约 15px 接地误差及 16 套渲染 rig 曝光一致化，未独立验证。脚本明确依赖私有游戏项目，非开箱即用；付费/第三方资产包不可再分发且源素材缺失。固定 push CI 无运行。MIT 仅参考脚本。未联系私有游戏、访问素材/包、玩家记录、媒体，也未执行。

标签: `Blender` · `Godot` · `Sprite conversion QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/barissabuncular/game-asset-pipeline/tree/2d14599c702f432af31ce8dea004c43bcde2b12a) · [Pinned code license](https://github.com/barissabuncular/game-asset-pipeline/blob/2d14599c702f432af31ce8dea004c43bcde2b12a/LICENSE) · [Pinned author documentation](https://github.com/barissabuncular/game-asset-pipeline/blob/2d14599c702f432af31ce8dea004c43bcde2b12a/README.md) · [Pinned author supplementary source](https://github.com/barissabuncular/game-asset-pipeline/blob/2d14599c702f432af31ce8dea004c43bcde2b12a/CASE_STUDY.md)

**[Wet Pixels](https://github.com/DeadInternetStudios/wet-pixels)**

固定 0.2.0 alpha.1 记录可编辑绘制层、像素追踪、修正、精灵导出与 Godot 实时查看器。作者验证包含原方案回归和可重复打包对比，但固定 push CI 无运行，本次未独立测试。7,575 对 451,584 纹素排除了留白、身份图、运行时页和场景其他部分；实验性深度层需集显测试，调色 ramp 可能闪烁。MIT 软件/文档；工作室图片、预览与品牌独立，未采用。未获取运行时、原生包、艺术素材或媒体。

标签: `Pixel art` · `Godot` · `Sprite animation`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/DeadInternetStudios/wet-pixels/tree/43d41088d260bf9024a34468a14c3b249dafde9c) · [Pinned code license](https://github.com/DeadInternetStudios/wet-pixels/blob/43d41088d260bf9024a34468a14c3b249dafde9c/LICENSE) · [Pinned author documentation](https://github.com/DeadInternetStudios/wet-pixels/blob/43d41088d260bf9024a34468a14c3b249dafde9c/README.md) · [Pinned alpha.md](https://github.com/DeadInternetStudios/wet-pixels/blob/43d41088d260bf9024a34468a14c3b249dafde9c/docs/alpha.md) · [Pinned VERIFY.md](https://github.com/DeadInternetStudios/wet-pixels/blob/43d41088d260bf9024a34468a14c3b249dafde9c/VERIFY.md) · [Pinned NOTICE.md](https://github.com/DeadInternetStudios/wet-pixels/blob/43d41088d260bf9024a34468a14c3b249dafde9c/NOTICE.md)

**[Game Design Tokens](https://github.com/Imeamangryang/GameDesignTokens)**

作者描述令牌驱动 HTML 草图、反馈和 51 种界面类型，非游戏引擎导出器。固定作者 CI 52689171585 通过 build、studio 类型检查、Vitest、registry 校验/同步和 studio build；明确跳过 Electron 二进制，未证明真人试玩或实际视觉保真。MIT 源码，生成或用户提供的艺术及其他资产权利独立。未取得设计文件、音频、模型服务，未安装或执行。

标签: `UI authoring` · `Design tokens` · `Agent handoff`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/Imeamangryang/GameDesignTokens/tree/9eb9d7c760c5e68c6fde601907bd88e66d0d6712) · [Pinned code license](https://github.com/Imeamangryang/GameDesignTokens/blob/9eb9d7c760c5e68c6fde601907bd88e66d0d6712/LICENSE) · [Pinned author documentation](https://github.com/Imeamangryang/GameDesignTokens/blob/9eb9d7c760c5e68c6fde601907bd88e66d0d6712/README.md) · [Pinned package.json](https://github.com/Imeamangryang/GameDesignTokens/blob/9eb9d7c760c5e68c6fde601907bd88e66d0d6712/package.json) · [Pinned ci.yml](https://github.com/Imeamangryang/GameDesignTokens/blob/9eb9d7c760c5e68c6fde601907bd88e66d0d6712/.github/workflows/ci.yml) · [Exact author CI (not independently run)](https://github.com/Imeamangryang/GameDesignTokens/actions/runs/52689171585)

**[PixelForge](https://github.com/denis-novac/PixelForge)**

实际校验源码检查格式、版本、512×512 尺寸范围、重复 ID 与不安全键。文本长度不是 UTF-8 字节计数，未知导出标签会退回全部帧；有效导入或导出不证明精灵视觉质量或引擎兼容。固定作者 CI 52734650120 build/deploy 通过类型检查、Vitest 和静态构建；无独立浏览器或引擎验证。MIT 原始源码，依赖与艺术资产独立，网络/后端依赖不证明隐私。未获取图片/音频/媒体，不调用服务、构建或运行。

标签: `Pixel art` · `Sprite sheets` · `Animation editor`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/denis-novac/PixelForge/tree/6aaa6b90b6c0a1294d7211e15c967f03a61a2358) · [Pinned code license](https://github.com/denis-novac/PixelForge/blob/6aaa6b90b6c0a1294d7211e15c967f03a61a2358/LICENSE) · [Pinned author documentation](https://github.com/denis-novac/PixelForge/blob/6aaa6b90b6c0a1294d7211e15c967f03a61a2358/README.md) · [Pinned package.json](https://github.com/denis-novac/PixelForge/blob/6aaa6b90b6c0a1294d7211e15c967f03a61a2358/package.json) · [Pinned deploy.yml](https://github.com/denis-novac/PixelForge/blob/6aaa6b90b6c0a1294d7211e15c967f03a61a2358/.github/workflows/deploy.yml) · [Pinned validation.ts](https://github.com/denis-novac/PixelForge/blob/6aaa6b90b6c0a1294d7211e15c967f03a61a2358/src/utils/validation.ts) · [Pinned exporters.ts](https://github.com/denis-novac/PixelForge/blob/6aaa6b90b6c0a1294d7211e15c967f03a61a2358/src/engine/exporters.ts) · [Exact author CI (not independently run)](https://github.com/denis-novac/PixelForge/actions/runs/52734650120)

**[PixelPen](https://github.com/Bytehaven-dev/PixelPen)**

固定作者 CI 52629135989 前端 lint/build/tests、Rust lint/tests 成功；release 52629136171 四 jobs 包含平台 bundle、前端/Rust 测试和发布验证通过，平台条件步骤有跳过。非 Godot/Unity 游戏运行或 AI 生产质量。README 描述逐帧 pivot、事件、挂点、判定框；编辑器与引擎插件权利不同：GPL-3.0-only 主程序、Godot/Unity 插件独立 MIT，指南 CC BY-SA 4.0，作者示例 CC BY 4.0。额外本地回归输入与 browser/engine 验收另跑，非精确 CI 已验证。未取发布包、美术资产、运行代理、安装或执行。

标签: `Pixel art` · `Sprite animation` · `Godot and Unity`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/Bytehaven-dev/PixelPen/tree/eca10b516f3228d6355789c7ef9a11dad3cbdb0d) · [Pinned code license](https://github.com/Bytehaven-dev/PixelPen/blob/eca10b516f3228d6355789c7ef9a11dad3cbdb0d/LICENSE) · [Pinned author documentation](https://github.com/Bytehaven-dev/PixelPen/blob/eca10b516f3228d6355789c7ef9a11dad3cbdb0d/README.md) · [Pinned method or test source](https://github.com/Bytehaven-dev/PixelPen/blob/eca10b516f3228d6355789c7ef9a11dad3cbdb0d/.github/workflows/release.yml) · [Pinned method or test source](https://github.com/Bytehaven-dev/PixelPen/blob/eca10b516f3228d6355789c7ef9a11dad3cbdb0d/plugins/godot/addons/pixelpen_runtime/LICENSE.md) · [Pinned method or test source](https://github.com/Bytehaven-dev/PixelPen/blob/eca10b516f3228d6355789c7ef9a11dad3cbdb0d/plugins/unity/com.pixelpen.importer/LICENSE.md) · [Exact author workflow result (not independently run)](https://github.com/Bytehaven-dev/PixelPen/actions/runs/52629136171) · [Exact author workflow result (not independently run)](https://github.com/Bytehaven-dev/PixelPen/actions/runs/52629135989)

**[Godot-SWFPlayer](https://github.com/Fuyu-791123/Godot-SWFPlayer)**

作者仅支持可信 FWS/CWS 子集，不执行 ActionScript，不支持文本、音频、完整 Flash/AIR；作者 Windows Godot 4.7.2 桌面测试范围。固定离线 inspector 校验大小、压缩 EOF、嵌套/tag 限额，未识别脚本 tag 标 inconclusive，非安全保证或渲染 PASS。作者测试指南分隔无头接口/计时/边界与图形验证，记 Ruffle 参考边缘动画差异。MIT 代码不授权外部 SWF。精确头 push CI 空，未取得 SWF 二进制、受保护动画、媒体或音频，也未执行引擎。

标签: `Godot` · `Animation import` · `Sprite atlas`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/Fuyu-791123/Godot-SWFPlayer/tree/f329e01b777ec1abdd9ed60b289e6cd90a07c308) · [Pinned code license](https://github.com/Fuyu-791123/Godot-SWFPlayer/blob/f329e01b777ec1abdd9ed60b289e6cd90a07c308/LICENSE) · [Pinned author documentation](https://github.com/Fuyu-791123/Godot-SWFPlayer/blob/f329e01b777ec1abdd9ed60b289e6cd90a07c308/README.md) · [Pinned method or test source](https://github.com/Fuyu-791123/Godot-SWFPlayer/blob/f329e01b777ec1abdd9ed60b289e6cd90a07c308/docs/TESTING.md) · [Pinned method or test source](https://github.com/Fuyu-791123/Godot-SWFPlayer/blob/f329e01b777ec1abdd9ed60b289e6cd90a07c308/tools/inspect_swf.py)

**[Platelet](https://github.com/corasan/platelet)**

作者用 Blood、CPU 栅格化及短文本规格生成一致风格 sprite 并导出。精确 build 52066470231 四平台 build、四 try、same-pixels 比对与 release 成功。workflow 对生成 PNG 文件字节取哈希并比较 Linux x64/arm64、macOS ARM、Windows x64 清单，证据仅 fixture 输出，非任意资产或艺术正确性。内存预算仅 Linux 跑；固定 Blood 版本不支持 Intel Mac。作者声明程序、style、example MIT，输入图片权利另计。未安装、取得示例、媒体或执行原生/生成图。

标签: `Pixel art` · `Procedural sprites` · `Cross-platform verification`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/corasan/platelet/tree/4651b42f5aef2d20d1f08cb2eddeeceb46283e64) · [Pinned code license](https://github.com/corasan/platelet/blob/4651b42f5aef2d20d1f08cb2eddeeceb46283e64/LICENSE) · [Pinned author documentation](https://github.com/corasan/platelet/blob/4651b42f5aef2d20d1f08cb2eddeeceb46283e64/README.md) · [Pinned method, rights or test source](https://github.com/corasan/platelet/blob/4651b42f5aef2d20d1f08cb2eddeeceb46283e64/.github/workflows/build.yml) · [Exact author workflow result (not independently run)](https://github.com/corasan/platelet/actions/runs/52066470231)

**[Krita MCP Animator](https://github.com/keemyhas/krita-mcp-animator)**

固定 v1.5.5 package，作者 CI 50494112364 Node20/22 smoke+syntax 两组通过。实际 safety-and-tools 测试使用 mock HTTP bridge，合成 checkpoint/history/validate 成功响应，非实机 Krita 重开工程、像素保真或权限隔离证明。golden shot 独立脚本未被 CI 调用。Krita 宿主及可选媒体导出依赖条款独立；本地控制会有副作用须可信工程/授权。MIT wrapper，素材媒体权利另计。未运行 Krita、配置宿主插件、访问本地文件/服务、生成音视频、模型或 MCP。

标签: `Krita` · `2D animation` · `Sprite sheets`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/keemyhas/krita-mcp-animator/tree/dbc1e245bac1d9b1fd5b65fa6e9946afb7c5acf6) · [Pinned code license](https://github.com/keemyhas/krita-mcp-animator/blob/dbc1e245bac1d9b1fd5b65fa6e9946afb7c5acf6/LICENSE) · [Pinned author documentation](https://github.com/keemyhas/krita-mcp-animator/blob/dbc1e245bac1d9b1fd5b65fa6e9946afb7c5acf6/README.md) · [Pinned method, rights or test source](https://github.com/keemyhas/krita-mcp-animator/blob/dbc1e245bac1d9b1fd5b65fa6e9946afb7c5acf6/package.json) · [Pinned method, rights or test source](https://github.com/keemyhas/krita-mcp-animator/blob/dbc1e245bac1d9b1fd5b65fa6e9946afb7c5acf6/.github/workflows/ci.yml) · [Pinned method, rights or test source](https://github.com/keemyhas/krita-mcp-animator/blob/dbc1e245bac1d9b1fd5b65fa6e9946afb7c5acf6/test/safety-and-tools.test.mjs) · [Exact author workflow result (not independently run)](https://github.com/keemyhas/krita-mcp-animator/actions/runs/50494112364)

**[SpriteProof](https://github.com/amaduesCS/SpriteProof)**

作者 v0.3.0-rc.3 以 alpha 推接地点候选，排除故意腾空/不明接地；测试含负锚点及 1px 重导不一致。作者冻结最终120题：1.7B direction 三轮252/360、规则141/360；60 条无需编辑中6条误提案。35B hybrid 单轮109/120。题目由作者编写，植入位移，模型仅文字；12个抽样文件/图集校验含3个错误语义选择也通过，格式正确非选择正确。Godot 图形验证条件开启，该实验无引擎渲染；精确 push CI 未返回。原创源码/美术 MIT、外部测试素材 CC0 独立署名、输入权利另计。

标签: `Sprite grounding` · `Anchor reimport` · `Atlas validation`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/amaduesCS/SpriteProof/tree/82cb3c4cdad034e95e2564a8519dd29df04a02b4) · [Pinned code license](https://github.com/amaduesCS/SpriteProof/blob/82cb3c4cdad034e95e2564a8519dd29df04a02b4/LICENSE) · [Pinned author documentation](https://github.com/amaduesCS/SpriteProof/blob/82cb3c4cdad034e95e2564a8519dd29df04a02b4/README.md) · [Pinned docs/generalization.md](https://github.com/amaduesCS/SpriteProof/blob/82cb3c4cdad034e95e2564a8519dd29df04a02b4/docs/generalization.md) · [Pinned src/core.js](https://github.com/amaduesCS/SpriteProof/blob/82cb3c4cdad034e95e2564a8519dd29df04a02b4/src/core.js) · [Pinned tests/core.test.cjs](https://github.com/amaduesCS/SpriteProof/blob/82cb3c4cdad034e95e2564a8519dd29df04a02b4/tests/core.test.cjs) · [Pinned tests/browser.cjs](https://github.com/amaduesCS/SpriteProof/blob/82cb3c4cdad034e95e2564a8519dd29df04a02b4/tests/browser.cjs)

**[TileForge](https://github.com/Oncillaa/tileforge)**

作者网页编辑器两固定层、20原创16px tile、4–64网格及撤销/有界格式。精确CI51963601855仅Node模型和单文件产物build；可选真实浏览器 smoke源码核输入/图层/PNG透明度/touch/离线和非法导入保持项目，非该CI运行browser。作者未测第三方引擎/实体移动设备；导出合成图和自定义格式，非碰撞/逻辑/引擎互换保证。MIT源码，作者原创tile声明，输入权利另计；未取媒体/运行。

标签: `Tilemap` · `Level blockout` · `Export validation`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/Oncillaa/tileforge/tree/904e8f5245f0ad3c6a582d5cced29b9704f8ce71) · [Pinned code license](https://github.com/Oncillaa/tileforge/blob/904e8f5245f0ad3c6a582d5cced29b9704f8ce71/LICENSE) · [Pinned author documentation](https://github.com/Oncillaa/tileforge/blob/904e8f5245f0ad3c6a582d5cced29b9704f8ce71/README.md) · [Pinned src/model.js](https://github.com/Oncillaa/tileforge/blob/904e8f5245f0ad3c6a582d5cced29b9704f8ce71/src/model.js) · [Pinned tests/model.test.mjs](https://github.com/Oncillaa/tileforge/blob/904e8f5245f0ad3c6a582d5cced29b9704f8ce71/tests/model.test.mjs) · [Pinned tests/browser_smoke.py](https://github.com/Oncillaa/tileforge/blob/904e8f5245f0ad3c6a582d5cced29b9704f8ce71/tests/browser_smoke.py) · [Pinned .github/workflows/test.yml](https://github.com/Oncillaa/tileforge/blob/904e8f5245f0ad3c6a582d5cced29b9704f8ce71/.github/workflows/test.yml) · [Exact author workflow result (not independently run)](https://github.com/Oncillaa/tileforge/actions/runs/51963601855)

**[Jade Pass HTML5](https://github.com/Wanghl-WHU/JadePass-HTML5)**

固定作者 README 声明 302 个 AI 辅助像素素材名称、328 个 PNG 文件及帧布局元数据、目录和 Canvas 辅助接口。仓库中的 Node 测试静态验证清单一致性、PNG 文件头、尺寸及锚点。作者声明代码和素材采用 MIT；未单独验证素材复用或第三方来源。未下载素材、安装软件、运行浏览器演示或执行测试。

标签: `Pixel art` · `Sprites` · `Canvas` · `Animation frames` · `Asset validation`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Wanghl-WHU/JadePass-HTML5/tree/63c3b4ce3f531aabccbb41961f265e987e5a2eeb) · [Pinned README.md](https://github.com/Wanghl-WHU/JadePass-HTML5/blob/63c3b4ce3f531aabccbb41961f265e987e5a2eeb/README.md) · [Pinned code license](https://github.com/Wanghl-WHU/JadePass-HTML5/blob/63c3b4ce3f531aabccbb41961f265e987e5a2eeb/LICENSE) · [Pinned test.cjs](https://github.com/Wanghl-WHU/JadePass-HTML5/blob/63c3b4ce3f531aabccbb41961f265e987e5a2eeb/test.cjs)

**[OpenGameKit](https://github.com/selimagirel/OpenGameKit)**

固定使用指南描述本地调色板、精灵、瓦片及效果定制、导出配方和程序化音效工具。软件采用 MIT，随附角色美术单独署名，不自动适用软件许可。预设和兼容性为维护者主张；未获取美术或音频，未生成、安装或导出。

标签: `Pixel art` · `Sprite generation` · `Tilesets` · `Agent tools`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/selimagirel/OpenGameKit/tree/ecbabb9545867584c20d09777c056f0c9a1319b7) · [Pinned README.md](https://github.com/selimagirel/OpenGameKit/blob/ecbabb9545867584c20d09777c056f0c9a1319b7/README.md) · [Pinned code license](https://github.com/selimagirel/OpenGameKit/blob/ecbabb9545867584c20d09777c056f0c9a1319b7/LICENSE) · [Pinned docs/GUIDE.md](https://github.com/selimagirel/OpenGameKit/blob/ecbabb9545867584c20d09777c056f0c9a1319b7/docs/GUIDE.md) · [Pinned THIRD_PARTY_NOTICES.md](https://github.com/selimagirel/OpenGameKit/blob/ecbabb9545867584c20d09777c056f0c9a1319b7/THIRD_PARTY_NOTICES.md)

**[Bonekit](https://github.com/mangerik/bonekit)**

固定运行时规范定义时间步输入、基础运动、动作片段、信号语义与一致性测试数据；AI 网关协议另行描述智能体通信。代码采用 MIT/Apache-2.0 双许可，角色与编解码器权利另有边界。未独立验证运行时等价性，未执行编辑器或获取媒体。

标签: `SVG` · `Character animation` · `Godot` · `Runtime contract`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/mangerik/bonekit/tree/e7eb633c1fbbaa2427c42ff69f9810951d20ddee) · [Pinned README.md](https://github.com/mangerik/bonekit/blob/e7eb633c1fbbaa2427c42ff69f9810951d20ddee/README.md) · [Pinned code license](https://github.com/mangerik/bonekit/blob/e7eb633c1fbbaa2427c42ff69f9810951d20ddee/LICENSE-MIT) · [Pinned LICENSE-APACHE](https://github.com/mangerik/bonekit/blob/e7eb633c1fbbaa2427c42ff69f9810951d20ddee/LICENSE-APACHE) · [Pinned docs/runtime-spec.md](https://github.com/mangerik/bonekit/blob/e7eb633c1fbbaa2427c42ff69f9810951d20ddee/docs/runtime-spec.md) · [Pinned docs/ai-protocol.md](https://github.com/mangerik/bonekit/blob/e7eb633c1fbbaa2427c42ff69f9810951d20ddee/docs/ai-protocol.md)

**[Deterministic Pixel Art](https://github.com/Chenamel/deterministic-pixel-art)**

固定 MIT 源码包含整数像素自动拼接配方与 Godot、Tiled、Aseprite 导出格式。作者 1.6.0 验证报告区分 43 个解码 RGBA 图像基线与 PNG 压缩字节一致性，指出 Pillow 版本可能影响栅格化，并报告 500 项源码测试。这些为作者结果，不是独立视觉品质或复现证据。未读取图片、安装包、运行配方或测试。

标签: `Pixel art` · `Autotiling` · `Godot` · `Aseprite` · `Deterministic export`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Chenamel/deterministic-pixel-art/tree/726b700a7fbb7633eed242d74cec2d2a83c1f689) · [Pinned README.md](https://github.com/Chenamel/deterministic-pixel-art/blob/726b700a7fbb7633eed242d74cec2d2a83c1f689/README.md) · [Pinned code license](https://github.com/Chenamel/deterministic-pixel-art/blob/726b700a7fbb7633eed242d74cec2d2a83c1f689/LICENSE) · [Pinned docs/verification.md](https://github.com/Chenamel/deterministic-pixel-art/blob/726b700a7fbb7633eed242d74cec2d2a83c1f689/docs/verification.md) · [Pinned recipes/autotile.py](https://github.com/Chenamel/deterministic-pixel-art/blob/726b700a7fbb7633eed242d74cec2d2a83c1f689/recipes/autotile.py)

**[Pixelator](https://github.com/ermancekic/Pixelator)**

固定 MIT 文档说明本地 HTTP 与独立 stdio MCP 模式、资产导出和序列化项目操作。画质对照协议尽量固定模型、任务及指南版本，建议接近结果时重复比较，并区分独立视觉评分与绘图智能体自评。该流程仅为协议，不是已复现的画质优势证据。未安装、生成资产、读取图片或运行基准。

标签: `Pixel art` · `MCP` · `Tilesets` · `Sprite animation` · `Visual review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/ermancekic/Pixelator/tree/330719d6f3f270ba202b6adb2ae1e7bfca383be2) · [Pinned README.md](https://github.com/ermancekic/Pixelator/blob/330719d6f3f270ba202b6adb2ae1e7bfca383be2/README.md) · [Pinned code license](https://github.com/ermancekic/Pixelator/blob/330719d6f3f270ba202b6adb2ae1e7bfca383be2/LICENSE) · [Pinned docs/mcp.md](https://github.com/ermancekic/Pixelator/blob/330719d6f3f270ba202b6adb2ae1e7bfca383be2/docs/mcp.md) · [Pinned docs/benchmark.md](https://github.com/ermancekic/Pixelator/blob/330719d6f3f270ba202b6adb2ae1e7bfca383be2/docs/benchmark.md)

**[Celpix MCP](https://github.com/wangbohua2942/celpix-mcp)**

固定 MIT TypeScript 软件包和处理器注册 PNG 检查、逐帧打包切片、Sparrow XML 解析及面向 Godot、Phaser、Unity 的元数据输出。本地文件操作写入指定输出路径，应使用可信输入并限定在合适项目范围。图像格式和元数据声明为源码审阅，未独立往返转换或在引擎内测试。未访问资产、图像、安装或执行工具。

标签: `Sprite sheets` · `MCP` · `Atlas export` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/wangbohua2942/celpix-mcp/tree/75767fae8ccf1fa78c59f1b7a0b5c73aa8264561) · [Pinned README.md](https://github.com/wangbohua2942/celpix-mcp/blob/75767fae8ccf1fa78c59f1b7a0b5c73aa8264561/README.md) · [Pinned LICENSE](https://github.com/wangbohua2942/celpix-mcp/blob/75767fae8ccf1fa78c59f1b7a0b5c73aa8264561/LICENSE) · [Pinned package.json](https://github.com/wangbohua2942/celpix-mcp/blob/75767fae8ccf1fa78c59f1b7a0b5c73aa8264561/package.json) · [Pinned src/index.ts](https://github.com/wangbohua2942/celpix-mcp/blob/75767fae8ccf1fa78c59f1b7a0b5c73aa8264561/src/index.ts) · [Pinned src/handlers.ts](https://github.com/wangbohua2942/celpix-mcp/blob/75767fae8ccf1fa78c59f1b7a0b5c73aa8264561/src/handlers.ts)

**[PixelLab AI Agent Toolkit](https://www.pixellab.ai/mcp)**

根据角色描述、朝向、动作与地形条件生成像素资产，包括四向、八向角色，以及侧视或俯视瓦片集。它是商业资产服务；MCP 连接资产工具与编程代理，游戏规则、碰撞和资产导入仍需项目流程实现。

标签: `Pixel art` · `Sprite` · `Tileset` · `MCP` · `Commercial service`. 资料审阅日期: 2026-10-18. 延伸阅读: [文档](https://www.pixellab.ai/docs)

**[Cavern](https://github.com/challacade/cavern)**

包含紧凑的探索关卡、动作机制与清爽的开源项目结构。

标签: `lua` · `love2d` · `2d` · `adventure` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/challacade/cavern). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Dungeon Crawl Stone Soup](https://github.com/crawl/crawl)**

拥有数十种职业与神明信仰体系，强调公平透明的策略深度。

标签: `cpp` · `lua` · `roguelike` · `tactics` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/crawl/crawl). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[A Dark Room](https://github.com/doublespeakgames/adarkroom)**

从点燃小屋火堆起步，逐步展开村庄经营、荒野探索与引人深思的叙事。

标签: `javascript` · `html5` · `text-adventure` · `minimalist` · `mpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/doublespeakgames/adarkroom). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Powder Toy](https://github.com/The-Powder-Toy/The-Powder-Toy)**

支持玩家自由搭建电路、爆破装置与生态循环并在线分享作品。

标签: `cpp` · `sdl` · `lua` · `physics` · `sandbox` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/The-Powder-Toy/The-Powder-Toy). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bitburner](https://github.com/bitburner-official/bitburner-src)**

玩家通过编写真实 JavaScript 脚本自动化黑客入侵、股票交易与帮派管理。

标签: `typescript` · `programming-game` · `incremental` · `rpg` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/bitburner-official/bitburner-src). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[TripleA](https://github.com/triplea-game/triplea)**

内置丰富地图与规则变体，支持单人对抗 AI 及全球异步多人对局。

标签: `java` · `strategy` · `board-game` · `multiplayer` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/triplea-game/triplea). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[C-Dogs SDL](https://github.com/cxong/cdogs-sdl)**

保留复古像素手感，并加入现代分辨率支持与内置任务编辑器。

标签: `c` · `sdl2` · `2d` · `shooter` · `co-op` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/cxong/cdogs-sdl). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[FreeCol](https://github.com/FreeCol/freecol)**

玩家经营新大陆定居点、发展贸易、周旋外交并最终争取独立。

标签: `java` · `strategy` · `turn-based` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/FreeCol/freecol). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Stendhal](https://github.com/arianne/stendhal)**

采用 2D 像素世界与丰富的任务线、社交公会和持续扩充的地图内容。

标签: `java` · `javascript` · `mmorpg` · `adventure` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/arianne/stendhal). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[LinCity-NG](https://github.com/lincity-ng/lincity-ng)**

提供等距视角界面与能源、水资源、交通、环保等多维模拟指标。

标签: `cpp` · `city-builder` · `simulation` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/lincity-ng/lincity-ng). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Hedgewars](https://github.com/hedgewars/hw)**

刺猬小队搭配丰富的创意武器与物理抛物线机制，娱乐性极强。

标签: `cpp` · `pascal` · `2d` · `artillery` · `multiplayer` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/hedgewars/hw). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[OpenClonk](https://github.com/openclonk/openclonk)**

玩家操控敏捷的 Clonk 角色在可破坏地下世界中采集矿产与决斗。

标签: `cpp` · `2d` · `multiplayer` · `sandbox` · `isc` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/openclonk/openclonk). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Wyrmsun](https://github.com/andrettin/wyrmsun)**

引入英雄特质、王朝更迭、地下洞穴地图与详实的百科背景。

标签: `cpp` · `strategy` · `historical` · `modding` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/andrettin/wyrmsun). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Pingus](https://github.com/PIngus/pingus)**

受《旅鼠》启发，玩家为行进中的企鹅分配挖掘、搭建等技能以抵达终点。

标签: `cpp` · `sdl3` · `2d` · `puzzle` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/PIngus/pingus). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Enigma](https://github.com/enigma-game/enigma)**

利用惯性、磁力与机关互动寻找并配对相同颜色的石块。

标签: `cpp` · `puzzle` · `physics` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/enigma-game/enigma). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Frozen Bubble (Android)](https://github.com/videogameboy76/frozenbubbleandroid)**

提供离线单人关卡挑战、物理瞄准与清爽的移动端触控体验。

标签: `java` · `android` · `puzzle` · `arcade` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/videogameboy76/frozenbubbleandroid). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[FreeOrion](https://github.com/freeorion/freeorion)**

涵盖星系探索、星球殖民、科技树研发、飞船设计与外交博弈。

标签: `cpp` · `python` · `4x` · `space` · `strategy` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/freeorion/freeorion). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[HyperRogue](https://github.com/zenorogue/hyperrogue)**

在奇特的双曲平面空间中结合解谜式战术走位与数十种生态区域。

标签: `cpp` · `sdl` · `roguelike` · `non-euclidean` · `geometry` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/zenorogue/hyperrogue). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Pixel Dungeon](https://github.com/watabou/pixel-dungeon)**

启发了众多活跃分支作品，包含完整的回合制地牢探索与装备系统。

标签: `java` · `libgdx` · `roguelike` · `pixel-art` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/watabou/pixel-dungeon). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[StepMania](https://github.com/stepmania/stepmania)**

长期支撑庞大的社区谱面、主题皮肤与外设跳舞毯生态。

标签: `cpp` · `lua` · `rhythm` · `arcade` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/stepmania/stepmania). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Athena Crisis](https://github.com/nkzw-tech/athena-crisis)**

支持多平台在线对战、战役编辑器与精致的像素战场表现。

标签: `typescript` · `tactical-strategy` · `turn-based` · `open-core` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/nkzw-tech/athena-crisis). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Freeciv](https://github.com/freeciv/freeciv)**

提供丰富的规则集定制、单人 AI 对局与全球在线多人匹配。

标签: `c` · `strategy` · `4x` · `turn-based` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/freeciv/freeciv). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Cataclysm: Bright Nights](https://github.com/cataclysmbn/Cataclysm-BN)**

在保留高自由度末日探索的同时精简冗余微操并强化爽快体验。

标签: `cpp` · `roguelike` · `survival` · `sci-fi` · `cc-by-sa-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/cataclysmbn/Cataclysm-BN). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[OpenHV](https://github.com/OpenHV/OpenHV)**

拥有独立原创美术与阵营设计，支持现代多人联机与地图编辑。

标签: `csharp` · `openra` · `rts` · `pixel-art` · `sci-fi` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/OpenHV/OpenHV). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Performous](https://github.com/performous/performous)**

兼容多种常见音游谱面与麦克风音高检测，适合聚会多人同乐。

标签: `cpp` · `rhythm` · `karaoke` · `music` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/performous/performous). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Dust Racing 2D](https://github.com/juzzlin/DustRacing2D)**

内置赛道编辑器，支持本地多人分屏与多种物理摩擦地形。

标签: `cpp` · `qt` · `opengl` · `racing` · `level-editor` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/juzzlin/DustRacing2D). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[ITGmania](https://github.com/itgmania/itgmania)**

强化判定精准度、成绩统计与现代竞赛主题支持。

标签: `cpp` · `lua` · `rhythm` · `dance-game` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/itgmania/itgmania). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Blobby Volley 2](https://github.com/danielknobe/blobbyvolley2)**

以极简双键物理击球带来轻松有趣的竞技体验。

标签: `cpp` · `sdl2` · `arcade` · `multiplayer` · `sports` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/danielknobe/blobbyvolley2). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Astro Loop](https://github.com/PubDeer/astro-loop)**

融合随机升级、波次敌袭与适合移动端的直观操控。

标签: `android` · `roguelike` · `shooter` · `f-droid` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/PubDeer/astro-loop). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Simutrans](https://github.com/simutrans/simutrans)**

支持公路、铁路、水运与航空多式联运规划及经济供应链模拟。

标签: `cpp` · `simulation` · `tycoon` · `transport` · `artistic-1.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/simutrans/simutrans). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Dead Ascend](https://github.com/larpon/DeadAscend)**

具备原创插画氛围、物品组合谜题与跨平台桌面/移动支持。

标签: `qml` · `javascript` · `adventure` · `puzzle` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/larpon/DeadAscend). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[OpenSoldat (Soldat 1.8 Remastered)](https://github.com/soldat/soldat)**

以喷气背包机动、物理手雷与快节奏竞技对战闻名。

标签: `pascal` · `sdl2` · `2d` · `multiplayer` · `shooter` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/soldat/soldat). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[LBreakoutHD](https://github.com/midzer/lbreakouthd)**

保留经典关卡与丰富道具机制，兼容桌面与网页即时游玩。

标签: `c` · `wasm` · `arcade` · `breakout` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/midzer/lbreakouthd). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[SnappyFrog](https://github.com/pierotofy/snappyfrog)**

适配桌面、Android、iOS 与电视端，呈现轻松明快的像素跳跃体验。

标签: `java` · `libgdx` · `arcade` · `8-bit` · `apache-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pierotofy/snappyfrog). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[2048](https://github.com/gabrielecirulli/2048)**

规则极简却极具上瘾性，是现代休闲网页益智游戏的代表作。

标签: `javascript` · `html5` · `puzzle` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/gabrielecirulli/2048). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Hextris](https://github.com/Hextris/hextris)**

结合下落方块与六边几何匹配，适合碎片时间挑战高分。

标签: `javascript` · `html5` · `puzzle` · `browser-game` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Hextris/hextris). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[UltraStar Deluxe](https://github.com/UltraStar-Deluxe/USDX)**

内置实时音高评分、歌曲编辑器与活跃的社区曲库格式支持。

标签: `pascal` · `rhythm` · `karaoke` · `music` · `party-game` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/UltraStar-Deluxe/USDX). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[WarMUX](https://github.com/yeKcim/warmux)**

支持多平台本地与联机对战，提供丰富地形与创意武器。

标签: `cpp` · `sdl` · `2d` · `artillery` · `turn-based` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/yeKcim/warmux). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Kobo Deluxe](https://github.com/olofson/kobodeluxe)**

保留紧凑的高速太空要塞爆破体验并改进音效与画面表现。

标签: `c` · `cpp` · `sdl` · `arcade` · `shmup` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/olofson/kobodeluxe). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Rocks'n'Diamonds](https://github.com/ArtsoftEntertainment/rocksndiamonds)**

内置丰富关卡集与强大的自定义地图及规则编辑器。

标签: `c` · `sdl` · `emscripten` · `puzzle` · `arcade` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ArtsoftEntertainment/rocksndiamonds). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Tales of Maj'Eyal (T-Engine4)](https://github.com/pakoito/ToME---t-engine4)**

提供深度的职业技能协同、无消耗资源冷却战斗与活跃模组生态。

标签: `c` · `lua` · `roguelike` · `rpg` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pakoito/ToME---t-engine4). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Chromium B.S.U. (Web/WASM)](https://github.com/midzer/chromium-bsu)**

以极高弹幕密度、强力自爆机制与直观操作著称。

标签: `cpp` · `wasm` · `arcade` · `shmup` · `artistic-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/midzer/chromium-bsu). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Lichess (lila)](https://github.com/lichess-org/lila)**

驱动 Lichess.org 的核心 Scala/TypeScript 代码库，支持实时对局、战术谜题、棋局分析与全球联机。

标签: `scala` · `typescript` · `chess` · `multiplayer` · `browser-game` · `agpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/lichess-org/lila). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[BrowserQuest](https://github.com/mozilla/browserquest)**

基于 WebSocket 实现轻量级多人地牢探索、装备收集与像素风世界交互。

标签: `javascript` · `html5` · `mmorpg` · `multiplayer` · `browser-game` · `mpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/mozilla/browserquest). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Sandspiel](https://github.com/maxbittker/sandspiel)**

玩家可自由组合沙、水、火、植物等元素观察真实物理化学反应与连锁生态。

标签: `rust` · `wasm` · `webgl` · `falling-sand` · `physics` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/maxbittker/sandspiel). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Cytopia](https://github.com/CytopiaTeam/Cytopia)**

支持多平台桌面运行、自定义建筑扩展与社区模组生态。

标签: `cpp` · `sdl2` · `city-builder` · `isometric` · `pixel-art` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/CytopiaTeam/Cytopia). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[/tg/station (Space Station 13)](https://github.com/tgstation/tgstation)**

围绕 Space Station 13 架构演化出丰富的职业分工、科研、工程与涌现式多人事件。

标签: `byond` · `multiplayer` · `sci-fi` · `roleplay` · `simulation` · `agpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/tgstation/tgstation). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Open Surge](https://github.com/alemart/opensurge)**

支持关卡编辑、脚本扩展与跨平台桌面游玩。

标签: `c` · `2d` · `platformer` · `retro` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/alemart/opensurge). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Antimatter Dimensions](https://github.com/IvarK/AntimatterDimensionsSourceCode)**

以指数级数值扩张与深度策略解锁循环著称，适合长期游玩与数值设计研究。

标签: `javascript` · `vue` · `incremental` · `idle` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/IvarK/AntimatterDimensionsSourceCode). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Curse of War](https://github.com/a-nikolaev/curseofwar)**

采用简洁的领土扩张与兵力调度机制，主打高频战术决策。

标签: `c` · `rts` · `strategy` · `ncurses` · `sdl` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/a-nikolaev/curseofwar). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Chirperjax](https://github.com/SergiusIW/chirperjax)**

展示 Rust + WASM 在浏览器端构建流畅像素动作游戏的完整实践。

标签: `rust` · `wasm` · `webgl` · `2d` · `platformer` · `browser-game` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/SergiusIW/chirperjax). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Trimps](https://github.com/Trimps/Trimps.github.io)**

提供丰富的建筑树、装备升级、挑战模式与长期成长曲线。

标签: `javascript` · `incremental` · `idle` · `rpg` · `browser-game` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Trimps/Trimps.github.io). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Seven Kingdoms: Ancient Adversaries (7kaa)](https://github.com/the3dfxdude/7kaa)**

原版商业作品释出后由社区长期维护，支持现代分辨率与跨平台编译。

标签: `cpp` · `rts` · `strategy` · `classic` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/the3dfxdude/7kaa). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[React Phaser Three Game](https://github.com/Aristona/react-phaser-three-game)**

展示了多前端图形栈协同构建轻度休闲网页游戏的工程结构。

标签: `javascript` · `react` · `phaser` · `threejs` · `idle` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Aristona/react-phaser-three-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Mana World](https://github.com/themanaworld/tmwa-client-data)**

包含完整的像素地图、任务脚本、怪物设定与社区协作管线。

标签: `2d` · `mmorpg` · `pixel-art` · `rpg` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/themanaworld/tmwa-client-data). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Candy Box 2](https://github.com/candybox2/candybox2.github.io)**

从简单的糖果计数逐步展开为包含探索、任务、魔法与 Boss 战的奇幻世界。

标签: `typescript` · `ascii` · `incremental` · `rpg` · `browser-game` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/candybox2/candybox2.github.io). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Mighty Mike (Power Pete)](https://github.com/jorio/mightymike)**

修复了现代平台兼容性问题，完整还原原作街机射击与关卡玩法。

标签: `c` · `sdl` · `2d` · `action` · `retro` · `cc-by-nc-sa-4.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jorio/mightymike). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bos Wars](https://github.com/OS2World/GAME-SDL-STRATEGY-BosWars)**

以持续采集与即时消耗的节奏驱动快节奏对战，内置地图编辑器。

标签: `cpp` · `sdl` · `rts` · `strategy` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/OS2World/GAME-SDL-STRATEGY-BosWars). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Pixel Wheels](https://github.com/agateau/pixelwheels)**

使用 libGDX 构建，包含多条赛道、道具系统、AI 对手与本地分屏对战。

标签: `java` · `libgdx` · `2d` · `racing` · `arcade` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/agateau/pixelwheels). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Tux Football](https://github.com/P-EO/TuxFootball)**

操作简洁流畅，支持单人对抗电脑及双人本地联机。

标签: `cpp` · `sdl` · `2d` · `sports` · `soccer` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/P-EO/TuxFootball). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[IsoCity](https://github.com/victorqribeiro/isocity)**

打开浏览器即可直接规划道路、住宅、商业与工业分区并实时观察城市生长。

标签: `javascript` · `isometric` · `city-builder` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/victorqribeiro/isocity). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Etterna](https://github.com/etternagame/etterna)**

主打高精度判定、难度评分算法、回放分析与海量自制谱面支持。

标签: `cpp` · `rhythm` · `music-game` · `competitive` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/etternagame/etterna). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Cataclysm: The Last Generation](https://github.com/Cataclysm-TLG/Cataclysm-TLG)**

强调精细的生存模拟、载具改造、基地建造与高自由度末日探索。

标签: `cpp` · `roguelike` · `survival` · `post-apocalyptic` · `cc-by-sa-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Cataclysm-TLG/Cataclysm-TLG). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[FreeRCT](https://github.com/FreeRCT/FreeRCT)**

支持自定义轨道设计、园区路径规划、游客模拟与财政管理。

标签: `cpp` · `simulation` · `tycoon` · `theme-park` · `wasm` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/FreeRCT/FreeRCT). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Project OutFox](https://github.com/TeamRizu/OutFox)**

兼容多种经典音游谱面格式，持续优化渲染性能与输入延迟。

标签: `cpp` · `rhythm` · `music-game` · `simulation` · `apache-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/TeamRizu/OutFox). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Two Hours One Life](https://github.com/twohoursonelife/OneLife)**

从《One Hour One Life》分支而来，放宽生命周期并强化部落发展体验。

标签: `cpp` · `multiplayer` · `survival` · `crafting` · `public-domain` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/twohoursonelife/OneLife). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[DDRogue / PrincessRL / TraumaRL](https://github.com/flend/roguelike)**

展示不同美术与战斗机制设计的轻量化回合制地牢探索实现。

标签: `roguelike` · `dungeon-crawler` · `ascii` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/flend/roguelike). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Clockwork Cat](https://github.com/patrickgh3/clockwork)**

围绕发条机械与时机把握设计紧凑关卡，适合学习 Game Jam 作品结构。

标签: `actionscript` · `puzzle` · `platformer` · `ludum-dare` · `jam-winner` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/patrickgh3/clockwork). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Mignosaurus](https://github.com/citronneur/mignosaurus)**

展示了 Rust/WASM 极简网页游戏的构建管线与运行方式。

标签: `rust` · `wasm` · `2d` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/citronneur/mignosaurus). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Umoria (The Dungeons of Moria)](https://github.com/dungeons-of-moria/umoria)**

社区维护的现代移植版本，完整保留经典终端回合制探险体验。

标签: `cpp` · `roguelike` · `dungeon-crawler` · `ascii` · `classic` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/dungeons-of-moria/umoria). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[One Hour One Life](https://github.com/jasonrohrer/OneLife)**

玩家在 60 分钟的一生中养育后代、发展科技并为后世留下真实遗迹。

标签: `cpp` · `multiplayer` · `survival` · `indie` · `public-domain` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jasonrohrer/OneLife). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Race Into Space](https://github.com/raceintospace/raceintospace)**

玩家统筹研发预算、航天员训练、发射窗口与航天器可靠性。

标签: `cpp` · `strategy` · `space` · `historical` · `classic` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/raceintospace/raceintospace). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[My Keyboard is Full of Ants!](https://github.com/jeremycryan/LD56)**

将实体键盘布局直接转化为游戏场地与敌人路径，机制极具新意。

标签: `word-game` · `typing` · `ludum-dare` · `jam-winner` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jeremycryan/LD56). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Numpty Physics](https://github.com/thp/numptyphysics)**

玩家通过手绘几何图形驱动物理机关并引导目标完成接触。

标签: `cpp` · `box2d` · `physics` · `puzzle` · `level-editor` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/thp/numptyphysics). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Micropolis](https://github.com/SimHacker/micropolis)**

奠定了现代城市建造品类的底层模拟算法与网格经济模型。

标签: `c` · `tcl` · `city-builder` · `simulation` · `classic` · `gpl` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/SimHacker/micropolis). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Allostasis Game](https://github.com/sandboxnu/allostasis-game)**

玩家需要在动态变化的环境压力下维持内部关键指标稳定。

标签: `javascript` · `survival` · `simulation` · `browser-game` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/sandboxnu/allostasis-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Phaser 3 Platform Game](https://github.com/ncpleslie/PlatformGame)**

源码结构清晰，适合作为 Phaser 3 平台跳跃项目的入门参考。

标签: `javascript` · `phaser` · `2d` · `platformer` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ncpleslie/PlatformGame). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[VVVVVV](https://github.com/TerryCavanagh/VVVVVV)**

官方公开完整 C++ 源码，以“无法跳跃、只能翻转重力”的核心机制塑造经典关卡。

标签: `cpp` · `sdl` · `platformer` · `puzzle` · `indie` · `custom-nc` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/TerryCavanagh/VVVVVV). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Godot Open RPG](https://github.com/gdquest-demos/godot-open-rpg)**

涵盖地图探索、队伍战斗、技能系统、对话与界面架构，兼顾游玩与工程示范。

标签: `godot` · `gdscript` · `rpg` · `turn-based` · `jrpg` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/gdquest-demos/godot-open-rpg). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Javascript Racer](https://github.com/jakesgordon/javascript-racer)**

经典网页伪 3D 透视道路渲染范例，直接可在浏览器中高速驰骋。

标签: `javascript` · `html5` · `canvas` · `racing` · `pseudo-3d` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jakesgordon/javascript-racer). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Particle Clicker](https://github.com/particle-clicker/particle-clicker)**

以轻松的放置升级玩法介绍探测器工程、实验数据采集与物理学发现。

标签: `javascript` · `html5` · `incremental` · `physics` · `educational` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/particle-clicker/particle-clicker). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Godot 2D Builder](https://github.com/gdquest-demos/godot-2d-builder)**

展示传送带物流、电力网络、机器运作与网格建造系统的清晰代码结构。

标签: `godot` · `gdscript` · `automation` · `factory` · `simulation` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/gdquest-demos/godot-2d-builder). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[HTML5 Asteroids](https://github.com/dmcinnes/HTML5-Asteroids)**

拥有干脆利落的惯性物理与粒子特效，零外部依赖即可在浏览器游玩。

标签: `javascript` · `html5` · `canvas` · `arcade` · `shooter` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/dmcinnes/HTML5-Asteroids). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Aquaria (Open Source Edition)](https://github.com/AquariaOSE/Aquaria)**

结合歌声魔法、自由潜水探索与手绘海洋世界，源码由社区持续适配现代平台。

标签: `cpp` · `sdl` · `action-adventure` · `metroidvania` · `underwater` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/AquariaOSE/Aquaria). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Classic Pool Game](https://github.com/henshmi/Classic-Pool-Game)**

内置拟真球体碰撞与摩擦物理，界面直观易上手。

标签: `javascript` · `html5` · `canvas` · `sports` · `billiards` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/henshmi/Classic-Pool-Game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Valyria Tear](https://github.com/ValyriaTear/ValyriaTear)**

具备完整的城镇、迷宫、任务线与精美的手绘像素风场景。

标签: `cpp` · `lua` · `jrpg` · `rpg` · `pixel-art` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ValyriaTear/ValyriaTear). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The House Game](https://github.com/arturkot/the-house-game)**

通过插画风房间探索、线索收集与物品交互推进谜题进程。

标签: `javascript` · `html5` · `point-and-click` · `adventure` · `puzzle` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/arturkot/the-house-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Room for Change](https://github.com/antionio/game-off-2013)**

将环境空间重组融入即时战斗，展现简洁巧妙的机制创新。

标签: `java` · `game-off` · `puzzle` · `action` · `apache-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/antionio/game-off-2013). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[FreeGish](https://github.com/freegish/freegish)**

社区维护的跨平台移植版，保留独特的黏液软体运动与动量谜题。

标签: `c` · `sdl2` · `physics` · `platformer` · `puzzle` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/freegish/freegish). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[ManaPlus](https://github.com/ManaPlus/ManaPlus)**

提供丰富的界面定制、社交功能、控制器支持与跨平台构建。

标签: `cpp` · `sdl` · `mmorpg` · `rpg` · `multiplayer` · `gpl-2.0+` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ManaPlus/ManaPlus). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Dead Valley](https://github.com/dmcinnes/dead-valley)**

包含漂移物理、坡道飞跃与开放式地形探索。

标签: `javascript` · `html5` · `driving` · `sandbox` · `top-down` · `cc-by-nc-4.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/dmcinnes/dead-valley). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Source of Tales](https://github.com/tales/sourceoftales)**

支持合作探索、任务剧情与社区内容扩展。

标签: `lua` · `rpg` · `fantasy` · `pixel-art` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/tales/sourceoftales). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[JSkat](https://github.com/b0n541/jskat)**

提供规则完整的单机 AI 对战与局域网/在线牌局支持。

标签: `java` · `card-game` · `skat` · `strategy` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/b0n541/jskat). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[LaserKombat](https://github.com/sharkwouter/laserkombat)**

玩家需精确规划彩色光束路径以达成关卡目标。

标签: `cpp` · `puzzle` · `logic` · `grid` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/sharkwouter/laserkombat). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Znax](https://github.com/joyrider3774/Znax)**

主打快速连锁反应与高分挑战节奏。

标签: `cpp` · `arcade` · `puzzle` · `retro` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/joyrider3774/Znax). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[StarMines: The Next Generation](https://github.com/jkarjala/starmines-tng)**

玩家需在惯性漂移中精准规避并清除危险地雷。

标签: `scala` · `space` · `arcade` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jkarjala/starmines-tng). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Uncaved (GMTK Game Jam)](https://github.com/rbaltrusch/uncaved-gmtk)**

轻量级可玩原型，展示有限开发周期内的核心循环实现。

标签: `gmtk` · `game-jam` · `indie` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/rbaltrusch/uncaved-gmtk). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Secret Chronicles of Dr. M.](https://github.com/Secretchronicles/TSC)**

包含大量社区关卡与可扩展的机关、敌人和剧情脚本。

标签: `cpp` · `ruby` · `platformer` · `level-editor` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Secretchronicles/TSC). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Mewsterpiece](https://github.com/js13kGames/mewsterpiece)**

展示了极致代码压缩与轻量网页图形渲染技巧。

标签: `javascript` · `js13k` · `casual` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/mewsterpiece). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Unknown Horizons (Godot Port)](https://github.com/unknown-horizons/godot-port)**

围绕海岛资源采集、供应链贸易与殖民地扩张构建经典策略循环。

标签: `godot` · `gdscript` · `rts` · `city-builder` · `economy` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/unknown-horizons/godot-port). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[PyChess](https://github.com/pychess/pychess)**

支持 FICS 联机、残局谜题、棋局分析与多种棋盘主题。

标签: `python` · `chess` · `board-game` · `strategy` · `multiplayer` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pychess/pychess). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Anti-mine](https://github.com/lucasnlm/antimine-android)**

提供无猜模式、Material 界面设计与舒适的手势操作体验。

标签: `kotlin` · `android` · `puzzle` · `logic` · `minesweeper` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/lucasnlm/antimine-android). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[PyChess Variants](https://github.com/pychess/pychess-variants)**

基于 Web 提供多变体实时匹配、战术训练与锦标赛功能。

标签: `python` · `board-game` · `chess` · `shogi` · `xiangqi` · `multiplayer` · `agpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pychess/pychess-variants). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Hypnagonia](https://github.com/db0/hypnagonia)**

结合心理状态机制与层层深入的牌组协同构筑策略。

标签: `deckbuilder` · `roguelite` · `card-game` · `indie` · `agpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/db0/hypnagonia). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bounce Back](https://github.com/js13kGames/bounce-back)**

在 13KB 限制内实现程序化地牢、商店、多种武器与爽快打击感。

标签: `javascript` · `js13k` · `roguelite` · `action` · `award-winner` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/bounce-back). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Neatness](https://github.com/js13kGames/the-neatness)**

以极具艺术感的极简线条与氛围音效构建独特空间探索。

标签: `javascript` · `js13k` · `puzzle` · `adventure` · `award-winner` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/the-neatness). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Super Castle Game](https://github.com/js13kGames/super-castle-game)**

兼顾触摸交互与紧凑的资源布局策略挑战。

标签: `javascript` · `js13k` · `management` · `sandbox` · `award-winner` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/super-castle-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Robin of Thirteensley](https://github.com/js13kGames/robin-of-thirteensley)**

凭借细腻的复古视觉滤镜与流畅探索体验在微型赛事中脱颖而出。

标签: `typescript` · `webgl` · `js13k` · `adventure` · `retro` · `award-winner` · `isc` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/robin-of-thirteensley). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Erase the Secret](https://github.com/Luke-Parker1/Game-Off-2024)**

以高速位移潜行与紧凑关卡节奏为核心玩法。

标签: `godot` · `gdscript` · `game-off` · `action` · `stealth` · `award-winner` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Luke-Parker1/Game-Off-2024). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Polygone - Trust Not Found](https://github.com/js13kGames/polygone-trust-not-found)**

由 @Ryuno-Ki 创作，呈现轻量级概念解谜与简洁交互设计。

标签: `javascript` · `js13k` · `puzzle` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/polygone-trust-not-found). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Hauberk](https://github.com/munificent/hauberk)**

拥有精致的程序化地牢生成算法、流畅照明渲染与深度装备系统。

标签: `dart` · `roguelike` · `dungeon-crawler` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/munificent/hauberk). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[space-shooter.c](https://github.com/tsherif/space-shooter.c)**

零臃肿引擎依赖，直接编译至桌面与 Web，兼具游玩与底层教学价值。

标签: `c` · `opengl` · `webgl` · `emscripten` · `space-shooter` · `arcade` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/tsherif/space-shooter.c). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Tuxemon](https://github.com/Tuxemon/tuxemon)**

支持剧情冒险、回合制属性克制战斗与高度可扩展的模组数据管线。

标签: `python` · `rpg` · `monster-taming` · `2d` · `cross-platform` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Tuxemon/tuxemon). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[2048 Android](https://github.com/uberspot/2048-android)**

无广告、轻量流畅，提供简洁的移动端触控与撤回体验。

标签: `android` · `puzzle` · `offline` · `mobile-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/uberspot/2048-android). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[OpenCiv3](https://github.com/C7-Game/OpenCiv3)**

致力于在现代跨平台引擎上还原经典 4X 帝国发展、外交与战争体验。

标签: `godot` · `csharp` · `strategy` · `4x` · `turn-based` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/C7-Game/OpenCiv3). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[LambdaHack](https://github.com/LambdaHack/LambdaHack)**

强调小队战术指挥、纯函数式架构与高度可复用的游戏规则引擎。

标签: `haskell` · `roguelike` · `tactical` · `ascii` · `browser-game` · `bsd-3-clause` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/LambdaHack/LambdaHack). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Project Porcupine](https://github.com/teamporcupine/projectporcupine)**

支持舱室建设、氧气/电力管理、宇航员任务调度与脚本化内容扩展。

标签: `csharp` · `lua` · `base-building` · `simulation` · `sci-fi` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/teamporcupine/projectporcupine). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Witch Blast](https://github.com/Cirrus-Minor/witchblast)**

融合走位弹幕闪避、随机道具协同与多阶段 Boss 战斗。

标签: `cpp` · `roguelite` · `dungeon-crawler` · `action` · `2d` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Cirrus-Minor/witchblast). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Secret Maryo Chronicles](https://github.com/FluXy/SMC)**

《Secret Maryo Chronicles》社区版，保留经典的横版动作手感。

标签: `cpp` · `opengl` · `platformer` · `level-editor` · `2d` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/FluXy/SMC). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Retrohaunt](https://github.com/DennisBengs/retrohaunt)**

由 Dennis Bengs 制作，在 13KB 内打造出富有悬疑感的叙事与机制。

标签: `javascript` · `js13k` · `award-winner` · `2019` · `puzzle` · `adventure` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/DennisBengs/retrohaunt). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Dwarfs: There and Back Again](https://github.com/js13kGames/dwarfs-there-and-back-again)**

由 @mvasilkov 创作，融合矮人寻宝与轻策略规划。

标签: `javascript` · `js13k` · `award-winner` · `2019` · `adventure` · `mit` · `browser-game` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/dwarfs-there-and-back-again). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[nano-wirebot](https://github.com/js13kGames/nano-wirebot)**

在微型体积下实现灵敏操作与巧妙关卡推进。

标签: `javascript` · `js13k` · `award-winner` · `2019` · `puzzle` · `isc` · `browser-game` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/nano-wirebot). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Packabunchas](https://github.com/MattiaFortunati/packabunchas)**

由 Mattia Fortunati 创作，考验几何拼接与空间利用率规划。

标签: `javascript` · `js13k` · `award-winner` · `2021` · `puzzle` · `mit` · `browser-game` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/MattiaFortunati/packabunchas). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Black Hole Square](https://github.com/Quinten/black-hole-square)**

围绕引力与方块移动设计简洁烧脑的关卡挑战。

标签: `javascript` · `js13k` · `award-winner` · `2021` · `puzzle` · `pwa` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Quinten/black-hole-square). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[SHUTTLEDECK](https://github.com/arikwex/space-js13k2021)**

在极小体积中实现完整的回合制出牌策略与资源权衡。

标签: `javascript` · `js13k` · `award-winner` · `2021` · `deckbuilder` · `space` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/arikwex/space-js13k2021). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[First Contact](https://github.com/mvasilkov/space2021)**

通过文字与视觉交互呈现与未知文明首次接触的悬疑氛围。

标签: `javascript` · `js13k` · `award-winner` · `2021` · `space` · `gpl-3.0` · `browser-game` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/mvasilkov/space2021). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[OpenSkyscraper](https://github.com/fabianschuiki/OpenSkyscraper)**

支持楼层功能规划、电梯交通调度、租户需求与经济收支平衡。

标签: `cpp` · `simulation` · `city-builder` · `tower-sim` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/fabianschuiki/OpenSkyscraper). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[CHOCH](https://github.com/kostik1337/CHOCH)**

凭借浓郁的复古终端视觉与紧张的潜行机制获得高度评价。

标签: `javascript` · `shaders` · `webgl` · `stealth` · `js13k` · `award-winner` · `2020` · `wtfpl` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/kostik1337/CHOCH). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Stolen Sword](https://github.com/chiaogu/stolen-sword)**

用极简交互承载精准的跳跃、攻击与节奏躲避。

标签: `javascript` · `action` · `platformer` · `mobile-friendly` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/chiaogu/stolen-sword). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Last Spartan](https://github.com/ferronsays/js13k-TheLastSpartan)**

主打爽快近战反馈、波次防守与高分挑战。

标签: `javascript` · `action` · `hack-and-slash` · `survival` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ferronsays/js13k-TheLastSpartan). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[FOURFOLD](https://github.com/rottencandy/js13k2020)**

将视觉美感、空间逻辑与即时生成的声音反馈紧密结合。

标签: `javascript` · `puzzle` · `platformer` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/rottencandy/js13k2020). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Highway 404](https://github.com/herebefrogs/highway-404)**

致敬 SpyHunter 经典街机玩法，融入幽默的互联网故障梗。

标签: `javascript` · `racing` · `arcade` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/herebefrogs/highway-404). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Connection](https://github.com/fedetibaldo/connection-js13kgames2020)**

操作直觉化，节奏逐步升级，适合碎片时间游玩。

标签: `javascript` · `puzzle` · `js13k` · `award-winner` · `2020` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/fedetibaldo/connection-js13kgames2020). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Sojuz 404](https://github.com/markusfisch/Sojuz404)**

通过精细的像素/矢量构图与环境叙事营造孤寂宇宙氛围。

标签: `javascript` · `adventure` · `point-and-click` · `space` · `js13k` · `award-winner` · `2020` · `unlicense` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/markusfisch/Sojuz404). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Norman the Necromancer](https://github.com/danprince/norman-the-necromancer)**

支持召唤物协同、资源管理与多阶段强敌攻略。

标签: `typescript` · `tactics` · `boss-battles` · `js13k` · `award-winner` · `2022` · `unlicense` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/danprince/norman-the-necromancer). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Infernal Throne](https://github.com/js13kGames/infernal-throne)**

在微型体积内实现能力解锁、地图回溯与紧凑 Boss 战斗。

标签: `javascript` · `metroidvania` · `platformer` · `js13k` · `award-winner` · `2022` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/infernal-throne). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Raising Fighting Spirits](https://github.com/IgorFIE/theraisingfightingspirits)**

结合暗黑童话气质与简洁而富有深度的回合制出牌博弈。

标签: `javascript` · `card-game` · `strategy` · `js13k` · `award-winner` · `2022` · `isc` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/IgorFIE/theraisingfightingspirits). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Merlin vs Alfonso](https://github.com/js13kGames/merlin-vs-alfonso)**

巧妙改编棋子走法与战场地形，带来烧脑的回合制战术谜题。

标签: `javascript` · `strategy` · `puzzle` · `isometric` · `js13k` · `award-winner` · `2023` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/merlin-vs-alfonso). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Tiny Yurts](https://github.com/burntcustard/tiny-yurts)**

使用清爽矢量画面描绘草原蒙古包间的交通网络调度。

标签: `javascript` · `svg` · `strategy` · `path-building` · `js13k` · `award-winner` · `2023` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/burntcustard/tiny-yurts). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Cockatrice](https://github.com/Cockatrice/Cockatrice)**

提供牌库编辑、对局室管理、规则无关的自由桌面操作与回放功能。

标签: `card-game` · `tabletop` · `multiplayer` · `cpp` · `qt`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Cockatrice/Cockatrice). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[KeeperRL](https://github.com/miki151/keeperrl)**

既可扮演地下城领主经营巢穴，也可直接控制小队深入敌境突袭。

标签: `roguelike` · `rpg` · `dungeon` · `strategy` · `cpp` · `original`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/miki151/keeperrl). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Techmino](https://github.com/26F-Studio/Techmino)**

由 26F Studio 打造，提供精细手感调校、训练工具与竞技体验。

标签: `puzzle` · `arcade` · `tetris-like` · `original` · `cross-platform`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/26F-Studio/Techmino). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[beatoraja](https://github.com/exch-bms2/beatoraja)**

支持高刷新率、自定义皮肤、多键位模式与精准判定统计。

标签: `rhythm` · `music` · `java` · `libgdx` · `bms`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/exch-bms2/beatoraja). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Kandria](https://github.com/Shirakumo/kandria)**

具备流畅跑酷战斗、支线任务系统与完整开放的游戏源代码。

标签: `action-rpg` · `platformer` · `indie` · `lisp` · `original` · `steam`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Shirakumo/kandria). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[PySolFC](https://github.com/PySolFC/PySolFC)**

跨平台支持自定义卡背、音效、撤销步数与详细对局统计。

标签: `card-game` · `solitaire` · `python` · `puzzle` · `cross-platform`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/PySolFC/PySolFC). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Swarm Simulator](https://github.com/swarmsim/swarm)**

拥有清晰的数值分层与长期升级目标，是经典网页放置代表作。

标签: `incremental` · `idle` · `browser` · `strategy` · `original`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/swarmsim/swarm). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Massive Decks](https://github.com/Lattyware/massivedecks)**

内置自定义卡组导入与多人房间同步，适合朋友聚会开黑。

标签: `card-game` · `party` · `multiplayer` · `browser` · `elm` · `typescript`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Lattyware/massivedecks). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[IVAN (Iter Vehemens ad Necem)](https://github.com/Attnam/ivan)**

支持断肢替换、材质腐蚀与充满意外惊喜的涌现式冒险。

标签: `roguelike` · `rpg` · `simulation` · `cpp` · `original`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Attnam/ivan). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Evolution of Trust](https://github.com/ncase/trust)**

由 Nicky Case 使用 PixiJS 和 Howler.js 创作，将叙事节奏、AI 锦标赛模拟与沙盒控件融合于一款公有领域浏览器游戏中。

标签: `game-theory` · `narrative` · `simulation` · `browser` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ncase/trust). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Duelyst (Open Source)](https://github.com/open-duelyst/duelyst)**

原由 Counterplay Games 开发并以 CC0-1.0 释放至公有领域，包含完整客户端/服务端代码、手工像素精灵和竞技战术玩法。

标签: `ccg` · `tactics` · `turn-based` · `strategy` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/open-duelyst/duelyst). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Friday Night Funkin'](https://github.com/FunkinCrew/Funkin)**

由 The Funkin' Crew 基于 HaxeFlixel 开发，支持 Web、桌面与移动端，并拥有活跃的自定义曲目与模组社区（代码为 Apache-2.0，资产许可另计）。

标签: `rhythm` · `music` · `haxe` · `haxeflixel` · `moddable` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/FunkinCrew/Funkin). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[We Become What We Behold](https://github.com/ncase/wbwwb)**

由 Nicky Case 使用 PixiJS 和 Howler.js 制作，代码与原创美术均以 CC0-1.0 释放至公有领域，适合二次创作与教学研究。

标签: `satire` · `narrative` · `browser` · `javascript` · `pixijs` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ncase/wbwwb). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Parable of the Polygons](https://github.com/ncase/polygons)**

由 Vi Hart 与 Nicky Case 联合创作，结合拖拽交互玩法与实时人口分布图表，采用 CC0-1.0 许可。

标签: `simulation` · `interactive` · `browser` · `javascript` · `puzzle` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ncase/polygons). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Tanks of Freedom](https://github.com/w84death/Tanks-of-Freedom)**

由 P1X 基于 Godot 2.1 开发，提供跨平台战术遭遇战与手柄支持，代码和美术采用 MIT 许可（音频为 CC-BY-SA 4.0）。

标签: `turn-based` · `strategy` · `isometric` · `pixel-art` · `godot` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/w84death/Tanks-of-Freedom). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Nothing To Hide](https://github.com/ncase/nothing-to-hide)**

由 Nicky Case 以 CC0-1.0 发布，仓库保留了完整可玩的浏览器原型、关卡设计资产与源代码。

标签: `stealth` · `puzzle` · `browser` · `javascript` · `prototype` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ncase/nothing-to-hide). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Unitystation](https://github.com/unitystation/unitystation)**

跨平台并以 AGPL-3.0 开源，摆脱了对 BYOND 的依赖，支持联机职业分工、空间站灾难与社区服务器。

标签: `multiplayer` · `roleplay` · `sci-fi` · `unity` · `csharp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/unitystation/unitystation). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Starship Olympics](https://github.com/notapixelstudio/starship-olympics)**

由 notapixelstudio 基于 Godot 4 开发，支持对战、合作与单人模式，源码采用 MIT 许可（资产为 CC-BY-NC-SA）。

标签: `party` · `local-multiplayer` · `arcade` · `space` · `godot` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/notapixelstudio/starship-olympics). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Baystation 12](https://github.com/Baystation12/Baystation12)**

在 GitHub 上以 AGPL-3.0 活跃维护，围绕大型科研飞船运行复杂的涌现式多人故事。

标签: `roleplay` · `sci-fi` · `multiplayer` · `simulation` · `dreammaker` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Baystation12/Baystation12). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Goonstation](https://github.com/goonstation/goonstation)**

Space Station 13 历史最悠久且最具特色的社区分支之一，在 GitHub 上以 CC-BY-NC-SA 发布，包含丰富的脚本与自定义机制。

标签: `multiplayer` · `sandbox` · `sci-fi` · `roleplay` · `dreammaker` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/goonstation/goonstation). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Synergism](https://github.com/Pseudo-Corp/SynergismOfficial)**

基于 TypeScript 开发并以 MIT 许可开源，凭借复杂的后期机制积累了忠实玩家社区。

标签: `incremental` · `idle` · `browser` · `typescript` · `strategy` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Pseudo-Corp/SynergismOfficial). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Gish (Open Source)](https://github.com/blinry/gish)**

以 GPL-2.0 发布并提供对社区友好的打包与入门资产，开创了 2D 软体物理谜题与动量战斗玩法。

标签: `physics` · `platformer` · `indie` · `c` · `classic` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/blinry/gish). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[ROTA: Bend Gravity](https://github.com/HarmonyHoney/ROTA)**

由 HarmonyHoney 使用 Godot 3.6 制作，核心游戏代码与美术以 Unlicense 释出至公有领域（不含第三方插件）。

标签: `puzzle` · `platformer` · `gravity` · `godot` · `cross-platform` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/HarmonyHoney/ROTA). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Coming Out Simulator 2014](https://github.com/ncase/coming-out-simulator-2014)**

由 Nicky Case 创作并基于 Unlicense/CC0 释出至公有领域，包含分支对话树与 CC0 音效。

标签: `narrative` · `visual-novel` · `browser` · `javascript` · `indie` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ncase/coming-out-simulator-2014). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Worlds Upon The Wind](https://github.com/max99x/wutw-public)**

基于 Godot 4 与用于地图生成的 C++ GDExtension 构建，仓库包含完整 GDScript 代码、SVG/PSD 美术源文件及 Steam 构建脚本（因第三方许可不含音频）。

标签: `roguelite` · `deckbuilder` · `card-game` · `godot` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/max99x/wutw-public). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Abuse (1996 SDL2 Port)](https://github.com/antrad/Abuse_1996)**

源码原以 GPL-2.0 发布，这一现代 SDL2 移植版增加了自定义分辨率、垂直同步、手柄支持与资产提取工具。

标签: `run-and-gun` · `action` · `platformer` · `classic` · `sdl2` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/antrad/Abuse_1996). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[0h n0](https://github.com/Q42/0hn0)**

作为 0h h1 的姊妹作，使用原生 JavaScript 与 HTML5 编写，提供清爽的移动端友好体验与程序化关卡生成。

标签: `puzzle` · `logic` · `browser` · `javascript` · `minimalist` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Q42/0hn0). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Minilens](https://github.com/KOBUGE-Games/minilens)**

由 KOBUGE Games 基于 Godot 引擎开发并以 GPL-3.0 开源，将“无法跳跃”的简单限制转化为巧妙的环境谜题。

标签: `puzzle` · `platformer` · `godot` · `sci-fi` · `indie` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/KOBUGE-Games/minilens). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[A/B Street](https://github.com/a-b-street/abstreet)**

使用 Rust 编写，玩家可在真实街区中编辑车道、路口与信号灯，并模拟基于智能体的交通影响。

标签: `simulation` · `city-builder` · `traffic` · `openstreetmap` · `rust` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/a-b-street/abstreet). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Robocode](https://github.com/robo-code/robocode)**

长期活跃的竞技 AI 游戏，涵盖雷达扫描、能量管理、炮塔瞄准与社区赛事，采用 Eclipse Public License v1.0 许可。

标签: `programming` · `ai` · `battle` · `tank` · `java` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/robo-code/robocode). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Wolfcha](https://github.com/oil-oil/wolfcha)**

诞生于 Watcha x ModelScope 全球黑客松，包含预言家、女巫、猎人、守卫等身份、昼夜切换、口型同步动画与实时投票。

标签: `social-deduction` · `werewolf` · `ai` · `llm` · `browser` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/oil-oil/wolfcha). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Habitat](https://github.com/Museum-of-Art-and-Digital-Entertainment/habitat)**

由艺术与数字娱乐博物馆（The MADE）修复，难得地展示了最早商业化虚拟世界的系统架构。

标签: `mmorpg` · `retro` · `historic` · `virtual-world` · `preservation` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Museum-of-Art-and-Digital-Entertainment/habitat). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[orb.farm](https://github.com/MaxBittker/orb.farm)**

由 Max Bittker 创作，实时模拟光照、氧气与二氧化碳循环的元胞生态。

标签: `simulation` · `sandbox` · `ecosystem` · `browser` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/MaxBittker/orb.farm). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Mr. Rescue](https://github.com/SimonLarsen/mrrescue)**

由 Tangram Games 基于 LÖVE（Lua）制作，拥有爽快的水枪机制、道具与像素美术（代码为 zlib，资产为 CC-BY-SA-3.0）。

标签: `arcade` · `action` · `pixel-art` · `lua` · `love2d` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/SimonLarsen/mrrescue). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Cortex Command Community Project](https://github.com/cortex-command-community/Cortex-Command-Community-Project)**

将开源引擎与游戏数据合并为活跃维护的 AGPL-3.0 仓库，持续带来漏洞修复、Mod 支持与性能提升。

标签: `action` · `physics` · `destructible` · `sandbox` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/cortex-command-community/Cortex-Command-Community-Project). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Robocode Tank Royale](https://github.com/robocode-dev/tank-royale)**

基于 Kotlin 与 WebSocket 协议构建，提供现代跨平台图形界面、锦标赛运行器与可扩展 API，采用 Apache-2.0 许可。

标签: `programming` · `ai` · `battle` · `tank` · `kotlin` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/robocode-dev/tank-royale). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Emberwind](https://github.com/operasoftware/Emberwind)**

由 Opera Software 以 BSD-3-Clause 发布，将精美的手绘 2D 平台关卡与物理效果直接带入浏览器。

标签: `platformer` · `fantasy` · `html5` · `canvas` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/operasoftware/Emberwind). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Anuto](https://github.com/mjaun/android-anuto)**

提供纯净无广告的战术塔防体验，支持拖拽建造、强化、阶梯升级与多张地图。

标签: `tower-defense` · `strategy` · `android` · `java` · `mobile` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/mjaun/android-anuto). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Galaxy of Drones](https://github.com/galaxyofdrones/galaxyofdrones)**

基于 Laravel 和 Vue.js 开发，代码采用 MIT 许可（美术为 CC-BY-NC-SA-4.0；已于 2021 年 3 月归档），包含程序化星系与经济系统。

标签: `strategy` · `multiplayer` · `space` · `browser` · `vuejs` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/galaxyofdrones/galaxyofdrones). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Classic Blades of Exile](https://github.com/calref/cboe)**

基于 GPL-2.0 源码构建并适配现代平台（GitHub 仓库于 2026 年 6 月归档，后续开发迁移至 Codeberg）。

标签: `rpg` · `turn-based` · `fantasy` · `level-editor` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/calref/cboe). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Open Realm of Stars](https://github.com/tuomount/Open-Realms-of-Stars)**

采用 Java 编写，代码为 GPL-2.0、资产为 CC-BY-SA-3.0，提供丰富的 AI 对手与深度星际帝国管理体验。

标签: `4x` · `strategy` · `space` · `turn-based` · `java` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/tuomount/Open-Realms-of-Stars). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[ArchaicQuest II](https://github.com/ArchaicQuest/ArchaicQuest-II)**

将经典 MUD 深度与现代 Web 界面结合，提供实时 WebSocket 聊天/战斗及内置管理建造器，采用 MIT 许可。

标签: `mud` · `rpg` · `multiplayer` · `text-based` · `csharp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ArchaicQuest/ArchaicQuest-II). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Glider PRO](https://github.com/softdorothy/GliderPRO)**

原版 Mac 经典作品开源释出，包含丰富关卡机关与轻巧优雅的飞行物理。

标签: `arcade` · `platformer` · `classic` · `mac` · `c` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/softdorothy/GliderPRO). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Cendric](https://github.com/tizian/Cendric2)**

使用 C++ 与 SFML 开发，兼顾动作探索与角色成长深度。

标签: `rpg` · `platformer` · `action` · `indie` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/tizian/Cendric2). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Wisdom and/or Madness of the Crowds](https://github.com/ncase/crowds)**

将复杂社会网络理论转化为直观可玩的节点实验与叙事体验。

标签: `simulation` · `interactive` · `puzzle` · `web` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ncase/crowds). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[DungeonRush](https://github.com/rapiz1/DungeonRush)**

将经典贪吃蛇队列机制与地牢打怪、道具收集和 Boss 战巧妙融合。

标签: `arcade` · `roguelike` · `dungeon` · `snake` · `c` · `sdl2` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/rapiz1/DungeonRush). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[TetraForce](https://github.com/loudsmilestudios/TetraForce)**

支持地牢探索、联机合作与清爽像素风冒险体验。

标签: `rpg` · `action-adventure` · `multiplayer` · `godot` · `gdscript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/loudsmilestudios/TetraForce). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Koi Farm](https://github.com/jobtalle/Koi)**

通过遗传杂交培育独特花纹锦鲤，配合有机游动动画带来治愈体验。

标签: `simulation` · `casual` · `procedural` · `web` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jobtalle/Koi). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[2D Platformer Hunter](https://github.com/ta-david-yu/2D-Platformer-Hunter)**

致敬经典动作平台游戏，具备流畅的跳跃、冲刺与敌人交互手感。

标签: `platformer` · `action` · `indie` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ta-david-yu/2D-Platformer-Hunter). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Godot 2D Space Game](https://github.com/gdquest-demos/godot-2d-space-game)**

包含程序化星区、飞船物理与清晰模块化的 GDScript 架构。

标签: `space` · `exploration` · `action` · `godot` · `gdscript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/gdquest-demos/godot-2d-space-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Brain/Out](https://github.com/desertkun/brainout)**

开放客户端与服务端核心源码，涵盖联机同步、地图与战斗系统。

标签: `shooter` · `multiplayer` · `action` · `steam` · `java` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/desertkun/brainout). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Destination Sol](https://github.com/MovingBlocks/DestinationSol)**

支持无接缝星球着陆、飞船装配升级与派系空战。

标签: `space` · `shooter` · `arcade` · `rpg` · `java` · `libgdx` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/MovingBlocks/DestinationSol). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Liberation Circuit](https://github.com/linleyh/liberation-circuit)**

内置精巧的虚拟处理器与图形化编辑器，将硬核编程融入舰队对抗。

标签: `rts` · `programming` · `strategy` · `sci-fi` · `c` · `allegro` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/linleyh/liberation-circuit). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Lexica](https://github.com/lexica/lexica)**

支持多语言词库、离线游玩与清爽可定制的界面。

标签: `puzzle` · `word-game` · `android` · `java` · `f-droid` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/lexica/lexica). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[M.A.R.S. - a ridiculous shooter](https://github.com/thelaui/M.A.R.S.)**

支持多种飞船、武器模式与本地多人激战。

标签: `shooter` · `space` · `multiplayer` · `arcade` · `cpp` · `sfml` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/thelaui/M.A.R.S.). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Andor's Trail](https://github.com/AndorsTrailRelease/andors-trail)**

拥有庞大的手工地图、分支任务线与耐玩的回合制战斗系统。

标签: `rpg` · `roguelike` · `fantasy` · `android` · `java` · `f-droid` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/AndorsTrailRelease/andors-trail). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Principia](https://github.com/Bithack/principia)**

支持高度自由的机关设计与社区关卡分享。

标签: `sandbox` · `physics` · `puzzle` · `circuitry` · `cpp` · `lua` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Bithack/principia). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Lix](https://github.com/SimonN/LixD)**

代码与核心资源以公有领域释出，支持联机对抗与高自定义操作。

标签: `puzzle` · `multiplayer` · `level-editor` · `dlang` · `allegro` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/SimonN/LixD). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Cataclysm (original)](https://github.com/Whales/Cataclysm)**

奠定了自由建造、深度生存系统与新英格兰末日世界观。

标签: `roguelike` · `survival` · `post-apocalyptic` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Whales/Cataclysm). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bastet](https://github.com/fph/bastet)**

将经典规则与对抗性评估函数结合，带来极具挑战性的益智体验。

标签: `puzzle` · `arcade` · `terminal` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/fph/bastet). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Open Hexagon](https://github.com/vittorioromeo/SSVOpenHexagon)**

围绕几何脉冲躲避与动感电子乐打造极致肾上腺素节奏。

标签: `arcade` · `reflex` · `rhythm` · `steam` · `cpp` · `lua` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/vittorioromeo/SSVOpenHexagon). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Wagic, the Homebrew](https://github.com/WagicProject/wagic)**

拥有庞大的卡牌规则脚本引擎与活跃的社区自制扩展包。

标签: `card-game` · `strategy` · `ai` · `cross-platform` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/WagicProject/wagic). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Remixed Dungeon](https://github.com/NYRDS/remixed-dungeon)**

支持丰富模组、多语言本地化与移动端友好触控。

标签: `roguelike` · `rpg` · `dungeon` · `android` · `java` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/NYRDS/remixed-dungeon). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Alien Invasion](https://github.com/cykod/AlienInvasion)**

结构精炼、开箱即玩，非常适合作为 2D 网页射击参考。

标签: `arcade` · `shooter` · `space` · `html5` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/cykod/AlienInvasion). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Open Flood](https://github.com/GunshipPenguin/open_flood)**

规则直观、节奏轻松，提供多难度步数挑战与色盲友好主题。

标签: `puzzle` · `casual` · `android` · `java` · `f-droid` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/GunshipPenguin/open_flood). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Legend of Lua](https://github.com/challacade/legend-of-lua)**

结构清晰易读，适合作为独立 2D 冒险游戏开发与学习范例。

标签: `action-adventure` · `love2d` · `lua` · `web` · `2d` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/challacade/legend-of-lua). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[DynaDungeons](https://github.com/akien-mga/dynadungeons)**

支持本地多人对战与多种地图道具，也是早期 Godot 完整示例之一。

标签: `action` · `arcade` · `multiplayer` · `godot` · `gdscript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/akien-mga/dynadungeons). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Towns](https://github.com/supermalparit/Towns)**

社区维护开源版本，玩家建设地表村镇吸引英雄深入地底探索。

标签: `city-builder` · `rpg` · `colony-sim` · `steam` · `indie` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/supermalparit/Towns). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Dolphin Island 2](https://github.com/janmarcano/Dolphin-Island-2)**

主打轻快探索与海岛主题关卡，代码简洁便于二次创作。

标签: `platformer` · `pixel-art` · `godot` · `indie` · `2d` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/janmarcano/Dolphin-Island-2). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Frozen Bubble](https://github.com/kthakore/frozen-bubble)**

以企鹅发射彩色冰球与欢快音效成为 Linux 桌面代表作之一。

标签: `arcade` · `puzzle` · `multiplayer` · `classic` · `linux` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/kthakore/frozen-bubble). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bintris](https://github.com/Lallassu/bintris)**

适合喜爱逻辑推理与经典下落式消除的玩家。

标签: `puzzle` · `arcade` · `go` · `opengl` · `android` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Lallassu/bintris). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Madness Interactive Reloaded](https://github.com/studio-minus/madness-interactive-reloaded)**

提供流畅的慢动作枪战、物理交互、布娃娃系统与模组支持。

标签: `shooter` · `action` · `moddable` · `csharp` · `2d` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/studio-minus/madness-interactive-reloaded). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[1255 Burgomaster](https://github.com/Areso/1255-burgomaster)**

玩家扮演市长平衡财政、民意、贸易与防御，抵御外敌与灾害。

标签: `city-builder` · `idle` · `browser` · `strategy` · `medieval` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Areso/1255-burgomaster). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Ending](https://github.com/st33d/Ending)**

将每一步移动化为精准的棋盘推演，兼具短局爽感与策略深度。

标签: `puzzle` · `roguelike` · `turn-based` · `minimalist` · `2d` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/st33d/Ending). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Mountaincore](https://github.com/rossturner/mountaincore)**

聚焦地形开凿、工匠生产链、防御布局与市民需求管理。

标签: `colony-sim` · `management` · `java` · `libgdx` · `steam` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/rossturner/mountaincore). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[SDL Sopwith](https://github.com/fragglet/sdl-sopwith)**

完整保留 1980 年代原版快节奏投弹与格斗空战手感。

标签: `arcade` · `shooter` · `classic` · `sdl` · `c` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/fragglet/sdl-sopwith). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Shadow of the Wyrm](https://github.com/prolog/shadow-of-the-wyrm)**

采用经典的 ASCII/图块探索模式，强调深度角色养成与探索发现。

标签: `roguelike` · `rpg` · `cpp` · `lua` · `terminal` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/prolog/shadow-of-the-wyrm). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[l'Abbaye des Morts](https://github.com/nevat/abbayedesmorts-gpl)**

以宗教历史逃亡为背景，提供精准跳跃与经典像素配乐。

标签: `platformer` · `retro` · `pixel-art` · `c` · `sdl2` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/nevat/abbayedesmorts-gpl). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Mr. Snuggles Dungeon Adventure](https://github.com/unklnik/mr_snuggles_dungeon_adventure)**

以紧凑的关卡节奏和友好的上手难度带来复古冒险乐趣。

标签: `roguelite` · `action` · `go` · `raylib` · `steam` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/unklnik/mr_snuggles_dungeon_adventure). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Planet Blupi](https://github.com/blupi-games/planetblupi)**

控制小黄人 Blupi 伐木、采矿、修建房屋并破解数十个趣味关卡。

标签: `strategy` · `puzzle` · `isometric` · `classic` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/blupi-games/planetblupi). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Steam Sky](https://github.com/thindil/steamsky)**

使用 Ada 编写，驾驶定制飞艇穿梭浮空群岛并管理船员士气。

标签: `roguelike` · `steampunk` · `nim` · `sdl2` · `survival` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/thindil/steamsky). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[TECHMANIA](https://github.com/techmania-team/techmania)**

支持丰富自定义谱面、音效与主题皮肤，社区活跃度高。

标签: `rhythm` · `music` · `unity` · `csharp` · `editor` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/techmania-team/techmania). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[City of the Damned](https://github.com/gwathlobal/CotD)**

在被丧尸与恶魔侵蚀的城市中搜索物资并艰难求生。

标签: `roguelike` · `turn-based` · `common-lisp` · `ascii` · `sdl2` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/gwathlobal/CotD). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bitty Knight](https://github.com/unklnik/bitty_knight)**

以短小精悍的骑士冒险关卡展示经典复古动作手感。

标签: `action` · `arcade` · `go` · `raylib` · `steam` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/unklnik/bitty_knight). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Half-Earth Socialism](https://github.com/frnsys/half_earth)**

玩家统筹能源、农业与生态保护决策，在百年尺度上应对气候危机。

标签: `strategy` · `simulation` · `web` · `climate` · `indie` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/frnsys/half_earth). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[.Forty-Five](https://github.com/blueUserRed/forty-five)**

将弹巢旋转装填机制巧妙融入回合制策略对战。

标签: `deckbuilder` · `roguelite` · `kotlin` · `libgdx` · `steam` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/blueUserRed/forty-five). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Curvytron](https://github.com/Curvytron/curvytron)**

玩法致敬《Achtung, die Kurve!》，节奏紧凑且派对互动性强。

标签: `multiplayer` · `browser` · `arcade` · `html5` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Curvytron/curvytron). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Death and Taxes](https://github.com/oakwarrior/DeathAndTaxes)**

融合手绘美术、道德抉择与多结局分支故事线。

标签: `narrative` · `simulation` · `unity` · `steam` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/oakwarrior/DeathAndTaxes). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Stealth Roguelike (kiedtl)](https://github.com/kiedtl/roguelike)**

在 ASCII 网格地牢中利用光线、地形与沉默策略突破敌人封锁。

标签: `roguelike` · `stealth` · `terminal` · `ascii` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/kiedtl/roguelike). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Gooboo](https://github.com/Tendsty/gooboo)**

通过 Vue 构建，拥有长期推进的养成曲线与模块化玩法子系统。

标签: `idle` · `incremental` · `browser` · `strategy` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Tendsty/gooboo). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Shmup (Phaser)](https://github.com/Chmood/shmup)**

代码简洁清晰，展示了浏览器端 2D 射击的敌机波次与碰撞系统。

标签: `shmup` · `roguelike` · `phaser` · `browser` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Chmood/shmup). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bitfighter](https://github.com/bitfighter/bitfighter)**

包含夺旗、足球、护航等丰富模式以及内置关卡编辑器与机器人脚本。

标签: `shooter` · `multiplayer` · `space` · `sdl2` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/bitfighter/bitfighter). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Stuntcat](https://github.com/pygame/stuntcat)**

玩家操控踩在独轮车上的猫咪平衡抛接道具并躲避台下干扰。

标签: `arcade` · `pygame` · `python` · `community` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pygame/stuntcat). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Children of Ur](https://github.com/ChildrenOfUr/coUclient)**

保留奇特的手绘美术风格、收集制造玩法与轻松友善的社区氛围。

标签: `mmorpg` · `social` · `browser` · `dart` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ChildrenOfUr/coUclient). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[CivClicker](https://github.com/deathraygames/civ-clicker)**

通过轻量网页界面演绎人口分工、宗教、军事与奇观建设。

标签: `incremental` · `idle` · `civilization` · `browser` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/deathraygames/civ-clicker). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Azimuth](https://github.com/mdsteele/azimuth)**

使用 C++ 与 OpenGL 构建，拥有复古矢量美术与大气配乐。

标签: `metroidvania` · `action` · `vector` · `sdl2` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/mdsteele/azimuth). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Enchanted Fortress](https://github.com/subchannel13/EnchantedFortress)**

玩家布置防御建筑与兵力抵御多波次魔物围攻。

标签: `strategy` · `android` · `f-droid` · `java` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/subchannel13/EnchantedFortress). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Maelstrom](https://github.com/libsdl-org/Maelstrom)**

完整传承街机时代高速旋转射击手感与复古音效。

标签: `arcade` · `shooter` · `sdl` · `steam` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/libsdl-org/Maelstrom). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Shark Game](https://github.com/Cirrial/SharkGame)**

从一只鲨鱼出发逐步建立涵盖多物种与跨维度海洋的繁荣文明。

标签: `idle` · `incremental` · `browser` · `html5` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Cirrial/SharkGame). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Epicinium](https://github.com/abunchofhacks/Epicinium)**

支持多人异步对局，每场战斗留下的污染与废墟都会持久改变地图。

标签: `strategy` · `turn-based` · `multiplayer` · `steam` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/abunchofhacks/Epicinium). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Savage Wheels](https://github.com/kenamick/savagewheels)**

支持本地多人分屏对抗，带来轻松爽快的街机撞车竞技。

标签: `racing` · `arcade` · `demolition` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/kenamick/savagewheels). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Ardentryst](https://github.com/ardentryst/ardentryst)**

使用 Python/Pygame 编写，融合平台探索与剧情章节推进。

标签: `rpg` · `platformer` · `pygame` · `python` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ardentryst/ardentryst). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Li-Ri](https://github.com/petitlapin/Li-Ri)**

类似火车版贪吃蛇，适合全年龄段玩家轻松游玩。

标签: `arcade` · `casual` · `family` · `cross-platform` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/petitlapin/Li-Ri). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Hurrican](https://github.com/NebuPookins/hurrican)**

提供华丽弹幕、多武器切换与流畅的高帧率复古动作体验。

标签: `platformer` · `run-and-gun` · `action` · `sdl` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/NebuPookins/hurrican). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Deer Portal](https://github.com/deerportal/deerportal)**

支持本地多人对战，美术风格受自然生态与几何插画启发。

标签: `board-game` · `card-game` · `strategy` · `sfml` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/deerportal/deerportal). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Argentum Online Web](https://github.com/dcatanzaro/argentumonlineweb-servidor)**

将传统 2D 在线角色扮演游戏带入现代浏览器架构。

标签: `mmorpg` · `rpg` · `browser` · `server` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/dcatanzaro/argentumonlineweb-servidor). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Liquid War 5](https://github.com/ufoot/liquidwar5)**

采用独创的流体寻路算法，带来前所未有的大规模群体竞技手感。

标签: `strategy` · `arcade` · `multiplayer` · `original` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ufoot/liquidwar5). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Isleward](https://github.com/hayate891/isleward)**

主打可扩展插件系统、像素网格实时组队刷宝与轻量社区互动。

标签: `roguelike` · `mmo` · `browser` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/hayate891/isleward). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Me and My Shadow](https://github.com/acmepjz/meandmyshadow)**

内置丰富关卡包与编辑器，是时间克隆解谜机制的代表作。

标签: `puzzle` · `platformer` · `level-editor` · `sdl2` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/acmepjz/meandmyshadow). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Zanthor](https://github.com/pygame/zanthor)**

由 Pygame 社区成员打造，主打物理摧毁与幽默复古风格。

标签: `action` · `pygame` · `python` · `pyweek` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pygame/zanthor). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[PlanetCon](https://github.com/dftec-es/planetcon)**

通过简洁操作体验多星系兵力分配与扩地对抗节奏。

标签: `strategy` · `turn-based` · `android` · `space` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/dftec-es/planetcon). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Peg-E](https://github.com/gottcode/peg-e)**

基于 Qt 打造，自动生成可解棋盘关卡并记录历史步数。

标签: `puzzle` · `qt` · `desktop` · `casual` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/gottcode/peg-e). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Spectral Horn](https://github.com/js13kGames/spectral-horn)**

在严苛体积限制下实现完整可玩的浏览器端视觉与交互设计。

标签: `js13k-2026` · `winner` · `puzzle` · `physics` · `optics` · `mit` · `open-source`. 资料审阅日期: 2026-12-21. 延伸阅读: [Play / Entry page](https://js13kgames.com/2026/games/spectral-horn)

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/spectral-horn). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Catculus](https://github.com/anttihaavikko/catculus)**

以趣味猫咪与数学计算为主题，展示轻巧创意的纯前端实现。

标签: `js13k-2025` · `winner` · `puzzle` · `mit` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/anttihaavikko/catculus). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bevy Jam 5 Bullet Heaven](https://github.com/robertdodd/bevy_jam_5)**

基于 Rust 与 Bevy ECS 架构构建，展现流畅的大规模敌潮与升级反馈。

标签: `bevy` · `rust` · `bevy-jam-5` · `bullet-heaven` · `mit` · `apache-2` · `cc0` · `open-source`. 资料审阅日期: 2026-12-21. 延伸阅读: [Play / Entry page](https://robertdodd.itch.io/bevy-jam-5-reverse-bullet-hell)

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/robertdodd/bevy_jam_5). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[GGJ2026 (Cynichill)](https://github.com/Cynichill/GGJ2026)**

完整保留 48 小时极限开发原型源码，适合研究快节奏玩法迭代。

标签: `ggj-2026` · `global-game-jam` · `mit` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Cynichill/GGJ2026). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[The Stopbuck (GMTK 2025)](https://github.com/elliotfontaine/gmtk-2025-submission)**

围绕赛事主题打造紧凑有趣的创意机制与完整可玩流程。

标签: `gmtk-2025` · `gamejam` · `mit` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/elliotfontaine/gmtk-2025-submission). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[LD57-Game (HugoEnzo)](https://github.com/HugoEnzo/LD57-Game)**

以限时 Game Jam 形态呈现清晰的玩法循环与可复用工程结构。

标签: `ludum-dare` · `ld57` · `mit` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/HugoEnzo/LD57-Game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Algorithm Tower](https://github.com/Obidoe/GameOff2025)**

将算法逻辑元素融入攀塔与防御决策体验。

标签: `game-off-2025` · `python` · `pygame-ce` · `gpl-3` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Obidoe/GameOff2025). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Godot Wild Jam 26: Bloodbath (leovct/games)](https://github.com/leovct/games)**

呈现爽快的短局战斗节奏与清晰的 Godot 场景组织方式。

标签: `godot` · `godot-wild-jam` · `mit` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/leovct/games). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Quiet Grid](https://github.com/lendl/quiet-grid)**

专注纯粹的规则推演与舒缓无压力的益智游玩体验。

标签: `puzzle` · `kotlin` · `compose-multiplatform` · `offline` · `gpl-3` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/lendl/quiet-grid). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Solaris](https://github.com/solaris-games/solaris)**

受《Neptune's Pride》启发，主打长周期外交结盟、星系经济与舰队调度。

标签: `strategy` · `space` · `multiplayer` · `steam` · `gpl-3` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/solaris-games/solaris). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Fields of Everplast](https://github.com/WraithWinterly/Fields-of-Everplast)**

拥有清晰的项目结构与可扩展的游戏玩法系统。

标签: `platformer` · `godot` · `speedrun` · `steam` · `mit` · `cc0` · `open-source`. 资料审阅日期: 2026-12-21. 延伸阅读: [Website / Store / Demo](https://store.steampowered.com/app/1896630/Everplast/)

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/WraithWinterly/Fields-of-Everplast). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Rider From Outer Space](https://github.com/juan-burtet/RiderFromOuterSpace)**

呈现经典的科幻街机手感与明快的关卡节奏。

标签: `run-and-gun` · `action` · `godot` · `gpl-3` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/juan-burtet/RiderFromOuterSpace). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Tiny Crate](https://github.com/HarmonyHoney/tiny_crate)**

玩家举起、抛掷并堆叠木箱跨越紧绷的关卡障碍，画面清新、手感扎实。

标签: `godot` · `puzzle` · `platformer` · `unlicense` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/HarmonyHoney/tiny_crate). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[SNKRX](https://github.com/a327ex/SNKRX)**

使用 Lua 与 LÖVE2D 开发，通过英雄职业羁绊与走位躲避应对不断升级的敌潮。

标签: `lua` · `love2d` · `roguelite` · `arcade` · `shooter` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/a327ex/SNKRX). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Angband](https://github.com/angband/angband)**

受托尔金奇幻设定启发，拥有随机生成的深层地牢、职业种族搭配与高重玩价值。

标签: `c` · `roguelike` · `dungeon-crawler` · `procedural` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/angband/angband). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Zemeroth](https://github.com/ozkriff/zemeroth)**

强调紧凑的小队战术、地形互动与清爽直观的视觉反馈。

标签: `rust` · `2d` · `tactics` · `turn-based` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ozkriff/zemeroth). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Evolve Idle](https://github.com/pmotschmann/Evolve)**

从单细胞生命演进到星际帝国，包含多物种特性、科技树与转生机制。

标签: `javascript` · `incremental` · `idle` · `browser-game` · `strategy` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pmotschmann/Evolve). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Suroi](https://github.com/HasangerGames/suroi)**

致敬 Surviv.io，支持快速匹配、随机地形掩体与丰富的枪械道具组合。

标签: `typescript` · `pixijs` · `battle-royale` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/HasangerGames/suroi). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Roboden](https://github.com/quasilyte/roboden-game)**

玩家通过间接指令调控无人机殖民地采集、防御与进化，兼具策略性与轻快节奏。

标签: `go` · `ebitengine` · `rts` · `strategy` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/quasilyte/roboden-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Endgame: Singularity](https://github.com/singularity/singularity)**

聚焦算力基地分配、科技研发与隐蔽度风险管理。

标签: `python` · `strategy` · `simulation` · `ai` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/singularity/singularity). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Space Company](https://github.com/sparticle999/SpaceCompany)**

玩家从地球资源采集一路发展到戴森球工程与星系扩张。

标签: `incremental` · `idle` · `space` · `browser` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/sparticle999/SpaceCompany). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Burning Knight](https://github.com/egordorichev/BurningKnight)**

主打“诅咒越多奖励越丰厚”的贪婪风险回报机制与随机道具协同。

标签: `csharp` · `2d` · `roguelike` · `action` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/egordorichev/BurningKnight). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[AAAAXY](https://github.com/divVerent/aaaaxy)**

使用 Go 与 Ebitengine 开发，通过错位传送与重力翻转构建精妙地图。

标签: `go` · `2d` · `puzzle` · `platformer` · `non-euclidean` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/divVerent/aaaaxy). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[X-Moto](https://github.com/xmoto/xmoto)**

强调重心平衡与微操技巧，拥有庞大的社区自制高难赛道库。

标签: `cpp` · `physics` · `platformer` · `racing` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/xmoto/xmoto). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[A Key(s) Path](https://github.com/geegaz/A-Key-s-Path)**

关卡结构紧凑递进，适合体验纯正的机制型解谜设计。

标签: `puzzle` · `platformer` · `gmtk` · `jam-winner` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/geegaz/A-Key-s-Path). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Canabalt (HaxeFlixel)](https://github.com/ninjamuffin99/canabalt-hf)**

以极简黑白灰末日天际线与动感节奏展现横版无尽跑酷魅力。

标签: `runner` · `arcade` · `platformer` · `haxe` · `haxeflixel` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ninjamuffin99/canabalt-hf). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Word War vi](https://github.com/smcameron/wordwarvi)**

幽默融入“Vim 对战 Emacs”文化梗，并采用手绘矢量线条美学。

标签: `c` · `linux` · `shmup` · `arcade` · `retro` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/smcameron/wordwarvi). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[osu!](https://github.com/ppy/osu)**

基于 C# 与 osu!framework 构建，支持多种音游模式、活跃谱面社区与自定义皮肤。

标签: `csharp` · `rhythm` · `audio` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ppy/osu). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[GearHead Caramel](https://github.com/jwvhewitt/gearhead-caramel)**

融合机甲武装定制、随机任务剧情与复古战术格斗体验。

标签: `open-source` · `game`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jwvhewitt/gearhead-caramel). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[OpenNotrium](https://github.com/verhoevenv/OpenNotrium)**

支持多外星种族开局、道具合成、温湿度生存与昼夜异星威胁。

标签: `open-source` · `game`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/verhoevenv/OpenNotrium). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Last Colony](https://github.com/adityaravishankar/last-colony)**

展示零插件浏览器端 RTS 单位寻路、战争迷雾、资源采集与战役脚本。

标签: `open-source` · `game`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/adityaravishankar/last-colony). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Scenario](https://www.scenario.com/)**

提供托管的图像、视频、3D、音频生成、自定义模型训练、REST API 及官方 beta MCP 接口。提交前检查每个模型的 schema；MCP model_run 可能返回未完成任务而非资产，文档中的 job_cancel 不能取消 model_run 或 workflow_run 创建的任务。公开集成示例不包含完整托管服务或完整游戏。

标签: `Art direction` · `Style consistency` · `Character consistency` · `Batch assets` · `Commercial service`. 资料审阅日期: 2026-10-18. 延伸阅读: [API 文档](https://docs.scenario.com/) · [官方 beta MCP 操作](https://mcp.scenario.com/docs/tools/model-run) · [作业取消范围](https://mcp.scenario.com/docs/tools/job-cancel)

- **演示 · 交互式:** [资产生成应用](https://app.scenario.com/). 需要账户的托管创意工具；这是资产工作区，而非可玩游戏。
- **源码 · SDK:** [Unity 集成源码](https://github.com/scenario-labs/Scenario-Unity). 公开 Unity 集成插件；不包含托管模型源码和完整游戏项目。
- **教程 · 教程:** [一致的游戏资产流水线](https://docs.scenario.com/get-started/documentation/integrating-with-applications-real-world-scenarios#1-game-asset-pipeline--batch-generation-with-style-consistency). 官方操作指南，介绍自定义风格训练、批量生成与资产交付。

**[Pixelorama](https://github.com/Orama-Interactive/Pixelorama)**

把待机和奔跑动作放进不同的帧标签。导出精灵图集后，在引擎中设定同样的帧尺寸和播放速度，使游戏中的循环与编辑器预览一致。

标签: `Pixel art` · `Frame animation` · `Sprite sheets` · `Open source`. 资料审阅日期: 2026-12-03. 延伸阅读: [Product website](https://pixelorama.org/)

**[LDtk](https://ldtk.io/)**

先绘制碰撞网格，让规则选择对应的地形图块，再放置出生点和触发器。导出的 JSON 将布局和玩法属性一起交给引擎读取。

标签: `Tilemaps` · `Level editor` · `Auto-tiles` · `JSON`. 资料审阅日期: 2026-12-03.

**[TexturePacker](https://www.codeandweb.com/texturepacker)**

导入动画序列，选择引擎支持的格式，将图集与数据文件一起发布。加载器可按名称找出裁边或旋转后的精灵，还原正确的显示位置。

标签: `Sprite sheets` · `Texture atlases` · `Packing`. 资料审阅日期: 2026-12-03. 延伸阅读: [Texture atlas settings](https://www.codeandweb.com/texturepacker/documentation/texture-settings)

**[Rive](https://rive.app/game-ui)**

在 Rive 编辑器里制作带正常和低血量两种状态的血条，导出 .riv 文件，再使用对应引擎的 Rive 运行时将界面状态绑定到游戏数据。

标签: `Vector animation` · `State machines` · `HUD` · `Game UI`. 资料审阅日期: 2026-12-03. 延伸阅读: [Unity runtime](https://rive.app/docs/game-runtimes/unity/unity) · [Unreal Engine runtime](https://rive.app/docs/game-runtimes/unreal/unreal)

**[Krita](https://krita.org/en/)**

可以把横版关卡背景画成独立的前后景图层，方便制作视差滚动；也可以逐帧绘制命中特效，再导出透明 PNG 序列供引擎导入。

标签: `Digital painting` · `Hand-drawn animation` · `Image sequences` · `Open source`. 资料审阅日期: 2026-12-03. 延伸阅读: [Render animation](https://docs.krita.org/en/reference_manual/render_animation.html)

**[OpenAI Image Generation](https://developers.openai.com/api/docs/guides/image-generation)**

通过 Images API 或多轮 Responses 流程生成和修改图像，保存输出字节及请求设置。蒙版用于引导编辑，不保证精确边界；精灵一致性和无缝纹理需要单独检查。技术指南本身不确立输出使用权或重试计费条件。

标签: `asset-generation`. 资料审阅日期: 2026-10-18.

**[Aseprite](https://aseprite.org/)**

保留带图层和动画标签的 .aseprite 源文件。通过编辑器或命令行导出 PNG 精灵表及配套 JSON，再到游戏中检查帧顺序、时长和裁剪后的精灵位置。官方提供付费安装包及遵循 Aseprite EULA 的源码。官方常见问题明确允许将自制美术用于商业项目，同时限制再分发编辑器。

标签: `Pixel art` · `Sprites` · `Sprite sheets` · `Texture atlas` · `Frame animation` · `CLI`. 资料审阅日期: 2026-11-26. 延伸阅读: [精灵表导出](https://aseprite.org/docs/sprite-sheet/) · [命令行导出选项](https://aseprite.org/docs/cli/) · [编辑器和美术作品的许可说明](https://aseprite.org/faq/)

**[Spine](https://esotericsoftware.com/)**

建立骨骼层级，分别为角色部件制作动画。使用付费编辑器导出骨骼数据和纹理图集，再用匹配版本的 Spine Runtime 导入 Unity、Unreal Engine、Godot 或受支持的网页框架。网格等高级功能取决于编辑器版本。集成前应配对编辑器与运行时版本，并查阅随游戏分发运行时的许可。

标签: `2D animation` · `Skeletal animation` · `Rigging` · `Texture atlas` · `Unity` · `Unreal Engine` · `Godot` · `Phaser`. 资料审阅日期: 2026-11-26. 延伸阅读: [引擎运行时与导出格式](https://esotericsoftware.com/spine-runtimes) · [编辑器版本和试用限制](https://esotericsoftware.com/spine-purchase) · [编辑器及运行时许可](https://esotericsoftware.com/spine-editor-license)

**[Kenney Game Assets](https://kenney.nl/assets/category:2D)**

从 2D 目录选择适合小型可玩关卡或界面的素材包，把包名、来源链接和附带的许可文件保留在项目中。Kenney 官方说明素材页上的资源采用 CC0，可用于商业项目。站点另外设有 3D 和音频目录。选用同系列素材有助于保持画风，导入后检查瓦片对齐和精灵原点。

标签: `Game assets` · `Sprites` · `Tilesets` · `User interface` · `Asset packs` · `CC0`. 资料审阅日期: 2026-11-26. 延伸阅读: [全部 Kenney 素材包](https://kenney.nl/assets) · [CC0 素材包示例：RPG Base](https://kenney.nl/assets/rpg-base) · [官方素材许可常见问题](https://kenney.nl/support)

**[ComfyUI](https://docs.comfy.org/)**

用模型、提示词节点和采样器制作一小批方案。把工作流与选中的图一起保存，记录模型、种子和自定义节点，方便同事还原设置。ComfyUI 支持本机和云端运行。把图像用于正式发布的游戏前，分别核对模型和节点的使用条款。

标签: `Image generation` · `Node graph` · `Texture generation` · `Asset workflow`. 资料审阅日期: 2026-12-10. 延伸阅读: [第一个文生图工作流](https://docs.comfy.org/get_started/first_generation) · [ComfyUI 源码和安装方式](https://github.com/Comfy-Org/ComfyUI)

</details>

### 教程

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [LDtk · 用网格规则自动铺砖](https://ldtk.io/docs/general/auto-layers/) | 画出地形数值，让规则决定边缘应该铺哪块砖。 | 指南与示例 | 美术资产 / 场景 |
| [LDtk · 用世界网格编排相邻房间](https://ldtk.io/docs/general/world/) | 把独立房间排列在同一张世界网格上，再从 LDtk 工程读取各房间的位置。 | 指南与示例 | 需求规划 / 场景 |
| [Tiled · 用规则生成下水道地图](https://doc.mapeditor.org/en/stable/manual/automapping/) | 编辑底图，观察 Tiled 如何用规则地图把匹配的图案替换为成品瓦片。 | 指南与示例 | 美术资产 / 场景 |
| [Defold · 缩放九宫格面板](https://defold.com/examples/gui/slice9/) | 把界面面板拉到不同尺寸，同时保留四角的装饰。 | 指南与示例 | 美术资产 / 场景 |
| [PixiJS · 用位图字体绘制文字](https://pixijs.com/8.x/examples?example=text_bitmap_xml) | 加载字形图集和字形度量，让一张字体贴图绘制出文本。 | 指南与示例 | 美术资产 / 代码开发 |
| [PixiJS · 用动态图形遮罩显示画面](https://pixijs.com/8.x/examples?example=graphics_mask_animation) | 让移动的几何遮罩只露出画面中的一部分。 | 指南与示例 | 美术资产 / 代码开发 |
| [Godot · 给剪纸角色分配骨骼权重](https://docs.godotengine.org/en/4.7/tutorials/animation/2d_skeletons.html) | 把提供的角色部件图做成多边形，让部件随二维骨架自然弯曲。 | 指南与示例 | 美术资产 / 场景 |
| [Spine · 绑定可拉伸的肢体](https://esotericsoftware.com/spine-examples-stretchyman) | 拆解卡通腿部的双骨 IK、路径和网格权重，观察它们怎样共同控制拉伸。 | 指南与示例 | 美术资产 / 场景 |
| [GDevelop · 让多层背景产生视差](https://gdevelop.io/game-example/free/parallax-scrolling) | 让横向场景中的多层背景以不同速度移动，形成远近层次。 | 指南与示例 | 美术资产 / 场景 |
| [Phaser · 沿形状轮廓发射粒子](https://phaser.io/oss/examples/v4.1.0/game%20objects/particle%20emitter/view/add-emit-zone) | 使用同一个发射器，让粒子依次勾勒圆、椭圆、矩形、线段和三角形。 | 指南与示例 | 美术资产 / 代码开发 |
| [Godot · 用着色器改变精灵颜色和位置](https://docs.godotengine.org/en/4.7/tutorials/shaders/your_first_shader/your_first_2d_shader.html) | 为精灵编写控制颜色的片元函数，再用顶点函数让它沿圆周运动。 | 指南与示例 | 美术资产 / 代码开发 |
| [Bevy · 用带颜色的顶点绘制星形](https://bevy.org/examples/2d-rendering/mesh2d-manual/) | 构建带索引的二维星形网格，并绘制储存在各顶点上的颜色。 | 指南与示例 | 美术资产 / 代码开发 |
| [Phaser 4 · 打包并播放行走动画](https://www.codeandweb.com/texturepacker/tutorials/how-to-create-sprite-sheets-for-phaser) | 把示例角色的序列帧打包成精灵图集，在 Phaser 4 里播放行走动画。 | 指南与示例 | 美术资产 / 代码开发 |
| [Aseprite · 批量导出像素图集](https://aseprite.org/docs/cli/#data) | 把像素动画帧打包为一张 PNG，并将每帧的位置和时长写入 JSON。 | 指南与示例 | 美术资产 / 代码开发 |
| [Krita · 逐帧画出行走循环](https://docs.krita.org/en/user_manual/animation.html) | 先画出双脚触地和交错的姿势，再用洋葱皮补上中间帧。 | 指南与示例 | 美术资产 |
| [Tiled · 为瓦片绘制碰撞轮廓](https://doc.mapeditor.org/en/stable/manual/editing-tilesets/#tile-collision-editor) | 在墙体、地面和斜坡瓦片上绘制可重复使用的碰撞轮廓。 | 指南与示例 | 美术资产 / 场景 |
| [Spine · 组合可换装的角色](https://esotericsoftware.com/spine-examples-mix-and-match) | 在同一副动画骨骼上组合发型、服装和配饰。 | 指南与示例 | 美术资产 / 场景 |
| [Rive · 让矢量画板响应指针](https://github.com/rive-app/rive-unity-examples/tree/main/getting-started) | 在 Unity 示例场景中，将指针接入 Rive 画板内的监听器。 | 指南与示例 | 美术资产 / 代码开发 |
| [Godot · 让二维轮廓投下阴影](https://store.godotengine.org/asset/godot-foundation/lights-and-shadows-2d-demo/) | 在可运行的场景中对照二维光源、遮挡轮廓和投影。 | 指南与示例 | 美术资产 / 场景 |
| [SpriteKiln · 制作首个像素角色](https://github.com/LucasJRamos/spritekiln/blob/main/docs/tutorials/first-character.md) · 2026 | 按流程用参数化描述组装一个角色，再导出引擎可用的像素动画图集。 | 指南与示例 | 美术资产 |
| [ComfyUI · 保存并恢复概念图工作流](https://docs.comfy.org/get_started/first_generation) | 搭建一条小型文生图流程，生成 512 × 512 的概念草图，并从 PNG 还原节点图。 | 指南与示例 | 美术资产 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[LDtk · 用网格规则自动铺砖](https://ldtk.io/docs/general/auto-layers/)**

打开 AutoLayers_1_basic 示例，选择 IntGrid 图层，查看规则怎样匹配周围格子的数值。修改关卡中的网格，再改动规则或输出瓦片，对照自动生成的结果。

标签: `LDtk` · `IntGrid` · `Auto-tiles` · `Rule patterns`. 资料审阅日期: 2026-12-03. 延伸阅读: [自动图层入门工程](https://github.com/deepnight/ldtk/blob/master/app/extraFiles/samples/AutoLayers_1_basic.ldtk)

**[LDtk · 用世界网格编排相邻房间](https://ldtk.io/docs/general/world/)**

在 LDtk 打开 WorldMap_GridVania_layout。沿世界网格移动或调整关卡大小，保存后对照工程中该关卡的坐标与尺寸。若要制作不规则地图，还可查看文档中的自由布局示意。

标签: `LDtk` · `GridVania` · `Room layout` · `World coordinates`. 资料审阅日期: 2026-12-03. 延伸阅读: [GridVania 世界布局示例](https://github.com/deepnight/ldtk/blob/master/app/extraFiles/samples/WorldMap_GridVania_layout.ldtk)

**[Tiled · 用规则生成下水道地图](https://doc.mapeditor.org/en/stable/manual/automapping/)**

下载 sewer_automap 示例，保留 sewers.tmx、rules.txt 以及带编号的规则地图。查看一组输入与输出图层，在底图上运行自动映射。只修改一处图案再执行一次，就能看到该规则究竟影响哪些格子。

标签: `Tiled 1.12` · `Automapping` · `Rule maps` · `Level art`. 资料审阅日期: 2026-12-03. 延伸阅读: [下水道工程与规则地图](https://github.com/mapeditor/tiled/tree/master/examples/sewer_automap)

**[Defold · 缩放九宫格面板](https://defold.com/examples/gui/slice9/)**

Defold 工程提供一张 90 × 91 像素的图和一个 GUI 盒节点。查看四边的切片宽度并播放尺寸动画，再修改一侧宽度，观察面板放大时四角、边缘和中心各自如何变化。

标签: `Defold` · `Nine-slice` · `GUI panels` · `Responsive art`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载示例工程](https://github.com/defold/examples/releases/latest/download/gui_slice9.zip)

**[PixiJS · 用位图字体绘制文字](https://pixijs.com/8.x/examples?example=text_bitmap_xml)**

运行 PixiJS 8 的 Bitmap XML 示例，查看加载位图字体和创建 BitmapText 的顺序。修改文本或字号，再结合指南核对字体家族名称、字库所含字符以及图集分辨率对显示的影响。

标签: `PixiJS 8` · `Bitmap fonts` · `Glyph atlas` · `Game UI`. 资料审阅日期: 2026-12-03. 延伸阅读: [位图字体加载和字符覆盖](https://pixijs.com/8.x/guides/components/scene-objects/text/bitmap)

**[PixiJS · 用动态图形遮罩显示画面](https://pixijs.com/8.x/examples?example=graphics_mask_animation)**

打开 PixiJS 8 示例库的 Mask animation，查看用作遮罩的 Graphics 对象。改动它的轮廓或动画，再观察遮罩移动时下方图像的哪些区域会露出来。

标签: `PixiJS 8` · `Graphics masks` · `2D compositing` · `Animation`. 资料审阅日期: 2026-12-03. 延伸阅读: [PixiJS 场景对象与遮罩](https://pixijs.com/8.x/guides/components/scene-objects)

**[Godot · 给剪纸角色分配骨骼权重](https://docs.godotengine.org/en/4.7/tutorials/animation/2d_skeletons.html)**

在 Godot 4.7 中使用教程附带的 gBot 部件图和拼合参考图。描出多边形，拼好角色，创建 Skeleton2D。给顶点分配权重后转动关节，对照哪些部位应该形成硬边、哪些需要平滑弯曲。

标签: `Godot 4.7` · `2D skinning` · `Polygon2D` · `Bone weights`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载角色各部件素材](https://docs.godotengine.org/en/4.7/_downloads/411d24b75fb71e4ae65083a28435826d/gBot_pieces.png)

**[Spine · 绑定可拉伸的肢体](https://esotericsoftware.com/spine-examples-stretchyman)**

下载与 Spine Professional 编辑器版本匹配的 Stretchyman 工程。移动后腿的 IK 目标，对照开启拉伸时的效果，再检查沿路径排列、用于驱动网格的骨骼。图解展示了动画师怎样用少量控制点调整整条腿。

标签: `Spine Professional` · `2D rigging` · `Path constraints` · `Stretch IK`. 资料审阅日期: 2026-12-03. 延伸阅读: [Spine 路径约束](https://esotericsoftware.com/spine-path-constraints)

**[GDevelop · 让多层背景产生视差](https://gdevelop.io/game-example/free/parallax-scrolling)**

在 GDevelop 打开可编辑的 Parallax scrolling 模板。运行场景，对照前景和远景的位移，打开事件表修改其中一层的移动幅度。再次经过同一段场景，观察景深的变化。

标签: `GDevelop` · `Parallax` · `Layered backgrounds` · `Side scrolling`. 资料审阅日期: 2026-12-03. 延伸阅读: [平铺精灵对象](https://wiki.gdevelop.io/gdevelop5/objects/tiled_sprite/)

**[Phaser · 沿形状轮廓发射粒子](https://phaser.io/oss/examples/v4.1.0/game%20objects/particle%20emitter/view/add-emit-zone)**

可编辑的 Phaser 4.1 示例为一个发射器设置五种边缘区域和一套彩色光斑图集。修改采样点数量或某个形状的尺寸，再重新运行，比较各条轮廓上粒子的间隔。

标签: `Phaser 4.1` · `Particle emitters` · `Edge zones` · `Geometry`. 资料审阅日期: 2026-12-03. 延伸阅读: [JavaScript 示例源码](https://github.com/phaserjs/examples/blob/master/public/src/game%20objects/particle%20emitter/add%20emit%20zone.js)

**[Godot · 用着色器改变精灵颜色和位置](https://docs.godotengine.org/en/4.7/tutorials/shaders/your_first_shader/your_first_2d_shader.html)**

在 Godot 4.7 中为 Sprite2D 指定 ShaderMaterial。采样精灵纹理，公开一个 uniform 参数并从脚本修改。再用 TIME 驱动顶点偏移，对照画面中的圆周运动与节点自身的变换值。

标签: `Godot 4.7` · `CanvasItem shader` · `Sprite materials` · `Vertex animation`. 资料审阅日期: 2026-12-03. 延伸阅读: [CanvasItem 着色器参考](https://docs.godotengine.org/en/4.7/tutorials/shaders/shader_reference/canvas_item_shader.html)

**[Bevy · 用带颜色的顶点绘制星形](https://bevy.org/examples/2d-rendering/mesh2d-manual/)**

运行 Bevy 的 Manual Mesh 2D 示例，查看 Rust 代码中创建星形的部分。对照中心点、外轮廓、三角形索引和颜色缓冲区。修改一个点的位置或颜色，沿自定义渲染流程检查最后绘出的图形。

标签: `Bevy` · `2D meshes` · `Vertex color` · `Rust`. 资料审阅日期: 2026-12-03. 延伸阅读: [Bevy 的 WebGPU 版本](https://bevy.org/examples-webgpu/2d-rendering/mesh2d-manual/)

**[Phaser 4 · 打包并播放行走动画](https://www.codeandweb.com/texturepacker/tutorials/how-to-create-sprite-sheets-for-phaser)**

完整项目附城市背景和逐帧角色图片。把精灵文件夹导入 TexturePacker，导出 Phaser 图集贴图和 JSON，再用帧名组成行走循环。教程中嵌有运行预览，方便对照最终效果。

标签: `Phaser 4` · `TexturePacker` · `Sprite sheets` · `Frame animation`. 资料审阅日期: 2026-12-03. 延伸阅读: [源码仓库](https://github.com/CodeAndWeb/phaser-sprite-sheet-example)

**[Aseprite · 批量导出像素图集](https://aseprite.org/docs/cli/#data)**

从含有动画帧的 Aseprite 文件开始，照命令行示例组合批处理、紧密排布和数据导出。对照 PNG 和 JSON 找到指定帧、核对播放时长。引擎需要按动作名播放时，还可以导出帧标签。

标签: `Pixel art` · `Sprite sheets` · `JSON` · `Batch export`. 资料审阅日期: 2026-12-03. 延伸阅读: [精灵图表示例](https://aseprite.org/docs/sprite-sheet/)

**[Krita · 逐帧画出行走循环](https://docs.krita.org/en/user_manual/animation.html)**

Krita 5.3 手册从空画布和角色草稿开始。调整关键帧间隔，把手臂单独放在动画图层，循环播放时留意脚底是否打滑。完成后可导出带序号的 PNG 帧序列，交给美术同伴或引擎导入器。

标签: `Krita 5.3` · `Hand-drawn animation` · `Onion skinning` · `PNG sequence`. 资料审阅日期: 2026-12-03. 延伸阅读: [渲染图像序列](https://docs.krita.org/en/reference_manual/render_animation.html)

**[Tiled · 为瓦片绘制碰撞轮廓](https://doc.mapeditor.org/en/stable/manual/editing-tilesets/#tile-collision-editor)**

在 Tiled 1.12 打开图块集，在瓦片碰撞编辑器中给单个瓦片绘制轮廓。为轮廓添加属性，再打开地图的碰撞覆盖层，检查同一瓦片铺在不同位置时的效果。若要接入自有引擎，可按 JSON 格式说明读取导出的对象组。

标签: `Tiled 1.12` · `Tilesets` · `Collision shapes` · `JSON`. 资料审阅日期: 2026-12-03. 延伸阅读: [Tiled JSON 瓦片对象](https://doc.mapeditor.org/en/stable/reference/json-map-format/#tile-definition)

**[Spine · 组合可换装的角色](https://esotericsoftware.com/spine-examples-mix-and-match)**

下载与自己 Spine Professional 编辑器版本匹配的 Mix and Match 工程。在皮肤视图固定多个部件并播放动画。展开背包或头发，观察部件专用的骨骼和约束如何随同一角色一起运动。

标签: `Spine Professional` · `Character customization` · `Skins` · `2D rigging`. 资料审阅日期: 2026-12-03. 延伸阅读: [使用 Spine 皮肤](https://esotericsoftware.com/spine-skins)

**[Rive · 让矢量画板响应指针](https://github.com/rive-app/rive-unity-examples/tree/main/getting-started)**

用示例记录的 Unity 6000.0.63f1 打开 Rive 的 getting-started 工程，选择 DrawToCameraScene。场景将画板绘制到摄像机，并把鼠标输入传回画板。另一个 EventsScene 展示了工程怎样接收画板发出的事件。

标签: `Rive` · `Unity 6` · `Vector animation` · `Pointer input`. 资料审阅日期: 2026-12-03. 延伸阅读: [示例场景说明](https://github.com/rive-app/rive-unity-examples#running-locally)

**[Godot · 让二维轮廓投下阴影](https://store.godotengine.org/asset/godot-foundation/lights-and-shadows-2d-demo/)**

先看浏览器演示，或下载适用于 Godot 4.7 的工程。检查场景中的 Light2D 与 LightOccluder2D 节点，在编辑器中移动光源或调整遮挡多边形，观察背景上的影子怎样变化。

标签: `Godot 4.7` · `2D lighting` · `Occluders` · `Shadows`. 资料审阅日期: 2026-12-03. 延伸阅读: [打开演示](https://godotengine.github.io/godot-demo-projects/2d/lights_and_shadows/)

**[SpriteKiln · 制作首个像素角色](https://github.com/LucasJRamos/spritekiln/blob/main/docs/tutorials/first-character.md)**

从作者的入门教程和仓库示例开始。SpriteKiln 将 YAML 描述的模型渲染成不同朝向的动画帧，并为 Godot、Unity、MonoGame 等目标打包。普通示例资产和展示角色适用不同条款。

标签: `pixel-art` · `sprite-animation` · `sprite-atlas` · `procedural-art`. 资料审阅日期: 2026-12-03. 延伸阅读: [源码仓库](https://github.com/LucasJRamos/spritekiln)

**[ComfyUI · 保存并恢复概念图工作流](https://docs.comfy.org/get_started/first_generation)**

按官方本机教程连接 Stable Diffusion 1.5 模型、提示词、采样器和 Save Image 节点。把示例提示词换成一种简单的游戏道具，运行后在输出目录找到 PNG。将未修改的 PNG 拖回画布，检查模型、提示词和节点连线是否重现。固定模型和种子，再比较两种提示词得到的图像。

标签: `ComfyUI` · `Image generation` · `Concept art` · `Workflow metadata`. 资料审阅日期: 2026-12-10. 延伸阅读: [ComfyUI 界面与语言设置](https://docs.comfy.org/interface/overview)

</details>

<a id="3d"></a>

## 3D 资产与动画

### 框架

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Infinigen](https://github.com/princeton-vl/infinigen) · 2023 | 程序化生成自然与室内 Blender 场景，以及配套合成数据。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Infinigen](https://github.com/princeton-vl/infinigen)**

由随机种子、参数和资产生成器产生几何、材质、场景及标注，并提供 OBJ、OpenUSD 等导出文档。它是程序化系统，而非语言模型，可为 AI 开发流程提供可控场景与数据；实时游戏还需要优化、碰撞和玩法集成。

标签: `Procedural generation` · `Blender` · `Synthetic data` · `Scenes`. 资料审阅日期: 2026-10-18. 延伸阅读: [项目与论文](https://infinigen.org/)

</details>

### 技能包

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [stylized-3d](https://github.com/ShawnLYZ/stylized-3d) · 2026 | 面向 Three.js 与 React Three Fiber 场景的智能体风格化渲染技能。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Blender Game](https://github.com/cgrgurz/blender-game) · 2026 | 面向 Blender 游戏资产制作的技能，附静态网格、变换、权重与材质检查器。 | 工具与平台 | 美术资产 / 测试验证 |
| [Blender Low-Poly Assets](https://github.com/0x0bug/blender-lowpoly-assets) · 2026 | 具备几何检查及最新预览约束的静态低多边形资产制作与导出技能。 | 工具与平台 | 美术资产 / 测试验证 |
| [Blender Skills · arjun988](https://github.com/arjun988/blender-skills) · 2026 | 面向多个智能体宿主、支持建模、技术美术和引擎导出流程的原始 Blender 技能包。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Blender Game Skills](https://github.com/majidmanzarpour/blender-game-skills) · 2026 | 基于参考图的 Blender Agent 技能，包含分阶段建模、测量审阅、导出和重新导入检查。 | 工具与平台 | 需求规划 / 美术资产 / 测试验证 |
| [Galatea](https://github.com/Unified-Source/Galatea) · 2026 | 面向 Claude Code 的本地 3D 资产技能，涵盖肖像转头部几何、GLB 材质、道具重建与基础双足绑定。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [PennyBuff](https://github.com/FaeMesh1/PennyBuff) · 2026 | 用于三维物体、建筑和环境设计任务的智能体技能及本地提示词审阅工具。 | 工具与平台 | 需求规划 / 美术资产 / 场景 |
| [Game Visuals Skill](https://github.com/EnisAy35/game-visuals-skill) · 2027 | 用于选择匹配美术方向的制作技术并审查游戏相机可读性的视觉制作技能。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Mesh Wizard](https://github.com/millZach/Mesh-Wizard) · 2026 | 包含参考图对齐和导出动画相交检查的 Blender 角色及道具审阅技能。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Blender AI Plugin (Proyecto 26)](https://github.com/proyecto26/blender-ai-plugin) · 2026 | 通过 Blender MCP 连接的制作技能，包含网格校验和面向引擎的导出指南。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Blender Skill (Littleworker)](https://github.com/spacemoonfly/blenderskill) · 2026 | 以官方文档为先的 Blender 工作流技能，面向 3D 游戏资产准备和导出。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Blender Agent Skills (EL4CTEO)](https://github.com/EL4CTEO/blender-skills) · 2026 | 面向网格质检、骨骼绑定、动画、素材优化、导出及重新导入核验的 Blender 智能体技能。 | 工具与平台 | 美术资产 / 测试验证 |
| [Blender Low Poly Modelling Skill](https://github.com/ozanzeng/blender-LPM-skill) · 2026 | 面向预算约束的风格化低多边形道具及模块建筑的 Blender 智能体流程，包含渲染审阅及 Unity 导向导出。 | 工具与平台 | 美术资产 / 测试验证 |
| [Godot MCP 3D Asset Builder](https://github.com/LuigiDeFacci/godot-create-3d-assets) | 用 Godot 几何与验证流程构建可复用的风格化 3D 资产。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[stylized-3d](https://github.com/ShawnLYZ/stylized-3d)**

MIT 源码提供 WebGL/WebGPU 风格方案，覆盖光色、线条、纹理、形体及运动等。look 工具记录图像与场景诊断，三项评测任务规定原功能保留和视觉目标。告警并非硬性验收门槛，首次调用会安装版本范围内的浏览器依赖。作者示例和任务不等于独立测试结果。

标签: `Three.js` · `React Three Fiber` · `Art direction` · `Stylization` · `Agent skill`. 资料审阅日期: 2026-12-29. 延伸阅读: [Reviewed source revision](https://github.com/ShawnLYZ/stylized-3d/tree/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74) · [许可协议](https://github.com/ShawnLYZ/stylized-3d/blob/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74/LICENSE) · [README and compatibility](https://github.com/ShawnLYZ/stylized-3d/blob/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74/README.md) · [Visual diagnostic helper](https://github.com/ShawnLYZ/stylized-3d/blob/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74/skills/stylized-3d/scripts/look.mjs) · [Authored evaluation tasks](https://github.com/ShawnLYZ/stylized-3d/blob/ab0ab3a8a4424d17fa0014642dcc5d65690d2e74/skills/stylized-3d/evals/evals.json)

**[Blender Game](https://github.com/cgrgurz/blender-game)**

MIT 工具提供草模、细节、贴图流程。检查器读取选中或可见的计算后网格，报告变换、拓扑、法线、轴心、材质、UV 与蒙皮权重问题。超过 30 万三角面会跳过物体间相交检查，不保证不存在自相交、变形问题或导出引擎兼容问题；有问题时会报告而非全部以非零退出码阻断流程。作者测试版本为 Blender 5.3.1，本目录未独立运行。

标签: `Blender` · `Mesh validation` · `Rigging` · `Asset pipeline` · `Agent skill`. 资料审阅日期: 2026-12-29. 延伸阅读: [Reviewed source revision](https://github.com/cgrgurz/blender-game/tree/84c11d0d49257aeb134f2dd0a22b4d4a6897ad01) · [许可协议](https://github.com/cgrgurz/blender-game/blob/84c11d0d49257aeb134f2dd0a22b4d4a6897ad01/LICENSE) · [README](https://github.com/cgrgurz/blender-game/blob/84c11d0d49257aeb134f2dd0a22b4d4a6897ad01/README.md) · [Model checker source](https://github.com/cgrgurz/blender-game/blob/84c11d0d49257aeb134f2dd0a22b4d4a6897ad01/blender-game/scripts/check.py)

**[Blender Low-Poly Assets](https://github.com/0x0bug/blender-lowpoly-assets)**

MIT v0.1.0 源码检查求值几何、变换、绕序、流形性、退化元素以及预算；导出流程绑定源码和预览哈希，重新导入暂存 GLB、复核输入不变后原子替换。骨骼、形态目标和动画不在范围内。作者报告 Windows Blender 5.2.2 测试，未独立运行或评估小模型。

标签: `Blender` · `GLB` · `Low-poly` · `Asset QA`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source revision](https://github.com/0x0bug/blender-lowpoly-assets/tree/87e42972e06003fdc9388e786387341407e7d005) · [MIT code license](https://github.com/0x0bug/blender-lowpoly-assets/blob/87e42972e06003fdc9388e786387341407e7d005/LICENSE) · [Validator](https://github.com/0x0bug/blender-lowpoly-assets/blob/87e42972e06003fdc9388e786387341407e7d005/scripts/validate_lowpoly.py) · [Export contract](https://github.com/0x0bug/blender-lowpoly-assets/blob/87e42972e06003fdc9388e786387341407e7d005/scripts/export_glb.py)

**[Blender Skills · arjun988](https://github.com/arjun988/blender-skills)**

作者版本清单 2.2.0 列出 95 项技能和 176 份参考资料，与较旧描述不同。技能给出建模、材质、拓扑、场景、动画与导出指引；实时 Blender 交互依赖独立维护且已收录的 MCP for Blender（旧名 blender-mcp），不是新增 MCP 实现。精确作者 Validate skills 工作流摘要成功；技能校验不证明成功 Blender 渲染、商业游戏资产质量或跨引擎导入一致。原始技能包 MIT，具名贡献者；MCP、Blender 和第三方条款独立。未安装、连接 Blender 或运行智能体、资产、音频及导出。

标签: `Blender` · `Agent skills` · `Technical art` · `Asset workflows`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/arjun988/blender-skills/tree/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c) · [Pinned original software license](https://github.com/arjun988/blender-skills/blob/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c/LICENSE) · [Pinned author documentation](https://github.com/arjun988/blender-skills/blob/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c/README.md) · [Version and skill/reference counts](https://github.com/arjun988/blender-skills/blob/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c/version.json) · [Package metadata](https://github.com/arjun988/blender-skills/blob/7867ac6d76b274f6b7fce65d53d996e4aed3ef2c/package.json) · [Separately maintained MCP dependency](https://github.com/ahujasid/mcp-for-blender) · [Exact author Validate skills workflow summary](https://github.com/arjun988/blender-skills/actions/runs/52570106520)

**[Blender Game Skills](https://github.com/majidmanzarpour/blender-game-skills)**

固定 README、技能和 roundtrip 脚本说明参考校准、匹配镜头轮廓审阅、拓扑和 UV、绑定、导出清单和空 Blender 场景重新导入。测量与清单由 Agent 用于决策；源码审阅不能证明视觉质量、自动验收或引擎导入一致。代码 MIT，参考与交付资产权利独立；未运行 Blender、安装、渲染或生成模型。

标签: `Blender` · `Agent skill` · `Reference modeling` · `GLB` · `Asset validation`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/majidmanzarpour/blender-game-skills/tree/f5a1a73aad4a75911185df76dcafd60b1a506c6d) · [Pinned author README](https://github.com/majidmanzarpour/blender-game-skills/blob/f5a1a73aad4a75911185df76dcafd60b1a506c6d/README.md) · [Pinned project code license](https://github.com/majidmanzarpour/blender-game-skills/blob/f5a1a73aad4a75911185df76dcafd60b1a506c6d/LICENSE) · [Pinned skills/blender-image-to-3d/SKILL.md](https://github.com/majidmanzarpour/blender-game-skills/blob/f5a1a73aad4a75911185df76dcafd60b1a506c6d/skills/blender-image-to-3d/SKILL.md) · [Pinned skills/blender-image-to-3d/scripts/roundtrip.py](https://github.com/majidmanzarpour/blender-game-skills/blob/f5a1a73aad4a75911185df76dcafd60b1a506c6d/skills/blender-image-to-3d/scripts/roundtrip.py)

**[Galatea](https://github.com/Unified-Source/Galatea)**

固定 MIT 技能与 Python CLI 提供头部、肖像、模型重建、表面处理、绑定和纹理图检查阶段，完成头部或模型前要求人工检查。头部及表面流程可在 CPU 上运行；可选重建使用 Pixal3D 与 TRELLIS.2，需单独下载大型模型，性能仅为作者在 Windows RTX 3090 上报告。模型条款与代码许可独立，包括 DINOv3 自定义条款及 Qwen-Image 仅限研究用途。作者明确未见表面和关节为推测，不支持完整人体或面部动画，绑定类型也有限。未安装、下载模型、读取图片、生成资产或独立验证性能。

标签: `3D assets` · `Agent skills` · `GLB` · `Materials` · `Rigging`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Unified-Source/Galatea/tree/645d1c7108b789fe24366158e92cc8c773fa2cf0) · [Pinned README.md](https://github.com/Unified-Source/Galatea/blob/645d1c7108b789fe24366158e92cc8c773fa2cf0/README.md) · [Pinned code license](https://github.com/Unified-Source/Galatea/blob/645d1c7108b789fe24366158e92cc8c773fa2cf0/LICENSE) · [Pinned plugin/THIRD-PARTY.md](https://github.com/Unified-Source/Galatea/blob/645d1c7108b789fe24366158e92cc8c773fa2cf0/plugin/THIRD-PARTY.md) · [Pinned plugin/galatea/galatea.py](https://github.com/Unified-Source/Galatea/blob/645d1c7108b789fe24366158e92cc8c773fa2cf0/plugin/galatea/galatea.py) · [Pinned plugin/skills/galatea/SKILL.md](https://github.com/Unified-Source/Galatea/blob/645d1c7108b789fe24366158e92cc8c773fa2cf0/plugin/skills/galatea/SKILL.md)

**[PennyBuff](https://github.com/FaeMesh1/PennyBuff)**

固定 MIT 源码通过本地 CLI/MCP 的准备、搜索及完成命令组织文本设计约束、保留需求并提示草稿问题。作者盲评研究仅评价文本提示词，不评价生成几何；某模型可直接使用的比例下降，Astra Max 无明确收益。项目明确说明参考案例的词语重合检查不是权利评估，外部参考保留各自条款。未安装工具、生成提示词、调用模型、访问资产或独立复现基准。

标签: `Agent tools` · `Source review` · `3D asset direction`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/FaeMesh1/PennyBuff/tree/2c11d12262829ace36a800cf132285d6be13807a) · [Pinned README.md](https://github.com/FaeMesh1/PennyBuff/blob/2c11d12262829ace36a800cf132285d6be13807a/README.md) · [Pinned LICENSE](https://github.com/FaeMesh1/PennyBuff/blob/2c11d12262829ace36a800cf132285d6be13807a/LICENSE) · [Pinned SKILL.md](https://github.com/FaeMesh1/PennyBuff/blob/2c11d12262829ace36a800cf132285d6be13807a/SKILL.md) · [Pinned docs/benchmarks.md](https://github.com/FaeMesh1/PennyBuff/blob/2c11d12262829ace36a800cf132285d6be13807a/docs/benchmarks.md) · [Pinned PROVENANCE.md](https://github.com/FaeMesh1/PennyBuff/blob/2c11d12262829ace36a800cf132285d6be13807a/PROVENANCE.md) · [Pinned scripts/agent.py](https://github.com/FaeMesh1/PennyBuff/blob/2c11d12262829ace36a800cf132285d6be13807a/scripts/agent.py) · [Pinned meshbrief/cli.py](https://github.com/FaeMesh1/PennyBuff/blob/2c11d12262829ace36a800cf132285d6be13807a/meshbrief/cli.py)

**[Game Visuals Skill](https://github.com/EnisAy35/game-visuals-skill)**

固定 MIT 技能与技术参考围绕轮廓、材质、灯光、动画、特效、UI 清晰度及帧预算组织视觉工作。通用示例是起始指导，不是认证引擎软件包或视觉质量证据。作者提及配套 Unity 与 Blender 示例；未访问或运行示例资产、着色器、游戏、截图、音频或性能测试。

标签: `Visual direction` · `Unity` · `Blender` · `Agent skills`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/EnisAy35/game-visuals-skill/tree/446517ae9d80962b92614c87b3bea91473059098) · [Pinned README.md](https://github.com/EnisAy35/game-visuals-skill/blob/446517ae9d80962b92614c87b3bea91473059098/README.md) · [Pinned LICENSE](https://github.com/EnisAy35/game-visuals-skill/blob/446517ae9d80962b92614c87b3bea91473059098/LICENSE) · [Pinned game-visuals/SKILL.md](https://github.com/EnisAy35/game-visuals-skill/blob/446517ae9d80962b92614c87b3bea91473059098/game-visuals/SKILL.md) · [Pinned game-visuals/references/techniques.md](https://github.com/EnisAy35/game-visuals-skill/blob/446517ae9d80962b92614c87b3bea91473059098/game-visuals/references/techniques.md)

**[Mesh Wizard](https://github.com/millZach/Mesh-Wizard)**

固定 MIT 技能及 Python 辅助器检查参考图对齐及采样姿势下的近似网格相交。作者报告小规模模型盲评、构建更慢、生物结果混合且未做游戏引擎测试；抽样与小部件排除无法证明动画无相交。基础头手资产来自 Blender Studio Human Base Meshes（CC0），拇指姿势源自 Stewart Smith 的 handy.js（MIT，保留许可声明）。未访问模型、媒体、安装、渲染或运行测试。

标签: `Blender` · `Mesh review` · `Character rigging` · `Agent skills`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/millZach/Mesh-Wizard/tree/4aa3078fbbb62019cfe20c0deb02bda7c43cf436) · [Pinned README.md](https://github.com/millZach/Mesh-Wizard/blob/4aa3078fbbb62019cfe20c0deb02bda7c43cf436/README.md) · [Pinned LICENSE](https://github.com/millZach/Mesh-Wizard/blob/4aa3078fbbb62019cfe20c0deb02bda7c43cf436/LICENSE) · [Pinned SKILL.md](https://github.com/millZach/Mesh-Wizard/blob/4aa3078fbbb62019cfe20c0deb02bda7c43cf436/SKILL.md) · [Pinned scripts/clip_check.py](https://github.com/millZach/Mesh-Wizard/blob/4aa3078fbbb62019cfe20c0deb02bda7c43cf436/scripts/clip_check.py) · [Pinned scripts/line_up.py](https://github.com/millZach/Mesh-Wizard/blob/4aa3078fbbb62019cfe20c0deb02bda7c43cf436/scripts/line_up.py) · [Pinned hands/LICENSE.handy](https://github.com/millZach/Mesh-Wizard/blob/4aa3078fbbb62019cfe20c0deb02bda7c43cf436/hands/LICENSE.handy)

**[Blender AI Plugin (Proyecto 26)](https://github.com/proyecto26/blender-ai-plugin)**

固定的只读 Blender 校验器区分 PASS、WARN、FAIL、NOT_CHECKED，检查几何、UV、材质与预算；导出技能要求通过资产校验后再选择格式及验证引擎导入。官方 Blender Lab MCP 插件和 Blender 安装属于独立依赖。作者报告了脚本测试，未运行 Blender、安装软件、获取资产或音视频，也未独立执行测试。

标签: `Blender` · `Mesh validation` · `Export` · `MCP`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/proyecto26/blender-ai-plugin/tree/2075bdaec0cf5e788dc2be07b5f1d6c1b8e054be) · [Pinned README.md](https://github.com/proyecto26/blender-ai-plugin/blob/2075bdaec0cf5e788dc2be07b5f1d6c1b8e054be/README.md) · [Pinned LICENSE](https://github.com/proyecto26/blender-ai-plugin/blob/2075bdaec0cf5e788dc2be07b5f1d6c1b8e054be/LICENSE) · [Pinned validate_asset.py](https://github.com/proyecto26/blender-ai-plugin/blob/2075bdaec0cf5e788dc2be07b5f1d6c1b8e054be/skills/blender-mcp-workflow/scripts/validate_asset.py) · [Pinned SKILL.md](https://github.com/proyecto26/blender-ai-plugin/blob/2075bdaec0cf5e788dc2be07b5f1d6c1b8e054be/skills/export-pipeline/SKILL.md)

**[Blender Skill (Littleworker)](https://github.com/spacemoonfly/blenderskill)**

固定技能强调 Blender 官方手册和开发者文档；资产参考描述集合、原点、有意应用变换以及导出后的层级检查。它假设已独立安装 Blender/Godot MCP，不自带引擎或已验证导出。未访问场景、导出文件、媒体、插件或运行环境。

标签: `Blender` · `Asset pipeline` · `Documentation` · `Export`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/spacemoonfly/blenderskill/tree/9cf9f0986a15ab904d73dcfba924fc82b89eb761) · [Pinned README.md](https://github.com/spacemoonfly/blenderskill/blob/9cf9f0986a15ab904d73dcfba924fc82b89eb761/README.md) · [Pinned LICENSE](https://github.com/spacemoonfly/blenderskill/blob/9cf9f0986a15ab904d73dcfba924fc82b89eb761/LICENSE) · [Pinned SKILL.md](https://github.com/spacemoonfly/blenderskill/blob/9cf9f0986a15ab904d73dcfba924fc82b89eb761/SKILL.md) · [Pinned asset-workflow-3d.md](https://github.com/spacemoonfly/blenderskill/blob/9cf9f0986a15ab904d73dcfba924fc82b89eb761/references/asset-workflow-3d.md)

**[Blender Agent Skills (EL4CTEO)](https://github.com/EL4CTEO/blender-skills)**

固定质检与导出技能版本标明 2.1.4，区分执行完成与质检通过，描述阈值拓扑检查及覆盖限制，并强调导出几何和动画的独立重新导入核验；仅尺寸一致不能证明等价。未复现作者比较实验。根许可 MIT；未执行 Blender、代码或下载媒体和模型。

标签: `Blender` · `Agent skill` · `Asset validation` · `Export verification`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/EL4CTEO/blender-skills/tree/b41afe28b202d88502666979493aaf093e3fccef) · [Pinned README.md](https://github.com/EL4CTEO/blender-skills/blob/b41afe28b202d88502666979493aaf093e3fccef/README.md) · [Pinned LICENSE](https://github.com/EL4CTEO/blender-skills/blob/b41afe28b202d88502666979493aaf093e3fccef/LICENSE) · [Pinned skills/blender-asset-qa/SKILL.md](https://github.com/EL4CTEO/blender-skills/blob/b41afe28b202d88502666979493aaf093e3fccef/skills/blender-asset-qa/SKILL.md) · [Pinned skills/blender-export-pipelines/SKILL.md](https://github.com/EL4CTEO/blender-skills/blob/b41afe28b202d88502666979493aaf093e3fccef/skills/blender-export-pipelines/SKILL.md)

**[Blender Low Poly Modelling Skill](https://github.com/ozanzeng/blender-LPM-skill)**

固定技能描述程序化建模配方、渲染审阅及几何测量。实际门槛报告脚本读取检查 JSON 并区分硬失败与警告；尺寸及视觉质量仍需独立审阅。未复现作者示例和 Blender 版本兼容性。根许可 MIT，第三方依赖及输出权利分开。未执行 Blender、代码、渲染或素材生成。

标签: `Blender` · `Agent skill` · `Low-poly` · `Geometry validation`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/ozanzeng/blender-LPM-skill/tree/687d0a46f1280bc7d11dbf83539840100ec909dc) · [Pinned README.md](https://github.com/ozanzeng/blender-LPM-skill/blob/687d0a46f1280bc7d11dbf83539840100ec909dc/README.md) · [Pinned LICENSE](https://github.com/ozanzeng/blender-LPM-skill/blob/687d0a46f1280bc7d11dbf83539840100ec909dc/LICENSE) · [Pinned skills/blender-lpm-skill/SKILL.md](https://github.com/ozanzeng/blender-LPM-skill/blob/687d0a46f1280bc7d11dbf83539840100ec909dc/skills/blender-lpm-skill/SKILL.md) · [Pinned skills/blender-lpm-skill/scripts/gate_report.py](https://github.com/ozanzeng/blender-LPM-skill/blob/687d0a46f1280bc7d11dbf83539840100ec909dc/skills/blender-lpm-skill/scripts/gate_report.py)

**[Godot MCP 3D Asset Builder](https://github.com/LuigiDeFacci/godot-create-3d-assets)**

接收项目风格和资产需求，通过 Godot MCP 与确定性构建器生成 PackedScene，检查落地、碰撞、导航和截图。面向 Codex 与 Claude Code，可复用项目已有资源；需要兼容的 MCP 能力，不是图像转网格生成模型。

标签: `Godot` · `Agent Skill` · `PackedScene` · `Asset QA`. 资料审阅日期: 2026-10-18.

</details>

### 文档

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Game Animation Sample · 运动匹配工程](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine) | 在完整的运动匹配角色工程中对照跑动、停步和翻越障碍。 | 指南与示例 | 美术资产 / 场景 / 测试验证 |
| [Electric Dreams · 程序化森林工程](https://dev.epicgames.com/documentation/en-us/unreal-engine/electric-dreams-environment-in-unreal-engine) | 从单条样条的布景规则入手，查看如何用程序化图表构建整片森林。 | 指南与示例 | 美术资产 / 场景 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Game Animation Sample · 运动匹配工程](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine)**

工程首发于 UE 5.4，Epic 也发布了明确适配 UE 5.8 的更新。用 Epic Games 账户登录 Fab、加入库，再在启动器里选择对应版本创建工程。试玩障碍场后，打开动画蓝图与 Pose Search 数据库，查看系统如何挑选动作片段。

标签: `Unreal Engine` · `Motion Matching` · `Pose Search` · `Sample project`. 资料审阅日期: 2026-12-03. 延伸阅读: [在 Fab 获取工程](https://www.fab.com/listings/880e319a-a59e-4ed2-b268-b32dac7fa016) · [Epic 的 UE 5.8 发布说明](https://www.unrealengine.com/tech-blog/download-the-latest-game-animation-sample-project-now-updated-for-ue-5-8)

**[Electric Dreams · 程序化森林工程](https://dev.epicgames.com/documentation/en-us/unreal-engine/electric-dreams-environment-in-unreal-engine)**

此工程用于展示 UE 5.2 的程序化内容生成框架。用 Epic Games 账户登录 Fab，将免费环境加入库，再选择支持的编辑器版本创建工程。对照包含手工布景的 ElectricDreams_Env 和纯程序化的 ElectricDreams_PCG，然后打开规模更小的样条示例，单独检查一条组装规则。

标签: `Unreal Engine` · `PCG` · `Procedural environments` · `Sample project`. 资料审阅日期: 2026-12-03. 延伸阅读: [在 Fab 获取工程](https://www.fab.com/listings/d79688f5-29be-4fb2-a650-2d4a813f5306)

</details>

### 工具

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Instant Meshes](https://github.com/wjakob/instant-meshes) | 为高密度道具模型重拓扑，用笔刷控制新网格的布线方向。 | 工具与平台 | 美术资产 |
| [xatlas](https://github.com/jpcy/xatlas) | 自动展开 UV，把互不重叠的 UV 岛排入图集，供烘焙光照贴图使用。 | 工具与平台 | 美术资产 / 代码开发 |
| [Blender Node Wrangler](https://github.com/blender/blender/tree/main/scripts/addons_core/node_wrangler) | 在 Blender 中按文件名识别成套 PBR 贴图，自动连接到 Principled BSDF 着色器。 | 工具与平台 | 美术资产 |
| [gltfpack](https://github.com/zeux/meshoptimizer/blob/master/gltf/README.md) | 为 glTF 模型生成低细节网格，并在交付前压缩几何数据。 | 工具与平台 | 美术资产 / 发布 |
| [Unity LOD Group](https://docs.unity.com/en-us/engine/6000.0/manual/analysis/graphics-performance-profiling/simplifying-distant-meshes-with-level-of-detail-lod/class-lodgroup) | 预览物体在屏幕上变小时，何时从精细网格切换到简化网格。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Khronos glTF Validator](https://github.khronos.org/glTF-Validator/) | 在浏览器或构建流程中检查 glTF 2.0 与 GLB 导出文件的格式错误。 | 工具与平台 | 美术资产 / 测试验证 / 发布 |
| [Khronos KTX-Software](https://github.com/KhronosGroup/KTX-Software) | 把图片编码为 KTX2 纹理，检查它与 glTF 的 Basis Universal 扩展是否兼容。 | 工具与平台 | 美术资产 / 发布 |
| [Live Link Face](https://dev.epicgames.com/documentation/en-us/metahuman/using-a-live-link-face-source) | 用支持的手机捕捉面部动作，实时驱动虚幻引擎中的 MetaHuman 角色。 | 工具与平台 | 美术资产 / 场景 |
| [Unreal Engine IK Retargeter](https://dev.epicgames.com/documentation/en-us/unreal-engine/ik-rig-animation-retargeting-in-unreal-engine) | 在比例不同的骨架之间重定向动画，导出前检查角色双脚能否稳稳着地。 | 工具与平台 | 美术资产 / 场景 |
| [Blender Asset Forge](https://github.com/ahmetcakr/blender-asset-forge) · 2026 | 基于无界面 Blender 的资产制作配方，配合预览、网格检查及显式尺寸和拓扑预算。 | 工具与平台 | 美术资产 / 测试验证 |
| [Blender Asset MCP](https://github.com/yi00it/blender-asset-mcp) · 2026 | 面向资产操作、预览与检查的本地 Blender MCP 桥接。 | 工具与平台 | 美术资产 / 测试验证 |
| [charpipe](https://github.com/bakboem/ai-3d-character-pipeline) · 2026 | 包含重建、绑定交接检查的角色制作编排。 | 工具与平台 | 美术资产 / 测试验证 |
| [NB3 Cloth Physics](https://github.com/bakboem/nb3-cloth-physics) · 2026 | 针对近似衣物行为的 Three.js 布料实现与源码测试。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Just Add Z](https://github.com/lurkar/just-add-z) · 2026 | Claude Code 驱动的模型、绑定、动画、资产检查与导出工作区。 | 工具与平台 | 美术资产 / 测试验证 |
| [Godot AI Animation Toolkit](https://github.com/michaltomczykowski/godot-ai-animation-toolkit) · 2026 | 支持程序化动画片段、骨骼绑定与原生播放验证的 Godot 动画创作和检查工具。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [ShapeWright](https://github.com/billtruong003/ShapeWright) · 2026 | 采用声明式 YAML、确定性几何、多层验证与 GLB 导出的游戏资产建模工具。 | 工具与平台 | 美术资产 / 测试验证 |
| [GodotLevelBuilder](https://github.com/glebasos/GodotLevelBuilder) · 2026 | 采用可编辑资源与原生场景烘焙的独立 Godot/C# 参数化关卡白盒编辑器。 | 工具与平台 | 场景 / 美术资产 |
| [Godot–Blender Asset Pipeline](https://github.com/CaDs/godot-blender-asset-pipeline) · 2026 | 以证据驱动的 Blender→GLB→Godot 资产流程，采用固定机位审阅和明确的质量阻断条件。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [PICG · PCG-AI](https://github.com/DJ-Huang/PCG-AI) · 2026 | 以可编辑跨宿主源契约和 Unity 集成为基础的程序化资产图创作工具。 | 工具与平台 | 美术资产 / 场景 / 代码开发 |
| [AnimStudio · Sheggyb](https://github.com/Sheggyb/AnimStudio) · 2026 | 基于浏览器的角色动画创作、分层片段编辑和带动作元数据的 GLB 导出工具。 | 工具与平台 | 美术资产 / 测试验证 |
| [Procedural Level Toolkit](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit) · 2026 | Unity 6 关卡设计工具，结合手工房间及逻辑图连接与自动网格空间组装。 | 工具与平台 | 场景 / 测试验证 |
| [OmniMesh](https://github.com/DanAzanza/OmniMesh) · 2026 | 基于 Blender 的虚拟游戏网格品质检查与导出打包，涵盖网格、LOD、法线和纹理验证。 | 工具与平台 | 美术资产 / 测试验证 |
| [BlenderBridge · Unreal Engine](https://github.com/marko-builds/BlenderBridge) · 2026 | 早期 Unreal Engine 编辑器资产导入辅助工具，为 Blender 导出资产提供命名、纹理与网格预检。 | 工具与平台 | 美术资产 / 测试验证 |
| [Atrium · Room Creator](https://github.com/thirteenthseat/Atrium) · 2026 | 支持非破坏性 Godot 3D 房间创作、种子地牢规划、验证与可编辑原生场景导出。 | 工具与平台 | 场景 / 测试验证 |
| [Dungeon Crawler 3D](https://github.com/p-lorenzo/dungeon-crawler-3d) · 2026 | 支持连接器匹配与抽象布局验证的 Godot 预制房间式 3D 关卡创作工具。 | 工具与平台 | 场景 / 测试验证 |
| [Roommate · Procedural 3D Level Builder](https://github.com/hoork/roommate) · 2026 | 支持声明式布局样式、几何生成和场景组合的 Godot 3D 程序房间创作工具。 | 工具与平台 | 场景 |
| [Open Painter](https://github.com/caspianmoon/open_painter) · 2026 | Blender 原生非破坏性 PBR 材质绘制、纹理分层、贴图、遮罩、烘焙和导出。 | 工具与平台 | 美术资产 / 测试验证 |
| [Reverse Animate Anything](https://github.com/GameFXAI/reverse-animate-anything) · 2026 | 面向虚拟角色的动画迁移及 GLB 片段验证工具，含可复用的骨骼与网格检查。 | 工具与平台 | 美术资产 / 测试验证 |
| [HammerForge](https://github.com/saworbit/hammerforge) · 2026 | Godot 内的笔刷式关卡创作工具，支持场景烘焙、项目本地验证及可选编辑器智能体桥接。 | 工具与平台 | 场景 / 测试验证 |
| [Toyxyz Blender Retargeter](https://github.com/toyxyz/toyxyz-blender-retargeter) · 2026 | 用于不同虚拟角色比例间骨骼动画重定向和烘焙的 Blender 扩展。 | 工具与平台 | 美术资产 / 场景 |
| [Geode](https://github.com/spcbeck/geode) · 2026 | 基于 Crystal 的游戏资产流水线编排器，支持清单依赖、目标专用导入检查和 CI 预算／差异门槛。 | 工具与平台 | 美术资产 / 测试验证 |
| [Keyframe.it Studio](https://github.com/kendall8388/Keyframe-it) · 2026 | 浏览器游戏美术和动画工具集，支持编辑骨骼、精灵图及网格／动画导出。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Planet-Generator](https://github.com/Hoimar/Planet-Generator) · 2023 | 面向虚构游戏世界的实验性分层噪声行星地形插件，提供四叉树区块细节与可配置资源。 | 工具与平台 | 美术资产 / 场景 |
| [Flipdot](https://github.com/Danikakes/flipdot) · 2026 | 用于 Godot AnimationPlayer 的逐帧定格风格插件，面向编辑器预览和游戏运行。 | 工具与平台 | 美术资产 / 运行时 AI |
| [Axiom Asset Pipeline](https://github.com/A2DR1/axiom-asset-pipeline) · 2026 | 离线静态 GLB 道具规范化、几何/纹理预算检查及 Godot 导入验证。 | 工具与平台 | 美术资产 / 测试验证 |
| [Mossridge Terrain](https://github.com/Skuarex5/Mossridge-Terrain) · 2026 | Godot 4.8 游戏地形编辑器，支持塑形、绘制及多模型画笔摆放。 | 工具与平台 | 场景 / 美术资产 |
| [Unity Animation Relinker](https://github.com/spy-crab/Unity-animation-Relinker) · 2026 | 虚拟角色层级调整后，定位并修复 Unity 动画绑定路径的编辑器工具。 | 工具与平台 | 美术资产 / 测试验证 |
| [Godot Voxel Level Editor](https://github.com/pixelipy/Godot-Voxel-Level-Editor) · 2022 | 历史 Godot 3 时代体素关卡编辑示例，区分方块几何与对象场景。 | 工具与平台 | 场景 / 美术资产 |
| [Godot Shader Studio](https://github.com/slice-soft/ss-godot-shader-studio) · 2026 | 纯 GDScript Godot 4 可视化着色器编写插件，自有图格式编译为可读 shader。 | 工具与平台 | 美术资产 / 代码开发 / 测试验证 |
| [Honami Animation System](https://github.com/loyal-studio/Honami-Animation-System) · 2026 | 视觉动画节点与时间线，用 Unity Animator 的 PlayableGraph 替代标准控制器。 | 工具与平台 | 美术资产 / 代码开发 |
| [Hewn](https://github.com/haker2377/hewn) · 2026 | Godot 4.7 纯编辑器网格与关卡工具，具有多边形编辑、虚构场景构建、UV 绘制及标准节点导出。 | 工具与平台 | 场景 / 美术资产 |
| [CSG Mesh Editor](https://github.com/PiCode9560/godot-csg-mesh-editor) · 2026 | Godot 网格原型插件，将 CSG 编辑树保留为网格资源元数据，便于之后再次编辑。 | 工具与平台 | 场景 / 美术资产 |
| [Godot Road Generator](https://github.com/TheDuckCow/godot-road-generator) · 2025 | Godot 三维关卡编辑器插件，用于制作互连的虚构街道几何、交接区域和可复用网格段。 | 工具与平台 | 场景 / 美术资产 |
| [TsubuNova](https://github.com/HarukiExplorer/TsubuNova) · 2026 | 浏览器粒子和着色器制作编辑器，支持视觉特效预览、游戏引擎或精灵图表导出目标。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Gaea 2.0](https://github.com/gaea-godot/gaea) · 2023 | Godot 可视化图式程序化地形和游戏内容生成插件。 | 工具与平台 | 场景 / 美术资产 |
| [NanoMesh (Unity prototype)](https://github.com/liyonghelpme/UnityNanoMesh) · 2026 | 实验性 Unity URP 网格烘焙及簇渲染原型，采用 AI 辅助规范驱动工作流。 | 工具与平台 | 美术资产 / 运行时 AI / 测试验证 |
| [PuttyShape](https://github.com/this-is-bennyk/puttyshape) · 2025 | Godot 编辑器有符号距离网格制作插件，以基本几何组合成可编辑的装饰游戏资产。 | 工具与平台 | 场景 / 美术资产 |
| [Morgan (Bevy Level Editor)](https://github.com/greysquirr3l/morgan-bevy) · 2026 | 面向 Bevy 的桌面虚构 3D 关卡编辑器，具有程序化内容、人工场景编辑及作者定义的导出边界。 | 工具与平台 | 场景 / 美术资产 / 测试验证 |
| [asset-studio (local 3D pipeline)](https://github.com/zorrobyte/asset-studio) · 2026 | 本地 3D 游戏资产编排项目，结合独立许可图像/网格模型、离线网格减量、贴图烘焙及 LOD 产物管理。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Mesh Origin Editor](https://github.com/uno1982/mesh-origin-pivot-editor) · 2026 | Godot 4 编辑器工具，用于制作虚构游戏资产时调整网格原点并保留可见摆放。 | 工具与平台 | 场景 / 美术资产 |
| [Ghost Mesh Plugin for Godot C#](https://github.com/GreatSambino/GhostMeshPluginCSharp) · 2026 | Godot C# 渲染辅助插件，在不同材质或可见图层共用虚构网格和骨架，用于游戏风格描边。 | 工具与平台 | 美术资产 / 场景 / 运行时 AI |
| [Scene Builder & Productivity Commands](https://github.com/sci-comp/scene-builder) · 2024 | Godot 4.4+ 编辑器场景摆放和资产浏览工具，用于虚构 3D 关卡制作。 | 工具与平台 | 场景 / 美术资产 |
| [GDT Terrain Generator](https://github.com/wondrkid00/GDT-Terrain-Generator) · 2026 | Godot 4 编辑器附加组件，用于预览和烘焙程序生成的虚构 3D 地形。 | 工具与平台 | 场景 / 美术资产 |
| [Building Generator for Godot](https://github.com/Oli4k/building-generator) · 2026 | Godot 4.7 程序化虚构建筑资产生成器，支持烘焙多级细节网格变体。 | 工具与平台 | 美术资产 / 场景 |
| [Blender Asset Validator](https://github.com/HugoMontanes/Blender_Asset_Validator) · 2026 | Blender 4.2+ 虚构游戏 3D 网格资产可配置质量门禁与导出准备。 | 工具与平台 | 美术资产 / 测试验证 / 场景 |
| [MixaBridge](https://github.com/uzairdeveloper223/mixabridge) · 2026 | Godot 4.4+ 编辑器附加组件，整理虚构角色的重定向动画导入。 | 工具与平台 | 美术资产 / 场景 |
| [FBX Action Exporter for Blender](https://github.com/sivert-io/fbx-action-exporter) · 2025 | Blender 4+ 批量导出虚构游戏角色的独立动画 Action FBX 文件。 | 工具与平台 | 美术资产 / 场景 |
| [Decal Painter](https://github.com/pascal-casier/decal_painter) · 2026 | 直接在虚拟 3D 场景中放置和擦除投影贴花的 Godot 编辑插件。 | 工具与平台 | 美术资产 / 场景 |
| [io_ggltf](https://github.com/amadeusz-zackiewicz/io_ggltf) · 2026 | 可编程的增量式 glTF 导出器，面向游戏资产和骨骼动画迭代。 | 工具与平台 | 美术资产 / 场景 |
| [Game Asset Toolkit](https://github.com/kams44/game-asset-toolkit) · 2026 | 面向低模游戏白盒道具、网格审查与选中对象导出的轻量 Blender 工作流。 | 工具与平台 | 美术资产 / 测试验证 |
| [Godot Terrain Toolkit](https://github.com/willcliffy/godot-terrain-toolkit) · 2026 | 面向 Godot 虚拟 3D 关卡制作的五个独立 GDScript 地形模块。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Vista Landscapes](https://github.com/Tea505/vista-landscapes) · 2026 | 实验性 Godot 景观编辑和运行时渲染插件，组合虚构的地形、生态与气氛。 | 工具与平台 | 美术资产 / 场景 / 运行时 AI |
| [SabreCSG](https://github.com/sabresaurus/SabreCSG) · 2016 | 经典 Unity CSG 关卡设计工具，使用可编辑 brush 构建游戏空间。 | 工具与平台 | 美术资产 / 场景 |
| [LOD Optimizer](https://github.com/roundyyy/LOD-Optimizer) · 2026 | Unity 编辑器中合并远景 LOD 图集并重映射网格 UV 的工作流。 | 工具与平台 | 美术资产 / 场景 |
| [Hotspot Base Map Generator](https://github.com/odunov/hotspot-generator) · 2026 | Blender 矩形 hotspot 贴图图集底图制作插件。 | 工具与平台 | 美术资产 / 场景 |
| [hedera](https://github.com/radiatoryang/hedera) · 2019 | Unity 编辑器专用程序化藤蔓绘制器，用于虚构场景布置。 | 工具与平台 | 美术资产 / 场景 |
| [VFX Mesh Lab](https://github.com/PudinKiller/VFXMeshLab) · 2026 | Unity 6+ URP 编辑器，制作可复用 VFX 网格并审查 UV/顶点数据。 | 工具与平台 | 美术资产 / 场景 |
| [Animation Event Viewer](https://github.com/LuviKunG/AnimationEventViewer) · 2020 | 专用 Unity 编辑器审查器，查看动画 clip 事件、参数类型和数值。 | 工具与平台 | 美术资产 / 测试验证 |
| [EasyMesh Batch Exporter](https://github.com/speculative-artefact/easymesh_batch_exporter) · 2026 | Blender 游戏资产批量导出器，提供层级、修改器控制及导出前验证。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [VFX Texture Lab](https://github.com/PudinKiller/VFXTextureLab) · 2026 | 早期 Unity 6+ 编辑器贴图工具，支持操作堆栈、遮罩、渐变和通道打包。 | 工具与平台 | 美术资产 / 场景 |
| [Nexus Vertex Painter](https://github.com/undomick/godot-nexus-vertex-painter) · 2026 | Godot 编辑器插件，面向虚拟 3D 游戏网格的顶点颜色绘制及程序遮罩。 | 工具与平台 | 美术资产 / 场景 |
| [Web3D Asset Compiler](https://github.com/ARafaykhalid/web3d-asset-compiler) · 2026 | Blender Web 3D 资产管线，结合贴图/光照烘焙、网格优化与分离式动画导出。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Blockout Studio](https://github.com/estapestudio/Blockout_Studio) · 2026 | 具原生加速的虚构游戏关卡白盒编辑器，包含 CSG 建模及作者描述的内部试玩。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Ghost 3D Kit](https://github.com/GhostChatDev/ghost-3d-kit) · 2026 | 离线优先的游戏资产 brief 校验、确定性计划、manifest 验证及可选本地 Blender 程序资产管线。 | 工具与平台 | 需求规划 / 美术资产 / 测试验证 |
| [Meshsmith](https://github.com/tiago-xavier-braga/Meshsmith) · 2026 | 本地代码建模研究管线，从描述或参考逐步制作虚构游戏道具和模块网格。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [usd-gamebake](https://github.com/iamGeoWat/usd-gamebake) · 2026 | 利用 Godot patched importer 与质量门限的虚拟游戏道具 USD 转 glTF 网格优化管线。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [TAO - Scene Debug Viewer](https://github.com/maxartz15/SceneDebugViewer) · 2021 | Unity 编辑器场景诊断工具，以替代 shader 查看虚拟网格和材质属性。 | 工具与平台 | 场景 / 测试验证 |
| [Godot Cinematic Camera System](https://github.com/Revnolion/Cinematic-Camera-Plugin) · 2026 | Godot 4.x 虚拟 2.5D 电影感相机插件，支持基于触发器的取景切换。 | 工具与平台 | 场景 / 运行时 AI |
| [Asset Factory · Blender-to-Godot](https://github.com/pnteja14/asset-factory) · 2026 | 通用化本地管线，用于清理游戏道具网格、生成 LOD 并制作 Godot 场景。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Game Ready One-Click](https://github.com/Mavorklith/Game-Ready-One-Click) · 2026 | Blender 侧边栏工作流，用于静态游戏网格技术准备和审查。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Scene Tools](https://github.com/fstxz/scene_tools) · 2026 | Godot 4.5+ 编辑器中以 PackedScene 组装虚拟 3D 关卡的放置工具。 | 工具与平台 | 场景 / 美术资产 |
| [Blender to Unity FBX](https://github.com/jbcom/blender-unity-fbx) · 2026 | Blender 静态集合 FBX 导出及 Unity 导入检查，明确资产交接规则。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [HairFlow NPR](https://github.com/silkkk0812-ops/HairFlow-NPR) · 2026 | Blender 程序化风格化头发 UV、shader、预设校验和恢复流程。 | 工具与平台 | 美术资产 / 测试验证 |
| [Stylized 2D-to-3D FBX Pipeline](https://github.com/AwenAINotes/stylized-2d-to-3d-fbx) · 2026 | 程序化 Blender FBX 工作流，空白场景重导与外链贴图检查。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Godot VFX Remix](https://github.com/948245132/godot-vfx-remix) · 2026 | 模块化视觉特效组合及 Three.js/GLSL 到 Godot 转换参考。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [UE2Unity](https://github.com/richenberg/UE2Unity) · 2026 | 授权 Unreal 到 Unity 工程的跨引擎资产转换及对比工作流。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Textura](https://github.com/fabian-becker/textura) · 2026 | 有 seed 的程序化 PBR 材质程序，支持纹理通道及 Godot 导出。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Matforge MCP](https://github.com/Poogni/matforge-mcp) · 2026 | 面向代理的 Material Maker 节点图编写及 PBR 纹理检查。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Ropix Assets](https://github.com/Ropix-Engine/ropix-assets) · 2026 | 面向 Rust 的游戏资产导入与受限 glTF 资源校验库。 | 工具与平台 | 美术资产 / 测试验证 |
| [3D Asset Inspector](https://github.com/PHUMWIWAT/3d-asset-inspector) · 2026 | 按配置检查导入前网格、材质、变换及绑定元数据。 | 工具与平台 | 美术资产 / 测试验证 |
| [GameAsset-Flow](https://github.com/dxd99234-commits/GameAsset-Flow) · 2026 | 本地 ComfyUI 编排与二维/三维游戏美术资产门禁。 | 工具与平台 | 美术资产 / 测试验证 |
| [MeshBudgeteer](https://github.com/modexter349-dot/MeshBudgeteer) · 2026 | 静态道具网格/纹理简化，导出后重导核验。 | 工具与平台 | 美术资产 / 测试验证 |
| [MeshPilot (OBJ Preflight)](https://github.com/maisamakife1-ai/obj-preflight) · 2026 | 浏览器端静态资产分析和预算驱动几何简化。 | 工具与平台 | 美术资产 / 测试验证 |
| [WindTree](https://github.com/Michalogene/windtree) · 2026 | 程序化关节树、风场动画及 GLB/参数配方导出。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [artifactgen](https://github.com/NikhilVerma/artifactgen) · 2026 | 程序化环境道具与PBR纹理，提供GLB及游戏引擎集成。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [HBridge](https://github.com/Buap/HBridge) · 2026 | Blender/Houdini 几何、属性和USD往返桥。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Hoard](https://github.com/KrisUni/hoard) · 2026 | 面向 Agent 辅助建模、标注、修改和版本选择的共享资产审阅看板。 | 工具与平台 | 美术资产 / 测试验证 |
| [Strataweft](https://github.com/Fokusnikd/strataweft) · 2026 | 本地故事转世界编译工具，可检查设计选择、世界状态和移动路线。 | 工具与平台 | 需求规划 / 场景 |
| [Three.js Scene Craft](https://github.com/cerate/threejs-scene-craft) · 2026 | 面向玩家视角场景构图、精修和视觉检查的 Codex Skill 与 JavaScript 辅助模块。 | 工具与平台 | 场景 / 测试验证 |
| [Marmor](https://github.com/AndreaDev3D/Marmor) · 2026 | 面向 Agent 的 Rust 实体建模工具，提供脚本几何、检查、资产导出与 MCP。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [OpenVFX](https://github.com/open-era/OpenVFX) · 2026 | 面向浏览器游戏的可定位视觉特效，提供 TypeScript 源码、引擎接入与面向 Agent 的特效搜索接口。 | 工具与平台 | 美术资产 / 场景 / 代码开发 |
| [Maneki VFX](https://github.com/francosae/maneki-vfx) · 2026 | Godot 4 视觉特效插件与 Agent 技能，将 JSON 时间线和材质编译为游戏着色器。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Nock3D](https://github.com/HeavenFYouMissed/nock3d) · 2026 | 面向智能体的代码定义三维场景与素材创作工具，带实时查看器和 GLB 导出。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Neko Animator](https://github.com/neko-legends/neko-animator) · 2026 | 支持 IK、手脚固定、弹簧运动和导出的三维骨骼动画编辑器。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [NiagaraAsCode](https://github.com/sheeepa/NiagaraAsCode) · 2026 | 面向 Unreal Niagara 特效的双向文本工作流与 Git 镜像。 | 工具与平台 | 美术资产 / 代码开发 / 场景 / 测试验证 |
| [AgentRender](https://github.com/LoreGlow/AgentRender) · 2026 | Blender 与 Unreal 场景观察和编辑原型，提供持久会话及质量路由。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Packsmith](https://github.com/maku85/packsmith) · 2026 | 采用统一风格规格的智能体辅助程序化三维素材包生成工具。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [CozyClay](https://github.com/HaD0Yun/CozyClay) · 2026 | 本地 Three.js 场景编辑器，提供版本化源码修改、对象和相机控制、时间轴镜头及基于 MCP 的视觉检查。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [VertoMesh](https://github.com/refonzy/vertomesh) · 2027 | 具备几何导出与独立本地 MCP 场景接口的轻量浏览器三维建模编辑器。 | 工具与平台 | 美术资产 / 场景 |
| [Monster Motion MCP](https://github.com/KYYXX-706/monster-motion-3d-mcp) · 2026 | 具备结构化 MCP 接口的本地 Blender 生物动画及精灵图集制作流水线。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Blender Production MCP](https://github.com/DiegoArias32/blender-production-mcp) · 2026 | 面向候选资产的 Blender MCP 制作工作流，检查网格、骨骼、动画和材质。 | 工具与平台 | 美术资产 / 测试验证 |
| [mcp-blender-agent](https://github.com/PoBruno/mcp-blender-agent) · 2026 | 类型化 Blender MCP 桥接工具，用于模型、骨骼、动画与资产导出。 | 工具与平台 | 美术资产 / 发布 |
| [Claude Blender Integration](https://github.com/rotembab/claude-blender-integration) · 2026 | 带建模、雕刻、骨骼和动画操作手册的 Blender MCP 集成。 | 工具与平台 | 美术资产 / 测试验证 |
| [Blender MCP Server (djeada)](https://github.com/djeada/blender-mcp-server) · 2026 | Blender MCP 配方与资产流水线，提供可复用项目构建和面向引擎的输出。 | 工具与平台 | 美术资产 / 场景 / 发布 |
| [Effigy](https://github.com/Rinellasky/effigy) · 2026 | 本地版本化 3D 资产流水线，包含独立后端和面向 MCP 的工作流客户端。 | 工具与平台 | 美术资产 / 场景 / 发布 |
| [AssetForge (InFaNsO)](https://github.com/InFaNsO/AssetForge) · 2026 | 早期模块化 Blender 资产流水线核心，支持后端选择、阶段出处和校验钩子。 | 工具与平台 | 美术资产 / 测试验证 / 发布 |
| [DCC Buddy for Blender](https://github.com/dcc-mcp/dcc-mcp-blender) · 2026 | Blender 内嵌 MCP 适配器，支持网格、材质及渲染流程。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Blender MCP Studio](https://github.com/LeonardoMeng/Blender-MCP-Studio) · 2026 | 角色资产制作 Alpha 流程，含动作预览与导出检查。 | 工具与平台 | 美术资产 / 场景 / 测试验证 / 发布 |
| [3D Lab Skills](https://github.com/LumosLab-Innovation/3D-lab-skills) · 2026 | 面向编程智能体的本地模型审阅流程及 Three.js 动画契约。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Kiln (uilianks)](https://github.com/uilianks/kiln) · 2026 | 采用代码定义低多边形和体素素材的工具，面向 GLB 导出及智能体可读预览流程。 | 工具与平台 | 美术资产 / 测试验证 |
| [Claude Blender Dev](https://github.com/dani-aisystems/claude-blender-dev) · 2026 | 包含程序化素材规范、视觉审阅及无界面导出与重新导入核验的 Blender 制作工作区。 | 工具与平台 | 美术资产 / 测试验证 |
| [Blender Strata](https://github.com/naddrzz/blender-strata) · 2026 | 分阶段 Blender 场景制作技能包，包含几何、灯光、动画及运行时骨骼的确定性检查脚本。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [AssetForge MCP](https://github.com/ncholis/assetforge-mcp) · 2026 | 面向 GLB、glTF、OBJ 素材检查、预算验证和简化的 Rust CLI 及 stdio MCP 工具。 | 工具与平台 | 美术资产 / 测试验证 |
| [Stack3D](https://github.com/MacWulf/3dmodelingstack) · 2026 | 可续接的本地 MCP 三维素材流程，覆盖几何、纹理、绑定、动作、预览及引擎导入检查。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Blender](https://github.com/blender/blender) | 用于建模、材质、绑定、动画、模拟和渲染的开源 3D 创作套件。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Khronos · glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO) | Khronos 官方 Blender glTF 2.0 导入与导出源码，包含验证及往返测试。 | 工具与平台 | 美术资产 / 场景 / 测试验证 / 发布 |
| [Hunyuan3D 2.0](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) · 2025 | 从参考图生成几何与纹理，为 3D 资产流程提供输入。 | 工具与平台 | 美术资产 |
| [TRELLIS](https://github.com/microsoft/TRELLIS) · 2024 | 通过结构化潜在表示，生成网格、高斯和辐射场等 3D 输出。 | 工具与平台 | 美术资产 |
| [TripoSR](https://github.com/VAST-AI-Research/TripoSR) · 2024 | 从单张图像快速重建 3D 物体，适合资产原型制作。 | 工具与平台 | 美术资产 |
| [Rigs of Rods](https://github.com/RigsOfRods/rigs-of-rods) · 2026 | 基于 C++ 的开源软体物理载具沙盒模拟器，支持多人联机与 AngelScript 模组（GPL-3.0+）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Xonotic](https://github.com/xonotic/xonotic) · 2026 | 快节奏开源 3D 竞技场第一人称射击游戏，主打流畅身法与多样武器（GPLv3+）。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 运行时 AI / 发布 |
| [AssaultCube](https://github.com/assaultcube/ac) · 2026 | 超轻量级（约 50MB）开源多人 3D FPS，内置实时地图编辑器（zlib-like）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Terasology](https://github.com/movingblocks/terasology) · 2026 | 基于 Java 与 OpenGL 3.3 的模块化开源体素世界沙盒游戏（Apache-2.0 / CC-BY-4.0）。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 运行时 AI / 世界模型 |
| [0 A.D.](https://github.com/0ad/0ad) · 2026 | 知名的开源古代战争 3D 即时战略游戏《公元零年》（MIT 镜像）。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 运行时 AI / 发布 |
| [Colobot: Gold Edition](https://github.com/colobot/colobot) · 2026 | 融合机器人编程与太空殖民经营的开源 3D 教育向即时战略游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Stunt Rally 2](https://github.com/stuntrally/stuntrally) · 2026 | 基于 VDrift 与 OGRE 的 3D 拉力与特技竞速游戏，含 202 条赛道与 37 种场景（GPL-3.0）。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 运行时 AI / 发布 |
| [OpenDungeons](https://github.com/OpenDungeons/OpenDungeons) · 2026 | 基于 C++ 与 OGRE 的开源 3D 地下城管理即时战略游戏（GPL-3.0 / CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI |
| [VDrift](https://github.com/VDrift/vdrift) · 2026 | 使用 C++ 构建的跨平台开源 3D 驾驶与漂移赛车模拟器（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Stunt Rally 3](https://github.com/stuntrally/stuntrally3) · 2026 | 基于 Ogre-Next 3.0 与 Vulkan 的现代科幻 3D 拉力特技竞速游戏，含 232 条赛道（GPL-3.0）。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 运行时 AI / 发布 |
| [Armagetron Advanced (Retrocycles)](https://github.com/ArmagetronAd/armagetronad) · 2026 | 经典 3D 多人光轮摩托竞技场竞速游戏，亦在 Steam 以 Retrocycles 发行（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Lugaru HD](https://github.com/WolfireGames/lugaru) · 2026 | Wolfire Games 官方开源的 3D 第三人称武术动作冒险游戏（GPLv2+ / CC-BY-SA）。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 运行时 AI / 发布 |
| [Speed Dreams](https://github.com/argos-research/speed-dreams) · 2026 | 具备拟真赛车物理与 AI 车手架构的开源 3D 赛车模拟器（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI |
| [Overgrowth](https://github.com/WolfireGames/overgrowth) · 2026 | Wolfire Games 官方开源的 3D 武术动作游戏 C++ 源码仓库（Apache-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI |
| [FlightGear](https://github.com/FlightGear/flightgear) · 2026 | 基于 C++ 的开源飞行模拟器，具备全球地形场景与拟真空气动力学（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 世界模型 |
| [Trigger Rally Online Edition](https://github.com/CodeArtemis/TriggerRally) · 2026 | 基于浏览器端与 IndexedDB 本地存储的快节奏街机拉力赛车网页游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Vega Strike](https://github.com/vegastrike/Vega-Strike-Engine-Source) · 2026 | 拥有动态宇宙的开源 3D 太空飞行、星际贸易与战斗模拟器（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 世界模型 |
| [BZFlag](https://github.com/BZFlag-Dev/bzflag) · 2026 | 经典的跨平台 3D 多人坦克竞技对战游戏（LGPL-2.1/MPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [AstroMenace](https://github.com/viewizard/astromenace) · 2026 | 主打硬核弹幕与飞船武器升级的 3D 纵向卷轴太空射击游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Warfork (Qfusion Engine)](https://github.com/TeamForbiddenLLC/warfork-qfusion) · 2026 | 基于 Qfusion（id Tech 2 分支）驱动的快节奏 3D 竞技场 FPS（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Smokin' Guns](https://github.com/smokin-guns/SmokinGuns) · 2026 | 基于独立 ioquake3 引擎打造的西部题材多人第一人称射击游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Standard of Iron](https://github.com/djeada/Standard-of-Iron) · 2026 | 基于 C++20/Qt6/OpenGL 的第二次布匿战争阵型指挥即时战略游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI |
| [HexGL](https://github.com/BKcore/HexGL) · 2026 | Thibaut Despoulain 打造的未来感 WebGL/HTML5 反重力竞速游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Nanosaur (Source Port)](https://github.com/jorio/nanosaur) · 2026 | Pangea Software 经典 1998 年 3D 恐龙动作游戏的现代桌面开源移植版（CC-BY-NC-SA-4.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Cro-Mag Rally (Source Port)](https://github.com/jorio/CroMagRally) · 2026 | Pangea Software 史前题材 3D 卡丁车竞速游戏，支持 4 人分屏（CC-BY-NC-SA-4.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [UFO: Alien Invasion](https://github.com/ufoaiorg/ufoai) · 2026 | 开源战术回合制小队策略与全球防卫经营游戏《UFO: Alien Invasion》（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Nemesis](https://github.com/IceCreamYou/Nemesis) · 2026 | 基于 Three.js 与 HTML5/WebGL 打造的浏览器第一人称射击游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Nanosaur II: Hatchling (Source Port)](https://github.com/jorio/Nanosaur2) · 2026 | Pangea Software 3D 飞行恐龙动作游戏《Nanosaur II》的现代 SDL3 移植版（CC-BY-NC-SA-4.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Bugdom (Source Port)](https://github.com/jorio/bugdom) · 2026 | Pangea Software 1999 年经典 3D 冒险平台游戏《Bugdom》现代移植版（CC-BY-NC-SA-4.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Otto Matic (Source Port)](https://github.com/jorio/OttoMatic) · 2026 | Pangea Software 2001 年科幻 3D 动作平台游戏《Otto Matic》现代移植版（CC-BY-NC-SA-4.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [TORCS (The Open Racing Car Simulator)](https://github.com/jeremybennett/torcs) · 2026 | 广泛应用于 AI 驾驶研究的经典开源 3D 赛车模拟器《TORCS》（GPL）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Nexuiz Classic](https://github.com/smlinux/nexuiz) · 2026 | Xonotic 的历史前身，经典的开源 3D 竞技场第一人称射击游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Extreme Tux Racer](https://github.com/drodin/extremetuxracer) · 2026 | 以企鹅滑雪竞速为核心玩法的经典开源 3D 竞速游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Angband 3D / YASD 3D](https://github.com/ThunderbearStudios/angband3d) · 2026 | 将 Angband、Sil 等九大经典 Roguelike 世界解耦呈现的 3D Web/PWA 前端（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI |
| [Resseract](https://github.com/mbitsnbites/resseract) · 2026 | 基于 Tesseract 与 Cube 2 现代化重构的一击必杀及夺旗 3D 竞技场 FPS（Zlib）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI |
| [Orbiter Space Flight Simulator](https://github.com/orbitersim/orbiter) · 2026 | 以牛顿力学为核心的太阳系硬核太空飞行模拟游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Bugdom 2](https://github.com/jorio/Bugdom2) · 2026 | Pangea Software 经典 3D 动作平台游戏《Bugdom 2》的现代 SDL3 跨平台移植版（CC-BY-NC-SA-4.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Pink Pony](https://github.com/ginkgo/pink-pony) · 2026 | 风格奇趣的 3D 光轮摩托竞速对战游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [OrthoRobot](https://github.com/Stabyourself/orthorobot) · 2026 | 融合 2D 与 3D 正交视角切换的原创 LÖVE2D 解谜游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Moonlit Moat](https://github.com/WaySel-org/moonlit-moat) · 2026 | 基于 Three.js 与 3D 转 ASCII 着色器的浏览器无尽动作 RPG（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Billy Frontier](https://github.com/jorio/BillyFrontier) · 2026 | Pangea Software 科幻西部主题 3D 街机游戏《Billy Frontier》的现代跨平台移植版（CC-BY-NC-SA-4.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Smash Friends (2.5D Platform Fighter)](https://github.com/TahashiburRahman/2.5D-smashfrnds-game) · 2026 | 基于 Godot 4.3 开发的原创 2.5D 平台格斗游戏，含 20 名角色与 5 个竞技场（GPL-3.0-only）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [TripleMatch](https://github.com/sidhant947/TripleMatch) · 2026 | 极简风格的开源 3D 方块三消益智游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [YARG (Yet Another Rhythm Game)](https://github.com/YARC-Official/YARG) · 2026 | 免费开源的 3D 乐队节奏游戏，支持吉他、鼓组、主唱与专业键盘（LGPL-3.0）。 | 工具与平台 | 代码开发 / 美术资产 / 运行时 AI / 发布 |
| [Warsow (Qfusion)](https://github.com/Warsow/qfusion) · 2026 | 注重连跳与高速身法的卡通渲染竞技 3D 射击游戏（GPL-2.0+）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Celeste 64: Fragments of the Mountain](https://github.com/EXOK/Celeste64) · 2026 | Extremely OK Games 为《蔚蓝》六周年制作的官方开源 3D 平台游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Missile Game](https://github.com/bwhmather/missile-game) · 2026 | 使用 SVG 与 JavaScript 渲染的快节奏 3D 隧道穿梭反应游戏（AGPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [CoreBreach](https://github.com/core-code/CoreBreach) · 2026 | 配备武器系统与自定义着色器的 3D 未来反重力高速竞速游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Black Shades](https://github.com/dlh/blackshades) · 2026 | David Rosen 2002 年 uDevGame 获奖 3D 射击游戏的 SDL3/OpenAL 现代更新版（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [xx142-b2.exe](https://github.com/js13kGames/xx142-b2exe) · 2026 | js13kGames 2019 WebGL 解谜动作游戏，操控 AI 病毒潜入外星网络（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [MINIPUNK](https://github.com/js13kGames/minipunk) · 2026 | js13kGames 2020 第十名作品，霓虹赛博朋克风 3D 体素动作游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [404kph](https://github.com/jaburns/js13k2020) · 2026 | js13kGames 2020 第十五名作品，基于 GLSL 着色器的 Trackmania 风格 3D 竞速游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Celestia](https://github.com/CelestiaProject/Celestia) · 2026 | 实时 3D 宇宙太空模拟软件，支持在恒星、行星与星系间无缝穿梭（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Open Golf](https://github.com/mgerdes/Open-Golf) · 2026 | 使用 C 语言编写、内置烘焙光照贴图与清爽物理的跨平台 3D 迷你高尔夫游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Visual Pinball](https://github.com/vpinball/vpinball) · 2026 | 开源弹珠台模拟器与实时 3D 编辑器，支持桌面、机台、触控与 VR（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [FoFiX (Frets on Fire X)](https://github.com/fofix/fofix) · 2026 | 支持吉他、贝斯、鼓组与主唱最多多人协作的开源音乐节奏游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [pooltool](https://github.com/ekiefl/pooltool) · 2026 | 基于 Panda3D 与 Python 构建的物理向 3D 沙盒台球与斯诺克模拟游戏（Apache-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [CitySim.js](https://github.com/dgreenheck/simcity-threejs-clone) · 2026 | 基于 Three.js 打造的浏览器 3D 等距城市建造游戏，含分区、道路与电力系统（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Amnesia: A Machine for Pigs](https://github.com/FrictionalGames/AmnesiaAMachineForPigs) · 2026 | 由 Frictional Games 与初代 Amnesia 代码库一同开源的氛围感第一人称恐怖冒险游戏。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Koil](https://github.com/tsoding/koil) · 2026 | 在 HTML5 2D Canvas 上通过纯软件光线投射渲染的在线多人浏览器射击游戏，无需硬件加速。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Gameplay Football](https://github.com/BazkieBumpercar/GameplayFootball) · 2026 | 用 C++ 编写的原创 3D 足球模拟游戏，具备拟真球体物理与球队 AI。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Rhythia](https://github.com/Rhythia/Client) · 2026 | 基于 Godot 4 和 C# 构建的开源瞄准型 3D 节奏游戏，玩家在 3×3 网格中追踪音符。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Server Survival](https://github.com/pshenok/server-survival) · 2026 | 基于浏览器的 3D 塔防游戏，玩家需构建、扩展并防御高弹性云基础设施以抵御流量洪峰。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Delver](https://github.com/Interrupt/delverengine) · 2026 | 使用 Java 与 libGDX 构建的第一人称体素加精灵风格 Roguelike 地牢探险游戏。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Vangers](https://github.com/KranX/Vangers) · 2026 | K-D Lab 于 1998 年开发的超现实体素地形竞速与动作 RPG 混合游戏，以可破坏世界和怪诞外星派系著称。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Backdooms](https://github.com/Kuberwastaken/backdooms) · 2026 | 受阈限空间 Backrooms 探索启发的超紧凑 3D 第一人称射击游戏，体积小到可放入一枚二维码。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Perimeter](https://github.com/KD-lab-Open-Source/Perimeter) · 2026 | K-D Lab 于 2004 年推出的原创科幻即时战略游戏，核心围绕动态地形改造、能源网络与护盾防线。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Chase Whisply](https://github.com/tvbarthel/ChaseWhisplyProject) · 2026 | 面向 Android 的增强现实捉鬼第一人称射击游戏，调用设备摄像头、指南针与加速度传感器。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [3D Hartwig Chess Set](https://github.com/juliangarnier/3d-hartwig-chess-set) · 2026 | 灵感源自 Josef Hartwig 现代主义棋具的 3D 浏览器国际象棋游戏，采用 HTML、CSS 3D 变换与 JavaScript 打造。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Little Big Adventure 2 Classic](https://github.com/2point21/lba2-classic) · 2026 | Adeline Software 1997 年经典动作冒险游戏《Little Big Adventure 2》（Twinsen's Odyssey）的官方 GPL-2.0 引擎源码。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [MechaHamster](https://github.com/google/mechahamster) · 2026 | 3D 滚球迷宫游戏，玩家引导未来感仓鼠穿越危险太空赛道并构建/分享自定义关卡。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Little Big Adventure 1 Classic](https://github.com/2point21/lba1-classic) · 2026 | Adeline Software 1994 年等距动作冒险经典《Little Big Adventure》（Relentless）的官方 GPL-2.0 引擎源码。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Pie Noon](https://github.com/google/pienoon) · 2026 | 快节奏 3D 多人派对游戏，玩家在客厅竞技场中互相投掷馅饼。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Zooshi](https://github.com/google/zooshi) · 2026 | 3D 漂流街机游戏，玩家沿无尽河流向盛装打扮的动物顾客口中投掷寿司。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Captain Blood](https://github.com/storm-devs/captain-blood) · 2026 | 原由 1C: Seawolf Studio 开发的开源海盗题材动作冒险与砍杀游戏。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [System Shock (PowerMac GPL Source)](https://github.com/NightDive-Studio/shockmac) · 2026 | 1994 年开创性科幻沉浸式模拟名作《网络奇兵》PowerMac GPL 官方源码（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Ballistica (BombSquad)](https://github.com/efroemling/ballistica) · 2026 | 驱动跨平台热门聚会游戏《BombSquad》的 C++ 与 Python 物理乱斗框架与游戏源码（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Aleph One (Marathon)](https://github.com/Aleph-One-Marathon/alephone) · 2026 | Bungie 经典科幻 FPS《Marathon》三部曲的官方开源延续引擎与发行版（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Skin Deep](https://github.com/blendogames/SkinDeep) · 2026 | Blendo Games 发售于 Steam 的第一人称沉浸式模拟潜行游戏开源仓库（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [BetterSpades](https://github.com/xtreme8000/BetterSpades) · 2026 | 兼容 Ace of Spades 0.75 服务器的净室开源体素 FPS 客户端（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Helium Rain](https://github.com/strangergwenn/HeliumRain) · 2026 | 使用虚幻引擎 4 开发的开源硬核太空贸易与舰队管理模拟游戏（BSD-3-Clause）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [SCP - Containment Breach](https://github.com/Regalis11/scpcb) · 2026 | 基于 SCP 基金会共享宇宙的经典开源第一人称生存恐怖游戏（CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Emergence](https://github.com/Leafwing-Studios/Emergence) · 2026 | 使用 Rust 与 Bevy 引擎开发的开源自然生态与蚁群策略建造游戏（MIT OR Apache-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Tribal Trouble](https://github.com/sunenielsen/tribaltrouble) · 2026 | 维京题材开源 3D 即时战略游戏，含搞笑剧情战役与海战玩法（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Hotfix](https://github.com/sdrdis/hotfix) · 2026 | 快节奏开源复古像素风平台动作解谜网页游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Astral Shipwright](https://github.com/strangergwenn/AstralShipwright) · 2026 | 围绕模块化飞船设计与物理航行的开源 3D 太空建造模拟游戏（BSD-3-Clause）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [TabletopTavern](https://github.com/Memori-Studios/TabletopTavern) · 2026 | 面向跑团与桌面战棋的开源虚拟桌面（VTT）与角色扮演工具游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Allegiance](https://github.com/FreeAllegiance/Allegiance) · 2026 | 融合 3D 太空空战与 RTS 指挥官视角的经典开源多人竞技游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Samogonki (Moonshine Runners)](https://github.com/KD-lab-Open-Source/Samogonki) · 2026 | 经典怪诞科幻风格的开源 3D 竞速与载具战斗游戏《Moonshine Runners》（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Anarch](https://github.com/szymor/anarch) · 2026 | 极度精简且完全公有领域（CC0-1.0）的开源复古 3D 伪射线投射 FPS。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Cylindrix](https://github.com/hyperlogic/cylindrix) · 2026 | 在封闭圆柱体内部展开 3D 零重力空战的经典开源竞技游戏（LGPL-2.1）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [PewPew3D](https://github.com/tsoding/pewpew3d) · 2026 | 由开发者 Tsoding 制作的开源极简主义 3D 街机飞行射击游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Babylon.js Hide and Seek](https://github.com/colyseus/babylonjs-hide-and-seek) · 2025 | 使用 Babylon.js 与 Colyseus 打造的开源多人 3D 捉迷藏联机游戏示例（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Deserted Island Demo (WebGPU)](https://github.com/SamG-Coder/DesertedIslandDemo) · 2025 | 基于原生 WebGPU 开发的开源 3D 荒岛探索交互演示游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Spookyball](https://github.com/toji/spookyball) | 万圣节主题开源 WebGPU 打砖块街机网页游戏（MIT）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [pmndrs Racing Game](https://github.com/pmndrs/racing-game) · 2026 | 由 Poimandres 社区打造的开源 Three.js / React Three Fiber 3D 赛车游戏（MIT）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Egregoria](https://github.com/Uriopass/Egregoria) · 2026 | 使用 Rust 编写的开源低多边形 3D 城市建造与交通模拟游戏（GPL-3.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI |
| [Barony](https://github.com/TurningWheel/Barony) · 2026 | 第一人称开源 3D 像素合作 Roguelike 地牢动作 RPG（BSD-2-Clause）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Oolite](https://github.com/OoliteProject/oolite) · 2026 | 受经典《Elite》启发的开源 3D 太空贸易、探索与空战模拟游戏（GPL-2.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 世界模型 / 发布 |
| [Red Eclipse](https://github.com/redeclipse/base) · 2026 | 基于 Cube 2 引擎的开源快节奏 3D 跑酷竞技 FPS 游戏（zlib / CC-BY-SA-4.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Meridian 59](https://github.com/Meridian59/Meridian59) · 2026 | 史上最早的商业 3D MMORPG 之一，现以开源社区项目持续维护（GPL-2.0）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [Neverball](https://github.com/Neverball/neverball) · 2026 | 通过倾斜地板操控滚球收集硬币并抵达终点的开源 3D 平衡街机游戏（GPL-2.0-or-later）。 | 工具与平台 | 代码开发 / 场景 / 运行时 AI / 发布 |
| [GlPortal](https://github.com/GlPortal/glPortal) | 以传送门空间解谜为核心的开源 3D 第一人称解谜游戏（zlib / CC-BY-SA-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [Meshy API](https://docs.meshy.ai/en) | 将 AI 模型生成、人形绑定和动画导出接入游戏资产流程的 API。 | 工具与平台 | 美术资产 / 场景 |
| [HY-Motion 1.0](https://github.com/Tencent-Hunyuan/HY-Motion-1.0) · 2025 | 从文本生成人形骨骼动作，公开推理代码与模型权重。 | 工具与平台 | 美术资产 |
| [ActorCore AccuRIG](https://actorcore.reallusion.com/auto-rig/accurig) | 为人形网格绑定骨架，导出前可以预览弯曲变形。 | 工具与平台 | 美术资产 |
| [Cascadeur](https://cascadeur.com/) | 用关键帧制作角色动作，并借助物理辅助工具整理动捕数据。 | 工具与平台 | 美术资产 / 测试验证 |
| [Material Maker](https://www.materialmaker.org/) | 在节点图中制作可平铺的 PBR 材质，导出引擎所需的贴图。 | 工具与平台 | 美术资产 / 场景 |
| [MeshLab](https://www.meshlab.net/) | 清理扫描或生成的几何模型，减面后交付到游戏项目。 | 工具与平台 | 美术资产 / 发布 |
| [Adobe Substance 3D Painter](https://www.adobe.com/products/substance3d/apps/painter.html) | 为游戏道具或角色烘焙网格贴图，直接在模型表面绘制 PBR 纹理。 | 工具与平台 | 美术资产 |
| [JustRigIt](https://github.com/SuddleMercury/justrigit) · 2026 | 面向游戏资产制作的本地自动绑骨和动作重定向工具，支持 GLB 导出。 | 工具与平台 | 美术资产 / 场景 |
| [GameAssetTools](https://github.com/Z1rkTi3/GameAssetTools) · 2026 | 可复用 Blender 资产制作工具，集合程序化配方、CLI 操作及 Blender 界面。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Kimodo MCP & Motion Studio](https://github.com/jon-jc/kimodo-mcp) · 2026 | 独立本地动画工作台，将 Kimodo 和 FreeMoCap 流程连接 MCP 客户端及编辑器交接。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Mojulo](https://github.com/zombico/mojulo) · 2026 | 可通过 MCP 使用的本地配方式 3D 资产和世界制作系统，提供引擎导出路径。 | 工具与平台 | 美术资产 / 场景 / 代码开发 |
| [ToonLab](https://github.com/call-me-sensei-app/toonlab) · 2026 | 面向 Three.js 的动漫风渲染与内容集成工具库，包含可复用材质、环境及风格预设。 | 工具与平台 | 美术资产 / 场景 / 代码开发 |
| [Human Lab](https://github.com/ndr3svt/humanLab) · 2026 | 基于浏览器的参数化游戏角色原型，提供紧凑 JSON 配方、动作、体型和服装控制。 | 工具与平台 | 美术资产 / 场景 / 代码开发 |
| [Mixamo LLM Mocap](https://github.com/squall01337/mixamo-llm-mocap) · 2026 | 用于将固定相机视频估计的动作重定向到 Mixamo 兼容 Blender 骨架的可脚本化动捕流程。 | 工具与平台 | 美术资产 / 场景 |
| [AutoTPose](https://github.com/4onstudios/AutoTPose) · 2026 | Blender 人形骨架 T-pose 规范化工具，依据骨骼名称与层级启发式，并提供文档说明的无界面报告流程，服务于动画准备。 | 工具与平台 | 美术资产 / 场景 |
| [BlendCap](https://github.com/Arcomade/BlendCap) · 2026 | Blender 视频转动画表演捕捉扩展，提供公开 GPL 源码，另有付费支持版本。 | 工具与平台 | 美术资产 / 场景 |
| [Tripo Model Generation API](https://docs.tripo3d.ai/model-generation/text-to-model-v3-0-v3-1.html) | 按版本提供文生模型能力，分别控制几何和纹理随机种子。 | 工具与平台 | 美术资产 |
| [Adobe Mixamo](https://www.mixamo.com/) | 为人形角色自动绑定骨骼，并将动作库中的动画适配到模型，接入游戏资产制作流程。 | 工具与平台 | 美术资产 |
| [Blockbench](https://blockbench.net/) | 用桌面或网页编辑器制作低多边形 3D 道具和角色，绘制贴图并添加动画。 | 工具与平台 | 美术资产 |
| [Poly Haven](https://polyhaven.com/all) | 下载采用 CC0 的 3D 模型、PBR 纹理与 HDRI，用于游戏环境制作。 | 工具与平台 | 美术资产 / 场景 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Instant Meshes](https://github.com/wjakob/instant-meshes)**

导入扫描模型，先求解方向场。沿瓶口等关键轮廓用笔刷引导布线，再求解位置场并导出网格。按游戏中的观察距离对比新旧模型的轮廓。展开 UV 或烘焙细节前，放大检查瓶口内侧和细窄把手是否变形。

标签: `Retopology` · `Remeshing` · `Scanned meshes` · `Edge flow`. 资料审阅日期: 2026-12-12. 延伸阅读: [Instant Meshes 许可协议](https://github.com/wjakob/instant-meshes/blob/master/LICENSE.txt)

**[xatlas](https://github.com/jpcy/xatlas)**

把关卡网格交给 xatlas，调用 Generate 生成 UV 通道。导出时要使用返回的新网格。即使索引数不变，UV 接缝也可能让顶点数增加。换分辨率重烘时，可用 PackCharts 重新排列已有的 UV 岛。检查受光墙角有无接缝，并对比相邻墙面的纹素密度。

标签: `UV unwrapping` · `Atlas packing` · `Lightmaps` · `UV seams`. 资料审阅日期: 2026-12-12. 延伸阅读: [生成 UV 的代码示例](https://github.com/jpcy/xatlas/tree/master/source/examples) · [xatlas 许可协议](https://github.com/jpcy/xatlas/blob/master/LICENSE)

**[Blender Node Wrangler](https://github.com/blender/blender/tree/main/scripts/addons_core/node_wrangler)**

启用 Node Wrangler，选中 Principled BSDF 节点。执行 Add Principled Texture Setup，选取同一道具的基础色、粗糙度、金属度和法线贴图。确认法线贴图经过 Normal Map 节点。若亮面反而发暗，核对文件名标签，并检查光泽度贴图是否先反相再接入 Roughness。

标签: `PBR materials` · `Texture maps` · `Normal maps` · `Shader nodes`. 资料审阅日期: 2026-12-12. 延伸阅读: [查看贴图自动连接逻辑](https://github.com/blender/blender/blob/main/scripts/addons_core/node_wrangler/operators/add_principled_setup.py) · [贴图文件名识别规则](https://raw.githubusercontent.com/blender/blender/main/scripts/addons_core/node_wrangler/preferences.py)

**[gltfpack](https://github.com/zeux/meshoptimizer/blob/master/gltf/README.md)**

试做一档 LOD 时运行 gltfpack -i prop.glb -o lod.glb -si 0.5，目标是保留一半三角形。对比轮廓并核对实际面数，再用 -c 单独导出压缩版。加载器须支持 EXT_meshopt_compression 才能读取这份压缩文件。若游戏脚本要移动具名节点，可用 -kn 避免节点被合并。

标签: `Mesh compression` · `Mesh simplification` · `LOD` · `glTF` · `meshoptimizer`. 资料审阅日期: 2026-12-12. 延伸阅读: [下载 gltfpack 可执行文件](https://github.com/zeux/meshoptimizer/releases) · [meshoptimizer 许可协议](https://github.com/zeux/meshoptimizer/blob/master/LICENSE.md)

**[Unity LOD Group](https://docs.unity.com/en-us/engine/6000.0/manual/analysis/graphics-performance-profiling/simplifying-distant-meshes-with-level-of-detail-lod/class-lodgroup)**

把同一棵树的精细版和简化版渲染器分配给两档 LOD。在检视面板里拖动相机图标越过分界线，观察场景视图中的树冠。切换阈值取决于树的屏幕高度占画面高度的比例。若轮廓跳变明显，可调整阈值或试用 Cross Fade。后者会在过渡期同时绘制两档网格。

标签: `LOD` · `Mesh switching` · `Cross-fading` · `Unity`. 资料审阅日期: 2026-12-12. 延伸阅读: [网格 LOD 工作流程](https://docs.unity.com/en-us/engine/6000.0/manual/analysis/graphics-performance-profiling/simplifying-distant-meshes-with-level-of-detail-lod/level-of-detail) · [Unity 编辑器软件条款](https://unity.com/legal/editor-terms-of-service/software)

**[Khronos glTF Validator](https://github.khronos.org/glTF-Validator/)**

把 GLB 拖进浏览器即可在本地校验。根据报告中的问题代码和对象路径追查导出环节。批量检查时，把导出目录传给命令行工具并保留 JSON 报告。发现错误时，程序会返回非零退出码。修复后还要把文件载入目标引擎，检查材质和动画播放效果。

标签: `glTF validation` · `GLB` · `Asset validation` · `Build automation`. 资料审阅日期: 2026-12-12. 延伸阅读: [命令行校验](https://github.com/KhronosGroup/glTF-Validator) · [校验问题代码表](https://github.com/KhronosGroup/glTF-Validator/blob/main/ISSUES.md)

**[Khronos KTX-Software](https://github.com/KhronosGroup/KTX-Software)**

保持图片尺寸和多级渐远纹理层数一致，用 ktx create 分别以 BasisLZ（ETC1S）和 UASTC LDR 4×4 编码同一张图。比较文件大小，在目标设备上检查轮廓和高光是否受损。用于 glTF 时，对选定文件运行 ktx validate --gltf-basisu。替换原图前，确认目标加载器可以完成纹理转码。

标签: `Texture compression` · `KTX2` · `Basis Universal` · `UASTC` · `glTF`. 资料审阅日期: 2026-12-12. 延伸阅读: [KTX2 编码选项](https://github.khronos.org/KTX-Software/ktxtools/ktx_create.html) · [校验 glTF 使用的 KTX2 文件](https://github.khronos.org/KTX-Software/ktxtools/ktx_validate.html) · [KTX 组件许可协议](https://github.com/KhronosGroup/KTX-Software/blob/main/LICENSE.md)

**[Live Link Face](https://dev.epicgames.com/documentation/en-us/metahuman/using-a-live-link-face-source)**

在兼容的手机上启动 Live Link Face。在虚幻引擎中添加 Live Link Face 数据源，连接手机，把生成的 Subject 指定给角色。正式录制前，先眨眼并说一句短台词检查效果。若设备列表中找不到手机，检查手机与电脑是否在同一子网，并确认应用正在运行。

标签: `Facial motion capture` · `Live Link` · `MetaHuman` · `Unreal Engine`. 资料审阅日期: 2026-12-12. 延伸阅读: [支持的采集设备](https://dev.epicgames.com/documentation/metahuman/metahuman-animator-capture-device-requirements) · [iOS 版 Live Link Face](https://apps.apple.com/us/app/live-link-face/id1495370836) · [Android 版 Live Link Face](https://play.google.com/store/apps/details?id=com.epicgames.facelink)

**[Unreal Engine IK Retargeter](https://dev.epicgames.com/documentation/en-us/unreal-engine/ik-rig-animation-retargeting-in-unreal-engine)**

在源角色和目标角色的 IK Rig 中分别定义对应的腿部骨骼链。对齐重定向姿势后，在目标角色上预览行走循环。停在脚掌应当踩稳的时刻，再向前逐帧查看。若出现滑步或悬空，先检查骨骼链映射、IK 目标和根节点偏移，再导出动画。

标签: `Animation retargeting` · `Inverse kinematics` · `Foot contact` · `Unreal Engine`. 资料审阅日期: 2026-12-12. 延伸阅读: [双足角色动画重定向示例](https://dev.epicgames.com/documentation/en-us/unreal-engine/retargeting-bipeds-with-ik-rig-in-unreal-engine) · [Unreal Engine 最终用户许可协议](https://www.unrealengine.com/eula/unreal)

**[Blender Asset Forge](https://github.com/ahmetcakr/blender-asset-forge)**

MIT v0.4.0 通过 Python 配方构建 GLB，检测尺寸、三角面、顶点、材质与绑定相关数量。固定版本 CLI 传播 Blender 失败和预算失败，但空检查列表可通过，因此必须声明非空预算。渲染和通过预算不代表艺术保真、引擎兼容或变形正确。本目录未独立运行 Blender 或参考资产。

标签: `Blender` · `Procedural assets` · `GLB` · `Mesh budget` · `Asset QA`. 资料审阅日期: 2026-12-29. 延伸阅读: [Reviewed source release](https://github.com/ahmetcakr/blender-asset-forge/commit/e5f6969e5291ee00e314d4b70d37a98c12e194f0) · [MIT license](https://github.com/ahmetcakr/blender-asset-forge/blob/v0.4.0/LICENSE) · [Budget-check CLI source](https://github.com/ahmetcakr/blender-asset-forge/blob/v0.4.0/blender_asset_forge/cli.py)

**[Blender Asset MCP](https://github.com/yi00it/blender-asset-mcp)**

MIT v1.0.0 源码包含带可选令牌的回环桥接和临时测试对象创建、删除、无效操作检查及原有对象保留的冒烟脚本。作者 CI 六项为跨三种操作系统及 Python 3.10/3.13 的协议、路径和工具测试，不包含 Blender 实机冒烟。任意 Python 执行仅适用于可信本地环境，非沙箱；未独立运行。

标签: `Blender` · `MCP` · `Asset QA`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source revision](https://github.com/yi00it/blender-asset-mcp/tree/0fb15af9243c529c8d67e3f88fee67772af78a8d) · [MIT code license](https://github.com/yi00it/blender-asset-mcp/blob/0fb15af9243c529c8d67e3f88fee67772af78a8d/LICENSE) · [Author CI](https://github.com/yi00it/blender-asset-mcp/actions/runs/35868947420) · [Smoke test source](https://github.com/yi00it/blender-asset-mcp/blob/0fb15af9243c529c8d67e3f88fee67772af78a8d/scripts/smoke_test.py)

**[charpipe](https://github.com/bakboem/ai-3d-character-pipeline)**

MIT v0.1.0 原创代码与受限展示、示例资产分别授权。Tripo 与 Mixamo 账户、成本及使用条款另行适用。静态 GLB 检查针对选定 JSON 字段、骨骼名及数量，不代表全量解码、蒙皮或变形验证。按阶段和名称的幂等标识不是完整输入哈希，也不保证避免重复费用。仅参考作者 dry-run 和单元测试 CI，未执行付费流程或原生程序。

标签: `Character` · `Rigging` · `GLB` · `Pipeline`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source revision](https://github.com/bakboem/ai-3d-character-pipeline/tree/31d424bb0bc494753d91d849c9e3ebe79ef2d50b) · [MIT code license](https://github.com/bakboem/ai-3d-character-pipeline/blob/31d424bb0bc494753d91d849c9e3ebe79ef2d50b/LICENSE) · [Author dry-run and unit CI](https://github.com/bakboem/ai-3d-character-pipeline/actions/runs/51577440842)

**[NB3 Cloth Physics](https://github.com/bakboem/nb3-cloth-physics)**

MIT v1.0.0 原始代码与测试，以及另行保留全部权利的公开演示资产，后者不适用代码许可证。已检查九个作者测试源码，未确认 CI。网格和代理约束近似不等于通用物理精确服装模拟，也不是完整角色运行时验证。未下载资产或运行程序。

标签: `Three.js` · `Cloth` · `Simulation`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source revision](https://github.com/bakboem/nb3-cloth-physics/tree/1f180d58fd48798047f96094b0d8f1277be93fb8) · [MIT code license](https://github.com/bakboem/nb3-cloth-physics/blob/1f180d58fd48798047f96094b0d8f1277be93fb8/LICENSE)

**[Just Add Z](https://github.com/lurkar/just-add-z)**

作者插件 v0.5.0 描述支持 GLB/FBX/USDZ 导出的本地三维资产流程。网页演示不含 AI 引擎；macOS beta 仅工作区而非本地 AI 引擎，本地 AI 生成需要 Windows/NVIDIA，付费 Tripo 为可选且另有账户凭据与费用。精确作者 macOS CI 通过工作区冒烟及插件验证／测试，不是 Windows GPU 引擎测试。作者 README 中较小显存数据来自同一 RTX 4090 填充显存模拟，而非独立多卡；测试仅单图／动作样例且 FLUX 未测。MIT 插件软件不涵盖独立模型、权重、动作资产与服务。未使用插件、媒体、模型、服务或运行时。

标签: `Character assets` · `Rigging` · `Animation` · `Asset inspection`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/lurkar/just-add-z/tree/d1e12a9f9a0ccd0fd7f3201d65aec84a222a010e4562e8bc897ea4146bd98eec) · [MIT original software license](https://github.com/lurkar/just-add-z/blob/d1e12a9f9a0ccd0fd7f3201d65aec84a222a010e4562e8bc897ea4146bd98eec/LICENSE) · [Plugin version manifest](https://github.com/lurkar/just-add-z/blob/d1e12a9f9a0ccd0fd7f3201d65aec84a222a010e4562e8bc897ea4146bd98eec/.claude-plugin/plugin.json) · [Exact author Mac CI](https://github.com/lurkar/just-add-z/actions/runs/48483786663)

**[Godot AI Animation Toolkit](https://github.com/michaltomczykowski/godot-ai-animation-toolkit)**

作者 2.0.0 发行说明列出十个工具族和 103 项操作，涉及程序化人形动画、AnimationTree 接线、序列组合和编辑器检查。发行验收使用 Godot 4.7.2 与 Godot AI 4.4.2 的 Windows/Linux 环境；作者称干净安装检查和 Linux 渲染预览检查通过，但原版 Godot 在 Linux 的偶发场景保存崩溃尚未解决。游戏角色移动和碰撞独立于生成片段。两次精确作者 push CI 工作流摘要成功，不代表独立测试或更广泛平台确认。原始插件 MIT；Godot AI 依赖与第三方素材条款独立。作者明确私有骨骼和审阅录像未随发行发布。未运行编辑器、软件包、模型或动画，也未获取媒体。

标签: `Godot` · `Animation` · `Rigging` · `Motion inspection`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/tree/8f1724ded9fbaf01246ba9a15163636b1b59eec3) · [Pinned original software license](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/blob/8f1724ded9fbaf01246ba9a15163636b1b59eec3/LICENSE) · [Pinned author documentation](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/blob/8f1724ded9fbaf01246ba9a15163636b1b59eec3/README.md) · [Author release qualification and known limits](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/blob/8f1724ded9fbaf01246ba9a15163636b1b59eec3/docs/releases/2.0.0.md) · [Exact author CI workflow summary](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/actions/runs/46860420779) · [Exact author CI workflow summary](https://github.com/michaltomczykowski/godot-ai-animation-toolkit/actions/runs/46860404828)

**[ShapeWright](https://github.com/billtruong003/ShapeWright)**

作者软件包版本 1.0.0 描述具名部件与参数构造、八层验证和可复现导出。作者实验台账记录十次新智能体实验，均来自同一模型家族，其中一次使用较小模型，跨厂商测试受阻。一个成本目标未达到，留出任务成本提高 81%；一个模块化房屋套件验收仅部分通过。作者报告 Godot 引擎内交付，不等于独立 Unreal 或普遍品质保证。四个精确作者 push CI、发行及文档工作流摘要成功。原始软件 Apache-2.0，导入资产和依赖条款独立。未运行或获取建模、渲染、模型、软件包和游戏。

标签: `Procedural assets` · `Mesh validation` · `GLB export` · `Authoring recipes`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/billtruong003/ShapeWright/tree/e01b268a8987bb3abc95c9754292aa4667b8ff9e) · [Pinned original software license](https://github.com/billtruong003/ShapeWright/blob/e01b268a8987bb3abc95c9754292aa4667b8ff9e/LICENSE) · [Pinned author documentation](https://github.com/billtruong003/ShapeWright/blob/e01b268a8987bb3abc95c9754292aa4667b8ff9e/README.md) · [Package version and license declaration](https://github.com/billtruong003/ShapeWright/blob/e01b268a8987bb3abc95c9754292aa4667b8ff9e/pyproject.toml) · [Author experiment ledger including negative results](https://github.com/billtruong003/ShapeWright/blob/e01b268a8987bb3abc95c9754292aa4667b8ff9e/docs/experiments/README.md) · [Exact author ci workflow summary](https://github.com/billtruong003/ShapeWright/actions/runs/37404381933) · [Exact author release workflow summary](https://github.com/billtruong003/ShapeWright/actions/runs/37404381875) · [Exact author docs workflow summary](https://github.com/billtruong003/ShapeWright/actions/runs/37404381960) · [Exact author ci workflow summary](https://github.com/billtruong003/ShapeWright/actions/runs/37403496488)

**[GodotLevelBuilder](https://github.com/glebasos/GodotLevelBuilder)**

作者文档描述非 AI 的 Godot 4.7/C# 桌面关卡设计程序：程序化 ArrayMesh 基元、吸附、可编辑 Resource 源和原生 .tscn 烘焙。预览烘焙不同于向目标项目导出合并几何与碰撞，不代表已验证关卡可玩性或寻路保证。源码含 Kenney 原型纹理包，条款独立。原始软件 MIT；未找到精确作者 push CI，未确认发行包或独立运行时验证。未运行原生编辑器、项目或游戏，也未获取媒体。

标签: `Godot` · `Level blockout` · `Procedural geometry` · `Scene baking`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/glebasos/GodotLevelBuilder/tree/245f1f3f944a20dd37245cae6df0343c51555d3d) · [Pinned original software license](https://github.com/glebasos/GodotLevelBuilder/blob/245f1f3f944a20dd37245cae6df0343c51555d3d/LICENSE) · [Pinned author documentation](https://github.com/glebasos/GodotLevelBuilder/blob/245f1f3f944a20dd37245cae6df0343c51555d3d/README.md)

**[Godot–Blender Asset Pipeline](https://github.com/CaDs/godot-blender-asset-pipeline)**

作者在 macOS、Blender 5.1.2 与 Godot 4.7 上记录程序化资产测试预设：七项单元测试通过，导入场景可见 12 个网格实例、9,348 个可见三角形、三个材质、两个碰撞节点。干净副本复验通过；一张接近视图被拒后重新捕获。作者明确原始预设渲染只证明机制，不代表商业视觉品质或最终验收。未找到精确 push CI。原始软件 MIT，版权行未具名；使用作者仓库标识 CaDs，工具、资产及可选服务条款独立。未构建、获取媒体或运行引擎。

标签: `Blender` · `Godot` · `Asset export` · `Visual review`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/CaDs/godot-blender-asset-pipeline/tree/6d30b2ecb7db67abcd6e7a801c46ce7466b1a8f2) · [Pinned original software license](https://github.com/CaDs/godot-blender-asset-pipeline/blob/6d30b2ecb7db67abcd6e7a801c46ce7466b1a8f2/LICENSE) · [Pinned author documentation](https://github.com/CaDs/godot-blender-asset-pipeline/blob/6d30b2ecb7db67abcd6e7a801c46ce7466b1a8f2/README.md) · [Author fixture validation and limits](https://github.com/CaDs/godot-blender-asset-pipeline/blob/6d30b2ecb7db67abcd6e7a801c46ce7466b1a8f2/VALIDATION.md)

**[PICG · PCG-AI](https://github.com/DJ-Huang/PCG-AI)**

作者版本文件为 0.1.0。作者文档描述原生 C++ 图核心、可编辑 .pcg 源、网页创作、Unity 场景绑定和程序化资产导出；Unity Player 目前需要同机原生计算服务辅助进程。Unreal、Godot、Blender 与独立 Three.js 运行时适配器明确属于计划，不是已核实当前功能。可选 Meshy 与 Tripo 服务有独立访问条件和条款，本次未调用 API。未找到精确 push CI。原始软件 Apache-2.0，通用许可未具名版权人，仅据原仓库公开维护者标识署名。未运行原生进程、服务或获取资产、媒体。

标签: `Procedural assets` · `Scene graphs` · `Unity` · `Cross-host contracts`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/DJ-Huang/PCG-AI/tree/e13f9a9c0b93f0d5b8a067702474098552061a45) · [Pinned original software license](https://github.com/DJ-Huang/PCG-AI/blob/e13f9a9c0b93f0d5b8a067702474098552061a45/LICENSE) · [Pinned author documentation](https://github.com/DJ-Huang/PCG-AI/blob/e13f9a9c0b93f0d5b8a067702474098552061a45/README.md) · [Author version file](https://github.com/DJ-Huang/PCG-AI/blob/e13f9a9c0b93f0d5b8a067702474098552061a45/VERSION)

**[AnimStudio · Sheggyb](https://github.com/Sheggyb/AnimStudio)**

固定作者软件包版本 1.5.3 标记为 private。文档描述骨骼与动画层编辑、本地保存项目、GLB 导出及 JSON 片段事件元数据，另有可选 MCP 桥接；不宣称直接 FBX 导出。作者报告 81 项无头单元测试，但未找到精确 CI 证据，作者测试不代表独立引擎导入或 GLB 一致性。原始软件包声明 AGPL-3.0-or-later。动画包由使用者另行提供；固定源码的 animations 目录仅含说明，未捆绑动画包。Mixamo、Quaternius 及其他第三方权利独立。未运行或获取智能体、服务、编辑器、私有工程、资产或软件包。

标签: `Character animation` · `Rigging` · `GLB export` · `Layered animation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original author source](https://github.com/Sheggyb/AnimStudio/tree/7be8a3e0302487c51e97dc4f8e106cbea054d573) · [Pinned author documentation](https://github.com/Sheggyb/AnimStudio/blob/7be8a3e0302487c51e97dc4f8e106cbea054d573/README.md) · [Version and software-license declaration](https://github.com/Sheggyb/AnimStudio/blob/7be8a3e0302487c51e97dc4f8e106cbea054d573/package.json) · [Pinned original software license](https://github.com/Sheggyb/AnimStudio/blob/7be8a3e0302487c51e97dc4f8e106cbea054d573/LICENSE) · [Third-party animation-pack instructions](https://github.com/Sheggyb/AnimStudio/blob/7be8a3e0302487c51e97dc4f8e106cbea054d573/animations/README.md)

**[Procedural Level Toolkit](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit)**

作者文档称其为 V1，支持手工房间及逻辑图创作、自动空间组装和无解布局错误提示。文档提供 EditMode 回归测试；精确提交的工作流没有运行记录，作者明确区分自动回归与人工编辑器易用性。运行时图生成和多人功能延后。虽 README 保留过时通用许可说明，精确根 MIT 许可证存在。Unity 与可选第三方素材包条款独立；作者称示例无需付费素材。未运行示例或引擎，不是独立可玩性或商用资格验证。

标签: `Unity` · `Procedural assembly` · `Level design` · `Editor testing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit/tree/5e6e3ee3bbc1fbce459a277c6d8b95695dec2f79) · [Pinned original software license](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit/blob/5e6e3ee3bbc1fbce459a277c6d8b95695dec2f79/LICENSE) · [Pinned author documentation](https://github.com/Matcodeew-Projects/Procedural-Level-Toolkit/blob/5e6e3ee3bbc1fbce459a277c6d8b95695dec2f79/README.md)

**[OmniMesh](https://github.com/DanAzanza/OmniMesh)**

固定项目声明 0.9.2，作者称为预览版，未独立确认发行。根许可证为 GPL 第 3 版全文，README 明示 GPL-3.0-or-later。作者另称工具生成的导出产物适用 CC0-1.0，这并不改变用户输入或第三方网格、纹理的权利。精确作者 CI 52338601687 成功；工作流覆盖 Linux／Windows Python 3.12 检查和测试，以及 Linux 无界面 Blender 5.2.5、5.3.0 集成。双运行时覆盖率门槛仅为作者验收规则，不是独立复现或实际 Unity／Unreal 原生导入资格验证。仅虚拟游戏资产检查与打包。未运行 Blender、模型、资产、外部服务或引擎。

标签: `Blender` · `Mesh validation` · `LOD` · `Game asset export`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/DanAzanza/OmniMesh/tree/22801a6b9a093e5e69490478e4ba907655768275) · [Pinned original software license](https://github.com/DanAzanza/OmniMesh/blob/22801a6b9a093e5e69490478e4ba907655768275/LICENSE) · [Pinned author documentation](https://github.com/DanAzanza/OmniMesh/blob/22801a6b9a093e5e69490478e4ba907655768275/README.md) · [Pinned pyproject.toml](https://github.com/DanAzanza/OmniMesh/blob/22801a6b9a093e5e69490478e4ba907655768275/pyproject.toml) · [Pinned .github/workflows/ci.yml](https://github.com/DanAzanza/OmniMesh/blob/22801a6b9a093e5e69490478e4ba907655768275/.github/workflows/ci.yml) · [Exact author CI workflow summary](https://github.com/DanAzanza/OmniMesh/actions/runs/52338601687)

**[BlenderBridge · Unreal Engine](https://github.com/marko-builds/BlenderBridge)**

作者 README 标明 v0.1 与 UE5.7 或之后版本。作者报告 C++ 编辑器模块在 UE5.7.4 编译成功、Python 无头扫描对已验证道具映射进行冒烟检查，并非编辑器面板操作、实际资产导入或演示通过，这些明确仍待验证。材质自动连接标记为 v0.2 路线目标，不是已验证 v0.1 功能。未找到匹配 push CI 工作流。原始软件 MIT；Unreal 许可与导入内容权利独立。未执行编辑器、软件包、工程、素材、实际导入、代码或测试。

标签: `Blender` · `Unreal Engine` · `Asset ingest` · `Preflight validation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/marko-builds/BlenderBridge/tree/5e020ef8d979704b9aab13ce617ad33900ea66be) · [Pinned original software license](https://github.com/marko-builds/BlenderBridge/blob/5e020ef8d979704b9aab13ce617ad33900ea66be/LICENSE) · [Pinned author documentation](https://github.com/marko-builds/BlenderBridge/blob/5e020ef8d979704b9aab13ce617ad33900ea66be/README.md)

**[Atrium · Room Creator](https://github.com/thirteenthseat/Atrium)**

固定 Room Creator 插件清单 1.17.0，Godot 4.7.2。作者文档涉及房间编辑、验证后的静态场景导出、种子地牢规划和几何。精确作者 addon-smoke 工作流 52117217819 成功，固定工作流包含干净插件安装、导入解析、确定性生成、几何与通行、导出检查及虚拟图形编辑器事务。不代表 Windows 交互验收或所有游戏控制器与物理配置。旧 RoomCreator 和 DungeonGenerator 节点不具备所有新保证。重新导出可能覆盖手工编辑；多层选项受到限制。原始软件 MIT，引擎及第三方资产独立。未运行游戏、编辑器或场景生成。

标签: `Godot` · `Procedural rooms` · `Scene validation` · `Native scene export`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/thirteenthseat/Atrium/tree/315b74a5ea72e7851f386752cea16b4b418a5283) · [Pinned original software license](https://github.com/thirteenthseat/Atrium/blob/315b74a5ea72e7851f386752cea16b4b418a5283/LICENSE) · [Pinned author documentation](https://github.com/thirteenthseat/Atrium/blob/315b74a5ea72e7851f386752cea16b4b418a5283/README.md) · [Pinned plugin version and author](https://github.com/thirteenthseat/Atrium/blob/315b74a5ea72e7851f386752cea16b4b418a5283/addons/room_creator/plugin.cfg) · [Pinned author validation workflow](https://github.com/thirteenthseat/Atrium/blob/315b74a5ea72e7851f386752cea16b4b418a5283/.github/workflows/godot-ci.yml) · [Exact author Godot 4.7.2 addon smoke workflow summary](https://github.com/thirteenthseat/Atrium/actions/runs/52117217819)

**[Dungeon Crawler 3D](https://github.com/p-lorenzo/dungeon-crawler-3d)**

固定 Godot 插件版本 1.0.0。作者记录内存预制布局检查、连接器兼容性、种子装饰选择、抽象可解性检查和可选导航网格适配。文档八类无头测试涉及抽象拓扑、导航网格、装饰选择、连接器与房间结构。精确作者 Release 工作流 28081125663 成功；发行工作流不证明所有作者测试运行或通过，更不代表生成游戏普遍可玩。原始软件 MIT；Godot、示例及导入资产条款独立。未运行引擎、关卡生成、游戏或实际导航。

标签: `Godot` · `Procedural levels` · `Prefab rooms` · `Layout validation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/p-lorenzo/dungeon-crawler-3d/tree/cf67645b66942d4239730e79a721c995cfa5b1e8) · [Pinned original software license](https://github.com/p-lorenzo/dungeon-crawler-3d/blob/cf67645b66942d4239730e79a721c995cfa5b1e8/LICENSE) · [Pinned author documentation](https://github.com/p-lorenzo/dungeon-crawler-3d/blob/cf67645b66942d4239730e79a721c995cfa5b1e8/README.md) · [Pinned add-on manifest](https://github.com/p-lorenzo/dungeon-crawler-3d/blob/cf67645b66942d4239730e79a721c995cfa5b1e8/addons/dungeon_crawler_3d/plugin.cfg) · [Exact author Release workflow summary](https://github.com/p-lorenzo/dungeon-crawler-3d/actions/runs/28081125663)

**[Roommate · Procedural 3D Level Builder](https://github.com/hoork/roommate)**

Hoork 固定插件 0.3.2。作者描述 Godot 4 中可定制块类型、声明式样式资源、网格、碰撞、实例场景和导航输出。未找到匹配 push CI 工作流；作者关于生成后空闲的描述不代表零性能成本或生成关卡可玩。原始软件 MPL 2.0，对分发覆盖文件具有文件层级 copyleft 要求；Kamenka 的标志与图标单独署名。Godot 和额外资产权利独立。未运行性能、游戏、创作或导出。

标签: `Godot` · `Procedural rooms` · `Declarative styles` · `Scene authoring`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/hoork/roommate/tree/fd9381b5e833807c83e10af50fd95fb4ca0b6bb3) · [Pinned original software license](https://github.com/hoork/roommate/blob/fd9381b5e833807c83e10af50fd95fb4ca0b6bb3/LICENSE) · [Pinned author documentation](https://github.com/hoork/roommate/blob/fd9381b5e833807c83e10af50fd95fb4ca0b6bb3/README.md) · [Pinned plugin version and author](https://github.com/hoork/roommate/blob/fd9381b5e833807c83e10af50fd95fb4ca0b6bb3/addons/roommate/plugin.cfg)

**[Open Painter](https://github.com/caspianmoon/open_painter)**

原始文档声明支持 Blender 5.2 或之后版本及 GPL-3.0-or-later。四个精确作者 push CI 工作流摘要成功，涵盖 CPU 参考实现与 Blender 验收以及明确不代表 GPU 认证的原生 C 核心。作者测试文档区分模拟后端契约、真实 GPU 探测、1K 门槛与较重的 2K 选项；小型数值夹具不代表真实美术工程响应性能。作者称离线插件与材质免费；可选托管 MCP 需付费方案，可选 Codex 连接需账号。未独立测试托管服务、安装器、账号、外部连接、GPU 认证或游戏引擎导出一致性。原始软件许可与第三方素材、服务分离；未获取媒体、执行软件包或代码。

标签: `Blender` · `PBR materials` · `Texture painting` · `Material baking`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/caspianmoon/open_painter/tree/6a08e7942e70848431fb38f6704ca3a64028facd) · [Pinned original software license](https://github.com/caspianmoon/open_painter/blob/6a08e7942e70848431fb38f6704ca3a64028facd/LICENSE) · [Pinned author documentation](https://github.com/caspianmoon/open_painter/blob/6a08e7942e70848431fb38f6704ca3a64028facd/README.md) · [Pinned author validation and limitations](https://github.com/caspianmoon/open_painter/blob/6a08e7942e70848431fb38f6704ca3a64028facd/TESTING.md) · [Exact author CPU reference and Blender acceptance workflow summary](https://github.com/caspianmoon/open_painter/actions/runs/51808307254) · [Exact author Native C core (not GPU qualification) workflow summary](https://github.com/caspianmoon/open_painter/actions/runs/51808307234) · [Exact author Native C core (not GPU qualification) workflow summary](https://github.com/caspianmoon/open_painter/actions/runs/51806748235) · [Exact author CPU reference and Blender acceptance workflow summary](https://github.com/caspianmoon/open_painter/actions/runs/51806748196)

**[Reverse Animate Anything](https://github.com/GameFXAI/reverse-animate-anything)**

固定 JavaScript 软件包版本 1.0.0，Three.js 0.186.1。作者描述动画重定向、导出检查、片段与结构比较和新加载器 GLB 验证流程。软件包含测试与基准脚本；未找到匹配 push CI 工作流、独立通过率或引擎导入验证。作者明确仓库不随附角色资产、动画片段和纹理，源骨骼、片段与目标网格须有各自权利。原始 MIT 软件及第三方依赖独立。未获取或执行角色媒体、生成模型、动作数据、程序、游戏、资产导出或基准。

标签: `Animation retargeting` · `GLB validation` · `Skeletal clips` · `Asset QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/GameFXAI/reverse-animate-anything/tree/5aeda9f079b69ca29a35e393e7db809dea974b2b) · [Pinned original software license](https://github.com/GameFXAI/reverse-animate-anything/blob/5aeda9f079b69ca29a35e393e7db809dea974b2b/LICENSE) · [Pinned author documentation](https://github.com/GameFXAI/reverse-animate-anything/blob/5aeda9f079b69ca29a35e393e7db809dea974b2b/README.md) · [Pinned release metadata and test scripts](https://github.com/GameFXAI/reverse-animate-anything/blob/5aeda9f079b69ca29a35e393e7db809dea974b2b/package.json)

**[HammerForge](https://github.com/saworbit/hammerforge)**

固定插件声明 0.4.1-dev、Godot 4.7+，作者说明为个人开发的早期 alpha。原始源码 MIT。固定 CI 定义代码检查、格式化及多项单元／集成检查；精确提交的 push 工作流查询无运行记录，因此文档测试总量和编辑器行为仍属于作者声明，而非该版本成功证据。可选智能体桥在编辑器启动时禁用，作者说明显式启用、编辑撤销与重试边界。外部 gda 是独立依赖，不随项目捆绑。作者指出编辑器上下文缺陷较难在无界面环境复现。未运行编辑器、连接桥接、修改项目、取得游戏素材或媒体。

标签: `Godot` · `Level editor` · `Scene baking` · `Editor validation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/saworbit/hammerforge/tree/97a333c86473338de3f80700568811527f1fb9d9) · [Pinned software license](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/LICENSE) · [Pinned author documentation](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/README.md) · [Pinned addons/hammerforge/plugin.cfg](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/addons/hammerforge/plugin.cfg) · [Pinned .github/workflows/ci.yml](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/.github/workflows/ci.yml) · [Pinned hammerforge_mcp/README.md](https://github.com/saworbit/hammerforge/blob/97a333c86473338de3f80700568811527f1fb9d9/hammerforge_mcp/README.md)

**[Toyxyz Blender Retargeter](https://github.com/toyxyz/toyxyz-blender-retargeter)**

固定 Blender 清单声明 0.4.38、最低 Blender 5.0、维护者 Toyxyz 及 GPL-3.0-or-later；根许可证含 GPL 第 3 版全文，固定扩展实现已定位。作者描述可编辑骨骼对应关系与动画烘焙，并披露手部接触限制。精确 push 工作流无运行记录；未独立验证发布、动画质量、商用流程适配或游戏引擎导出。仅涉及虚拟游戏角色动画。第三方骨骼、动画素材及源动作权利独立；未取得骨骼、影像、人体数据、实时输入、软件包，也未运行 Blender。

标签: `Blender` · `Virtual rig animation` · `Retargeting` · `Animation baking`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/toyxyz/toyxyz-blender-retargeter/tree/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1) · [Pinned software license](https://github.com/toyxyz/toyxyz-blender-retargeter/blob/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1/LICENSE) · [Pinned author documentation](https://github.com/toyxyz/toyxyz-blender-retargeter/blob/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1/README.md) · [Pinned blender_manifest.toml](https://github.com/toyxyz/toyxyz-blender-retargeter/blob/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1/blender_manifest.toml) · [Pinned __init__.py](https://github.com/toyxyz/toyxyz-blender-retargeter/blob/2cac8aafc4ca019fbc05b57d1b0644b1e67398c1/__init__.py)

**[Geode](https://github.com/spcbeck/geode)**

固定 shard 0.14.0，Crystal 1.22+。作者 CI 51420332770 的格式／Ameba 检查及 Linux／macOS spec 和构建作业通过；缓存命中的 Ameba 编译及非本平台依赖安装步骤按条件跳过。作者 Release 51420332949 另行成功。作者对 260 个烹调资产的基准仅为其特定流程，不代表普遍游戏或独立性能。配套库与原生依赖许可独立。仅静态审阅虚构几何、图像材质导入及资产清单验证；不使用可选音频、任意 exec 适配器、项目写入或外部提供方。未取得素材、音频、可执行文件，也未执行项目、Godot 导入、服务或流水线。

标签: `Asset pipeline` · `Godot` · `glTF` · `Import validation` · `CI asset budgets`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/spcbeck/geode/tree/d42ddb8e874616c285a88452ec8fc912e2927459) · [Pinned software license](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/LICENSE) · [Pinned README.md](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/README.md) · [Pinned shard.yml](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/shard.yml) · [Pinned docs/ci-guide.md](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/docs/ci-guide.md) · [Pinned src/geode.cr](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/src/geode.cr) · [Pinned src/geode/cli_main.cr](https://github.com/spcbeck/geode/blob/d42ddb8e874616c285a88452ec8fc912e2927459/src/geode/cli_main.cr) · [Exact author CI workflow](https://github.com/spcbeck/geode/actions/runs/51420332770) · [Exact author Release workflow](https://github.com/spcbeck/geode/actions/runs/51420332949)

**[Keyframe.it Studio](https://github.com/kendall8388/Keyframe-it)**

固定私有包 0.1.0。精确作者 CI 50643639671 完成类型检查、Vitest、schema、构建及 Chromium Playwright；注册表发布 50643639733 另行成功。作者初次发行审计报告 216 编辑器／单测通过、24 项依赖夹具的测试跳过、14 MCP 连接器测试通过；反馈／分享为模拟，无付费生成，不是全面安全审计或跨平台构建确定性证明。根 MIT 仅所有者确认的原创代码及美术；Sprout Bot CC0、官方 Spine 厂商运行时、第三方组件及品牌权利独立。未使用提供方密钥、托管反馈／分享、用户项目、官方运行时资产、模型、媒体或浏览器／编辑器执行。

标签: `Skeletal animation` · `Game art` · `Sprite sheets` · `Asset export`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/kendall8388/Keyframe-it/tree/99a48c8165aa5bf705e6a66d001ff28a1ff852b6) · [Pinned software license](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/LICENSE) · [Pinned README.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/README.md) · [Pinned package.json](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/package.json) · [Pinned LICENSE-SCOPE.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/LICENSE-SCOPE.md) · [Pinned THIRD_PARTY_NOTICES.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/THIRD_PARTY_NOTICES.md) · [Pinned RELEASE-AUDIT.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/RELEASE-AUDIT.md) · [Pinned ASSETS_LICENSE.md](https://github.com/kendall8388/Keyframe-it/blob/99a48c8165aa5bf705e6a66d001ff28a1ff852b6/ASSETS_LICENSE.md) · [Exact author CI workflow](https://github.com/kendall8388/Keyframe-it/actions/runs/50643639671) · [Exact author Publish to MCP Registry workflow](https://github.com/kendall8388/Keyframe-it/actions/runs/50643639733)

**[Planet-Generator](https://github.com/Hoimar/Planet-Generator)**

精确开发提交来自 2023 年 7 月：project.godot 声明 Godot 4.1，但 README 仍注明曾在 Godot 3.x 测试。保留该矛盾；迁移后的运行与编辑器集成均未独立验证。作者路线图标记形状与噪声资源、地形区块 LOD 与基础大气已实现；编辑器集成、纹理、生物群系等仍不完整。精确 push CI 查询无运行。MIT 署名 Hoimar，改编的大气着色器由 Marc Gilleron（MIT）提供，CC0 图标署名单列。不是现实地理、行星科学、车辆或飞行、模拟及性能结论；未获取/执行 demo、素材、原生软件与媒体。

标签: `Godot` · `Procedural terrain` · `Terrain LOD`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Hoimar/Planet-Generator/tree/a6626b9d600eebcba909183395e34c319e49369e) · [Pinned software license](https://github.com/Hoimar/Planet-Generator/blob/a6626b9d600eebcba909183395e34c319e49369e/LICENSE) · [Pinned author readme](https://github.com/Hoimar/Planet-Generator/blob/a6626b9d600eebcba909183395e34c319e49369e/README.md) · [Pinned package/version or implementation documentation](https://github.com/Hoimar/Planet-Generator/blob/a6626b9d600eebcba909183395e34c319e49369e/project.godot)

**[Flipdot](https://github.com/Danikakes/flipdot)**

固定插件 1.0.0。作者描述手动推进动画播放节奏、插值模式以及停用时恢复原轨道设置，并记录内联 AnimationPlayer 库和导入库支持。插件清单还提及 AnimationTree，但 README 聚焦 AnimationPlayer，该支持未独立检验。精确 push CI 查询无运行。作者 MIT 仅源码，导入动画权利独立。未修改项目、获取动画资产、运行引擎或媒体。

标签: `Godot` · `Animation stylization` · `Playback timing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Danikakes/flipdot/tree/32f37c4ccd9f6dafa83a445a3417a5046dd16498) · [Pinned software license](https://github.com/Danikakes/flipdot/blob/32f37c4ccd9f6dafa83a445a3417a5046dd16498/LICENSE) · [Pinned author readme](https://github.com/Danikakes/flipdot/blob/32f37c4ccd9f6dafa83a445a3417a5046dd16498/README.md) · [Pinned package/version or implementation documentation](https://github.com/Danikakes/flipdot/blob/32f37c4ccd9f6dafa83a445a3417a5046dd16498/addons/flipdot/plugin.cfg)

**[Axiom Asset Pipeline](https://github.com/A2DR1/axiom-asset-pipeline)**

固定作者源描述 Blender 4.3+/Godot 4/Python 3.10+，作者报告在 Linux 的 Python 3.12、Blender 4.3.2 与 Godot 4.8 测试。只适用于可信、独立、未压缩静态三角网格；超预算拒绝而非自动减面，不含骨骼、动画、变形目标、外部资源或通用材质一致性。作者描述基础几何箱体 fixture 与实际导入边界检查，不是游戏实测。实验性 Meshy CLI 适配器仅以 fixture 测试命令契约，实际上传要账号且可能收费，未用。固定 pin push CI 返回零条，无独立复验。MIT 原创代码与文档；提供商输入/输出及第三方素材权利独立。

标签: `Blender` · `Godot` · `GLB asset QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/A2DR1/axiom-asset-pipeline/tree/22e130ea74c38a68760e82996c538d50c6f1c3e4) · [Pinned MIT software license](https://github.com/A2DR1/axiom-asset-pipeline/blob/22e130ea74c38a68760e82996c538d50c6f1c3e4/LICENSE) · [Pinned author documentation](https://github.com/A2DR1/axiom-asset-pipeline/blob/22e130ea74c38a68760e82996c538d50c6f1c3e4/README.md)

**[Mossridge Terrain](https://github.com/Skuarex5/Mossridge-Terrain)**

固定项目配置选择 Compatibility 渲染器；作者描述 Godot 4.8 虚构关卡设计 demo、地形细节/碰撞、装饰性水面与项目画笔库。地形固定 256×256 虚拟米、区块及采样间距，节点比例固定；水无深度物理模拟或游泳功能。场景画笔实例可能保留脚本和碰撞。作者报告 AI 协助代码与标识，未采用标识、场景或素材。固定 pin push CI 零条；未进行编辑器、渲染、场景交互或现实地形评估。MIT 源代码，导入的第三方模型美术和脚本受各自条款约束。作者 demo 是编辑器示例，不是普通实玩证明。

标签: `Godot` · `Terrain editing` · `Model scattering`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Skuarex5/Mossridge-Terrain/tree/c2d8d4d3405ad2aad6dc28dce1c363e12e3ab6c5) · [Pinned MIT software license](https://github.com/Skuarex5/Mossridge-Terrain/blob/c2d8d4d3405ad2aad6dc28dce1c363e12e3ab6c5/LICENSE) · [Pinned author documentation](https://github.com/Skuarex5/Mossridge-Terrain/blob/c2d8d4d3405ad2aad6dc28dce1c363e12e3ab6c5/README.md) · [Pinned project/package configuration](https://github.com/Skuarex5/Mossridge-Terrain/blob/c2d8d4d3405ad2aad6dc28dce1c363e12e3ab6c5/project.godot)

**[Unity Animation Relinker](https://github.com/spy-crab/Unity-animation-Relinker)**

作者 README 标示 0.1 版，仅报告 Windows 测试，Linux/macOS 未测。检查动画控制器中的无效路径，提供逐绑定重命名或查找替换，不必打开 prefab。属于编辑器资产维护，不是动作重定向质量、运行时动画一致性或完整项目 QA。固定 pin push CI 零条。作者独立注明 hfcRed Animation-Repathing 为早期研究参考，不推断共享代码或授予其权利。MIT 源代码版权所有 folvaen；Unity 与项目资产/骨骼独立。未加载、重命名或运行任何内容。

标签: `Unity` · `Animation binding` · `Rig maintenance`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/spy-crab/Unity-animation-Relinker/tree/b3272dbd6f3817dfdd7827a424e01554f7e7cc33) · [Pinned MIT software license](https://github.com/spy-crab/Unity-animation-Relinker/blob/b3272dbd6f3817dfdd7827a424e01554f7e7cc33/LICENSE) · [Pinned author documentation](https://github.com/spy-crab/Unity-animation-Relinker/blob/b3272dbd6f3817dfdd7827a424e01554f7e7cc33/README.md)

**[Godot Voxel Level Editor](https://github.com/pixelipy/Godot-Voxel-Level-Editor)**

固定 2022 年代工程 config_version=4 使用 Spatial 和 NativeScript/GDNative GitAPI singleton，未证 Godot 4 兼容。作者描述画笔、逐面方块网格和对象场景实例、区块生命周期、共享纹理图集，并说明保存慢及排序错误。Native GitAPI 和示例素材是未核的独立依赖/权利，未获取或执行；不建议加载原生 singleton。固定 push CI 零条；仅作者 demo，未独立评估，也不宣称现代生产可用。MIT 仓库源代码，不代表全部依赖/美术授权。

标签: `Godot 3` · `Voxel editing` · `Chunked level authoring`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/pixelipy/Godot-Voxel-Level-Editor/tree/9e26543d6cb39801f321a4696b22563a1884cdc6) · [Pinned MIT software license](https://github.com/pixelipy/Godot-Voxel-Level-Editor/blob/9e26543d6cb39801f321a4696b22563a1884cdc6/LICENSE) · [Pinned author documentation](https://github.com/pixelipy/Godot-Voxel-Level-Editor/blob/9e26543d6cb39801f321a4696b22563a1884cdc6/README.md) · [Pinned project/package configuration](https://github.com/pixelipy/Godot-Voxel-Level-Editor/blob/9e26543d6cb39801f321a4696b22563a1884cdc6/project.godot)

**[Godot Shader Studio](https://github.com/slice-soft/ss-godot-shader-studio)**

固定 plugin 0.11.1，作者声明 Godot 4.5+，图/类型/编译器/序列化与内置 VisualShader 不同；导出的普通 .gdshader 无需插件运行时（作者声明），README 列 27 类 295 节点。作者文档描述节点/域 shader 解析套件，但固定 push CI 48318067071 只有 release/docs/landing PR 和打包，部分 release 同步/checkout 跳过；未观察到该 pin 的 shader 解析或 GPU 渲染测试。MIT 源代码，作者说明 Slice Soft/Abeki Studio GameForge 项目，不使用品牌资产。未运行编辑器、编译、下载 release、媒体或第三方源/项目。

标签: `Godot` · `Shader nodes` · `Material authoring`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/slice-soft/ss-godot-shader-studio/tree/fe0f21cac6821013abcc54039b5de98a1555b6f8) · [Pinned MIT software license](https://github.com/slice-soft/ss-godot-shader-studio/blob/fe0f21cac6821013abcc54039b5de98a1555b6f8/LICENSE) · [Pinned author documentation](https://github.com/slice-soft/ss-godot-shader-studio/blob/fe0f21cac6821013abcc54039b5de98a1555b6f8/README.md) · [Pinned project/package configuration](https://github.com/slice-soft/ss-godot-shader-studio/blob/fe0f21cac6821013abcc54039b5de98a1555b6f8/addons/ss_godot_shader_studio/plugin.cfg) · [Exact author CI Release (not independently run)](https://github.com/slice-soft/ss-godot-shader-studio/actions/runs/48318067071)

**[Honami Animation System](https://github.com/loyal-studio/Honami-Animation-System)**

固定 package 0.3.0-beta.1、Unity 6000.0，明确依赖 Burst 1.8.18、Collections 2.5.1、Mathematics 1.3.2。Beta 支持虚拟角色/道具片段、节点图、过渡及遮罩混合。作者宣称计算循环无分配，但无独立性能验证；无运行时 Humanoid 重定向，混合列表扁平且不支持嵌套/Direct，aim-offset 为计划功能。未测试作者离线 Humanoid Baker。固定 push CI 零条。MIT 仓库代码，Unity/依赖与外来商业动画片段另有权利。不访问真人/机器人或实际动作、设备、项目、动画模型、音视频或运行环境。

标签: `Unity` · `Animation graph` · `Virtual rig workflow`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/loyal-studio/Honami-Animation-System/tree/02f3d34e4efee8960b5662349e1d325edd375c64) · [Pinned MIT software license](https://github.com/loyal-studio/Honami-Animation-System/blob/02f3d34e4efee8960b5662349e1d325edd375c64/LICENSE) · [Pinned author documentation](https://github.com/loyal-studio/Honami-Animation-System/blob/02f3d34e4efee8960b5662349e1d325edd375c64/README.md) · [Pinned project/package configuration](https://github.com/loyal-studio/Honami-Animation-System/blob/02f3d34e4efee8960b5662349e1d325edd375c64/package.json)

**[Hewn](https://github.com/haker2377/hewn)**

固定 plugin 0.9 早期版。作者说明导出时自定义对象转成标准 Godot 场景节点与网格，README 称无需运行时插件。原生 C++ GDExtension 构建用 godot-cpp。固定作者 push CI 52756148296 和 52756148023 的 Windows/macOS/Linux 构建成功，依赖缓存相关获取步骤跳过；第一项打包发布，第二项发布 job 跳过。它们是编译/打包关卡，未在这些任务中观察到作者文档手工编辑器输入或几何回归测试。作者警告早期版编辑可能失败，需保留备份。MIT 源代码；固定 THIRD_PARTY 独立署名 Godot Engine 贡献者的 MIT godot-cpp。未取得或运行导入网格、工具、二进制、媒体或编辑器。

标签: `Godot` · `Mesh modeling` · `Level authoring`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/haker2377/hewn/tree/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a) · [Pinned MIT software license](https://github.com/haker2377/hewn/blob/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a/LICENSE) · [Pinned author documentation](https://github.com/haker2377/hewn/blob/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a/README.md) · [Pinned THIRD_PARTY.md](https://github.com/haker2377/hewn/blob/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a/THIRD_PARTY.md) · [Pinned project/addons/hewn/plugin.cfg](https://github.com/haker2377/hewn/blob/936a5ead7bb05e3a9bfc8110e64073cc54d4df7a/project/addons/hewn/plugin.cfg) · [Exact author CI Build (not independently run)](https://github.com/haker2377/hewn/actions/runs/52756148296) · [Exact author CI Build (not independently run)](https://github.com/haker2377/hewn/actions/runs/52756148023)

**[CSG Mesh Editor](https://github.com/PiCode9560/godot-csg-mesh-editor)**

固定源描述将 CSG 编辑应用到新建或现有网格并保留编辑元数据，不同于完整多边形建模、程序地牢工具或单向 CSG 烘焙。未独立确证插件具体版本和完整 Godot 兼容矩阵，作者列出官方资产目录链接。固定 push CI 零条；未独立测试往返编辑、拓扑、渲染、碰撞或编辑器。MIT 原创软件，导入模型和引擎资产独立。未编辑实际网格或安装。

标签: `Godot` · `CSG` · `Non-destructive mesh editing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/PiCode9560/godot-csg-mesh-editor/tree/5afc1f8fb25f0922ebfb832608d7d9fbaa963db9) · [Pinned MIT software license](https://github.com/PiCode9560/godot-csg-mesh-editor/blob/5afc1f8fb25f0922ebfb832608d7d9fbaa963db9/LICENSE) · [Pinned author documentation](https://github.com/PiCode9560/godot-csg-mesh-editor/blob/5afc1f8fb25f0922ebfb832608d7d9fbaa963db9/README.md)

**[Godot Road Generator](https://github.com/TheDuckCow/godot-road-generator)**

固定 plugin 0.9.5；main 对应 Godot 4.4+。README 明示尚未功能完整，旧 0.9.0/Godot 4.3 与 0.6.0/Godot 3.5–3.6 分支独立。作者描述模块化材质、程序化交接区域、自定义网格及可编辑 glTF/GLB 导出，交接区域的 RoadLane/边缘曲线支持仍属后续计划。固定 main push CI 查询零次，无独立场景、编辑器、导出或性能验证。MIT 仅作者源码，宿主、依赖与演示素材权利独立。本例只涉及虚构游戏几何制作，不涉及现实交通工程、交通管理或驾驶指导。

标签: `Godot` · `Modular mesh` · `Level authoring`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/TheDuckCow/godot-road-generator/tree/7cbefde04e57a84499c5d8ba636c9cb4fd7d22c0) · [Pinned MIT code license](https://github.com/TheDuckCow/godot-road-generator/blob/7cbefde04e57a84499c5d8ba636c9cb4fd7d22c0/LICENSE) · [Pinned author documentation](https://github.com/TheDuckCow/godot-road-generator/blob/7cbefde04e57a84499c5d8ba636c9cb4fd7d22c0/README.md) · [Pinned addons/road-generator/plugin.cfg](https://github.com/TheDuckCow/godot-road-generator/blob/7cbefde04e57a84499c5d8ba636c9cb4fd7d22c0/addons/road-generator/plugin.cfg)

**[TsubuNova](https://github.com/HarukiExplorer/TsubuNova)**

固定 main 文档明确区分 v5.1.0 发布档与尚待发布的 PixiJS 3D 导出，并列作者库存 256 部件和 88 组合，不代表独立验证素材。作者目标包括 Unity、Unreal、Godot 包、PNG 序列及可选本地 MCP。固定作者 push Test 52750883848 在 Ubuntu、Windows Node 22/24 成功，所选 MCP、打包、浏览器、共享 C#/Godot 编译及原生/WASM 比较检查成功；并非全部步骤在每平台运行，依赖审查 job 跳过。Web 演示发布成功不等同完整原生引擎渲染或玩法一致性。MIT 源码，固定第三方声明区分 MCP SDK core 2.6.0 Apache-2.0、历史 MIT 贡献和文档 CC BY 4.0；作者音效署名与版权独立，未取得。只涉及虚构装饰粒子、材质与导出，未操作渲染、声音合成播放、视频、导出、素材、下载、服务或连接。

标签: `Game VFX` · `Shaders` · `Asset export`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/HarukiExplorer/TsubuNova/tree/734af236eab2a00272dfeb6c2b29a7c9bfcf2cb8) · [Pinned MIT code license](https://github.com/HarukiExplorer/TsubuNova/blob/734af236eab2a00272dfeb6c2b29a7c9bfcf2cb8/LICENSE) · [Pinned author documentation](https://github.com/HarukiExplorer/TsubuNova/blob/734af236eab2a00272dfeb6c2b29a7c9bfcf2cb8/README.md) · [Pinned mcp/THIRD-PARTY.txt](https://github.com/HarukiExplorer/TsubuNova/blob/734af236eab2a00272dfeb6c2b29a7c9bfcf2cb8/mcp/THIRD-PARTY.txt) · [Exact author CI run (not independently run)](https://github.com/HarukiExplorer/TsubuNova/actions/runs/52750883848)

**[Gaea 2.0](https://github.com/gaea-godot/gaea)**

固定 v2.0.0-beta6，文档目标 Godot 4.4；4.3 及以前用 1.X。图节点支持组合与扩展，用于 2D/3D 游戏。作者明确早期开发可能未针对大型复杂项目优化，旧媒体显示 1.X 而非本固定版。固定 push CI 查询零次，未取得或验证程序、地形、包、图像或数据。MIT 源码，Godot 和外部演示素材权利独立。

标签: `Godot` · `Procedural generation` · `Node graphs`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/gaea-godot/gaea/tree/79461f6491e796bc50939babceb14d34f019a588) · [Pinned MIT code license](https://github.com/gaea-godot/gaea/blob/79461f6491e796bc50939babceb14d34f019a588/LICENSE) · [Pinned author documentation](https://github.com/gaea-godot/gaea/blob/79461f6491e796bc50939babceb14d34f019a588/README.md) · [Pinned addons/gaea/plugin.cfg](https://github.com/gaea-godot/gaea/blob/79461f6491e796bc50939babceb14d34f019a588/addons/gaea/plugin.cfg)

**[NanoMesh (Unity prototype)](https://github.com/liyonghelpme/UnityNanoMesh)**

固定 Unity ProjectVersion 为 2022.3.60f1。作者描述用于虚构图形的网格分簇、层次 LOD/剔除、编辑器烘焙器及测试场景。可选原生 C++ 后端依赖独立引入的 meshoptimizer，缺失时回退 Unity 托管代码。作者明确受 UE5 Nanite 启发的实验原型，不是 Epic 官方实现或经验证等价。README 描述 AI 先研读参考与设计/规范再实现。固定 push CI 零次；测试样例与作者声明不是独立 GPU 结果。MIT 源码仅此仓库，上游 meshoptimizer、引擎及样例素材许可独立。未取得或执行包、媒体、素材、渲染器、原生编译或基准。

标签: `Unity` · `Mesh baking` · `Render pipeline`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/liyonghelpme/UnityNanoMesh/tree/c111f71099dd4a222153196d2ffb3e89ad0912e0) · [Pinned MIT code license](https://github.com/liyonghelpme/UnityNanoMesh/blob/c111f71099dd4a222153196d2ffb3e89ad0912e0/LICENSE) · [Pinned author documentation](https://github.com/liyonghelpme/UnityNanoMesh/blob/c111f71099dd4a222153196d2ffb3e89ad0912e0/README.md) · [Pinned ProjectSettings/ProjectVersion.txt](https://github.com/liyonghelpme/UnityNanoMesh/blob/c111f71099dd4a222153196d2ffb3e89ad0912e0/ProjectSettings/ProjectVersion.txt)

**[PuttyShape](https://github.com/this-is-bennyk/puttyshape)**

固定 plugin 0.0.1，要求 Godot 4.4+。作者描述静态网格生成、30+ 形状及 20+ 组合操作、可保存游戏场景网格，明确源变更可能不稳定。README 说明上游灵感与部分实现来自 Inigo Quilez SDF 教程（作者称部分 MIT）、Mikola Lysenko surface nets MIT 及 Mercury hg_sdf MIT。虽然 README 许可链接指向其他项目，本仓固定 LICENSE 确认 Ben Kurtin MIT。上游独立声明仍适用，不泛化第三方许可。固定 push CI 零次，无几何、编辑器、导出器、素材或二进制测试。仅虚构装饰游戏资产，不涉及真实制造或物理系统。

标签: `Godot` · `SDF modeling` · `Mesh authoring`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/this-is-bennyk/puttyshape/tree/d2fc9716112d46b5f590e97d641542bf4b6202e6) · [Pinned MIT code license](https://github.com/this-is-bennyk/puttyshape/blob/d2fc9716112d46b5f590e97d641542bf4b6202e6/LICENSE) · [Pinned author documentation](https://github.com/this-is-bennyk/puttyshape/blob/d2fc9716112d46b5f590e97d641542bf4b6202e6/README.md) · [Pinned addons/putty_shape/plugin.cfg](https://github.com/this-is-bennyk/puttyshape/blob/d2fc9716112d46b5f590e97d641542bf4b6202e6/addons/putty_shape/plugin.cfg)

**[Morgan (Bevy Level Editor)](https://github.com/greysquirr3l/morgan-bevy)**

固定 README 目标 Bevy 0.20，说明固定种子的 BSP/WFC 制作、本地单用户编辑及 JSON/RON/Rust/glTF/FBX 导出；不是内置引擎、通用建模器、Unity/Unreal/Godot 适配器或运行时。作者称已测试契约，但链接 docs/dev/bevy-compat.md 返回 404 不重试，未确认精确兼容矩阵。固定作者 CI 39932203481 Linux/macOS/Windows 七个后端、前端及 lint job 通过；后端用 stub dist 建 Tauri context，不是完整应用渲染/玩法测试；cargo check/test/build/clippy/deny 及前端 lint/typecheck/test/build 通过。CodeQL/Scorecard 仅成功摘要。作者体积/构建速度未独立测量。MIT 或 Apache-2.0 源码，引擎、UI 依赖、素材权利独立。未操作编辑器、模型、现实导航、项目、素材或运行。

标签: `Bevy` · `Procedural levels` · `Scene export`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/greysquirr3l/morgan-bevy/tree/ed358910bb2be89e94f1a958ccdc4cd97ed457b2) · [Pinned MIT license option](https://github.com/greysquirr3l/morgan-bevy/blob/ed358910bb2be89e94f1a958ccdc4cd97ed457b2/LICENSE-MIT) · [Pinned Apache-2.0 license option](https://github.com/greysquirr3l/morgan-bevy/blob/ed358910bb2be89e94f1a958ccdc4cd97ed457b2/LICENSE-APACHE) · [Pinned author documentation](https://github.com/greysquirr3l/morgan-bevy/blob/ed358910bb2be89e94f1a958ccdc4cd97ed457b2/README.md) · [Exact author CI run (not independently run)](https://github.com/greysquirr3l/morgan-bevy/actions/runs/39932203502) · [Exact author CI run (not independently run)](https://github.com/greysquirr3l/morgan-bevy/actions/runs/39932203481) · [Exact author CI run (not independently run)](https://github.com/greysquirr3l/morgan-bevy/actions/runs/39932203676)

**[asset-studio (local 3D pipeline)](https://github.com/zorrobyte/asset-studio)**

固定作者 2026 年 9 月 12 日基准报告 Windows 11 Pro、RTX 5090 32 GB 和 Docker WSL2 46 GiB RAM 下三个自有样本 job，阶段总计 11.1、15.6、11.2 分钟。作者称验证 Godot 4.7.2 导入，Unity 未验证。固定 push CI 零次。均为作者指标，不是独立 GPU/引擎结果或资产品质保证。根代码 0BSD；README 分别声明模型许可（部分 Apache-2.0，FLUX.2 Klein 9B 非商业，Pixal3D/TRELLIS.2 及受控 RMBG-2.0 单独条款）。不表示所有模型可商业使用。未取得或执行模型、样本产物、生成图像、账户/token、Docker、二进制、资产、数据集、网络或推理。

标签: `Game asset pipeline` · `Mesh optimization` · `Material baking`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/zorrobyte/asset-studio/tree/0af77402aa1217d4aec08201d8ca9c1f25410eed) · [Pinned 0BSD code license](https://github.com/zorrobyte/asset-studio/blob/0af77402aa1217d4aec08201d8ca9c1f25410eed/LICENSE) · [Pinned author documentation](https://github.com/zorrobyte/asset-studio/blob/0af77402aa1217d4aec08201d8ca9c1f25410eed/README.md) · [Pinned BENCHMARKS.md](https://github.com/zorrobyte/asset-studio/blob/0af77402aa1217d4aec08201d8ca9c1f25410eed/BENCHMARKS.md)

**[Mesh Origin Editor](https://github.com/uno1982/mesh-origin-pivot-editor)**

固定 plugin 1.0.0，Godot 4.x。作者说明 MeshInstance3D 包围盒或自定义原点烘焙、节点位置补偿、UndoRedo、ArrayMesh 及内建基本网格支持。属于编辑工具源码文档，未验证无损行为、任意导入蒙皮、导出一致性或场景回归。固定 push CI 零次。MIT 源码版权 Wild Ox Studios，manifest 作者账号 uno1982，不推断真实身份。宿主、网格及第三方素材各自独立。未取得或执行项目、素材、原生编辑器、网格操作、导出或媒体。

标签: `Godot` · `Mesh pivot` · `Asset maintenance`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/uno1982/mesh-origin-pivot-editor/tree/f14cf7554c4fc7008bfb94cb627aa025621d27b0) · [Pinned MIT code license](https://github.com/uno1982/mesh-origin-pivot-editor/blob/f14cf7554c4fc7008bfb94cb627aa025621d27b0/LICENSE) · [Pinned author documentation](https://github.com/uno1982/mesh-origin-pivot-editor/blob/f14cf7554c4fc7008bfb94cb627aa025621d27b0/README.md) · [Pinned addons/mesh-origin-editor/plugin.cfg](https://github.com/uno1982/mesh-origin-pivot-editor/blob/f14cf7554c4fc7008bfb94cb627aa025621d27b0/addons/mesh-origin-editor/plugin.cfg)

**[Ghost Mesh Plugin for Godot C#](https://github.com/GreatSambino/GhostMeshPluginCSharp)**

固定 README 作者称以 Godot 4.5 制作、4.0 似乎也可工作，未独立验证兼容性。作者说明编辑器自动更新父网格，运行时资源更改需明确刷新；GDScript 版仅提议。固定 push CI 零次，补充 plugin-config 路径 404 不重试，版本元数据未知。MIT 原始代码，宿主、示例与素材权利独立。未取得或执行视觉特效、现实追踪、渲染、原生编辑器、代码、模型或示例玩法。作者渲染辅助并非通用渲染基准。

标签: `Godot` · `Rendering layers` · `Visual effects`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/GreatSambino/GhostMeshPluginCSharp/tree/90e79fa7bbba782044cc7be5784d883978ee9718) · [Pinned MIT code license](https://github.com/GreatSambino/GhostMeshPluginCSharp/blob/90e79fa7bbba782044cc7be5784d883978ee9718/LICENSE) · [Pinned author documentation](https://github.com/GreatSambino/GhostMeshPluginCSharp/blob/90e79fa7bbba782044cc7be5784d883978ee9718/README.md)

**[Scene Builder & Productivity Commands](https://github.com/sci-comp/scene-builder)**

作者文档说明 Node3D 场景浏览、碰撞表面或平面摆放、世界坐标网格吸附、资产集合、变换控制、曲线摆放及编辑器效率命令。明确不支持大规模 MultiMesh 散布，所列专用工具独立；表面摆放需要编辑器时已有碰撞体。仅源码审查，固定 push CI 零次。MIT 仅适用插件，截图素材、Hano 署名图标、Godot 及外部工具权利独立。未执行项目编辑、几何操作、图库、媒体或原生编辑器。

标签: `Godot` · `Scene placement` · `Asset library`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/sci-comp/scene-builder/tree/6d1cff9ded165b40bbe925e4260dc5b76be28c92) · [Pinned code license](https://github.com/sci-comp/scene-builder/blob/6d1cff9ded165b40bbe925e4260dc5b76be28c92/LICENSE) · [Pinned author documentation](https://github.com/sci-comp/scene-builder/blob/6d1cff9ded165b40bbe925e4260dc5b76be28c92/README.md)

**[GDT Terrain Generator](https://github.com/wondrkid00/GDT-Terrain-Generator)**

作者文档说明 Godot 4.6+、噪声或导入高度图、分块预览、最终烘焙网格、材质层、距离 LOD 和可选静态碰撞及原生可复用预设。示例要求 Jolt Physics；最终生成与清理功能会写入或删除输出。作者披露这是 Codex 辅助爱好项目。仅源码审查，固定 push CI 零次，不声称渲染、帧率、实际游戏碰撞或测试完成。MIT 仅源码，示例纹理、高度图及 Godot/Jolt 权利独立。未取得图像、地理数据、资产或执行文件变更与运行。

标签: `Godot` · `Procedural terrain` · `Level authoring`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/wondrkid00/GDT-Terrain-Generator/tree/bd531b00cd7e6f047bc0e8ffe2fbdc0ac59904f1) · [Pinned code license](https://github.com/wondrkid00/GDT-Terrain-Generator/blob/bd531b00cd7e6f047bc0e8ffe2fbdc0ac59904f1/LICENSE) · [Pinned author documentation](https://github.com/wondrkid00/GDT-Terrain-Generator/blob/bd531b00cd7e6f047bc0e8ffe2fbdc0ac59904f1/README.md)

**[Building Generator for Godot](https://github.com/Oli4k/building-generator)**

作者 README 的 0.2.0 变更记录说明资源驱动的虚构建筑样式、网格配方、分离 LOD 规则和烘焙场景目录（作者记录 26 种变体）。目录仅渲染网格，另行生成的场景有独立碰撞体。仅虚构场景资产，不是现实建筑或安全指导。固定 push CI 零次；作者列出的三角面数量及单材质目录策略不等于独立测量帧性能或完整游戏可用性。MIT 插件源码；Terrain3D、原始纹理及外部轮廓或地图权利独立；未取得地图、资产、导出场景或运行原生引擎。

标签: `Godot` · `Procedural props` · `Mesh LOD`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Oli4k/building-generator/tree/c6e662360dbd8d51fb1e62e0d9ce03190ee5fa79) · [Pinned code license](https://github.com/Oli4k/building-generator/blob/c6e662360dbd8d51fb1e62e0d9ce03190ee5fa79/LICENSE) · [Pinned author documentation](https://github.com/Oli4k/building-generator/blob/c6e662360dbd8d51fb1e62e0d9ce03190ee5fa79/README.md)

**[Blender Asset Validator](https://github.com/HugoMontanes/Blender_Asset_Validator)**

固定 manifest 1.1.0。作者说明名称、变换、拓扑、UV、蒙皮、材质、LOD 偏差、碰撞角色及 Unreal/Unity/Godot 导出约定检查；阻止错误导出、显式接受警告和批量报告。作者记录合成无头测试；可选真实场景未提交，缺少外部 Instant Meshes 可跳过，其 benchmark 脚本非默认测试。固定 push CI 零次，不声称独立测试、导出、图形编辑器或引擎导入成功。GPL-3.0-or-later 插件；manifest 声明 CoACD 1.0.14 MIT wheel 未提交；可选 Instant Meshes BSD-3-Clause 独立；宿主、依赖与用户资产权利独立。未下载 wheel、场景、媒体或资产，未运行原生程序或执行修复、导入、导出及文件修改。

标签: `Blender` · `Asset QA` · `Export validation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/HugoMontanes/Blender_Asset_Validator/tree/8dad7d3c407a80d211206c647ea6c188ced57a67) · [Pinned code license](https://github.com/HugoMontanes/Blender_Asset_Validator/blob/8dad7d3c407a80d211206c647ea6c188ced57a67/LICENSE) · [Pinned author documentation](https://github.com/HugoMontanes/Blender_Asset_Validator/blob/8dad7d3c407a80d211206c647ea6c188ced57a67/README.md) · [Pinned THIRD_PARTY_NOTICES.md](https://github.com/HugoMontanes/Blender_Asset_Validator/blob/8dad7d3c407a80d211206c647ea6c188ced57a67/blender_asset_validator/THIRD_PARTY_NOTICES.md) · [Pinned blender_manifest.toml](https://github.com/HugoMontanes/Blender_Asset_Validator/blob/8dad7d3c407a80d211206c647ea6c188ced57a67/blender_asset_validator/blender_manifest.toml)

**[MixaBridge](https://github.com/uzairdeveloper223/mixabridge)**

作者记录将本地已有 Mixamo 格式骨骼映射到 Godot Humanoid SkeletonProfile、构建 AnimationLibrary、可选根骨导入后处理及批量重新导入。工具修改导入设置，可能与现有自定义脚本冲突，重新导入会暂时阻塞编辑器。非 Adobe/Mixamo 官方，相关角色、动画文件与服务权利独立。MIT 仅插件，固定 push CI 零次，未独立测试导出、重定向质量或引擎兼容。未取得资产、账号、数据、媒体或运行原生编辑器、脚本和项目变更。

标签: `Godot` · `Animation import` · `Retargeting`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/uzairdeveloper223/mixabridge/tree/789041e49a9ff1de707b9ebffa7966e370bb90fd) · [Pinned code license](https://github.com/uzairdeveloper223/mixabridge/blob/789041e49a9ff1de707b9ebffa7966e370bb90fd/LICENSE) · [Pinned author documentation](https://github.com/uzairdeveloper223/mixabridge/blob/789041e49a9ff1de707b9ebffa7966e370bb90fd/README.md)

**[FBX Action Exporter for Blender](https://github.com/sivert-io/fbx-action-exporter)**

作者文档说明按 Action/NLA 选择、独立命名 FBX 输出、进度/取消以及通过 Blender 内置导出器的变换、几何和骨架设置。作者称适用于 Unreal/Unity/Roblox，但未独立证实引擎重新导入或跨引擎一致性。固定 push CI 零次。MIT 仅插件代码；宿主导出器、骨架、动画、资产及目标引擎权利独立。未获取或执行 Blender、骨架、文件写入、导入导出、原生程序、媒体或示例。

标签: `Blender` · `Animation export` · `FBX`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/sivert-io/fbx-action-exporter/tree/df2f875eb9a9e6515642a2f93dfe09991d22b2e0) · [Pinned code license](https://github.com/sivert-io/fbx-action-exporter/blob/df2f875eb9a9e6515642a2f93dfe09991d22b2e0/LICENSE) · [Pinned author documentation](https://github.com/sivert-io/fbx-action-exporter/blob/df2f875eb9a9e6515642a2f93dfe09991d22b2e0/README.md)

**[Decal Painter](https://github.com/pascal-casier/decal_painter)**

作者标明 v1.1 在 Godot 4.8 stable 测试过。描述表面对齐预览、撤销重做、尺寸与方向变化及场景节点分组。文档明确 Mobile 渲染每网格至多 8 个贴花；大场景预览可能变慢，投影也可能影响其他虚拟几何。固定 push CI 查询无运行记录。未独立使用场景、图像资产、引擎或渲染。MIT 代码；输入美术权利独立。

标签: `Godot` · `3D scene authoring` · `Decals`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/pascal-casier/decal_painter/tree/4c1db73d6a9c20751bad65ac795de7c6b4b710a3) · [Pinned code license](https://github.com/pascal-casier/decal_painter/blob/4c1db73d6a9c20751bad65ac795de7c6b4b710a3/LICENSE) · [Pinned author documentation](https://github.com/pascal-casier/decal_painter/blob/4c1db73d6a9c20751bad65ac795de7c6b4b710a3/README.md)

**[io_ggltf](https://github.com/amadeusz-zackiewicz/io_ggltf)**

固定作者 README 要求 Blender 3.0+，描述选择性层级导出、非破坏性合并网格、骨架过滤及手工/NLA 动画烘焙。支持 scene/node/mesh/skin/animation；保留材质槽但明确不支持完整材质、贴图、图像、相机或灯光。合并网格属性名称需匹配；曲线/NURBS 不直接导出。固定 push CI 无运行；未独立验证引擎兼容、动画质量或成品等价性。MIT 源码，第三方素材另受其权利约束。未取得模型、图或包，也未运行脚本。

标签: `Blender` · `glTF export` · `Animation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/amadeusz-zackiewicz/io_ggltf/tree/44469513ffbc3c80c46de72e4cf36a126cb0193c) · [Pinned code license](https://github.com/amadeusz-zackiewicz/io_ggltf/blob/44469513ffbc3c80c46de72e4cf36a126cb0193c/LICENSE.md) · [Pinned author documentation](https://github.com/amadeusz-zackiewicz/io_ggltf/blob/44469513ffbc3c80c46de72e4cf36a126cb0193c/README.md)

**[Game Asset Toolkit](https://github.com/kams44/game-asset-toolkit)**

作者描述基础道具生成、求值后面数/UV/非流形边/比例 JSON 审查、FBX/OBJ 导出与覆盖保护。要求 Blender 4.2+，作者称测试 4.3.2 并记录无界面冒烟测试，但固定 push CI 查询无运行。相交简单几何并不保证封闭，无自定义 UV、碰撞网格、图集或引擎专用骨架。作者声明代码及生成示例 MIT；未取得示例、包、场景或运行导出脚本。不声称成品级资产质量。

标签: `Blender` · `Prototype assets` · `Asset QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/kams44/game-asset-toolkit/tree/ec15e1eec52fb1b18e0f45a51de1f683f83c808d) · [Pinned code license](https://github.com/kams44/game-asset-toolkit/blob/ec15e1eec52fb1b18e0f45a51de1f683f83c808d/LICENSE) · [Pinned author documentation](https://github.com/kams44/game-asset-toolkit/blob/ec15e1eec52fb1b18e0f45a51de1f683f83c808d/README.md)

**[Godot Terrain Toolkit](https://github.com/willcliffy/godot-terrain-toolkit)**

固定作者文档目标 Godot 4.7.2，描述体素、六边形、高度图、clipmap 与模块化 WFC 地形；编辑预览、流送、碰撞及无界面/GPU 测试按模块不同。来源台账描述作者早期项目，并明确禁止复制若干第三方 shader、插件及受限 Blender 脚本。根 MIT 代码不代表依赖、原始艺术或示例媒体都有授权。仅作者测试脚本/基准说明，固定 push CI 无运行。未取得或独立运行引擎、项目、资产、数据或测试。

标签: `Godot` · `Procedural terrain` · `WFC`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/willcliffy/godot-terrain-toolkit/tree/7e74b08758c3d44ec5390379f89c74be63002a97) · [Pinned code license](https://github.com/willcliffy/godot-terrain-toolkit/blob/7e74b08758c3d44ec5390379f89c74be63002a97/LICENSE) · [Pinned author documentation](https://github.com/willcliffy/godot-terrain-toolkit/blob/7e74b08758c3d44ec5390379f89c74be63002a97/README.md) · [Pinned author provenance/manifest](https://github.com/willcliffy/godot-terrain-toolkit/blob/7e74b08758c3d44ec5390379f89c74be63002a97/docs/DISCOVERY.md)

**[Vista Landscapes](https://github.com/Tea505/vista-landscapes)**

作者目标 Godot 4.7 Forward+，描述游戏区域标注、地形植被、光照与环境画质预设。作者文档列 Windows/Linux/macOS 原生 C++ 库及 GDScript 回退；未独立查看或验证性能截图。固定第三方说明另列经修改的 CC0 Poly Haven/ambientCG 照片与扫描、作者建模道具、godot-cpp MIT 与 GCC/MinGW 运行库条款。MIT 源码不等于所有外部权利。固定 push CI 无运行；未获取资产或原生包，也未运行引擎/GPU 或测试性能。

标签: `Godot` · `Virtual landscape` · `Environment authoring`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Tea505/vista-landscapes/tree/d19d75eaf4dfc32b90243dbf6856092f4a3350b8) · [Pinned code license](https://github.com/Tea505/vista-landscapes/blob/d19d75eaf4dfc32b90243dbf6856092f4a3350b8/LICENSE) · [Pinned author documentation](https://github.com/Tea505/vista-landscapes/blob/d19d75eaf4dfc32b90243dbf6856092f4a3350b8/README.md) · [Pinned author provenance/manifest](https://github.com/Tea505/vista-landscapes/blob/d19d75eaf4dfc32b90243dbf6856092f4a3350b8/addons/vista/THIRD_PARTY.md)

**[SabreCSG](https://github.com/sabresaurus/SabreCSG)**

原作者文档记录早期 Asset Store 分发与 2016 年 10 月 14 日 MIT 开源发布。描述局部布尔重建、brush/顶点/边编辑、材质/UV、顶点颜色和 OBJ 导出；程序 API 标记实验性。固定 push CI 无运行，当前 Unity 版本兼容性未确认。仅源码文档；未取得或运行 Unity 项目、编辑器、旧商店包、素材或教程视频。MIT 原代码，宿主和第三方内容权利独立。

标签: `Unity` · `CSG` · `Level blockout`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/sabresaurus/SabreCSG/tree/a5644b79e8f1e5985bfcb60aa26ba4ca89d06411) · [Pinned code license](https://github.com/sabresaurus/SabreCSG/blob/a5644b79e8f1e5985bfcb60aa26ba4ca89d06411/LICENSE) · [Pinned author documentation](https://github.com/sabresaurus/SabreCSG/blob/a5644b79e8f1e5985bfcb60aa26ba4ca89d06411/README.md)

**[LOD Optimizer](https://github.com/roundyyy/LOD-Optimizer)**

作者描述复制网格、UV 重映射入图集、生成材质及可选法线贴图打包的远景 LOD 工作流；需手工应用 prefab，越界 UV 警告；文档默认 Unity Standard Shader，现代渲染管线等价性未确认。减少 draw call 为作者设计目标，没有独立定量性能验证。固定 push CI 无运行。MIT 源码，贴图/美术及引擎权利独立，未改 Unity 项目、未取资产或运行导出器。

标签: `Unity` · `LOD` · `Texture atlas`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/roundyyy/LOD-Optimizer/tree/df9dbbd70cfb86a62efeedd22eb4fb2d2167268f) · [Pinned code license](https://github.com/roundyyy/LOD-Optimizer/blob/df9dbbd70cfb86a62efeedd22eb4fb2d2167268f/LICENSE) · [Pinned author documentation](https://github.com/roundyyy/LOD-Optimizer/blob/df9dbbd70cfb86a62efeedd22eb4fb2d2167268f/README.md)

**[Hotspot Base Map Generator](https://github.com/odunov/hotspot-generator)**

固定扩展 manifest 为 0.2.0，Blender 最低 5.0，GPL-3.0-or-later 源码。作者描述画布分割、GPU 预览/慢速 CPU 回退及 ID、mask、edge、height、normal、AO、curvature 输出。明确不生成完整成品贴图，也不负责把网格 UV 映射到图集。固定 push CI 无运行；未独立验证预览、输出、商业插件集成或引擎结果。软件许可与外部贴图输入、输出权利独立；未取得图像、原生包或视频，未执行代码。

标签: `Blender` · `Texture atlas` · `Material workflow`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/odunov/hotspot-generator/tree/b012e819fefc78c23573aecd4760417eef280400) · [Pinned code license](https://github.com/odunov/hotspot-generator/blob/b012e819fefc78c23573aecd4760417eef280400/LICENSE) · [Pinned author documentation](https://github.com/odunov/hotspot-generator/blob/b012e819fefc78c23573aecd4760417eef280400/README.md) · [Pinned author provenance/manifest](https://github.com/odunov/hotspot-generator/blob/b012e819fefc78c23573aecd4760417eef280400/blender_manifest.toml)

**[hedera](https://github.com/radiatoryang/hedera)**

作者报告测试 Unity 5.6.7f1、2019.1.8、2021.2.0f1；不提供 HDRP/URP shader。支持生长式网格制作、变化、UV2、OBJ 导出，OBJ 不保留顶点色与 UV2。GPLv2 代码基于 Thomas Luft C++ 及 Weng Xiao Yi Unity 移植，保留其他作者署名。作者对输出使用另有说明；未独立核实藤蔓贴图/输出全部权利，也未验证现代管线。固定 push CI 无运行；未取得示例素材、shader、引擎、导出项或媒体，未运行。

标签: `Unity` · `Procedural foliage` · `Environment authoring`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/radiatoryang/hedera/tree/cf723ccb3daf70752ada13d5c3038ec9b8dad1b8) · [Pinned code license](https://github.com/radiatoryang/hedera/blob/cf723ccb3daf70752ada13d5c3038ec9b8dad1b8/LICENSE.md) · [Pinned author documentation](https://github.com/radiatoryang/hedera/blob/cf723ccb3daf70752ada13d5c3038ec9b8dad1b8/README.md)

**[VFX Mesh Lab](https://github.com/PudinKiller/VFXMeshLab)**

固定 v1.0.0 作者 README 描述 14 种形状、7 个模板、曲线控制、有序修改器、实时网格/UV 审查与标准 Unity Mesh 输出，作者称不依赖运行时包。作者列 EditMode 测试，但固定 push CI 无运行记录；未验证硬件性能、渲染或其他管线兼容。MIT 源码，示例和宿主权利独立。未取得或运行场景、包、素材、媒体、编辑器或原生代码。

标签: `Unity` · `VFX geometry` · `URP`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/PudinKiller/VFXMeshLab/tree/10a0c1a148a7c0149544442cbd2fab7c93004185) · [Pinned code license](https://github.com/PudinKiller/VFXMeshLab/blob/10a0c1a148a7c0149544442cbd2fab7c93004185/LICENSE.md) · [Pinned author documentation](https://github.com/PudinKiller/VFXMeshLab/blob/10a0c1a148a7c0149544442cbd2fab7c93004185/README.md)

**[Animation Event Viewer](https://github.com/LuviKunG/AnimationEventViewer)**

固定原作者 README 描述选中动画资产并查看事件数据；安装示例使用包标签 1.0.0 及 Unity 2019.3+ 包管理器。并非动画重定向或播放验证器。当前 Unity 版本兼容、运行时事件触发未验证，固定 push CI 无运行。MIT 原源码，动画资产与引擎权利独立。未取得或运行项目/动画资产、包、代码、事件或媒体。

标签: `Unity` · `Animation event inspection` · `QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/LuviKunG/AnimationEventViewer/tree/ec05669bb141d9787a254a977cc49edc2d5d666b) · [Pinned code license](https://github.com/LuviKunG/AnimationEventViewer/blob/ec05669bb141d9787a254a977cc49edc2d5d666b/LICENSE.md) · [Pinned author documentation](https://github.com/LuviKunG/AnimationEventViewer/blob/ec05669bb141d9787a254a977cc49edc2d5d666b/README.md)

**[EasyMesh Batch Exporter](https://github.com/speculative-artefact/easymesh_batch_exporter)**

固定扩展 manifest v1.8.0 要求 Blender 4.2。作者描述网格/曲线/ metaball 导出、修改器可见性模式、LOD 分组、命名与导出前文件冲突校验。200 万以上多边形支持与速度仅作者声明，无独立硬件或场景实证。manifest 明确文件输出权限；未写项目、导出或覆盖文件。固定 push CI 无运行。GPL-3.0-or-later 源码，外部贴图/资产权利独立。未获取包、模型或媒体，也未运行。

标签: `Blender` · `Batch export` · `LOD QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/speculative-artefact/easymesh_batch_exporter/tree/3e209e504616f84c2cedaeb50b7eadce49b19ad2) · [Pinned code license](https://github.com/speculative-artefact/easymesh_batch_exporter/blob/3e209e504616f84c2cedaeb50b7eadce49b19ad2/LICENSE) · [Pinned author documentation](https://github.com/speculative-artefact/easymesh_batch_exporter/blob/3e209e504616f84c2cedaeb50b7eadce49b19ad2/README.md) · [Pinned creator manifest](https://github.com/speculative-artefact/easymesh_batch_exporter/blob/3e209e504616f84c2cedaeb50b7eadce49b19ad2/blender_manifest.toml)

**[VFX Texture Lab](https://github.com/PudinKiller/VFXTextureLab)**

作者描述对比度、色带、阈值和遮罩批处理、通道打包及 linear/sRGB 输出、PNG/EXR 导出。明确早期发布，非完整材质系统替代；覆盖模式具破坏性，备份尚属计划。不同于 companion VFX Mesh Lab 的网格几何流程。固定 push CI 无运行；未独立验证 GPU 性能、视觉质量、输出等价性或 Unity 集成。MIT 源码；输入贴图及输出权利独立。未写项目、取得素材/媒体或运行编辑器、代码。

标签: `Unity` · `VFX texture` · `Channel packing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/PudinKiller/VFXTextureLab/tree/03adc49e5c4c89e4cc16663670245b0ac03d733e) · [Pinned code license](https://github.com/PudinKiller/VFXTextureLab/blob/03adc49e5c4c89e4cc16663670245b0ac03d733e/LICENSE.md) · [Pinned author documentation](https://github.com/PudinKiller/VFXTextureLab/blob/03adc49e5c4c89e4cc16663670245b0ac03d733e/README.md)

**[Nexus Vertex Painter](https://github.com/undomick/godot-nexus-vertex-painter)**

作者目标 Godot 4.6+，描述笔刷/程序遮罩、预览、颜色迁移、烘焙与撤销重做；GDExtension 原生层及 GDScript 回退。固定作者构建 32023919585 与发布 32024120460 中 Linux/Windows/macOS 及 godot-cpp jobs 成功，细化步骤不可见。另两个固定 stale.yml workflow 32024118204、32023918250 失败，如实保留，不推断原因或测试。是构建/发布证据非实际编辑/GPU 验证。MIT 代码；Godot 引擎、godot-cpp MIT 独立。未取得项目、原生包、资产或媒体，未执行编辑器。

标签: `Godot` · `Vertex colors` · `Procedural painting`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/undomick/godot-nexus-vertex-painter/tree/705db59d426e62d1b2e7e27f65c5adcecf68c2a3) · [Pinned code license](https://github.com/undomick/godot-nexus-vertex-painter/blob/705db59d426e62d1b2e7e27f65c5adcecf68c2a3/LICENSE) · [Pinned author documentation](https://github.com/undomick/godot-nexus-vertex-painter/blob/705db59d426e62d1b2e7e27f65c5adcecf68c2a3/README.md) · [Exact author workflow result (not independently run)](https://github.com/undomick/godot-nexus-vertex-painter/actions/runs/32024120460) · [Exact author workflow result (not independently run)](https://github.com/undomick/godot-nexus-vertex-painter/actions/runs/32024118204) · [Exact author workflow result (not independently run)](https://github.com/undomick/godot-nexus-vertex-painter/actions/runs/32023919585) · [Exact author workflow result (not independently run)](https://github.com/undomick/godot-nexus-vertex-painter/actions/runs/32023918250)

**[Web3D Asset Compiler](https://github.com/ARafaykhalid/web3d-asset-compiler)**

固定 v1.1.0 作者描述图集/UV 烘焙与 Three.js/R3F Web 资产输出。固定作者 CI 37075779661 validate-and-build 成功：Blender manifest、本机固定路径检查、真实 Blender 端到端测试、真实 UI 布局绘制、Web 导出样例类型检查及打包。下载 Blender 因缓存跳过；未独立验证浏览器游戏播放、大场景性能或设备。GPL3+ 源码许可声明链接官方条款；Blender exporter GPL、Three.js MIT、可选 Draco Apache2 与外部 UVPackmaster 独立，文档有原生回退。未取包、图、模型或媒体，不执行。

标签: `Blender` · `Three.js` · `Web asset export`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/ARafaykhalid/web3d-asset-compiler/tree/6f5f59be37d8942d4886d7d4aabed6e2e2e9e0c6) · [Pinned code license](https://github.com/ARafaykhalid/web3d-asset-compiler/blob/6f5f59be37d8942d4886d7d4aabed6e2e2e9e0c6/LICENSE) · [Pinned author documentation](https://github.com/ARafaykhalid/web3d-asset-compiler/blob/6f5f59be37d8942d4886d7d4aabed6e2e2e9e0c6/README.md) · [Exact author workflow result (not independently run)](https://github.com/ARafaykhalid/web3d-asset-compiler/actions/runs/37075779661)

**[Blockout Studio](https://github.com/estapestudio/Blockout_Studio)**

固定作者文档描述虚拟原语、可编辑 CSG 和资产流程及第一人称游戏原型，采用 .NET10/Photino、Three.js 与 C++20 原生加速。25 套内部测试/诊断仅作者描述；固定 push CI 无运行，未独立验证平台、GPU、文件导入、物理、真实建筑安全或试玩。MPL 2.0 文件级源码义务；Photino、Vulkan SDK、Three.js、.NET 独立上游条款。仅公开仓库账号署名；未取原生包、场景/音频/媒体、项目，也未执行。

标签: `Level blockout` · `CSG` · `Virtual playtesting`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/estapestudio/Blockout_Studio/tree/8be9f843fd83fbeee3edcbf0569496d04368eeab) · [Pinned code license](https://github.com/estapestudio/Blockout_Studio/blob/8be9f843fd83fbeee3edcbf0569496d04368eeab/LICENSE.md) · [Pinned author documentation](https://github.com/estapestudio/Blockout_Studio/blob/8be9f843fd83fbeee3edcbf0569496d04368eeab/README.md)

**[Ghost 3D Kit](https://github.com/GhostChatDev/ghost-3d-kit)**

作者要求 Python3.11+；mock provider 明确不伪造 GLB，几何检查跳过且 readiness unverified。固定作者 CI 51276151055 Python3.11/3.13 测试、CLI 临时工作区冒烟成功，另有真实 bpy PyPI 宝箱生成/check job 成功。作者称 Linux bpy5.3 验证，未测完整 Blender 应用。截图 workflow 51276150994 跳过 app build/test 与数据库，非游戏证据且未取图。可选 Scenario 服务未验证。MIT 源码；未触付费 API、模型、媒体、runtime、产物或写项目。

标签: `Offline asset QA` · `Blender` · `Artifact manifests`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/GhostChatDev/ghost-3d-kit/tree/523866ac04608c40d5c6960b0c2637f58ab35ece) · [Pinned code license](https://github.com/GhostChatDev/ghost-3d-kit/blob/523866ac04608c40d5c6960b0c2637f58ab35ece/LICENSE) · [Pinned author documentation](https://github.com/GhostChatDev/ghost-3d-kit/blob/523866ac04608c40d5c6960b0c2637f58ab35ece/README.md) · [Exact author workflow result (not independently run)](https://github.com/GhostChatDev/ghost-3d-kit/actions/runs/51276151055) · [Exact author workflow result (not independently run)](https://github.com/GhostChatDev/ghost-3d-kit/actions/runs/51276150994)

**[Meshsmith](https://github.com/tiago-xavier-braga/Meshsmith)**

作者描述本地代码生成几何、贴图/UV、对比与验证、GLB master 与 FBX/OBJ 回读校验。作者称 F0–F6 完成但 F3 部分（5 个参考中 4 个），可选 TripoSR 未纳入、实际引擎导入 F7 未完成。固定 push CI 无运行；未独立确认渲染/引擎兼容、模型性能或输出质量。MIT 原代码；Wikimedia Commons 参考照各自许可独立且未获取。未取得照片、模型、媒体、包或调用服务/脚本。

标签: `Procedural asset code` · `GLB export` · `Asset QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/tiago-xavier-braga/Meshsmith/tree/0b182b69864d1fc73c798d621783b3a47bc0067f) · [Pinned code license](https://github.com/tiago-xavier-braga/Meshsmith/blob/0b182b69864d1fc73c798d621783b3a47bc0067f/LICENSE) · [Pinned author documentation](https://github.com/tiago-xavier-braga/Meshsmith/blob/0b182b69864d1fc73c798d621783b3a47bc0067f/README.md)

**[usd-gamebake](https://github.com/iamGeoWat/usd-gamebake)**

作者描述全分辨参考、启发式几何/贴图检查、可选面向外部观察的隐藏面清理及 GLB/JSON 输出。作者验证仅 macOS arm64，Win/Linux/单精度未测。蒙皮/shape-key 网格不简化，内部可视资产需另行处理，样例仍有阴影瑕疵。仅作者指标，固定 push CI 无运行，不独立验证设备、引擎、现实 CAD 或物理安全。MIT 本源码及 godot-usd 固定上游 9c76c652...（Miguel de Icaza MIT），godot-cpp MIT、OpenUSD 修改 Apache TOST1.0、其他组件条款各自独立。未取得模型、文件、媒体、原生包或运行。

标签: `Godot` · `OpenUSD-to-glTF` · `Asset QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/iamGeoWat/usd-gamebake/tree/e18e14c2b95bc6091a9024acd0a592ac68a2659f) · [Pinned code license](https://github.com/iamGeoWat/usd-gamebake/blob/e18e14c2b95bc6091a9024acd0a592ac68a2659f/LICENSE) · [Pinned author documentation](https://github.com/iamGeoWat/usd-gamebake/blob/e18e14c2b95bc6091a9024acd0a592ac68a2659f/README.md) · [Pinned third-party credit or source notice](https://github.com/iamGeoWat/usd-gamebake/blob/e18e14c2b95bc6091a9024acd0a592ac68a2659f/THIRD_PARTY.md)

**[TAO - Scene Debug Viewer](https://github.com/maxartz15/SceneDebugViewer)**

作者描述法线、UV 棋盘、overdraw、顶点色和纹素密度替代 shader 预设。属于编辑器可视诊断，非自动玩法 QA、GPU 正确性或生产性能认证。固定 push CI 无运行，现代渲染管线兼容未独立确认。总体 MIT 但有第三方例外：Ronja Böhringer triplanar CC BY4、Unity 文档 normals 与 Aras mip-level 例子另有来源，后两者权利未完全确认。未独立取得、重建或执行 shader、场景、游戏资产或媒体。

标签: `Unity` · `Shader inspection` · `Visual QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/maxartz15/SceneDebugViewer/tree/1fbb10e6e703b02a7c8a48eb27b87b2d6c1dd498) · [Pinned code license](https://github.com/maxartz15/SceneDebugViewer/blob/1fbb10e6e703b02a7c8a48eb27b87b2d6c1dd498/LICENSE.md) · [Pinned author documentation](https://github.com/maxartz15/SceneDebugViewer/blob/1fbb10e6e703b02a7c8a48eb27b87b2d6c1dd498/README.md) · [Pinned third-party credit or source notice](https://github.com/maxartz15/SceneDebugViewer/blob/1fbb10e6e703b02a7c8a48eb27b87b2d6c1dd498/THIRD%20PARTY%20NOTICES.md)

**[Godot Cinematic Camera System](https://github.com/Revnolion/Cinematic-Camera-Plugin)**

固定 v3.0.0 作者 README 描述初始/默认、固定、跟随与路径追踪虚拟相机模式及编辑器触发警告。安装示例仍用较旧包名；未独立验证当前 build 兼容或相机行为。固定 push CI 无运行，MIT 源码；不暗示商业游戏关联，不控制现实相机或设备；未获取或运行音视频、包、资产、项目或运行时。

标签: `Godot` · `Virtual cameras` · `2.5D game framing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Revnolion/Cinematic-Camera-Plugin/tree/4c3000774f75d7cea89388cce249dca12ce58080) · [Pinned code license](https://github.com/Revnolion/Cinematic-Camera-Plugin/blob/4c3000774f75d7cea89388cce249dca12ce58080/LICENSE) · [Pinned author documentation](https://github.com/Revnolion/Cinematic-Camera-Plugin/blob/4c3000774f75d7cea89388cce249dca12ce58080/README.md)

**[Asset Factory · Blender-to-Godot](https://github.com/pnteja14/asset-factory)**

作者提取自独立 3D 游戏项目，报告两批共处理 59 个资产。描述内容去重、失败隔离、Blender 网格归一化及生成 Godot 场景元数据；要求 Blender 3.6+ 和 Python。作者说明自动监视文件夹及同步使用背景；未访问或改动监视目录、云盘、文件、真实项目、资产或模型。固定 push CI 无运行，作者声明非独立就绪、引擎导入或性能。MIT 代码；模型输入及第三方素材权利独立。

标签: `Blender` · `Godot` · `Batch asset processing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/pnteja14/asset-factory/tree/f58f510b7c6264ce06463c52b0fa80f3ef788f95) · [Pinned code license](https://github.com/pnteja14/asset-factory/blob/f58f510b7c6264ce06463c52b0fa80f3ef788f95/LICENSE) · [Pinned author documentation](https://github.com/pnteja14/asset-factory/blob/f58f510b7c6264ce06463c52b0fa80f3ef788f95/README.md)

**[Game Ready One-Click](https://github.com/Mavorklith/Game-Ready-One-Click)**

作者要求 Blender 5.1+，报告 Windows Blender 5.1.2 测试。描述扫描审查、LOD/清理/碰撞辅助及导出报告；部分蒙皮与 shape-key 跳过，分数只反映 Blender 侧检查非引擎就绪，优化近似，不提供完整重拓扑/UV/烘焙/图集或动画清理。固定 push CI 无运行。根 GPLv3 文本核实，是否允许后续版本未知，仅公开维护账号署名。未取得或运行包、资产、报告、贴图、媒体或脚本。

标签: `Blender` · `Static mesh review` · `Asset optimization`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Mavorklith/Game-Ready-One-Click/tree/7a4db1891df7e781d0494c1fe76fb1600d570400) · [Pinned code license](https://github.com/Mavorklith/Game-Ready-One-Click/blob/7a4db1891df7e781d0494c1fe76fb1600d570400/LICENSE) · [Pinned author documentation](https://github.com/Mavorklith/Game-Ready-One-Click/blob/7a4db1891df7e781d0494c1fe76fb1600d570400/README.md)

**[Scene Tools](https://github.com/fstxz/scene_tools)**

作者说明贴面、吸附、多选、随机变换及区域填充；现阶段仅放置素材，不是玩法生成或自动关卡验证。固定推送 CI 无运行，未独立操作编辑器。MIT 文本未写版权人，按 fstxz 作者账号署名，不推断法律身份。作者截图中 KayKit City Builder Bits 并不随插件提供，资产权利独立。未取得截图、素材或运行。

标签: `Godot` · `Level editing` · `Asset placement`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/fstxz/scene_tools/tree/03800bf2c68bd2c49e4502bba52a835e0db05f04) · [Pinned code license](https://github.com/fstxz/scene_tools/blob/03800bf2c68bd2c49e4502bba52a835e0db05f04/LICENSE.txt) · [Pinned author documentation](https://github.com/fstxz/scene_tools/blob/03800bf2c68bd2c49e4502bba52a835e0db05f04/README.md)

**[Blender to Unity FBX](https://github.com/jbcom/blender-unity-fbx)**

固定 0.1.0 CLI 检查项目相对资产路径、临时导出非空、替换目标及 Unity meta 后再移动产物。非空 FBX 不证明几何有效或材质/动画一致；仅静态网格，Unity 管理导入器/材质覆盖/prefab。固定作者 CI 52058229268 通过 Node 测试和 npm 打包 dry-run，未测试 Blender 或运行中的 Unity Editor。MIT 源码；Blender/Unity 与资产独立。未取得项目、资产、原生引擎或包，未执行。

标签: `Blender` · `Unity` · `FBX handoff`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/jbcom/blender-unity-fbx/tree/750a8f8d8319cf75af0b17a63ff1494d9e85067f) · [Pinned code license](https://github.com/jbcom/blender-unity-fbx/blob/750a8f8d8319cf75af0b17a63ff1494d9e85067f/LICENSE) · [Pinned author documentation](https://github.com/jbcom/blender-unity-fbx/blob/750a8f8d8319cf75af0b17a63ff1494d9e85067f/README.md) · [Pinned package.json](https://github.com/jbcom/blender-unity-fbx/blob/750a8f8d8319cf75af0b17a63ff1494d9e85067f/package.json) · [Pinned ci.yml](https://github.com/jbcom/blender-unity-fbx/blob/750a8f8d8319cf75af0b17a63ff1494d9e85067f/.github/workflows/ci.yml) · [Pinned blender-unity-fbx.mjs](https://github.com/jbcom/blender-unity-fbx/blob/750a8f8d8319cf75af0b17a63ff1494d9e85067f/bin/blender-unity-fbx.mjs) · [Exact author CI (not independently run)](https://github.com/jbcom/blender-unity-fbx/actions/runs/52058229268)

**[HairFlow NPR](https://github.com/silkkk0812-ops/HairFlow-NPR)**

作者稳定 v1.0.0、beta v1.1.0-beta.3，目前仅 Windows x64 Blender 5.1；SciPy wheel 不在源仓，其他宿主未验。固定 smoke.py 使用合成球和网格，断言 UV-only 保留 active UV、预设回环、非法 JSON 字段拒绝、restore 清材质、缺材质操作取消。只是测试源码，非执行证明，不确立复杂头发 seam、拓扑、rig 或跨引擎 shader 一致。根 GPLv3 条款及 README 明确 GPL-3.0-or-later，依赖/参考素材条款另计。精确头 push CI 空。未安装、取模型、图片或运行原生。

标签: `Blender` · `Procedural shader` · `UV diagnostics`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/silkkk0812-ops/HairFlow-NPR/tree/365510dfb5c8fa775dac1b220bcb4fc6fa623983) · [Pinned code license](https://github.com/silkkk0812-ops/HairFlow-NPR/blob/365510dfb5c8fa775dac1b220bcb4fc6fa623983/LICENSE) · [Pinned author documentation](https://github.com/silkkk0812-ops/HairFlow-NPR/blob/365510dfb5c8fa775dac1b220bcb4fc6fa623983/README.md) · [Pinned method or test source](https://github.com/silkkk0812-ops/HairFlow-NPR/blob/365510dfb5c8fa775dac1b220bcb4fc6fa623983/tests/smoke.py)

**[Stylized 2D-to-3D FBX Pipeline](https://github.com/AwenAINotes/stylized-2d-to-3d-fbx)**

固定 verify_fbx_qc.py 拒绝空 FBX 目录，每文件空白 factory scene 重导、计网格/面/边界、检查 FILE 图片路径并渲染固定影棚；已引用外链缺失最终报错。zero missing 不证明期望贴图存在、UV/PBR 语义、视觉一致、动画或跨引擎可用。可选 HDRI 缺失回退环境，第三方贴图及原画权利独立。作者另述可选视觉/API 步骤，未验证端到端离线。精确 push CI 空；示例为作者声明。MIT 代码，未访问模型、纹理、参考画、FBX、Blender 或 AI 服务。

标签: `Blender` · `FBX export` · `Asset QA`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/AwenAINotes/stylized-2d-to-3d-fbx/tree/510af9a0139e33f7d60b7b3466ad59cefbda0333) · [Pinned code license](https://github.com/AwenAINotes/stylized-2d-to-3d-fbx/blob/510af9a0139e33f7d60b7b3466ad59cefbda0333/LICENSE) · [Pinned author documentation](https://github.com/AwenAINotes/stylized-2d-to-3d-fbx/blob/510af9a0139e33f7d60b7b3466ad59cefbda0333/README.md) · [Pinned method or test source](https://github.com/AwenAINotes/stylized-2d-to-3d-fbx/blob/510af9a0139e33f7d60b7b3466ad59cefbda0333/scripts/verify_fbx_qc.py)

**[Godot VFX Remix](https://github.com/948245132/godot-vfx-remix)**

固定 test-composer.mjs 断言时间轴抽样矩阵有限、实例数界限、shader preamble 位置和撤销重做。进程内测试用索引模块及抽样 tick，非视觉渲染/引擎等价；本次未运行。精确 workflow 51412956246 总体失败，静态 build 成功后 Pages setup 失败、deploy 跳过。package 1.0.0 有 Godot/motion parity 测试入口，并非该 CI 已验。编译器 Apache-2.0，第三方库为 MIT 和 Vision PCG 资产条款，后者禁止单独或收费素材包转售，非统一 Apache。未取资产、浏览器渲染、MCP 或原生运行。

标签: `Godot` · `VFX` · `Shader conversion`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/948245132/godot-vfx-remix/tree/82bb8d5d4a8ef95ce937ffd0c5724175d60d2e4c) · [Pinned code license](https://github.com/948245132/godot-vfx-remix/blob/82bb8d5d4a8ef95ce937ffd0c5724175d60d2e4c/LICENSE) · [Pinned author documentation](https://github.com/948245132/godot-vfx-remix/blob/82bb8d5d4a8ef95ce937ffd0c5724175d60d2e4c/README.md) · [Pinned method, rights or test source](https://github.com/948245132/godot-vfx-remix/blob/82bb8d5d4a8ef95ce937ffd0c5724175d60d2e4c/package.json) · [Pinned method, rights or test source](https://github.com/948245132/godot-vfx-remix/blob/82bb8d5d4a8ef95ce937ffd0c5724175d60d2e4c/scripts/test-composer.mjs) · [Pinned method, rights or test source](https://github.com/948245132/godot-vfx-remix/blob/82bb8d5d4a8ef95ce937ffd0c5724175d60d2e4c/vendor/00GameDevs-VFX-Library/LICENSE) · [Pinned method, rights or test source](https://github.com/948245132/godot-vfx-remix/blob/82bb8d5d4a8ef95ce937ffd0c5724175d60d2e4c/vendor/vision-pcg-vfx/LICENSE.txt) · [Exact author workflow result (not independently run)](https://github.com/948245132/godot-vfx-remix/actions/runs/51412956246)

**[UE2Unity](https://github.com/richenberg/UE2Unity)**

固定 scan.py 列 asset registry 和选定类 tag；export.py 增量哈希仅 .uasset，缺文件空值，非完整依赖来源或输出保真。作者 roadmap 报 16 骨架、动画与 root motion；curve 仅名称、多段 montage 仅首段、材质/场景/LOD 验证不完整。作者对比台同机位图与像素差，不证明 shader、动画或运行一致。精确头 push CI 空。MIT 工具不覆盖专有 UE/Unity 代码或商店/Epic 资产，仅转换其自身权利准许目标引擎的授权素材。未取或运行引擎、专有工程、资产包、原生程序、媒体。

标签: `Unreal` · `Unity` · `Asset conversion`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/richenberg/UE2Unity/tree/7116a611e236a7b1702358e2ab0527b29aa8d78a) · [Pinned code license](https://github.com/richenberg/UE2Unity/blob/7116a611e236a7b1702358e2ab0527b29aa8d78a/LICENSE) · [Pinned author documentation](https://github.com/richenberg/UE2Unity/blob/7116a611e236a7b1702358e2ab0527b29aa8d78a/README.md) · [Pinned method, rights or test source](https://github.com/richenberg/UE2Unity/blob/7116a611e236a7b1702358e2ab0527b29aa8d78a/docs/09-roadmap.md) · [Pinned method, rights or test source](https://github.com/richenberg/UE2Unity/blob/7116a611e236a7b1702358e2ab0527b29aa8d78a/docs/10-bancada.md) · [Pinned method, rights or test source](https://github.com/richenberg/UE2Unity/blob/7116a611e236a7b1702358e2ab0527b29aa8d78a/Packages/com.metal.ue2unity/Tools~/ue/scan.py) · [Pinned method, rights or test source](https://github.com/richenberg/UE2Unity/blob/7116a611e236a7b1702358e2ab0527b29aa8d78a/Packages/com.metal.ue2unity/Tools~/ue/export.py)

**[Textura](https://github.com/fabian-becker/textura)**

固定 Cargo v1.3.0 及独立 MIT/Apache 许可文件。精确 CI 52843124571 lint 与 Win/macOS/Linux cargo test 成功；release 52843162542 各目标 build/publish 通过，但 host test 仅 Linux；registry 发布成功。精确 CI 未跑 Godot。固定 godot_smoke.gd 校验 256 像素纹理、ORM 材质与 GLB 导入；仅至少一个有效 surface 即成功，其他缺失/异常 surface 与材质视觉正确性未保证。CPU 渲染与导出非 GPU 一致或完整场景验收。未运行引擎、取网格 fixture、纹理、模型、包、API 或 MCP。

标签: `Procedural PBR` · `CPU material generation` · `Godot export`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/fabian-becker/textura/tree/44b80c545595da5465d02bed5df0acf30012fab8) · [Pinned code license](https://github.com/fabian-becker/textura/blob/44b80c545595da5465d02bed5df0acf30012fab8/LICENSE-MIT) · [Pinned author documentation](https://github.com/fabian-becker/textura/blob/44b80c545595da5465d02bed5df0acf30012fab8/README.md) · [Pinned method, rights or test source](https://github.com/fabian-becker/textura/blob/44b80c545595da5465d02bed5df0acf30012fab8/LICENSE-APACHE) · [Pinned method, rights or test source](https://github.com/fabian-becker/textura/blob/44b80c545595da5465d02bed5df0acf30012fab8/Cargo.toml) · [Pinned method, rights or test source](https://github.com/fabian-becker/textura/blob/44b80c545595da5465d02bed5df0acf30012fab8/tests/godot_smoke.gd) · [Exact author workflow result (not independently run)](https://github.com/fabian-becker/textura/actions/runs/52843162419) · [Exact author workflow result (not independently run)](https://github.com/fabian-becker/textura/actions/runs/52843162542) · [Exact author workflow result (not independently run)](https://github.com/fabian-becker/textura/actions/runs/52843124571)

**[Matforge MCP](https://github.com/Poogni/matforge-mcp)**

固定 server 有 typed MCP 调用及纯色输出警告；bridge_client 复制桥文件到选定 checkout、import 子进程未检查返回状态，并在日志目录保留/清理 autosave。离屏 1x1 窗口仍需实际 Godot GPU compute renderer，非真正无头或沙箱。loopback 非安全保证，宿主路径需用户控制。作者只测 Win10/11，Linux/macOS 未测，精确头 push CI 空。MIT wrapper 与上游 Material Maker 权利独立；不建议直接安装，未取模型、材质、预览或调用 MCP/服务。

标签: `Material Maker` · `PBR node graphs` · `Texture inspection`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/Poogni/matforge-mcp/tree/629ce6d76a6f1c24b25f36494c1747763a401085) · [Pinned code license](https://github.com/Poogni/matforge-mcp/blob/629ce6d76a6f1c24b25f36494c1747763a401085/LICENSE) · [Pinned author documentation](https://github.com/Poogni/matforge-mcp/blob/629ce6d76a6f1c24b25f36494c1747763a401085/README.md) · [Pinned method, rights or test source](https://github.com/Poogni/matforge-mcp/blob/629ce6d76a6f1c24b25f36494c1747763a401085/matforge_mcp/server.py) · [Pinned method, rights or test source](https://github.com/Poogni/matforge-mcp/blob/629ce6d76a6f1c24b25f36494c1747763a401085/matforge_mcp/bridge_client.py) · [Pinned method, rights or test source](https://github.com/Poogni/matforge-mcp/blob/629ce6d76a6f1c24b25f36494c1747763a401085/docs/architecture.md)

**[Ropix Assets](https://github.com/Ropix-Engine/ropix-assets)**

源码校验 glTF/GLB 几何、核心 PBR、骨骼动画通道及外部资源限额。作者精确 CI 47168968165 七任务全绿，包括 Linux/macOS/Windows 构建及默认/全功能测试；47168968108 依赖审计通过。源测试拒绝无效网格/URI、循环层级及超限；不证明解析器绝对安全或引擎视觉质量。只支持三角形，拒绝 morph 几何，非骨骼通道警告跳过，不支持 KTX2/Draco/材质扩展，样条播放由调用者负责。MPL-2.0 仅库源码，不覆盖专有 Ropix Engine 和第三方素材。

标签: `glTF` · `Import validation` · `Skeletal animation`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/Ropix-Engine/ropix-assets/tree/8e4ce1117ced8872a34d7a73bc00644ab81e3e6d) · [Pinned code license](https://github.com/Ropix-Engine/ropix-assets/blob/8e4ce1117ced8872a34d7a73bc00644ab81e3e6d/LICENSE) · [Pinned author documentation](https://github.com/Ropix-Engine/ropix-assets/blob/8e4ce1117ced8872a34d7a73bc00644ab81e3e6d/README.md) · [Pinned src/import/gltf.rs](https://github.com/Ropix-Engine/ropix-assets/blob/8e4ce1117ced8872a34d7a73bc00644ab81e3e6d/src/import/gltf.rs) · [Pinned src/path.rs](https://github.com/Ropix-Engine/ropix-assets/blob/8e4ce1117ced8872a34d7a73bc00644ab81e3e6d/src/path.rs) · [Pinned tests/security.rs](https://github.com/Ropix-Engine/ropix-assets/blob/8e4ce1117ced8872a34d7a73bc00644ab81e3e6d/tests/security.rs) · [Pinned .github/workflows/ci.yml](https://github.com/Ropix-Engine/ropix-assets/blob/8e4ce1117ced8872a34d7a73bc00644ab81e3e6d/.github/workflows/ci.yml) · [Pinned docs/licensing.md](https://github.com/Ropix-Engine/ropix-assets/blob/8e4ce1117ced8872a34d7a73bc00644ab81e3e6d/docs/licensing.md) · [Exact author workflow result (not independently run)](https://github.com/Ropix-Engine/ropix-assets/actions/runs/47168968108) · [Exact author workflow result (not independently run)](https://github.com/Ropix-Engine/ropix-assets/actions/runs/47168968165)

**[3D Asset Inspector](https://github.com/PHUMWIWAT/3d-asset-inspector)**

作者 CLI 检查几何、法线、UV、材质、预算、骨骼元数据，可选 Blender/FBX 转换器及 Khronos validator。精确 CI 48601124427 的 Python 3.10/3.12 测试通过；源码测试合成 cube/几何缺陷，不证明引擎导入或视觉正确。validator 缺失、超时、输出不可读进入 skipped；verdict 仅看 findings，所以 PASS 仍可跳过 FILE001。有损修复须目检，profile 阈值非平台认证。MIT 核心，外部 Blender/FBX2glTF 独立，未采用第三方游戏/模组资产。

标签: `Mesh QA` · `Asset checks` · `Import profiles`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/PHUMWIWAT/3d-asset-inspector/tree/7e4fe11d08772ccca070c1c8a25002aa14ba337d) · [Pinned code license](https://github.com/PHUMWIWAT/3d-asset-inspector/blob/7e4fe11d08772ccca070c1c8a25002aa14ba337d/LICENSE) · [Pinned author documentation](https://github.com/PHUMWIWAT/3d-asset-inspector/blob/7e4fe11d08772ccca070c1c8a25002aa14ba337d/README.md) · [Pinned inspector/checks/validator.py](https://github.com/PHUMWIWAT/3d-asset-inspector/blob/7e4fe11d08772ccca070c1c8a25002aa14ba337d/inspector/checks/validator.py) · [Pinned inspector/checks/rig.py](https://github.com/PHUMWIWAT/3d-asset-inspector/blob/7e4fe11d08772ccca070c1c8a25002aa14ba337d/inspector/checks/rig.py) · [Pinned inspector/report.py](https://github.com/PHUMWIWAT/3d-asset-inspector/blob/7e4fe11d08772ccca070c1c8a25002aa14ba337d/inspector/report.py) · [Pinned tests/test_checks.py](https://github.com/PHUMWIWAT/3d-asset-inspector/blob/7e4fe11d08772ccca070c1c8a25002aa14ba337d/tests/test_checks.py) · [Pinned .github/workflows/tests.yml](https://github.com/PHUMWIWAT/3d-asset-inspector/blob/7e4fe11d08772ccca070c1c8a25002aa14ba337d/.github/workflows/tests.yml) · [Exact author workflow result (not independently run)](https://github.com/PHUMWIWAT/3d-asset-inspector/actions/runs/48601124427)

**[GameAsset-Flow](https://github.com/dxd99234-commits/GameAsset-Flow)**

作者 v0.4 提供道具、柔性角色、GLB LOD 工作流。CPU 源测试校验分辨率/alpha/边缘 halo 及合成 topology metadata；部分 3D UI 测试断言预置审计状态/非空文件，非重算几何或引擎质量。README 称457 CPU 测试，固定 VALIDATION_FINAL 历史报告本地/解包428/428；口径不同，无精确 push CI 返回。GPU 流程未独立复现。MIT 仅原创源码，Hunyuan3D-2.1 有地区/MAU/模型训练限制，其他权重/工具独立许可，不推荐笼统商用复用。未取得模型或示例素材。

标签: `Asset pipeline` · `Quality gates` · `LOD`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/dxd99234-commits/GameAsset-Flow/tree/dc1268480cd0a0f4c89c2eb1f851508e23c86251) · [Pinned code license](https://github.com/dxd99234-commits/GameAsset-Flow/blob/dc1268480cd0a0f4c89c2eb1f851508e23c86251/LICENSE) · [Pinned author documentation](https://github.com/dxd99234-commits/GameAsset-Flow/blob/dc1268480cd0a0f4c89c2eb1f851508e23c86251/README.md) · [Pinned tests/test_core_quality_gate.py](https://github.com/dxd99234-commits/GameAsset-Flow/blob/dc1268480cd0a0f4c89c2eb1f851508e23c86251/tests/test_core_quality_gate.py) · [Pinned tests/test_prop3d_studio_node.py](https://github.com/dxd99234-commits/GameAsset-Flow/blob/dc1268480cd0a0f4c89c2eb1f851508e23c86251/tests/test_prop3d_studio_node.py) · [Pinned THIRD_PARTY_LICENSES.md](https://github.com/dxd99234-commits/GameAsset-Flow/blob/dc1268480cd0a0f4c89c2eb1f851508e23c86251/THIRD_PARTY_LICENSES.md) · [Pinned docs/VALIDATION_FINAL.md](https://github.com/dxd99234-commits/GameAsset-Flow/blob/dc1268480cd0a0f4c89c2eb1f851508e23c86251/docs/VALIDATION_FINAL.md)

**[MeshBudgeteer](https://github.com/modexter349-dot/MeshBudgeteer)**

作者 Blender worker 拒绝绑定/动画/morph与不支持几何，静态减面/纹理重采样，另存 GLB 后重导核验三角形存在及纹理尺寸上限。集成测试依赖安装 Blender：程序 sphere 实际减面、128×64→64×32 等比、源哈希/拒覆盖；精确 pin 无 push CI 返回，作者仅报告 Blender4.3.2。重导查非空拓扑/尺寸，非全UV/材质保真或GPU内存降低，复杂节点/导出 metadata 可变。MIT 工具，Blender 独立；未下载资产或执行。

标签: `Mesh optimization` · `GLB` · `Asset validation`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/modexter349-dot/MeshBudgeteer/tree/fed45925a15eb9c002b555f29cb3d3ec6a46567f) · [Pinned code license](https://github.com/modexter349-dot/MeshBudgeteer/blob/fed45925a15eb9c002b555f29cb3d3ec6a46567f/LICENSE) · [Pinned author documentation](https://github.com/modexter349-dot/MeshBudgeteer/blob/fed45925a15eb9c002b555f29cb3d3ec6a46567f/README.md) · [Pinned meshbudgeteer/core.py](https://github.com/modexter349-dot/MeshBudgeteer/blob/fed45925a15eb9c002b555f29cb3d3ec6a46567f/meshbudgeteer/core.py) · [Pinned meshbudgeteer/worker.py](https://github.com/modexter349-dot/MeshBudgeteer/blob/fed45925a15eb9c002b555f29cb3d3ec6a46567f/meshbudgeteer/worker.py) · [Pinned tests/test_asset.py](https://github.com/modexter349-dot/MeshBudgeteer/blob/fed45925a15eb9c002b555f29cb3d3ec6a46567f/tests/test_asset.py)

**[MeshPilot (OBJ Preflight)](https://github.com/maisamakife1-ai/obj-preflight)**

作者v0.6.0检查OBJ/STL/glTF/GLB并简化/缩纹理。精确CI52766283961 Python/Node几何及离线包测试、WebGL/软件渲染smoke通过。合成测试含坏索引、非有限顶点、凹多边形三角化、面积/重复面；CLI不完整检查UV/法线/材质/自交/一般多边形面积。RGB预览近似，缺alpha/PBR/法线图且有上限；JPEG有损、拓扑限制减面，不保证绑定/视觉/GPU质量。MIT源码，未取或运行模型、截图、浏览器、二进制。

标签: `Asset optimization` · `Mesh QA` · `Offline tools`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/maisamakife1-ai/obj-preflight/tree/74cd106f4269b8e2604a0ec71e129ff9f001d606) · [Pinned code license](https://github.com/maisamakife1-ai/obj-preflight/blob/74cd106f4269b8e2604a0ec71e129ff9f001d606/LICENSE) · [Pinned author documentation](https://github.com/maisamakife1-ai/obj-preflight/blob/74cd106f4269b8e2604a0ec71e129ff9f001d606/README.md) · [Pinned test_preflight.py](https://github.com/maisamakife1-ai/obj-preflight/blob/74cd106f4269b8e2604a0ec71e129ff9f001d606/test_preflight.py) · [Pinned test_offline.py](https://github.com/maisamakife1-ai/obj-preflight/blob/74cd106f4269b8e2604a0ec71e129ff9f001d606/test_offline.py) · [Pinned .github/workflows/tests.yml](https://github.com/maisamakife1-ai/obj-preflight/blob/74cd106f4269b8e2604a0ec71e129ff9f001d606/.github/workflows/tests.yml) · [Pinned test_geometry.cjs](https://github.com/maisamakife1-ai/obj-preflight/blob/74cd106f4269b8e2604a0ec71e129ff9f001d606/test_geometry.cjs) · [Exact author workflow result (not independently run)](https://github.com/maisamakife1-ai/obj-preflight/actions/runs/52766283961)

**[WindTree](https://github.com/Michalogene/windtree)**

作者alpha逐叶关节几何/风模拟；GPU smoke源码核关节长度、重复模拟、静风/阵风、有限值，导出测试通过下载UI，精确push CI未返回。作者仅Windows RTX4060笔电Chrome159全场景47–49FPS/CPU步6–9ms，报告Blender5.2/Godot4.7.2导入；非移动端/其他硬件或通用复现。风速示意，未校准真实树动力，允许枝叶穿插、烘焙动作不循环、树皮仅顶点色。MIT源码，作者CC0 Poly Haven纹理账本独立，未取GLB/纹理/实际资产或运行。

标签: `Procedural vegetation` · `Animation export` · `GLB`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/Michalogene/windtree/tree/77c0bdcbd6055b19d450cd71331cb999c9bdec0b) · [Pinned code license](https://github.com/Michalogene/windtree/blob/77c0bdcbd6055b19d450cd71331cb999c9bdec0b/LICENSE) · [Pinned author documentation](https://github.com/Michalogene/windtree/blob/77c0bdcbd6055b19d450cd71331cb999c9bdec0b/README.md) · [Pinned src/export-glb.js](https://github.com/Michalogene/windtree/blob/77c0bdcbd6055b19d450cd71331cb999c9bdec0b/src/export-glb.js) · [Pinned tests/smoke.mjs](https://github.com/Michalogene/windtree/blob/77c0bdcbd6055b19d450cd71331cb999c9bdec0b/tests/smoke.mjs) · [Pinned tests/export.mjs](https://github.com/Michalogene/windtree/blob/77c0bdcbd6055b19d450cd71331cb999c9bdec0b/tests/export.mjs) · [Pinned THIRD_PARTY.md](https://github.com/Michalogene/windtree/blob/77c0bdcbd6055b19d450cd71331cb999c9bdec0b/THIRD_PARTY.md)

**[artifactgen](https://github.com/NikhilVerma/artifactgen)**

Rust依据seed/settings生成环境网格/贴图；源码测试核重复seed几何/LOD前缀、有限数值/索引及预算。精确CI52821252685四任务全绿含三OS单元/示例/Bevy和web build；Windows/macOS跳过job/playground测试，GPU专项默认ignored，非跨设备真实GPU或全场景性能。作者M3 Pro近景11–18FPS，细节岩石约10秒生成，AI照片评分非人评/实时生成。MIT自有代码、Infinigen移植BSD3须署名，比较照片版权归原作者。未取资产/媒体或执行原生/GPU。

标签: `Procedural props` · `PBR` · `LOD`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/NikhilVerma/artifactgen/tree/1a6777d4866c873b2fd5e273edfd7c7f00dbae2a) · [Pinned code license](https://github.com/NikhilVerma/artifactgen/blob/1a6777d4866c873b2fd5e273edfd7c7f00dbae2a/LICENSE) · [Pinned author documentation](https://github.com/NikhilVerma/artifactgen/blob/1a6777d4866c873b2fd5e273edfd7c7f00dbae2a/README.md) · [Pinned crates/artifactgen/tests/single.rs](https://github.com/NikhilVerma/artifactgen/blob/1a6777d4866c873b2fd5e273edfd7c7f00dbae2a/crates/artifactgen/tests/single.rs) · [Pinned crates/artifactgen/tests/leaf_energy.rs](https://github.com/NikhilVerma/artifactgen/blob/1a6777d4866c873b2fd5e273edfd7c7f00dbae2a/crates/artifactgen/tests/leaf_energy.rs) · [Pinned crates/bevy_artifactgen/tests/graphics_card.rs](https://github.com/NikhilVerma/artifactgen/blob/1a6777d4866c873b2fd5e273edfd7c7f00dbae2a/crates/bevy_artifactgen/tests/graphics_card.rs) · [Pinned .github/workflows/ci.yml](https://github.com/NikhilVerma/artifactgen/blob/1a6777d4866c873b2fd5e273edfd7c7f00dbae2a/.github/workflows/ci.yml) · [Pinned THIRD_PARTY.md](https://github.com/NikhilVerma/artifactgen/blob/1a6777d4866c873b2fd5e273edfd7c7f00dbae2a/THIRD_PARTY.md) · [Exact author workflow result (not independently run)](https://github.com/NikhilVerma/artifactgen/actions/runs/52821252685)

**[HBridge](https://github.com/Buap/HBridge)**

作者v0.2.1 Windows Blender5.2/Houdini22.0.508称264检查；源程序网格往返allclose1e-5、更改拓扑测试要求UV，不是全部自定义属性/材质/渲染器保真。导出跳过不支持domain/内部属性，复杂程序材质跨渲染器差异；全render需Karma XPU/ABsRender。精确push CI无返回，未独立运行。loopback其他本地进程可发场景命令，非权限隔离。根MIT用于Houdini/独立工具，Blender插件GPL3-or-later另证；专有宿主/组件/资产独立许可。未取得或执行DCC、场景、资产、服务。

标签: `DCC roundtrip` · `USD` · `Attribute transfer`. 资料审阅日期: 2026-12-31. 延伸阅读: [Pinned original source](https://github.com/Buap/HBridge/tree/9e2779ef5403d548455752a2c928653883b24942) · [Pinned code license](https://github.com/Buap/HBridge/blob/9e2779ef5403d548455752a2c928653883b24942/LICENSE) · [Pinned author documentation](https://github.com/Buap/HBridge/blob/9e2779ef5403d548455752a2c928653883b24942/README.md) · [Pinned blender/hbridge/LICENSE](https://github.com/Buap/HBridge/blob/9e2779ef5403d548455752a2c928653883b24942/blender/hbridge/LICENSE) · [Pinned blender/hbridge/server.py](https://github.com/Buap/HBridge/blob/9e2779ef5403d548455752a2c928653883b24942/blender/hbridge/server.py) · [Pinned tests/run.py](https://github.com/Buap/HBridge/blob/9e2779ef5403d548455752a2c928653883b24942/tests/run.py) · [Pinned blender/hbridge/meshio.py](https://github.com/Buap/HBridge/blob/9e2779ef5403d548455752a2c928653883b24942/blender/hbridge/meshio.py) · [Pinned tests/houdini_test.py](https://github.com/Buap/HBridge/blob/9e2779ef5403d548455752a2c928653883b24942/tests/houdini_test.py)

**[Hoard](https://github.com/KrisUni/hoard)**

作者的本地流程按阶段组织资产版本，提供版本对比、模型部件标注，并将方案审阅关联至 Agent 会话。已查阅的 Python 服务代码导入工作区、注册表、预览、任务、动画、方案以及 Blender 和 Unreal 集成组件。MIT 许可仅覆盖原始软件，资产、渲染器及 Agent 服务的条款另行适用。未独立运行连接、模型编辑、测试或方案流程。

标签: `Asset review` · `Version comparison` · `Agent workflows` · `3D annotation`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned author documentation](https://github.com/KrisUni/hoard/blob/711c18ba9a4de1043f35ed820b81f24fdf0b5a02/README.md) · [Local server source](https://github.com/KrisUni/hoard/blob/711c18ba9a4de1043f35ed820b81f24fdf0b5a02/server.py) · [MIT software license](https://github.com/KrisUni/hoard/blob/711c18ba9a4de1043f35ed820b81f24fdf0b5a02/LICENSE)

**[Strataweft](https://github.com/Fokusnikd/strataweft)**

已固定的开发版 README 区分本地 2.3.0 路线示例与公开 2.2.0 示例。已查阅的 Node.js 命令行代码提供草稿、审阅、确认、构建、检查、验证和离线查看器命令，并检查新输出路径和前序版本。作者明确其生成物是受约束的低多边形世界研究，而非完整游戏；引擎集成、控制器调校和试玩仍需另行完成。MIT 仅覆盖项目原始材料，引用作品权利另计。未安装 Agent 扩展、运行示例、下载资产或独立验证生成世界。

标签: `World generation` · `Story-to-scene` · `Route analysis` · `Provenance`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned development documentation](https://github.com/Fokusnikd/strataweft/blob/cfbefc2c1c2d24d249f2378d211512ae829189a9/README.md) · [World compiler CLI](https://github.com/Fokusnikd/strataweft/blob/cfbefc2c1c2d24d249f2378d211512ae829189a9/skill/strataweft-2/scripts/world.js) · [MIT original material license](https://github.com/Fokusnikd/strataweft/blob/cfbefc2c1c2d24d249f2378d211512ae829189a9/LICENSE)

**[Three.js Scene Craft](https://github.com/cerate/threejs-scene-craft)**

固定版本技能文档描述从实际游戏相机检查场景，对比同一场景种子、机位和画质设置，精修时保留操控与碰撞。已查阅 JavaScript 代码实现有边界的固定种子 XZ 散布与相机视锥投影，后者明确不判断遮挡。审阅提交未找到根 LICENSE，因此不声称技能或辅助代码采用开源许可。附带 MIT 参考声明指向 EKKOLearnAI 的独立 inch-away 项目，参考图与技能本身的权利不可混同。未安装技能、获取原图、执行代码或验证实际游戏。

标签: `Three.js` · `Scene art` · `Camera review` · `Visual QA`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned author documentation](https://github.com/cerate/threejs-scene-craft/blob/3963a28186315008cbdb32cb5fbba8b7db2d0305/README.md) · [Scene review skill source](https://github.com/cerate/threejs-scene-craft/blob/3963a28186315008cbdb32cb5fbba8b7db2d0305/SKILL.md) · [Seeded scatter and camera helper source](https://github.com/cerate/threejs-scene-craft/blob/3963a28186315008cbdb32cb5fbba8b7db2d0305/assets/scene-tools.mjs) · [Separate reference project license](https://github.com/cerate/threejs-scene-craft/blob/3963a28186315008cbdb32cb5fbba8b7db2d0305/references/LICENSE-inch-away.txt)

**[Marmor](https://github.com/AndreaDev3D/Marmor)**

固定 v0.8.0 工作区与 README 说明无窗口构造式建模、几何 lint 与检查、CPU 预览、LOD 和碰撞导出，以及显式绑定与动画片段。NOTICE 标明基于 Forma（现 Sculta）的 GPL-3.0-or-later 派生项目及 Blender 算法移植。建模功能对比、性能与 Agent 比较由维护者报告，并非所有资产的独立实证。代码许可 GPL-3.0-or-later，输出、模型及第三方许可独立；未安装、生成或运行。

标签: `Rust` · `MCP` · `Solid modeling` · `GLB` · `Game asset inspection`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/AndreaDev3D/Marmor/tree/f0b0fdf932ce776650b60f1fe2f2952673f6b376) · [Pinned project code license](https://github.com/AndreaDev3D/Marmor/blob/f0b0fdf932ce776650b60f1fe2f2952673f6b376/LICENSE) · [Pinned author README](https://github.com/AndreaDev3D/Marmor/blob/f0b0fdf932ce776650b60f1fe2f2952673f6b376/README.md) · [Pinned upstream and change attribution](https://github.com/AndreaDev3D/Marmor/blob/f0b0fdf932ce776650b60f1fe2f2952673f6b376/NOTICE) · [Pinned workspace metadata](https://github.com/AndreaDev3D/Marmor/blob/f0b0fdf932ce776650b60f1fe2f2952673f6b376/Cargo.toml)

**[OpenVFX](https://github.com/open-era/OpenVFX)**

固定 README、软件包元数据和接入文档说明可配置特效及 Three.js、Phaser、PixiJS、Canvas 2D、WebGL2 共用运行层；其他引擎可采用精灵图。维护者声明托管 MCP 端点和自有对比实验，性能与外部资产库权利未独立核实。仓库软件许可 Zlib；第三方资产及外部媒体条款独立。未安装、调用服务、生成或播放。

标签: `TypeScript` · `VFX` · `Three.js` · `Canvas` · `MCP`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/open-era/OpenVFX/tree/3d0544f730545a37bf2725ae95e41842c6074bde) · [Pinned author README](https://github.com/open-era/OpenVFX/blob/3d0544f730545a37bf2725ae95e41842c6074bde/README.md) · [Pinned project code license](https://github.com/open-era/OpenVFX/blob/3d0544f730545a37bf2725ae95e41842c6074bde/LICENSE) · [Pinned package.json](https://github.com/open-era/OpenVFX/blob/3d0544f730545a37bf2725ae95e41842c6074bde/package.json) · [Pinned docs/INTEGRATIONS.md](https://github.com/open-era/OpenVFX/blob/3d0544f730545a37bf2725ae95e41842c6074bde/docs/INTEGRATIONS.md) · [Pinned plugins/README.md](https://github.com/open-era/OpenVFX/blob/3d0544f730545a37bf2725ae95e41842c6074bde/plugins/README.md)

**[Maneki VFX](https://github.com/francosae/maneki-vfx)**

固定文档说明二维与三维特效层、锚点绑定、风格预设和局内运行控制，包括闪光与震动缩放。维护者要求工作流使用 Godot 4.7 或以上版本、显示器和 GPU。代码 MIT；THIRD_PARTY.md 明确字体、测试动作、岩石模型、商标及专有演示媒体的独立权利。维护者示例未独立运行；未安装、渲染或复用资产。

标签: `Godot` · `VFX` · `GLSL` · `JSON` · `Agent skill`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/francosae/maneki-vfx/tree/38e2a71403ebbf30bab5836360419b0c7c5a9a32) · [Pinned author README](https://github.com/francosae/maneki-vfx/blob/38e2a71403ebbf30bab5836360419b0c7c5a9a32/README.md) · [Pinned project code license](https://github.com/francosae/maneki-vfx/blob/38e2a71403ebbf30bab5836360419b0c7c5a9a32/LICENSE) · [Pinned docs/in-your-game.md](https://github.com/francosae/maneki-vfx/blob/38e2a71403ebbf30bab5836360419b0c7c5a9a32/docs/in-your-game.md) · [Pinned THIRD_PARTY.md](https://github.com/francosae/maneki-vfx/blob/38e2a71403ebbf30bab5836360419b0c7c5a9a32/THIRD_PARTY.md)

**[Nock3D](https://github.com/HeavenFYouMissed/nock3d)**

固定 Apache-2.0 仓库声明私有 Node 软件包、Three.js 依赖、CLI 与查看器、场景建模技能及测试脚本。作者文档描述数据化场景、程序化模型和供其他编辑器使用的 GLB 导出。示例截图和演示为作者材料，未独立验证导出质量、编辑器兼容性，未安装、运行或生成素材；素材许可独立。

标签: `Three.js` · `Agent tools` · `Procedural modeling` · `GLB` · `Scene editor`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/HeavenFYouMissed/nock3d/tree/484a1d4e3cd47d5b932d40e3e5303fde7469c1e1) · [Pinned README.md](https://github.com/HeavenFYouMissed/nock3d/blob/484a1d4e3cd47d5b932d40e3e5303fde7469c1e1/README.md) · [Pinned code license](https://github.com/HeavenFYouMissed/nock3d/blob/484a1d4e3cd47d5b932d40e3e5303fde7469c1e1/LICENSE) · [Pinned package.json](https://github.com/HeavenFYouMissed/nock3d/blob/484a1d4e3cd47d5b932d40e3e5303fde7469c1e1/package.json) · [Pinned skills/nock3d/SKILL.md](https://github.com/HeavenFYouMissed/nock3d/blob/484a1d4e3cd47d5b932d40e3e5303fde7469c1e1/skills/nock3d/SKILL.md)

**[Neko Animator](https://github.com/neko-legends/neko-animator)**

固定 README 与独立弹簧步进源码描述时间轴、IK、肢体固定以及烘焙和运行时共用的弹簧更新。维护者文档描述模型导出与脚滑测量；未导入角色、运行片段、导出 FBX/GLB 或验证精度。

标签: `Animation` · `IK` · `Rigging` · `Foot contact`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/neko-legends/neko-animator/tree/55d3d5fe547ad563016947c393b7f550a66cd360) · [Pinned README.md](https://github.com/neko-legends/neko-animator/blob/55d3d5fe547ad563016947c393b7f550a66cd360/README.md) · [Pinned code license](https://github.com/neko-legends/neko-animator/blob/55d3d5fe547ad563016947c393b7f550a66cd360/LICENSE) · [Pinned src/core/spring-step.ts](https://github.com/neko-legends/neko-animator/blob/55d3d5fe547ad563016947c393b7f550a66cd360/src/core/spring-step.ts)

**[NiagaraAsCode](https://github.com/sheeepa/NiagaraAsCode)**

固定插件指南描述原生 GraphDsl/ToolsetRegistry 及兼容后端，以 uasset 为真实来源进行编辑，解析或编译失败时回滚，并生成确定性 ndsl 镜像。引擎版本范围与覆盖情况为作者说明；未运行引擎、插件、特效编译或等价性测试。

标签: `Unreal Engine` · `Niagara` · `VFX` · `MCP` · `Version control`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/sheeepa/NiagaraAsCode/tree/f6442e43f5f09c28fd5af3bf6aea91c85fadc0cc) · [Pinned README.md](https://github.com/sheeepa/NiagaraAsCode/blob/f6442e43f5f09c28fd5af3bf6aea91c85fadc0cc/README.md) · [Pinned code license](https://github.com/sheeepa/NiagaraAsCode/blob/f6442e43f5f09c28fd5af3bf6aea91c85fadc0cc/LICENSE) · [Pinned Plugins/NiagaraDslToolset/README.md](https://github.com/sheeepa/NiagaraAsCode/blob/f6442e43f5f09c28fd5af3bf6aea91c85fadc0cc/Plugins/NiagaraDslToolset/README.md)

**[AgentRender](https://github.com/LoreGlow/AgentRender)**

固定验证文档明确将开发快照标记为发布阻塞，测试限于单台 Linux NVIDIA 主机的两个 Blender 场景、两个 Unreal 地图及三个游戏模板。路由器源码区分质量层级。未独立建立性能或画面一致性结论，未渲染、安装插件或执行。

标签: `Blender` · `Unreal Engine` · `Scene editing` · `Visual feedback` · `Agent tools`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/LoreGlow/AgentRender/tree/de685677aa61265535a8c02aca0d13c36943dc26) · [Pinned README.md](https://github.com/LoreGlow/AgentRender/blob/de685677aa61265535a8c02aca0d13c36943dc26/README.md) · [Pinned code license](https://github.com/LoreGlow/AgentRender/blob/de685677aa61265535a8c02aca0d13c36943dc26/LICENSE) · [Pinned docs/VALIDATION.md](https://github.com/LoreGlow/AgentRender/blob/de685677aa61265535a8c02aca0d13c36943dc26/docs/VALIDATION.md) · [Pinned agentrender/router.py](https://github.com/LoreGlow/AgentRender/blob/de685677aa61265535a8c02aca0d13c36943dc26/agentrender/router.py)

**[Packsmith](https://github.com/maku85/packsmith)**

固定技能及 README 描述基于风格的代码生成、共享调色板、GLB 素材包及选择清单。代码 MIT，示例包 CC0，参考照片另有权利。未获取素材、模型或照片，未渲染或导出；未独立验证输出品质。

标签: `Asset generation` · `GLB` · `Procedural modeling` · `Agent skills`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/maku85/packsmith/tree/05792991d9b9f5abac1bf76a757f8f4f5cbb442c) · [Pinned README.md](https://github.com/maku85/packsmith/blob/05792991d9b9f5abac1bf76a757f8f4f5cbb442c/README.md) · [Pinned code license](https://github.com/maku85/packsmith/blob/05792991d9b9f5abac1bf76a757f8f4f5cbb442c/LICENSE) · [Pinned SKILL.md](https://github.com/maku85/packsmith/blob/05792991d9b9f5abac1bf76a757f8f4f5cbb442c/SKILL.md)

**[CozyClay](https://github.com/HaD0Yun/CozyClay)**

固定 AGPL-3.0-or-later 编辑器包与 MCP 协议支持单个可信场景模块读取、版本校验修改、对象和灯光控制、相机轨道、时间轴捕获及动画导出。作者报告与 Blender MCP 和原生 Three.js 的 1,000 个请求对照，平均耗时分别为 CozyClay 102 秒、Blender 302 秒、原生 Three.js 140 秒，而 Blender 获得更多画质比较胜出（522 对 171）。仅为作者报告，未复现，未独立审阅数据集与评判方法。早期 GPL 贡献和第三方条款独立；修改后经网络部署适用 AGPL 源码义务。未安装、捕获、导出或运行基准。

标签: `Three.js` · `MCP` · `Scene editor` · `Camera rails` · `Previsualization`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/HaD0Yun/CozyClay/tree/53219e130ca70827291be9b8aa5ce931c9443425) · [Pinned README.md](https://github.com/HaD0Yun/CozyClay/blob/53219e130ca70827291be9b8aa5ce931c9443425/README.md) · [Pinned code license](https://github.com/HaD0Yun/CozyClay/blob/53219e130ca70827291be9b8aa5ce931c9443425/LICENSE) · [Pinned LICENSING.md](https://github.com/HaD0Yun/CozyClay/blob/53219e130ca70827291be9b8aa5ce931c9443425/LICENSING.md) · [Pinned package.json](https://github.com/HaD0Yun/CozyClay/blob/53219e130ca70827291be9b8aa5ce931c9443425/package.json) · [Pinned mcp/README.md](https://github.com/HaD0Yun/CozyClay/blob/53219e130ca70827291be9b8aa5ce931c9443425/mcp/README.md)

**[VertoMesh](https://github.com/refonzy/vertomesh)**

固定 MIT 软件包、模型校验和本地 MCP/服务端源码提供基础几何与索引网格场景编辑、模型检查，并记录 GLB、OBJ、Three.js 导出方式。作者记录回环令牌、版本控制及明确开启编辑机制；本次为源码审阅而非安全审计。不声称支持绑定、动画或完整材质往返转换。托管编辑器不能连接本地 MCP。未安装、运行场景、渲染、导出、发行二进制或模型。

标签: `3D modeling` · `Three.js` · `glTF` · `Agent tools` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/refonzy/vertomesh/tree/b8c30a23104516da91bf7a6b803ab18598fbba9b) · [Pinned README.md](https://github.com/refonzy/vertomesh/blob/b8c30a23104516da91bf7a6b803ab18598fbba9b/README.md) · [Pinned LICENSE](https://github.com/refonzy/vertomesh/blob/b8c30a23104516da91bf7a6b803ab18598fbba9b/LICENSE) · [Pinned package.json](https://github.com/refonzy/vertomesh/blob/b8c30a23104516da91bf7a6b803ab18598fbba9b/package.json) · [Pinned server/mcp.js](https://github.com/refonzy/vertomesh/blob/b8c30a23104516da91bf7a6b803ab18598fbba9b/server/mcp.js) · [Pinned server/local.js](https://github.com/refonzy/vertomesh/blob/b8c30a23104516da91bf7a6b803ab18598fbba9b/server/local.js) · [Pinned src/model.js](https://github.com/refonzy/vertomesh/blob/b8c30a23104516da91bf7a6b803ab18598fbba9b/src/model.js)

**[Monster Motion MCP](https://github.com/KYYXX-706/monster-motion-3d-mcp)**

固定 MIT 源码定义种类规格、预览任务、检查及无损图集打包与适配器的 MCP 流程。QA 源码检查交付文件存在、帧数、透明边缘、循环端点及摘要；这些指标不足以证明三维足底接触、感知动画质量或跨模型结果一致。未独立复现作者展示及报告测试。未访问或运行作品、视频、音频、软件包、渲染或引擎接入。

标签: `Blender` · `Creature animation` · `Sprite atlases` · `MCP` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/KYYXX-706/monster-motion-3d-mcp/tree/34a958c3150ac87247d78eb644132c65142304b9) · [Pinned README.md](https://github.com/KYYXX-706/monster-motion-3d-mcp/blob/34a958c3150ac87247d78eb644132c65142304b9/README.md) · [Pinned LICENSE](https://github.com/KYYXX-706/monster-motion-3d-mcp/blob/34a958c3150ac87247d78eb644132c65142304b9/LICENSE) · [Pinned server.py](https://github.com/KYYXX-706/monster-motion-3d-mcp/blob/34a958c3150ac87247d78eb644132c65142304b9/server.py) · [Pinned cel3d/qa.py](https://github.com/KYYXX-706/monster-motion-3d-mcp/blob/34a958c3150ac87247d78eb644132c65142304b9/cel3d/qa.py) · [Pinned cel3d/export_game.py](https://github.com/KYYXX-706/monster-motion-3d-mcp/blob/34a958c3150ac87247d78eb644132c65142304b9/cel3d/export_game.py)

**[Blender Production MCP](https://github.com/DiegoArias32/blender-production-mcp)**

仓库说明其为 MCP for Blender 的独立 MIT 衍生项目，保留 Siddharth Ahuja 的版权。固定安装检查器经 stdio 列出场景审计、检查点与足部滑动工具，明确不连接插件或修改场景。作者资格测试仅针对此 Windows/Blender 环境，技术检查不能证明视觉质量。未访问运行时、素材、遥测、凭据或外部服务。

标签: `Blender` · `MCP` · `Animation QA` · `Mesh validation`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/DiegoArias32/blender-production-mcp/tree/49d230bd4531b2bccb66bd85228e62945e87e27f) · [Pinned README.md](https://github.com/DiegoArias32/blender-production-mcp/blob/49d230bd4531b2bccb66bd85228e62945e87e27f/README.md) · [Pinned LICENSE](https://github.com/DiegoArias32/blender-production-mcp/blob/49d230bd4531b2bccb66bd85228e62945e87e27f/LICENSE) · [Pinned verify_install.py](https://github.com/DiegoArias32/blender-production-mcp/blob/49d230bd4531b2bccb66bd85228e62945e87e27f/scripts/verify_install.py) · [Pinned validation.md](https://github.com/DiegoArias32/blender-production-mcp/blob/49d230bd4531b2bccb66bd85228e62945e87e27f/docs/validation.md) · [Pinned server.py](https://github.com/DiegoArias32/blender-production-mcp/blob/49d230bd4531b2bccb66bd85228e62945e87e27f/src/blender_mcp/server.py) · [Pinned NOTICE.md](https://github.com/DiegoArias32/blender-production-mcp/blob/49d230bd4531b2bccb66bd85228e62945e87e27f/NOTICE.md)

**[mcp-blender-agent](https://github.com/PoBruno/mcp-blender-agent)**

固定 Python HTTP 服务将插件命令排队至 Blender 主线程；架构文档描述输入校验、本地 token 与版本握手。作者明确指出导出格式不完整、部分网格工具可能无实际改动、命令部分失败尚不能回滚。未独立验证引擎集成或视觉效果；未安装、执行或访问资产。

标签: `Blender` · `MCP` · `Rigging` · `FBX/glTF`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/PoBruno/mcp-blender-agent/tree/febc0ac205ca63a7ce6b8d868835287f2db6fbaa) · [Pinned README.md](https://github.com/PoBruno/mcp-blender-agent/blob/febc0ac205ca63a7ce6b8d868835287f2db6fbaa/README.md) · [Pinned LICENSE](https://github.com/PoBruno/mcp-blender-agent/blob/febc0ac205ca63a7ce6b8d868835287f2db6fbaa/LICENSE) · [Pinned server.py](https://github.com/PoBruno/mcp-blender-agent/blob/febc0ac205ca63a7ce6b8d868835287f2db6fbaa/BlenderAgent/server.py) · [Pinned ARCHITECTURE.md](https://github.com/PoBruno/mcp-blender-agent/blob/febc0ac205ca63a7ce6b8d868835287f2db6fbaa/docs/ARCHITECTURE.md)

**[Claude Blender Integration](https://github.com/rotembab/claude-blender-integration)**

固定应用注册可选工具组并将操作转发至 Blender 插件套接字，包含任意 Python 操作。作者文档描述检查点、视图捕获与网格报告；实验性的 UniRig 和 Hunyuan3D 集成需要独立服务与依赖，且此版本作者尚未在真实 UniRig 环境测试。未访问模型、凭据、外部 API、编辑器或运行时。

标签: `Blender` · `MCP` · `Rigging` · `Asset pipeline`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/rotembab/claude-blender-integration/tree/67b1ddb75d1a1acdcb3b809450c25e417002b3f0) · [Pinned README.md](https://github.com/rotembab/claude-blender-integration/blob/67b1ddb75d1a1acdcb3b809450c25e417002b3f0/README.md) · [Pinned LICENSE](https://github.com/rotembab/claude-blender-integration/blob/67b1ddb75d1a1acdcb3b809450c25e417002b3f0/LICENSE) · [Pinned pyproject.toml](https://github.com/rotembab/claude-blender-integration/blob/67b1ddb75d1a1acdcb3b809450c25e417002b3f0/server/pyproject.toml) · [Pinned app.py](https://github.com/rotembab/claude-blender-integration/blob/67b1ddb75d1a1acdcb3b809450c25e417002b3f0/server/src/claude_blender_mcp/app.py)

**[Blender MCP Server (djeada)](https://github.com/djeada/blender-mcp-server)**

固定 RPG 资产包脚本开启 stdio MCP 会话，测量调用和字节，设置已审阅脚本及输出目录并使用增量重建；示例明确其调用次数对比未运行语言模型。作者文档说明风格化角色及场景限制；脚本可写入文件和调用获准引擎二进制。未执行 Blender/Godot、获取游戏包、媒体或素材。

标签: `Blender` · `MCP` · `Asset recipes` · `glTF`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/djeada/blender-mcp-server/tree/d6b9ea5e07739112c6df74bf5419cb09272fa05a) · [Pinned README.md](https://github.com/djeada/blender-mcp-server/blob/d6b9ea5e07739112c6df74bf5419cb09272fa05a/README.md) · [Pinned LICENSE](https://github.com/djeada/blender-mcp-server/blob/d6b9ea5e07739112c6df74bf5419cb09272fa05a/LICENSE) · [Pinned rpg_pack.py](https://github.com/djeada/blender-mcp-server/blob/d6b9ea5e07739112c6df74bf5419cb09272fa05a/scripts/rpg_pack.py)

**[Effigy](https://github.com/Rinellasky/effigy)**

固定 stdio MCP 源码提供 HTTP 后端客户端，默认回环 API，使用追加式版本并将 GPU 步骤表示为任务。作者文档描述网格生成、清理、纹理、绑定与导出及硬件限制。MIT 仓库许可不等于模型、素材或输出的统一许可；未独立复验性能或离线声明。未访问权重、模型素材、凭据、安装或运行时。

标签: `3D assets` · `MCP` · `Asset pipeline` · `Versioning`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Rinellasky/effigy/tree/4e21f1744828c2d7b75c14b4d9541dd87a0edcbc) · [Pinned README.md](https://github.com/Rinellasky/effigy/blob/4e21f1744828c2d7b75c14b4d9541dd87a0edcbc/README.md) · [Pinned LICENSE](https://github.com/Rinellasky/effigy/blob/4e21f1744828c2d7b75c14b4d9541dd87a0edcbc/LICENSE) · [Pinned effigy_server.py](https://github.com/Rinellasky/effigy/blob/4e21f1744828c2d7b75c14b4d9541dd87a0edcbc/mcp/effigy_server.py)

**[AssetForge (InFaNsO)](https://github.com/InFaNsO/AssetForge)**

固定 pipeline 按序运行阶段，记录后端和校验状态，区分引导式阻断与专家式警告；默认校验可直接通过，缺失后端可能被跳过，因此编排成功不等于经过验证的游戏就绪导出。作者开发计划把 MCP 放在后续阶段，描述可选付费模型服务。未访问模型、服务、素材、插件或运行时。

标签: `Blender` · `Asset pipeline` · `Validation` · `Provenance`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/InFaNsO/AssetForge/tree/6f9daed3cdd44f37020cec798f4ffc4d053e6fdd) · [Pinned README.md](https://github.com/InFaNsO/AssetForge/blob/6f9daed3cdd44f37020cec798f4ffc4d053e6fdd/README.md) · [Pinned LICENSE](https://github.com/InFaNsO/AssetForge/blob/6f9daed3cdd44f37020cec798f4ffc4d053e6fdd/LICENSE) · [Pinned pyproject.toml](https://github.com/InFaNsO/AssetForge/blob/6f9daed3cdd44f37020cec798f4ffc4d053e6fdd/pyproject.toml) · [Pinned pipeline.py](https://github.com/InFaNsO/AssetForge/blob/6f9daed3cdd44f37020cec798f4ffc4d053e6fdd/assetforge/core/pipeline.py) · [Pinned DEVELOPMENT_PLAN.md](https://github.com/InFaNsO/AssetForge/blob/6f9daed3cdd44f37020cec798f4ffc4d053e6fdd/DEVELOPMENT_PLAN.md)

**[DCC Buddy for Blender](https://github.com/dcc-mcp/dcc-mcp-blender)**

固定 0.2.36 包声明受限版本范围的 DCC core 依赖及适配器入口；共享公开 API 在导出服务、就绪检查和项目资源函数前执行宿主与 core 兼容门控。源码/PyPI 为 MIT，Blender Extensions 发行与其他组件条款独立。作者描述类型化操作及可选脚本执行；未安装、访问资产、启动服务或渲染。

标签: `Blender` · `MCP` · `DCC` · `Pipeline`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/dcc-mcp/dcc-mcp-blender/tree/d91bd363a49749cc7b46f433b64245bd499fc2af) · [Pinned README.md](https://github.com/dcc-mcp/dcc-mcp-blender/blob/d91bd363a49749cc7b46f433b64245bd499fc2af/README.md) · [Pinned LICENSE](https://github.com/dcc-mcp/dcc-mcp-blender/blob/d91bd363a49749cc7b46f433b64245bd499fc2af/LICENSE) · [Pinned pyproject.toml](https://github.com/dcc-mcp/dcc-mcp-blender/blob/d91bd363a49749cc7b46f433b64245bd499fc2af/pyproject.toml) · [Pinned __init__.py](https://github.com/dcc-mcp/dcc-mcp-blender/blob/d91bd363a49749cc7b46f433b64245bd499fc2af/src/dcc_mcp_blender/__init__.py) · [Pinned _public_api.py](https://github.com/dcc-mcp/dcc-mcp-blender/blob/d91bd363a49749cc7b46f433b64245bd499fc2af/src/dcc_mcp_blender/_public_api.py)

**[Blender MCP Studio](https://github.com/LeonardoMeng/Blender-MCP-Studio)**

固定 Alpha 0.3.0a38 包注册 FastMCP 适配器及读、写、联网操作注解，含资产检查、规划和角色流程。作者描述 GLB/VRM 回读验证及独立后台 Blender；平台测试范围有限，上游骨骼、动作、在线资产和依赖条款独立。未渲染、下载模型或执行导出。

标签: `Blender` · `MCP` · `Character animation` · `GLB`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/LeonardoMeng/Blender-MCP-Studio/tree/8f763dbb068a780620a59d61d6681ec13eecb500) · [Pinned README.md](https://github.com/LeonardoMeng/Blender-MCP-Studio/blob/8f763dbb068a780620a59d61d6681ec13eecb500/README.md) · [Pinned LICENSE](https://github.com/LeonardoMeng/Blender-MCP-Studio/blob/8f763dbb068a780620a59d61d6681ec13eecb500/LICENSE) · [Pinned pyproject.toml](https://github.com/LeonardoMeng/Blender-MCP-Studio/blob/8f763dbb068a780620a59d61d6681ec13eecb500/pyproject.toml) · [Pinned server.py](https://github.com/LeonardoMeng/Blender-MCP-Studio/blob/8f763dbb068a780620a59d61d6681ec13eecb500/src/blender_mcp_studio/server.py)

**[3D Lab Skills](https://github.com/LumosLab-Innovation/3D-lab-skills)**

固定 0.3.0 包声明 GPL-3.0-only。程序化示例要求指定名称的 morph target；独立行为模块对同一目标提供参数变化、更新、拾取与重置。源码校验及渲染源码启发式检查不等于模型质量或运行测试。作者描述 Blender GLB 互操作，但实时 Blender 连接未验证；示例是机械形变夹具，不是生理学实证。未获取模型、媒体，未安装、启动 Blender 或运行浏览器。

标签: `Three.js` · `Blender` · `Agent Skills` · `Morph targets`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/LumosLab-Innovation/3D-lab-skills/tree/6b76a58023842dfdea9b255b2d8fa4cd4184646b) · [Pinned project documentation](https://github.com/LumosLab-Innovation/3D-lab-skills/blob/6b76a58023842dfdea9b255b2d8fa4cd4184646b/README.md) · [Pinned LICENSE](https://github.com/LumosLab-Innovation/3D-lab-skills/blob/6b76a58023842dfdea9b255b2d8fa4cd4184646b/LICENSE) · [Pinned package.json](https://github.com/LumosLab-Innovation/3D-lab-skills/blob/6b76a58023842dfdea9b255b2d8fa4cd4184646b/package.json) · [Pinned validate.mjs](https://github.com/LumosLab-Innovation/3D-lab-skills/blob/6b76a58023842dfdea9b255b2d8fa4cd4184646b/scripts/validate.mjs) · [Pinned check-threejs-lab.mjs](https://github.com/LumosLab-Innovation/3D-lab-skills/blob/6b76a58023842dfdea9b255b2d8fa4cd4184646b/scripts/check-threejs-lab.mjs) · [Pinned pulse-model.mjs](https://github.com/LumosLab-Innovation/3D-lab-skills/blob/6b76a58023842dfdea9b255b2d8fa4cd4184646b/plugins/threejs-lab/skills/threejs-studio/assets/examples/pulse-model.mjs) · [Pinned pulse-behavior.mjs](https://github.com/LumosLab-Innovation/3D-lab-skills/blob/6b76a58023842dfdea9b255b2d8fa4cd4184646b/plugins/threejs-lab/skills/threejs-studio/assets/examples/pulse-behavior.mjs)

**[Kiln (uilianks)](https://github.com/uilianks/kiln)**

固定私有 Node 软件包 0.1.0 及森林素材包源码示例展示调色板、体素和基础形体定义。作者记录 GLB 输出、缓存构建及可选 Blender 渲染；未复验引擎兼容性或作者报告的几何数量。根许可 MIT，注明 uilianks 和改编代码原作者 crsolver；独立素材及依赖条款另计。未安装、执行或获取音视频及素材。

标签: `Code-defined assets` · `Voxel` · `GLB` · `Low-poly`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/uilianks/kiln/tree/48a65ab0b4bbfb956efb916e955be9d79c63b8a9) · [Pinned README.md](https://github.com/uilianks/kiln/blob/48a65ab0b4bbfb956efb916e955be9d79c63b8a9/README.md) · [Pinned LICENSE](https://github.com/uilianks/kiln/blob/48a65ab0b4bbfb956efb916e955be9d79c63b8a9/LICENSE) · [Pinned package.json](https://github.com/uilianks/kiln/blob/48a65ab0b4bbfb956efb916e955be9d79c63b8a9/package.json) · [Pinned showcase/forest_kit.kx.js](https://github.com/uilianks/kiln/blob/48a65ab0b4bbfb956efb916e955be9d79c63b8a9/showcase/forest_kit.kx.js)

**[Claude Blender Dev](https://github.com/dani-aisystems/claude-blender-dev)**

固定验收报告描述一个灯笼示例及作者运行的 7 项测试，未测试目标引擎实际导入。实际重新导入脚本检查网格数、三角面总数、材质名称及排序后的尺寸，不能证明方向、UV、形变或引擎等价。根许可 MIT，Blender 集成及输出素材权利另计。未执行代码、引擎、安装、媒体或模型。

标签: `Blender` · `Asset validation` · `Round-trip import` · `Agent workflow`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/dani-aisystems/claude-blender-dev/tree/7ac1175c6ba27bfcca17140c70b94281961a6f9b) · [Pinned README.md](https://github.com/dani-aisystems/claude-blender-dev/blob/7ac1175c6ba27bfcca17140c70b94281961a6f9b/README.md) · [Pinned LICENSE](https://github.com/dani-aisystems/claude-blender-dev/blob/7ac1175c6ba27bfcca17140c70b94281961a6f9b/LICENSE) · [Pinned scripts/validation/reimport_check.py](https://github.com/dani-aisystems/claude-blender-dev/blob/7ac1175c6ba27bfcca17140c70b94281961a6f9b/scripts/validation/reimport_check.py) · [Pinned docs/ACCEPTANCE_REPORT.md](https://github.com/dani-aisystems/claude-blender-dev/blob/7ac1175c6ba27bfcca17140c70b94281961a6f9b/docs/ACCEPTANCE_REPORT.md)

**[Blender Strata](https://github.com/naddrzz/blender-strata)**

固定检查源码读取应用修改器后的网格边界、验证场景清单、原生多边形拓扑，以及指定帧区间中的接触标记距离；单独骨骼门槛检查变形骨设置。这些局部代理指标不能证明实际表面接触、视觉质量或目标引擎表现。README 展示及 Blender 版本结果为作者报告。根代码 MIT，未安装、执行或获取素材与媒体。

标签: `Blender` · `Scene authoring` · `Asset validation` · `Animation QA`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/naddrzz/blender-strata/tree/ade43dceb75601edd9e39ea93d64b3c08eb15b7d) · [Pinned README.md](https://github.com/naddrzz/blender-strata/blob/ade43dceb75601edd9e39ea93d64b3c08eb15b7d/README.md) · [Pinned LICENSE](https://github.com/naddrzz/blender-strata/blob/ade43dceb75601edd9e39ea93d64b3c08eb15b7d/LICENSE) · [Pinned skills/strata/scripts/stage_gate_audit.py](https://github.com/naddrzz/blender-strata/blob/ade43dceb75601edd9e39ea93d64b3c08eb15b7d/skills/strata/scripts/stage_gate_audit.py)

**[AssetForge MCP](https://github.com/ncholis/assetforge-mcp)**

固定 MIT 软件包 0.1.1 与优化源码重新检查输出 GLB 并报告三角面目标是否达成。验证对三角面和纹理超预算报错，但几何异常及尺度通常仅为警告。优化主动丢弃蒙皮、动画和变形目标，激进简化可能丢失细小几何。未复验作者基准，不代表引擎兼容或美术质量核验。未构建、安装或获取素材与媒体。

标签: `glTF` · `GLB` · `Mesh optimization` · `Asset validation` · `MCP`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/ncholis/assetforge-mcp/tree/8cd38f167aadbc4343ea0b24057c7a60c4f95c73) · [Pinned README.md](https://github.com/ncholis/assetforge-mcp/blob/8cd38f167aadbc4343ea0b24057c7a60c4f95c73/README.md) · [Pinned LICENSE](https://github.com/ncholis/assetforge-mcp/blob/8cd38f167aadbc4343ea0b24057c7a60c4f95c73/LICENSE) · [Pinned Cargo.toml](https://github.com/ncholis/assetforge-mcp/blob/8cd38f167aadbc4343ea0b24057c7a60c4f95c73/Cargo.toml) · [Pinned src/core/optimizer.rs](https://github.com/ncholis/assetforge-mcp/blob/8cd38f167aadbc4343ea0b24057c7a60c4f95c73/src/core/optimizer.rs) · [Pinned src/core/validator.rs](https://github.com/ncholis/assetforge-mcp/blob/8cd38f167aadbc4343ea0b24057c7a60c4f95c73/src/core/validator.rs)

**[Stack3D](https://github.com/MacWulf/3dmodelingstack)**

固定 MIT 流程文档和原生测试源码描述组件选择、保留尝试记录及明确审阅。原生冒烟测试使用程序化夹具，检查往返三角面数、LOD、Blender 重开和 Godot 导入；脚本化审阅评分明确只测试协议状态，非美术质量。GPU 生成和真实参考验收独立。根代码 MIT，上游模型、权重、数据、生成素材和集成另有条款。未安装、执行或获取模型、媒体与素材。

标签: `Blender` · `Godot` · `Rigging` · `Animation` · `Asset validation` · `MCP`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/MacWulf/3dmodelingstack/tree/18bca21e0b04d94c26f1279d1c57266353f16a1d) · [Pinned README.md](https://github.com/MacWulf/3dmodelingstack/blob/18bca21e0b04d94c26f1279d1c57266353f16a1d/README.md) · [Pinned LICENSE](https://github.com/MacWulf/3dmodelingstack/blob/18bca21e0b04d94c26f1279d1c57266353f16a1d/LICENSE) · [Pinned docs/verification.md](https://github.com/MacWulf/3dmodelingstack/blob/18bca21e0b04d94c26f1279d1c57266353f16a1d/docs/verification.md) · [Pinned docs/workflow-reference.md](https://github.com/MacWulf/3dmodelingstack/blob/18bca21e0b04d94c26f1279d1c57266353f16a1d/docs/workflow-reference.md) · [Pinned tests/native/native_smoke.py](https://github.com/MacWulf/3dmodelingstack/blob/18bca21e0b04d94c26f1279d1c57266353f16a1d/tests/native/native_smoke.py)

**[Blender](https://github.com/blender/blender)**

主要用于游戏资产与场景制作，可让代理生成 Python 脚本执行重复任务。Blender 不是游戏运行时引擎；导入 Unity、UE、Godot 或浏览器后，仍要检查比例、坐标、材质、骨骼和动画。

标签: `Blender` · `DCC` · `3D assets` · `Animation` · `Open source`. 资料审阅日期: 2026-10-18. 延伸阅读: [官方主仓库](https://projects.blender.org/blender/blender) · [参考手册](https://docs.blender.org/manual/en/latest/) · [Python API](https://docs.blender.org/api/current/)

**[Khronos · glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO)**

连接 Blender 资产制作与游戏运行时，帮助排查材质、网格和动画转换问题。插件发布分支应匹配 Blender 版本，main 可能面向尚未发布的版本。仓库 CI 会验证导出并比较导入导出往返结果；格式合法的文件仍可能在目标引擎呈现不同效果，需检查实际导入。

标签: `Blender` · `glTF` · `GLB` · `Asset pipeline` · `Roundtrip validation`. 资料审阅日期: 2026-10-19. 延伸阅读: [技术说明](https://github.com/KhronosGroup/glTF-Blender-IO/blob/main/Technical.md) · [GameMap：资产有效性与运行时保真度](https://github.com/OpenEnvision/GameMap/blob/main/docs/assets/validation.md#1-validate-a-portable-asset-without-confusing-format-validity-with-fidelity)

**[Hunyuan3D 2.0](https://github.com/Tencent-Hunyuan/Hunyuan3D-2)**

2.0 流程用 Hunyuan3D-DiT 生成形状，再用 Hunyuan3D-Paint 生成网格纹理，支持 GLB、OBJ 导出和 Blender 插件，采用腾讯混元 3D 2.0 专用社区许可。独立的 2.1 版本增加 PBR 纹理流程和训练代码。拓扑、LOD、绑定、碰撞、运行性能及各版本条款仍需按游戏流程核查。

标签: `Image-to-3D` · `Mesh` · `Textures` · `Blender`. 资料审阅日期: 2026-10-18. 延伸阅读: [2.0 论文](https://arxiv.org/abs/2501.12202) · [2.1 仓库](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1) · [2.0 许可](https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/main/LICENSE)

**[TRELLIS](https://github.com/microsoft/TRELLIS)**

将图像或文本输入解码为多种 3D 表示，官方示例支持带纹理 GLB 导出与简化。传统游戏资产流程主要使用网格分支，高斯与辐射场输出本身不包含可用的碰撞、动画或玩法逻辑。

标签: `Image-to-3D` · `Text-to-3D` · `GLB` · `Structured Latents`. 资料审阅日期: 2026-10-18. 延伸阅读: [论文](https://arxiv.org/abs/2412.01506)

**[TripoSR](https://github.com/VAST-AI-Research/TripoSR)**

使用 LRM 风格的前馈重建，公开代码、预训练模型与演示，将图像转为可导出的物体网格。重点是单个物体，隐藏表面、拓扑和游戏性能需后续处理，不是完整场景或可玩游戏生成器。

标签: `Image-to-3D` · `Reconstruction` · `Mesh` · `Prototype assets`. 资料审阅日期: 2026-10-18.

**[Rigs of Rods](https://github.com/RigsOfRods/rigs-of-rods)**

模拟卡车、飞机、船只等载具的实时结构形变与物理受力。

标签: `cpp` · `physics` · `soft-body` · `sandbox` · `multiplayer` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/RigsOfRods/rigs-of-rods). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Xonotic](https://github.com/xonotic/xonotic)**

基于 DarkPlaces 引擎打造，提供多种经典与创新多人竞技模式。

标签: `cpp` · `3d` · `fps` · `arena` · `multiplayer` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/xonotic/xonotic). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[AssaultCube](https://github.com/assaultcube/ac)**

基于 CUBE 引擎构建，在低配设备上仍可流畅运行快节奏战术枪战。

标签: `cpp` · `3d` · `fps` · `multiplayer` · `zlib` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/assaultcube/ac). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Terasology](https://github.com/movingblocks/terasology)**

支持可插拔玩法模块，涵盖生存、建造、解谜与奇幻冒险模式。

标签: `java` · `3d` · `voxel` · `sandbox` · `apache-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/movingblocks/terasology). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[0 A.D.](https://github.com/0ad/0ad)**

精细还原多个古代文明的建筑、兵种、海陆作战与经济采集循环。

标签: `cpp` · `javascript` · `3d` · `rts` · `historical` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/0ad/0ad). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Colobot: Gold Edition](https://github.com/colobot/colobot)**

玩家使用类 C++/Java 语言为殖民机器人编写采矿、防御与探索程序。

标签: `cpp` · `3d` · `rts` · `programming-game` · `educational` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/colobot/colobot). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Stunt Rally 2](https://github.com/stuntrally/stuntrally)**

内置轨道编辑器，支持分屏多人与多种地形驾驶物理挑战。

标签: `cpp` · `ogre` · `3d` · `racing` · `track-editor` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/stuntrally/stuntrally). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[OpenDungeons](https://github.com/OpenDungeons/OpenDungeons)**

玩家挖掘巢穴、布置陷阱并指挥地下生物抵御入侵的英雄。

标签: `cpp` · `ogre` · `3d` · `rts` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/OpenDungeons/OpenDungeons). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[VDrift](https://github.com/VDrift/vdrift)**

主打拟真车辆动力学、多种路面附着力与社区自制车辆和赛道。

标签: `cpp` · `3d` · `racing` · `simulation` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/VDrift/vdrift). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Stunt Rally 3](https://github.com/stuntrally/stuntrally3)**

在二代基础上全面升级渲染管线、地形系统与 40 种外星地貌。

标签: `cpp` · `ogre-next` · `vulkan` · `3d` · `racing` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/stuntrally/stuntrally3). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Armagetron Advanced (Retrocycles)](https://github.com/ArmagetronAd/armagetronad)**

围绕高速光墙围堵与急转策略展开紧张刺激的在线对抗。

标签: `cpp` · `3d` · `multiplayer` · `arcade` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ArmagetronAd/armagetronad). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Lugaru HD](https://github.com/WolfireGames/lugaru)**

以兔子战士为核心，展现流畅的格斗反击系统与立体地形战斗。

标签: `cpp` · `3d` · `action` · `combat` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/WolfireGames/lugaru). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Speed Dreams](https://github.com/argos-research/speed-dreams)**

从 TORCS 演化而来，广泛用于个人竞速体验与自动驾驶算法研究。

标签: `cpp` · `3d` · `racing` · `simulation` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/argos-research/speed-dreams). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Overgrowth](https://github.com/WolfireGames/overgrowth)**

以物理驱动的流畅近战、跑酷机动与程序化动画系统著称。

标签: `cpp` · `3d` · `action` · `martial-arts` · `apache-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/WolfireGames/overgrowth). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[FlightGear](https://github.com/FlightGear/flightgear)**

支持数百款开源机型、实时气象模拟与跨平台桌面飞行体验。

标签: `cpp` · `3d` · `flight-simulator` · `simulation` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/FlightGear/flightgear). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Trigger Rally Online Edition](https://github.com/CodeArtemis/TriggerRally)**

无需安装即可在网页端驰骋多条赛道并保存自定义成绩。

标签: `javascript` · `html5` · `racing` · `arcade` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/CodeArtemis/TriggerRally). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Vega Strike](https://github.com/vegastrike/Vega-Strike-Engine-Source)**

支持多派系经济演进、飞船升级与自由沙盒任务探索。

标签: `cpp` · `opengl` · `space-sim` · `3d` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/vegastrike/Vega-Strike-Engine-Source). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[BZFlag](https://github.com/BZFlag-Dev/bzflag)**

主打夺旗、团队死斗与丰富的特殊能力旗帜道具机制。

标签: `cpp` · `opengl` · `3d` · `multiplayer` · `tank` · `lgpl-2.1` · `mpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/BZFlag-Dev/bzflag). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[AstroMenace](https://github.com/viewizard/astromenace)**

玩家在关卡间自由定制护盾、推进器与多类型武器阵列。

标签: `cpp` · `sdl2` · `3d` · `shmup` · `space` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/viewizard/astromenace). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Warfork (Qfusion Engine)](https://github.com/TeamForbiddenLLC/warfork-qfusion)**

注重连跳机动与精准枪法，并在 Steam 平台持续运营社区服。

标签: `cpp` · `3d` · `fps` · `arena-shooter` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/TeamForbiddenLLC/warfork-qfusion). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Smokin' Guns](https://github.com/smokin-guns/SmokinGuns)**

融合银行劫案、牛仔决斗与经典复古武器换弹手感。

标签: `c` · `ioquake3` · `3d` · `fps` · `western` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/smokin-guns/SmokinGuns). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Standard of Iron](https://github.com/djeada/Standard-of-Iron)**

聚焦古代冷兵器军阵调度、士气系统与历史战役推演。

标签: `cpp` · `qt6` · `opengl` · `rts` · `historical` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/djeada/Standard-of-Iron). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[HexGL](https://github.com/BKcore/HexGL)**

展现早期现代网页 3D 渲染与高速飞驰的视觉张力。

标签: `javascript` · `webgl` · `threejs` · `racing` · `3d` · `browser-game` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/BKcore/HexGL). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Nanosaur (Source Port)](https://github.com/jorio/nanosaur)**

官方源码公开后适配现代系统，保留经典的恐龙蛋救援任务。

标签: `c` · `sdl` · `3d` · `action` · `classic` · `pangea` · `cc-by-nc-sa-4.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jorio/nanosaur). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Cro-Mag Rally (Source Port)](https://github.com/jorio/CroMagRally)**

现代跨平台移植版完整还原搞笑武器道具与复古赛道风格。

标签: `c` · `sdl` · `3d` · `racing` · `kart` · `split-screen` · `cc-by-nc-sa-4.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jorio/CroMagRally). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[UFO: Alien Invasion](https://github.com/ufoaiorg/ufoai)**

融合基地建设、科技逆向研究与网格化外星人清剿战斗。

标签: `c` · `cpp` · `3d` · `tactical-strategy` · `turn-based` · `sci-fi` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ufoaiorg/ufoai). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Nemesis](https://github.com/IceCreamYou/Nemesis)**

在网页端实现即开即玩的 3D 场景移动与射击对抗。

标签: `javascript` · `threejs` · `webgl` · `3d` · `fps` · `browser-game` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/IceCreamYou/Nemesis). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Nanosaur II: Hatchling (Source Port)](https://github.com/jorio/Nanosaur2)**

修复现代操作系统兼容性，保留流畅空战与收集玩法。

标签: `c` · `sdl3` · `3d` · `action` · `split-screen` · `cc-by-nc-sa-4.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jorio/Nanosaur2). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bugdom (Source Port)](https://github.com/jorio/bugdom)**

以昆虫微观世界为舞台，融合探索、跳跃与解谜动作体验。

标签: `c` · `sdl` · `3d` · `platformer` · `adventure` · `pangea` · `cc-by-nc-sa-4.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jorio/bugdom). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Otto Matic (Source Port)](https://github.com/jorio/OttoMatic)**

适配 macOS、Windows 与 Linux，重现经典的复古外星拯救冒险。

标签: `c` · `sdl` · `3d` · `platformer` · `sci-fi` · `pangea` · `cc-by-nc-sa-4.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jorio/OttoMatic). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[TORCS (The Open Racing Car Simulator)](https://github.com/jeremybennett/torcs)**

兼顾可玩赛道竞速与机器人车手 API 接口扩展。

标签: `cpp` · `3d` · `racing` · `simulator` · `ai-bots` · `gpl` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jeremybennett/torcs). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Nexuiz Classic](https://github.com/smlinux/nexuiz)**

基于 DarkPlaces 引擎构建，在开源 FPS 发展史上具有重要地位。

标签: `c` · `3d` · `fps` · `arena-shooter` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/smlinux/nexuiz). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Extreme Tux Racer](https://github.com/drodin/extremetuxracer)**

主打冰道漂移、鱼类收集与多地形计时挑战。

标签: `cpp` · `3d` · `racing` · `arcade` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/drodin/extremetuxracer). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Angband 3D / YASD 3D](https://github.com/ThunderbearStudios/angband3d)**

在浏览器中以立体视角重塑传统回合制地牢探险体验。

标签: `web` · `pwa` · `3d` · `roguelike` · `angband` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ThunderbearStudios/angband3d). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Resseract](https://github.com/mbitsnbites/resseract)**

采用 CMake 构建管线，主打高速身法与社区地图对战。

标签: `cpp` · `sdl2` · `opengl` · `3d` · `fps` · `map-editor` · `zlib` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/mbitsnbites/resseract). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Orbiter Space Flight Simulator](https://github.com/orbitersim/orbiter)**

支持真实轨道力学、星际航行任务与丰富的社区航天器插件。

标签: `cpp` · `3d` · `space-sim` · `orbital-mechanics` · `simulation` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/orbitersim/orbiter). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Bugdom 2](https://github.com/jorio/Bugdom2)**

保留原作关卡与角色魅力，并适配现代桌面系统与图形后端。

标签: `c` · `sdl3` · `3d` · `platformer` · `action` · `cc-by-nc-sa-4.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jorio/Bugdom2). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Pink Pony](https://github.com/ginkgo/pink-pony)**

采用类似 Tron 的轨迹围堵规则，支持本地多人竞技与自定义地图。

标签: `cpp` · `opengl` · `3d` · `racing` · `arcade` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ginkgo/pink-pony). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[OrthoRobot](https://github.com/Stabyourself/orthorobot)**

玩家通过改变观察角度打通看似断开的路径，完成空间错觉谜题。

标签: `lua` · `love2d` · `puzzle` · `orthographic` · `3d` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Stabyourself/orthorobot). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Moonlit Moat](https://github.com/WaySel-org/moonlit-moat)**

结合现代 WebGL 管线与复古字符视觉风格，提供轻量即开即玩的战斗体验。

标签: `javascript` · `threejs` · `webgl` · `ascii` · `rpg` · `browser-game` · `ai-built` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/WaySel-org/moonlit-moat). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Billy Frontier](https://github.com/jorio/BillyFrontier)**

基于现代图形与音频接口重新构建，支持多操作系统运行。

标签: `c` · `sdl` · `3d` · `arcade` · `western` · `cc-by-nc-sa-4.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jorio/BillyFrontier). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Smash Friends (2.5D Platform Fighter)](https://github.com/TahashiburRahman/2.5D-smashfrnds-game)**

支持本地与局域网多人对战，拥有完整的连招、击飞与场地互动机制。

标签: `gdscript` · `godot` · `2.5d` · `fighting` · `multiplayer` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/TahashiburRahman/2.5D-smashfrnds-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[TripleMatch](https://github.com/sidhant947/TripleMatch)**

提供立体空间视角下的匹配消除玩法与简洁源码结构。

标签: `3d` · `puzzle` · `tile-matching` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/sidhant947/TripleMatch). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[YARG (Yet Another Rhythm Game)](https://github.com/YARC-Official/YARG)**

采用 Unity 开发并支持多种外设控制器与自定义歌曲引擎。

标签: `csharp` · `unity` · `3d` · `rhythm` · `music-game` · `lgpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/YARC-Official/YARG). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Warsow (Qfusion)](https://github.com/Warsow/qfusion)**

基于 Qfusion 引擎开发，以极限机动技巧与竞技节奏闻名。

标签: `c` · `cpp` · `3d` · `fps` · `arena-shooter` · `esports` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Warsow/qfusion). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Celeste 64: Fragments of the Mountain](https://github.com/EXOK/Celeste64)**

采用 C# 与复古低模美术风格，短小精悍且手感扎实，完整开放源码。

标签: `csharp` · `3d-platformer` · `indie` · `exok` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/EXOK/Celeste64). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Missile Game](https://github.com/bwhmather/missile-game)**

考验高速飞行中的障碍预判与瞬时转向控制。

标签: `javascript` · `svg` · `3d` · `arcade` · `reflex` · `agpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/bwhmather/missile-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[CoreBreach](https://github.com/core-code/CoreBreach)**

包含多条高差起伏的科幻赛道与流畅的速度感表现。

标签: `objective-c` · `c` · `3d` · `racing` · `anti-gravity` · `gpl-2.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/core-code/CoreBreach). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Black Shades](https://github.com/dlh/blackshades)**

玩家扮演拥有超能力的保镖，在低模都市中实时保护目标。

标签: `cpp` · `sdl3` · `opengl` · `3d-shooter` · `udevgame` · `gpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/dlh/blackshades). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[xx142-b2.exe](https://github.com/js13kGames/xx142-b2exe)**

结合光影氛围渲染与空间机关破解，展现高质量 WebGL 微型作品。

标签: `javascript` · `webgl` · `js13k` · `puzzle` · `action` · `award-winner` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/xx142-b2exe). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[MINIPUNK](https://github.com/js13kGames/minipunk)**

由 Cody Ebberson 在 13KB 限制内构建流畅的 3D 城市场景与战斗。

标签: `javascript` · `3d` · `voxel` · `action` · `cyberpunk` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/js13kGames/minipunk). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[404kph](https://github.com/jaburns/js13k2020)**

以极少代码实现高速弯道漂移、视觉冲击与赛道计时挑战。

标签: `typescript` · `glsl` · `3d` · `racing` · `js13k` · `award-winner` · `2020` · `mit` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/jaburns/js13k2020). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Celestia](https://github.com/CelestiaProject/Celestia)**

结合真实天体星表与高自由度镜头导航，兼顾天文探索与科普展示。

标签: `3d` · `space` · `simulation` · `opengl` · `cpp` · `astronomy`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/CelestiaProject/Celestia). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Open Golf](https://github.com/mgerdes/Open-Golf)**

代码精简依赖少，同时支持桌面与 Web 平台流畅击球。

标签: `3d` · `sports` · `golf` · `c` · `cross-platform` · `original`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/mgerdes/Open-Golf). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Visual Pinball](https://github.com/vpinball/vpinball)**

拥有活跃的社区原创弹珠台生态与拟真物理引擎。

标签: `3d` · `pinball` · `simulation` · `vr` · `cpp` · `editor`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/vpinball/vpinball). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[FoFiX (Frets on Fire X)](https://github.com/fofix/fofix)**

可高度定制主题与难度，兼容广泛的社区自制曲谱格式。

标签: `rhythm` · `music` · `multiplayer` · `python` · `3d`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/fofix/fofix). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[pooltool](https://github.com/ekiefl/pooltool)**

强调刚体旋转、击球杆法与台呢摩擦的精细物理建模。

标签: `3d` · `billiards` · `physics` · `simulation` · `python` · `original`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/ekiefl/pooltool). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[CitySim.js](https://github.com/dgreenheck/simcity-threejs-clone)**

直接打开网页即可体验交互式 3D 规划建造与实时模拟反馈。

标签: `3d` · `city-builder` · `threejs` · `webgl` · `browser` · `mit`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/dgreenheck/simcity-threejs-clone). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Amnesia: A Machine for Pigs](https://github.com/FrictionalGames/AmnesiaAMachineForPigs)**

基于 HPL2 引擎并以 CMake 支持 Linux、macOS 与 Windows，官方仓库以 GPL-3.0 发布完整游戏源码（需自备商业版资产）。

标签: `horror` · `adventure` · `first-person` · `3d` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/FrictionalGames/AmnesiaAMachineForPigs). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Koil](https://github.com/tsoding/koil)**

由 Tsoding 使用 C3、TypeScript 和 Node.js 制作，以 MIT 许可探索经典伪 3D 渲染性能与自定义多人网络。

标签: `raycasting` · `multiplayer` · `browser` · `typescript` · `c3` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/tsoding/koil). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Gameplay Football](https://github.com/BazkieBumpercar/GameplayFootball)**

以 Unlicense 释出至公有领域，支持自定义阵型、流畅的角色动画混合与本地多人对战。

标签: `sports` · `soccer` · `simulation` · `3d` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/BazkieBumpercar/GameplayFootball). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Rhythia](https://github.com/Rhythia/Client)**

作为 Sound Space Plus 的活跃重写版本，Rhythia 以 AGPL-3.0 提供自定义谱面、高精度输入追踪与跨平台桌面支持。

标签: `rhythm` · `aim` · `3d` · `godot` · `csharp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Rhythia/Client). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Server Survival](https://github.com/pshenok/server-survival)**

使用 Three.js 开发，将负载均衡、数据库、缓存与防火墙防御机制转化为互动式 3D 策略玩法。

标签: `tower-defense` · `strategy` · `threejs` · `webgl` · `browser` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pshenok/server-survival). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Delver](https://github.com/Interrupt/delverengine)**

结合随机地下城、永久死亡搜刮与快节奏复古近战/魔法战斗；代码以 zlib 开源，商业资产仍为专有。

标签: `roguelike` · `first-person` · `dungeon-crawler` · `java` · `libgdx` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Interrupt/delverengine). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Vangers](https://github.com/KranX/Vangers)**

由 KranX 维护的官方 GPL-3.0 源码发布版本；包含 CC-BY-SA-4.0 的 Fostral 世界数据，完整游戏数据需配合商业版使用。

标签: `racing` · `rpg` · `voxel` · `sci-fi` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/KranX/Vangers). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Backdooms](https://github.com/Kuberwastaken/backdooms)**

自包含的开源网页游戏，以 MIT 许可探索极限压缩与程序化光线投射技术。

标签: `fps` · `size-coding` · `browser` · `liminal` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Kuberwastaken/backdooms). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Perimeter](https://github.com/KD-lab-Open-Source/Perimeter)**

以 GPL-3.0 开源并由社区持续维护，提供面向现代系统的跨平台构建。

标签: `rts` · `strategy` · `terraforming` · `sci-fi` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/KD-lab-Open-Source/Perimeter). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Chase Whisply](https://github.com/tvbarthel/ChaseWhisplyProject)**

包含任务、排行、战利品掉落、合成、背包与成就系统，以 Beerware 许可发布的早期移动端 AR 动作游戏。

标签: `ar` · `fps` · `android` · `java` · `mobile` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/tvbarthel/ChaseWhisplyProject). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[3D Hartwig Chess Set](https://github.com/juliangarnier/3d-hartwig-chess-set)**

无需厚重的 WebGL 框架，即可呈现流畅的旋转棋盘视角与克制的极简美学。

标签: `chess` · `board-game` · `css3d` · `browser` · `javascript` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/juliangarnier/3d-hartwig-chess-set). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Little Big Adventure 2 Classic](https://github.com/2point21/lba2-classic)**

由 2point21 发布以保存这一经典科幻/奇幻冒险引擎；原始游戏资产仍为专有版权。

标签: `action-adventure` · `classic` · `3d` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/2point21/lba2-classic). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[MechaHamster](https://github.com/google/mechahamster)**

由 Google 基于 Unity 开发，支持移动端与 Daydream VR、云端关卡分享和排行榜，采用 Apache-2.0 许可（已于 2023 年 2 月归档）。

标签: `3d` · `puzzle` · `level-editor` · `unity` · `mobile` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/google/mechahamster). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Little Big Adventure 1 Classic](https://github.com/2point21/lba1-classic)**

由 2point21 与 LBA2 一同发布，用于游戏保存与现代社区移植；原始游戏资产仍为专有版权。

标签: `action-adventure` · `classic` · `isometric` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/2point21/lba1-classic). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Pie Noon](https://github.com/google/pienoon)**

由 Google Fun Propulsion Labs 用 C++ 开发，支持 Android、Android TV 与桌面端，采用 Apache-2.0 许可（已于 2022 年 7 月归档）。

标签: `party` · `multiplayer` · `3d` · `arcade` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/google/pienoon). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Zooshi](https://github.com/google/zooshi)**

由 Google 使用 C++ 开发，支持 Android 与 Google Cardboard VR，采用 Apache-2.0 许可（已于 2022 年 9 月归档）。

标签: `arcade` · `3d` · `vr` · `android` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/google/zooshi). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Captain Blood](https://github.com/storm-devs/captain-blood)**

由 Storm Devs 于 2022 年 11 月以 GPL-3.0 发布引擎源码，包含剑术近战与海战玩法。

标签: `action-adventure` · `hack-and-slash` · `pirate` · `3d` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/storm-devs/captain-blood). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[System Shock (PowerMac GPL Source)](https://github.com/NightDive-Studio/shockmac)**

包含完整的历史级引擎与关卡交互代码，具有重要游戏史研究价值。

标签: `immersive-sim` · `fps` · `rpg` · `sci-fi` · `c` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/NightDive-Studio/shockmac). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Ballistica (BombSquad)](https://github.com/efroemling/ballistica)**

提供高辨识度的布娃娃物理爆破玩法、本地/网络联机与模组支持。

标签: `party` · `physics` · `multiplayer` · `3d` · `cpp` · `python` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/efroemling/ballistica). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Aleph One (Marathon)](https://github.com/Aleph-One-Marathon/alephone)**

支持高分辨率渲染、宽屏适配、联机对战与大量社区原创战役。

标签: `fps` · `sci-fi` · `classic` · `multiplayer` · `cpp` · `lua` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Aleph-One-Marathon/alephone). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Skin Deep](https://github.com/blendogames/SkinDeep)**

以系统化潜行、零重力飞船救援与幽默细节著称。

标签: `immersive-sim` · `stealth` · `fps` · `3d` · `steam` · `cpp` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/blendogames/SkinDeep). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[BetterSpades](https://github.com/xtreme8000/BetterSpades)**

使用 C 语言打造轻量化体素地形破坏与团队夺旗射击体验。

标签: `fps` · `voxel` · `multiplayer` · `c` · `opengl` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/xtreme8000/BetterSpades). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Helium Rain](https://github.com/strangergwenn/HeliumRain)**

玩家在星系间经营船队、规划航线并指挥实时 3D 太空海战。

标签: `space-sim` · `trading` · `combat` · `ue4` · `steam` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/strangergwenn/HeliumRain). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[SCP - Containment Breach](https://github.com/Regalis11/scpcb)**

在程序化收容设施中躲避异常收容物并结合眨眼机制制造紧张压迫感。

标签: `horror` · `survival` · `procedural` · `blitz3d` · `first-person` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Regalis11/scpcb). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Emergence](https://github.com/Leafwing-Studios/Emergence)**

围绕信息素路径、生物协作与有机生态循环展开模拟。

标签: `strategy` · `factory-builder` · `rust` · `bevy` · `simulation` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Leafwing-Studios/Emergence). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Tribal Trouble](https://github.com/sunenielsen/tribaltrouble)**

提供幽默轻松的美术风格与经典的采集建造作战循环。

标签: `rts` · `strategy` · `3d` · `java` · `classic` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/sunenielsen/tribaltrouble). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Hotfix](https://github.com/sdrdis/hotfix)**

以极简机制和紧凑关卡呈现流畅的网页端独立游戏体验。

标签: `action` · `unity` · `csharp` · `game-off-winner` · `3d` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/sdrdis/hotfix). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Astral Shipwright](https://github.com/strangergwenn/AstralShipwright)**

由《Helium Rain》作者推出，强调船体拼装与牛顿力学驾驶。

标签: `space-sim` · `shipbuilding` · `ue5` · `steam` · `simulation` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/strangergwenn/AstralShipwright). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[TabletopTavern](https://github.com/Memori-Studios/TabletopTavern)**

提供地图展示、棋子交互与轻量在线联机体验。

标签: `indie` · `unity` · `csharp` · `tabletop` · `3d` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Memori-Studios/TabletopTavern). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Allegiance](https://github.com/FreeAllegiance/Allegiance)**

由微软开源、社区长期维护，强调团队战术协同与基地推进。

标签: `rts` · `space-sim` · `multiplayer` · `3d` · `classic` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/FreeAllegiance/Allegiance). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Samogonki (Moonshine Runners)](https://github.com/KD-lab-Open-Source/Samogonki)**

由 K-D Lab 开源，提供独特的异星赛道美学与武器对抗机制。

标签: `racing` · `arcade` · `combat` · `sdl3` · `steam` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/KD-lab-Open-Source/Samogonki). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Anarch](https://github.com/szymor/anarch)**

零外部依赖、纯 C 语言实现，可在极低配置设备甚至浏览器上流畅运行。

标签: `fps` · `raycasting` · `cc0` · `retro` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/szymor/anarch). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Cylindrix](https://github.com/hyperlogic/cylindrix)**

独特的曲面空间视角与快节奏团队攻防玩法极具辨识度。

标签: `3d` · `combat` · `arcade` · `retro` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/hyperlogic/cylindrix). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[PewPew3D](https://github.com/tsoding/pewpew3d)**

以清爽几何渲染与轻量级源码展示原生 3D 游戏开发过程。

标签: `3d` · `shooter` · `raylib` · `arcade` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/tsoding/pewpew3d). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Babylon.js Hide and Seek](https://github.com/colyseus/babylonjs-hide-and-seek)**

完整演示权威服务端状态同步、3D 角色控制与浏览器多人大厅。

标签: `babylonjs` · `colyseus` · `multiplayer` · `3d` · `mit` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/colyseus/babylonjs-hide-and-seek). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Deserted Island Demo (WebGPU)](https://github.com/SamG-Coder/DesertedIslandDemo)**

展示浏览器下一代图形 API 的水面、光照、地形与实时渲染能力。

标签: `webgpu` · `3d` · `first-person` · `mit` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/SamG-Coder/DesertedIslandDemo). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Spookyball](https://github.com/toji/spookyball)**

由 toji 打造，展示现代 WebGPU 光影、粒子渲染与流畅的浏览器物理反馈。

标签: `webgpu` · `breakout` · `arcade` · `browser` · `mit` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/toji/spookyball). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[pmndrs Racing Game](https://github.com/pmndrs/racing-game)**

展示现代 WebGL 物理驾驶、车辆悬架调校与高质量浏览器 3D 渲染管线。

标签: `threejs` · `react-three-fiber` · `3d` · `racing` · `webgl` · `browser-game` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/pmndrs/racing-game). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Egregoria](https://github.com/Uriopass/Egregoria)**

注重流畅的道路规划、物流供应链与大规模市民日常出行模拟。

标签: `rust` · `3d` · `city-builder` · `simulation` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Uriopass/Egregoria). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Barony](https://github.com/TurningWheel/Barony)**

融合潜行、魔法、近战格挡与硬核陷阱机制，支持单人与多人联机探险。

标签: `cpp` · `3d` · `roguelike` · `voxel` · `coop` · `dungeon-crawler` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/TurningWheel/Barony). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Oolite](https://github.com/OoliteProject/oolite)**

拥有庞大的扩展包（OXP）生态，可在跨平台桌面端自由驰骋银河系。

标签: `objective-c` · `3d` · `space` · `trading` · `modding` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/OoliteProject/oolite). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Red Eclipse](https://github.com/redeclipse/base)**

主打飞檐走壁、喷气滑行机动与内置多人协同实时关卡编辑器。

标签: `cpp` · `3d` · `fps` · `parkour` · `map-editor` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/redeclipse/base). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Meridian 59](https://github.com/Meridian59/Meridian59)**

保留经典奇幻网游社交、派系政治与法术系统，并支持现代硬件运行。

标签: `mmorpg` · `3d` · `classic` · `cpp` · `multiplayer` · `open-source`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Meridian59/Meridian59). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Neverball](https://github.com/Neverball/neverball)**

内置上百个挑战关卡与同引擎迷你高尔夫模式 Neverputt。

标签: `c` · `3d` · `physics` · `arcade` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/Neverball/neverball). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[GlPortal](https://github.com/GlPortal/glPortal)**

基于现代 C++ 与 OpenGL 构建，探索物理动量传递与关卡设计。

标签: `open-source` · `game`. 资料审阅日期: 2026-12-21.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/GlPortal/glPortal). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[Meshy API](https://docs.meshy.ai/en)**

官方动画角色流程把参考图转成带纹理、骨骼和待机、跳跃、攻击片段的角色，输出 GLB 和 FBX；动画阶段使用 Meshy 动作库。API 绑定更适合肢体清晰分离的标准带纹理双足角色。生成资产仍需引擎导入、碰撞、控制与性能检查；公开 cookbook 提供的是资产示例，而非完整玩法。

标签: `Image-to-3D` · `Rigging` · `Character animation` · `GLB` · `FBX` · `Commercial service`. 资料审阅日期: 2026-10-18. 延伸阅读: [绑定要求](https://docs.meshy.ai/en/api/rigging)

- **演示 · 交互式:** [3D 资产工作区](https://www.meshy.ai/workspace). 托管的生成与动画工作区；生成资产需要账户访问权限。这不是可玩游戏。
- **源码 · 示例:** [Cookbook 示例源码](https://github.com/meshy-dev/meshy-cookbook). 公开的资产生成配方，不是 Meshy 模型源码或完整游戏项目。
- **教程 · 教程:** [从图像到动画角色](https://www.meshy.ai/developers/cookbook/recipes/animate-3d-character/). 官方指南，含参考文件、Python 和 TypeScript 示例及 GLB/FBX 输出。API 访问消耗积分。

**[HY-Motion 1.0](https://github.com/Tencent-Hunyuan/HY-Motion-1.0)**

腾讯文生动作模型提供 CLI 推理、本地 Gradio 可视化和托管演示，输出可作为动画流程输入并重定向到目标角色。文档列出非人形动作、多角色交互、无缝循环和原地动画等限制；发布内容不是可控制角色或完整游戏。专用许可排除欧盟、英国和韩国，并限制利用作品或输出改进 HY-Motion 及其衍生之外的 AI 模型。采用前检查完整条款与商业使用门槛。

标签: `Text-to-motion` · `Skeletal animation` · `Humanoid` · `Model weights` · `Local inference`. 资料审阅日期: 2026-10-18. 延伸阅读: [官方项目](https://hunyuan.tencent.com/motion) · [模型权重](https://huggingface.co/tencent/HY-Motion-1.0) · [HY-Motion 社区许可](https://github.com/Tencent-Hunyuan/HY-Motion-1.0/blob/master/License.txt)

- **演示 · 交互式:** [交互式动作演示](https://huggingface.co/spaces/tencent/HY-Motion-1.0). 官方文本转动作模型界面；是动作预览，而非可玩玩法。托管服务的可用性可能变化。
- **源码 · 模型:** [动作实现源码](https://github.com/Tencent-Hunyuan/HY-Motion-1.0). 公开的推理与可视化实现，权重通过独立链接提供；不含完整游戏项目。
- **教程 · 教程:** [安装与动作工作流](https://github.com/Tencent-Hunyuan/HY-Motion-1.0/blob/master/README.md). 官方设置、CLI 推理、本地 UI 和提示编写指南。本地执行需要文档所述 GPU 资源。

**[ActorCore AccuRIG](https://actorcore.reallusion.com/auto-rig/accurig)**

在角色上放置并调整关节标记，用测试姿势观察肩部和手指是否扭曲，再将绑定好的 FBX 导入目标引擎制作动画。

标签: `Character rigging` · `Skeletons` · `Skinning` · `FBX`. 资料审阅日期: 2026-12-03. 延伸阅读: [Rigging and export workflow](https://www.reallusion.com/auto-rig/accurig/)

**[Cascadeur](https://cascadeur.com/)**

先确定起跳和落地姿势，再检查重心轨迹与脚部接触。把调整后的动作放进游戏，对照角色控制器检查起跳时机和落地节奏。

标签: `Character animation` · `Keyframes` · `Mocap cleanup` · `Physics`. 资料审阅日期: 2026-12-03.

**[Material Maker](https://www.materialmaker.org/)**

用同一套图案驱动地砖的颜色、凹凸和粗糙度。选择 Godot、Unity 或 Unreal 的导出预设，再在关卡灯光下检查材质效果。

标签: `Procedural materials` · `PBR` · `Node graph` · `Open source`. 资料审阅日期: 2026-12-03. 延伸阅读: [源码仓库](https://github.com/RodZill4/material-maker)

**[MeshLab](https://www.meshlab.net/)**

检查道具网格中重复的面和游离几何体，再制作低面数副本。导入游戏场景前，对照原模型检查轮廓和法线。

标签: `Mesh cleanup` · `Decimation` · `Geometry` · `Open source`. 资料审阅日期: 2026-12-03. 延伸阅读: [源码仓库](https://github.com/cnr-isti-vclab/meshlab)

**[Adobe Substance 3D Painter](https://www.adobe.com/products/substance3d/apps/painter.html)**

为已展开 UV 的道具烘焙网格贴图，分层绘制金属漆面和边缘磨损，再按目标引擎材质输入所需的预设导出整套纹理。

标签: `Texture painting` · `PBR` · `Mesh maps` · `Baking`. 资料审阅日期: 2026-12-03.

**[JustRigIt](https://github.com/SuddleMercury/justrigit)**

固定包版本 0.3.0，仓库文档声明 AGPL-3.0-or-later，描述自动绑骨、动作重定向、地面约束及 GEM-X 捕捉。作者注明 GLB 导出与 Unity 导入所需 glTFast；未独立验证引擎兼容性和动作质量。仓库许可不代表第三方依赖或模型权重许可。未安装或访问模型、资产、音视频。

标签: `Rigging` · `Retargeting` · `Animation` · `GLB`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/SuddleMercury/justrigit/tree/144ff20a1f6163812c6cc2cd7042a8b1eebdc732) · [Pinned project documentation](https://github.com/SuddleMercury/justrigit/blob/144ff20a1f6163812c6cc2cd7042a8b1eebdc732/README.md) · [Pinned repository license](https://github.com/SuddleMercury/justrigit/blob/144ff20a1f6163812c6cc2cd7042a8b1eebdc732/LICENSE) · [固定版本的包清单](https://github.com/SuddleMercury/justrigit/blob/144ff20a1f6163812c6cc2cd7042a8b1eebdc732/package.json)

**[GameAssetTools](https://github.com/Z1rkTi3/GameAssetTools)**

固定 MIT 0.4.0 文档记录组件锁、静态网格导出、精灵取景及共享配方校验。作者报告 2026 年 9 月 14 日 Windows / Blender 5.2 LTS 下 141 项测试，包含 Python 与 Blender 测试组；未独立复现。README 说明尚未实现骨骼动画流程、LOD 和碰撞生成。未执行包或脚本。

标签: `Blender` · `Procedural assets` · `GLB` · `Sprite export`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/Z1rkTi3/GameAssetTools/tree/80a6e8f2092f269f83ad83549c8b34e78b8feaab) · [Pinned project documentation](https://github.com/Z1rkTi3/GameAssetTools/blob/80a6e8f2092f269f83ad83549c8b34e78b8feaab/README.md) · [Pinned repository license](https://github.com/Z1rkTi3/GameAssetTools/blob/80a6e8f2092f269f83ad83549c8b34e78b8feaab/LICENSE) · [Pinned implementation](https://github.com/Z1rkTi3/GameAssetTools/blob/80a6e8f2092f269f83ad83549c8b34e78b8feaab/docs/verification.md)

**[Kimodo MCP & Motion Studio](https://github.com/jon-jc/kimodo-mcp)**

固定 MIT 包清单标注 0.1.0，具有独立 MCP、worker 和 studio 入口。README 描述任务记录、候选检查、动作诊断和 Blender/Unreal 交接。需另行配置模型、资产和编辑器；未独立验证动作保真、集成、权利或运行。演示角色未随仓库重新分发。未获取权重、视频或安装包。

标签: `Motion generation` · `Animation QA` · `MCP` · `Blender` · `Unreal Engine`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/jon-jc/kimodo-mcp/tree/3afd7934c2ef9f1b0b8490f06e5334dd0e55fbd3) · [Pinned project documentation](https://github.com/jon-jc/kimodo-mcp/blob/3afd7934c2ef9f1b0b8490f06e5334dd0e55fbd3/README.md) · [Pinned repository license](https://github.com/jon-jc/kimodo-mcp/blob/3afd7934c2ef9f1b0b8490f06e5334dd0e55fbd3/LICENSE) · [Pinned implementation](https://github.com/jon-jc/kimodo-mcp/blob/3afd7934c2ef9f1b0b8490f06e5334dd0e55fbd3/pyproject.toml)

**[Mojulo](https://github.com/zombico/mojulo)**

固定 Apache-2.0 README 描述参数化程序世界、角色资产与导出边界。安全政策注明仅当前 3.x 次版本获得修复，旧版本不维护且有已知问题。未独立验证导出及可复现性声明，未安装、运行或生成内容。

标签: `Procedural generation` · `3D worlds` · `MCP` · `Engine export`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/zombico/mojulo/tree/33bfcca60649096c29784ab57d3e294a92470556) · [Pinned project documentation](https://github.com/zombico/mojulo/blob/33bfcca60649096c29784ab57d3e294a92470556/README.md) · [Pinned repository license](https://github.com/zombico/mojulo/blob/33bfcca60649096c29784ab57d3e294a92470556/LICENSE) · [Pinned implementation](https://github.com/zombico/mojulo/blob/33bfcca60649096c29784ab57d3e294a92470556/SECURITY.md)

**[ToonLab](https://github.com/call-me-sensei-app/toonlab)**

固定 MIT npm 指南针对 0.5.1，描述 WebGPU 优先、WebGL2 回退及公开着色器与资产 API。README 明确单次提示词无法可靠生成完整精致世界，并区分本地开源与远程 Pro 流程。随包 CC0 声明不覆盖用户或第三方资产；未获取包、资产、远程服务或运行。

标签: `Three.js` · `Toon shading` · `WebGPU` · `Materials` · `Style presets`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/call-me-sensei-app/toonlab/tree/0a62e2e7a5c15669b902fb00731a84d7ac617afb) · [Pinned project documentation](https://github.com/call-me-sensei-app/toonlab/blob/0a62e2e7a5c15669b902fb00731a84d7ac617afb/README.md) · [Pinned repository license](https://github.com/call-me-sensei-app/toonlab/blob/0a62e2e7a5c15669b902fb00731a84d7ac617afb/LICENSE) · [Pinned implementation](https://github.com/call-me-sensei-app/toonlab/blob/0a62e2e7a5c15669b902fb00731a84d7ac617afb/NPM-LIBRARY.md)

**[Human Lab](https://github.com/ndr3svt/humanLab)**

固定 Apache-2.0 根代码许可及 README 描述 Claude Opus 5.6 辅助开发的 Three.js 静态角色系统，包含 MHR 身体、动作及服装控制。配方需配合代码和数据使用，不保留拖动姿势、位置、当前动作或相机。README 列出 Meta MHR、CMU 动作（不得转售）、MediaPipe、BodyParts3D 图片及 Three.js 的各自条款，根许可不覆盖其他许可。未获取模型、动作、图片、相机、安装包或运行；性能及兼容性为作者主张。

标签: `Three.js` · `Character creation` · `Character animation` · `Parametric avatars` · `Motion capture`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/ndr3svt/humanLab/tree/8da39571b844560aeea13fbef2a3b02ab4881acd) · [Pinned project documentation](https://github.com/ndr3svt/humanLab/blob/8da39571b844560aeea13fbef2a3b02ab4881acd/README.md) · [Pinned repository license](https://github.com/ndr3svt/humanLab/blob/8da39571b844560aeea13fbef2a3b02ab4881acd/LICENSE) · [Pinned security policy](https://github.com/ndr3svt/humanLab/blob/8da39571b844560aeea13fbef2a3b02ab4881acd/SECURITY.md)

**[Mixamo LLM Mocap](https://github.com/squall01337/mixamo-llm-mocap)**

固定源码包含无界面 Blender 路径，导出静止骨骼矩阵，并将 NPZ 动作的四元数曲线及根位移批量关键帧化。缺失骨骼跳过并告警，非根骨骼位移归零。文档区分较新的 SMPL-X 旋转流程与旧的关键点/MCP 流程。MIT 适用于仓库软件，不覆盖 Adobe Mixamo 角色、另有许可的 GVHMR 权重或需要注册的 SMPL-X 模型；需分别核实条款与骨架兼容性。未安装依赖、获取素材或模型或独立运行验证。

标签: `Blender` · `Animation retargeting` · `Motion capture` · `Mixamo` · `Agent workflow`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/squall01337/mixamo-llm-mocap/tree/da5e7cc48557f0272832429a8df3fbf2b3c1273d) · [Pinned documentation](https://github.com/squall01337/mixamo-llm-mocap/blob/da5e7cc48557f0272832429a8df3fbf2b3c1273d/docs/PIPELINE.md) · [Pinned headless motion script](https://github.com/squall01337/mixamo-llm-mocap/blob/da5e7cc48557f0272832429a8df3fbf2b3c1273d/pipeline/bl_motion.py) · [Pinned MIT and third-party notes](https://github.com/squall01337/mixamo-llm-mocap/blob/da5e7cc48557f0272832429a8df3fbf2b3c1273d/LICENSE)

**[AutoTPose](https://github.com/4onstudios/AutoTPose)**

固定 MIT 源码检测骨架，依据名称或几何对上臂评分，并尝试相对肩轴对齐上臂与前臂。脚本默认仅设置姿态，新静止姿态烘焙具有破坏性，可能改变已有动画。独立脚本不能为未绑定网格自动绑定，手掌滚转也不保证匹配引擎规范绑定姿势。README 另述项目内自动绑定后端，未独立核实。未获取模型资产、外部依赖或执行兼容性测试。

标签: `Blender` · `Character rigging` · `T-pose normalization` · `Animation retargeting` · `Pipeline automation`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/4onstudios/AutoTPose/tree/572adcf4182ee1fe7927369e8be4e895d7ef362d) · [Pinned documentation](https://github.com/4onstudios/AutoTPose/blob/572adcf4182ee1fe7927369e8be4e895d7ef362d/README.md) · [Pinned pose normalization script](https://github.com/4onstudios/AutoTPose/blob/572adcf4182ee1fe7927369e8be4e895d7ef362d/auto_t_pose.py) · [Pinned MIT license](https://github.com/4onstudios/AutoTPose/blob/572adcf4182ee1fe7927369e8be4e895d7ef362d/LICENSE)

**[BlendCap](https://github.com/Arcomade/BlendCap)**

固定捕捉脚本加载 SAM 3D Body、人物检测和视场估计，进行多人物跟踪及采样姿态插值。README 描述 BVH 重定向、面部与手部捕捉、清理和多相机功能。公开源码构建不提供支持；付费版包含安装器与模型配置。作者注明 Blender 4.2+、Windows/Linux、约 32 GB 存储及独立组件许可，包括 AGPL YOLO11 和 Meta 模型条款；该版本不支持 macOS。未安装、获取媒体或权重、执行测试；捕捉质量及兼容性仅为作者报告。

标签: `Blender` · `Markerless motion capture` · `Animation retargeting` · `Video-to-motion` · `Production pipeline`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/Arcomade/BlendCap/tree/c25526f8e03aa515ffdfe40754557e8104938775) · [Pinned documentation](https://github.com/Arcomade/BlendCap/blob/c25526f8e03aa515ffdfe40754557e8104938775/README.md) · [Pinned body capture script](https://github.com/Arcomade/BlendCap/blob/c25526f8e03aa515ffdfe40754557e8104938775/save_mhr_data.py) · [Pinned GPL-3.0-or-later license](https://github.com/Arcomade/BlendCap/blob/c25526f8e03aa515ffdfe40754557e8104938775/LICENSE)

**[Tripo Model Generation API](https://docs.tripo3d.ai/model-generation/text-to-model-v3-0-v3-1.html)**

H3 文生模型请求 v3.1-20260211 与 v3.0-20250812 提供独立几何、纹理种子及 PBR 控制。保存 model_version 与任务 ID，使用提交请求的 API Key 查询，并及时下载成功输出：文件 URL 默认五分钟过期。复杂输入可能导致低多边形生成失败；跨版本复现、输出权利、取消端点和重试费用仍需确认。

标签: `asset-generation`. 资料审阅日期: 2026-10-19. 延伸阅读: [Tripo 任务结果](https://docs.tripo3d.ai/task-query/get-your-task-result.html)

**[Adobe Mixamo](https://www.mixamo.com/)**

上传干净的角色网格，设置人形骨架并选择动作片段，再下载带骨骼的角色与动画，接入引擎资产管线。自动绑定与动画库面向双足人形角色；特殊比例或额外肢体可能导致失败。需要 Adobe ID，官方常见问题说明不向国家代码为中国的账户提供服务。Mixamo 仅保留最后使用的角色，需将结果保存在本地。

标签: `Character rigging` · `Skeletal animation` · `Humanoid` · `Animation library`. 资料审阅日期: 2026-11-24. 延伸阅读: [Official requirements and account restrictions](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)

**[Blockbench](https://blockbench.net/)**

选用通用模型格式，绘制贴图，并在目标引擎支持时导出 glTF 或 GLB。Blockbench 也提供 Minecraft 等游戏的专用格式。保留可编辑工程，再用目标引擎检查材质和动画，尤其注意用 glTF 关键帧替代动画表达式时的效果。官方以 GPLv3 发布编辑器源码，并说明用户原创模型和贴图与编辑器源码采用不同的授权边界。

标签: `Low-poly modeling` · `Pixel textures` · `Animation` · `glTF` · `GLB`. 资料审阅日期: 2026-11-26. 延伸阅读: [游戏引擎导出格式](https://blockbench.net/wiki/guides/export-formats/) · [动画表达式及导出行为](https://blockbench.net/wiki/guides/animation-expressions/) · [编辑器源码与许可](https://github.com/JannisX11/blockbench)

**[Poly Haven](https://polyhaven.com/all)**

在模型、纹理套件和照明图像中选择合适的素材，按目标平台预算下载适当的分辨率。导入后检查材质、尺寸和碰撞。Poly Haven 素材采用 CC0；产品接入其在线 API 时另需注明来源，并使用唯一的 User-Agent。

标签: `Asset library` · `3D models` · `PBR` · `Textures` · `HDRI` · `CC0`. 资料审阅日期: 2026-11-26. 延伸阅读: [资产许可](https://polyhaven.com/license) · [API 接入与署名条件](https://polyhaven.com/our-api)

</details>

### 教程

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Blender Python · API Quickstart](https://github.com/blender/blender/blob/main/doc/python_api/rst/info_quickstart.rst) | Blender 官方 Python API 入门，介绍 bpy 数据、上下文、操作器和 Python 操作。 | 指南与示例 | 代码开发 / 美术资产 / 场景 / 测试验证 |
| [Blender · 标记接缝并展开网格 UV](https://docs.blender.org/manual/en/5.3/modeling/meshes/uv/unwrapping/seams.html) | 为网格选择接缝，把表面展开为可绘制或烘焙纹理的 UV 岛。 | 指南与示例 | 美术资产 |
| [Godot · 用模块网格绘制三维关卡](https://docs.godotengine.org/en/4.7/tutorials/3d/using_gridmaps.html) | 把可复用的三维部件整理成 MeshLibrary，再在 GridMap 上铺出关卡。 | 指南与示例 | 美术资产 / 场景 |
| [Unreal · 为椅子拟合碰撞体](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-collisions-with-static-meshes-in-unreal-engine) | 为椅架制作碰撞体，同时给椅面上方留出可进入的空间。 | 指南与示例 | 美术资产 / 场景 |
| [Godot · 用状态图连接角色动画](https://docs.godotengine.org/en/4.7/tutorials/animation/animation_tree.html) | 将 AnimationPlayer 中的动作片段组织成具名状态，并为状态设置切换条件。 | 指南与示例 | 美术资产 / 代码开发 |
| [Three.js · 用 IK 目标控制手部姿势](https://threejs.org/examples/webgl_animation_skinning_ik.html) | 拖动目标，让角色的手臂关节实时求解伸手姿势。 | 指南与示例 | 美术资产 / 代码开发 |
| [Three.js · 混合同一网格的两种形变](https://threejs.org/examples/webgl_morphtargets.html) | 分别控制圆化和扭转的权重，让同一立方体产生组合形变。 | 指南与示例 | 美术资产 / 代码开发 |
| [Bevy · 将自定义顶点属性传给材质](https://bevy.org/examples/shaders/custom-vertex-attribute/) | 把立方体顶点缓冲区里的额外混合色传给 WGSL 材质着色器。 | 指南与示例 | 美术资产 / 代码开发 |
| [Unreal · 用 Niagara 绘制连续飘带](https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-ribbon-effect-in-niagara-for-unreal-engine) | 使用飘带渲染器连接发射出的粒子，形成连续轨迹。 | 指南与示例 | 美术资产 / 场景 |
| [Babylon.js · 为测试关卡烘焙光照贴图](https://doc.babylonjs.com/guidedLearning/lightmaps/) | 在 Blender 中使用第二套 UV 烘焙光照，再到 Babylon.js 关卡中查看结果。 | 指南与示例 | 美术资产 / 场景 |
| [Three.js · 在网格表面投射贴花](https://threejs.org/examples/webgl_decals.html) | 点击弯曲的模型表面，添加贴合曲面的贴花。 | 指南与示例 | 美术资产 / 代码开发 |
| [Blockbench · 为基岩版制作机器人模型和动画](https://www.blockbench.net/wiki/guides/bedrock-modeling/) | 从方块搭出机器人，建立具名骨骼、绘制纹理，并制作专属动画。 | 指南与示例 | 美术资产 / 场景 |
| [glTF · 拆解玩具车的多层材质](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ToyCar) | 在同一个可下载的 glTF 2.0 模型中，对照清漆、透射与绒面效果。 | 指南与示例 | 美术资产 / 场景 |
| [Godot 4.5 · 从 Blender 导入带动画的 GLB](https://docs.godotengine.org/en/4.5/tutorials/assets_pipeline/importing_3d_scenes/available_formats.html) | 把 Blender 场景导出为 glTF 2.0 二进制文件，再到 Godot 4.5 中检查导入的场景。 | 指南与示例 | 美术资产 / 场景 |
| [Three.js · 混合角色的待机、行走与奔跑动作](https://threejs.org/examples/webgl_animation_skinning_blending.html) | 在可交互示例里切换待机、行走和奔跑，观察同一角色的动作如何平滑过渡。 | 指南与示例 | 美术资产 / 代码开发 |
| [Blender · 把高模细节烘焙到低模](https://docs.blender.org/manual/en/5.3/render/cycles/baking.html) | 将高模表面细节烘焙为切线空间法线贴图，供已展开 UV 的游戏低模使用。 | 指南与示例 | 美术资产 |
| [glTF · 在同一双鞋上切换材质](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe) | 在一个 GLB 中切换三种配色，观察网格和大部分纹理怎样复用。 | 指南与示例 | 美术资产 / 场景 |
| [Godot · 检查网格的细节层级](https://docs.godotengine.org/en/stable/tutorials/3d/mesh_lod.html) | 观察导入网格在屏幕上缩小时，何时切换到三角形更少的版本。 | 指南与示例 | 美术资产 / 场景 |
| [Godot · 让不同人形骨架共享动画](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/retargeting_3d_skeletons.html) | 建立骨骼映射，让两套不同的人形骨架播放同一个动画库。 | 指南与示例 | 美术资产 / 场景 |
| [Unreal · 让扬尘对准落脚时刻](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-for-niagara-effects-in-unreal-engine) | 在脚底触地的那一帧，让奔跑动画触发一次 Niagara 扬尘。 | 指南与示例 | 美术资产 / 场景 |
| [Unity · 拆解火焰粒子图](https://discussions.unity.com/t/getting-started-with-the-vfx-graph-in-unity-6/1617550) | 把现成的火焰预制体放进 Unity 6 场景，查看粒子如何生成并绘制。 | 指南与示例 | 美术资产 / 场景 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Blender Python · API Quickstart](https://github.com/blender/blender/blob/main/doc/python_api/rst/info_quickstart.rst)**

重点区分直接访问数据与依赖当前模式、选择和视口的操作。bpy.ops 的 poll 检查可能因上下文不符而失败；资产脚本应读取实际状态并核验输出，不能只检查语法。

标签: `Blender` · `Python` · `bpy` · `Context` · `Automation`. 资料审阅日期: 2026-10-18. 延伸阅读: [API 文档](https://docs.blender.org/api/current/)

**[Blender · 标记接缝并展开网格 UV](https://docs.blender.org/manual/en/5.3/modeling/meshes/uv/unwrapping/seams.html)**

在 Blender 5.3 编辑模式中选择边、标记接缝并展开面。在 UV 编辑器查看各个 UV 岛，再换一条接缝重新展开，比较两次布局。手册还说明了怎样从已有 UV 岛反向生成接缝标记。

标签: `Blender 5.3` · `UV mapping` · `Seams` · `UV islands`. 资料审阅日期: 2026-12-03. 延伸阅读: [UV 展开概览](https://docs.blender.org/manual/en/5.3/modeling/meshes/uv/unwrapping/introduction.html)

**[Godot · 用模块网格绘制三维关卡](https://docs.godotengine.org/en/4.7/tutorials/3d/using_gridmaps.html)**

下载 Godot 4.7 指南附带的 Godot 4 起步工程。打开 mesh_library_source 场景，为需要碰撞的部件设置形状并导出库。随后从 GridMap 面板选择部件，在关卡中放置和旋转它们。

标签: `Godot 4.7` · `MeshLibrary` · `GridMap` · `Modular levels`. 资料审阅日期: 2026-12-03. 延伸阅读: [GridMap 入门工程 ZIP](https://github.com/godotengine/godot-docs-project-starters/releases/download/latest-4.x/gridmap_starter.zip)

**[Unreal · 为椅子拟合碰撞体](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-collisions-with-static-meshes-in-unreal-engine)**

在 Unreal Engine 5.9 的静态网格编辑器中打开 Starter Content 的 SM_Door 和 SM_Chair。比较单个基础形状、多个组合形状以及自动凸包碰撞，在关卡中重点检查坐垫上方的空隙。

标签: `Unreal Engine 5.9` · `Static meshes` · `Collision hulls` · `Level props`. 资料审阅日期: 2026-12-03. 延伸阅读: [简单和复杂碰撞](https://dev.epicgames.com/documentation/en-us/unreal-engine/simple-versus-complex-collision-in-unreal-engine)

**[Godot · 用状态图连接角色动画](https://docs.godotengine.org/en/4.7/tutorials/animation/animation_tree.html)**

将 Godot 4.7 的 AnimationTree 指向角色的 AnimationPlayer，选择状态机作为根节点。添加动作、连接过渡，并用播放对象的 travel() 切换到目标状态。观察状态图经过哪些节点，再调整过渡的交叉淡化时间。

标签: `Godot 4.7` · `AnimationTree` · `State machines` · `Transitions`. 资料审阅日期: 2026-12-03. 延伸阅读: [动画状态机播放 API](https://docs.godotengine.org/en/4.7/classes/class_animationnodestatemachineplayback.html)

**[Three.js · 用 IK 目标控制手部姿势](https://threejs.org/examples/webgl_animation_skinning_ik.html)**

Three.js 示例载入已绑定骨骼的角色，并在左手目标上添加变换控件。拖动目标，切换自动 IK 更新或只执行一次求解，然后在源码中检查传给 CCDIKSolver 的骨骼链。

标签: `Three.js` · `CCDIKSolver` · `Skeletal animation` · `Inverse kinematics`. 资料审阅日期: 2026-12-03. 延伸阅读: [源码与场景署名](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/webgl_animation_skinning_ik.html)

**[Three.js · 混合同一网格的两种形变](https://threejs.org/examples/webgl_morphtargets.html)**

打开 Morph Targets 示例，分别拖动 Spherify、Twist，再同时调节两者。源码为同一个细分立方体构建两组目标顶点坐标，写入 morphAttributes.position。沿滑块事件查看 morphTargetInfluences 的变化。

标签: `Three.js` · `Morph targets` · `Mesh deformation` · `Vertex positions`. 资料审阅日期: 2026-12-03. 延伸阅读: [形变目标示例源码](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_morphtargets.html)

**[Bevy · 将自定义顶点属性传给材质](https://bevy.org/examples/shaders/custom-vertex-attribute/)**

运行浏览器示例，查看 Rust 中 ATTRIBUTE_BLEND_COLOR 的定义。沿网格和材质管线追踪它的数据格式及着色器输入位置，再改动储存值，对照立方体的着色变化。

标签: `Bevy` · `WGSL` · `Vertex attributes` · `Custom materials`. 资料审阅日期: 2026-12-03. 延伸阅读: [Bevy 的 WebGPU 版本](https://bevy.org/examples-webgpu/shaders/custom-vertex-attribute/)

**[Unreal · 用 Niagara 绘制连续飘带](https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-ribbon-effect-in-niagara-for-unreal-engine)**

根据 Epic 的 Unreal Engine 5.9 教程创建 Niagara 系统，为飘带渲染器指定插件内的 DefaultRibbonMaterial。设置连续发射速率并在关卡中预览，修改宽度、颜色或粒子寿命，对照教程展示的轨迹。

标签: `Unreal Engine 5.9` · `Niagara` · `Ribbon renderer` · `Particle trails`. 资料审阅日期: 2026-12-03. 延伸阅读: [Niagara 特效教程](https://dev.epicgames.com/documentation/en-us/unreal-engine/tutorials-for-niagara-effects-in-unreal-engine)

**[Babylon.js · 为测试关卡烘焙光照贴图](https://doc.babylonjs.com/guidedLearning/lightmaps/)**

从指南中的关卡白盒开始，分别建立平铺材质 UV 和打包后的光照贴图 UV。在 Blender 中烘焙关卡光照，再打开 Babylon.js Playground 查看贴图的接入方式，以及墙面和地面之间的光照过渡。

标签: `Babylon.js` · `Blender` · `Lightmaps` · `Secondary UVs`. 资料审阅日期: 2026-12-03. 延伸阅读: [在 Playground 中打开完成的场景](https://playground.babylonjs.com/#SSD1Q5#1)

**[Three.js · 在网格表面投射贴花](https://threejs.org/examples/webgl_decals.html)**

Three.js 示例对 Lee Perry-Smith 头部模型进行射线拾取。用缩放与旋转选项比较贴花效果，检查源码如何把命中位置和朝向传给 DecalGeometry，再移除贴花并试试另一处曲面。

标签: `Three.js` · `DecalGeometry` · `Raycasting` · `Surface details`. 资料审阅日期: 2026-12-03. 延伸阅读: [源码与模型署名](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_decals.html)

**[Blockbench · 为基岩版制作机器人模型和动画](https://www.blockbench.net/wiki/guides/bedrock-modeling/)**

按 Blockbench 官方维基的 Minecraft 基岩版练习操作。用骨骼层级组织方块并设置轴心，绘制纹理模板，再在时间线上为机器人添加关键帧。最后通过基岩版动画控制器把动作接到实体上。

标签: `Blockbench` · `Minecraft Bedrock` · `Cube modeling` · `Character animation`. 资料审阅日期: 2026-12-03. 延伸阅读: [Bedrock 实体建模与动画](https://learn.microsoft.com/en-us/minecraft/creator/documents/entitymodelingandanimation?view=minecraft-bedrock-stable)

**[glTF · 拆解玩具车的多层材质](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ToyCar)**

在 Khronos 示例查看器中打开 Toy Car，切换八个示例摄像机，对照不同表面的材质。下载 GLB 或打开 JSON 版本，找到 KHR_materials_clearcoat、KHR_materials_transmission 和 KHR_materials_sheen 对应的定义。

标签: `glTF 2.0` · `PBR` · `Clearcoat` · `Transmission` · `Sheen`. 资料审阅日期: 2026-12-03. 延伸阅读: [在示例查看器打开玩具车模型](https://github.khronos.org/glTF-Sample-Viewer-Release/?model=https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/ToyCar/glTF-Binary/ToyCar.glb)

**[Godot 4.5 · 从 Blender 导入带动画的 GLB](https://docs.godotengine.org/en/4.5/tutorials/assets_pipeline/importing_3d_scenes/available_formats.html)**

在 Blender 里给网格的变换打上关键帧，导出 .glb，放入 Godot 项目并预览动画。可另行导入 Khronos 的 BoxAnimated 对照样本。内层盒子应升起、翻转后落回，旋转或位移轨道缺失时很容易发现。

标签: `Godot 4.5` · `Blender` · `glTF 2.0` · `Animation import`. 资料审阅日期: 2026-12-03. 延伸阅读: [BoxAnimated 示例资产](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/BoxAnimated)

**[Three.js · 混合角色的待机、行走与奔跑动作](https://threejs.org/examples/webgl_animation_skinning_blending.html)**

r187 示例加载 Soldier.glb，创建 AnimationMixer，并让同一副骨架播放三段动作。从走路切到奔跑后，改变过渡时长或混合权重，对照观察切换时角色的步态。

标签: `Three.js r187` · `glTF` · `Skeletal animation` · `Crossfading`. 资料审阅日期: 2026-12-03. 延伸阅读: [示例源码（r187）](https://github.com/mrdoob/three.js/blob/r187/examples/webgl_animation_skinning_blending.html) · [示例资产（r187）](https://github.com/mrdoob/three.js/blob/r187/examples/models/gltf/Soldier.glb)

**[Blender · 把高模细节烘焙到低模](https://docs.blender.org/manual/en/5.3/render/cycles/baking.html)**

Blender 5.3 的 Cycles 手册说明如何把所选物体的法线烘焙到活动网格。在低模上指定目标图像纹理，选择切线空间法线并烘焙。检查生成的 RGB 贴图，再通过法线贴图节点接回材质，对照表面明暗。

标签: `Blender 5.3` · `Cycles` · `Normal maps` · `Texture baking`. 资料审阅日期: 2026-12-03. 延伸阅读: [法线贴图节点](https://docs.blender.org/manual/en/5.3/render/shader_nodes/displacement/normal_map.html)

**[glTF · 在同一双鞋上切换材质](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe)**

在 Khronos 示例查看器打开 Shopify 的 Materials Variants Shoe，也可以直接下载模型。切换 Beach、Midnight 与 Street 三种配色。检查 glTF 2.0 源数据，查看 KHR_materials_variants 如何把选项对应到同一网格上的不同材质。

标签: `glTF 2.0` · `Material variants` · `GLB` · `Shared geometry`. 资料审阅日期: 2026-12-03. 延伸阅读: [在示例查看器中打开模型](https://github.khronos.org/glTF-Sample-Viewer-Release/?model=https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb)

**[Godot · 检查网格的细节层级](https://docs.godotengine.org/en/stable/tutorials/3d/mesh_lod.html)**

在 Godot 4.7 导入三维场景时启用网格 LOD 生成。在编辑器中打开线框调试视图，调整以像素计的切换阈值。对照同一物体的轮廓和三角形密度，再为场景选定参数。

标签: `Godot 4.7` · `Mesh LOD` · `Wireframe` · `Asset import`. 资料审阅日期: 2026-12-03. 延伸阅读: [高级场景导入设置](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/advanced_import_settings.html)

**[Godot · 让不同人形骨架共享动画](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/retargeting_3d_skeletons.html)**

在 Godot 4.7 的高级导入设置中指定 BoneMap 和 SkeletonProfileHumanoid。核对静置姿态与骨骼对应关系，将动作作为 AnimationLibrary 导入，再在第二个角色上预览。手册还说明了位置归一化如何影响不同身高的角色。

标签: `Godot 4.7` · `Humanoid rigs` · `Retargeting` · `AnimationLibrary`. 资料审阅日期: 2026-12-03. 延伸阅读: [人形骨架配置](https://docs.godotengine.org/en/stable/classes/class_skeletonprofilehumanoid.html)

**[Unreal · 让扬尘对准落脚时刻](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-for-niagara-effects-in-unreal-engine)**

Epic 的 Unreal Engine 5.9 教程从第三人称模板开始，制作尘土材质和 Niagara 爆发效果。调整粒子数量、速度和阻力，在脚部触地处放置动画通知。操控角色，观察烟尘出现的时刻和离地高度。

标签: `Unreal Engine 5.9` · `Niagara` · `Particles` · `Animation notifies`. 资料审阅日期: 2026-12-03. 延伸阅读: [Niagara 特效概览](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-visual-effects-in-niagara-for-unreal-engine)

**[Unity · 拆解火焰粒子图](https://discussions.unity.com/t/getting-started-with-the-vfx-graph-in-unity-6/1617550)**

安装 Visual Effect Graph，在包管理器导入 Additions 示例。把火焰预制体拖入层级面板并打开特效图，再对照烟雾和火星预制体，观察不同效果使用的粒子行为。附带的包手册对应 17.2。

标签: `Unity 6` · `VFX Graph 17.2` · `Fire` · `Particles`. 资料审阅日期: 2026-12-03. 延伸阅读: [Visual Effect Graph 17.2 示例](https://docs.unity3d.com/Packages/com.unity.visualeffectgraph@17.2/manual/sample-content.html)

</details>

<a id="audio"></a>

## 音频与配音

### 框架

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [howler.js](https://github.com/goldfire/howler.js) | 为浏览器游戏接入音频播放、短提示音、淡入淡出及立体声或空间音效。 | 工具与平台 | 代码开发 / 场景 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[howler.js](https://github.com/goldfire/howler.js)**

可把多条短音效合并到一个文件按片段播放，也可单独播放较长的背景音轨。该 JavaScript 库优先使用 Web Audio，必要时回退到 HTML5 Audio。请在目标浏览器实际测试玩家交互后的播放行为，并确认音频格式兼容。素材文件由项目提供。

标签: `Engine integration` · `Web Audio` · `JavaScript` · `Audio sprites` · `Spatial audio`. 资料审阅日期: 2026-11-26. 延伸阅读: [在线示例](https://howlerjs.com/) · [移动端播放说明](https://github.com/goldfire/howler.js#mobile-playback)

</details>

### 文档

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Godot · 随游戏状态切换音乐](https://docs.godotengine.org/en/4.7/classes/class_audiostreaminteractive.html) | 为探索和战斗导入不同曲段，通过转场表控制切换时机。 | 指南与示例 | 美术资产 / 代码开发 |
| [Unreal · 让声音按节拍准确入场](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-quartz-in-unreal-engine) | 用 Quartz 时钟和量化边界，让音频在指定节拍或小节开始。 | 指南与示例 | 美术资产 / 代码开发 |
| [GameMaker · 让声音随对象移动](https://manual.gamemaker.io/lts/en/GameMaker_Language/GML_Reference/Asset_Management/Audio/Audio_Emitters/audio_emitter_position.htm) | 将发声器绑到对象上，移动听者并比较同一个音效的方位变化。 | 指南与示例 | 美术资产 / 代码开发 |
| [Unreal · 为场景声音划定播放范围](https://dev.epicgames.com/documentation/en-us/unreal-engine/sound-attenuation-in-unreal-engine) | 给局部环境声选择衰减形状，并在关卡不同位置试听。 | 指南与示例 | 美术资产 / 场景 |
| [Xbox 无障碍 · 设计台词字幕和音效说明](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/104) | 参考官方案例，设计发言者标识、可调字幕，以及关键信息音效的文字说明。 | 指南与示例 | 美术资产 / 发布 |
| [Godot · Game Audio](https://docs.godotengine.org/en/stable/tutorials/audio/audio_buses.html) | 用 Godot 音频总线分组处理配乐、音效和对白，并在场景中配置播放。 | 指南与示例 | 场景 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Godot · 随游戏状态切换音乐](https://docs.godotengine.org/en/4.7/classes/class_audiostreaminteractive.html)**

新建 AudioStreamInteractive，设置起始曲段，再为两个曲段添加转场并选择退出与进入时机。通过 AudioStreamPlaybackInteractive 触发切换，反复改变游戏状态，试听转场时机和淡入淡出。

标签: `Godot 4.7` · `Adaptive music` · `Transitions` · `GDScript`. 资料审阅日期: 2026-12-03. 延伸阅读: [交互播放 API](https://docs.godotengine.org/en/4.7/classes/class_audiostreamplaybackinteractive.html)

**[Unreal · 让声音按节拍准确入场](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-quartz-in-unreal-engine)**

UE 5.9 文档介绍 Quartz 时钟、播放调度和蓝图量化事件。把循环伴奏和第二段音频放在同一时钟上，先让第二段在下一拍进入，再改为下一小节，试听时机差异。

标签: `Unreal Engine 5.9` · `Quartz` · `Blueprint` · `Adaptive music`. 资料审阅日期: 2026-12-03.

**[GameMaker · 让声音随对象移动](https://manual.gamemaker.io/lts/en/GameMaker_Language/GML_Reference/Asset_Management/Audio/Audio_Emitters/audio_emitter_position.htm)**

按 LTS 手册示例创建发声器，用对象坐标更新其位置，再从该发声器播放音效。在房间内移动听者或发声器，比较左右方位的变化。对象销毁后也可按文档释放发声器。

标签: `GameMaker` · `GML` · `Spatial audio` · `Sound effects`. 资料审阅日期: 2026-12-03. 延伸阅读: [通过发声器播放](https://manual.gamemaker.io/lts/en/GameMaker_Language/GML_Reference/Asset_Management/Audio/Audio_Emitters/audio_play_sound_on.htm) · [释放发声器](https://manual.gamemaker.io/lts/en/GameMaker_Language/GML_Reference/Asset_Management/Audio/Audio_Emitters/audio_emitter_free.htm)

**[Unreal · 为场景声音划定播放范围](https://dev.epicgames.com/documentation/en-us/unreal-engine/sound-attenuation-in-unreal-engine)**

在 UE 5.9 新建 Sound Attenuation 资产并分配给循环声音。比较球形和盒形，调节内部尺寸与衰减距离，再移动听者穿过边界。试着将长条形范围用于走廊并与点声源对照。

标签: `Unreal Engine 5.9` · `Spatial audio` · `Attenuation` · `Ambience`. 资料审阅日期: 2026-12-03.

**[Xbox 无障碍 · 设计台词字幕和音效说明](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/104)**

比较示例如何标注说话者，以及如何提示画面外声音和非台词音效。针对一段场景确定发言者标识、字号和字幕背景选项；关闭声音后检查台词字幕与关键音效说明是否仍易懂。

标签: `Xbox` · `Subtitles` · `Closed captions` · `Accessibility`. 资料审阅日期: 2026-12-03.

**[Godot · Game Audio](https://docs.godotengine.org/en/stable/tutorials/audio/audio_buses.html)**

查阅 Godot 稳定版指南，设置独立音量分组、音频流路由和总线效果，并检查主混音是否削波。浏览器构建需单独测试。文档说明，网页导出默认的 Sample 播放模式不支持总线效果，启用效果需改用 Stream 模式，延迟也可能变化。

标签: `Engine integration` · `Godot` · `Audio buses` · `Editing & mixing` · `Web export`. 资料审阅日期: 2026-11-26. 延伸阅读: [音频流指南](https://docs.godotengine.org/en/stable/tutorials/audio/audio_streams.html) · [网页导出中的音频播放](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html#audio-playback)

</details>

### 工具

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Godot AudioStreamSynchronized](https://docs.godotengine.org/en/stable/classes/class_audiostreamsynchronized.html) | 同步播放音乐分轨，在场景气氛变紧张时逐渐突出鼓声。 | 工具与平台 | 美术资产 / 场景 / 代码开发 |
| [Bemuse](https://github.com/bemusic/bemuse) · 2026 | 基于 React、Redux 与 PixiJS 的浏览器在线节奏音游（AGPL-3.0）。 | 工具与平台 | 代码开发 / 运行时 AI / 发布 |
| [ElevenLabs Sound Effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects) | 通过网页或 API，从文本生成游戏音效、拟音与循环环境声。 | 工具与平台 | 美术资产 |
| [Stable Audio Open 1.0](https://huggingface.co/stabilityai/stable-audio-open-1.0) · 2024 | 提供可下载的文生音频权重与本地工具，面向音效和现场录音。 | 工具与平台 | 美术资产 |
| [ElevenLabs Music](https://elevenlabs.io/docs/overview/capabilities/music) | 支持编曲计划、参考音频和分段编辑的提示式音乐生成。 | 工具与平台 | 美术资产 |
| [ElevenLabs Speech Generation](https://elevenlabs.io/docs/api-reference/text-to-speech/convert) | 按指定音色合成语音，支持发音词典和相邻请求上下文衔接。 | 工具与平台 | 美术资产 |
| [Suno](https://suno.com/making-a-song-101) | 在网页编辑器中，用提示词或歌词生成菜单音乐、主题曲和配乐草稿。 | 工具与平台 | 美术资产 |
| [Google Lyria 3](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/lyria/lyria-3) | 通过 Google Cloud 接口，从文字或图像生成短音乐片段或完整配乐。 | 工具与平台 | 美术资产 |
| [Kenney Audio Assets](https://kenney.nl/assets/category:Audio) | 下载 CC0 游戏音频包，涵盖菜单音效、撞击声、语音提示和短音乐片段。 | 工具与平台 | 美术资产 |
| [Freesound](https://freesound.org/) | 按许可筛选录制音效、拟音和环境声，用作游戏音频素材。 | 工具与平台 | 美术资产 |
| [Bfxr](https://www.bfxr.net/) | 在浏览器里合成跳跃、拾取和界面反馈音效，并导出 WAV。 | 工具与平台 | 美术资产 |
| [Audacity](https://www.audacityteam.org/) | 在本地录制、剪辑、处理和批量导出对白、音效及循环配乐。 | 工具与平台 | 美术资产 |
| [Piper TTS](https://github.com/OHF-Voice/piper1-gpl) | 使用可下载的语音模型，离线把文字合成为旁白或对白占位音频。 | 工具与平台 | 美术资产 |
| [FMOD Studio](https://www.fmod.com/products/studio) | 为 Unity 和 Unreal Engine 项目制作自适应音乐和事件驱动音效。 | 工具与平台 | 美术资产 / 场景 / 发布 |
| [Audiokinetic Wwise](https://info.audiokinetic.com/wwise-product-launcher-introduction) | 在 Unity 和 Unreal Engine 中接入交互式音乐、空间音频及随游戏状态变化的混音。 | 工具与平台 | 美术资产 / 场景 / 发布 |
| [ChipTone](https://sfbgames.itch.io/chiptone) | 制作菜单选择、拾取物品和操作出错时的短音效，导出为 WAV。 | 工具与平台 | 美术资产 / 测试验证 |
| [BeepBox](https://www.beepbox.co/) | 在浏览器里编写可循环的标题曲或关卡配乐，用链接分享可继续编辑的编曲。 | 工具与平台 | 美术资产 / 测试验证 |
| [Unity Audio Mixer](https://docs.unity3d.com/Manual/AudioMixer.html) | 将音乐、对白和音效分别送入混音组，为游玩和菜单状态保存不同的混音。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [Unreal Engine MetaSounds](https://dev.epicgames.com/documentation/en-us/unreal-engine/metasounds-quick-start) | 用游戏运行时的数据驱动程序化音效，例如让风声随角色移动速度而增强。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Godot AudioStreamSynchronized](https://docs.godotengine.org/en/stable/classes/class_audiostreamsynchronized.html)**

导出起点和时长相同的旋律与鼓点循环，放入同一个 AudioStreamSynchronized 资源。用 AudioStreamPlayer 一次启动两轨，玩家接近危险区域时通过 set_sync_stream_volume 提高鼓轨音量。连续试听几次循环接缝。只要有分轨在循环，播放就会继续，因此还要检查场景结束时音乐能否按时停止。

标签: `Adaptive music` · `Music stems` · `Synchronized playback` · `Godot`. 资料审阅日期: 2026-12-12. 延伸阅读: [播放背景音乐](https://docs.godotengine.org/en/stable/classes/class_audiostreamplayer.html) · [Godot 引擎许可协议](https://godotengine.org/license/)

**[Bemuse](https://github.com/bemusic/bemuse)**

兼容 BMS 谱面格式，提供高精度音频同步与多人竞技房间。

标签: `javascript` · `pixijs` · `react` · `rhythm` · `audio` · `agpl-3.0` · `open-source`. 资料审阅日期: 2026-12-20.

- **演示 · 不可用:** 演示. 未单独收录在线可玩演示链接；请从源码仓库构建或运行。
- **源码 · 完整源码:** [源码](https://github.com/bemusic/bemuse). 开源游戏仓库；请查阅 README 获取构建说明，并在有说明时留意独立资产许可。
- **教程 · 不可用:** 教程. 未单独收录官方教程链接；请参阅仓库 README。

**[ElevenLabs Sound Effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects)**

描述脚步、撞击、UI 反馈或环境声，设置时长后导出音频。文档支持循环生成，单段最长 30 秒；概览列出所有音效可用 MP3，非循环音效可用 48 kHz WAV，API 格式与账户方案需另查。循环质量应在目标游戏中检查。公开 SDK 只连接托管 API，不包含生成模型或完整游戏。 ElevenCreative 的音效条款按方案和用途规定了将音效用于游戏等作品的条件。单独提供音效文件或整套音效库适用另外的限制。

标签: `Sound effects` · `Foley` · `Ambience` · `Audio loops` · `API` · `Commercial service`. 资料审阅日期: 2026-11-26. 延伸阅读: [产品操作指南](https://elevenlabs.io/docs/eleven-creative/playground/sound-effects) · [Sound Effects API 参考](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert) · [音效生成产物的使用条款](https://elevenlabs.io/creative-terms)

- **演示 · 交互式:** [音效生成器](https://elevenlabs.io/sound-effects). 官方文本转音频生成器及声音示例；这是音频工具，而非可玩游戏。
- **源码 · SDK:** [官方 Python SDK](https://github.com/elevenlabs/elevenlabs-python). 仅提供 API 客户端源码；不包含生成模型和完整游戏源码。
- **教程 · 教程:** [Sound Effects 快速入门](https://elevenlabs.io/docs/eleven-api/guides/cookbooks/sound-effects). 含 SDK 示例的官方 API 操作指南；生成需要账户和 API 密钥。

**[Stable Audio Open 1.0](https://huggingface.co/stabilityai/stable-audio-open-1.0)**

可生成最长 47 秒、44.1 kHz 的立体声音频，提供本地推理与 WAV 导出示例，官方 audio-tools 含本地 Gradio 界面。模型更适合英文描述、音效和现场录音，不擅长音乐，也无法生成真实人声。获取模型需接受条款并向发布者分享联系信息；它是音频流程，而非完整配乐或游戏生成器。

标签: `Text-to-audio` · `Sound effects` · `Field recordings` · `Model weights` · `Local inference`. 资料审阅日期: 2026-10-19. 延伸阅读: [本地演示设置](https://github.com/Stability-AI/stable-audio-tools#interface) · [研究论文](https://arxiv.org/abs/2407.14358) · [Stable Audio Open 模型许可](https://huggingface.co/stabilityai/stable-audio-open-1.0/blob/main/LICENSE.md)

- **演示 · 本地工具:** [本地音频演示设置](https://github.com/Stability-AI/stable-audio-tools#interface). 下载并在本地运行官方 Gradio 音频界面；此链接是设置指南，不是托管的可玩游戏。
- **源码 · 流水线源码:** [音频工具源码](https://github.com/Stability-AI/stable-audio-tools). 采用 MIT 许可的训练和推理代码；Stable Audio Open 1.0 权重另设访问门槛，并受模型的社区许可约束。不含完整游戏项目。
- **教程 · 教程:** [本地推理与 WAV 导出](https://huggingface.co/stabilityai/stable-audio-open-1.0#usage). 面向 stable-audio-tools 和 Diffusers 的官方模型使用示例。

**[ElevenLabs Music](https://elevenlabs.io/docs/overview/capabilities/music)**

可按编曲计划与参考资料生成音乐并修改片段。音乐专用条款区分 Indie 与 Studio 游戏用途，付费 API 访问并不覆盖所有游戏发布。2026 年 10 月使用政策限制未经明确许可的 AI 开发与训练数据集用途；还需审查参考音频权利和方案资格。

标签: `audio-generation`. 资料审阅日期: 2026-10-18. 延伸阅读: [ElevenLabs Music 条款](https://elevenlabs.io/music-terms) · [禁止使用政策（2026 年 10 月）](https://elevenlabs.io/use-policy)

**[ElevenLabs Speech Generation](https://elevenlabs.io/docs/api-reference/text-to-speech/convert)**

语音端点接受版本化发音词典，以及前后文本或请求上下文。零保留模式仅面向企业，并关闭基于历史的连续性功能，需确认模型兼容性。2026 年 10 月政策限制 AI 开发与训练数据集用途，并要求面向 18 岁以下用户的产品取得批准；这些条件不同于普通输出商业权利和免费方案限制。

标签: `speech-generation` · `audio-generation`. 资料审阅日期: 2026-10-18. 延伸阅读: [禁止使用政策（2026 年 10 月）](https://elevenlabs.io/use-policy) · [非欧洲经济区通用条款（2026 年 10 月）](https://elevenlabs.io/terms-of-use)

**[Suno](https://suno.com/making-a-song-101)**

可从文字、歌词或已获授权的参考音频开始。付费方案可在网页下载 WAV，Suno Studio 还支持导出 WAV 成品和分轨。Suno 条款仅允许对符合付费方案要求并经规定渠道下载的作品进行商业使用。免费方案生成的作品限个人非商业用途。请核对每首曲目创作和下载时的方案，并保留发行记录。

标签: `Music generation` · `Soundtracks` · `Lyrics` · `WAV` · `Stems`. 资料审阅日期: 2026-11-26. 延伸阅读: [打开音乐生成器](https://suno.com/create) · [Suno 服务条款](https://suno.com/terms) · [Studio 导出指南](https://help.suno.com/en/articles/13925249)

**[Google Lyria 3](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/lyria/lyria-3)**

Lyria 3 Clip 和 Pro 均为预览版托管模型，可通过 API 或云端工作台使用。Clip 最长 30 秒，Pro 最长 184 秒。当前模型卡列出 MP3 输出、可选人声及 SynthID 水印。接入前请核对可用地区、费用和 Google Cloud 预览版条款。

标签: `Music generation` · `Soundtracks` · `API` · `Preview`. 资料审阅日期: 2026-11-26. 延伸阅读: [音乐生成 API 指南](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/music/generate-music) · [Google Cloud 服务条款](https://cloud.google.com/terms/service-terms)

**[Kenney Audio Assets](https://kenney.nl/assets/category:Audio)**

可按界面反馈、撞击、RPG 音效、语音提示和短音乐片段选取素材包。Kenney 将资产页面上的下载标注为 CC0。建议随项目保存每个素材包的来源和许可，并在目标引擎的音量和格式下试听。

标签: `Sound libraries` · `Sound effects` · `Game audio` · `CC0` · `UI sounds`. 资料审阅日期: 2026-11-26. 延伸阅读: [界面音效](https://kenney.nl/assets/interface-sounds) · [短音乐提示音](https://kenney.nl/assets/music-jingles) · [Kenney 素材许可常见问题](https://kenney.nl/support)

**[Freesound](https://freesound.org/)**

用许可筛选缩小范围，并为所选音频记录作者、原始网址和许可。用户上传的音频可能采用 CC0、CC BY、CC BY-NC 或旧版条款。API 的商业接入适用单独条款，自动下载或集成到产品前应查看。

标签: `Sound libraries` · `Sound effects` · `Foley` · `Ambience` · `Creative Commons`. 资料审阅日期: 2026-11-26. 延伸阅读: [音频许可常见问题](https://freesound.org/help/faq/) · [Freesound API 条款](https://freesound.org/docs/api/terms_of_use.html)

**[Bfxr](https://www.bfxr.net/)**

从预设开始，调整波形与包络，保存可编辑参数和导出的 WAV。开源项目还提供脚步等音效的合成工具。如需把程序代码嵌入游戏，请查看仓库许可。

标签: `Sound effects` · `Procedural audio` · `Game jams` · `WAV`. 资料审阅日期: 2026-11-26. 延伸阅读: [源码仓库与许可](https://github.com/increpare/bfxr2)

**[Audacity](https://www.audacityteam.org/)**

用桌面波形编辑器修剪静音、调整淡入淡出、混合片段，并导出 WAV 等格式。宏可以批量应用同一组效果和导出步骤。导入游戏后再试听，确认没有削波或明显的循环接缝。

标签: `Editing & mixing` · `Audio editing` · `Dialogue` · `Audio loops` · `Batch processing`. 资料审阅日期: 2026-11-26. 延伸阅读: [音频编辑指南](https://support.audacityteam.org/basics/audacity-editing) · [使用宏批量处理](https://manual.audacityteam.org/man/macros.html) · [Audacity 源码](https://github.com/audacity/audacity)

**[Piper TTS](https://github.com/OHF-Voice/piper1-gpl)**

通过命令行或 Python 在本地合成语音，可导出 WAV 用于对白制作和本地化检查。引擎源码采用 GPL-3.0-or-later。商用或再分发前请核对实际使用的音色模型卡及其训练来源，部分音色依赖限制商业合成的数据集。

标签: `Voice & dialogue` · `Text-to-speech` · `Local inference` · `Offline` · `WAV`. 资料审阅日期: 2026-11-26. 延伸阅读: [命令行指南](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md) · [语音模型许可](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)

**[FMOD Studio](https://www.fmod.com/products/studio)**

在 Studio 编写事件、参数和音乐过渡规则，再构建音频库并通过 FMOD Engine 在游戏内播放。请匹配集成包与引擎版本，并检查发布构建中的音频库。商业游戏需注册项目并符合分发许可。独立开发者免费许可取决于收入和项目预算。

标签: `Engine integration` · `Adaptive audio` · `Audio middleware` · `Unity` · `Unreal Engine`. 资料审阅日期: 2026-11-26. 延伸阅读: [Unity 集成指南](https://www.fmod.com/docs/unity/user-guide.html) · [Unreal 集成指南](https://www.fmod.com/docs/2.04/unreal/welcome.html) · [FMOD 游戏许可](https://www.fmod.com/licensing)

**[Audiokinetic Wwise](https://info.audiokinetic.com/wwise-product-launcher-introduction)**

在 Wwise Authoring 中设置事件、状态、实时参数和音频库。官方 Gyms 示例提供 Unity 与 Unreal 两种工作流程，可通过 Launcher 安装与引擎版本匹配的 Wwise 集成。游戏发布前请根据制作预算和目标平台核对适用的项目许可。Audiokinetic 为符合条件的小预算项目提供 Indie 许可。

标签: `Engine integration` · `Interactive music` · `Audio middleware` · `Spatial audio` · `Unity` · `Unreal Engine`. 资料审阅日期: 2026-11-26. 延伸阅读: [官方 Unity 与 Unreal 示例](https://github.com/audiokinetic/Gyms) · [游戏许可与 Indie 资格](https://www.audiokinetic.com/en/wwise/pricing/for-games/) · [Audiokinetic Indie 许可概览](https://www.youtube.com/watch?v=IJ_Me34lexE)

**[ChipTone](https://sfbgames.itch.io/chiptone)**

先从预设起步，把声音放到按钮上连续试按，再调整音高和时长，让每一声都听得清。可在浏览器中使用，也可下载 Windows 或 macOS 版。SFB Games 允许按 CC0 条款使用工具生成的声音。

标签: `UI sounds` · `Short cues` · `Sound synthesis` · `WAV` · `CC0`. 资料审阅日期: 2026-12-03. 延伸阅读: [Browser editor and desktop downloads](https://sfbgames.itch.io/chiptone#download)

**[BeepBox](https://www.beepbox.co/)**

先写一小段旋律，在独立声部加上和声和鼓点，再拖动循环边界，听最后一小节能否自然接回开头。乐曲数据保存在网址中，其他人打开同一链接就能听到并修改这份编曲。

标签: `Music composition` · `Chiptune` · `Loops` · `Pattern sequencer` · `Browser`. 资料审阅日期: 2026-12-03. 延伸阅读: [Editor and synthesizer source](https://github.com/johnnesky/beepbox)

**[Unity Audio Mixer](https://docs.unity3d.com/Manual/AudioMixer.html)**

把各个 Audio Source 分配到混音组，调整组音量并保存快照。对白出现时可以降低音乐电平。试玩时在快照之间渐变，反复打开、关闭菜单，听音量是否突然跳变。

标签: `Audio mixing` · `Mixer groups` · `Snapshots` · `Dialogue` · `Unity`. 资料审阅日期: 2026-12-03. 延伸阅读: [Mixer groups, ducking and snapshots](https://docs.unity3d.com/Manual/AudioMixerOverview.html) · [Blend between snapshots](https://docs.unity3d.com/ScriptReference/Audio.AudioMixer.TransitionToSnapshots.html)

**[Unreal Engine MetaSounds](https://dev.epicgames.com/documentation/en-us/unreal-engine/metasounds-quick-start)**

Epic 的入门示例在 MetaSound 图中制作环境风声，再从蓝图传入玩家速度。可以先在编辑器中试听参数范围，然后进入关卡，对比静止、行走和冲刺三个状态。

标签: `Procedural audio` · `Gameplay parameters` · `Ambience` · `DSP graph` · `Unreal Engine`. 资料审阅日期: 2026-12-03. 延伸阅读: [MetaSound sources, patches and presets](https://dev.epicgames.com/documentation/en-us/unreal-engine/metasounds-reference-guide-in-unreal-engine)

</details>

### 教程

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Audacity · 剪出无缝循环](https://support.audacityteam.org/music/working-with-audio-loops/making-audio-loops) | 把环境录音或一段音乐剪成衔接自然的循环音频。 | 指南与示例 | 美术资产 |
| [Wwise 201 · 为音乐状态编写连接段](https://www.youtube.com/watch?v=yFr6LiQyeSk) | 为探索到战斗的音乐切换加入连接段，再设置提示点和淡入淡出。 | 指南与示例 | 美术资产 / 场景 |
| [Defold · 控制同一音效的重复播放](https://defold.com/manuals/sound/) | 用音效触发间隔和分组音量，让高频触发的音效仍然清楚。 | 指南与示例 | 美术资产 / 代码开发 |
| [Phaser 4 · 按标记播放音效片段](https://phaser.io/oss/examples/v4.1.0/audio/Web%20Audio/view/audiosprite) | 用一个音频文件和一份 JSON 标记表，按名称播放各个游戏音效。 | 指南与示例 | 美术资产 / 代码开发 |
| [FMOD 2.04 · 按台词键播放配音](https://www.fmod.com/docs/2.04/studio/working-with-instruments.html#audio-table-instruments) | 用一张音频表和一个播放事件试听、触发多条配音。 | 指南与示例 | 美术资产 / 代码开发 |
| [Unity · 按所选语言切换配音](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/QuickStartGuideWithVariants.html#localize-audio) | 将 AudioSource 绑定到资产表，让切换语言时自动选用正确的音频。 | 指南与示例 | 美术资产 / 代码开发 |
| [Ren’Py · 让配音自动匹配台词](https://www.renpy.org/doc/html/voice.html#automatic-voice) | 用 Ren’Py 的台词 ID 命名录音，并让引擎自动在配音通道播放。 | 指南与示例 | 美术资产 / 代码开发 |
| [Unity · 在游戏与暂停混音之间切换](https://docs.unity.com/en-us/engine/6000.6/manual/audio/mixer/mixer) | 制作两种混音快照，让暂停菜单打开时自动降低音量并加上滤波。 | 指南与示例 | 美术资产 / 代码开发 |
| [MDN · 在玩家操作后开启网页游戏音频](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) | 将开始按钮与 AudioContext 相连，确认浏览器暂缓播放时，游戏仍可操作。 | 指南与示例 | 代码开发 / 发布 |
| [FMOD · 用转速驱动卡丁车引擎音效](https://www.fmod.com/docs/2.03/unity/integration-tutorial.html) | 将 Unity 中实时变化的转速参数传给 FMOD，让引擎音效随卡丁车加速而变化。 | 指南与示例 | 美术资产 / 代码开发 |
| [Unreal · 用 MetaSounds 生成旋律](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-procedural-music-with-metasounds) | 搭建可试听的音乐图，从音阶中选取音符并合成旋律。 | 指南与示例 | 美术资产 / 场景 |
| [Godot · 让画面节拍对齐音频播放](https://store.godotengine.org/asset/godot-foundation/audio-bpm-sync-demo/) | 在固定速度的音乐播放时，对照音频时钟和系统时钟的节拍。 | 指南与示例 | 代码开发 / 场景 |
| [FMOD · 拆解《Celeste》的原始混音](https://www.fmod.com/docs/2.04/studio/appendix-a-celeste.html) | 打开带有声音设计师注释的游戏音频工程，试听事件，或边玩边调混音。 | 指南与示例 | 美术资产 / 场景 |
| [Wwise · 试听房间的混响区域](https://github.com/audiokinetic/Gyms/blob/main_24.1/Documentation/Gyms/README.md#single-collision-reverb-zone-with-room-tone) | 在可交互的示例房间里调整混响区域，听环境底噪的变化。 | 指南与示例 | 美术资产 / 场景 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Audacity · 剪出无缝循环](https://support.audacityteam.org/music/working-with-audio-loops/making-audio-loops)**

划定循环区间，试听首尾交接处，再放大波形调整边界。导出前将循环部分复制到新音轨或工程。最后在目标引擎里连续播放导出的文件并试听接缝。

标签: `Audacity` · `Loop points` · `Ambience` · `WAV`. 资料审阅日期: 2026-12-03. 延伸阅读: [在编辑器中试听循环音频](https://www.audacityteam.org/manual/toolbar/transport/)

**[Wwise 201 · 为音乐状态编写连接段](https://www.youtube.com/watch?v=yFr6LiQyeSk)**

用 Audiokinetic 的课程练习连接段和转场规则优先级。为同一对曲段分别设置直接淡化和通过连接段的切换，试听两种衔接方式。书面示例还给出了试听转场的步骤。

标签: `Wwise` · `Music segments` · `Adaptive music` · `Transitions`. 资料审阅日期: 2026-12-03. 延伸阅读: [文字版转场练习](https://www.audiokinetic.com/download/documents/WwiseProjectAdventure_en.pdf#page=168)

**[Defold · 控制同一音效的重复播放](https://defold.com/manuals/sound/)**

跟着声音组件和触发间隔示例，连续触发同一拾取音效，比较限制间隔前后的效果。用声音分组单独调节音效音量，再参考手册保留播放 ID 以控制单个播放实例。

标签: `Defold` · `Lua` · `Sound effects` · `Mixing`. 资料审阅日期: 2026-12-03. 延伸阅读: [声音 API](https://defold.com/ref/sound-lua/)

**[Phaser 4 · 按标记播放音效片段](https://phaser.io/oss/examples/v4.1.0/audio/Web%20Audio/view/audiosprite)**

打开 Phaser 4.1 在线示例，同时查看源码。根据 JSON 的片段位置，分别播放同一资源中的两个音效。在自己的示例里调整一个标记，检查是否会误播紧邻的下一段。

标签: `Phaser 4` · `Audio sprites` · `Web Audio` · `Sound effects`. 资料审阅日期: 2026-12-03.

**[FMOD 2.04 · 按台词键播放配音](https://www.fmod.com/docs/2.04/studio/working-with-instruments.html#audio-table-instruments)**

在 Studio 事件里添加 Audio Table Instrument，用两个键试听不同台词。运行时由游戏填充事件实例的键队列。若有多语言配音，构建本地化音频表并加载对应语言的音频包。

标签: `FMOD Studio 2.04` · `Voice acting` · `Audio tables` · `Localization`. 资料审阅日期: 2026-12-03. 延伸阅读: [FMOD 2.04 运行时变更](https://www.fmod.com/docs/2.04/api/welcome-whats-new-204.html)

**[Unity · 按所选语言切换配音](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/QuickStartGuideWithVariants.html#localize-audio)**

按 Localization 1.5 快速指南新建语言区域和资产表，把每种语言的音频放在同一表项。在 AudioSource 添加 Localize Audio Clip Event 后，通过运行模式切换语言并确认音频变化。

标签: `Unity` · `Localization 1.5` · `Voice acting` · `AudioSource`. 资料审阅日期: 2026-12-03.

**[Ren’Py · 让配音自动匹配台词](https://www.renpy.org/doc/html/voice.html#automatic-voice)**

通过脚本工具查看台词 ID，按约定路径存放配音文件，再设置自动配音的路径格式。运行一段对话，使用配音重播确认当前声音和台词对应。

标签: `Ren’Py` · `Voice acting` · `Visual novels` · `Dialogue`. 资料审阅日期: 2026-12-03.

**[Unity · 在游戏与暂停混音之间切换](https://docs.unity.com/en-us/engine/6000.6/manual/audio/mixer/mixer)**

先把声音路由到混音器分组，再保存游戏中和暂停时的两份快照。在菜单打开、关闭时使用快照切换接口做渐变。比较两份快照的效果器设置，并试听恢复游戏时的变化。

标签: `Unity 6.6` · `Audio Mixer` · `Snapshots` · `Mixing`. 资料审阅日期: 2026-12-03. 延伸阅读: [快照切换 API](https://docs.unity3d.com/6000.6/Documentation/ScriptReference/Audio.AudioMixerSnapshot.TransitionTo.html)

**[MDN · 在玩家操作后开启网页游戏音频](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices)**

用 MDN 示例查看音频上下文状态，在点击或触屏后恢复播放。将做法用到自己的构建，重新加载以确认互动前没有启动声音，再在游戏实际使用的嵌入页面里检查相同流程。

标签: `Web Audio` · `Browser games` · `Autoplay` · `AudioContext`. 资料审阅日期: 2026-12-03. 延伸阅读: [浏览器自动播放指南](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)

**[FMOD · 用转速驱动卡丁车引擎音效](https://www.fmod.com/docs/2.03/unity/integration-tutorial.html)**

这份 FMOD 2.03 教程使用 Unity 2021.3 或更早版本、Karting Microgame 模板及 FMOD Studio 示例工程。构建音频库，绑定引擎事件，先听固定转速的声音。再把车速映射到转速参数，开一圈听加速时的变化。

标签: `FMOD 2.03` · `Unity 2021.3` · `Interactive audio` · `RPM`. 资料审阅日期: 2026-12-03. 延伸阅读: [卡丁车微型游戏工程](https://assetstore.unity.com/packages/templates/packs/karting-microgame-3d-sample-project-150956)

**[Unreal · 用 MetaSounds 生成旋律](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-procedural-music-with-metasounds)**

Epic 的 Unreal Engine 5.9 教程从立体声 MetaSound Source 开始。连接节拍与旋律生成部分，把 MIDI 音符换算为频率并送入正弦振荡器。触发新的旋律，听音阶或节拍设置如何改变乐句。

标签: `Unreal Engine 5.9` · `MetaSounds` · `Procedural music` · `Synthesis`. 资料审阅日期: 2026-12-03. 延伸阅读: [MetaSounds 参考手册](https://dev.epicgames.com/documentation/en-us/unreal-engine/metasounds-reference-guide-in-unreal-engine)

**[Godot · 让画面节拍对齐音频播放](https://store.godotengine.org/asset/godot-foundation/audio-bpm-sync-demo/)**

先打开浏览器演示，或下载适用于 Godot 4.7 的 GDScript 工程。切换两种计时方法，对照画面节拍与音乐，再检查工程中的 AudioServer 调用，将需要的计时方式用于节奏游戏提示。

标签: `Godot 4.7` · `BPM` · `Audio timing` · `GDScript`. 资料审阅日期: 2026-12-03. 延伸阅读: [打开节拍同步演示](https://godotengine.github.io/godot-demo-projects/audio/bpm_sync/)

**[FMOD · 拆解《Celeste》的原始混音](https://www.fmod.com/docs/2.04/studio/appendix-a-celeste.html)**

FMOD 2.04 手册提供原始工程的下载说明。下载需免费账户，打开工程需 FMOD Studio 1.10.x。可在 Studio 中阅读 Power Up Audio 的事件注释并试听。要用 Live Update 边玩边调，还需持有 Windows 或 Mac 版《Celeste》。工程附有自己的使用协议。

标签: `FMOD Studio 1.10` · `Celeste` · `Original project` · `Live Update`. 资料审阅日期: 2026-12-03. 延伸阅读: [FMOD 工程下载](https://www.fmod.com/download)

**[Wwise · 试听房间的混响区域](https://github.com/audiokinetic/Gyms/blob/main_24.1/Documentation/Gyms/README.md#single-collision-reverb-zone-with-room-tone)**

使用 Audiokinetic 的 Wwise Gyms 2024.1 分支。为 Unity 工程集成对应版本的 Wwise 并生成 SoundBank。打开 Single Collision Reverb Zone with Room Tone 场景，移动听者并修改区域参数，对照环境声的差异。

标签: `Wwise 2024.1` · `Unity` · `Spatial audio` · `Reverb zones`. 资料审阅日期: 2026-12-03. 延伸阅读: [Unity 示例配置与操作](https://github.com/audiokinetic/Gyms/blob/main_24.1/Unity/README.md)

</details>

<a id="production"></a>

## 游戏生成与设计

### MCP 服务

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [godot-mcp-chatgpt (AAAYNMMM)](https://github.com/AAAYNMMM/godot-mcp-chatgpt) · 2026 | 以项目为范围的 Godot 编辑器 MCP 插件，以紧凑工具接口支持场景编辑、检查、试玩与诊断。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [UE5 MCP (cutehusky)](https://github.com/cutehusky/ue5-mcp) · 2026 | Unreal Engine 5 编辑器插件和 Python MCP 集成，面向内容编辑、能力检查及测试流程。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot Antigravity MCP (kmaksuut)](https://github.com/kmaksuut/godot-antigravity-mcp) · 2026 | 面向 Google Antigravity 的 Godot 编辑器桥接工具，包含运行观察、项目诊断和本地开发功能。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Unity Code MCP Server (Signal Loop)](https://github.com/Signal-Loop/UnityCodeMCPServer) · 2026 | Unity 编辑器 MCP 工具注册与游戏视图测试桥接，面向脚本执行、编辑操作、输入与观察。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Playcaller (takashicompany)](https://github.com/takashicompany/playcaller) · 2026 | 面向 Unity 编辑器的 MCP 输入与截图桥接，支持坐标式游戏测试操作。 | 工具与平台 | 测试验证 / 代码开发 |
| [Gameplay MCP (nowsprinting)](https://github.com/nowsprinting/gameplay-mcp) · 2026 | 嵌入 Unity 玩家构建的 MCP 服务，向代理暴露游戏定义的动作、场景检查与截图。 | 工具与平台 | 测试验证 / 代码开发 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[godot-mcp-chatgpt (AAAYNMMM)](https://github.com/AAAYNMMM/godot-mcp-chatgpt)**

固定注册表暴露场景、脚本、运行时和诊断接口及分组操作，本地服务仅绑定回环且选择随机路径；隧道 stub 测试验证夹具授权与请求关联，并非真实远端连接器。作者报告 Windows 和 Godot 4.7.2 回归测试，未独立复现。远程编辑桥可修改活动项目，需用户控制凭据及隔离环境。根代码 MIT，未连接、录入凭据、安装或运行引擎与测试。

标签: `Godot` · `MCP` · `Editor automation` · `Runtime observation` · `Security boundaries`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/AAAYNMMM/godot-mcp-chatgpt/tree/7b6dfcca7c7634f7392c8027100a81bba186b867) · [Pinned LICENSE](https://github.com/AAAYNMMM/godot-mcp-chatgpt/blob/7b6dfcca7c7634f7392c8027100a81bba186b867/LICENSE) · [Pinned README.md](https://github.com/AAAYNMMM/godot-mcp-chatgpt/blob/7b6dfcca7c7634f7392c8027100a81bba186b867/README.md) · [Pinned SECURITY.md](https://github.com/AAAYNMMM/godot-mcp-chatgpt/blob/7b6dfcca7c7634f7392c8027100a81bba186b867/SECURITY.md) · [Pinned addons/godot_mcp_chatgpt/core/public_tool_surface.gd](https://github.com/AAAYNMMM/godot-mcp-chatgpt/blob/7b6dfcca7c7634f7392c8027100a81bba186b867/addons/godot_mcp_chatgpt/core/public_tool_surface.gd) · [Pinned addons/godot_mcp_chatgpt/web/local_mcp_server.gd](https://github.com/AAAYNMMM/godot-mcp-chatgpt/blob/7b6dfcca7c7634f7392c8027100a81bba186b867/addons/godot_mcp_chatgpt/web/local_mcp_server.gd) · [Pinned server/test/secureTunnelStub.test.ts](https://github.com/AAAYNMMM/godot-mcp-chatgpt/blob/7b6dfcca7c7634f7392c8027100a81bba186b867/server/test/secureTunnelStub.test.ts)

**[UE5 MCP (cutehusky)](https://github.com/cutehusky/ue5-mcp)**

固定插件清单标明 beta 状态和引擎插件依赖，Python 启动脚本可能创建虚拟环境并安装依赖。能力冒烟测试断言响应结构与各类别支持标记，不证明任务成功或完整功能覆盖。作者截至 2026 年 11 月 3 日明确记录 60 个未测试、部分验证或受阻的条目，报告 UE 5.7.1 Windows 测试。需隔离编辑器项目；根代码 MIT，未执行引擎、依赖安装及测试。

标签: `Unreal Engine` · `MCP` · `Capability matrix` · `Editor tools` · `Test boundaries`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/cutehusky/ue5-mcp/tree/ba4b380be9d6dbe95bea48d46d51e97a31f2da71) · [Pinned LICENSE](https://github.com/cutehusky/ue5-mcp/blob/ba4b380be9d6dbe95bea48d46d51e97a31f2da71/LICENSE) · [Pinned Python/MCP/mcp_server.py](https://github.com/cutehusky/ue5-mcp/blob/ba4b380be9d6dbe95bea48d46d51e97a31f2da71/Python/MCP/mcp_server.py) · [Pinned Python/MCP/tests/smoke_capabilities_live.py](https://github.com/cutehusky/ue5-mcp/blob/ba4b380be9d6dbe95bea48d46d51e97a31f2da71/Python/MCP/tests/smoke_capabilities_live.py) · [Pinned README.md](https://github.com/cutehusky/ue5-mcp/blob/ba4b380be9d6dbe95bea48d46d51e97a31f2da71/README.md) · [Pinned UE5_MCP.uplugin](https://github.com/cutehusky/ue5-mcp/blob/ba4b380be9d6dbe95bea48d46d51e97a31f2da71/UE5_MCP.uplugin) · [Pinned UNTESTED_FEATURES.md](https://github.com/cutehusky/ue5-mcp/blob/ba4b380be9d6dbe95bea48d46d51e97a31f2da71/UNTESTED_FEATURES.md)

**[Godot Antigravity MCP (kmaksuut)](https://github.com/kmaksuut/godot-antigravity-mcp)**

固定 WebSocket 实现默认绑定回环，但可配置监听主机且令牌可选，不代表安全保证。stdio 测试源创建临时夹具，检查工具、诊断、脚本大纲和知识逻辑，不是实际游戏端到端质量验证。Android 部署和编辑器修改需隔离且授权；根代码 MIT，未连接设备、输入凭据、安装或运行测试。

标签: `Godot` · `MCP` · `Antigravity` · `Editor diagnostics` · `Runtime observation`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/kmaksuut/godot-antigravity-mcp/tree/e0a3c1b5abb2cf9f82f4254e9dd25a5ee494ca9e) · [Pinned LICENSE](https://github.com/kmaksuut/godot-antigravity-mcp/blob/e0a3c1b5abb2cf9f82f4254e9dd25a5ee494ca9e/LICENSE) · [Pinned README.md](https://github.com/kmaksuut/godot-antigravity-mcp/blob/e0a3c1b5abb2cf9f82f4254e9dd25a5ee494ca9e/README.md) · [Pinned addons/godot_antigravity_mcp/core/ws_server.gd](https://github.com/kmaksuut/godot-antigravity-mcp/blob/e0a3c1b5abb2cf9f82f4254e9dd25a5ee494ca9e/addons/godot_antigravity_mcp/core/ws_server.gd) · [Pinned scripts/test-mcp.mjs](https://github.com/kmaksuut/godot-antigravity-mcp/blob/e0a3c1b5abb2cf9f82f4254e9dd25a5ee494ca9e/scripts/test-mcp.mjs)

**[Unity Code MCP Server (Signal Loop)](https://github.com/Signal-Loop/UnityCodeMCPServer)**

固定注册表通过反射发现工具类型并处理类型加载失败。EditMode 测试覆盖夹具工具、提示及资源注册，PlayMode 测试源使用 Unity Input System 设备与 action assets。生成的 C# 具有编辑器权限，只宜用于授权隔离项目。作者报告特定 Unity 版本，未独立运行、安装引擎或执行测试；根代码 MIT。

标签: `Unity` · `MCP` · `Editor reflection` · `Input System` · `Test coverage`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/Signal-Loop/UnityCodeMCPServer/tree/6c278576c7f1f32f86902d372aa1ee4f0b45ce51) · [Pinned Assets/Plugins/UnityCodeMcpServer/Editor/Registry/McpRegistry.cs](https://github.com/Signal-Loop/UnityCodeMCPServer/blob/6c278576c7f1f32f86902d372aa1ee4f0b45ce51/Assets/Plugins/UnityCodeMcpServer/Editor/Registry/McpRegistry.cs) · [Pinned Assets/Tests/EditMode/McpRegistryTests.cs](https://github.com/Signal-Loop/UnityCodeMCPServer/blob/6c278576c7f1f32f86902d372aa1ee4f0b45ce51/Assets/Tests/EditMode/McpRegistryTests.cs) · [Pinned Assets/Tests/PlayMode/PlayUnityGameToolTests.cs](https://github.com/Signal-Loop/UnityCodeMCPServer/blob/6c278576c7f1f32f86902d372aa1ee4f0b45ce51/Assets/Tests/PlayMode/PlayUnityGameToolTests.cs) · [Pinned LICENSE](https://github.com/Signal-Loop/UnityCodeMCPServer/blob/6c278576c7f1f32f86902d372aa1ee4f0b45ce51/LICENSE) · [Pinned README.md](https://github.com/Signal-Loop/UnityCodeMCPServer/blob/6c278576c7f1f32f86902d372aa1ee4f0b45ce51/README.md)

**[Playcaller (takashicompany)](https://github.com/takashicompany/playcaller)**

固定包 0.1.4 目标 Unity 2022.3；C# 输入处理要求 Play Mode，将截图左上原点坐标映射到引擎坐标，通过射线检测分发 EventSystem 事件。属于引擎内模拟输入，不证明操作系统级行为。截图输出可接受绝对文件名，需受控路径及隔离项目。根代码 MIT，未执行源码、安装或独立测试。

标签: `Unity` · `MCP` · `Input simulation` · `Game-view capture` · `Playtesting`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/takashicompany/playcaller/tree/924b6be11b0ecf5369b3930b28f93e81b240be32) · [Pinned Editor/Handlers/InputSimulationHandler.cs](https://github.com/takashicompany/playcaller/blob/924b6be11b0ecf5369b3930b28f93e81b240be32/Editor/Handlers/InputSimulationHandler.cs) · [Pinned Editor/Handlers/ScreenshotHandler.cs](https://github.com/takashicompany/playcaller/blob/924b6be11b0ecf5369b3930b28f93e81b240be32/Editor/Handlers/ScreenshotHandler.cs) · [Pinned LICENSE](https://github.com/takashicompany/playcaller/blob/924b6be11b0ecf5369b3930b28f93e81b240be32/LICENSE) · [Pinned README.md](https://github.com/takashicompany/playcaller/blob/924b6be11b0ecf5369b3930b28f93e81b240be32/README.md) · [Pinned package.json](https://github.com/takashicompany/playcaller/blob/924b6be11b0ecf5369b3930b28f93e81b240be32/package.json)

**[Gameplay MCP (nowsprinting)](https://github.com/nowsprinting/gameplay-mcp)**

固定 HTTP 监听器服务管理会话传输，监听地址可配置；集成测试源以客户端 SDK 连接，检查工具发现和禁用状态，测试使用通配监听。不能据此证明认证安全性或正常玩法覆盖。作者描述 IL2CPP 支持及反射保留要求。运行桥需隔离，未经明确授权不应放入公开构建。根代码 MIT，未连接网络、运行玩家程序、安装或执行测试。

标签: `Unity` · `MCP` · `Runtime tooling` · `IL2CPP` · `Semantic game actions`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/nowsprinting/gameplay-mcp/tree/ba2e37767b05c4eeeee86982612f5d81810f86b2) · [Pinned LICENSE.txt](https://github.com/nowsprinting/gameplay-mcp/blob/ba2e37767b05c4eeeee86982612f5d81810f86b2/LICENSE.txt) · [Pinned README.md](https://github.com/nowsprinting/gameplay-mcp/blob/ba2e37767b05c4eeeee86982612f5d81810f86b2/README.md) · [Pinned Runtime/McpServer.cs](https://github.com/nowsprinting/gameplay-mcp/blob/ba2e37767b05c4eeeee86982612f5d81810f86b2/Runtime/McpServer.cs) · [Pinned Tests/Runtime/McpServerTest.cs](https://github.com/nowsprinting/gameplay-mcp/blob/ba2e37767b05c4eeeee86982612f5d81810f86b2/Tests/Runtime/McpServerTest.cs)

</details>

### 智能体

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [OpenGame](https://github.com/leigest519/OpenGame) · 2026 | 使用可复用模板与调试技能生成浏览器游戏项目。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[OpenGame](https://github.com/leigest519/OpenGame)**

通过 Template Skill 和 Debug Skill 将自然语言需求转成 Canvas、Phaser、three.js 等网页项目。公开 CLI 支持 OpenAI 兼容模型端点，论文另介绍 GameCoder-27B。浏览器执行与视觉评判检查构建、可用性和意图对齐；README 将独立评估流程列为后续发布内容。

标签: `Browser games` · `Game Skill` · `Browser feedback` · `GameCoder-27B`. 资料审阅日期: 2026-10-18. 延伸阅读: [论文](https://arxiv.org/abs/2604.18394)

</details>

### 框架

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [3AGameFactory](https://github.com/OpenDCAI/GameFactory-3A) · 2026 | 通过技能包、模型流程和引擎适配器，协调游戏资产、玩法与 UI 制作。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 |
| [Kiln](https://github.com/cozy99999/kiln) · 2026 | 面向智能体的小型 Three.js 引擎，提供无界面规则模拟与脚本化截图工具。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Evercore](https://github.com/Daku-Seikatsu/evercore-sim) · 2026 | 本地无界面游戏世界模拟工具包，提供情境创作、自主居民和因果任务记录。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [PurrNet Cheetah](https://github.com/PurrNet/Cheetah) · 2026 | 独立确定性多人游戏 ECS 模拟层，支持服务器权威、预测与回滚。 | 工具与平台 | 代码开发 / 测试验证 / 发布 |
| [Alan Studios Framework](https://github.com/oalanicolas/alanstudio-framework) · 2026 | 独立于引擎的 AI 游戏开发框架，支持项目发现、里程碑证据、迭代与人工试玩反馈。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Trinkle](https://github.com/CoreSheep/trinkle) · 2026 | 支持多智能体启发式策略实验的框架，由模拟器评分并区分训练、确认、验证和测试阶段。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [3D Game Kit](https://github.com/Yadavbalbir/3d-game-kit) · 2026 | 基于公共地图数据构建可配置三维步行与驾驶环境的浏览器游戏起始框架。 | 工具与平台 | 需求规划 / 代码开发 / 场景 |
| [Game Dev Studio (toilanguyen2910)](https://github.com/toilanguyen2910/game-dev-studio) · 2026 | 可复用的游戏开发角色、技能模板和假设驱动原型工作流。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [SceNoCo Three](https://github.com/RomaRogov/scenoco-three) · 2026 | 采用 TypeScript、Unity 风格场景与行为，并提供确定性测试 API 的 three.js 游戏框架。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Builders Gate](https://github.com/Thepizzapie/BuildersGate) · 2026 | 通过 MCP 协调多代理游戏制作，提供项目级设计、队列和引擎适配。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 / 发布 |
| [Nakama](https://heroiclabs.com/docs/nakama/) | 为游戏接入玩家账号、匹配、持久化数据和多人会话。 | 工具与平台 | 代码开发 / 测试验证 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[3AGameFactory](https://github.com/OpenDCAI/GameFactory-3A)**

编程代理将需求分流到图像、3D、动作、音频等流程，产出资产与引擎原生代码，提供 UE5、Unity、Godot、Blender 和 three.js 的相关上下文。演示混合使用生成与已有资源，名称中的 3A 并非经过验证的商业质量评级。它与可灵的 GameFactory 视频世界模型是不同项目。

标签: `Agent Skills` · `Asset pipelines` · `Multiple engines` · `Game generation`. 资料审阅日期: 2026-10-18. 延伸阅读: [中文文档](https://github.com/OpenDCAI/GameFactory-3A/blob/main/README_zh.md)

**[Kiln](https://github.com/cozy99999/kiln)**

MIT 自有代码和美术，依赖和外部资产遵循各自许可。无界面测试按声明检查不变量、目标和相同种子的哈希；截图工具推进模拟时钟，并可直接赋值模拟状态。测试约束不足会留下覆盖缺口，脚本化截图不能证明正常操作与输入响应。作者报告特定平台检查，本目录未独立运行测试、安装器、游戏媒体或原生导出。

标签: `Three.js` · `Rapier` · `Deterministic simulation` · `Agent game engine` · `QA`. 资料审阅日期: 2026-12-29. 延伸阅读: [Reviewed source revision](https://github.com/cozy99999/kiln/tree/c37537808a50f42a90d6aef4d14b7d95a21ec53b) · [许可协议](https://github.com/cozy99999/kiln/blob/c37537808a50f42a90d6aef4d14b7d95a21ec53b/LICENSE) · [第三方声明](https://github.com/cozy99999/kiln/blob/c37537808a50f42a90d6aef4d14b7d95a21ec53b/THIRD_PARTY.md) · [Headless test source](https://github.com/cozy99999/kiln/blob/c37537808a50f42a90d6aef4d14b7d95a21ec53b/tools/test.mjs) · [Scripted screenshot source](https://github.com/cozy99999/kiln/blob/c37537808a50f42a90d6aef4d14b7d95a21ec53b/tools/shot.mjs)

**[Evercore](https://github.com/Daku-Seikatsu/evercore-sim)**

固定 Apache-2.0 Python 软件包声明零运行时依赖，并描述由提示生成情境后以种子运行、无需持续模型调用的模拟。本地支持契约将确定性限制在相同的受支持特性标记、种子、Python 行为和命令序列。Unity、Unreal 适配器及公开托管仍属实验；作者报告一次本地 Ollama/Qwen 验收冒烟，并非通用兼容证明。草稿版本不等同于发布版本。未安装软件、使用凭据、本地模型、运行时或测试托管。

标签: `Procedural generation` · `Game simulation` · `NPCs` · `Quest systems` · `Python`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Daku-Seikatsu/evercore-sim/tree/ccc96d9646f97446ce5dab3aab7719051486b14a) · [Pinned README.md](https://github.com/Daku-Seikatsu/evercore-sim/blob/ccc96d9646f97446ce5dab3aab7719051486b14a/README.md) · [Pinned code license](https://github.com/Daku-Seikatsu/evercore-sim/blob/ccc96d9646f97446ce5dab3aab7719051486b14a/LICENSE) · [Pinned docs/RELEASE_CANDIDATE.md](https://github.com/Daku-Seikatsu/evercore-sim/blob/ccc96d9646f97446ce5dab3aab7719051486b14a/docs/RELEASE_CANDIDATE.md) · [Pinned pyproject.toml](https://github.com/Daku-Seikatsu/evercore-sim/blob/ccc96d9646f97446ce5dab3aab7719051486b14a/pyproject.toml)

**[PurrNet Cheetah](https://github.com/PurrNet/Cheetah)**

固定 README 描述以引擎语言定义模拟，编译为原生代码或 WebAssembly，并提供服务器权威、预测、回滚与多引擎包。许可记录 Romer Intelligence、Pebbles Games Consultancy 与 Riten SARL。跨机器位一致性及兼容性为作者主张；未运行编译器、样例、服务器或基准。

标签: `Multiplayer` · `Rollback` · `ECS` · `Determinism`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/PurrNet/Cheetah/tree/692eea52d065c603e3d8eef4d9902e34925cb97e) · [Pinned README.md](https://github.com/PurrNet/Cheetah/blob/692eea52d065c603e3d8eef4d9902e34925cb97e/README.md) · [Pinned code license](https://github.com/PurrNet/Cheetah/blob/692eea52d065c603e3d8eef4d9902e34925cb97e/LICENSE)

**[Alan Studios Framework](https://github.com/oalanicolas/alanstudio-framework)**

固定 MIT Python CLI 和工作流文档区分项目信号、报告和真实观察到的玩法，提出从意图到试玩的迭代循环，并为 Web、Unity、Godot、Unreal 等项目选择平台相关上下文。作者明确不声称自动发布、测量趣味性或自动晋升里程碑。已审阅源码片段；未连接工作区、生成项目、访问音频、运行程序或执行测试。

标签: `Production workflow` · `Game development` · `Playtest evidence` · `Agent framework` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/oalanicolas/alanstudio-framework/tree/8e9315d3ca90be8d3955eb4de5d28c568b826df9) · [Pinned README.md](https://github.com/oalanicolas/alanstudio-framework/blob/8e9315d3ca90be8d3955eb4de5d28c568b826df9/README.md) · [Pinned LICENSE](https://github.com/oalanicolas/alanstudio-framework/blob/8e9315d3ca90be8d3955eb4de5d28c568b826df9/LICENSE) · [Pinned game.py](https://github.com/oalanicolas/alanstudio-framework/blob/8e9315d3ca90be8d3955eb4de5d28c568b826df9/scripts/game.py) · [Pinned creative-workflow.md](https://github.com/oalanicolas/alanstudio-framework/blob/8e9315d3ca90be8d3955eb4de5d28c568b826df9/references/creative-workflow.md)

**[Trinkle](https://github.com/CoreSheep/trinkle)**

固定 MIT Python CLI 支持使用明确种子评估、优化及在不调用智能体时测试冻结运行。文档团队协议使用相同训练案例、可选同伴挑战及新确认集，并将验证与测试反馈隔离于智能体提示词。街机样例及合成实验是作者证据，不代表通用游戏 AI 性能；付费模型调用及可信本地策略另计。未运行模拟器、软件包、模型或基准。

标签: `Agent framework` · `Policy evaluation` · `Game AI` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/CoreSheep/trinkle/tree/0779d24467019e713f4e2c742dd212280a9e11d3) · [Pinned README.md](https://github.com/CoreSheep/trinkle/blob/0779d24467019e713f4e2c742dd212280a9e11d3/README.md) · [Pinned LICENSE](https://github.com/CoreSheep/trinkle/blob/0779d24467019e713f4e2c742dd212280a9e11d3/LICENSE) · [Pinned pyproject.toml](https://github.com/CoreSheep/trinkle/blob/0779d24467019e713f4e2c742dd212280a9e11d3/pyproject.toml) · [Pinned docs/feedback.md](https://github.com/CoreSheep/trinkle/blob/0779d24467019e713f4e2c742dd212280a9e11d3/docs/feedback.md) · [Pinned docs/agent-teams.md](https://github.com/CoreSheep/trinkle/blob/0779d24467019e713f4e2c742dd212280a9e11d3/docs/agent-teams.md) · [Pinned src/trinkle/__main__.py](https://github.com/CoreSheep/trinkle/blob/0779d24467019e713f4e2c742dd212280a9e11d3/src/trinkle/__main__.py)

**[3D Game Kit](https://github.com/Yadavbalbir/3d-game-kit)**

固定 MIT 起始框架、软件包及地图转换源码使用 OpenStreetMap 要素生成本地 Three.js 场景，高度、外观及地面细节可能为典型值或虚构。作者说明地形为平面、正式发布版仅支持单人；地图保留 ODbL 及 OpenStreetMap 署名，Microsoft Rocketbox 角色与 Three.js 保留自身条款。视觉输出不是测绘成果或官方场所表示。未请求地图、访问城市、运行游戏、艺术素材、音频或发布。

标签: `Three.js` · `Procedural maps` · `Source review` · `Agent workflow`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Yadavbalbir/3d-game-kit/tree/bad896001a25b2a32571ecf8aa14fdce0584b615) · [Pinned README.md](https://github.com/Yadavbalbir/3d-game-kit/blob/bad896001a25b2a32571ecf8aa14fdce0584b615/README.md) · [Pinned LICENSE](https://github.com/Yadavbalbir/3d-game-kit/blob/bad896001a25b2a32571ecf8aa14fdce0584b615/LICENSE) · [Pinned package.json](https://github.com/Yadavbalbir/3d-game-kit/blob/bad896001a25b2a32571ecf8aa14fdce0584b615/package.json) · [Pinned CLAUDE.md](https://github.com/Yadavbalbir/3d-game-kit/blob/bad896001a25b2a32571ecf8aa14fdce0584b615/CLAUDE.md) · [Pinned tools/make-map.mjs](https://github.com/Yadavbalbir/3d-game-kit/blob/bad896001a25b2a32571ecf8aa14fdce0584b615/tools/make-map.mjs) · [Pinned public/licenses.txt](https://github.com/Yadavbalbir/3d-game-kit/blob/bad896001a25b2a32571ecf8aa14fdce0584b615/public/licenses.txt)

**[Game Dev Studio (toilanguyen2910)](https://github.com/toilanguyen2910/game-dev-studio)**

固定的原型技能围绕单一机制问题设置退出标准和迭代决策。仓库校验器检查目录结构与技能元数据，不证明实际游戏可玩；引擎模板和文档中的平台支持不等于独立测试过的构建。仅审阅来源，未安装或执行脚本、引擎或外部智能体。

标签: `Game design` · `Prototype` · `Agent workflow` · `Templates`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/toilanguyen2910/game-dev-studio/tree/df8c5490149456b5ed329c7f73b61ca5ac9110aa) · [Pinned README.md](https://github.com/toilanguyen2910/game-dev-studio/blob/df8c5490149456b5ed329c7f73b61ca5ac9110aa/README.md) · [Pinned LICENSE](https://github.com/toilanguyen2910/game-dev-studio/blob/df8c5490149456b5ed329c7f73b61ca5ac9110aa/LICENSE) · [Pinned SKILL.md](https://github.com/toilanguyen2910/game-dev-studio/blob/df8c5490149456b5ed329c7f73b61ca5ac9110aa/skills/prototype/SKILL.md) · [Pinned validate.sh](https://github.com/toilanguyen2910/game-dev-studio/blob/df8c5490149456b5ed329c7f73b61ca5ac9110aa/scripts/validate.sh)

**[SceNoCo Three](https://github.com/RomaRogov/scenoco-three)**

固定核心模块导出 play、simulate、行为与运行辅助接口；测试文档描述无浏览器固定步长模拟、游戏状态查询和明确的浏览器操作方式。核心依赖共享内核与 three.js；编辑器及引擎导出未独立验证。未访问游戏示例、素材、音频或模型，也未执行运行。

标签: `Three.js` · `Testing` · `Game framework` · `TypeScript`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/RomaRogov/scenoco-three/tree/b3e893a7687a77308e328b6ab616201576b7a67d) · [Pinned README.md](https://github.com/RomaRogov/scenoco-three/blob/b3e893a7687a77308e328b6ab616201576b7a67d/README.md) · [Pinned LICENSE](https://github.com/RomaRogov/scenoco-three/blob/b3e893a7687a77308e328b6ab616201576b7a67d/LICENSE) · [Pinned package.json](https://github.com/RomaRogov/scenoco-three/blob/b3e893a7687a77308e328b6ab616201576b7a67d/packages/core/package.json) · [Pinned index.ts](https://github.com/RomaRogov/scenoco-three/blob/b3e893a7687a77308e328b6ab616201576b7a67d/packages/core/src/index.ts) · [Pinned TESTING.md](https://github.com/RomaRogov/scenoco-three/blob/b3e893a7687a77308e328b6ab616201576b7a67d/packages/core/TESTING.md) · [Pinned SKILL.md](https://github.com/RomaRogov/scenoco-three/blob/b3e893a7687a77308e328b6ab616201576b7a67d/skills/scenoco-game/SKILL.md)

**[Builders Gate](https://github.com/Thepizzapie/BuildersGate)**

固定 FastMCP 服务描述按调用选择项目与上下文隔离；CLI 提供初始化、采用已有项目、仪表板和客户端配置。作者文档描述 SQLite 协调、文件锁及审查门槛，以 Windows 为主且没有内置金额上限。供应商生成服务可能产生费用；未访问外部服务、项目、凭据、音乐、音频、安装或运行时。

标签: `MCP` · `Multi-agent` · `Godot` · `Production workflow`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Thepizzapie/BuildersGate/tree/9cd0fce2ad42e27df2c7cd2cabae983d0d8c0499) · [Pinned README.md](https://github.com/Thepizzapie/BuildersGate/blob/9cd0fce2ad42e27df2c7cd2cabae983d0d8c0499/README.md) · [Pinned LICENSE](https://github.com/Thepizzapie/BuildersGate/blob/9cd0fce2ad42e27df2c7cd2cabae983d0d8c0499/LICENSE) · [Pinned pyproject.toml](https://github.com/Thepizzapie/BuildersGate/blob/9cd0fce2ad42e27df2c7cd2cabae983d0d8c0499/pyproject.toml) · [Pinned server.py](https://github.com/Thepizzapie/BuildersGate/blob/9cd0fce2ad42e27df2c7cd2cabae983d0d8c0499/src/bgate_mcp/server.py) · [Pinned main.py](https://github.com/Thepizzapie/BuildersGate/blob/9cd0fce2ad42e27df2c7cd2cabae983d0d8c0499/src/bgate_cli/main.py)

**[Nakama](https://heroiclabs.com/docs/nakama/)**

用官方 Docker Compose 示例在本机启动 Nakama 服务器和兼容数据库。选择适合所用引擎的客户端 SDK，让两个测试账号加入同一场对局，对比双方看到的状态。转发模式下，服务器只负责转发游戏消息。若需由服务器验证玩家操作，则需在权威对局处理器中编写规则。

标签: `Multiplayer` · `Game backend` · `Matchmaking` · `Player data`. 资料审阅日期: 2026-12-10. 延伸阅读: [使用 Docker Compose 在本地部署](https://heroiclabs.com/docs/nakama/getting-started/docker-quickstart/) · [中继与服务端权威联机](https://heroiclabs.com/docs/nakama/concepts/multiplayer/) · [Nakama 服务端源码](https://github.com/heroiclabs/nakama) · [Defold 服务端权威井字棋教程](https://defold.com/2021/03/02/Creating-online-games-using-Nakama-and-Defold/)

</details>

### 技能包

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Game Dev Skills (Thiago Lopes)](https://github.com/ThiagoFdaSLopes/game-dev-skills) · 2026 | 跨引擎游戏开发智能体指令集，提供项目配置及规划、实现、审查、调试、测试和优化技能。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Godot Agent Kit (Kotaro Yamazaki)](https://github.com/kotaroyamazaki/godot-agent-kit) · 2026 | 面向 Godot 的小型 Claude Code 技能包，用于盲测新手引导、截图与脚本诊断。 | 工具与平台 | 代码开发 / 测试验证 |
| [GameForge (Quinten Mertesdorf)](https://github.com/qmertesdorf/GameForge) · 2026 | 以清单为主线的 Godot 移动游戏制作流程，分离设计、实现、验证、玩法深化、素材及打包。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 / 发布 |
| [Godot Agent Skill (Fern Forest Games)](https://github.com/fernforestgames/agent-skill-godot) · 2026 | 面向 Godot 4 的开发技能，涵盖文档查询、类型化 GDScript、语法检查和 GUT 测试。 | 工具与平台 | 代码开发 / 测试验证 |
| [The Level Design Book · 社区关卡设计 Skill](https://github.com/OpenEnvision/GameMap/tree/main/docs/skills/level-design) · 2026 | 基于 The Level Design Book 的非官方通用技能包，覆盖关卡简报、灰盒、遭遇、引导和基于试玩记录的评审。 | 工具与平台 | 需求规划 / 场景 / 测试验证 / 发布 |
| [Wharton Game Development Skillset](https://github.com/wharton-generative-ai-labs/gamedev-skillset) · 2026 | 覆盖游戏愿景、灰盒、内容、视觉、打磨和交付的分阶段智能体技能集。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 测试验证 / 发布 |
| [MAGA (Make Any Game Advanced)](https://github.com/lidge-jun/maga) · 2026 | 具备发布前试玩循环及许可证检查的跨引擎游戏智能体技能。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 / 发布 |
| [Godot Gamestudio](https://github.com/schmoenraad/godot-gamestudio) · 2026 | 协调制作、审阅与质检智能体角色的受监督 Godot 游戏开发工作流。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [MonkeyMode](https://github.com/AidenKim923/MonkeyMode) · 2026 | 面向多种编码代理的游戏开发流程技能，提供引擎适配与明确验证等级。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 / 发布 |
| [godot-kit](https://github.com/someamount2190/godot-kit) · 2026 | 包含实际静态场景检查、启动预检、视口捕获和场景报告工具的 Godot 智能体技能。 | 工具与平台 | 代码开发 / 测试验证 |
| [glTF Game Dev Kit](https://github.com/pierrejochem/gltf-gamedev-kit) · 2026 | 结构化 3D 游戏开发技能包，提供参考源码、资产检查与验证脚本。 | 工具与平台 | 需求规划 / 美术资产 / 场景 / 测试验证 |
| [godot-agent-testing](https://github.com/Marv-Agent/godot-agent-testing) · 2026 | 面向 Godot 智能体的测试技能，提供加载检查、功能测试报告与资源并发保护。 | 工具与平台 | 代码开发 / 测试验证 |
| [qa-game · testland](https://github.com/testland/qa) · 2026 | 面向 Unity、Unreal 与 Godot 的游戏测试编写技能包，涵盖场景设计、测试分类和基于证据的回归流程。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Keyframe Coach](https://github.com/Guilherme-M-Mateus/keyframe-coach) · 2026 | Claude Code 文本技能，用于规划、审查和导出 Blender 虚构游戏角色动画。 | 工具与平台 | 需求规划 / 美术资产 / 测试验证 |
| [Blender Unreal Pipeline Skill](https://github.com/AiverReaver/blender-unreal-pipeline-skill) · 2026 | Claude Code 技能，记录 Blender 到 Unreal 游戏资产交接及验证流程。 | 工具与平台 | 需求规划 / 美术资产 / 测试验证 |
| [Codex Godot Game Studio](https://github.com/jeffxuan/codex-godot-game-studio) · 2026 | 八项面向 Godot 的 Codex 技能及便携 Python 检查，服务游戏项目与发布证据。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Isometric Game Agent Skills](https://github.com/0xheycat/isometric-game-skills) · 2026 | 面向等距视角资产流程、瓦片地图、深度排序、拾取和 Canvas2D 场景原型的 Agent 技能合集。 | 工具与平台 | 需求规划 / 美术资产 / 代码开发 / 测试验证 |
| [ForgeSkills](https://github.com/sekaikx/ForgeSkills) · 2026 | 具有产物验收门槛的游戏开发技能库，提供可量化视觉和几何检查。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 测试验证 |
| [Meng To Game Development Skills](https://github.com/MengTo/Skills/tree/e822e1e038c94172ed35ecf986c81249795bb7a8/agent-skills/game-development) · 2026 | 面向 Three.js 和网页游戏的资产契约、玩法验证、性能与发布证据技能工作流。 | 工具与平台 | 美术资产 / 代码开发 / 测试验证 / 发布 |
| [Godot Skills (vl4dt)](https://github.com/vl4dt/godot-skills) · 2026 | 具有 Pi 软件包与无界面开发、测试流程的 Godot 4.x 智能体技能。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |
| [Blender Agent Studio](https://github.com/ifBars/blender-agent-studio) · 2026 | 具备技术与视觉资产检查的智能体引导 Blender 建模和动画流程。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [playreel](https://github.com/senrecep/playreel) · 2026 | Claude Code 游戏润色技能插件，强调脚本试玩、性能测量和前后视觉证据。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Game Reviewer Skill](https://github.com/Datto27/game-reviewer-skill) · 2026 | 面向证据的游戏审阅技能，包含项目检查、类型校准、运行时观察与误报排除。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Game Feel](https://github.com/jalapenoseed/game-feel) · 2026 | 带类型化检查以及迭代视觉和交互润色流程的游戏手感与可读性技能。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Xogot iOS 3D Game Development Skills](https://github.com/rookiegamezstudio/xogot-ios-3d-skills) · 2026 | 描述 Xogot iOS 场景创建、视口证据和嵌入游戏试玩流程的智能体技能。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |
| [GameDev Craft](https://github.com/ndragun92/gamedev-craft) · 2026 | 提供游戏设计及整包审阅技能，强调按优先级列证据与手动评估案例。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Unity Game-dev Workflow](https://github.com/Ghost---Shadow/claude-unity-gamedev-workflow) · 2026 | 用于 Unity 编辑器桥接检查、异步截图、工作树任务说明及人工视觉审阅的 Claude Code 流程套件。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Godot Agent Skills (EL4CTEO)](https://github.com/EL4CTEO/godot-skills) · 2026 | 面向 Godot 4.8 的智能体技能，支持类型检查、局部 API 查询、场景编辑与引擎验证。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [PlayDreams Harness](https://github.com/LeanEntropy/playdreams-harness) · 2026 | 面向 Claude Code 的多引擎生产框架，包含受门控的原型与生产流程、智能体角色及项目契约。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 / 发布 |
| [Game Juice](https://github.com/m4bwav/game-juice) · 2026 | 用于梳理游戏手感反馈、提出可逆优化和发现可读性或无障碍风险的智能体技能。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [deslop-game](https://github.com/jvallejoarguez/deslop-game) · 2026 | 面向游戏开发者的设计审阅技能，找出重复设计选择，交由人工评估。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Nick Game Skills](https://github.com/nickthelegend/nick-game-skills) · 2026 | 适用于不同引擎的游戏开发、美术指导和可重复浏览器 QA 的智能体技能与模板流程。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [2D GameDev Architect (GDA)](https://github.com/sebakine/2d-gamedev-architect-skill) · 2026 | 带有离线 Rust 项目诊断、明确里程碑及 QA 路由的 2D 与 2.5D 智能体工作流。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Game UX Skill](https://github.com/hiddentao/game-ux-skill) · 2026 | 针对游戏界面设计与审阅的技能，关注世界观内 UI、屏幕可读性、输入及无障碍。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Unreal Game Dev Skills](https://github.com/stahura/game-dev-skills) · 2026 | 两项面向 Unreal Engine 的创意指导及 RPG 制作技能，源于作者报告的原型开发流程。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 |
| [Roblox UI Check](https://github.com/Kwankawjin/roblox-ui-check) · 2027 | 结合截图与实时 UI 布局检查的 Roblox Studio 多设备模拟审阅技能。 | 工具与平台 | 场景 / 测试验证 |
| [Lean Build for Unreal Engine](https://github.com/Reps85/unreal-lean-build) · 2026 | 面向 Windows Unreal Engine 5.9 的简洁构建、编辑器与日志工作流技能和本地辅助器。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Game Craft Skills](https://github.com/HYPERPASTA/game-craft-skills) · 2026 | 包含本地帧耗时与 glTF 检查辅助器的模块化游戏开发技能集合。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 |
| [Gameplay Tuning](https://github.com/shengyang998/gameplay-tuning) · 2026 | 强调精简、明确时间域、重试状态及证据标签的玩法机制审阅技能。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Game Design Agent Skills](https://github.com/qiuaoru-coder/game-design-agent-skills) · 2026 | 将游戏概念转为可测试玩法的两阶段构思及设计审阅技能集合。 | 工具与平台 | 需求规划 / 测试验证 |
| [Godot AI Skills (HBilal)](https://github.com/hbilal9/godot-ai-skills) · 2026 | 面向 Godot 4.6 的专业技能集合，提供调度入口与基于视口的发布质量检查。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 / 发布 |
| [Setcode Gamedev Skills](https://github.com/setcodes/gamedev-skills) · 2026 | 涵盖引擎中立设计、Godot 实现与 Blender 游戏资产优化的技能集合。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 |
| [GameDev Agent Skills (twglhk)](https://github.com/twglhk/gamedev-agent-skills) · 2026 | 源于个人游戏项目实践的玩法、Godot 与 Blender 动画工作流。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 |
| [AI Game Dev Plugin (IvanMurzak)](https://github.com/ivanmurzak/ai-game-dev-plugin) · 2026 | 帮助游戏智能体将 Unity、Godot 和 Unreal 项目连接至 AI Game Developer 的跨引擎配置指南。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [PlayDrop Agent Plugin](https://github.com/playdrop-ai/playdrop-plugin) · 2026 | 用于浏览器游戏私密测试和发布的智能体插件及远程连接指南。 | 工具与平台 | 测试验证 / 发布 |
| [AlterLab GameForge](https://github.com/AlterLab-IEU/AlterLab_GameForge) · 2026 | 包含假设驱动原型和发布隔离测试钩子的游戏开发技能集合。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Godot Engine Skill (VTSTech)](https://github.com/VTSTech/skills) · 2026 | 通用智能体技能仓库中的独立 Godot 4 游戏开发参考技能。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Godot Game Dev Studio (Powehi)](https://github.com/bgrenat/godot-game-dev-studio) · 2026 | 精选 Godot 代理技能发行包，提供 QA 门槛与工作室角色指导。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Game Dev Skills (Thiago Lopes)](https://github.com/ThiagoFdaSLopes/game-dev-skills)**

固定实现和测试技能要求可观测验收条件、独立测试边界、红绿测试及基于新构建的首次使用证据。Godot 配置示例明确尚无首次使用测试记录；README 报告已用 Claude Code 测试，而 Codex 支持尚待确认。根许可 MIT；说明和示例配置并非独立引擎评估，未安装或运行智能体、游戏及测试。

标签: `Agent Skills` · `Game development` · `Development workflow` · `Testing`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/ThiagoFdaSLopes/game-dev-skills/tree/0b57f930cee5fcb5fb4b3f90cf6e41b180e43445) · [Pinned README.md](https://github.com/ThiagoFdaSLopes/game-dev-skills/blob/0b57f930cee5fcb5fb4b3f90cf6e41b180e43445/README.md) · [Pinned LICENSE](https://github.com/ThiagoFdaSLopes/game-dev-skills/blob/0b57f930cee5fcb5fb4b3f90cf6e41b180e43445/LICENSE) · [Pinned skills/game-test/SKILL.md](https://github.com/ThiagoFdaSLopes/game-dev-skills/blob/0b57f930cee5fcb5fb4b3f90cf6e41b180e43445/skills/game-test/SKILL.md) · [Pinned skills/game-implement/SKILL.md](https://github.com/ThiagoFdaSLopes/game-dev-skills/blob/0b57f930cee5fcb5fb4b3f90cf6e41b180e43445/skills/game-implement/SKILL.md) · [Pinned templates/examples/godot.md](https://github.com/ThiagoFdaSLopes/game-dev-skills/blob/0b57f930cee5fcb5fb4b3f90cf6e41b180e43445/templates/examples/godot.md)

**[Godot Agent Kit (Kotaro Yamazaki)](https://github.com/kotaroyamazaki/godot-agent-kit)**

固定技能文档描述中性项目副本的盲测及逐操作预期记录。截图脚本需要项目 Shot autoload，以 Dummy 音频驱动运行 Godot、重放累计输入且有时限；项目无自有检查器时仅进行脚本解析。静帧不能证明动作手感、音效、确定性或完整可玩性。根代码 MIT，未独立安装、执行或运行测试。

标签: `Godot` · `Claude Code` · `Blind playtesting` · `Screenshot capture` · `Onboarding QA`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/kotaroyamazaki/godot-agent-kit/tree/7d2c791d36b010284d7b1df64e53207175e4b85c) · [Pinned README.md](https://github.com/kotaroyamazaki/godot-agent-kit/blob/7d2c791d36b010284d7b1df64e53207175e4b85c/README.md) · [Pinned LICENSE](https://github.com/kotaroyamazaki/godot-agent-kit/blob/7d2c791d36b010284d7b1df64e53207175e4b85c/LICENSE) · [Pinned skills/playtest/SKILL.md](https://github.com/kotaroyamazaki/godot-agent-kit/blob/7d2c791d36b010284d7b1df64e53207175e4b85c/skills/playtest/SKILL.md) · [Pinned scripts/shot.sh](https://github.com/kotaroyamazaki/godot-agent-kit/blob/7d2c791d36b010284d7b1df64e53207175e4b85c/scripts/shot.sh) · [Pinned scripts/check.sh](https://github.com/kotaroyamazaki/godot-agent-kit/blob/7d2c791d36b010284d7b1df64e53207175e4b85c/scripts/check.sh)

**[GameForge (Quinten Mertesdorf)](https://github.com/qmertesdorf/GameForge)**

固定清单实现与测试校验 schema 和合法状态流转，包括失败与终态；元数据检查不代表真实产物可玩。玩法审计技能指定确定性玩家策略及可胜性指标，手动推进场景逻辑并允许披露过的夹具，不是普通用户输入的端到端测试。作者 Node 测试使用 SDK/网络 mock，真实引擎、GPU、模型及平台仍需额外条件。根代码 MIT，未安装、获取媒体、生成或执行测试。

标签: `Godot` · `Claude Code` · `Manifest workflow` · `Playability invariants` · `Game prototyping`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/qmertesdorf/GameForge/tree/4b34d6dd56a5854c6c853d55a7276ac33154bca1) · [Pinned README.md](https://github.com/qmertesdorf/GameForge/blob/4b34d6dd56a5854c6c853d55a7276ac33154bca1/README.md) · [Pinned LICENSE](https://github.com/qmertesdorf/GameForge/blob/4b34d6dd56a5854c6c853d55a7276ac33154bca1/LICENSE) · [Pinned .claude/skills/playtest-audit/SKILL.md](https://github.com/qmertesdorf/GameForge/blob/4b34d6dd56a5854c6c853d55a7276ac33154bca1/.claude/skills/playtest-audit/SKILL.md) · [Pinned tools/manifest.mjs](https://github.com/qmertesdorf/GameForge/blob/4b34d6dd56a5854c6c853d55a7276ac33154bca1/tools/manifest.mjs) · [Pinned tools/manifest.test.mjs](https://github.com/qmertesdorf/GameForge/blob/4b34d6dd56a5854c6c853d55a7276ac33154bca1/tools/manifest.test.mjs)

**[Godot Agent Skill (Fern Forest Games)](https://github.com/fernforestgames/agent-skill-godot)**

固定技能依赖单独的 Godot 文档及编辑器 MCP，描述导入、语法验证与测试。脚本检查非插件目录的 GDScript，通过 Godot headless check-only 与特定错误文本判断结果，但并不检查所有进程退出状态；不能证明运行正确或可玩。根代码 MIT，未安装或独立执行任何依赖、MCP 或引擎。

标签: `Godot` · `Agent skills` · `GDScript` · `Syntax validation`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/fernforestgames/agent-skill-godot/tree/e584a973fcf0590a4cbc6697fa5daa3d11585dbe) · [Pinned LICENSE](https://github.com/fernforestgames/agent-skill-godot/blob/e584a973fcf0590a4cbc6697fa5daa3d11585dbe/LICENSE) · [Pinned SKILL.md](https://github.com/fernforestgames/agent-skill-godot/blob/e584a973fcf0590a4cbc6697fa5daa3d11585dbe/SKILL.md) · [Pinned scripts/check_syntax.sh](https://github.com/fernforestgames/agent-skill-godot/blob/e584a973fcf0590a4cbc6697fa5daa3d11585dbe/scripts/check_syntax.sh)

**[The Level Design Book · 社区关卡设计 Skill](https://github.com/OpenEnvision/GameMap/tree/main/docs/skills/level-design)**

英文包包含任务分流、十三份主题与来源参考，以及三份可复用模板，主要面向 3D 关卡；用于 2D 时需明确调整的假设。包内记录 2026-10-16 快照，自述覆盖 94 项来源索引并包含未完成部分，不能当作独立运行或设计质量验证。原始写作署名 Robert Yang 与包括 Andrew Yoder 在内的贡献者，属于社区改编，而非官方书籍版本或 pi 维护者发布。采用 CC BY-NC-SA 4.0，需保留署名和改动声明、遵守非商业及相同方式共享条件，并检查第三方例外；这些条款不会自动授权每个游戏输出。

标签: `level-design` · `skill` · `blockout` · `playtesting` · `agent-neutral` · `CC-BY-NC-SA-4.0` · `noncommercial` · `unofficial-adaptation`. 资料审阅日期: 2026-10-18. 延伸阅读: [The Level Design Book](https://book.leveldesignbook.com/) · [原作者与贡献者](https://book.leveldesignbook.com/appendix/about) · [图书许可与第三方例外](https://book.leveldesignbook.com/appendix/license) · [CC BY-NC-SA 4.0 法律文本](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode)

- **演示 · 不可用:** 提供说明与模板，而非可运行演示. 未提供引擎插件、可执行关卡、基准测试结果或经过验证的游玩测试。
- **源码 · 完整源码:** [完整技能包与许可](https://github.com/OpenEnvision/GameMap/tree/main/docs/skills/level-design). 纯文本包，包含 SKILL.md、LICENSE.md、参考资料和模板。CC BY-NC-SA 4.0 适用于此改编目录，而非整个仓库；商业分发需要取得适当许可。
- **教程 · 教程:** [阅读原书](https://book.leveldesignbook.com/). 作为基础的原书仍具有权威性。该技能重组指导和模板，而非宣称普遍适用的设计法则或经独立测量的结果。

**[Wharton Game Development Skillset](https://github.com/wharton-generative-ai-labs/gamedev-skillset)**

MIT v1.0.0 作者仓库描述六个明确验收循环，包括先灰盒手感后美术、可选人工或 AI 审查、Unity URP 批处理及网页流程。需要 Claude Code 子代理，部分路径另需原生工具或模型账户。报告属于实践经验，不证明自动化成功率；第三方资产及服务另行授权。未执行工作流。

标签: `Agent skills` · `Game production` · `Playtesting`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source](https://github.com/wharton-generative-ai-labs/gamedev-skillset/tree/2efa534f44d5fa8c7fd8d2b5abf4560cf89aa4f9) · [MIT code license](https://github.com/wharton-generative-ai-labs/gamedev-skillset/blob/2efa534f44d5fa8c7fd8d2b5abf4560cf89aa4f9/LICENSE) · [Author report](https://gail.wharton.upenn.edu/research-and-insights/pre-obsoleted-report-1/)

**[MAGA (Make Any Game Advanced)](https://github.com/lidge-jun/maga)**

MIT v1.4.0 源码包含开发技能、发布前检查及网页试玩循环验证。作者核心及 arcade CI 报告通过，但内容哈希排除 starter/dist，不能证明实际发布包一致或完整通关。未运行安装器、游戏或作者工作流。

标签: `Agent skills` · `Game QA` · `Provenance`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source](https://github.com/lidge-jun/maga/tree/c61bc83274566cb1323809eed9b258c0bb1be1a4) · [MIT code license](https://github.com/lidge-jun/maga/blob/c61bc83274566cb1323809eed9b258c0bb1be1a4/LICENSE) · [Author core CI](https://github.com/lidge-jun/maga/actions/runs/52322506574) · [Author arcade CI](https://github.com/lidge-jun/maga/actions/runs/52322506511)

**[Godot Gamestudio](https://github.com/schmoenraad/godot-gamestudio)**

固定作者源码组织分阶段里程碑、审阅和可恢复流程。精确作者验证 CI 安装 Godot 并测试适配器与发布归档。作者单样例试点测量确切角色 ID（Codex/Gemini 从 0/3 到 3/3），不是通用规划表现；视觉夹具中 Codex 两组均通过，耗时 266.9 对 446.8 秒，Gemini 两组均失败，Claude/Kimi 无定论。不证明普遍质量或速度提升。原始源码 Apache-2.0，可选集成及捆绑 MIT 署名另行区分；拟议 Pro 功能不是 Community 当前实现。未安装或运行编辑器、基准及程序。

标签: `Godot` · `Agent roles` · `Review` · `QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/schmoenraad/godot-gamestudio/tree/9cab0e3b2ab3934e29d5735070657d78e91c253d) · [Apache-2.0 original code license](https://github.com/schmoenraad/godot-gamestudio/blob/9cab0e3b2ab3934e29d5735070657d78e91c253d/LICENSE) · [Original sources and third-party credits](https://github.com/schmoenraad/godot-gamestudio/blob/9cab0e3b2ab3934e29d5735070657d78e91c253d/SOURCES.md) · [Author single-fixture pilot](https://github.com/schmoenraad/godot-gamestudio/blob/9cab0e3b2ab3934e29d5735070657d78e91c253d/docs/benchmark-results/2026-06-14-pilot.md) · [Exact author CI](https://github.com/schmoenraad/godot-gamestudio/actions/runs/28114134907)

**[MonkeyMode](https://github.com/AidenKim923/MonkeyMode)**

固定作者文档描述 Claude Code 插件市场及兼容 AGENTS.md 的代理，包含 53 个核心流程技能、Godot、Unity、Unreal 与 Bevy 四种适配器。组织简报、游戏设计、故事规划、实现、审阅、试玩计划及复盘，并区分验证等级。精确作者 CI 三项任务通过：Ubuntu 和 Windows 的 Python 脚本测试与安装冒烟，以及发布清理、离线插件清单检查和 README 一致性检查；不是四种引擎的实机验证，也不证明游戏已完成。MIT 仅适用于原始软件，不涵盖下游游戏资产；未运行插件、代理流程、引擎或获取媒体。

标签: `Agent skills` · `Cross-engine workflow` · `Verification levels` · `Playtest planning`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/AidenKim923/MonkeyMode/tree/baeef399c3458b7f649ca6ca3064479f9925c598) · [Pinned author documentation](https://github.com/AidenKim923/MonkeyMode/blob/baeef399c3458b7f649ca6ca3064479f9925c598/README.md) · [Original software license](https://github.com/AidenKim923/MonkeyMode/blob/baeef399c3458b7f649ca6ca3064479f9925c598/LICENSE) · [Exact author CI](https://github.com/AidenKim923/MonkeyMode/actions/runs/49572077248)

**[godot-kit](https://github.com/someamount2190/godot-kit)**

固定原始 MIT Python 模块包含文本场景检查以及游戏运行、捕获编排；作者 README 声明在 Godot 4.4 (.NET) 上验证 GDScript 和 C#。作者流程明确区分静态检查和实际目视检查。引擎侧捕获测试架构会在操作期间将文件复制至目标项目后移除；本次源码审阅未执行或修改任何项目。精确提交 push 工作流查询无记录，作者烟雾项目声明并非该版本独立执行验证。依赖 Python 与引擎，C# 另需 .NET。仅静态源码及文档审阅，未取得或执行游戏、测试架构、包、项目或媒体。

标签: `Godot` · `Agent skill` · `Scene inspection` · `Capture preflight`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/someamount2190/godot-kit/tree/963e7750133c27395c403dbcb456e3279f43258e) · [Pinned software license](https://github.com/someamount2190/godot-kit/blob/963e7750133c27395c403dbcb456e3279f43258e/LICENSE) · [Pinned author documentation](https://github.com/someamount2190/godot-kit/blob/963e7750133c27395c403dbcb456e3279f43258e/README.md) · [Pinned scripts/godotkit/inspect_core.py](https://github.com/someamount2190/godot-kit/blob/963e7750133c27395c403dbcb456e3279f43258e/scripts/godotkit/inspect_core.py) · [Pinned scripts/godotkit/run.py](https://github.com/someamount2190/godot-kit/blob/963e7750133c27395c403dbcb456e3279f43258e/scripts/godotkit/run.py)

**[glTF Game Dev Kit](https://github.com/pierrejochem/gltf-gamedev-kit)**

作者 README 标明插件 1.14.0，23 项技能及 20 个专业智能体。精确 validate CI 52583860375 完成 kit 校验、Godot 4.8 GDScript 测试和 Blender 测试角色／纹理生成；独立发布及网站工作流报告成功。这些是作者参考件／夹具检查，不是普通游戏、所有智能体流程或独立引擎集成验证。原始技能包 MIT；引用规范、工具及查看器示例资产各有 CC0、CC BY 4.0 或其他条款。未安装技能、运行游戏或 Blender，也未取得资产、模型、网络或媒体。

标签: `Game development skills` · `glTF` · `Godot` · `Asset checks`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/pierrejochem/gltf-gamedev-kit/tree/8479fd4f0b1336ab99bda6ce70f6c9d85c6e8d03) · [Pinned software license](https://github.com/pierrejochem/gltf-gamedev-kit/blob/8479fd4f0b1336ab99bda6ce70f6c9d85c6e8d03/LICENSE) · [Pinned README.md](https://github.com/pierrejochem/gltf-gamedev-kit/blob/8479fd4f0b1336ab99bda6ce70f6c9d85c6e8d03/README.md) · [Pinned tools/validate_kit.py](https://github.com/pierrejochem/gltf-gamedev-kit/blob/8479fd4f0b1336ab99bda6ce70f6c9d85c6e8d03/tools/validate_kit.py) · [Exact author validate workflow](https://github.com/pierrejochem/gltf-gamedev-kit/actions/runs/52583860375) · [Exact author release workflow](https://github.com/pierrejochem/gltf-gamedev-kit/actions/runs/52583860261) · [Exact author site workflow](https://github.com/pierrejochem/gltf-gamedev-kit/actions/runs/52583571123)

**[godot-agent-testing](https://github.com/Marv-Agent/godot-agent-testing)**

固定技能和实际包装脚本为作者文档／源码，面向优先无界面的测试和并行智能体流程中受限的引擎进程并发。精确提交 push CI 无运行；未独立确认资源锁、崩溃恢复或测试报告可在所有目标环境工作。原始 MIT。shell 包装、环境变更、原生引擎、游戏、项目、截图或日志均需单独权限与安全判断。未安装或执行包装脚本、引擎、用户设备、文件、媒体或游戏。

标签: `Godot` · `Agent test workflow` · `Resource isolation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Marv-Agent/godot-agent-testing/tree/3fc13ff00b5865a1d884f6f86f52a926047d61eb) · [Pinned software license](https://github.com/Marv-Agent/godot-agent-testing/blob/3fc13ff00b5865a1d884f6f86f52a926047d61eb/LICENSE) · [Pinned README.md](https://github.com/Marv-Agent/godot-agent-testing/blob/3fc13ff00b5865a1d884f6f86f52a926047d61eb/README.md) · [Pinned skills/godot-agent-testing/SKILL.md](https://github.com/Marv-Agent/godot-agent-testing/blob/3fc13ff00b5865a1d884f6f86f52a926047d61eb/skills/godot-agent-testing/SKILL.md) · [Pinned skills/godot-agent-testing/scripts/godot-wrapper.sh](https://github.com/Marv-Agent/godot-agent-testing/blob/3fc13ff00b5865a1d884f6f86f52a926047d61eb/skills/godot-agent-testing/scripts/godot-wrapper.sh)

**[qa-game · testland](https://github.com/testland/qa)**

固定 qa-game 插件 1.5.5 包含游戏测试框架指引、profiling、游戏回放参考及场景编写 agent；是文本技能包，并非新测试引擎或认证机构。作者精确 CI 50747890631 和 50747890628 在工具检查、单测样例、组合关系、manifest、插件 schema 与尽力而为的 CLI 校验方面成功。其他作者运行涉及同步、发布和版本检查，不是实际引擎执行、游戏回归或平台认证。根 MIT 覆盖作者技能文本，不扩展至受限平台文档、框架厂商条款、玩家记录或真实项目。未访问账户、专有文档、安装插件、真实回放/日志、游戏、网络服务、执行代码或获取媒体。

标签: `Game QA` · `Agent skill` · `Engine testing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/testland/qa/tree/cfa6817f796fccdc1e7e70aecf3233a848ff83e5) · [Pinned software license](https://github.com/testland/qa/blob/cfa6817f796fccdc1e7e70aecf3233a848ff83e5/LICENSE) · [Pinned author readme](https://github.com/testland/qa/blob/cfa6817f796fccdc1e7e70aecf3233a848ff83e5/plugins/qa-game/README.md) · [Pinned package/version or implementation documentation](https://github.com/testland/qa/blob/cfa6817f796fccdc1e7e70aecf3233a848ff83e5/plugins/qa-game/.claude-plugin/plugin.json) · [Exact author CI result (not independently run)](https://github.com/testland/qa/actions/runs/50747890631) · [Exact author CI result (not independently run)](https://github.com/testland/qa/actions/runs/50747890628)

**[Keyframe Coach](https://github.com/Guilherme-M-Mateus/keyframe-coach)**

作者说明规划与复查工作流及只读审计脚本，可选 Blender MCP 属独立依赖。作者两组单次配对实验用 Claude Opus 5.5 与技能 v0.1.0；v0.2.0 未重新做该对比，模型/骨架范围窄、视觉质量仍不及人类动画师；作者报告额外轮次，不是基准。地面假设可能产生误报，六足及部分目标骨架未测试。固定 push CI 零次；作者审计测试文档不是成功 CI 或引擎导出验证。MIT 原创技能文本/代码，参考动画、资产、模型与宿主许可独立。未复制原动作，未取得或执行原生 Blender、技能安装、账号/API、图像、媒体、模型、脚本或项目变更。

标签: `Claude Code` · `Blender` · `Animation review`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Guilherme-M-Mateus/keyframe-coach/tree/9d21312d4984f78188b7317df74c1890f64df812) · [Pinned code license](https://github.com/Guilherme-M-Mateus/keyframe-coach/blob/9d21312d4984f78188b7317df74c1890f64df812/LICENSE) · [Pinned author documentation](https://github.com/Guilherme-M-Mateus/keyframe-coach/blob/9d21312d4984f78188b7317df74c1890f64df812/README.md)

**[Blender Unreal Pipeline Skill](https://github.com/AiverReaver/blender-unreal-pipeline-skill)**

作者记录 Blender 5.2.2 LTS、UE 5.8.3 实验的来源链接、资产导入导出、场景约定与验证证据。固定作者测试 39475357731、39475357452 的单元/结构与 JSON manifest 检查成功；README 明确自动化测试不覆盖 Blender/Unreal 行为。现场作者声明独立，未验证真实引擎等价、模型、物理/控制或实际场景。MIT 原技能/源码；所需 Blender/Unreal MCP 工具及宿主权利独立。未安装、写项目、取得 fixture/资产/媒体或执行脚本。

标签: `Blender` · `Unreal Engine` · `Agent workflow`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/AiverReaver/blender-unreal-pipeline-skill/tree/b590525b58879189fa017d35860fa9a955a82df6) · [Pinned code license](https://github.com/AiverReaver/blender-unreal-pipeline-skill/blob/b590525b58879189fa017d35860fa9a955a82df6/LICENSE) · [Pinned author documentation](https://github.com/AiverReaver/blender-unreal-pipeline-skill/blob/b590525b58879189fa017d35860fa9a955a82df6/README.md) · [Exact author workflow result (not independently run)](https://github.com/AiverReaver/blender-unreal-pipeline-skill/actions/runs/39475357731) · [Exact author workflow result (not independently run)](https://github.com/AiverReaver/blender-unreal-pipeline-skill/actions/runs/39475357452)

**[Codex Godot Game Studio](https://github.com/jeffxuan/codex-godot-game-studio)**

作者的确定性策略游戏经验形成共用规则命令、种子模拟、内容验证及明确测试成功标准。固定作者 CI 33710480733、33710444697 两次成功，仅 Python 编译、工具测试、项目 fixture 审计、内容 fixture 校验及私密/生成文件排除，并未证明引擎运行或独立验证。MIT 源码；作者说明 Donchitos/Claude-Code-Game-Studios 的 MIT 打包灵感，不等于上游所有权；作者称不含游戏业务素材/数据。未访问本地项目、私密反馈或凭据，不安装执行或写入。

标签: `Godot 4` · `Codex` · `Deterministic QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/jeffxuan/codex-godot-game-studio/tree/5fe144b14c6ad6fd135a0bf65e2c356b2c2bd213) · [Pinned code license](https://github.com/jeffxuan/codex-godot-game-studio/blob/5fe144b14c6ad6fd135a0bf65e2c356b2c2bd213/LICENSE) · [Pinned author documentation](https://github.com/jeffxuan/codex-godot-game-studio/blob/5fe144b14c6ad6fd135a0bf65e2c356b2c2bd213/README.md) · [Exact author workflow result (not independently run)](https://github.com/jeffxuan/codex-godot-game-studio/actions/runs/33710480733) · [Exact author workflow result (not independently run)](https://github.com/jeffxuan/codex-godot-game-studio/actions/runs/33710444697)

**[Isometric Game Agent Skills](https://github.com/0xheycat/isometric-game-skills)**

固定 README、演示 README 与纯 JavaScript 引擎代码说明可复用的等距坐标变换、深度排序、程序化地形和镜头控制，含坐标往返及排序测试用例。演示是交互场景，不能证明完整游戏；测试仅审阅源码，未独立执行。仓库代码 MIT，模型、生成美术及第三方依赖条款独立。未安装或运行。

标签: `Agent skills` · `Isometric` · `Canvas2D` · `Tilemap` · `Depth sorting`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/0xheycat/isometric-game-skills/tree/6d2ddb08f2aac81005b62a3e5ebc9caeefc4dd8d) · [Pinned author README](https://github.com/0xheycat/isometric-game-skills/blob/6d2ddb08f2aac81005b62a3e5ebc9caeefc4dd8d/README.md) · [Pinned project code license](https://github.com/0xheycat/isometric-game-skills/blob/6d2ddb08f2aac81005b62a3e5ebc9caeefc4dd8d/LICENSE) · [Pinned demo/README.md](https://github.com/0xheycat/isometric-game-skills/blob/6d2ddb08f2aac81005b62a3e5ebc9caeefc4dd8d/demo/README.md) · [Pinned engine/iso.js](https://github.com/0xheycat/isometric-game-skills/blob/6d2ddb08f2aac81005b62a3e5ebc9caeefc4dd8d/engine/iso.js) · [Pinned engine/iso.test.mjs](https://github.com/0xheycat/isometric-game-skills/blob/6d2ddb08f2aac81005b62a3e5ebc9caeefc4dd8d/engine/iso.test.mjs)

**[ForgeSkills](https://github.com/sekaikx/ForgeSkills)**

固定 Apache-2.0 技能库定义 28 项技能，涵盖方向选择、分阶段构建、资产制作、视觉迭代和测试，并提供 Blender 与 Python 检查脚本。作者如实报告轮廓重建失败（IoU 0.4628，门槛 0.85）及仅一次 A/B 比较（技能版增加 token，画面未明确改善）。Godot、Unity、绑定及性能流程在作者报告环境中尚未测试。上述为作者证据，非独立运行。未安装、采用媒体或执行运行时。

标签: `Agent skills` · `Game development` · `Artifact gates` · `Blender` · `Visual validation` · `Regression testing`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/sekaikx/ForgeSkills/tree/cefbba0720b58b110a2e8ab36e71e46246ea1e29) · [Pinned Apache-2.0 code license](https://github.com/sekaikx/ForgeSkills/blob/cefbba0720b58b110a2e8ab36e71e46246ea1e29/LICENSE) · [Pinned author README](https://github.com/sekaikx/ForgeSkills/blob/cefbba0720b58b110a2e8ab36e71e46246ea1e29/README.md) · [Pinned test results and failures](https://github.com/sekaikx/ForgeSkills/blob/cefbba0720b58b110a2e8ab36e71e46246ea1e29/docs/TEST_RESULTS.md) · [Pinned single-run A/B limitations](https://github.com/sekaikx/ForgeSkills/blob/cefbba0720b58b110a2e8ab36e71e46246ea1e29/docs/AB_TEST.md) · [Pinned skill and tooling index](https://github.com/sekaikx/ForgeSkills/blob/cefbba0720b58b110a2e8ab36e71e46246ea1e29/docs/README.md)

**[Meng To Game Development Skills](https://github.com/MengTo/Skills/tree/e822e1e038c94172ed35ecf986c81249795bb7a8/agent-skills/game-development)**

固定 MIT 仓库包含独立游戏开发技能族，涵盖玩法架构、资产管线、移动端、确定性测试夹具、真实浏览器玩家旅程及精确提交发布回读。源文档明确区分仅目录或审阅的资产与真实运行时集成、本地构建就绪与生产部署证据。上述为作者流程，并未独立验证性能或覆盖；未安装、生成资产或模型、运行网页游戏或访问第三方 API。

标签: `Agent skills` · `Three.js` · `Game asset contracts` · `Browser QA` · `Release verification`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned game development skill family](https://github.com/MengTo/Skills/blob/e822e1e038c94172ed35ecf986c81249795bb7a8/agent-skills/game-development/README.md) · [Pinned repository MIT license](https://github.com/MengTo/Skills/blob/e822e1e038c94172ed35ecf986c81249795bb7a8/LICENSE) · [Pinned browser QA skill](https://github.com/MengTo/Skills/blob/e822e1e038c94172ed35ecf986c81249795bb7a8/agent-skills/game-development/test-playable-web-games/SKILL.md) · [Pinned deployment verification skill](https://github.com/MengTo/Skills/blob/e822e1e038c94172ed35ecf986c81249795bb7a8/agent-skills/game-development/ship-web-games/SKILL.md) · [Pinned rigged asset contract skill](https://github.com/MengTo/Skills/blob/e822e1e038c94172ed35ecf986c81249795bb7a8/agent-skills/game-development/build-rigged-game-assets/SKILL.md)

**[Godot Skills (vl4dt)](https://github.com/vl4dt/godot-skills)**

固定 MIT 软件包声明通过 skills/* 为 Pi 提供技能，并将语法检查、项目导入、gdUnit4 测试和运行时冒烟检查分开。文档明确指出仅语法检查不能发现损坏的节点路径、自动加载依赖及运行时类型错误。README 报告支持 Godot 4.7，但这是源文档而非独立版本或导出验证。未安装、运行编辑器、调用运行时、支付或获取凭据。

标签: `Godot` · `Agent skills` · `Pi` · `Headless validation` · `Game testing`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/vl4dt/godot-skills/tree/5632f73596f8f0f7dc120ddb0b98556cbf3eaeb8) · [Pinned MIT license](https://github.com/vl4dt/godot-skills/blob/5632f73596f8f0f7dc120ddb0b98556cbf3eaeb8/LICENSE) · [Pinned author README](https://github.com/vl4dt/godot-skills/blob/5632f73596f8f0f7dc120ddb0b98556cbf3eaeb8/README.md) · [Pinned Pi package manifest](https://github.com/vl4dt/godot-skills/blob/5632f73596f8f0f7dc120ddb0b98556cbf3eaeb8/package.json) · [Pinned headless validation workflow](https://github.com/vl4dt/godot-skills/blob/5632f73596f8f0f7dc120ddb0b98556cbf3eaeb8/skills/godot-headless-workflow/SKILL.md)

**[Blender Agent Studio](https://github.com/ifBars/blender-agent-studio)**

固定 MIT 插件说明可编辑 Blender 资产、求值后的拓扑与层级检查、位移接触、关键姿态以及重新导入对比。作者配对证据在未启用 MCP 下对比五组技能版与纯 Codex 样本：技能版均通过技术门槛，但一次灯具复测的三位盲评均更偏好基线；每组技能版报告的 token 均更多。部分视觉评审隐藏基线地面后重新渲染，技术结果保持原样。单独 Claude 样本没有基线。这只是小规模作者报告，非独立验证或连续运动证明。未安装或运行 Blender，未获取资产和音频。

标签: `Blender` · `Agent skills` · `Animation` · `Asset validation` · `Paired evidence`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/ifBars/blender-agent-studio/tree/7064352f6e1aa812518ad9da320bb7737f97232b) · [Pinned MIT license](https://github.com/ifBars/blender-agent-studio/blob/7064352f6e1aa812518ad9da320bb7737f97232b/LICENSE) · [Pinned author README](https://github.com/ifBars/blender-agent-studio/blob/7064352f6e1aa812518ad9da320bb7737f97232b/README.md) · [Pinned animation workflow](https://github.com/ifBars/blender-agent-studio/blob/7064352f6e1aa812518ad9da320bb7737f97232b/plugins/blender-agent-studio/skills/blender-animation-workflow/SKILL.md) · [Pinned asset-validation workflow](https://github.com/ifBars/blender-agent-studio/blob/7064352f6e1aa812518ad9da320bb7737f97232b/plugins/blender-agent-studio/skills/blender-asset-validation/SKILL.md) · [Pinned paired quality evidence and failures](https://github.com/ifBars/blender-agent-studio/blob/7064352f6e1aa812518ad9da320bb7737f97232b/docs/plugin-quality-evidence.md)

**[playreel](https://github.com/senrecep/playreel)**

固定 MIT README 与市场清单描述逐项添加渲染技术、脚本化浏览器试玩及截图和测量对比。作者展示保持配送游戏规则但改变表现的示例，属作者证据而非独立验证。具体画面和性能技术针对 Three.js；Phaser 和 Godot 仅有指导而无对应技术代码。未安装、运行游戏、使用媒体或复现性能。

标签: `Claude Code` · `Game rendering` · `Three.js` · `Playtesting` · `Visual QA`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/senrecep/playreel/tree/e0410a9009198020744fea5b865cdeff3f735c46) · [Pinned README.md](https://github.com/senrecep/playreel/blob/e0410a9009198020744fea5b865cdeff3f735c46/README.md) · [Pinned code license](https://github.com/senrecep/playreel/blob/e0410a9009198020744fea5b865cdeff3f735c46/LICENSE) · [Pinned .claude-plugin/marketplace.json](https://github.com/senrecep/playreel/blob/e0410a9009198020744fea5b865cdeff3f735c46/.claude-plugin/marketplace.json)

**[Game Reviewer Skill](https://github.com/Datto27/game-reviewer-skill)**

固定 MIT README 与技能文档给出分阶段审阅：检查项目、校准缺失目标、应用特定类型标准，并依据源码、日志或实际检查画面验证发现。像素足球专门指南描述特定可读性和控制标准。该流程区分通过测试与游戏品质，但未建立评分准确度或独立验证的评审分数。作者描述评审为只读，支持可选资料保存；未安装技能、执行或修改游戏文件。

标签: `Game QA` · `Agent skills` · `Visual review` · `Evidence` · `Playtesting`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Datto27/game-reviewer-skill/tree/07fa2df539bbe10dbfaa56eafc403263d04a297d) · [Pinned README.md](https://github.com/Datto27/game-reviewer-skill/blob/07fa2df539bbe10dbfaa56eafc403263d04a297d/README.md) · [Pinned code license](https://github.com/Datto27/game-reviewer-skill/blob/07fa2df539bbe10dbfaa56eafc403263d04a297d/LICENSE) · [Pinned skills/game-reviewer/SKILL.md](https://github.com/Datto27/game-reviewer-skill/blob/07fa2df539bbe10dbfaa56eafc403263d04a297d/skills/game-reviewer/SKILL.md) · [Pinned skills/game-reviewer/references/categories/pixel_football.md](https://github.com/Datto27/game-reviewer-skill/blob/07fa2df539bbe10dbfaa56eafc403263d04a297d/skills/game-reviewer/references/categories/pixel_football.md)

**[Game Feel](https://github.com/jalapenoseed/game-feel)**

固定 MIT 技能描述九项游戏玩法检查和六项渲染检查，包括近失输入容错、清晰效果和一致的视觉比较。只读审阅模式区分批评与编辑，文档建议试玩并复查最弱环节。这些是作者定义的启发式方法和流程指导，并非独立验证的改进或成品视觉质量。未安装插件、运行游戏或访问媒体。

标签: `Game feel` · `Agent skills` · `Input` · `Rendering` · `Playtesting`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/jalapenoseed/game-feel/tree/43c50c2c1602a70f998d86ffe603b3b367e54a71) · [Pinned README.md](https://github.com/jalapenoseed/game-feel/blob/43c50c2c1602a70f998d86ffe603b3b367e54a71/README.md) · [Pinned code license](https://github.com/jalapenoseed/game-feel/blob/43c50c2c1602a70f998d86ffe603b3b367e54a71/LICENSE) · [Pinned plugins/game-feel/skills/game-feel/SKILL.md](https://github.com/jalapenoseed/game-feel/blob/43c50c2c1602a70f998d86ffe603b3b367e54a71/plugins/game-feel/skills/game-feel/SKILL.md)

**[Xogot iOS 3D Game Development Skills](https://github.com/rookiegamezstudio/xogot-ios-3d-skills)**

固定 MIT README 与两项技能描述区分编辑器视口及嵌入游戏画面、限时试玩输入、运行节点检查及清理。作者声称兼容若干技能宿主；未独立验证实际 iOS 设备、Xogot 工具注册、导出兼容性或执行。说明仅作源文档，未安装、授权设备、访问游戏或媒体。

标签: `Xogot` · `Godot` · `iOS` · `Agent skills` · `Visual QA`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/rookiegamezstudio/xogot-ios-3d-skills/tree/87a32d33433421ae531f12465d53e8dacba6c79a) · [Pinned README.md](https://github.com/rookiegamezstudio/xogot-ios-3d-skills/blob/87a32d33433421ae531f12465d53e8dacba6c79a/README.md) · [Pinned code license](https://github.com/rookiegamezstudio/xogot-ios-3d-skills/blob/87a32d33433421ae531f12465d53e8dacba6c79a/LICENSE) · [Pinned skills/xogot-viewport-and-visual-qa/SKILL.md](https://github.com/rookiegamezstudio/xogot-ios-3d-skills/blob/87a32d33433421ae531f12465d53e8dacba6c79a/skills/xogot-viewport-and-visual-qa/SKILL.md) · [Pinned skills/xogot-playtest-debug-and-ship/SKILL.md](https://github.com/rookiegamezstudio/xogot-ios-3d-skills/blob/87a32d33433421ae531f12465d53e8dacba6c79a/skills/xogot-playtest-debug-and-ship/SKILL.md)

**[GameDev Craft](https://github.com/ndragun92/gamedev-craft)**

固定审阅技能明确范围、证据、玩家阻碍和验证；评估文档区分手动判断案例与自动化包装和文件完整性检查。代码及文字为 MIT，截图另行许可。未安装技能、执行评估或访问截图。

标签: `Agent skills` · `Game QA` · `Playtesting` · `Design review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/ndragun92/gamedev-craft/tree/9902ae20f9b7e4fd9680a1e79219818158b66f2e) · [Pinned README.md](https://github.com/ndragun92/gamedev-craft/blob/9902ae20f9b7e4fd9680a1e79219818158b66f2e/README.md) · [Pinned code license](https://github.com/ndragun92/gamedev-craft/blob/9902ae20f9b7e4fd9680a1e79219818158b66f2e/LICENSE) · [Pinned skills/gamedev-craft-audit/SKILL.md](https://github.com/ndragun92/gamedev-craft/blob/9902ae20f9b7e4fd9680a1e79219818158b66f2e/skills/gamedev-craft-audit/SKILL.md) · [Pinned docs/evaluations.md](https://github.com/ndragun92/gamedev-craft/blob/9902ae20f9b7e4fd9680a1e79219818158b66f2e/docs/evaluations.md)

**[Unity Game-dev Workflow](https://github.com/Ghost---Shadow/claude-unity-gamedev-workflow)**

固定 MIT README 与技能文档描述用于编译、EditMode 测试及捕获的编辑器桥接、异步请求队列、重任务锁和任务说明驱动的开发工作树。流程区分视觉证据与代码检查，并将美术方向交由开发者决定。0.9.0 版从作者的一个项目提炼，脚本面向 Windows 与 Git Bash，通用编辑器 C# 尚未在新项目编译。未安装、访问编辑器、执行或独立验证。

标签: `Unity` · `Agent skills` · `Editor bridge` · `Visual review` · `Worktrees`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Ghost---Shadow/claude-unity-gamedev-workflow/tree/2960c15f4a11aac0a7e4872e696eb55d6be08bd8) · [Pinned code license](https://github.com/Ghost---Shadow/claude-unity-gamedev-workflow/blob/2960c15f4a11aac0a7e4872e696eb55d6be08bd8/LICENSE) · [Pinned README.md](https://github.com/Ghost---Shadow/claude-unity-gamedev-workflow/blob/2960c15f4a11aac0a7e4872e696eb55d6be08bd8/README.md) · [Pinned skills/unity-gamedev-workflow/SKILL.md](https://github.com/Ghost---Shadow/claude-unity-gamedev-workflow/blob/2960c15f4a11aac0a7e4872e696eb55d6be08bd8/skills/unity-gamedev-workflow/SKILL.md)

**[Godot Agent Skills (EL4CTEO)](https://github.com/EL4CTEO/godot-skills)**

固定 MIT 集合包含 23 个面向 GDScript 和 C# 的技能，覆盖迁移、导航、物理、渲染及导出。校验脚本检查元数据、token 预算与引用链接；另有真实引擎测试入口。引擎版本和编译覆盖为作者报告，静态检查通过不等于游戏品质。未安装或独立运行。

标签: `Godot` · `Agent skills` · `GDScript` · `C#` · `Testing`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/EL4CTEO/godot-skills/tree/94f4bc909ae102d491c8e20521fccd480fdff365) · [Pinned README.md](https://github.com/EL4CTEO/godot-skills/blob/94f4bc909ae102d491c8e20521fccd480fdff365/README.md) · [Pinned code license](https://github.com/EL4CTEO/godot-skills/blob/94f4bc909ae102d491c8e20521fccd480fdff365/LICENSE) · [Pinned tools/validate_skills.py](https://github.com/EL4CTEO/godot-skills/blob/94f4bc909ae102d491c8e20521fccd480fdff365/tools/validate_skills.py) · [Pinned tools/run_tests.py](https://github.com/EL4CTEO/godot-skills/blob/94f4bc909ae102d491c8e20521fccd480fdff365/tools/run_tests.py)

**[PlayDreams Harness](https://github.com/LeanEntropy/playdreams-harness)**

固定 Apache-2.0 文档描述 Godot、Unity 和网页引擎的原型/生产路径、引擎门禁、角色分工与钩子状态记录。可复用门禁和契约为设计证据，不等同于独立验证上线游戏质量。托管知识、登录、遥测等服务明确不在框架代码许可内，第三方资产另有条款。未安装、访问账户服务或执行引擎。

标签: `Game production` · `Agent workflow` · `Godot` · `Unity` · `Web`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/LeanEntropy/playdreams-harness/tree/20be242e8017fd81b0656d8785e7e51a0d86b8c7) · [Pinned README.md](https://github.com/LeanEntropy/playdreams-harness/blob/20be242e8017fd81b0656d8785e7e51a0d86b8c7/README.md) · [Pinned code license](https://github.com/LeanEntropy/playdreams-harness/blob/20be242e8017fd81b0656d8785e7e51a0d86b8c7/LICENSE) · [Pinned NOTICE](https://github.com/LeanEntropy/playdreams-harness/blob/20be242e8017fd81b0656d8785e7e51a0d86b8c7/NOTICE) · [Pinned docs/how-it-works.md](https://github.com/LeanEntropy/playdreams-harness/blob/20be242e8017fd81b0656d8785e7e51a0d86b8c7/docs/how-it-works.md)

**[Game Juice](https://github.com/m4bwav/game-juice)**

固定 MIT 扫描器使用源码启发式方法将游戏时刻映射到反馈通道，支持 HTML 内联脚本。发现仅为需要审阅的线索，脚本软错误可能以零退出码返回错误字段。应用流程描述开关、具名设置与撤销记录；作者路由评估既有成功也有失败，且依赖模型上下文。未扫描项目源码、修改反馈或运行评估。

标签: `Game feel` · `Feedback` · `Accessibility` · `Agent skills` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/m4bwav/game-juice/tree/621db7714f1ea1faa381fbf2e9d5274a0c73f6c6) · [Pinned README.md](https://github.com/m4bwav/game-juice/blob/621db7714f1ea1faa381fbf2e9d5274a0c73f6c6/README.md) · [Pinned code license](https://github.com/m4bwav/game-juice/blob/621db7714f1ea1faa381fbf2e9d5274a0c73f6c6/LICENSE) · [Pinned skills/juice-scan/scripts/juice_scan.py](https://github.com/m4bwav/game-juice/blob/621db7714f1ea1faa381fbf2e9d5274a0c73f6c6/skills/juice-scan/scripts/juice_scan.py)

**[deslop-game](https://github.com/jvallejoarguez/deslop-game)**

固定 MIT 源码提供本地启发式扫描及由制作者主导的游戏文本、界面和素材审阅流程。扫描跳过多种非发布目录，报告不可读资料，并将模式计数视为线索而非 AI 作者身份的证据。作者样例特意构造以触发模式，并非经过验证的基准。未安装、扫描、运行或访问音频，也未执行评估。

标签: `Game design` · `Quality review` · `Agent skills` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/jvallejoarguez/deslop-game/tree/f60487c7a6e00214cc3caf5d3ef7e238b3db79fc) · [Pinned README.md](https://github.com/jvallejoarguez/deslop-game/blob/f60487c7a6e00214cc3caf5d3ef7e238b3db79fc/README.md) · [Pinned LICENSE](https://github.com/jvallejoarguez/deslop-game/blob/f60487c7a6e00214cc3caf5d3ef7e238b3db79fc/LICENSE) · [Pinned plugins/deslop-game/skills/deslop-game/SKILL.md](https://github.com/jvallejoarguez/deslop-game/blob/f60487c7a6e00214cc3caf5d3ef7e238b3db79fc/plugins/deslop-game/skills/deslop-game/SKILL.md) · [Pinned plugins/deslop-game/skills/deslop-game/scripts/scan.mjs](https://github.com/jvallejoarguez/deslop-game/blob/f60487c7a6e00214cc3caf5d3ef7e238b3db79fc/plugins/deslop-game/skills/deslop-game/scripts/scan.mjs)

**[Nick Game Skills](https://github.com/nickthelegend/nick-game-skills)**

固定版本包含 14 项技能，覆盖 Unreal、Unity、Godot 和浏览器项目。Playwright 运行器源码创建有界的独立浏览器会话，记录错误和帧间隔，并可接受可信本地场景模块；文档区分普通输入与手动时间、自动操作测试。模板和提示词是示例，并非独立的质量或设备性能证据。MIT 代码许可与链接项目分开；未安装、运行、访问媒体或执行基准。

标签: `Game development` · `Agent skills` · `Playtesting` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/nickthelegend/nick-game-skills/tree/8f178b4700ab394c999ad0af679bff4dbb7d01c8) · [Pinned README.md](https://github.com/nickthelegend/nick-game-skills/blob/8f178b4700ab394c999ad0af679bff4dbb7d01c8/README.md) · [Pinned LICENSE](https://github.com/nickthelegend/nick-game-skills/blob/8f178b4700ab394c999ad0af679bff4dbb7d01c8/LICENSE) · [Pinned skills/game-qa/SKILL.md](https://github.com/nickthelegend/nick-game-skills/blob/8f178b4700ab394c999ad0af679bff4dbb7d01c8/skills/game-qa/SKILL.md) · [Pinned scripts/setup.mjs](https://github.com/nickthelegend/nick-game-skills/blob/8f178b4700ab394c999ad0af679bff4dbb7d01c8/scripts/setup.mjs) · [Pinned skills/game-qa/scripts/play.mjs](https://github.com/nickthelegend/nick-game-skills/blob/8f178b4700ab394c999ad0af679bff4dbb7d01c8/skills/game-qa/scripts/play.mjs)

**[2D GameDev Architect (GDA)](https://github.com/sebakine/2d-gamedev-architect-skill)**

固定 Apache-2.0 源码包含 Rust 静态探针、状态管理及 Godot、Unity、Web 和 Bevy 项目的 CLI/MCP 路由。帧追踪解析器校验 CSV 表头和正持续时间；静态素材、代码和音频诊断是限定范围的检查，不等于玩法证据。作者基准依赖版本和设备，概念插画与真实游戏截屏明确区分。未安装、运行引擎、访问游戏媒体或音频，也未复现基准。

标签: `Game development` · `Agent skills` · `Playtesting` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/sebakine/2d-gamedev-architect-skill/tree/bca50bc76f40ee8a0d212e6787c90b8462c2ff47) · [Pinned README.md](https://github.com/sebakine/2d-gamedev-architect-skill/blob/bca50bc76f40ee8a0d212e6787c90b8462c2ff47/README.md) · [Pinned LICENSE](https://github.com/sebakine/2d-gamedev-architect-skill/blob/bca50bc76f40ee8a0d212e6787c90b8462c2ff47/LICENSE) · [Pinned docs/cli.md](https://github.com/sebakine/2d-gamedev-architect-skill/blob/bca50bc76f40ee8a0d212e6787c90b8462c2ff47/docs/cli.md) · [Pinned docs/evaluation.md](https://github.com/sebakine/2d-gamedev-architect-skill/blob/bca50bc76f40ee8a0d212e6787c90b8462c2ff47/docs/evaluation.md) · [Pinned src/main.rs](https://github.com/sebakine/2d-gamedev-architect-skill/blob/bca50bc76f40ee8a0d212e6787c90b8462c2ff47/src/main.rs)

**[Game UX Skill](https://github.com/hiddentao/game-ux-skill)**

固定 MIT 技能比较融入游戏世界的界面方案与普通控件，定义屏幕方向和输入要求，并要求检查布局、对比度、触控面积及 HUD 遮挡。作者文档提及可选诊断脚本，本次未确认这些辅助脚本的实现。设计指导不代表实测无障碍或易用性。未安装、制作模型、访问游戏媒体或进行用户测试。

标签: `Game development` · `Agent tools` · `Source review` · `Game UX`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/hiddentao/game-ux-skill/tree/36c07bb45802546ebca67ad12fc7cdd2dd634e23) · [Pinned README.md](https://github.com/hiddentao/game-ux-skill/blob/36c07bb45802546ebca67ad12fc7cdd2dd634e23/README.md) · [Pinned LICENSE](https://github.com/hiddentao/game-ux-skill/blob/36c07bb45802546ebca67ad12fc7cdd2dd634e23/LICENSE) · [Pinned game-ux/SKILL.md](https://github.com/hiddentao/game-ux-skill/blob/36c07bb45802546ebca67ad12fc7cdd2dd634e23/game-ux/SKILL.md)

**[Unreal Game Dev Skills](https://github.com/stahura/game-dev-skills)**

固定 MIT 文本技能区分创意评审与专项实现、定义区域世界及任务节奏，并区分设计目标和实测结果。参考运行在一台高端机器上使用 Astra 与 Neon；后续打包原型明确并非原始十小时快照，示例辅助脚本未随仓库发布。第三方插图、截图及发布资产条款独立。未安装、原生运行、访问媒体或复现基准。

标签: `Game development` · `Agent tools` · `Source review` · `Creative direction`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/stahura/game-dev-skills/tree/49fc93d991ae3d5f84f7517561007a5186aedf13) · [Pinned README.md](https://github.com/stahura/game-dev-skills/blob/49fc93d991ae3d5f84f7517561007a5186aedf13/README.md) · [Pinned LICENSE](https://github.com/stahura/game-dev-skills/blob/49fc93d991ae3d5f84f7517561007a5186aedf13/LICENSE) · [Pinned skills/ambitious-creative-direction/SKILL.md](https://github.com/stahura/game-dev-skills/blob/49fc93d991ae3d5f84f7517561007a5186aedf13/skills/ambitious-creative-direction/SKILL.md) · [Pinned skills/aaa-rpg-production-playbook/SKILL.md](https://github.com/stahura/game-dev-skills/blob/49fc93d991ae3d5f84f7517561007a5186aedf13/skills/aaa-rpg-production-playbook/SKILL.md)

**[Roblox UI Check](https://github.com/Kwankawjin/roblox-ui-check)**

固定 MIT 技能及 Luau 检查代码在不同模拟屏幕上检查可见 GUI 边界、文字裁切、设备安全区、触控目标与重叠。作者报告在植入故障的示例项目上测试，而非大型真实游戏。设备模拟不证明实体设备性能或易用性；代码与截图属于互补证据。未连接 Studio、运行脚本、游戏、设备模拟或独立测试。

标签: `Roblox Studio` · `UI review` · `Agent skills` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Kwankawjin/roblox-ui-check/tree/f5db12386e8d9852028da848576c5e94a4f31fbb) · [Pinned README.md](https://github.com/Kwankawjin/roblox-ui-check/blob/f5db12386e8d9852028da848576c5e94a4f31fbb/README.md) · [Pinned LICENSE](https://github.com/Kwankawjin/roblox-ui-check/blob/f5db12386e8d9852028da848576c5e94a4f31fbb/LICENSE) · [Pinned roblox-ui-check/SKILL.md](https://github.com/Kwankawjin/roblox-ui-check/blob/f5db12386e8d9852028da848576c5e94a4f31fbb/roblox-ui-check/SKILL.md) · [Pinned roblox-ui-check/references/devices.md](https://github.com/Kwankawjin/roblox-ui-check/blob/f5db12386e8d9852028da848576c5e94a4f31fbb/roblox-ui-check/references/devices.md) · [Pinned roblox-ui-check/references/ui-audit.md](https://github.com/Kwankawjin/roblox-ui-check/blob/f5db12386e8d9852028da848576c5e94a4f31fbb/roblox-ui-check/references/ui-audit.md)

**[Lean Build for Unreal Engine](https://github.com/Reps85/unreal-lean-build)**

固定 MIT 技能及 Python 辅助器利用引擎自带 Python 处理项目配置、编辑器生命周期、编译及精简日志。作者比较不同推理强度下的单次运行并报告更低 token 成本，并非受控多次估计或独立结果。现有项目配置可能修改插件和 MCP 设置，编辑器 Python 访问应保持可信且本地。未安装、修改项目、运行编辑器或复现基准。

标签: `Unreal Engine` · `Build automation` · `Agent skills` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Reps85/unreal-lean-build/tree/7f5ca5102d018557edccc7ebc7697802f70f04aa) · [Pinned README.md](https://github.com/Reps85/unreal-lean-build/blob/7f5ca5102d018557edccc7ebc7697802f70f04aa/README.md) · [Pinned LICENSE](https://github.com/Reps85/unreal-lean-build/blob/7f5ca5102d018557edccc7ebc7697802f70f04aa/LICENSE) · [Pinned skills/unreal-lean-build/SKILL.md](https://github.com/Reps85/unreal-lean-build/blob/7f5ca5102d018557edccc7ebc7697802f70f04aa/skills/unreal-lean-build/SKILL.md) · [Pinned skills/unreal-lean-build/scripts/ue.sh](https://github.com/Reps85/unreal-lean-build/blob/7f5ca5102d018557edccc7ebc7697802f70f04aa/skills/unreal-lean-build/scripts/ue.sh) · [Pinned skills/unreal-lean-build/scripts/ue.py](https://github.com/Reps85/unreal-lean-build/blob/7f5ca5102d018557edccc7ebc7697802f70f04aa/skills/unreal-lean-build/scripts/ue.py)

**[Game Craft Skills](https://github.com/HYPERPASTA/game-craft-skills)**

固定 MIT 技能区分设计验证、真实运行检查及人类试玩判断。审阅的 Python 辅助器解析 PresentMon CSV 与 glTF/GLB 元数据；预算和 token 估算为作者指导及估计，并非通用上限或实测智能体收益。所提确定性诊断接口用于测试，不是普通玩法证明。未访问或运行资产、引擎、日志、模型、插件或性能测试。

标签: `Agent skills` · `Game design` · `Rendering` · `Performance review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/HYPERPASTA/game-craft-skills/tree/2f7a0c56adb9b9a260515f0af9e38cbabd4ee142) · [Pinned README.md](https://github.com/HYPERPASTA/game-craft-skills/blob/2f7a0c56adb9b9a260515f0af9e38cbabd4ee142/README.md) · [Pinned LICENSE](https://github.com/HYPERPASTA/game-craft-skills/blob/2f7a0c56adb9b9a260515f0af9e38cbabd4ee142/LICENSE) · [Pinned plugins/render/skills/frame-perf/SKILL.md](https://github.com/HYPERPASTA/game-craft-skills/blob/2f7a0c56adb9b9a260515f0af9e38cbabd4ee142/plugins/render/skills/frame-perf/SKILL.md) · [Pinned plugins/render/skills/frame-perf/scripts/frametime.py](https://github.com/HYPERPASTA/game-craft-skills/blob/2f7a0c56adb9b9a260515f0af9e38cbabd4ee142/plugins/render/skills/frame-perf/scripts/frametime.py) · [Pinned plugins/gamedesign/skills/playtest/SKILL.md](https://github.com/HYPERPASTA/game-craft-skills/blob/2f7a0c56adb9b9a260515f0af9e38cbabd4ee142/plugins/gamedesign/skills/playtest/SKILL.md) · [Pinned plugins/gamedesign/skills/level-design/SKILL.md](https://github.com/HYPERPASTA/game-craft-skills/blob/2f7a0c56adb9b9a260515f0af9e38cbabd4ee142/plugins/gamedesign/skills/level-design/SKILL.md) · [Pinned plugins/gamebuild/skills/game-assets/SKILL.md](https://github.com/HYPERPASTA/game-craft-skills/blob/2f7a0c56adb9b9a260515f0af9e38cbabd4ee142/plugins/gamebuild/skills/game-assets/SKILL.md) · [Pinned plugins/gamebuild/skills/game-assets/scripts/glb_info.py](https://github.com/HYPERPASTA/game-craft-skills/blob/2f7a0c56adb9b9a260515f0af9e38cbabd4ee142/plugins/gamebuild/skills/game-assets/scripts/glb_info.py)

**[Gameplay Tuning](https://github.com/shengyang998/gameplay-tuning)**

固定 MIT 技能及交互、运行参考区分源码检查、自动化校验、运行证据及人类反馈。指导识别计时、暂停和重试规则间冲突，并默认有界修订而非增加机制。它反对真实货币随机奖励及强迫留存模式。案例为示例，并非独立易用性或公平性结果。未访问游戏、执行源码、读取玩家数据或运行测试。

标签: `Game design` · `Mechanic interaction` · `Player agency` · `Agent skills`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/shengyang998/gameplay-tuning/tree/081d0e4876aff1293d7942397b68c81dbbfe222b) · [Pinned README.md](https://github.com/shengyang998/gameplay-tuning/blob/081d0e4876aff1293d7942397b68c81dbbfe222b/README.md) · [Pinned LICENSE](https://github.com/shengyang998/gameplay-tuning/blob/081d0e4876aff1293d7942397b68c81dbbfe222b/LICENSE) · [Pinned SKILL.md](https://github.com/shengyang998/gameplay-tuning/blob/081d0e4876aff1293d7942397b68c81dbbfe222b/SKILL.md) · [Pinned references/interactions.md](https://github.com/shengyang998/gameplay-tuning/blob/081d0e4876aff1293d7942397b68c81dbbfe222b/references/interactions.md) · [Pinned references/runtime-and-playtest.md](https://github.com/shengyang998/gameplay-tuning/blob/081d0e4876aff1293d7942397b68c81dbbfe222b/references/runtime-and-playtest.md)

**[Game Design Agent Skills](https://github.com/qiuaoru-coder/game-design-agent-skills)**

固定 MIT 机制设计与现实校验技能组织状态变更、循环、相互关联的系统及低成本原型，并区分假设与证据、识别关键试玩信号。旋转影子的示范案例明确为说明用途，不声称原型或试玩结果。未安装智能体、运行原型、游戏、图片或测试。

标签: `Game design` · `Prototype planning` · `Design review` · `Agent skills`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/qiuaoru-coder/game-design-agent-skills/tree/29e8c759ca26c6bd4f337744b647dc728bf322b6) · [Pinned README.md](https://github.com/qiuaoru-coder/game-design-agent-skills/blob/29e8c759ca26c6bd4f337744b647dc728bf322b6/README.md) · [Pinned LICENSE](https://github.com/qiuaoru-coder/game-design-agent-skills/blob/29e8c759ca26c6bd4f337744b647dc728bf322b6/LICENSE) · [Pinned gameplay-mechanism-designer/SKILL.md](https://github.com/qiuaoru-coder/game-design-agent-skills/blob/29e8c759ca26c6bd4f337744b647dc728bf322b6/gameplay-mechanism-designer/SKILL.md) · [Pinned game-design-reality-check/SKILL.md](https://github.com/qiuaoru-coder/game-design-agent-skills/blob/29e8c759ca26c6bd4f337744b647dc728bf322b6/game-design-reality-check/SKILL.md) · [Pinned examples/shadow-rotation-prototype.md](https://github.com/qiuaoru-coder/game-design-agent-skills/blob/29e8c759ca26c6bd4f337744b647dc728bf322b6/examples/shadow-rotation-prototype.md)

**[Godot AI Skills (HBilal)](https://github.com/hbilal9/godot-ai-skills)**

固定的调度技能将玩法与表现任务分配给可复用技能；QA 技能描述发布检查，Python 包装器解析捕获报告与引擎错误。非空视口证据需要真实显示环境或 GPU，纯无头虚拟渲染不代表视觉验证。仅审阅源码，未访问素材、引擎、凭据或运行程序。

标签: `Godot` · `Agent skills` · `Viewport QA` · `Release workflow`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/hbilal9/godot-ai-skills/tree/4770a8baf392bbf0437536e23e3701f66f659d7c) · [Pinned README.md](https://github.com/hbilal9/godot-ai-skills/blob/4770a8baf392bbf0437536e23e3701f66f659d7c/README.md) · [Pinned LICENSE](https://github.com/hbilal9/godot-ai-skills/blob/4770a8baf392bbf0437536e23e3701f66f659d7c/LICENSE) · [Pinned SKILL.md](https://github.com/hbilal9/godot-ai-skills/blob/4770a8baf392bbf0437536e23e3701f66f659d7c/skills/godot-game-director/SKILL.md) · [Pinned SKILL.md](https://github.com/hbilal9/godot-ai-skills/blob/4770a8baf392bbf0437536e23e3701f66f659d7c/skills/godot-qa-release/SKILL.md) · [Pinned inspect_godot_viewport.py](https://github.com/hbilal9/godot-ai-skills/blob/4770a8baf392bbf0437536e23e3701f66f659d7c/skills/godot-qa-release/scripts/inspect_godot_viewport.py)

**[Setcode Gamedev Skills](https://github.com/setcodes/gamedev-skills)**

固定的 Godot 工作流在编辑前检查项目引擎版本，将修改与可观察的玩家行为关联；Blender 技能描述通过实时 MCP 进行网格重建、烘焙、绑定和 FBX/GLB 交付。Blender 集成依赖外部运行的插件，资产权利与 MIT 指令许可分开。未安装或执行引擎、MCP，也未生成素材。

标签: `Godot` · `Blender` · `Game design` · `Asset optimization`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/setcodes/gamedev-skills/tree/096c224aa498a789fa99d476583029fcb9f538e1) · [Pinned README.md](https://github.com/setcodes/gamedev-skills/blob/096c224aa498a789fa99d476583029fcb9f538e1/README.md) · [Pinned LICENSE](https://github.com/setcodes/gamedev-skills/blob/096c224aa498a789fa99d476583029fcb9f538e1/LICENSE) · [Pinned SKILL.md](https://github.com/setcodes/gamedev-skills/blob/096c224aa498a789fa99d476583029fcb9f538e1/skills/godot-gamedev/SKILL.md) · [Pinned SKILL.md](https://github.com/setcodes/gamedev-skills/blob/096c224aa498a789fa99d476583029fcb9f538e1/skills/blender-game-assets/SKILL.md)

**[GameDev Agent Skills (twglhk)](https://github.com/twglhk/gamedev-agent-skills)**

固定的 Godot 技能区分数据和规则脚本，提出无头确定性基准与导出构建检查；Blender 动画技能描述可重建脚本及绑定的视觉审阅。项目专用辅助工具与基准需要适配，不代表其他游戏测试通过。未执行代码或媒体，未下载音频、动作库或资产。

标签: `Godot` · `Animation` · `Testing` · `Agent skills`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/twglhk/gamedev-agent-skills/tree/1a6de03b29c204bb4244d023800b48285cc8394d) · [Pinned README.md](https://github.com/twglhk/gamedev-agent-skills/blob/1a6de03b29c204bb4244d023800b48285cc8394d/README.md) · [Pinned LICENSE](https://github.com/twglhk/gamedev-agent-skills/blob/1a6de03b29c204bb4244d023800b48285cc8394d/LICENSE) · [Pinned SKILL.md](https://github.com/twglhk/gamedev-agent-skills/blob/1a6de03b29c204bb4244d023800b48285cc8394d/skills/blender-anim/SKILL.md) · [Pinned SKILL.md](https://github.com/twglhk/gamedev-agent-skills/blob/1a6de03b29c204bb4244d023800b48285cc8394d/skills/godot-dev/SKILL.md)

**[AI Game Dev Plugin (IvanMurzak)](https://github.com/ivanmurzak/ai-game-dev-plugin)**

固定的 Unity 与 Godot 技能描述独立分发的命令行客户端与编辑器桥接配置，Godot 路径要求 .NET 编辑器。需要 ai-game.dev 账号及本地编辑器访问；该仓库是插件与操作指南，并非独立审阅的服务端或已完成游戏。未访问账号、凭据，未安装软件、注册 MCP 或运行游戏。

标签: `Unity` · `Godot` · `Unreal` · `Agent setup`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/ivanmurzak/ai-game-dev-plugin/tree/e4079bcd8dd0123588b7c02d72b076ec5e5e7762) · [Pinned README.md](https://github.com/ivanmurzak/ai-game-dev-plugin/blob/e4079bcd8dd0123588b7c02d72b076ec5e5e7762/README.md) · [Pinned LICENSE](https://github.com/ivanmurzak/ai-game-dev-plugin/blob/e4079bcd8dd0123588b7c02d72b076ec5e5e7762/LICENSE) · [Pinned SKILL.md](https://github.com/ivanmurzak/ai-game-dev-plugin/blob/e4079bcd8dd0123588b7c02d72b076ec5e5e7762/plugins/godot-mcp/skills/godot-game-dev/SKILL.md) · [Pinned SKILL.md](https://github.com/ivanmurzak/ai-game-dev-plugin/blob/e4079bcd8dd0123588b7c02d72b076ec5e5e7762/plugins/unity-mcp/skills/unity-game-dev/SKILL.md)

**[PlayDrop Agent Plugin](https://github.com/playdrop-ai/playdrop-plugin)**

固定的 MCP 清单指向服务商远程端点；技能区分本地工作、私密测试、不公开链接和公开发布，并要求上传前获许可。MIT 包不包含服务端实现或凭据，服务认证及独立条款另行适用。未访问账号、远程 MCP、音频或游戏运行，未上传或发布。

标签: `Browser games` · `Publishing` · `Playtesting` · `Remote MCP`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/playdrop-ai/playdrop-plugin/tree/87b682b98826db35c62cfd1a74d1115f5c8fbdbb) · [Pinned README.md](https://github.com/playdrop-ai/playdrop-plugin/blob/87b682b98826db35c62cfd1a74d1115f5c8fbdbb/README.md) · [Pinned LICENSE](https://github.com/playdrop-ai/playdrop-plugin/blob/87b682b98826db35c62cfd1a74d1115f5c8fbdbb/LICENSE) · [Pinned mcp.json](https://github.com/playdrop-ai/playdrop-plugin/blob/87b682b98826db35c62cfd1a74d1115f5c8fbdbb/mcp.json) · [Pinned SKILL.md](https://github.com/playdrop-ai/playdrop-plugin/blob/87b682b98826db35c62cfd1a74d1115f5c8fbdbb/skills/playdrop-ai/SKILL.md)

**[AlterLab GameForge](https://github.com/AlterLab-IEU/AlterLab_GameForge)**

固定原型流程要求可证伪问题和实际观察的试玩决策；测试钩子参考描述仅开发环境启用、确定性种子、显式推进时间及发布隔离。属于源代码和方法参考，不是引擎或独立验证的游戏测试。未安装智能体插件、获取素材、执行程序或测试。

标签: `Agent skills` · `Prototyping` · `Playtesting` · `Test hooks`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/AlterLab-IEU/AlterLab_GameForge/tree/7e42ca54b50f9a03a3fd78e1f55b370e67796e02) · [Pinned README.md](https://github.com/AlterLab-IEU/AlterLab_GameForge/blob/7e42ca54b50f9a03a3fd78e1f55b370e67796e02/README.md) · [Pinned LICENSE](https://github.com/AlterLab-IEU/AlterLab_GameForge/blob/7e42ca54b50f9a03a3fd78e1f55b370e67796e02/LICENSE) · [Pinned SKILL.md](https://github.com/AlterLab-IEU/AlterLab_GameForge/blob/7e42ca54b50f9a03a3fd78e1f55b370e67796e02/skills/workflows/game-prototype/SKILL.md) · [Pinned game-test-hooks.md](https://github.com/AlterLab-IEU/AlterLab_GameForge/blob/7e42ca54b50f9a03a3fd78e1f55b370e67796e02/skills/workflows/game-vibe-code/references/game-test-hooks.md)

**[Godot Engine Skill (VTSTech)](https://github.com/VTSTech/skills)**

固定的游戏专用技能覆盖工程架构、场景、输入、物理与开发约定。仓库亦含无关技能，本条仅收录 Godot 模块。Markdown 指令不是可运行引擎或验证过的项目。未安装其他技能，也未执行编辑器、游戏或测试。

标签: `Godot` · `Agent skills` · `Game architecture` · `Reference`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/VTSTech/skills/tree/029c965c57aca8bc2b713072b04e59c560d15e6a) · [Pinned README.md](https://github.com/VTSTech/skills/blob/029c965c57aca8bc2b713072b04e59c560d15e6a/README.md) · [Pinned LICENSE](https://github.com/VTSTech/skills/blob/029c965c57aca8bc2b713072b04e59c560d15e6a/LICENSE) · [Pinned SKILL.md](https://github.com/VTSTech/skills/blob/029c965c57aca8bc2b713072b04e59c560d15e6a/godot-engine/SKILL.md)

**[Godot Game Dev Studio (Powehi)](https://github.com/bgrenat/godot-game-dev-studio)**

固定 QA 技能定义验收标准、冒烟路径、回归风险、捕获证据与确认/反驳/未定结论。NOTICE 区分上游技能家族和 Powehi 的打包贡献；总体发行 LGPL-3.0，导入文件可能保留各自许可。可选外部试玩服务不代表内置独立验证。未访问插件、账号、服务、引擎或运行时。

标签: `Godot` · `Agent skills` · `QA` · `Studio workflow`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/bgrenat/godot-game-dev-studio/tree/10551aec82a89ae15d1f56beaba35e954803193f) · [Pinned README.md](https://github.com/bgrenat/godot-game-dev-studio/blob/10551aec82a89ae15d1f56beaba35e954803193f/README.md) · [Pinned LICENSE](https://github.com/bgrenat/godot-game-dev-studio/blob/10551aec82a89ae15d1f56beaba35e954803193f/LICENSE) · [Pinned NOTICE.md](https://github.com/bgrenat/godot-game-dev-studio/blob/10551aec82a89ae15d1f56beaba35e954803193f/NOTICE.md) · [Pinned SKILL.md](https://github.com/bgrenat/godot-game-dev-studio/blob/10551aec82a89ae15d1f56beaba35e954803193f/skills/studio-qa-playtest-lead/SKILL.md)

</details>

### 文档

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Godot Demo Projects](https://github.com/godotengine/godot-demo-projects) | 覆盖 2D、3D、GUI、音频、网络和渲染的 Godot 官方可运行示例。 | 指南与示例 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Unity · 2D Tech Demos](https://github.com/Unity-Technologies/2d-techdemos) | Unity 官方 2D 示例源码，展示 Tilemap、Scripted Tile、笔刷和运行时地图修改。 | 指南与示例 | 代码开发 / 美术资产 / 场景 / 测试验证 |
| [Lyra Sample Game](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine) | Epic 的模块化 UE5 示例游戏，包含玩法插件、能力、动画、输入和 UI。 | 指南与示例 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Phaser · Examples](https://github.com/phaserjs/examples) | Phaser 官方示例源码，为具体 API 和玩法组件提供可运行参考。 | 指南与示例 | 代码开发 / 场景 / 测试验证 |
| [Godot · 角色动作状态机](https://github.com/godotengine/godot-demo-projects/tree/master/2d/finite_state_machine) | 让 2D 角色移动、跳跃、攻击和硬直，观察动作切换时状态栈如何变化。 | 指南与示例 | 代码开发 / 测试验证 |
| [raylib · 对比五种平台游戏镜头](https://github.com/raysan5/raylib/blob/master/examples/core/core_2d_camera_platformer.c) | 用五种跟随方式重复同一组跳跃，比较平滑追踪和落地后校正镜头高度的区别。 | 指南与示例 | 需求规划 / 代码开发 |
| [GDevelop · 生命、护盾与再生](https://gdevelop.io/game-example/free/health-with-shield) | 让带护盾的角色承受伤害并接受治疗，对照观察生命和护盾如何恢复。 | 指南与示例 | 需求规划 / 代码开发 |
| [Godot · 在 2D 网格上用 A* 寻路](https://github.com/godotengine/godot-demo-projects/tree/master/2d/navigation_astar) | 让角色绕开阻挡格，对照网格路径和经过平滑处理的移动轨迹。 | 指南与示例 | 场景 / 代码开发 |
| [GDevelop · 生成地牢或洞穴](https://gdevelop.io/game-example/free/dungeon-generator) | 在场景开始时从游戏对象生成关卡，再进入其中查看地牢或洞穴的布局。 | 指南与示例 | 需求规划 / 场景 / 代码开发 |
| [GDevelop · 在六边形战棋地图上移动单位](https://gdevelop.io/game-example/free/tactical-game-grid-movement) | 搭建六边形战棋棋盘，让单位在不同格子之间移动。 | 指南与示例 | 需求规划 / 场景 / 代码开发 |
| [Unity ·《Chop Chop》的任务步骤](https://github.com/UnityTechnologies/open-project-1) | 从一次 NPC 对话出发，追踪 Unity 开源动作冒险示例如何推进到下一个任务步骤。 | 指南与示例 | 需求规划 / 代码开发 |
| [inkle ·《The Intercept》分支叙事源码](https://github.com/inkle/the-intercept) | 阅读一部可玩侦探短篇的完整脚本，观察先前的回答如何改变后续对话。 | 指南与示例 | 需求规划 / 代码开发 |
| [Godot · 多人炸弹人对局](https://github.com/godotengine/godot-demo-projects/tree/master/networking/multiplayer_bomber) | 创建网格竞技场对局，再用第二个实例加入，对照两名玩家看到的比赛状态。 | 指南与示例 | 代码开发 / 测试验证 |
| [Godot · 根据两名玩家的距离动态分屏](https://github.com/godotengine/godot-demo-projects/tree/master/viewport/dynamic_split_screen) | 让靠近的两名玩家共享画面，走远后再动态分屏。 | 指南与示例 | 需求规划 / 代码开发 |
| [Unreal Engine ·《Cropout》即时策略示例](https://www.fab.com/listings/bd733d81-7c29-44fe-b53f-65b14d06a9e2) | 从可玩的农场策略游戏出发，查看新岛屿的生成与玩家指令的处理。 | 指南与示例 | 需求规划 / 代码开发 / 场景 |
| [Bevy ·《Alien Cake Addict》限时收集游戏](https://bevy.org/examples/games/alien-cake-addict/) | 在 3D 棋盘上移动并收集蛋糕，追踪计时和得分怎样触发游戏结束。 | 指南与示例 | 需求规划 / 代码开发 |
| [Phaser 4 · 翻牌配对游戏](https://www.phaser.io/oss/examples/v4.1.0/games/card%20memory/view/card-memory) | 把盖着的卡牌洗牌排成网格，每回合翻开两张并判断是否配对。 | 指南与示例 | 需求规划 / 代码开发 |
| [GameMaker ·《Towers vs. Monsters》塔防模板](https://gamemaker.io/en/blog/towers-vs-monsters-template) | 在完整塔防游戏中布置和升级防御塔，比较它们面对不同敌人时的效果。 | 指南与示例 | 需求规划 / 场景 / 代码开发 |
| [Roblox Studio · 平台跳跃工程模板](https://create.roblox.com/docs/resources/roblox-connect) | 打开自带玩家移动、金币和障碍的可编辑平台跳跃工程。 | 指南与示例 | 代码开发 / 场景 |
| [MonoGame · 2D 平台跳跃示例解决方案](https://github.com/MonoGame/MonoGame.Samples/tree/3.8.4/Platformer2D) | 下载包含关卡、敌人和收集物的完整 MonoGame 工程。 | 指南与示例 | 代码开发 / 场景 |
| [raylib · 自带构建配置的游戏模板](https://github.com/raysan5/raylib-game-template) | 下载维护者发布的可构建工程，包含最小游戏循环和编译配置。 | 指南与示例 | 代码开发 / 场景 |
| [LÖVE · BYTEPATH 完整工程源码](https://github.com/a327ex/BYTEPATH) | 查看原作者公开的完整 LÖVE 工程，包括入口、场景、对象和素材。 | 指南与示例 | 代码开发 / 场景 |
| [Ren’Py · The Question 示例工程](https://github.com/renpy/renpy/tree/master/the_question) | 打开 Ren’Py 随附的视觉小说示例，查看台词、图片与分支选项。 | 指南与示例 | 代码开发 / 场景 |
| [PuzzleScript · 基础推箱子示例工程](https://raw.githubusercontent.com/increpare/PuzzleScript/master/src/demo/sokoban_basic.txt) | 获取包含对象、推动规则和关卡的一文件 PuzzleScript 工程。 | 指南与示例 | 代码开发 / 场景 |
| [Babylon.js · Summer Festival 示例工程](https://github.com/BabylonJS/SummerFestival) | 下载配套的 Summer Festival 完整工程，包含玩法逻辑、场景和素材。 | 指南与示例 | 代码开发 / 场景 |
| [Unity ·《Megacity Metro》多人城市工程](https://github.com/Unity-Technologies/megacity-metro) | 打开大型城市载具动作游戏，查看多个客户端如何预测并同步车辆状态。 | 指南与示例 | 场景 / 代码开发 / 测试验证 |
| [Unity ·《Dragon Crashers》UI Toolkit 示例工程](https://unity.com/blog/try-the-new-ui-toolkit-sample-now-available-on-the-asset-store) | 在可运行的 RPG 界面中查看角色资料、装备槽和使用示例数据的商店。 | 指南与示例 | 代码开发 / 场景 |
| [Stack O Bot · 蓝图平台游戏工程](https://dev.epicgames.com/documentation/en-us/unreal-engine/stack-o-bot-sample-game-in-unreal-engine) | 打开 Epic 完整的机器人平台游戏，研究移动系统、物理谜题和带注释的蓝图。 | 指南与示例 | 代码开发 / 场景 / 测试验证 |
| [Unity ·《Boss Room》合作 RPG](https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop) | 用一个本地游戏实例创建房间，再用另一个加入，追踪角色移动和技能如何同步到两名玩家。 | 指南与示例 | 代码开发 / 测试验证 |
| [Bevy · 用 Rust 制作打砖块](https://bevy.org/examples/games/breakout/) | 先在浏览器里玩打砖块，再看 Rust 系统如何移动球拍、反弹小球和更新分数。 | 指南与示例 | 代码开发 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Godot Demo Projects](https://github.com/godotengine/godot-demo-projects)**

可作为代理的最小参考项目与回归任务，包含具体场景、脚本和资源。仓库说明 master 面向引擎开发版；稳定版项目应选择匹配分支，避免把版本冲突误判为生成失败。

标签: `Godot` · `Official examples` · `Runnable source` · `Version branches` · `Reference projects`. 资料审阅日期: 2026-10-18.

**[Unity · 2D Tech Demos](https://github.com/Unity-Technologies/2d-techdemos)**

包含瓦片碰撞查询、可破坏地图和调色板切换等源场景。项目记录 Unity 6000.3.3f1、URP 17.3.0 与 Input System 1.17.0，README 则称支持 2021.1 及以后。manifest 选择 2d-extras 的 package_6000.3 Git 分支，锁文件却记录 registry 6.0.1，测试前应解析并固定依赖，分别核验导入、运行和版本兼容性。

标签: `Unity` · `2D` · `Tilemap` · `Official examples` · `Runnable source`. 资料审阅日期: 2026-10-19. 延伸阅读: [固定版本的编辑器基线](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/ProjectSettings/ProjectVersion.txt#L1-L2) · [固定版本的包清单](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/Packages/manifest.json#L2-L14) · [固定版本的包锁文件](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/Packages/packages-lock.json#L27-L36)

**[Lyra Sample Game](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine)**

适合研究 Game Feature Plugins、Experiences 和 Gameplay Ability System 如何在真实项目中协作。源码与内容通过 Fab / Epic Launcher 分发，需要匹配的引擎版本。Lyra 比最小原型复杂，建议按模块学习；官方 Fab 条目将其内容限定用于基于 Unreal Engine 的产品。

标签: `Unreal Engine` · `Official sample` · `GAS` · `Modular design` · `Runnable project`. 资料审阅日期: 2026-10-19. 延伸阅读: [Fab 官方条目](https://www.fab.com/listings/93faede1-4434-47c0-85f1-bf27c0820ad0?lang=en)

**[Phaser · Examples](https://github.com/phaserjs/examples)**

涵盖动画、相机、输入、物理和场景切换。当前 README 面向 Phaser 4，labs 网站默认使用最新开发构建；应选择并固定项目所需版本。MIT 许可覆盖示例代码，不覆盖随附美术资产；复用前检查资产权限并在真实浏览器测试。

标签: `Phaser` · `Official examples` · `Runnable source` · `2D` · `Version scope`. 资料审阅日期: 2026-10-18.

**[Godot · 角色动作状态机](https://github.com/godotengine/godot-demo-projects/tree/master/2d/finite_state_machine)**

打开官方 GDScript 工程，对比待机和移动状态共用的地面运动逻辑。从玩家控制器追踪一次攻击或硬直到对应的状态脚本，再用状态显示器观察哪个动作接管角色、结束后恢复哪个动作。

标签: `Godot` · `GDScript` · `State machines` · `Character controls`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载 Godot 示例工程](https://store.godotengine.org/asset/godot-foundation/hierarchical-finite-state-machine-demo/)

**[raylib · 对比五种平台游戏镜头](https://github.com/raysan5/raylib/blob/master/examples/core/core_2d_camera_platformer.c)**

运行示例后移动、跳跃，按 C 切换镜头模式，无须更换关卡。五种 Camera2D 更新函数都在同一个 C 文件中。分别在关卡边缘和中央跳跃，查看场景边界或屏幕边界怎样影响构图。

标签: `raylib` · `Gameplay camera` · `Platformer`. 资料审阅日期: 2026-12-03. 延伸阅读: [运行镜头示例](https://www.raylib.com/examples/core/loader.html?name=core_2d_camera_platformer)

**[GDevelop · 生命、护盾与再生](https://gdevelop.io/game-example/free/health-with-shield)**

在 GDevelop 中打开 VictrisGames 的可编辑示例。找到施加伤害的事件，查看 Health 扩展中控制护盾和再生的设置。改变两次受击的间隔，观察数值，再对照治疗前后的变化。

标签: `GDevelop` · `Health systems` · `Combat feedback`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/GDevelopApp/GDevelop-examples/tree/main/examples/health-with-shield)

**[Godot · 在 2D 网格上用 A* 寻路](https://github.com/godotengine/godot-demo-projects/tree/master/2d/navigation_astar)**

打开 AStarGrid2D 示例，对照 pathfind_astar.gd 和 character.gd。前者选择可通行的格子，后者处理角色如何平滑地跟随路线。改变瓦片布局中的障碍，再让角色前往同一目标。

标签: `Godot` · `Grid navigation` · `Pathfinding`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载 Godot 示例工程](https://store.godotengine.org/asset/godot-foundation/grid-based-navigation-with-astargrid2d-demo/)

**[GDevelop · 生成地牢或洞穴](https://gdevelop.io/game-example/free/dungeon-generator)**

打开 VictrisGames 的地牢生成示例，查看场景开始时的事件如何用对象搭出地牢或洞穴。重启预览对比地图；改变生成设置后，再观察角色可活动的空间如何变化。

标签: `GDevelop` · `Procedural levels` · `Dungeons`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/GDevelopApp/GDevelop-examples/tree/main/examples/dungeon-generator)

**[GDevelop · 在六边形战棋地图上移动单位](https://gdevelop.io/game-example/free/tactical-game-grid-movement)**

打开 D8H 的可编辑战术移动示例，选择单位以查看可达格。事件表将相邻格子连接起来，排除已被占用的目的地，并按地形计算移动点数。改变一种地形的消耗，再选择同一单位，对比可达范围。

标签: `GDevelop` · `Hex grids` · `Tactics`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/GDevelopApp/GDevelop-examples/tree/main/examples/tactical-game-grid-movement)

**[Unity ·《Chop Chop》的任务步骤](https://github.com/UnityTechnologies/open-project-1)**

打开 UOP1_Project 里的任务资产，比较任务线、单个任务及其步骤。与角色交谈时，可从 StepController 找到任务管理器选择对白的位置。这个由 Unity 和社区共同制作的归档工程使用 Unity 2020.3 LTS。

标签: `Unity` · `Quest design` · `Dialogue`. 资料审阅日期: 2026-12-03. 延伸阅读: [任务脚本源码](https://github.com/UnityTechnologies/open-project-1/tree/main/UOP1_Project/Assets/Scripts/Quests)

**[inkle ·《The Intercept》分支叙事源码](https://github.com/inkle/the-intercept)**

对照 inkle 为游戏创作活动制作的 Unity 工程与 TheIntercept.ink。从开场选项跟进下一个叙事节点，追踪 forceful 和 evasive 两个变量。沿两种路线进行询问，对比它们何时汇合、何时解锁不同的台词。工程保留了 2016 年的 Unity 集成方式。

标签: `ink` · `Interactive fiction` · `Dialogue` · `Branching story`. 资料审阅日期: 2026-12-03. 延伸阅读: [阅读完整 ink 故事脚本](https://github.com/inkle/the-intercept/blob/master/Assets/Ink/TheIntercept.ink)

**[Godot · 多人炸弹人对局](https://github.com/godotengine/godot-demo-projects/tree/master/networking/multiplayer_bomber)**

启动两次 GDScript 示例，在第一个实例创建房间，另一端填入主机地址加入。移动两名角色、放置游戏内的炸弹，比较两边的场地变化和得分。工程将大厅、玩家输入、对象生成及计分分在各自的脚本中。

标签: `Godot` · `Multiplayer` · `State replication`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载 Godot 示例工程](https://store.godotengine.org/asset/godot-foundation/multiplayer-bomber-demo/)

**[Godot · 根据两名玩家的距离动态分屏](https://github.com/godotengine/godot-demo-projects/tree/master/viewport/dynamic_split_screen)**

打开本地双人示例，让两个角色先沿水平方向、再沿斜线分开。观察分割线如何根据相对位置改变角度，以及两人重聚后如何消失。工程提供了两台视口相机、控制脚本和合成两个画面的着色器。

标签: `Godot` · `Local multiplayer` · `Split screen`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载 Godot 示例工程](https://store.godotengine.org/asset/godot-foundation/dynamic-split-screen-demo/)

**[Unreal Engine ·《Cropout》即时策略示例](https://www.fab.com/listings/bd733d81-7c29-44fe-b53f-65b14d06a9e2)**

下载 Epic 的 UE5 蓝图工程。新开两局比较程序生成的岛屿，再追踪玩家切换操作模式时 Enhanced Input 如何更换输入映射。示例还提供 Common UI 界面，可对比不同输入设备怎样执行相同的指令。

标签: `Unreal Engine` · `RTS` · `Procedural levels`. 资料审阅日期: 2026-12-03.

**[Bevy ·《Alien Cake Addict》限时收集游戏](https://bevy.org/examples/games/alien-cake-addict/)**

在同一页试玩 WebGL2 示例并阅读 Rust 源码。分别找到角色的移动冷却和重复生成奖励的计时器。比较及时拿到蛋糕和错过奖励时的变化，再查看下一局如何重置棋盘和得分。

标签: `Bevy` · `Rust` · `Timed challenges` · `Scoring`. 资料审阅日期: 2026-12-03.

**[Phaser 4 · 翻牌配对游戏](https://www.phaser.io/oss/examples/v4.1.0/games/card%20memory/view/card-memory)**

试玩 Phaser 4.1 官方示例，分别翻出相同和不同的两张牌。对照洗牌与配对判断的代码，查看从接受第一张选择到开放下一回合输入之间，程序如何安排翻牌动画。

标签: `Phaser` · `Memory game` · `Turn-based`. 资料审阅日期: 2026-12-03.

**[GameMaker ·《Towers vs. Monsters》塔防模板](https://gamemaker.io/en/blog/towers-vs-monsters-template)**

下载 YoYo Games 发布的 GML Code 或 GML Visual 版本，先运行原关卡。改变防御塔位置或制作新关，再放入相同类型的敌人，观察穿过防线的数量。两个版本均提供可编辑工程。

标签: `GameMaker` · `Tower defense` · `Level design`. 资料审阅日期: 2026-12-03. 延伸阅读: [GML Visual 可视化工程模板](https://marketplace.gamemaker.io/assets/11322/towers-vs-monsters-template-gml-visual)

**[Roblox Studio · 平台跳跃工程模板](https://create.roblox.com/docs/resources/roblox-connect)**

在 Studio 中从官方 Platformer 模板新建工程。生成的场景含角色移动逻辑、收集物件和可调整的平台。可在 Studio 另存为本地 .rbxl 文件。模板通过 Studio 获取。

标签: `Roblox Studio` · `Platformer` · `Editable project`. 资料审阅日期: 2026-12-03. 延伸阅读: [场景文件](https://create.roblox.com/docs/projects/place-files)

**[MonoGame · 2D 平台跳跃示例解决方案](https://github.com/MonoGame/MonoGame.Samples/tree/3.8.4/Platformer2D)**

3.8.4 示例分支包含解决方案、游戏代码和资源文件。下载仓库后打开 Platformer2D。MonoGame 也以 mg2dstartkit 提供该工程模板。

标签: `MonoGame 3.8.4` · `C#` · `Platformer` · `Content Pipeline`. 资料审阅日期: 2026-12-03. 延伸阅读: [MonoGame 示例和工程模板](https://docs.monogame.net/articles/samples.html)

**[raylib · 自带构建配置的游戏模板](https://github.com/raysan5/raylib-game-template)**

仓库包含游戏源码以及 IDE 和构建配置。按 README 选择平台和对应 raylib 版本，然后将入门绘制代码替换为自己的逻辑。它可以作为有实际目录结构的起步工程。

标签: `raylib` · `C` · `Starter project` · `Game loop`. 资料审阅日期: 2026-12-03.

**[LÖVE · BYTEPATH 完整工程源码](https://github.com/a327ex/BYTEPATH)**

源码仓库包含 main.lua、素材以及作者开发系列用到的代码，适合用来研究较大 Lua 游戏的目录结构。工程年代较早，打开前可先核对配置与引擎版本。

标签: `LÖVE` · `Lua` · `Project source`. 资料审阅日期: 2026-12-03.

**[Ren’Py · The Question 示例工程](https://github.com/renpy/renpy/tree/master/the_question)**

该示例的 game 目录含脚本与呈现素材。可从 Ren’Py 启动器打开随附工程，或在引擎源码仓库查阅对应示例。

标签: `Ren’Py` · `Visual novels` · `Branching dialogue`. 资料审阅日期: 2026-12-03. 延伸阅读: [Ren’Py 快速入门](https://www.renpy.org/doc/html/quickstart.html)

**[PuzzleScript · 基础推箱子示例工程](https://raw.githubusercontent.com/increpare/PuzzleScript/master/src/demo/sokoban_basic.txt)**

引擎仓库发布了演示基础推动机制的完整脚本。可下载文本文件，或在网页编辑器打开对应样例，查看碰撞层、推动规则、胜利条件与地图如何配合。

标签: `PuzzleScript` · `Editable source` · `Grid puzzles`. 资料审阅日期: 2026-12-03. 延伸阅读: [PuzzleScript 编辑器](https://www.puzzlescript.net/editor.html)

**[Babylon.js · Summer Festival 示例工程](https://github.com/BabylonJS/SummerFestival)**

BabylonJS 发布教程对应的源码、公开素材和依赖配置。该系列基于较早的 Babylon.js 版本，查看和改造工程时可先使用仓库指定的依赖。

标签: `Babylon.js` · `TypeScript` · `Complete sample`. 资料审阅日期: 2026-12-03. 延伸阅读: [游戏制作图文教程](https://doc.babylonjs.com/guidedLearning/createAGame)

**[Unity ·《Megacity Metro》多人城市工程](https://github.com/Unity-Technologies/megacity-metro)**

用 Git LFS 克隆工程，使用 ProjectSettings 中指定的编辑器，核查时为 6000.1.0f1。打开 Assets/Scenes/Menu，先试玩单人模式，再跟随多人配置查看专用服务器与 Netcode for Entities 如何配合，分别在客户端预测、在服务端确认状态。

标签: `Unity` · `ECS` · `Multiplayer` · `Vehicles`. 资料审阅日期: 2026-12-03. 延伸阅读: [Megacity 多人配置](https://github.com/Unity-Technologies/megacity-metro/blob/master/Documentation/multiplayer-setup.md)

**[Unity ·《Dragon Crashers》UI Toolkit 示例工程](https://unity.com/blog/try-the-new-ui-toolkit-sample-now-available-on-the-asset-store)**

从 Unity 资源商店导入 URP 工程并在 Game 视图中运行。商店兼容表列有 Unity 6000.5.10f1 和 6000.0.24f1。为角色装备物品、进入商店，再查看对应的 UXML 模板和 ScriptableObject 数据。商店购买在工程内模拟。

标签: `Unity` · `UI Toolkit` · `Inventory` · `Shop UI`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载 Dragon Crashers 界面工程](https://marketplace.unity.com/packages/templates/packs/dragon-crashers-ui-toolkit-sample-project-231178)

**[Stack O Bot · 蓝图平台游戏工程](https://dev.epicgames.com/documentation/en-us/unreal-engine/stack-o-bot-sample-game-in-unreal-engine)**

Epic 为 UE 5.6 重制了 Stack O Bot。用 Epic Games 账户登录 Fab，免费加入库，再在启动器中选择列表支持的版本创建本地工程。试玩喷气背包关卡后，可查看带注释的蓝图和开发者讲解，了解机器人与关卡怎样配合。

标签: `Unreal Engine` · `Platformer` · `Blueprints` · `Sample project`. 资料审阅日期: 2026-12-03. 延伸阅读: [在 Fab 获取工程](https://www.fab.com/listings/b4dfff49-0e7d-4c4b-a6c5-8a0315831c9c)

**[Unity ·《Boss Room》合作 RPG](https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop)**

用项目 README 指定的 Unity 版本（6000.0 LTS）打开工程。主机维护游戏状态，客户端显示结果。用不同玩家配置启动两个实例，选好角色后移动并对照两边的位置。若使用在线服务连接，还需将项目关联到 Unity Gaming Services。

标签: `Unity` · `Multiplayer` · `Co-op RPG` · `State replication`. 资料审阅日期: 2026-12-03.

**[Bevy · 用 Rust 制作打砖块](https://bevy.org/examples/games/breakout/)**

示例按固定时间步更新移动与碰撞，再由单独的系统刷新得分。沿代码追踪小球从触砖到砖块消失的过程。可在源码里调整球拍速度或砖块布局，再与网页上的 WebGL2 示例对照。

标签: `Bevy` · `Rust` · `Arcade physics` · `ECS`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/bevyengine/bevy/blob/latest/examples/showcase/breakout.rs)

</details>

### 工具

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Rosebud AI](https://rosebud.ai/ai-game-creator) | 在对话中制作浏览器游戏，生成精灵或 3D 模型，再分享可试玩的版本。 | 工具与平台 | 代码开发 / 美术资产 / 测试验证 / 发布 |
| [Unity Spark](https://unity.com/spark) | 用 AI 助手搭建 3D 关卡雏形，再在 Unity 网页编辑器中微调物体位置。 | 工具与平台 | 代码开发 / 美术资产 / 测试验证 / 发布 |
| [Roblox Build](https://create.roblox.com/docs/ai/build) | 在手机上描述想做的 Roblox 游戏，边玩边调整，发布前可邀请好友试玩。 | 工具与平台 | 代码开发 / 美术资产 / 测试验证 / 发布 |
| [Google AI Studio Build](https://ai.google.dev/gemini-api/docs/aistudio-build-mode) | 生成可编辑源码的网页游戏，用两个浏览器会话测试回合制对局。 | 工具与平台 | 代码开发 / 美术资产 / 测试验证 / 发布 |
| [GDevelop AI Agent](https://gdevelop.io/blog/make-games-with-ai-agent-gdevelop-automated-prompt) | 描述所需对象、事件条件和动作，给 GDevelop 项目添加一项玩法。 | 工具与平台 | 代码开发 / 美术资产 / 测试验证 / 发布 |
| [Replit AI Game Builder](https://replit.com/usecases/ai-game-builder) | 用文字描述生成网页游戏，在工作区内试玩，并保留有版本记录的代码副本。 | 工具与平台 | 代码开发 / 美术资产 / 测试验证 / 发布 |
| [Google Playground](https://playground.google/) | 用文字描述游戏，确认玩法规则和素材，在浏览器里试玩，再通过对话调整细节。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 测试验证 / 发布 |
| [Astrocade](https://www.astrocade.com/) | 用提示词生成游戏，或改编社区作品，再根据玩家评论和游玩数据调整下一版。 | 工具与平台 | 代码开发 / 测试验证 / 发布 |
| [Agent Game Forge](https://github.com/0x0funky/agent-game-forge) | 面向 Codex 与 Claude Code 的本地 2D 游戏 IDE，包含可视化场景编辑器。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |
| [Godot Stagehand](https://github.com/mrf/godot-stagehand) · 2026 | 面向 Godot 的 Playwright 式运行时自动化，提供命令行场景运行器与 MCP 桥接。 | 工具与平台 | 测试验证 / 运行时 AI |
| [godot-playtest](https://github.com/64ix/godot-playtest) · 2026 | 记录经验证的 Godot 智能体试玩会话，并冻结为独立运行的无界面回归测试。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [Godot Game QA](https://github.com/zhang1226578959-prog/godot-game-qa) · 2026 | 面向 Godot 的静态碰撞、可达性检查，结合有界输入和证据断言。 | 工具与平台 | 测试验证 |
| [Glitchless](https://github.com/glitchless-gg/glitchless) · 2026 | 面向游戏遥测 SDK 和开发智能体的试玩观察工具。 | 工具与平台 | 测试验证 / 运行时 AI / 发布 |
| [Dialogue QA Evaluator](https://github.com/CD-Portfolio/dialogue-qa-evaluator) · 2026 | 确定性游戏对话本地化与分支数据检查。 | 工具与平台 | 测试验证 |
| [Playcal](https://github.com/RizgarOzan/playcal) · 2026 | 用于可复现试玩测试的校准与回放探针，处于早期预发布阶段。 | 工具与平台 | 测试验证 |
| [Beckett Lite for Godot](https://github.com/beckettlab/beckett-godot-mcp) · 2026 | 用于 Godot 编辑器检查、编辑和运行状态观察的免费 MCP 工具。 | 工具与平台 | 代码开发 / 测试验证 |
| [Godotwright](https://github.com/laaielichter/Godotwright) · 2026 | 面向编码智能体的版本化离线 Godot API、GDScript 审查、场景工具与引擎质检。 | 工具与平台 | 代码开发 / 测试验证 |
| [Godot Offstage](https://github.com/AlexeyPlatkovsky/godot-offstage) · 2026 | 支持无界面或隐藏窗口测试及有界物理帧输入的本地 Godot MCP 扩展。 | 工具与平台 | 测试验证 |
| [Playtester](https://github.com/Preponderous-Software/playtester) · 2026 | 面向 Linux 或 WSL2 的配置驱动并行游戏测试会话与结构化报告。 | 工具与平台 | 测试验证 |
| [Gua](https://github.com/gua-project/gua) · 2026 | 用于 Godot 与 Unity 的语义游戏界面测试，支持本地回放和视觉对比。 | 工具与平台 | 测试验证 |
| [Godot Editor MCP · hybridindie](https://github.com/hybridindie/godot-mcp) · 2026 | 版本化 Godot 编辑器自动化，包含检查、项目工具及修改确认机制。 | 工具与平台 | 代码开发 / 测试验证 |
| [Godot MCP · satelliteoflove](https://github.com/satelliteoflove/godot-mcp) · 2026 | 面向智能体的 Godot 实时状态观察和有界时钟步进测试工具。 | 工具与平台 | 测试验证 |
| [GameForge Harness](https://github.com/AlbusChen/GameForge-Harness) · 2026 | 将求解智能体的游戏交付与独立产物验证分离的开放式游戏开发框架。 | 工具与平台 | 代码开发 / 测试验证 |
| [Unity Playtest Agent · masontmorris](https://github.com/masontmorris/unity-playtest-agent) · 2026 | 了解项目源码的游戏试玩智能体，支持重置后不依赖模型的缺陷回放。 | 工具与平台 | 测试验证 |
| [Witness](https://github.com/Josh17400/witness) · 2026 | 通过固定步长输入、状态断言和确定性回放适配器实现跨引擎玩法验证。 | 工具与平台 | 测试验证 |
| [Blueprint Bin](https://github.com/portons/blueprintbin) · 2026 | 面向代理辅助游戏开发的源码关联工程指南和对比技术包。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Ledge](https://github.com/mikamika06/ledge) · 2026 | 确定性二维关卡可达性求解、Godot 场景导入与输入回放验证工具。 | 工具与平台 | 场景 / 测试验证 |
| [Clockwork](https://github.com/tope-olajide/clockwork) · 2026 | 具备明确自动试玩阶段与回放证据的浏览器原生游戏编辑器。 | 工具与平台 | 测试验证 |
| [OhMyGame](https://github.com/PythonOtakus/OhMyGame) · 2026 | 区分预览交互与可选确定性试玩能力的游戏编辑智能体运行时。 | 工具与平台 | 测试验证 |
| [AI Test Harness · LlamaBrain](https://github.com/LlamaBrain/ai-test-harness) · 2026 | 面向 Unity 开发质检的架构，支持关联观察结果和状态谓词。 | 工具与平台 | 测试验证 |
| [Godot AI Game Workflow](https://github.com/monstermic/godot-ai-game-workflow) · 2026 | 具有版本化证据门槛、可审阅里程碑与发行完整性的 Godot 游戏生产工作流。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [GameDirector · Sttrevens](https://github.com/Sttrevens/GameDirector) · 2026 | 适用于确定性游戏内镜头时间线与可审阅场景导演流程的引擎适配契约。 | 工具与平台 | 场景 / 测试验证 |
| [Testy · Godot Interactive Testing](https://github.com/hpi-swa-lab/godot-interactive-testing) · 2026 | 通过输入记录、状态快照、回放和断言进行 Godot 游戏循环集成测试。 | 工具与平台 | 测试验证 |
| [GValidator · Unity](https://github.com/Guillemsc/UnityValidator) · 2026 | Unity 编辑器和批处理模式中的资产、预制体及场景验证，支持共享规则与机器可读报告。 | 工具与平台 | 美术资产 / 测试验证 |
| [Asset Auditor · Unreal Engine](https://github.com/DivyanshuKumarSharma/AssetAuditor) · 2026 | Unreal Engine 编辑器内容规则审计，涵盖命名、纹理预算、网格 LOD 和资产验证报告。 | 工具与平台 | 美术资产 / 测试验证 |
| [UniForge](https://github.com/neptaco/UniForge) · 2026 | Unity 专用命令行开发流程，支持编辑器集成、工程元数据检查与测试编排。 | 工具与平台 | 代码开发 / 测试验证 |
| [Lienzo UI](https://github.com/deritu-kutsut/lienzo-ui) · 2026 | 带布局诊断和引擎专用导出路径的可视化游戏 UI 编辑器。 | 工具与平台 | 场景 / 测试验证 |
| [Estragon](https://github.com/papercraftgames/Estragon) · 2026 | 以布局为先的 Godot 原生响应式 UI 组合框架，具有受限的 3D 适配器。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [cc-gd-lsp](https://github.com/bognari/cc-gd-lsp) · 2026 | 面向智能体辅助脚本开发的 Godot 语言服务器集成，并具备独立的文本场景和资源静态检查器。 | 工具与平台 | 代码开发 / 测试验证 |
| [ForgeAgent](https://github.com/dannroda/forge-agent) · 2026 | Godot 编辑器内的 ACP 编程智能体客户端，包含受限项目编辑和试玩回归证据。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Funplay](https://github.com/FunplayAI/Funplay) · 2026 | 本地优先的桌面游戏项目智能体工作台，具有引擎适配器契约及验证脚手架。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [godot-replay](https://github.com/kirillito/godot-replay) · 2026 | Godot 调试构建的回放包，包含固定 tick 输入、状态检查点及分歧报告，用于回归测试。 | 工具与平台 | 代码开发 / 测试验证 |
| [Godot Asset Witness](https://github.com/Amazon-Dev12345/godot-asset-witness) · 2026 | 对照 Godot 测试日志中的资源加载尝试与候选资产清单的轻量静态比较工具。 | 工具与平台 | 美术资产 / 测试验证 |
| [Buildalon unity-test-summary](https://github.com/buildalon/unity-test-summary) · 2026 | 面向 CI 审查汇总 Unity NUnit 测试结果及失败注释的 GitHub Action。 | 工具与平台 | 测试验证 |
| [playtest-lab](https://github.com/miandbits/playtest-lab) · 2026 | 通过游戏适配器可复现运行的机器人测试工具，提供基于轨迹的回归报告与可选 AI 角色反馈。 | 工具与平台 | 代码开发 / 测试验证 |
| [PCGODOT](https://github.com/Framedworld/GF-PCGODOT) · 2026 | Godot 4.6+ 程序化三维场景视觉节点图工具，支持可编辑图和带种子的内容生成。 | 工具与平台 | 场景 / 美术资产 / 测试验证 |
| [unide](https://github.com/uisawara/unide) · 2025 | Unity uGUI 场景测试工具，提供语义化元素查询、断言及可选截图诊断。 | 工具与平台 | 代码开发 / 测试验证 |
| [Phantom Camera](https://github.com/ramokz/phantom-camera) · 2026 | Godot 4 虚拟镜头编辑插件，支持二维／三维摄像机的构图、镜头选择和过渡。 | 工具与平台 | 场景 / 运行时 AI |
| [Intertext](https://github.com/nederik/Intertext) · 2026 | 可视化分支游戏对话编写，配合共享规则的 GDScript/C# 运行时一致性检查及可选 AI 助手接口。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Synthos Frame Debugger Exporter](https://github.com/GRIMREAPER35487/SynFrameDebugger) · 2026 | Unity 编辑器帧调试事件与渲染诊断的结构化 JSON 导出。 | 工具与平台 | 美术资产 / 测试验证 |
| [Unity Asset Validation Tests](https://github.com/miltoncandelero/UnityAssetValidationTests) · 2026 | Unity 项目已删除资源链接、组件及必填字段契约的编辑器模式回归检查。 | 工具与平台 | 美术资产 / 测试验证 |
| [ProtoLevel](https://github.com/fionov-a-v/ProtoLevel) · 2026 | 浏览器游戏世界灰盒编辑器，具有结构化场景契约、跨引擎导入与可选助手接口。 | 工具与平台 | 需求规划 / 场景 / 美术资产 / 测试验证 |
| [Unity Visual Debugging Utilities](https://github.com/d-davison/Unity-Visual-Debugging-Utilities) · 2025 | Unity 游戏逻辑调试叠层与虚拟场景空间诊断辅助工具。 | 工具与平台 | 代码开发 / 测试验证 |
| [Questify](https://github.com/TheWalruzz/godot-questify) · 2024 | Godot 4 节点式任务图编辑器及运行时管理器，支持资源、目标和条件事件。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) · 2026 | Unreal 游戏本地化流程，将结构化翻译 CSV 导入本地化资源和字符串表。 | 工具与平台 | 美术资产 / 代码开发 / 测试验证 |
| [LocTool (LocalizationTracker)](https://github.com/OwlcatGames/LocalizationTool) · 2024 | 作者发布的游戏本地化追踪工具，用于项目字符串 JSON、翻译交接与导入差异复核。 | 工具与平台 | 美术资产 / 需求规划 / 测试验证 |
| [Excel to Unity](https://github.com/hnb-rabear/excel-to-unity) · 2023 | 面向 Unity 的游戏设计数据表工具，支持结构化表格输入、ID/常量管理与 JSON 导出。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 |
| [Simple Engine MCP](https://github.com/yongwoon123/SimpleEngine-MCP) · 2026 | 面向非开源宿主引擎的游戏 MCP 和 agent 评测项目，作者提供工具调用和试玩失败证据。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Beehave](https://github.com/bitbrain/beehave) · 2023 | Godot 行为树插件，具有场景树组合、运行时编辑器调试界面与自定义性能监视器，用于虚构非玩家角色。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [Ren'Py Skill for Codex](https://github.com/banjtheman/renpy_mcp_server) · 2025 | 独立视觉小说制作工作流，具有固定 RenPy 网页打包和结构化浏览器故事状态检查；旧 MCP 集成为独立保留途径。 | 工具与平台 | 代码开发 / 测试验证 / 发布 |
| [Unity Validator (fidt17)](https://github.com/fidt17/Validator) · 2026 | Unity 素材和场景验证器，可为 prefab、ScriptableObject 与项目构建场景配置检查。 | 工具与平台 | 测试验证 / 代码开发 / 发布 |
| [Storylet Studio](https://github.com/storylet-studio/storylets) · 2026 | 基于条件的叙事卡编辑器和编译器，提供共享包契约及 JavaScript、Unity、Unreal、Godot 运行时。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 / 运行时 AI |
| [GDLLM](https://github.com/Exonfang/gdllm-godot-agentic-harness) · 2026 | Godot 编辑器原生编程智能体接口，具有上下文检查、工具审阅、动作历史与编辑器反馈。 | 工具与平台 | 代码开发 / 测试验证 / 场景 |
| [BlockPuzzleLevelEditor](https://github.com/darkstornmetu/BlockPuzzleLevelEditor) · 2025 | Unity 模块化虚构网格谜题关卡工作流，包括程序化容器几何、可复用 prefab 输出和布局诊断。 | 工具与平台 | 场景 / 美术资产 / 测试验证 |
| [PlayGodot](https://github.com/Randroids-Dojo/PlayGodot) · 2025 | 面向开发者自有 Godot 游戏的外部 Python 自动化工具，依赖定制引擎分支及观察/输入接口。 | 工具与平台 | 测试验证 / 运行时 AI / 代码开发 |
| [GodotEnv](https://github.com/chickensoft-games/GodotEnv) · 2022 | Godot 开发环境版本和插件依赖管理，支持桌面多平台一致游戏项目配置。 | 工具与平台 | 代码开发 / 测试验证 / 发布 |
| [Hydrate](https://github.com/aclysma/hydrate) · 2024 | 实验性游戏数据制作及资产构建框架，具有 schema 定义、导入器、检查器、构建 job 和运行时产物加载。 | 工具与平台 | 美术资产 / 代码开发 / 场景 / 发布 |
| [Godot Game Harness](https://github.com/jonathancaruso/godot-game-harness) · 2026 | 小型可复现 Godot 4 模板，把无头游戏逻辑测试与实际渲染视觉观察分离。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [Godot Performance Budget Guardian](https://github.com/TaofeekS/godot_performance_guardian) · 2026 | Godot 4.5 合成性能 QA、证据校验和基于策略的回归判定。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [Godot Debug Menu](https://github.com/godot-extended-libraries/godot-debug-menu) · 2023 | Godot 4 运行时开发覆盖层，用于游戏 QA 查看性能和图形信息。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [Untested · Believer](https://github.com/believer-oss/untested) · 2025 | 面向 Unreal 异步游戏系统和结构化结果的协程测试插件。 | 工具与平台 | 代码开发 / 测试验证 |
| [Daedalic Test Automation Plugin](https://github.com/DaedalicEntertainment/ue4-test-automation) · 2020 | 原始 UE4 集成测试插件，支持场景断言和 Gauntlet 测试报告。 | 工具与平台 | 代码开发 / 测试验证 |
| [UET · Unreal Engine Tool](https://github.com/RedpointGames/uet) · 2026 | 围绕 BuildGraph 和可复现工具版本的 Unreal 项目构建与测试编排。 | 工具与平台 | 代码开发 / 测试验证 / 发布 |
| [External Shader Editor](https://github.com/akghxhs55/external-shader-editor) · 2026 | Godot 4.x 插件，从文件系统停靠面板及错误链接使用配置的外部编辑器打开 shader 源文件。 | 工具与平台 | 代码开发 / 测试验证 |
| [UE Plug-in Architecture · VIP GoogleTest Template](https://github.com/Johannes-Knippel/unrealplugins_vip_googletest) · 2023 | 将领域逻辑与可 mock 依赖分离的 Unreal 插件单测架构参考。 | 工具与平台 | 代码开发 / 测试验证 |
| [Godot Autosim](https://github.com/applesnort/godot-autosim) · 2026 | Godot 4.6+ 基于适配器的虚构游戏仿真与平衡测试框架。 | 工具与平台 | 代码开发 / 测试验证 |
| [Simple Testing Godot](https://github.com/accmltr/simple-testing-godot) · 2023 | 小型 Godot 4 编辑器单元测试插件，树状展示测试结果并自动刷新。 | 工具与平台 | 代码开发 / 测试验证 |
| [Godot AI Test](https://github.com/shohu/godot-ai-test) · 2026 | 面向 AI 编程智能体的 GDScript 测试框架，提供结构化结果和截图差异检查。 | 工具与平台 | 代码开发 / 测试验证 |
| [Profily](https://github.com/nodlag/profily) · 2026 | Godot 4.6 性能监视覆盖层，用于虚构游戏场景帧时间及资源检查。 | 工具与平台 | 代码开发 / 测试验证 / 运行时 AI |
| [Game Dev for Hermes](https://github.com/123mikeyd/hermes-game-dev) · 2026 | 以 Godot 为主的 Hermes 社区插件，提供有边界的项目检查、素材清册与未执行验收清单。 | 工具与平台 | 需求规划 / 美术资产 / 测试验证 |
| [SceneXRay](https://github.com/AndriiSviatenko/SceneXRay) · 2026 | Unity 编辑器内场景依赖图与引用质量门限。 | 工具与平台 | 场景 / 代码开发 / 测试验证 |
| [AssetCoroner](https://github.com/vectorcmdr/AssetCoroner) · 2026 | 面向虚拟游戏素材元数据、变更审阅与 Unity 序列化 GUID 门限的 GitHub Action。 | 工具与平台 | 美术资产 / 代码开发 / 测试验证 |
| [Bowerbird](https://github.com/LumioGames/Bowerbird) · 2026 | 基于本地文件夹的游戏资产管理，提供来源追踪、审阅、版本对比和 Agent 接口。 | 工具与平台 | 美术资产 / 测试验证 |
| [Sparkloom](https://github.com/Voldwyce/sparkloom) · 2026 | 由 Agent 编排的游戏美术流程，连接资产准备、审阅与面向引擎的验证。 | 工具与平台 | 美术资产 / 测试验证 |
| [Unslop Godot](https://github.com/DeadInternetStudios/unslop-godot) · 2026 | 面向 Godot 4 Agent 的离线代码与场景扫描器，支持限定修复预览和可选隔离运行探针。 | 工具与平台 | 代码开发 / 测试验证 |
| [ForjIA](https://github.com/acpdk/forjia) · 2026 | 跨引擎游戏生产智能体技能、确定性 Python 工具包与共享引擎操作契约。 | 工具与平台 | 需求规划 / 代码开发 / 美术资产 / 场景 / 测试验证 / 发布 |
| [Godot Gemini–Antigravity Game Factory](https://github.com/sanjsanj/godot-gemini-antigravity) · 2026 | 面向智能体的 Godot 项目模板，具有阶段交接、无界面错误检测、控制器焦点图测试以及 GPU 截图脚本。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 / 发布 |
| [BalanceKit](https://github.com/jigballeta/BalanceKit) · 2026 | 本地游戏经济建模、带种子模拟及只读智能体数值检查。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Godot Agent Harness (SPACE8 LABS)](https://github.com/caiizilaz/godot-agent-harness) · 2026 | 面向 Godot 智能体工作流的测试框架，提供有界命令、严格证据回执、导入检查和可复用适配器。 | 工具与平台 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Blind Playtest](https://github.com/lukvy-ai/blind-playtest) · 2026 | 基于屏幕的网页游戏试玩框架，支持脚本输入、暂停期间推理和追加式玩家观察记录。 | 工具与平台 | 场景 / 测试验证 |
| [Auto Game Builder](https://github.com/Lifecharger/auto-game-builder) · 2026 | 自托管游戏发布与维护流程，连接本地构建、移动端仪表盘和智能体任务清单。 | 工具与平台 | 代码开发 / 测试验证 / 发布 |
| [Canvas Pulse MCP](https://github.com/gurneev-singh/canvas-pulse-mcp) · 2026 | 本地浏览器检查 MCP，用于 Canvas 和 WebGL 游戏调试、帧采样及交互证据。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Unity Scene Preview Kit](https://github.com/Daixb5555/unity-scene-preview-kit) · 2027 | 面向 Unity 编辑器的场景相机渲染预览工具，可选择开启本地编码智能体截图请求。 | 工具与平台 | 场景 / 测试验证 |
| [Unreal Release Toolkit](https://github.com/PSIX95/unreal-release-toolkit) · 2027 | 用于候选构建清单、ZIP 检查及证据台账的 Unreal 发布 QA 技能和离线辅助器。 | 工具与平台 | 代码开发 / 测试验证 / 发布 |
| [GodotProof](https://github.com/Izios515/godotproof) · 2027 | 面向 Godot 4 的无头检查、PNG 基础校验和 GLB 审计 CLI、MCP 服务及技能。 | 工具与平台 | 代码开发 / 美术资产 / 场景 / 测试验证 |
| [GladeKit MCP](https://github.com/glade-tool/glade-mcp) · 2026 | 连接 Unity 和 Godot 编辑器的本地 MCP 桥接工具，提供引擎感知的游戏开发操作。 | 工具与平台 | 代码开发 / 场景 / 测试验证 / 发布 |
| [Godot MCP Runtime (Erodenn)](https://github.com/Erodenn/godot-mcp-runtime) · 2026 | 通过临时桥接提供 Godot 项目编辑、运行状态查询与测试的 MCP 工具。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot MCP (shin2344234)](https://github.com/shin2344234/godot-mcp) · 2026 | 支持编辑器与无头工作流的 Godot MCP 桥，包含场景编辑和编辑器视口捕获。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot MCP Toolkit (NPGameDev)](https://github.com/NPGameDev/godot-mcp-toolkit) · 2026 | 通过配套 MCP 桥提供项目与运行工具的 Godot 编辑器插件。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Joshua Game Step MCP](https://github.com/tdotlab/joshua) · 2026 | 为 Windows 与浏览器游戏提供有界输入步进和视觉观察的 MCP 交互工具。 | 工具与平台 | 代码开发 / 测试验证 |
| [Gamebrew](https://github.com/ataberk-xyz/Gamebrew) · 2026 | Unity 编辑器 MCP 桥接工具，用于试玩期间操控和检查运行中的游戏。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [DCC Buddy for Godot Engine](https://github.com/dcc-mcp/dcc-mcp-godot) · 2026 | DCC Buddy 的 Godot 编辑器适配器，支持场景创作与编辑器内运行检查。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot AI Workbench](https://github.com/ZemDen/godot-ai-workbench) · 2026 | 本地 Godot 编辑器插件与 MCP 桥接工具，提供调试和试玩辅助。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Game Studio (danicat)](https://github.com/danicat/game-studio) · 2026 | 面向 Go/Ebitengine 游戏的 Antigravity 插件，提供 WebAssembly 试玩与精灵工具。 | 工具与平台 | 代码开发 / 美术资产 / 测试验证 |
| [Swallowtail](https://github.com/regiellis/godot-mcp-go) · 2026 | Godot 命令行优先自动化，可选 MCP，连接编辑器与运行中的游戏。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot .NET MCP](https://github.com/LuoxuanLove/godot-dotnet-mcp) · 2026 | Godot 4.6+ .NET 项目的编辑器内置 MCP 插件。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [GDLI (Godot Agent CLI)](https://github.com/tibormester/godot-agent-cli) · 2026 | 通过 CLI 观察 Godot 编辑器与游戏，结合节点引用、输入和视觉证据。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot AI](https://github.com/hi-godot/godot-ai) · 2026 | Godot 编辑器集成 MCP 与 AI 工具，按领域组织项目和场景操作。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Open Godot MCP](https://github.com/OneStepAt4time/open-godot-mcp) · 2026 | Rust MCP 服务与 Godot WebSocket 桥接器，支持编辑器和项目操作。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [godot-assistant](https://github.com/jmsansan/godot-assistant) · 2026 | TypeScript MCP 助手，用于 Godot 项目离线检查与可选实时编辑器、游戏证据。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Funplay MCP for Godot](https://github.com/FunplayAI/funplay-godot-mcp) · 2026 | Godot 编辑器内嵌 MCP 服务，覆盖场景、脚本与运行模式流程。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [AI Game Jam Starter](https://github.com/mkrn/ai-game-jam-starter) · 2026 | Three.js 与 Rapier 游戏模板，含小游戏引擎辅助模块及面向智能体的诊断。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Claude Code Gamedev Pipeline](https://github.com/Maimuzamilhu/claude-code-gamedev-pipeline) · 2026 | 面向规划、Unity 与 Blender 工作流、量化工单及资产准备的 Agent Skill 文档。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [WASD Engine Harness](https://github.com/WASDEngine/WASD-Engine) · 2026 | 面向游戏开发的 DeepSeek Harness 分支，提供 Blender 集成、游戏运行与检查工具，以及面向其他编程代理的 MCP 连接。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [ref2game-godot](https://github.com/nik48rus/ref2game-godot) · 2026 | 从 MIT ref2game 技能改编的 Blender 与 Godot 3D 游戏切片工作流，包含 GLB 素材、项目模板及游戏状态 QA。 | 工具与平台 | 场景 / 美术资产 / 测试验证 |
| [Godot MCP (Vollkorn Games)](https://github.com/Vollkorn-Games/godot-mcp) · 2026 | 基于 Coding-Solo 服务的 TypeScript Godot MCP 分支，补充交互式试玩控制、项目编写及 GUT 测试执行。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Game MCP (xthenyo)](https://github.com/xthenyo/game-mcp) · 2026 | 面向 Claude Code 的游戏项目脚手架，支持 Web 和 Unity 2D/3D 项目的任务与角色协调。 | 工具与平台 | 代码开发 / 测试验证 |
| [UnrealAgentPlayer](https://github.com/ImagineTheGames/UnrealAgentPlayer) · 2026 | 用于闭环试玩、运行状态检查和编辑器与代理契约检查的 Unreal Editor C++ 插件及 Python MCP 桥接。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Unity Open MCP (Alexey Perov)](https://github.com/AlexeyPerov/Unity-Open-MCP) · 2026 | Unity 编辑器自动化桥接，支持类型化编辑、界面检查及可复现试玩场景回放。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Unreal MCP (Ivan Murzak)](https://github.com/IvanMurzak/Unreal-MCP) · 2026 | Unreal Engine 编辑器 MCP 插件，包含管理式 .NET 桥接、蓝图及 C++ 编写、视觉反馈和可选运行时工具。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [AutoPlay QA](https://github.com/ShaunNYC/autoplay-qa) · 2026 | 面向证据的 AI 游戏测试原型，结合模型驱动的测试代理、会话记录、回放与审阅。 | 工具与平台 | 测试验证 |
| [OpenClaw Unity Plugin](https://github.com/TomLeeLive/openclaw-unity-plugin) · 2026 | 用于场景、资产及对象检查、项目编辑及编辑器测试流程的 Unity MCP 桥接。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot MCP Bridge](https://github.com/TomasLucasUTN/godot-mcp-bridge) · 2026 | 连接 Godot 编辑器的 MCP 工具，支持场景检查、编辑及测试。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [OpenClaw Unreal Plugin](https://github.com/TomLeeLive/openclaw-unreal-plugin) · 2026 | 用于场景、Actor 及组件流程的 Unreal Engine 编辑器 MCP 桥接工具。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [OpenClaw Godot Plugin](https://github.com/TomLeeLive/openclaw-godot-plugin) · 2026 | 连接 Godot 编辑器与运行时的 MCP 工具，涉及场景检查及输入流程。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [AnvilMcp](https://github.com/dannroda/anvil-mcp) · 2026 | 面向 Godot 编辑器的 MCP 插件，用于场景制作、检查、回归测试流程和项目导出。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Conduit MCP](https://github.com/Advik-B/ConduitMCP) · 2026 | 原生 Godot MCP 集成，通过引擎内 Rust 桥接及本地代理支持场景制作与运行观察。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot MCP Toolkit](https://github.com/GerhardBotha97/godot-mcp-toolkit) · 2026 | 连接 Godot 4 编辑器与运行时的 MCP 工具，用于场景制作、检查、断言与性能监控。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Codex Game Studios](https://github.com/WebWork-rrs/Codex-Game-Studios) · 2026 | Claude Code Game Studios 的独立 Codex 改编，提供面向 Godot、Unity 和 Unreal 项目的角色、流程技能及兼容工具。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Three.js Editor MCP](https://github.com/creativedswork/threejs-editor-mcp) · 2026 | 面向 Three.js 的版本感知本地 MCP 编辑应用，关联源码、场景检查、参数与运行预览。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Open Game Studio](https://github.com/GrinZero/open-game-studio) · 2026 | 面向 Codex 的本地游戏制作工作台，用于组织参考资料、资产版本、画布及可追溯导出。 | 工具与平台 | 需求规划 / 美术资产 / 测试验证 |
| [Godot MCP (zeegzoog)](https://github.com/zeegzoog/godot-mcp) · 2026 | 基于 Rust 的本地 Godot MCP 桥接器，提供实时编辑器检查、场景编辑、项目操作及运行中游戏的反馈。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot MCP Bridge (AkiraZ1)](https://github.com/AkiraZ1/godot-mcp) · 2026 | 本地 Godot 4 编辑器 MCP 桥接器，结合实时场景、节点及脚本编辑与命令行项目检查。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot AI MCP (Event Horizon Studio)](https://github.com/event-horizon-studio/godot-ai-mcp) · 2026 | Godot 编辑器端 MCP 桥接器，提供场景、资源、输入、反射及视口检查流程。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot MCP (rackrot)](https://github.com/rackrot/godot-mcp) · 2026 | 在 Godot 4.7 编辑器内运行的 MCP 插件，用于读取和编辑项目、校验脚本及协调有界构建与运行操作。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [GamED.AI](https://github.com/ShivenA99/GamED-AI) · 2026 | 将教学问题映射到受约束的游戏机制，并通过类型化验证门槛分阶段生成网页教育游戏的框架。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Godot Runtime Bridge (Aesthetic Engine)](https://github.com/Aesthetic-Engine/godot-runtime-bridge) · 2026 | Godot 编辑器与运行时桥接器，含可选任务式取证流程，区分启动检查、运行时证据与人工体验审查。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Godot MCP Server (Alex Meckes)](https://github.com/alexmeckes/godot-mcp) · 2026 | Godot 4 MCP 服务，提供场景、脚本及资源文件操作，并可通过可选编辑器插件获得实时反馈。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [GODOT-MCP (gordidima-rgb)](https://github.com/gordidima-rgb/GODOT-MCP) · 2026 | 本地 Node MCP 服务与可选 Godot 编辑器桥接器，提供项目检查、受控编辑、素材任务排队及验证。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Funplay MCP for Unreal](https://github.com/FunplayAI/funplay-unreal-mcp) · 2026 | 编辑器专用 Python Unreal MCP 集成，含本地 HTTP 服务、stdio 桥接器、素材操作和 PIE 控制。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Unity Biome MCP](https://github.com/german-krasnikov/unity-biome-mcp) · 2026 | Unity 6 编辑器插件、Python MCP 服务及 CLI，用于场景制作与玩法验证，附测试及智能体工作流。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Claireon](https://github.com/believer-oss/Claireon) · 2026 | Unreal 编辑器 MCP 插件，具有精简工具发现和执行接口，以及处理编辑器生命周期变化的可选持久代理。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Game Assets MCP (RareWorks)](https://github.com/Rare-Works/game-assets) · 2026 | 面向游戏视觉占位素材的 MCP 搜索与放置流程，支持来源追踪和正式素材替换。 | 工具与平台 | 美术资产 / 场景 / 测试验证 |
| [UEMCP (ATDev)](https://github.com/ATDev-Inc/uemcp) · 2026 | 基于 Unreal 现有 Python 远程执行接口的编辑器 MCP 桥接工具，含结构化结果及谨慎的失败处理。 | 工具与平台 | 代码开发 / 场景 / 测试验证 |
| [Tiled](https://www.mapeditor.org/) | 用瓦片图层、对象摆放、地形规则和可复用模板制作 2D 关卡。 | 工具与平台 | 需求规划 / 美术资产 / 场景 |
| [TrenchBroom](https://trenchbroom.github.io/) | 用实体刷搭建房间、斜坡和走廊，为 Quake 系引擎的游戏制作可试玩的关卡白盒。 | 工具与平台 | 需求规划 / 场景 / 测试验证 |
| [ink and Inky](https://www.inklestudios.com/ink/) | 编写带分支的对白，在 Inky 中逐条试玩选项，再导出到网页或游戏引擎。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Machinations](https://machinations.io/games) | 在修改奖励或合成规则前，模拟玩家获取和消耗资源的速度。 | 工具与平台 | 需求规划 / 测试验证 |
| [PuzzleScript](https://www.puzzlescript.net/) | 在浏览器编辑器里定义网格规则、画出一个房间，搭建回合制解谜原型。 | 工具与平台 | 需求规划 / 代码开发 / 测试验证 |
| [Git LFS](https://git-lfs.com/) | 在 Git 项目中与代码一起管理原始美术、模型和音频等大型游戏文件的版本。 | 工具与平台 | 代码开发 / 美术资产 / 发布 |
| [Perforce P4 (Helix Core)](https://www.perforce.com/products/p4) | 在共享仓库中管理游戏代码和大型二进制素材，对无法合并的文件启用独占检出。 | 工具与平台 | 代码开发 / 美术资产 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Rosebud AI](https://rosebud.ai/ai-game-creator)**

先做一个关卡和一条计分规则。替换美术素材前保存可运行的版本，换图后检查精灵与碰撞框是否仍然对齐。准备发行时，核对套餐中的代码下载与商用权限。

标签: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. 资料审阅日期: 2026-12-12. 延伸阅读: [游戏创作功能](https://rosebud.ai/vibe-coding-tool) · [套餐与导出权限](https://rosebud.ai/pricing) · [发布游戏](https://rosebud.ai/docs/guides/publish-a-game)

**[Unity Spark](https://unity.com/spark)**

先搭一段一分钟能跑完的路线。在场景编辑器中移动平台，测试跳跃距离，再用手机试玩发布版。Spark 需要在桌面浏览器中创作，成品发布渠道也有限制。

标签: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. 资料审阅日期: 2026-12-12. 延伸阅读: [Spark 官方文档](https://docs.unity.com/en-us/unity-spark) · [编辑与发布限制](https://docs.unity.com/en-us/unity-spark/intro/limitations) · [试玩场景](https://docs.unity.com/en-us/unity-spark/create/test-debug/playtest)

**[Roblox Build](https://create.roblox.com/docs/ai/build)**

第一次描述时写清玩家动作、障碍和目标。在手机上测试触控操作，再把私密试玩链接发给最多十位好友。安排集体测试前，先确认账号与地区要求。

标签: `AI game platform` · `Text to game` · `Playtesting` · `No-code`. 资料审阅日期: 2026-12-12. 延伸阅读: [Roblox Build 介绍](https://about.roblox.com/what-is-roblox-build-ai-prompted-game-development) · [Roblox 的 AI 工作流](https://create.roblox.com/docs/ai/accelerated-workflows)

**[Google AI Studio Build](https://ai.google.dev/gemini-api/docs/aistudio-build-mode)**

按 Google 实验教程接入登录与行动记录。在两个独立会话中打开同一对局，确认每步只入账一次，刷新后仍能恢复。检查生成的 Firestore 规则，测试结束后清理闲置的云资源。

标签: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. 资料审阅日期: 2026-12-12. 延伸阅读: [回合制网页游戏实验教程](https://codelabs.developers.google.com/codelabs/cloud-run/launch-your-web-based-video-game-with-ai?hl=en)

**[GDevelop AI Agent](https://gdevelop.io/blog/make-games-with-ai-agent-gdevelop-automated-prompt)**

先复制场景，再让智能体加入存档点。检查它创建的事件，分别在触发存档点前后重开关卡。保留验证过的事件，在可视化编辑器中微调重生逻辑。

标签: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. 资料审阅日期: 2026-12-12. 延伸阅读: [GDevelop 套餐与在线服务](https://gdevelop.io/pricing) · [GDevelop 编辑器](https://editor.gdevelop.io/)

**[Replit AI Game Builder](https://replit.com/usecases/ai-game-builder)**

先描述一种移动机制并指定屏幕尺寸。在预览中只改一个参数，例如跳跃高度，再对比键盘与触屏操作。让智能体扩展关卡前，先用 Git 保存能正常运行的版本。

标签: `AI game platform` · `Text to game` · `Playtesting` · `Prototyping`. 资料审阅日期: 2026-12-12. 延伸阅读: [在 Replit 中使用 Git](https://docs.replit.com/features/workspace-tools/git-interface) · [Replit 套餐](https://replit.com/pricing)

**[Google Playground](https://playground.google/)**

Google 的实验性 AI 游戏平台会根据提示词生成可编辑的设计文档。先在设计模式中核对镜头、操作和胜负条件，再调整精灵与音效。生成游戏后，可以把未公开列出的链接发给试玩者，也可以提交审核，申请公开展示。后续修改保存在草稿中，重新发布后才会对玩家生效。

标签: `AI game platform` · `Text to game` · `No-code` · `Playtesting`. 资料审阅日期: 2026-12-12. 延伸阅读: [浏览 Playground 游戏](https://playground.google/explore) · [设计模式与创作技巧](https://playground.google/blog) · [访问条件、创作额度与分享方式](https://playground.google/helpcenter)

**[Astrocade](https://www.astrocade.com/)**

可以在 Astrocade Studio 新建游戏，或选择原作者已开放 Remix 的作品，加入新机制或关卡。先试玩一局，每次调整一条规则。发布后，对照工作室里的游玩数据和玩家评论判断改动效果。也可以通过官方托管的 MCP 服务让编程助手打开同一个项目，把修改保存到自己的账号。

标签: `AI game platform` · `Text to game` · `Game remix` · `Creator analytics`. 资料审阅日期: 2026-12-12. 延伸阅读: [打开 Astrocade Studio](https://www.astrocade.com/create) · [创作工具与数据分析](https://www.astrocade.com/creators) · [接入编程智能体](https://www.astrocade.com/create/mcp) · [Remix 改编规则](https://www.astrocade.com/plagiarism-policy)

**[Agent Game Forge](https://github.com/0x0funky/agent-game-forge)**

结合代理、资产流程和 JSON 场景数据，将自然语言请求转成 JS + Canvas 游戏，用户可在编辑器中调整布局与碰撞。README 将网页输出列为当前默认路线，完整 Godot 和 Unity 支持仍在路线图中，项目自述处于发布前阶段。

标签: `2D IDE` · `Canvas` · `Scene editing` · `Prototyping`. 资料审阅日期: 2026-10-18.

**[Godot Stagehand](https://github.com/mrf/godot-stagehand)**

MIT 源码 v0.5.3 包含 Go 运行器与 Godot 插件，可用于玩家输入、节点查询、断言与帧对比。固定版本的引擎冒烟测试要求真实 Godot 二进制，检查非空 JUnit 和 RPC 证据，并要求故意错误的断言返回失败退出码。测试覆盖固定工程而非任意游戏语义，本目录未独立执行测试或二进制。

标签: `Godot` · `Playtesting` · `MCP` · `Scenario tests` · `JUnit`. 资料审阅日期: 2026-12-29. 延伸阅读: [Reviewed release commit](https://github.com/mrf/godot-stagehand/commit/97387c01cbaf3843c1712a7ed47c7d823755e910) · [MIT license](https://github.com/mrf/godot-stagehand/blob/v0.5.3/LICENSE) · [Positive and negative runner tests](https://github.com/mrf/godot-stagehand/blob/v0.5.3/scenario_smoke_godot_test.go)

**[godot-playtest](https://github.com/64ix/godot-playtest)**

MIT 插件与 MCP 服务器经回环 JSON-lines 桥接记录场景，转换为不再依赖模型或桥接的 GDScript 测试。源码处理路径缺失、无效与超预算用例，但空测试套件可能成功，窗口模式用例在无界面运行时跳过。作者 CI 报告固定工程测试成功、独立包发布失败；本目录未独立复放或安装软件包。

标签: `Godot` · `MCP` · `Frozen regression` · `Deterministic replay`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned author source](https://github.com/64ix/godot-playtest/tree/596bd18c4086f8c929548984d6c085012c2ec93d) · [MIT license](https://github.com/64ix/godot-playtest/blob/596bd18c4086f8c929548984d6c085012c2ec93d/LICENSE) · [Pinned frozen regression runner](https://github.com/64ix/godot-playtest/blob/596bd18c4086f8c929548984d6c085012c2ec93d/addons/playtest/runner.gd)

**[Godot Game QA](https://github.com/zhang1226578959-prog/godot-game-qa)**

MIT v0.1.0 作者测试包括薄墙形状扫描、可达单元、缺失证据检测及输入释放或超时断言。四邻域矩形静态模型不覆盖 Area、跳跃或实际角色控制器；引擎注入输入并非操作系统级输入。作者 CI 报告 Linux 引擎固定工程通过，不代表完整的游戏行为判定。本目录未运行测试或原生程序。

标签: `Godot` · `Reachability` · `Collision checks` · `QA` · `Runtime evidence`. 资料审阅日期: 2026-12-29. 延伸阅读: [Reviewed source revision](https://github.com/zhang1226578959-prog/godot-game-qa/tree/4a7d15b6940fd98442c9c67fe674c7aa68308b3b) · [MIT license](https://github.com/zhang1226578959-prog/godot-game-qa/blob/4a7d15b6940fd98442c9c67fe674c7aa68308b3b/LICENSE) · [Author CI run](https://github.com/zhang1226578959-prog/godot-game-qa/actions/runs/51400286388)

**[Glitchless](https://github.com/glitchless-gg/glitchless)**

MIT 源码包含 SDK 与 MCP 集成，公开仪表板样例为模拟数据。匿名模式仍发送设备类型、会话 ID、事件、错误及自定义属性；安装或完整模式可增加稳定 ID、渲染器及位置。可选错误报告可能包含私人资料，托管与转发服务另有条款及同意要求。未发送遥测、登录或运行。

标签: `MCP` · `Telemetry` · `Playtesting`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source revision](https://github.com/glitchless-gg/glitchless/tree/9d91b9d2e6815f66ddbddb82d7a1302755a66ef1) · [MIT code license](https://github.com/glitchless-gg/glitchless/blob/9d91b9d2e6815f66ddbddb82d7a1302755a66ef1/LICENSE) · [Privacy source](https://github.com/glitchless-gg/glitchless/blob/9d91b9d2e6815f66ddbddb82d7a1302755a66ef1/packages/sdk/PRIVACY.md)

**[Dialogue QA Evaluator](https://github.com/CD-Portfolio/dialogue-qa-evaluator)**

MIT v0.4.0 alpha 源码检查标识、重复占位符、译文、词汇表和图可达性或死端。仅死端规则不能证明无循环，报告的标签 F1 不是强制通过阈值。作者 Python 3.10–3.12 CI 通过；可选本地 Ollama 语义审查未独立验证。未运行软件、模型或对话数据。

标签: `Localization` · `Dialogue` · `QA`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned source](https://github.com/CD-Portfolio/dialogue-qa-evaluator/tree/42fd69e1b6ee83d98606796e2a1738d48bdd55e3) · [MIT code license](https://github.com/CD-Portfolio/dialogue-qa-evaluator/blob/42fd69e1b6ee83d98606796e2a1738d48bdd55e3/LICENSE) · [Author CI](https://github.com/CD-Portfolio/dialogue-qa-evaluator/actions/runs/52259968193)

**[Playcal](https://github.com/RizgarOzan/playcal)**

作者 v0.1.0 预发布 CI 通过 Windows、Linux 和 macOS 的六项 Python 测试及合成基准／仿真任务；Unity 编辑器实测由作者另行报告，Unreal 尚未实现。检查点覆盖已保存文件，回放可发现标记缺失和提前结束，但不涵盖独立 System.Random 实例。人类通关率校准使用合成示例而非真人测试组；应与关卡顺序基线比较并预注册阈值。未运行软件、游戏、遥测或模型。

标签: `Replay` · `Calibration` · `Playtesting`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned author source](https://github.com/RizgarOzan/playcal/tree/79378c9f24d6255bc6ed432d05ca82feef1ddb66) · [Apache-2.0 original code license](https://github.com/RizgarOzan/playcal/blob/79378c9f24d6255bc6ed432d05ca82feef1ddb66/LICENSE) · [Pinned documentation](https://github.com/RizgarOzan/playcal/blob/79378c9f24d6255bc6ed432d05ca82feef1ddb66/README.md) · [Author CI](https://github.com/RizgarOzan/playcal/actions/runs/51176994276)

**[Beckett Lite for Godot](https://github.com/beckettlab/beckett-godot-mcp)**

固定 v1.18.0 Lite MIT 源码提供 57 个免费工具；付费 Full 增加 34 个工具，包括试玩输入、断言、可达性和模糊测试，不能将这些付费功能算入免费开源范围。作者对应发布 CI 通过；之后主分支 CI 失败，不能转作该版本证据。GDScript 防护不覆盖 C#、线程和扩展；未找到解也不等于证明不可达。未购买、安装或运行。

标签: `Godot` · `MCP` · `Editor inspection`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned author source](https://github.com/beckettlab/beckett-godot-mcp/tree/4154ec89477ea719c4a04934e0d019838b2b2d98) · [MIT original code license](https://github.com/beckettlab/beckett-godot-mcp/blob/4154ec89477ea719c4a04934e0d019838b2b2d98/LICENSE) · [Author release](https://github.com/beckettlab/beckett-godot-mcp/releases/tag/v1.18.0) · [Exact release author CI](https://github.com/beckettlab/beckett-godot-mcp/actions/runs/51923077935)

**[Godotwright](https://github.com/laaielichter/Godotwright)**

作者 v0.18.1 精确 CI 的八项任务通过，并包含 Godot 4.3/4.4.1 运行集成和 4.7.2/4.8 引擎测试；Node 24 执行了打包 API 检查，Node 22 跳过。更早作者第七次基准共有 168 个小型二维测试，有无工具均全部通过行为测试；完整类型标注 84/84 对基线 71/84，不证明正确率提升。仅 Claude、小型任务、不同工具配置及缓存会影响成本对比。依赖和第三方资产许可独立。未运行软件、模型或原生引擎。

标签: `Godot` · `GDScript` · `MCP`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned author source](https://github.com/laaielichter/Godotwright/tree/3330b6831acbc40a3f644bc93317d3cc174641da) · [MIT original code license](https://github.com/laaielichter/Godotwright/blob/3330b6831acbc40a3f644bc93317d3cc174641da/LICENSE) · [Exact author CI](https://github.com/laaielichter/Godotwright/actions/runs/52086795568) · [Earlier author benchmark documentation](https://github.com/laaielichter/Godotwright/blob/3330b6831acbc40a3f644bc93317d3cc174641da/bench/RESULTS.md)

**[Godot Offstage](https://github.com/AlexeyPlatkovsky/godot-offstage)**

作者 v0.2.1 针对 Godot 4.8，支持节点检查及条件允许时的渲染帧。精确作者 CI 通过 Windows 和 Linux 可移植 Python 测试，并非完整原生引擎冒烟。隐藏窗口不是沙箱：仅传 --save-dir 并不能隔离 user://，所有写入均需遵守约定，自动加载或后续写入仍可能绕过启动检查。macOS 属于实验支持。未触及工程、用户存档、配置及原生运行时。

标签: `Godot` · `MCP` · `Physics tick`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned author source](https://github.com/AlexeyPlatkovsky/godot-offstage/tree/4fdd40156b2269e7e58912218058c2ba88a199b2) · [MIT original code license](https://github.com/AlexeyPlatkovsky/godot-offstage/blob/4fdd40156b2269e7e58912218058c2ba88a199b2/LICENSE) · [Author CI](https://github.com/AlexeyPlatkovsky/godot-offstage/actions/runs/51409108621) · [Pinned setup limitations](https://github.com/AlexeyPlatkovsky/godot-offstage/blob/4fdd40156b2269e7e58912218058c2ba88a199b2/docs/setup.md)

**[Playtester](https://github.com/Preponderous-Software/playtester)**

固定开发版 0.4.1.dev0 使用 Xvfb、脚本输入和截图，可选针对特定游戏的状态及事件探针。精确作者 CI 通过配置测试、脚本演示冒烟及截图／自动化循环。实验性截图决策引擎明确为模拟实现，未集成 AI 模型；外部智能体编排与脚本测试并不能证明自主试玩或真人验证。第三方游戏及系统依赖独立许可。未下载或运行演示、图片、游戏或软件。

标签: `Parallel playtesting` · `Screenshot probes` · `QA`. 资料审阅日期: 2026-12-29. 延伸阅读: [Pinned author source](https://github.com/Preponderous-Software/playtester/tree/408a4342211207346341c8ac64b82362abd8287c) · [MIT original code license](https://github.com/Preponderous-Software/playtester/blob/408a4342211207346341c8ac64b82362abd8287c/LICENSE) · [Author CI](https://github.com/Preponderous-Software/playtester/actions/runs/50260531898)

**[Gua](https://github.com/gua-project/gua)**

作者 v1.5.5 集成 Godot 4.7 与 Unity 6000.5+ 桌面 Mono，提供语义定位、独立 .NET 测试、虚拟时间及显式启用的自动化配置。精确发布 CI 通过软件包及原生引擎冒烟任务，但同提交的远程变体工作流失败，其中 macOS AI Player 任务取消。普通发行构建不同于 QA 或主动启用的 AI Player 构建。本地测试无需云账户；可选云端报告共享和第三方引擎另有条款。未使用游戏、服务、凭据或运行时。

标签: `Semantic UI` · `Replay` · `Cross-engine QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/gua-project/gua/tree/f2800d9167b0784383bda32759ee6103a55cbec0) · [MIT original code license](https://github.com/gua-project/gua/blob/f2800d9167b0784383bda32759ee6103a55cbec0/LICENSE) · [Exact release](https://github.com/gua-project/gua/releases/tag/gua-v1.5.5) · [Author release CI](https://github.com/gua-project/gua/actions/runs/52274516380) · [Same-commit remote variant CI failure](https://github.com/gua-project/gua/actions/runs/51528065259)

**[Godot Editor MCP · hybridindie](https://github.com/hybridindie/godot-mcp)**

作者稳定版 2026.12.28.1 声明支持 Godot 4.4–4.8，含 29 类 208 个工具，核心之外默认启用检查，支持可撤销操作、预演及确认控制。精确作者 CI 五项通过，包括 Godot 4.4 最低版本解析／冒烟、pytest、Ruff、mypy 和兼容检查。作者的 Godot 4.8 验证声明与该最低版本 CI 分开；权限控制不是操作系统沙箱。未安装或运行原生工程及软件包。

标签: `Godot` · `Editor` · `MCP`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/hybridindie/godot-mcp/tree/ec299074dd466f383cd500052acc5627c857f1bb) · [MIT original code license](https://github.com/hybridindie/godot-mcp/blob/ec299074dd466f383cd500052acc5627c857f1bb/LICENSE) · [Stable release](https://github.com/hybridindie/godot-mcp/releases/tag/2026.12.28.1) · [Exact author CI](https://github.com/hybridindie/godot-mcp/actions/runs/52352244531)

**[Godot MCP · satelliteoflove](https://github.com/satelliteoflove/godot-mcp)**

作者 v4.4.0 描述游戏时钟步进、结构化状态、输入模拟及读写工具分离。运行时场景注入属于设置测试状态的钩子，不是正常玩法证据。可选只读选项不代表操作系统隔离。精确作者 CI 通过构建、覆盖率和协议测试，发布工作流亦通过；并非独立原生引擎测试或完整玩法质量证明。未运行程序、工程、媒体或运行时。

标签: `Godot` · `Live state` · `Bounded replay`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/satelliteoflove/godot-mcp/tree/590017fb75e4bdc70e9508252bb90610c97ea9af) · [MIT original code license](https://github.com/satelliteoflove/godot-mcp/blob/590017fb75e4bdc70e9508252bb90610c97ea9af/LICENSE) · [Author release](https://github.com/satelliteoflove/godot-mcp/releases/tag/godot-mcp-v4.4.0) · [Author CI](https://github.com/satelliteoflove/godot-mcp/actions/runs/52039612544) · [Author release workflow](https://github.com/satelliteoflove/godot-mcp/actions/runs/52039612578)

**[GameForge Harness](https://github.com/AlbusChen/GameForge-Harness)**

作者 alpha 框架为 Godot 和 Unity 提供独立构建、启动、回放及交付关卡，Unreal 尚在计划中。作者 GameCraft-Bench Full140 的 63.15% 为订阅模型裁判近似值，不是正式榜单。GameDevBench Full332 报告 213/332 对 184/332，但 token 和求解时间分别增加 52.8% 与 33.3%，不证明效率更高。构建或启动关卡不等于完整试玩；引擎输入、系统输入与项目自带冒烟测试应区分。不附带强隔离环境。精确作者 Python 契约及打包 CI 通过，非独立引擎复现。未运行软件、基准任务、媒体及模型服务。

标签: `Independent evaluation` · `Artifact verification` · `Game agents`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/AlbusChen/GameForge-Harness/tree/7c2e63f374621d935349edca47f7c880c8b3d6a6) · [Apache-2.0 original code license](https://github.com/AlbusChen/GameForge-Harness/blob/7c2e63f374621d935349edca47f7c880c8b3d6a6/LICENSE) · [Author evaluation index](https://github.com/AlbusChen/GameForge-Harness/blob/7c2e63f374621d935349edca47f7c880c8b3d6a6/docs/harness-evaluation-index.md) · [Exact author CI](https://github.com/AlbusChen/GameForge-Harness/actions/runs/37889350697)

**[Unity Playtest Agent · masontmorris](https://github.com/masontmorris/unity-playtest-agent)**

作者黑客松工具读取特权状态并使用普通输入事件，随后反复重置回放缺陷而不调用模型。作者仅发现五个留出植入缺陷中的一个，并报告干净版本仍有误报。原始 Unity 验证限 Windows 编辑器，需要工程源码，且存在不限帧率引发的时间问题；未证明发布构建或通用自主质检。精确作者 CI 五项通过，涉及 Python 契约、不含 Unity 的 IL 扫描、无浏览器/GPU 的 Three.js 桥及密钥扫描。根软件 AGPL-3.0-only，Unity 桥 Apache-2.0，Three.js 桥 MIT 或 Apache-2.0。外部游戏资产、模型和服务另有条款。未运行软件、模型或游戏。

标签: `Playtesting` · `Finding replay` · `State probes`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/masontmorris/unity-playtest-agent/tree/5e7f2e5e03c9a099545568501de6c16065e1eb4b) · [AGPL-3.0-only original code license](https://github.com/masontmorris/unity-playtest-agent/blob/5e7f2e5e03c9a099545568501de6c16065e1eb4b/LICENSE) · [Pinned component license explanation](https://github.com/masontmorris/unity-playtest-agent/blob/5e7f2e5e03c9a099545568501de6c16065e1eb4b/README.md#license) · [Exact author CI](https://github.com/masontmorris/unity-playtest-agent/actions/runs/43110212700)

**[Witness](https://github.com/Josh17400/witness)**

作者 v0.7.23 提供协作式游戏内适配器，用于固定步长输入、状态及渲染快照、时序断言与回放诊断。重置和临时状态必须正确实现；特权状态及显式调用钩子并非正常玩家输入，也不是操作系统沙箱或发行构建证明。精确作者提交的 11 项 CI 工作流均成功，包括跨平台核心、Chromium 和 Godot 无头测试；Unity 仅验证共享 C# 核心编译，作者明确未在 Unity 内运行。作者智能体示例仅为个案；模拟浏览器配置不等于真实移动硬件。原始软件采用 MIT，外部游戏、媒体、模型及依赖权限独立。未运行代码、模型、游戏、媒体或运行时。

标签: `Gameplay verification` · `Deterministic replay` · `Runtime instrumentation` · `State assertions`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/Josh17400/witness/tree/ba89338f54bdc576008ab290073b6a4c9f3c1d1d) · [MIT original code license](https://github.com/Josh17400/witness/blob/ba89338f54bdc576008ab290073b6a4c9f3c1d1d/LICENSE) · [Protocol contract](https://github.com/Josh17400/witness/blob/ba89338f54bdc576008ab290073b6a4c9f3c1d1d/docs/PROTOCOL.md) · [Author playtest documentation](https://github.com/Josh17400/witness/blob/ba89338f54bdc576008ab290073b6a4c9f3c1d1d/docs/PLAYTEST.md) · [Author package manifest](https://github.com/Josh17400/witness/blob/ba89338f54bdc576008ab290073b6a4c9f3c1d1d/package.json) · [Exact author core CI](https://github.com/Josh17400/witness/actions/runs/46141948129) · [Exact author JavaScript CI](https://github.com/Josh17400/witness/actions/runs/46141948102) · [Exact author Godot CI](https://github.com/Josh17400/witness/actions/runs/46141948138) · [Exact author C# CI](https://github.com/Josh17400/witness/actions/runs/46141948053)

**[Blueprint Bin](https://github.com/portons/blueprintbin)**

作者将游戏引擎技术按目标、实现方式与协同技术包组织，提供固定上游引用、机制说明、验证计划及 MCP/CLI 查询。文档明确指南由模型编写并审核，未经人工逐篇审阅；引用检查不能证明指南完整性或实际游戏实现正确。精确作者 CI 通过 npm 测试（离线模拟 GitHub 及脚本模型）、构建与部署，不是下游游戏玩法或实现测试。原始代码为 MIT；content/ 中 Blueprint Bin 自有文字和插图为 CC BY 4.0，各上游项目保持自身许可。未执行指南、复制上游代码或媒体、使用远程 MCP。

标签: `Game engineering` · `Source provenance` · `Implementation comparison` · `MCP`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/portons/blueprintbin/tree/09356f3486cb1f120d1d42f5efbc9b27bd3542a7) · [Pinned author documentation](https://github.com/portons/blueprintbin/blob/09356f3486cb1f120d1d42f5efbc9b27bd3542a7/README.md) · [Original software license](https://github.com/portons/blueprintbin/blob/09356f3486cb1f120d1d42f5efbc9b27bd3542a7/LICENSE) · [Blueprint Bin own content CC BY 4.0](https://github.com/portons/blueprintbin/blob/09356f3486cb1f120d1d42f5efbc9b27bd3542a7/CONTENT-LICENSE.md) · [Exact author CI](https://github.com/portons/blueprintbin/actions/runs/52756824843)

**[Ledge](https://github.com/mikamika06/ledge)**

MIT Rust 项目不包含 Godot 引擎代码。作者 DESIGN.md 区分自身整数定步长求解器物理与导入的 Godot CharacterBody2D 行为，报告对 Godot 4.8 模板跳跃高度的测量及四金币 Sky Climb 小型测试关卡输入回放。加速度、斜坡、贴地等与逐块碰撞旋转未完整建模，搜索达到上限返回 unknown，不能证明任意游戏无法通关。精确 CI 通过 Windows/Linux 黄金输出、渲染、CLI/MCP、导入及冒烟检查，并有 macOS 测试、WASM 构建；未独立运行求解器、游戏或引擎，也未获取媒体。不是通用基准或人类玩法等价证明。

标签: `2D platformer` · `Reachability` · `Replay` · `MCP`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/mikamika06/ledge/tree/581865ad69faa8e51786c5ffcad7334cc2b1901a) · [Original MIT software license](https://github.com/mikamika06/ledge/blob/581865ad69faa8e51786c5ffcad7334cc2b1901a/LICENSE) · [Ledge verification design and engine fixture](https://github.com/mikamika06/ledge/blob/581865ad69faa8e51786c5ffcad7334cc2b1901a/DESIGN.md) · [Exact author CI](https://github.com/mikamika06/ledge/actions/runs/52498750901)

**[Clockwork](https://github.com/tope-olajide/clockwork)**

作者文档区分引擎模拟预检与浏览器试玩证据。Kane CLI 使用不可变快照、获批阶段、版本、种子和计划指纹；游戏阶段判定要求匹配观察与预算内实际送达的输入帧。第零帧之前注册场景属于测试预设，不是普通开局。作者报告一次引擎端到端回放通过及获批阶段通过，但本地原始证据未入库，未测缓存测试回放的提速。原始代码 MIT；可选 Kane CLI 与账号/API 另有要求。未找到正式发行，未独立验证 CI、安装或执行。

标签: `Playtesting` · `Replay evidence` · `Game editor`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/tope-olajide/clockwork/tree/5781dd6bed15dcb922d59007c882de5ad879a11a) · [Pinned author LICENSE](https://github.com/tope-olajide/clockwork/blob/5781dd6bed15dcb922d59007c882de5ad879a11a/LICENSE) · [Pinned author docs/ai-play.md](https://github.com/tope-olajide/clockwork/blob/5781dd6bed15dcb922d59007c882de5ad879a11a/docs/ai-play.md) · [Pinned author docs/game-test-profiles.md](https://github.com/tope-olajide/clockwork/blob/5781dd6bed15dcb922d59007c882de5ad879a11a/docs/game-test-profiles.md) · [Pinned author docs/kane-proof.md](https://github.com/tope-olajide/clockwork/blob/5781dd6bed15dcb922d59007c882de5ad879a11a/docs/kane-proof.md)

**[OhMyGame](https://github.com/PythonOtakus/OhMyGame)**

固定版本作者运行时文档区分编辑器 MCP 与指定预览中的游戏交互。可选、仅测试使用的可序列化状态、重置、种子和单步能力不得替代普通玩法。空白帧检测只是启发式判断，不代表语义成功。作者说明智能体工作目录限制不是操作系统沙箱，已启用工具可能不经应用批准提示而运行。原始软件 Apache-2.0；外部模型服务、遥测与第三方资产条款独立。固定 beta 合并提交不证明可下载发行或实测通过。未运行编辑器、账号、模型或测试。

标签: `Game editor` · `Agent runtime` · `Playtest protocol`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/PythonOtakus/OhMyGame/tree/c30bfabda86c27084128deca5bc4bd0d4e9983eb) · [Pinned author LICENSE](https://github.com/PythonOtakus/OhMyGame/blob/c30bfabda86c27084128deca5bc4bd0d4e9983eb/LICENSE) · [Pinned author docs/runtime.md](https://github.com/PythonOtakus/OhMyGame/blob/c30bfabda86c27084128deca5bc4bd0d4e9983eb/docs/runtime.md)

**[AI Test Harness · LlamaBrain](https://github.com/LlamaBrain/ai-test-harness)**

作者 README 描述相关联的 MCP 命令与结果、谓词等待、游戏宿主适配契约及开发流程追踪。开发控制台是必要同级依赖，独立构建能力尚未确认。可选远程控制台默认禁用，不属于本次仅源码文档审阅的操作范围。原始软件 MIT（Michael Tiller，2026）；v0.3.0 为作者描述的版本，不是已验证的发行包。未独立验证 CI 或运行时，未建立网络连接、启用控制台或运行游戏。

标签: `Unity` · `QA` · `State observation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/LlamaBrain/ai-test-harness/tree/cce27986869ebb88611aa8d50415b52f0a160f7e) · [Pinned author LICENSE.md](https://github.com/LlamaBrain/ai-test-harness/blob/cce27986869ebb88611aa8d50415b52f0a160f7e/LICENSE.md) · [Pinned author README.md](https://github.com/LlamaBrain/ai-test-harness/blob/cce27986869ebb88611aa8d50415b52f0a160f7e/README.md)

**[Godot AI Game Workflow](https://github.com/monstermic/godot-ai-game-workflow)**

作者 v1.4 支持离线俯视二维 GDScript 游戏、确定性工作调度，以及结构化需求、资产、证据和审批标识。人工把关与明确可选的 AI 暂存模式将创作决策和实现分离。作者描述对准确 PR 头提交、范围和独立审阅的检查及发行制品验证；这些是流程契约，不证明游戏有趣，也不构成对外部操作的授权。精确作者 push CI 工作流摘要成功，未取得任务级覆盖或独立复现。原工作流 Apache-2.0；NOTICE 指明生成骨架 CC0-1.0，生成游戏与第三方条款独立。未运行或获取代码、游戏、仓库操作、服务或媒体。

标签: `Godot` · `Production workflow` · `Evidence` · `Release integrity`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/monstermic/godot-ai-game-workflow/tree/4d5908b8ec31d3cc0b3da85433dbe95b08cf02f3) · [Pinned original software license](https://github.com/monstermic/godot-ai-game-workflow/blob/4d5908b8ec31d3cc0b3da85433dbe95b08cf02f3/LICENSE) · [Pinned author documentation](https://github.com/monstermic/godot-ai-game-workflow/blob/4d5908b8ec31d3cc0b3da85433dbe95b08cf02f3/README.md) · [Original attribution and skeleton license](https://github.com/monstermic/godot-ai-game-workflow/blob/4d5908b8ec31d3cc0b3da85433dbe95b08cf02f3/NOTICE) · [Exact author CI workflow summary](https://github.com/monstermic/godot-ai-game-workflow/actions/runs/29438939463)

**[GameDirector · Sttrevens](https://github.com/Sttrevens/GameDirector)**

作者 v0.1.0 使用游戏提供的角色、动画片段和场景位置及结构化 JSON 时间线。引擎契约 1.2 文档以冻结的黄金版本和已声明适配能力为依据，不支持的动作应拒绝而非静默替换。描述 Unity、Godot 与 Three.js 适配器，Unreal 仍为计划。作者发行元数据确认 Apple silicon、Intel Mac、Windows 与 Linux 制品，但作者主要在 Apple silicon 测试，其余平台测试较少。精确作者 Verify director product 工作流摘要成功，不代表独立运行或跨引擎逐像素一致。原始软件 MIT，第三方条款独立；未运行可执行文件、媒体、音频、引擎或渲染。

标签: `Cutscenes` · `Engine contract` · `Timeline` · `Deterministic direction`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/Sttrevens/GameDirector/tree/5b1b3ddaa5f7edc857454c54ae5170e40a19ed89) · [Pinned original software license](https://github.com/Sttrevens/GameDirector/blob/5b1b3ddaa5f7edc857454c54ae5170e40a19ed89/LICENSE) · [Pinned author documentation](https://github.com/Sttrevens/GameDirector/blob/5b1b3ddaa5f7edc857454c54ae5170e40a19ed89/README.md) · [Versioned engine contract](https://github.com/Sttrevens/GameDirector/blob/5b1b3ddaa5f7edc857454c54ae5170e40a19ed89/docs/contract/README.md) · [Exact author Verify director product workflow summary](https://github.com/Sttrevens/GameDirector/actions/runs/38544224866) · [Official release metadata only](https://github.com/Sttrevens/GameDirector/releases/tag/v0.1.0)

**[Testy · Godot Interactive Testing](https://github.com/hpi-swa-lab/godot-interactive-testing)**

固定插件清单声明 v1.0；作者记录在 Godot 4.5 中针对两个具名项目的检查。作者明确说明键盘可能干扰、已消费事件可能漏录、匿名函数及异步计时器恢复不可靠、初始场景结构变化不受支持。未找到匹配 push CI 工作流。它是游戏测试创作工具，不代表通用确定性玩法保证或独立回放验证。原始软件 MIT，示例项目及依赖另有权利。未获取或执行录像、状态快照。

标签: `Godot` · `Gameplay replay` · `State snapshots` · `Integration testing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/hpi-swa-lab/godot-interactive-testing/tree/2625b2b81a736d5e1ed82082873c9bbcdcbd29f5) · [Pinned original software license](https://github.com/hpi-swa-lab/godot-interactive-testing/blob/2625b2b81a736d5e1ed82082873c9bbcdcbd29f5/LICENSE) · [Pinned author documentation](https://github.com/hpi-swa-lab/godot-interactive-testing/blob/2625b2b81a736d5e1ed82082873c9bbcdcbd29f5/README.md) · [Pinned plugin version and author](https://github.com/hpi-swa-lab/godot-interactive-testing/blob/2625b2b81a736d5e1ed82082873c9bbcdcbd29f5/testy/plugin.cfg)

**[GValidator · Unity](https://github.com/Guillemsc/UnityValidator)**

固定工程编辑器版本 6000.3.23f1，修订 09d2ecc7fb28；作者未验证其他 Unity 版本。作者描述序列化工程验证设置、自定义检查和 JUnit 风格报告，不进入 Play Mode。精确作者 Unity EditMode 工作流摘要 39055559265 和 39055535791 成功；它们检查编辑器行为，不代表运行时玩法、场景渲染或所有工程配置。原始软件 MIT；Unity 和第三方内容独立。未运行编辑器、批处理检查、软件包或游戏。

标签: `Unity` · `Scene validation` · `Editor tests` · `Asset QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/Guillemsc/UnityValidator/tree/127308de3632793d5355eb9044c98f566f916e27) · [Pinned original software license](https://github.com/Guillemsc/UnityValidator/blob/127308de3632793d5355eb9044c98f566f916e27/LICENSE) · [Pinned author documentation](https://github.com/Guillemsc/UnityValidator/blob/127308de3632793d5355eb9044c98f566f916e27/README.md) · [Pinned Unity version](https://github.com/Guillemsc/UnityValidator/blob/127308de3632793d5355eb9044c98f566f916e27/UnityProject/ProjectSettings/ProjectVersion.txt) · [Exact author Unity EditMode tests workflow summary](https://github.com/Guillemsc/UnityValidator/actions/runs/39055559265) · [Exact author Unity EditMode tests workflow summary](https://github.com/Guillemsc/UnityValidator/actions/runs/39055535791)

**[Asset Auditor · Unreal Engine](https://github.com/DivyanshuKumarSharma/AssetAuditor)**

固定仅编辑器插件清单版本 1.0；作者描述 Unreal Engine 5.6、Data Validation、规则扫描、可选修复和 CI commandlet。文档列出四类自动测试，涉及命名、CSV、故意缺陷测试夹具和纹理修复；17 个预期夹具问题不是独立运行或普通游戏证据。未找到匹配 push CI 工作流。MIT 仅涵盖原始软件代码、脚本及文档，明确排除 Unreal Engine EULA 及复制的引擎 Crate.uasset 网格。未运行或获取可执行文件、编辑器、夹具素材或 commandlet。

标签: `Unreal Engine` · `Asset QA` · `Content validation` · `Editor automation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/DivyanshuKumarSharma/AssetAuditor/tree/0c01af7237f51b607eb0c656ba7bcb88e1ad0638) · [Pinned original software license](https://github.com/DivyanshuKumarSharma/AssetAuditor/blob/0c01af7237f51b607eb0c656ba7bcb88e1ad0638/LICENSE) · [Pinned author documentation](https://github.com/DivyanshuKumarSharma/AssetAuditor/blob/0c01af7237f51b607eb0c656ba7bcb88e1ad0638/README.md) · [Pinned editor add-on manifest](https://github.com/DivyanshuKumarSharma/AssetAuditor/blob/0c01af7237f51b607eb0c656ba7bcb88e1ad0638/Plugins/AssetAuditor/AssetAuditor.uplugin)

**[UniForge](https://github.com/neptaco/UniForge)**

固定 Go 模块声明 Go 1.25.0；作者描述连接编辑器时的场景与资产编辑、关闭编辑器时的批处理编译测试，以及缺失／孤立元数据和重复 GUID 检查。精确作者 CI 工作流摘要 45345715220 成功，但工作流名称不证明实际 Unity 编辑器或 Play Mode 测试执行。原始软件 MIT，Unity Editor、Hub、软件包及其他依赖独立。未访问作者描述的许可证管理功能，未进行安装、账号、编辑器、测试或文件修改。

标签: `Unity` · `CLI` · `Editor integration` · `Test orchestration`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned author source](https://github.com/neptaco/UniForge/tree/976f23e74800c43a267045002eaa37fc7212d07b) · [Pinned original software license](https://github.com/neptaco/UniForge/blob/976f23e74800c43a267045002eaa37fc7212d07b/LICENSE) · [Pinned author documentation](https://github.com/neptaco/UniForge/blob/976f23e74800c43a267045002eaa37fc7212d07b/README.md) · [Pinned Go module declaration](https://github.com/neptaco/UniForge/blob/976f23e74800c43a267045002eaa37fc7212d07b/go.mod) · [Exact author CI workflow summary](https://github.com/neptaco/UniForge/actions/runs/45345715220)

**[Lienzo UI](https://github.com/deritu-kutsut/lienzo-ui)**

固定 Rust 包版本 1.12.0，edition 2024，包含实质应用源码及导出文档。作者报告 Unity 6 6000.3／URP 和 Godot 4.7.2 检查；Unreal Engine 5.8 插件需独立编译，UEFN 为实验支持且未编译。精确提交 push 工作流查询无运行记录，不是独立实测。原始软件 MIT；用户素材和可选商业资产权利独立。未访问或执行可选社区、账号、更新、会修改项目的导出功能或素材。

标签: `Game UI` · `UI editor` · `Export` · `Unity` · `Godot`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/deritu-kutsut/lienzo-ui/tree/599e54228181985158d4746d5a752507ca8e48f1) · [Pinned software license](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/LICENSE) · [Pinned README.md](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/README.md) · [Pinned Cargo.toml](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/Cargo.toml) · [Pinned src/main.rs](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/src/main.rs) · [Pinned docs/GODOT.md](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/docs/GODOT.md) · [Pinned docs/MCP.md](https://github.com/deritu-kutsut/lienzo-ui/blob/599e54228181985158d4746d5a752507ca8e48f1/docs/MCP.md)

**[Estragon](https://github.com/papercraftgames/Estragon)**

固定开发包 @papercraftgames/estragon（不声称数字发布版本）。Native addon acceptance 49149889533 整体成功，但实际完成的是工具检查和 Godot 4.7 微型原生健全性测试，无编辑器或图形验证。Godot 4.0.4 的二进制／缓存／鉴权及健全性步骤跳过，两项完整认证作业亦跳过。作者历史 Linux 证据独立，不证明当前提交双版本、其他平台或独立导出。作者说明输入、无障碍和响应式行为边界，包括需重启的情况。软件 MIT，宿主依赖及内容权利独立。历史 resistdesign/Estragon 别名为同一项目。未独立执行项目、插件、图形、编辑器或导出。

标签: `Godot` · `UI layout` · `Reactive UI` · `Native addon`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/papercraftgames/Estragon/tree/b2fae626b809f50cb52abb8b6b8adf191bb086c7) · [Pinned software license](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/LICENSE) · [Pinned README.md](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/README.md) · [Pinned docs/TESTING.md](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/docs/TESTING.md) · [Pinned docs/WORK_STATUS.md](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/docs/WORK_STATUS.md) · [Pinned packages/estragon/package.json](https://github.com/papercraftgames/Estragon/blob/b2fae626b809f50cb52abb8b6b8adf191bb086c7/packages/estragon/package.json) · [Exact author Native addon acceptance workflow](https://github.com/papercraftgames/Estragon/actions/runs/49149889533) · [Exact author Website workflow](https://github.com/papercraftgames/Estragon/actions/runs/49149889478)

**[cc-gd-lsp](https://github.com/bognari/cc-gd-lsp)**

固定软件包含资源语言服务器入口与实质服务器实现。原始 MIT 具名 Stephan Mielke，并明确署名源自 MasuRii/opencode-godot-lsp 的 GDScript 桥接部分。独立文本资源服务器检查项目上下文及链接，但不保证静态属性类型或节点类检查、二进制资源、完整实例化正确性。作者区分可选引擎深检查，其可能执行项目工具脚本；未使用。作者环境为 macOS 上 Godot 4.6.3.stable.mono，不代表全面平台测试。精确提交 push 工作流查询无运行记录；未独立执行、启动进程、访问账号或网络服务，也未修改项目。

标签: `Godot` · `Language server` · `Static scene validation` · `Agent tooling`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/bognari/cc-gd-lsp/tree/4af4fe63cb6e13149d89a0f0ec6949a176574cd1) · [Pinned software license](https://github.com/bognari/cc-gd-lsp/blob/4af4fe63cb6e13149d89a0f0ec6949a176574cd1/LICENSE) · [Pinned author documentation](https://github.com/bognari/cc-gd-lsp/blob/4af4fe63cb6e13149d89a0f0ec6949a176574cd1/README.md) · [Pinned bin/godot-resource-lsp.js](https://github.com/bognari/cc-gd-lsp/blob/4af4fe63cb6e13149d89a0f0ec6949a176574cd1/bin/godot-resource-lsp.js) · [Pinned src/resource-lsp/server.js](https://github.com/bognari/cc-gd-lsp/blob/4af4fe63cb6e13149d89a0f0ec6949a176574cd1/src/resource-lsp/server.js)

**[ForgeAgent](https://github.com/dannroda/forge-agent)**

固定插件 0.8.13（author 字段 DTO），已审阅实际插件源码及进度文档。作者报告 Godot 4.7.2、4.8 stable 和 .NET 4.7.2；历史进度还记录 beta 版本及更窄检查，新功能仍在审查。原生扩展测试仅 Linux，Windows／macOS 手动验证及部分 Antigravity 细节仍待完成，其他 ACP 智能体未验证。精确提交 push 工作流查询无运行记录。AnvilMcp 是独立仓库／依赖，权利分别适用。原始源码 MIT。未执行智能体、编辑器、项目修改、原生扩展、外部账号、shell、游戏或媒体。

标签: `Godot` · `ACP` · `Editor QA` · `Playtest evidence`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/dannroda/forge-agent/tree/82cddbf3c960a6aa6aa988e0efa4009b492e34e2) · [Pinned software license](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/LICENSE) · [Pinned README.md](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/README.md) · [Pinned addons/forge_agent/plugin.cfg](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/addons/forge_agent/plugin.cfg) · [Pinned addons/forge_agent/plugin.gd](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/addons/forge_agent/plugin.gd) · [Pinned docs/progress.md](https://github.com/dannroda/forge-agent/blob/82cddbf3c960a6aa6aa988e0efa4009b492e34e2/docs/progress.md)

**[Funplay](https://github.com/FunplayAI/Funplay)**

固定私有 Electron 包 0.4.0，已审阅实际引擎适配器契约源码。作者说明 Unity、Cocos Creator 3、Cocos4 CLI 和 Godot 的真实适配路径，Web 为通用项目检查器，Unreal 是返回不支持状态的契约桩。作者运行时测试和确定性 E2E 夹具不是普通引擎试玩。精确提交 push 工作流查询无运行记录。原始 MIT；第三方桥接、宿主引擎、模型、服务及生成资产权利独立。未访问账号、凭据，不执行原生应用、项目修改、shell、游戏或音频／媒体／模型生成。

标签: `Game development` · `Agent workbench` · `Engine adapters` · `Runtime diagnostics`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/FunplayAI/Funplay/tree/ff3e9811ec8459ea66d0990906748196840ee979) · [Pinned software license](https://github.com/FunplayAI/Funplay/blob/ff3e9811ec8459ea66d0990906748196840ee979/LICENSE) · [Pinned README.md](https://github.com/FunplayAI/Funplay/blob/ff3e9811ec8459ea66d0990906748196840ee979/README.md) · [Pinned package.json](https://github.com/FunplayAI/Funplay/blob/ff3e9811ec8459ea66d0990906748196840ee979/package.json) · [Pinned electron/main/agent-platform/engine-adapters.ts](https://github.com/FunplayAI/Funplay/blob/ff3e9811ec8459ea66d0990906748196840ee979/electron/main/agent-platform/engine-adapters.ts)

**[godot-replay](https://github.com/kirillito/godot-replay)**

固定源码包含无界面回放工具和示例测试项目。作者限定 Godot 4 调试／开发版：不记录原始鼠标位置及键／手柄事件，文字仅显式提交，实际长按输入可能混入回放，不支持网络、发行版或跨版本回放，跨机器确定性未测。精确提交 push CI 查询无运行。作者合成示例回归与独立 gdUnit4 依赖不构成独立游戏验证。原始 MIT；回放快照、备注、截图和日志各需授权与数据保护。未取得真实或示例回放包、日志、截图、个人信息，也未运行游戏、进程、外部服务或代码。

标签: `Godot` · `Deterministic replay` · `Regression testing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/kirillito/godot-replay/tree/e96c4519ea9cd5899b2b582f33fff75ee012e29a) · [Pinned software license](https://github.com/kirillito/godot-replay/blob/e96c4519ea9cd5899b2b582f33fff75ee012e29a/LICENSE) · [Pinned README.md](https://github.com/kirillito/godot-replay/blob/e96c4519ea9cd5899b2b582f33fff75ee012e29a/README.md) · [Pinned addons/godot_replay/tools/replay.py](https://github.com/kirillito/godot-replay/blob/e96c4519ea9cd5899b2b582f33fff75ee012e29a/addons/godot_replay/tools/replay.py)

**[Godot Asset Witness](https://github.com/Amazon-Dev12345/godot-asset-witness)**

固定 Python 3.11+ 解析器及作者示例文档具有实质内容。工具匹配所提供日志中的资源加载行；尝试可能失败，缓存复用可能没有追加日志，因此缺失不证明从未加载，出现也不证明加载成功或完整运行覆盖。精确提交 push CI 无运行；示例日志和测试仅为作者所述。原始 MIT 源码，项目日志和资产需独立授权。未取得游戏、日志、文件、音频、报告或个人信息，未执行脚本。

标签: `Godot` · `Asset coverage` · `Verbose log analysis`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Amazon-Dev12345/godot-asset-witness/tree/ebf3cae425d08946e56d4ea0977f995e067a58fa) · [Pinned software license](https://github.com/Amazon-Dev12345/godot-asset-witness/blob/ebf3cae425d08946e56d4ea0977f995e067a58fa/LICENSE) · [Pinned README.md](https://github.com/Amazon-Dev12345/godot-asset-witness/blob/ebf3cae425d08946e56d4ea0977f995e067a58fa/README.md) · [Pinned witness.py](https://github.com/Amazon-Dev12345/godot-asset-witness/blob/ebf3cae425d08946e56d4ea0977f995e067a58fa/witness.py)

**[Buildalon unity-test-summary](https://github.com/buildalon/unity-test-summary)**

固定包 2.0.0 与 action 定义。精确作者 validate CI 50584094198 成功；已返回的第一页作业元数据显示 Windows／Linux Node 单测，以及 Unity 6000.0、6000.3、6000.7 和 7000.0 beta 针对桌面、Android、iOS、WebGL 目标的矩阵验证／测试。仅限作者 CI 元数据，不是穷尽所有作业页或真实设备游戏验证。部分 OS 专用设置／许可步骤按条件跳过。报告可在独立授权权限下写入检查及可选 PR 评论；未获取凭据、产物或私有日志，也未写 PR／工作流。原始 MIT；Unity、宿主依赖及测试项目权利独立。未执行引擎、设备、音频或测试。

标签: `Unity` · `CI reporting` · `Test result summaries`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/buildalon/unity-test-summary/tree/f257346f1589a629f8606749b15077884ce54c4b) · [Pinned software license](https://github.com/buildalon/unity-test-summary/blob/f257346f1589a629f8606749b15077884ce54c4b/LICENSE) · [Pinned README.md](https://github.com/buildalon/unity-test-summary/blob/f257346f1589a629f8606749b15077884ce54c4b/README.md) · [Pinned package.json](https://github.com/buildalon/unity-test-summary/blob/f257346f1589a629f8606749b15077884ce54c4b/package.json) · [Pinned action.yml](https://github.com/buildalon/unity-test-summary/blob/f257346f1589a629f8606749b15077884ce54c4b/action.yml) · [Exact author validate workflow](https://github.com/buildalon/unity-test-summary/actions/runs/50584094198)

**[playtest-lab](https://github.com/miandbits/playtest-lab)**

固定 Node 包 0.3.1（Node 20+），已审阅实际适配器契约及机器人运行器。精确作者 CI 37235463282 的 Linux／Windows、Node 20／22 四项单测／CLI smoke 通过。作者支持需集成的 web／Unity／Godot 适配器；无需集成模式、Unreal／Android 和真人校准仍是路线图，不保证可用。作者指出角色可能高估空间难度、遗漏视觉提示、声称未记录的动作，且不能听音频；付费角色体验不是真人体验或独立验证游戏。原始 MIT，宿主游戏及第三方模型权利独立。未运行角色或 API、浏览器、原生游戏，未读取私有轨迹／遥测、账号、凭据、音频或媒体。

标签: `Deterministic playtest` · `Adapter contracts` · `AI persona evaluation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/miandbits/playtest-lab/tree/748837bde3ee62e9135390a1bf3e811de49f9b16) · [Pinned software license](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/LICENSE) · [Pinned README.md](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/README.md) · [Pinned package.json](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/package.json) · [Pinned lab/bots.js](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/lab/bots.js) · [Pinned CONTRACT.md](https://github.com/miandbits/playtest-lab/blob/748837bde3ee62e9135390a1bf3e811de49f9b16/CONTRACT.md) · [Exact author ci workflow](https://github.com/miandbits/playtest-lab/actions/runs/37235463282)

**[PCGODOT](https://github.com/Framedworld/GF-PCGODOT)**

固定插件 2.1.0。此为 Godot Flow 衍生家族中的一项实质扩展，不是独立原创核心编辑器：Framedworld 扩展 Juan Abadia 与贡献者的 Apache 2.0 代码，保留原署名，并声明新增的原生加速代码和位图为自身原创。面向三维场景节点图（作者列出 167 节点）、可选 CPU 原生加速与 GDScript 回退。不支持二维图、全图 GPU 执行或持久化 World Partition 等同功能；无界面测试不能验证视口绘制、鼠标和撤销。精确作者 CI 52358925185 的 13 项任务成功，涵盖 Godot 4.6/4.7 无界面和 GdUnit4、回退、Windows golden、各平台构建及打包；部分制品或 multilib 步骤跳过。只有 Linux 原生运行测试与 Windows 无界面基线，不是跨设备/平台/渲染一致性保证。固定 Apache 2.0 LICENSE 与 NOTICE 分别署名 Godot Flow、Godot Engine 贡献者 MIT godot-cpp 与 Kay Lousberg CC0 地牢素材。未获取或执行原生包、仓库素材、编辑器、游戏及媒体。

标签: `Godot` · `Procedural scene authoring` · `Graph regression`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Framedworld/GF-PCGODOT/tree/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f) · [Pinned software license](https://github.com/Framedworld/GF-PCGODOT/blob/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f/LICENSE) · [Pinned author readme](https://github.com/Framedworld/GF-PCGODOT/blob/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f/README.md) · [Pinned package/version or implementation documentation](https://github.com/Framedworld/GF-PCGODOT/blob/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f/demo/addons/pcgodot/plugin.cfg) · [Pinned NOTICE and upstream credits](https://github.com/Framedworld/GF-PCGODOT/blob/ae2285a0122ee53f0a7f7c8446acc4d7fc16596f/NOTICE) · [Exact author CI result (not independently run)](https://github.com/Framedworld/GF-PCGODOT/actions/runs/52358925185)

**[unide](https://github.com/uisawara/unide)**

固定包 0.2.0 声明 Unity 2020.1。作者面向 Unity Editor/Test Runner 里的可维护 uGUI 场景测试，不以发行二进制、设备碎片化或生产就绪为目标。UniTask 为独立依赖。精确 push CI 查询无运行；作者样例及覆盖徽章不是独立执行或平台证据。根 MIT 仅源码；用户游戏截图需另行授权。未安装包、获取用户项目或截图，未执行代码。

标签: `Unity` · `uGUI tests` · `Regression`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/uisawara/unide/tree/33b6f1ed156151a135d13647cbdfada8f4f76e84) · [Pinned software license](https://github.com/uisawara/unide/blob/33b6f1ed156151a135d13647cbdfada8f4f76e84/LICENSE) · [Pinned author readme](https://github.com/uisawara/unide/blob/33b6f1ed156151a135d13647cbdfada8f4f76e84/README.md) · [Pinned package/version or implementation documentation](https://github.com/uisawara/unide/blob/33b6f1ed156151a135d13647cbdfada8f4f76e84/Assets/Package/unide/package.json)

**[Phantom Camera](https://github.com/ramokz/phantom-camera)**

固定 plugin.cfg 标记 0.12.1.1 及 Marcus Skov；README 声明 Godot 4.4+，受 Cinemachine 启发但非其关联项目或等同实现。作者文档列出跟随／注视模式、优先级切换、缓动与编辑器取景器；部分模式限定维度。精确 push CI 查询无运行；未独立测试渲染样例、用户项目、镜头行为、兼容性或运行。MIT 仅源码，第三方影片、项目素材和品牌权利独立。仅虚构游戏摄像机，不涉及实体设备或监控及现实控制。

标签: `Godot` · `Virtual camera` · `Scene presentation`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/ramokz/phantom-camera/tree/83f3b1a780460bb484e0732dfede9a1f9f6f1e9f) · [Pinned software license](https://github.com/ramokz/phantom-camera/blob/83f3b1a780460bb484e0732dfede9a1f9f6f1e9f/LICENSE) · [Pinned author readme](https://github.com/ramokz/phantom-camera/blob/83f3b1a780460bb484e0732dfede9a1f9f6f1e9f/README.md) · [Pinned package/version or implementation documentation](https://github.com/ramokz/phantom-camera/blob/83f3b1a780460bb484e0732dfede9a1f9f6f1e9f/addons/phantom_camera/plugin.cfg)

**[Intertext](https://github.com/nederik/Intertext)**

固定 package 0.1.0；Windows 与 Linux（Ubuntu 22.04+）Godot 4.4+，编辑器 Asset Store 路径要求 4.7+。Rust 故事规则在 WebAssembly 中供 React/PixiJS 界面运行，作者以共用用例检查 GDScript/C# 对话语义。固定作者 push CI 47489029059 的 Rust 核心/一致性/导出/布局、界面构建、C# 一致性与 Godot 无界面 GDScript 一致性和 demo 成功；47490559551 的 Linux/Windows 打包与发布成功（上传制品步骤跳过）。没有独立桌面交互或实玩测试。作者声明 Windows 程序未签名；插件可能取得 release，仓库中的故事保存可 commit/push，MCP 能编辑项目，均未操作。MIT 源代码，第三方依赖及素材独立。

标签: `Godot` · `Narrative graph` · `Conformance testing`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/nederik/Intertext/tree/0a58fb69ed6c4f8d2aca5f4ec242209bb5d23955) · [Pinned MIT software license](https://github.com/nederik/Intertext/blob/0a58fb69ed6c4f8d2aca5f4ec242209bb5d23955/LICENSE) · [Pinned author documentation](https://github.com/nederik/Intertext/blob/0a58fb69ed6c4f8d2aca5f4ec242209bb5d23955/README.md) · [Pinned project/package configuration](https://github.com/nederik/Intertext/blob/0a58fb69ed6c4f8d2aca5f4ec242209bb5d23955/package.json) · [Exact author CI Release (not independently run)](https://github.com/nederik/Intertext/actions/runs/47490559551) · [Exact author CI Tests (not independently run)](https://github.com/nederik/Intertext/actions/runs/47489029059)

**[Synthos Frame Debugger Exporter](https://github.com/GRIMREAPER35487/SynFrameDebugger)**

固定 package 1.0.2 声明 Unity 2022.3；读取内部 Frame Debugger 结构，记录绘制事件、着色器属性、目标绑定及批次中断等诊断。依赖反射的接口可能随 Unity 版本变化。固定作者 CI 46330682103 仅完成发布 ZIP/打包与 VPM 列表更新，未在这些步骤中测试 Unity 编辑器渲染或绘制事件。Creator Companion/ALCOM 是可选分发场景，不是已验证宿主运行或在线会话。MIT 包源代码，Unity/VRChat 及导出的项目资料权利独立。未取得任何项目或帧记录，未运行包、账号、媒体或编辑器。

标签: `Unity` · `Rendering diagnostics` · `Frame debugger`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/GRIMREAPER35487/SynFrameDebugger/tree/207fb43a7a522a9cd183c5ae0c2b5bcff41fb13f) · [Pinned MIT software license](https://github.com/GRIMREAPER35487/SynFrameDebugger/blob/207fb43a7a522a9cd183c5ae0c2b5bcff41fb13f/LICENSE) · [Pinned author documentation](https://github.com/GRIMREAPER35487/SynFrameDebugger/blob/207fb43a7a522a9cd183c5ae0c2b5bcff41fb13f/README.md) · [Pinned project/package configuration](https://github.com/GRIMREAPER35487/SynFrameDebugger/blob/207fb43a7a522a9cd183c5ae0c2b5bcff41fb13f/package.json) · [Exact author CI Release Package (not independently run)](https://github.com/GRIMREAPER35487/SynFrameDebugger/actions/runs/46330682103)

**[Unity Asset Validation Tests](https://github.com/miltoncandelero/UnityAssetValidationTests)**

固定仓库描述场景、Prefab、ScriptableObject 检查，包括已删除 Addressable 引用（实验性且仅适用于可选包）、必填字段、缺失组件与孤立 Prefab 基础。用途为静态编辑器资源 QA，不是 Player mode 测试；作者包含人为失败条件示例，不是普通游戏。Required 属性可来自单独工具或自有属性；可选商业 Odin Inspector、Unity/Addressables 权利独立。固定 push CI 返回零条，仅源文档核验，未安装或在任何项目运行。作者资料是实用起点，不保证覆盖完整性或引擎版本兼容。MIT 仓库代码，第三方条款独立。

标签: `Unity` · `Editor tests` · `Broken references`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/miltoncandelero/UnityAssetValidationTests/tree/8655586303946ff796f6c43338e5a44109abe627) · [Pinned MIT software license](https://github.com/miltoncandelero/UnityAssetValidationTests/blob/8655586303946ff796f6c43338e5a44109abe627/LICENSE) · [Pinned author documentation](https://github.com/miltoncandelero/UnityAssetValidationTests/blob/8655586303946ff796f6c43338e5a44109abe627/README.md)

**[ProtoLevel](https://github.com/fionov-a-v/ProtoLevel)**

固定 Unity importer 0.5.0 声明 2021.3；作者描述 Godot 4.3+ 导入、world.json schema、GLB 导出、可编辑灰盒与非破坏性重导入。固定作者 push CI 52717334285 的 5 项任务成功：Unity .NET 重导入规划（非 Unity editor）、schema/PWA/翻译、Chromium 使用替代渲染器的三维分支（非 WebGL 渲染）、Node 单测/MCP 与 Khronos glTF 验证、Godot 4.3 无界面导入/碰撞/保存/再加载 fixture。作者明确 demo 中 AI 对话为脚本化；未独立查看视频或编辑器渲染。MIT 源代码，vendored Three.js r170 MIT 独立署名。未获取或运行真实场景项目、外部 MCP 行为、原生或媒体。

标签: `World authoring` · `Godot` · `Unity` · `glTF`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/fionov-a-v/ProtoLevel/tree/72b129ba2073553b5be6ce0303b073e45b6b1fef) · [Pinned MIT software license](https://github.com/fionov-a-v/ProtoLevel/blob/72b129ba2073553b5be6ce0303b073e45b6b1fef/LICENSE) · [Pinned author documentation](https://github.com/fionov-a-v/ProtoLevel/blob/72b129ba2073553b5be6ce0303b073e45b6b1fef/README.md) · [Pinned project/package configuration](https://github.com/fionov-a-v/ProtoLevel/blob/72b129ba2073553b5be6ce0303b073e45b6b1fef/unity/com.protolevel.importer/package.json) · [Exact author CI CI (not independently run)](https://github.com/fionov-a-v/ProtoLevel/actions/runs/52717334285)

**[Unity Visual Debugging Utilities](https://github.com/d-davison/Unity-Visual-Debugging-Utilities)**

固定 package 1.0.1 声明 Unity 6000.3，作者称使用 6000.3.12f1 开发。提供屏幕消息与场景空间形状/文本叠层，类似 Unreal 常见诊断显示但为独立 Unity 实现。自动 singleton 跨场景保留，图形可覆盖被遮挡对象；它们是调试叠层，不是游戏美术或普通实玩证明。固定 push CI 零条。MIT 源许可证适用；虽 README 描述宽松署名，仍保留正式版权声明，第三方引擎和艺术权利独立。不涉及现实基建或控制、项目数据、媒体或 Unity 执行。

标签: `Unity` · `Visual debugging` · `Diagnostic overlays`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/d-davison/Unity-Visual-Debugging-Utilities/tree/ed72563b6798523a4bfcfba50bbcc8646e0580ff) · [Pinned MIT software license](https://github.com/d-davison/Unity-Visual-Debugging-Utilities/blob/ed72563b6798523a4bfcfba50bbcc8646e0580ff/LICENSE) · [Pinned author documentation](https://github.com/d-davison/Unity-Visual-Debugging-Utilities/blob/ed72563b6798523a4bfcfba50bbcc8646e0580ff/README.md) · [Pinned project/package configuration](https://github.com/d-davison/Unity-Visual-Debugging-Utilities/blob/ed72563b6798523a4bfcfba50bbcc8646e0580ff/Unity-Visual-Debugging-Utilities-Project/Assets/Plugins/Dandev/package.json)

**[Questify](https://github.com/TheWalruzz/godot-questify)**

固定 plugin 1.8.1。作者描述单一开始/结束节点及路径收敛、实例化任务资源而不是直接改变原资源、目标及条件信号，另有带注意事项的 C# 便捷包装。任务进程独立于对话编写编辑器功能；无需 AI 生成。多数编辑动作支持撤销/重做，并非普遍恢复保证。固定作者 push CI 零条，未独立运行 Godot 编辑器、游戏集成或任务图正确性检查。MIT 源代码及插件作者署名，第三方游戏内容独立。

标签: `Godot` · `Quest graphs` · `Game state`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/TheWalruzz/godot-questify/tree/a102ab1bd4f0ee4280d5370d9aab2b49f8843325) · [Pinned MIT software license](https://github.com/TheWalruzz/godot-questify/blob/a102ab1bd4f0ee4280d5370d9aab2b49f8843325/LICENSE) · [Pinned author documentation](https://github.com/TheWalruzz/godot-questify/blob/a102ab1bd4f0ee4280d5370d9aab2b49f8843325/README.md) · [Pinned project/package configuration](https://github.com/TheWalruzz/godot-questify/blob/a102ab1bd4f0ee4280d5370d9aab2b49f8843325/addons/questify/plugin.cfg)

**[EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool)**

固定 uplugin 1.11.2 的运行时、导入、编辑器、测试模块均声明 Win64 allowlist。作者 README 列 UE 4.27、5.2 与 5.4–5.8；另外的预编译版本不等于本次固定源。UE 5.3 Widget 文字 package identifier 存在公开说明的问题。作者描述 CSV 导入自动测试并明确警告会清空本地化目录，未运行或修改任何文件。固定 push CI 零条。作者已发布游戏使用情况属于自述，非独立兼容性或商业资料访问。MIT 源代码，Unreal/Fab 与项目翻译权利独立；未取得二进制、账号、商业游戏素材或翻译文字。

标签: `Unreal Engine` · `Localization` · `CSV import`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/zompi2/UE4EasyLocalizationTool/tree/2c59fe8f8fa0a69dc50e558dd651f699ebf8971f) · [Pinned MIT software license](https://github.com/zompi2/UE4EasyLocalizationTool/blob/2c59fe8f8fa0a69dc50e558dd651f699ebf8971f/LICENSE) · [Pinned author documentation](https://github.com/zompi2/UE4EasyLocalizationTool/blob/2c59fe8f8fa0a69dc50e558dd651f699ebf8971f/README.md) · [Pinned project/package configuration](https://github.com/zompi2/UE4EasyLocalizationTool/blob/2c59fe8f8fa0a69dc50e558dd651f699ebf8971f/EasyLocalizationTool.uplugin)

**[LocTool (LocalizationTracker)](https://github.com/OwlcatGames/LocalizationTool)**

固定仓库用户指南描述源/目标语言、属性/标签、项目字符串 JSON、过滤导出及翻译导入差异与错误报告。支持自有项目目录，与可选商业游戏 mod 制作场景独立；本目录不要求商业游戏或资料。固定 pin push CI 零条；未证原生平台矩阵、当前打包版本、本地化质量或项目执行。仅 MIT 工具源代码许可，游戏文本、外部翻译、品牌与第三方商业资产不由其授予。仅核源元数据，未取得实际翻译字符串、项目或工具，未运行。

标签: `Game localization` · `Translation QA` · `Import review`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/OwlcatGames/LocalizationTool/tree/f7aafe8cb6bb2c19ae316a56006f21a92d3877e7) · [Pinned MIT software license](https://github.com/OwlcatGames/LocalizationTool/blob/f7aafe8cb6bb2c19ae316a56006f21a92d3877e7/LICENSE) · [Pinned author documentation](https://github.com/OwlcatGames/LocalizationTool/blob/f7aafe8cb6bb2c19ae316a56006f21a92d3877e7/README.md)

**[Excel to Unity](https://github.com/hnb-rabear/excel-to-unity)**

固定 README 描述 Excel/Google Sheets 输入、游戏数据表、ID 与常量导出、翻译表及 JSON 输出。历史 nbhung100914/excel-to-unity release 引用为同一项目，不另计；具体发布/版本/Unity 平台矩阵未确证。用途为虚构游戏配置，不是通用个人表格或实际业务资料。固定 push CI 零条，仅源核验；未取得表格、查看真实数据、接触外部账号、下载包或运行 Unity。MIT 原创仓库代码，Excel/Sheets/Unity 服务、项目数据及第三方权利独立。

标签: `Unity` · `Game data tables` · `Localization`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/hnb-rabear/excel-to-unity/tree/058d450d72cee633fbb2af01853f3b2d4caf3a51) · [Pinned MIT software license](https://github.com/hnb-rabear/excel-to-unity/blob/058d450d72cee633fbb2af01853f3b2d4caf3a51/LICENSE) · [Pinned author documentation](https://github.com/hnb-rabear/excel-to-unity/blob/058d450d72cee633fbb2af01853f3b2d4caf3a51/README.md)

**[Simple Engine MCP](https://github.com/yongwoon123/SimpleEngine-MCP)**

固定仓库 README 报告 45 个 MCP 工具及一个特定房间建造对照从 48 次减至 16 次、成本约降 65%（仅作者结果）。作者修正 trace parser 计数错误；最优自主游戏评测仍有无法完成的跳跃；作者共同制作的样例不同。Agent API driver 按作者说明未真正调用 API 测试，默认可能使用付费服务，写操作可能立即修改文件。固定 push CI 零条。MIT 仅 mcp-server/agent/docs，2021–22 学生团队 C++ 宿主引擎源码未提供，二进制及第三方软件保留独立条款（FMOD 专有、PhysX BSD3、Mono 多为 MIT、Rubik OFL 等）。不是开源引擎条目或运行保证，不获取或使用专有构建、游戏、账号、trace 记录、音频或编辑器。

标签: `Game agent` · `MCP` · `Playtest evidence`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/yongwoon123/SimpleEngine-MCP/tree/01ddf90aaa3cf73ce9eb9b1b087365144e48394b) · [Pinned MIT software license](https://github.com/yongwoon123/SimpleEngine-MCP/blob/01ddf90aaa3cf73ce9eb9b1b087365144e48394b/LICENSE) · [Pinned author documentation](https://github.com/yongwoon123/SimpleEngine-MCP/blob/01ddf90aaa3cf73ce9eb9b1b087365144e48394b/README.md) · [Pinned docs/agent-findings.md](https://github.com/yongwoon123/SimpleEngine-MCP/blob/01ddf90aaa3cf73ce9eb9b1b087365144e48394b/docs/agent-findings.md) · [Pinned engine/licenses/README.md](https://github.com/yongwoon123/SimpleEngine-MCP/blob/01ddf90aaa3cf73ce9eb9b1b087365144e48394b/engine/licenses/README.md)

**[Beehave](https://github.com/bitbrain/beehave)**

固定 plugin 2.9.4-dev，并非稳定版；README 区分 Godot 3.x/4.x，并列 Godot 4.1.x 对应 2.9.x、4.5+ 对应 2.10+、4.0.x 对应 2.7.x。作者所称 AI 是传统模块化行为树，不是 LLM 或学习智能体。固定作者 push beehave-ci 35537492694 完成成功，但 jobs 查询返回 Action failed；只能证实 run summary，不能确认具体测试或设备覆盖，失败端点不重试。MIT 源码；未取得或运行宿主、演示、原生程序、动画或素材。仅虚构游戏角色工具。

标签: `Godot` · `Behavior trees` · `Game debugging`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/bitbrain/beehave/tree/fe589153fa780a3f88989578ceb5f539afffb7c2) · [Pinned MIT code license](https://github.com/bitbrain/beehave/blob/fe589153fa780a3f88989578ceb5f539afffb7c2/LICENSE) · [Pinned author documentation](https://github.com/bitbrain/beehave/blob/fe589153fa780a3f88989578ceb5f539afffb7c2/README.md) · [Pinned addons/beehave/plugin.cfg](https://github.com/bitbrain/beehave/blob/fe589153fa780a3f88989578ceb5f539afffb7c2/addons/beehave/plugin.cfg) · [Exact author CI run (not independently run)](https://github.com/bitbrain/beehave/actions/runs/35537492694)

**[Ren'Py Skill for Codex](https://github.com/banjtheman/renpy_mcp_server)**

固定作者验证记录报告 2026 年 9 月 6 日 macOS、RenPy 8.5.3.26051504、Python 3.11.8。随附占位素材测试例通过 22 个 Python 和 8 个 JavaScript 辅助检查，作者报告支持原生 WebMCP 的浏览器完成两个故事分支、拒绝过时状态和保存/重载。最终菜单调整后未重跑早期原生 GUI 路线测试。范围是标准 ADV 选择及菜单，不涵盖自定义屏幕、NVL、小玩法、所有浏览器、部署或生成美术品质。固定 push CI 查询零次；上述均属作者报告，非独立实测。MIT 仅此仓库；上游引擎和生成美术/服务条款独立。未取得 SDK、项目、故事文本、图像、音频、个人记录，未运行原生或浏览器、发外部请求或安装。

标签: `RenPy` · `Game agent workflow` · `Web playtesting`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/banjtheman/renpy_mcp_server/tree/4e4280b6b9b1f82e403ff8041fdaf08f3eb12b70) · [Pinned MIT code license](https://github.com/banjtheman/renpy_mcp_server/blob/4e4280b6b9b1f82e403ff8041fdaf08f3eb12b70/LICENSE) · [Pinned author documentation](https://github.com/banjtheman/renpy_mcp_server/blob/4e4280b6b9b1f82e403ff8041fdaf08f3eb12b70/README.md) · [Pinned docs/RENPY_SKILL_VALIDATION.md](https://github.com/banjtheman/renpy_mcp_server/blob/4e4280b6b9b1f82e403ff8041fdaf08f3eb12b70/docs/RENPY_SKILL_VALIDATION.md)

**[Unity Validator (fidt17)](https://github.com/fidt17/Validator)**

固定包 com.fidt17.uvm 1.1.1，声明 Unity 2020.3.30f1；未确认新版本兼容性。作者描述空值/缺失引用特性、UnityEvent 与自定义验证方法，可选构建前失败中止检查。检查构建场景可能提示保存场景，未操作。固定 push CI 查询零次。Unlicense 公有领域贡献及备用授权，package 作者标为 fidt17 账号，并非已证实具名版权人。未取得或运行引擎、项目素材、构建、插件、自定义方法或记录。

标签: `Unity` · `Asset validation` · `Build gates`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/fidt17/Validator/tree/1d50d12498f4b1710b5ffd82e9df939b425e3a87) · [Pinned Unlicense code license](https://github.com/fidt17/Validator/blob/1d50d12498f4b1710b5ffd82e9df939b425e3a87/LICENSE) · [Pinned author documentation](https://github.com/fidt17/Validator/blob/1d50d12498f4b1710b5ffd82e9df939b425e3a87/README.md) · [Pinned Assets/fidt17/UnityValidationModule/package.json](https://github.com/fidt17/Validator/blob/1d50d12498f4b1710b5ffd82e9df939b425e3a87/Assets/fidt17/UnityValidationModule/package.json)

**[Storylet Studio](https://github.com/storylet-studio/storylets)**

固定 README 说明 Storyletter 编辑器、编译器、六个发布 npm workspace 及共享一致性语料；移植版使用 C#、C++、GDScript。固定作者 push CI 51778080448 两个 job 通过，涵盖类型检查、测试、parity、lockstep、sample、build、examples 和兄弟项目语料核对；Website 51778080409 仅成功摘要。这支持作者语料检查，不是独立引擎编辑器或完整游戏/会话一致性。MIT 仅自有源码，作者 THIRD-PARTY 明示打包 buffers@0.1.1 无声明许可尚未解决，不能称完整发行包获授权。Json.NET MIT、JSZip MIT 选项、pako MIT AND Zlib、字体 OFL 及宿主引擎条款独立。未获取或操作叙事数据、用户存档、生成资产、实际 VCS、外部 API、包、二进制、编辑器或引擎。

标签: `Narrative authoring` · `Cross-engine compiler` · `Game QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/storylet-studio/storylets/tree/3e02d6cc45654830f9cc0be5fe6e2e009e6bdbf7) · [Pinned MIT code license](https://github.com/storylet-studio/storylets/blob/3e02d6cc45654830f9cc0be5fe6e2e009e6bdbf7/LICENSE) · [Pinned author documentation](https://github.com/storylet-studio/storylets/blob/3e02d6cc45654830f9cc0be5fe6e2e009e6bdbf7/README.md) · [Pinned THIRD-PARTY-NOTICES.md](https://github.com/storylet-studio/storylets/blob/3e02d6cc45654830f9cc0be5fe6e2e009e6bdbf7/THIRD-PARTY-NOTICES.md) · [Exact author CI run (not independently run)](https://github.com/storylet-studio/storylets/actions/runs/51778080409) · [Exact author CI run (not independently run)](https://github.com/storylet-studio/storylets/actions/runs/51778080448)

**[GDLLM](https://github.com/Exonfang/gdllm-godot-agentic-harness)**

固定 plugin 1.7.1。作者说明渐进式工具发现、编辑器错误反馈、本地会话日志以及可选供应商/API/ChatGPT 订阅连接；自定义 Godot 工具启用前等待审阅。仓库称约为 OpenCode 一半 token，但未核实可复现匹配实验或固定 push CI；不能推断性能、费用或全面支持。部分几何与 GridMap 一级集成仍属计划。MIT 自有源码，可选 MarkdownLabel、供应商/模型及引擎权利独立。未执行项目修改、自定义工具、日志/会话读取、凭据、订阅、API 连接、代码生成或游戏运行。

标签: `Godot` · `Coding agent` · `Editor integration`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Exonfang/gdllm-godot-agentic-harness/tree/c3e01c3d06d5884271bb977d63628ca0f6bf82c6) · [Pinned MIT code license](https://github.com/Exonfang/gdllm-godot-agentic-harness/blob/c3e01c3d06d5884271bb977d63628ca0f6bf82c6/LICENSE) · [Pinned author documentation](https://github.com/Exonfang/gdllm-godot-agentic-harness/blob/c3e01c3d06d5884271bb977d63628ca0f6bf82c6/README.md) · [Pinned addons/gdllm-godot-agentic-harness/plugin.cfg](https://github.com/Exonfang/gdllm-godot-agentic-harness/blob/c3e01c3d06d5884271bb977d63628ca0f6bf82c6/addons/gdllm-godot-agentic-harness/plugin.cfg)

**[BlockPuzzleLevelEditor](https://github.com/darkstornmetu/BlockPuzzleLevelEditor)**

固定 Unity 2022.3.49f1。作者说明网格制作模式、可视数据集切换、布局复制/镜像与物品计数诊断；README 称用于一款商业移动游戏，未独立确认，也未作为通用可复用插件验证。第三方素材明确另需许可。MIT 仅编辑器源码；商业游戏、项目依赖、美术及包素材不作为获授权内容。固定 push CI 零次，未取得或验证 Unity 构建、商业游戏或商店、prefab 生成、求解器、可玩性、媒体或项目素材。

标签: `Unity` · `Puzzle levels` · `Procedural geometry`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/darkstornmetu/BlockPuzzleLevelEditor/tree/3eb068d4c7f74ab6c31475f82ff760c01e1439af) · [Pinned MIT code license](https://github.com/darkstornmetu/BlockPuzzleLevelEditor/blob/3eb068d4c7f74ab6c31475f82ff760c01e1439af/LICENSE) · [Pinned author documentation](https://github.com/darkstornmetu/BlockPuzzleLevelEditor/blob/3eb068d4c7f74ab6c31475f82ff760c01e1439af/README.md) · [Pinned ProjectSettings/ProjectVersion.txt](https://github.com/darkstornmetu/BlockPuzzleLevelEditor/blob/3eb068d4c7f74ab6c31475f82ff760c01e1439af/ProjectSettings/ProjectVersion.txt)

**[PlayGodot](https://github.com/Randroids-Dojo/PlayGodot)**

固定 README 说明 Python 3.9+ 及路线图 v0.5.0 beta；pyproject.toml 路径返回 404 不重试，未确认精确包版本。需要在调试器集成自动化的定制原生 Godot 分支，并非原版引擎或可访问任意下载游戏。作者报 210+ 测试并区分外部框架和引擎内单元测试；固定 push CI 零次，无独立测试计数或运行验证。只用于合法自有项目玩法 QA，不涉及第三方状态干预或系统访问。MIT 客户端仓库；定制分支、宿主、素材及依赖权利独立。未取得或操作调试连接、引擎、可执行程序、状态、项目、网络、截图、数据、原生构建或运行。

标签: `Godot` · `Game QA` · `External test harness`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Randroids-Dojo/PlayGodot/tree/57261f4503d56937aacc957dbbf87b683d4dedbb) · [Pinned MIT code license](https://github.com/Randroids-Dojo/PlayGodot/blob/57261f4503d56937aacc957dbbf87b683d4dedbb/LICENSE) · [Pinned author documentation](https://github.com/Randroids-Dojo/PlayGodot/blob/57261f4503d56937aacc957dbbf87b683d4dedbb/README.md)

**[GodotEnv](https://github.com/chickensoft-games/GodotEnv)**

固定 .NET CLI 源文档支持 Godot 3.0/4.0+，切换活动版本并管理插件依赖；软链接、环境修改、下载及卸载需要适当授权且可能需提权。补充推测项目清单路径 404，不重试，未确认精确发行版本。固定作者 push 52547924933 单元测试及 52547924876 安装测试成功；12 个作者安装 job 在 Windows/macOS/Ubuntu 对 Godot 3.x/4.x 检查位置、环境变量并卸载，部分 Godot 4.x job 构建 .NET 游戏。不是独立运行/玩法、设备或全版本保证。MIT 源码；Godot 下载、第三方插件及宿主依赖许可独立。未修改用户或云端配置、安装卸载、软链接、下载、编辑环境、取凭据或执行游戏。

标签: `Godot` · `Engine version management` · `Dev environments`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/chickensoft-games/GodotEnv/tree/0df8ef95ff2aa3fc62e556fe1d649eb5ef9a1d1f) · [Pinned MIT code license](https://github.com/chickensoft-games/GodotEnv/blob/0df8ef95ff2aa3fc62e556fe1d649eb5ef9a1d1f/LICENSE) · [Pinned author documentation](https://github.com/chickensoft-games/GodotEnv/blob/0df8ef95ff2aa3fc62e556fe1d649eb5ef9a1d1f/README.md) · [Exact author CI run (not independently run)](https://github.com/chickensoft-games/GodotEnv/actions/runs/52547924933) · [Exact author CI run (not independently run)](https://github.com/chickensoft-games/GodotEnv/actions/runs/52547924876)

**[Hydrate](https://github.com/aclysma/hydrate)**

固定源码 README 和文档说明 schema 优先内容工作流、可制作数据及导入/构建/运行产物边界。作者明确实验性且不提供支持，目标分享架构思路；不称成熟或生产服务。演示和 rafx 集成仅例子，Distill 为署名灵感，不重复计数。固定 push CI 零次，无独立构建、数据导入、运行时加载或性能测量。MIT 及 Apache-2.0 两种许可均固定；作者称上游字体通常 OFL、依赖可能另有条款。仅自有游戏内容工作流；未取得或执行实际业务/项目记录、导入资产、外部依赖、包、程序或媒体。

标签: `Game asset pipeline` · `Schema-based data` · `Build artifacts`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/aclysma/hydrate/tree/b8ca36638c6c75ef363a294b25cc23ab290bc461) · [Pinned MIT license option](https://github.com/aclysma/hydrate/blob/b8ca36638c6c75ef363a294b25cc23ab290bc461/LICENSE-MIT) · [Pinned Apache-2.0 license option](https://github.com/aclysma/hydrate/blob/b8ca36638c6c75ef363a294b25cc23ab290bc461/LICENSE-APACHE) · [Pinned author documentation](https://github.com/aclysma/hydrate/blob/b8ca36638c6c75ef363a294b25cc23ab290bc461/README.md) · [Pinned docs/index.md](https://github.com/aclysma/hydrate/blob/b8ca36638c6c75ef363a294b25cc23ab290bc461/docs/index.md)

**[Godot Game Harness](https://github.com/jonathancaruso/godot-game-harness)**

作者文档说明无额外依赖的 GDScript 测试运行器、使用 Xvfb 和软件 GL 的独立截图 autoload、可选 CI 工作流配方与简单 Pong 示例。示例截图可使用自动玩法，不能作为普通输入或实际试玩证明。固定 push CI 零次，指南中的可选工作流不是成功 CI。视觉需要 Linux 虚拟显示与 Godot；未验证硬件和视觉基线。MIT 源码，宿主与第三方素材权利独立。未取得依赖、程序、截图，未写项目、清缓存、执行或安装。

标签: `Godot` · `Test harness` · `Agent iteration`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/jonathancaruso/godot-game-harness/tree/8f4fdf4262b6697f6aacf051c0f927744d81e263) · [Pinned code license](https://github.com/jonathancaruso/godot-game-harness/blob/8f4fdf4262b6697f6aacf051c0f927744d81e263/LICENSE) · [Pinned author documentation](https://github.com/jonathancaruso/godot-game-harness/blob/8f4fdf4262b6697f6aacf051c0f927744d81e263/README.md) · [Pinned author harness guide](https://github.com/jonathancaruso/godot-game-harness/blob/8f4fdf4262b6697f6aacf051c0f927744d81e263/HARNESS.md)

**[Godot Performance Budget Guardian](https://github.com/TaofeekS/godot_performance_guardian)**

固定作者仓库说明合成基准、可移植运行捕获附加组件、确定性绝对/相对预算门禁及只读编辑器证据。作者最终评估对 22af3b4… 与 2bf5ff6… 两版本的十个固定案例得出 1/10 比 10/10 正确可操作结果，基线九项功能不支持，并非玩法加速。主分数排除可选 AI，作者报告 Windows 与有限 WSL2 复现；fixture 和全局计数器不证明 GPU、根因或任意客户项目。固定 push CI 零次。MIT 源码，宿主、服务及模型权利独立；未取得 API、客户记录、数据 fixture，未安装或运行。

标签: `Godot` · `Performance QA` · `Regression gates`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/TaofeekS/godot_performance_guardian/tree/cecb87dacd512b83ce2f372ceb9ca88b750f393c) · [Pinned code license](https://github.com/TaofeekS/godot_performance_guardian/blob/cecb87dacd512b83ce2f372ceb9ca88b750f393c/LICENSE) · [Pinned author documentation](https://github.com/TaofeekS/godot_performance_guardian/blob/cecb87dacd512b83ce2f372ceb9ca88b750f393c/README.md) · [Pinned author fixed-case evaluation](https://github.com/TaofeekS/godot_performance_guardian/blob/cecb87dacd512b83ce2f372ceb9ca88b750f393c/FINAL_EVALUATION.md)

**[Godot Debug Menu](https://github.com/godot-extended-libraries/godot-debug-menu)**

作者记录最近 150 个绘制帧的 FPS、帧时间统计、CPU/GPU 指标、紧凑/完整界面、引擎渲染方式及导出项目。界面可能显示设备/软件信息，作者建议问题截图；未取得、请求或传输这些数据。渲染器、平台、窗口配置及覆盖层开销影响解释。固定 push CI 零次，无独立设备、GPU、示例或实际性能测量。MIT 除另行声明的文件，作者示例独立，未访问引擎、资产、媒体、账号或运行时。

标签: `Godot` · `Performance overlay` · `Game QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/godot-extended-libraries/godot-debug-menu/tree/ff124615a7da981722b3927343b9965a6a156718) · [Pinned code license](https://github.com/godot-extended-libraries/godot-debug-menu/blob/ff124615a7da981722b3927343b9965a6a156718/LICENSE.md) · [Pinned author documentation](https://github.com/godot-extended-libraries/godot-debug-menu/blob/ff124615a7da981722b3927343b9965a6a156718/README.md)

**[Untested · Believer](https://github.com/believer-oss/untested)**

作者文档记录 SquidTasks 协程依赖、单元/World/客户端服务端集成测试类别、运行器 UI 与 JUnit XML 命令行报告。网络 fixture 仅属于作者测试概念，未访问服务端或客户端，未实际验证复制同步。仅源码审查，固定 push CI 零次，未证明具体宿主引擎版本、兼容性或真实项目测试。MIT 原创插件，SquidTasks 与 Unreal 引擎及许可独立。未取得或执行插件安装、项目源码、原生编辑器、服务器、日志及运行时。

标签: `Unreal Engine` · `Coroutine testing` · `Game integration QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/believer-oss/untested/tree/9ddb3a780073b2d04977c7cb5777cc6ddc0258ff) · [Pinned code license](https://github.com/believer-oss/untested/blob/9ddb3a780073b2d04977c7cb5777cc6ddc0258ff/LICENSE) · [Pinned author documentation](https://github.com/believer-oss/untested/blob/9ddb3a780073b2d04977c7cb5777cc6ddc0258ff/README.md)

**[Daedalic Test Automation Plugin](https://github.com/DaedalicEntertainment/ue4-test-automation)**

作者文档列出 Unreal Engine 4.23–4.27、需 C++ 项目编译插件，以及 Gauntlet 工作流所需源码引擎。包含测试生命周期、断言、等待、超时、多变体、性能及报告功能；作者自述曾用于商业游戏开发，不等于获取游戏、素材或测试轨迹许可。不推断 UE5 支持或当前生产认证。固定 push CI 零次。MIT 原创插件；引擎、商业 IP、第三方资源/工具独立。未取得或执行商业游戏、构建、截图、测试、媒体、代码或运行时。

标签: `Unreal Engine 4` · `Gauntlet` · `Integration tests`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/DaedalicEntertainment/ue4-test-automation/tree/d8bfd91fdd448860b596753339c7ce9f1f503438) · [Pinned code license](https://github.com/DaedalicEntertainment/ue4-test-automation/blob/d8bfd91fdd448860b596753339c7ce9f1f503438/LICENSE) · [Pinned author documentation](https://github.com/DaedalicEntertainment/ue4-test-automation/blob/d8bfd91fdd448860b596753339c7ce9f1f503438/README.md)

**[UET · Unreal Engine Tool](https://github.com/RedpointGames/uet)**

作者文档说明基础/高级构建配置、版本固定、分布式测试编排、重试和发布功能；前身 Unreal Engine Scripts 已弃用。固定工作流 50855625946、50855625889 成功：Windows/Linux/macOS 库测试、StringEnum 和 Cloud Framework 测试、工具/shim/UEFS 构建、发布及容器 job；Test Schema Generation 跳过。证明作者工具流水线，不是实际 Unreal 游戏构建、设备、玩法、部署服务或授权主机验收。MIT 源码版权 June Rhodes；引擎及外部工具服务权利独立。未自动更新、访问账号/网络、凭证、远程设备、包、项目、部署、代码或数据。

标签: `Unreal Engine` · `BuildGraph` · `Build and test orchestration`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/RedpointGames/uet/tree/d42d78b31a1852bb91c3f524d25906044072d373) · [Pinned code license](https://github.com/RedpointGames/uet/blob/d42d78b31a1852bb91c3f524d25906044072d373/LICENSE) · [Pinned author documentation](https://github.com/RedpointGames/uet/blob/d42d78b31a1852bb91c3f524d25906044072d373/README.md) · [Exact author CI (not independently run)](https://github.com/RedpointGames/uet/actions/runs/50855625946) · [Exact author CI (not independently run)](https://github.com/RedpointGames/uet/actions/runs/50855625889)

**[External Shader Editor](https://github.com/akghxhs55/external-shader-editor)**

固定作者文档描述 shader 与 include 文件打开和错误链接功能。兼容性依赖 Godot 编辑器内部结构，旧版有适配器。固定作者 CI 52520890217 六项成功：Ubuntu Godot 4.0.4、4.3.0、4.7.0、4.8.0；Windows 4.7.0、4.8.0。测试仅验证参数构造及错误链接解析，刻意不启动外部编辑器。未独立启动交互界面或进程，也未打开或改动项目。MIT 仅源码，宿主与编辑器权利独立。

标签: `Godot` · `Shader development` · `Editor integration`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/akghxhs55/external-shader-editor/tree/4fdb27a8b5a9807b7bfed30ef7f326f3f1a4421f) · [Pinned code license](https://github.com/akghxhs55/external-shader-editor/blob/4fdb27a8b5a9807b7bfed30ef7f326f3f1a4421f/LICENSE) · [Pinned author documentation](https://github.com/akghxhs55/external-shader-editor/blob/4fdb27a8b5a9807b7bfed30ef7f326f3f1a4421f/README.md) · [Exact author CI (not independently run)](https://github.com/akghxhs55/external-shader-editor/actions/runs/52520890217)

**[UE Plug-in Architecture · VIP GoogleTest Template](https://github.com/Johannes-Knippel/unrealplugins_vip_googletest)**

作者描述 Domain、External、ExternalEditor、Test 模块分离、VIP UI 模式、Google Mock 集成和 Unreal 测试注册。平台相关界面与资产工具明确不属于建议单测范围；覆盖率工具建议不代表测量结果。模板脚本会修改项目文件，未执行。固定 push CI 无运行；未验证现代引擎兼容与集成。MIT 原源码，GoogleTest 与 Unreal 宿主权利独立；未获取 UE 项目、包、数据或运行。

标签: `Unreal Engine` · `Unit testing` · `Plugin architecture`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/Johannes-Knippel/unrealplugins_vip_googletest/tree/1e863f48bf32c27cdfe7dee6bd4188b797bcd03d) · [Pinned code license](https://github.com/Johannes-Knippel/unrealplugins_vip_googletest/blob/1e863f48bf32c27cdfe7dee6bd4188b797bcd03d/LICENSE) · [Pinned author documentation](https://github.com/Johannes-Knippel/unrealplugins_vip_googletest/blob/1e863f48bf32c27cdfe7dee6bd4188b797bcd03d/README.md)

**[Godot Autosim](https://github.com/applesnort/godot-autosim)**

作者描述使用明确规则适配器进行无界面虚构游戏仿真、报告汇总结果。直接适配器调用分离的游戏逻辑，数学代理适配器重实现抽象规则而非运行真实场景、渲染或物理。示例与速度仅作者声明，不能证明运行时、缺陷或玩家体验；不推断具体游戏战术或现实控制。固定 push CI 无运行，文档描述 GUT 集成。MIT 源码，所引用游戏与资产权利独立。未取得项目、模块、数据或媒体，未运行。

标签: `Godot` · `Rule-model simulation` · `Game QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/applesnort/godot-autosim/tree/13d182beae4bad92ef9503d0eb6d917a55bb0e84) · [Pinned code license](https://github.com/applesnort/godot-autosim/blob/13d182beae4bad92ef9503d0eb6d917a55bb0e84/LICENSE) · [Pinned author documentation](https://github.com/applesnort/godot-autosim/blob/13d182beae4bad92ef9503d0eb6d917a55bb0e84/README.md)

**[Simple Testing Godot](https://github.com/accmltr/simple-testing-godot)**

固定作者 README 描述编辑器测试类、断言、错误处理和改动后自动运行。测试作为编辑器工具脚本执行；被引用 autoload 需相应标注，变化后可能需重新加载项目；Play 模式测试仍是未来计划。固定 push CI 无运行；未独立验证玩法、运行行为或当前引擎兼容。MIT 原源码；未访问项目或原生运行时，也未执行脚本。

标签: `Godot` · `Editor unit testing` · `GDScript`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/accmltr/simple-testing-godot/tree/4b4711eb48b83ecaedb100e19b84c6463d64e971) · [Pinned code license](https://github.com/accmltr/simple-testing-godot/blob/4b4711eb48b83ecaedb100e19b84c6463d64e971/LICENSE) · [Pinned author documentation](https://github.com/accmltr/simple-testing-godot/blob/4b4711eb48b83ecaedb100e19b84c6463d64e971/README.md)

**[Godot AI Test](https://github.com/shohu/godot-ai-test)**

作者面向标准 Godot 4.6+，文档包括 JSON 输出、无界面及可视测试模式、按测试文件进程隔离和可配像素差异。测试顺序非确定；截图基线依赖平台；作者称进程启动有开销。不同于仅编辑器单测；未申请或评估模型，亦未实际截图/运行。固定 push CI 无运行。MIT 源码；所提 GUT、gdUnit4、GodotEnv 权利独立。未取项目、截图、文件、包或模型数据，未运行。

标签: `Godot` · `Visual regression` · `AI agent test support`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/shohu/godot-ai-test/tree/60e6459b5171e9f58112cb0732d1abff8ee8d39b) · [Pinned code license](https://github.com/shohu/godot-ai-test/blob/60e6459b5171e9f58112cb0732d1abff8ee8d39b/LICENSE) · [Pinned author documentation](https://github.com/shohu/godot-ai-test/blob/60e6459b5171e9f58112cb0732d1abff8ee8d39b/README.md)

**[Profily](https://github.com/nodlag/profily)**

固定作者 v1.0.3 以类型化 GDScript 实现 FPS/帧统计、内存及虚拟场景计数，是 Unity Graphy 的移植。RAM static 与 orphan 计数仅 debug，release 不可见；FPS 忽略初始 0.5 秒。作者描述冒烟与截图 probe，固定 push CI 无运行。原 Graphy 与移植 MIT；Roboto Apache2 独立。未独立测试，未取得或运行真实用户硬件记录、声音/生成音乐 demo、设备资料、截图、项目、包或脚本。

标签: `Godot` · `Performance overlay` · `Virtual scene profiling`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/nodlag/profily/tree/c163a1f0f4198737c133d43a7c1b34baa129dad1) · [Pinned code license](https://github.com/nodlag/profily/blob/c163a1f0f4198737c133d43a7c1b34baa129dad1/LICENSE) · [Pinned author documentation](https://github.com/nodlag/profily/blob/c163a1f0f4198737c133d43a7c1b34baa129dad1/README.md) · [Pinned third-party credit or source notice](https://github.com/nodlag/profily/blob/c163a1f0f4198737c133d43a7c1b34baa129dad1/addons/profily/LICENSE.md)

**[Game Dev for Hermes](https://github.com/123mikeyd/hermes-game-dev)**

作者说明仅标准库、只读 handler、明确项目路径、有限扫描及基于扩展名/哈希的审计。不是引擎或编辑器桥，不能校验模型/骨骼/权利、自动试玩或运行。返回路径元数据可能提供给配置模型，名称排除不等于沙盒；技能中的写入/启动/发布另须授权。作者固定 CI 52081424759 的九个隔离标准库测试 job 成功（Linux/macOS/Windows × Python 3.10/3.12/3.14）；未独立运行或安装。MIT 作者源码，宿主和底层素材独立。未读真实项目或记录，不调用 API、不开媒体。

标签: `Hermes Agent` · `Game project audit` · `Acceptance checklist`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/123mikeyd/hermes-game-dev/tree/c7ab02b29266e6126943e9258004d81ee27555a5) · [Pinned code license](https://github.com/123mikeyd/hermes-game-dev/blob/c7ab02b29266e6126943e9258004d81ee27555a5/LICENSE) · [Pinned author documentation](https://github.com/123mikeyd/hermes-game-dev/blob/c7ab02b29266e6126943e9258004d81ee27555a5/README.md) · [Exact author workflow result (not independently run)](https://github.com/123mikeyd/hermes-game-dev/actions/runs/52081424759)

**[SceneXRay](https://github.com/AndriiSviatenko/SceneXRay)**

作者说明序列化引用、UnityEvent 链接、资产依赖、环与缺失引用检查、可选代码查找、场景 diff 及 batchmode 报告。默认排除 Transform/内建资源及若干组件；启发式不代表完整语义覆盖。作者称验证 Unity 6000.0.62f1、6000.5.6f1 并列 23 个仓库 EditMode 测试，固定 push CI 无运行。Fix Missing 可改引用，导出/设置可写；未触及项目、修复、编辑器或 CLI。MIT 作者源码，Unity 宿主独立，未获取游戏/媒体/数据。

标签: `Unity` · `Scene dependencies` · `Reference QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/AndriiSviatenko/SceneXRay/tree/685bd2a6713d54754e0ca0dc5153df0301325803) · [Pinned code license](https://github.com/AndriiSviatenko/SceneXRay/blob/685bd2a6713d54754e0ca0dc5153df0301325803/LICENSE) · [Pinned author documentation](https://github.com/AndriiSviatenko/SceneXRay/blob/685bd2a6713d54754e0ca0dc5153df0301325803/README.md)

**[AssetCoroner](https://github.com/vectorcmdr/AssetCoroner)**

作者说明从 Git 树元数据清点、文件体积/LFS 建议、PR 差值及变更的 Unity 文本场景/prefab 引用检测。该检查不能读二进制序列化，不证明资产视觉品质。固定作者 CI 25683571482 Build & Test 成功；文档工作流 25683571471 构建并发布作者文档，并非游戏运行。Action 能发布 PR 评论/check 并可选提交报告；未用令牌、启用、写 GitHub 或访问真实项目/素材。MIT 源码，依赖/宿主与原素材权利独立。

标签: `GitHub Actions` · `Unity` · `Asset repository QA`. 资料审阅日期: 2026-12-30. 延伸阅读: [Pinned original source](https://github.com/vectorcmdr/AssetCoroner/tree/c4d99f70a05e77814f18bd18b39817130b1f314c) · [Pinned code license](https://github.com/vectorcmdr/AssetCoroner/blob/c4d99f70a05e77814f18bd18b39817130b1f314c/LICENSE) · [Pinned author documentation](https://github.com/vectorcmdr/AssetCoroner/blob/c4d99f70a05e77814f18bd18b39817130b1f314c/README.md) · [Exact author workflow result (not independently run)](https://github.com/vectorcmdr/AssetCoroner/actions/runs/25683571471) · [Exact author workflow result (not independently run)](https://github.com/vectorcmdr/AssetCoroner/actions/runs/25683571482)

**[Bowerbird](https://github.com/LumioGames/Bowerbird)**

作者公开源码的资产库记录资产旁车元数据、关系与上游更新、审阅阶段、版本历史及完整性问题。已查阅的 MCP 服务和能力定义与命令行共享接口；作者文档另描述缩略图、模型查看和版本比较。主体采用 PolyForm Shield 1.0.0 加 LumioGames 附加许可和商标说明；插件 SDK、构建工具与 schema 分别采用 MIT。主体许可限制竞争性资产管理与游戏开发产品，包括部分集成场景。据作者文档，本地 Web 服务没有登录权限控制。未安装、启动服务、访问资产、运行测试或采用图像。

标签: `Asset management` · `Provenance` · `Version review` · `MCP`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned author documentation](https://github.com/LumioGames/Bowerbird/blob/053e96dfabbcefee797e54c8dd44a8642f7b8f4d/README.en.md) · [MCP server source](https://github.com/LumioGames/Bowerbird/blob/053e96dfabbcefee797e54c8dd44a8642f7b8f4d/packages/mcp/src/index.ts) · [Shared capability source](https://github.com/LumioGames/Bowerbird/blob/053e96dfabbcefee797e54c8dd44a8642f7b8f4d/packages/mcp/src/capabilities.ts) · [Core license and additional permission](https://github.com/LumioGames/Bowerbird/blob/053e96dfabbcefee797e54c8dd44a8642f7b8f4d/LICENSE) · [Separate MIT plugin SDK license](https://github.com/LumioGames/Bowerbird/blob/053e96dfabbcefee797e54c8dd44a8642f7b8f4d/packages/plugin-sdk/LICENSE)

**[Sparkloom](https://github.com/Voldwyce/sparkloom)**

已查阅 Python 包提供命令行、工作目录和 JSONL 来源日志。作者文档描述本地模型及 Blender 图形工作流、重拓扑、贴图烘焙、绑定、精灵图、引擎导出与自动试玩审阅。原始程序采用 MIT，随附第三方材料保留各自条款；固定版本的第三方说明明确列出付费、受限及需另行许可的组件与集成，因此不作所有模型或输出均可商用的保证。未取得或运行工作流、安装器、外部服务、模型、游戏、音视频或受限材料。

标签: `Asset pipeline` · `Agent workflow` · `Visual QA` · `Engine export`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned author documentation](https://github.com/Voldwyce/sparkloom/blob/70544b840574fda163cc0c124d7ae7dfca85d165/README.md) · [Python package metadata](https://github.com/Voldwyce/sparkloom/blob/70544b840574fda163cc0c124d7ae7dfca85d165/pyproject.toml) · [CLI source](https://github.com/Voldwyce/sparkloom/blob/70544b840574fda163cc0c124d7ae7dfca85d165/sparkloom/cli.py) · [Original program license](https://github.com/Voldwyce/sparkloom/blob/70544b840574fda163cc0c124d7ae7dfca85d165/LICENSE) · [Third-party dependency and rights notes](https://github.com/Voldwyce/sparkloom/blob/70544b840574fda163cc0c124d7ae7dfca85d165/docs/TERCEROS.md)

**[Unslop Godot](https://github.com/DeadInternetStudios/unslop-godot)**

固定 MIT 项目依据 Godot 版本元数据检查脚本、场景及设置。作者示例报告帧率相关运动和修复后的时间步长验证；phase0 文档区分类参考静态事实与五个 macOS 版本的运行探针。覆盖不证明所有 Godot 版本或平台；原生运行测试要求已安装的可信引擎与项目。未安装、执行测试或修改其他项目。

标签: `Godot` · `GDScript` · `Static analysis` · `Agent skill` · `Playtest diagnostics`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/DeadInternetStudios/unslop-godot/tree/64115df06029998727d5a24ea667c3fc508948c4) · [Pinned MIT code license](https://github.com/DeadInternetStudios/unslop-godot/blob/64115df06029998727d5a24ea667c3fc508948c4/LICENSE) · [Pinned author README](https://github.com/DeadInternetStudios/unslop-godot/blob/64115df06029998727d5a24ea667c3fc508948c4/README.md) · [Pinned author validation and limitations](https://github.com/DeadInternetStudios/unslop-godot/blob/64115df06029998727d5a24ea667c3fc508948c4/docs/phase0.md)

**[ForjIA](https://github.com/acpdk/forjia)**

固定 Apache-2.0 架构文档描述技能、Python CLI、轻量 MCP 服务以及具有 MCP、CLI、计算机操作和人工回退的十二项引擎契约。已知缺陷文档明确指出 Unity、Unreal 与 O3DE 尚缺全面真实编辑器操作测试，部分操作仍为手工步骤，模型驱动的一次性端到端生产未测试。仅为作者报告，未安装、使用凭据、运行引擎或发布。

标签: `Agent skills` · `Game production` · `MCP` · `Engine contract` · `Validation`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/acpdk/forjia/tree/44c77b1727be640667ba19092d0066a9b2dd7f7a) · [Pinned README.md](https://github.com/acpdk/forjia/blob/44c77b1727be640667ba19092d0066a9b2dd7f7a/README.md) · [Pinned code license](https://github.com/acpdk/forjia/blob/44c77b1727be640667ba19092d0066a9b2dd7f7a/LICENSE) · [Pinned docs/README.md](https://github.com/acpdk/forjia/blob/44c77b1727be640667ba19092d0066a9b2dd7f7a/docs/README.md) · [Pinned docs/ARCHITECTURE.md](https://github.com/acpdk/forjia/blob/44c77b1727be640667ba19092d0066a9b2dd7f7a/docs/ARCHITECTURE.md) · [Pinned docs/ENGINE-CONTRACT.md](https://github.com/acpdk/forjia/blob/44c77b1727be640667ba19092d0066a9b2dd7f7a/docs/ENGINE-CONTRACT.md) · [Pinned docs/debt.md](https://github.com/acpdk/forjia/blob/44c77b1727be640667ba19092d0066a9b2dd7f7a/docs/debt.md)

**[Godot Gemini–Antigravity Game Factory](https://github.com/sanjsanj/godot-gemini-antigravity)**

固定 MIT 源码展示顺序无界面测试运行器，在退出码零但有脚本错误时判定失败；还包括 BFS 焦点图和面向玩家文本测试，以及明确分辨率预设的窗口化截图脚本。截图脚本依赖作者编写的捕获场景并检查输出存在，不证明游戏品质。作者描述 Godot 4.8 与商店就绪目标，未独立验证引擎版本支持或实际发布就绪。未运行编辑器、软件包、凭据、媒体或商店操作。

标签: `Godot` · `Agent workflow` · `Headless testing` · `Controller QA` · `Screenshot capture`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/sanjsanj/godot-gemini-antigravity/tree/0913eb7e4c2a518006816fed2cb7ef16d3bf72f6) · [Pinned README.md](https://github.com/sanjsanj/godot-gemini-antigravity/blob/0913eb7e4c2a518006816fed2cb7ef16d3bf72f6/README.md) · [Pinned code license](https://github.com/sanjsanj/godot-gemini-antigravity/blob/0913eb7e4c2a518006816fed2cb7ef16d3bf72f6/LICENSE) · [Pinned tools/run_tests.py](https://github.com/sanjsanj/godot-gemini-antigravity/blob/0913eb7e4c2a518006816fed2cb7ef16d3bf72f6/tools/run_tests.py) · [Pinned tests/test_focus_graph.gd](https://github.com/sanjsanj/godot-gemini-antigravity/blob/0913eb7e4c2a518006816fed2cb7ef16d3bf72f6/tests/test_focus_graph.gd) · [Pinned tools/capture_screenshots.py](https://github.com/sanjsanj/godot-gemini-antigravity/blob/0913eb7e4c2a518006816fed2cb7ef16d3bf72f6/tools/capture_screenshots.py)

**[BalanceKit](https://github.com/jigballeta/BalanceKit)**

固定场景与智能体文档描述基线与候选比较、玩家轨迹、带种子运行以及只读 MCP 操作。维护者示例预期特定失败及通过的提案，这是作者定义的回归样例而非独立玩家证据。未运行场景、软件包或 MCP 服务。

标签: `Game balance` · `Economy` · `Simulation` · `MCP`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/jigballeta/BalanceKit/tree/9f1c4e41288ee90e36aef42ec57f0c4c892b1344) · [Pinned README.md](https://github.com/jigballeta/BalanceKit/blob/9f1c4e41288ee90e36aef42ec57f0c4c892b1344/README.md) · [Pinned code license](https://github.com/jigballeta/BalanceKit/blob/9f1c4e41288ee90e36aef42ec57f0c4c892b1344/LICENSE) · [Pinned docs/agents.md](https://github.com/jigballeta/BalanceKit/blob/9f1c4e41288ee90e36aef42ec57f0c4c892b1344/docs/agents.md) · [Pinned docs/scenarios.md](https://github.com/jigballeta/BalanceKit/blob/9f1c4e41288ee90e36aef42ec57f0c4c892b1344/docs/scenarios.md)

**[Godot Agent Harness (SPACE8 LABS)](https://github.com/caiizilaz/godot-agent-harness)**

固定 MIT CLI 将只读检查和环境诊断与配置命令执行分开；Godot 适配器检查版本、导入、测试摘要和新捕获的画面，通用适配器使用字面参数。作者报告合成工具正确性试点的通过用例从 3/9 提升至 9/9 及本地测试结果，而非端到端生产力收益。不支持原生 Windows，尚无 Unity/Unreal 适配器；未独立运行框架、测试、项目或媒体。

标签: `Godot` · `Agent workflow` · `Evidence` · `Test adapters` · `CI`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/caiizilaz/godot-agent-harness/tree/33ab1c4bd9eb943eccea28e8c8941b4200cc2777) · [Pinned code license](https://github.com/caiizilaz/godot-agent-harness/blob/33ab1c4bd9eb943eccea28e8c8941b4200cc2777/LICENSE) · [Pinned README.md](https://github.com/caiizilaz/godot-agent-harness/blob/33ab1c4bd9eb943eccea28e8c8941b4200cc2777/README.md) · [Pinned tools/harness.py](https://github.com/caiizilaz/godot-agent-harness/blob/33ab1c4bd9eb943eccea28e8c8941b4200cc2777/tools/harness.py) · [Pinned docs/release-readiness.md](https://github.com/caiizilaz/godot-agent-harness/blob/33ab1c4bd9eb943eccea28e8c8941b4200cc2777/docs/release-readiness.md)

**[Blind Playtest](https://github.com/lukvy-ai/blind-playtest)**

固定 MIT Python 源码定义本地文件或 localhost 浏览器会话、有序输入与捕获步骤、有界等待及闲置清理；可选 JavaScript 执行明确独立于默认仅屏幕流程。作者在一个刻意设置可用性问题的示例上报告三次 AI 试玩，并非一般玩家真实性或已验证评估器的证据。文档要求 Linux、Python 和 Chrome；未独立访问游戏、浏览器、图片、示例输出或执行框架。

标签: `Browser games` · `Playtesting` · `Screen-only` · `Evidence` · `QA`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/lukvy-ai/blind-playtest/tree/1f3ed5fb1877a240db2b18db5c062e9a3da3fb55) · [Pinned code license](https://github.com/lukvy-ai/blind-playtest/blob/1f3ed5fb1877a240db2b18db5c062e9a3da3fb55/LICENSE) · [Pinned README.md](https://github.com/lukvy-ai/blind-playtest/blob/1f3ed5fb1877a240db2b18db5c062e9a3da3fb55/README.md) · [Pinned blind_playtest.py](https://github.com/lukvy-ai/blind-playtest/blob/1f3ed5fb1877a240db2b18db5c062e9a3da3fb55/blind_playtest.py)

**[Auto Game Builder](https://github.com/Lifecharger/auto-game-builder)**

固定 GPL-3.0 项目文档与 FastAPI 服务端源码涵盖 Android/iOS 构建、商店渠道状态、构建上传请求和多引擎智能体任务管理。商店上传需要开发者自己的账户与签名材料，仪表盘示例为演示数据。API Key 和 HMAC 控制仅为文档所述，未独立安全审计。未配置、访问凭据、构建、上传或提交商店。

标签: `Shipping` · `Build automation` · `Mobile` · `Agent workflow` · `Store releases`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Lifecharger/auto-game-builder/tree/c1446d60f31762df168c2c3bb8c1f3474495cbb6) · [Pinned README.md](https://github.com/Lifecharger/auto-game-builder/blob/c1446d60f31762df168c2c3bb8c1f3474495cbb6/README.md) · [Pinned code license](https://github.com/Lifecharger/auto-game-builder/blob/c1446d60f31762df168c2c3bb8c1f3474495cbb6/LICENSE) · [Pinned docs/api.md](https://github.com/Lifecharger/auto-game-builder/blob/c1446d60f31762df168c2c3bb8c1f3474495cbb6/docs/api.md) · [Pinned server/api/server.py](https://github.com/Lifecharger/auto-game-builder/blob/c1446d60f31762df168c2c3bb8c1f3474495cbb6/server/api/server.py)

**[Canvas Pulse MCP](https://github.com/gurneev-singh/canvas-pulse-mcp)**

固定 MIT TypeScript 源码注册四项 MCP 工具，涵盖页面检查、性能采样、交互及 DOM 快照。有限时长的帧采样会在 WebGL 绘制调用和动画帧事件上插入监测；它属于浏览器诊断，并非硬件性能认证。浏览器源码接受本地路径及 HTTP(S)，仅应用于获准目标。未运行浏览器、访问外部页面、安装包或执行基准。

标签: `Game development` · `Agent tools` · `Source review` · `Playtesting`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/gurneev-singh/canvas-pulse-mcp/tree/bdc63f4f4d0328312b74007e1da4cf9a1c29caef) · [Pinned README.md](https://github.com/gurneev-singh/canvas-pulse-mcp/blob/bdc63f4f4d0328312b74007e1da4cf9a1c29caef/README.md) · [Pinned LICENSE](https://github.com/gurneev-singh/canvas-pulse-mcp/blob/bdc63f4f4d0328312b74007e1da4cf9a1c29caef/LICENSE) · [Pinned package.json](https://github.com/gurneev-singh/canvas-pulse-mcp/blob/bdc63f4f4d0328312b74007e1da4cf9a1c29caef/package.json) · [Pinned src/index.ts](https://github.com/gurneev-singh/canvas-pulse-mcp/blob/bdc63f4f4d0328312b74007e1da4cf9a1c29caef/src/index.ts) · [Pinned src/tools/profile_frames.ts](https://github.com/gurneev-singh/canvas-pulse-mcp/blob/bdc63f4f4d0328312b74007e1da4cf9a1c29caef/src/tools/profile_frames.ts) · [Pinned src/browser.ts](https://github.com/gurneev-singh/canvas-pulse-mcp/blob/bdc63f4f4d0328312b74007e1da4cf9a1c29caef/src/browser.ts)

**[Unity Scene Preview Kit](https://github.com/Daixb5555/unity-scene-preview-kit)**

固定 MIT v0.1.1 C# 捕获实现和 Python 客户端支持场景、选中物体及指定相机的 PNG 请求，并限制图像尺寸。作者报告上一版本在 Windows Unity 6.2 的检查结果；相机渲染并非完整 Game View 截图，可能缺少覆盖层 UI、XR 及不受支持的渲染管线效果。可选的项目文件桥接不构成认证边界。未运行项目、插件、渲染或外部服务。

标签: `Unity` · `Scene preview` · `Agent tools` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Daixb5555/unity-scene-preview-kit/tree/dc01b85e2d671975ad085bf1c1a99cf74509dc4d) · [Pinned README.md](https://github.com/Daixb5555/unity-scene-preview-kit/blob/dc01b85e2d671975ad085bf1c1a99cf74509dc4d/README.md) · [Pinned LICENSE](https://github.com/Daixb5555/unity-scene-preview-kit/blob/dc01b85e2d671975ad085bf1c1a99cf74509dc4d/LICENSE) · [Pinned package.json](https://github.com/Daixb5555/unity-scene-preview-kit/blob/dc01b85e2d671975ad085bf1c1a99cf74509dc4d/package.json) · [Pinned Tools~/capture.py](https://github.com/Daixb5555/unity-scene-preview-kit/blob/dc01b85e2d671975ad085bf1c1a99cf74509dc4d/Tools~/capture.py) · [Pinned Editor/ScenePreviewKit.cs](https://github.com/Daixb5555/unity-scene-preview-kit/blob/dc01b85e2d671975ad085bf1c1a99cf74509dc4d/Editor/ScenePreviewKit.cs)

**[Unreal Release Toolkit](https://github.com/PSIX95/unreal-release-toolkit)**

固定 MIT v0.1.0 Python 源码记录文件大小和摘要、验证可移植路径、比较压缩包内容，并针对声明的测试用例生成保守报告。工作流区分构建成功、普通输入玩法、匹配截图及隔离存档证据。需要可信清单；完整性校验不是恶意软件扫描或签名验证。作者报告单元测试，未运行辅助工具、压缩包、项目、构建或发行。

标签: `Unreal Engine` · `Release QA` · `Artifact integrity` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/PSIX95/unreal-release-toolkit/tree/a53ab5bdeba14fb65abc5f834fbe3248c56ab9c4) · [Pinned README.md](https://github.com/PSIX95/unreal-release-toolkit/blob/a53ab5bdeba14fb65abc5f834fbe3248c56ab9c4/README.md) · [Pinned LICENSE](https://github.com/PSIX95/unreal-release-toolkit/blob/a53ab5bdeba14fb65abc5f834fbe3248c56ab9c4/LICENSE) · [Pinned skills/ue-release-qa/SKILL.md](https://github.com/PSIX95/unreal-release-toolkit/blob/a53ab5bdeba14fb65abc5f834fbe3248c56ab9c4/skills/ue-release-qa/SKILL.md) · [Pinned skills/ue-release-qa/scripts/releaseproof.py](https://github.com/PSIX95/unreal-release-toolkit/blob/a53ab5bdeba14fb65abc5f834fbe3248c56ab9c4/skills/ue-release-qa/scripts/releaseproof.py) · [Pinned skills/ue-release-qa/scripts/qa_report.py](https://github.com/PSIX95/unreal-release-toolkit/blob/a53ab5bdeba14fb65abc5f834fbe3248c56ab9c4/skills/ue-release-qa/scripts/qa_report.py) · [Pinned skills/ue-release-qa/references/unreal-evidence.md](https://github.com/PSIX95/unreal-release-toolkit/blob/a53ab5bdeba14fb65abc5f834fbe3248c56ab9c4/skills/ue-release-qa/references/unreal-evidence.md)

**[GodotProof](https://github.com/Izios515/godotproof)**

固定 MIT Alpha Python 软件包包含带超时的日志分析、基于标准库的 PNG 解码与亮度阈值、GLB 头及数据块检查和相机探针生成器。通过这些检查不能证明玩法、视觉正确性、完整 glTF 合规性或没有缺陷；测试夹具和相机探针仅用于诊断。作者有合成测试夹具，并非人类试玩。未运行引擎、软件包、截图、模型或测试。

标签: `Godot` · `MCP` · `Asset verification` · `Source review`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Izios515/godotproof/tree/93a352a13150d35e6aef09230e487c656408a20a) · [Pinned README.md](https://github.com/Izios515/godotproof/blob/93a352a13150d35e6aef09230e487c656408a20a/README.md) · [Pinned LICENSE](https://github.com/Izios515/godotproof/blob/93a352a13150d35e6aef09230e487c656408a20a/LICENSE) · [Pinned pyproject.toml](https://github.com/Izios515/godotproof/blob/93a352a13150d35e6aef09230e487c656408a20a/pyproject.toml) · [Pinned skill/SKILL.md](https://github.com/Izios515/godotproof/blob/93a352a13150d35e6aef09230e487c656408a20a/skill/SKILL.md) · [Pinned tests/test_godotproof.py](https://github.com/Izios515/godotproof/blob/93a352a13150d35e6aef09230e487c656408a20a/tests/test_godotproof.py) · [Pinned src/godotproof/cli.py](https://github.com/Izios515/godotproof/blob/93a352a13150d35e6aef09230e487c656408a20a/src/godotproof/cli.py) · [Pinned src/godotproof/image_qa.py](https://github.com/Izios515/godotproof/blob/93a352a13150d35e6aef09230e487c656408a20a/src/godotproof/image_qa.py) · [Pinned src/godotproof/glb_audit.py](https://github.com/Izios515/godotproof/blob/93a352a13150d35e6aef09230e487c656408a20a/src/godotproof/glb_audit.py) · [Pinned src/godotproof/diagnostics.py](https://github.com/Izios515/godotproof/blob/93a352a13150d35e6aef09230e487c656408a20a/src/godotproof/diagnostics.py)

**[GladeKit MCP](https://github.com/glade-tool/glade-mcp)**

固定的 Python 包提供 stdio 和可选的本地 HTTP 传输；Godot 编辑器插件随编辑器生命周期启动与停止本地 WebSocket 服务。README 描述两个引擎桥及运行观察，工具数量与兼容性仍是作者声明。真实编辑器连接可读取和修改项目，需要授权。未连接或执行编辑器、账号、插件、引擎或运行程序。

标签: `MCP` · `Unity` · `Godot` · `Editor tooling`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/glade-tool/glade-mcp/tree/6758af5b28c53995dd4c7c926357444361a688a1) · [Pinned README.md](https://github.com/glade-tool/glade-mcp/blob/6758af5b28c53995dd4c7c926357444361a688a1/README.md) · [Pinned LICENSE](https://github.com/glade-tool/glade-mcp/blob/6758af5b28c53995dd4c7c926357444361a688a1/LICENSE) · [Pinned pyproject.toml](https://github.com/glade-tool/glade-mcp/blob/6758af5b28c53995dd4c7c926357444361a688a1/mcp-server/pyproject.toml) · [Pinned __init__.py](https://github.com/glade-tool/glade-mcp/blob/6758af5b28c53995dd4c7c926357444361a688a1/mcp-server/src/gladekit_mcp/__init__.py) · [Pinned plugin.cfg](https://github.com/glade-tool/glade-mcp/blob/6758af5b28c53995dd4c7c926357444361a688a1/godot-bridge/addons/com.gladekit.mcp-bridge/plugin.cfg) · [Pinned plugin.gd](https://github.com/glade-tool/glade-mcp/blob/6758af5b28c53995dd4c7c926357444361a688a1/godot-bridge/addons/com.gladekit.mcp-bridge/plugin.gd)

**[Godot MCP Runtime (Erodenn)](https://github.com/Erodenn/godot-mcp-runtime)**

固定 TypeScript 入口注册运行、场景、渲染、性能与验证工具组。作者描述注入和清理临时自动加载项，不代表项目完全不变；显示依赖的渲染和生命周期限制仍需考虑。未访问项目、编辑器、软件包或游戏，也未独立运行测试。

标签: `Godot` · `MCP` · `Runtime testing` · `Editor tooling`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/Erodenn/godot-mcp-runtime/tree/3b8a4f311d29f96af166632e710429d072a1f372) · [Pinned README.md](https://github.com/Erodenn/godot-mcp-runtime/blob/3b8a4f311d29f96af166632e710429d072a1f372/README.md) · [Pinned LICENSE](https://github.com/Erodenn/godot-mcp-runtime/blob/3b8a4f311d29f96af166632e710429d072a1f372/LICENSE) · [Pinned package.json](https://github.com/Erodenn/godot-mcp-runtime/blob/3b8a4f311d29f96af166632e710429d072a1f372/package.json) · [Pinned index.ts](https://github.com/Erodenn/godot-mcp-runtime/blob/3b8a4f311d29f96af166632e710429d072a1f372/src/index.ts) · [Pinned server.ts](https://github.com/Erodenn/godot-mcp-runtime/blob/3b8a4f311d29f96af166632e710429d072a1f372/src/server.ts)

**[Godot MCP (shin2344234)](https://github.com/shin2344234/godot-mcp)**

固定 Node 包描述编辑器及无头模式；实际 GDScript 视口实现区分编辑器屏幕、切换后等待重试以及最后绘制纹理。编辑器截图不代表实际玩法，真实项目修改需要授权。未执行安装程序、编辑器、游戏、媒体或测试。

标签: `Godot` · `MCP` · `Viewport capture` · `Editor bridge`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/shin2344234/godot-mcp/tree/7a4cbad9babff3cd0e61809894f5272fe45c427f) · [Pinned README.md](https://github.com/shin2344234/godot-mcp/blob/7a4cbad9babff3cd0e61809894f5272fe45c427f/README.md) · [Pinned LICENSE](https://github.com/shin2344234/godot-mcp/blob/7a4cbad9babff3cd0e61809894f5272fe45c427f/LICENSE) · [Pinned package.json](https://github.com/shin2344234/godot-mcp/blob/7a4cbad9babff3cd0e61809894f5272fe45c427f/server/package.json) · [Pinned editor_view_ops.gd](https://github.com/shin2344234/godot-mcp/blob/7a4cbad9babff3cd0e61809894f5272fe45c427f/addons/godot_mcp/ops/editor_view_ops.gd)

**[Godot MCP Toolkit (NPGameDev)](https://github.com/NPGameDev/godot-mcp-toolkit)**

固定编辑器入口连接插件组合、初始引导、文件边界、自动加载注册及更新生命周期。作者架构说明区分编辑器与运行端，并描述签名更新；npm 桥独立分发，更新检查可能访问 GitHub。兼容性和操作数量来自作者描述。未访问插件、更新、项目、编辑器或运行环境。

标签: `Godot` · `MCP` · `Editor plugin` · `Runtime tools`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/NPGameDev/godot-mcp-toolkit/tree/3ae2d2d0c7ffca159bd1e67ffcb3e5d195018672) · [Pinned README.md](https://github.com/NPGameDev/godot-mcp-toolkit/blob/3ae2d2d0c7ffca159bd1e67ffcb3e5d195018672/README.md) · [Pinned LICENSE](https://github.com/NPGameDev/godot-mcp-toolkit/blob/3ae2d2d0c7ffca159bd1e67ffcb3e5d195018672/LICENSE) · [Pinned plugin.cfg](https://github.com/NPGameDev/godot-mcp-toolkit/blob/3ae2d2d0c7ffca159bd1e67ffcb3e5d195018672/addons/godot_mcp_toolkit/plugin.cfg) · [Pinned plugin.gd](https://github.com/NPGameDev/godot-mcp-toolkit/blob/3ae2d2d0c7ffca159bd1e67ffcb3e5d195018672/addons/godot_mcp_toolkit/plugin.gd) · [Pinned README.md](https://github.com/NPGameDev/godot-mcp-toolkit/blob/3ae2d2d0c7ffca159bd1e67ffcb3e5d195018672/docs/architecture/README.md)

**[Joshua Game Step MCP](https://github.com/tdotlab/joshua)**

固定 Python 入口与服务实现步进式 MCP 接口；单位测试明确不启动游戏或发送真实输入。时间模型依赖后端及目标的暂停或时钟行为，画面变化本身不是结果验证。仅适用于授权游戏；未执行系统进程、浏览器游戏、截图、输入、音频或测试。

标签: `MCP` · `Playtesting` · `Input stepping` · `Game observation`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/tdotlab/joshua/tree/a007d059f5755eb296574a031306383950b1fa38) · [Pinned README.md](https://github.com/tdotlab/joshua/blob/a007d059f5755eb296574a031306383950b1fa38/README.md) · [Pinned LICENSE](https://github.com/tdotlab/joshua/blob/a007d059f5755eb296574a031306383950b1fa38/LICENSE) · [Pinned serve.py](https://github.com/tdotlab/joshua/blob/a007d059f5755eb296574a031306383950b1fa38/src/serve.py) · [Pinned server.py](https://github.com/tdotlab/joshua/blob/a007d059f5755eb296574a031306383950b1fa38/src/joshua/server.py) · [Pinned test_unit.py](https://github.com/tdotlab/joshua/blob/a007d059f5755eb296574a031306383950b1fa38/tests/test_unit.py)

**[Gamebrew](https://github.com/ataberk-xyz/Gamebrew)**

固定 Node MCP 入口将请求转发给 Editor HTTP 桥，默认回环地址，也可通过环境配置端点。作者文档描述输入、场景检查、截图与 EditMode 测试；通用核心明确不包含游戏专属验收场景。可操控真实编辑器并改变状态；未安装、连接、测试或执行。

标签: `Unity` · `MCP` · `Playtesting` · `Scene inspection`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/ataberk-xyz/Gamebrew/tree/b2a39f607d80c534ef93160783d6aa4d14ff80d7) · [Pinned README.md](https://github.com/ataberk-xyz/Gamebrew/blob/b2a39f607d80c534ef93160783d6aa4d14ff80d7/README.md) · [Pinned LICENSE](https://github.com/ataberk-xyz/Gamebrew/blob/b2a39f607d80c534ef93160783d6aa4d14ff80d7/LICENSE) · [Pinned index.mjs](https://github.com/ataberk-xyz/Gamebrew/blob/b2a39f607d80c534ef93160783d6aa4d14ff80d7/mcp/src/index.mjs)

**[DCC Buddy for Godot Engine](https://github.com/dcc-mcp/dcc-mcp-godot)**

固定包和服务组合 Godot 主机调度、资源注册、就绪检查以及可选网关、遥测和检查点配置。CLI 提供工具域筛选及 token 生命周期；作者描述回环保护和插件完整性校验。Alpha 包；编辑器写入和连接需要授权，未安装、连接、访问 token 或运行游戏。

标签: `Godot` · `MCP` · `Editor tooling` · `Runtime inspection`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/dcc-mcp/dcc-mcp-godot/tree/87a680f04a8811a34e345f151fbfdaccdf051605) · [Pinned README.md](https://github.com/dcc-mcp/dcc-mcp-godot/blob/87a680f04a8811a34e345f151fbfdaccdf051605/README.md) · [Pinned LICENSE](https://github.com/dcc-mcp/dcc-mcp-godot/blob/87a680f04a8811a34e345f151fbfdaccdf051605/LICENSE) · [Pinned pyproject.toml](https://github.com/dcc-mcp/dcc-mcp-godot/blob/87a680f04a8811a34e345f151fbfdaccdf051605/pyproject.toml) · [Pinned server.py](https://github.com/dcc-mcp/dcc-mcp-godot/blob/87a680f04a8811a34e345f151fbfdaccdf051605/src/dcc_mcp_godot/server.py) · [Pinned cli.py](https://github.com/dcc-mcp/dcc-mcp-godot/blob/87a680f04a8811a34e345f151fbfdaccdf051605/src/dcc_mcp_godot/cli.py)

**[Godot AI Workbench](https://github.com/ZemDen/godot-ai-workbench)**

固定 EditorPlugin 在启用时挂载工作台和调试探针、添加运行探针 autoload，在退出时移除。作者介绍 Windows Go 服务、本地桥接、场景编辑、输入与截图。它会修改项目配置，需要用户控制安装，并非不可变外部观察器。未获取二进制、插件、凭据或连接运行时与编辑器。

标签: `Godot` · `MCP` · `Debugger` · `Playtesting`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/ZemDen/godot-ai-workbench/tree/6a8f91518624dfe3cb1356ffb269a4ac65a8ddde) · [Pinned README.md](https://github.com/ZemDen/godot-ai-workbench/blob/6a8f91518624dfe3cb1356ffb269a4ac65a8ddde/README.md) · [Pinned LICENSE](https://github.com/ZemDen/godot-ai-workbench/blob/6a8f91518624dfe3cb1356ffb269a4ac65a8ddde/LICENSE) · [Pinned plugin.gd](https://github.com/ZemDen/godot-ai-workbench/blob/6a8f91518624dfe3cb1356ffb269a4ac65a8ddde/client-godot/addons/godot_ai_workbench/plugin.gd)

**[Game Studio (danicat)](https://github.com/danicat/game-studio)**

固定启动器源码处理插件路径与进程/二进制启动配置；README 描述 WASM 试玩面板、逐帧审阅和可选供应商辅助精灵生成。本地构建和云 AI 功能要求不同；供应商凭据与发行包下载需另行授权。未获取二进制、API、音乐、视频、精灵、编辑器或运行时。

标签: `Ebitengine` · `Go` · `WebAssembly` · `Playtesting`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/danicat/game-studio/tree/c5658125fdc2f428cb6bbbe189b9ee257f9fb56e) · [Pinned README.md](https://github.com/danicat/game-studio/blob/c5658125fdc2f428cb6bbbe189b9ee257f9fb56e/README.md) · [Pinned LICENSE](https://github.com/danicat/game-studio/blob/c5658125fdc2f428cb6bbbe189b9ee257f9fb56e/LICENSE) · [Pinned launch.mjs](https://github.com/danicat/game-studio/blob/c5658125fdc2f428cb6bbbe189b9ee257f9fb56e/bin/launch.mjs)

**[Swallowtail](https://github.com/regiellis/godot-mcp-go)**

固定 Go 入口提供结构化输出、项目发现、超时及直接运行路由；GDScript 场景命令注册检查、创建、验证、运行和保存操作。作者区分场景 QA、会话报告与发布就绪状态。原名 godot-mcp-go；未复现引擎连接或 QA，未获取二进制或执行第三方代码。

标签: `Godot` · `CLI` · `MCP` · `Playtest`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/regiellis/godot-mcp-go/tree/2093a142061c4cc7e2b08bae1a990c8006918f0a) · [Pinned README.md](https://github.com/regiellis/godot-mcp-go/blob/2093a142061c4cc7e2b08bae1a990c8006918f0a/README.md) · [Pinned LICENSE](https://github.com/regiellis/godot-mcp-go/blob/2093a142061c4cc7e2b08bae1a990c8006918f0a/LICENSE) · [Pinned main.go](https://github.com/regiellis/godot-mcp-go/blob/2093a142061c4cc7e2b08bae1a990c8006918f0a/cmd/swallowtail/main.go) · [Pinned scene_commands.gd](https://github.com/regiellis/godot-mcp-go/blob/2093a142061c4cc7e2b08bae1a990c8006918f0a/project/addons/swallowtail/commands/scene_commands.gd)

**[Godot .NET MCP](https://github.com/LuoxuanLove/godot-dotnet-mcp)**

固定 dev 分支配置标识 1.3.0。EditorPlugin 与服务控制器包含显式服务接入、配置、生命周期与诊断报告。作者描述编辑器证据、C# 检查和运行截图；仅审阅开发源码，并非正式发布或独立安全兼容性测试。未安装、访问凭据或写入编辑器。

标签: `Godot` · `MCP` · `Editor tooling` · `C#`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/LuoxuanLove/godot-dotnet-mcp/tree/74bc3a75d8ea5e6c189fc70fe2ab715392231405) · [Pinned README.md](https://github.com/LuoxuanLove/godot-dotnet-mcp/blob/74bc3a75d8ea5e6c189fc70fe2ab715392231405/README.md) · [Pinned LICENSE](https://github.com/LuoxuanLove/godot-dotnet-mcp/blob/74bc3a75d8ea5e6c189fc70fe2ab715392231405/LICENSE) · [Pinned plugin.cfg](https://github.com/LuoxuanLove/godot-dotnet-mcp/blob/74bc3a75d8ea5e6c189fc70fe2ab715392231405/addons/godot_dotnet_mcp/plugin.cfg) · [Pinned plugin.gd](https://github.com/LuoxuanLove/godot-dotnet-mcp/blob/74bc3a75d8ea5e6c189fc70fe2ab715392231405/addons/godot_dotnet_mcp/plugin.gd) · [Pinned server_runtime_controller.gd](https://github.com/LuoxuanLove/godot-dotnet-mcp/blob/74bc3a75d8ea5e6c189fc70fe2ab715392231405/addons/godot_dotnet_mcp/plugin/runtime/server_runtime_controller.gd)

**[GDLI (Godot Agent CLI)](https://github.com/tibormester/godot-agent-cli)**

固定 0.6.1 插件及 JavaScript CLI 路由编辑器和运行命令，记录运行版本、会话元数据及跟踪隐私选项。作者描述独立启用的 Evolution 插件、冻结验收标准及本地基准夹具。仅审阅源码，未连接编辑器、访问跟踪数据、自主修改、安装二进制或运行基准。

标签: `Godot` · `CLI` · `MCP` · `Playtesting`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/tibormester/godot-agent-cli/tree/638dd7f2a9b82e8c60e048c74a5b85f54910216c) · [Pinned README.md](https://github.com/tibormester/godot-agent-cli/blob/638dd7f2a9b82e8c60e048c74a5b85f54910216c/README.md) · [Pinned LICENSE](https://github.com/tibormester/godot-agent-cli/blob/638dd7f2a9b82e8c60e048c74a5b85f54910216c/LICENSE) · [Pinned gdli.js](https://github.com/tibormester/godot-agent-cli/blob/638dd7f2a9b82e8c60e048c74a5b85f54910216c/addons/godot_agent_cli/cli/bin/gdli.js) · [Pinned plugin.cfg](https://github.com/tibormester/godot-agent-cli/blob/638dd7f2a9b82e8c60e048c74a5b85f54910216c/addons/godot_agent_cli/plugin.cfg)

**[Godot AI](https://github.com/hi-godot/godot-ai)**

固定 Python 4.6.8 与编辑器插件配置一致。FastMCP 服务注册领域工具与项目、会话资源，提供带工具目录摘要的能力认证状态探针，并包含遥测逻辑。作者描述安装及测试；未下载运行依赖、连接编辑器、启用遥测或独立验证安全兼容性。

标签: `Godot` · `MCP` · `Editor tooling` · `Python`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/hi-godot/godot-ai/tree/584e646cd614df0a50e2e69e4bae757d0951438f) · [Pinned project documentation](https://github.com/hi-godot/godot-ai/blob/584e646cd614df0a50e2e69e4bae757d0951438f/docs/README.md) · [Pinned LICENSE](https://github.com/hi-godot/godot-ai/blob/584e646cd614df0a50e2e69e4bae757d0951438f/LICENSE) · [Pinned pyproject.toml](https://github.com/hi-godot/godot-ai/blob/584e646cd614df0a50e2e69e4bae757d0951438f/pyproject.toml) · [Pinned server.py](https://github.com/hi-godot/godot-ai/blob/584e646cd614df0a50e2e69e4bae757d0951438f/src/godot_ai/server.py) · [Pinned plugin.cfg](https://github.com/hi-godot/godot-ai/blob/584e646cd614df0a50e2e69e4bae757d0951438f/plugin/addons/godot_ai/plugin.cfg)

**[Open Godot MCP](https://github.com/OneStepAt4time/open-godot-mcp)**

固定 Rust workspace 0.1.2 含到 Godot 的 JSON-RPC 请求路由及事件转发；GDScript WebSocket 服务处理请求。作者描述撤销重做和试玩功能。源码审阅不证明运行、安全或兼容性；未下载或运行可执行文件。

标签: `Godot` · `MCP` · `Rust` · `Editor tooling`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/OneStepAt4time/open-godot-mcp/tree/afbf1ed18efc268dca003c692bc3331e98125ba2) · [Pinned project documentation](https://github.com/OneStepAt4time/open-godot-mcp/blob/afbf1ed18efc268dca003c692bc3331e98125ba2/README.md) · [Pinned LICENSE](https://github.com/OneStepAt4time/open-godot-mcp/blob/afbf1ed18efc268dca003c692bc3331e98125ba2/LICENSE) · [Pinned Cargo.toml](https://github.com/OneStepAt4time/open-godot-mcp/blob/afbf1ed18efc268dca003c692bc3331e98125ba2/Cargo.toml) · [Pinned main.rs](https://github.com/OneStepAt4time/open-godot-mcp/blob/afbf1ed18efc268dca003c692bc3331e98125ba2/crates/mcp-server/src/main.rs) · [Pinned websocket_server.gd](https://github.com/OneStepAt4time/open-godot-mcp/blob/afbf1ed18efc268dca003c692bc3331e98125ba2/godot_plugin/addons/open_godot_mcp/websocket_server.gd)

**[godot-assistant](https://github.com/jmsansan/godot-assistant)**

固定 1.0.0 服务注册项目、场景、脚本、API、运行、视觉、资源及编辑器工具组。项目区分本地引擎或文件操作与依赖可选实时桥接的检查、截图。作者披露不等于独立运行结果；未安装、运行游戏或修改编辑器。

标签: `Godot` · `MCP` · `TypeScript` · `QA`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/jmsansan/godot-assistant/tree/f753ed17cefb6e305c7937979a1df3c026dd72bc) · [Pinned project documentation](https://github.com/jmsansan/godot-assistant/blob/f753ed17cefb6e305c7937979a1df3c026dd72bc/README.md) · [Pinned LICENSE](https://github.com/jmsansan/godot-assistant/blob/f753ed17cefb6e305c7937979a1df3c026dd72bc/LICENSE) · [Pinned package.json](https://github.com/jmsansan/godot-assistant/blob/f753ed17cefb6e305c7937979a1df3c026dd72bc/package.json) · [Pinned server.ts](https://github.com/jmsansan/godot-assistant/blob/f753ed17cefb6e305c7937979a1df3c026dd72bc/src/server.ts) · [Pinned index.ts](https://github.com/jmsansan/godot-assistant/blob/f753ed17cefb6e305c7937979a1df3c026dd72bc/src/index.ts)

**[Funplay MCP for Godot](https://github.com/FunplayAI/funplay-godot-mcp)**

固定 0.10.1 插件连接内嵌服务；GDScript HTTP 处理包含项目实例匹配、请求来源检查及身份认证函数。项目包括脚本执行能力，这不意味着安全有保证。作者描述场景自动化及视口捕获；未安装、启动服务、执行代码或独立测试安全性。

标签: `Godot` · `MCP` · `GDScript` · `Editor tooling`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/FunplayAI/funplay-godot-mcp/tree/ec595d2d9b3e664bf7d15064f140f121c07e7d97) · [Pinned project documentation](https://github.com/FunplayAI/funplay-godot-mcp/blob/ec595d2d9b3e664bf7d15064f140f121c07e7d97/README.md) · [Pinned LICENSE](https://github.com/FunplayAI/funplay-godot-mcp/blob/ec595d2d9b3e664bf7d15064f140f121c07e7d97/LICENSE) · [Pinned plugin.cfg](https://github.com/FunplayAI/funplay-godot-mcp/blob/ec595d2d9b3e664bf7d15064f140f121c07e7d97/addons/funplay_mcp/plugin.cfg) · [Pinned funplay_mcp_server.gd](https://github.com/FunplayAI/funplay-godot-mcp/blob/ec595d2d9b3e664bf7d15064f140f121c07e7d97/addons/funplay_mcp/core/funplay_mcp_server.gd) · [Pinned plugin.gd](https://github.com/FunplayAI/funplay-godot-mcp/blob/ec595d2d9b3e664bf7d15064f140f121c07e7d97/addons/funplay_mcp/plugin.gd)

**[AI Game Jam Starter](https://github.com/mkrn/ai-game-jam-starter)**

固定 1.0.0 私有项目模板导出相机、输入、物理与动画工具及 setup/update 循环。check 脚本解析参数、尝试临时 Vite 构建、检查资产路径并启发式检查未导入的引擎标识符；并非完整玩法验证器。作者另描述浏览器快照工具及教学流程。未安装模板、获取资产、媒体或运行游戏。

标签: `Three.js` · `Rapier` · `Template` · `QA`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/mkrn/ai-game-jam-starter/tree/73c08f1ee4cb56ca602751090a1e09cf70df88b2) · [Pinned project documentation](https://github.com/mkrn/ai-game-jam-starter/blob/73c08f1ee4cb56ca602751090a1e09cf70df88b2/README.md) · [Pinned LICENSE](https://github.com/mkrn/ai-game-jam-starter/blob/73c08f1ee4cb56ca602751090a1e09cf70df88b2/LICENSE) · [Pinned package.json](https://github.com/mkrn/ai-game-jam-starter/blob/73c08f1ee4cb56ca602751090a1e09cf70df88b2/package.json) · [Pinned check.mjs](https://github.com/mkrn/ai-game-jam-starter/blob/73c08f1ee4cb56ca602751090a1e09cf70df88b2/scripts/check.mjs) · [Pinned index.js](https://github.com/mkrn/ai-game-jam-starter/blob/73c08f1ee4cb56ca602751090a1e09cf70df88b2/src/engine/index.js)

**[Claude Code Gamedev Pipeline](https://github.com/Maimuzamilhu/claude-code-gamedev-pipeline)**

固定版本规划、编辑器连接和工单文档描述灰盒范围、编辑器测试、量化验收标准与批量回归复核。维护者报告用于恐怖游戏，未独立复现。MIT 涵盖软件与文档，仓库明确游戏截图、预告、横幅和标志保留权利。未安装、连接编辑器、执行游戏、获取音视频或验证运行依赖。

标签: `Agent Skills` · `Unity` · `Blender` · `Development workflow`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/Maimuzamilhu/claude-code-gamedev-pipeline/tree/11e05d710dbbeb11e50cd87050ce61f9e1e269a5) · [Pinned planning skill](https://github.com/Maimuzamilhu/claude-code-gamedev-pipeline/blob/11e05d710dbbeb11e50cd87050ce61f9e1e269a5/skills/gamedev-pipeline/SKILL.md) · [Pinned work-order skill](https://github.com/Maimuzamilhu/claude-code-gamedev-pipeline/blob/11e05d710dbbeb11e50cd87050ce61f9e1e269a5/skills/game-dev-work-orders/SKILL.md) · [Pinned editor skill](https://github.com/Maimuzamilhu/claude-code-gamedev-pipeline/blob/11e05d710dbbeb11e50cd87050ce61f9e1e269a5/skills/unity-editor-bridge/SKILL.md) · [Pinned LICENSE](https://github.com/Maimuzamilhu/claude-code-gamedev-pipeline/blob/11e05d710dbbeb11e50cd87050ce61f9e1e269a5/LICENSE)

**[WASD Engine Harness](https://github.com/WASDEngine/WASD-Engine)**

固定版本分支文档明确区分上游 DeepSeek Harness 和游戏开发专有包。固定游戏 MCP 包声明 1.3.4 及 GPL-3.0-only，并保留上游 MIT 署名。Godot 包文档描述管理式 LibGodot、每会话独立进程、截图、日志、GDScript 检查及有界游戏运行；游戏开发包组亦说明 Blender 与 Unreal 集成。桌面端需要单独下载运行时，账户服务、反馈遥测及第三方许可有独立边界。未安装、登录、付款、获取模型或媒体、运行引擎或验证运行依赖及功能。

标签: `Agent harness` · `Godot` · `Blender` · `Unreal Engine` · `MCP`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/WASDEngine/WASD-Engine/tree/c6327a5d95ad3f4609dbd4ef97790ca32493738b) · [Pinned fork maintenance and license notes](https://github.com/WASDEngine/WASD-Engine/blob/c6327a5d95ad3f4609dbd4ef97790ca32493738b/wasdengine/FORK.md) · [Pinned game development packages](https://github.com/WASDEngine/WASD-Engine/blob/c6327a5d95ad3f4609dbd4ef97790ca32493738b/packages/gamedev/README.md) · [Pinned game MCP package manifest](https://github.com/WASDEngine/WASD-Engine/blob/c6327a5d95ad3f4609dbd4ef97790ca32493738b/packages/gamedev/game-mcp/package.json) · [Pinned Godot package documentation](https://github.com/WASDEngine/WASD-Engine/blob/c6327a5d95ad3f4609dbd4ef97790ca32493738b/packages/gamedev/godot/README.md) · [Pinned GPL-3.0 license](https://github.com/WASDEngine/WASD-Engine/blob/c6327a5d95ad3f4609dbd4ef97790ca32493738b/LICENSE)

**[ref2game-godot](https://github.com/nik48rus/ref2game-godot)**

固定版本分支将上游 2D WebGL 引擎替换为 Blender 网格、骨骼及动作制作和 Godot 4.7 游戏模板。审阅的 QA 脚本以固定帧率捕获指定视口状态、采样骨骼位置并估算着地脚部移动，还调用游戏专有 QA 钩子。这是实现和作者文档证据，并非经验证的指标或独立运行。MIT 保留 studioigor 署名；生成器、引擎和媒体权利独立。未安装、执行、访问媒体或使用外部 AI。

标签: `Claude Code` · `Godot` · `Blender` · `GLB` · `Game QA`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/nik48rus/ref2game-godot/tree/07f64b788255bf0605cbb6117b84dc1bdf0bb97b) · [Pinned project documentation](https://github.com/nik48rus/ref2game-godot/blob/07f64b788255bf0605cbb6117b84dc1bdf0bb97b/README.md) · [Pinned fork changes](https://github.com/nik48rus/ref2game-godot/blob/07f64b788255bf0605cbb6117b84dc1bdf0bb97b/CHANGES.md) · [Pinned MIT license](https://github.com/nik48rus/ref2game-godot/blob/07f64b788255bf0605cbb6117b84dc1bdf0bb97b/LICENSE) · [Pinned implementation](https://github.com/nik48rus/ref2game-godot/blob/07f64b788255bf0605cbb6117b84dc1bdf0bb97b/templates/godot/game/qa.gd)

**[Godot MCP (Vollkorn Games)](https://github.com/Vollkorn-Games/godot-mcp)**

固定 README 区分此分支与 Coding-Solo 上游，并记录持久 TCP 桥接、输入和视口检查、状态快照及测试序列。审阅的测试处理器检查项目和 GUT 路径，以超时调用无头 Godot 并解析测试输出；回退解析不是独立测试通过的证明。包保留上游包身份与 MIT 许可署名。未独立验证工具数量或测试覆盖，未安装、执行或访问游戏媒体。

标签: `Godot` · `MCP` · `TypeScript` · `GUT` · `Playtesting`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/Vollkorn-Games/godot-mcp/tree/632530638448ea3e79394fbf74e9a5c92c4b67e5) · [Pinned project documentation](https://github.com/Vollkorn-Games/godot-mcp/blob/632530638448ea3e79394fbf74e9a5c92c4b67e5/README.md) · [固定版本的包清单](https://github.com/Vollkorn-Games/godot-mcp/blob/632530638448ea3e79394fbf74e9a5c92c4b67e5/package.json) · [Pinned MIT license](https://github.com/Vollkorn-Games/godot-mcp/blob/632530638448ea3e79394fbf74e9a5c92c4b67e5/LICENSE) · [Pinned implementation](https://github.com/Vollkorn-Games/godot-mcp/blob/632530638448ea3e79394fbf74e9a5c92c4b67e5/src/handlers/test-handlers.ts)

**[Game MCP (xthenyo)](https://github.com/xthenyo/game-mcp)**

固定仓库包清单声明 game-mcp 1.0.2 和 MIT。模板描述设计文档优先工作流及规划、工程、美术和 QA 角色；审阅的 Python MCP 任务实现检测相似标题、报告文件重叠、检查认领角色及依赖条件并要求完成前自审。文件冲突会被报告，而非全部阻止。可选供应商凭据及素材生成的能力和权利独立。未安装、访问凭据、执行或生成游戏及媒体。

标签: `Claude Code` · `Unity` · `MCP` · `Multi-agent` · `Project scaffolding`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/xthenyo/game-mcp/tree/adb704be3edbdd34a01f7a7713a243edb731b16d) · [Pinned project documentation](https://github.com/xthenyo/game-mcp/blob/adb704be3edbdd34a01f7a7713a243edb731b16d/README.md) · [固定版本的包清单](https://github.com/xthenyo/game-mcp/blob/adb704be3edbdd34a01f7a7713a243edb731b16d/package.json) · [Pinned MIT license](https://github.com/xthenyo/game-mcp/blob/adb704be3edbdd34a01f7a7713a243edb731b16d/LICENSE) · [Pinned implementation](https://github.com/xthenyo/game-mcp/blob/adb704be3edbdd34a01f7a7713a243edb731b16d/templates/common/src/game_mcp/mcp_team/tools/tasks.py)

**[UnrealAgentPlayer](https://github.com/ImagineTheGames/UnrealAgentPlayer)**

固定作者文档说明编辑器内试玩控制、输入注入、状态与日志读取、截图及项目自定义测试辅助功能。审阅的契约实现从插件头文件导出预期工具签名并与编译后的 Remote Control 暴露能力比较，包括缺失参数；证据缺失为未知而非最新。作者记录仅 Windows 经测试及版本偏差限制。MIT 署名为 Rei Vieira / Imagine Games, LLC。未访问编辑器、运行时、凭据或游戏素材，作者运行声明未独立验证。

标签: `Unreal Engine` · `MCP` · `Playtesting` · `Contract checks` · `Python`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/ImagineTheGames/UnrealAgentPlayer/tree/abac3d67db7b5fbe348e356afc4a3b1a5d612494) · [Pinned project documentation](https://github.com/ImagineTheGames/UnrealAgentPlayer/blob/abac3d67db7b5fbe348e356afc4a3b1a5d612494/README.md) · [Pinned repository license](https://github.com/ImagineTheGames/UnrealAgentPlayer/blob/abac3d67db7b5fbe348e356afc4a3b1a5d612494/LICENSE) · [Pinned implementation](https://github.com/ImagineTheGames/UnrealAgentPlayer/blob/abac3d67db7b5fbe348e356afc4a3b1a5d612494/docs/capabilities.md) · [Pinned implementation](https://github.com/ImagineTheGames/UnrealAgentPlayer/blob/abac3d67db7b5fbe348e356afc4a3b1a5d612494/mcp-server/src/unreal_agent_player/contract.py)

**[Unity Open MCP (Alexey Perov)](https://github.com/AlexeyPerov/Unity-Open-MCP)**

固定 MCP 服务包声明 unity-open-mcp 1.7.2 和 MIT。文档区分在线、批处理及离线路由，注明依赖 uGUI 的能力、Unity 6 设备能力及受控玩家存档恢复。审阅的回放实现无需模型，按路径和标签重放目标，检查屏幕期待、可选视觉差异及控制台错误，并报告漂移、重试结果和时限。无独立测试、安全保证、凭据操作、安装或编辑器执行。

标签: `Unity` · `MCP` · `Playtesting` · `Replay` · `TypeScript`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/AlexeyPerov/Unity-Open-MCP/tree/f8d5536689154793ee0d884acce4e3716a367f57) · [Pinned project documentation](https://github.com/AlexeyPerov/Unity-Open-MCP/blob/f8d5536689154793ee0d884acce4e3716a367f57/README.md) · [Pinned repository license](https://github.com/AlexeyPerov/Unity-Open-MCP/blob/f8d5536689154793ee0d884acce4e3716a367f57/LICENSE) · [Pinned implementation](https://github.com/AlexeyPerov/Unity-Open-MCP/blob/f8d5536689154793ee0d884acce4e3716a367f57/mcp-server/package.json) · [Pinned implementation](https://github.com/AlexeyPerov/Unity-Open-MCP/blob/f8d5536689154793ee0d884acce4e3716a367f57/docs/api/playtest.md) · [Pinned implementation](https://github.com/AlexeyPerov/Unity-Open-MCP/blob/f8d5536689154793ee0d884acce4e3716a367f57/mcp-server/src/playtest/replay.ts)

**[Unreal MCP (Ivan Murzak)](https://github.com/IvanMurzak/Unreal-MCP)**

固定架构文档描述 C++ 编辑器插件、管理式 .NET 边车、云端或自托管连接及用于编辑和观察的动态工具注册。审阅的 ProxyTool 源码接受运行时工具模式并经边车分派调用；工具可见性并不是权限边界。根许可为 Apache-2.0；固定第三方声明明确 RQL 与 Code-Exec 采用 PolyForm Shield 1.0.0 而非 Apache-2.0，捆绑组件具有独立条款。不作全面开源声明，未登录、访问 Fab、安装、执行、验证引擎或基准及操作凭据。

标签: `Unreal Engine` · `MCP` · `Blueprints` · `C++` · `Editor automation`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/IvanMurzak/Unreal-MCP/tree/e5636e5c201ccd59af0d6e3ab6d2a782b80a372d) · [Pinned project documentation](https://github.com/IvanMurzak/Unreal-MCP/blob/e5636e5c201ccd59af0d6e3ab6d2a782b80a372d/README.md) · [Pinned repository license](https://github.com/IvanMurzak/Unreal-MCP/blob/e5636e5c201ccd59af0d6e3ab6d2a782b80a372d/LICENSE) · [Pinned implementation](https://github.com/IvanMurzak/Unreal-MCP/blob/e5636e5c201ccd59af0d6e3ab6d2a782b80a372d/docs/ARCHITECTURE.md) · [Pinned implementation](https://github.com/IvanMurzak/Unreal-MCP/blob/e5636e5c201ccd59af0d6e3ab6d2a782b80a372d/bridge/src/Tools/ProxyTool.cs) · [Pinned implementation](https://github.com/IvanMurzak/Unreal-MCP/blob/e5636e5c201ccd59af0d6e3ab6d2a782b80a372d/UnrealMCP/ThirdPartyNotices.txt)

**[AutoPlay QA](https://github.com/ShaunNYC/autoplay-qa)**

固定 Python 包版本 0.1.0 和 MIT 许可表明该原型经 Nebius 使用 Nemotron；审阅的报告实现加载记录事件、索引测试步骤及压缩转换与观察证据，文档描述回放与开发者审阅。模型服务和游戏特定适配器另有要求；社区持续学习是目标而非独立验证的质量改进。未访问账号、模型服务、安装、游戏运行时或音视频。

标签: `Game QA` · `Replay` · `Evidence` · `Python` · `AI agents`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/ShaunNYC/autoplay-qa/tree/0ebfbc77e5de4da11f655c5248bb2e06067ee741) · [Pinned project documentation](https://github.com/ShaunNYC/autoplay-qa/blob/0ebfbc77e5de4da11f655c5248bb2e06067ee741/README.md) · [Pinned repository license](https://github.com/ShaunNYC/autoplay-qa/blob/0ebfbc77e5de4da11f655c5248bb2e06067ee741/LICENSE) · [Pinned implementation](https://github.com/ShaunNYC/autoplay-qa/blob/0ebfbc77e5de4da11f655c5248bb2e06067ee741/pyproject.toml) · [Pinned implementation](https://github.com/ShaunNYC/autoplay-qa/blob/0ebfbc77e5de4da11f655c5248bb2e06067ee741/autoplay_qa/reporting.py)

**[OpenClaw Unity Plugin](https://github.com/TomLeeLive/openclaw-unity-plugin)**

固定包版本为 1.7.0；根许可 Apache-2.0，README 的 MIT 徽章已过时。作者注明目标 Unity 2021.3+，仅测试 Unity 6.3，并指出旧输入系统的游戏内模拟输入限制。该工具具有修改项目能力；审阅的测试指南描述编辑器与 UI 自动化，并不代表独立功能或安全评估。未安装、执行编辑器、连接服务、访问凭据或游戏素材。

标签: `Unity` · `MCP` · `Editor automation` · `UI testing` · `Game development`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/TomLeeLive/openclaw-unity-plugin/tree/b00c8116468bd3f4fd93c22fa057e536def95992) · [Pinned project documentation](https://github.com/TomLeeLive/openclaw-unity-plugin/blob/b00c8116468bd3f4fd93c22fa057e536def95992/README.md) · [Pinned repository license](https://github.com/TomLeeLive/openclaw-unity-plugin/blob/b00c8116468bd3f4fd93c22fa057e536def95992/LICENSE) · [固定版本的包清单](https://github.com/TomLeeLive/openclaw-unity-plugin/blob/b00c8116468bd3f4fd93c22fa057e536def95992/package.json) · [Pinned implementation](https://github.com/TomLeeLive/openclaw-unity-plugin/blob/b00c8116468bd3f4fd93c22fa057e536def95992/Documentation~/TESTING.md)

**[Godot MCP Bridge](https://github.com/TomasLucasUTN/godot-mcp-bridge)**

固定仓库是 Tomer Yud 的 Godot MCP 的实质性分叉，MIT 许可保留双方署名。文档描述编辑器撤销、有界场景读取、文件操作限制及不同版本的重启行为；作者测试记录涉及 Godot 4.5/4.7，C# 支持限于脚手架。未独立验证功能或安全性，未安装、执行编辑器或访问凭据。

标签: `Godot` · `MCP` · `Editor automation` · `Scene inspection`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/TomasLucasUTN/godot-mcp-bridge/tree/dcaed680bc3bb696fd423ad7a1ddadc94d4e019c) · [Pinned project documentation](https://github.com/TomasLucasUTN/godot-mcp-bridge/blob/dcaed680bc3bb696fd423ad7a1ddadc94d4e019c/README.md) · [Pinned repository license](https://github.com/TomasLucasUTN/godot-mcp-bridge/blob/dcaed680bc3bb696fd423ad7a1ddadc94d4e019c/LICENSE) · [Pinned implementation](https://github.com/TomasLucasUTN/godot-mcp-bridge/blob/dcaed680bc3bb696fd423ad7a1ddadc94d4e019c/TESTING.md) · [Pinned implementation](https://github.com/TomasLucasUTN/godot-mcp-bridge/blob/dcaed680bc3bb696fd423ad7a1ddadc94d4e019c/CHANGELOG.md)

**[OpenClaw Unreal Plugin](https://github.com/TomLeeLive/openclaw-unreal-plugin)**

固定插件描述文件声明版本 1.4.0，README 版本信息已过时；根许可 Apache-2.0。作者文档描述编辑器检查及具备项目修改能力的工具，所述访问边界不等于独立安全评估。未安装、运行编辑器、连接服务或访问凭据和游戏资产。

标签: `Unreal Engine` · `MCP` · `Editor automation` · `Scene inspection`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/TomLeeLive/openclaw-unreal-plugin/tree/66e33b232884a3c1b0e71fcd1ff751a90d4d1f78) · [Pinned project documentation](https://github.com/TomLeeLive/openclaw-unreal-plugin/blob/66e33b232884a3c1b0e71fcd1ff751a90d4d1f78/README.md) · [Pinned repository license](https://github.com/TomLeeLive/openclaw-unreal-plugin/blob/66e33b232884a3c1b0e71fcd1ff751a90d4d1f78/LICENSE) · [Pinned implementation](https://github.com/TomLeeLive/openclaw-unreal-plugin/blob/66e33b232884a3c1b0e71fcd1ff751a90d4d1f78/OpenClaw.uplugin)

**[OpenClaw Godot Plugin](https://github.com/TomLeeLive/openclaw-godot-plugin)**

固定变更日志记录 1.4.0，根许可 Apache-2.0，与 README 的 MIT 徽章不一致。作者文档描述仅在 Godot 4.6-stable 测试的 beta 版本，涉及编辑器与运行时控制，修改项目的能力需要适当权限。未独立验证功能或安全性，未安装、运行编辑器或游戏、连接服务或访问凭据。

标签: `Godot` · `MCP` · `Editor automation` · `Runtime inspection`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/TomLeeLive/openclaw-godot-plugin/tree/228a8d1c37753836de299f40671692787d513a9f) · [Pinned project documentation](https://github.com/TomLeeLive/openclaw-godot-plugin/blob/228a8d1c37753836de299f40671692787d513a9f/README.md) · [Pinned repository license](https://github.com/TomLeeLive/openclaw-godot-plugin/blob/228a8d1c37753836de299f40671692787d513a9f/LICENSE) · [Pinned implementation](https://github.com/TomLeeLive/openclaw-godot-plugin/blob/228a8d1c37753836de299f40671692787d513a9f/CHANGELOG.md)

**[AnvilMcp](https://github.com/dannroda/anvil-mcp)**

固定 MIT 仓库文档要求 Godot 4.7 或更新版本，与 ForgeAgent 配合开发。紧凑工具表及受限代码模式文档描述逐工具权限，同时注明执行限制、此前成功调用不自动回滚且没有内存上限。涉及项目修改的能力需要可信流程；文档中的边界及测试声明不等于独立安全或运行评估。未安装或执行。

标签: `Godot` · `MCP` · `Editor automation` · `Regression testing`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/dannroda/anvil-mcp/tree/61ad1c0202ca20ba9fed50602fd7b19e14a6c43e) · [Pinned project documentation](https://github.com/dannroda/anvil-mcp/blob/61ad1c0202ca20ba9fed50602fd7b19e14a6c43e/README.md) · [Pinned repository license](https://github.com/dannroda/anvil-mcp/blob/61ad1c0202ca20ba9fed50602fd7b19e14a6c43e/LICENSE) · [Pinned implementation](https://github.com/dannroda/anvil-mcp/blob/61ad1c0202ca20ba9fed50602fd7b19e14a6c43e/docs/Editor-tools.md)

**[Conduit MCP](https://github.com/Advik-B/ConduitMCP)**

固定 MIT 源码文档要求 Godot 4.4+，作者在 4.7.1 测试，描述编辑器撤销式修改、运行观察及调试流程。API 差异文档区分编辑器与游戏集成、类型值支持及仍需引擎的验收检查。工具具备高影响能力；所述发布版本边界与作者测试未经独立认证。未获取示例场景、录屏、编辑器、安装包或凭据。

标签: `Godot` · `Rust` · `GDExtension` · `MCP` · `Runtime inspection`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/Advik-B/ConduitMCP/tree/95ffe2126ec95489cfe8eb5d07109a92b323383c) · [Pinned project documentation](https://github.com/Advik-B/ConduitMCP/blob/95ffe2126ec95489cfe8eb5d07109a92b323383c/README.md) · [Pinned repository license](https://github.com/Advik-B/ConduitMCP/blob/95ffe2126ec95489cfe8eb5d07109a92b323383c/LICENSE) · [Pinned implementation](https://github.com/Advik-B/ConduitMCP/blob/95ffe2126ec95489cfe8eb5d07109a92b323383c/docs/api-gaps.md)

**[Godot MCP Toolkit](https://github.com/GerhardBotha97/godot-mcp-toolkit)**

固定 MIT 变更日志记录 0.3.0、结果大小限制、运行监控及断言。作者报告 24 类 179 个工具及实际项目分类测试，曾修复信号监控缺陷。README 明确某些修改不能撤销，存在任意脚本能力，逐工具权限注解尚未实现。作者测试不代表独立验证或安全保证。未安装、运行或访问凭据。

标签: `Godot` · `MCP` · `Runtime inspection` · `Game QA` · `Profiling`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/GerhardBotha97/godot-mcp-toolkit/tree/763b6fd56aa77283c1ba9ace69193605dda31b62) · [Pinned project documentation](https://github.com/GerhardBotha97/godot-mcp-toolkit/blob/763b6fd56aa77283c1ba9ace69193605dda31b62/README.md) · [Pinned repository license](https://github.com/GerhardBotha97/godot-mcp-toolkit/blob/763b6fd56aa77283c1ba9ace69193605dda31b62/LICENSE) · [Pinned implementation](https://github.com/GerhardBotha97/godot-mcp-toolkit/blob/763b6fd56aa77283c1ba9ace69193605dda31b62/CHANGELOG.md)

**[Codex Game Studios](https://github.com/WebWork-rrs/Codex-Game-Studios)**

固定 MIT 源码及署名明确 Donchitos 是原框架作者，WebWork-rrs 维护 Codex 改编。转换器源码将上游命令与角色约定映射到 Codex 项目技能，保留来源和生成副本关系。属于可复用流程模板，不是完整游戏；兼容性、自动化及引擎支持未独立测试，未执行脚本或使用凭据。

标签: `Codex` · `Game development workflow` · `Godot` · `Unity` · `Unreal Engine`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/WebWork-rrs/Codex-Game-Studios/tree/8d1a915d1d230bfb687f38cabfa48374e369a51b) · [Pinned project documentation](https://github.com/WebWork-rrs/Codex-Game-Studios/blob/8d1a915d1d230bfb687f38cabfa48374e369a51b/README.md) · [Pinned implementation](https://github.com/WebWork-rrs/Codex-Game-Studios/blob/8d1a915d1d230bfb687f38cabfa48374e369a51b/CODEX.md) · [Pinned implementation](https://github.com/WebWork-rrs/Codex-Game-Studios/blob/8d1a915d1d230bfb687f38cabfa48374e369a51b/CREDITS.md) · [Pinned repository license](https://github.com/WebWork-rrs/Codex-Game-Studios/blob/8d1a915d1d230bfb687f38cabfa48374e369a51b/LICENSE) · [Pinned implementation](https://github.com/WebWork-rrs/Codex-Game-Studios/blob/8d1a915d1d230bfb687f38cabfa48374e369a51b/tools/codex/convert.py)

**[Three.js Editor MCP](https://github.com/creativedswork/threejs-editor-mcp)**

固定 MIT 文档描述 0.2.0 的 DeepSeek Harness 工作区和版本感知隔离 iframe；威胁模型假定本地服务及操作系统用户可信。文档中的路径校验与 CSP 限制不代表独立安全认证。未执行代码或项目。

标签: `Three.js` · `MCP` · `Editor` · `Runtime inspection`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/creativedswork/threejs-editor-mcp/tree/f88366cd6d4fde5b475b74a3f4933657f845159f) · [Pinned project documentation](https://github.com/creativedswork/threejs-editor-mcp/blob/f88366cd6d4fde5b475b74a3f4933657f845159f/README.md) · [Pinned repository license](https://github.com/creativedswork/threejs-editor-mcp/blob/f88366cd6d4fde5b475b74a3f4933657f845159f/LICENSE) · [Pinned implementation](https://github.com/creativedswork/threejs-editor-mcp/blob/f88366cd6d4fde5b475b74a3f4933657f845159f/SECURITY.md)

**[Open Game Studio](https://github.com/GrinZero/open-game-studio)**

固定 Alpha README 区分已有工作流与尚未完成的内建服务、自动扫描和引擎验证 worker。根许可证明确工作台为 MIT，Monster 模块及生成技能为 AGPL-3.0-only，上游权利另行适用。并非整个仓库均为 MIT，亦非已认证端到端制作系统。未安装、登录或生成资产。

标签: `Codex` · `Asset provenance` · `Production workflow` · `Versioning`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/GrinZero/open-game-studio/tree/4bb43a25fa045bfea835d8c3c972bdf31eb5f5e3) · [Pinned project documentation](https://github.com/GrinZero/open-game-studio/blob/4bb43a25fa045bfea835d8c3c972bdf31eb5f5e3/README.md) · [Pinned repository license](https://github.com/GrinZero/open-game-studio/blob/4bb43a25fa045bfea835d8c3c972bdf31eb5f5e3/LICENSE) · [Pinned implementation](https://github.com/GrinZero/open-game-studio/blob/4bb43a25fa045bfea835d8c3c972bdf31eb5f5e3/packages/monster/LICENSING.md)

**[Godot MCP (zeegzoog)](https://github.com/zeegzoog/godot-mcp)**

固定 MIT README 与安全文档描述仅本机通信、令牌认证、项目路径限制和可撤销的节点编辑；这些是作者记录的控制措施，非独立安全审计。编辑器脚本与项目构建可能执行项目代码；未安装、运行编辑器、游戏或网络服务。

标签: `Godot` · `MCP` · `Editor automation` · `Game development`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/zeegzoog/godot-mcp/tree/59676d069e0fda268f122b87aba42907283520eb) · [Pinned project documentation](https://github.com/zeegzoog/godot-mcp/blob/59676d069e0fda268f122b87aba42907283520eb/README.md) · [Pinned repository license](https://github.com/zeegzoog/godot-mcp/blob/59676d069e0fda268f122b87aba42907283520eb/LICENSE) · [Pinned additional source](https://github.com/zeegzoog/godot-mcp/blob/59676d069e0fda268f122b87aba42907283520eb/docs/security.md)

**[Godot MCP Bridge (AkiraZ1)](https://github.com/AkiraZ1/godot-mcp)**

固定 MIT 包清单标明 godot-mcp-bridge 1.1.1。README 说明本机 TCP 连接、编辑改动不进入撤销历史、缺少 LSP 诊断及无头截图局限。启动检查不等同完整静态分析；未安装、执行项目或独立安全及运行验证。

标签: `Godot` · `MCP` · `Editor automation` · `Game development`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/AkiraZ1/godot-mcp/tree/e7d18035899363941ec744da3c8db10e65f4c231) · [Pinned project documentation](https://github.com/AkiraZ1/godot-mcp/blob/e7d18035899363941ec744da3c8db10e65f4c231/README.md) · [Pinned repository license](https://github.com/AkiraZ1/godot-mcp/blob/e7d18035899363941ec744da3c8db10e65f4c231/LICENSE) · [Pinned additional source](https://github.com/AkiraZ1/godot-mcp/blob/e7d18035899363941ec744da3c8db10e65f4c231/server/package.json)

**[Godot AI MCP (Event Horizon Studio)](https://github.com/event-horizon-studio/godot-ai-mcp)**

固定 MIT NPM 清单标明版本 1.1.0 及 Node 18+；README 描述编辑器上下文中的直接代码执行，以及节点编辑撤销重做支持。任意编辑器代码具有本地进程权限，仅宜在可信隔离项目评估；未安装或独立验证运行、安全、撤销或游戏表现。

标签: `Godot` · `MCP` · `Editor automation` · `Game development`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/event-horizon-studio/godot-ai-mcp/tree/d4775f5a596605f75cf7d6c283e9184ac2d55c89) · [Pinned project documentation](https://github.com/event-horizon-studio/godot-ai-mcp/blob/d4775f5a596605f75cf7d6c283e9184ac2d55c89/README.md) · [Pinned repository license](https://github.com/event-horizon-studio/godot-ai-mcp/blob/d4775f5a596605f75cf7d6c283e9184ac2d55c89/LICENSE) · [Pinned additional source](https://github.com/event-horizon-studio/godot-ai-mcp/blob/d4775f5a596605f75cf7d6c283e9184ac2d55c89/mcp-server/package.json)

**[Godot MCP (rackrot)](https://github.com/rackrot/godot-mcp)**

固定 0.1.1 插件源码连接编辑器工具、生成请求令牌并启动本地 HTTP 服务。文档区分未保存场景和磁盘文件，且 Godot 退出码为零时仍需检查错误诊断；作者安装流程要求 Linux/macOS 与 GNU timeout。编辑器操作及构建可能执行项目代码。根许可 MIT；未独立审计安全、安装或运行。

标签: `Godot` · `MCP` · `Editor automation` · `Game development`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/rackrot/godot-mcp/tree/cf5dfbadb1e661f8f1fb6190829d9e363288ebc4) · [Pinned README.md](https://github.com/rackrot/godot-mcp/blob/cf5dfbadb1e661f8f1fb6190829d9e363288ebc4/README.md) · [Pinned LICENSE](https://github.com/rackrot/godot-mcp/blob/cf5dfbadb1e661f8f1fb6190829d9e363288ebc4/LICENSE) · [Pinned addons/godot_mcp/plugin.cfg](https://github.com/rackrot/godot-mcp/blob/cf5dfbadb1e661f8f1fb6190829d9e363288ebc4/addons/godot_mcp/plugin.cfg) · [Pinned addons/godot_mcp/plugin.gd](https://github.com/rackrot/godot-mcp/blob/cf5dfbadb1e661f8f1fb6190829d9e363288ebc4/addons/godot_mcp/plugin.gd) · [Pinned addons/godot_mcp/SKILL.md](https://github.com/rackrot/godot-mcp/blob/cf5dfbadb1e661f8f1fb6190829d9e363288ebc4/addons/godot_mcp/SKILL.md)

**[GamED.AI](https://github.com/ShivenA99/GamED-AI)**

固定 2.0.0 前后端入口文件与六阶段 LangGraph 架构文档配套。作者描述 15 类机制和 50 个静态示例，完整生成需 API 密钥；验证指标仅为作者评估，不证明独立游戏品质或普适校验。根许可 MIT，生成素材和外部模型条款独立。未安装、调用外部模型、运行游戏或下载数据及素材。

标签: `Educational games` · `Game generation` · `Multi-agent workflow` · `Quality gates`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/ShivenA99/GamED-AI/tree/41b66882cabba3ff0b82a8d935c5e47fe101cf63) · [Pinned README.md](https://github.com/ShivenA99/GamED-AI/blob/41b66882cabba3ff0b82a8d935c5e47fe101cf63/README.md) · [Pinned LICENSE](https://github.com/ShivenA99/GamED-AI/blob/41b66882cabba3ff0b82a8d935c5e47fe101cf63/LICENSE) · [Pinned docs/ARCHITECTURE.md](https://github.com/ShivenA99/GamED-AI/blob/41b66882cabba3ff0b82a8d935c5e47fe101cf63/docs/ARCHITECTURE.md) · [Pinned backend/app/main.py](https://github.com/ShivenA99/GamED-AI/blob/41b66882cabba3ff0b82a8d935c5e47fe101cf63/backend/app/main.py) · [Pinned frontend/package.json](https://github.com/ShivenA99/GamED-AI/blob/41b66882cabba3ff0b82a8d935c5e47fe101cf63/frontend/package.json) · [Associated research paper](https://arxiv.org/abs/2604.23947) · [Author-described demo collection (not independently run)](https://ShivenA99.github.io/GamED-AI/)

**[Godot Runtime Bridge (Aesthetic Engine)](https://github.com/Aesthetic-Engine/godot-runtime-bridge)**

固定插件配置为 2.1.0；取证包源码分类证据文件，验证源码检查报告和契约结构。作者文档说明取证任务需要完整仓库，截图需要真实渲染上下文。运行证据不等于玩法正确或体验质量。根许可 MIT；未独立审计安全、安装或运行智能体、游戏及任务。

标签: `Godot` · `MCP` · `Runtime validation` · `Regression evidence`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/Aesthetic-Engine/godot-runtime-bridge/tree/defe486ac6fd229a65ce74f5eb06bfb3f111da2a) · [Pinned README.md](https://github.com/Aesthetic-Engine/godot-runtime-bridge/blob/defe486ac6fd229a65ce74f5eb06bfb3f111da2a/README.md) · [Pinned LICENSE](https://github.com/Aesthetic-Engine/godot-runtime-bridge/blob/defe486ac6fd229a65ce74f5eb06bfb3f111da2a/LICENSE) · [Pinned addons/godot-runtime-bridge/plugin.cfg](https://github.com/Aesthetic-Engine/godot-runtime-bridge/blob/defe486ac6fd229a65ce74f5eb06bfb3f111da2a/addons/godot-runtime-bridge/plugin.cfg) · [Pinned cli/lib/proof_bundle.mjs](https://github.com/Aesthetic-Engine/godot-runtime-bridge/blob/defe486ac6fd229a65ce74f5eb06bfb3f111da2a/cli/lib/proof_bundle.mjs) · [Pinned tools/verify_grb2_product_shape.mjs](https://github.com/Aesthetic-Engine/godot-runtime-bridge/blob/defe486ac6fd229a65ce74f5eb06bfb3f111da2a/tools/verify_grb2_product_shape.mjs)

**[Godot MCP Server (Alex Meckes)](https://github.com/alexmeckes/godot-mcp)**

固定 Node 包 @genai-gametools/godot-mcp 0.2.0、可选桥接插件 0.1.0，服务入口源码包含场景、脚本及资源工具注册、编辑器集成和本地 HTTP 校验辅助。文档区分文件编辑与编辑器实时输入及截图。根许可 MIT；未独立核实工具数量、安全、安装或引擎运行。

标签: `Godot` · `MCP` · `Editor automation` · `Game development`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/alexmeckes/godot-mcp/tree/6a10531695da7cf3be4f06962bf3c0c584ecdff4) · [Pinned README.md](https://github.com/alexmeckes/godot-mcp/blob/6a10531695da7cf3be4f06962bf3c0c584ecdff4/README.md) · [Pinned LICENSE](https://github.com/alexmeckes/godot-mcp/blob/6a10531695da7cf3be4f06962bf3c0c584ecdff4/LICENSE) · [Pinned package.json](https://github.com/alexmeckes/godot-mcp/blob/6a10531695da7cf3be4f06962bf3c0c584ecdff4/package.json) · [Pinned addons/godot_ai_bridge/plugin.cfg](https://github.com/alexmeckes/godot-mcp/blob/6a10531695da7cf3be4f06962bf3c0c584ecdff4/addons/godot_ai_bridge/plugin.cfg) · [Pinned src/index.ts](https://github.com/alexmeckes/godot-mcp/blob/6a10531695da7cf3be4f06962bf3c0c584ecdff4/src/index.ts)

**[GODOT-MCP (gordidima-rgb)](https://github.com/gordidima-rgb/GODOT-MCP)**

固定私有包 mcp-godot-local 0.4.1 与同版本编辑器配置，工具映射区分只读和写入操作。作者描述项目内编辑和默认禁用供应商、生成任务排队；属于文档声明而非实际安全审计。根许可 MIT；未安装、调用外部供应商、审计安全或运行编辑器和游戏。

标签: `Godot` · `MCP` · `Editor automation` · `Development workflow`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/gordidima-rgb/GODOT-MCP/tree/d53440b2445825be49a9441ea3ec985a116615fc) · [Pinned README.md](https://github.com/gordidima-rgb/GODOT-MCP/blob/d53440b2445825be49a9441ea3ec985a116615fc/README.md) · [Pinned LICENSE](https://github.com/gordidima-rgb/GODOT-MCP/blob/d53440b2445825be49a9441ea3ec985a116615fc/LICENSE) · [Pinned docs/MCP_CAPABILITIES.md](https://github.com/gordidima-rgb/GODOT-MCP/blob/d53440b2445825be49a9441ea3ec985a116615fc/docs/MCP_CAPABILITIES.md) · [Pinned tools/mcp-godot/package.json](https://github.com/gordidima-rgb/GODOT-MCP/blob/d53440b2445825be49a9441ea3ec985a116615fc/tools/mcp-godot/package.json) · [Pinned addons/ai_mcp_bridge/plugin.cfg](https://github.com/gordidima-rgb/GODOT-MCP/blob/d53440b2445825be49a9441ea3ec985a116615fc/addons/ai_mcp_bridge/plugin.cfg)

**[Funplay MCP for Unreal](https://github.com/FunplayAI/funplay-unreal-mcp)**

固定 Beta 插件与 MCP 注册表均标明 0.2.0；Python 入口在启用插件加载时启动集成。作者记录本机令牌检查和可配置工具范围，但任意编辑器 Python 可覆盖其拒绝列表。根许可 MIT；支持引擎版本为作者声明，非独立兼容性或安全测试；未安装、启动编辑器或获取媒体。

标签: `Unreal Engine` · `MCP` · `Editor automation` · `Play-In-Editor`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/FunplayAI/funplay-unreal-mcp/tree/688c21fe7ea0be7c1f698f058161fef2cc659086) · [Pinned README.md](https://github.com/FunplayAI/funplay-unreal-mcp/blob/688c21fe7ea0be7c1f698f058161fef2cc659086/README.md) · [Pinned LICENSE](https://github.com/FunplayAI/funplay-unreal-mcp/blob/688c21fe7ea0be7c1f698f058161fef2cc659086/LICENSE) · [Pinned FunplayMCP/FunplayMCP.uplugin](https://github.com/FunplayAI/funplay-unreal-mcp/blob/688c21fe7ea0be7c1f698f058161fef2cc659086/FunplayMCP/FunplayMCP.uplugin) · [Pinned FunplayMCP/Content/Python/init_unreal.py](https://github.com/FunplayAI/funplay-unreal-mcp/blob/688c21fe7ea0be7c1f698f058161fef2cc659086/FunplayMCP/Content/Python/init_unreal.py) · [Pinned server.json](https://github.com/FunplayAI/funplay-unreal-mcp/blob/688c21fe7ea0be7c1f698f058161fef2cc659086/server.json)

**[Unity Biome MCP](https://github.com/german-krasnikov/unity-biome-mcp)**

固定软件包和 Python 清单均标明 3.1.0 Beta、Unity 6 及 Python 3.14+。作者示例保留 CLI 失败尝试及后续回复。安全文档明确仅本机通信不等于认证，不同入口权限控制有差异，且编辑器 C# 执行具高权限。根许可 MIT，第三方依赖条款独立。未独立安装、安全审计或运行游戏和测试。

标签: `Unity` · `MCP` · `Editor automation` · `Playtesting`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/german-krasnikov/unity-biome-mcp/tree/7b7469b44590d15ea4e378ef35119ae797b94960) · [Pinned README.md](https://github.com/german-krasnikov/unity-biome-mcp/blob/7b7469b44590d15ea4e378ef35119ae797b94960/README.md) · [Pinned LICENSE](https://github.com/german-krasnikov/unity-biome-mcp/blob/7b7469b44590d15ea4e378ef35119ae797b94960/LICENSE) · [Pinned unity-plugin/package.json](https://github.com/german-krasnikov/unity-biome-mcp/blob/7b7469b44590d15ea4e378ef35119ae797b94960/unity-plugin/package.json) · [Pinned server/pyproject.toml](https://github.com/german-krasnikov/unity-biome-mcp/blob/7b7469b44590d15ea4e378ef35119ae797b94960/server/pyproject.toml) · [Pinned SECURITY.md](https://github.com/german-krasnikov/unity-biome-mcp/blob/7b7469b44590d15ea4e378ef35119ae797b94960/SECURITY.md) · [Pinned docs/terminal/claude-code.md](https://github.com/german-krasnikov/unity-biome-mcp/blob/7b7469b44590d15ea4e378ef35119ae797b94960/docs/terminal/claude-code.md)

**[Claireon](https://github.com/believer-oss/Claireon)**

固定 2.2.0 Beta 描述符标明编辑器模块和引擎插件依赖，实际 Python 代理源码描述连接持久化。README 说明工具发现及任意 Python 执行，崩溃分类仅适用于代理模式，作者测试限 Windows。根许可 MIT，附带模型及第三方依赖可能有独立条款。未执行、安装、安全审计或真实编辑器重启测试。

标签: `Unreal Engine` · `MCP` · `Editor automation` · `Development workflow`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/believer-oss/Claireon/tree/89bee2f4c62d1df625cca71ae66e7c81a415a009) · [Pinned README.md](https://github.com/believer-oss/Claireon/blob/89bee2f4c62d1df625cca71ae66e7c81a415a009/README.md) · [Pinned LICENSE](https://github.com/believer-oss/Claireon/blob/89bee2f4c62d1df625cca71ae66e7c81a415a009/LICENSE) · [Pinned Claireon.uplugin](https://github.com/believer-oss/Claireon/blob/89bee2f4c62d1df625cca71ae66e7c81a415a009/Claireon.uplugin) · [Pinned Content/Python/claireon_proxy.py](https://github.com/believer-oss/Claireon/blob/89bee2f4c62d1df625cca71ae66e7c81a415a009/Content/Python/claireon_proxy.py)

**[Game Assets MCP (RareWorks)](https://github.com/Rare-Works/game-assets)**

固定 Python 软件包 0.103.0 和服务源码记录搜索、项目放置及场景集成。实际许可分类器拒绝含糊或冲突的许可文本，并识别特定仅署名条款，但该启发式不能证明作者权属或单项许可。根许可 MIT；各素材与其他集成需单独核验权利。未安装、调用服务或获取素材、音视频及游戏运行。

标签: `MCP` · `Asset sourcing` · `Provenance` · `Placeholder workflow`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/Rare-Works/game-assets/tree/95e644cd25d22a3aa1d060efeed2322267bb769b) · [Pinned README.md](https://github.com/Rare-Works/game-assets/blob/95e644cd25d22a3aa1d060efeed2322267bb769b/README.md) · [Pinned LICENSE](https://github.com/Rare-Works/game-assets/blob/95e644cd25d22a3aa1d060efeed2322267bb769b/LICENSE) · [Pinned pyproject.toml](https://github.com/Rare-Works/game-assets/blob/95e644cd25d22a3aa1d060efeed2322267bb769b/pyproject.toml) · [Pinned game_assets/server.py](https://github.com/Rare-Works/game-assets/blob/95e644cd25d22a3aa1d060efeed2322267bb769b/game_assets/server.py) · [Pinned game_assets/licenses.py](https://github.com/Rare-Works/game-assets/blob/95e644cd25d22a3aa1d060efeed2322267bb769b/game_assets/licenses.py)

**[UEMCP (ATDev)](https://github.com/ATDev-Inc/uemcp)**

固定桥接实现每次使用新结果标记、解析 JSON，并区分尚未发送的错误与结果未知，避免重复执行编辑。协议测试使用模拟编辑器和 socket 对、模拟重连，不是实际 Unreal 会话。引擎远程执行接口无认证且可在编辑器进程执行 Python；只适合用户自行控制的本地环境，不应暴露到网络或共享项目。根代码 MIT，未连接、执行、安装引擎或运行测试。

标签: `Unreal Engine` · `MCP` · `Editor bridge` · `Protocol tests` · `Result provenance`. 资料审阅日期: 2027-01-02. 延伸阅读: [Pinned original source](https://github.com/ATDev-Inc/uemcp/tree/b6e4406f8275ace8ffde3f780742d35cd818a2a6) · [Pinned README.md](https://github.com/ATDev-Inc/uemcp/blob/b6e4406f8275ace8ffde3f780742d35cd818a2a6/README.md) · [Pinned LICENSE](https://github.com/ATDev-Inc/uemcp/blob/b6e4406f8275ace8ffde3f780742d35cd818a2a6/LICENSE) · [Pinned src/uemcp/bridge.py](https://github.com/ATDev-Inc/uemcp/blob/b6e4406f8275ace8ffde3f780742d35cd818a2a6/src/uemcp/bridge.py) · [Pinned tests/test_bridge.py](https://github.com/ATDev-Inc/uemcp/blob/b6e4406f8275ace8ffde3f780742d35cd818a2a6/tests/test_bridge.py) · [Pinned tests/test_protocol.py](https://github.com/ATDev-Inc/uemcp/blob/b6e4406f8275ace8ffde3f780742d35cd818a2a6/tests/test_protocol.py)

**[Tiled](https://www.mapeditor.org/)**

绘制地图后，可用对象图层和自定义属性标注出生点、触发区和导航提示。导出 TMX 或 JSON，将这些对象接入目标引擎的玩法逻辑。导入前确认引擎支持所用的地图方向、图层功能和属性类型。Tiled 是开源的本地关卡编辑器，支持命令行导出。

标签: `Level design` · `Tilemap` · `Tileset` · `Isometric` · `TMX` · `JSON`. 资料审阅日期: 2026-11-26. 延伸阅读: [支持的格式与导出选项](https://doc.mapeditor.org/en/stable/manual/export/) · [JSON 地图格式](https://doc.mapeditor.org/en/stable/reference/json-map-format/) · [编辑器源码及各组件许可](https://github.com/mapeditor/tiled)

**[TrenchBroom](https://trenchbroom.github.io/)**

按角色尺寸搭出路线，放置出生点和目标，再用配置好的编译工具与游戏引擎运行地图。走一遍路线，就能发现哪些转角挡住了目标、哪些门洞太窄。

标签: `Level design` · `3D blockout` · `Brush editing` · `Quake` · `Playtesting`. 资料审阅日期: 2026-12-03. 延伸阅读: [Brush editing, map compilation and engine launch](https://trenchbroom.github.io/manual/latest/) · [Editor source and releases](https://github.com/TrenchBroom/TrenchBroom)

**[ink and Inky](https://www.inklestudios.com/ink/)**

可以把前面的决定记入 ink 变量，在编辑器的试玩窗里分别走两条路线，检查后续对白。Inky 可导出可玩的网页或编译后的 JSON。inkle 的小游戏《The Intercept》公开了脚本和 Unity 工程，可对照查看。

标签: `Narrative design` · `Branching dialogue` · `Interactive fiction` · `Choice tracking` · `Playable web export`. 资料审阅日期: 2026-12-03. 延伸阅读: [Writing and playing an ink story](https://www.inklestudios.com/ink/web-tutorial/) · [The Intercept game and ink source](https://github.com/inkle/the-intercept)

**[Machinations](https://machinations.io/games)**

把奖励建成资源源头、背包建成资源池、合成费用建成消耗点。以不同的奖励速率运行多组方案，对比攒够下一次升级费用要多久。官方游戏设计页附有可直接运行的合成经济示例。

标签: `Game balance` · `Economy design` · `Progression` · `Crafting` · `Simulation`. 资料审阅日期: 2026-12-03. 延伸阅读: [Playable economy models](https://machinations.io/selected-models/game-economy)

**[PuzzleScript](https://www.puzzlescript.net/)**

从内置的推箱子示例开始，修改角色碰到箱子时的规则，放置目标，再试玩同一间房，检查通关条件是否仍然成立。规则文本和可试玩的关卡在编辑器中并排显示。

标签: `Puzzle design` · `Playable prototype` · `Grid rules` · `Turn-based` · `Level design`. 资料审阅日期: 2026-12-03. 延伸阅读: [Edit and play a puzzle](https://www.puzzlescript.net/editor.html) · [Rules and crate-pushing example](https://www.puzzlescript.net/Documentation/rules101.html)

**[Git LFS](https://git-lfs.com/)**

开发机和构建机都需要安装 Git LFS。先为 *.psd 等源素材指定范围明确的匹配规则，提交共享的 .gitattributes，再确认全新克隆能取回实际文件后打开项目。Git 中保存指针，文件本体由 LFS 远端保存。检查远端的存储和流量条款，已经提交到普通 Git 历史中的素材则需要另行处理。

标签: `Git` · `Version control` · `Binary assets` · `Asset workflow`. 资料审阅日期: 2026-12-10. 延伸阅读: [为仓库配置 Git LFS](https://docs.github.com/en/repositories/working-with-files/managing-large-files/configuring-git-large-file-storage) · [GitHub LFS 计费说明](https://docs.github.com/en/billing/concepts/product-billing/git-lfs)

**[Perforce P4 (Helix Core)](https://www.perforce.com/products/p4)**

用 P4V 或命令行同步工作区，通过变更列表提交项目修改。在 Unreal 项目中，添加资源前请管理员核对文件类型映射。Perforce 的示例把 .uasset 和 .umap 设为 binary+l，以防多人同时检出同一文件。在共享仓库采用规则前，可先用临时文件确认效果。

标签: `Version control` · `Binary assets` · `Exclusive checkout` · `Unreal Engine`. 资料审阅日期: 2026-12-10. 延伸阅读: [P4 独占签出](https://help.perforce.com/helix-core/server-apps/cmdref/current/Content/P4Guide/resolve.lock.exclusive.html) · [Unreal Engine 的 Perforce 文件类型配置示例](https://help.perforce.com/helix-core/cloud/current/Content/Cloud/admin-set-up-typemap.html)

</details>

### 教程

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Codex · Create Browser-based Games](https://learn.chatgpt.com/use-cases/browser-games) | OpenAI 的浏览器游戏开发流程，涵盖规划、项目指令、资产生成和浏览器迭代。 | 指南与示例 | 需求规划 / 代码开发 / 美术资产 / 测试验证 / 发布 |
| [GDQuest · First 2D Game](https://www.gdquest.com/library/first_2d_game_godot4_vampire_survivor/) | GDQuest 的 Godot 2D 生存游戏教程，包含完整脚本、项目和故障排查说明。 | 指南与示例 | 需求规划 / 代码开发 / 场景 / 测试验证 |
| [Catlike Coding · Surface Contact](https://catlikecoding.com/unity/tutorials/movement/surface-contact/) | Jasper Flick 的 Unity 移动教程，分析斜坡、台阶、接触时序和角色控制。 | 指南与示例 | 代码开发 / 场景 / 测试验证 |
| [Unity · 让角色站稳移动平台](https://github.com/Unity-Technologies/CharacterControllerSamples/blob/master/_Documentation/Tutorial/tutorial-movingplatforms.md) | 让角色站在平移或旋转的平台上，并随平台运动。 | 指南与示例 | 代码开发 / 场景 |
| [Defold · 调整平台跳跃手感](https://defold.com/tutorials/platformer/) | 组合加速、重力与提前松键，让玩家控制跳跃高度。 | 指南与示例 | 需求规划 / 代码开发 |
| [PuzzleScript · 推动占据多个格子的箱子](https://www.puzzlescript.net/Documentation/rigidbodies.html) | 编写推箱规则，让整只箱子一起移动；只要其中一部分撞墙，箱子就留在原位。 | 指南与示例 | 需求规划 / 代码开发 |
| [Unity 6 · 制作回合制地牢游戏](https://learn.unity.com/course/2d-roguelike-tutorial/unity-version?version=6.0) | 制作网格地牢，让移动消耗食物，并在玩家行动后推进敌人的回合。 | 指南与示例 | 需求规划 / 场景 / 代码开发 |
| [Unreal Engine · 让 NPC 巡逻与追逐](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---quick-start-guide) | 让 NPC 在导航区内巡逻，发现玩家后追逐，丢失视野一段时间后回到巡逻。 | 指南与示例 | 需求规划 / 代码开发 / 场景 |
| [Roblox Studio · 靠近并操作地牢门锁](https://create.roblox.com/docs/tutorials/use-case-tutorials/ui/proximity-prompts) | 把交互提示放在门锁上，让玩家靠近后看见提示并执行动作。 | 指南与示例 | 代码开发 / 场景 |
| [Roblox Studio · 编排多人回合](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/add-rounds) | 重置分数，让大厅中的玩家分队入场，显示胜负结果，再为下一回合做准备。 | 指南与示例 | 需求规划 / 代码开发 |
| [Defold · 用 Nakama 同步双人井字棋](https://defold.com/2021/03/02/Creating-online-games-using-Nakama-and-Defold/) | 让两个客户端加入同一局井字棋，由服务器判断每次落子是否有效。 | 指南与示例 | 代码开发 / 测试验证 |
| [Godot · 用键盘或手柄操作菜单](https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html) | 为菜单指定初始焦点，并决定玩家按下方向键时要选中哪个按钮。 | 指南与示例 | 需求规划 / 代码开发 / 测试验证 |
| [Godot · 让跟随摄像机避开墙壁](https://docs.godotengine.org/en/4.7/tutorials/3d/spring_arm.html) | 搭建第三人称摄像机，在墙面挡住视线时缩短摄像机弹簧臂。 | 指南与示例 | 场景 / 代码开发 |
| [Godot · 从零制作三维踩怪游戏](https://docs.godotengine.org/en/4.7/getting_started/first_3d_game/index.html) | 制作一款含跳跃、敌人生成、计分和重试界面的完整三维小游戏。 | 指南与示例 | 代码开发 / 场景 |
| [Godot · C# 版躲避怪物](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/mono/dodge_the_creeps) | 打开完整的 .NET 游戏，沿场景追踪角色移动、敌人生成和计分逻辑。 | 指南与示例 | 代码开发 / 场景 |
| [Godot · 拆解支持多方向移动的三维平台游戏](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/3d/platformer) | 运行完整的平台关卡，从多方向输入追踪角色加速、转向和跳跃。 | 指南与示例 | 代码开发 / 场景 |
| [Unity Learn · 制作滚球收集游戏](https://learn.unity.com/course/roll-a-ball/unity-version?version=6.0) | 搭建小型 3D 场地，用物理组件驱动球体，拾取物体并显示得分。 | 指南与示例 | 需求规划 / 场景 / 代码开发 |
| [Unity Learn · 制作可操作的 VR 场景](https://learn.unity.com/course/create-with-vr/unity-version?version=6.2) | 制作可以移动探索的 VR 空间，并让玩家抓起、放下其中的对象。 | 指南与示例 | 需求规划 / 场景 / 代码开发 |
| [Unity Learn · 用 Cinemachine 跟随和环绕目标](https://learn.unity.com/course/programming-interactions-with-c-scripting-in-unity/unit/module-3-cinemachine-setup?version=6.0) | 配置虚拟相机，让镜头在玩家移动时跟随或环绕场景物体。 | 指南与示例 | 需求规划 / 场景 |
| [Unreal Engine · 制作可复用的蓝图弹跳台](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-guide-for-blueprints-visual-scripting-in-unreal-engine) | 把网格与触发器做成可重复放置在关卡中的弹跳台。 | 指南与示例 | 场景 / 代码开发 |
| [Unreal Engine · 用同一条接口消息控制灯和门](https://dev.epicgames.com/documentation/en-us/unreal-engine/interface-quick-start-guide-in-unreal-engine?application_version=5.6) | 让两种 Actor 通过同一套蓝图接口响应，并各自执行不同动作。 | 指南与示例 | 场景 / 代码开发 |
| [Roblox Studio · 搭建《Island Jump》的关卡白盒](https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area) | 用圆柱体搭出《Island Jump》的七级跳台。在 Roblox Studio 中逐级试跳，确认哪些平台可达，再布置场景美术。 | 指南与示例 | 需求规划 / 场景 / 测试验证 |
| [Defold · 制作《Magic Link》连线谜题](https://defold.com/tutorials/magic-link/) | 用 Lua 制作拖动连线的解谜游戏。消除彩色方块，改变魔法方块的落点，让它们靠在一起过关。 | 指南与示例 | 需求规划 / 代码开发 / 测试验证 |
| [GDevelop · 用 Yarn 编写分支对话](https://wiki.gdevelop.io/gdevelop5/all-features/dialogue-tree/) | 在 GDevelop 的对话示例里编辑 Yarn 节点，让 NPC 根据玩家是否找到物品，说出不同的台词。 | 指南与示例 | 需求规划 / 代码开发 / 测试验证 |
| [Godot · 搭建 3D 寻路场景](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_introduction_3d.html) | 烘焙可行走区域，在三维场景里让角色沿导航网格走到目标点。 | 指南与示例 | 场景 / 代码开发 |
| [Unreal Engine · 用蓝图制作金币拾取与计数](https://dev.epicgames.com/documentation/en-us/unreal-engine/module-3-create-a-coin-pickup-with-modeling-tools-and-blueprints) | 在虚幻编辑器里制作金币，将它复制到关卡中，并在玩家拾取时更新屏幕上的计数。 | 指南与示例 | 场景 / 代码开发 |
| [Phaser 3 · 制作收集星星的平台游戏](https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game) | 制作能在浏览器运行的平台游戏，接入键盘移动、跳跃、星星收集和碰到炸弹后的失败判定。 | 指南与示例 | 代码开发 / 场景 |
| [GameMaker · 制作第一款 RPG](https://gamemaker.io/en/tutorials/how-to-make-an-rpg) | 制作俯视角 RPG，在独立工程中任选实时或回合制战斗系统。 | 指南与示例 | 需求规划 / 代码开发 |
| [GameMaker · 用 GML 制作物品栏](https://gamemaker.io/en/tutorials/coffee-break-tutorials-simple-inventory-gml) | 拾取并堆叠物品，用鼠标滚轮切换格子，再把选中的物品丢回房间。 | 指南与示例 | 代码开发 |
| [GDevelop · 添加双人游戏大厅](https://wiki.gdevelop.io/gdevelop5/all-features/multiplayer/) | 给平台跳跃游戏加上托管大厅，为两名玩家分别分配可控制的角色。 | 指南与示例 | 代码开发 / 测试验证 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Codex · Create Browser-based Games](https://learn.chatgpt.com/use-cases/browser-games)**

先明确玩家目标、核心循环、输入和胜负条件，再结合 PLAN.md 与 AGENTS.md 实现。将图像技能和 Playwright 用于视觉与交互反馈。这是一份实践指南，不是针对所有游戏类型的性能保证或研究基准。

标签: `Official workflow` · `Browser games` · `Planning` · `Playwright` · `Asset consistency`. 资料审阅日期: 2026-10-18.

**[GDQuest · First 2D Game](https://www.gdquest.com/library/first_2d_game_godot4_vampire_survivor/)**

覆盖移动、瞄准、投射物、敌人生成和失败状态，可用于学习完整核心循环。教程最初使用 Godot 4.1，已更新到 4.6；排错说明包含 grounded / floating 模式与敌人数量上限。代码采用 MIT，美术资产采用 CC BY-NC-SA 4.0，复用时需分别确认条件。

标签: `Godot` · `Community experience` · `Complete core loop` · `Collision debugging` · `2D`. 资料审阅日期: 2026-10-18. 延伸阅读: [项目源码](https://github.com/gdquest-demos/getting-started-with-godot-4) · [教程库](https://www.gdquest.com/library/)

**[Catlike Coding · Surface Contact](https://catlikecoding.com/unity/tutorials/movement/surface-contact/)**

用测试场景复现失去地面接触、幽灵碰撞、射线检测和地面吸附，为代理提供物理行为的因果解释。教程使用 Unity 2019.2.14f1 与 ProBuilder；应用到其他项目时需适配算法、API、输入和工程配置。

标签: `Unity` · `Community experience` · `Physics` · `Character control` · `Debugging`. 资料审阅日期: 2026-10-18. 延伸阅读: [完整移动系列](https://catlikecoding.com/unity/tutorials/movement/) · [着色器与项目教程](https://catlikecoding.com/unity/tutorials/)

**[Unity · 让角色站稳移动平台](https://github.com/Unity-Technologies/CharacterControllerSamples/blob/master/_Documentation/Tutorial/tutorial-movingplatforms.md)**

沿用 Character Controller 包教程中的 Entities 子场景。给运动学方块添加可跟踪的变换组件，用示例系统设置 PhysicsVelocity。跳上平台、随它移动，再跳离；改变平移幅度或转速，对照角色的表现。

标签: `Unity` · `Moving platforms` · `Character controls`. 资料审阅日期: 2026-12-03. 延伸阅读: [Character Controller 示例工程](https://github.com/Unity-Technologies/CharacterControllerSamples)

**[Defold · 调整平台跳跃手感](https://defold.com/tutorials/platformer/)**

从 Defold 的 Platformer 模板开始。分别轻点和长按跳跃键，再调整加速度和起跳速度，比较跳跃弧线。教程还对比手动放置与由瓦片地图生成的碰撞形状，并说明相邻瓦片如何衔接。

标签: `Defold` · `Jump physics` · `Platformer`. 资料审阅日期: 2026-12-03. 延伸阅读: [完整平台跳跃工程](https://defold.com/assets/platformertutorial/)

**[PuzzleScript · 推动占据多个格子的箱子](https://www.puzzlescript.net/Documentation/rigidbodies.html)**

通过 Stephen Lavelle 手册里的 Edit 链接，在浏览器中打开各组规则。分别在箱子一侧有墙和无墙时尝试同一次推动。后续例子加入第二名玩家，演示如何用刚性规则组取消受阻的移动。

标签: `PuzzleScript` · `Grid puzzles` · `Push mechanics`. 资料审阅日期: 2026-12-03.

**[Unity 6 · 制作回合制地牢游戏](https://learn.unity.com/course/2d-roguelike-tutorial/unity-version?version=6.0)**

按 Unity 6.0 课程依次制作棋盘、角色、回合顺序、障碍和胜负判定。先尝试在食物尚有剩余时到达出口，再耗尽食物观察失败结果。回合系统课程把一次玩家操作与随后进行的棋盘更新拆开处理。

标签: `Unity` · `Roguelike` · `Turn-based`. 资料审阅日期: 2026-12-03. 延伸阅读: [制作回合系统](https://learn.unity.com/course/2d-roguelike-tutorial/tutorial/add-a-turn-system?version=6.0)

**[Unreal Engine · 让 NPC 巡逻与追逐](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---quick-start-guide)**

在第三人称工程中搭建 Epic 示例的行为树和黑板，配置感知、巡逻和追逐分支。从 NPC 面前经过并离开其视野，观察树调试器中正在执行的分支，再调整 NPC 放弃追逐前的等待时间。

标签: `Unreal Engine` · `Behavior trees` · `NPC behavior`. 资料审阅日期: 2026-12-03.

**[Roblox Studio · 靠近并操作地牢门锁](https://create.roblox.com/docs/tutorials/use-case-tutorials/ui/proximity-prompts)**

在 Studio 中打开 Dungeon Delve 参考场景，把 ProximityPrompt 附在门锁上，设置动作文字、键盘或手柄按键及生效距离。前后移动，找到提示出现的边界；修改 HoldDuration，对照轻按和长按的操作体验。

标签: `Roblox Studio` · `Interaction prompts` · `Gamepad`. 资料审阅日期: 2026-12-03. 延伸阅读: [Dungeon Delve 示例场景](https://www.roblox.com/games/6749940622/Dungeon-Delve)

**[Roblox Studio · 编排多人回合](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/add-rounds)**

打开课程提供的体验示例，跟踪服务端 Rounds 脚本里的 startRoundLoopAsync。依次查看队伍出生点、回合目标和胜负画面。调整回合参数后再进行一局，核对分数和出生位置是否重置。

标签: `Roblox Studio` · `Multiplayer` · `Round management`. 资料审阅日期: 2026-12-03. 延伸阅读: [团队对局示例场景](https://www.roblox.com/games/14817965191/Gameplay-Scripting-and-UI-Design-Curriculum-Sample)

**[Defold · 用 Nakama 同步双人井字棋](https://defold.com/2021/03/02/Creating-online-games-using-Nakama-and-Defold/)**

使用 Defold 的 XOXO 客户端及配套 Nakama 服务端工程。启动服务端与数据库，接入两个客户端并轮流选格。沿着一次落子追踪请求和服务端更新的棋盘，再核对两边画面。这篇 2021 年的教程提供了两端的源码。

标签: `Defold` · `Turn-based` · `Multiplayer` · `Server authority`. 资料审阅日期: 2026-12-03. 延伸阅读: [XOXO 客户端工程](https://github.com/defold/game-xoxo-nakama-client) · [XOXO 服务端工程](https://github.com/defold/game-xoxo-nakama-server) · [Nakama 官方部署和 SDK 文档](https://heroiclabs.com/docs/nakama/)

**[Godot · 用键盘或手柄操作菜单](https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html)**

搭一个小型 Control 界面，在第一个按钮上调用 grab_focus，再为自动顺序不明确的位置指定相邻焦点。打开菜单，分别用方向键、Tab 和手柄移动。隐藏当前控件后再次显示菜单，检查焦点落在哪里。

标签: `Godot` · `Accessibility` · `Focus navigation` · `Gamepad`. 资料审阅日期: 2026-12-03.

**[Godot · 让跟随摄像机避开墙壁](https://docs.godotengine.org/en/4.7/tutorials/3d/spring_arm.html)**

在 Godot 4.7 中依次放置旋转支点、SpringArm3D 和 Camera3D。设置臂长，让摄像机直接挂在弹簧臂下，以便弹簧臂使用摄像机的形状。将整套装置移近墙壁，对比空旷处与墙边的可用距离。

标签: `SpringArm3D` · `Third-person camera` · `Collision`. 资料审阅日期: 2026-12-03. 延伸阅读: [SpringArm3D 参考](https://docs.godotengine.org/en/4.7/classes/class_springarm3d.html)

**[Godot · 从零制作三维踩怪游戏](https://docs.godotengine.org/en/4.7/getting_started/first_3d_game/index.html)**

按顺序完成 Godot 4.7 教程，让角色在地面上移动，判定踩中敌人，添加角色动画并显示得分。配套的 4.7 ZIP 提供已完成的 GDScript 工程，可以与自己制作的版本对照。

标签: `Godot 4.7` · `First 3D game` · `CharacterBody3D` · `Score UI`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载完成版 GDScript 工程](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/3d_squash_the_creeps.zip)

**[Godot · C# 版躲避怪物](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/mono/dodge_the_creeps)**

用 Godot 4.7 的 .NET 版本导入 ZIP。包内含 project.godot、C# 工程、解决方案以及独立的 Player、Mob、HUD 和 Main 脚本。运行一局，再沿玩家受击后的事件，查看界面和主场景如何响应。

标签: `Godot 4.7` · `C#` · `.NET` · `2D game` · `Compatibility`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载 Godot 4.7 C# 工程](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/mono_dodge_the_creeps.zip)

**[Godot · 拆解支持多方向移动的三维平台游戏](https://github.com/godotengine/godot-demo-projects/tree/4.7-6ad6167/3d/platformer)**

打开 Godot 4.7 的 Forward+ 工程。GDScript 控制器在 CharacterBody3D 上分别处理水平输入和垂直速度。对比地面移动与跳跃，再检查玩家、金币、敌人和触屏控件对应的场景。

标签: `Godot 4.7` · `CharacterBody3D` · `3D platformer` · `Forward+`. 资料审阅日期: 2026-12-03. 延伸阅读: [下载完整平台跳跃工程](https://github.com/godotengine/godot-demo-projects/releases/download/4.7-6ad6167/3d_platformer.zip)

**[Unity Learn · 制作滚球收集游戏](https://learn.unity.com/course/roll-a-ball/unity-version?version=6.0)**

按 Unity 6.0 课程从首个场景做到玩家输入、跟随镜头和拾取触发器。绕场地玩一圈，确认每个道具在拾取后消失并只加一次分。最后跟随课程打包游戏。

标签: `Unity` · `Rigidbody` · `Collectibles`. 资料审阅日期: 2026-12-03.

**[Unity Learn · 制作可操作的 VR 场景](https://learn.unity.com/course/create-with-vr/unity-version?version=6.2)**

从 Unity 6.2 的软件配置和 VR 移动课程开始，再设置一个可抓取的 GameObject。先在房间中移动并试着拿起物体，随后再加入更多互动。后续章节还介绍交互事件、灯光和针对 VR 的优化。

标签: `Unity` · `Virtual reality` · `XR interaction`. 资料审阅日期: 2026-12-03. 延伸阅读: [VR 基础与可抓取对象](https://learn.unity.com/course/create-with-vr/unit/vr-basics?version=6.2)

**[Unity Learn · 用 Cinemachine 跟随和环绕目标](https://learn.unity.com/course/programming-interactions-with-c-scripting-in-unity/unit/module-3-cinemachine-setup?version=6.0)**

使用 Unity 6.0 C# 交互课程中的 Cinemachine 单元。指定目标，分别设置跟随和环绕视角，再进入运行模式移动目标并比较结果。按完整课程顺序学习时，可直接沿用前面搭好的场景。

标签: `Unity` · `Cinemachine` · `Gameplay camera`. 资料审阅日期: 2026-12-03.

**[Unreal Engine · 制作可复用的蓝图弹跳台](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-guide-for-blueprints-visual-scripting-in-unreal-engine)**

用网格和盒形触发器组成 Actor，将其转换为蓝图类，再用重叠事件触发角色弹跳。从内容浏览器拖入第二个实例，依次踩过两个弹跳台，检查它们能否复用同一套行为。

标签: `Unreal Engine` · `Blueprints` · `Actor components` · `Reusable actors`. 资料审阅日期: 2026-12-03. 延伸阅读: [玩法框架的类](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine)

**[Unreal Engine · 用同一条接口消息控制灯和门](https://dev.epicgames.com/documentation/en-us/unreal-engine/interface-quick-start-guide-in-unreal-engine?application_version=5.6)**

使用 Epic 的 UE 5.6 版本教程，从第三人称工程开始。先在蓝图接口中定义 Interact，再为灯与门分别实现，最后由角色发出消息。测试同一个接口调用能否让灯切换开关、门执行打开动作。

标签: `Unreal Engine` · `Blueprint Interfaces` · `Actor communication` · `Interaction`. 资料审阅日期: 2026-12-03.

**[Roblox Studio · 搭建《Island Jump》的关卡白盒](https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area)**

将平台锚定、对齐底面，再从一座石柱中挖出隧道。试玩时，在角色的 Humanoid 上启用 UseJumpPower，每次将 JumpPower 提高 30，记录每次升级后新能跳上的平台。本章手动模拟升级，下一章再为金币和跳跃编写脚本。

标签: `Roblox Studio` · `Level blockout` · `Jump progression`. 资料审阅日期: 2026-12-03. 延伸阅读: [《Island Jump》示例关卡](https://www.roblox.com/games/14239096301/Island-Jump-Building)

**[Defold · 制作《Magic Link》连线谜题](https://defold.com/tutorials/magic-link/)**

从 Defold 的空工程开始，或打开完成版对照棋盘脚本。拖动连接同色方块，松手即可消除。当所有魔法方块通过相邻边连成一片，就会弹出过关界面。继续游戏，查看新棋盘上多出的一个魔法方块，也可以修改难度规则，对比前后两轮。

标签: `Defold` · `Lua` · `Puzzle progression` · `Grid puzzles`. 资料审阅日期: 2026-12-03. 延伸阅读: [项目源码](https://github.com/defold/defold-examples/tree/master/magic-link)

**[GDevelop · 用 Yarn 编写分支对话](https://wiki.gdevelop.io/gdevelop5/all-features/dialogue-tree/)**

打开平台跳跃示例，顺着事件表查看如何加载 Yarn JSON、显示台词和列出选项。给物品加一个触发条件，玩家调查它时设置变量，再让 NPC 依据这个变量切换台词。试玩两次，分别先找物品和先找 NPC，对照两段对话。示例使用 GDevelop 5 的 Dialogue Tree 扩展。

标签: `GDevelop` · `Yarn` · `Branching dialogue` · `Visual scripting`. 资料审阅日期: 2026-12-03. 延伸阅读: [可试玩的对话示例](https://gdevelop.io/game-example/free/dialogue-tree-with-yarn) · [打开可编辑工程](https://editor.gdevelop.io/?create-from-example=dialogue-tree-with-yarn)

**[Godot · 搭建 3D 寻路场景](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_introduction_3d.html)**

在 NavigationRegion3D 下搭好示例地面并烘焙网格，给 CharacterBody3D 添加 NavigationAgent3D。选择教程里的 GDScript 或 C# 移动脚本，在导航地图同步完成后设置目标。挪动目标再运行场景，就能观察路线是否随之变化。

标签: `Godot` · `Navigation mesh` · `Level design`. 资料审阅日期: 2026-12-03. 延伸阅读: [烘焙导航网格](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_using_navigationmeshes.html)

**[Unreal Engine · 用蓝图制作金币拾取与计数](https://dev.epicgames.com/documentation/en-us/unreal-engine/module-3-create-a-coin-pickup-with-modeling-tools-and-blueprints)**

这是 Epic 蓝图入门课程的第三个模块，沿用前面制作的角色和关卡。先建好拾取物的网格与材质，再跟着两节计数器教程接入玩家蓝图。把几枚金币放进关卡，逐个拾取，核对界面上的数字每次是否加一。

标签: `Unreal Engine` · `Blueprints` · `Collectibles` · `HUD`. 资料审阅日期: 2026-12-03.

**[Phaser 3 · 制作收集星星的平台游戏](https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game)**

通过本地服务器打开下载的教程文件，依次练习各步 JavaScript 示例。给角色添加物理体，让它与平台碰撞，并在重叠回调中累计星星。收集完一批星星，检查场内是否多出一枚炸弹。教程对应 Phaser 3，压缩包内含每一步的可运行文件。

标签: `Phaser` · `JavaScript` · `Arcade physics` · `Platformer`. 资料审阅日期: 2026-12-03. 延伸阅读: [分步示例工程压缩包](https://cdn.phaser.io/tutorials/making-your-first-phaser-3-game/phaser3-tutorial-src.zip)

**[GameMaker · 制作第一款 RPG](https://gamemaker.io/en/tutorials/how-to-make-an-rpg)**

从角色移动和敌人开始，接着选择一种战斗机制。后续课程介绍角色升级、属性和对话框。打开对应战斗路线的项目文件，观察战斗如何开始、玩家何时可以行动，以及结束后如何恢复操作。

标签: `GameMaker` · `RPG` · `Turn-based` · `Combat systems`. 资料审阅日期: 2026-12-03. 延伸阅读: [回合制战斗工程](https://assets.gamemaker.io/Game_Maker_RPG_Turn_Based_Combat_0f1b4ca0d1.yyz)

**[GameMaker · 用 GML 制作物品栏](https://gamemaker.io/en/tutorials/coffee-break-tutorials-simple-inventory-gml)**

打开教程附带的 GameMaker Studio 2 起始工程。用数组和宏表示物品类型与数量，再为非空格绘制堆叠数。拾取两个相同物品，丢出其中一个，核对数量变化。本篇使用 GML 代码。

标签: `GameMaker` · `GML` · `Inventory`. 资料审阅日期: 2026-12-03. 延伸阅读: [物品栏起始工程](https://assets.gamemaker.io/legacy-tech-blog/SimpleInventory/SimpleInventoryGML.yyz)

**[GDevelop · 添加双人游戏大厅](https://wiki.gdevelop.io/gdevelop5/all-features/multiplayer/)**

用菜单事件打开大厅。大厅开始后，将各自角色的控制权分配给相应玩家，用 Multiplayer 行为同步对象。用两个客户端加入同一个预览大厅，移动角色并对照两边的画面。预览和发布版本使用各自的大厅，玩家需要登录才能加入。

标签: `GDevelop` · `Multiplayer` · `Lobby` · `Visual scripting`. 资料审阅日期: 2026-12-03.

</details>

<a id="publishing"></a>

## 发行与发布

### 文档

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Godot 4.7 · 导出并部署网页游戏](https://docs.godotengine.org/en/4.7/tutorials/export/exporting_for_web.html) | 导出可试玩的网页版本，再根据托管环境的能力选择线程设置。 | 指南与示例 | 发布 |
| [Steamworks · 准备 Steam 硬件兼容性审核](https://partner.steamgames.com/doc/steamhardware/compat) | 提交构建前，按兼容性要求检查 Steam Deck 和 Steam Machine 上的游戏体验。 | 指南与示例 | 发布 |
| [Unreal Engine · 翻译与编译游戏文本](https://dev.epicgames.com/documentation/unreal-engine/localization-tools-in-unreal-engine) | 用虚幻引擎的本地化面板走通游戏文字的收集、翻译与编译流程。 | 指南与示例 | 代码开发 / 发布 |
| [itch.io · 发布可在线游玩的 HTML5 构建](https://itch.io/docs/creators/html5) | 将浏览器游戏打包为可嵌入 itch.io 页面运行的版本，让玩家直接进入游戏并加载资源。 | 指南与示例 | 发布 |
| [Steamworks · 用 SteamPipe 分发构建](https://partner.steamgames.com/doc/sdk/uploading) | 把游戏文件映射到 Steam 内容仓库，先预览映射，再从私有测试分支安装已上传的构建。 | 指南与示例 | 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Godot 4.7 · 导出并部署网页游戏](https://docs.godotengine.org/en/4.7/tutorials/export/exporting_for_web.html)**

使用兼容渲染器与 Web 导出预设，再通过本地 HTTP 服务访问导出的文件。多线程版本在部署时依赖跨源隔离和安全上下文。随后在实际托管环境里检查首次加载与音频。

标签: `Godot 4.7` · `Browser games` · `Web export` · `Hosting`. 资料审阅日期: 2026-12-03.

**[Steamworks · 准备 Steam 硬件兼容性审核](https://partner.steamgames.com/doc/steamhardware/compat)**

按 Valve 的标准检查控制器操作、文本可读性、启动流程和平台兼容性。在 Steamworks 中查看审核结果与说明，再决定接收公开评级还是请求复审。

标签: `Steamworks` · `Steam Deck` · `Steam Machine` · `Controller support`. 资料审阅日期: 2026-12-03.

**[Unreal Engine · 翻译与编译游戏文本](https://dev.epicgames.com/documentation/unreal-engine/localization-tools-in-unreal-engine)**

在 Game 本地化目标下添加目标语言，收集项目文本，再导出 PO 文件。翻译一个能在菜单中看到的标签，导入并编译译文。修改原文后再收集一次，查看哪些条目需要复核。也可以用 Epic 在本页介绍的翻译编辑器直接修改条目。

标签: `Unreal Engine` · `Localization` · `PO files`. 资料审阅日期: 2026-12-03.

**[itch.io · 发布可在线游玩的 HTML5 构建](https://itch.io/docs/creators/html5)**

多文件构建需要把 index.html 放在 ZIP 根目录，并用相对路径引用资源。将压缩包上传到 HTML 类型的项目，设置嵌入窗口或全屏启动，再从项目页面进入首个场景检查资源。若所有代码和资源都已内嵌，只上传一个 HTML 文件也可以。

标签: `itch.io` · `HTML5` · `Web publishing`. 资料审阅日期: 2026-12-03.

**[Steamworks · 用 SteamPipe 分发构建](https://partner.steamgames.com/doc/sdk/uploading)**

从 Valve 手册中的应用和内容仓库构建脚本开始。启用 Preview，先在本地检查文件映射。拥有该应用构建权限的 Steamworks 合作伙伴可以上传正式构建并将其设置到私有分支。在 Steam 客户端选择该分支安装，公开发布前核对实际文件。

标签: `Steamworks` · `SteamPipe` · `Release branches` · `Desktop builds`. 资料审阅日期: 2026-12-03. 延伸阅读: [设置 Steam 测试分支](https://partner.steamgames.com/doc/store/application/branches)

</details>

### 工具

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Godot Asset Ledger](https://github.com/sik8h/godot-asset-ledger) · 2026 | 本地 Godot 素材来源台账与披露、署名和审计草稿生成工具。 | 工具与平台 | 美术资产 / 测试验证 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Godot Asset Ledger](https://github.com/sik8h/godot-asset-ledger)**

固定 MIT README 与 Python 源码描述标准库 CLI，记录逐素材或通配路径的来源、模型、许可和署名元数据，检查未登记项并生成可编辑的发布披露及署名草稿。作者明确指出不验证已记录许可、不向商店提交、不持有凭据且不是法律建议。未实际扫描项目、修改文件、提交商店、验证政策或执行。

标签: `Godot` · `Asset provenance` · `AI disclosure` · `Release preparation` · `Audit`. 资料审阅日期: 2027-01-01. 延伸阅读: [Pinned original source](https://github.com/sik8h/godot-asset-ledger/tree/2ff86d2309a87dea1192d6f2d70895acaca306f6) · [Pinned README.md](https://github.com/sik8h/godot-asset-ledger/blob/2ff86d2309a87dea1192d6f2d70895acaca306f6/README.md) · [Pinned code license](https://github.com/sik8h/godot-asset-ledger/blob/2ff86d2309a87dea1192d6f2d70895acaca306f6/LICENSE) · [Pinned asset_ledger.py](https://github.com/sik8h/godot-asset-ledger/blob/2ff86d2309a87dea1192d6f2d70895acaca306f6/asset_ledger.py)

</details>

### 教程

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [Unity 6.6 · 部署压缩后的网页构建](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/webgl/building-distribution/deploying) | 为 gzip 或 Brotli 构建配置响应头，让浏览器正确加载游戏。 | 指南与示例 | 发布 |
| [Unity 6.6 · 构建和签名 iOS 游戏](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/iphone/ios-building-and-delivering/build-process) | 在 Unity 导出 Xcode 工程，再将签名后的版本安装到苹果设备。 | 指南与示例 | 发布 |
| [Unreal 5.9 · 打包桌面游戏](https://dev.epicgames.com/documentation/en-us/unreal-engine/packaging-your-project) | 预处理项目资源、指定默认地图，并打包可独立启动的桌面游戏。 | 指南与示例 | 发布 |
| [Ren’Py · 打包桌面视觉小说](https://www.renpy.org/doc/html/build.html) | 生成桌面下载包，并控制 Ren’Py 启动器会打包哪些项目文件。 | 指南与示例 | 发布 |
| [GameCI · 生成可下载的 Unity 自动构建](https://game.ci/docs/github/builder/) | 为 Unity 仓库设置可重复执行的构建流程，并生成可下载的产物。 | 指南与示例 | 代码开发 / 发布 |
| [Steamworks · 开放独立试玩版本](https://partner.steamgames.com/doc/features/playtest) | 创建独立试玩应用、上传对应构建，并管理玩家的加入时机。 | 指南与示例 | 发布 |
| [TestFlight · 向外部玩家分发测试版本](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers) | 在 App Store Connect 创建测试组，添加构建并邀请外部玩家。 | 指南与示例 | 发布 |
| [Google Play · 向测试渠道分发 Android 构建](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en) | 上传 Android App Bundle，再按目标玩家范围选择测试渠道。 | 指南与示例 | 发布 |
| [CrazyGames · 预览构建并提交基础发行](https://docs.crazygames.com/#launching-on-crazygames) | 在接近实际发行的环境里预览网页构建，并准备首次提交。 | 指南与示例 | 发布 |
| [Poki · 上传原型并准备发行](https://developers.poki.com/guide/adding-your-game) | 上传网页原型，核对提交条件，并按平台流程逐步走向发行。 | 指南与示例 | 发布 |
| [Roblox · 发布起始场景并设置可玩对象](https://create.roblox.com/docs/production/publishing/publish-games-and-places) | 从 Studio 上传项目，再为起始场景设置可访问的玩家范围。 | 指南与示例 | 发布 |
| [Ren’Py · 翻译台词、菜单并切换字体](https://www.renpy.org/doc/html/translation.html) | 生成翻译文件，并检查切换语言时的台词、菜单和素材。 | 指南与示例 | 美术资产 / 发布 |
| [Cocos Creator · 构建微信小游戏](https://docs.cocos.com/creator/3.8/manual/en/editor/publish/publish-wechatgame.html) | 将 Cocos Creator 3.8 LTS 的场景打包为微信小游戏，在微信开发者工具中打开构建产物并预览。 | 指南与示例 | 发布 |
| [Godot · 导出 Android 游戏](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html) | 先在 Android 设备上安装调试构建，再导出可提交到 Google Play 的签名 Android App Bundle。 | 指南与示例 | 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[Unity 6.6 · 部署压缩后的网页构建](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/webgl/building-distribution/deploying)**

在 Web Player 里选一种压缩方式，确认输出文件类型。参照 Unity 的服务器配置示例设置对应的 Content-Encoding 和 WebAssembly 响应类型；在无法配置这些响应头的托管环境，可使用手册中的解压回退选项。

标签: `Unity 6.6` · `Web build` · `Brotli` · `Hosting`. 资料审阅日期: 2026-12-03. 延伸阅读: [服务器配置示例](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/webgl/building-distribution/server-configuration-code-samples)

**[Unity 6.6 · 构建和签名 iOS 游戏](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/iphone/ios-building-and-delivering/build-process)**

安装 iOS 构建模块，选择 iOS 构建配置并生成工程。为 Unity 与 Xcode 配置包标识符和签名团队，再到设备上确认可安装和启动。

标签: `Unity 6.6` · `iOS` · `Xcode` · `Code signing`. 资料审阅日期: 2026-12-03. 延伸阅读: [iOS 构建环境配置](https://docs.unity.com/en-us/engine/6000.6/manual/platform-specific/iphone/getting-started/ios-environment-setup)

**[Unreal 5.9 · 打包桌面游戏](https://dev.epicgames.com/documentation/en-us/unreal-engine/packaging-your-project)**

按教程选择支持的桌面平台，设置 Game Default Map，比较 Development 和 Shipping 构建，然后启动打包后的程序。检查启动场景是否正确，以及发行版本是否保留供玩家使用的退出入口。

标签: `Unreal Engine 5.9` · `Cooking` · `Shipping build` · `Desktop`. 资料审阅日期: 2026-12-03.

**[Ren’Py · 打包桌面视觉小说](https://www.renpy.org/doc/html/build.html)**

用启动器里的 Build Distributions 生成发行包，比较各平台的直装文件与商店上传包。按手册检查文件分类和素材归档规则，再在目标系统里启动生成的游戏。

标签: `Ren’Py 8.6` · `Visual novels` · `Packaging` · `Desktop`. 资料审阅日期: 2026-12-03.

**[GameCI · 生成可下载的 Unity 自动构建](https://game.ci/docs/github/builder/)**

从 GameCI 的构建示例开始，选择 Unity 版本与目标平台，配置构建环境的许可，再把构建产物保留为可下载文件。打开首次成功的工作流，确认下载的文件和平台匹配。

标签: `GameCI` · `Unity` · `GitHub Actions` · `Build automation`. 资料审阅日期: 2026-12-03. 延伸阅读: [Unity Builder 源码](https://github.com/game-ci/unity-builder)

**[Steamworks · 开放独立试玩版本](https://partner.steamgames.com/doc/features/playtest)**

创建关联到主游戏的 Playtest 应用，准备构建和所需商店资料，再选择限额报名或开放加入。按文档查看如何增加试玩名额或暂停试玩，同时保留主游戏商店页。

标签: `Steamworks` · `Playtest` · `PC distribution` · `Beta builds`. 资料审阅日期: 2026-12-03. 延伸阅读: [Steam 构建与分支指南](https://partner.steamgames.com/doc/sdk/uploading)

**[TestFlight · 向外部玩家分发测试版本](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers)**

将构建和测试说明加入外部测试组，按要求送审首个外部测试构建。获批后通过邮件或公开链接发出邀请，并确认玩家能安装预期的版本。

标签: `Apple` · `App Store Connect` · `TestFlight` · `Mobile distribution`. 资料审阅日期: 2026-12-03. 延伸阅读: [TestFlight 概览](https://developer.apple.com/testflight/)

**[Google Play · 向测试渠道分发 Android 构建](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en)**

比较内部测试、封闭测试和公开测试渠道。可先创建一个内测版本，分配少量测试玩家并分享加入链接，再在 Play Console 确认对应渠道及玩家能安装的最新版本。

标签: `Google Play` · `Android App Bundle` · `Release tracks` · `Mobile distribution`. 资料审阅日期: 2026-12-03.

**[CrazyGames · 预览构建并提交基础发行](https://docs.crazygames.com/#launching-on-crazygames)**

先在开发者预览中检查桌面与移动端，再准备游戏描述、操作说明和封面。官方指南分别说明基础发行与全面发行，以及每一步需要提交的资料。

标签: `CrazyGames` · `Browser games` · `Store submission` · `Preview build`. 资料审阅日期: 2026-12-03. 延伸阅读: [游戏提交要求](https://docs.crazygames.com/requirements/intro/)

**[Poki · 上传原型并准备发行](https://developers.poki.com/guide/adding-your-game)**

准备可在桌面、平板和手机上玩的构建。按平台说明上传并用 Inspector 检查，再申请首轮玩家反馈。后续可按官方说明了解申请全球发行前的各个阶段。

标签: `Poki` · `Browser games` · `Prototype distribution` · `Store submission`. 资料审阅日期: 2026-12-03. 延伸阅读: [从玩家试玩到审核的流程](https://developers.poki.com/guide/how-testing-works)

**[Roblox · 发布起始场景并设置可玩对象](https://create.roblox.com/docs/production/publishing/publish-games-and-places)**

按 Creator Hub 指引把首个场景保存到云端，再配置受众。对照官方文档区分编辑者专用、指定试玩者和公开发行三种范围，并核对权限是否对应预期对象。

标签: `Roblox Studio` · `Places` · `Audience controls` · `Store submission`. 资料审阅日期: 2026-12-03. 延伸阅读: [配置游戏和场景](https://create.roblox.com/docs/projects/configure-games)

**[Ren’Py · 翻译台词、菜单并切换字体](https://www.renpy.org/doc/html/translation.html)**

在 Ren’Py 启动器生成一种语言的文件，查看台词块和界面字符串的结构。添加一行翻译和语言专用字体或图片，再在游戏里切换语言，核对文字与排版。

标签: `Ren’Py 8.6` · `Localization` · `Visual novels` · `Fonts`. 资料审阅日期: 2026-12-03.

**[Cocos Creator · 构建微信小游戏](https://docs.cocos.com/creator/3.8/manual/en/editor/publish/publish-wechatgame.html)**

准备自己的场景，或跟着 Hello World 教程搭一个立方体。在 Creator 中指定微信开发者工具的路径，选择微信小游戏构建目标并填入小游戏 AppID。构建后，检查 project.config.json 中的 AppID 和 game.json 中的屏幕方向，再用微信开发者工具运行预览。公开发布还需提交微信审核。

标签: `Cocos Creator` · `WeChat Mini Games` · `Build configuration` · `WeChat DevTools`. 资料审阅日期: 2026-12-03. 延伸阅读: [Hello World 入门场景](https://docs.cocos.com/creator/3.8/manual/en/getting-started/helloworld/) · [中文版构建指南](https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-wechatgame.html)

**[Godot · 导出 Android 游戏](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html)**

配置 Android 工具链和项目导出预设，用 APK 在设备上检查能否启动。导出 AAB 时，安装 Gradle 构建模板，选择发布密钥库并取消调试导出选项。教程涵盖打包和签名，商店提审需另在 Play Console 中完成。

标签: `Godot` · `Android` · `Release signing`. 资料审阅日期: 2026-12-03. 延伸阅读: [配置 Android Gradle 构建](https://docs.godotengine.org/en/stable/tutorials/export/android_gradle_build.html)

</details>

### 发行平台

| 资源 | 用途与范围 | 所属集合 | 阶段 |
| --- | --- | --- | --- |
| [CrazyGames](https://developer.crazygames.com/) | 畅玩浏览器游戏，并准备用于 CrazyGames 提交、测试与上线的 Web 构建包。 | 工具与平台 | 发布 |
| [Epic Games Store](https://store.epicgames.com/en-US/distribution) | 浏览游戏发行作品，并通过 Epic 自助开发者工具准备商店分发。 | 工具与平台 | 发布 |
| [GOG](https://www.gog.com/submit-your-game) | 探索无 DRM 的桌面游戏发行版，并向 GOG 精选目录提交作品。 | 工具与平台 | 发布 |
| [itch.io](https://itch.io/developers) | 发掘独立游戏，并发布包含浏览器构建或可下载版本的项目主页。 | 工具与平台 | 发布 |
| [Steam](https://partner.steamgames.com/) | 发现桌面游戏，并使用 Steamworks 准备商店页面、构建包、测试与发行。 | 工具与平台 | 发布 |
| [Google Play Console](https://developer.android.com/distribute/console) | 在 Google Play 管理 Android 游戏构建、测试渠道、商店页面和分阶段发布。 | 工具与平台 | 测试验证 / 发布 |
| [App Store Connect](https://developer.apple.com/app-store-connect/) | 通过 TestFlight 分发游戏测试版、管理商店页面，并将构建提交 App Review 审核。 | 工具与平台 | 测试验证 / 发布 |
| [Poki for Developers](https://developers.poki.com/) | 向 Poki 提交网页游戏构建，用于试玩、质量检查和有审核的浏览器发行。 | 工具与平台 | 测试验证 / 发布 |

<details>
<summary>输入、输出、局限与延伸阅读</summary>

**[CrazyGames](https://developer.crazygames.com/)**

CrazyGames 托管浏览器游戏，并提供独立的开发者门户与文档，涵盖提交规范、技术要求、SDK 集成与测试流程。提交作品需经过 QA 审核，Basic Launch 与 Full Launch 具有不同的要求和可用范围。支持的 Web 技术覆盖多种引擎。平台上的可玩构建属于发行产物，并不证明完整游戏源码公开或由 AI 开发。

标签: `Publishing` · `Game discovery` · `Browser games`. 资料审阅日期: 2026-10-20. 延伸阅读: [在 CrazyGames 浏览游戏](https://www.crazygames.com/) · [CrazyGames 发布文档](https://docs.crazygames.com/) · [CrazyGames 提交要求](https://docs.crazygames.com/requirements/intro/)

- **演示 · 服务:** [在 CrazyGames 浏览游戏](https://www.crazygames.com/). 浏览器游戏门户。各作品有各自的输入、设备和网络要求。
- **源码 · 不可用:** 平台列表不是游戏源码. 通过浏览器分发的文件并不自动等同于完整的可维护项目；需单独核实创作者提供的源码。
- **教程 · 教程:** [CrazyGames 发布文档](https://docs.crazygames.com/). 官方 Web 游戏要求、SDK 指南、测试工具和发布工作流。

**[Epic Games Store](https://store.epicgames.com/en-US/distribution)**

Epic Games Store 提供玩家商店与 Epic Developer Portal 发行工具，用于管理商品页、构建包、优惠活动与版本更新。分发不绑定特定引擎，使用 Unreal Engine 并非前提条件。开发者仍需完成账号入驻并满足商店的内容与产品要求。商店页面不同于浏览器试玩、AI 开发声明或完整源码。

标签: `Publishing` · `Game discovery` · `Desktop games`. 资料审阅日期: 2026-10-20. 延伸阅读: [在 Epic Games Store 浏览游戏](https://store.epicgames.com/en-US/) · [Epic Developer Portal 文档](https://dev.epicgames.com/docs/dev-portal)

- **演示 · 服务:** [在 Epic Games Store 浏览游戏](https://store.epicgames.com/en-US/). 玩家商店页面。请查看各产品的发布状态与支持系统；商店本身不是可玩项目。
- **源码 · 不可用:** 平台列表不是游戏源码. 游戏源码和复用许可必须独立于 Epic Games Store 上架状态单独核实。
- **教程 · 教程:** [Epic Games Store 发布概览](https://store.epicgames.com/en-US/distribution). 官方自助分发概览与常见问题，涵盖开发者配置和商店要求。

**[GOG](https://www.gog.com/submit-your-game)**

GOG 是精选式数字游戏商店，提供无 DRM 发行版及可选桌面客户端。官方提交表单是开发者提报作品的入口，但提交并不保证通过审核或立即上架。请核对每款游戏支持的操作系统、版本与发行状态。无 DRM 分发并不等同于公开游戏源代码。

标签: `Publishing` · `Game discovery` · `Desktop games`. 资料审阅日期: 2026-10-20. 延伸阅读: [在 GOG 浏览游戏](https://www.gog.com/en/games) · [向 GOG 提交游戏](https://lp.gog.com/submit-your-game/en)

- **演示 · 服务:** [在 GOG 浏览游戏](https://www.gog.com/en/games). 桌面游戏目录。请检查具体作品和系统要求，而不要假设可在浏览器游玩。
- **源码 · 不可用:** 平台列表不是游戏源码. 无 DRM 描述的是分发限制，而不是是否提供完整源码或可复用素材。
- **教程 · 服务:** [向 GOG 提交游戏](https://www.gog.com/submit-your-game). 包含嵌入式开发者表单的官方提交页面。是否收录需另行审核决定。

**[itch.io](https://itch.io/developers)**

itch.io 支持创作者管理游戏主页、截图、安装包、开发日志与更新记录。HTML5 构建可在浏览器中直接运行，其他版本可按平台标签提供下载。项目主页也可能仅包含试玩 Demo 或开发中版本，因此需检查实际上传文件与说明。发布可玩构建并不自动代表其源码公开。

标签: `Publishing` · `Game discovery` · `Browser games` · `Desktop games`. 资料审阅日期: 2026-10-20. 延伸阅读: [在 itch.io 浏览游戏](https://itch.io/games) · [创建你的第一个 itch.io 页面](https://itch.io/docs/creators/getting-started)

- **演示 · 服务:** [在 itch.io 浏览游戏](https://itch.io/games). 同时包含浏览器游戏和可下载游戏的独立游戏目录。可用性与许可因项目而异。
- **源码 · 不可用:** 平台列表不是游戏源码. 创作者可能会单独发布源码，但游戏页面或可下载二进制文件本身不等于完整项目源码。
- **教程 · 教程:** [创建你的第一个 itch.io 页面](https://itch.io/docs/creators/getting-started). 官方指南，涵盖项目信息、上传、分类、发布和更新。

**[Steam](https://partner.steamgames.com/)**

Valve 的 Steam 商店面向玩家分发已发布游戏；Steamworks 是用于合作伙伴入驻、商店展示、构建上传、测试与更新的开发者门户。发布前需完成合作伙伴设置并通过商店页面及构建审核。“即将推出”页面、试玩 Demo 与正式发售属于不同阶段。上架 Steam 并不证明 AI 参与创作或公开游戏源码。

标签: `Publishing` · `Game discovery` · `Desktop games`. 资料审阅日期: 2026-10-20. 延伸阅读: [在 Steam 浏览游戏](https://store.steampowered.com/) · [Steamworks 入门](https://partner.steamgames.com/doc/gettingstarted)

- **演示 · 服务:** [在 Steam 浏览游戏](https://store.steampowered.com/). 游戏商店页面。请查看各产品的发布状态、支持系统和获取要求；这不是嵌入式浏览器演示。
- **源码 · 不可用:** 平台列表不是游戏源码. 每款游戏的完整源码都必须单独核实；Steam 页面本身不提供源码。
- **教程 · 教程:** [Steamworks 入门](https://partner.steamgames.com/doc/gettingstarted). 官方发布工作流，涵盖合作伙伴配置、构建、商店展示与发布审核。

**[Google Play Console](https://developer.android.com/distribute/console)**

上传 Android App Bundle 后，可选择内部、封闭、开放测试或正式发布渠道，并在发布前检查商店页面。账户需有发布权限，部分个人开发者账户须达到测试要求才能申请正式发布资格。

标签: `Android` · `Mobile games` · `Publishing` · `Android App Bundle` · `Play testing`. 资料审阅日期: 2026-11-26. 延伸阅读: [Google Play 发布流程](https://support.google.com/googleplay/android-developer/answer/9859348) · [Google Play Console 开发者后台](https://play.google.com/console/)

**[App Store Connect](https://developer.apple.com/app-store-connect/)**

创建应用记录并上传游戏构建后，可将版本分配给 TestFlight 内部或外部测试者。正式上线前准备商店页面，并提交选定构建审核。操作需要 Apple Developer Program 访问权限和相应账户角色。

标签: `iOS` · `macOS` · `TestFlight` · `Publishing` · `Mobile games`. 资料审阅日期: 2026-11-26. 延伸阅读: [App Store Connect 发布流程](https://developer.apple.com/help/app-store-connect/get-started/app-store-connect-workflow/) · [TestFlight 测试版分发概览](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/)

**[Poki for Developers](https://developers.poki.com/)**

准备适配桌面、手机和平板的网页构建。申请试玩前，可用 Poki Inspector 检查 SDK 集成和技术要求。提交后先经过内容审核，公开发行还需满足 Poki 的质量要求并通过平台筛选。

标签: `Browser games` · `HTML5` · `Publishing` · `Poki SDK` · `Playtesting`. 资料审阅日期: 2026-11-26. 延伸阅读: [向 Poki 提交网页游戏](https://developers.poki.com/guide/adding-your-game) · [Poki 技术与质量要求](https://developers.poki.com/guide/requirements-quality)

</details>

## 延伸阅读与实践

- [智能体：模型、执行框架、技能与 MCP](../ecosystem/agents.md)
- [引擎生态：文档、源码、测试与社区实践](../ecosystem/engines.md)
- [面向 2D 和 3D 的 AI：评测版本、资产流水线与发布边界](../ecosystem/2d-3d-development.md)
- [世界模型：代码状态、混合渲染、视频模拟与显式 3D](../ecosystem/world-models.md)
- [Three.js 原型：改变规则后复测同一条路线](../guides/practical-guide.md)

## 维护

目录内容仅编辑 `data/segments/*.json`。运行 `npm run build` 重新生成列表和网站，运行 `npm run check` 验证数据与生成输出。没有自动抓取或定时更新。代码、权重、数据和服务可能分别适用不同许可；使用前请阅读相关官方条款。外部项目归各自作者所有。
