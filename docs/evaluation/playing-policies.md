# Comparing pathfinding policies

On five single-opening maps the greedy policy clears only the central opening. The planner clears all five maps in 12 moves and three in 8 moves. The interactive example and Python script use the same maps, movement rules and success criteria.

## Derive the shortest paths independently

Let r be the zero-based row of the only opening. Every path across the wall needs at least six horizontal moves and at least `2|r − 2|` vertical moves to reach the gap and return to row 2. Moving to r, crossing the map and returning achieves this bound. The exact distances in row order are 10, 8, 6, 8 and 10. This gives a test for the planner independent of its search code.

This proof uses a point agent and unit-cost moves. Placing a slower surface at the opening preserves the step count but changes travel time. Widening the character can remove a route entirely. For these cases, consult [weighted paths and navigation meshes](../ecosystem/navigation.md) before changing the move limit.

## Two policies, five layouts

On this seven-column, five-row grid, coordinates start at (0, 0) in the top left. The character starts at (0, 2) and the flag is at (6, 2). Each move goes one square up, down, left or right. The wall in the middle column has five possible openings. Test one opening at a time.

Both policies see the entire map. The greedy policy only takes moves that reduce **Manhattan distance**, the sum of the horizontal and vertical distances to the flag. The planner uses breadth-first search from the flag to count the fewest legal moves from each reachable square. Each policy stops when no neighbor improves its own measure.

1. Set the opening to the **top row** and the limit to **12**. Select **Greedy** and press **Forward one move** twice. At (2, 2) the flag is four columns away. The wall blocks the next step to the right. Moving up increases the distance to five, so the greedy policy stops.
2. Switch to **Planner**. This resets the character. Step forward three times. The third move goes up to (2, 1). The distance ignoring walls grows from four to five, but the remaining route shrinks from eight moves to seven. Finish the run to check the ten-move route.
3. Move the opening to the **middle row**. Run both policies. Each should finish in six moves. If either fails, check that the opening lines up with the flag and the limit is at least six.

## Run the paired comparison

Restore the top opening and lower the limit to eight. The planner stops at (6, 0), two moves short. Now seal the wall and restore the limit to twelve. The planner cannot take even one step toward a reachable goal. The score bars still summarize the five single-opening layouts. They exclude this sealed control.

Save the [experiment script](../../website/public/learn/grid-study.py) as `grid-study.py`. It uses only the Python 3 standard library. Run each command in the folder containing the file.

```sh
python3 grid-study.py --gaps 1 --budget 12
python3 grid-study.py --gaps 1 --budget 8
python3 grid-study.py --gaps 0 --budget 12
```

Each CSV row records a layout and a policy. Row numbers start at zero, so `gap_rows=0` means an opening at the top. The second command should print these first three lines.

```csv
gap_rows,shortest_path,policy,outcome,moves
0,10,greedy,stalled,2
0,10,planner,cutoff,8
```

| What to check | How to interpret this run |
| --- | --- |
| `stalled` after 2 moves, shortest path 10 | The greedy policy cannot find a step it considers better. Extra moves alone will not help. |
| `cutoff` after 8 moves, shortest path 10 | The planner has a route. Increasing the limit to 12 lets it finish. |
| `unreachable` in the shortest-path column | No route exists. On this sealed map both policies report `stalled`, the planner at move 0 and the greedy policy at move 2. |

Keep the sealed layout when reporting what a generator produced. When scoring only solvable levels, state which layouts you excluded and give the new denominator. [Farama's time-limit guide](https://gymnasium.farama.org/v1.2.3/tutorials/gymnasium_basics/handling_time_limits/) explains the related distinction between a task ending and an external time limit cutting an episode short.

## What population does the score describe?

These five layouts exhaust the single-opening family. Repeating a deterministic run adds no new layouts or independent training runs. Both policies know the map, and the move count omits computation. Testing navigation from pixels, real-time performance or learning requires a different design.

For a learned policy, reserve final test levels before training or selecting a checkpoint. Run both policies on the same test layouts with the same observations. Save checkpoint identity, training seed, layout and episode outcome to separate variation across training runs from variation across levels. [Procgen](https://proceedings.mlr.press/v119/cobbe20a.html) illustrates how to vary the level distribution. [Agarwal and colleagues](https://agarwl.github.io/rliable/) explain the uncertainty in comparisons based on few training runs.

## Write the result

A disagreement occurs when exactly one policy reaches the flag on the same layout.

| Move limit | Greedy wins | Planner wins | Layouts where only one wins |
| --- | --- | --- | --- |
| 12 | 1/5 | 5/5 | 4 |
| 8 | 1/5 | 3/5 | 2 |

The top and bottom openings each require 10 moves. At a limit of 8 the planner runs out of moves while the greedy policy stalls after move 2. The gap narrows because the planner loses two wins. Greedy performance is unchanged. See [level generation and route length](../ecosystem/level-generators.md) for the effect of adding openings.
