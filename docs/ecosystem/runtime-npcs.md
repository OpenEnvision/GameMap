# Evaluating decisions and dialogue in game NPCs

A guide at a junction recommends the footbridge. While the guide is speaking, the bridge closes. The line may sound entirely in character even though following it now strands the player. This encounter gives us three distinct questions. Did the policy choose a legal route? Did the player understand the hint? Could the game recover when the advice ceased to be valid? Each requires a different observation.

## Establish a behavioral baseline

Build one junction with two routes and a switch that closes the bridge. In the baseline, an authored rule reads the open routes and selects one of two hint IDs. The game displays a fixed line for each ID. For a wording experiment, keep the rule and vary only how the selected hint is expressed. For a planning experiment, keep the lines and compare the rule with a policy that selects a hint ID. Altering both components in the same comparison makes a difference in completion rate hard to explain.

Park and colleagues studied the perceived believability of agents with memory, reflection and planning in a social sandbox. A navigation study needs a different outcome. An engine event can establish that the player reached the exit. A participant's judgment is needed to establish whether the guide's explanation made sense to them. [Generative Agents](https://arxiv.org/abs/2304.03442)

## A delayed response at the junction

Record which routes the NPC could observe at request time, the hint it proposed, the routes available when the reply arrived and the line the player actually saw. Give each request a session and sequence number. The game checks route availability before displaying the proposal. After a reload it discards replies from the previous session. [State and replay](../evaluation/gameplay-state.md)

| Trial | Intervention | Observation that would expose a defect |
| --- | --- | --- |
| First visit | Leave both routes open | The selected hint names a location outside the map |
| Bridge closure | Close the bridge after the request and before the reply | The displayed line still sends the player across it |
| Interrupted session | Reload at the junction while a reply is pending | A line from the previous session appears after the reload |
| Service delay | Delay the reply past a declared limit | The player cannot obtain the authored fallback or leave the conversation |

## Interpret performance at two levels

Run both policies on the same saved states and closure schedules. Report how many proposals pointed to a closed route and how many of those reached the screen. A validation layer may intercept every bad proposal. Reporting only displayed errors would then conceal a weak policy, while counting rejected proposals as misleading advice would misdescribe the player's experience. Record timeouts and fallback use alongside successful responses.

For a study of comprehension, give first-time players one version of the encounter without identifying its author. Ask which route they would take and why before revealing the outcome. Assign versions across participants or counterbalance order across comparable junctions. Seeing the same solution twice teaches the route. Count participants independently of dialogue turns and quote a specific misunderstanding when explaining a failed hint. [Designing a development evaluation](../evaluation/development-evaluation.md)
