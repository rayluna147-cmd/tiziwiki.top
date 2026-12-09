---
permalink: "guides/windows-airport-client"
title: "Windows机场客户端安装与配置"
seoTitle: "Windows机场客户端安装与配置｜节点导入与开机自启指南 - 梯子星球"
description: "Windows 10/11 机场客户端完整选型、安装与配置指南，对比 Clash Verge Rev 与 v2rayN 适用场景，详解系统代理、TUN 虚拟网卡、防火墙放行、开机自启与断网恢复。"
category: "guides"
tags:
  - "Windows代理"
  - "客户端配置"
  - "Clash Verge Rev"
  - "v2rayN"
  - "开机自启"
keywords:
  - "Windows机场客户端"
  - "Windows代理配置"
  - "Windows系统代理"
  - "Windows TUN模式"
  - "Windows开机自启代理"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "在 Windows 10/11 上配置机场客户端的核心步骤是：根据使用习惯从 Clash Verge Rev（适合图形化分流与覆写）或 v2rayN（适合轻量多内核与通用订阅）中二选一，从官方 GitHub 下载对应架构安装包并做好防火墙放行，导入订阅后开启 Rule/绕过大陆分流，按需启用系统代理或 TUN 虚拟网卡，最后配置开机自启与静默启动。"
howToSteps:
  - name: "根据场景选定 Windows 客户端"
    text: "偏好现成 YAML 分流策略组与跨端一致体验选 Clash Verge Rev；偏好轻量、单文件多内核（Xray/sing-box）与通用 Base64 订阅选 v2rayN。"
  - name: "核对系统架构并从官方渠道安装"
    text: "在「设置 -> 系统 -> 系统信息」确认电脑为 x64（常见）还是 ARM64，前往对应开源项目的官方 GitHub Releases 下载最新稳定版。"
  - name: "导入对应格式订阅并完成测速选点"
    text: "Clash Verge Rev 导入 Clash/Mihomo 订阅，v2rayN 导入通用 Base64 订阅；切记启用规则分流（Rule 或绕过大陆）并通过真实连接测速挑选低延迟节点。"
  - name: "选择系统代理或 TUN 模式接管流量"
    text: "仅网页浏览开启「系统代理」即可；若需接管终端命令行、Git、Python、UWP 应用或部分游戏，授权管理员/服务权限并开启「TUN 模式」。"
  - name: "配置开机自启、防火墙与代理异常兜底"
    text: "开启客户端的「开机自启」与「静默启动」，在 Windows 防火墙首次弹窗时允许专用网络通信，并了解异常强退后如何清理残留系统代理。"
faqs:
  - question: "Windows 上 Clash Verge Rev 和 v2rayN 应该选哪一个？"
    answer: "两者都非常优秀。如果你使用的服务商提供完善的 Clash 策略组（如流媒体、AI、微软等细分分组）且你希望与 iOS 的 Stash 或 macOS 保持一致体验，首选 Clash Verge Rev；如果你更喜欢轻量免安装、习惯手动管理多套通用订阅或需要灵活切换 Xray/sing-box 核心，首选 v2rayN。"
  - question: "Windows 电脑开启代理后，为什么命令行（PowerShell / Git / pip）还是连不上外网？"
    answer: "大多数 Windows 终端和 CLI 工具默认不读取操作系统的 HTTP 系统代理设置。有两种解决方法：一是在客户端开启 TUN 虚拟网卡模式从网卡层统一接管；二是在终端临时设置环境变量（如 HTTP_PROXY 和 HTTPS_PROXY）指向客户端的本地混合端口。"
  - question: "关掉客户端后，Chrome 和 Edge 全部打不开网页提示 ERR_PROXY_CONNECTION_FAILED 怎么办？"
    answer: "这是客户端未正常退出导致的 Windows 系统代理残留。打开 Windows「设置 -> 网络和 Internet -> 代理」，将「手动设置代理」中的「使用代理服务器」开关关闭即可立即恢复正常上网。"
  - question: "Windows Defender 提示拦截了代理客户端或内核文件，是病毒吗？"
    answer: "开源代理内核（如 Mihomo、Xray、sing-box）因涉及底层网络流量转发，偶发被杀毒引擎启发式误报。只要确认是从官方 GitHub Releases 下载并核对过文件完整性，可将安装目录加入 Windows 安全中心的排除项；切勿从第三方聚合下载站获取不明打包版。"
  - question: "Windows 开启开机自启后，为什么重启电脑没有自动生效？"
    answer: "在 Windows 中，涉及高权限服务或管理员身份运行的程序有时会被 UAC 拦截常规自启项。请确认在客户端设置中正确开启自启，或检查 Windows「任务管理器 -> 启动应用」中该程序是否处于已启用状态；使用 Clash Verge Rev 的服务模式可在免 UAC 弹窗下稳定运行 TUN。"
references:
  - title: "Clash Verge Rev 官方项目页"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
    note: "Windows x64/ARM64 安装包与服务模式说明"
  - title: "v2rayN 官方项目页"
    url: "https://github.com/2dust/v2rayN"
    note: "Windows 多内核代理客户端发行版与文档"
  - title: "梯子星球客户端百科"
    url: "https://tiziwiki.top/clients/"
    note: "全平台代理客户端选型对比与架构解析"
relatedPermalinks:
  - "guides/clash-verge-rev-setup"
  - "guides/v2rayn-subscription"
  - "guides/clash-subscription"
  - "guides/airport-subscription-guide"
  - "guides/macos-airport-client"
---

在 Windows 10 和 Windows 11 上装个代理客户端，按理说只是“下载、导入订阅、点开关”三件事。但真上手之后，十个人里有八个会撞上下面这几个经典坑：刚解压出来内核就被 Windows Defender 吞了；浏览器能上 Google，PowerShell 里 `git clone` 却纹丝不动；开了 TUN 之后 WSL2 和 Docker 全断网；或者某天电脑异常死机重启，关了代理软件以后连百度都打不开，满屏 `ERR_PROXY_CONNECTION_FAILED`。

这些问题跟机场线路好不好没关系，纯粹是 Windows 自己的网络栈、权限模型（UAC）和系统代理机制带来的“水土不服”。梯子星球（TIZI PLANET）在这篇实操手册里，把 Windows 桌面端从客户端选型、环境防坑、订阅分流、系统代理与 TUN 虚拟网卡，到 WSL2/UWP 接管、防火墙、开机自启和断网急救，按真实排障顺序全部梳理一遍。

## 一、Windows 客户端二选一：别再碰停更老软件

如果你在搜索引擎里搜“Windows 代理软件”，前几页大概率还飘着早就停更的 Clash for Windows、某些套壳魔改版，甚至夹带后门的“一键加速包”。把那些全跳过——当前 Windows 平台真正活跃、开源透明、社区持续跟进新协议的主力客户端，直接在 **Clash Verge Rev** 和 **v2rayN** 里二选一就够了。

| 对比维度 | Clash Verge Rev | v2rayN |
| :--- | :--- | :--- |
| **底层内核** | Mihomo（原 Clash.Meta） | Xray-core + sing-box + Mihomo（按协议混用） |
| **首选订阅格式** | Clash / Mihomo YAML | 通用 Base64 订阅（V2Ray 格式） |
| **分流与策略组** | **极强**：可视化策略组（流媒体/AI/微软分开选节点）+ 全局脚本覆写 | **简洁**：内置绕过大陆规则集 + 自定义路由表 |
| **TUN 模式体验** | 支持安装「服务模式（Service Mode）」，开机免弹 UAC 静默跑 TUN | 需以管理员身份运行主程序启用 `sing-box` TUN |
| **安装与迁移** | 标准 `.exe` 安装包（也提供便携版） | 绿色压缩包解压即用（务必选 `With-Core` 版） |
| **适合谁** | 想要美观界面、多策略组自动分流、与 Mac/iOS Stash 体验一致的用户 | 喜欢轻量便携、同时管理多家通用订阅或自建 Reality/Hysteria2 节点的用户 |
| **站内细化教程** | [Clash Verge Rev 配置教程](/guides/clash-verge-rev-setup/) | [v2rayN 订阅教程](/guides/v2rayn-subscription/) |

给个直白的决策参考：
- **新手与多设备用户，首选 Clash Verge Rev**。现在绝大多数机场都在 Clash YAML 里把“日常上网、ChatGPT/Claude、Netflix/Disney+、Apple/Microsoft、国内直连”分得清清楚楚，导进去点一下开关就能用，而且它的服务模式在 Windows 上跑 TUN 极其省心。
- **开发者、极客或手里捏着好几条自建节点的用户，首选 v2rayN**。不绑死单一内核，不吃臃肿的 YAML 规则，换电脑拷走整个文件夹就行。想深入摸透它的多内核调度，可以看 [v2rayN 客户端完整解析](/clients/v2rayn/)。

## 二、动手安装前的 4 项系统体检（能避开 70% 的诡异报错）

别急着点“下一步”，花两分钟把 Windows 底层环境核对一遍，能省去后面两小时的抓狂。

### 1. 看清处理器架构：x64 还是 ARM64

按 `Win + I` 打开系统设置 → **系统 → 系统信息**，看「系统类型」那一行：
- **基于 x64 的处理器**（占 95% 以上的台式机与 Intel/AMD 笔记本）：Clash Verge Rev 下 `x64-setup.exe`，v2rayN 下 `v2rayN-windows-64-With-Core.zip`。
- **基于 ARM 的处理器**（如 Surface Pro 骁龙版、ThinkPad X13s 等 ARM64 笔记本）：务必下带 `arm64` 字样的原生包。虽然 Windows 11 的仿真层也能勉强跑 x64 程序，但涉及底层 `Wintun` 虚拟网卡驱动时，架构不匹配会直接蓝屏或建不出网卡。

### 2. 强制同步系统时间

打开 **设置 → 时间和语言 → 日期和时间**，把「自动设置时间」打开，然后手动点一下 **立即同步**。

很多人刚重装完系统，或者双系统（Windows + Linux）切换完，主板时钟偏了几个小时却没注意。VMess、VLESS、Trojan 这些基于 TLS 或时间戳校验的协议，只要本地时间和服务器差出 1 分钟以上，握手直接被服务端拒掉，客户端只会冷冰冰地给你报个超时，你查半天都查不出原因。

### 3. 清理旧客户端残留与浏览器代理扩展

如果你电脑里以前装过旧版 Clash、某款游戏加速器或者不知名的 VPN，先卸载干净，并重启一次电脑。尤其要检查 Chrome / Edge 右上角的扩展栏：有没有装过 **SwitchyOmega** 或 **ZeroOmega**？浏览器扩展对代理的控制优先级高于 Windows 系统代理，如果它还停留在以前指向 `127.0.0.1:7890` 的情景模式，你装了新客户端（端口变成了 `7897` 或 `10808`）浏览器照样打不开网页。

### 4. 安装路径与 Windows Defender 放行

- **Clash Verge Rev**：用官方 `.exe` 安装程序按默认路径装即可；如果提示 Windows SmartScreen「Windows 已保护你的电脑」，因为开源项目通常没花钱买微软商业代码签名，确认是从 `github.com/clash-verge-rev/clash-verge-rev/releases` 下载后，点「更多信息 → 仍要运行」。顺带提醒一句，千万不要在中文搜索引擎前排的竞价广告站下载所谓“中文高速版”安装包，那些二次打包的程序经常夹带推广弹窗甚至劫持你的订阅链接；认准 GitHub 官方仓库域名和对应发布的 SHA256 校验值是最稳妥的防坑习惯。
- **v2rayN**：绝对不要解压到 `C:\Program Files`（UAC 写保护会导致设置存不住），也别放桌面或带中文字符的目录，直接解压到 `D:\Tools\v2rayN`。
- **杀软误报处理**：如果刚装好发现内核文件（`mihomo.exe`、`xray.exe`、`sing-box.exe`）凭空消失，去 **Windows 安全中心 → 病毒和威胁防护 → 管理设置 → 排除项**，把客户端所在文件夹整个加入排除列表，再重新安装或解压一次。

## 三、订阅导入、选配品牌与分流规则核心设置

客户端跑起来后，下一步就是接入机场订阅。订阅格式的底层差异和常见导入报错可以参考 [机场订阅指南](/guides/airport-subscription-guide/)，这里我们直接讲 Windows 上最稳的配置套路。

### 1. 选对匹配的订阅链接

- 用 **Clash Verge Rev**：在机场后台复制 **Clash / Mihomo 订阅链接**。打开软件进入左侧 **订阅（Profiles）**，粘贴链接点「导入」，再单击新生成的配置卡片使其高亮激活。右键卡片选「编辑信息」，把 **更新间隔** 设为 `720`（12 小时）或 `1440`（24 小时），避免节点 IP 换了你还蒙在鼓里。
- 用 **v2rayN**：在机场后台复制 **V2Ray 通用订阅（Base64）链接**。在「订阅分组设置」里新建分组粘贴进去，更新后按 `Ctrl + A` 全选再按 `Ctrl + R` 做真连接延迟测试，挑一个低延迟节点回车激活。

### 2. 还没定好用哪家机场？六家实测兼容的 Windows 订阅参考

如果你刚装好客户端、正在挑一家对 Windows（Clash Verge Rev / v2rayN）原生兼容且套餐透明的机场，可以直接翻看梯子星球（TIZI PLANET）的 [机场品牌排行与资料库](/brands/)。下面这六家均同时提供标准的 Clash YAML 与 V2Ray 通用订阅，按综合推荐顺位列出（标价均为折前原价，下单时记得输入对应优惠码）：

1. **[光年梯](/brands/guangnianti/)**（优惠码 `GNT80`）：综合第一顺位。基础月付 18 元给到 120G，比同价位常规 100G 档多出 20% 流量；如果你平时主要是 Windows 办公、查开发文档、写代码，强烈看一眼它的 **89 元/年限时年付小包（每月 50G）**，叠加优惠码后全年成本极低，拿来当主力常驻非常省心。
2. **[极连云](/brands/jilianyun/)**（优惠码 `JLY888`）：套餐形态最全。月付从 18 元 100G 到 122 元 1T 梯度完整，限时年付 96 元/年给到每月 60G；此外它还提供少见的 **399 元 600G 不限时一次性流量包（用完为止）**，非常适合在 Windows 客户端里作为第二订阅长期备着，主力临时波动或月底超量时一键切过去顶班。
3. **[快狸](/brands/kuaili/)**（优惠码 `kl888`）：按月灵活付费的好选择。15 元 50G 低门槛试水，中段 **35 元 250G 的灵狸套餐** 单 GB 性价比非常突出，适合平时看海外视频、同步网盘、拉大仓库的中度 Windows 用户。
4. **[速界](/brands/sujie/)**（优惠码 `sujie888`）：同样 15 元 50G 起步，五档月付（50G / 130G / 260G / 550G / 1T）划分非常工整，25 元极速版给 130G，适合习惯按固定月度预算阶梯升级的用户。
5. **[边缘节点](/brands/bianyuanjiedian/)**（优惠码 `xk808`）：跳过低价小包，25 元/月 100G 直接切入中端简洁路线。适合已经有一家主力机场、想再配一条不同上游线路做分流容灾的用户。
6. **[可信云](/brands/kexinyun/)**（优惠码 `kxy80`）：全系每档流量都比市面标配多出一截（15 元 60G、25 元 150G、50 元 300G、100 元 600G、200 元 1.2T），如果你一台 Windows 主机连带着家里平板、手机一起用，或者每月跑几百 G 大流量，这家的流量余量很实在。

### 3. 分流模式千万别长期开「全局（Global）」

装好订阅后，第一件事就是核对分流模式：
- **Clash Verge Rev**：在「代理（Proxies）」顶部确认处于 **规则（Rule）** 模式。如果机场策略组里自带「自动选择（URL-Test）」和「故障转移（Fallback）」，日常网页选自动选择挺省事；但用 ChatGPT、Claude、银行网银这类对出口 IP 变动敏感的网站，**一定要把对应策略组手动固定在某个单一地区的节点上**，不要让它每 5 分钟自动乱跳 IP 触发风控封号。
- **v2rayN**：底部路由选 **V4-绕过大陆**，并定期点菜单栏更新 GeoIP/GeoSite 规则库。

「全局（Global）」只用来做一件事：怀疑某个海外小众网站没被规则收录导致打不开时，临时切全局验证 10 秒钟。验证完立刻切回规则模式，并把那个域名手动加进你的自定义代理规则里。

### 4. 用「全局扩展配置 / 覆写」保住你的自定义分流规则

很多 Windows 新手在 Clash Verge Rev 里改过机场的配置文件，结果第二天订阅一自动更新，辛辛苦苦加进去的公司内网直连域名、自建博客域名、或者 Cursor / Claude 强制代理规则全被覆盖清空了。

正确的做法是**永远不要直接改订阅本身，而是用「全局扩展覆写（Merge / Script）」**。
1. 在左侧 **订阅（Profiles）** 页面，向下滚动找到 **全局扩展覆写配置（Merge）** 或 **全局扩展脚本（Script）**，右键点编辑。
2. 如果你只想往规则最前面插几条自己的直连或代理规则，用 YAML 覆写最直观（下面以 `prepend-rules` 为例，这些规则优先级永远高于机场下发的规则）：

```yaml
prepend-rules:
  # 公司内网或本地开发域名强制直连
  - DOMAIN-SUFFIX,corp.example.local,DIRECT
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  # 指定海外 AI 或开发工具强制走代理（组名按你的订阅实际名称修改）
  - DOMAIN-SUFFIX,anthropic.com,PROXY
  - DOMAIN-SUFFIX,cursor.sh,PROXY
```

写完保存，之后无论机场订阅每天自动更新多少次，你这几条私人规则都会像贴膜一样稳稳盖在最顶层，永远不会被冲掉。

## 四、系统代理 vs TUN 虚拟网卡：Windows 上到底该怎么选？

这是 Windows 用户分歧最大、也最容易踩坑的环节。想看更底层的抓包与路由原理，可以对照阅读 [TUN 模式与系统代理的区别](/guides/tun-vs-system-proxy/)，这里只讲 Windows 下的实际表现与取舍。

### 1. 系统代理（System Proxy）：轻量办公的首选

开启「系统代理」时，客户端实际上是在修改 Windows 注册表路径 `HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings` 里的 `ProxyEnable` 和 `ProxyServer`（例如写入 `127.0.0.1:7897` 或 `127.0.0.1:10808`）。

- **优点**：不需要管理员权限，不创建虚拟网卡，几乎零额外 CPU 开销，不影响本地局域网打印、NAS 挂载、网游加速器和公司内网 VPN。
- **缺点**：它只是“贴在墙上的告示牌”，**全靠软件自觉去读**。Chrome、Edge、Firefox、新版微信/QQ 客户端大多会乖乖遵守；但 PowerShell、CMD、Git、Python `pip`、Node `npm`、Java Maven、WSL2、Docker、大多数 PC 游戏以及部分 Electron 桌面软件，压根不看 Windows 系统代理。

### 2. TUN 虚拟网卡模式：全应用与开发者的终极接管

开启「TUN 模式」后，客户端会通过开源的 `Wintun` 驱动在 Windows 里建一张虚拟网卡，并修改系统的路由表和 DNS，把所有发往公网的 TCP/UDP 数据包在操作系统内核层直接截获，再交由 Mihomo 或 `sing-box` 按规则分流。

**Clash Verge Rev 在 Windows 上开 TUN 的正确步骤**：
1. 打开 **设置 → 系统设置**，找到 **服务模式（Service Mode）**，点右侧的小盾牌图标，在 UAC 弹窗点「是」安装后台系统服务（`clash-verge-service`）。
2. 等小盾牌变成**绿色**后，把 **TUN 模式** 的开关打开。
3. **关键一步**：开了 TUN 之后，建议把上面的 **「系统代理」开关关掉**（只留 TUN 开着）。两者同时开虽然多数时候也能用，但部分软件会走“应用 → HTTP 代理 → 环回 → TUN”的冗余路径，偶尔引发奇怪的证书报错或端口环回。

**v2rayN 在 Windows 上开 TUN 的正确步骤**：
1. 先彻底退出 v2rayN，右键 `v2rayN.exe` 选择 **以管理员身份运行**。
2. 在「参数设置 → TUN 模式设置」确认内核为 `sing-box`，勾选启用自动路由。
3. 打开主界面底部的 **启用 Tun**，并把左侧系统代理切为 **清除系统代理**。

**TUN 模式的网络栈（Stack）怎么选？**
在 Clash Verge Rev 的 TUN 设置里可以看到 `Stack` 选项（`system` / `gvisor` / `mixed`）：
- **`mixed`（推荐默认）**：TCP 走系统原生协议栈（吞吐高、延迟低），UDP 走 `gvisor`（兼容性好，不容易丢包），是 Windows 10/11 上最均衡的选择。
- **`gvisor`**：纯用户态协议栈，CPU 占用略高一点，但如果你的电脑装了火绒、360、卡巴斯基或者公司端点安全软件导致 `system`/`mixed` 断网，切到 `gvisor` 往往立刻恢复。

如果你想确认 TUN 虚拟网卡到底有没有真的建起来，可以在 PowerShell 里敲一句 `ipconfig`，如果列表中多出了一张名为 `Meta`、`Mihomo` 或 `sing-tun`、IP 地址类似 `198.18.0.1` 或 `172.19.0.1` 的适配器，就说明虚拟网卡已经成功接管底层路由；反之如果根本没这张网卡，十有八九是服务模式没装好、管理员权限被 UAC 拦了，或者 `Wintun` 驱动文件被杀毒软件隔离了，按第二节的排除项方法重新放行即可。

## 五、Windows 开发者与进阶场景避坑指南

如果你只是刷刷网页看视频，看到第四节其实已经毕业了。但只要你在 Windows 上写代码、跑容器、或者用微软商店应用，下面这四个坑迟早会遇到。

### 1. 不开 TUN，如何让 PowerShell、Git、pip、npm 走代理？

很多开发者平时不想常驻 TUN（怕影响公司内网或局域网调试），只想在终端拉代码、装依赖的时候临时走一下代理。下面以 Clash Verge Rev 默认混合端口 `7897` 为例（用 v2rayN 请把 `7897` 换成 `10808`）：

**PowerShell 临时生效（关闭窗口自动失效）**：
```powershell
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:ALL_PROXY="socks5://127.0.0.1:7897"
```

如果你嫌每次敲三行麻烦，可以直接写进 PowerShell 配置文件 `$PROFILE` 里。在 PowerShell 中执行 `notepad $PROFILE`（提示文件不存在就新建），贴入下面两个快捷函数：

```powershell
function proxy_on {
    $env:HTTP_PROXY="http://127.0.0.1:7897"
    $env:HTTPS_PROXY="http://127.0.0.1:7897"
    $env:ALL_PROXY="socks5://127.0.0.1:7897"
    Write-Host "PowerShell Proxy ON -> 127.0.0.1:7897" -ForegroundColor Green
}

function proxy_off {
    Remove-Item Env:HTTP_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:HTTPS_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:ALL_PROXY -ErrorAction SilentlyContinue
    Write-Host "PowerShell Proxy OFF" -ForegroundColor Yellow
}
```

保存后重启 PowerShell，以后需要拉海外包时敲一句 `proxy_on`，拉完敲 `proxy_off`，清爽得跟 macOS/Linux 终端一样。

**Git 定向只代理 GitHub（强烈推荐）**：
别给 Git 配全局代理，否则你拉公司内网 GitLab 或国内 Gitee 也会绕去海外。用域名定向语法只管 GitHub：
```powershell
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy http://127.0.0.1:7897
```
如果你习惯用 SSH 协议（`git@github.com:...`）拉代码，且 22 端口被运营商掐得死死的，可以在 `C:\Users\<你的用户名>\.ssh\config` 里让 GitHub SSH 走 443 端口并通过本地代理转发，或者直接换 HTTPS 协议更省事。

### 2. WSL2（Ubuntu 等子系统）在 Windows 代理下的网络打通

Windows 11（22H2 及以上版本）跑 WSL2 时，过去最大的痛点是 WSL2 跑在独立的 Hyper-V NAT 虚拟网卡里，根本访问不到宿主机的 `127.0.0.1`，而且宿主机一开 TUN，WSL2 经常直接失去 DNS 解析。

现在的标准解法极其干净——启用微软官方的 **镜像网络模式（Mirrored Networking）**：
1. 在 `C:\Users\<你的用户名>\` 下新建或编辑 `.wslconfig` 文件（注意文件名开头有个点）。
2. 写入以下配置：
```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```
3. 在 PowerShell 里执行 `wsl --shutdown` 彻底关掉子系统，等 8 秒后重新打开 Ubuntu。

开启 `networkingMode=mirrored` 和 `autoProxy=true` 之后，WSL2 会直接共享 Windows 宿主机的网络接口与本地环回地址，你宿主机开系统代理或 TUN，WSL2 里的 `apt`、`curl`、`docker` 都能无缝走代理，再也不用写脚本去动态抓 `resolv.conf` 里的宿主机 IP 了。

### 3. UWP 应用（Microsoft Store、Xbox、Copilot）断网：解除回环隔离

Windows 的 UWP（通用应用平台）程序默认运行在沙箱里，系统禁止它们访问本地 `127.0.0.1` 回环地址。这就导致一个经典怪象：你只开了「系统代理」，浏览器刷得飞快，打开 Microsoft Store 却转圈报错 `0x80072EFD`。

解决方法有两个：
- **省事法**：直接开启 **TUN 模式**（不走本地回环端口，天然绕开 UWP 限制）。
- **精确法**：在 Clash Verge Rev 的 **设置 → 系统设置** 里找到 **UWP 工具（解除回环限制 / Loopback Exemption）**，勾选 `Microsoft Store`、`Xbox` 等需要联网的 UWP 应用，点保存即可。

### 4. 防火墙与「允许局域网连接（Allow LAN）」的安全边界

首次启动代理内核时，Windows Defender 防火墙会弹出提示框，下面有两个复选框：「专用网络（如家庭或工作网络）」和「公用网络（如机场和咖啡店）」。
- **只勾选「专用网络」点允许**，把「公用网络」取消勾选。
- 如果你不需要让手机、iPad 或 Switch 蹭这台电脑的代理，**把客户端里的「允许局域网连接（Allow LAN）」保持关闭**。这样本地代理端口只绑定在 `127.0.0.1`，哪怕你在星巴克连公共 Wi-Fi，局域网里的任何人都扫不到也连不上你的端口。
- 家里确实需要给主机或电视共享代理时，临时打开 Allow LAN，并在客户端设置里加一个本地 HTTP/SOCKS 认证密码（如果客户端支持），用完顺手关掉。

## 六、多工具共存指南：网游加速器、企业 VPN、抓包工具与本地开发

真实世界里的 Windows 电脑不可能只装一个代理客户端。打游戏要开 UU/雷神加速器，居家办公要连公司 EasyConnect / WireGuard / OpenVPN，前端和后端开发还要跑 `localhost:3000`、Charles、Fiddler 或 Proxyman。这些工具都喜欢动系统的路由表和代理开关，不提前理顺边界，分分钟打成一锅粥。

### 1. 与网游加速器共存
绝大多数商业网游加速器（如网易 UU、雷神、奇游）加速原理也是建虚拟网卡或做 LSP/WFP 驱动级流量劫持。
- **核心原则**：打联机游戏开加速器时，**先把 Clash Verge Rev 或 v2rayN 的 TUN 模式关掉**，只留系统代理（或者干脆临时关闭代理）。两张虚拟网卡同时抢默认路由，轻则游戏延迟飙到 400ms、语音断断续续，重则直接触发反作弊或游戏掉线。
- **只用浏览器查攻略 + 打游戏**：开着系统代理 + 网游加速器通常完全兼容，互不干涉。

### 2. 与公司企业 VPN 共存
公司常用的 Cisco AnyConnect、Sangfor EasyConnect、FortiClient、GlobalProtect 在连上后，往往会强行接管全局路由和内网 DNS。
- **不要开 TUN**：开着 TUN 连公司 VPN，十有八九会出现“连上 VPN 却打不开公司 OA 和 GitLab”，或者一开代理 VPN 就自动断开。
- **正确姿势**：关掉 TUN，只开 **系统代理**，然后把公司内网域名和网段加进客户端的 **「系统代理绕过列表（System Proxy Bypass）」**。在 Clash Verge Rev 的「设置 → 系统设置 → 系统代理设置」里，可以看到默认的绕过列表（一般已经包含 `localhost;127.*;10.*;172.16.*;192.168.*;<local>`），往后面追加公司内网后缀（比如 `*.corp.internal;*.oa.company.com`），保存后就能实现“内网走公司 VPN，外网查资料走机场”，两边井水不犯河水。

### 3. 与抓包工具（Charles / Fiddler / Reqable）和本地开发共存
做前后端联调时，Fiddler 和 Charles 默认也会去抢 Windows 的系统代理（把系统代理改成 `127.0.0.1:8888` 或 `8866`）。
- 如果你同时开了代理客户端的 **「系统代理守卫（Proxy Guard）」**，代理客户端每隔几秒就会把系统代理抢回来，导致抓包工具一直抓不到包。
- **解法**：需要抓包时，先关掉代理客户端里的「系统代理守卫」和「系统代理」，让抓包工具独占系统代理；如果被抓包的目标网站本身需要走代理才能访问，在 Charles/Fiddler 里的 **External Proxy Settings（外部代理/上游代理）** 中填上 `127.0.0.1:7897`（或 `10808`），把流量串联起来（浏览器 → 抓包工具 → 机场客户端 → 目标站点），既能看清明文请求包，又能顺畅访问海外接口。

### 4. 看懂客户端日志与连接面板：三分钟定位到底是哪一环出了问题

当网页打不开或者慢得离谱时，别猜，打开客户端的 **连接（Connections）** 和 **日志（Logs）** 面板，很多时候真相就在眼前：

1. **看流量有没有走对出站**：在 Clash Verge Rev 左侧点 **连接（Connections）**，顶部搜索框输入你打不开的网站域名（比如 `github.com` 或 `openai.com`）。看右侧的「链路（Chains）」列：
   - 如果显示 `DIRECT`，说明它被规则分流成了直连，怪不得打不开——去补一条 `DOMAIN-SUFFIX` 规则强制走代理。
   - 如果显示的是你选的香港/日本节点，而且上传有字节、下载一直是 `0 B`，说明流量送出去了但节点没回包，换个节点测一下。
2. **分清 Fake-IP 与 Redir-Host（DNS 视角）**：在 TUN 模式下，Mihomo 默认启用 `fake-ip` 模式，你在终端里 `ping google.com` 时看到返回 `198.18.0.x` 这种奇怪的保留段 IP 属于**完全正常现象**，千万别以为是中毒或 DNS 劫持了。`198.18.0.0/15` 是专为基准测试和代理映射保留的虚拟网段，客户端会在流量进入内核时自动把 `198.18.0.x` 还原回真实的 `google.com` 交给远程节点解析，彻底杜绝本地 DNS 污染。
3. **测速别迷信面板上的绿色数字**：不管是 Clash Verge Rev 的延迟测试还是 v2rayN 的 `Ctrl + R`，显示的只是单次 HTTP 204 握手耗时（代表“通不通”和“首包快不快”），不代表下载带宽和晚高峰抗丢包能力。遇到延迟 `50ms` 但看视频依然卡顿的节点，大概率是晚高峰单节点拥堵或路由绕路，直接切同机场的备用节点（例如香港切日本或新加坡）对比，比盯着测速数字干等有用得多。

## 七、开机自启、静默启动与 UAC 弹窗彻底消除

谁也不想每天一开机，桌面上就弹出一大块代理软件窗口，或者还要手动点一下蓝黄盾牌的 UAC 确认框。在 Windows 上做到“开机无感接管、后台静默运行”，两款客户端的配法略有不同：

### 1. Clash Verge Rev（最优雅的无感方案）
1. 进入 **设置 → Verge 设置**。
2. 打开 **开机自启（Auto Launch）** 和 **静默启动（Silent Start）**。
3. 确保在 **系统设置** 里已经安装好了 **服务模式（Service Mode）**。

因为服务模式把提权工作交给了随 Windows 一起启动的系统后台服务，Clash Verge Rev 主程序本身只需要普通用户权限就能自动拉起并驱动 TUN 网卡。重启电脑后，**不会弹任何 UAC 窗口，也不会弹主界面**，只会在右下角系统托盘安静地亮起小图标，10 秒内全网就绪。

### 2. v2rayN（注意 UAC 与管理员自启的冲突）
- **如果你平时只用系统代理（不开 TUN）**：在「设置 → 参数设置 → v2rayN 设置」里勾选 **开机启动**，切记**不要**勾选“以管理员权限启动”。开机后自动缩在托盘，非常稳。
- **如果你每天都必须开 TUN**：直接勾选“开机启动 + 管理员权限启动”会被 Windows UAC 拦住导致自启失败。正确做法是取消软件自带的开机启动，打开 Windows **任务计划程序（Task Scheduler）**：
  1. 右侧点「创建任务」，常规页勾选 **「使用最高权限运行」**。
  2. 触发器新建一条 **「登录时」**，延迟任务时间设为 `5 秒`（等网卡就绪）。
  3. 操作页新建「启动程序」，程序路径选 `D:\Tools\v2rayN\v2rayN.exe`，起始于（Start in）务必填 `D:\Tools\v2rayN`（不填工作目录会找不到配置）。
  4. 条件页取消勾选「只有在计算机使用交流电源时才启动此任务」（笔记本用户必取消，否则拔电开机不自启）。

配置完后，打开 **任务管理器 → 启动应用** 核对一眼，不要同时存在两个重复的启动项互相抢端口。

## 八、Windows 代理故障急救手册（按报错现象直接抄作业）

真出问题的时候别慌，对着下面六种最高频的 Windows 现场症状逐条排除：

### 症状 1：关掉客户端后，Chrome / Edge 全部打不开网页，报 `ERR_PROXY_CONNECTION_FAILED`
- **原因**：软件崩溃、任务管理器强杀，或强制重启电脑，导致 Windows 注册表里的系统代理开关没来得及关掉。
- **急救**：按 `Win + I` → **网络和 Internet → 代理** → 点击「手动设置代理」旁的 **编辑** → 关闭 **「使用代理服务器」** → 保存。3 秒钟恢复上网。如果懒得进图形界面，也可以在 PowerShell 里一键清理：
```powershell
Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings' -Name ProxyEnable -Value 0
```

### 症状 2：电脑睡眠/合盖唤醒后，代理图标亮着但网页一直转圈
- **原因**：Windows 现代待机（Modern Standby）唤醒时，网卡 IP 续租、旧 TCP 长连接半开僵死，或者 `Wintun` 虚拟网卡的路由优先级掉到了物理网卡后面。
- **急救**：右键右下角托盘图标，把「系统代理」或「TUN 模式」关掉等 2 秒再重新打开；如果依然卡死，在 Clash Verge Rev 里点一下 **重启内核**，通常立竿见影。

### 症状 3：节点延迟测试全绿，浏览器却提示 `ERR_CONNECTION_REFUSED` 或 `SSL_PROTOCOL_ERROR`
- **原因一（端口被占）**：本地默认端口（`7897` 或 `10808`）被其他程序或僵尸进程占用了。在 PowerShell 里敲 `netstat -ano | findstr 7897` 看是谁占着，或者直接去客户端把混合端口改成冷门端口（如 `17897`、`28901`）。
- **原因二（浏览器扩展冲突）**：检查浏览器右上角是否开了代理插件、广告拦截插件里的 DNS-over-HTTPS 冲突，或者 Chrome 设置里的「使用安全 DNS」跟客户端 Fake-IP 冲突。开 TUN 模式时，建议在 Chrome 设置 → 隐私和安全 → 安全里暂时关闭浏览器的「安全 DNS」，让 DNS 统一交由客户端内核接管。

### 症状 4：能上外网，但国内网银、淘宝、微信图片加载巨慢或打不开
- **原因**：要么误开了「全局（Global）」模式，要么订阅里的 DNS 配置把国内域名全送去 `8.8.8.8` / `1.1.1.1` 解析了，结果国内站点全返回了海外 CDN 节点。
- **排查**：确认处于 **规则（Rule）/ 绕过大陆** 模式；如果仍慢，检查客户端的 DNS 设置，确保 `nameserver` / 国内直连 DNS 使用 `223.5.5.5` 或 `119.29.29.29`。详细的 DNS 排障逻辑可以看 [DNS 泄漏与污染排查指南](/guides/dns-troubleshooting/)。

### 症状 5：能上 Google，但访问 ChatGPT / Claude / Netflix 提示地区不可用或报错
- **原因**：这不是 Windows 配置的问题，而是当前选中的节点出口 IP 地区不支持（比如选了香港节点访问 OpenAI），或者该节点的 IP 被目标平台风控了。
- **解决**：把对应策略组切到日本、新加坡、台湾或美国节点，刷新页面（必要时清一次该站点的 Cookie 或用无痕窗口验证）。如果所有节点都不解锁，说明需要换支持流媒体与 AI 解锁的线路，可以对照 [机场品牌排行](/brands/) 挑一家备选。

### 症状 6：公司电脑装完后无法连接，连订阅都拉不下来
- **原因**：公司内网防火墙可能做了端口白名单、拦截了 GitHub/机场订阅域名，或者电脑装了企业级零信任 VPN（如 Cisco AnyConnect、Sangfor EasyConnect、FortiClient）接管了全局路由。
- **建议**：在公司网络环境下尽量**只用系统代理，不要开 TUN 模式**（TUN 会和企业 VPN 抢默认路由导致内网系统全断）；更新订阅时可先连手机 5G 热点把订阅拉下来，再切回公司网。另外，务必遵守所在公司的 IT 安全规范，不要在受控办公机上强行绕过企业安全策略。

### 症状 7：卸载或反复切换多款客户端后，网络时断时续、DNS 解析诡异

如果你之前在 Windows 上装过好几款停更的旧代理、网游加速器和测试版客户端，反复折腾后即便关掉所有代理软件，网页依然动不动卡顿或解析出奇怪的 IP，大概率是系统的 DNS 缓存或 Winsock 协议栈里攒了一堆脏状态。

这时候用管理员身份打开 PowerShell，按顺序跑下面三行系统自带命令清一遍网络栈，然后重启电脑，通常能把各种疑难杂症一次性归零：

```powershell
ipconfig /flushdns
netsh winsock reset
netsh int ip reset
```

另外，如果你是在排查节点本身的速度或丢包问题，别只凭“感觉网页慢”就下结论。先用 `curl -I https://www.google.com` 或浏览器开发者工具（`F12` → Network 面板）看一眼到底是 **DNS Lookup（域名解析）** 耗时太长，还是 **Initial Connection / SSL（握手）** 卡住，或是 **TTFB（首字节等待）** 飙高：DNS 慢就去调客户端的直连/远程 DNS；握手直接超时说明入口线路波动或端口被干扰；握手很快但下载龟速多半是晚高峰节点拥堵。顺着这三个维度查，基本三分钟就能分清是本地 Windows 配置的问题，还是机场节点本身的问题。

## 九、换机迁移、多浏览器隔离与日常备份清单

很多人在 Windows 上辛辛苦苦调好了覆写规则、绕过列表、PowerShell 代理函数和分流策略，结果一重装系统或者换了新笔记本，全得从零重配一遍。其实只要摸清两款客户端的数据存放位置，五分钟就能完成无损迁移，同时也能顺手把不同工作场景隔离干净。

### 1. 配置文件存放路径与备份要点

- **Clash Verge Rev**：默认配置目录位于 `%APPDATA%\io.github.clash-verge-rev.clash-verge-rev\`（在文件资源管理器地址栏直接粘贴回车就能进去）。里面最核心的是 `profiles\`（你的订阅与覆写文件）、`clash-verge.yaml` 和 `verge.yaml`。换新电脑时，先装好新版 Clash Verge Rev，彻底退出它，再把旧电脑的这几个文件覆盖进去即可。**不要直接拷贝服务模式相关的系统二进制**，新机器上重新点一次小盾牌安装服务最稳。
- **v2rayN**：所有配置都在你解压目录里的 `guiConfigs\` 文件夹内（核心是 `guiNDB.db` 数据库）。直接把整个 `v2rayN` 文件夹打成加密压缩包拷走就能无缝续接。

**隐私提醒**：无论备份哪一款，配置目录里都明文存着你的机场订阅链接和节点密钥。如果打算存在网盘或 Git 私有库里做异地备份，**务必用 7-Zip 加一层强密码并勾选“加密文件名”**，千万不要直接扔进公开仓库或发到聊天群里。

### 2. 用浏览器配置档 + ZeroOmega 实现“工作/个人”流量隔离

有些场景下，你并不想让整台 Windows 电脑都走代理——比如你同时开着国内电商后台（频繁换 IP 容易触发风控验证）和海外开发文档。这时候除了全局规则分流，还可以玩一招更干脆的 **浏览器独立分流**：
1. 把 Clash Verge Rev 或 v2rayN 的「系统代理」和「TUN 模式」全部保持关闭，**只让客户端在后台安静运行、监听本地 `127.0.0.1:7897`（或 `10808`）**。
2. 平时刷国内网银、电商、办公后台用 Edge（直连，零干扰）。
3. 专门在 Chrome 里装一个开源扩展 **ZeroOmega**（原 SwitchyOmega 的现代 Manifest V3 维护版），新建一个情景模式指向 `HTTP 127.0.0.1:7897`，需要查海外资料或用海外 AI 工具时只在 Chrome 里切到这个情景模式。

这种做法最大的好处是**彻底隔离**：哪怕代理客户端突然崩溃退出了，Edge 里的国内业务和会议软件纹丝不动，永远不会出现整台电脑“一崩全断”的尴尬。

### 3. 日常维护的三条省心习惯

- **订阅更新失败先看时间与面板公告**：如果某天突然发现订阅拉取报错 `403`、`404` 或超时，先登录机场官网确认是不是更换了防失联订阅域名，或者套餐刚好到期未续费；排查思路可参考 [机场订阅更新失败排查](/guides/subscription-update-failed/)。
- **不要同时装两个开机自启的代理客户端**：Windows 托盘里同时挂着 Clash Verge Rev 和 v2rayN 并不是不行，但一定要错开它们的本地混合端口（例如一个用 `7897`，一个用 `10808`），并且**绝对不要同时开启两个客户端的 TUN 模式或系统代理守卫**，否则两边互相抢系统代理和路由表，网络会直接瘫痪。
- **更新客户端前先看更新日志**：无论是 Clash Verge Rev 还是 v2rayN，遇到大版本跃升（如内核架构大改）时，先备份一份配置目录再覆盖安装，真遇到新版本 Bug 也能一分钟回退。

## 十、延伸阅读与跨平台协同

把 Windows 这台主力机调顺手之后，如果你平时还要在多台设备间来回切换，下面这几篇可以按需接着看：
- 想把 Clash Verge Rev 的全局脚本覆写、DNS 细节和策略组玩透：[Clash Verge Rev 配置教程](/guides/clash-verge-rev-setup/)
- 偏爱轻量多内核、想细看 v2rayN 的正则过滤与链式代理：[v2rayN 订阅教程](/guides/v2rayn-subscription/)
- 家里还有一台 MacBook，想了解 M 系列芯片选包、Gatekeeper 放行与 Zsh 代理技巧：[Mac 机场客户端配置教程](/guides/macos-airport-client/)
- 遇到节点批量超时、全员红叉时的系统级排障思路：[节点连接失败排查指南](/guides/node-connection-failed/)
