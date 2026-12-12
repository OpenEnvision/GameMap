# Measure frame selection and visual diagnosis

A character above the floor could be jumping or stuck in midair. In the [GothicVania development notes](https://github.com/acatovic/gothicvania-codex-demo#implement---evaluate-cycle-is-the-key), the creator traced a floating enemy to gravity settings. Use the expected landing to test whether a reviewer saw enough of the motion to diagnose the fault.

1. Record ordinary jumps and faulty motion. Mark the expected landing interval on each complete recording before selecting frames.
2. Compare uniform sampling and the candidate policy on identical clips. Count every inspected frame and crop against the same budget.
3. Hide the method names. Ask reviewers to classify each event as a normal jump, a fault or insufficient evidence. Reserve separate clips for final evaluation.

## Choose the intervention before choosing the score

| Measure | Numerator | Denominator |
| --- | --- | --- |
| Event coverage | Faulty clips with selected frames in the annotated interval | All faulty clips |
| Diagnosis given coverage | Covered faults correctly identified | All covered faults |
| False alarms | Normal jumps classified as faults | All normal jumps |

Report inconclusive cases separately. If no faulty clip was covered, diagnosis given coverage is undefined. Inspect missed events before adjusting the reviewer. A frame at landing time may still omit the approach needed to interpret it.

For a crop experiment, retain original image coordinates. For context compression, log the omitted frames. For asset selection, keep the candidate count fixed so that a larger pool cannot explain an improvement.

## Audit a four-frame review

Use five 60-frame clips numbered from 0 to 59, with one landing event per clip. Give the reviewer frames 0, 20, 40 and 59 at the same resolution. Keep the reference labels and landing intervals hidden. The following invented decisions illustrate how to score a run. The intervals include both endpoints.

| Clip | Reference | Landing interval | Frame inside interval | Review |
| --- | --- | --- | --- | --- |
| A | Floating | 19–22 | 20 | Fault |
| B | Floating | 31–34 | None | Normal |
| C | Floating | 40–42 | 40 | Insufficient evidence |
| D | Normal | 18–21 | 20 | Fault |
| E | Normal | 43–46 | None | Normal |

Coverage is 2/3, diagnosis given coverage is 1/2 and the false alarm rate is 1/2. There is one inconclusive decision in five clips. Keep C in the denominator for diagnosis. Dropping it would make a single correct decision look like perfect performance. Only one of the three faults was found overall.

For B, first verify that the [recorded frames have the expected timing](visual-evidence.md). For C and D, check whether the reviewer could see the approach, the floor and the moment after landing. A single image can show a gap under the feet without revealing its duration.

Try a second four-frame policy that uses a recorded jump input and the design's expected flight time to predict landing. Take one frame near takeoff and three around the predicted landing. Keep the annotated intervals private and count duplicate requests against the budget. The [A2Z GameSpec-Bench authors](https://arxiv.org/html/2609.39564v1) describe using input traces to retrieve frames. The five-clip worksheet tests the scoring logic only. Compare the two policies on fresh clips with different jump heights and terrain.

## 1. A2Z GameSpec-Bench: trace-guided frame retrieval

The selector receives scoring criteria, input events with rendering timestamps and a frame budget. A request returns the first recorded frame at or after the requested time. Each inspected frame consumes part of the budget. The reviewer scores each criterion and cites the frames supporting the decision.

The [paper, sections D.2 and G.3](https://arxiv.org/html/2609.39564v1) reports 244 replays from 50 games in the Small category. The percentages depend on which comparisons enter the denominator.

| Comparisons | Reported preference |
| --- | --- |
| 1,159 with a preferred method | Adaptive selection won 60.5%. |
| All 4,102 comparisons | Adaptive 17.1%, uniform 11.2%, equivalent 69.4%, insufficient evidence 2.3%. |

These results measure how well the selected frames supported the explanations in a model review. They do not measure accuracy against reference labels. The review masked method names but retained source directory names in file paths.

The [repository](https://github.com/krafton-ai/a2z-gamespec-bench) contained documentation and assets at review time, with evaluator code listed as forthcoming. The repository’s original code, design documents and contracts use MIT. Third-party materials have separate terms. The [dataset card](https://huggingface.co/datasets/KRAFTON/A2Z-GameSpec-Bench) lists 100 tasks using Phaser 4.1, TypeScript and Vite. All belong to the `test` split. Small and Big describe game size.

**Suggested comparison, not yet implemented.** Mark a brief UI transition in a full recording. Compare uniform sampling and trace-guided retrieval at the same frame and pixel budgets, including exploratory requests. Count missed transitions and unsupported decisions. Withhold review criteria from the acting agent.

## 2. V* / SEAL: guided crops plus visual working memory

**Mechanism.** The VQA model names missing target objects, searches, and reasons over the question, global image, crops and locations. Working memory is per-question context. On 191 V*Bench examples, the [v2 paper, Table 2 and §5.2](https://arxiv.org/html/2312.14135v2) reports 75.39% for SEAL versus 45.02% for a no-memory/search LLaVA-style model trained on the same data. This is not merely switching search off in a frozen checkpoint. Keeping working memory but substituting GroundingDINO or OWL-ViT gives 62.30% or 62.82%, a closer comparison of search against direct detection. These are specialized high-resolution image-QA results, not game-editor or repair gains.

**Source-inspected interface.** [`visual_search.py`](https://github.com/penghao-wu/vstar/blob/4ede6647959cfb59eeabd09286adf6a5f9478da0/visual_search.py) accepts a PIL image, target-object text, search model, minimum patch size, confidence thresholds and optional visualization target box. It returns `(final_step, path_length, search_successful, all_valid_boxes)`. The search recursively divides patches, prioritizes target/context heatmaps, and can fall back to a lower-confidence candidate. A final-step detection is crop-local pixel `(x,y,w,h)`; the enclosing patch has its own original-image offset. The success flag is therefore mandatory evidence, not redundant metadata. In the no-candidate path, `final_step` can remain `None` before being dereferenced: this is a source-visible edge case, not a reproduced crash.

[`app.py`](https://github.com/penghao-wu/vstar/blob/4ede6647959cfb59eeabd09286adf6a5f9478da0/app.py) adds crop offsets, extracts slightly expanded object crops (`patch_scale=1.2`), then maps boxes through square-image padding and normalization before the final VQA call. The demo warns that its search focuses on common objects and single-instance cases.

**Availability and terms.** Public code, benchmark and checkpoint links appear in the [README](https://github.com/penghao-wu/vstar). Repository [LICENSE](https://github.com/penghao-wu/vstar/blob/main/LICENSE) is MIT. The linked [VQA](https://huggingface.co/craigwu/seal_vqa_7b) and [search-model](https://huggingface.co/craigwu/seal_vsm_7b) pages had no substantive model card or license declaration in the inspected page; code MIT is not a clearance for weights, base model or images.

**Proposed GameMap adaptation, unimplemented.** Compare global screenshot only, fixed grid crops, and query-directed crops at matched image/token budgets. Keep the global screenshot so local crops do not erase spatial context. Each crop needs source frame hash, pixel box, transform and explicit search-success status. Add absent-target and repeated-instance cases; do not translate failed search into proof an object is absent.

## 3. VideoTree: relevance-dependent breadth and depth

**Source-inspected interface.** [`adaptive_breath_expansion.py`](https://github.com/Ziyang412/VideoTree/blob/605ec8e917f9a0f95d37a73a0b50bf0e8cfe076e/adaptive_breath_expansion.py) consumes per-video `.pt` frame features and question/caption records. It clusters feature vectors, chooses representative frame offsets, obtains relevance scores, and writes per-video predictions plus `width_res.json` containing `name`, `tree_node`, and `cluster_ids_x`. It doubles breadth until enough scores equal 3 or the maximum is reached; [`defaults`](https://github.com/Ziyang412/VideoTree/blob/main/util.py) are breadth 8→32 and four highly relevant frames.

[`depth_expansion.py`](https://github.com/Ziyang412/VideoTree/blob/605ec8e917f9a0f95d37a73a0b50bf0e8cfe076e/depth_expansion.py) consumes those cluster assignments, features and relevance scores. Score 1 retains a representative; score 2 expands one level; score 3 expands two. It exports `name`, time-sorted `sorted_values` and `relevance`. Paths are hard-coded placeholders.

**Important representation boundary.** [`prompts.py`](https://github.com/Ziyang412/VideoTree/blob/605ec8e917f9a0f95d37a73a0b50bf0e8cfe076e/prompts.py) selects captions for the final prompt, not original frame pixels. Audit index conventions before reuse: representative tensor offsets are zero-based, while the caption-selection code keeps positive offsets and uses `captions[i-1]`. This source-level mapping concern requires a fixture, not a runtime-defect claim.

**Reported finding.** The [paper v2, Table 5(b)](https://arxiv.org/html/2405.19209v2) reports EgoSchema-subset accuracy of 66.2, 64.4 and 61.2 for the full method, removal of depth expansion, and the further removal of adaptive breadth. This is video QA, dependent on caption fidelity, not game debugging.

**Availability and terms.** [Public repository](https://github.com/Ziyang412/VideoTree), MIT [license](https://github.com/Ziyang412/VideoTree/blob/main/LICENSE); Python 3.8+, GPU-oriented clustering/features and an LLM are documented. Dataset/model/provider terms remain separate. Training-free still uses pretrained models.

**Proposed GameMap adaptation, unimplemented.** Treat the output as an index over retained raw evidence. Compare uniform sampling, fixed-width clustering, adaptive breadth only and breadth-plus-depth at equal total caption/model budgets. Include repeated states and brief transitions. Replacing final captions with pixels creates a new adapter.

## 4. LongVU: temporal filtering and selective spatial-token retention

**Mechanism and reported result.** LongVU fuses DINOv2/SigLIP features, removes temporally redundant frames, gives query-relevant frames greater spatial-token resolution, then drops spatial tokens redundant across neighboring frames. In the [ICML 2025 paper, Table 3](https://proceedings.mlr.press/v267/shen25j.html), the 8K-context VideoMME scores progress from 57.56 for uniform 64-token frames to 59.90 with DINO temporal reduction, 60.08 with query selection and 60.56 with spatial compression. Temporal reduction alone slightly lowers EgoSchema versus the 64-token uniform baseline, so the components are not universally beneficial.

**Source-inspected contract.** [`longvu/cambrian_arch.py`](https://github.com/Vision-CAIR/LongVU/blob/1b0be5cc28614b03a423bbaf129ae364750b5012/longvu/cambrian_arch.py) exposes `select_frame(feature_list, split_sizes, input_ids, new_image_aux_list, image_sizes, window_size=16, threshold=0.83)`. It returns selected features, updated frame counts, two selected image tensors and original selection indices. Its long-video branch retains window-center anchors and caps selected frames at 400. Query-ranked resolution allocation and spatial-token dropping occur inside multimodal-input preparation, with additional truncation under pressure. These internal embeddings cannot shorten an unrelated hosted model’s visual context.

The [README inference path](https://github.com/Vision-CAIR/LongVU/blob/main/README.md) decodes roughly one frame per second, preprocesses them, and calls `model.generate(input_ids, images=video, image_sizes=...)`. It emits answer text, not an evidence manifest; the documented local demo asks for a 40G GPU.

**Availability and terms.** Public code with Apache-2.0 [LICENSE](https://github.com/Vision-CAIR/LongVU/blob/main/LICENSE), Qwen2-7B and Llama3.2-3B checkpoints linked. Both inspected upstream checkpoint pages display Apache-2.0 metadata ([Qwen2](https://huggingface.co/Vision-CAIR/LongVU_Qwen2_7B), [Llama3.2](https://huggingface.co/Vision-CAIR/LongVU_Llama3_2_3B)); this does not replace review of the base-model and training-data terms.

**Proposed GameMap adaptation, unimplemented.** Keep this as a model-internal research track, separate from pi harness-only optimization. Hold backbone/weights/evaluator fixed and ablate temporal reduction, resolution allocation and spatial dropping. Export provenance; measure rare-event recall, text loss and temporal-order errors. One FPS decoding cannot recover an event it never sampled.

## 5. Automated Bug Frame Retrieval: useful retrieval pipeline, unsafe headline metric

**Paper-described interface.** Re-encode gameplay video to H.264 medium, extract encoding keyframes, summarize the bug report with a visual/nonvisual flag, and ask GPT-4o for JSON `Explanation` and `Ranking` (frame filenames), or no result. Consecutive batches are re-ranked in a second pass. Candidate coverage and final retrieval success must remain distinct.

**Metric caution.** `Accuracy@N=TP@N/(TP@N+FN)` excludes false positives, so 0.89 is not whole-video accuracy. The reported pass@3≈0.98 also fails its own arithmetic: `1-(1-.68)^3≈.967`, and independent identical trials are not established. The 94 never-correct videos would imply `256/350≈73.1%` with any correct outcome, including correct abstentions, but the repeat-run tallies are inconsistent: the 183/48/25 videos correct in 3/2/1 runs imply 670 correct outcomes, whereas Table 3 reports `528 TP@1+184 TN=712`. Treat 73.1% as an implication of one reported tally, not a verified empirical pass@3; do not cite 98% as a measured result. Industrial data came from one first-person-shooter game; no public executable/data release was identified in the paper. [Paper v1, Table 3 and §5.3](https://arxiv.org/html/2508.04895v1)

**Proposed GameMap adaptation, unimplemented.** Keep separate denominators for candidate-frame coverage, correct retrieval among all bug-bearing videos, false-positive retrieval on clean videos, and correct abstention. Compare encoding keyframes, uniform and event-aware sampling on owned fixtures. Preserve original timestamp mappings. Return temporal neighborhoods for animation/stutter faults; single stills cannot establish them.

## 6. OmniParser: frame-scoped GUI regions and coordinate contracts

Checked 2026-10-19. A released screenshot-to-region interface for editor UI and game HUD observation, with concrete label/coordinate hazards. It complements query-directed V*/SEAL search and temporal trackers; it does not establish game-creation, repair or gameplay gains. No model, engine, installation, weight download, API inference or fixture execution.

### Source boundary

Microsoft OmniParser source inspected at **354021201345a96178360b28733573e27269f2de**, the default-branch commit returned on the check date. This July 2026 revision changes the default detector to YOLOv9-E, so old YOLOv8-only descriptions do not describe this interface. The model repository's observed head was **f55d0750e5b94db2125ef0b45b0fa4a85ddc59b4**; its [merge diff](https://huggingface.co/microsoft/OmniParser-v2.0/commit/f55d0750e5b94db2125ef0b45b0fa4a85ddc59b4) establishes that the new weight and MIT license were released. No weight bytes were downloaded or independently hashed. Direct pinned model-file pages failed to load; folder-license observations below use separately scoped rolling pages.

### Released input/output surface

The local [FastAPI server](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/omnitool/omniparserserver/omniparserserver.py#L16-L48) exposes POST `/parse/` with `base64_image: str`; it returns `som_image_base64`, `parsed_content_list` and `latency`. GET `/probe/` is a readiness response. This is published self-hostable server source, not evidence of a maintained public inference endpoint or successful local execution. The [model page](https://huggingface.co/microsoft/OmniParser-v2.0) reported no Inference Provider deployment when checked.

The [parser wrapper](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/util/omniparser.py#L16-L32) decodes the image, runs EasyOCR and icon detection/captioning, and returns a numbered overlay plus element records. Records contain `type` (`text`/`icon`), normalized `bbox: [x1,y1,x2,y2]`, `interactivity`, `content`, and `source`. The client later adds `idx`. OCR, detector and caption outputs are fused; those records are not DOM/accessibility elements, engine object IDs, or validated action targets.

**Two incompatible box shapes coexist.** [The helper](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/util/utils.py#L349-L372) additionally returns `label_coordinates` as a string-ID dictionary of `(x,y,width,height)`, pixels by default and ratios when requested. In contrast, `parsed_content_list[].bbox` remains normalized corner coordinates. The public parser wrapper discards the helper's coordinate dictionary. A consumer must name both coordinate space and box format; `output_coord_in_ratio` is not a general switch for every returned structure. [Conversion and return path](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/util/utils.py#L416-L496)

### Resize, crop and original-image mapping

The current [YOLOv9 adapter](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/util/yolov9.py#L52-L87) rounds requested canvas dimensions up to multiples of 32, aspect-fits the screenshot, truncates resized dimensions to integers, and centers it on a `(114,114,114)` canvas. It restores detector boxes by subtracting left/top padding, dividing by the nominal scale and clamping to original image dimensions before returning pixel `xyxy`. [Inverse mapping](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/util/yolov9.py#L115-L136)

The server wrapper sets `scale_img=False`; consequently `predict_yolo` does not forward `imgsz`, and this adapter uses its default 640 canvas. The model card's separate example uses 1280, top-left padding, different resizing and suppression settings. Those are distinct configurations, not interchangeable recipes; neither establishes accuracy for tiny editor controls. [Caller and detector dispatch](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/util/utils.py#L390-L445)

The default Florence/non-Phi caption path crops selected icon regions from the original screenshot using integer pixel boundaries, then stretches them to 64×64 before processing. OCR-only regions are not all captioned, and the separate Phi path does not use this resize. This can remove surrounding UI context and alter aspect ratio. [Caption crop path](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/util/utils.py#L88-L131)

Any caller-supplied viewport crop or resize is outside those inverse transforms. Proposed GameMap mapping: normalized box → input screenshot pixels → inverse caller resize/padding → source-frame crop offset → desktop/window coordinates only if actions need them. Record original/crop dimensions, offsets, rounding, display scale and window position; a ratio does not encode these transforms. Keep image and action coordinate spaces separate.

### IDs, interpretation and failure boundaries

- The [client](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/omnitool/gradio/agent/llm_utils/omniparserclient.py#L14-L44) enumerates records afresh, attaches screenshot width/height, original screenshot bytes and a filename UUID. There is no temporal matching in this path. IDs are valid for this parse/overlay only; sorting and overlap filtering can renumber them on a later frame. The server alone supplies neither frame ID nor image hash. [Screenshot UUID creation](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/omnitool/gradio/tools/screen_capture.py#L10-L27)
- The [action consumer](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/omnitool/gradio/agent/vlm_agent.py#L149-L168) indexes the current record list by predicted Box ID and takes the normalized-box midpoint times screenshot dimensions. That is a coordinate proposal, not proof the target is enabled, unobscured or still present when clicked. A screenshot UUID is useful association metadata but does not establish freshness or pixel identity.
- `interactivity` is assigned false to OCR text and true to detector icons in the [fusion path](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/util/utils.py#L251-L328), not checked against application state. Overlapping OCR may become icon content; an icon inside OCR may be removed. Its overlap criterion includes intersection/individual-area ratios as well as IoU. Returned source labels distinguish OCR/fused/caption paths, but detector confidence is not preserved in these element records. Icon descriptions are generated interpretations, not verified semantics.
- **Source-visible edge case, unexecuted:** when no OCR boxes are found, `get_som_labeled_img` sets `ocr_bbox=None` then immediately evaluates `zip(ocr_bbox, ocr_text)`. This is an unguarded failure path in the inspected code, especially relevant to text-free viewports; do not report it as a reproduced crash or convert a parser failure into “no objects.” [Exact branch](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/util/utils.py#L437-L446)

### Code/model license and availability split

The pinned repository's [LICENSE](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/LICENSE) is **CC-BY-4.0**, despite the [README](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/README.md) MIT badge. Preserve that discrepancy. The model folders separately declare [YOLOv9-E `icon_detect_v3`: MIT](https://huggingface.co/microsoft/OmniParser-v2.0/blob/main/icon_detect_v3/LICENSE), [Florence `icon_caption`: MIT](https://huggingface.co/microsoft/OmniParser-v2.0/blob/main/icon_caption/LICENSE), and [legacy `icon_detect`: AGPL-3.0](https://huggingface.co/microsoft/OmniParser-v2.0/blob/main/icon_detect/LICENSE). The model card's permissive-pipeline language does not resolve the repository license mismatch or dependency terms. The source [requirements](https://github.com/microsoft/OmniParser/blob/354021201345a96178360b28733573e27269f2de/requirements.txt) still include Ultralytics. The detector loader can fetch rolling `main`; pin source, actual weight/config and OCR/caption dependencies independently before any future use.

### Proposed bounded GameMap comparison, not implemented

Compare global screenshot; screenshot plus OCR regions; screenshot plus full OmniParser records/overlay. Hold screenshots, model, task set, permissions and total observation budget fixed; include preprocessing/caption latency and failures. Use owned editor/HUD fixtures with repeated icons, tiny controls, nested text/buttons, disabled controls, a viewport crop and a moved window; include blank/text-free inputs and a stale parse after a layout change.

Score region recall, text/semantic correctness, coordinate round-trip error and target selection separately; then measure an authorized action's actual result if needed. Reject stale `(frame hash, parse ID, region index)` references, retain original evidence and authoritative UI/engine assertions, and treat missing/failed parses as explicit outcomes. This tests a GUI observation adapter, not general game understanding or engine-state truth.


## 7. FiftyOne: persistent retrieval over capture evidence

Checked **2026-10-19**. This fills a distinct gap beside V*/SEAL, VideoTree, LongVU, VideoAgent and OmniParser: a released dataset/view/index interface for revisiting stored frames and failed regions across edit iterations. It is not a visual reasoning model or evidence of improved game creation. Source inspection only; no installation, server, model, embedding, media download or execution.

**Source boundary.** FiftyOne inspected at `aacfc8182fc5353296b5edd7475e63335fedb5cb`; its separate Brain repository at `ba978a12293fda9953b478f601ac8950d2a35aa4`. These independently resolved revisions identify the inspected contracts, not a tested compatible installation.

### Identity, coordinates and mutation boundaries

- **Persistence is not an artifact snapshot.** Datasets are non-persistent by default; `persistent=True` retains database records, while raw media remains in external files. Saved views retain selection rules and can change when the underlying records change. Keep original files/hashes and a materialized result manifest separately from a named view. [Dataset persistence](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/docs/source/user_guide/using_datasets.rst#L139-L157), [saved-view semantics](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/docs/source/user_guide/using_views.rst#L187-L196)
- **Video → frame.** `to_frames()` retains parent-video `sample_id` and **1-based** `frame_number`; the implementation reuses source frame IDs. Without sampling, frames lacking `filepath` are omitted. `sample_frames=True` writes images and source frame paths, and normally reuses existing sampled images unless `force_sample=True`. FPS selection operates on frame numbers; these inspected interfaces do not establish original presentation timestamps or engine ticks. Preserve the recording hash, explicit frame-to-PTS/tick mapping, sampling/resize parameters and derivative hash; a reused path is not proof of fresh pixels. [Frame construction and sampling](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/fiftyone/core/video.py#L528-L648), [source frame identity](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/fiftyone/core/video.py#L944-L978), [1-based convention](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/docs/source/user_guide/using_datasets.rst#L5139-L5147)
- **Frame → patch.** Chaining `to_frames().to_patches(field)` yields parent-video `sample_id`, `frame_id` and `frame_number`. The patch ID is the source **label ID**, while `filepath` remains the full-frame path: this view does not itself establish a separately saved crop. `Detection.bounding_box` is normalized `[x,y,width,height]`, unlike OmniParser's normalized corner coordinates. Actual crop extraction can expand/square boxes; preserve those parameters and the crop-to-original transform. IDs identify records, not immutable pixel content; retain additional provenance via `other_fields` or explicit parent joins. [Patch projection/IDs](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/fiftyone/core/patches.py#L936-L988), [box contract](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/fiftyone/core/labels.py#L450-L459), [crop operations](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/fiftyone/utils/patches.py#L160-L189)
- **Views can write back.** Editing patch labels and certain frame fields, or calling view `save`/`keep`/`keep_fields`, can modify/delete underlying annotations. Patch sample tags and unrelated sample fields have different propagation rules; frame tags/metadata do not propagate. Treat evidence browsing and annotation edits as different operations. [Patch propagation](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/docs/source/user_guide/using_views.rst#L1162-L1197), [frame propagation](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/docs/source/user_guide/using_views.rst#L1888-L1919)

### Similarity freshness and result provenance

Search within a view only returns indexed members; unindexed captures cannot appear. Index membership and current annotations/media therefore need independent checks. Explicit `add_to_index`/`remove_from_index` operations manage vectors, and the pinned guide instructs sklearn users to call `save()` after those edits. This guidance should not be read as saying every backend path defers all writes: sklearn with `embeddings_field` configured writes added embeddings directly. Brain's base `reload()` refreshes view IDs; sklearn can reload stored embeddings, but neither inspected reload path recomputes embeddings from changed pixels/boxes. `missing_size=None` can mean unsupported/unknown, not confirmed completeness. [Membership](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/docs/source/user_guide/similarity.rst#L154-L164), [missing-size caveat](https://github.com/voxel51/fiftyone-brain/blob/ba978a12293fda9953b478f601ac8950d2a35aa4/fiftyone/brain/similarity.py#L515-L525), [manual save](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/docs/source/user_guide/similarity.rst#L760-L767), [view/reload contract](https://github.com/voxel51/fiftyone-brain/blob/ba978a12293fda9953b478f601ac8950d2a35aa4/fiftyone/brain/similarity.py#L613-L719), [sklearn reload](https://github.com/voxel51/fiftyone-brain/blob/ba978a12293fda9953b478f601ac8950d2a35aa4/fiftyone/brain/internal/core/sklearn.py#L327-L340)

The inspected `SimilarityIndex.sort_by_similarity(..., dist_field=...)` path **writes** distances into collection fields or label fields, depending on the sample/patch-view route; it does not merely return a score array. Reusing that field is not an immutable query history. Store each query's ordered IDs and scores separately, with `brain_key`, index/membership revision, embedding model/preprocessing, metric/backend, query type and IDs/text/vector hash, candidate-view rules, `k`, direction and multi-query aggregation. [Distance writes and ordered results](https://github.com/voxel51/fiftyone-brain/blob/ba978a12293fda9953b478f601ac8950d2a35aa4/fiftyone/brain/similarity.py#L756-L865)

### Local/remote and rights boundary

The builtin sklearn backend accepts precomputed embeddings and requires no remote vector service. This does not certify an entirely offline deployment: database endpoints, models and plugins are separate choices, and UUID-based App usage telemetry is enabled by default (`do_not_track` disables it). Qdrant is optional and may be local or remote; the inspected adapter sends **vectors, sample/label-derived point IDs and sample-ID payloads** to its configured endpoint, and sends query vectors/ID filters during search. These methods do not upload raw frame images; other model/media integrations require separate review. [Backend/input choices](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/docs/source/user_guide/similarity.rst#L30-L63), [Qdrant upload](https://github.com/voxel51/fiftyone-brain/blob/ba978a12293fda9953b478f601ac8950d2a35aa4/fiftyone/brain/internal/core/qdrant.py#L302-L375), [Qdrant query](https://github.com/voxel51/fiftyone-brain/blob/ba978a12293fda9953b478f601ac8950d2a35aa4/fiftyone/brain/internal/core/qdrant.py#L550-L609), [telemetry](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/docs/source/faq/index.rst#L671-L684)

Both inspected code repositories declare Apache-2.0; this does not license source game captures, optional model weights or service use. [FiftyOne license](https://github.com/voxel51/fiftyone/blob/aacfc8182fc5353296b5edd7475e63335fedb5cb/LICENSE), [Brain license](https://github.com/voxel51/fiftyone-brain/blob/ba978a12293fda9953b478f601ac8950d2a35aa4/LICENSE)

**Proposed GameMap gate, unimplemented:** retrieve a known failed HUD/asset region across two build-tagged capture sets; then deliberately change a source image, box and index membership independently. Require correct frame/crop round-trip identity, visible missing/stale results and preserved per-query manifests. Evaluate retrieval coverage separately from diagnosis or successful repair. This would test the storage/retrieval contract, not game-creation gains.


## Proposed shared observation contract

Retain source build/run/frame hashes, original timestamps and render boundaries; selection policy/query and every inspected frame; crop/resize/padding transforms; model/config and inferred-success status. Keep raw evidence beside captions/features, reset episode memory, and keep authoritative engine checks distinct from visual inference. First fixture: a briefly enabled button followed by a delayed effect, with transitions independently annotated from the full recording.

## Source revision boundary and fingerprints

The earlier commit lookup failure was resolved on 2026-10-18. The following exact-commit files were re-read; every byte length and SHA-256 matches the previously recorded fingerprint. These pins identify inspected source, not installed software, model weights or reproduced behavior.

| Source file at inspected revision | Bytes | SHA-256 |
| --- | ---: | --- |
| [VideoTree/adaptive_breath_expansion.py](https://github.com/Ziyang412/VideoTree/blob/605ec8e917f9a0f95d37a73a0b50bf0e8cfe076e/adaptive_breath_expansion.py) | 6988 | `994f802fe6312ea27511278c3f50212a28280378eed95ce646bc0c755b48ca06` |
| [VideoTree/depth_expansion.py](https://github.com/Ziyang412/VideoTree/blob/605ec8e917f9a0f95d37a73a0b50bf0e8cfe076e/depth_expansion.py) | 11615 | `195293dd8ffe7a9d34604f9f3e0955d588eb3bb1d11f3bf14e2b87d1afb6bd11` |
| [VideoTree/prompts.py](https://github.com/Ziyang412/VideoTree/blob/605ec8e917f9a0f95d37a73a0b50bf0e8cfe076e/prompts.py) | 19729 | `e1bf0e3e15473c9acc33826a2094b36a880aacdb9d5e0e252c9a86c550bfdb9c` |
| [vstar/visual_search.py](https://github.com/penghao-wu/vstar/blob/4ede6647959cfb59eeabd09286adf6a5f9478da0/visual_search.py) | 24001 | `f58eddc2416705f32ac80b52f5e1f9ad1bbe801dece13232131b462053bc0b0d` |
| [vstar/app.py](https://github.com/penghao-wu/vstar/blob/4ede6647959cfb59eeabd09286adf6a5f9478da0/app.py) | 9003 | `60b1ee80dfb37ea82f4317880c6d2df02e5dc8d45141a4e5f7e7d2aea0903830` |
| [LongVU/longvu/cambrian_arch.py](https://github.com/Vision-CAIR/LongVU/blob/1b0be5cc28614b03a423bbaf129ae364750b5012/longvu/cambrian_arch.py) | 75765 | `f43449095b175c1d656d691a05fb6e01bdfbd8834490a9ed0b64c0b03b3821b9` |

Commit resolution: VideoTree `605ec8e917f9a0f95d37a73a0b50bf0e8cfe076e`; V* `4ede6647959cfb59eeabd09286adf6a5f9478da0`; LongVU `1b0be5cc28614b03a423bbaf129ae364750b5012`. Other rolling documentation/model links remain separately scoped.


## Temporal verification: GliDe / VideoGlitchBench

**Source scope:** [paper v2](https://arxiv.org/html/2604.07818v2), plus six inspected files at upstream commit `0626688f2b2eab5414d8f8e28e682cfaf607c0ab` (2026-10-18). This is offline gameplay-video diagnosis, not a game-creation agent or authoritative physics assertion.

- **Interface and mechanism:** The [README](https://github.com/SandyyyZheng/GliDe/blob/0626688f2b2eab5414d8f8e28e682cfaf607c0ab/README.md) documents video/game-name inputs, frame-window screening, targeted VQA/crops and optional SAM3 tracking, then event grouping and interval refinement. Output JSON contains bug descriptions and one or more second-based intervals per bug. Optional tracking can be disabled when unavailable, so tool availability must accompany a result. Intermediate artifacts can be saved.
- **Actual information policy:** In [graph.py](https://github.com/SandyyyZheng/GliDe/blob/0626688f2b2eab5414d8f8e28e682cfaf607c0ab/graph.py), game context is the longest of the first three distinct nonempty scanner descriptions. It is inferred context, not a retrieved authoritative rulebook. No positive scanner window routes directly to summarization, skipping detailed analysis and grounding. [Memory code](https://github.com/SandyyyZheng/GliDe/blob/0626688f2b2eab5414d8f8e28e682cfaf607c0ab/analyzer/memory.py) compresses older debate rounds in planner context to judge conclusions; the latest two get more detail. Serialized tool evidence supplied to debate prompts is truncated to a 1,500-character prefix, followed by an omission notice. Full stored evidence and model-visible evidence therefore differ.
- **Reported evidence:** The paper's Qwen2.5-VL-7B ablation reports description F1 of 39.12 with the full system, 33.03 without game context and 32.17 without debate; grounding removal changes its mIoU from 0.53 to 0.32. Those are the authors' dataset/backbone-specific findings, not a matched-cost claim or proof of reliable project QA. A single unusual pose can be valid game behavior; disconnected temporal intervals can describe one recurring event.
- **Evaluator discrepancy and denominators:** The paper assigns pairs using semantic score multiplied by temporal IoU; the pinned [evaluator.py](https://github.com/SandyyyZheng/GliDe/blob/0626688f2b2eab5414d8f8e28e682cfaf607c0ab/evaluation/evaluator.py) assigns using semantic score alone, then computes overlap. Its description precision/recall sum matched 0–5 judge scores and divide by `5 × predicted/ground-truth bug count`; this is soft description credit, not thresholded true-positive counting. The paper's printed equations omit that factor of five. Mean IoU averages matched pairs only; unmatched events do not enter that mean, and correct no-bug videos do not increase the description numerator. The dataset loop uses only shared ground-truth/prediction names, so missing predictions are excluded. Description-scoring errors can become zero scores. Matching, normalization, missing-output policy and judge failures must be reconciled before calling a run a paper reproduction.
- **Release and terms:** Pipeline and evaluator files are public; [code license](https://github.com/SandyyyZheng/GliDe/blob/0626688f2b2eab5414d8f8e28e682cfaf607c0ab/LICENSE) is MIT. The [dataset card](https://huggingface.co/datasets/SandyZheng33/VideoGlitchBench) declares Apache-2.0, 4,717 glitch clips and 521 negative clips, with annotations and game-organized video files. Its viewer's split label is `train`; that does not establish a held-out optimization protocol. Underlying game/video rights and model dependencies still need separate review. No data archive, model or service was run.

**Comparison template:** compare uniform-window screening, game-context only, debate only and temporal grouping under both equal call/token budgets and reported wall time. Measure candidate-window recall before downstream analysis; include rare brief failures and legitimate stylized movement. Freeze a complete expected-episode manifest, count absent/error outputs separately, preserve report-to-frame references and state whether matching follows paper or code. Compare compressed judge summaries against raw evidence under the same context budget; keep authoritative project rules separate from model-inferred memory. None of these ablations is implemented here.

## Visual QA tasks as observation checks: VideoGameQA-Bench

The [official project](https://asgaardlab.github.io/videogameqa-bench/) separates scene/UI questions, acceptable-versus-unacceptable screenshot changes, parametric clipping, glitch detection, bug descriptions and first-glitch localization. This supplies concrete observation tests: an image pair plus change policy yields a regression judgment; a scene image plus typed questions yields structured attributes; a video yields detection and a first-occurrence answer. These outputs do not establish gameplay-state or collision correctness. The authors report particular difficulty with fine scene/UI details and temporal localization.

The [artifact page](https://asgaardlab.github.io/videogameqa-bench/artifacts.html) exposes per-model results, error counts and differing evaluated sample totals. The [public dataset card](https://huggingface.co/datasets/taesiri/VideoGameQA-Bench) declares CC-BY-4.0. Those are available evaluation materials; a complete runnable evaluator was not established in this inspection. Retain the exact task version, answer schema, timestamp units, error denominator and source-media rights before reuse.

Use original project-owned controlled scenes to test whether crops, image pairs or temporal packets actually preserve a small prop, HUD value, contact transition or brief anomaly. Score evidence selection separately from the final diagnosis and from the agent's repair. A better-written bug report alone is not a more accurate detector.


## Asset feedback and candidate choice

See [Asset selection and visual-feedback creation](selection.md) for SceneSmith, Reward3D, MuMA, SceneAssistant and AVR-Agent: first-acceptable versus ranked selection, multi-view scoring, actual model-visible evidence and counterevidence to universal refinement gains.

## Proposed controlled harness search

Treat evidence acquisition as an explicit candidate component alongside the action/tool policy. Keep the game project, model, permissions and task set fixed unless the experiment is expressly about changing them.

1. **Observation packet.** Retain original video/images and build ID; record source timestamps or simulation ticks, camera/viewport, crop-to-original mapping, selection query, model-derived masks/labels, selected and rejected candidate IDs, and omitted-frame ranges. A compact packet should point back to original evidence rather than replacing it.
2. **Matched baselines.** Compare uniform time samples, event-triggered samples and query-adaptive samples at equal frame/pixel budgets; compare full frames versus crop-plus-global-context at equal visual-token budgets. Report selector calls, preprocessing, generation attempts, latency and failures as well as final-model tokens. For learned compression, report the changed checkpoint/architecture separately from prompt/tool-only harness changes.
3. **Useful counterexamples.** Include brief contact failures, valid exaggerated animation, occluded objects, repeated events separated by normal intervals, small HUD changes and empty/missing captures. For assets, test back views, scale/axis/pivot, alpha/material behavior and target-engine import in a future authorized fixture; an aesthetically preferred thumbnail cannot certify these properties.
4. **Separate outcomes.** Score evidence coverage, temporal/spatial localization, diagnosis, proposed repair, executed functional result and subjective quality independently. Keep a no-feedback baseline and a same-budget extra-generation baseline; otherwise a feedback benefit may simply reflect additional attempts.
5. **Prevent selection leakage.** Use project/game-disjoint development and final sets where feasible. Freeze judge prompts and expected episode IDs before comparison. Do not expose held-out answer keys, final scores or inferred final-test lessons to persistent candidate memory. Account for failures, unavailable tools and abstentions rather than dropping them.
6. **Pin and audit.** Preserve source and model revisions, service names, raw tool results, compressed context and exact score implementation. Paper/code discrepancies need an explicit protocol choice before execution. Purpose-specific code, weight, data and service permissions remain a separate gate.

**Remaining boundary:** the collection supports a bounded experiment design, but cannot select a universally best visual harness. That requires a chosen target game/project family, an authorized runtime, owned or cleared assets, calibrated acceptance assertions and a compute/latency budget. No such experiment is claimed here.

## Complementary failure evidence

[Mechanism blindness and regressive scene edits](selection.md#6-mechanism-blindness-and-regressive-scene-edits) distinguish sampled visual plausibility from requested solver behavior, and final revisions from best independently accepted revisions. [Dead Cells authored constraints](../production/studio-case-studies.md#dead-cells-generation-must-preserve-the-authored-experience) and [Far Cry 5 stale-preview tradeoffs](../production/studio-case-studies.md#far-cry-5-stale-previews-and-excessive-automation-can-invalidate-feedback) provide historical developer evidence for design intent, dependency freshness and gameplay-constrained art direction. The linked notes preserve paper/artifact discrepancies, historical scope and unexecuted transfer hypotheses.

## Active visual inspection: frozen-model search versus learned tool use

Checked **2026-10-19**; source inspection only. These static-image studies complement V*/SEAL; neither demonstrates game-creation, repair or 3D camera-selection gains.

### ZoomEye: inference-only crop search

ZoomEye searches image regions using the same frozen model's Yes/No logits for existence, potential visibility and answerability. This requires logit access and model-specific preprocessing, rather than an arbitrary hosted chat endpoint. Its [model wrapper](https://github.com/om-ai-lab/ZoomEye/blob/6762d79f3153552d03b49a2d5c07caaa44fac375/ZoomEye/zoom_model.py) expands selected patches, adds padding/overlays and supplies local or global-plus-local imagery. Saved boxes alone do not reproduce those pixels.

The [tree](https://github.com/om-ai-lab/ZoomEye/blob/6762d79f3153552d03b49a2d5c07caaa44fac375/ZoomEye/tree.py) stores original-image pixel `(x,y,width,height)`, despite the paper's normalized-corner notation. Child offsets remain source-relative. The [search loop](https://github.com/om-ai-lab/ZoomEye/blob/6762d79f3153552d03b49a2d5c07caaa44fac375/ZoomEye/zoom_eye.py) relaxes confidence after its initial pop threshold and extends search; this is not a hard inference-call budget. Queue ranking adds model calls, while exported counters omit failed searches and all-instance work.

[Paper v4, Tables 4–5](https://arxiv.org/html/2411.16044v4) reports 93.45/54.55 accuracy conditional on successful/failed localization, not a randomized crop ablation. Changing partition count changes both accuracy and search effort. MME-RealWorld spatial-position performance regresses, warning against equating localization with spatial understanding.

Code is public at the linked pin, but the [complete tree](https://api.github.com/repos/om-ai-lab/ZoomEye/git/trees/6762d79f3153552d03b49a2d5c07caaa44fac375?recursive=1) has no license text; an Apache classifier in LLaVA-labelled packaging leaves ZoomEye-specific reuse permission unclear. Linked base checkpoints and images require separate rights review.

### DeepEyes: RL-trained crop-tool policy

[DeepEyes v3, Table 9](https://arxiv.org/html/2505.14362v3) compares differently trained policies: same-data text-only RL scores 88.5/75.4/60.8 on V*/HR-4K/HR-8K, versus 90.1/75.1/72.6 for interleaved visual reasoning. It changes weights and does not win every benchmark.

The [training helper](https://github.com/Visual-Agent/DeepEyes/blob/11d20c6be32b2cf62c914e0c73a06db2f9a7e3a1/verl/workers/agent/envs/mm_process_engine/visual_toolbox_v2.py) reads pixel-corner boxes, clamps them and rejects sides ≤30 pixels. Cropping and rotation use the original first image, not the previous observation. The [released evaluator](https://github.com/Visual-Agent/DeepEyes/blob/11d20c6be32b2cf62c914e0c73a06db2f9a7e3a1/eval/eval_vstar.py#L175-L277) instead directly crops/resizes, parses model text with Python `eval`, and permits eleven generation calls of up to 10,240 tokens each. Exhaustion can retain runner status `success` without a complete answer; this is separate from answer-correctness scoring. Its parser and termination labels need replacement before reuse.

Code has [Apache-2.0 terms](https://github.com/Visual-Agent/DeepEyes/blob/11d20c6be32b2cf62c914e0c73a06db2f9a7e3a1/LICENSE); the [weight card](https://huggingface.co/ChenShawn/DeepEyes-7B) also declares Apache-2.0. Observed [model-repository revision](https://huggingface.co/ChenShawn/DeepEyes-7B/commit/3b31e4b342592d14cb12bb8434a6ea55e9cd78c8): `3b31e4b342592d14cb12bb8434a6ea55e9cd78c8`; weight bytes were not verified. Base-model/data terms remain separate.

**Proposed GameMap comparison, unimplemented:** first compare global frames, fixed crops and adaptive crops with a fixed checkpoint and equal total visual-token/model-call budgets. Separate trained-policy and camera-view experiments. Retain source-frame hashes, transforms, actual observed pixels, failures and stopping reasons; independently score coverage, spatial relations and final judgments.

## Visual-history reuse, external memory and controlled exposure

Checked **2026-10-19**. These GUI/game-memory sources complement the active-inspection mechanisms above. Model-internal feature reuse, decoder pruning, external image memory and evaluation-time frame packing change different parts of the pipeline. Their reported metrics do not establish game-production improvements; all transfer controls below are unimplemented.

### HistPrune-GUI: reuse encoded history before lossy compression

The current [paper v4, *Where and How to Prune*](https://arxiv.org/html/2603.26041v4) evaluates GUI next-action prediction on AITW, Mind2Web, AndroidControl and GUI-Odyssey with task-finetuned Qwen2.5-VL-3B/Qwen3-VL-2B. Its pruning intervention needs no additional training. Historical-image tokens are pruned inside the decoder; the current screenshot, instructions and action text stay intact. In Table 1, on AITW/Qwen3-VL-2B, ViT caching changes step success from 0.7035 to 0.7030 while reducing reported FLOPs 31.5% and wall time 11.8%; peak memory increases 1.52%. This is feature reuse, not a smaller observation packet. In a separate composition experiment (Table 12), adding 10%-retention random history pruning lowers wall time further but yields 0.6853 step success. Cache and pruning benefits must therefore remain separate. The paper also finds that background coverage and spatially distributed retained tokens matter; foreground-only selection is not a safe general rule.

At code commit `bc3118c85f9a1b1b6e496af857144e8f901c8132`, the [AndroidControl evaluator](https://github.com/Daiqiang-Li/HistPrune-GUI/blob/bc3118c85f9a1b1b6e496af857144e8f901c8132/AndroidControl_eval.py#L1250-L1324) supplies image paths and reference-action history, clears the cache per episode and evicts images outside its history window. [Qwen2.5 caching](https://github.com/Daiqiang-Li/HistPrune-GUI/blob/bc3118c85f9a1b1b6e496af857144e8f901c8132/src/Qwen2_5/model_file/LLM_compression_v2_5_action/modeling_qwen2_5_vl.py#L2610-L2677) reuses features by supplied string key plus grid shape, without checking image content. Immutable capture identity is consequently an adapter requirement. This cannot optimize an unrelated hosted model through prompt changes.

Code and [checkpoint folders](https://huggingface.co/lidaiqiang/HistPrune-GUI/tree/main) are public; the checkpoint page lacks a model card/license, and the inspected code tree lacks a repository-wide license. Inherited model-file Apache-2.0 headers do not settle every file’s or weight’s terms.

### MementoGUI: event-gated ROI memory outside the action model

The [paper](https://arxiv.org/html/2605.18652v1) describes a separately trained controller receiving goal, current screenshot, previous action and working memory. It emits write salience, summary, ROI box and a retrieval trigger. Retained entries pair summaries with crops; older entries compress into summaries plus visual references. Completed episodes become retrievable experience. Coarse embedding retrieval is followed by learned selection. The frozen action model consumes ordinary text and images, making this an external-context design rather than token surgery.

Evaluation is offline GUI action prediction, including 80 MementoGUI-Bench test trajectories and 120 memory-building trajectories. The ROI ablation is mixed: restoring images improves UI-Venus GUI-Odyssey action matching 64.22→67.69, but MementoGUI-Bench VLM action-match score falls 1.53→1.41. Do not repeat the prose’s universal-improvement claim; memory-consistency scores are also judge assessments, not authoritative state.

The [verified repository revision](https://github.com/zzzmyyzeng/MementoGUI/tree/9b32877e42ab8708aba90c6db3bca4ce984ca6be) contains a project page and images, with placeholder resource links and no verified controller, evaluator, checkpoint or license release. Treat this as a design hypothesis. For game creation, preserve full-frame/build references behind every remembered crop and evaluate delayed visual constraints separately from successful edits.

### EMemBench: hold the experienced history fixed when comparing memory

[EMemBench v2](https://arxiv.org/html/2601.16690v2) generates memory questions from logged game trajectories and underlying state. It distinguishes questions about an agent's own experience from controlled exposure to the same recorded history and QA set. The latter helps separate memory reconstruction from differences in exploration. Its reported controlled-exposure experiment uses Jericho text games; visual Crafter results should not be described as the same controlled comparison. The paper describes query-horizon controls that scope question evidence and answers to a prefix; these are not an image-token budget. These are memory-question results, not game-creation quality or proof that a compressed history preserves every relevant observation.

**Inspected visual interface.** The author-linked [March source snapshot](https://github.com/InternLM/EMemBench/tree/8d38a655245934ff8c77bbad0bef4718224017e3) predates that paper revision. Its [answering script](https://github.com/InternLM/EMemBench/blob/8d38a655245934ff8c77bbad0bef4718224017e3/visual_game/answer_crafter_qa.py#L271-L407) offers step-labelled mosaics, an `all` mode capped at the first 50 ordered frames, and first/middle/last sampling. [Default mosaic settings](https://github.com/InternLM/EMemBench/blob/8d38a655245934ff8c77bbad0bef4718224017e3/visual_game/answer_crafter_qa.py#L747-L752) use ten columns, a 160-pixel maximum tile side, 200 frames per image and at most ten mosaics per question batch. Resizing and retained-frame counts therefore need separate accounting. The same [batch construction](https://github.com/InternLM/EMemBench/blob/8d38a655245934ff8c77bbad0bef4718224017e3/visual_game/answer_crafter_qa.py#L472-L512) includes an action/reason/resource-stat timeline; a score from this path cannot isolate image-only recall. The older [generator](https://github.com/InternLM/EMemBench/blob/8d38a655245934ff8c77bbad0bef4718224017e3/visual_game/generate_crafter_qa.py#L1446-L1474) also has whole-episode templates outside its range-based prefix helper, and its answer context remains untruncated; do not treat the paper’s horizon guarantee as universally implemented by these bytes. These are source-inspected controls, not a measured packing ablation.

**Release boundary.** The inspected tree has generators, runners and scoring code but no frozen trajectory/QA corpus matching the v2 controlled-exposure release claim. Broader availability remains unverified. The root [LICENSE](https://github.com/InternLM/EMemBench/blob/8d38a655245934ff8c77bbad0bef4718224017e3/LICENSE) is Apache-2.0; the [README](https://github.com/InternLM/EMemBench/blob/8d38a655245934ff8c77bbad0bef4718224017e3/README.md) combines Apache code / CC BY-NC data badges with a research-only notice covering both; preserve this stated ambiguity and check intended-use terms before adaptation. Do not extend repository labels to bundled third-party game files.

**GameMap proposed control, unimplemented:** evaluate raw frames, mosaics and retrieved regions against one frozen capture stream with evaluator-owned event/state answers. Hold non-image timeline and step-label access fixed, record omitted frames and token/pixel budgets, then separately test interactive collection. Memory recall and improved game-edit decisions require separate outcomes.
