# Prepare a glTF mesh and PBR materials for a game

Use a hinged treasure chest to test the whole import. The player must see the latch, the lid must turn around the rear edge and the open chest must remain usable as the camera retreats. Keep a simple block model with the intended dimensions, pivot and interaction volume beside the detailed asset.

## Test the geometry without textures

Suppose the design calls for a one-metre-wide chest, a tolerance of one centimetre and a lid that opens 100 degrees. These are project decisions. The [Khronos glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) expresses vertex positions in metres after the global node transform.

1. Export the body and lid as separately movable parts. With the chest closed and aligned to the scene axes, measure its world-space width including parent scale. A width of 1.04 m exceeds the tolerance by 3 cm. Check unit conversion and inherited scale before changing the model.
2. Place a marker on each end of the hinge. Preview 0, 50 and 100 degrees with a plain material. Both ends should remain fixed relative to the body. If they trace arcs, inspect the lid pivot and hierarchy. If the lid never moves independently, check whether export or import merged the parts.
3. Look inside the open chest with back-face culling enabled. Check face winding on missing panels and confirm that the interior actually exists. A double-sided material can conceal a reversed face. Sweep the entire opening motion to check wall clearance and inspect the collider separately.

## Check texture coordinates before shading

Replace the base color with a numbered checkerboard containing an arrow. Check that numbers read in the intended direction and squares keep their proportions on the lid, interior and latch. Identify which UV set the material samples. Mirroring two identical boards can save texture space, but a mirrored lock inscription needs a separate island.

For a 1024-pixel-wide map, a straight one-metre edge spanning half the horizontal UV range gets 512 texels per metre. A 10 cm latch spanning 32 texels gets 320 texels per metre in that direction. If its engraving becomes illegible, give it more UV area and compare at interaction distance. One edge cannot establish density across a curved surface.

## Read a packed PBR material

Check the actual material references before inferring channels from filenames. The following material object assumes three existing glTF textures. Both uses of texture 1 read the same coordinates. This fragment needs the rest of the asset to load.

```json
{
  "pbrMetallicRoughness": {
    "baseColorTexture": { "index": 0 },
    "metallicRoughnessTexture": { "index": 1 },
    "metallicFactor": 1,
    "roughnessFactor": 1
  },
  "occlusionTexture": { "index": 1 },
  "normalTexture": { "index": 2 }
}
```

The [Khronos material definitions](https://github.com/KhronosGroup/glTF/blob/main/specification/2.0/Specification.adoc) specify these encodings for the core metallic-roughness workflow.

| Input | Encoding and channel | Diagnostic change |
| --- | --- | --- |
| Base color | sRGB for RGB, linear for alpha | Replace the texture with a neutral swatch. Check vertex color and material factors if it remains tinted. |
| Roughness and metallic | Linear, green for roughness and blue for metallic | Hold blue constant and vary green across two patches. Compare highlight widths under the same light. |
| Occlusion | Linear red, referenced separately even when packed | Compare the interior under indirect lighting. A direct light alone can hide the difference. |
| Tangent-space normal | Linear RGB mapped to local X, Y and Z components | Remove the normal map and rotate a side light. If a seam vanishes, check the bake, UV splits and tangent basis. |

**Sanity check.** An 8-bit value of 128 gives about 0.502 as linear roughness with a factor of one. The same byte in a base color channel decodes from sRGB to about 0.216 before lighting. If both inputs go through the color decoder, the wood may appear too glossy. Inspect the sampled values before adjusting the light. These numbers describe shader inputs, not expected screenshot values.

## Validate the file and check each level of detail

Run the [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator), keep its JSON report and import the package from a clean folder. Missing maps, an unusable hinge and a vanished interaction cue require different fixes. The validator can inspect the file structure but has no knowledge of the game's interaction rules.

[Godot 4.5 selects mesh LOD in screen space](https://docs.godotengine.org/en/4.5/tutorials/3d/mesh_lod.html). Fix the viewport, field of view and camera path. In the editor, record the chest with **Disable Mesh LOD** enabled, then repeat with normal LOD selection. Include the near interaction view, the transition and a distant view with the lid both closed and open.

At matched poses, compare the top silhouette in the same screen column. If its upper edge moves from row 208 to 211, the three-pixel shift exceeds an example two-pixel budget. Scan other columns and check the latch separately. A flat silhouette can still lose an engraved cue. Preserve the hinge and latch first, simplify broad panels, then repeat the [in-engine asset checks](validation.md). Measure frame time on target hardware before claiming a performance improvement.
