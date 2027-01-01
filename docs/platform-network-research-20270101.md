# 客户端网络域名与分流核对

2027-01-01 UTC。RuleMesh 基线 `e1118f08`，继承 [SukkaW/Surge 6172daf8](https://github.com/SukkaW/Surge/tree/6172daf80ac3f9a1d2dbdb9ad6b559554aa8ac62)。比较 [MetaCubeX 旧快照](https://github.com/MetaCubeX/meta-rules-dat/tree/83c8208bdfae92b1caaa29745f51f233b6f1847e/geo/geosite) 与[同步候选](https://github.com/MetaCubeX/meta-rules-dat/tree/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite)，以下差异以候选已应用基线 [overrides](https://github.com/thimley/rulemesh/blob/e1118f08/sources/overrides.json)、尚未应用本轮修正时为准。本文记录筛选依据，实际采用项见 [overrides](../sources/overrides.json) 和 [维护记录](refactor-tasks.md)。

将官方网络清单中的主机按完整域名和逐级标签后缀，对照 [domainset](../Source/domainset/) 和 [non_ip](../Source/non_ip/) 的域名条件。按[策略顺序](../Build/lib/client-config/routing-profile.ts)和[配置引用](../Build/lib/client-config/configuration.ts)，专有服务通常先于平台、下载和通用规则。表中归类仅描述这些静态条件，未推演动态源、广告拦截、进程和 URL 匹配。仅查阅公开文档与 GitHub 公布的服务元数据，未对目标主机进行连通性测试。防火墙放行清单可以证明用途，无法保证客户端能使用特定出口或服务在某个地区可用。

## 优先核对的服务例外

除带前导点的后缀外，以下名称都按精确主机处理。

| 分类 | 候选缺少的条件 | 影响和官方依据 |
| --- | --- | --- |
| copilot | `origin-tracker.githubusercontent.com`、`copilot-reports.github.com` | 代码建议与公开代码检测、用量报告原由 GitHub 承接。[GitHub Copilot 放行表](https://docs.github.com/en/copilot/reference/copilot-allowlist-reference)还列出报告回退模式，不能据此将整个 Azure CDN 或存储划入 Copilot。 |
| copilot | 下列 6 个 Azure Web PubSub 主机 | [GitHub 官方元数据](https://api.github.com/meta)的 `domains.copilot` 与[实时连接表](https://docs.github.com/en/copilot/reference/copilot-allowlist-reference)一致。7 个 WSS 主机中，候选已加入 `production-copilot-host-westus.webpubsub.azure.com`，余下 6 个只匹配 Microsoft 的 `.azure.com`，默认直连。 |
| copilot | `cr.m365copilotapp.svc.cloud.microsoft` | [Edge 侧栏 Copilot Chat](https://learn.microsoft.com/en-us/deployedge/microsoft-edge-security-endpoints#microsoft-365-copilot-chat)列出的专用入口，候选落入 Microsoft 的 `.microsoft`。 |
| gemini | `businessaicode.googleapis.com`、`businessaicode.us.rep.googleapis.com`、`businessaicode.eu.rep.googleapis.com` | [Google 对 Antigravity 的网络说明](https://docs.cloud.google.com/gemini/enterprise/docs/ai-developer-tools/restrict-account-and-project-access)分别列出全球、美国和欧盟的企业许可、策略同步与推理入口。候选只匹配 Google 的 `.googleapis.com`。 |
| cursor | `anysphere-binaries.s3.us-east-1.amazonaws.com`、`agent-stores.s3.us-east-1.amazonaws.com`、`agent-stores.s3.amazonaws.com`、`cursor.blob.core.windows.net` | [Cursor 原文档](https://cursor.com/docs/enterprise/network-configuration)现重定向到 [Agents Window 网络要求](https://docs.grok.com/build/agents-window/enterprise/network-configuration)。四个主机分别用于客户端与扩展更新、技能与文件同步、Windows 远程 SSH 服务端下载，原归下载组。候选已新增 `.cursorvm.com`，可覆盖嵌套子域。 |
| xai | `accounts.spacexsi.com`、`.grokusercontent.com` | [登录迁移说明](https://docs.grok.com/x-subscription/sign-in-domains)列出新登录页、`auth.grokusercontent.com` 和 Grok 用户内容后缀。两者原无专门规则。与 Cursor 共用账户，建议归入同一个 Grok 策略，保留 `.x.ai`、`.grok.com`、`.grokipedia.com`，避免扩大到整个 `spacexsi.com`。 |
| docker | `dhi.io` | [Docker Desktop 清单](https://docs.docker.com/desktop/enterprise/allow-list/)和[加固镜像使用说明](https://docs.docker.com/dhi/how-to/use/)确认社区镜像登录及拉取均用此主机。现有 `.docker.com` 与 `.docker.io` 不覆盖它。 |
| apple-intelligence | `cp4.cloudflare.com` | [Apple 企业网络清单](https://support.apple.com/en-us/101555)将其列为 Private Cloud Compute 中继。[non_ip/apple_intelligence](../Source/non_ip/apple_intelligence.conf) 已有，补齐 [domainset](../Source/domainset/apple-intelligence.conf) 主要影响独立订阅。 |

GitHub Copilot 剩余的 6 个精确主机如下。

```text
production-copilot-host.webpubsub.azure.com
production-copilot-host-centralus.webpubsub.azure.com
production-copilot-host-centralus-02.webpubsub.azure.com
production-copilot-host-eastasia.webpubsub.azure.com
production-copilot-host-austriaeast.webpubsub.azure.com
production-copilot-host-westus3.webpubsub.azure.com
```

## GitHub Actions 与 Packages 的存储边界

[旧 GitHub 表](https://github.com/MetaCubeX/meta-rules-dat/blob/83c8208bdfae92b1caaa29745f51f233b6f1847e/geo/geosite/github.list)有 20 条 `productionresultssa` 记录，[候选表](https://github.com/MetaCubeX/meta-rules-dat/blob/f7d4039bdf0e2f62242dbf6822330e3c05f77df5/geo/geosite/github.list)已移除。重新读取 [GitHub Meta API](https://api.github.com/meta)，仅核对返回对象的 `domains` 字段。

- `actions` 列出 140 个 `productionresultssa<N>.blob.core.windows.net`，编号为 0–19、30–49、100–199。[Copilot 云端防火墙表](https://docs.github.com/en/copilot/reference/copilot-allowlist-reference)只列 0–19。复核时按 API 实际值筛选，不能补齐中间空号。
- `packages` 另列 `mavenregistryv2prod.blob.core.windows.net`、`npmregistryv2prod.blob.core.windows.net`、`nugetregistryv2prod.blob.core.windows.net`、`rubygemsregistryv2prod.blob.core.windows.net`。
- [自托管运行器文档](https://docs.github.com/en/actions/reference/runners/self-hosted-runners)对缓存和构建产物给出整个 Blob 后缀。[下载规则](../Source/domainset/downloads.conf)已覆盖该后缀。需要让这些主机跟随开发组时，应采用已核对的精确主机并随来源更新。仅恢复旧 20 条会造成同类下载出口不一致，扩展到整个 Blob 后缀则会影响其他客户。

## 开发工具

| 用途 | 候选覆盖及建议 |
| --- | --- |
| JetBrains | [IntelliJ 登录、更新与插件](https://support.jetbrains.com/hc/en-us/articles/40250675463570-Firewall-or-proxy-allowlist-for-IntelliJ-based-IDEs-required-hosts-and-ports)的主要主机已被 [jetbrains](../Source/domainset/jetbrains.conf) 后缀覆盖。[Air 网络清单](https://www.jetbrains.com/help/air/environment-network-access.html)另列 `.jetbrainscloud.com` 用于仓库与密钥服务、`db2uklzeiyqq6.cloudfront.net` 用于默认容器镜像，可补入 jetbrains。不要把整段 S3 或 CloudFront 归给 JetBrains。 |
| Gradle 与 Maven | [Gradle Wrapper](https://docs.gradle.org/current/userguide/gradle_wrapper.html)使用 `services.gradle.org`。[插件门户](https://plugins.gradle.org/docs/mirroring)从 `plugins.gradle.org` 以 303 重定向至 `plugins-artifacts.gradle.org`。前两者缺专门规则，后者归下载组。可把三者一并归 developer。[Maven Central](https://central.sonatype.org/faq/501-error/) 的 `repo.maven.apache.org` 由 `.apache.org` 覆盖，`repo1.maven.org` 则由下载组覆盖。 |
| VS Code | [微软官方网络清单](https://github.com/microsoft/vscode-docs/blob/main/docs/setup/network.md)的更新、扩展市场、同步和下载 CDN 在候选 [developer](../Source/domainset/developer.conf) 中已有匹配，包括本轮新增的 `vscode.download.prss.microsoft.com`。徽章 `vsmarketplacebadges.dev` 由 CDN 承接，优先级低。 |
| npm、Python 与 pnpm | [npm 默认注册表](https://docs.npmjs.com/cli/v11/using-npm/registry/)和 [PyPI 文件示例](https://docs.pypi.org/api/json/)中的 `registry.npmjs.org`、`files.pythonhosted.org` 已命中 npm、python。[pnpm 安装脚本](https://pnpm.io/installation)的 `get.pnpm.io` 当前由 CDN 承接，可按需归 developer。 |

## 共享服务的误匹配风险

- [微软继承规则](../Source/non_ip/microsoft.conf)基线把整个 `edgesuite.net` 与 `uservoice.com` 归入 Microsoft。[Akamai](https://techdocs.akamai.com/edge-hostnames/docs/edge-hn-terminology)把前者用于多客户边缘主机，[UserVoice](https://help.uservoice.com/hc/en-us/articles/360034982994-Set-up-your-own-URL-domain-for-UserVoice)为各站点分配独立子域。建议删除这两条宽后缀，保留具体服务匹配和 [cdn-global](../Source/domainset/cdn-global.conf) 对 Akamai 的分类。
- [Microsoft Copilot 网络要求](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)要求企业网络允许访问整个 `cloud.microsoft`。按产品分流时保留共享 Office、Graph、登录和 `substrate.svc.cloud.microsoft` 的平台策略，域名条件无法识别只属于 Copilot 的 URL 路径。同理，[GitHub Copilot](https://docs.github.com/en/copilot/reference/copilot-allowlist-reference) 与 [VS Code](https://github.com/microsoft/vscode-docs/blob/main/docs/setup/network.md) 都使用 `default.exp-tas.com`，不宜专属归类。
- [Gemini Code Assist](https://docs.cloud.google.com/gemini/docs/codeassist/set-up-gemini) 的 `cloudaicompanion.googleapis.com`、`cloudcode-pa.googleapis.com` 已覆盖。保留 Google OAuth、资源管理和普通存储的共享策略。[Docker](https://docs.docker.com/desktop/enterprise/allow-list/) 需要的 Auth0 CDN 和 Bugsnag 上报主机也不宜划入镜像仓库。
- [Apple](https://support.apple.com/en-us/101555)把 Siri、搜索、Private Cloud Compute 与扩展分列，且注明中国大陆不提供 Private Cloud Compute。继承的 [ai.conf](../Source/non_ip/ai.conf) 提醒 `gspe1-ssl.ls.apple.com` 还影响地图、指南针和天气。缺乏将整个定位服务归为 AI 的依据，也不能据网络清单推定设备可用性。
