# Studying wayfinding in a graybox level

A passage can be reachable on a navigation graph and still look like a recess to someone entering the room. In this exercise you will build a small relay station, verify its two return routes, and observe the first route an unfamiliar player takes at a junction.

Use a first-person walking controller so the participant can see only what is visible from the junction. An overhead camera like the one in the [Three.js rules exercise](practical-guide.md) could reveal a passage before the player reaches its entrance. If you have no playable scene yet, check movement, turning and interaction in an empty room before building the station. A designer's walkthrough checks traversal. A first encounter with the level provides evidence about what the space communicates. [The Level Design Book's playtesting chapter](https://book.leveldesignbook.com/process/blockout/playtesting) describes both methods.

## 1. Write the brief and draw the connections

**Player verbs:** move, look, interact. Picking up the cell sets a carried state; no inventory interface is required. **Goal:** restore the exit socket and leave. **Audience:** someone familiar with first-person controls who has not seen this layout.

The start faces the exit. The empty socket explains that a relay cell is missing. A striped mast beside the cell supplies a landmark through the gallery opening. The return passage opens from its far side.

```text
            [B: CELL]--------[R: LATCH]
                |                :
           [C: GALLERY]           :
                |                :
[S: START]---[J: HUB]--------[G: SOCKET]---[E: EXIT]
```

Solid lines mark two-way connections; G–E is gated by the cell. The dotted R–G passage starts closed and opens when the player operates R from B's side. Letters identify spaces in your notes; players receive the objective and interaction feedback, not this diagram.

The intended sequence is S–J–G, J–C–B, then B–R–G–E. Retracing B–C–J–G must also work. Keep everything on one floor so floor recognition does not obscure the navigation question.

## 2. Build the greybox

1. Check walking, turning, collision and interaction with the actual camera in a test strip. Record controller version, speed, field of view and input device.
2. Start with an approximately 18 × 12 m footprint, 2 m passages and 1.4 m door openings. These are editable starting values. Widen anything the controller cannot pass or turn through comfortably.
3. Place S and G about 8 m apart through J. Build J–C–B, then B–R–G. Walk every connection both ways before adding decoration.
4. Place the striped mast at B. Inspect visibility from J at player eye height. Use silhouette and stripes alongside contrast, rather than color alone.
5. Add cell, socket and latch states. Installing the cell opens E. R opens only from B's side and stays open for that run.
6. Reset returns the player to S, restores the cell to B and closes both gates. Prevent leaving the greybox boundary. Keep these rules unchanged between comparison runs.

## 3. Define the decision you will observe

Count a player as having inspected G when they interact with the empty socket and its message appears. On their first return to J with no cell, record which exit from J they cross first: toward the gallery C, back toward the socket G, or toward the start S. Use the center of the controller crossing a doorway plane as the boundary for all three. A turn of the camera can be noted separately. If a player picks up the cell first, record that route and mark the planned decision inapplicable. If they reach J but stop before crossing a doorway, record “no choice observed.”

Record completion and shortcut use as secondary outcomes. Completion establishes that the player reached the goal. The first route choice addresses the wayfinding question more directly. For this exercise, recruit three people who have never seen the layout and allow up to 180 seconds each. Three minutes is an observation window, not a target completion time. If several people turn back at the same spot, examine the sightline, floor continuity and socket message there. Report the actual counts and routes.

## 4. Provide feedback and recovery

| Situation                | Immediate feedback                           | Recovery                                                     |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------ |
| G has no cell            | Empty matching socket; “Relay cell required” | Turn back toward J                                           |
| Player takes B           | Cell disappears; carried-state confirmation  | Cell cannot be dropped into unreachable space                |
| Player approaches R      | Latch is visible and usable from B's side    | B–C–J remains an alternative return                          |
| Player installs the cell | Socket changes state and E visibly opens     | Repeated interaction cannot consume another cell or relock E |

Check forgetting the cell, visiting R early, retracing the long route and resetting after completion. A wrong turn should leave a useful next action available.

## 5. Run a blind test and fill the sheet

Give the controls and the objective “Restore the relay and leave.” Reset to the same state for each participant. Start the clock when they gain control. Observe silently. If they need a hint, write down its time and wording. Keep decisions made before the hint in the unaided record. End the session upon completion, at the time limit, if the participant asks to stop, or if a defect blocks progress. Record the reason.

Record build, controller settings and relevant player experience. Obtain permission before recording. Separate observed actions from your explanation.

| Session / build | Empty socket interaction; first return to J (times) | First threshold crossed after return (time and route) | First hint (time and words) | Route, end time and outcome |
| -------------- | ------------------- | ------------------- | -------------------- | -------------------- |
| ___ / ___      | ___                 | ___                 | ___                  | ___                  |
| ___ / ___      | ___                 | ___                 | ___                  | ___                  |
| ___ / ___      | ___                 | ___                 | ___                  | ___                  |

Afterward ask: “What did you think the goal was?”, “Which openings seemed usable?” and “What did you expect the latch to do?” Without an unfamiliar participant, label the sheet **walkthrough only** and leave participant outcomes empty.

## 6. Turn one observation into one revision

**Illustrative example, not an observed result:** a tester visits G twice, pauses at J and never enters C. They later say the opening looked like a wall recess.

- **Diagnosis to test:** the opening's silhouette obscures its function. Alternatively, the socket message never established the cell objective.
- **Next version:** hold objective, speed and route lengths fixed; move only the pillar that masks C. Keep the floor and lighting as they were.
- **Retest:** use a new unfamiliar tester and the same task. Record whether they enter C; quicker completion alone does not prove the explanation.

Avoid simultaneously adding arrows, a minimap and brighter rewards. Keep a change log and repeat reverse-route and reset checks after each revision.

## 7. Interpret traversal, wayfinding and agent performance separately

Complete both return routes yourself. Reset with the cell in hand and again after reaching the exit. Resolve any reproducible softlock before testing the layout with players. In the report, give the number who started, how many reached J after inspecting G, and the first direction each took before receiving a hint. Account separately for a hint or stop before any choice. For instance, if two of three players reach the planned decision and just one enters C first, state what the other two players did. Use a view from the test build to document the sightline at J.

For a game-playing agent, record whether the controller receives a navigation mesh, object coordinates or a complete map. A successful trip from G to C establishes reachability for that agent and starting state. It gives little evidence about whether a person can recognize the entrance from a first-person view. To compare two policies on the same layouts with a fixed move limit, use [the game-playing policy experiment](../evaluation/playing-policies.md).

## Supporting materials, download and attribution

Extend the exercise with the [level brief](../skills/level-design/templates/level-brief.md), [playtest report](../skills/level-design/templates/playtest-report.md) and [review template](../skills/level-design/templates/review.md). Read deeper guidance on [metrics](../skills/level-design/references/blockout-metrics.md), [spatial connections and gates](../skills/level-design/references/spatial-layout.md), and [wayfinding and playtesting](../skills/level-design/references/wayfinding-playtesting.md).

[Read the skill](../skills/level-design/SKILL.md) or [download its complete package](../../website/public/skills/level-design.zip). Installation is optional; extraction installs no engine integration. The package contains instructions, thirteen topical/source references and three templates, primarily for 3D work. State new assumptions when adapting it to 2D. It bundles no book screenshots, game assets, linked videos, external articles or pi configuration.

The community adaptation of **[The Level Design Book](https://book.leveldesignbook.com/)**, founded and primarily written/edited by **Robert Yang**, with contributors including **Andrew Yoder**, is **CC BY-NC-SA 4.0**. Retain attribution and adaptation notices and observe noncommercial/share-alike conditions. See the [license and third-party exceptions](../skills/level-design/LICENSE.md) and [source map, reading snapshot and unfinished sections](../skills/level-design/references/source-map.md). A host tool's MIT license does not replace these terms. This notice does not change the rest of GameMap's license or automatically determine every resulting game's license.
