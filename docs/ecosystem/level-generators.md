# Level generator evaluation with shortest-path distributions

On a 7 × 5 grid, adding a second opening to the wall leaves both the shortest and the longest possible routes unchanged. The share of layouts that require the longest route drops from 40% to 10%. This example uses *expressive range* analysis to measure how a design change shifts the distribution of a level property. [Smith and Whitehead, 2010](https://www.pcgworkshop.com/archive/smith2010analyzing.pdf)

## Describe the space before sampling it

Use the grid from [the policy comparison](../evaluation/playing-policies.md). The start and exit lie on row 2, six columns apart. Number rows 0 through 4. Generator A opens one row in the central wall. Generator B opens two distinct rows. Count each unordered pair once. This gives 5 layouts for A and 10 for B, with equal weight per layout within each family.

Every solution requires at least six horizontal moves. Crossing at row `r` adds `2 × |r − 2|` vertical moves for the detour and return. Use the opening closest to row 2. For example, openings at rows 0 and 3 give a minimum of 8 moves via row 3. This calculation provides an independent check on the solver.

## Count layouts, then compare distances

Save the [Python 3 script](../../website/public/learn/grid-study.py) as `grid-study.py` and run both commands in its directory. Group rows by `gap_rows`. Each layout appears twice, once per policy. For each command, retain only `planner` rows and count occurrences of each `shortest_path` value. The counts must sum to 5 and 10 respectively.

```sh
python3 grid-study.py --gaps 1
python3 grid-study.py --gaps 2
```

| Shortest path | One opening (5 layouts) | Two openings (10 layouts) |
| --- | --- | --- |
| 6 moves | 1 | 4 |
| 8 moves | 2 | 5 |
| 10 moves | 2 | 1 |

For two openings, only `0+4` requires ten moves. Four pairs include row 2, leaving five pairs that require eight moves. The two distributions have the same range but different frequencies. For a generator that favors central openings, weight each layout by its actual selection probability before estimating these proportions.

## Set a move limit for the opening level

Suppose a tutorial must allow a route within 8 moves on at least 90% of generated maps. For the uniform generators above, the mean shortest lengths are `(6 + 2 × 8 + 2 × 10) / 5 = 8.4` and `(4 × 6 + 5 × 8 + 10) / 10 = 7.4`. To test the requirement, count layouts at or below the limit. An average below the limit would still allow many maps to fail.

```sh
python3 grid-study.py --gaps 1 --budget 8
python3 grid-study.py --gaps 2 --budget 8
```

Count rows with `outcome` equal to `goal` separately for each policy. The planner achieves the geometric upper bound because it follows a shortest route. The greedy policy stalls when reaching the opening requires a temporary move away from the exit.

| Generator | Route within budget | Greedy finishes | Feasible layouts missed by greedy |
| --- | --- | --- | --- |
| A | 3/5 | 1/5 | 2 |
| B | 9/10 | 4/10 | 5 |

B meets the tutorial requirement exactly. If the goal is for new players to finish, the remaining question is whether they notice the detour. Test a sign at the wall on the five feasible layouts missed by the greedy policy. Keep the layout fixed when comparing the sign with an unmarked wall.

Changing only the sampling weights can also alter the result. Let B choose a pair containing the center row with probability 0.8 and otherwise choose uniformly among the 6 remaining pairs. Only `0+4` exceeds the budget, so its probability falls from `1/10` to `0.2 / 6 = 1/30`. The set of possible layouts stays fixed. To compare [learned policies](learning-agents.md), report the sampler alongside the held-out maps. [Cobbe and colleagues](https://proceedings.mlr.press/v119/cobbe20a.html) use procedural environments to investigate generalization beyond training levels.

## Separate geometric validity from player experience

Run `python3 grid-study.py --gaps 0` as a failure case. The output should show `unreachable` for both policies. Count it as one invalid layout. For sampled maps, report the fraction of invalid layouts among all attempts and the distance distribution among reachable maps. Retain rejected maps when measuring repair costs.

To test route choice, compare openings `0+1` and `0+3`. Both permit an eight-move solution, but the nearest crossing changes sides. Keep the viewpoint fixed. Record where each new player first approaches the wall before giving a hint. The distance calculation alone cannot establish visibility or player preference. See the [graybox playtest guide](../guides/level-design.md).
