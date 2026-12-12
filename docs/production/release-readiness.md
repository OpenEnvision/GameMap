# Release checks for playable builds and evaluation logs

Test the package a player will install. Record each input, visible result and evaluation log entry together. A pickup that appears on screen but never reaches the log blocks an automated evaluation that depends on the count.

The four rounds below check a win, a collision, a timeout and the first pickup after a restart. Use the same sequence to compare a release candidate with the last accepted build.

## Identify the exact build

Use the original [Three.js prototype](../guides/practical-guide.md) with three fuses. Save the [distributed archive](../../website/public/learn/three-room.zip) and its checksum. Extract it to an empty folder and serve the directory containing `index.html` over HTTP. Open it in a fresh browser profile. Check that the Three.js modules load from the extracted files without contacting a CDN. The [Three.js installation guide](https://threejs.org/manual/pages/installation.html) covers local serving.

Record the build ID, source commit, dependency versions, browser, operating system, architecture and whether the 3D view started. For an engine export, include the engine, export template and preset versions. Keep launch instructions and release notes with the artifact, and credentials out of the package and logs.

### Build and verify each target separately

For an engine project, define one export job per target. As an example, start in a Godot 4.5 project directory with matching export templates, a preset named `Windows Desktop` and an empty output directory outside the project. The [Godot command-line reference](https://docs.godotengine.org/en/4.5/tutorials/editor/command_line_tutorial.html) describes headless release exports. Use the editor executable on the build machine.

```sh
godot --headless --export-release "Windows Desktop" ../build/room.exe
```

Check the exit status, list and hash all emitted files, and install that set on the target device. Saving only the executable can omit a separate resource pack. Preserve the preset and export log with the artifact as described in [Godot's export guide](https://docs.godotengine.org/en/4.5/tutorials/export/exporting_projects.html).

| Target | Failure a successful export can miss | Test |
| --- | --- | --- |
| Windows | Resources resolve only on the build machine | Install in a clean account without the project folder and enter the first level |
| Web | A threaded build starts locally but fails on the hosting site | Open the published URL in a clean profile and check isolation and resource loading |
| Android | A resumed game duplicates an input or loses progress after recreation | Background the game after a pickup, return, then separately test process recreation from the saved checkpoint |

For [Godot 4.5 threaded web exports](https://docs.godotengine.org/en/4.5/tutorials/export/exporting_for_web.html), check the secure context and cross-origin isolation required by `SharedArrayBuffer`. Record whether the preset enables threads before diagnosing headers. On Android, use the [activity lifecycle](https://developer.android.com/guide/components/activities/activity-lifecycle) to distinguish resuming the same instance from creating another. Check the expected checkpoint for each route.

## Exercise the player install and update paths

Open the text map so you can compare coordinates with the screen. Tap once per step and keep the tab in front. Complete the following sequence in one session without reloading between rounds. Each restart should restore the player to (0, 4), the patrol to (1, 2), zero moves, all three fuses and a fresh 45-second allowance.

| Run | Input | Expected observation |
| --- | --- | --- |
| Fresh launch | Start, then go up four, right six and down four within 45 seconds. | Win on move 14 with 3/3 fuses. |
| First restart | Go up two and right four. | On move six the patrol and player swap squares. The round ends in contact with 0/3 fuses. |
| Second restart | Go up four, pause for five seconds, resume and wait. | The counter shows 1/3. The displayed time holds while paused and the round ends when active time runs out. |
| Third restart | Go up four, down one and up one. | The first fuse counts again on move four. Revisiting it on move six leaves the count at 1/3. |
| Reload the same address | Check the screen before pressing Start. | The room is ready with 0/3 fuses, zero moves and 45 seconds. |

**If the third restart fails**, record the first differing move. Fewer than four moves suggests checking focus and repeating with the on-screen buttons. Check the count at (0, 0), then move one tile down so the player symbol no longer covers the pickup square. Look for a remaining fuse there on the map. If the counter shows 1/3 and the harness reports zero, inspect when it reads the counter. If only the text map is available, record the rule result separately and leave the 3D check untested.

For a larger game, extend this route to the features you ship. Mark a check inapplicable only when the feature is absent. Use the [Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines) to plan input, caption and visual cue checks.

| Check | Test on the candidate | Retain |
| --- | --- | --- |
| Installation | Have someone else install through the distribution channel, play, return to the menu, relaunch and uninstall. | Device, package hash, instructions and launch log |
| Updates and saves | Migrate a copy of a supported old save. Test recovery with a separate copy. | Original save, format versions, progress before and after, recovery steps |
| Input and presentation | Check menu focus, supported remapping, text sizes, captions and cues that rely on colour or sound alone. | Device, input, language, viewport and first blocked action |
| Performance | Replay the same demanding scene on target hardware against limits set before capture. | Settings, warm-up, sample count, capture interval, frame time distribution and peak memory |
| Recovery | Interrupt a supported service or suspend and resume. For offline play, repeat the core loop without a connection. | Error, recovery action, lost or duplicated effects and state after reopening |
| Packaging | Compare the installed features, platform support and credits with the store listing. | File list, source records and captures from this candidate |

## Close source and distribution gaps

For each shipped dependency, model, texture, font, voice, music track and runtime service, record its owner, source, version or generation record, permitted uses and notices. Review unresolved items against the [asset API terms](../assets/api-terms.md) and [asset validation](../assets/validation.md) guides.

For a Steam submission, check the current [build and store review](https://partner.steamgames.com/doc/store/review_process) and [Content Survey](https://partner.steamgames.com/doc/gettingstarted/contentsurvey). Identify player-facing AI content created during development and content generated at runtime. Record the controls for live generation where applicable.

Give reviewers a short route to each advertised feature. Steam's [review guidance](https://partner.steamgames.com/doc/store/review_process) calls for a fresh install through Steam and distinguishes captions for non-verbal audio from dialogue subtitles. Check both in a scene where the relevant sounds occur.

## Make the release decision explicit

Record an owner, evidence and a result for each check. A failed clean launch, unrecoverable save, blocked required input or unresolved asset permission can stop a release. If a policy needs the fuse count and the harness cannot read it, hold the evaluation even when a player can finish the room.

A late fix creates a new candidate. Retest the affected route and link the original failure. A font change calls for another pass through the affected languages and menus. A collision change calls for the contact and restart runs. A save change calls for migration and recovery. A packaging change calls for another clean install. Keep earlier results under their original build IDs and explain any reuse. Widen the checks if the impact is unclear.

Attach the decision, blockers, submission checklist and recovery steps to the build record. For updates, verify the last known good build against the intended save and server versions before rollout. The [production work orders](work-orders.md) cover packaging, deployment and patching in more detail.

## Monitor a staged rollout and rehearse recovery

Where the distribution channel permits, give a small group the candidate and retain a concurrent group on the previous version. Follow the comparison approach in [Google's SRE Workbook on canary releases](https://sre.google/workbook/canarying-releases/). Compare the same device tier, region and observation window. A shared server outage can affect both groups. Track overall service health alongside the difference between versions.

Define a startup attempt at the launcher and a success event when the first scene accepts input. Set the deadline before rollout. Give each attempt one ID, count repeated callbacks once and distinguish confirmed failures from missing telemetry.

For example, suppose 12 of 400 attempts fail on the candidate and 8 of 400 fail on the previous version, with all outcomes known. The observed increase is one percentage point. Four additional failures warrant investigating the affected devices. This example alone cannot establish a regression. For Android, inspect [Android vitals](https://developer.android.com/topic/performance/vitals) separately for user-perceived crashes and unresponsive applications. Those metrics use their own populations.

Before expanding distribution, assign an owner to pause rollout if a predefined limit is crossed. For a confirmed save corruption, stop expansion immediately and preserve a failing copy. Test the previous client against the updated save and current server in isolation. If it cannot read the new format, keep the affected save intact and validate a forward repair before asking players to switch versions.
