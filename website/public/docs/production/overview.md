# Studying AI-assisted production in a working game

A useful experiment starts with a change that another developer could accept or reject. Consider replacing the art on a switch-operated door. A generator might produce a convincing model in seconds. The relevant production question is how much work it takes to put that model into a playable build while preserving the encounter.

## Start with one asset handoff

Choose a small project you can reopen and run. Save the accepted scene, its import settings and a short recording of the original interaction. Write down what may change (the door's appearance) and what the replacement must preserve (clearance, pivot, switch response and passage). For a smaller handoff, replace the exit marker in the [Three.js room](../guides/practical-guide.md). Record what the marker looks like when the exit is locked and when it opens. Test the pickup rule separately.

Unity's Boss Room sample illustrates why these observations matter. The door script holds switch references, an animator and a physics/navigation obstacle. The server decides whether the door is open. Two frames showing a closed door and an open one provide little evidence about whether a second player can pass through. [Boss Room door implementation at the inspected revision](https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop/blob/1299ba4fc97d83b634e7d32a86c438ba668d7f9c/Assets/Scripts/Gameplay/GameplayObjects/SwitchedDoor.cs)

1. Give both workflows the same brief, starting scene, permitted overrides and time allowance. One comparison is an artist adapting a library prop versus an artist adapting generated geometry. Record active editing time separately from time waiting for a tool or a reviewer.
2. Export each candidate, import it into its own copy of the scene and reopen the saved project. A colleague should be able to trace the result to the source mesh, textures and import settings. For a first trial, use the [asset archive exercise](../assets/generation-delivery.md#run-a-local-archive-gate-before-engine-import).
3. Run the original interaction on each candidate. Approach while the door is closed, activate the switch, cross the threshold, release the switch and repeat. In a networked project repeat with a separate client and record its view alongside the state used by the server. Disable development overrides that force the door open.
4. Ask a reviewer who does not know the workflow to assess the appearance from the gameplay camera. Report that judgment alongside collision and interaction results. If a repair is needed, retain the rejected export, the correction and the time spent on it.

## From a pilot to a research comparison

One door can expose a broken measurement. It cannot establish a general speed advantage. For a larger study, sample several briefs and vary the order in which artists use the workflows. Repeating the same brief can teach the second workflow how to solve it. If one artist always uses one tool, experience and tool effects remain entangled.

Suppose four candidates look acceptable and only two survive import and interaction checks. List the failed handoffs beside the accepted ones. Compute time to acceptance only for accepted attempts and state how many attempts reached the time limit. A faster median among survivors can coexist with fewer usable assets per day. Readers need both quantities to interpret the result.

## Find the relevant evidence

| When the pilot fails | Where to investigate |
| --- | --- |
| A candidate arrives without a material or animation | Reconcile the [generation job and downloaded files](../assets/generation-delivery.md), then check [what the importer preserved](../assets/validation.md). |
| The scene looks right until the editor restarts | Trace the [engine operation](./engine-operations.md) through save and reopen. The [native operation reference](./native-operations.md) identifies the completion signals specific to each tool. |
| An agent promotes a visually plausible but unusable asset | Compare [candidate selection policies](../assets/selection.md) and inspect the [frames available to the reviewer](../assets/visual-feedback.md). |
| A repair breaks a different instance of the prop | Use the [production work orders](./work-orders.md) to identify shared resources and scene-local overrides. |
| An improvement appears only on the developer's machine | Reproduce the route under the [debugging protocol](./debugging.md), then repeat it in the [release candidate](./release-readiness.md). |

For examples of how studios chose the unit of work, read the [studio case studies](./studio-case-studies.md). Riot's account of Runeterra distinguishes a quick iteration build from a build used to decide whether a change can merge. Report which stage your experiment actually reached. [Runeterra pipeline account](https://www.riotgames.com/en/news/legends-runeterra-cicd-pipeline)
