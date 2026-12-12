# 2D platform movement and jump timing

A generator proposes a gap of 2.95 m. A design sketch gives the player 3 m of range. Whether the jump works depends on the controller’s update order and the last tick on which the player can take off. This example uses a point at the character’s feet and a landing surface at the takeoff height.

## Design from the apex and flight time

Choose an apex of 1.125 m and a time to apex of 0.375 s. Use positive height upward, no drag and constant gravity. With height H and ascent time T, gravity magnitude is `g = 2H/T²` and launch speed is `v = gT`. This gives 16 m/s² and 6 m/s. At 4 m/s horizontally the continuous trajectory returns to ground level after 0.75 s, 3 m forward.

The calculation fixes two aspects of game feel independently. Shortening T at the same H requires a larger launch speed and stronger gravity. It also narrows the input window for crossing a gap. To test a faster animation alone, keep both physics values fixed.

## Reproduce the discrete landing

For the following controller, update velocity before position. At tick n with frequency f, the foot height is `y(n) = 6n/f − 8n(n+1)/f²`. Use the first positive tick with nonpositive height as the landing test. For frequencies divisible by four, the return occurs exactly at tick `3f/4 − 1`.

| Physics rate | Landing tick | Horizontal reach | Margin over 2.95 m |
| --- | --- | --- | --- |
| 30 Hz | 22 | 2.933 m | −0.017 m |
| 60 Hz | 44 | 2.933 m | −0.017 m |
| 120 Hz | 89 | 2.967 m | +0.017 m |

At 30 Hz the root falls between ticks 21 and 22. The table uses the first sampled tick, which overstates horizontal reach if the engine resolves the contact within that step. Reproduce each row with integer comparisons to avoid a rounding error at zero.

```python
for f in (30, 60, 120):
    n = 1
    while 6*n*f > 8*n*(n+1):
        n += 1
    print(f, n, round(4*n/f, 3))
```

## Measure the takeoff window

At 60 Hz and 4 m/s, each tick costs 6.67 cm of horizontal distance. A 2.80 m gap allows a point to leave the ground 0, 1 or 2 ticks before the edge if touching the boundary counts. With a strict positive margin, the two-tick case drops out. Specify that convention before an AI level generator ranks candidates.

1. Sweep input from four ticks before the edge to four after it. Log input, grounded state, jump consumption, vertical speed and first supporting contact. Reset lateral speed for every run.
2. Test late-jump grace after walking off a ledge separately from input buffering before landing. Verify that one press cannot trigger two jumps, even when both windows overlap.
3. Repeat with the real collider, moving platforms, a low ceiling and early button release. Reject a generated layout if its only valid route depends on a feature the player has yet to unlock.

## Transfer the model into the engine

In [Godot 4.4, CharacterBody2D](https://docs.godotengine.org/en/4.4/classes/class_characterbody2d.html), velocity uses pixels per second and the floor state reflects the most recent slide operation. With 64 pixels per metre and downward screen Y, the example starts at `velocity.y = -384`. Add `1024 * delta` each physics tick. Pass the velocity in its native units to `move_and_slide()`. Record when the floor flag is sampled.

A scripted crossing establishes feasibility under that input model. Compare the valid ticks with actual first attempts in a [graybox playtest](level-design.md). If players press late because the edge is hidden by the sprite, inspect the [sprite pivot](../assets/sprite-pipeline.md) before changing gravity.
