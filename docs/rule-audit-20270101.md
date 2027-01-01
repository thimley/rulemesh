# RuleMesh 全量规则核查与订阅说明

2027-01-01 UTC。版本基线为 `e1118f08` 加上同日[国内域名修订](domestic-domains-20270101.md)。本轮保留 [SukkaW/Surge 6172daf8](https://github.com/SukkaW/Surge/tree/6172daf80ac3f9a1d2dbdb9ad6b559554aa8ac62) 的构建链，选择性吸收 [a4a5e43b](https://github.com/SukkaW/Surge/tree/a4a5e43b54e804273ed3747055bef11e12bcaef2/Source) 的规则变化。本文的分类顺序、来源和检查结果更新了此前国内专项研究中的相应结论。原研究记录保留其当时的测量值。

## 发布候选的后续变化

下方 57 类表格记录首轮审查。后续基于[社区 AI 资料](community-ai-20270101.md)、[跨服务资料](community-services-20270101.md)与[中国 IP 算法说明](china-ip-20270101.md)更新。当前共 58 类，新增 AWS 中国区数据源，调整国内 CDN 顺序，补 14 条可追溯修正。原 56 类加上 games-cn 和 aws-cn，有 42 类源内容变化，合计 +821 / −424。当前四端同类核对结果为 16,659/16,663（56 个同名 v2fly 类别，不计 30 条正则，差额仍为共享 LiveKit 两项各重复两次）。国内规则的完整订阅为 `domainset/china-full`，旧 `domainset/china` 保留兼容范围。具体顺序见[配置迁移](domestic-domains-20270101.md#配置迁移)。

## 订阅与分流

四端的标准与广告配置已经引用新增资源。自配订阅请核对下表，按列出的分类选择原有策略，遵守[策略顺序](../Build/lib/client-config/routing-profile.ts)。仅更新域名列表会遗漏专用主机模式和 IP 规则。

| 分类 | 资源与顺序 | 审查依据 |
| --- | --- | --- |
| Anthropic | `domainset/anthropic`、`non_ip/anthropic` 先于 Google 与 AWS，`ip/anthropic.no-resolve` 在已有地址阶段先于通用 AI | [官方网络说明](https://platform.claude.com/docs/en/api/ip-addresses)列出 Google Cloud 托管网关、AWS 地区入口和两个 IPv4、一个 IPv6 入站前缀。未导入用于回调、Webhook、浏览器或已退役的出站地址。PrivateLink 用户应优先配置自己的内网路径。 |
| OpenAI | `domainset/openai`、`non_ip/openai` 先于 Microsoft，`ip/openai-api.no-resolve` 与 `ip/openai.no-resolve` 先于通用 AI | [ChatGPT 与 Codex 网络说明](https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps)和 [Voice 数据](https://openai.com/chatgpt-voice.json)。专用 Voice 与原 AI 订阅现在共用一次下载，目的地址不限定端口。API 的四条手工 DNS 观测保持独立。 |
| Copilot、Gemini、Cursor、Grok | 除域名表外，Copilot 报表回退还使用 `non_ip/copilot`。服务组先于平台 | 核对了 GitHub 推送、报告、企业模型端点、文件同步和新登录入口，详见[官方清单对照](platform-network-research-20270101.md)。 |
| 开发工具 | `non_ip/github` 与 `non_ip/developer` 归 developer，先于下载、Azure 和 AWS | [GitHub Meta](https://api.github.com/meta) 公布的 Actions 和 Packages 存储主机、[ECR 注册表](https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html)、Gradle、Maven、pnpm、JetBrains 和 Docker 的专用入口。 |
| 流媒体与游戏 | `non_ip/netflix` 跟随 Netflix。服务专属及下载规则之后，`domainset/games-cn` 先于 `domainset/games` | [Netflix 的来源模式](https://github.com/v2fly/domain-list-community/blob/6b562c47662274fd1c274e0ff6add469d31e3d14/data/netflix)；[国内游戏分类](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/category-games-cn.list)的 314 条全部也在通用游戏表里，需分别排序。 |
| 系统服务、云盘与消息 | 维持原有 Apple Intelligence、Microsoft、Google、Telegram 分组 | 对照 [Apple](https://support.apple.com/en-us/101555)、[Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges)、[OneDrive](https://learn.microsoft.com/en-us/sharepoint/required-urls-and-ports)、[Firebase](https://firebase.google.com/docs/cloud-messaging/network-configuration) 和 [Telegram](https://core.telegram.org/resources/cidr.txt)。共享证书验证服务不随应用归组。 |

[AI 专项研究](ai-network-research-20270101.md)记录了登录、Claude Code、Desktop、Cowork、API、WebSocket、语音和第三方依赖的逐项证据。实际生成采用 AWS 地区主机模式，避免手写逐区清单。域名通配符不能严格限制某段只能是区域编号或数字，ChatGPT PubSub 仅匹配指定资源前缀与 Azure 服务后缀。这类模式均通过原生回环验证代表样本，不能据此断言所有云端主机的归属。

## 数据与更新责任

- [同步登记](../sources/registry.json)统一固定 [MetaCubeX f7d4039b](https://github.com/MetaCubeX/meta-rules-dat/tree/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite)，原有 56 类中 33 类上游内容变化。加入有依据的[本地修正](../sources/overrides.json)和 games-cn 后，57 类中 40 类内容变化，源条目增加 781、删除 424。计数忽略版本头，跨类别重复计入，同一主机精确与后缀转换计作增删各一。后续由每日候选 PR 更新。
- [维护登记](../sources/maintained.json)列出 40 份继承源、10 份固定快照和 8 份自维护源。对照采用提交和最新 Sukka 的同路径规则，更新 CDN、下载、国内供应商、部分拦截、云盘和开发服务。保留本地 AI、Microsoft 和拦截取舍，未引入上游个人偏好文件、对整个站点的个人封禁或泛化 OpenAI 关键词。两个变更的 SukkaLab 快照为 [global](https://github.com/SukkaLab/ruleset.skk.moe/blob/a268a44991986b73a54831fbe9841b95b97702fc/List/non_ip/global.conf) 与 [download](https://github.com/SukkaLab/ruleset.skk.moe/blob/a268a44991986b73a54831fbe9841b95b97702fc/List/domainset/download.conf)。LAN 域名与 IP、Apple CN、游戏分发、国际非域名条件对照后保持不变。
- GitHub 存储主机按官方 `domains.actions` 和 `domains.packages` 中无通配符、以 `.blob.core.windows.net` 结尾的主机排序去重，分别为 140 和 4 项。固定快照记录响应 SHA-256，更新时重新提取并复核，不推断编号空档。微软世界版端点表按服务用途筛选，未将其中的共享 CDN、证书机构或所有租户归给单个应用。
- 原 ChatGPT Voice 快照只有 23 条。官方 2026-12-11 文件 SHA-256 为 `dc02a63459b8ecec042ce70e90a2470424103901cdae97b73cd2ec35e55dddcf`，本次 859 个单地址经合并得到 853 条 CIDR。四端展开后的地址集合分别与官方一致。构建清单记录实际输入。Google Public DNS 与 Cloudflare DoH 的 API A/AAAA 观测仍与原四个地址一致，无法证明地址独占。Telegram CIDR 原始字节哈希与固定快照一致，动态配置从有效响应生成，过期备用响应未采用。
- China IP 当时因覆盖显著收缩暂缓更新。后续已核对作者讨论、分类算法与独立 BGP 集合，采用新快照。见 [China IP 更新](china-ip-20270101.md)。
- 移除把全体 LiveKit TURN 和 host 服务专属于 OpenAI 或 AI 的两条后缀，在两个分类同步生效。[LiveKit 官方](https://docs.livekit.io/deploy/admin/firewall/)说明这些中继服务多租户。保留 ChatGPT 专有后缀和官方 Voice 地址，未能归属的中继由后续规则决定。还移除把整个 Akamai EdgeSuite、UserVoice 归 Microsoft 直连的条件。广告档仍优先拒绝，包括 OpenAI 样本中 6 个遥测或调查主机。
- 保留现有四端策略选择和兜底。标准档下，6,987 个 v2fly CN 探针中 6,935 个命中 china，48 个命中下载、3 个命中特殊直连、1 个命中明确的 global 服务。抖音两档均为 71/71。原 867 组标准档策略中 17 个由游戏改为国内，`steamserver.net` 随 Steam CN 上游调整回到游戏策略。广告档另有新增拦截。国际游戏及专属下载仍保留优先级。

## 分类核查表

按 [v2fly 6b562c47](https://github.com/v2fly/domain-list-community/tree/6b562c47662274fd1c274e0ff6add469d31e3d14) 的官方导出器展开和同步表路径同名的 55 类。用 `go run . -exportlists=<逗号分隔的分类名>` 获取 domain 和 full，分别验证根主机及子域范围、精确主机。比较四种交付格式的同名域名表，并按 Shadowrocket 配置顺序检查域名、关键词和通配符的实际首命中。跨类重复计数，未把 28 条来源正则当作普通域名。v2fly 与 MetaCubeX 有共同上游，数据一致不能证明覆盖完整。biliintl 与 steam@cn 没有同名导出，采用自身条目复核首命中，表中以“—”标记。

“标准首命中”仅列前两位策略及数量，其他策略显示余数。none 表示域名阶段未命中，后续 IP 和默认策略尚未执行。广告分类只列广告档结果。版本头变化不计入源增删。核对样本中仅共享 LiveKit 的两项在两个分类被有意排除。

| 分类 | 旧源 | 新源 | 增 / 删 | 四端同类命中 / v2fly | 标准首命中 |
| --- | ---: | ---: | ---: | ---: | --- |
| advertising | 902 | 905 | +22 / −19 | 905 / 905 | 广告档 advertising 905 |
| ai-other | 189 | 255 | +77 / −11 | 255 / 257 | ai-other 108、gemini 64、其余 85 |
| anthropic | 23 | 24 | +1 / −0 | 21 / 21 | anthropic 21 |
| apple | 1790 | 1669 | +19 / −140 | 1669 / 1669 | apple 1620、developer 44、其余 5 |
| apple-intelligence | 5 | 6 | +1 / −0 | 5 / 5 | ai-other 5 |
| apple-music | 18 | 19 | +1 / −0 | 19 / 19 | apple 19 |
| apple-tv | 8 | 8 | +0 / −0 | 8 / 8 | apple 8 |
| aws | 77 | 77 | +0 / −0 | 77 / 77 | downloads 77 |
| bilibili | 53 | 53 | +0 / −0 | 53 / 53 | china 51、streaming 2 |
| bilibili-intl | 11 | 11 | +0 / −0 | — | streaming 11 |
| cdn-cn | 93 | 99 | +6 / −0 | 99 / 99 | china 80、downloads 19 |
| cdn-global | 195 | 197 | +2 / −0 | 197 / 197 | downloads 197 |
| china | 108691 | 108691 | +0 / −0 | 6987 / 6987 | china 6935、downloads 48、其余 4 |
| cloudflare | 76 | 76 | +0 / −0 | 76 / 76 | downloads 76 |
| copilot | 10 | 20 | +10 / −0 | 7 / 7 | copilot 7 |
| cursor | 4 | 9 | +5 / −0 | 5 / 5 | cursor 5 |
| developer | 666 | 724 | +83 / −25 | 719 / 719 | developer 664、meta 44、其余 11 |
| digitalocean | 6 | 6 | +0 / −0 | 6 / 6 | downloads 6 |
| discord | 28 | 28 | +0 / −0 | 28 / 28 | social 28 |
| disney | 224 | 222 | +0 / −2 | 222 / 222 | streaming 222 |
| docker | 6 | 7 | +1 / −0 | 6 / 6 | developer 6 |
| epic-games | 30 | 30 | +0 / −0 | 30 / 30 | games 28、downloads 2 |
| facebook | 397 | 397 | +0 / −0 | 397 / 397 | meta 397 |
| games | 1123 | 1220 | +104 / −7 | 1220 / 1220 | games 864、china 330、其余 26 |
| games-cn | 0 | 314 | +314 / −0 | 314 / 314 | china 314 |
| gemini | 50 | 68 | +27 / −9 | 64 / 64 | gemini 64 |
| github | 65 | 44 | +1 / −22 | 44 / 44 | developer 39、copilot 5 |
| gitlab | 5 | 5 | +0 / −0 | 5 / 5 | developer 5 |
| google | 1075 | 986 | +22 / −111 | 986 / 986 | google 751、youtube 188、其余 47 |
| google-fcm | 12 | 14 | +2 / −0 | 12 / 12 | google 12 |
| hbo | 65 | 66 | +1 / −0 | 66 / 66 | streaming 66 |
| icloud | 53 | 53 | +2 / −2 | 53 / 53 | apple 52、china 1 |
| instagram | 74 | 74 | +0 / −0 | 74 / 74 | meta 74 |
| jetbrains | 24 | 26 | +2 / −0 | 24 / 24 | developer 22、ai-other 2 |
| meta | 556 | 556 | +1 / −1 | 556 / 556 | meta 556 |
| microsoft | 747 | 719 | +22 / −50 | 714 / 714 | microsoft 560、developer 104、其余 50 |
| netflix | 24 | 24 | +1 / −1 | 24 / 24 | netflix 24 |
| nintendo | 124 | 124 | +0 / −0 | 124 / 124 | games 124 |
| npm | 3 | 3 | +0 / −0 | 3 / 3 | developer 3 |
| onedrive | 16 | 15 | +10 / −11 | 11 / 11 | microsoft 11 |
| openai | 25 | 28 | +5 / −2 | 27 / 29 | openai 27、none 2 |
| perplexity | 5 | 5 | +0 / −0 | 5 / 5 | perplexity 5 |
| playstation | 4 | 5 | +1 / −0 | 5 / 5 | games 5 |
| primevideo | 23 | 24 | +1 / −0 | 24 / 24 | streaming 24 |
| python | 6 | 6 | +0 / −0 | 6 / 6 | developer 6 |
| reddit | 12 | 13 | +1 / −0 | 13 / 13 | social 13 |
| spotify | 28 | 28 | +1 / −1 | 28 / 28 | streaming 28 |
| steam | 60 | 61 | +1 / −0 | 61 / 61 | games 35、china 16、其余 10 |
| steam-cn | 19 | 17 | +0 / −2 | — | china 16、downloads 1 |
| telegram | 21 | 22 | +1 / −0 | 22 / 22 | telegram 22 |
| tiktok | 37 | 44 | +7 / −0 | 44 / 44 | streaming 44 |
| twitch | 34 | 35 | +1 / −0 | 35 / 35 | streaming 35 |
| twitter | 24 | 26 | +2 / −0 | 26 / 26 | x 26 |
| whatsapp | 11 | 11 | +0 / −0 | 11 / 11 | meta 11 |
| xai | 5 | 7 | +2 / −0 | 5 / 5 | grok 5 |
| xbox | 45 | 42 | +0 / −3 | 42 / 42 | games 42 |
| youtube | 178 | 194 | +21 / −5 | 194 / 194 | youtube 194 |
