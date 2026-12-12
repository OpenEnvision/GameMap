# NPC decisions with utility scores, behavior trees and planning

A market courier carries parcels for two stalls. The designer wants urgent orders to take priority, a delivery to happen only at the correct stall, and the courier to find another route when a bridge closes. These requirements concern different decisions. Utility scores rank goals, a behavior tree controls execution, and a planner can assemble a sequence of actions to reach the selected goal.

## Decide which delivery to pursue

First remove ineligible orders. The courier must carry the parcel, the stall must accept deliveries and the order must still be active. A closed bridge affects a route. It does not invalidate the order if another route exists.

[David Graham’s chapter on utility theory](https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter09_An_Introduction_to_Utility_Theory.pdf) describes scoring actions and adding inertia to limit rapid switching. For this example the designer rates urgency from 0 to 1 and assigns each point of urgency the same value as 10 seconds of travel. Use `score = 10 × urgency − travel_seconds`. The scores rank orders and have no probabilistic interpretation.

| Order | Urgency | Estimated travel time | Score |
| --- | --- | --- | --- |
| A | 0.8 | 4 s | 4 |
| B | 0.6 | 1 s | 5 |

An idle courier selects B. A courier already pursuing A switches only when the alternative exceeds the current score by **more than 1**. With the values above it stays with A. If B’s urgency rises to 0.7 its score becomes 6 and the courier switches. If A stops accepting deliveries, remove A immediately regardless of the margin.

The coefficient encodes a design choice. Replacing 10 with a weight `w` makes A and B tie when `0.8w − 4 = 0.6w − 1`, or `w = 15`. With a larger weight an idle courier prefers A. Test this threshold against the desired play experience before tuning the switching margin. If travel estimates change with the [navigation costs](navigation.md), recompute them in both alternatives at the same decision time.

## Execute the chosen order with a behavior tree

Store the selected order ID and its current destination in shared state. In the following tree, a selector tries children in order until one succeeds. A sequence stops on the first failure. A running movement task keeps its branch active while the courier travels. [Epic’s composite node reference](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-behavior-tree-node-reference-composites) defines how selectors and sequences propagate results.

```text
Selector
  Sequence [OrderEligible]
    MoveToStall
    ConfirmOrderAndDistance
    DeliverOnce
  WaitForOrderOrRouteChange
```

Apply the eligibility check to the delivery branch. If an order is cancelled while movement is running, abort that movement and release its route reservation. [Epic’s behavior tree overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---overview) describes event-driven observers and decorator aborts. A check performed only on branch entry will miss a cancellation during movement.

At the stall, compare the active order ID and interaction distance again. The game accepts a delivery only once per order and writes the receipt and inventory change together. A repeated completion event should return the existing receipt without consuming another parcel. A failed move leaves the parcel with the courier and triggers a route update. The waiting task must wake on route changes as well as order changes.

## Plan a route when actions change the world

For two permanent roads, a shortest-path query can choose between them. A bridge that opens only after the courier operates a switch introduces a state change. [Jeff Orkin’s paper on symbolic world state](https://static.hlt.bme.hu/semantics/external/pages/GOAP/alumni.media.mit.edu/_jorkin/WS404OrkinJ.pdf) represents planning goals, action preconditions and effects with symbols. This is the basis of goal-oriented action planning (GOAP). Use it when the order of operations is part of the problem.

Consider a separate route test with B already selected. The courier starts on the near bank with a valid parcel. A switch on the near bank lowers the raised drawbridge to connect the two platforms. The goal is a recorded delivery at B. Each action cost is in seconds.

| Action | Preconditions | Effects on success | Cost |
| --- | --- | --- | --- |
| Lower span | Near bank, switch enabled, span up | Span down | 2 |
| Cross | Near bank, span down | At B | 3 |
| Take detour | Near bank, detour open | At B | 7 |
| Deliver | At B, valid order, parcel held | Receipt recorded, parcel removed | 1 |

The switch route costs `2 + 3 + 1 = 6`. The detour costs `7 + 1 = 8`. If the switch is disabled before the first action, only the detour remains. At the same position the courier has different options depending on the span. A search that marks a position visited without recording the span state can discard the useful path back to that position.

## Validate interruptions at action boundaries

Use the same saved state for each test. Advance the simulation to the indicated event, change exactly one condition and record the selected order, proposed action, actual state transition and receipt ID.

| Intervention | Required outcome |
| --- | --- |
| The switch animation finishes but the span stays up | Read the actual span state. Invalidate the crossing and choose the detour or wait |
| The order is cancelled during the detour | Stop pursuing B. Keep the parcel and record no delivery |
| The arrival event fires twice for the same order | One receipt and one inventory change |
| Both routes close | Wait for a relevant state change. Avoid retrying the same route every frame |

A planner predicts effects. The engine confirms them. If a network reply arrives after the order or route has changed, use the [delayed NPC response tests](runtime-npcs.md) to distinguish a bad initial decision from a good decision that became stale.
