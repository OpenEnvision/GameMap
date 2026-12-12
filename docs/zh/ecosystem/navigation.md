# 游戏导航中的 2D 网格、3D 导航网格与局部避障

送货员穿过集市时，可以走一条泥泞的近路，也可以绕行较长的石板路。两条路都要经过其他送货员共用的门洞。选路是否省时、角色能否穿过门洞、对向来人时能否顺利交会，需要分别测试。先定位问题，再调整移动速度。

## 在带权网格上选择路线

地图有 5 列、3 行。送货员从 `S` 出发，目标是 `G`。每步只能水平或垂直移动一格。进入泥地 `M` 需要 4 个时间单位，进入其他格子需要 1 个时间单位。起点不计费。

```text
. . . . .
S . M . G
. . . . .
```

直行只需 4 步，总耗时为 `1 + 4 + 1 + 1 = 7`。从上方或下方绕行都需 6 步，总耗时为 6。广度优先搜索能找到步数最少的路径，适用于[每步代价相同的网格实验](../evaluation/playing-policies.md)。本例要求总耗时最短。若进入泥地的代价为 `m`，两种路线耗时相同的条件是 `3 + m = 6`。代价低于 3 时应走近路。

[Hart、Nilsson 和 Raphael 的论文](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf)介绍了 A* 搜索。按 `f = g + h` 确定格子的搜索优先级。`g` 是目前已知从起点到该格子的最低代价。将抵达终点还需移动的水平和垂直格数相加，再乘以进入任意格子的最低代价，得到 `h`。在这张地图上，它是剩余代价的下界。这个估计还满足一致性条件，因为每步最多让估计值减少 1，而实际代价至少为 1。如果加入低成本传送点或斜向捷径，就要重新确定下界。

运行下面的 Python 3 示例。优先队列中可能保留通往同一格子的旧记录。跳过这些记录，直到从队列中取出终点当前代价最低的记录才结束搜索。

```python
from heapq import heappop, heappush

def route(mud, estimate=True):
    start, goal = (0, 1), (4, 1)
    def h(x, y):
        return abs(4 - x) + abs(1 - y) if estimate else 0

    cost = {start: 0}
    queue = [(h(*start), 0, start)]
    while queue:
        _, g, cell = heappop(queue)
        if g != cost[cell]:
            continue
        if cell == goal:
            return g
        x, y = cell
        for p in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if not (0 <= p[0] < 5 and 0 <= p[1] < 3):
                continue
            new = g + (mud if p == (2, 1) else 1)
            if new < cost.get(p, float("inf")):
                cost[p] = new
                heappush(queue, (new + h(*p), new, p))

for mud in (2, 3, 4):
    print(mud, route(mud), route(mud, False))
```

三列依次是泥地代价、A* 得到的路径代价和启发值设为零时的路径代价。预期输出为 `2 5 5`、`3 6 6`、`4 6 6`。最后一列用一致代价搜索作对照。总耗时相符只能验证这几个算例。两条路线耗时相同时，最优路径可能有多条。若回归测试要求路线完全一致，还须规定代价相同时如何选择。

在 [Godot 的 AStarGrid2D](https://docs.godotengine.org/en/stable/classes/class_astargrid2d.html) 中，使用 `HEURISTIC_MANHATTAN` 和 `DIAGONAL_MODE_NEVER` 组合表达这种移动方式。调用 `update()` 初始化网格后，用 `set_point_weight_scale(Vector2i(2, 1), 4.0)` 设置泥地权重。保持 `jumping_enabled` 关闭，开启后寻路将忽略权重。角色实际穿越泥地的时间应与寻路代价一致。如果游戏中走过每格耗时都一样，额外代价表达的就是路线偏好。

## 按角色占地范围烘焙 3D 导航网格

导航网格（NavMesh）描述角色中心点可以经过的区域。Godot 的[导航网格指南](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_using_navigationmeshes.html)说明了烘焙时如何按 `agent_radius` 向内收缩可通行区域。画面上的门洞和烘焙后的通路可能不同。角色控制器的物理碰撞形状还会进一步限制通行。

用两面平行墙围出一条笔直通道，地面水平，上方留足净空。假定角色在地面的投影为半径 0.30 米的圆，两侧各留 0.05 米余量。单人通行所需宽度为 `2 × (0.30 + 0.05) = 0.70 m`。如果每人都要保留这份余量，两人并行需 1.40 米。

| 门洞宽度 | 几何推算 | 在导出场景中验证 |
| --- | --- | --- |
| 0.60 米 | 单人也没有余量 | 按指定余量烘焙后，确认寻路不会穿过此门 |
| 0.90 米 | 每次可通过一人 | 从两个方向分别走过门洞 |
| 1.60 米 | 容得下两人并行 | 检查实际通行情况和两人最小间距 |

以上尺寸按理想几何条件推算。栅格化、台阶、坡度和控制器的转向方式都可能改变结果。同时保存碰撞形状和烘焙后的网格。将起点和终点放在门洞两侧，确认路径末端到达目标一侧，再让控制器沿路径移动。路径止于门前时，先查烘焙结果。路径穿过门洞但角色被挡住时，先查碰撞和移动逻辑。

## 处理狭窄门洞中的对向通行

每次更新移动时，先算出朝向下一个路点的期望速度，再应用避障调整，移动角色并记录实际位移。[Godot 的 NavigationAgent 文档](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_using_navigationagents.html)介绍了 `velocity_computed` 信号和独立运行的避障模拟。模拟建议的速度仍有可能使角色撞上物理碰撞体。

[Van den Berg 等人](https://gamma-web.iacs.umd.edu/ORCA/)提出的最优互惠避障算法（ORCA）让交会双方分担速度修正量。宽 0.90 米的门洞容不下两人并排通过。两人同时停下也能避免碰撞，却无法完成送货。如果游戏要求持续通行，可以增加以下规则。

1. 在两侧入口外各设一个等候点。优先允许最早提出请求的角色通过，同时请求时按固定的角色标识排序。
2. 让另一名送货员在出口外侧让开通道。先行者全身离开门洞后释放通行权。持有者若从场景中消失，取消其通行权。
3. 交换双方起点再测一次，然后在另一局中让先行者在门洞内消失。记录双方的到达时间、等候时长、碰撞和通行权变化。

同时统计碰撞和规定时间内完成的送货任务。即使碰撞数为零，只要仍有角色被困，送货测试就没有通过。若门洞永久关闭，应从寻路图中移除这条通路，并[重新选择送货员的下一个动作](decision-making.md)。
