# Build a sprite atlas from AI poses and diagnose tile seams

Start with a four-pose walk on a short stretch of tiled ground. Keep the character stationary and advance one frame at a time. Then freeze the pose and pan the camera. These two tests separate a shifting sprite from a line that moves with the scenery.

## Fix the pose before packing the sheet

Draw a guide on a 32 × 48 pixel canvas. Put the character origin at (16, 44), measured right and down from the top left. Use a guide layer for the ground, the top of the head and an asymmetric detail such as a shoulder bag. The dimensions and timing below are choices for this exercise.

1. Make a reference pose at gameplay size. Request or draw left contact, passing, right contact and passing in that order. Keep facing, palette and equipment fixed. Inspect each silhouette on light and dark backgrounds. Redraw a disappearing hand or a bag that changes sides before packing.
2. Save the generated images, model revision, conditioning images, settings and edited frames separately. As [Hugging Face explains for Diffusers](https://huggingface.co/docs/diffusers/using-diffusers/reusing_seeds), identical seeds alone cannot guarantee identical output. Use the approved pixels to reproduce the build.
3. Overlay the four frames at their shared origin. Allow intentional head bob. Check the sole during contact and keep the collision shape attached to the character controller. A tightly cropped bounding box can change on every frame.

With trimming, subtract the crop origin from the original pivot. A crop starting at (5, 7) puts the pivot at (11, 37) in the trimmed image. Draw that image with its top left at the character position minus (11, 37). For a packed atlas, keep the export metadata and the frame order. [Aseprite's command-line reference](https://aseprite.org/docs/cli/) covers sheet output, JSON data, trimming and spacing.

## Slice a padded sheet in Godot 4.5

Use four **untrimmed** cells in two rows, with a two-pixel outer border and a two-pixel gap between cells. The sheet is 70 × 102 pixels. The top-left corners in playback order are (2, 2), (36, 2), (2, 52) and (36, 52). A simple equal split would take 35 × 51 pixel rectangles and include the gutters.

For a regular sheet without padding, use [Godot's sprite sheet editor](https://docs.godotengine.org/en/4.5/tutorials/2d/2d_sprite_animation.html). For this layout, the following GDScript builds an [AtlasTexture](https://docs.godotengine.org/en/4.5/classes/class_atlastexture.html) per frame. It assumes the imported texture retains the source dimensions and no cell was rotated.

```gdscript
extends AnimatedSprite2D

@export var walk_sheet: Texture2D

func _ready() -> void:
    if walk_sheet == null or walk_sheet.get_size() != Vector2(70, 102):
        push_error("Assign a 70 x 102 walk sheet")
        return
    sprite_frames = make_walk(walk_sheet)
    centered = false
    offset = Vector2(-16, -44)
    play(&"walk")

func make_walk(sheet: Texture2D) -> SpriteFrames:
    var frames := SpriteFrames.new()
    frames.add_animation(&"walk")
    frames.set_animation_speed(&"walk", 12.0)
    frames.set_animation_loop(&"walk", true)
    var holds := [1.0, 2.0, 1.0, 2.0]
    for i in range(4):
        var tile := AtlasTexture.new()
        tile.atlas = sheet
        tile.region = Rect2(2 + (i % 2) * 34, 2 + floori(i / 2.0) * 50, 32, 48)
        tile.filter_clip = true
        frames.add_frame(&"walk", tile, holds[i])
    return frames
```

Attach the script to an [AnimatedSprite2D](https://docs.godotengine.org/en/4.5/classes/class_animatedsprite2d.html) and assign the sheet to `walk_sheet` in the inspector. Place the node away from the top-left corner of the viewport so the whole sprite is visible. Step through the clip once with a visible origin marker. A one-pixel stripe from a neighboring pose calls for checking the rectangles before changing the animation speed.

## Match playback to traversal

[Godot's SpriteFrames reference](https://docs.godotengine.org/en/4.5/classes/class_spriteframes.html) defines a frame's duration relative to the animation rate and playback speed. At normal speed, the holds above total six units at 12 frames per second. One cycle takes 0.5 seconds and the opposite foot lands at 0.25 seconds. For a 24-pixel stride the controller should travel 48 pixels per second, or 12 pixels between contacts.

Mark successive contacts of the same foot on the ground. If the actor advances 30 pixels per cycle, the six-pixel discrepancy is a reason to adjust playback or stride. Matching average speed alone cannot rule out sliding within a contact. Check each planted pose against a fixed ground mark while the actor moves.

## Distinguish tile seams from texture bleeding

Repeat a single 16 × 16 ground tile in a 3 × 3 grid. Put a magenta test tile beside it **in the atlas only**. Pan across the grid at integer and half-pixel camera positions, then repeat at the shipping zoom.

| Observation | Next test |
| --- | --- |
| A line appears in a grid assembled directly from the source pixels | Correct mismatched edge colors or transparent edge pixels. Recheck both axes with the [tiling test](generative-tools.md). |
| A magenta fringe appears only in motion | Check the tile region, margin and separation. Compare nearest and linear filtering with the camera path fixed. |
| The background shows through even with opaque solid tiles | Check spacing between drawn tiles and camera transforms. Repeat with a single continuous ground image to isolate geometry. |

[Godot 4.5 TileSetAtlasSource](https://docs.godotengine.org/en/4.5/classes/class_tilesetatlassource.html) can add one pixel of internal padding around each tile with `use_texture_padding`. This is separate from the source sheet's gutters. In 2D, adjust filtering on [CanvasItem or the project default](https://docs.godotengine.org/en/4.5/tutorials/assets_pipeline/importing_images.html). Recheck the intended filter and zoom before accepting a fix. A clean single-tile repeat leaves transitions between different terrain types untested.
