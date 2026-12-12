# Retarget a walk cycle and measure foot sliding

A short character inherits a taller character's walk. The knees bend correctly in the preview, but the soles slide when the player moves. Test one straight walk on level ground first. Save the source clip, the target clip without controller movement and a recording after the controller and any inverse kinematics have run. The first stage that introduces the defect determines where to start repairing it.

## Check the skeleton and skin at rest

Pose one knee at a time on the target rig. If the left knee moves the right calf, inspect joint assignments. If the skeleton bends correctly while the cuff collapses, inspect the affected vertices. A dense mesh can conceal bad weights until the joint bends.

In [Khronos glTF 2.0 skinning](https://github.com/KhronosGroup/glTF/blob/main/specification/2.0/Specification.adoc), entries in `JOINTS_0` index the skin's ordered joint list. Each matching component of `WEIGHTS_0` supplies its influence. Include any further sets in the sum. When provided, inverse bind matrices follow the same joint order.

For example, two unsigned normalized 8-bit weights of 153 and 102 sum to 255, giving influences of 0.6 and 0.4. When all weights use this encoding, the specification requires the decoded sum to be one. Floating-point weights have a separate precision recommendation. A perfect sum still permits an elbow to drive a boot. Compare joint names and deformation on both sides of the bend.

## Map the rest pose and choose who moves the actor

1. Open the source and target skeletons in the advanced import settings. In [Godot 4.5's retargeting workflow](https://docs.godotengine.org/en/4.5/tutorials/assets_pipeline/retargeting_3d_skeletons.html), map both rigs to the same profile using `BoneMap`. For humanoids, start with `SkeletonProfileHumanoid`. Resolve missing, repeated or incorrectly parented mappings. Import can finish with warnings.
2. Compare rest orientations at the pelvis, knees, ankles and toes. Preview one left step with blending and foot correction disabled. A rotated foot from the first pose suggests a rest or axis mismatch. Check the original clip before editing keys.
3. Choose a single source of forward travel. For an in-place walk, let the controller set speed. For root motion, select the motion track and apply the extracted displacement once through the movement system. [Godot's AnimationTree guide](https://docs.godotengine.org/en/4.5/tutorials/animation/animation_tree.html) describes how the selected motion is removed from the visible pose and exposed to code.

Suppose the retargeted clip advances 1.2 m per 0.8 s cycle. At normal playback this corresponds to 1.5 m/s on unobstructed ground. Applying another 1.5 m/s of controller travel in the same direction would double that distance. Log requested displacement and actual travel separately when a wall or slope can constrain movement.

## Measure a planted point in the floor's frame

Mark heel contact, flat support and toe release on the reference clip. Follow a heel marker only while the heel should stay fixed. Switch to a toe marker for a toe pivot and start a new interval. [Kovar, Schreiner and Gleicher](https://research.cs.wisc.edu/graphics/Gallery/kovar.vol/Cleanup/) describe the footplant constraints behind footskate cleanup. The measurements below are a small project test.

After the final pose update, transform the marker from world space into the supporting surface's coordinate system using its inverse world transform at that instant. Assume a rigid surface with unit scale, local Y up and distances in metres. Subtracting platform translation alone fails on a turning platform. Save height separately to check penetration or hovering.

For one continuous contact, pass the time-ordered horizontal samples to this Python function. It returns the largest displacement from the first position and the total path traveled, in millimetres.

```python
from math import dist, isfinite

def contact_mm(samples):
    if len(samples) < 2 or any(
        len(p) != 2 or not all(map(isfinite, p)) for p in samples
    ):
        raise ValueError("Expected at least two finite (x, z) samples")
    peak = max(dist(samples[0], p) for p in samples)
    path = sum(dist(a, b) for a, b in zip(samples, samples[1:]))
    return round(peak * 1000, 3), round(path * 1000, 3)

print(contact_mm([(0, 0), (0.012, 0), (0, 0)]))
```

The result is `(12.0, 24.0)`. An endpoint comparison would give zero. With example limits of 15 mm peak displacement and 20 mm cumulative travel, the second measure fails. Compare clips at the same sampling rate and contact duration. Noise adds to path length, and sparse sampling can miss brief slips. Flag gaps instead of interpolating across a missing contact.

## Check the loop and the transition back to play

For the 0.8 s clip, sample at 60 Hz from time zero through the endpoint. That gives 49 samples across 48 intervals. Keep the endpoint for comparison, then play the next cycle without holding that boundary pose twice. Compare pelvis height and foot position relative to the root across the boundary. Compare forward travel against the intended stride separately.

Replay a walk-to-idle transition and a turn. If the isolated clip is stable but the blend slips, inspect the contact phase of both clips and the weight of the foot correction through the transition. A locked sole can transfer the defect to a snapping knee. Review both joints at normal speed and repeat the [runtime animation checks](../production/engine-operations.md#runtime-animation-observation-gates) on the shipped clip.
