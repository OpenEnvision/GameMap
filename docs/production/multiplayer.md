# Multiplayer AI decisions, state synchronization and replay

Two players and an AI companion reach the last battery in a cooperative level. All three may see it before the next network update. The test has two independent requirements. The battery must enter exactly one inventory, and every connected participant must eventually agree on its owner.

## Assign authority for each decision

For this example, one process owns the simulation. It may be a dedicated server or a host that also runs a local player. Clients submit intentions. The authority checks identity, range, item availability and current session, resolves simultaneous requests and publishes the result. The AI proposes an action through the same gameplay checks as a human player. A model finishing inference cannot grant itself the item.

[Epic’s networking overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine) describes the server-authoritative world and client replicas. In [Godot 4.5 high-level multiplayer](https://docs.godotengine.org/en/4.5/tutorials/networking/high_level_multiplayer.html), node authority defaults to the server and can be reassigned. An RPC marked `any_peer` allows remote requests. The game still needs to check the sender and the requested action. With `call_local`, a host can also execute the call locally. Verify that the host’s interaction reaches the decision logic exactly once.

| Participant | May decide | Must wait for confirmation |
| --- | --- | --- |
| Player client | Input, local animation and a pending indicator | Ownership, inventory credit and task progress |
| AI controller | Target preference and a proposed route | Pickup success and any dependent action |
| Authority | Accepted input tick, winning request and resulting state | Remote delivery and what each client actually displayed |

If an AI controller reads the complete server map while a human sees only nearby objects, record that difference in the test. A comparison of collection rates then combines the effects of policy and information access.

## Order the requests and version the result

Let the server assign each request to an open simulation tick. Once a tick closes, reject or defer later arrivals according to a published policy. Store the assigned tick in the replay. Compare requests within the same tick using a stable tie rule. In the example, the lowest actor ID wins. Rotate IDs in a second run to reveal systematic advantages from this choice.

Use a session ID, actor ID and command sequence to identify a repeat submission. Retain the original outcome for a duplicate and reject conflicting payloads that reuse an identifier. Commit battery removal, ownership and inventory credit together. An acknowledged network packet alone cannot show that the gameplay transaction succeeded.

Publish a complete versioned snapshot of the relevant state. Ignore older revisions of that object within the same session. A newly joined client receives current state before applying subsequent changes. If the protocol sends deltas, require the expected base revision or request a fresh snapshot. A higher revision alone is sufficient only for a self-contained update.

[Epic documents the execution order of replicated objects](https://dev.epicgames.com/documentation/en-us/unreal-engine/replicated-object-execution-order-in-unreal-engine). Separate replicated variables have no guaranteed `OnRep` callback order. Group values that must be interpreted together, or wait until the related values have arrived before refreshing the inventory display. A one-shot pickup animation is a poor source for rebuilding a late joiner’s inventory.

## Reproduce an ordering fault locally

This small model starts after authentication and range checks. All requests concern one item. The server has assigned them to ticks and closed the input window. The client receives complete ownership snapshots. Save the code as `ownership.py` and run `python3 ownership.py` with assertions enabled.

```python
from itertools import permutations


def decide(commands):
    seen = set()
    winner = None
    for tick, actor, sequence, session in sorted(commands):
        key = (actor, sequence)
        if session != 7 or key in seen:
            continue
        seen.add(key)
        if tick == 42 and winner is None:
            winner = actor
    return winner


def receive(snapshots):
    current = (7, 0, None)
    for session, revision, owner in snapshots:
        if session == current[0] and revision > current[1]:
            current = (session, revision, owner)
    return current


requests = [(42, 2, 4, 7), (42, 1, 8, 7), (42, 1, 8, 7), (42, 0, 1, 6)]
updates = [(7, 2, 1), (7, 1, None), (7, 2, 1), (6, 9, 0)]
assert all(decide(p) == 1 for p in permutations(requests))
assert all(receive(p) == (7, 2, 1) for p in permutations(updates))
assert receive(updates[1:2]) == (7, 1, None)
print("one winner, stale updates ignored")
```

In session 7, actors 1 and 2 make simultaneous claims. Actor 1 retries the same command. A request from session 6 also appears. Every ordering should produce owner 1. Revision 2 must survive both a duplicate and a delayed revision 1. The final assertion demonstrates the limit of the receiver. If only revision 1 arrives, the client still sees an unclaimed item. Add a resynchronization path and test it under loss.

This model omits transport, durable storage and inventory updates. In the actual game, count inventory changes and emitted rewards as well as the final owner. Two credits to one winner can leave a perfectly plausible owner field.

## Test two gameplay situations

**2D cooperative pickup.** Put the battery one tile from each participant. Replay approaches that resolve one tick apart, then within the same tick. Delay only the human client’s request and repeat with actor IDs swapped. Record the tick assigned to each command. A result that changes because the server received a command after the window closed concerns input scheduling. A different winner for identical admitted commands concerns the resolution rule.

**3D companion at a moving door.** Use the [two-player door test](overview.md#start-with-one-asset-handoff). Have the companion request a route while a player holds the switch. Release the switch before the reply arrives. Require the authority to recheck traversal at the moment of movement. Log the decision tick, door state, obstacle state and companion position. Compare the remote door animation with actual passage. For late model results, apply the [inference deadline](inference.md).

Mark and Kajal Claypool’s [Latency and Player Actions in Online Games](https://web.cs.wpi.edu/~claypool/papers/precision-deadline/) relates the impact of delay to the action and game perspective. Set separate observation windows for a pickup confirmation and a companion reacting to a closing door. Establish acceptable delays through playtests of the target game.

## Measure divergence and recovery

Start with an unimpaired session. Change one condition per run, then combine the conditions that reproduced a failure. [Unreal Engine’s network emulation](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-network-emulation-in-unreal-engine) provides loss, delay, duplication and ordering controls. Run `PktLag` and `PktOrder` in separate trials because the engine does not support combining them. Record the affected connection and direction.

| Trial | Required observation |
| --- | --- |
| Delay and duplicate a request | One committed transfer and one inventory increment |
| Deliver an old snapshot after a new one | No visible return of the collected item |
| Drop the winning update | A later full snapshot restores the correct owner within the chosen recovery window |
| Disconnect and rejoin | Current inventory appears without a second reward |
| Start another session | Delayed requests and results from the previous session have no effect |

Measure local time from input to visible confirmation using one client clock. Compare client and server state at the same acknowledged revision. Report duplicate awards, incorrect ownership and clients still divergent at the end of the observation window. Count timeouts separately from measured confirmation times. Preserve host and remote results separately.

For example, suppose a client predicts that actor 2 owns the battery at 0 ms, receives revision 2 naming actor 1 at 90 ms and displays the correction at 120 ms. At 100 ms a duplicate of revision 1 arrives. The state must remain at revision 2. The player saw a wrong prediction for 120 ms, including 30 ms between receipt and display. Counting only the final owner would hide this error. The first 90 ms also include server processing and cannot be called one-way network latency.

## Verify what the replay can prove

For network playback, [Unreal Engine’s Replay System](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-the-replay-system-in-unreal-engine) records replicated information through `DemoNetDriver`. Use it to inspect state visible through replication. Keep a separate authority log for rejected requests, hidden AI state and the exact model proposals used to make each decision.

For deterministic resimulation, save the initial state, accepted commands, random state, build and ordering rules. If model outputs or completion times can vary, replay the recorded decisions at their original ticks. Run fresh inference separately to measure policy variability. Compare inventory, ownership and gate state after every commit and locate the first differing field.

Rollback is another architecture. The [GGPO developer guide](https://github.com/pond3r/ggpo/blob/master/doc/DeveloperGuide.md) requires deterministic simulation, state save and restore, and the ability to advance a frame without rendering. A remote AI reply that arrives at a different time can break that assumption. A replay that matches the final image alone leaves intermediate inventory and reward errors undetected.
