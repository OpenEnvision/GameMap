# 生成任务跟踪与资产下载校验

各阶段分别计数。假设提交十次生成请求，八个任务完成，七份文件下载成功，最终五件资产能在目标场景中使用。

| 指标 | 结果 | 分母 |
| --- | --- | --- |
| 任务完成率 | 8/10 | 全部请求 |
| 文件获取率 | 7/8 | 已完成的任务 |
| 资产可用率 | 5/10 | 全部请求 |

给每项需求分配编号，每次尝试都关联到原需求。遇到超时，先查原任务的状态，再决定是否重试。[Meshy 的两阶段流程](https://docs.meshy.ai/en/api/text-to-3d)要用生成成功的预览结果继续细化。保留预览任务编号，便于区分贴图和几何模型在哪一步出错。

导入引擎前，先用[本地归档检查](#run-a-local-archive-gate-before-engine-import)核对下载的模型和贴图。

## 模拟重复通知与延迟到达

[Replicate 的 Webhook 指南](https://replicate.com/docs/topics/webhooks/receive-webhook)说明，终态通知投递失败后可能重试，同一通知可能重复到达，少数情况下还会乱序。用下面虚构的同一条预测任务 `job-17` 在本地测试接收程序。输出用一个内容已知的小文件，预先记录哈希值。

| 到达顺序 | 输入 | 预期的本地处理 |
| --- | --- | --- |
| 1 | `processing` | 建立一条任务记录。 |
| 2 | `succeeded`，附输出地址 | 记录任务完成并安排下载。此时模拟传输中断。 |
| 3 | 再次收到相同的 `succeeded` 通知 | 完成次数仍为一次。对未完成的下载续传或重试一次。 |
| 4 | 延迟到达的 `processing` 通知 | 保留终态，不再提交新的生成任务。 |

用服务商、预测任务和输出序号共同标识一次文件获取。把下载进度和任务终态分开保存。一个模型包含多个文件时，要等所有必需文件核验通过，才能把交付包记为获取成功。重复通知不应在游戏里生成第二份资产。

收到第 2 条通知后，预期为一个已完成任务、零个已获取的交付包。重试成功后，两项各为一，已验证的导入次数仍为零。再测一次文件不可用且没有重复通知的情况。下载程序应能独立重试或报告获取失败。本练习只检验本地恢复逻辑，无法判断重新提交任务会如何计费。

## 任务 ID 不等于已导入的资产

记录服务返回的原始状态、模型版本、输入哈希、应交付的文件和目标项目版本。按阶段区分传输异常、任务执行失败、链接过期、缺少文件、导入失败和质量不合格。仅凭关联编号无法确认重复提交是否会创建新任务。超时后分别核实取消和计费情况。公开日志中不要保留签名链接。

| 接口与主要证据                                                                                                                                                                                                                                                                                               | 文档规定的边界                                                                                                                                          | 建议的验收方式或未解决问题                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Replicate：[创建](https://replicate.com/docs/topics/predictions/create-a-prediction)、[保留](https://replicate.com/docs/topics/predictions/data-retention)与 [HTTP 参考](https://replicate.com/docs/reference/http)                                                                                            | 同步文件输出可能在状态仍为 processing、尚无 completed_at 或 metrics 时即可获取。API 输入/输出数据、文件及日志默认一小时后移除；被移除的输出变为 null，data_removed 标识删除情况。                            | 在到期前保存可用字节与来源记录，同时另行核对同一预测任务的终态结果。指标缺失表示未知，而非零。已过期候选仍应作为评估池中的获取失败记录。[访问与验收详情](#replicate-file-acquisition-and-terminal-accounting)。 |
| Scenario 测试版 MCP：[model_run](https://mcp.scenario.com/docs/tools/model-run)、[jobs_wait](https://mcp.scenario.com/docs/tools/jobs-wait) 与 [job_cancel](https://mcp.scenario.com/docs/tools/job-cancel)                                                                                                 | 模型模式决定参数与资产 ID 输入。model_run 最多可等待 180 秒，但未完成的响应只包含任务 ID，没有输出；dry_run 估算成本而不创建任务。job_cancel 文档仅适用于排队中的推理任务，并明确排除由 model_run 或 workflow_run 创建的任务。 | 保留返回的任务 ID，并将完成核对与初始等待分开。不要将存在取消工具表述为支持取消每一种生成任务。本次未测试实际生成、价格、退款或持久生效的取消。                                                           |
| [Meshy 文本生成 3D](https://docs.meshy.ai/en/api/text-to-3d)                                                                                                                                                                                                                                              | preview 与 refine 是独立任务；refine 使用已成功的 preview 任务 ID。失败详情与已消耗积分是任务字段。删除待处理任务会退还创建积分，删除运行中任务返回 409，删除终态任务不会额外退款。                                    | 保留两个任务 ID，并在细化失败时保存预览输出。删除并非通用的运行中取消接口；不建议将任何删除作为自动恢复步骤。                                                                            |
| [Meshy 生命周期](https://docs.meshy.ai/en/api/task-lifecycle)                                                                                                                                                                                                                                             | 轮询/网络错误不等于生成失败；客户端超时不会取消远程工作。指南说明了失败任务退款。                                                                                                        | 传输错误后应核对现有任务。本次未实际检验提交幂等性、实际费用或账户特定行为。                                                                                              |
| [Meshy 保留规则](https://docs.meshy.ai/en/api/asset-retention)                                                                                                                                                                                                                                            | 非企业 API 产物最多保留三天。签名 URL 在 expires_at 失效；重复 GET 返回同一过期时间。保留期间可用 input_task_id 避免复用已过期的模型 URL；任务移除后则需要已存储的副本。                                      | 及时归档所需格式/贴图并记录哈希。企业保留规则可能不同；下载 URL 不是持久资产标识符。该页 10 月 18 日的横幅宣布 lowpoly 将于 2026 年 10 月 30 日退役；提交时应确认所选 Meshy 模型。                     |
| [Tripo 提交](https://docs.tripo3d.ai/get-started/quick-start.html)与[任务结果](https://docs.tripo3d.ai/task-query/get-your-task-result.html)                                                                                                                                                                 | 提交返回 data.task_id。查询需要提交时的 API 密钥，即使同一账户有多个密钥也不例外。最终状态除 success 外，还包括 failure、banned、expired、cancelled 和 unknown。输出 URL 默认五分钟过期；未文档化字段不稳定。       | 跟踪不透明的凭据引用，绝不将凭据本身放入研究产物。只处理成功的轮询循环可能在失败时挂起。cancelled 状态不能确立取消端点/退款；URL 续期及底层保留规则仍未核实。                                              |
| [Rodin 快速入门](https://docs.hyper3d.ai/en/get-started/quick-start)与[下载](https://docs.hyper3d.ai/en/api-specification/download-results) | 生成响应的顶层 uuid 用作下载的 task_uuid；jobs.subscription_key 是独立的状态查询键。文档化顺序要求子任务集合非空，且全部为 Done，之后才下载；任一 Failed 子任务都阻止整体成功。HTTP201 仍可能包含 error 字段，例如 NO_SUCH_TASK 或 INVALID_REQUEST。 | 使用文件列表前检查响应体的 error，再将必需输出角色与归档文件核对。下载端点不承诺拒绝尚未完成的生成，因此可用列表或 HTTP201 本身并不足够。考虑再次付费提交前先保留诊断。 |
| [Rodin 保留政策](https://docs.hyper3d.ai/en/legal/data-retention-policy)                                                                                                                                                                                                                                  | API 输入/输出在活动系统中保留七天；下载 URL 另有有效期。                                                                                                                | 归档已验收输出；尚未确定 URL 刷新、取消及持久恢复保证。示例客户端的截止期限不是提供商 SLA。                                                                                  |
| [Luma Agents 迁移](https://docs.agents.lumalabs.ai/guides/videos/migration/)与[错误](https://docs.agents.lumalabs.ai/guides/error-handling/)                                                                                                                                                               | 当前 Agents 请求的模型/模式/状态字段不同于旧版 Dream Machine。HTTP 提交错误不同于异步 failure_code/failure_reason。遇到限流应退避；损坏/不受支持的输入需要修正。输出链接一小时后过期，检索生成记录可刷新链接。             | 保留生成 ID、X-Request-Id 和 X-API-Version。追踪不等于去重。底层保留规则及取消/退款未知。不要将旧版回调假设与此处文档规定的轮询迁移混用；研究使用限制仍需单独考虑。                                    |
| [Runway 版本控制](https://docs.dev.runwayml.com/api-details/versioning/)与[输出格式](https://docs.dev.runwayml.com/assets/outputs/)                                                                                                                                                                            | X-Runway-Version 选择按日期标识的 API 版本；/v1 不具有此作用。新版本发布后，旧 API 版本获四个月支持。输出 URL 在 API 访问后 24–48 小时内过期，其用途是供下载/存储。                                       | 保留响应的 output 数组及所选模型/版本。向后兼容的新增内容可能在没有新日期版本时出现。URL 过期不是删除/保留保证，输出权利也不能解决提供商训练或竞争性研究许可问题。                                            |
| [Scenario 生成](https://docs.scenario.com/get-started/documentation/quick-start-guide/step-3-generate-your-first-image-text-to-image)、[webhook](https://docs.scenario.com/get-started/documentation/webhooks) 与 [CDN](https://docs.scenario.com/get-started/documentation/content-delivery-network-cdn) | 显式模型 ID 与异步任务独立于交付。webhook 带有签名，应及时以 2xx 确认接收，且可重试至总计三次交付尝试；必须处理重复事件 ID 和乱序到达。资产 URL 可能过期，缩略图可能公开。                                               | 在文档规定的 30 秒内确认接收，并另行处理工作；验证事件身份、核对重复事件，并轮询关键任务以恢复遗漏或重试耗尽的交付。webhook 交付失败不等于生成失败。本研究未创建 webhook 端点、持久凭据或实时监听器。                       |

## 在引擎导入前运行本地归档检查

本例需要一个模型、一张基础色贴图和一张法线贴图。将文件复制到新目录，等全部文件写入完成，再分别计算本地文件的 SHA-256 哈希值。

将以下清单保存到同一目录，命名为 `manifest.json`。用原任务信息和刚刚计算的哈希值替换占位符。每种必需文件只列一项，路径相对于清单所在目录。另存服务返回的最终响应，清单中不写入凭据或签名链接。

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

将下面的脚本保存为 `check_archive.py`。脚本只依赖 Python 3.9 或更高版本的标准库。运行时在命令行指定必需的文件类型，这样即使有人从清单中删掉一项，检查仍会报错。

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

**核对结果。** 文件齐全且哈希值匹配时，脚本应输出 `PASS: 3 local artifact roles and byte hashes`。复制一份归档，删除副本中的法线贴图，再用副本的清单运行脚本。此时应输出 `FAIL: missing or empty file: normal`，退出码为 1。保留错误日志，优先从原任务补下载缺失的文件。重试前对照原始响应核对文件用途和模型版本。

2026 年 11 月 25 日的本地测试使用模拟文件。完整归档通过了检查。改动文件内容、使用空文件、漏填或重复填写文件类型、使用绝对路径或指向归档目录外的路径，都会导致检查失败。脚本只校验文件与清单是否一致。来源真实性、格式、贴图通道、质量、授权和引擎表现还需另行核实。

将通过检查的归档原样保存。按[资产验证流程](validation.md#1-validate-a-portable-asset-without-confusing-format-validity-with-fidelity)和[导出与导入任务单](../production/work-orders.md#1-export-an-authored-asset-import-it-and-audit-dependencies)操作，分别记录导入、保存和重启后重新打开的结果。

## Replicate 文件获取与终态核算

于 2026-10-18 核查官方滚动更新文档；未执行任何预测任务、SDK、经身份验证的请求、文件下载或 webhook。[创建指南](https://replicate.com/docs/topics/predictions/create-a-prediction)区分通过 Prefer: wait 进行的 HTTP 等待与 Cancel-After 取消截止期限。未完成的同步响应不能确立远程取消。部分 JSON 示例使用 successful，而轮询正文及[生命周期参考](https://replicate.com/docs/topics/predictions/lifecycle)使用 succeeded；canceled 和 aborted 也是文档规定的结果。不要将简化的成功/失败循环用作完整状态机。

[文件输出指南](https://replicate.com/docs/topics/predictions/output-files)将 FileOutput 默认行为归于 1.0.0 版客户端库，同时记录了可选的返回 URL 行为。Python 字节读取器/迭代器与 JavaScript 流仍需完成持久化。未核查确切的当前 SDK 或已安装 SDK。其迁移建议针对 FileOutput 移除手动 Authorization 处理，而 [HTTP 参考](https://replicate.com/docs/reference/http)讨论直接文件 URL 授权。这些涉及不同的访问路径，并不能据此认定存在矛盾；此处未厘清直接下载要求及 SDK 处理。绝不要根据通用示例向输出主机转发服务凭据。

**建议的验收方式，尚未实现：** 将每个可用输出与角色/索引、字节/哈希、预测任务/模型/版本标识及保留的输入/日志一并归档；随后单独核对执行终态与费用核算。文件句柄或仍存在的预测任务 ID 都不是持久产物。提供商时序指标不是最终账单。[保留政策](https://replicate.com/docs/topics/predictions/data-retention)区分 API 与网页预测任务；确切的保留计时起点、续期及移除后恢复仍未核实。

未来测试用例应区分处理中文件已可用、终态成功且文件已归档、数据移除后的成功、截断副本，以及同步等待到期但随后完成等情形。其中任何一种都不会自动授权再次付费提交。在选择前冻结候选字节与来源记录，将获取失败保留在分母中，并要求独立的目标引擎验收。输出权利、可复现性及端点特定费用仍未解决。

## ComfyUI：队列、执行事件与文件是独立接口

[路由文档](https://docs.comfy.org/development/comfyui-server/comms_routes)描述验证与入队；[执行消息](https://docs.comfy.org/development/comfyui-server/comms_messages)区分某个 prompt 的成功、错误与中断。executed 消息是 UI 更新，并非通用的整图成功信号。

在[已检查的服务器修订版](https://github.com/Comfy-Org/ComfyUI/blob/c06bf5f569d268b80076e5f44126f87cdf835869/server.py)中，调用者选定的 UUID 会在入队前不经重复 ID 检查而被接受。定向取消路径处理排队中/运行中的工作，并核查运行任务标识；已结束或未知 ID 返回 cancelled:false。这是源码快照，而非最低受支持版本。它不能证明外部服务请求或自定义节点会在中断时停止或退款。

[同一修订版的图像示例](https://github.com/Comfy-Org/ComfyUI/blob/c06bf5f569d268b80076e5f44126f87cdf835869/script_examples/websockets_api_example.py)通过 /view 解析历史输出描述符；二进制 WebSocket 数据是预览证据。其图像描述符并未定义所有视频/音频/自定义节点输出模式。

**建议的测试用例：** 在提交已接受后断开客户端，不重新提交而核对队列/历史记录，纳入缓存节点和失败的输出节点，并将预期输出角色与已归档字节进行比较。分别记录自定义节点与检查点修订版。重启持久性及外部副作用回滚仍未知；共享工作进程的全局中断不能替代任务范围控制。

## 几何与动画变换可能使此前工作失效

获取变换后的输出后，继续进行[可移植资产验证](validation.md#1-validate-a-portable-asset-without-confusing-format-validity-with-fidelity)、[拓扑/对应关系关卡](validation.md#4-optimize-retopologize-unwrap-and-regenerate-tangents-without-losing-correspondence)以及[动画采样/压缩关卡](validation.md#animation-sampling-and-compression)。

| 操作                                                                                                                                       | 来源限定的约束                                                                        | 建议保留的记录                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------- |
| [Tripo 纹理](https://docs.tripo3d.ai/texture/texture-model-v3-0-20250812.html)                                                             | 受支持的上游模型版本与互斥的文本/图像条件很重要。面向外观和面向几何的对齐具有不同目标。                                   | 保留父任务、纹理种子、对齐选择及实际返回的贴图集合；检查 UV 行为。               |
| [Tripo 绑定前检查](https://docs.tripo3d.ai/animation/pre-rig-check-v2-0-20250506.html)与[重定向](https://docs.tripo3d.ai/animation/retarget.html) | 几何操作可能破坏骨骼、权重和动画绑定。在绑定前检查、绑定及重定向之前完成拓扑更改。重定向支持 GLB/FBX；bake_animation 仅支持 GLB。 | 破坏性几何更改后重新绑定。在目标引擎中验证层级、根运动、接触和变形；可绑定不等于可用于生产。    |
| [Meshy 重新网格化](https://docs.meshy.ai/en/api/remesh)                                                                                       | 减面模式会覆盖目标多边形数量；请求数量不一定等于输出数量。以四边形为主不等于全四边形。                                    | 记录实际拓扑/数量及变形质量；不要覆盖原始网格。                          |
| [Meshy 重新纹理化](https://docs.meshy.ai/en/api/retexture)                                                                                    | 保留现有 UV 是可选项。多视图输入顺序及模型/设置会影响 PBR 输出。                                          | 使用一致的对象参考，保留预期 UV 布局，并检查返回贴图的角色，而非假定所有 PBR 贴图都存在。 |
| [Meshy 文本生成动作](https://docs.meshy.ai/en/api/text-to-motion)                                                                              | 模式决定输出 FBX 还是 BVH；提示词/时长限制因端点而异。                                               | 重定向并检查时序、接触和根运动。未复现供应商的速度/质量比较。                   |

## 资产库与音频制作工具

| 资源与证据                                                                                                                                                            | 重要集成边界                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| [Poly Haven API 条款](https://github.com/Poly-Haven/Public-API/blob/master/ToS.md)与 [API](https://api.polyhaven.com/)                                              | CC0 资产与 API 服务条款相互独立。当前 API 条款允许商业使用，但要求提供可识别请求来源的信息，并在应用中实时展示 API 内容时显示来源署名。该署名义务不适用于已下载或自行托管的 CC0 资产。保留资产/变体标识并检查实际文件。 |
| [ambientCG API](https://docs.ambientcg.com/api/)                                                                                                                 | 目录检索不能确立材质通道、色彩空间或目标引擎约定。显式选择变体；保留其资产 ID 与字节哈希。                                                                          |
| [Quaternius Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html)                                                            | 该页面列出 CC0 人形动画资产与多种格式；是否包含源 Blend 文件取决于版本。兼容性声明仍需经过目标骨架、根运动及循环检查。                                                        |
| [Freesound 常见问题](https://freesound.org/help/faq/)、[API](https://freesound.org/docs/api/overview.html)及[身份验证](https://freesound.org/docs/api/authentication.html) | 许可因音效而异，包含非商业条目。预览访问与原始文件下载具有不同的身份验证路径。保留署名、具体许可及上传者的 AI 使用偏好。未试听或下载任何音频。                                                |
| [Audacity 脚本](https://manual.audacityteam.org/man/scripting.html)                                                                                                | 必须启用 mod-script-pipe 并重启应用。手册对网页服务器用途提出警告，且缺少一致的命令中止机制。应将脚本视为受监督的创作操作，而非自动可取消的任务。                                        |
| [ReaScript](https://www.reaper.fm/sdk/reascript/reascript.php) 与 [REAPER 许可](https://www.reaper.fm/purchase.php)                                                 | Lua/EEL 支持为内置功能；Python 需要另行安装。项目编辑、渲染、输出验证及许可是独立检查项。未实际检验 DAW 渲染或取消行为。                                                   |
| [ElevenLabs 音效](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert)与 [ElevenCreative 条款](https://elevenlabs.io/creative-terms)               | 时长/循环控制及计费响应元数据不能确立音乐循环验收。合资格套餐的商业权利，以及对独立音效/音效库利用的限制，须按具体产品审查。                                                          |
| [OpenAI 文本转语音](https://developers.openai.com/api/docs/guides/text-to-speech)                                                                                     | 语音接口选择文本/模型/声音；指南要求披露声音由 AI 生成。感知质量、时序及声音许可仍是独立的集成问题。                                                                    |
| [Stability API 参考](https://platform.stability.ai/docs/api-reference)与[条款页](https://platform.stability.ai/docs/terms-of-service)                                  | 已检查的图像控制接口支持端点特定的图像/JSON 输出，但参考资料提取不完整。不声称已完整确定当前模式或协议；实施前应重读确切端点。                                                       |

### 测试运行时播放之前，先捕获 Wwise 创作端 SoundBank

对于  **Wwise SDK 2024.1.9.8920** ，[`ak.wwise.core.soundbank.generate`](https://www.audiokinetic.com/en/public-library/2024.1.9_8920/?id=ak_wwise_core_soundbank_generate.html\&source=SDK) 是同步调用。输入选择用户定义的 SoundBank、平台和语言。空的音库列表会生成所有用户定义音库；所有自动定义音库都会生成，不受该列表影响。缺少平台/语言列表时，默认扩展至所有平台/语言；`skipLanguages=true` 会抑制本地化 SoundBank 的生成。`writeToDisk` 默认为 false：不写入磁盘时，需订阅 `ak.wwise.core.soundbank.generated` 以获取音库结构信息和 base64 音库数据。调用结果包含生成日志，而非运行时加载或播放结果。WwiseConsole 中这些日志为空。错误严重程度影响操作完整性；致命错误会阻止完成。`clearAudioFileCache` 会清除所有平台的整个音频缓存，即使生成时只选择了较少平台也是如此。

不要将 [`ak.wwise.core.soundbank.generationDone`](https://www.audiokinetic.com/en/public-library/2024.1.9_8920/?id=ak_wwise_core_soundbank_generationdone.html\&source=SDK) 用作唯一完成信号。同版本参考说明，此通知仅在 SoundBank 已生成时发出，不能可靠地判断 `generate` 是否完成。其公布字段包括生成日志以及已弃用的 `error` 字段；文档要求调用者改为检查 `logs`。未出现已弃用的错误字段不能替代这项检查。WwiseConsole 在该通知中也返回空日志。

**建议的测试框架关卡，而非上游保证。** 生成前记录创作端版本/项目修订版，以及包含 `skipLanguages` 的显式音库/平台/语言清单。在发出不写盘请求前建立 generated 主题订阅；保留收到的载荷及其哈希，或在启用磁盘输出时核验所请求的文件。分别跟踪同步调用结果、通知及捕获输出的覆盖情况；审查诊断信息，而非将空的 WwiseConsole 日志当作通过验证。检查实际输出覆盖情况，而非假定所请求的用户音库列表就是完整生成集合。将创作端生成、捕获产物的持久化、原生音库加载及事件执行视为独立关卡。本说明既不能确立断线后的通知重放，也不能确立超时取消、重试幂等性或回滚。如果接收情况不确定，应保留证据，并在重试前检查输出。清除缓存需要单独授权其范围；它不是无害的修复开关。

**尚未实现的测试用例：** 所选用户音库加一个自动定义音库；省略语言/平台列表；不写盘生成且遗漏通知；有调用结果但未收到 `generationDone`；生成诊断；WwiseConsole 空日志行为。不能从本文档推出任何引擎集成、授权资格、再分发或可听成功的主张。

## 建议的验收与恢复边界

交付之后的下一个边界，请使用[资产验证契约](validation.md)与[导出/导入工单](../production/work-orders.md#1-export-an-authored-asset-import-it-and-audit-dependencies)；远程终态不等于导入已通过验证。

保留原件及父子衍生关系；将产物字节、格式、尺寸/时长、几何/材质/绑定属性及目标项目行为的评估与远程成功分开。在未来测试用例中纳入迟到结果、过期 URL、重复通知、空子任务集合、部分输出及过时的项目修订版。再次付费提交前，先核对尚未完成的工作。删除产物、创建凭据、接受条款或再次付费提交前，必须取得任务批准。
