# 为游戏 AI 实验选择证据

一篇论文报告说，智能体能通关某款游戏。研究仅凭画面操作的智能体时，能把这个结果当作基线吗？先查清智能体在决策时能看到什么。即便运行的是同一版本的游戏，直接读取物体坐标和只接收渲染帧，也需要解决不同的推断问题。

## 先写研究问题，再选材料

写明游戏及版本、智能体要做的决定、决策时可以获取的信息，以及准备测量的结果。研究开发智能体时，观察对象是它对项目做出的修改；研究游玩智能体时，观察对象是一局中连续做出的决策。两者需要保留的记录也不同。

## 到哪里找证据

| 研究需要 | 对应资料 | 需要保留什么 |
| --- | --- | --- |
| 核对实验结论 | [论文][papers]与[研究资料][resource-research] | 任务定义、比较对象、分析单位和作者报告的结果 |
| 查清实现方式 | [仓库研究][research]与[技术参考][reference] | 固定提交中的文件、调用入口，以及决定具体行为的参数 |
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

把简短的选材记录放在实验文件旁边。引用原论文的具体章节或源码版本，写明它支撑哪项判断，以及自己检查或运行了什么。最后留下影响决策的待验证问题。例如，“已确认桌面原版接受键盘移动；移动改编版仍需在目标手机上验证双指操作时松开其中一指的行为。”需要交由其他人实现或验证时，可使用[任务单](../production/work-orders.md)。

[resources]: /resources/?collection=tools
[learning]: /resources/?collection=learning
[reference]: /resources/?collection=reference
[examples]: /examples/
[agents]: /agents/
[testing]: /testing/
[papers]: /papers/?scope=research
[resource-research]: /resources/?collection=research
[research]: /research/
[starshake]: /examples/phaser-starshake/
[phaser-agents]: /agents/?client=codex&engine=phaser
[pipeline-tests]: /testing/?use=pipeline&dimension=3d&terms=open
[marble]: /resources/marble/
[worldcoder]: /resources/worldcoder/
