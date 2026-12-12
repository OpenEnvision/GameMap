# Acceptance tests for coding agents in game engines

Evaluate an agent’s changes after saving and reopening the project. A Unity script can compile even if the editor connection drops before the component is attached. Record the edit, editor response and gameplay result separately to locate the cause of a failed delivery.

## Essential distinctions

| Component | What varies between conditions | What to record |
| --- | --- | --- |
| Model | The system that proposes text or actions | Provider, model identifier, sampling settings and date |
| Harness | The program that chooses context, dispatches calls and decides when to stop | Revision, tool budget, timeout, retries and any intervention by the operator |
| Skill | Instructions or scripts supplied for a task | Exact files and whether the agent loaded them on this attempt |
| Engine interface | Operations and observations available through a CLI or editor bridge | Version, active project, permissions and whether it can read hidden game state |

The [MCP tool specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) defines tool discovery and invocation. After a successful call, check the editor’s import status, verify that the scene was saved and repeat the relevant interaction in the exported build.

## Qualify a combination on one small task

Start each attempt from a clean copy of a scene containing one key and one locked door. Specify the permitted operations, model budget and stopping rule. Ask the agent to consume the key on opening the door and restore the initial state on a new game. An independent runner should replay the following sequence using ordinary controls.

| Checkpoint | Action | Required state |
| --- | --- | --- |
| Before pickup | Try to enter | Door locked, character outside, inventory empty |
| After pickup | Collect the key, then enter | Inventory goes from zero to one to zero. The door opens once |
| After restart | Start a new game from the title screen | Door locked, inventory empty, key back at its spawn point |

For each attempt retain the diff, compiler output, saved scene and ordered gameplay events. Mark an unlaunchable scene as a delivery failure and leave unexecuted interaction checks unscored. Report the number of launches alongside the number of attempts.

For an interface comparison, keep the initial project and model budget fixed. Reserve direct inventory reads for the evaluator. If one interface exposes inventory to the agent, test that additional observation as a separate condition.

## Distinguish a repair from a workaround

A door that opens unconditionally will pass a demonstration that starts with the key already collected. A sensitive test must also fail when the rule is broken. [Xiaoyu Chen and colleagues’ SWE-Game benchmark](https://arxiv.org/abs/2609.33678v3) includes 83 injected-fault repair cases and uses evaluator-controlled drivers and probes. For the door task, first test the evaluator against these deliberately broken copies of a known working scene.

| Injected change | Test that should fail | Why an ordinary playthrough can miss it |
| --- | --- | --- |
| Remove the inventory check | Try the door before pickup | The usual route passes through the key |
| Leave the key in the inventory | Inspect the count immediately after opening | The open door looks the same |
| Keep the door open across restarts | Start a new game without closing the process | Launching a fresh process clears the stale state |

If any faulty copy passes, improve the corresponding observation before scoring agents. Keep these copies separate from the actual repair tasks. Freeze the evaluator before comparing interfaces. For each submission, require the requested behavior and preservation of the other two rules after reopening the project.

### Compare on matched tasks

For illustration, give interfaces A and B the same 10 repair tasks, with one attempt per task and interface. Suppose both pass 4 tasks, only A passes 3, only B passes 1 and neither passes 2. The observed difference is `(3 − 1) / 10 = 0.20`, or 20 percentage points. Inspect the 4 disagreements first. One may reflect a lost editor connection while another reflects a change to the wrong scene.

This small comparison describes the selected tasks. Repeated samples from one project share its engine settings and assets. Report the number of distinct projects and variation across fresh attempts before generalizing to other projects. The [development evaluation guide](../evaluation/development-evaluation.md) gives a second example of testing a requested change alongside preserved behavior.

## Sources and lifecycle changes

**Reconnect after compilation.** Inspect how the installed integration signals recompilation, disconnection and readiness. On reconnect, verify the project and last accepted edit before retrying a write. A timeout can occur after the editor has saved the change. See the community [Unity MCP operator guide](https://github.com/CoplayDev/unity-mcp/blob/main/unity-mcp-skill/SKILL.md).

**Validate the test runner.** Run one known pass and one known failure. Match their names and outcomes against raw process output. An empty result requires investigation even when the process exits successfully. The [agent interface source checks](../evaluation/agent-interfaces.md) document a Godot parser where this check matters.
