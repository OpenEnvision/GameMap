# Review generated assets before publication

Prepare a separate file list for each release. A playable build, a video and a dataset can expose different parts of the same project. In [Long Wind’s credits](https://github.com/jbang2004/long-wind/blob/main/CREDITS.md), the author lists code, scenery, characters and animation separately and asks that some character and animation files stay in the project.

| Record for each file | What to include |
| --- | --- |
| Origin | Source file, creator, product or model checkpoint, and account used for the run |
| Intended use | Input to a service, internal test, published measurement, bundled game file or dataset item |
| Basis for release | Applicable agreement or permission, effective date, exact clause and a saved copy |
| Unresolved use | File to withhold, permitted substitute or instructions for obtaining the original |

## Trace one music cue through the release

Suppose a game uses a generated eight-second victory cue. The team also plans to publish a trailer and a reproducible demo. The [MusicGen-small model card at this revision](https://huggingface.co/facebook/musicgen-small/blob/4c8334b02c6ec4e8664a91979669a501ec497792/README.md) identifies MIT for code and CC-BY-NC 4.0 for model weights. That statement alone does not settle how the finished recording may be used. Give each artifact its own review entry.

| Deliverable | Inspect in the exported package | If the intended use is unresolved |
| --- | --- | --- |
| Playable game | The bank containing the cue, the mix source and any reference audio used to make it | Replace the cue with a cleared recording, rebuild the bank and trigger a victory. |
| Trailer | The final audio track, including music already present in gameplay footage | Mute or replace every affected segment, then listen through the final render. |
| Reproduction demo | The script, downloaded weights, caches and any bundled example inputs | Remove unreviewed files from the package. Document what is needed for a local run and which results cannot be reproduced from the package alone. |

Check the replacement on a clean install. For this example, trigger two victories and one defeat. The replacement should play once per victory and stay silent on defeat. Listen to the trailer separately. Successful playback verifies the edit. Keep the evidence for permission with each release decision.

## Hosted services

Check the agreement for the access channel used during collection. For example, [Luma’s API terms](https://lumalabs.ai/legal/api-terms-of-use) address publishing benchmark results and including outputs in datasets separately. Review each planned use, including third-party uploads and training, against the relevant product terms. See [Meshy](https://www.meshy.ai/terms-of-use), [Runway standard](https://runway.com/terms-of-use) and [Runway enterprise](https://runway.com/enterprise-terms).

For synthetic speech, document the source performance, speaker or voice model and intended audience. Verify music separately, even when one service supplies both. See the [ElevenLabs use policy](https://elevenlabs.io/use-policy) and [music terms](https://elevenlabs.io/music-terms).

Archive authorized outputs with their hashes before access expires. A hash lets a colleague verify a copy only if the file is still available. [Replicate’s retention guide](https://replicate.com/docs/topics/predictions/data-retention) distinguishes API and web predictions.

## Local code, checkpoints and data

Check the source code and the weights loaded by the project independently. The [MusicGen-small model card](https://huggingface.co/facebook/musicgen-small/blob/4c8334b02c6ec4e8664a91979669a501ec497792/README.md) lists separate licenses. Record the exact revision of each component, including motion data, voices and reference textures.

Use the release that matches the experiment. Examples include the [TripoSR model card](https://huggingface.co/stabilityai/TripoSR/blob/5b521936b01fbe1890f6f9baed0254ab6351c04a/README.md), [Stable Audio Open license](https://huggingface.co/stabilityai/stable-audio-open-1.0/blob/main/LICENSE.md), [HY-Motion license](https://github.com/Tencent-Hunyuan/HY-Motion-1.0/blob/master/License.txt), [Roblox Cube license](https://github.com/Roblox/cube/blob/main/LICENSE) and [Piper source](https://github.com/OHF-Voice/piper1-gpl).

**Verify the release package.** Reopen one scene using only files a recipient can obtain. Record missing dependencies, every substitution and any reported result that depends on the original asset. Resolve outstanding permissions before including the affected files.
