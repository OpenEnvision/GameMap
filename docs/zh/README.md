# GameMap 开发文档

[English](../README.md) · [在线文档](https://openenvision.github.io/GameMap/docs/zh/)

下表列出评测、原型、工程与美术专题的起点。需要运行示例时，先打开[网格寻路实验](evaluation/playing-policies.md)或下载 [Three.js 工程](guides/practical-guide.md)。

## 文件夹

| 专题 | 主要内容 | 起始文档 |
| --- | --- | --- |
| 评测方法 | 实验控制、配对统计、基准复现与玩家研究。 | [实验设计](guides/reading-guide.md) |
| 游戏 AI 系统 | 寻路避障、角色决策、策略学习与环境生成。 | [NPC 行为决策](ecosystem/decision-making.md) |
| 原型与测试 | 玩法循环、运动控制、镜头、叙事、界面与试玩。 | [玩法循环与经济系统](guides/game-design.md) |
| 工程与发布 | 引擎集成、推理延迟、多人同步与发布验收。 | [制作成本与验收](production/overview.md) |
| 美术与资产管线 | 精灵图集、网格材质、角色动画与画面检验。 | [2D 精灵图集与瓦片接缝](assets/sprite-pipeline.md) |
| 关卡设计与模板 | 关卡设计方法、试玩记录和评审模板。 | [关卡设计技能包](skills/level-design/SKILL.md) |
| 关于 GameMap | GameMap 的收录范围与分类方式。 | [项目介绍](overview.md) |

## 页面

### 评测方法

#### 实验与验收

- [实验设计](guides/reading-guide.md) — 明确测试条件，筛选可比较的基线，并将结论追溯到原始资料。
- [策略对照评测](evaluation/playing-policies.md) — 在五张地图上设置两种步数上限，对照贪心策略与广度优先搜索的通关结果。
- [开发智能体评测](evaluation/development-evaluation.md) — 为代码修改制定验收标准，核对原有行为，并按任务类型选择评测方案。

#### 统计推断与复现

- [配对比较与不确定性](evaluation/statistics.md) — 用八项任务复算配对检验，比较按任务与按游戏加权得到的效应差异。
- [基准复现](evaluation/benchmarks.md) — 给两个智能体的同一组任务配对计分，核对重试、时限和评判规则的影响。
- [玩家体验研究](evaluation/player-experience.md) — 设计一次对照试玩，分别测量 AI 提示对寻路表现和自主感的影响。

### 游戏 AI 系统

#### 行为与导航

- [NPC 行为决策](ecosystem/decision-making.md) — 从动作的前置条件出发，比较效用评分、行为树与规划如何决定 NPC 的下一步。
- [寻路与局部避障](ecosystem/navigation.md) — 在狭窄通道中对照 2D 网格、3D 导航网格和局部避障的作用。
- [NPC 运行时行为](ecosystem/runtime-npcs.md) — 在 NPC 回复前关闭桥梁，检查玩家是否仍会收到过桥提示。

#### 训练与适应

- [学习与泛化](ecosystem/learning-agents.md) — 比较模仿学习、强化学习与自博弈，区分对新关卡和新对手的泛化能力。
- [玩家建模与动态难度](ecosystem/adaptation.md) — 估计跳跃成功概率，检验自适应辅助能否改善玩家在陌生房间里的独立表现。
- [世界模型](ecosystem/world-models.md) — 分别拾取和绕过钥匙，再回到同一房间，检验世界模型能否记住先前动作。

#### 生成与集成

- [程序化关卡生成](ecosystem/level-generators.md) — 穷举隔墙上的缺口组合，看增加一条通路如何改变最短路径的长度分布。
- [2D 与 3D 场景生成](ecosystem/2d-3d-development.md) — 从生成的布局图追到实际试玩，检查角色能否跳过障碍、进入奖励房。
- [智能体、技能与 MCP](ecosystem/agents.md) — 让智能体实现开锁与重置，用同一任务比较模型、技能包和引擎接口的影响。

### 原型与测试

#### 机制与空间

- [玩法循环与经济系统](guides/game-design.md) — 比较快递游戏两条路线的收益率与首次升级时间，分析玩家的选择如何随难度变化。
- [2D 移动与跳跃](guides/movement-2d.md) — 用跳跃高度和时间反推控制器参数，比较三种物理频率下的落点余量。
- [3D 镜头与遮挡](guides/camera-3d.md) — 计算地标在屏幕上的投影高度，区分取景、角色遮挡与镜头碰撞造成的可见性问题。
- [关卡设计与试玩](guides/level-design.md) — 搭建中继站灰盒，记录初次试玩者在收到提示前先走向哪个出口。

#### 交互与叙事

- [分支任务与 AI 对话](guides/narrative.md) — 验证两种结局互斥，并按角色已知的事实核对生成台词。
- [界面、声音与无障碍](guides/feedback.md) — 追踪一次开关操作在界面、空间音频与替代输入中的反馈，验证玩家能否理解。

#### 原型实现与验证

- [引擎选型与比较](ecosystem/engines.md) — 让角色走近平台边缘，对照不同引擎中输入、碰撞和画面更新的时机。
- [Three.js 规则测试](guides/practical-guide.md) — 在 Three.js 房间里加入第四枚保险丝，重走原路线验证通关条件。
- [存档与回放](evaluation/gameplay-state.md) — 在任务结算中途打断游戏，读档核对背包、金币和大门状态是否一致。
- [浏览器游戏案例](guides/browser-game-case-study.md) — 对照三款浏览器游戏的试玩结果与开发记录，追溯玩法改动和故障修复过程。

### 工程与发布

#### 制作规划

- [制作成本与验收](production/overview.md) — 从更换门模型并保留开关功能入手，设计一次 AI 辅助制作的对照实验。
- [制作工具选型](production/tools.md) — 沿着原画、导出信息和游戏播放逐步排查精灵抖动，判断该调整哪个工具。
- [开发任务规范](production/work-orders.md) — 用 Unity 和 Godot 示例写清修改范围与构建验收步骤。

#### 引擎与运行时

- [引擎改动验证](production/engine-operations.md) — 对照人工与智能体的引擎修改，排查门洞加宽后 NPC 仍然受阻的原因。
- [引擎命令与日志](production/native-operations.md) — 用引擎原生命令和日志确认导入、构建和输入事件何时真正生效。
- [运行时 AI 推理](production/inference.md) — 为 2D 和 3D 智能体设置决策期限，验证迟到结果、备用行为与帧耗时。
- [多人游戏 AI 与同步](production/multiplayer.md) — 用玩家与智能体争用同一物品的场景，验证状态裁决、同步和回放一致性。

#### 性能与交付

- [性能诊断](production/debugging.md) — 反复切换场景，对照逐帧耗时与内存变化，定位游戏开始卡顿的原因。
- [发布验收](production/release-readiness.md) — 从全新安装、版本更新测到故障恢复，记录候选构建能否发布及其依据。
- [工作室案例](production/studio-case-studies.md) — 从《堡垒之夜》等项目中查找工作室衡量制作成本、渲染预算和迭代时间的方法。

### 美术与资产管线

#### 美术制作

- [2D 精灵图集与瓦片接缝](assets/sprite-pipeline.md) — 将 AI 生成的姿势整理为精灵图集，核对切片、锚点和动画时长，区分原画接缝与采样串色。
- [纹理生成](assets/generative-tools.md) — 用石板地面比较两种贴图流程，按接缝是否可见和人工修整时间选择工具。
- [3D 网格与 PBR 材质](assets/mesh-materials.md) — 用带铰链的 glTF 宝箱检查网格尺寸、UV、材质通道与 LOD 切换。
- [角色重定向与足滑](assets/character-motion.md) — 检查骨骼和蒙皮，重定向步行动画，用接触区间测量足滑与循环跳变。

#### 筛选与导入

- [资产筛选](assets/selection.md) — 让不同筛选方法从同一批宝箱模型中选取成品，比较箱盖能打开的比例。
- [资产交付](assets/generation-delivery.md) — 跟踪每次生成请求，导入前用 Python 检查归档里是否缺少模型或贴图。
- [资产验证](assets/validation.md) — 在实际使用模型的游戏场景中，逐项验证导入后的尺寸、轴心、动画与碰撞。

#### 视觉质量与授权

- [画面采集与分析](assets/visual-evidence.md) — 用截图评估智能体之前，先核对摄像机、采样帧和对应的仿真状态。
- [画面回归测试](assets/visual-feedback.md) — 用敌人悬空的录像，分别衡量选帧、故障诊断和修复三个环节的效果。
- [API 条款与分发](assets/api-terms.md) — 按游戏、视频或数据集的发布方式，核对生成素材涉及的服务条款与许可。

### 关卡设计与模板

- [关卡设计技能包](skills/level-design/SKILL.md) — 按关卡任务选取参考资料，把设计简报、试玩观察与修改决定对应起来。
- [署名与许可](skills/level-design/LICENSE.md) — 核对关卡设计改编材料的署名与共享条件，识别需要单独处理的第三方内容。

### 关于 GameMap

- [项目介绍](overview.md) — 按项目需要找到对应的 GameMap 资料库，了解收录标准和引用方式。

## 生成的页面

请勿手动编辑以下文件。它们由 `website/content/generators.config.json` 中的生成器从结构化数据渲染；修改数据后运行 `node scripts/build/generate.mjs`。资源目录和测试资源库的中英文页面均由数据生成。其他页面的维护方式见生成器配置。

- `reference/catalog.md`，来自 `data/segments/*.json`
- `reference/testing-library.md` 和 `reference/logo-sources.md`，来自 `website/src/data/` 中的目录模块
- `tutorials-and-demos.md`、`coding-agent-game-code.md` 和 `cadle-repositories.md`，是指向游戏案例或仓库研究的迁移说明

## 写作规范

完整规范见英文索引 [Writing conventions](../README.md#writing-conventions)。翻译时请注意：

- 每个页面都与英文原文位于相同路径，保留相同的章节、列表、表格、代码与链接。
- 标题和开头段落随英文一起更新。
- 运行 `npm run check:docs`；审阅两种语言的版本后，再更新 `website/content/i18n/docs.zh.sources.json` 中对应的哈希。
