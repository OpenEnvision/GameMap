# Comparing coding agents in a running game project

A Unity agent changes a script, the editor recompiles, and the connection drops before the agent can attach the component. A score of zero for the whole attempt may be appropriate if the task was to deliver a working scene. It tells us little about the model's ability to write the script. To identify the failure, trace the edit from the first model decision to the first observed change in the game.

## Essential distinctions

| Component | What varies between conditions | What to record |
| --- | --- | --- |
| Model | The system that proposes text or actions | Provider, model identifier, sampling settings and date |
| Harness | The program that chooses context, dispatches calls and decides when to stop | Revision, tool budget, timeout, retries and any intervention by the operator |
| Skill | Instructions or scripts supplied for a task | Exact files and whether the agent loaded them on this attempt |
| Engine interface | Operations and observations available through a CLI or editor bridge | Version, active project, permissions and whether it can read hidden game state |

MCP specifies how a client discovers and calls tools. The returned result describes the call. A scene object may still be unsaved, an import may still be running, or an editor change may never reach the exported player. [MCP tool specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## Qualify a combination on one small task

Give the agent an existing scene with a key and a locked door. Ask it to consume the key when the door opens and preserve the locked state on a fresh start. Keep a clean copy for each attempt. Supply the task, the permitted actions and the stopping rule before starting the run. Have an independent runner exercise three sequences through ordinary controls.

1. Approach the door without the key. The player remains outside and the inventory is empty.
2. Pick up the key and enter. The door opens once and the key count returns to zero.
3. Restart from the title screen. The door is locked and the key is back at its original location.

Retain the diff, compiler output, saved scene and event trace. If the checker can inspect inventory directly, reserve that read for evaluation or disclose that the agent saw it too. In a comparison of two interfaces, give both agents the same initial project and model budget. Run a separate condition if one interface exposes inventory to the agent. That condition tests the value of additional state information.

## Sources and lifecycle changes

For an editor integration, inspect how the installed version signals recompilation, disconnection and readiness. The community Unity MCP operator guide gives a concrete example. On reconnect, verify the project and latest accepted edit before issuing the next write. Keep an operation that timed out after saving distinct from one whose write never reached the editor. [Unity MCP operator guide](https://github.com/CoplayDev/unity-mcp/blob/main/unity-mcp-skill/SKILL.md)

The interface records link to specific source revisions, including a Godot test parser for which an empty result needs a separate check. First run one test known to fail and one known to pass. Compare the named test cases with the raw process output before you trust a green status in a later experiment. [Agent interface source checks](../evaluation/agent-interfaces.md)
