# Exit conditions and regression tests in Three.js

[Run the demo](../../website/public/learn/three-room/index.html?lang=en) to verify two events. Collecting all fuses unlocks the gate. Entering the unlocked gate completes the round. Adding a fourth fuse to the original three tests whether the exit rule adapts to the item count.

The online demo runs in a browser. To change the project, download its source and serve it locally with Python 3.

## Distinguish rule state from rendered state

For the original three-fuse room, take a snapshot immediately after move 10. The player has all three fuses but is four moves from the exit. Check that the barrier disappears and the game remains in progress. After move 14 verify the win screen. These two observations catch a common error in generated code that ends the round on the last pickup.

The text map and the 3D scene share one rules module. A missing barrier in both views points to shared state or display conditions. If only the 3D view is wrong, inspect the frame drawn after the move. A policy that reads the fuse count directly bypasses visual recognition, so keep its score separate from a policy that uses pixels.

## Establish a baseline

Choose **Start round**. Tap once per square with the arrow keys, WASD or the on-screen buttons. Holding a key does not repeat moves. You have 45 seconds of active play. Use **Pause** to take notes.

| Start a fresh round for each route | At the exit | Expected result |
| --- | --- | --- |
| Right × 6 along the bottom | Move 6, 0/3 fuses | The gate stays locked. Reaching it alone is insufficient. |
| Up × 4, right × 6, down × 4 | Move 14, 3/3 fuses | The gate opens at the third pickup on move 10. You win on entering it. |

If you lose track, open **Text map and positions**. It also works when 3D rendering is unavailable. The room is seven columns by five rows, counted from (0, 0) at the top left. The longer route starts at (0, 4), crosses the three fuses at (0, 0), (3, 0) and (6, 0), and ends at (6, 4). Stay on the edges to avoid the patrol in the middle row.

## Trace a move from input to screen

[Download the editable room](../../website/public/learn/three-room.zip) and extract it. In the folder containing `index.html` and `rules.js`, start a local server with Python 3. The archive includes Three.js r180 and its license. No package install is needed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` and check that you see 0/3 before playing. A directory listing means you may be serving the parent folder. Open the folder containing the game. Repeat the 14 moves locally before editing anything.

In [the rules module](../../website/public/learn/three-room/rules.js), follow `move`. A legal step advances the patrol once. The game checks for contact, records each fuse index only once, then checks for arrival at the exit. Find the comparison `state.collected.size === FUSES.length`. Adding an entry raises the required count to four.

In [the scene code](../../website/public/learn/three-room/scene.js), `makeScene` creates the meshes once. The orthographic camera looks down on the XZ plane. Columns move the player along X, rows along Z, and height stays fixed. Find these three lines in `draw`.

```js
player.position.set(state.player.x, 0.35, state.player.z);
barrier.visible = state.collected.size !== FUSES.length;
renderer.render(scene, camera);
```

The middle line controls the visible bar. Compare it with the win check in `move`. A change to just one comparison could let a player win through a closed gate. The [Three.js scene tutorial](https://threejs.org/manual/pages/creating-a-scene) explains how the camera and renderer produce the image.

## Add one fuse and replay the route

Edit only `FUSES` in your local `rules.js`. Append the last position below. It puts the extra fuse one square left of the exit, just outside the original 14 moves. Keep the patrol, timer and win check unchanged.

```js
export const FUSES = [
  { x: 0, z: 0 },
  { x: 3, z: 0 },
  { x: 6, z: 0 },
  { x: 5, z: 4 },
];
```

Save and reload the local page. **Check for 0/4 before starting.** If you still see 0/3, check that the address starts with `http://127.0.0.1:8000/` and that you edited the served copy. Restarting a round alone does not reload the code.

| Move | Input | Position | Expected result |
| --- | --- | --- | --- |
| 14 | Up × 4, right × 6, down × 4 | (6, 4) | 3/4, gate locked, round continues |
| 15 | Left once | (5, 4) | 4/4, bar disappears, round continues |
| 16 | Right once | (6, 4) | 4/4, round won |

If you win with 3/4, look for a fixed count of three in the exit check. If the count stays at 3/4 on move 15, compare your position with the new array entry. If you see 4/4 and an open gate, **step back onto the exit**. Collecting the last fuse opens the gate one move before you win.

## Check what the edit might have broken

Start a fresh round for each row. Keep the tab in the foreground for the timeout test.

| Procedure | Expected observation |
| --- | --- |
| Go right six times along the bottom in the modified room. | You pass the new fuse on move 5. The gate stays locked at 1/4 on move 6. |
| Go up four times, step off the first fuse and return. | The fuse disappears once. The count stays at one. |
| Go up twice and right four times. | On move 6 the player and patrol swap squares. The round ends in contact even though they finish on different squares. |
| Stand still for 45 seconds of active play. | The round times out with no fuses collected. |
| Restart after a win, a collision and a timeout. | The player returns to (0, 4), the patrol to (1, 2). All fuses return, the count resets and the timer shows 45 seconds. |

Keep a record of the build, inputs, fuse count at the first exit visit and final outcome. If a development agent makes the edit, give it the placement request and keep both routes as independent [acceptance checks](../evaluation/development-evaluation.md). To test whether players *understand* the rule, use the [graybox playtest guide](level-design.md) and watch their first visit to the locked gate before offering a hint.
