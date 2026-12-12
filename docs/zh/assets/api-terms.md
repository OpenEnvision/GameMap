# 生成资产发布前的授权核查

为游戏构建、演示视频和数据集分别列出交付文件。同一项目的几种发布方式，读者能拿到的素材可能不同。例如，[Long Wind 的署名文件](https://github.com/jbang2004/long-wind/blob/main/CREDITS.md)分别列出代码、场景、角色和动画的来源，作者还要求部分角色和动画文件仅在该项目内使用。

| 逐项核对 | 记录内容 |
| --- | --- |
| 文件来源 | 原文件、创作者、产品或模型权重版本，以及生成时使用的账号 |
| 预期用途 | 上传到服务、内部测试、发表测量结果、随游戏分发或收入数据集 |
| 发布依据 | 适用的协议或授权、生效日期、具体条款和留存副本 |
| 尚未确认的用途 | 暂缓分发的文件、允许使用的替代品或原文件获取说明 |

## 追踪一段音乐在三个发布包中的去向

假设游戏使用一段生成的八秒胜利音乐，团队还准备发布预告片和可复现实验的演示包。[这一版本的 MusicGen-small 模型卡](https://huggingface.co/facebook/musicgen-small/blob/4c8334b02c6ec4e8664a91979669a501ec497792/README.md)分别列出代码采用 MIT、模型权重采用 CC-BY-NC 4.0。单凭这两项信息无法判断成品录音可以怎样使用。每种交付物都要单独记录审核结果。

| 交付物 | 在导出包中核查 | 用途尚未核清时怎样处理 |
| --- | --- | --- |
| 可玩游戏 | 收录音乐的音频库、混音源文件和生成时使用的参考音频 | 换用已确认可用的录音，重新构建音频库并触发胜利事件。 |
| 预告片 | 最终音轨，包括已经混入游戏实录的背景音乐 | 静音或替换所有受影响片段，重新导出后完整听一遍。 |
| 复现演示包 | 脚本、下载的权重、缓存和随包提供的示例输入 | 移除未核清的文件。说明本地运行还需要什么，以及哪些结果仅凭这个包无法复现。 |

在全新安装的游戏中复查替换效果。本例触发两次胜利和一次失败，每次胜利应播放一次新音乐，失败时不应播放。预告片另行试听。播放测试只能验证替换是否生效，每项发布决定还应保留相应的授权依据。

## 托管服务

先核对采集时所用渠道的协议。例如，[Luma API 条款](https://lumalabs.ai/legal/api-terms-of-use)分别规定了公布基准结果和将输出纳入数据集的条件。对照实际使用的产品条款逐项检查计划用途，包括上传第三方素材和用于训练。可参阅 [Meshy 条款](https://www.meshy.ai/terms-of-use)、[Runway 标准条款](https://runway.com/terms-of-use)和[企业条款](https://runway.com/enterprise-terms)。

合成语音需记录原始表演、说话人或语音模型，以及音频将面向哪些听众。即使音乐和语音来自同一家服务，也要单独核对音乐授权。参见 [ElevenLabs 使用政策](https://elevenlabs.io/use-policy)和[音乐条款](https://elevenlabs.io/music-terms)。

在访问期限内保存获准留存的文件及其哈希值。哈希值可用于核对副本，前提是文件仍可获取。[Replicate 保留政策](https://replicate.com/docs/topics/predictions/data-retention)分别说明了 API 和网页端的处理方式。

## 本地代码、权重与数据

分别核对项目使用的源码和实际加载的模型权重。例如，[MusicGen-small 模型卡](https://huggingface.co/facebook/musicgen-small/blob/4c8334b02c6ec4e8664a91979669a501ec497792/README.md)为两者列出了不同许可。记录各项依赖的确切版本，包括动作数据、语音和参考贴图。

查阅与实验版本对应的文件，例如 [TripoSR 模型卡](https://huggingface.co/stabilityai/TripoSR/blob/5b521936b01fbe1890f6f9baed0254ab6351c04a/README.md)、[Stable Audio Open 许可](https://huggingface.co/stabilityai/stable-audio-open-1.0/blob/main/LICENSE.md)、[HY-Motion 许可](https://github.com/Tencent-Hunyuan/HY-Motion-1.0/blob/master/License.txt)、[Roblox Cube 许可](https://github.com/Roblox/cube/blob/main/LICENSE)和 [Piper 源码](https://github.com/OHF-Voice/piper1-gpl)。

**验证发布包。** 只用接收方能够取得的文件重新打开一个场景。记录缺少的依赖、每一处替换，以及哪些实验结果依赖原始资产。授权尚未明确的文件先不纳入发布包。
