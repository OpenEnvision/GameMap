# 动作驱动世界模型的状态持久性测试

本测试验证一次操作如何影响玩家返回场景后的画面和可执行动作。测试场景包含一把钥匙和一扇锁着的门。两次测试从同一检查点开始，控制返回时的视角与间隔时长，只改变是否拾取钥匙。

## 设计终点视角相同的两段经历

选择钥匙可以开门、离开房间后拾取状态仍然保留的场景。A 组拾取钥匙，B 组从旁经过。让钥匙所在位置离开视野相同的时长，回到同一视角，再执行相同的开门操作。记录时间和视角上未能消除的差异。

| 观察项 | A 组，已拾取 | B 组，未拾取 |
| --- | --- | --- |
| 返回后地面上的钥匙 | 不再显示 | 仍然可见 |
| 开门前的背包 | 一把钥匙 | 没有钥匙 |
| 尝试进门的结果 | 门打开，角色能够通过 | 门仍上锁 |

如果系统只负责渲染引擎提供的轨迹，画面是否忠实由渲染结果判定，开门规则则在引擎中验证。[GameNGen 项目](https://gamengen.github.io/)评估了下一帧质量和观察者对短片的感知。本例通过两组对照，测量指定时间间隔后一次操作产生的影响。

## 四种不同方法

| 方法 | 权威世界表示 | 操作如何生效 | 对游戏开发的价值 | 需要验证的边界 |
| --- | --- | --- | --- | --- |
| 代码世界 / `code-world-model` | 可执行的状态、规则、转移和奖励函数 | 程序执行更新状态 | 可调试的玩法、规则发现、搜索和反事实测试  | 生成的代码是否覆盖规则；观测误差和隐藏状态 |
| 混合渲染 / `hybrid-renderer` | 引擎或程序维护状态；视频模型维护视觉上下文 | 引擎处理玩家输入，并将其转换为结构条件 | 从白盒获得高质量视觉效果，以及快速探索风格 | 控制偏差、身份保持、端到端延迟、GPU 显存和训练数据 |
| 神经模拟 / `neural-simulator`、`interactive-video` | 像素、视频 token 或潜变量的历史 | 神经网络根据操作和历史预测下一次观测  | 交互式想象、训练环境和体验探索 | 可重复的规则、计数、物品栏、碰撞和长期漂移 |
| 显式 3D 场景 / `scene-generation` | 高斯泼溅、面元和网格等空间资产 | 相机移动或场景编辑；玩法另行实现 | 场景资产、关卡概念、空间探索和引擎导出 | 网格质量、可行走性、碰撞、动画和动态交互 |

这里的 Coding World Model 主要指用代码表示外部世界。而 Meta FAIR 的 [CWM：用于世界模型代码生成研究的开放权重 LLM](https://arxiv.org/abs/2510.02387)学习的是代码和命令如何影响 Python 或容器环境状态。它是一个具备执行感知能力的编码模型。两种含义相关，但不应归为同一种游戏世界生成架构。另一个容易混淆的例子是 [Code2World](https://arxiv.org/abs/2602.09856)，它生成可渲染代码来预测下一个 GUI 状态。它是 GUI 世界模型，不作为游戏世界论文收录于此。

## 用离开再返回的路线检验主张

使用项目自有的测试场景，明确重置步骤。对有随机性的系统，从每段操作历史分别生成多次后续过程。每次保存输入序列、检查点、返回间隔、截图及接口可读取的状态。

| 结果 | 判定 |
| --- | --- |
| 背包状态正确，地面上的钥匙却再次出现 | 画面与状态不一致 |
| 没有钥匙也能进门 | 负责通行判定的组件违反规则 |
| 接口不提供背包信息 | 背包状态不可观测。单独报告钥匙是否可见及门的响应 |
| 系统无法恢复初始状态 | 无法完成配对比较。记录重置功能的限制 |

重新打开场景后再测一次，确认重置行为。GameNGen 的[v1 讨论](https://arxiv.org/html/2408.14837v1#S7)指出了历史信息有限和未覆盖交互带来的限制。以上测试是验证方案，尚未用于判定具体模型的表现。

## 同时检验每对操作历史的两种结果

[Valevski 等人](https://arxiv.org/abs/2408.14837)报告，GameNGen 在 DOOM 中预测下一帧的峰值信噪比为 29.4。即使小小的钥匙图标消失，整帧图像的相似度仍可能很高。要测量对玩法的影响，可在两段历史结束后执行相同的进门操作，只有角色越过门槛才计为进入。

假设得到以下 10 对结果。这组数据仅用于演示计算方法。

| 拾取后能否进入（A） | 未拾取能否进入（B） | 对数 | 含义 |
| --- | --- | --- | --- |
| 能 | 不能 | 6 | 正确区分两种情况 |
| 能 | 能 | 2 | 没有钥匙也能进入 |
| 不能 | 不能 | 1 | 持有钥匙仍无法进入 |
| 不能 | 能 | 1 | 两种行为与规则相反 |

拾取后的进入比例为 `8/10`，未拾取时为 `3/10`，两者相差 `8/10 − 3/10 = 0.5`。按单次运行统计，正确判定占 `(8 + 7) / 20 = 75%`。按成对结果统计，只有 `6/10` 的测试同时满足规则的两个条件。如果门始终锁着，单次判定仍有一半正确，却没有一对测试能通过。

先在立即返回的条件下统计这张表，再逐步延长离开时间。如果立即返回时就出错，应先核对拾取事件和重置过程，再分析记忆能力。若接口允许，可向模型隐藏背包界面后复测，检查输入中是否仍有钥匙的可见线索。只要当前帧的背包图标能说明持有钥匙，模型就可能仅凭这一帧作出正确判定。

如果后续过程含有随机性，应说明两组如何配对。两次独立抽样与共用同一随机数流所测得的联合成功率含义不同。比较不同时间间隔时要保持配对方法一致，并另报缺失的观测。

## 建议阅读顺序

1. **规则与规划：** WorldCoder → GIF-MCTS / CWMB → Code World Models for General Game Playing。从程序化世界模型为什么需要检查转移、合法操作、终止和奖励入手。
2. **模块化与不确定性：** FactorSim → PoE-World。前者研究从描述生成完整模拟器时的因子化；后者组合小型程序化专家来建模随机动力学。
3. **持久视觉世界：** Code World Model: Coding Agent as World Brain → Programmable World Model → CoDeR。比较由谁维护状态、如何处理相机视野之外的事件，以及状态如何成为渲染控制。
4. **可部署的混合渲染接口：** Magpie → SolarRenderer → StreamRender-H3。记录输入结构、首帧和提示词要求、分块、历史缓存、硬件和交互延迟。
5. **对照：** Genie、GameNGen、DIAMOND、GameFactory、Oasis 和 Genie 3。它们有助于解释视觉动力学和动作控制，但不会自动提供可编辑的代码世界。
6. **可导出的空间资产：** WonderWorld 和 Marble。评估接入 Blender、Three.js、Unity、UE 等工具管线所需的网格、碰撞和交互工作。对于基于高斯泼溅的交付，应检查[固定来源版本的编辑/导出/导入边界](../assets/validation.md#gaussian-splat-editing-and-delivery)：保留的项目状态、烘焙变换、实际格式版本以及独立的碰撞验收。

## 研究结果与已发布产物

以下发布信息来自文档与源码快照，未实际运行模型或引擎。仅查阅摘要或无法访问原文的情况详见[覆盖台账](../evaluation/review-coverage.md)。

- **CWM / World Brain：** 官方[环境说明](https://github.com/buaacyw/code-world-model/blob/17fa82ba2fb8168aa0d30fc51a1d1d0ebbc9180b/ENVIRONMENT.md)明确列出，公开内容为 MiniMax-H3 Ref2VA 推理组件、LoRA 和代理示例。创建代理的底层游戏代码不能再分发。不应将它描述为完全开源的智能体世界引擎。
- **Programmable World Model：** [已检查的仓库路线图](https://github.com/AlayaLab/PWM/blob/0286dc7a193a99f84c29f8d25fc67976311d0833/README.md#L29-L34)中，推理代码和预训练权重仍未勾选；其快照目录树包含 README 和预告资产。目录将其标记为论文，而非已完整发布的框架。
- **CoDeR：** [论文 v1 摘要](https://arxiv.org/abs/2609.26458v1)表示将公开代码和模型权重。这证明的是发布计划，而非已经完成发布。
- **SolarRenderer：** [a2371eae 版本的代码](https://github.com/Enderfga/SolarRenderer/tree/a2371eaecff9a8ab378b5ec36199c5863d138074)采用 Apache-2.0，但 [LoRA 权重](https://huggingface.co/Enderfga/SolarRenderer/blob/main/LICENSE)采用 MiniMax H3 Community License，其适用地域不包括欧盟、英国、韩国和美国。[数据集](https://huggingface.co/datasets/Enderfga/SolarRenderer-Data)混合了多种许可：UnrealZoo 片段采用 CC BY-NC 4.0，留出的引擎录制内容仅限研究使用。复用前应阅读各组件条款。控制/四步 LoRA 包含因果变体；[使用指南](https://github.com/Junchao-cs/SolarWM/blob/552cea30c8b1406c1f2c36c37dc233588d623306/docs/solar_renderer.md)规定了独立环境和 GPU 要求。
- **SolarWM：** [552cea30 版本的阶段矩阵](https://github.com/Junchao-cs/SolarWM/blob/552cea30c8b1406c1f2c36c37dc233588d623306/README.md)列出了 Wan2.2-5B 和 MiniMax-H3 的全部三个阶段；Wan2.2-14B 和 LTX-2.5 的后续阶段尚待推出。不同骨干模型需要独立运行时。主数据仓库包含标注和索引，潜变量载荷位于独立仓库，完整处理后的训练视频语料则需通过重建或经批准的访问获取。统一接口不代表各模型阶段齐备程度相同、附带原始语料，或采用共同许可。[主数据集](https://huggingface.co/datasets/junchaoh-cs/SolarWM-Data)和 [H3 权重仓库](https://huggingface.co/junchaoh-cs/SolarWM-H3-33B)目前要求同意共享联系信息；这些访问门槛与组件许可证是两回事。
- **GameFactory：** [已检查的仓库](https://github.com/KlingAIResearch/GameFactory/tree/0f2a38fede2d42251d6a6269d6c882b23cd0adbe)包含 GF-Minecraft 文档以及检测/可视化工具。论文描述了动作控制模块，但已检查的发布内容不能证明完整训练/推理管线或模型权重已发布。
- **Oasis：** [项目](https://oasis-model.github.io/)区分了其更大型的托管演示与采用 MIT 许可的 [500M 检查点](https://huggingface.co/Etched/oasis-500m)和[推理代码](https://github.com/etched-ai/open-oasis/tree/f59deef2c019c212bd0c5a3a5b986a51f3701847)。[当前权重访问页面](https://huggingface.co/Etched/oasis-500m)要求同意共享联系信息；这一访问门槛与 MIT 许可证是两回事。[固定版本的生成脚本](https://github.com/etched-ai/open-oasis/blob/f59deef2c019c212bd0c5a3a5b986a51f3701847/generate.py#L56-L63)使用初始帧和操作序列；它不能证明完整实时演示界面或训练管线已经发布。
- **Marble：** [官方介绍](https://www.worldlabs.ai/blog/marble-world-model)支持导出高斯泼溅、视觉网格和碰撞网格。这提供了空间资产，但不能证明已生成完整规则或任务系统。[网页应用网格指南](https://docs.worldlabs.ai/marble/export/mesh)将碰撞体导出对应到 Standard，将高质量带纹理 GLB 导出对应到 Pro；[网页应用与 World API 计费](https://docs.worldlabs.ai/marble/support/account-billing)彼此独立。这些文档中的层级并不能证明账户资格、实际导出成功或 API 使用权限。

**访问与复用。** 2026-10-19 核查时，CoDeR 仅能确认发布计划，GameFactory 的数据和代码使用条件仍不明确。核查人员未接受 Oasis 或 SolarWM 的访问条件，也未下载受限文件。

**延迟。** StreamRender-H3 的[固定版本测量数据](https://github.com/NVlabs/Sana/blob/33bfd79c500aee1ff3cb3e24068fe6728761a0e6/Sol-Engine/StreamRender-H3/assets/streaming_render_latency_v6.json)及[固定版本硬件说明](https://github.com/NVlabs/Sana/blob/33bfd79c500aee1ff3cb3e24068fe6728761a0e6/Sol-Engine/StreamRender-H3/index.html#L248-L252)分别记录了八张 GB200 上的扩散渲染和一张 GB200 上的解码。分阶段测得的中位数无法确定输入到显示的延迟。[运行时 README](https://github.com/NVlabs/Sana/blob/0527465fdcbbf27180a76419a4e73643aa1aac73/models/streamrender_h3/README.md)和[权重卡](https://huggingface.co/Efficient-Large-Model/StreamRender-H3)列明了各组件的使用条件。H3 衍生权重沿用 MiniMax 条款，Qwen 采用 Apache-2.0 许可，TAE 采用 MIT 许可。引擎和资产另有使用声明。

**实验范围。** [FactorSim v2](https://arxiv.org/html/2409.17652v2)评估了八款 2D Pygame 游戏，并在 CLIPort 中生成处理对象状态和奖励的任务代码。[Magpie v1](https://arxiv.org/html/2608.27168v1)报告，使用单张 H100 时，5B 渲染器在 1280 × 768 分辨率下生成每个 20 帧分块约需 620 毫秒，首个 17 帧分块不计入统计。预热后的计算帧率为 32.2 FPS，而 24 FPS 交互流程从操作到生成反馈的估计延迟约为 1.55 秒。两项指标衡量的性能不同。

**会话时限。** Genie 3 的[2025 年 8 月研究公告](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/)讨论了持续数分钟的状态保持能力。核查时，[Project Genie 帮助文档](https://support.google.com/labs/answer/16875695?hl=en)规定每次探索持续 60 秒，用户需年满 18 岁，在支持的地区以个人账号登录并具备 Google AI Ultra 使用资格。下载的视频无法直接作为可编辑关卡使用。测试前需核对访问条件。

## 选择世界表示

根据接收项目需要的交付物选择世界表示。例如，支持长期任务的小镇需要有组件保存背包和任务标记。生成场景可以提供街道和建筑，物品消耗及任务进度由游戏逻辑维护。

| 交付目标 | 验收方法 |
| --- | --- |
| 可游玩的游戏 | 存档、重新载入并重放任务，检查实体标识、碰撞、物品使用和不可逆事件 |
| 交互式视频 | 遮挡后重复相机运动。在指定硬件与缓冲配置下测量输入到显示的延迟、首帧时间、分块吞吐量、并发量及显存占用 |
| 可编辑场景 | 在目标引擎中重新打开导出文件，检查比例、变换、可见表面及可通行的开口 |
| 用于规划的模拟器 | 对照参考轨迹检查合法动作、状态转移和奖励，记录修改规则是否需要重新训练 |

Marble 的[网格导出指南](https://docs.worldlabs.ai/marble/export/mesh)区分了简化的碰撞网格与视觉网格。保留原始导出文件，逐个测试开口能否通行，并记录网格修复情况。CWMB、CombatStateBench 和 SolarRenderer 各有侧重，依次关注动力学与规划、实体状态和结构保真度。

## 当前 20 个条目的分类

| 子类别 | 数量 | 条目 |
| ---------- | -: | ------------------------------------------------------------------------------------------------------------- |
| 代码状态与程序归纳  |  8 | CWM / World Brain、Programmable World Model、CoDeR、WorldCoder、GIF-MCTS、General Game Playing、PoE-World、FactorSim |
| 独立混合渲染器 |  3 | SolarRenderer、StreamRender-H3、Magpie |
| 交互式视频与神经模拟 |  7 | SolarWM、Genie、Genie 3、GameNGen、DIAMOND、GameFactory、Oasis |
| 显式 3D 场景生成 |  2 | WonderWorld、Marble |

计数依据各条目的主要研究贡献。标签可以跨类别：例如，CWM / World Brain 是一个同时使用混合渲染的代码世界。
