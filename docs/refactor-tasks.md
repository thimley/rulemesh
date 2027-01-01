# RuleMesh 重构任务与验收

日期：2026-10-12。源码基线：`ed766d95`。规范见[engineering.md](engineering.md)，设计依据见[refactor-design.md](refactor-design.md)。本页只维护当前任务和验收状态；原始证据保留在研究文档、[工程验收](engineering-acceptance.md)及[项目验收](client-acceptance.md)。

## 工程任务

| ID | 任务 | 结果 |
| --- | --- | --- |
| E01 | 固定语义、输入及允许差异基线 | 通过；实际基线输出与输入身份已记录 |
| E02 | import副作用、共享资源及重复构建生命周期 | 通过；无顶层IO，失败等待收尾，worker可重新创建 |
| E03 | 规则语义与错误传播 | 通过；关键词豁免、独立OR、读取/格式错误有回归保护 |
| E04 | 客户端事实唯一 | 通过；路径、格式、scheme集中定义，未知目标阻断 |
| E05 | 能力诊断与worker一致性 | 通过；主线程/worker共用转换，不能表达的差异显式批准 |
| E06 | 配置、站点与CLI职责 | 通过；同一library供真实消费者使用，无第二套配置引擎 |
| E07 | 来源及自定义修正闭合 | 通过；维护归属、固定身份、override重应用及矛盾检查 |
| E08 | 输出集合、历史输入及缓存 | 通过；IO登记、哈希、引用、空树构建和同输入冷/热等价 |
| E09 | 有意义的回归与原生验证 | 通过；重要故障/语义保护，实际交付配置与代表路由验证 |
| E10 | CI与日常检查 | 通过本地检查；同一构建链、固定工具、候选PR幂等和同树发布 |
| E11 | 删除重复及过时实现、文档 | 已删除旧入口/prune、失效任务状态、Clash Premium兼容writer及其消费者；研究与许可保留 |
| E12 | 整体工程验收 | 类型、测试、lint、完整构建、交付引用和原生行为；证据见验收记录 |

## 项目交付验收

| ID | 验收对象 | 判定依据 |
| --- | --- | --- |
| P01 | 完整分类与来源 | 全部登记分类有交付/独立工具角色；四主端分类均有明确策略，固定服务源无遗漏 |
| P02 | 顺序与冲突 | 服务/国内特例优先于宽平台，domain与non_ip分类交叉排序一致，IP在域名之后；代表性重叠由原生请求验证 |
| P03 | 四主端格式与完整配置 | 八份配置的格式、引用、策略、标准/广告隔离及DNS解析阶段正确；模板角色清楚 |
| P04 | 自定义和更新 | Source/override走同一链；真实下载、维护及扩展实验；更新与选择持久按实际范围记录 |
| P05 | 站点和导入入口 | 一个站点切换；Sukka规则树与Config分开；URL、复制、scheme和QR指向相应配置，无旧兼容目录 |
| P06 | 文档及许可 | 使用/维护入口明确；AGPL、Sukka归属、采用提交及第三方许可保留；不宣称未执行的验证通过 |
| P07 | 公开交付身份 | 当前线上URL可用性与新产物是否已发布分别核对；本地验收通过不等于线上已更新 |

手机实机、完整GUI操作和系统扩展/VPN连接为补充兼容性验证，有对应环境再执行，不列作项目完成前置条件。未知应用行为不能凭空标通过，也不据此无限扩张任务。

## 检查方式

采用现有TypeScript、Mocha、ESLint、artifact acceptance和native-routing。普通修改只执行有关检查；改变规则内容、输出集合或引用时执行完整构建及对应原生验证。通过后无新风险不重复运行，不为覆盖率、文案或样式增加冗余测试。不引入Release、版本晋升、回滚演练或独立审计平台。

2026-10-12 README/配置页优化：内联折叠二维码、整理操作与字体/按钮层级、精简重复说明；四客户端切换、复制、键盘、表单Enter、320–1280px和两主题a11y验证通过。规则/配置字节对照未变，未新增样式单测或扩大原生设备验收；具体证据见项目验收记录P05。

2026-11-09 Anthropic 社区/官方资料核对：Source/domainset/anthropic.conf 与 sources/overrides.json 增补12项（9个社区后缀、3个精确遥测主机），共22项；来源目录校验、既有override回归3项和build-common生成通过。小火箭原生生成格式及新增条目覆盖检查通过；现用两条Anthropic RULE-SET仍指固定ISP，未改配置、未发布、未刷新客户端。X站内搜索连接失败，无可核实原帖；研究与边界见anthropic-domains-research-20261109.md。不是全站发布验收。

2026-12-02 共享分类维护：注册 Meta、Cursor、OpenRouter 规则源，将可共享域名补充写入 overrides，移除通用 AI 对 api.github.com 的归类。公共模板为 Grok、X、Meta、Copilot、Perplexity、Cursor、OpenRouter 设独立分类；地区流媒体先于云/CDN 分类。来源目录、68 个既有及扩展回归用例、build-common、build-client-config 和新增分类四端产物本地检查通过。未发布，未进行客户端联网验收。

2026-12-02 整体复审：收紧通用 AI 对 openai 字样和 Gemini 指定客户端主机的匹配。共享域名更新、模板及四端输出通过本地检查。使用私人 Shadowrocket 配置及本地产物按纯域名顺序验收，49 个常规和反例样本、1239 个重点类别域名样本通过；未切换运行中的客户端。

2026-12-02 发布前双轴审查复核：Copilot 增加正式入口及社区归类的 staging 域名，游戏下载优先于宽泛游戏平台和 Steam 国内类别。四端生成、68 项测试、个人配置离线域名样本 62 + 1239 均通过；不涉及线上客户端切换。

2026-12-04 OpenAI API 地址分流：新增独立的 `openai-api.no-resolve` 分类，保留原语音 IP 快照。四个已观测地址以精确主机网段纳入 OpenAI 策略。TypeScript 检查、68 项测试、完整构建及本地产物验收通过（740 个文件、8 个配置）；已逐项核对四端输出的地址与配置引用。本机个人配置保存在 Git 忽略目录，继续使用已实测的内联规则。本次未推送、未发布，也未替换线上配置。

2026-12-29 GitHub 用户名迁移：主分支定时任务 52531807023 和 52314175647 在 Wait for GitHub Pages 访问旧域名时失败。发布任务按仓库所有者定位 ruleset 和 Pages，生成站点与订阅使用 https://thimley.github.io/ruleset/ 。新增站点规范地址及 Shadowrocket 两档自动更新地址验收。actionlint、TypeScript、68 项测试、lint（0 错误）、55 个固定来源核验及完整构建验收（740 个文件、8 份配置）通过。生成目录中未发现旧域名。线上状态以对应 main 任务和 deploy-check.txt 为准。

### 2027-01-01 国内域名来源与优先级（P01–P04、P06）

- 从 `e1118f08` 的工作区开始，保留原 55 项的公共提交，单独采用 MetaCubeX CN `f7d4039bdf0e2f62242dbf6822330e3c05f77df5`。56 项固定源核验无差异。全量同步只读检查取得同一候选提交，报告有变更（退出 2），未改写另外 55 项。输入和匹配口径见[国内域名研究](domestic-domains-20270101.md)。
- 合并输出 108,223 个精确或后缀条件。Shadowrocket 两档纯域名首命中分别逐项对照，旧 867 个主机的策略均未改变，v2fly 抖音 13/71 → 71/71，三个问题域名全部命中 china。整份 global 前移曾造成两个旧主机回退，改为自动拆出 100 个国际顶级后缀后复验通过。
- 构建报告 6,741 对交集（含 5,054 对广告档规则），其中 502 对由国内规则先于国际顶级后缀。actionlint 通过。在隔离 Git 目录以旧产物演练 CI 摘要及 patch，显示域名 +107,524 / -168，移除的条目由更宽后缀覆盖。未触发远端工作流。
- Node 26.15.1、pnpm 12.8.1。TypeScript、69 项测试、lint（0 错误，25 条未触及文件的既有警告）、完整网络构建和产物验收通过，751 个文件、8 份配置。Surge CLI、Mihomo 1.19.32、sing-box 1.14.3 校验两档配置，新增或更新的三个 domainset 通过 MRS/SRS 编译。Mihomo 和 sing-box 共 48 项原生回环路由检查通过。另用两组回环 DNS 替换标准模板的解析端点，保留策略顺序，经 Mihomo DNS 监听和 sing-box 隔离 DNS 入站各查 7 个样本，国内 3 个与国际及未知 4 个分别命中预期端点。没有切换现用客户端、实测抖音上传或发布站点。

### 2027-01-01 全量规则复核（P01–P04、P06）

- 在上述国内修订基础上，核对 57 个同步分类、40 份 Sukka 继承源、10 份固定快照和 8 份手工源。采用 MetaCubeX `f7d4039b`、SukkaW/Surge `a4a5e43b` 的部分数据和 SukkaLab `a268a449` 的两个变更快照。固定源校验无差异。57 类中 40 类源内容变化，明细见[全量核查](rule-audit-20270101.md)、[AI](ai-network-research-20270101.md)与[平台资料](platform-network-research-20270101.md)。
- 四端核对 55 个同名 v2fly 分类，各有 16,633/16,637 个域名条件得到对应分类覆盖。差额为两个共享 LiveKit 后缀在两个分类的主动排除。28 条正则另行审查，不计入该分母。标准档 314 项国服游戏命中 china，广告档 311 项国内、3 项拒绝。GitHub 官方 144 个存储主机两档均命中开发组，抖音 71/71。OpenAI Voice 四端的 853 条 CIDR 对应官方全部 859 个地址。
- Node 26.15.1、pnpm 12.8.1，类型检查、69 项测试、lint（0 错误、25 条未触及文件的既有警告）通过。完整构建及验收通过，804 个文件、8 份配置。Telegram 丢弃过期备用响应并在一次超时后重新获取有效配置。actionlint 与隔离 Git 目录的全分类差异摘要和 patch 演练通过。
- Surge CLI、Mihomo 1.19.32、sing-box 1.14.3 两档配置检查通过，74 份 MRS、132 份 SRS 编译成功。Mihomo 和 sing-box 共 66 项隔离路由检查，另有 24 项双解析器 DNS 检查。未更换 China IP 快照，未触发线上 CI、发布或切换个人配置，未在真实账户上测试登录、上传及语音。

### 2027-01-01 社区来源复核、China IP 更新及发布前评审（P01–P07）

基线 `e1118f0858a8088c9628e44923e677f64cb2e624` 与读取的线上部署标记一致。上一节 57 类及 China IP 暂缓状态由本节更新。

- [作者原稿、域名文件和讨论](community-ai-20270101.md)促成 OpenAI.fm 和三个兼容主机补充。Auth0、Arkose、Cloudflare 仅按租户精确匹配，当前客户端是否直接请求这些别名未实测。另依 [Maverick3a1 的 PR](https://github.com/Maverick3a1/Net/pull/2) 补 Gemini CLI、AI Studio 等 6 个 Google 服务入口和 Copilot Studio。未把共享 Google Cloud、MCP 站点和所有 LiveKit 中继归给单个 AI 应用。
- [跨服务社区审查](community-services-20270101.md)补 Spring、JitPack、Nintendo 澳洲站。采用 [MetaCubeX AWS CN](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/aws-cn.list)，并将已有 cdn-cn 放在宽 Cloudflare 分类前。保留 2026-12-02 的游戏专属下载优先级与广告拒绝。未整体复制任何作者规则库。58 项固定源重新核验无差异。
- [China IP](china-ip-20270101.md) 已更新至 f7d4039b。4,102 个 IPv4 与 1,305 个 IPv6 前缀在 List、Shadowrocket、Clash、sing-box 和 Surfboard 输出中逐地址区间一致，仍允许解析。标准档 6,987 个 CN 主机有 6,980 个命中 china，3 个命中 downloads，3 个命中 direct，1 个命中显式 global。26 个 AWS 中国区和 99 个国内 CDN 主机均命中 china。抖音两档均为 71/71。
- 工程规范轴修复 sing-box DNS 服务器重复和缺引用、国内条件拆分后行号丢失，Voice 测试改从专用表取样。能力报告已回指 `Source/non_ip/domestic.conf:234`。需求轴保留旧 china URL 的窄范围，新配置启用 china-full，Surge 本地 DNS 按策略顺序引用同一规则。交集报告新增国内资源列，能区分区域与平台的先后关系，逐对比较不代表最终首命中。
- 本地完整构建与验收通过，814 个文件、8 份配置。Surge 两档 CLI 检查通过。Mihomo 与 sing-box 分别使用两个可区分的回环 DNS，应答核对覆盖国内上传、AWS 中国、Google 中国域名与 Windows 更新。两档共 70 项路由、16 项 DNS 检查通过。未改运行中的客户端，未发布。正式站点更新仍须由 main 工作流对提交标记复验。
