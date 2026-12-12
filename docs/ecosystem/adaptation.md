# Player modelling and dynamic difficulty

When a player misses three jumps, a director could move a platform closer. That intervention changes what a success means. A useful player model records the challenge presented as well as the outcome. A fixed-difficulty version remains available for comparison.

## Separate skill from opportunity

A failed jump may mean the player mistimed it, the input arrived late or the landing platform was outside the camera. Record a trial only after the player enters the approach zone and commits to a jump. Record detours, menu exits and lost input separately. In 3D, add a visibility flag from the [camera test](../guides/camera-3d.md).

For a worked model, assume independent binary outcomes at a fixed gap and constant success probability over a short block. Use the [beta-binomial update](https://bookdown.org/kevin_davisross/bayesian-reasoning-and-methods/continuous-distributions-for-a-population-proportion.html) with a uniform Beta(1, 1) prior. With s successes and f failures the posterior mean is `(1+s)/(2+s+f)`. One success in four attempts yields 2/6. Nine successes in twenty-eight attempts yield 10/30. The means agree but the second posterior is more concentrated. Neither mean establishes frustration.

## Bound what the director may change

[Hunicke and Chapman (2004)](https://users.cs.northwestern.edu/~hunicke/pubs/Hamlet.pdf) describe computational and design questions raised by dynamic difficulty. The following thresholds are a proposed test fixture for a platform game. Tune them on separate data and offer the player a fixed setting, consistent with the choice of difficulty described in [Xbox Accessibility Guideline 108](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/108).

| Decision at the next checkpoint | Proposed response | Invariant |
| --- | --- | --- |
| Fewer than four valid attempts | Collect another observation | No changes during flight |
| Mean below 0.4 | Offer a shorter gap in the next room | The player may decline |
| Mean from 0.4 through 0.8 | Keep the current room type | Keep explicit assistance settings |
| Mean above 0.8 | Offer an optional branch | Preserve the ordinary path and its reward |

Keep separate counts by gap and control scheme. After a change, lock the new configuration for a complete room. If the player learns rapidly or repeatedly attempts the identical obstacle, treat the calculation as a heuristic and inspect sequences of failures. Never transfer the old estimate unchanged into a different challenge.

## Evaluate the decision rule

Compare a fixed version, the adaptive version and a version that replays another participant’s sequence of difficulty settings. Assign participants to conditions before the session, match initial experience and preserve the assigned condition in analysis. The replay condition helps separate the effect of an easier sequence from that of responding to this player. It will fail as a control if routes or opportunities diverge. Record that divergence.

Measure the next unassisted [2D jump](../guides/movement-2d.md) on a held-out room, acceptance of offered changes and [perceived autonomy](../evaluation/player-experience.md). A higher completion rate in easier rooms alone cannot establish learning.
