# Claude 与 OpenAI 网络域名复核

2027-01-01 UTC。RuleMesh 继承 [SukkaW/Surge 6172daf8](https://github.com/SukkaW/Surge/tree/6172daf80ac3f9a1d2dbdb9ad6b559554aa8ac62)，下游将 Anthropic、OpenAI 分为独立策略，使用 MetaCubeX 的域名视图和[本地修正](../sources/overrides.json)。本次比较 RuleMesh `e1118f08` 与 MetaCubeX 候选 `f7d4039b`，只查公开文档、源码与规则文本。未探测域名、登录账号或实测客户端。下文建议独立于最终采纳决定。

**建议先补 Claude 的专用云入口。** 基线已覆盖 Claude 默认认证、推理、桌面内容和 ChatGPT、Codex、OpenAI API 的主要第一方主机。另有 Google Cloud 和 AWS 的 Claude 专用入口未命中 Anthropic 分类。共享验证、云存储、遥测和语音中继需要单独判断，照抄防火墙允许清单会改变其他应用的路由。

## 比较口径

从 `git show e1118f08:Source/domainset/<分类>.conf` 和同提交的 `sources/overrides.json` 读取原规则。将候选原文的 `+.` 转为 RuleMesh 的 `.`，合并原有 add 后按文本去重。裸主机只匹配自身，后缀匹配根域及逐级子域，按[工程约定](engineering.md)区分两种语义。以下计数在本轮人工调整和构建压缩之前。

| 分类 | RuleMesh 基线 | 候选原文 | 候选叠加原修正 | 与基线相比 |
| --- | ---: | ---: | ---: | --- |
| [Anthropic](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/anthropic.list) | 23 | 21 | 23 | 无增删 |
| [OpenAI](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/openai.list) | 25 | 29 | 30 | 增加 3 个后缀、2 个精确主机 |

- Anthropic 原有 14 条 add 中，候选已原样包含 12 条。只有 `anthropic.statuspage.io` 和 `browser-intake-us5-datadoghq.com` 仍由本地补足。社区归类的 `.ant.dev`、`.chatbotclaude.com` 等见[上次调查](anthropic-domains-research-20261109.md)，不能由这一归类推断为 API 必需项。
- OpenAI 原有 3 条 add 中，候选已原样包含 `.openai.org`、`o33249.ingest.us.sentry.io`。新后缀 `.openaimerge.com` 覆盖原有精确规则 `cdn.openaimerge.com`。另新增 `.openaifoundation.org`、`.searchgpt.com` 和 `o207216.ingest.sentry.io`、`o207216.ingest.us.sentry.io`。其中 [OpenAI 官方清单](https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps)只直接列出该 CDN 主机和不含 `.us` 的这条 Sentry 主机。保留重复 add 可以防范后续上游删项，当前不会增加命中范围。

## Claude、Code、Desktop 与 Cowork

| 流程 | 分类判断及证据 |
| --- | --- |
| 登录与 API | [Claude Code 网络要求](https://code.claude.com/docs/en/network-config#network-access-requirements)列出的 `api.anthropic.com`、`mcp-proxy.anthropic.com`、`claude.ai`、`claude.com`、`platform.claude.com` 和 `sso.claude.com` 均已匹配。即使用 claude.ai 账号，OAuth 令牌交换和续期也会用到平台主机。 |
| 桌面内容与 Chrome | [Desktop 清单](https://code.claude.com/docs/en/desktop#network-access-requirements)要求的六组域均有后缀规则。保留 `.claude.app`、`.claudeusercontent.com`、`.claudemcpcontent.com` 可覆盖动态预览、Artifact、Chrome 桥和 MCP 组件。启用组织 IP 白名单时应核对 `bridge.claudeusercontent.com` 与登录、API 的实际出口。 |
| 更新与插件 | [CLI 网络清单](https://code.claude.com/docs/en/network-config#network-access-requirements)说明原生更新从 2.1.116 起使用 `downloads.claude.ai`，早期版本使用 Google Storage，插件元数据仍会访问后者。[桌面防火墙文档](https://claude.com/docs/third-party/claude-desktop/firewall)还列出可选的 `releases.claude.com`。两处 Claude 主机均已匹配。 |
| Cowork | [企业管理员指南](https://academy.claude.com/tutorials/claude-cowork-enterprise-administrator-guide)区分本机与云端执行。[团队及企业网络设置](https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans)针对新会话中的代码执行，另行处理 Web Fetch、搜索、Artifact 和 MCP。用户连接的第三方工具、包仓库和访问的网站不宜一并分给 Anthropic。 |

[Anthropic 的 API 网络文档](https://platform.claude.com/docs/en/api/ip-addresses)和[桌面第三方部署文档](https://claude.com/docs/third-party/claude-desktop/firewall)交叉确认两类独立入口，适合按精确主机维护。

- **Google Cloud** 仅补 `claude.googleapis.com`。[Google Cloud 两种接入方式](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/overview)中，Anthropic 托管方式使用这一专用网关。普通 `aiplatform.googleapis.com`、区域 AI Platform、OAuth 和 STS 涉及多个服务。
- **AWS** 按 `aws-external-anthropic.{region}.api.aws` 展开精确主机，例如 `aws-external-anthropic.us-west-2.api.aws`。[Anthropic 平台指南](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws)说明支持所有 AWS 商业区，工作区绑定区域。[AWS 区域表](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html)本次列出 34 个普通账户区域，不含中国和 GovCloud 分区。不要将占位符写成域名，也不要收录整个 `.api.aws` 或 [Bedrock 共享入口](https://docs.aws.amazon.com/claude-platform/latest/userguide/cpa-vs-bedrock.html)。同一主机名在启用 PrivateLink 私有 DNS 的 VPC 内可以指向私有端点，使用此类部署时需优先保留内网路径。

## ChatGPT、Codex 与 OpenAI API

- [OpenAI 网络要求](https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps)中的登录、前端、上传及统计域分别落在 `.openai.com`、`.chatgpt.com`、`.oaistatic.com`、`.oaiusercontent.com`、`.oaistatsig.com` 和前述 CDN 规则。ChatGPT 通知使用 `ws.chatgpt.com`，Codex 流式请求使用 `chatgpt.com`。两者还要求代理允许 TCP 443 上的 WebSocket 升级。
- Codex 官方源码 `cfbdbdcc` 的 [ChatGPT 基址](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/codex-rs/model-provider/src/chatgpt_base_url.rs#L6-L7)、[登录入口](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/codex-rs/login/src/server.rs#L80)和[令牌刷新](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/codex-rs/login/src/auth/manager.rs#L261-L262)分别使用已覆盖的 ChatGPT 主域、政府版子域和 `auth.openai.com`。[Google 部署](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/codex-rs/model-provider/src/gcp/mod.rs#L266)依靠路径标识 OpenAI，不能把整台 Google API 主机归给 OpenAI。
- [API 请求地址](https://developers.openai.com/api/docs/guides/ip-allowlist) `api.openai.com` 已匹配。[OpenAI 发布的出站网段](https://developers.openai.com/api/docs/guides/ip-addresses)描述从 OpenAI 到外部服务的流量，不能用于推导 API 目的地址。[ChatGPT 语音清单](https://openai.com/chatgpt-voice.json)仅服务于 Voice，官方首选 UDP 3478，可回退 TCP 443。
- [MetaCubeX classical 原文](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/classical/openai.list)仍有按名称模式匹配 ChatGPT Azure Web PubSub 主机的正则，纯域名视图没有该项。保留这一已知范围差异，避免扩大为 `.webpubsub.azure.com`。
- [Sora 原入口](https://openai.com/index/sora-is-here/)对应的网页和应用已于 2026-04-26 停服，API 于 2026-09-24 停服，见[停服说明](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation)。`.sora.com` 可标为历史生态，停服本身不能证明域名已失效或易主。

## 共享主机与实际优先级

- **验证与登录**　[Claude Desktop](https://code.claude.com/docs/en/desktop#network-access-requirements) 与 [ChatGPT](https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps) 同时列出 `challenges.cloudflare.com`。即便精确匹配，仍无法判断请求由哪家发起。hCaptcha、WorkOS、Intercom、Stripe、SendGrid 等也不应由单一服务接管。
- **遥测**　[Datadog 日志入口](https://docs.datadoghq.com/api/latest/logs/send-logs/)和[浏览器采集入口](https://docs.datadoghq.com/agent/guide/private-link/)供多租户使用。Claude Code 的两个 US5 精确项属于可选遥测。OpenAI 清单列出 `rum.browser-intake-datadoghq.com`，现有裸主机 `browser-intake-datadoghq.com` 无法匹配它，后者也见于 [Claude Desktop 第三方部署](https://claude.com/docs/third-party/claude-desktop/firewall)。不建议为此增加共享后缀。该部署文档还说明自 18.19841.0 起崩溃和错误上报转向 `claude.ai`，原 Sentry 主机只能作为旧版或社区兼容线索。
- **语音**　[LiveKit 防火墙指南](https://docs.livekit.io/deploy/admin/firewall/)说明 `.turn.livekit.cloud` 与 `.host.livekit.cloud` 承载多租户 TURN 流量。建议保留社区限定的 `.chatgpt.livekit.cloud`，单独审议是否移除两条宽规则。若收窄，需同步检查 [ai-other](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/category-ai-chat-!cn.list) 中的相同规则，只有域名清单无法证明调整后的通话质量。
- **顺序**　按[策略排序](../Build/lib/client-config/routing-profile.ts)，独立 AI 组先于通用 AI 和平台组。启用广告档时，[广告源](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/category-ads-all.list)中的四个 OpenAI Sentry 主机和裸主机 `browser-intake-datadoghq.com` 会先进入广告策略。仅查看服务订阅无法确定完整配置中的最终出口。
