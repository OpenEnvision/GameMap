# Core loops, progression and game economies

A useful design brief for an AI assistant describes a decision a player will face repeatedly. In a courier game, the player chooses a route, spends charge, delivers a parcel and buys the next upgrade. The question is whether the longer route ever becomes worth taking. We can answer part of it before producing any art.

## Connect a rule to a player experience

[Hunicke, LeBlanc and Zubek’s MDA framework (2004)](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/) separates mechanics, dynamics and aesthetics. Use those distinctions to identify what a simulation can establish and what requires a playtest.

| Layer | Courier example | Observation |
| --- | --- | --- |
| Mechanics | A completed delivery awards tokens. A failed one consumes the trip. | Replay the inventory and clock transitions. |
| Dynamics | Experienced players start taking the longer route. | Compare route choices by prior success rate and available time. |
| Aesthetics | A difficult turn feels like a chance to demonstrate mastery. | Ask what motivated the turn before showing performance data. |

## Find a dominated choice

The short route always pays 6 tokens in 30 s. The long route pays 12 on success and zero otherwise in 45 s, including resets. Assume a constant success probability p and independent repeat trips. The long-run rates are `6/30` and `12p/45` tokens per second. The longer route pays more per second only when p exceeds 0.75.

An AI balancing tool proposes 9 tokens for a long delivery. At 100% success its rate now only ties the short route. Any failure makes it worse on this metric. Preserve the proposal as a negative test. Check the alternative objective of buying a 12-token upgrade within 45 s. Under the original rewards only the long route offers that chance. The nine-token revision makes the upgrade impossible from a zero balance.

## Audit the progression model

Use the source, pool and drain vocabulary from [Machinations’ economy examples](https://machinations.io/learn/loot-craft). For each trip, verify `closing = opening + earned − spent`. Give the grant a delivery ID. Replaying a completion event after reconnecting must preserve the same closing balance.

1. Enumerate states as a tuple of remaining time, balance and owned upgrades. From each reachable state, advance every legal route and purchase. Mark states where a mandatory purchase is unreachable and there is no restart.
2. Test policies that maximize immediate rewards, prioritize the earliest upgrade and avoid risk. Compare time to first upgrade, failed trips and unused currency. Include players who never buy in the denominator.
3. Introduce a battery upgrade that opens a shortcut. Recompute the graph because the action set changed. An average reward adjustment alone cannot describe a newly reachable destination.

## Build two equivalent prototypes

In 2D, use a tile junction with arrival on cell entry. In 3D, use a trigger volume and a visible depot. Feed both the same delivery events first. If balances match but players earn less in 3D, time the approach, turning and [camera recovery](camera-3d.md) before adjusting prices. Test any proposed [difficulty adaptation](../ecosystem/adaptation.md) against this fixed version.

## Give the designer control over AI proposals

[Smith, Whitehead and Mateas (2010)](https://users.soe.ucsc.edu/~ejw/papers/smith-tanagra-fdg2010.pdf) describe a mixed-initiative tool for 2D platform levels. [Yang et al. (CVPR 2024)](https://openaccess.thecvf.com/content/CVPR2024/papers/Yang_Holodeck_Language_Guided_Generation_of_3D_Embodied_AI_Environments_CVPR_2024_paper.pdf) study language-guided 3D environment generation. The following exercise applies a shared design constraint to these different representations. Its values are illustrative.

Lock the short route, upgrade price and start location. Ask for alternatives to the long route only. Each proposal should include a parent revision, changed objects, intended effect and a replay. Reject a revision that changes a locked value even if its score improves. Retain the original so the designer can undo a change independently of the next suggestion.

| Representation | Permitted change | Rejection test |
| --- | --- | --- |
| 2D tile map | Shift the landing ledge by one tile. | The [jump model](movement-2d.md) has fewer than two successful takeoff ticks at 60 Hz. |
| 3D scene | Move the sign and the stall beside the fork. | The courier loses a [navigable route](../ecosystem/navigation.md) or the sign is fully occluded throughout the approach. |

Compare manual edits with assisted edits using a fixed time budget and matched briefs. Randomize which brief receives assistance. Count accepted designs per designer-hour including review and repair, then compare first-time play on unseen layouts. A higher suggestion acceptance rate alone can result from fewer, more conservative proposals.
