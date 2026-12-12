# 游戏开发智能体的任务验收与基准选择

验收游戏开发智能体提交的修复，需要同时验证目标功能和原有行为。以下用塔防商店调价为例，检查实际扣款与波次推进，再按评测目标选用相应的基准。各研究公开的代码与数据见[复现参考](benchmarks.md)。

## 定位生成补丁引入的回归

从同一份工程产生三个构建。保留原版，人工制作一份最小参考补丁，让智能体在独立副本中修改。三版接收完全相同的输入。若两份补丁都通过交易测试，却只有智能体版本无法推进波次，从最后一个相同状态回放，检查首个分歧事件。构建失败也要纳入[端到端成功率的分母](benchmarks.md)。

分别从 2D 商店按钮和 3D 商人交互发起交易。两者都应在每次确认时只产生一条购买指令。若接近商人时已经自动购买，点击后的余额即使正确，也可能隐藏了一次被拒绝的重复购买。分别统计购买请求与实际提交次数，才能区分输入处理和[经济规则](../guides/game-design.md)的问题。

## 调价任务的验收用例

在测试关卡里只放一种可重复购买的升级，每次价格相同。要求智能体把单价从 8 枚金币改为 6 枚。每行都从零次升级开始，分别在模拟器和浏览器中购买一次。浏览器还要核对按钮上显示的价格。

| 初始金币 | 购买结果 | 剩余金币 | 升级次数 |
| --- | --- | --- | --- |
| 5 | 拒绝购买 | 5 | 0 |
| 6 | 购买成功 | 0 | 1 |
| 10 | 购买成功 | 4 | 1 |

在第三行的结果上再买一次。余额应保持 4 枚，升级次数仍为 1。接着按预设流程清完第一波敌人，确认第二波能正常开始。固定玩家策略、敌人配置和模拟时长，把判定代码放在智能体不能修改的位置。

先用三个版本验证测试。旧价版会在 6 枚金币时拒绝购买，免费版会在 5 枚时放行。只有正确改价的版本应全部通过。若按钮显示 6 枚，实际却扣了 8 枚，第三行的余额会暴露问题。

## 判定规则与运行记录

在[Claude 塔防项目](https://github.com/mdkess/claude-game/blob/8b02fe3de81755536d8cb7376fc47db093a8ae00/README.md)中，编码智能体负责修改工程，策略函数则读取内部状态和升级价格，代替玩家操作游戏。无界面模拟器可验证交易结果。按钮显示的价格和购买操作需在浏览器中另行检查。

在[模拟器实现](https://github.com/mdkess/claude-game/blob/8b02fe3de81755536d8cb7376fc47db093a8ae00/src/simulator/Simulator.ts)中，`success: true` 表示程序运行时没有抛出异常。即使防御塔已被摧毁，也可能返回这个值。判断游戏结果应查看购买历史、最终波次和存活时间。

每次运行都记录任务编号、构建版本、尝试序号、启动状态和各项检查结果。保留启动失败和重试记录。比较智能体时，先按任务配对，再汇总结果。参见[配对评分算例](benchmarks.md)。

| 评测目标 | 参考基准 | 关键证据 |
| --- | --- | --- |
| 检查并修改已有场景 | OpenGameEval | 修改前获取的信息和各阶段检查结果 |
| 修复或移植游戏 | SWE-Game | 目标行为是否恢复、既有功能是否保留 |
| 根据试玩反馈改进游戏 | Play2Code / PlaytestArena | 迭代完成后由独立评判器给出的结果 |
| 交付可玩的浏览器游戏 | WebGameBench | 运行时行为和获得有效评分的提交比例 |
| 补全多文件 Godot 工程 | JAMER / JamBench | 工程完整性和游戏对输入的实际响应 |
| 生成提供测试接口的游戏 | GameASG-Bench | 玩家操作前后的状态变化 |
| 发现已有游戏中的缺陷 | GBQA | 相对于已标注缺陷的召回率 |

商店调价属于修复任务。购买测试验证价格是否改对，第二波能否开始用于检查既有功能是否受损。下文依据已发表的评测方法和所查源码版本整理，未独立复现论文报告的成绩。

## 1. OpenGameEval 的状态检查与探索

OpenGameEval 要求所有阶段的检查均通过。[论文 v1](https://arxiv.org/html/2610.02563v1)排除四项任务后，对 113 项任务评分，其中 84 项核心任务与 29 项调试任务分别统计。13 个模型在每项任务上各尝试 16 次。核心任务中保留了十项未能区分模型表现的任务。统计探索行为时，预期实例字段为空应记为缺少标注。

[Roblox 仓库](https://github.com/Roblox/open-game-eval)以 MIT 许可提供 Lua 任务、场景、插件和提交客户端。公开参考解答覆盖 67 项任务。托管运行需要 Roblox 账号、OpenCloud 访问权限和模型凭证。本地插件不会调用智能体。私有运行环境和未公开的系统提示词限制了对[论文](https://arxiv.org/abs/2610.02563)的复现。详见[复现审查](benchmarks.md#evidence-and-revision-boundary)。

服务状态和任务判定应分开记录。README 标明默认超时为十分钟，[客户端代码检查](benchmarks.md)则发现轮询预算为 900 秒，且不含请求耗时。超时后仍需核实任务是否已取消。

## 2. SWE-Game 的缺陷修复与行为保持

SWE-Game 的 247 项任务来自 13 个类别的 41 款 Godot 游戏，涵盖根据简报或设计文档构建游戏、补全代码骨架、修复 83 个注入故障的案例，以及移植到 Unity。[论文 v3，2026 年 10 月 7 日](https://arxiv.org/html/2609.33678v3)

修复任务要在参考版、故障版和修复版上执行同一组检查。预先标明哪些检查应恢复通过，哪些应始终通过。重放参考输入时，增加一组无输入对照，排查自动触发的结果。评测程序通过插桩读取引擎状态。移植后的画面即使正确，只要角色能穿墙，碰撞检查就应判为失败。

比较成绩前先核对数据集。Touchstone-AI-Lab 的[固定版本的任务 JSON](https://github.com/Touchstone-AI-Lab/swe-game-tasks/blob/8459c64cb1839dbaffa9e2c23800363f13078425/tasks.json)和[网站说明](https://github.com/Touchstone-AI-Lab/swe-game-tasks/blob/8459c64cb1839dbaffa9e2c23800363f13078425/index.html)描述了 12 款游戏中的 156 项模组任务，与上述 Godot 基准不同。论文对应的可执行版本和复用条件仍待确认。

## 3. Play2Code 与 PlaytestArena 的独立评判

PlaytestArena 为八类浏览器游戏的 200 条生成提示分别规定预期行为。迭代期间，试玩智能体通过图形界面操作游戏，返回操作轨迹和修复建议，但看不到最终评分细则。最终评判器持有评分细则，不与试玩智能体共享记忆，也不参与迭代反馈。[GUI Agents for Continual Game Generation，v2](https://arxiv.org/html/2605.28258v2) · [作者项目页面](https://continual-game-generation.vercel.app/)

将每次构建与对应的操作轨迹、修复请求一同保存，记录任务之间是否沿用了记忆。对时序敏感的失败，先将输入时间戳与游戏响应对齐，排除评测端操作延迟的影响。

[演示仓库，版本 `8c5e167`](https://github.com/RunRiotComeOn/gui-agents-for-continual-game-generation/tree/8c5e1675fc25da0876e48dcbe1da5f5f4e57bed7)包含八个浏览器演示。[README](https://github.com/RunRiotComeOn/gui-agents-for-continual-game-generation/blob/8c5e1675fc25da0876e48dcbe1da5f5f4e57bed7/README.md)将其描述为静态展示页，[所有者资料](https://github.com/RunRiotComeOn)可佐证仓库与作者的关联。完整任务集、评分细则和可执行评判器仍待确认。仓库根目录的 [Apache-2.0 LICENSE](https://github.com/RunRiotComeOn/gui-agents-for-continual-game-generation/blob/8c5e1675fc25da0876e48dcbe1da5f5f4e57bed7/LICENSE) 无法说明第三方素材的复用权限。

## 4. WebGameBench 的交付质量与评分覆盖率

WebGameBench 为 111 项任务固定了规格和构建部署流程。研究覆盖 12 个智能体的 14 种配置，检查输入、空间映射、游戏规则、状态转换、终局条件和重新开始功能。[论文 v1](https://arxiv.org/html/2605.17637v1) · [摘要](https://arxiv.org/abs/2605.17637)

报告质量指标时应同时列出评分覆盖率。按照[v2，第 4.1 节](https://arxiv.org/html/2605.17637v2)，覆盖率是获得有效标签的尝试占全部尝试的比例。可用率和优秀率都只以有有效标签的尝试为分母，优秀结果也计入可用结果。

- 提交物自身导致的构建、部署或访问失败，计为不可用。
- 评测程序故障、证据损坏和未解决的基础设施超时单独记录。这些情况可能无法评分。

例如，100 次尝试中有 90 次获得有效标签，其中 72 次可用，则覆盖率为 90%，可用率为 80%。与人工判断相比，可用性判定的一致程度高于三档质量分类。论文提供了评测方法，官方可运行评测程序和数据集许可仍待确认。

## 5. JAMER / JamSet / JamBench 的结构与运行指标

论文描述了 8,133 个经过验证的 2D Godot 项目。研究者人工核验其中 300 个作为评测项目，其余组成 JamSet。任务包括按主题生成游戏，以及在不同代码缺失程度下补全工程。[论文 v1，2026 年 6 月 18 日](https://arxiv.org/html/2606.19830v1)

先记录文件完整性、编译结果和运行时稳定性，再比较结构完整性得分与行为一致性得分。工程可能编译成功，但跨文件传递的信号始终没有到达目标节点。应核对 `eval_config` 中的玩家节点、跟踪信号和预期行为。无界面运行时虽然无需在线模型评分，这些配置仍由模型离线生成。[v2，第 3.3/4.4 节和附录 D.1](https://arxiv.org/html/2606.19830v2)

评测范围限于 Godot 项目代码。美术、音效质量和其他引擎需要另行测试。摘要与发布声明对可用性的表述存在差异，组建数据集前应确认发布地址和各源项目的许可。

## 用 OSSGameBench 构造任务集

[OSSGameBench 作者托管的 MSR 论文](https://nimmiw.com/papers/MSR_2026_data_and_tool_track.pdf)从 970 个候选仓库中去重得到 950 个游戏和工具仓库。论文链接的[Zenodo 记录 18359123，版本 v3](https://zenodo.org/records/18359123)发布于 2026 年 1 月 23 日。这些记录描述了开发历史。要将其转换为修复任务，需要先复现故障，再编写独立的验收测试。

### 数据版本与文件清单

| 检查项 | 构造任务时的注意事项 |
| --- | --- |
| 压缩包版本 | v3 的四个文件合计约 1 MB，包含脚本和辅助材料。历史[v2 记录](https://zenodo.org/records/17553539)另列出 65.8 GB 的压缩包，本次未检查其内容。 |
| 许可 | Zenodo 将记录标为 CC BY 4.0。各上游仓库、素材和讨论的使用条件需分别核对。 |
| 样本选择 | `filter_script.py` 筛选议题数超过十条的记录。判断主题覆盖范围前，先核对上游过滤步骤。 |
| 关联关系 | `pr_cross_repo_fix.py` 根据同一仓库内明确关闭议题的引用重建链接。仅靠文本匹配建立的链接需复查。 |
| 完整性 | 嵌套查询对标签、评审线程和评审评论分别设有 10、20、20 条上限。所查合并请求的提交记录查询没有继续读取分页链接。 |

所查 [Scripts.zip](https://zenodo.org/records/18359123/files/Scripts.zip?download=1) 和 [analysis.zip](https://zenodo.org/records/18359123/files/analysis.zip?download=1) 的 MD5 分别为 `b416d06113d02a7abdccb636508c0c9d` 和 `8c6155a7603b391ded1991caf69ed6b6`。数据存储结构见[附录](https://zenodo.org/records/18359123/files/online-appendix.pdf?download=1)。

核对议题、合并请求和提交之间的关联。按仓库族与日期划分任务集，避免向智能体提供目标修复和解决问题后的讨论。保留用于复现原始故障的测试以及检查原有功能的回归测试。参见[可复现性矩阵与具体客户端/检查器审查](benchmarks.md)。

## 6. GameASG-Bench 的行为测试接口

GameASG-Bench 有 47 个浏览器游戏任务，涵盖 12 类游戏，其中 32 个为 2D，15 个为 3D。智能体接收提示、玩法规格和测试接口约定，提交单个 `index.html` 文件。[论文 v1，2026 年 9 月 18 日](https://arxiv.org/abs/2609.21293v1)链接到[官方仓库](https://github.com/areal-project/GameASG-Bench)。[发布提交 `6427cb6`](https://github.com/areal-project/GameASG-Bench/tree/6427cb6517ce11ff350ec45fcae17b67c5aec245)包含全部 47 个任务的提示和对应的 L2 测试套件。[固定版本的 README](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/README.md)

1. **设置初始状态。** 通过 `window.__gameTest` 重置游戏、准备合法场景并获取稳定的状态快照。待测结果应由后续玩家操作触发。[契约](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/task/armor-alley/tdd.md)
2. **验证实际操作。** Armor Alley 测试套件结合键盘、鼠标输入和状态观测，检查资源变化、松键响应、暂停与终局状态。[检查](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/tests/armor-alley/checks.js) · [Chromium CDP 运行器](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/scripts/l2/run.js)
3. **隔离评测。** 使用 `docker_run.sh` 生成游戏时提供任务文档，不提供测试用例。用 `docker_test.sh` 验证已有 HTML 文件时无需模型密钥。输入以只读方式挂载，报告另行写入。[评估编排](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/docker_test.sh) · [入口](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/docker_test_entrypoint.sh)

严格成功要求有生成成功的记录和有效的评测结果，全部 L1 检查通过，P0 与 P1 均有适用检查且全部通过。P2 不计入。分母 `len(results)` 包含缺少摘要的任务目录。仅运行测试可计入单项检查结果，不能计为严格成功。论文报告的最佳严格成绩为 26/47。[报告实现](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/scripts/gen_report.py)

仓库采用 [Apache-2.0](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/LICENSE) 许可，第三方材料另有条款。[固定发布版本的完整目录树](https://api.github.com/repos/areal-project/GameASG-Bench/git/trees/6c9c4e334bd166e924ed430f567ec78cb77feb9a?recursive=1)中没有参考实现的 HTML 文件。复现时，除了 [Dockerfile](https://github.com/areal-project/GameASG-Bench/blob/6427cb6517ce11ff350ec45fcae17b67c5aec245/Dockerfile) 固定的智能体命令行工具版本，还需记录基础镜像摘要、系统包、Chromium 和 `ws` 版本。

## 7. GBQA 的缺陷发现与定位

[论文 v1，2026 年 4 月 3 日](https://arxiv.org/html/2604.02648v1)评估智能体自主发现缺陷的能力。30 个游戏环境中共有 124 个经人工核验的缺陷。智能体通过后端 API 交互。仅靠探索得到的结果，应与可读取规格或源码的结果分开报告。评判器将报告与标注匹配，计算召回率。仅凭该指标无法判断误报情况、视觉缺陷或修复是否成功。[论文第 3–5 节](https://arxiv.org/html/2604.02648v1)

作者的[论文页面](https://huggingface.co/papers/2604.02648)链接到该仓库。所查两个版本适用的测试不同。

| 版本 | 可核实的内容 | 比较限制 |
| --- | --- | --- |
| [论文时期的仓库快照 `ca7e3fb`](https://github.com/camel-ai/GBQA/tree/ca7e3fb652a2e4826d0f14392a9a390522a1f1a7) | 一个 Dark Castle 环境，包含[三个标注缺陷](https://github.com/camel-ai/GBQA/blob/ca7e3fb652a2e4826d0f14392a9a390522a1f1a7/hub/dark-castle/bugs/dark-castle.json)，以及智能体、提示和评测程序 | [完整目录树](https://api.github.com/repos/camel-ai/GBQA/git/trees/ca7e3fb652a2e4826d0f14392a9a390522a1f1a7?recursive=1)缺少完整的 30 款游戏语料和许可文件 |
| [后续修订版本 `500e5ea`](https://github.com/camel-ai/GBQA/tree/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc) | [README](https://github.com/camel-ai/GBQA/blob/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc/README.md)描述了有提示的缺陷诊断任务，按参考补丁核对源码位置。[目录树](https://api.github.com/repos/camel-ai/GBQA/git/trees/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc?recursive=1)包含三个 Dark Castle 任务和一个模板。 | [钥匙碎片清单](https://github.com/camel-ai/GBQA/blob/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc/gbqa/tasks/dark-castle-key-fragment-combine/gbqa.yaml)指定了中等程度的提示和单独的上游版本。定位正确仍需另测修复行为 |

后续版本包含 [Apache-2.0 LICENSE](https://github.com/camel-ai/GBQA/blob/500e5ea252ee7afccc275b0e28fbd6de8c8f5dfc/LICENSE)。另行获取的素材和软件需分别核对使用条件。比较召回率前，应根据论文核实环境清单、标注、任务版本与评测配置。
