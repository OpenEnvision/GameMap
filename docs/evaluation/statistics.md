# Paired comparisons and uncertainty in game AI

Two agents attempt the same eight tasks. Agent B finishes two more. How much does that tell us about the next game? The answer depends on which tasks changed outcome and how the games were sampled. The data below are a constructed example.

## Define the quantity before counting

For each task i record one pass or fail for the entire pipeline, including build failures. Let a pass be 1. The mean of `Bᵢ − Aᵢ` is the change in success probability under equal task weighting. Give each game the same weight instead if the question concerns an equally likely game followed by an equally likely task within it.

| Outcome on the same task | Count | Contribution to B minus A |
| --- | --- | --- |
| Both pass | 3 | 0 |
| Only B passes | 3 | +3 |
| Only A passes | 1 | −1 |
| Both fail | 1 | 0 |

A passes 4/8 and B passes 6/8. The difference is 25 percentage points. The one regression still matters. Inspect its trace and report whether it violates a release requirement. Averaging cannot resolve that decision.

## Enumerate a paired null model

Assume independent pairs and a null hypothesis under which each discordant pair is equally likely to favour either agent, conditional on discordance. Only four pairs differ. Their 16 sign assignments are equally likely. The observed absolute net gain is 2. Ten assignments produce a magnitude of at least 2, so the exact two-sided p-value is 0.625.

```python
from itertools import product

a = [1, 1, 1, 0, 0, 0, 1, 0]
b = [1, 1, 1, 1, 1, 1, 0, 0]
d = [y - x for x, y in zip(a, b)]
m = sum(x != 0 for x in d)
extreme = sum(abs(sum(s)) >= abs(sum(d))
              for s in product((-1, 1), repeat=m))
print(sum(d) / len(d), extreme / 2**m)  # 0.25 0.625
```

This is the conditional exact McNemar calculation for binary pairs. The same swaps are described under paired samples in the [SciPy permutation test documentation](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.permutation_test.html). The p-value describes a tail probability under the stated model. It gives neither the probability that B is better nor evidence of equivalence. For an equivalence claim, specify a practically negligible margin in advance and estimate uncertainty against both boundaries.

## Respect the unit of replication

Suppose one 2D project supplied six tasks with a total difference of +3 and one 3D project supplied the other two with a total of −1. The task-weighted estimate is still +25 points. The game-weighted estimate is `(3/6 − 1/2) / 2 = 0`. Two games cannot isolate a dimension effect. Genre, engine and difficulty changed together.

For transfer to new games, sample independent projects and keep the paired outcomes and variants of a project together when resampling projects. For variation across training runs on a fixed suite, repeat independent training runs and retain their full vectors of scores. Resampling video frames or retries from one checkpoint cannot recover training variability.

[Agarwal et al., NeurIPS 2021](https://proceedings.neurips.cc/paper_files/paper/2021/hash/f514cec81cb148559cf475e7426eed5e-Abstract.html) examine interval estimates, performance profiles and robust aggregates for reinforcement learning. For a larger study, publish the paired differences, sampling hierarchy, resampling procedure, interval level and per-game scores. In the [five-layout experiment](playing-policies.md), every layout in the defined family is enumerated. Its exact completion fraction needs no sampling interval for that finite family.
