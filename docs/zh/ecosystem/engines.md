# 玩法测试的引擎选型与运行环境验证

选择引擎前，应在目标平台的导出版本中验证输入能否按时生效、所需状态能否观测、关键行为能否复现。用角色在平台边缘停下的场景即可检查这三项。角色的停止位置受输入时序、物理步长和碰撞几何共同影响。

准备第一个项目时，按引擎查找官方文档、实践教程和可编辑的示例工程。[所有引擎指南](/resources/?collection=learning) · [Godot](/resources/?collection=learning&guideEngine=godot) · [Unity](/resources/?collection=learning&guideEngine=unity) · [Unreal Engine](/resources/?collection=learning&guideEngine=unreal) · [Phaser](/resources/?collection=learning&guideEngine=phaser) · [Three.js](/resources/?collection=learning&guideEngine=threejs)

## 先对齐时钟，再比较引擎结果

2D 平台游戏应对齐接收起跳的物理步与首次落地接触。3D 控制器还要保留地面法线，以及把摇杆输入换算成世界方向时所用的相机姿态。相机修正后，同一串摇杆输入也可能走出不同轨迹。再录一份世界空间方向的回放以单独测试控制器。

物理频率为 60 Hz 时，50 毫秒的渲染间隔跨越三个物理步。记录这段时间里输入是持续按住还是只消耗一次。对照 [Unity 的固定时间步](https://docs.unity3d.com/6000.0/Documentation/Manual/physics-optimization-cpu-frequency.html)和 [Godot 的物理更新](https://docs.godotengine.org/en/4.4/tutorials/physics/physics_introduction.html)，按实际更新顺序运行[跳跃落点算例](../guides/movement-2d.md)。物理频率一致仍需核对积分方式与碰撞响应。

## 用一次边缘试验核对运行环境

搭建一段平坦的平台，在一端设置落差。固定角色的起始位置和速度，按住方向键至指定的物理步后松开。在编辑器和导出的游戏中分别执行一次。按物理步对齐两份记录，找出首次出现差异的位置。

| 观察结果 | 优先检查 |
| --- | --- |
| 游戏收到松键事件的物理步不同 | 输入采样、动作重复次数、更新顺序 |
| 松键时刻一致，速度变化的时刻不同 | 角色控制器的更新时机和物理频率 |
| 速度一致，最后一次站在平台上的位置不同 | 碰撞几何、接触法线、地面检测 |
| 模拟结果一致，画面反馈不同 | 渲染帧、分辨率、观测频率 |

将两份记录与引擎版本、目标平台、物理频率和渲染配置一同保存。如果受测策略只能读取画面，模拟轨迹应留到评分阶段使用。参见[评估游戏策略](../evaluation/playing-policies.md)。

无头测试时，让场景在执行目标检查时输出带名称的事件，并在日志中核实。Godot 可能忽略不支持的命令行参数。即使进程正常退出，缺少该事件时仍无法确认测试已执行。请参照[Godot 命令行手册](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html)核对本机版本支持的参数。

## 来源状态

| 引擎或工具 | 文档与示例 | 版本和测试注意事项 |
| --- | --- | --- |
| Godot | [官方文档](https://docs.godotengine.org/en/stable/)、[CLI 参考](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html)、[官方演示源码](https://github.com/godotengine/godot-demo-projects)、[引擎源码](https://github.com/godotengine/godot) | 按引擎版本选择示例分支。主分支面向开发版。分别验证 `--headless`、`--check-only`、`--import` 和导出参数，另行检查渲染效果。 |
| GUT | [GUT 作者仓库](https://github.com/bitwes/Gut) | 按 Godot 兼容表选择此社区测试框架的版本。它支持 GDScript 测试、测试替身、命令行运行和 JUnit XML。 |
| Godot 2D | [完整 GDQuest 2D 教程](https://www.gdquest.com/library/first_2d_game_godot4_vampire_survivor/)、[作者项目](https://github.com/gdquest-demos/getting-started-with-godot-4) | GDQuest 示例覆盖失败状态、贴地与浮空模式、敌人数量上限。项目从 Godot 4.1 更新至 4.6。代码采用 MIT 许可，美术采用 CC BY-NC-SA 4.0。 |
| Unity | [手册](https://docs.unity3d.com/Manual/index.html)、[Test Framework API](https://docs.unity3d.com/Packages/com.unity.test-framework@latest/)、[测试用户指南](https://docs.unity3d.com/6000.2/Documentation/Manual/test-framework/test-framework-introduction.html)、[官方 2D 示例](https://github.com/Unity-Technologies/2d-techdemos) | 1.9 版文档涵盖编辑模式、播放模式、命令行执行及跨帧 UnityTest 用例。按项目所用包版本选择文档。 |
| Unity 角色移动 | [Catlike Coding：表面接触](https://catlikecoding.com/unity/tutorials/movement/surface-contact/)、[移动系列](https://catlikecoding.com/unity/tutorials/movement/) | Jasper Flick 用 Unity 2019.2.14f1 分析斜坡、台阶、异常碰撞和接触时序。API 调用须按本机版本核对。 |
| Unreal Engine | [官方文档](https://dev.epicgames.com/documentation/en-us/unreal-engine)、[源码访问步骤](https://dev.epicgames.com/documentation/en-us/unreal-engine/downloading-source-code-in-unreal-engine)、[自动化](https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine)、[Lyra](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine)、[Epic Developer Community](https://dev.epicgames.com/community/unreal-engine) | 通过 GitHub 获取源码需要关联 Epic 与 GitHub 账号并取得授权。Epic 也为获许可用户提供了 Perforce 说明。Lyra 可通过 Fab 或启动器获取。社区门户可用于查找资料。 |
| Three.js | [作者源码](https://github.com/mrdoob/three.js)、[手册](https://threejs.org/manual/)、[示例](https://threejs.org/examples/)、[Instanced Crowd 作者文章](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928) | 选择与安装版本对应的仓库示例。人群渲染案例结合了 InstancedMesh、数据打包、着色器细节层次和分批更新。文中的帧率仅适用于作者的测试环境。 |
| React Three Fiber | [官方介绍](https://r3f.docs.pmnd.rs/getting-started/introduction)、[源码](https://github.com/pmndrs/react-three-fiber) | 按渲染器支持的 React 主版本选择依赖。 |
| Blender 与 glTF | [官方 GitHub 镜像](https://github.com/blender/blender)、[官方 Python 快速入门源码](https://github.com/blender/blender/blob/main/doc/python_api/rst/info_quickstart.rst)、[Khronos 作者仓库](https://github.com/KhronosGroup/glTF-Blender-IO) | 选择与 Blender 版本匹配的导出器分支，执行导出和重新导入测试。开发分支可能与本机发行版存在差异。 |
| Phaser | [完整官方首款游戏教程](https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game)、[框架源码](https://github.com/phaserjs/phaser)、[Phaser 示例](https://github.com/phaserjs/examples) | 教程涵盖场景、Arcade Physics、静态物理体、动画和输入。示例仓库的 README 面向 Phaser 4，仓库简介仍提到 Phaser 3。使用前固定版本。示例代码采用 MIT 许可，素材另有使用条件。 |

**版本冲突示例。** 在 Unity 2D Tech Demos 的 6593d544 版本中，[README 建议使用的 2021.1 版](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/README.md#L7-L30)与[项目实际记录的编辑器版本 6000.3.3f1](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/ProjectSettings/ProjectVersion.txt#L1-L2)并不一致。[清单](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/Packages/manifest.json#L2-L14)指定了 URP 17.3.0、Input System 1.17.0 和 `2d-extras` 的可变 Git 分支，[锁文件](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/Packages/packages-lock.json#L27-L36)中则记录了包注册表版本 6.0.1。测试前先核对依赖来源。这些文件只能证明配置存在差异，尚未复现安装失败。

## 游戏开发规划的工程指导

按受影响的系统选择最小测试场景。记录引擎、依赖包、插件和渲染器版本，同时保留场景、硬件配置和复现步骤。

- **玩法逻辑。** 用相同输入重放规则。在[单房间实验](../guides/practical-guide.md)中，JavaScript 决定何时开门。玩家能否看到开门效果，需另在 Three.js 中验证。
- **物理。** 修改控制器前，先检查 Godot 的贴地与浮空模式、Unity 的更新顺序与碰撞层，或 Phaser 的静态物理体刷新。
- **资产导入。** 从 Blender 导出 glTF 或 GLB，在目标运行环境中重新打开。核对比例、坐标轴、变换、材质、纹理色彩空间、骨骼绑定与动画名称。碰撞行为和外观分开验证。

由智能体修改项目时，参照[智能体与集成](agents.md)定义任务，并通过[接口证据](../evaluation/agent-interfaces.md)核实编辑器集成能读取哪些状态。
