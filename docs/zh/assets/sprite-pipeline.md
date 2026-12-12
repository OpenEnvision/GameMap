# 从 AI 姿势图制作精灵图集，排查瓦片接缝

先在一小段瓦片路面上做四帧行走动画。固定角色位置，逐帧切换姿势。接着定格角色，只移动镜头。前一步检查角色有没有跳位，后一步观察背景是否出现随镜头移动的细线。

## 打包前先校准姿势

新建 32 × 48 像素的画布，从左上角向右、向下计数，把角色原点放在 (16, 44)。在辅助图层标出地面、头顶和单肩包等不对称细节的位置。下文的尺寸和时长均为本练习的设计参数。

1. 按游戏里的显示大小画一张参考图。依次生成或绘制左脚着地、双腿交错、右脚着地、双腿交错四个姿势。保持朝向、配色和装备一致。在明暗两种底色上检查轮廓，先补好消失的手、改正换边的背包，再打包。
2. 分开保存生成原图、模型版本、条件图、生成参数和修订后的帧。[Hugging Face 的 Diffusers 文档](https://huggingface.co/docs/diffusers/using-diffusers/reusing_seeds)说明，相同的随机种子也无法保证输出完全一致。重新构建游戏时直接使用已验收的图像。
3. 按共同原点叠放四帧。允许头部随步伐起伏，重点看着地时鞋底的位置。碰撞形状挂在角色控制器上，避免跟着每帧紧贴轮廓的裁剪框变化。

裁掉透明边缘后，用原锚点减去裁剪框左上角坐标。若从 (5, 7) 开始裁剪，新图内的锚点就是 (11, 37)。绘制时用角色位置减去 (11, 37)，得到新图的左上角。紧密排布的图集还要保留导出元数据和播放顺序。[Aseprite 命令行文档](https://aseprite.org/docs/cli/)列出了图集输出、JSON 数据、裁剪和间距参数。

## 在 Godot 4.5 中切分带间隔的图集

把四张**未经裁剪**的图排成两行两列，四周各留两像素，行间和列间也各留两像素。整张图集为 70 × 102 像素。按播放顺序，左上角坐标依次为 (2, 2)、(36, 2)、(2, 52)、(36, 52)。直接四等分会得到 35 × 51 像素的矩形，把间隔也切进来。

没有间隔的规则网格可以用 [Godot 的精灵表编辑器](https://docs.godotengine.org/en/4.5/tutorials/2d/2d_sprite_animation.html)。针对本例的布局，下面的 GDScript 为每帧创建一个 [AtlasTexture](https://docs.godotengine.org/en/4.5/classes/class_atlastexture.html)。前提是导入时保留了纹理原尺寸，打包时也没有旋转单帧。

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

把脚本挂到 [AnimatedSprite2D](https://docs.godotengine.org/en/4.5/classes/class_animatedsprite2d.html) 节点上，在检查器中将图集赋给 `walk_sheet`。把节点移到视口中间，确保整张精灵图都能看见。显示原点标记，逐帧看完一轮。如果边缘冒出相邻姿势的一条像素，先检查切片矩形。

## 让播放速度与移动距离匹配

[Godot 的 SpriteFrames 文档](https://docs.godotengine.org/en/4.5/classes/class_spriteframes.html)说明了相对帧时长、动画帧率与播放倍率的关系。按正常速度播放，四帧合计占六个时长单位，帧率设为每秒 12 帧，一个周期就是 0.5 秒，另一只脚在 0.25 秒时着地。若同一只脚两次着地相距 24 像素，控制器应每秒前进 48 像素，两脚交替着地之间前进 12 像素。

在地面上标出同一只脚连续两次着地的位置。如果角色每周期前进了 30 像素，就要根据这 6 像素的偏差调整播放倍率或步幅。即使平均速度吻合，支撑阶段也可能有足滑。让角色移动，对照固定的地面标记逐帧看脚底。

## 区分瓦片本身的接缝与采样串色

把一块 16 × 16 像素的地砖铺成 3 × 3 方格。**只在图集里**给它放一块品红色的邻接测试图。让镜头分别经过整数和半像素位置，再按发布版的缩放倍率走一遍。

| 观察到的现象 | 下一步检查 |
| --- | --- |
| 原图像素直接拼接就有线 | 修正两侧颜色不匹配或边缘像素透明的问题。用[平铺测试](generative-tools.md)复查水平与垂直两个方向。 |
| 移动时才有品红色毛边 | 核对瓦片区域、外边距和间隔。在同一路径上对比最近邻过滤与线性过滤。 |
| 换成不透明纯色瓦片仍露出背景 | 检查实际绘制间距和镜头变换。换成一整张地面图复测，判断是否与拼接几何有关。 |

[Godot 4.5 的 TileSetAtlasSource](https://docs.godotengine.org/en/4.5/classes/class_tilesetatlassource.html) 可通过 `use_texture_padding` 在内部为每块瓦片额外扩出一像素边缘。原图集里的间隔另算。二维场景可在 [CanvasItem 或项目默认设置](https://docs.godotengine.org/en/4.5/tutorials/assets_pipeline/importing_images.html)中调整过滤方式。修复后要按目标过滤方式和缩放倍率复测。单块瓦片平铺通过后，还需单独检查不同地形之间的过渡。
