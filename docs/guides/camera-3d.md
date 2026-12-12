# Third-person framing, occlusion and camera collision

An AI companion can walk to a station entrance while the player loses sight of the sign. Test three things separately at the junction. Can the companion reach the entrance? Does the sign fall inside the camera frame? Can the player read it before committing to a turn?

## Predict the size of a landmark

Use a symmetric perspective camera with unit zoom, square pixels and no lens shift. A flat sign parallel to the image plane has world height h and positive depth d measured along the camera’s forward axis. At vertical field of view θ and viewport height H, similar triangles give a projected height of `Hh / (2d tan(θ/2))` pixels. Use radians when calling a trigonometric library.

| Vertical field of view | Depth | Projected height of a 2 m sign at 1080 px |
| --- | --- | --- |
| 60° | 10 m | 187 px |
| 60° | 20 m | 94 px |
| 90° | 10 m | 108 px |

At 60° and 10 m a 0.1 m letter occupies only about 9.4 pixels before filtering. Measure letter height and contrast in the final frame. A large sign can contain illegible text. To test a rotated sign, project its corners, clip the polygon and inspect visible pixels after depth testing.

[Three.js PerspectiveCamera](https://threejs.org/docs/pages/PerspectiveCamera.html) specifies vertical field of view in degrees. In [Godot 4.4 Camera3D](https://docs.godotengine.org/en/4.4/classes/class_camera3d.html), check which axis the aspect setting preserves. At fixed vertical field of view and constant height, a narrower viewport loses lateral context. A centred sign keeps its height while a side entrance can leave the frame.

## Isolate occlusion from camera motion

Place a checkpoint 6 m before the fork. Drive the player down the same centre line at 3 m/s without steering. The approach lasts 2 s. Sample at 60 Hz for 120 ticks, excluding the tick at the fork. Store the camera transform after collision adjustment, the companion transform and the visible fraction of the sign.

1. Render an ID mask of the sign alone with the same camera. Count pixels inside the viewport. A count of zero means the sign has no projected sample in the frame. Mark visibility as undefined and inspect clipping first.
2. Restore opaque scene geometry and count the sign pixels that pass the depth test. Divide by the isolated count. For 2,400 of 4,000 pixels the visible fraction is 60%. Inspect translucent glass and overlays in the final image separately.
3. Replay with the companion hidden but the camera transforms locked. If the sign reappears, change the companion’s waiting position. If the camera itself retracts around a pillar, repeat with the camera rig active and the companion trajectory held fixed.

## Design the recovery at a wall

A ray to the camera centre can miss a corner intersecting the near plane. [Godot’s spring arm example](https://docs.godotengine.org/en/4.4/tutorials/3d/spring_arm.html) explains how a direct child camera supplies a shape for the sweep. Exclude the player’s own collider and record the intended arm length and the permitted distance. Constrain the camera immediately to the permitted distance. Smooth the return only within the collision-free interval.

Report the longest uninterrupted view before the player turns, first-turn errors and any manual camera corrections. Thirty visible ticks in a single interval and thirty scattered ticks both total 0.5 s in this example. Compare them in a [first-visit playtest](level-design.md) with camera shake disabled. The projection model cannot determine a universal readability threshold.
