# 社区服务分类与纯域名表交叉核对

2027-01-01 UTC。建议优先处理 AWS 中国区、国内 CDN 的优先级，以及任天堂澳新商店、Spring 与 JitPack 的开发和游戏分类。Steam 国内下载的例外有既定决策，Spotify 广告档的命中需要单独看待。以下记录**本轮社区补充之前**的观察，实际变更和验证见[维护记录](refactor-tasks.md)。

RuleMesh 是 [SukkaW/Surge 6172daf8](https://github.com/SukkaW/Surge/tree/6172daf80ac3f9a1d2dbdb9ad6b559554aa8ac62) 的下游，保留 [AGPL-3.0](../LICENSE)、[NOTICE](../NOTICE) 与原作者署名。本次基于 RuleMesh `e1118f0858a8088c9628e44923e677f64cb2e624` 的在改工作树，已含 [Sukka 部分更新](https://github.com/SukkaW/Surge/tree/a4a5e43b54e804273ed3747055bef11e12bcaef2) 和 [MetaCubeX f7d4039b](https://github.com/MetaCubeX/meta-rules-dat/tree/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite)。社区分类用于发现线索，未将任何整表并入项目。

## 来源、版本与使用边界

以下链接均指向核对的提交。文件数按各自目录下所选规则文件统计，包含没有可抽取域名的文件。列出的许可来自该版本的仓库声明，第三方汇编数据仍需逐源核对。

| 来源与范围 | 独立价值和限制 |
| --- | --- |
| [blackmatrix7 的 Surge 分类](https://github.com/blackmatrix7/ios_rule_script/tree/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge)，665 个与目录同名的主表和 19 个 `_Domain.list` | [ChinaMax 说明](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge/ChinaMax/README.md)要求两种表配合使用。[Developer 溯源](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge/Developer/README.md)直接引用 ACL4SSR，重叠不算独立佐证。[GPL v2 文本](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/LICENSE)与[研究、传播和删除声明](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/README.md)并存。 |
| [Loyalsoldier 发布表](https://github.com/Loyalsoldier/clash-rules/tree/a893f65ecee1e57651bbabe38aaff1ae9a75ec74)，direct、proxy、apple、google、icloud、private | [来源说明](https://github.com/Loyalsoldier/clash-rules/blob/1115d8c2adf5b6b8835b2a6cbefc75968ffba6d7/README.md)及[构建流程](https://github.com/Loyalsoldier/clash-rules/blob/1115d8c2adf5b6b8835b2a6cbefc75968ffba6d7/.github/workflows/run.yml)指向 v2ray-rules-dat、v2fly 等来源。有助于复核直连和代理交叉项。[仓库许可为 GPL v3 文本](https://github.com/Loyalsoldier/clash-rules/blob/1115d8c2adf5b6b8835b2a6cbefc75968ffba6d7/LICENSE)。 |
| [ACL4SSR 的 Clash/Ruleset](https://github.com/ACL4SSR/ACL4SSR/tree/a901ebd628df86146e4cea79a458b13c1c824843/Clash/Ruleset)，159 个 list | [Steam 地区说明](https://github.com/ACL4SSR/ACL4SSR/blob/a901ebd628df86146e4cea79a458b13c1c824843/Clash/Ruleset/SteamRegionCheck.list)明确指出直连会影响跨区，便于区分下载、商店和地区判定。[CC BY-SA 4.0](https://github.com/ACL4SSR/ACL4SSR/blob/a901ebd628df86146e4cea79a458b13c1c824843/LICENCE)。 |
| [Repcz 的 Loon/Rules](https://github.com/Repcz/Tool/tree/03d02a81c77d5e8cbacc12ab5c62018d492cb5d3/Loon/Rules)，70 个 list | 分开维护[国内下载](https://github.com/Repcz/Tool/blob/03d02a81c77d5e8cbacc12ab5c62018d492cb5d3/Loon/Rules/DownloadCDN_CN.list)与海外下载。根目录有 [MIT 文本](https://github.com/Repcz/Tool/blob/03d02a81c77d5e8cbacc12ab5c62018d492cb5d3/LICENSE)，[README](https://github.com/Repcz/Tool/blob/03d02a81c77d5e8cbacc12ab5c62018d492cb5d3/README.md)另有传播、商用和限时删除声明。 |
| [dler-io 的 Surge 3 Provider](https://github.com/dler-io/Rules/tree/43ba14bc6bb697b30fd36afb137777dab0d3d9d4/Surge/Surge%203/Provider)，67 个 list | [Surge 4 的配置](https://github.com/dler-io/Rules/blob/43ba14bc6bb697b30fd36afb137777dab0d3d9d4/Surge/Surge%204/Rule.conf)实际引用这些表，适合对照较短的媒体核心规则。该版[根目录](https://github.com/dler-io/Rules/tree/43ba14bc6bb697b30fd36afb137777dab0d3d9d4)未见许可文件，不据此推定可再分发。 |

## 复核口径

从上述分类抽取 `DOMAIN`、`DOMAIN-SUFFIX` 和纯域名表中的 ASCII 名称。每个后缀只取其本身作为一个样本，包括 Clash 的 `+.` 和 Surge 的前导点。小写去重，按分类分别统计。对社区表中的通配符、IP、关键词、进程等条件不生成样本。另用厂商文档给出的实际主机补查子域。

交叉检查 [Source/domainset](../Source/domainset/)、[non_ip](../Source/non_ip/) 和 [stream.ts](../Source/stream.ts)。以本地 `public/Config/Shadowrocket/{standard,advertising}.conf` 为准逐项读入其引用的非 IP 规则。两档除广告组外引用顺序相同。按精确域名、逐标签后缀、关键词和[项目通配符转换](../Build/lib/writing-strategy/singbox.ts)取首个匹配策略。未命中仅表示没有显式域名命中，后续仍可能由 IP、GEOIP 或 FINAL 决定。样本数不代表用户流量、后缀全部子域或成功率。未启动客户端、查询被测域名或测试连接。

为区分同一提交上的不同工作树，按相对路径排序，依次连接各目录内 `.conf`、`.ts` 文件的原始字节计算 SHA-256。

| 目录 | 比较时摘要 |
| --- | --- |
| `Source` | `ba75d52323f1f15257026783e8d54c7ba20ccd83056efbff35aca064fd14bd9e` |
| `public/Shadowrocket` | `65b72f418e6405ab8d1b6591a27c6b994ff7fd6bfc11e3dac64f212ce0414b3c` |
| `public/Config/Shadowrocket` | `88c6377ccbf0998478ee4f7ca1e5f5778792935b95b90faf548ac5d012505de0` |

## 有一手依据的差异

| 领域 | 比较时的结果与建议 |
| --- | --- |
| 国内云服务 | Loyalsoldier 的 [direct](https://github.com/Loyalsoldier/clash-rules/blob/a893f65ecee1e57651bbabe38aaff1ae9a75ec74/direct.txt) 有 108,610 个去重样本，标准档 108,399 个命中 china，81 个先到 downloads。[aws](../Source/domainset/aws.conf) 与 [china](../Source/domainset/china.conf) 重叠的 `.amazonaws.cn` 和 `.amazonaws.com.cn` 使 `console.amazonaws.cn`、`s3.cn-north-1.amazonaws.com.cn`、`s3.cn-northwest-1.amazonaws.com.cn` 两档均先到 downloads。[AWS 中国区手册](https://docs.amazonaws.cn/en_us/codedeploy/latest/userguide/deployments-create-console-s3.html)列出控制台及北京、宁夏的桶域名。建议让中国区子集先于 aws 进入 china，保留 `s3.us-east-1.amazonaws.com` 的下载策略。 |
| CDN | [Repcz CDN](https://github.com/Repcz/Tool/blob/03d02a81c77d5e8cbacc12ab5c62018d492cb5d3/Loon/Rules/CDN.list) 的 4,711 个样本中 4,177 个命中 downloads，另有 136 个由 developer 优先承接。[cdn-cn](../Source/domainset/cdn-cn.conf) 中的 `cf-ns.net`、`cloudflarechina.cn` 已有国内归类，但比较时先命中 [cloudflare](../Source/domainset/cloudflare.conf)。建议窄的国内 CDN 分类在宽平台前生效，检查专用服务和游戏下载仍然优先。未据域名推断节点所在地。 |
| 任天堂 | [blackmatrix7 Nintendo](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge/Nintendo/Nintendo.list) 的 125 个样本中 122 个到 games。另查 `www.nintendo.com.au`、`store.nintendo.com.au` 均只命中 global-tld，`accounts.nintendo.com` 已到 games。[澳洲官网说明](https://www.nintendo.com/au/support/articles/does-nintendo-accept-game-product-ideas/)和[澳新商店支持](https://www.nintendo.com/au/support/articles/error-code-9001-1670/)可支持补入 [nintendo](../Source/domainset/nintendo.conf)。仅凭社区清单不扩展 `nintendo.jp`、`nintendowifi.net`。 |
| 开发工具 | [ACL4SSR Developer](https://github.com/ACL4SSR/ACL4SSR/blob/a901ebd628df86146e4cea79a458b13c1c824843/Clash/Ruleset/Developer.list) 提供线索。[Spring 项目生成器](https://docs.spring.io/spring-cli/reference/ref/project/comments-on-the-approach.html)的 `start.spring.io` 和[预发布仓库](https://docs.spring.io/spring-pulsar/reference/appendix/non-ga-versions.html)的 `repo.spring.io` 均未命中，[JitPack](https://docs.jitpack.io/intro/) 的 `jitpack.io` 由 downloads 承接。建议三者按精确域名归 [developer](../Source/domainset/developer.conf)。`repo1.maven.org`、`repo.maven.apache.org` 已归 developer。 |

## 保留项和待核实项

- **Steam。** Repcz 国内下载表的 17 个样本有 12 个到 china、2 个到 microsoft、2 个到 games、1 个到 downloads。最后一个是 [steam-cn](../Source/domainset/steam-cn.conf) 的精确主机 `alibaba.cdn.steampipe.steamcontent.com`，两档都由 [game-download](../Source/domainset/game-download.conf) 的 `.steamcontent.com` 先匹配。[2026-12-02 评审](refactor-tasks.md)已约定下载优先，保留。Loyalsoldier 的 direct 与 [proxy](https://github.com/Loyalsoldier/clash-rules/blob/a893f65ecee1e57651bbabe38aaff1ae9a75ec74/proxy.txt) 还有 109 个共同样本，包括 `hoyoverse.com`，不能据 direct 单表将国际游戏服务改为直连。
- **流媒体。** [dler-io Netflix](https://github.com/dler-io/Rules/blob/43ba14bc6bb697b30fd36afb137777dab0d3d9d4/Surge/Surge%203/Provider/Media/Netflix.list) 的 7 个样本均到 netflix。[blackmatrix7 Netflix](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge/Netflix/Netflix.list) 的 32 个样本中 24 个到 netflix，含 `us-west-2.amazonaws.com` 在内的两个到 downloads。不能将整个 AWS 区域划给 Netflix。[dler-io Spotify](https://github.com/dler-io/Rules/blob/43ba14bc6bb697b30fd36afb137777dab0d3d9d4/Surge/Surge%203/Provider/Media/Spotify.list) 的 26 个样本在标准档均到 streaming。广告档先拦截 `audio-ak-spotify-com.akamaized.net` 和 `cdn-spotify-experiments.conductrics.com`，前者在 [reject 的 Spotify 段](../Source/domainset/reject.conf)与 [spotify](../Source/domainset/spotify.conf) 均有明确条目。未确认是否影响正常音频，暂不放行。
- **社交。** [blackmatrix7 Discord](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge/Discord/Discord.list) 的 29 个样本有 28 个到 social，余下 `discordapp.page.link` 命中 google。[Firebase 已公告淘汰动态链接](https://firebase.google.com/support/dynamic-links-faq)，不扩大短链接规则。[Repcz Telegram](https://github.com/Repcz/Tool/blob/03d02a81c77d5e8cbacc12ab5c62018d492cb5d3/Loon/Rules/Telegram.list) 包含 `api.mixpanel.com` 等归属不专一的主机，`telegramdownload.com` 未命中且未取得官方归属证据。保留现有边界。`cdn.discordapp.com`、`api.telegram.org` 分别已到 social 和 telegram。
- **宽表。** ChinaMax 主表仅提取到 51 个域名样本，加入[配套纯域名表](https://github.com/blackmatrix7/ios_rule_script/blob/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Surge/ChinaMax/ChinaMax_Domain.list)后共 110,478 个，标准档 105,461 个到 china，4,606 个未命中。后者缺少逐项归属证据。广告档对 Loyalsoldier direct 的 963 个样本给出了不同首命中，不能由此判定误拦，也不建议把整个国内分类移到广告与专用服务之前。
