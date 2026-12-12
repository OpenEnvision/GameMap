# Save recovery and replay consistency

A quest exchanges one herb for five coins and unlocks a gate. Recovery must restore inventory, balance, gate and quest progress from the same transaction. Loading a save again or retrying a confirmed exchange must leave the balance unchanged.

## Find the first divergent tick

From the same checkpoint, replay the same inputs twice with rendering enabled and disabled. At each simulation tick, write a canonical record of sorted entity IDs, quest stage, inventory, action queue and random stream state. Compare records at the first mismatch. Equal final balances can conceal an earlier duplicated pickup followed by a compensating deduction.

Separate decorative randomness from gameplay draws. If a 3D particle burst consumes a draw from the same stream as a 2D loot table, disabling the effect can change a later reward. In [Godot 4.4](https://docs.godotengine.org/en/4.4/classes/class_randomnumbergenerator.html) store the generator state for continuation and retain the engine version. For a remote dialogue model, record the reply, request ID and tick of acceptance so that replay can inject the original response at the same point.

## Reconstruct a failure from the save state

Specify whether an interrupted exchange should roll back or finish committing. Check dialogue progress as well if it controls eligibility for another exchange.

| Herbs | Coins | Gate | Diagnosis |
| --- | --- | --- | --- |
| 1 | 0 | Locked | Rolled back. A new exchange is allowed. |
| 0 | 5 | Open | Committed. A retry must leave the balance unchanged. |
| 0 | 0 | Locked | Partial write. The herb was removed without granting the reward. |
| 0 | 10 | Open | Duplicate credit for the same exchange. |

1. Save before the exchange and inspect the inventory, reward balance and gate. Choose an operation ID for this exchange that survives a reload.
2. Repeat from the same save and interrupt before the debit, between debit and credit, and after both writes. Record the last acknowledged operation and the state recovered in a fresh process.
3. Load the recovered save twice and retry the original interaction. Compare inventory, currency, gate and quest text with the permitted outcomes. An identical screenshot can conceal a second credit to the account.

A benchmark also needs to distinguish a task that reached its terminal condition from a run stopped by an external time limit. Gymnasium exposes these as separate signals. The same distinction belongs in a game trace when an episode times out during a pending interaction. [Gymnasium environment API](https://gymnasium.farama.org/api/env/)

## Narrative checkpoints, cancellation and world-effect transactions

Story state may contain the current line, variables or interpreter position. A game that grants rewards in response to dialogue also owns inventory and currency. In ink, the integration can serialize story state. The host game must decide how to coordinate this with its own save. For the herb exchange, retrying the dialogue command with the same operation ID should leave the committed balance unchanged. Check an interrupted conversation as well as an ordinary save. [ink runtime guide](https://github.com/inkle/ink/blob/35c63e52f1d36060930dc7ed3cfba38ea224b528/Documentation/RunningYourInk.md#saving-and-loading)

## Server-owned gameplay state and transaction boundaries

A server may commit a reward before the client receives the acknowledgement. The retry is then a second delivery of the same request. In an integration using Nakama, a conditional storage write can reject a stale object version. The game still needs to recognize an operation that was already credited, including a retry made after reading a fresh version. Log the operation identity and inspect the durable balance after reconnecting. [Nakama storage collections](https://heroiclabs.com/docs/nakama/concepts/storage/collections/)

## Unreal replay: reconstruction, checkpoint fidelity and reset boundaries

Unreal's replay system reconstructs recorded network state. For an experiment on gate opening, check that the relevant actor and property are recorded. When seeking to a checkpoint, inspect the gate and the reconstructed inventory before and after the recorded interaction. Keep external effects, such as payments or analytics, out of replay or check that they cannot fire twice. A convincing replay image gives little evidence about unrecorded local state. [Unreal Engine 5.6 replay guide](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-the-replay-system-in-unreal-engine?application_version=5.6)

## MuJoCo checkpoint inclusion and reset-observation contracts

Saving position and velocity may be adequate for drawing the initial pose and insufficient for reproducing the next step. Record the state fields used, pending controls and any simulator-external policy memory. Restore the checkpoint, issue the same next action and compare subsequent observations at the same simulation steps. Declare tolerances for continuous quantities before comparing them and check discrete events separately. [MuJoCo state definitions at the inspected revision](https://github.com/google-deepmind/mujoco/blob/f1d45bd5422c74beddfb0d1deb590a02583d21de/include/mujoco/mjdata.h#L27-L51)

## Stateful interaction discovery and failure reduction

An automated test discovers a duplication after twelve actions. Shorten the sequence by removing actions, restoring a fresh copy of the same initial save before each attempt. Retain a shorter sequence only when the same failure recurs. Retest the reduced sequence several times, recording failures and non-failures. A runner that creates a fresh test object while reusing the same game process may quietly carry inventory between attempts. [Hypothesis stateful testing](https://hypothesis.readthedocs.io/en/latest/stateful.html)

A reproducible report includes the original and reduced traces, starting save, build identifier, test runner, initial observations and failing assertion. For version-specific details on dialogue cancellation, replay checkpoints and physics state, consult the earlier source review. [Archived implementation notes](https://github.com/OpenEnvision/GameMap/blob/ccb5be4738ccb00d04cfa790d8a41e5271211ab8/docs/evaluation/gameplay-state.md)
