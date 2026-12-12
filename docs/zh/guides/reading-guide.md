# 游戏 AI 实验设计与基线选择

比较两个智能体时，先固定游戏版本、关卡、可执行动作和步数上限。观测条件决定了两组结果能否直接比较。直接读取物体坐标的策略可以利用精确位置，只接收画面的策略还需要识别目标。两者应分组报告。

下表按评测目标列出需要保留的最小记录。若改变输入形式本身就是实验目的，应固定策略的其他条件，单独报告输入差异。

## 让 2D 与 3D 实验条件可比

把同一个房间分别实现为瓦片地图和 3D 场景。每个可行走格分配固定编号，动作只允许四个方向。逐格逐动作比较后继编号、奖励和终止标志。若有 28 个可行走格，每个构建要做 112 次单步核对。若门有开关两种状态，测试矩阵还应包含门的状态。只看两幅画面无法验证转移规则。

先给两版策略相同的状态观测，再以固定分辨率和采样间隔输入渲染画面。若差异只在第二组出现，下一步应分别排查场景可见性和策略感知能力，尚不能确定是哪一项导致。参照 [Cobbe 等人发表于 ICML 2020 的研究](https://proceedings.mlr.press/v119/cobbe20a.html)，调参前划分训练和未见测试布局。报告[配对估计](../evaluation/statistics.md)，另行采集[玩家评价](../evaluation/player-experience.md)。

## 评测目标与控制条件

| 评测目标 | 对照条件 | 必须保留的记录 |
| --- | --- | --- |
| 比较寻路策略 | 相同的布局、观测和动作预算 | 每步的观测、动作与终止原因 |
| 验证开发智能体的修改 | 相同的初始工程与验收用例 | 代码差异、构建状态、功能与回归测试结果 |
| 定位导入差异 | 同一源文件和导入配置，仅改变编辑器版本 | 文件校验值、编辑器版本与同一时间点的姿态 |

## 资料类型与选取依据

| 研究需要 | 对应资料 | 需要保留什么 |
| --- | --- | --- |
| 核对实验结论 | [论文][papers] | 任务定义、比较对象、分析单位和作者报告的结果 |
| 查清实现方式 | [仓库研究][research]与[固定版本的源码参考](../evaluation/source-revisions.md) | 固定提交中的文件、调用入口，以及决定具体行为的参数 |
| 重建游玩或开发任务 | [游戏案例][examples]与[指南和示例][learning] | 可运行版本或源项目、操作方式，以及复现任务所需的部分 |
| 配置工具 | [工具与平台][resources]和[智能体工具箱][agents] | 编辑器版本、客户端，以及智能体可以访问的文件和引擎操作 |
| 选择测试输入 | [测试资料库][testing] | 允许分发的输入文件或获取方法，以及可观察的预期结果 |

## 例一：验证两个同时发生的触屏操作

从 [Starshake 案例][starshake]找到原版浏览器射击游戏和移动端改编版。先检查原项目的引擎版本，再考虑[适用于 Phaser 的集成工具][phaser-agents]。如果插件要求升级引擎，这项比较的范围也随之改变。

记下手机型号和浏览器。按住移动键，用另一根手指开火，再把第一根手指滑出触控区域并松开。观察开火是否继续，以及松手后移动是否停止。在各版本上保持相同的屏幕方向和操作顺序。桌面鼠标测试很难说明设备如何处理两个同时接触的触点。按钮尺寸和间距可参考[游戏无障碍指南](https://gameaccessibilityguidelines.com/ensure-interactive-elements-virtual-controls-are-large-and-well-spaced-particularly-on-small-or-touch-screens/)。

## 例二：追查导入后动画姿态的变化

从 [3D 管线测试资料][pipeline-tests]选择一个带动画的模型，保留该模型自己的许可声明。用两个版本的编辑器，以相同设置导入同一份文件。在同一动画片段的同一时刻比较同一个关节。如果在源文件查看器中就能看到有争议的姿态，应先检查导出过程，再判断引擎是否改变了动画。[资产验证指南](../assets/validation.md)说明了交付时如何检查。

## 例三：按所需输出选择世界模型

需要碰撞表面的关卡编辑器与需要预测下一帧的模拟器，对输出的要求不同。查看 [Marble 条目][marble]列出的导出格式，再查看 [WorldCoder 条目][worldcoder]描述的可执行表示。先写出两者分别允许你在动作执行后查询什么，再决定能比较哪些能力。[世界模型指南](../ecosystem/world-models.md)解释了表示方式与评估设计的关系。

## 留下选择依据

以下记录来自[网格实验](../evaluation/playing-policies.md#two-policies-five-layouts)。复测时附上脚本版本及逐张地图的结果。

| 记录项 | 示例 |
| --- | --- |
| 可以得出的结论 | 在五张单缺口地图上，两种策略都能读取全图。限走 12 步时，规划策略通关 5 张，贪心策略通关 1 张。 |
| 改动一项条件 | 只把上限降至 8 步，规划策略只能通过 3 张。另外两张最少要走 10 步。 |
| 仍需验证 | 两种策略都没有从画面中识别障碍物。若改为只提供画面，还需要在相同地图上重新测试。 |

需要交给他人复测时，把输入、预期结果和未解决的问题写进[任务单](../production/work-orders.md)。

[resources]: /resources/?collection=tools
[learning]: /resources/?collection=learning
[examples]: /examples/
[agents]: /agents/
[testing]: /testing/
[papers]: /papers/
[research]: /research/
[starshake]: /examples/phaser-starshake/
[phaser-agents]: /agents/?client=codex&engine=phaser
[pipeline-tests]: /testing/?use=pipeline&dimension=3d&terms=open
[marble]: https://www.worldlabs.ai/blog/marble-world-model
[worldcoder]: https://arxiv.org/abs/2402.12275
