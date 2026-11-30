# Publishing research that uses generated assets

A playable build, a supplementary video and a downloadable corpus expose different material to the reader. Decide which of them the study will release before collecting inputs. The credits for Long Wind, for example, give separate provenance for code, scenery, characters and animation. The author asks readers to keep certain character and animation files within the project. [Creator's credits](https://github.com/jbang2004/long-wind/blob/main/CREDITS.md)

For each file that will leave the lab, record its origin, the product or checkpoint used, the account or license relevant to that run, the proposed form of distribution, and the exact clause or permission the decision relies on. A manifest that says only “AI-generated” leaves the next researcher unable to reconstruct any of those decisions.

## Hosted services

Start with the agreement for the channel used during collection. Web, API and enterprise access can have different terms. Review the proposed activities separately: uploading third-party inputs, running an internal comparison, publishing measurements, redistributing outputs and using outputs in training or evaluation data. Record the effective date and keep a copy of the applicable text.

The distinction matters for Luma. Its API terms address benchmark publication and the use of service outputs in datasets in separate clauses. Permission for an internal integration test would not by itself resolve whether a lab may release the resulting dataset. For other services consult the terms for the product used in the experiment. [Luma API terms](https://lumalabs.ai/legal/api-terms-of-use), [Meshy terms](https://www.meshy.ai/terms-of-use), [Runway standard terms](https://runway.com/terms-of-use), [Runway enterprise terms](https://runway.com/enterprise-terms)

If the study includes synthetic speech, identify the speaker or voice model, the source performance and the proposed listener-facing use. Music supplied by the same provider can fall under a separate agreement. Document the permission for each before adding that material to public supplementary files. [ElevenLabs use policy](https://elevenlabs.io/use-policy), [music terms](https://elevenlabs.io/music-terms)

Research availability has an operational component too. For example, Replicate documents different retention behavior for API and web predictions. Save authorized outputs and their hashes while they are available. A hash permits later comparison with an existing copy. Readers cannot reconstruct a missing asset from it. [Replicate retention documentation](https://replicate.com/docs/topics/predictions/data-retention)

## Local code, checkpoints and data

The versioned MusicGen-small card identifies separate licenses for the source code and the released weights. Cite the revision of the card and record the weight revision actually loaded. When other components enter the experiment, such as a motion dataset, voice or reference texture, record their provenance separately. [MusicGen-small model card](https://huggingface.co/facebook/musicgen-small/blob/4c8334b02c6ec4e8664a91979669a501ec497792/README.md)

Try the following audit on one scene. List every file a colleague would receive by downloading the project. Identify which can be redistributed for that use. For a file whose status remains unresolved, provide a permitted substitute or an acquisition procedure where available. Reopen the scene using only the materials a colleague can actually obtain. Record what the substitution changed and which reported results depend on the original asset.

For model-specific review, start with the release used by the study. The following sources illustrate how a model card, license file and engine repository describe different artifacts. [TripoSR model card](https://huggingface.co/stabilityai/TripoSR/blob/5b521936b01fbe1890f6f9baed0254ab6351c04a/README.md), [Stable Audio Open license](https://huggingface.co/stabilityai/stable-audio-open-1.0/blob/main/LICENSE.md), [HY-Motion license](https://github.com/Tencent-Hunyuan/HY-Motion-1.0/blob/master/License.txt), [Roblox Cube license](https://github.com/Roblox/cube/blob/main/LICENSE), [Piper source](https://github.com/OHF-Voice/piper1-gpl)
