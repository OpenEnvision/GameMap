# 生成式 2D 关卡与 3D 场景的验收标准

验收一间可选的奖励房，需要验证两条路线。第一条路线绕过奖励房，直接通关。第二条路线进入房间、取得奖励后仍能通关。在同一张生成地图上测试两条路线，并记录最先失败的步骤。

## 从关卡表示追踪到玩家行为

| 阶段 | 检查内容 | 保留的证据 |
| --- | --- | --- |
| 生成要求 | 标出入口、奖励和出口。对“减少敌人”等定性要求，在采样前规定数量范围。 | 原始要求、数量限制和生成布局 |
| 路径搜索 | 同时跟踪位置和背包。即使房间相连，钥匙若在它要打开的门后，支路仍然不可达。 | 两条可行路径或第一个未满足的前提 |
| 运行验证 | 用实际角色控制器重放两条路线，核对跳跃距离和拱门净空。直接设置坐标会绕过这些限制。 | 输入序列、碰撞事件、拾取和通关状态 |
| 入口辨识 | 观察初次游玩的玩家，不提示支路位置。 | 首次转向、错过的入口和需要的提示 |

**判定示例。** 求解器找到了两条路线，角色却被不可见的碰撞体挡住，应记录为实际通行失败。如果角色能进入房间，但玩家没有注意到入口，应保留通行成功的结果，另记入口辨识情况。

Sébastien Bénard 介绍了怎样按用途设计房间，再按约束将房间组合成区域。以人工设计的关卡为基准时，先统一房间用途和角色移动能力。[《死亡细胞》设计回顾](https://deepnight.net/tutorial/the-level-design-of-dead-cells-a-hybrid-approach/) · [比较关卡生成器](level-generators.md)

## 统计同时符合设计要求且能够通关的关卡

生成奖励房之前，先分别规定两项验收条件。设计检查要求恰好有一间支路房间，房内有奖励且没有敌人。运行检查要求既能直接通关，也能领取奖励后通关。两条路线都从同一布局的初始状态出发，并使用固定的操作预算。奖励房中出现敌人时，设计检查会失败，两条路线却可能仍然可行。

假设一批 20 个布局得到下表所示的结果。这是一组计算示例。即使控制器尝试多次，原始统计表也应按布局保留一行记录。

| 设计检查 | 两条路线均通过 | 至少一条路线失败 | 合计 |
| --- | --- | --- | --- |
| 通过 | 13 | 3 | 16 |
| 未通过 | 2 | 2 | 4 |
| 合计 | 15 | 5 | 20 |

同时通过两项检查的比例为 `13/20 = 65%`。如果只知道各项合计数，同时通过的布局至少有 `16 + 15 − 20 = 11` 个，至多有 `min(16, 15) = 15` 个。假设两项检查结果相互独立，将通过率相乘得到 `0.8 × 0.75 = 0.6`。实际布局的几何条件可能同时影响两项结果，因此应保留逐关对应的判定。

### 定位绕行失败的原因

在符合设计要求却未能通关的 3 个布局中选择一个，保存最后可达的位置和首次未能生效的输入。保留一个已知能通过的障碍物版本作为对照。

- 在 2D 关卡中，记录起跳位置、水平速度和落地接触点。如果求解器默认相邻平台之间都能跳过去，就用实际加速度和跳跃时长复现它给出的动作。确认无法完成的跳跃后，从搜索图中移除对应的边。
- 在 3D 场景中，分别检查拱门外观、碰撞体和[烘焙后的导航网格](navigation.md)。如果玩家能穿过拱门而智能体找不到路线，比较烘焙时使用的半径与角色控制器的半径。若两者都撞上障碍，应先检查碰撞体，再决定是否重新烘焙。

修改障碍物后，直接通关的路线也要重测。拓宽拱门后，原本可以直接通关的路线可能意外穿过奖励房。分别报告原始生成结果和修复后的通过率。

## 版本与发布状态

| 资源 | 一手证据 | 必须保留的限定条件 |
| --- | --- | --- |
| [GameDevBench](https://github.com/waynchi/gamedevbench) | [54589a47 版本的 README](https://github.com/waynchi/gamedevbench/blob/54589a477d6c1a15255707a861db6b01126797aa/README.md#L57-L70)：概述与先决条件 | 仓库及[论文 v2，2026-06-30](https://arxiv.org/abs/2602.11103v2) 描述了 333 项任务；[论文 v1，2026-02-11](https://arxiv.org/abs/2602.11103v1) 描述了 132 项。官方验证和排行榜运行要求 Godot 4.4.1。不同版本的数据集大小及排行榜结果不应混用。 |
| [GameEngineBench](https://arxiv.org/html/2607.03525v2) | 论文 v2 摘要与评估协议 | 九个真实 UE 项目及 110 项局部 C++ 任务。编译与 Play-in-Editor 监听服务器测试向 LLM 评判器提供证据，其行为正确性判定定义了 pass\@1。论文所链接的 Nitrode-Research 仓库在本次审查期间返回 404；可运行代码的可用性仍未核实，论文是一手入口。 |
| [OpenGame](https://github.com/leigest519/OpenGame) | [c9bea377 版本的 README](https://github.com/leigest519/OpenGame/blob/c9bea37786af524bf3bbe802f2b67d23816fa5c0/README.md)：Game Skill 与 OpenGame-Bench | 代理框架已公开，其 CLI 支持可配置的 OpenAI 兼容端点。论文描述了 GameCoder-27B；仅凭框架发布不能核实模型权重是否可用。独立评估流水线仍被描述为即将发布。 |
| [GameXpert-Bench](https://github.com/Kwen-Chen/GameXpert-Bench) | [90d41e31 版本的 README](https://github.com/Kwen-Chen/GameXpert-Bench/blob/90d41e31d0c97c13981e65c3ba4a76a3c82add53/README.md)、[快照目录树](https://github.com/Kwen-Chen/GameXpert-Bench/tree/90d41e31d0c97c13981e65c3ba4a76a3c82add53) | 审查时，该仓库是项目页面脚手架，数据、代码和模型尚在准备发布中。可以引用论文协议；不能假定存在可下载运行的基准。 |
| [GameGPT](https://arxiv.org/abs/2310.08067) | 论文摘要及 [5516598c 版本的目录树](https://github.com/leyiwo/GameGPT/tree/5516598c9865a1d44684aedb0c04e5b6a0e5ad97) | 已检查的仓库快照仅包含 PDF 和 README。此条目描述研究架构，不承诺完整实现。 |
| [GameGen-Verifier](https://github.com/NetX-lab/GameGen-Verifier) | [2604b6b7 版本的 README](https://github.com/NetX-lab/GameGen-Verifier/blob/2604b6b7330ca93c2e9fcb1036daf8cdf660aade/README.md)、[快照目录树](https://github.com/NetX-lab/GameGen-Verifier/tree/2604b6b7330ca93c2e9fcb1036daf8cdf660aade) | 执行框架、验证器技能和脚本已公开。生成游戏、缓存、截图和完整运行日志并未全部随代码分发。README 描述的示例/发现路径与已检查的目录树不同；本地配置及可运行完整性仍未核实。 |
| [Agent Game Forge](https://github.com/0x0funky/agent-game-forge) | [96c8e15e 版本的 README](https://github.com/0x0funky/agent-game-forge/blob/96c8e15e450fc6fa4c96c60d1ddef41b0df43276/README.md#L190-L224)：项目状态 | 默认使用 JS + Canvas。README 称现有 Godot 项目仍可加载和编辑，而一等 Godot 支持和 Unity 仍在路线图上。该项目标为正式发布前阶段。 |
| [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) | [5324342f 版本的 README](https://github.com/0x0funky/agent-sprite-forge/blob/5324342fdfab72430f4e9604f3fe427009f8596d/README.md#L253-L268)、[已知局限](https://github.com/0x0funky/agent-sprite-forge/blob/5324342fdfab72430f4e9604f3fe427009f8596d/docs/known-limitations.md#engines-and-players) | 对于 0.4.0，作者报告了在解析层面的往返测试，但未做 Godot、LDtk 或 Aseprite 编辑器导入检查。Tiled 重新渲染检查使用内置读取器和 pytiled-parser，而非 Tiled GUI。 |

发布信息以 2026-10-19 核对的版本为准，核查范围限于源码和文档。GameGen-Verifier 的仓库将描述文件放在 `VeriGame/`，而 README 和[流水线指南](https://github.com/NetX-lab/GameGen-Verifier/blob/2604b6b7330ca93c2e9fcb1036daf8cdf660aade/docs/pipeline.md)使用 `descriptions_example/`。[技能指南](https://github.com/NetX-lab/GameGen-Verifier/blob/2604b6b7330ca93c2e9fcb1036daf8cdf660aade/docs/skills.md)说明了重建符号链接的方法。运行前应核对输入目录、后端以及 `.codex/skills` 和 `.claude-plugin/plugin.json` 两个路径。所查版本中未找到这两个路径。

## 2D：不同阶段的贡献

- [MarioGPT](https://github.com/shyamsn97/mario-gpt)：将语言条件转化为字符网格关卡。`play()` 和 `run_astar()` 启动模拟；已检查的封装程序不返回结构化的可玩性结论。参见[请求约束与评估器边界](#mariogpt-requested-constraints-and-executable-verdicts)。代码标为 MIT；代码许可证并不授予原游戏素材的权利。
- [GAVEL](https://github.com/gdrtodd/gavel)：Ludii 规则代码经过语言模型变异和质量—多样性搜索。[论文](https://arxiv.org/abs/2407.09388) 研究新颖的棋盘游戏规则。它适合策划和规则设计阶段，不能替代实时动作游戏的试玩测试。
- [Cardiverse](https://github.com/danruili/Cardiverse)：机制图、检索及对局记录将设计连接到 Python 原型。仓库标为 MIT。其 [7968de99 版本的可复现性声明](https://github.com/danruili/Cardiverse/blob/7968de994f8e1e82ad269a30816c2599c2eee1b6/README.md#L384-L401) 称论文使用了 Bicycle 游戏描述，而公开描述是在 ChatGPT 辅助下手工编写的；这些替代输入可能改变生成的代理和结果。
- [Text2Game](https://github.com/boltomli/t2g)：长文本提取以及合并后的世界、角色和事件数据导向 Twine HTML 或 Godot 视觉小说。其范围是叙事原型，而非通用游戏生成。
- [PixelLab MCP](https://www.pixellab.ai/mcp)：商业素材服务，为角色朝向、动画和瓦片集提供有文档说明的工具。API/MCP 输出、引擎碰撞、动画事件及导入配置是不同的任务。
- [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge)：一项技能及确定性素材处理链，代码标为 MIT。生成依赖外部图像或视频能力。应记录服务提供方路线、版本、参考图像、帧顺序、锚点及导出检查。

## 3D：执行接口、模型与环境系统

| 资源 | 输出或用途 | 一手材料支持的许可证或局限 |
| --- | --- | --- |
| [3AGameFactory](https://github.com/OpenDCAI/GameFactory-3A) | 多模态素材流水线、技能及引擎原生代码适配器 | Apache-2.0。外部模型、引擎和素材保留各自条款。README 演示混用了生成模型、Mixamo 和现有场景。3A 名称不是质量评级。 |
| [Unity Agent Plugin](https://docs.unity.com/en-us/ai/unity-plugin/about-unity-plugin) | Unity 维护的代理上下文，涵盖 2D、UI、渲染、物理及其他任务；Unity 6.0+ | 请分别核查[官方来源](https://github.com/Unity-Technologies/unity-agent-plugin/tree/main/skills)及产品配置。 |
| [MCP Unity Editor](https://github.com/CoderGamester/mcp-unity) | 场景、组件、Prefab、控制台及 Test Runner 操作 | README 标为 MIT。由社区维护，与 Unity 官方工具分开。其 FAQ 警告 Play Mode 域重载可能中断桥接连接；应核实实际测试完成情况和配置。 |
| [MCP for Blender](https://github.com/ahujasid/blender-mcp) | Blender Python、对象、材质及多视角视觉反馈 | MIT。README 明确其为第三方项目。其软件包名现为 `mcp-for-blender`。 |
| [Unreal MCP](https://github.com/chongdashu/unreal-mcp) | Actor、Blueprint 图及视口操作 | README 标为 MIT、UE 5.5+ 及实验性。 |
| [Godot 3D Asset Builder](https://github.com/LuigiDeFacci/godot-create-3d-assets) | 将原生几何体和现有资源转为 PackedScene 素材，再进行碰撞、导航和视觉检查 | MIT。需要兼容的 Godot MCP 能力；这不是生成模型。 |
| [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) | 从图像到网格再到纹理，支持 GLB/OBJ 和 Blender 插件 | 仓库采用专用许可证。开放模型可用不意味着采用 MIT 条款。2.0、2.1 和 2.5 是不同版本。 |
| [TRELLIS](https://github.com/microsoft/TRELLIS) | 图像或文本转为 SLAT，再转为网格、高斯或辐射场；网格可导出为 GLB | 模型与大部分代码采用 MIT。README 指出部分渲染及几何子模块采用其他许可证。 |
| [TripoSR](https://github.com/VAST-AI-Research/TripoSR) | 基于单张图像的前馈式 3D 重建 | README 声明代码和预训练模型采用 MIT。导出后仍需检查拓扑、碰撞和性能。 |
| [Infinigen](https://github.com/princeton-vl/infinigen) | 参数化程序规则生成 Blender 场景、几何体、材质及标注 | 仓库标为 BSD-3-Clause，部分后续程序化代码派生自 CC0 来源。它不是语言模型。现有的[旧版生成/导出契约](../production/tools.md#infinigen-staged-generation-and-export-acceptance)区分了旧版与 V2 预览接口、代码许可及输出权利。 |
| [Holodeck](https://github.com/allenai/Holodeck) | 在 AI2-THOR 中将文本转为布局及素材组合，[362b8ed9 版本的 README](https://github.com/allenai/Holodeck/blob/362b8ed948b867b69a72f1f9491f4caa88419bfc/README.md#L30-L68) 记录了 Unity 加载方法 | 仓库标为 Apache-2.0。主要目标是具身 AI 环境生成。论文于 2023-12-14 首次出现在 arXiv，早于 CVPR 2024 正式发表。[Unity 桥接](https://github.com/allenai/Holodeck/blob/362b8ed948b867b69a72f1f9491f4caa88419bfc/connect_to_unity.py#L23-L51)通过 AI2-THOR 加载场景 JSON，并使用外部素材目录；这并不能证明存在自包含的通用 Unity 导出。应单独跟踪外部素材。 |
| [Video2Game](https://github.com/video2game/video2game) | 将现实视频转为 three.js / UE 环境中的网格、外观及碰撞 | 仓库标为 MIT。[7bcf8ae7 版本的 README](https://github.com/video2game/video2game/blob/7bcf8ae754240b9fd2de75a154eb73c75a146b79/readme.md#L238-L273) 建议为 UE 使用完全漫反射网格（`--baking_specular_dim=0`），并警告 Cannon.js 物理集成工作量很大。其[检查清单](https://github.com/video2game/video2game/blob/7bcf8ae754240b9fd2de75a154eb73c75a146b79/readme.md#L24-L31)中的 Baking Finetune Module 和 GPT-4 Query 未勾选；这不能证明其他位置没有实现，或存在运行时不兼容。重建环境并非完整游戏。 |
| [BlenderLLM](https://github.com/FreedomIntelligence/BlenderLLM) | 指令转为 bpy 建模脚本，附有 BlendNet 和 CADBench | [f778bfd6 版本的发布 README](https://github.com/FreedomIntelligence/BlenderLLM/blob/f778bfd6992ddd675f7615d0eaf965a8576f2879/README.md#L44-L50) 报告了 12K 个 BlendNet 配对，而[论文 v1 §3.1.3](https://arxiv.org/html/2412.14203v1#S3.SS1.SSS3) 描述了 8K 个。范围仍限于基础建模，多轮交互和高级材质存在局限。请分别核查模型卡及数据集卡，不要假定它们共用同一许可证。 |

**BlenderLLM 许可。** 论文的[伦理声明](https://arxiv.org/html/2412.14203v1)将数据和模型标为 CC BY 4.0，[模型卡](https://huggingface.co/FreedomIntelligence/BlenderLLM/blob/095b8f8cdc606b59afa3128805aea233c1ba77b0/README.md)、[CADBench 卡](https://huggingface.co/datasets/FreedomIntelligence/CADBench/blob/62ab9da214eb305d41229a69c91df75b9d4f543e/README.md)和[滚动更新的 BlendNet 卡](https://huggingface.co/datasets/FreedomIntelligence/BlendNet)则标为 Apache-2.0。现有材料无法确定条款的优先顺序，复用前需核对具体文件的许可。

**AutoUE 导航。** [论文 v1 §3.7](https://arxiv.org/html/2603.07106v1#S3.SS7)描述了先移至目标再交互的过程。[源码固定版本 8686a4d5](https://github.com/Pluto156/AutoUE/blob/8686a4d51c19813f2b3368bd73f685a940db7531/PCGGen_UE/Plugins/LLMEditor/Source/LLMEditor/Private/Core/EvaluateExecutor/EvaluateExecutor.cpp#L174-L186)中的分派器会跳过移动指令，[交互路径](https://github.com/Pluto156/AutoUE/blob/8686a4d51c19813f2b3368bd73f685a940db7531/PCGGen_UE/Plugins/LLMEditor/Source/LLMEditor/Private/Core/EvaluateExecutor/EvaluateExecutor.cpp#L383-L431)直接调用处理函数。即使调用成功，角色能否实际到达目标仍有待验证。此结论仅适用于所查源码。

**Unity 集成。** [官方迁移指南](https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli)宣布弃用 `com.unity.ai.assistant` 内置的 MCP 服务。该指南仍支持命令行工具中的 `unity mcp`。第三方桥接工具有各自的版本周期。

## MarioGPT 的提示约束与可玩性判定

Sudhakaran 等人报告，在 250 个生成关卡中，Baumgarten 的 A* 控制器每关最多尝试五次，最终通过了其中的 88.4%。提示符合度按 1,000 个样本评估。两项比例相乘无法得出同时满足两项要求的实测比例。[MarioGPT 论文第 3、4 节](https://arxiv.org/html/2302.05981v3)

对每个关卡保存原始提示、原始格子图和每次尝试的结果。只有格子图符合要求且控制器在限定次数内通关，才能计为联合成功。[采样器](https://github.com/shyamsn97/mario-gpt/blob/e62bb2b0106a00734e724e272ba94fb179ad959a/mario_gpt/sampler.py)返回的描述由输出的格子图反推而来，核对时应以原始提示为准。[模拟器封装](https://github.com/shyamsn97/mario-gpt/blob/e62bb2b0106a00734e724e272ba94fb179ad959a/mario_gpt/simulator/simulator.py)会启动 Java 玩家，但不返回结构化判定结果，需另行采集实际通关状态。

## GAVEL 中的规则搜索与评价范围

GAVEL 在 Ludii 规则表示上进行搜索。候选规则需要先编译才能试玩，有些对局开局就结束，有些直到步数上限仍未分胜负。应保留生成数、编译成功数、进入试玩的数量及对局结果。最终入选游戏的评价再高，生成器每小时产出的可用候选仍可能很少。解读平衡性或完局率时，应交代对局策略和步数上限。[GAVEL 论文](https://arxiv.org/html/2407.09388v2) · [核查版本](https://github.com/gdrtodd/gavel/tree/1a849c3ba00c3ecb1194c202451a617ef0556b60)

## 设计者如何解读试玩轨迹

模拟玩家能够揭示通关与否之外的设计取舍。可以比较偏重收集宝物的策略与偏重快速抵达出口的策略。如果只有前者会进入奖励房，检查绕行对两种策略各自的距离、风险和收益有何影响。这里的差异依赖预先设定的策略目标；要讨论真实玩家喜欢什么，还得观察实际参与者。[MiniDungeons 项目](https://antoniosliapis.com/projects/project_minidungeons.php)

### 用 Sonic 轨迹比较不同训练阶段的策略

叠加不同代智能体的位置轨迹，可以看出训练后期的策略是否集中到同一条路线上。也要查看失败局。坑前的一小簇点可能来自反复坠落、超时结束，或成功玩家的短暂停留。结合轨迹终点与单局结果才能区分这几种情况。仅凭访问密度无法判断真实玩家觉得该处有多难。[Sonic 轨迹研究](https://ieee-cog.org/2020/papers/paper_205.pdf)

### SuSketch 的代理模型能为设计者预测什么

SuSketch 估计地图修改后可能产生的玩法变化。在自己的布局上检验这类预测器时，应在试玩前固定预测，再逐项比较预测变化与实测变化，并纳入预测器不看好的修改。若只测试系统推荐的方案，就很难了解被它排除的方案。[SuSketch 项目](https://antoniosliapis.com/projects/project_susketch.php) · [原始源码与发布材料核查记录](https://github.com/OpenEnvision/GameMap/blob/ccb5be4738ccb00d04cfa790d8a41e5271211ab8/docs/ecosystem/2d-3d-development.md)
