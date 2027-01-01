# Claude 与 OpenAI 社区分流资料复核

2027-01-01 UTC。本篇补充[原有网络资料](ai-network-research-20270101.md)，用作者原稿、纯域名文件和用户记录审查分流范围。RuleMesh 继承 [SukkaW/Surge 6172daf8](https://github.com/SukkaW/Surge/tree/6172daf80ac3f9a1d2dbdb9ad6b559554aa8ac62)，下游按服务拆分策略并维护增删项。[NOTICE](../NOTICE) 另记本轮选择性采用的 Sukka 数据版本。下述计数固定在本轮社区建议落实前，最终采用结果查[本地修正](../sources/overrides.json)。

**优先补 OpenAI.fm 和一条 OpenAI 专用验证主机。** Claude Code 的主要登录、更新和内容主机均已覆盖。两条 Anthropic 租户名可作为兼容性候选，当前是否仍被客户端直接请求尚缺日志。未据此建议扩大整家 CDN、身份服务、语音中继或云平台的匹配范围。

## 四个值得单独审阅的目标

| 候选 | 社区证据和判断 |
| --- | --- |
| OpenAI 后缀 `.openai.fm` | [Maverick3a1 的逐项核查与排除表](https://github.com/Maverick3a1/Net/pull/2)指出该语音演示站。[开源应用 README](https://github.com/openai/openai-fm/blob/f8679a4a3c5cc605e80b72fa0970d4bfbb64d243/README.md#L6-L12)直接链接根域，说明其服务端调用 Realtime API。按独立产品域归类有依据，若只要求已知主机可只收根域。无需把演示站当作 Codex 或 ChatGPT Voice 的必需依赖。 |
| OpenAI 精确 `openai-api.arkoselabs.com` | [ma-wenqian](https://github.com/ma-wenqian/ai-proxy-rules/blob/b8054cd055813f9a1b04f5113eef3f0ca13022f2/rules/openai.list)、[VPSDance 认证分组](https://github.com/VPSDance/ai-proxy-rules/blob/7be6707719cebc4664fb85e4fdc6ee6762bcfa2c/data/sources/openai.yaml#L58-L71)和 [hoshinoshion 的登录说明](https://github.com/hoshinoshion/proxy-rules/blob/829955f1df90389fb67d5eedf7de41688cc7afba7efd760fb0c9153641bc6fc8/data/services/openai.txt)指向同一租户。现有 [GitHub](../Source/domainset/github.conf) 另收 `github-api.arkoselabs.com`。仅建议前一条精确规则，保留其他租户原路由。没有证据表明每次登录都会访问它。 |
| Anthropic 精确 `anthropic.auth0.com` | [jx453331958 的 OAuth 说明](https://github.com/jx453331958/proxy-rules/pull/2)、[veildawn](https://github.com/veildawn/cross-rules/blob/abdfddd16549431350aad9fa76abda6e84b47d17/mihomo/claude.list) 和 [route-kit 的匹配测试记录](https://github.com/humaux/route-kit/pull/173)均按租户主机区分。另有[作者排除整类 Auth0 的记录](https://github.com/Maverick3a1/Net/pull/2)。可以作为社区兼容项，不能用该记录证明当前 Claude Code 续期依赖它。 |
| Anthropic 精确 `anthropic.com.cdn.cloudflare.net` | [VPSDance](https://github.com/VPSDance/ai-proxy-rules/blob/7be6707719cebc4664fb85e4fdc6ee6762bcfa2c/data/providers/anthropic.yaml#L48-L56) 和 [ppmina 的更改](https://github.com/ppmina/ProxyRules/pull/2)都列了这条。只对直接看到该主机名的流量有明确增益，单有 CDN 别名不能证明浏览器将它作为请求主机。不要扩大到 `.cdn.cloudflare.net`。 |

## 原始规则的静态对照

本地底本为 `e1118f0858a8088c9628e44923e677f64cb2e624` 上的未提交工作树。读入 [MetaCubeX Anthropic](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/anthropic.list) 和 [OpenAI](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/openai.list)，将 `+.` 规范为 `.`，按分类叠加 add、扣除 remove，所得集合与工作树两份 domainset 的对称差均为空。

- [Anthropic](../Source/domainset/anthropic.conf) 原文 21 行，15 条 add 中有 12 条原样重合，新增 `anthropic.statuspage.io`、`browser-intake-us5-datadoghq.com`、`claude.googleapis.com`，合计 24 行。
- [OpenAI](../Source/domainset/openai.conf) 原文 29 行，3 条 add 中有 2 条原样重合，新增的 `cdn.openaimerge.com` 已被后缀覆盖，另删两条共享 LiveKit 后缀，合计 28 行。
- 为区分同期编辑，核查时上述 Anthropic、OpenAI、overrides 文件的 SHA-256 前 16 位依次为 `5add32722040b6be`、`6fde656ba48bab75`、`1de11fccafd62b91`。

表内为「本地同分类完整覆盖的域名规则行 / 作者域名规则行」。按[工程约定](engineering.md)逐级核对域名标签，精确项可以被父后缀覆盖，反向不成立。保留来源重复行，剔除注释、关键词、正则、进程、ASN 和 IP 行。每个作者每种服务只取一份视图，链接固定到所读提交。该比例不能衡量产品可用率。

| 作者与原文 | Anthropic | OpenAI | 差异中的主要信息 |
| --- | ---: | ---: | --- |
| v2fly | [21/21](https://github.com/v2fly/domain-list-community/blob/6b562c47662274fd1c274e0ff6add469d31e3d14/data/anthropic) | [27/29](https://github.com/v2fly/domain-list-community/blob/6b562c47662274fd1c274e0ff6add469d31e3d14/data/openai) | 仅少明确删除的两条共享 LiveKit 后缀。 |
| hoshinoshion 纯域名视图 | [21/21](https://github.com/hoshinoshion/proxy-rules/blob/829955f1df90389fb67d5eedf7de41688cc7afba7efd760fb0c9153641bc6fc8/rules/mihomo/anthropic/anthropic_domain.txt) | [24/25](https://github.com/hoshinoshion/proxy-rules/blob/829955f1df90389fb67d5eedf7de41688cc7afba7efd760fb0c9153641bc6fc8/rules/mihomo/openai/openai_domain.txt) | 与其服务源逐项比对，仅缺 OpenAI 专用 Arkose 主机。 |
| ma-wenqian | [8/10](https://github.com/ma-wenqian/ai-proxy-rules/blob/b8054cd055813f9a1b04f5113eef3f0ca13022f2/rules/claude.list) | [9/15](https://github.com/ma-wenqian/ai-proxy-rules/blob/b8054cd055813f9a1b04f5113eef3f0ca13022f2/rules/openai.list) | Claude 多两条 Segment。OpenAI 两个 CDN 名本地仅收精确项，另有认证和整家 LiveKit。 |
| xiaolai | [6/10](https://github.com/xiaolai/anthropic-claude-surge-rules-set/blob/1e88813a20eb4bb1e3c8612ea06a70e344837d22/anthropic.list) | — | [纯域名文件](https://github.com/xiaolai/anthropic-claude-surge-rules-set/blob/1e88813a20eb4bb1e3c8612ea06a70e344837d22/dist/anthropic-domains.txt)未保留匹配方式，回查[逐项说明](https://github.com/xiaolai/anthropic-claude-surge-rules-set/blob/1e88813a20eb4bb1e3c8612ea06a70e344837d22/domains.yaml)可区分 MCP 规范站、共享存储与统计主机。 |
| veildawn | [19/32](https://github.com/veildawn/cross-rules/blob/abdfddd16549431350aad9fa76abda6e84b47d17/mihomo/claude.list) | [16/18](https://github.com/veildawn/cross-rules/blob/abdfddd16549431350aad9fa76abda6e84b47d17/mihomo/ai.list) | OpenAI 仅取同名段。Claude 还含验证、客服、遥测、Ghost 和 `aiip.si`。 |
| VPSDance | [19/39](https://github.com/VPSDance/ai-proxy-rules/blob/7be6707719cebc4664fb85e4fdc6ee6762bcfa2c/rules/surge/anthropic.list) | [24/44](https://github.com/VPSDance/ai-proxy-rules/blob/7be6707719cebc4664fb85e4fdc6ee6762bcfa2c/rules/surge/openai.list) | [来源配置](https://github.com/VPSDance/ai-proxy-rules/blob/7be6707719cebc4664fb85e4fdc6ee6762bcfa2c/data/sources/anthropic.yaml)组合 xiaolai、v2fly 等，重合条目不能重复当作独立观测。 |
| blackmatrix7 | [Anthropic 3/3](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge/Anthropic/Anthropic.list) 和 [Claude 2/3](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge/Claude/Claude.list) | [10/31](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge/OpenAI/OpenAI.list) | 两份 Claude 视图有重叠。OpenAI 还覆盖支付、统计、客服等，文件内更新时间为 2025 年 6 月。 |
| ACL4SSR | [2/2](https://github.com/ACL4SSR/ACL4SSR/blob/a901ebd628df86146e4cea79a458b13c1c824843/Clash/Ruleset/Claude.list) | [5/16](https://github.com/ACL4SSR/ACL4SSR/blob/a901ebd628df86146e4cea79a458b13c1c824843/Clash/Ruleset/OpenAi.list) | Claude 只列两个后缀。OpenAI 多条共享域与关键词不能当作专用入口。 |
| LM-Firefly | [21/21](https://github.com/LM-Firefly/Rules/blob/46309c3990de5e8dfeb1a009e598dbee77cad28f/AI-Oversea/Anthropic.list) | [21/35](https://github.com/LM-Firefly/Rules/blob/46309c3990de5e8dfeb1a009e598dbee77cad28f/AI-Oversea/OpenAI.list) | 4 条云资源后缀在本地只按精确主机收录。 |

## 从实际使用记录看取舍

- **Claude Code 与桌面内容**　[itdoginfo 用户讨论](https://github.com/itdoginfo/allow-domains/issues/130)分别提到 `platform.claude.com`、`api.anthropic.com` 和 `claudeusercontent.com`。[navikt/cplt 维护者](https://github.com/navikt/cplt/blob/487f6b79e8747c2944dc1c1e19240fa667d01f40/docs/proxy.md#L427)说明了 2.1.260 版续期和插件依赖，并指出 Google Storage 太宽。[sarices 的评论](https://gist.github.com/sarices/017da597ae6b28063bbdd52693d78385?permalink_comment_id=5361203)还报告 `www.claudeusercontent.com`。这些 Claude 主机与 `downloads.claude.ai` 都在原后缀内。共享存储已有 [Google](../Source/domainset/google.conf) 分类，域名匹配不能区分桶路径。
- **Codex**　[VS Code 用户日志](https://github.com/openai/codex/issues/50430)记录了向 `chatgpt.com/backend-api/transcribe` 重复提交失败。[Android 配对记录](https://github.com/openai/codex/issues/48555)显示 `tt.chatgpt.com` 的系统链接校验异常，同时重定向仍送达应用。两者都命中 `.chatgpt.com`，无须逐条追加。不能据失败日志推断缺域名。按[进程规则作者的说明](https://github.com/hoshinoshion/proxy-rules/pull/18)，进程兜底还可能带走用户访问的第三方网站或工具，故不据此扩展默认策略。
- **语音与实时通知**　[LiveKit 用户反馈](https://github.com/v2fly/domain-list-community/issues/2415)和[实际合并的改动](https://github.com/v2fly/domain-list-community/commit/15e2285f15ef7fae1c0455ca73fbacccee8122d4)分别提供使用背景和域名范围。保留 `.chatgpt.livekit.cloud`，不恢复两条多租户后缀。[OpenAI 的非 IP 规则](../Source/non_ip/openai.conf)已保留 Azure Web PubSub 的专用前后缀，但通配符不能像 v2fly 正则那样限制尾段必须为数字。
- **跨站副作用**　[ProxyTools 作者](https://github.com/RerrentLinden/ProxyTools/issues/14)记录了从 Claude 分类移除公共验证、Datadog、客服等 19 条规则的原因。[imraywang 核心域名](https://github.com/imraywang/ai-proxy-rules/blob/026b62e760dfaff430c9a370895adf8a499fac90/surge/rulesets/ai-core.list)和[独立遥测列表](https://github.com/imraywang/ai-proxy-rules/blob/026b62e760dfaff430c9a370895adf8a499fac90/surge/rulesets/telemetry.list)表达了不同策略意图。精确收录 Datadog 也会匹配其他应用发往同一主机的请求。[v2fly 讨论](https://github.com/v2fly/domain-list-community/pull/4268)区分可选采集和旧版本线索。建议单独复核已收录的共享采集端点，避免借更新服务域名顺带更改拦截政策。
- **证据不足**　[Maverick3a1](https://github.com/Maverick3a1/Net/pull/2)记录 `anthropic-com.ghost.io` 当时返回 404，`anthropic.com.cn` 归属存疑。单次报告无法判定永久失效。其他作者列入的 MCP 规范站、第三方检测站和未经解释的域名暂不纳入。也不将 [VPSDance 明示的历史地址](https://github.com/VPSDance/ai-proxy-rules/blob/7be6707719cebc4664fb85e4fdc6ee6762bcfa2c/data/sources/openai.yaml#L43-L56)或更宽的 Anthropic ASN 覆盖范围用作入站服务网段。

## 证据边界

本次仅比较公开仓库和公开讨论，未解析或探测产品主机，未验证真实登录、语音、设备或最终出口。[策略排序](../Build/lib/client-config/routing-profile.ts)和不同客户端的匹配能力仍会影响首命中。上表是研究基线，不代表交付验收。

[ma-wenqian](https://github.com/ma-wenqian/ai-proxy-rules/blob/b8054cd055813f9a1b04f5113eef3f0ca13022f2/LICENSE)、[veildawn](https://github.com/veildawn/cross-rules/blob/abdfddd16549431350aad9fa76abda6e84b47d17/LICENSE)、[VPSDance](https://github.com/VPSDance/ai-proxy-rules/blob/7be6707719cebc4664fb85e4fdc6ee6762bcfa2c/LICENSE) 和 [v2fly](https://github.com/v2fly/domain-list-community/blob/6b562c47662274fd1c274e0ff6add469d31e3d14/LICENSE) 的固定快照附 MIT 文本，[blackmatrix7](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/LICENSE) 附 GPL v2 文本。其余资料仅作线索，公开可访问不代表已经获得再发布许可。本篇未引入整份清单、作者脚本或新同步源。实际采用时按[项目规范](engineering.md)登记单项依据，保留 [AGPL-3.0](../LICENSE)、NOTICE 与[第三方说明](../THIRD_PARTY_NOTICES.md)。
