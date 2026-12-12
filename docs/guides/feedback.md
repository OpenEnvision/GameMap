# UI, sound and accessible game feedback

A player hits the station switch, hears a chime and sees no change. Did the input register? Was a battery missing? Did the door open behind the camera? Design a distinct response for each outcome and verify it with sound muted, with the door off screen and with alternative controls.

## Bind cues to the same event

The simulation commits a result and issues an event ID. The HUD, audio mixer, controller and dialogue system consume that result. A generated narrator may describe it later. Critical feedback must remain available while narration is pending. [Xbox Accessibility Guideline 103](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/103) describes additional channels for visual and audio cues.

| Event | Screen and text | Sound and other feedback |
| --- | --- | --- |
| Switch lacks power | Empty battery outline and “Insert a battery” | Short descending cue and optional speech |
| Gate opens | Moving latch and a caption with the gate direction | Spatial latch sound and optional pulse |
| Gate already open | Persistent open state and destination name | Repeat destination on request |

Use the same event ID to suppress duplicate one-shot sounds after reconnecting. Reconstruct persistent UI from current state on load. An old “gate opened” event played after the player has closed the gate gives the wrong instruction.

## Compare 2D and 3D delivery

In a side view, keep the caption clear of the landing platform at the largest text setting and at narrow aspect ratios. When the player remaps the interact action, update both the tutorial and the in-world prompt. [Godot’s input action system](https://docs.godotengine.org/en/4.4/tutorials/inputs/controllers_gamepads_joysticks.html) allows different physical inputs to serve the same action.

In 3D, turn the character away from the gate, move the listener and repeat with mono output. [Godot AudioStreamPlayer3D](https://docs.godotengine.org/en/4.4/classes/class_audiostreamplayer3d.html) supports positional effects including distance attenuation. Keep essential speech intelligible at the interaction limit. Define whether directions are camera-relative or character-relative and recalculate them after a cut.

## Trace delays and test comprehension

Suppose the input arrives at 0 ms, the switch commits at 16 ms, the first visible cue appears at 50 ms and the first audible cue at 82 ms. Visual latency from input is 50 ms. The audio follows the visual by 32 ms. A mixer enqueue timestamp cannot establish when sound reached the listener. Use a common capture clock for these measurements and label internal timestamps separately.

Run the tutorial once with the cue and then present a second switch without the tutorial overlay. Record whether players can identify the missing item, choose the next action and recover after an error. Include people who rely on the alternative channels in the [player study](../evaluation/player-experience.md). A muted developer test can reveal a missing caption but cannot validate comprehension for an entire audience.
