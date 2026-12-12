# Validating NPC route advice under changing game state

An NPC can select a valid route and still display obsolete directions if the map changes while a reply is pending. This test separates route selection, validation at display time and player comprehension. It requires a junction, two routes and a switch that closes the bridge.

## Establish a behavioral baseline

Assign one hint ID to each route. In the reference implementation, a fixed rule selects an open route and the game displays the corresponding authored line. Change only one component per comparison.

| Test | Keep fixed | Compare |
| --- | --- | --- |
| Route selection | Saved state, route information and authored lines | Hint ID returned by the rule and by the candidate policy |
| Wording | Route rule and selected hint ID | Player interpretation of the authored and generated lines |

In [Generative Agents](https://arxiv.org/abs/2304.03442), Park and colleagues studied perceived believability in a social sandbox with memory, reflection and planning. For navigation, record arrival at the exit from engine events and assess comprehension directly with players.

## A delayed response at the junction

Assign each request a session ID and sequence number. Log the open routes at request time, the proposed hint, the open routes at display time and the line actually shown. Revalidate the proposal against the current state before display. Discard replies from previous sessions after a reload. See [State and replay](../evaluation/gameplay-state.md).

| Test | Action | Expected behavior |
| --- | --- | --- |
| Baseline | Leave both routes open | The displayed hint names an available route on the map |
| State change | Request a bridge hint, then close the bridge before delivery | Suppress the obsolete hint and provide a valid alternative |
| Session change | Reload the junction while the request is pending | The previous session’s reply never appears |
| Timeout | Hold the reply past the configured deadline | The player can obtain an authored fallback or exit the conversation |

For example, if request 17 recommends the bridge while it is open and the player sees a detour after closure, record a valid initial choice, one intercepted stale reply and zero displayed errors. A policy that selected an already closed bridge would fail the initial choice check.

## Reject an obsolete reply while the bridge is open

Closing and reopening the bridge can hide an ordering fault. Use a controllable queue for reply delivery so the test does not depend on network timing. In this example the latest request replaces earlier requests at the same junction.

| Tick | Game event | Expected display |
| --- | --- | --- |
| 10 | Request 17 asks about the open bridge | Waiting |
| 11 | Close the bridge and issue request 18 | Waiting for 18 |
| 12 | Reply 18 recommends the detour | Detour |
| 13 | Reopen the bridge, then deliver reply 17 | Detour remains visible |

At tick 13 the bridge is valid again. A check of the route alone would let the older reply overwrite the newer one. Before updating the conversation, require a matching session, junction and active request. Validate the route and commit the text in the same game update. If the interface streams words, hold actionable directions until this check has passed.

Route IDs also need to agree with the displayed text. Supply a test reply with ID `detour` and the sentence “Take the bridge.” An interface that checks only the ID will accept it. One design is to generate a greeting separately and insert the direction from a verified template. For unrestricted dialogue, include contradictory wording as a separate review category.

For a worked example, suppose 4 of 20 replies become invalid before display and validation blocks 3 of them. If every other reply is correct and every blocked reply receives a valid fallback, the interception rate is `3/4 = 75%` and the displayed error rate is `1/20 = 5%`. Report both denominators. A test with no invalidated replies leaves the interception rate undefined.

The same separation between choosing an action and checking that it can still run applies to [behavior tree interruptions](decision-making.md). [Epic’s behavior tree documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---overview) describes observers that can abort a running branch. A reply already in flight still needs a check at the point of display.

## Interpret performance at two levels

Replay the same saves and closure schedule for each policy. Report the number of requests, invalid initial choices, stale replies, displayed errors, timeouts and fallbacks. Keep the original request ID across retries so a single encounter can be reconstructed.

For comprehension tests, conceal the source of each line. Ask first-time players to choose a route and explain their choice before revealing the outcome. Assign one version per participant or counterbalance versions across comparable junctions. Count participants separately from dialogue turns and retain examples of misunderstood hints. See [Designing a development evaluation](../evaluation/development-evaluation.md).
