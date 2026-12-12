# Training game agents with demonstrations, rewards and self-play

A courier knows the route to a market stall. Can it recover after missing a turn, choose a faster route than its teacher and cope with a rival blocking a shortcut? Each question calls for different evidence. Demonstrations supply action labels, reinforcement learning supplies feedback on consequences, and self-play changes who supplies the opposition. A single training run may use all three.

## Learn to recover after a missed turn

Use a small market map with a depot, two lanes and a stall. The courier must collect a parcel and deliver it before closing time. Record each observation immediately before the teacher acts. Include the parcel flag, visible lane closures and time remaining. Hide the teacher’s private route. Split by map and episode before extracting training frames. Adjacent frames from the same run can otherwise leak into validation.

Behavior cloning learns to predict the teacher’s action from observations. Suppose it matches the teacher on 98% of decisions. Under the simplifying assumptions of independent errors and a constant error rate, the chance of matching all 20 decisions is `0.98 ** 20 ≈ 0.668`. A disagreement can still lead to a successful delivery. A wrong turn can also put the learner on a street absent from the demonstrations, invalidating the constant-rate assumption.

[Ross, Gordon and Bagnell’s DAgger algorithm](https://proceedings.mlr.press/v15/ross11a.html) collects expert labels on states visited under the evolving policy. For this map, use the following procedure.

1. Train a first policy on successful demonstrations. Save a held-out set of starts for evaluation.
2. Roll out the policy on training maps. At each visited state, ask the teacher which action it would take there, including on the wrong street.
3. Append the labeled observations to the original data, retrain and repeat within a fixed labeling budget.
4. Compare with behavior cloning at the same labeling budget. Force a missed turn at a fixed junction in both evaluations and count completed deliveries with and without this intervention.

Check that the teacher can choose from the information available to the courier. If the same observation requires opposite turns depending on an invisible closure, add a sensor or memory before collecting more labels.

## Learn the value of a detour

A demonstration records the route the teacher chose. To compare alternatives, let the courier try them. In this example each ordinary move earns `-1` and the successful delivery action earns `8` in total. The map, courier position, parcel status, closures and remaining time form a finite observable state. Mask illegal moves both when acting and when computing the best next action.

[Watkins and Dayan’s tabular Q-learning](https://www.gatsby.ucl.ac.uk/~dayan/papers/cjch.pdf) moves the value of the selected state–action pair toward an immediate reward plus the discounted best continuation. Let its current value be 2, the learning rate 0.25 and the discount 0.9. After an ordinary move the best legal next action has value 6. The target is `-1 + 0.9 × 6 = 4.4`.

```python
def update(reward, next_best, terminated):
    target = reward if terminated else reward + 0.9 * next_best
    return 2 + 0.25 * (target - 2)

print(update(-1, 6, False))
print(update(8, 0, True))
```

The two independent updates yield `2.6` and `3.5`. Delivery ends the task, so the second target has no continuation. An external recording cutoff can interrupt a trip that could still continue. In that case retain the continuation value from the last real observation. [Gymnasium’s treatment of time limits](https://gymnasium.farama.org/v1.2.3/tutorials/gymnasium_basics/handling_time_limits/) explains this distinction. A closing time defined by the game is part of the task and belongs in the state.

The convergence argument for a table assumes repeated sampling of all relevant state–action pairs and appropriate learning rates. This single update demonstrates the arithmetic. It gives no guarantee for a neural policy trained from screenshots.

## Test whether self-play has produced a specialist

Add a guard controlled by a second policy. Both choose a lane simultaneously without seeing the other choice. The guard blocks its lane. A successful courier earns 1 and a blocked courier earns 0. The guard receives the opposite outcome. These are the courier’s expected scores under the stated rules.

| Courier | Guard always blocks left | Guard always blocks right | Guard chooses uniformly |
| --- | --- | --- | --- |
| Always take left | 0 | 1 | 0.5 |
| Always take right | 1 | 0 | 0.5 |
| Choose uniformly | 0.5 | 0.5 | 0.5 |

A courier that always takes the left lane looks perfect against a guard that always blocks the right. Independent uniform randomization secures an expected 0.5 against every guard in the table. If the guard can observe the courier before acting, it can always block the chosen lane. The order of observation and action is part of the game specification.

[Silver and colleagues’ AlphaZero](https://arxiv.org/abs/1712.01815) combines search and reinforcement learning through self-play in chess, shogi and Go. The simultaneous lane game illustrates a separate evaluation issue. Following the concern about overfitting to training partners studied by [Lanctot and colleagues](https://arxiv.org/abs/1711.00832), freeze earlier opponents, add scripted ones and record a matrix of outcomes against each. Keep the final opponent pool out of checkpoint selection.

## Separate unfamiliar maps from unfamiliar opponents

[Cobbe and colleagues’ Procgen benchmark](https://proceedings.mlr.press/v119/cobbe20a.html) uses procedurally generated environments to study sample efficiency and generalization. For the market, reserve validation layouts for tuning and separate test layouts for the final comparison. Check that different seeds actually produce different roads.

| Evaluation | Familiar guard pool | Held-out guard pool |
| --- | --- | --- |
| Training layouts, fresh episodes | Reference performance | Sensitivity to opponent choice |
| Held-out layouts | Sensitivity to layout changes | Joint transfer |

Use the same start list and interaction budget for all policies in a cell. Report completed deliveries over attempts, steps on successful trips and failures by cause. Repeat training with independent seeds and show variation across runs. Replaying one frozen policy many times estimates episode variability alone. [Agarwal and colleagues](https://arxiv.org/abs/2108.13264) discuss uncertainty when few training runs are available.

A loss on new maps may reflect longer routes. Group layouts by [shortest-path length](level-generators.md) before attributing it to poor transfer. If the courier selects a legal route but stalls in a narrow gate, inspect [navigation and avoidance](navigation.md) before changing the reward.
