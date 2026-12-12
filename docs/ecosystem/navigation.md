# Game navigation with 2D grids, 3D navigation meshes and local avoidance

A courier can cross a market by a short muddy lane or a longer paved lane. Both lead through a gate used by other couriers. The cheapest route, the ability to fit through the gate and the ability to pass an oncoming courier are three different properties. Test them separately before adjusting movement speed.

## Choose a route on a weighted grid

Use five columns and three rows. The courier starts at `S` and must reach `G`. It may move one square horizontally or vertically. Entering `M` costs 4 time units. Entering any other square costs 1. The initial square is free.

```text
. . . . .
S . M . G
. . . . .
```

The straight route takes 4 moves and costs `1 + 4 + 1 + 1 = 7`. Either paved detour takes 6 moves and costs 6. Breadth-first search minimizes the number of moves, which is appropriate for the [unit-cost grid experiment](../evaluation/playing-policies.md). Here the design objective is travel time. If the cost of entering the mud is `m`, the two routes tie at `3 + m = 6`. Below 3 the courier should take the shortcut.

[Hart, Nilsson and Raphael](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf) describe A* search. Prioritize each cell by `f = g + h`. The value `g` is the cheapest known cost from the start. Use the remaining horizontal and vertical steps multiplied by the minimum entry cost for `h`. This is a lower bound on this grid. It is also consistent because any legal step reduces the estimate by at most 1 and costs at least 1. A cheap teleport or diagonal shortcut would require a new bound.

Run this Python 3 example. The priority queue can contain obsolete entries for the same square. Skip them and finish only when the current best entry for the goal comes off the queue.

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

The three columns are mud cost, A* route cost and route cost with the heuristic set to zero. Expect `2 5 5`, `3 6 6` and `4 6 6`. The last column is a uniform-cost search control. Matching totals check these cases only. At the tie, several paths are optimal. A regression test that expects a particular path must also specify how to break ties.

In [Godot’s AStarGrid2D](https://docs.godotengine.org/en/stable/classes/class_astargrid2d.html), pair `HEURISTIC_MANHATTAN` with `DIAGONAL_MODE_NEVER` for this movement model. After initializing the grid with `update()`, set the mud weight with `set_point_weight_scale(Vector2i(2, 1), 4.0)`. Leave `jumping_enabled` off because it disables weight scaling. Keep the physical time spent crossing mud consistent with the search costs. If all tiles take the same time in play, the extra cost represents a preference.

## Bake a 3D route for the courier’s footprint

A navigation mesh (NavMesh) describes where the agent’s center may travel. Godot’s [navigation mesh guide](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_using_navigationmeshes.html) explains how the bake uses `agent_radius` to shrink the traversable surface. A visible gap and an opening on the baked mesh can differ. The controller’s physics shape adds a separate constraint.

Use a straight gate with parallel walls, a level floor and ample headroom. Assume a circular footprint of radius 0.30 m and a design margin of 0.05 m on each side. The required width for one courier is `2 × (0.30 + 0.05) = 0.70 m`. Reserving that margin around both couriers gives 1.40 m for side-by-side travel.

| Gate width | Predicted clearance | Test in the exported scene |
| --- | --- | --- |
| 0.60 m | No margin for one courier | Check that routing rejects the gate with the specified margin |
| 0.90 m | One courier at a time | Verify entry and exit from both sides |
| 1.60 m | Two couriers side by side | Verify actual passage and minimum separation |

These thresholds describe ideal geometry. Rasterization, steps, slopes and controller turning can change the outcome. Save the collision shapes and baked surface together. Query points on opposite sides, verify the last path point reaches the requested side, then drive the controller along the path. If the route ends before the gate, inspect the bake. If the route crosses but the body stops, inspect collision and movement.

## Resolve encounters in the narrow gate

For each movement update, compute a preferred velocity toward the next waypoint. Apply the avoidance adjustment, move the body and record the actual displacement. [Godot’s NavigationAgent documentation](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_using_navigationagents.html) describes the `velocity_computed` signal and the separate avoidance simulation. A proposed velocity can still conflict with a physics collider.

[Van den Berg and colleagues](https://gamma-web.iacs.umd.edu/ORCA/) formulate Optimal Reciprocal Collision Avoidance (ORCA) by sharing responsibility for a pairwise velocity correction. The 0.90 m gate has no room for two couriers to pass abreast. Even two collision-free stationary agents can make zero progress. Use a passage rule when the game requires reliable throughput.

1. Place a waiting point outside each entrance. Grant passage to the oldest request, resolving simultaneous requests by stable courier ID.
2. Hold the other courier clear of the exit. Release the reservation once the first courier’s full body clears the gate. Cancel it if the owner despawns.
3. Replay with the start sides swapped, then remove the first courier mid-crossing. Log both arrival times, wait durations, contacts and reservation changes.

Count successful deliveries within a fixed time limit as well as contacts. A run with zero contacts and one stranded courier fails delivery. If the gate closes permanently, remove that crossing from the route search and [reconsider the courier’s next action](decision-making.md).
