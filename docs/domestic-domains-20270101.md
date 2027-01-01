# 国内域名覆盖与策略审查

后续[全量核查](rule-audit-20270101.md)已统一固定 57 个分类，更新国内供应商和国服游戏顺序。下文保留这之前的专项测量。[社区复审](community-services-20270101.md)后增至 58 个分类，迁移方法已更新。

2027-01-01 UTC，工作区基线 `e1118f08`。RuleMesh 继承 [SukkaW/Surge 的 6172daf8](https://github.com/SukkaW/Surge/tree/6172daf80ac3f9a1d2dbdb9ad6b559554aa8ac62)，本次修改国内域名生成、国际域名分层、DNS 绑定及交集审查。

## 来源与测量

基线的 `Source/domainset/china.conf` 来自 [SukkaLab 的固定快照](https://github.com/SukkaLab/ruleset.skk.moe/blob/fb2480119a3dd21e5f95f7eabf1ff98988e32289/List/non_ip/domestic.conf)。将它与本地改动前 Shadowrocket 的 `non_ip/domestic.conf` 比较，去除注释和 RuleMesh 标识后，841 个后缀和 26 个精确主机完全相同。另有一个通配符和三个 User-Agent 也在旧 `non_ip/china` 中重复。

使用 [v2fly 固定提交](https://github.com/v2fly/domain-list-community/tree/6b562c47662274fd1c274e0ff6add469d31e3d14) 的官方导出器，在其仓库运行 `go run . -exportlists=cn,douyin` 展开引用、属性和去重。[CN](https://github.com/v2fly/domain-list-community/blob/6b562c47662274fd1c274e0ff6add469d31e3d14/data/cn) 得到 6,943 个 domain、44 个 full 和 3 个 regexp。取 domain 的根主机及 full 的精确主机作为探针，单独列出 [Douyin](https://github.com/v2fly/domain-list-community/blob/6b562c47662274fd1c274e0ff6add469d31e3d14/data/douyin) 的 71 个主机。每个探针按精确或点分标签后缀匹配，不解析 IP，不推断任意子域或正则的完整等价性。

| 数据集 | 唯一域名条件 | 原国内 867 | v2fly CN 6,987 | Douyin 71 |
| --- | ---: | ---: | ---: | ---: |
| 原 Sukka 国内集 | 867 | 867 | 1,021 | 13 |
| [MetaCubeX 原公共提交](https://github.com/MetaCubeX/meta-rules-dat/blob/83c8208bdfae92b1caaa29745f51f233b6f1847e/geo/geosite/cn.list) | 111,595 | 818 | 6,550 | 71 |
| [MetaCubeX 本次采用](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/cn.list) | 108,691 | 842 | 6,987 | 71 |
| v2fly CN 域名部分 | 6,987 | 751 | 6,987 | 71 |
| RuleMesh 合并产物 | 108,223 | 867 | 6,987 | 71 |

旧 MetaCubeX 提交包含 `+.ms`、`+.full` 等宽后缀。采用版本移除了这两项，并提供了精确域名，仍保留 49 个顶级后缀。原始文件 SHA-256 为 `409a3c3fe197ad6ef2907c97685bc4afe20b1dbfae418a8317744af927a5134a`。108,733 行去重后为 108,648 个后缀和 43 个精确主机。MetaCubeX 与 v2fly 共享部分来源，v2fly 用于复核，未再引入一条同步链。两者都未覆盖全部 Sukka 条件，因此保留原始维护数据。

## 维护与审查

- `Source/domainset/china.conf` 由 [registry](../sources/registry.json) 登记的 MetaCubeX `geo/geosite/cn.list` 生成。以 `+.` 开头的项转为后缀，裸主机保持精确。临时单项 revision 只用于本次独立引入 CN，`sync:verify` 按各项有效提交核验。下次常规全量同步解析同一候选提交，移除单项 revision，重新应用 [overrides](../sources/overrides.json) 并走现有每日候选 PR。
- 修改继承规则仍使用 `Source/non_ip/domestic*`。国内任务从同一批数据生成独立兼容订阅、合并域名集和非域名集条件。原有 FileOutput trie 负责去重，包含子域的父项可覆盖更窄条件。删除上游单项不会取消其他来源或更宽后缀的匹配。
- `pnpm run sync` 只检查候选，返回 2 表示有差异。用 `pnpm run sync -- --write` 写候选后检查源文件 diff，运行 `pnpm run sync:verify`、`pnpm build` 和 `PUBLIC_DIR=public pnpm acceptance`。CI 对比已发布树，摘要列出域名增删、顶级后缀变化和各策略交集增删。完整行差异在 generated-diff 的 patch 中。重点审查新宽后缀、精确变后缀、删除和策略变化，再决定是否合并。
- `public/Internal/domestic-conflicts.tsv` 逐项列出广告档所有非国内策略与各国内分类的交集，含地区特例与合并集。使用 Shadowrocket 输出，以便同时观察动态来源与非 IP 条件。精确和后缀双向比较，关键词和通配符仅报告可由现有主机名证明的命中。priority 表示两者之间谁先匹配，other 指该行的另一策略。一个主机可出现在多行，广告类只在广告档优先。不同客户端的能力差异、URL、进程和 IP 条件不由此表裁定。

## 配置迁移

完整配置按拒绝（广告档）、局域网及特殊直连、服务与平台、国内特例、明确的国际服务、合并国内分类、国际顶级后缀、IP 的顺序匹配。地区服务等细分类仍在各自平台之前。保留原有 GEOIP、FINAL、MATCH 和 final 设置。

自配订阅应同时更新规则和配置，避免旧顺序使大范围后缀抢先。把旧 `domainset/global` 拆为国内分类之前的 `domainset/global-services` 和之后的 `domainset/global-tld`，原 `non_ip/global` 保留在前。国内分类使用 `domainset/china-full` 与 `non_ip/china`。在 AWS、Cloudflare 和通用游戏之前分别放置 `aws-cn`、`cdn-cn` 和 `games-cn`。旧 `domainset/china`、`non_ip/domestic`、`non_ip/domestic_cdn` 和 `domainset/global` 保留为独立订阅。只刷新旧 domestic 订阅不会得到全量 CN。不要移除 `ip/domestic`。

- Shadowrocket 沿用 `dns-direct-system = true`。自配为 false 时不会自动跟随直连策略使用系统 DNS。
- Surge 的 [Host 绑定](https://manual.nssurge.com/dns/local-dns-mapping.html) 与 Rule 使用相同的域名规则 URL 和顺序。用户原有映射优先，国内与局域网使用系统 DNS，其他规则使用底稿的加密 DNS 或普通 DNS。代理请求默认由远端解析。
- Mihomo 的 [nameserver-policy](https://wiki.metacubex.one/config/dns/) 和 sing-box 的 [DNS rules](https://github.com/SagerNet/sing-box/blob/v1.14.3/docs/configuration/dns/rule.md) 复用流量规则标签并保持顺序。国内使用系统解析，其他分类使用底稿的 nameserver 或默认 DNS。空底稿模板两侧均为本机解析，不强加新的公共 DNS。sing-box 国内直连出站还单独绑定本机解析器。已有 DNS 规则优先，底稿显式关闭 DNS 或客户端手工更改出口时需核对实际行为。
- Sukka 专用 DNS 模块仍是可选的按供应商映射，资源改为引用同一 RuleMesh 站点。完整配置不依赖额外安装模块。

## 核验边界

按 Shadowrocket 实际配置从前向后检查域名、后缀、关键词和通配符。两档原 867 个探针的首命中策略保持不变。标准档 v2fly CN 探针中 6,725 个由 china 命中，其余由游戏、下载、直连和明确境外规则优先匹配。两档 Douyin 均从 13/71 提升到 71/71。另测的 `bytedanceapi.com`、`amemv.com`、`yhgfb-cn-static.com` 均命中 china，其中部分与 Douyin 样本重合。覆盖率不代表真实上传成功或任意客户端的当前出口。工程检查见[验收记录](refactor-tasks.md)。
