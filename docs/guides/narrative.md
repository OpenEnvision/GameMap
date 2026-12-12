# Branching quests and AI dialogue

A courier has one battery. Returning it lights the station. Installing it in a ferry opens the river crossing. Either ending is valid, but no ending may spend the same battery twice. Give the narrative model freedom to phrase the choice while the quest system controls its consequences.

## Specify the reachable story states

Use one location variable for the battery. Derive the inventory icon, powered objects and available lines from it. Keep a separate flag for whether the player has heard the boat operator’s request. The operator may know about the battery without knowing what the player chose elsewhere.

| Event | Preconditions | Committed result |
| --- | --- | --- |
| Pick up | Battery in workshop | Battery in bag |
| Return at the station | Battery in bag, player at socket | Station lit, ferry idle |
| Install at the ferry | Battery in bag, player at dock | Ferry available, station dark |
| Ask for directions | Operator present | Record that the request was heard, retain battery location |

The two endings must be reachable from the initial state. From each committed ending the other must be unreachable without a reset. Check both properties by enumerating the transition graph, including returning to the workshop empty-handed. A second copy of the pickup violates the exclusivity condition.

## Constrain what a character can say

[Riedl and Young (2010)](https://ocs.aaai.org/Library/JAIR/Vol39/jair39-005.php) study causal coherence and character intentionality in narrative planning. For each generated line, annotate the speaker’s goal, known facts and proposed action. An operator who wants the ferry running can request the battery. A line claiming the station is already lit needs a source for that knowledge.

Use [ink’s conditional choices and diverts](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md) to author a deterministic baseline. With generated text enabled, select the speech act from the same legal set, pass only known facts, and bind each button to an authored action identifier. If the result arrives after the player has used the battery, recheck the current state and substitute a valid authored line.

## Test the branch in a scene

1. In 2D, open the dialogue at the boundary of two trigger tiles. In 3D, stand within reach of both interactable objects. Confirm that the displayed character and the target of the selected action agree.
2. Save immediately before the choice and after the commitment. Reload both saves with a delayed reply still pending. Verify the battery location, available choices, lighting, navigation and quest log against the [save model](../evaluation/gameplay-state.md).
3. Blind reviewers to the text source. Ask them to mark contradictions against the event trace and separately judge whether the operator’s motive is understandable. Report disagreements and denominators by branch. A coherent sentence can still offer an impossible action.
