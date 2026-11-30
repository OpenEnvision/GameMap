# 如何发表使用生成资产的研究

可玩的构建、补充视频和可下载的数据集会让读者接触到不同的材料。收集输入之前，先决定研究要发布哪些产物。例如，Long Wind 的致谢分别列出了代码、场景、角色和动画的来源，作者还要求部分角色与动画文件只在项目内使用。[作者的素材致谢](https://github.com/jbang2004/long-wind/blob/main/CREDITS.md)

凡是会提供给实验室以外人员的文件，都应记录来源、生成时使用的产品或权重、当次运行适用的账号条款或许可、计划如何分发，以及判断所依据的具体条文或授权。如果清单只写“AI 生成”，接手的研究者便无从核对这些决定。

## 托管服务

从采集时实际使用的服务协议查起。网页端、API 和企业账号的条款可能各不相同。分别核实上传第三方素材、内部比较、发表指标、再分发输出、将输出用于训练或评估数据等用途。记下生效日期，保存适用条款的副本。

以 Luma 为例，其 API 条款分别讨论基准结果的发表和服务输出的数据集用途。某项内部集成测试获准，并不能据此推断实验室可以公开相应数据集。其他服务也应按实验实际使用的产品核对条款。[Luma API 条款](https://lumalabs.ai/legal/api-terms-of-use)、[Meshy 条款](https://www.meshy.ai/terms-of-use)、[Runway 标准条款](https://runway.com/terms-of-use)、[Runway 企业条款](https://runway.com/enterprise-terms)

涉及合成语音时，记录说话人或声音模型、原始表演以及最终听众将如何使用音频。同一供应商提供的音乐可能适用另一份协议。在公开补充材料中收录之前，分别记录每项素材的授权。[ElevenLabs 使用政策](https://elevenlabs.io/use-policy)、[音乐条款](https://elevenlabs.io/music-terms)

材料能否复查还取决于保存方式。例如，Replicate 对 API 和网页端的推理结果规定了不同的留存方式。在仍能访问时保存有权留存的输出及其哈希值。哈希值可以核对现有副本，无法让读者还原已经丢失的资产。[Replicate 数据留存文档](https://replicate.com/docs/topics/predictions/data-retention)

## 本地代码、权重与数据

MusicGen-small 的版本化模型卡分别标明了源码与公开权重的许可。引用模型卡时标明版本，同时记录实验实际加载的权重版本。若还使用了动作数据、特定声音或参考纹理，应逐项记录来源。[MusicGen-small 模型卡](https://huggingface.co/facebook/musicgen-small/blob/4c8334b02c6ec4e8664a91979669a501ec497792/README.md)

选一个场景做一次核查。列出合作者下载项目时实际会拿到的每个文件，确认哪些允许按此用途再分发。仍待确认的文件，可在许可允许时提供替代素材或获取途径。只用合作者能够取得的材料重新打开场景，记录替换了什么，以及哪些实验结果依赖原始资产。

核对具体模型时，从研究实际使用的发行版本查起。以下资料分别说明了模型卡、许可文件和引擎仓库所涉及的对象。[TripoSR 模型卡](https://huggingface.co/stabilityai/TripoSR/blob/5b521936b01fbe1890f6f9baed0254ab6351c04a/README.md)、[Stable Audio Open 许可](https://huggingface.co/stabilityai/stable-audio-open-1.0/blob/main/LICENSE.md)、[HY-Motion 许可](https://github.com/Tencent-Hunyuan/HY-Motion-1.0/blob/master/License.txt)、[Roblox Cube 许可](https://github.com/Roblox/cube/blob/main/LICENSE)、[Piper 源码](https://github.com/OHF-Voice/piper1-gpl)
