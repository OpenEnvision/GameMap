# Track generation jobs and verify downloaded game assets

Keep a separate count for each stage. In this example, ten requests yield eight completed jobs, seven downloads and five assets that work in the target scene.

| Measure | Result | Denominator |
| --- | --- | --- |
| Job completion | 8/10 | All requests |
| File acquisition | 7/8 | Completed jobs |
| Usable assets | 5/10 | All requests |

Assign each brief an ID and link every attempt to it. Before retrying a timeout, inspect the original job. In [Meshy’s two-stage workflow](https://docs.meshy.ai/en/api/text-to-3d), refinement refers to a successful preview. Retain the preview ID so you can isolate a texture failure from a geometry failure.

Use the [archive check](#run-a-local-archive-gate-before-engine-import) to verify a downloaded model and its maps before importing them.

## Replay a delayed and duplicated notification

[Replicate's webhook guide](https://replicate.com/docs/topics/webhooks/receive-webhook) documents retries for failed delivery of terminal notifications, possible duplicates and occasional out-of-order arrival. Test the receiver locally with the following invented sequence for one prediction, `job-17`. Use a tiny known file as the output and record its expected hash.

| Arrival order | Input | Expected local effect |
| --- | --- | --- |
| 1 | `processing` | Create one job record. |
| 2 | `succeeded` with an output URL | Record completion and schedule the download. Simulate an interrupted transfer. |
| 3 | The same `succeeded` notification | Keep one completion. Resume or retry the unfinished acquisition once. |
| 4 | A delayed `processing` notification | Preserve the terminal state. Do not queue another generation. |

Key the acquisition by provider, prediction and output slot. Keep download state separately from the terminal job status. For a multi-file model, count the package as acquired only after every required file has been checked. A repeated notification must not create a second game asset.

After arrival 2, the expected totals are one completed job and zero acquired packages. After a successful retry, expect one of each and zero verified imports. Repeat once with an unavailable file and no duplicate notification. The download worker must be able to retry independently or report an acquisition failure. This exercise tests local recovery and says nothing about charges for a new submission.

## A job ID is not an imported asset

Record the provider’s raw status, model version, input hashes, expected files and target project revision. Classify failures by stage, including transport errors, failed jobs, expired links, missing files, import failures and quality rejections. A correlation ID alone cannot guarantee safe resubmission. Check cancellation and billing separately after a timeout. Keep signed URLs out of public logs.

| Surface and primary evidence | Documented boundary | Proposed acceptance or unresolved issue |
| --- | --- | --- |
| Replicate: [creation](https://replicate.com/docs/topics/predictions/create-a-prediction), [retention](https://replicate.com/docs/topics/predictions/data-retention) and [HTTP reference](https://replicate.com/docs/reference/http) | Sync file outputs can be available while status remains processing, without completed_at or metrics. API input/output data, files and logs are removed after one hour by default; removed output becomes null and data_removed identifies deletion. | Preserve available bytes/provenance before expiry while reconciling the same prediction's terminal outcome separately. Missing metrics are unknown, not zero. An expired candidate remains an acquisition failure in the evaluation pool. [Access and acceptance details](#replicate-file-acquisition-and-terminal-accounting). |
| Scenario beta MCP: [model_run](https://mcp.scenario.com/docs/tools/model-run), [jobs_wait](https://mcp.scenario.com/docs/tools/jobs-wait) and [job_cancel](https://mcp.scenario.com/docs/tools/job-cancel) | The model schema determines parameters and asset-ID inputs. model_run can wait up to 180 seconds, but an unfinished response contains a job ID without outputs; dry_run estimates cost without creating a job. job_cancel is documented only for queued inference jobs and explicitly excludes jobs created by model_run or workflow_run. | Retain the returned job ID and reconcile completion separately from the initial wait. Do not present the presence of a cancel tool as cancellation support for every generation. No actual generation, price, refund or durable cancellation was tested. |
| [Meshy text-to-3D](https://docs.meshy.ai/en/api/text-to-3d) | Preview and refine are separate tasks; refine uses a successful preview task ID. Failure details and consumed credits are task fields. Pending-task deletion refunds creation credits, running-task deletion returns 409, and deleting a terminal task adds no refund. | Retain both task IDs and preserve preview output if refinement fails. Deletion is not a general mid-run cancellation interface; no deletion is proposed as an automatic recovery step. |
| [Meshy lifecycle](https://docs.meshy.ai/en/api/task-lifecycle) | A polling/network error is not a failed generation; client timeout does not cancel remote work. The guide documents failed-task refunds. | Reconcile the existing task after transport errors. Submission idempotency, actual charges and account-specific behavior were not exercised. |
| [Meshy retention](https://docs.meshy.ai/en/api/asset-retention) | Nonenterprise API artifacts have at most three days of retention. Signed URLs stop at expires_at; repeated GET returns the same expiry. While retained, input_task_id can avoid reusing an expired model URL; after task removal a stored copy is needed. | Archive required formats/maps promptly and record hashes. Enterprise retention can differ; a download URL is not a durable asset identifier. The page's October 18 banner announces lowpoly retirement on October 30, 2026; confirm the selected Meshy model at submission time. |
| [Tripo submission](https://docs.tripo3d.ai/get-started/quick-start.html) and [task results](https://docs.tripo3d.ai/task-query/get-your-task-result.html) | Submission returns data.task_id. Queries require the submitting API key, including when an account has several keys. Final states include failure, banned, expired, cancelled and unknown as well as success. Output URLs default to five-minute expiry; undocumented fields are unstable. | Track an opaque credential reference, never the credential itself in research artifacts. A success-only polling loop can hang on failure. A cancelled state does not establish a cancellation endpoint/refund; URL renewal and underlying retention remain unverified. |
| [Rodin quickstart](https://docs.hyper3d.ai/en/get-started/quick-start) and [downloads](https://docs.hyper3d.ai/en/api-specification/download-results) | The generation response's top-level uuid becomes task_uuid for download; jobs.subscription_key is the separate status-query key. The documented sequence requires a nonempty child-job set with every job Done before download; any Failed child prevents full success. HTTP201 can still contain an error field such as NO_SUCH_TASK or INVALID_REQUEST. | Check the response body for error before consuming its file list, then reconcile required output roles with archived files. The download endpoint does not promise to reject an incomplete generation, so an available list or HTTP201 alone is insufficient. Preserve diagnostics before considering another chargeable submission. |
| [Rodin retention policy](https://docs.hyper3d.ai/en/legal/data-retention-policy) | API input/output active-system retention is seven days; download URLs separately expire. | Archive accepted outputs; URL refresh, cancellation and durable recovery guarantees were not established. A sample client deadline is not a provider SLA. |
| [Luma Agents migration](https://docs.agents.lumalabs.ai/guides/videos/migration/) and [errors](https://docs.agents.lumalabs.ai/guides/error-handling/) | Current Agents requests use different model/schema/state fields from legacy Dream Machine. HTTP submission errors differ from asynchronous failure_code/failure_reason. Rate-limited work calls for backoff; corrupt/unsupported input requires correction. Output links expire after one hour and generation retrieval can refresh them. | Preserve generation ID, X-Request-Id and X-API-Version. Tracing is not deduplication. Underlying retention and cancellation/refund are unknown. Do not combine legacy callback assumptions with this documented polling migration; research-use restrictions remain separate. |
| [Runway versioning](https://docs.dev.runwayml.com/api-details/versioning/) and [output formats](https://docs.dev.runwayml.com/assets/outputs/) | X-Runway-Version selects the dated API version; /v1 does not. Old API versions have four months of support after a new version. Output URLs expire within 24–48 hours of API access and are intended to be downloaded/stored. | Preserve the response's output array and selected model/version. Backward-compatible additions can appear without a new date. URL expiry is not a deletion/retention guarantee, and output rights do not settle provider training or competitive-research permission. |
| [Scenario generation](https://docs.scenario.com/get-started/documentation/quick-start-guide/step-3-generate-your-first-image-text-to-image), [webhooks](https://docs.scenario.com/get-started/documentation/webhooks) and [CDN](https://docs.scenario.com/get-started/documentation/content-delivery-network-cdn) | Explicit model IDs and asynchronous jobs are separate from delivery. Webhooks are signed, should receive a timely 2xx acknowledgement, and can retry up to three total delivery attempts; duplicate event IDs and out-of-order arrival must be handled. Asset URLs can expire and thumbnails can be public. | Acknowledge within the documented 30-second limit and process work separately; authenticate events, reconcile duplicates and poll critical jobs to recover missed or exhausted deliveries. A webhook-delivery failure is not a generation failure. No webhook endpoint, persistent credential or live listener was created for this research. |

## Run a local archive gate before engine import

This example requires a model, a base color map and a normal map. Copy the files into a new directory and wait for all writes to finish. Calculate the SHA-256 hash of each local file.

Save the following as `manifest.json` in that directory. Replace the placeholders with the original job details and the hashes you calculated. Use one entry per required role and relative file paths. Keep the provider’s final response separately and omit credentials and signed URLs.

```json
{
  "provider": "REPLACE_PROVIDER",
  "task_id": "REPLACE_TASK_ID",
  "model": "REPLACE_MODEL_AND_VERSION",
  "project_revision": "REPLACE_PROJECT_REVISION",
  "outputs": [
    {"role": "model", "path": "model.glb", "sha256": "REPLACE_SHA256"},
    {"role": "base_color", "path": "base_color.png", "sha256": "REPLACE_SHA256"},
    {"role": "normal", "path": "normal.png", "sha256": "REPLACE_SHA256"}
  ]
}
```

Save the script as `check_archive.py`. It requires Python 3.9 or later and uses only the standard library. Pass the required roles on the command line so that removing an entry from the manifest still triggers a failure.

```sh
python3 check_archive.py path/to/manifest.json model base_color normal
```

```python
import hashlib
import json
import re
import sys
from pathlib import Path


def check(manifest_path, required_roles):
    if not required_roles or len(set(required_roles)) != len(required_roles):
        raise ValueError("declare a nonempty, unique role profile")
    root = manifest_path.resolve().parent
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    for key in ("provider", "task_id", "model", "project_revision"):
        value = manifest.get(key)
        if not isinstance(value, str) or not value.strip():
            raise ValueError(f"missing provenance: {key}")
    outputs = manifest.get("outputs")
    if not isinstance(outputs, list):
        raise ValueError("outputs must be an array")
    seen = set()
    for row in outputs:
        if not isinstance(row, dict):
            raise ValueError("each output must be an object")
        role = row.get("role")
        if not isinstance(role, str) or role not in required_roles or role in seen:
            raise ValueError(f"unexpected or duplicate role: {role}")
        seen.add(role)
        name = row.get("path")
        if not isinstance(name, str) or not name or Path(name).is_absolute():
            raise ValueError(f"invalid relative path: {role}")
        path = (root / name).resolve()
        path.relative_to(root)
        if not path.is_file() or path.stat().st_size == 0:
            raise ValueError(f"missing or empty file: {role}")
        expected = row.get("sha256")
        if not isinstance(expected, str) or not re.fullmatch(r"[0-9a-fA-F]{64}", expected):
            raise ValueError(f"invalid SHA256: {role}")
        digest = hashlib.sha256()
        with path.open("rb") as stream:
            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                digest.update(chunk)
        if digest.hexdigest() != expected.lower():
            raise ValueError(f"hash mismatch: {role}")
    if seen != set(required_roles):
        raise ValueError(f"missing roles: {sorted(set(required_roles) - seen)}")
    print(f"PASS: {len(seen)} local artifact roles and byte hashes")


if __name__ == "__main__":
    try:
        if len(sys.argv) < 3:
            raise ValueError("usage: check_archive.py MANIFEST ROLE [ROLE ...]")
        check(Path(sys.argv[1]), sys.argv[2:])
    except (OSError, ValueError, TypeError, AttributeError) as error:
        print(f"FAIL: {error}", file=sys.stderr)
        sys.exit(1)
```

**Check the result.** A complete archive should print `PASS: 3 local artifact roles and byte hashes`. Make a copy, remove the normal map and rerun the command on the copy. Expect `FAIL: missing or empty file: normal` and exit code 1. Keep the failure log and recover the missing download from the original job if available. Verify the role and model against the original response before retrying.

Local tests on 2026-11-25 used synthetic files. The complete archive passed. Changed bytes, empty files, missing or duplicate roles, absolute paths and paths outside the archive failed. The script checks file consistency only. It cannot authenticate the provider, validate the format or assess texture channels, quality, rights or engine behavior.

Preserve the accepted archive unchanged. Follow the [asset validation procedure](validation.md#1-validate-a-portable-asset-without-confusing-format-validity-with-fidelity) and [export and import work order](../production/work-orders.md#1-export-an-authored-asset-import-it-and-audit-dependencies) to record import, save and reopen results separately.

## Replicate file acquisition and terminal accounting

Official rolling documentation checked 2026-10-18; no prediction, SDK, authenticated request, file download or webhook was executed. The [create guide](https://replicate.com/docs/topics/predictions/create-a-prediction) separates HTTP waiting via Prefer: wait from the Cancel-After cancellation deadline. An incomplete sync response does not establish remote cancellation. Some JSON examples say successful, whereas polling prose and the [lifecycle reference](https://replicate.com/docs/topics/predictions/lifecycle) use succeeded; canceled and aborted are also documented outcomes. Do not adopt the simplified success/failure loop as a complete state machine.

The [file-output guide](https://replicate.com/docs/topics/predictions/output-files) attributes FileOutput defaults to client libraries 1.0.0 and also documents optional URL-return behavior. Python byte readers/iterators and JavaScript streams still require completed persistence. No exact current or installed SDK was checked. Its migration advice removes manual Authorization handling for FileOutput, while the [HTTP reference](https://replicate.com/docs/reference/http) addresses direct file-URL authorization. These concern different access paths and do not establish a contradiction; direct-download requirements and SDK handling were not resolved here. Never forward a service credential to an output host based on a generic example.

**Proposed acceptance, unimplemented:** archive each available output with role/index, bytes/hash, prediction/model/version identity and retained inputs/logs; then reconcile terminal execution and accounting separately. A file handle or surviving prediction ID is not a durable artifact. Provider timing metrics are not a final invoice. The [retention policy](https://replicate.com/docs/topics/predictions/data-retention) distinguishes API and Web predictions; exact retention-clock origin, renewal and post-removal recovery remain unverified.

A future fixture should separate processing-with-files, terminal success with archived files, success after data removal, truncated copies, and sync-wait expiry followed by later completion. None automatically authorizes another chargeable submission. Freeze candidate bytes and provenance before selection, retain acquisition failures in the denominator, and require separate target-engine acceptance. Output rights, reproducibility and endpoint-specific charges remain unresolved.

## ComfyUI: queue, execution events and files are separate surfaces

The [route documentation](https://docs.comfy.org/development/comfyui-server/comms_routes) describes validation and queueing; [execution messages](https://docs.comfy.org/development/comfyui-server/comms_messages) distinguish success, error and interruption for a prompt. An executed message is a UI update, not a universal whole-graph success signal.

At the [inspected server revision](https://github.com/Comfy-Org/ComfyUI/blob/c06bf5f569d268b80076e5f44126f87cdf835869/server.py), a caller-selected UUID is accepted without a duplicate-ID check before enqueue. The targeted cancellation path handles queued/running work and checks running-job identity; finished or unknown IDs return cancelled:false. This is a source snapshot, not a minimum supported release. It does not prove that an external service request or custom node stops or refunds when interrupted.

The [same-revision image example](https://github.com/Comfy-Org/ComfyUI/blob/c06bf5f569d268b80076e5f44126f87cdf835869/script_examples/websockets_api_example.py) resolves history output descriptors through /view; binary WebSocket data is preview evidence. Its image descriptors do not define every video/audio/custom-node output schema.

**Proposed test.** disconnect the client after accepted submission, reconcile queue/history without resubmission, include a cached node and failing output node, and compare expected output roles with archived bytes. Record custom-node and checkpoint revisions separately. Restart durability and external-side-effect rollback remain unknown; a shared-worker global interrupt is not an acceptable substitute for task-scoped control.

## Geometry and animation transformations can invalidate earlier work

Continue with [portable-asset validation](validation.md#1-validate-a-portable-asset-without-confusing-format-validity-with-fidelity), [topology/correspondence gates](validation.md#4-optimize-retopologize-unwrap-and-regenerate-tangents-without-losing-correspondence) and [animation sampling/compression gates](validation.md#animation-sampling-and-compression) after acquiring transformed outputs.

| Operation | Source-scoped constraint | Proposed evidence |
| --- | --- | --- |
| [Tripo texture](https://docs.tripo3d.ai/texture/texture-model-v3-0-20250812.html) | Supported upstream model versions and mutually exclusive text/image conditioning matter. Appearance-oriented and geometry-oriented alignment have different goals. | Preserve parent task, texture seed, alignment choice and actual returned map set; inspect UV behavior. |
| [Tripo pre-rig check](https://docs.tripo3d.ai/animation/pre-rig-check-v2-0-20250506.html) and [retarget](https://docs.tripo3d.ai/animation/retarget.html) | Geometry operations can destroy bones, weights and animation bindings. Complete topology changes before pre-rig, rigging and retargeting. Retarget supports GLB/FBX; bake_animation is GLB-only. | Re-run rigging after destructive geometry changes. Validate hierarchy, root motion, contact and deformation in the target engine; riggable does not mean production-ready. |
| [Meshy remesh](https://docs.meshy.ai/en/api/remesh) | Decimation mode overrides target polygon count; requested count need not equal output count. Quad-dominant is not all-quad. | Record actual topology/counts and deformation quality; do not overwrite the original mesh. |
| [Meshy retexture](https://docs.meshy.ai/en/api/retexture) | Existing-UV preservation is optional. Multiview input order and model/settings affect PBR output. | Use consistent object references, preserve the intended UV layout and inspect returned map roles instead of assuming all PBR maps exist. |
| [Meshy text-to-motion](https://docs.meshy.ai/en/api/text-to-motion) | Mode determines FBX versus BVH output; prompt/duration limits are endpoint-specific. | Retarget and inspect timing, contacts and root motion. Vendor speed/quality comparisons were not reproduced. |

## Asset libraries and audio production tools

| Resource and evidence | Important integration boundary |
| --- | --- |
| [Poly Haven API terms](https://github.com/Poly-Haven/Public-API/blob/master/ToS.md) and [API](https://api.polyhaven.com/) | CC0 assets and API-service terms are separate. Current API terms allow commercial use but require identifying request information and visible source credit for live API presentation in an application. That credit obligation does not apply to downloaded or self-hosted CC0 assets. Preserve asset/variant identity and inspect actual files. |
| [ambientCG API](https://docs.ambientcg.com/api/) | Catalog retrieval does not establish material-channel, color-space or target-engine conventions. Select variants explicitly; keep their asset IDs and byte hashes. |
| [Quaternius Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) | The page lists CC0 humanoid animation assets and multiple formats; source Blend inclusion is edition-dependent. Compatibility claims still need target-skeleton, root-motion and loop checks. |
| [Freesound FAQ](https://freesound.org/help/faq/), [API](https://freesound.org/docs/api/overview.html) and [authentication](https://freesound.org/docs/api/authentication.html) | Licenses differ per sound, including noncommercial entries. Preview access and original downloads have different authentication paths. Preserve attribution, the specific license and uploader AI-use preferences. No audio was auditioned or downloaded. |
| [Audacity scripting](https://manual.audacityteam.org/man/scripting.html) | mod-script-pipe must be enabled and the application restarted. The manual warns about web-server use and lacks a consistent command-abort mechanism. Treat scripts as supervised authoring actions, not automatically cancellable jobs. |
| [ReaScript](https://www.reaper.fm/sdk/reascript/reascript.php) and [REAPER licensing](https://www.reaper.fm/purchase.php) | Lua/EEL support is embedded; Python requires separate installation. Project edits, renders, output validation and licensing are separate checks. No DAW render or cancellation behavior was exercised. |
| [ElevenLabs sound effects](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert) and [ElevenCreative terms](https://elevenlabs.io/creative-terms) | Duration/loop controls and billing-response metadata do not establish musical loop acceptance. Eligible-plan commercial rights and restrictions on standalone sound/library exploitation need product-specific review. |
| [OpenAI text-to-speech](https://developers.openai.com/api/docs/guides/text-to-speech) | The speech surface selects text/model/voice; the guide requires disclosure that a voice is AI-generated. Perceptual quality, timing and voice permissions remain separate integration questions. |
| [Stability API reference](https://platform.stability.ai/docs/api-reference) and [terms page](https://platform.stability.ai/docs/terms-of-service) | The inspected image-control surface supports endpoint-specific image/JSON output, but reference extraction was incomplete. No complete current-schema or agreement determination is claimed; re-read the exact endpoint before implementation. |

### Capture Wwise authoring SoundBanks before testing runtime playback

For **Wwise SDK 2024.1.9.8920**, [`ak.wwise.core.soundbank.generate`](https://www.audiokinetic.com/en/public-library/2024.1.9_8920/?id=ak_wwise_core_soundbank_generate.html&source=SDK) is synchronous. Inputs select user-defined SoundBanks, platforms and languages. An empty bank list generates all user-defined banks; all auto-defined banks are generated regardless of that list. Missing platform/language lists expand to all platforms/languages by default; `skipLanguages=true` suppresses localized SoundBanks. `writeToDisk` defaults to false: without disk output, subscribe to `ak.wwise.core.soundbank.generated` for bank structure information and base64 bank data. The call result contains generation logs, not a runtime-load or playback result. Those logs are empty in WwiseConsole. Error severity affects operation integrity; Fatal Error prevents completion. `clearAudioFileCache` clears the entire audio cache across platforms, even when generation selects fewer platforms.

Do not use [`ak.wwise.core.soundbank.generationDone`](https://www.audiokinetic.com/en/public-library/2024.1.9_8920/?id=ak_wwise_core_soundbank_generationdone.html&source=SDK) as the sole completion signal. The same-version reference says this notification is emitted only when SoundBanks have been generated and is not reliable for determining whether `generate` completed. Its published fields include generation logs and a deprecated `error` field; the documentation directs callers to inspect `logs` instead. A missing deprecated error is not a replacement for that check. WwiseConsole also returns empty logs in this notification.

**Proposed harness gate, not an upstream guarantee.** Record authoring version/project revision and an explicit bank/platform/language manifest, including `skipLanguages`, before generation. Establish the generated-topic subscription before a no-disk request; retain the received payloads and their hashes, or verify the requested files when disk output is enabled. Track the synchronous call outcome, notifications and captured output coverage separately; review diagnostics rather than accepting an empty WwiseConsole log as positive validation. Check actual output coverage rather than assuming the requested user-bank list is the complete generated set. Treat authoring generation, captured artifact persistence, native bank loading and event execution as separate gates. This note establishes neither notification replay after disconnect nor timeout cancellation, retry idempotence or rollback. If receipt is uncertain, preserve evidence and inspect outputs before retrying. Cache clearing requires separately authorized scope; it is not a harmless repair switch.

**Test case (not implemented).** selected user bank plus an auto-defined bank; omitted language/platform lists; no-disk generation with a missed notification; a call outcome without a `generationDone` receipt; generation diagnostics; WwiseConsole empty-log behavior. No engine integration, entitlement, redistribution or audible-success claim follows from this documentation.

## Proposed acceptance and recovery envelope

Use the [asset-validation contracts](validation.md) and [export/import work order](../production/work-orders.md#1-export-an-authored-asset-import-it-and-audit-dependencies) for the next boundary after delivery; remote terminal status is not validated import.

Preserve originals and parent/derivative relationships; evaluate artifact bytes, format, dimensions/duration, geometry/material/rig properties and target-project behavior separately from remote success. Include late results, expired URLs, duplicate notifications, empty child-job sets, partial outputs and stale project revisions in a future fixture. Reconcile outstanding work before another chargeable submission. Require task approval before deleting artifacts, creating credentials, accepting terms, or making another chargeable submission.
