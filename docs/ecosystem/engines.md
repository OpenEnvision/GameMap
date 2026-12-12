# Engine selection and runtime verification for gameplay tests

Select an engine by verifying that the target build accepts the intended inputs, exposes the required observations and reproduces the reference behavior. A platform edge provides a small test of all three. A character’s stopping point depends on the input schedule, the physics step and the collision geometry.

For a first project, open the guide list for your engine to find its official documentation, tutorials and editable examples. [All engine guides](/resources/?collection=learning) · [Godot](/resources/?collection=learning&guideEngine=godot) · [Unity](/resources/?collection=learning&guideEngine=unity) · [Unreal Engine](/resources/?collection=learning&guideEngine=unreal) · [Phaser](/resources/?collection=learning&guideEngine=phaser) · [Three.js](/resources/?collection=learning&guideEngine=threejs)

## Compare the clocks before comparing the result

For a 2D platformer, compare the tick that accepts a jump and the first supporting contact. For a 3D controller, also record the ground normal and the camera pose used to turn stick input into a world direction. A replay of identical stick values can diverge after a camera correction. Preserve a second replay of world-space directions to isolate the controller.

At 60 physics ticks per second, a 50 ms rendering interval spans three ticks. Log whether an input was held over the interval or consumed once. Compare [Unity’s fixed timestep](https://docs.unity3d.com/6000.0/Documentation/Manual/physics-optimization-cpu-frequency.html) with [Godot’s physics processing](https://docs.godotengine.org/en/4.4/tutorials/physics/physics_introduction.html) and run the [landing example](../guides/movement-2d.md) with the chosen update order. A shared physics frequency alone does not establish identical integration or collision response.

## Qualify the delivery path

Create a flat platform with a drop at one end. Fix the starting position and velocity. Hold the movement key for a specified number of physics steps, then release it. Repeat in the editor and in an exported build. Align the two traces by physics step and locate the first discrepancy.

| Observation | First check |
| --- | --- |
| The game receives the release on different steps | Input sampling, action repetition and update order |
| The release matches but velocity changes at different times | Controller update and physics frequency |
| Velocity matches but the last grounded position differs | Collision geometry, contact normals and ground checks |
| The simulation agrees but the visible response differs | Rendered frames, resolution and observation frequency |

Store both traces with the engine version, platform, physics frequency and rendering settings. For a policy that receives only pixels, keep the trace private until scoring. See [Testing a playing policy](../evaluation/playing-policies.md).

For headless runs, have the test scene emit a named event when the relevant check runs. Verify the event in the log. Godot can silently ignore unsupported flags, so a successful exit without that event leaves execution unconfirmed. Check the installed binary against the [Godot CLI reference](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html).

## Source status

| Engine or tool | Documentation and examples | Version and test considerations |
| --- | --- | --- |
| Godot | [Official documentation](https://docs.godotengine.org/en/stable/), [CLI reference](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html), [official demo source](https://github.com/godotengine/godot-demo-projects), [engine source](https://github.com/godotengine/godot) | Match the demo branch to the engine version. Master targets development builds. Check `--headless`, `--check-only`, `--import` and export flags separately from rendering. |
| GUT | [GUT author repository](https://github.com/bitwes/Gut) | Use the Godot compatibility table when selecting this community framework for GDScript tests, test doubles, CLI runs and JUnit XML. |
| Godot 2D | [Complete GDQuest 2D tutorial](https://www.gdquest.com/library/first_2d_game_godot4_vampire_survivor/), [author project](https://github.com/gdquest-demos/getting-started-with-godot-4) | GDQuest covers failure states, grounded and floating modes and enemy limits. The project moved from Godot 4.1 to 4.6. Code is MIT and art is CC BY-NC-SA 4.0. |
| Unity | [Manual](https://docs.unity3d.com/Manual/index.html), [Test Framework API](https://docs.unity3d.com/Packages/com.unity.test-framework@latest/), [testing user guide](https://docs.unity3d.com/6000.2/Documentation/Manual/test-framework/test-framework-introduction.html), [official 2D examples](https://github.com/Unity-Technologies/2d-techdemos) | The 1.9 documentation covers Edit mode, Play mode, command-line execution and multi-frame UnityTest cases. Match the package to the project. |
| Unity movement | [Catlike Coding: Surface Contact](https://catlikecoding.com/unity/tutorials/movement/surface-contact/), [movement series](https://catlikecoding.com/unity/tutorials/movement/) | Jasper Flick uses Unity 2019.2.14f1 to investigate slopes, steps, ghost collisions and contact timing. Verify API calls against the installed version. |
| Unreal Engine | [Official documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine), [source access steps](https://dev.epicgames.com/documentation/en-us/unreal-engine/downloading-source-code-in-unreal-engine), [Automation](https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine), [Lyra](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine), [Epic Developer Community](https://dev.epicgames.com/community/unreal-engine) | GitHub source access requires linked Epic and GitHub accounts and authorization. Epic documents Perforce for licensees. Obtain Lyra through Fab or Launcher. The community portal is a discovery resource. |
| Three.js | [Author source](https://github.com/mrdoob/three.js), [manual](https://threejs.org/manual/), [examples](https://threejs.org/examples/), [Instanced Crowd author write-up](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928) | Use the repository examples for the installed release. The crowd example combines InstancedMesh, packed data, shader LOD and staggered updates. Its frame rates are specific to the author’s setup. |
| React Three Fiber | [Official introduction](https://r3f.docs.pmnd.rs/getting-started/introduction), [source](https://github.com/pmndrs/react-three-fiber) | Match the renderer to the supported React major version. |
| Blender and glTF | [Official GitHub mirror](https://github.com/blender/blender), [official Python quickstart source](https://github.com/blender/blender/blob/main/doc/python_api/rst/info_quickstart.rst), [Khronos author repository](https://github.com/KhronosGroup/glTF-Blender-IO) | Match the exporter branch to Blender. Use import and export round trips to test conversion. Development branches may differ from the installed release. |
| Phaser | [Complete official first-game tutorial](https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game), [framework source](https://github.com/phaserjs/phaser), [Phaser examples](https://github.com/phaserjs/examples) | The tutorial covers scenes, Arcade Physics, static bodies, animation and input. The examples README targets Phaser 4 while the repository description mentions Phaser 3. Pin the release. The example code is MIT and assets have separate terms. |

**Example of a version conflict.** Unity 2D Tech Demos at revision 6593d544 includes [guidance for Unity 2021.1](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/README.md#L7-L30) but records [Editor 6000.3.3f1](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/ProjectSettings/ProjectVersion.txt#L1-L2). The [manifest](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/Packages/manifest.json#L2-L14) requests URP 17.3.0, Input System 1.17.0 and a mutable Git branch for `2d-extras`. The [lockfile](https://github.com/Unity-Technologies/2d-techdemos/blob/6593d544df2ea598e51f5cf1d7165d5ed42ceba7/Packages/packages-lock.json#L27-L36) records registry version 6.0.1. Resolve the package source before testing. The files establish a discrepancy only. No installation failure was reproduced.

## Engineering guidance for game development planning

Use the smallest test that exercises the affected system. Retain the engine, package, plug-in and renderer versions alongside the scene, hardware and reproduction steps.

- **Gameplay logic.** Replay the same inputs against the rules. In the [single-room experiment](../guides/practical-guide.md), JavaScript determines when the gate unlocks. Verify the visible gate separately in Three.js.
- **Physics.** Inspect grounded and floating modes in Godot, update order and collision layers in Unity, or static body refreshes in Phaser before editing the controller.
- **Asset import.** Export glTF or GLB from Blender and reopen it in the runtime. Check scale, axes, transforms, materials, texture color spaces, rigs and animation names. Test collision independently of appearance.

For projects edited by agents, use [agents and integrations](agents.md) to define the task and [interface evidence](../evaluation/agent-interfaces.md) to verify what the editor integration can observe.
