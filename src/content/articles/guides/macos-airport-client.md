---
permalink: "guides/macos-airport-client"
title: "Mac机场客户端配置教程"
seoTitle: "Mac机场客户端配置教程｜macOS订阅导入与系统权限设置 - 梯子星球"
description: "专为 macOS（Apple Silicon M 系列与 Intel Mac）编写的机场客户端配置教程，涵盖客户端选型、Gatekeeper 权限放行、订阅导入、系统代理与增强/TUN 模式及终端代理设置。"
category: "guides"
tags:
  - "macOS代理"
  - "Mac客户端"
  - "Clash Verge Rev"
  - "系统权限"
  - "使用教程"
keywords:
  - "Mac机场客户端配置教程"
  - "macOS订阅导入"
  - "Mac Clash配置"
  - "macOS TUN模式"
  - "Mac已损坏无法打开解决"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "在 Mac 上配置机场客户端的核心步骤是：先确认芯片架构（Apple Silicon 选 arm64/aarch64，Intel 选 x64），从官方渠道安装 Clash Verge Rev、Mihomo Party 或 Stash for macOS，妥善处理 macOS 隐私与安全性放行，导入对应订阅并开启规则（Rule）模式，日常浏览启用「系统代理」，需要接管终端与全应用时授权辅助服务并开启「TUN 模式」。"
howToSteps:
  - name: "确认 Mac 芯片架构并选定客户端"
    text: "点击左上角苹果菜单「关于本机」确认是 Apple Silicon（M1/M2/M3/M4）还是 Intel 处理器，优先选择开源的 Clash Verge Rev（支持多架构）或生态一致的 Stash for macOS。"
  - name: "安装应用并完成 macOS 安全性放行"
    text: "将 .dmg 中的应用拖入「应用程序（Applications）」文件夹；若首次打开受 macOS Gatekeeper 拦截，进入「系统设置 -> 隐私与安全性」点击「仍要打开」。"
  - name: "导入订阅并激活规则分流模式"
    text: "在客户端中粘贴服务商的 Clash/Mihomo 订阅链接并激活，切换至 Rule（规则）模式，通过真实延迟测速选择低延迟可用节点。"
  - name: "授予系统代理或安装服务开启 TUN 模式"
    text: "日常使用打开「系统代理」即可；如需让 Terminal、Homebrew、Git 与各类桌面 App 自动走代理，授权管理员密码安装辅助服务（Service Mode）后开启「TUN 模式」。"
  - name: "配置登录项自启与异常断网恢复方法"
    text: "在客户端开启「开机自启」与「静默启动」，并在系统「网络 -> 代理」中了解如何清理异常残留的代理配置。"
faqs:
  - question: "Mac 打开从 GitHub 下载的客户端时提示「无法验证开发者」或「已损坏」怎么办？"
    answer: "这是 macOS Gatekeeper 对未经过苹果公证（Notarization）的开源软件触发的隔离属性（quarantine）。在确认安装包确系官方 GitHub Releases 下载后，可前往「系统设置 -> 隐私与安全性」底部点击「仍要打开」；若提示已损坏，可在终端执行 xattr -cr /Applications/应用名.app 清除隔离标记后重新打开。"
  - question: "M1/M2/M3/M4 芯片的 Mac 选错 Intel 版本安装会怎样？"
    answer: "虽然 macOS 的 Rosetta 2 可以转译运行 x64 程序，但代理内核持续处理网络数据包时，原生 Apple Silicon（aarch64/arm64）版本的功耗更低、延迟抖动更小且发热更少，务必优先下载 Apple Silicon 专用包。"
  - question: "macOS 开启 TUN 模式时为什么要求输入开机密码？"
    answer: "创建 utun 虚拟网卡并接管 macOS 系统路由表属于 root 级网络权限操作，因此客户端（如 Clash Verge Rev）需要先安装后台特权辅助服务（Helper/Service）。授权一次后，后续日常开关 TUN 模式一般无需重复输入密码。"
  - question: "在 Mac 上只开「系统代理」时，为什么 Terminal / Homebrew / Git 还是走直连？"
    answer: "macOS 终端里的命令行工具默认不读取系统图形界面的代理设置。解决方法有两种：一是直接开启客户端的 TUN 模式全局接管；二是在 ~/.zshrc 中配置快捷函数导出 http_proxy、https_proxy 与 all_proxy 指向本地混合端口。"
  - question: "为什么 Mac 切换 Wi-Fi 或从睡眠唤醒后，Safari 和 Chrome 偶尔无法上网？"
    answer: "睡眠唤醒时虚拟网卡路由或系统代理状态偶发不同步。建议先点击顶部菜单栏客户端图标，关闭再重新打开「系统代理」或「TUN 模式」；如果关闭客户端后仍无法上网，进入「系统设置 -> 网络 -> 当前 Wi-Fi -> 详细信息 -> 代理」确认网页代理与 SOCKS 代理已全部关闭。"
references:
  - title: "Apple 官方支持：在 Mac 上安全地打开 App"
    url: "https://support.apple.com/"
    note: "macOS Gatekeeper 机制与隐私与安全性授权说明"
  - title: "Clash Verge Rev 官方 GitHub 仓库"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
    note: "macOS Apple Silicon 与 Intel 双架构安装包及服务模式说明"
relatedPermalinks:
  - "guides/clash-verge-rev-setup"
  - "guides/clash-subscription"
  - "guides/stash-subscription"
  - "guides/airport-subscription-guide"
  - "guides/windows-airport-client"
---

很多从 Windows 换到 MacBook 的用户，装代理客户端时第一天就会被 macOS 教育一顿：刚从 GitHub 下载的 `.dmg` 拖进应用程序，双击居然弹窗说“已损坏，无法打开，你应该将它移到废纸篓”；好不容易打开导入了订阅，Safari 能上 Google，终端里跑 `brew update` 和 `git clone` 却纹丝不动；开了 TUN 模式之后，AirDrop 突然传不了文件，或者合上笔记本盖子睡一觉起来，整个网络彻底卡死。

这些问题并不是客户端有 Bug，而是 macOS 这套基于 BSD 内核的权限与网络架构（Gatekeeper 公证拦截、分接口独立的代理配置、`utun` 特权辅助服务、以及苹果全家桶的本地局域网广播机制）天生跟 Windows 不一样。梯子星球（TIZI PLANET）在这篇实战教程里，把 Mac 上从芯片选包、Gatekeeper 放行、订阅分流、系统代理与 TUN 权衡、Zsh 终端快捷命令，到 AirDrop 冲突和睡眠唤醒断网急救，全部按真实使用场景一次讲透。

## 一、先看芯片架构，再选顺手的 macOS 客户端

动手下载前，先点屏幕左上角 **苹果图标 → 关于本机**，看一眼「芯片 / 处理器」这一行：

- **Apple M1 / M2 / M3 / M4 系列（Apple Silicon）**：只下文件名带 **`aarch64.dmg`** 或 **`arm64.dmg`** 的原生包。别偷懒装 Intel 版——虽然 Rosetta 2 能转译跑起来，但代理内核要持续不断地加解密和转发每一个网络数据包，跑在转译层上不仅风扇更容易转、续航掉得快，高并发下的延迟抖动也会变明显。
- **Intel Core 系列（老款 MacBook / iMac）**：下文件名带 **`x64.dmg`** 或 **`amd64.dmg`** 的安装包。

架构看清之后，macOS 平台上目前最稳的客户端集中在下面三款，按习惯挑一个就行：

| 客户端 | 获取与费用 | 适配订阅格式 | 真实使用体验与适合人群 |
| :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | 免费开源（GitHub Releases） | Clash / Mihomo YAML | 内置 Mihomo 内核，支持后台 Service Mode 一键 TUN 与全局覆写，Windows/Mac 界面完全一致，**绝大多数 Mac 用户的默认首选** |
| **Stash for macOS** | 买断付费（官网 / App Store） | Clash / Mihomo YAML | 原生 Swift 打造，内存占用和交互质感极佳，支持通过 iCloud 与 iPhone/iPad 无缝同步配置，适合重度苹果全家桶用户 |
| **v2rayN（macOS 版）** | 免费开源（GitHub Releases） | 通用 Base64 订阅 | 跨平台 Avalonia 架构，支持 Xray/sing-box 多内核调度，适合同时养着自建 VLESS Reality 节点的老玩家 |

下文以免费开源、普及度最高的 **Clash Verge Rev** 为主线演示，但里面的 Gatekeeper 放行、macOS 网络接口逻辑、Zsh 终端代理和断网恢复方法，对 Stash、Mihomo Party 和 v2rayN 全部通用。如果你需要看 Clash Verge Rev 界面内部的每一个按钮详解，可以配合 [Clash Verge Rev 配置教程](/guides/clash-verge-rev-setup/) 一起对照。

## 二、安装与 macOS Gatekeeper 放行：彻底搞懂“已损坏”弹窗

把 `.dmg` 下载好之后，有两个细节新手最容易做错：

1. **必须拖进 `Applications`（应用程序）文件夹**：双击 `.dmg` 会挂载一个虚拟磁盘，把应用图标拖到右侧的 `Applications` 里，然后把桌面上挂载的虚拟磁盘推出，再从“应用程序”或启动台打开。千万别直接在挂载的 `.dmg` 窗口里双击运行，否则不仅权限异常，每次重启电脑还会报错找不到程序。
2. **正确处理 Gatekeeper 安全拦截**：从 GitHub Releases 下载的开源软件往往没有花钱向苹果申请商业公证（Notarization），浏览器下载时会自动给文件贴上一枚 `com.apple.quarantine`（下载隔离）扩展属性。在 macOS Sonoma 和 Sequoia 上，第一次打开常见两种弹窗：

### 情况 A：提示「无法打开“Clash Verge”，因为 Apple 无法检查其是否包含恶意软件」
- 点弹窗里的「完成」或「好」（注意：**千万别点“移到废纸篓”**）。
- 打开 **系统设置 → 隐私与安全性**，一直往下滚到「安全性」区块。
- 你会看到一行提示“已阻止使用 Clash Verge”，点击旁边的 **「仍要打开」**，验证 Touch ID 或输入开机密码，以后就再也不会拦你了。

### 情况 B：直接提示「“Clash Verge”已损坏，无法打开。你应该将它移到废纸篓」
很多新手看到“已损坏”三个字就以为文件下残了，反复重新下载五遍结果还是一样。其实文件根本没坏，这是 Apple Silicon 机型对未签名/自签名开源包更严格的隔离策略。

只要你确认 `.dmg` 确实是从官方 GitHub 仓库下载的，打开「终端（Terminal）」，粘贴下面这行命令回车（如果是其他软件，把名字换成实际 `.app` 名称）：

```bash
xattr -cr "/Applications/Clash Verge.app"
```

这行命令的作用仅仅是**清除这单个应用上的隔离标记**。敲完之后再双击打开，秒进主界面。

**强烈不建议的做法**：网上有些旧教程教人执行 `sudo spctl --master-disable` 来全局打开“任何来源”。这等于把整台 Mac 的安全大门全拆了，为了装一个开源工具把全局防护关掉完全没必要。只针对可信应用单独跑一次 `xattr -cr` 既干净又安全。

## 三、导入机场订阅、选配品牌与 macOS 分流最佳实践

客户端顺利打开后，接下来就是接订阅、调分流。订阅格式规范可以参考 [机场订阅指南](/guides/airport-subscription-guide/)。

### 1. 导入与自动更新设置
1. 登录你的机场面板，复制 **Clash / Mihomo 订阅链接**（如果用 v2rayN 则复制通用 Base64 订阅）。
2. 在 Clash Verge Rev 左侧点 **订阅（Profiles）**，把链接粘进顶部输入框点「导入」。
3. 单击新生成的配置卡片（卡片边框亮起才算激活生效）。
4. 右键该卡片点 **「编辑信息」**，把自动更新间隔改成 `720`（12 小时）或 `1440`（24 小时），省得机场换了中转入口 IP 你还在连旧地址。

### 2. Mac 用户怎么选机场？六家原生兼容品牌横向参考

很多 Mac 用户同时握着 iPhone、iPad 和 MacBook，对客户端生态的一致性（Clash Verge Rev / Stash / Shadowrocket 全兼容）和节点日常稳定性要求比较高。在梯子星球（TIZI PLANET）的 [机场品牌数据库](/brands/) 中，这六家均原生提供标准的 Clash YAML 与通用订阅，你可以按自己的月度用量和付费习惯直接挑选（以下均为折前标价，结算时别忘了填优惠码）：

1. **[光年梯](/brands/guangnianti/)**（优惠码 `GNT80`）：综合第一顺位。月付 18 元给到 120G，比同价位常规 100G 档多出 20%；如果你平时主要在 Mac 上查资料、写代码、跑 AI 工具，用量不算太夸张，它那档 **89 元/年的限时年付小包（每月 50G）** 折下来每月才七块多，套上优惠码之后当全年主力非常省心。
2. **[极连云](/brands/jilianyun/)**（优惠码 `JLY888`）：套餐覆盖面最全的一家。月付从 18 元 100G 到 122 元 1T 梯度完整，限时年付 96 元/年给到每月 60G；更讨喜的是它还提供 **399 元 600G 不限时一次性流量包（用完为止）**，在 Mac 客户端的 Profiles 里存一份当永久备用线，主力偶尔维护或出差应急时点一下就能切，完全没有按月清零的心疼感。
3. **[快狸](/brands/kuaili/)**（优惠码 `kl888`）：适合不想买年付、习惯按月灵活续费的用户。15 元 50G 低门槛切入，中段 **35 元 250G 的灵狸套餐** 单 GB 价格非常漂亮，Mac 上看 4K 视频、同步海外云盘、拉大型依赖库都够用。
4. **[速界](/brands/sujie/)**（优惠码 `sujie888`）：同样 15 元 50G 起步，五档月付（50G / 130G / 260G / 550G / 1T）阶梯清晰，25 元极速版给 130G，适合按固定预算平滑升级的用户。
5. **[边缘节点](/brands/bianyuanjiedian/)**（优惠码 `xk808`）：跳过超低价小包，25 元/月 100G 直接切入中端简洁路线。如果你手里已经有一家主力机场，想给 Mac 再挂一条不同上游的备用线做交叉容灾，搭配 `xk808` 是个很干净的补充。
6. **[可信云](/brands/kexinyun/)**（优惠码 `kxy80`）：全系每档流量都比市面常规档位多出一截（15 元 60G、25 元 150G、50 元 300G、100 元 600G、200 元 1.2T），如果你的 Mac、iPhone、iPad、Apple TV 全家桶都共用一个订阅，每档多出来的流量余量非常实用。

### 3. 规则模式（Rule）与固定敏感服务出口

导入激活后，切到 **代理（Proxies）** 页面，确保顶部运行模式停在 **规则（Rule）**，不要长期开「全局（Global）」。
- 刷常规网页、看 YouTube，可以用策略组里的「自动选择」或手动挑一个低延迟香港/日本/新加坡节点。
- 登录 **ChatGPT、Claude、Cursor、Apple 美区账号或海外网银** 时，务必在对应的策略组里**手动锁定一个单一地区的固定节点**（例如日本、新加坡或美国），避免自动测速组来回切 IP 触发平台风控。

### 4. 用全局扩展覆写（Merge）把私人规则和苹果服务护住

在 macOS 上用 Clash Verge Rev，最怕的一件事就是辛辛苦苦在机场 YAML 里加了几条公司内网直连、HomeLab NAS 域名和 AI 强制代理规则，第二天订阅自动更新，全被冲得干干净净。

标准做法是在 **订阅（Profiles）** 页面下方找到 **全局扩展覆写配置（Merge）**，右键点编辑，把私人规则和 Fake-IP 排除项写在这里。下面这份模板专为 Mac 环境调过，直接按你的策略组名称微调即可用：

```yaml
prepend-rules:
  # 公司内网与家庭局域网 NAS 强制直连
  - DOMAIN-SUFFIX,local,DIRECT
  - DOMAIN-SUFFIX,corp.company.internal,DIRECT
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  # 海外 AI 与开发核心站点强制走代理（组名按订阅实际名称填写）
  - DOMAIN-SUFFIX,openai.com,PROXY
  - DOMAIN-SUFFIX,anthropic.com,PROXY
  - DOMAIN-SUFFIX,cursor.sh,PROXY

dns:
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "localhost.ptlogin2.qq.com"
    - "*.apple.com"
    - "*.icloud.com"
```

把 `*.local`、`*.apple.com` 和 `time.*.com` 放进 `fake-ip-filter` 之后，即便你全天开着 TUN 模式，macOS 的系统校时、局域网 Bonjour 打印机发现、AirDrop 握手以及 iCloud 同步也能拿到真实 IP，大幅减少莫名其妙的苹果生态小毛病。

顺带提一句：如果你换了新 MacBook 想把这套订阅和覆写无损搬过去，Clash Verge Rev 在 macOS 上的配置目录藏在 `~/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev/`。访达按 `Cmd + Shift + G` 粘贴路径就能直达，把里面的 `profiles` 文件夹和 `.yaml` 配置打包加密备份即可；新电脑装好软件后重新授权一次 Service Mode，千万别直接照搬旧机器的系统级 Helper 文件。

## 四、系统代理 vs TUN 模式：macOS 权限与网络接口的关键差异

想系统理解这两种接管方式的底层原理，可以先看 [TUN 模式与系统代理的区别](/guides/tun-vs-system-proxy/)。落到 macOS 实战里，有三个和 Windows 截然不同的地方你一定要知道。

### 1. 系统代理是“按网络接口独立生效”的

在 macOS 的 **系统设置 → 网络** 里，你的 `Wi-Fi`、外接扩展坞的 `USB 10/100/1000 LAN`（有线网）、甚至手机的 `iPhone USB` 热点，**各自拥有一套独立的代理开关**。

当你在 Clash Verge Rev 里打开 **系统代理** 时，客户端会调用 macOS 的 `networksetup` 接口，把当前活跃接口的 HTTP、HTTPS、SOCKS 代理指向 `127.0.0.1:7897`。
- **常见坑点**：你在工位插着网线打开了系统代理，拔掉网线去会议室连 Wi-Fi 时，偶尔会出现新接口的代理状态没同步过来。解决办法很简单：点一下顶部菜单栏的小图标，把「系统代理」关掉再重开一次，就会重新同步到当前活跃网卡。
- **适用范围**：Safari、Chrome、Edge、Arc、Raycast、Slack、新版微信等绝大多数走 macOS `CFNetwork` / 系统配置的图形 App 都会立刻生效，且**零额外耗电**，完全不干扰 AirDrop 和局域网设备。

### 2. 开启 TUN 模式（`utun` 虚拟网卡）与特权 Helper 授权

如果你写代码要跑 `Terminal`、`iTerm2`、`Warp`、`Homebrew`、`Git`、`Python pip`、`uv`、`npm`、`Cargo`、`Docker / OrbStack`，或者玩外服游戏、用不支持系统代理的桌面软件，就需要开 **TUN 模式** 了。

在 Clash Verge Rev 里启用 TUN 的标准步骤：
1. 进入 **设置 → 系统设置**，点击 **服务模式（Service Mode）** 右侧的小盾牌图标。
2. macOS 会弹出管理员授权框，输入开机密码（注意：这里通常不支持 Touch ID，需要手打密码）完成后台特权守护进程（`launchd` Helper）的安装。
3. 等小盾牌变绿后，打开 **TUN 模式** 开关，并顺手把上面的 **「系统代理」开关关掉**，避免流量重复绕道。
4. **macOS Sequoia（15.x）新增权限提醒**：如果你升级到了 macOS 15 及以上版本，首次开启 TUN 或局域网功能时，系统可能会弹出「“Clash Verge”想要查找并连接到本地网络上的设备」，务必点 **允许**（也可在「系统设置 → 隐私与安全性 → 本地网络」里确认已打开），否则访问局域网或虚拟网卡转发可能被系统拦截。

### 3. 开启 TUN 后和苹果生态功能的和平共处

Mac 用户最爱用的 **AirDrop（隔空投送）、Handoff（接力）、通用控制（Universal Control）、随航（Sidecar）** 以及 **iPhone 镜像**，底层都重度依赖局域网 mDNS / Bonjour 广播和私有网段直连。

如果你一开 TUN 就发现 AirDrop 搜不到旁边的 iPhone 了，或者 iCloud 照片同步变慢，去检查这两处：
- **关闭 iCloud 专用代理（Private Relay）**：如果你订阅了 iCloud+ 并在「系统设置 → Apple 账户 → iCloud → 专用代理」里打开了它，它会和第三方代理客户端的 TUN/DNS 产生严重冲突（Safari 频繁提示“无法连接到专用代理”或直接白屏）。使用机场客户端时，建议关闭 iCloud 专用代理。
- **确认 TUN 设置里排除了局域网与苹果本地段**：在 Clash Verge Rev 的 TUN 设置里，确保开启了 **自动路由（Auto Route）**，并且在 `route-exclude-address` 或分流规则顶部保留了私有网段直连（`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`、`fe80::/10`）。同时，如果在 Fake-IP 模式下某些苹果服务（如 Apple Pay、推送通知、时间同步）异常，在覆写配置的 `dns.fake-ip-filter` 里把 `*.apple.com`、`*.icloud.com`、`*.local` 加进去就能稳如泰山。

## 五、Mac 开发者必备：Zsh 终端、Homebrew、Git 与容器代理技巧

很多资深 Mac 开发者平时**并不常驻 TUN 模式**（为了极致省电、不打扰公司内网 VPN，也不碰 AirDrop），而是采用 **“日常只开系统代理 + 终端按需一键挂代理”** 的组合。这套方案在 macOS 上调顺之后极其优雅。

### 1. 在 `~/.zshrc` 里配好 `proxy_on` / `proxy_off` 快捷指令

macOS 默认终端 Shell 是 Zsh。打开终端执行 `nano ~/.zshrc`（或 `code ~/.zshrc`），在文件末尾贴入下面这段函数（以 Clash Verge Rev 默认端口 `7897` 为例；用 v2rayN 改成 `10808`，用 Stash 默认是 `7890`）：

```zsh
# --- 梯子星球推荐：macOS Zsh 代理快捷开关 ---
proxy_on() {
  local port=${1:-7897}
  export http_proxy="http://127.0.0.1:${port}"
  export https_proxy="http://127.0.0.1:${port}"
  export HTTP_PROXY="http://127.0.0.1:${port}"
  export HTTPS_PROXY="http://127.0.0.1:${port}"
  export all_proxy="socks5://127.0.0.1:${port}"
  export ALL_PROXY="socks5://127.0.0.1:${port}"
  export no_proxy="localhost,127.0.0.1,::1,.local,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
  echo "终端代理已开启 -> 127.0.0.1:${port}"
}

proxy_off() {
  unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY all_proxy ALL_PROXY
  echo "终端代理已关闭"
}

proxy_status() {
  if [[ -n "$https_proxy" ]]; then
    echo "当前已启用终端代理: $https_proxy"
    curl -sI --connect-timeout 3 https://www.google.com | head -n 1
  else
    echo "当前未启用终端代理（直连状态）"
  fi
}
```

保存后执行 `source ~/.zshrc` 立即生效。这套函数比简单的 `alias` 好用得多：
- 同时导出了大小写环境变量（有些老旧 Go/Python/Java 工具只认大写的 `HTTPS_PROXY`，而 `curl` 认小写的 `https_proxy`，全写上省得踩坑）。
- 顺手配了 `no_proxy`，保证你本地起服务调试 `curl http://127.0.0.1:3000` 时不会傻傻地发去代理服务器报错 `502`。
- 支持临时指定端口：平时直接敲 `proxy_on` 走 `7897`，哪天临时切到 v2rayN 时敲 `proxy_on 10808` 就能秒切端口。
- 敲 `proxy_status` 一眼看清当前窗口有没有挂代理，顺带测一下 Google 能不能通。

### 2. Homebrew、Git 与 SSH 避坑

- **Homebrew 装软件卡死**：在终端敲完 `proxy_on` 后，再跑 `brew update` 或 `brew install` 就会自动走代理。如果遇到某些 bottle 依然下载慢，检查一下你以前是不是配过国内镜像环境变量（如 `HOMEBREW_BREW_GIT_REMOTE`），代理和国内镜像混用有时反而更慢，二选一即可。
- **Git 定向代理 GitHub**：不想每次拉代码都敲 `proxy_on`，可以直接让 Git 只对 GitHub 走代理，国内 Gitee 和公司 GitLab 保持直连：
```zsh
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy http://127.0.0.1:7897
```
- **Git SSH（22 端口被阻断）走本地代理**：编辑 `~/.ssh/config`，加上这段（利用 macOS 自带的 `nc` 走 SOCKS5 转发，不用装额外工具）：
```sshconfig
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
```

### 3. Docker Desktop、OrbStack 与常用 IDE（VS Code / Cursor / Xcode）的代理细节

在 Mac 上拉 Docker Hub 镜像慢或超时，如果你用的是 **OrbStack**（Mac 上极受欢迎的轻量 Docker 替代品），它非常聪明——默认会自动读取 macOS 系统代理，只要客户端开着系统代理或 TUN，OrbStack 里的 `docker pull` 几乎开箱即用。

如果你用的是官方 **Docker Desktop for Mac**，偶尔不认系统代理时，打开 Docker Desktop → **Settings → Resources → Proxies**，打开 **Manual proxy configuration**，把 HTTP 和 HTTPS proxy 都填成 `http://127.0.0.1:7897`，Bypass 填 `localhost,127.0.0.1,.local`，点 Apply & Restart 即可满速拉镜像。

另外，Mac 开发者还有一个极其隐蔽的坑：**从程序坞（Dock）或聚焦搜索（Spotlight）直接点开的 GUI 软件（如 VS Code、Cursor、JetBrains IDE），不会继承你在 `~/.zshrc` 里写的 `proxy_on` 环境变量**。很多人明明在终端里 `curl` 通了，切回 Cursor 装插件或调模型接口却依然超时，原因就在这里。
- **VS Code / Cursor**：如果不打算开 TUN，按 `Cmd + ,` 打开设置，搜 `proxy`，把 `Http: Proxy` 设为 `http://127.0.0.1:7897`，`Http: Proxy Support` 设为 `override` 或 `on`；在 Cursor 里如果遇到流式补全或 HTTP/2 断连，把 `cursor.general.disableHttp2` 勾选上往往有奇效。
- **Python（`pip` / `uv`）与 Node（`npm` / `pnpm`）**：在终端执行完 `proxy_on` 后，绝大多数现代包管理器都会直接读取 `HTTPS_PROXY`。遇到某些老旧脚本报 `Missing dependencies for SOCKS support`，说明它不认 `all_proxy="socks5://..."`，只需把环境变量里的 `all_proxy` 临时 `unset` 掉，只保留 `http_proxy` 和 `https_proxy` 即可。
- **Xcode 与 Swift Package Manager**：Xcode 底层依赖系统的 `URLSession` 与 `git`，拉取 GitHub 上的 Swift 包时，只要你配好了上面的 Git 定向代理或开启了系统代理/TUN，下载速度就能拉满。

## 六、多工具共存、局域网共享与 MacBook 续航优化

买 MacBook 的人大多看重两件事：离电续航长、桌面和开发工具丝滑不折腾。把代理客户端塞进日常工作流之后，以下几个高频共存场景如果不提前理顺，用起来会非常别扭。

### 1. 与公司 VPN（AnyConnect / GlobalProtect / Tailscale / WireGuard）共存

在公司办公或远程连家里内网时，很多 VPN 客户端本身也会创建一张 `utun` 虚拟网卡，并且向 macOS 路由表注入内网路由。
- **与企业 VPN 共存**：连公司 VPN 时，**先关掉 Clash Verge Rev 的 TUN 模式，只保留「系统代理」**。然后在 Clash Verge Rev 的「设置 → 系统设置 → 系统代理设置」中，把公司内网域名后缀（例如 `*.corp.internal`、`*.oa.company.com`）和内网网段写进 **系统代理绕过列表**。这样内网办公走企业 VPN，浏览器查 GitHub/Google 走机场，互不抢路由。
- **与 Tailscale 共存**：如果你同时开 Tailscale 远程连家里的 NAS 或 Mac mini，又想开着 Clash Verge Rev 的 TUN，记得在 TUN 设置的 `route-exclude-address` 中排除 Tailscale 的 CGNAT 网段 `100.64.0.0/10`，并且不要把 Tailscale 的 MagicDNS 域（`*.ts.net`）送进 Fake-IP，这样两边同时开着也能相安无事。

### 2. 与 Proxyman / Charles 抓包工具和平共处

Mac 上做前端或 App 抓包，Proxyman 和 Charles 几乎是标配。它们启动时都会自动修改 macOS 的系统代理指向 `127.0.0.1:9090` 或 `8888`。
- 如果你开着代理客户端的 **「系统代理守卫（Proxy Guard）」**，代理客户端每隔几秒就会把系统代理强行抢回 `7897`，结果抓包工具列表里一条请求都抓不到。
- **标准联动姿势**：打开 Proxyman / Charles 抓包前，先在 Clash Verge Rev 里关掉「系统代理守卫」和「系统代理」；接着在抓包工具的 **External Proxy（外部上游代理）** 设置里填入 `HTTP / HTTPS -> 127.0.0.1:7897`。这样流量就会按「浏览器/App → Proxyman 解密抓包 → Clash Verge Rev 分流 → 机场节点」的顺序串起来，既能看清明文接口包，又能流畅访问海外后端。

### 3. 给家里的 Apple TV、Switch 或测试机共享 Mac 的代理

家里客厅有 Apple TV 看奈飞，或者 Switch 下载更新慢，不想折腾软路由时，直接让它们临时蹭 Mac 的代理非常方便：
1. 在 Clash Verge Rev 的 **设置 → Clash 设置** 中开启 **允许局域网连接（Allow LAN）**，记下混合端口（如 `7897`）。
2. 在终端敲一行命令查出 Mac 当前的局域网 IP（Wi-Fi 通常是 `en0`）：
```zsh
ipconfig getifaddr en0
```
3. 去 **系统设置 → 网络 → 防火墙**，如果你开启了 macOS 防火墙，确保允许 Clash Verge / Mihomo 接收传入连接。
4. 在手机、iPad 或游戏机的 Wi-Fi 设置里，把 HTTP 代理改成「手动」，服务器填刚查到的局域网 IP（如 `192.168.1.18`），端口填 `7897`。

**安全提醒**：带 MacBook 去咖啡馆、机场、高铁站或酒店连公共 Wi-Fi 时，**务必把「允许局域网连接」关掉**。公共网络里如果开着无密码的局域网代理端口，同一热点下的陌生设备可以直接扫描并占用你的机场流量。

### 4. MacBook 离电续航与发热优化：别让代理悄悄吃掉电量

不少 MacBook Air（无风扇机型）用户反馈，装了代理软件后合盖待机掉电变快，或者轻度浏览网页机身微微温热。排查下来通常逃不开三个原因：
- **用错了 Intel 转译版**：打开「活动监视器 → CPU」，看一眼 `mihomo` 或 `Clash Verge` 旁边的「种类」一栏。如果写着 **Intel** 而不是 **Apple**，赶紧卸载换成 `aarch64/arm64` 原生版，CPU 占用直接腰斩。
- **订阅里的自动测速间隔太短**：部分机场下发的 YAML 里把 `url-test` 策略组的 `interval` 设成了 `60` 秒甚至 `30` 秒，意味着后台每分钟都在并发唤醒网卡去探测几十个节点，MacBook 根本没法进入深度节能状态。建议在全局覆写里把不需要的高频自动测速拉长到 `300~600` 秒，或者干脆手动选一个稳如老狗的主力节点。
- **TUN 协议栈选择**：日常只看网页时优先开「系统代理」（几乎零耗电）；必须开 TUN 时，在 macOS 上 `system` 或 `mixed` 栈的 CPU 占用明显低于纯用户态的 `gvisor` 栈，只有在遇到极个别驱动冲突时才切去 `gvisor`。

### 5. 三分钟看懂日志与连接面板：自己做精准排障

网页打不开时别急着怪机场，也别盲目重启电脑，用 macOS 的工具链三步就能定性：
1. 打开 Clash Verge Rev 的 **连接（Connections）** 页面，在搜索框输入打不开的域名（比如 `claude.ai` 或 `github.com`），看「规则（Rule）」和「链路（Chains）」两列：命中了 `DIRECT` 就是分流规则漏了；命中了代理节点但下载字节数一直是 `0 B`，说明当前节点不通，换个地区节点再试。
2. 开 TUN 模式时，如果在终端里 `ping google.com` 看到返回 `198.18.0.x` 这种内网不像内网、公网不像公网的 IP，**不要惊慌**——这是 Mihomo `fake-ip` 机制的正常表现，用来把域名和真实解析解耦、彻底规避本地 DNS 污染。想验证外网出口真实 IP，应该跑 `curl -s https://api.ip.sb/ip` 或 `curl -s https://ipinfo.io/json`。
3. 想要在 Stash for macOS 或 v2rayN macOS 版上获得同样清爽的体验，思路完全相通：Stash 胜在原生 Swift 低内存占用和 iCloud 自动同步给 iPhone；v2rayN 胜在同时养着 Xray（VLESS Reality）和 `sing-box`（Hysteria2）多内核，不挑订阅格式。根据自己手头的节点类型选顺手的那把趁手工具就行。

## 七、菜单栏高频操作、开机自启与登录项核对

Mac 屏幕顶部那条菜单栏（Menu Bar）是日常控制代理最顺手的地方。配置好之后，你一个月可能都用不着打开一次客户端主窗口：

1. **开启无感自启**：在 Clash Verge Rev 的 **设置 → Verge 设置** 中，同时打开 **开机自启（Auto Launch）** 和 **静默启动（Silent Start）**。
2. **核对 macOS 登录项权限**：升级过 macOS 系统的用户有时会发现“客户端里明明勾了开机自启，重启电脑却没起来”。打开 **系统设置 → 通用 → 登录项与扩展**，检查两处：
   - 「登录时打开」列表里有没有 Clash Verge（没有可以点 `+` 手动把应用程序里的它加进去）。
   - 下方「允许在后台」列表里，确认对应的后台辅助项（Service/Helper）开关处于**开启**状态。如果之前手滑关了这里，TUN 的服务模式就会一直显示灰色启动失败。
3. **顶部菜单栏图标被刘海屏挡住了怎么办？** 14 寸和 16 寸 MacBook Pro 的屏幕刘海经常把右边图标挤没。可以装一个免费开源的菜单栏整理工具（如 **Ice** 或 **Hidden Bar**），把平时不看的输入法、蓝牙图标收起来，把代理客户端的菜单栏图标常驻在显眼位置，随时单击切换节点或开关系统代理。

### 4. 利用 macOS「网络位置」和系统升级后体检，彻底告别反复改配置

如果你经常带着 MacBook 在“家里 Wi-Fi”、“公司有线扩展坞”和“咖啡馆热点”三个环境来回切换，甚至还折腾过自定义 DNS 或静态 IP，不妨用一下 macOS 自带但很多人从没点开过的 **「位置（Locations）」** 功能（路径：**系统设置 → 网络 → 右下角 `...` 图标 → 位置 → 编辑位置**）。

你可以分别建一个 `家庭` 和一个 `公司` 位置：在 `公司` 位置里配好内网 DNS 和绕过列表，在 `家庭` 位置里保持干净的自动 DHCP。切换地点时只需点一下苹果菜单里的「位置」，网络参数整套秒切，完全不会互相污染。

另外，**每次升级 macOS 大版本（例如从 Sonoma 升到 Sequoia，或跨代安全更新）之后**，建议顺手花一分钟做一次四步体检：
1. 打开 **系统设置 → 隐私与安全性 → 本地网络**，确认代理客户端的本地网络访问开关依然是打开状态（系统大升级偶尔会重置第三方 App 的本地网络授权）。
2. 打开 **系统设置 → 通用 → 登录项与扩展**，确认后台辅助服务（Helper / Service）没有被系统误关。
3. 在终端敲一句 `scutil --dns | head -n 30`，确认 DNS 解析器列表干净，没有残留多年前旧 VPN 遗留下来的失效内网 DNS。
4. 打开客户端手动点一次 **更新订阅** 并测试主力节点延迟，确认 `utun` 虚拟网卡或系统代理在新版内核下一切正常。

## 八、macOS 常见故障急救手册（含终端一键清理命令）

Mac 用久了，合盖睡眠、切 Wi-Fi、插拔扩展坞、强杀进程都可能让网络状态出现短暂错乱。遇到下面六种情况，按步骤 30 秒搞定：

### 情况 1：强制退出客户端后，Safari / Chrome 全部打不开网页
- **图形界面急救**：打开 **系统设置 → 网络** → 点当前正在用的 **Wi-Fi**（或有线以太网）→ 点 **详细信息** → 左侧选 **代理** → 把「网页代理 (HTTP)」「安全网页代理 (HTTPS)」「SOCKS 代理」三个开关全部关掉，点「好」。
- **终端极客急救**（比点五层菜单快十倍）：打开终端直接跑这三行命令（如果你插的是有线网，把 `"Wi-Fi"` 换成你的网络服务名，可用 `networksetup -listallnetworkservices` 查看）：
```zsh
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```
想确认系统代理到底有没有彻底清干净，敲一句 `scutil --proxy`，看到 `HTTPEnable : 0`、`HTTPSEnable : 0`、`SOCKSEnable : 0` 就说明 100% 干净了。

### 情况 2：MacBook 合盖睡眠一晚，早上打开屏幕所有网页都在转圈
- **原因**：Apple Silicon Mac 开启了“电能小憩（Power Nap）”或合盖唤醒时，`utun` 虚拟网卡的路由优先级错乱，或者之前建立的 TLS 长连接已经被远端机场掐断但本地还以为活着。
- **解决**：点顶部菜单栏的客户端图标，把「TUN 模式」或「系统代理」关掉等 2 秒再重新打开；如果还是转圈，点菜单栏里的 **重启内核**，通常 3 秒内全网复活。

### 情况 3：开启代理后能上外网，但国内网站解析极慢或加载不全
- **排查一**：确认不是误开了「全局（Global）」模式，切回 **规则（Rule）**。
- **排查二**：清一次 macOS 的系统 DNS 缓存（尤其是刚切换过公司内网、机场 DNS 或改过 `/etc/hosts` 之后）：
```zsh
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
```
更多关于国内域名解析绕路和 DNS 泄漏的深层排查，可以参考 [DNS 泄漏与污染排查](/guides/dns-troubleshooting/)。

### 情况 4：卸载旧版 Clash 客户端后，菜单栏或后台还有残留 Helper 服务
如果你以前装过早已停更的旧版 ClashX Pro 或其他需要安装 Helper 的代理软件，直接把 `.app` 拖进废纸篓**并不会删掉后台的 root 特权服务**，有时会和现在新装的 Clash Verge Rev 抢端口或导致 TUN 启动失败。
- **稳妥清理**：在卸载任何带 TUN 服务的 Mac 客户端前，先在软件设置里点一次 **卸载服务模式（Uninstall Service）**，再去应用程序文件夹把它删掉。如果旧软件早删了，去「系统设置 → 通用 → 登录项与扩展 → 允许在后台」里把旧名字关掉，并检查 `/Library/PrivilegedHelperTools/` 和 `/Library/LaunchDaemons/` 里是否有残留的旧 plist 项。

### 情况 5：明明节点测速全绿，浏览器却提示连接被拒绝
- 检查是否同时开了两款代理软件（比如后台忘关的 Stash、Surge、v2rayN 或 Proxyman）抢占了 `7897` 端口。终端敲 `lsof -i :7897` 一秒抓出占端口的进程。
- 检查 Chrome / Arc 里是不是装了指向旧端口的 SwitchyOmega / ZeroOmega 插件，把它切回「系统代理」或直接停用。

### 情况 6：更新订阅失败，提示证书错误或超时
- 先看一眼 Mac 右上角系统时间是否准确（进「系统设置 → 通用 → 日期与时间」打开自动设定日期与时间）。
- 如果本地宽带拦截了机场订阅域名，可以临时用 iPhone 开个人热点连一下，把订阅拉取更新完再切回 Wi-Fi；或者勾选客户端的「使用代理更新订阅」。完整排障流程可查阅 [机场订阅更新失败排查](/guides/subscription-update-failed/)。

### 情况 7：同一台 Mac 上，Safari 能开海外网页，Chrome 或 Arc 却死活打不开
这种“浏览器分裂”在 macOS 上非常常见，根因通常是各家浏览器对系统代理和 DNS 的接管策略不同：
- **Chrome / Edge / Arc 内置的「安全 DNS（DNS over HTTPS）」**：当你开启客户端的 TUN 模式（Fake-IP）时，如果浏览器里开启了自定义 DoH，浏览器会绕过客户端直接去查外部 DNS，结果拿到的真实 IP 跟内核里的域名规则对不上，导致分流失效或反复加载失败。去浏览器设置里搜 `DNS`，暂时关闭「使用安全 DNS」即可恢复统一分流。
- **Safari 叠加了 iCloud 专用代理**：Safari 是唯一会触发 iCloud Private Relay 的浏览器。如果只有 Safari 打不开或提示无法连接专用代理，其他浏览器全部正常，去「系统设置 → Apple 账户 → iCloud → 专用代理」把它关掉，或者在当前 Wi-Fi 的「详细信息」里关闭「限制 IP 地址跟踪」再刷新试试。
- **浏览器多配置档隔离玩法**：如果你平时既要登国内电商/网银后台，又要频繁查海外开发文档，可以把 Clash Verge Rev 的系统代理和 TUN 都关掉（只让内核安静监听 `127.0.0.1:7897`），日常国内业务全放 Safari 直连，专门在 Chrome 里装一个 **ZeroOmega** 扩展指向 `127.0.0.1:7897`。这样即便代理客户端意外闪退，Safari 里的国内会议和后台业务也完全不受影响。

### 情况 8：终端 `curl` 或 `git` 报错 `LibreSSL SSL_connect`、`Connection reset by peer`
在 macOS 终端里看到 `LibreSSL SSL_connect: SSL_ERROR_SYSCALL` 或 `Failed to connect to 127.0.0.1 port 7897` 时，按下面两步一分钟就能定位：
1. **先查端口有没有对上**：很多时候你从网上的教程抄了 `7890`，但 Clash Verge Rev 新版默认混合端口是 `7897`，v2rayN 默认是 `10808`。跑一句 `lsof -nP -iTCP -sTCP:LISTEN | grep -E "mihomo|xray|sing-box|Stash"`，就能直接看到当前代理内核真正在监听的端口号。
2. **用单条命令剥离环境变量干扰**：临时不走 `~/.zshrc`，直接用 `curl -v -x http://127.0.0.1:7897 https://www.google.com/generate_204` 测试。如果这条命令返回 `HTTP/1.1 204 No Content`，说明代理内核和节点完全健康，问题出在你终端里残留了旧的 `HTTP_PROXY` 或 `all_proxy` 冲突变量；如果连这条直接指定端口的命令都报 TLS 握手重置，那就是当前选中的机场节点本身不通或被阻断，直接在客户端换一个地区节点就能解决。

## 九、苹果全家桶协同与延伸阅读

把 Mac 这台主力生产力工具配顺之后，如果你手里还有 iPhone、iPad 或者另一台 Windows 台式机，可以顺着下面几篇继续打通全平台体验：
- iPhone / iPad 上想用与 Clash 完全一致的 YAML 规则和 iCloud 同步：[Stash 订阅教程](/guides/stash-subscription/)
- iPhone 上最经典轻量的老牌工具配置指南：[Shadowrocket 小火箭订阅教程](/guides/shadowrocket-subscription/)
- 深入了解 Clash Verge Rev 的扩展覆写、DNS 与策略组细节：[Clash Verge Rev 配置教程](/guides/clash-verge-rev-setup/)
- 家里还有一台 Windows 电脑需要同步配置：[Windows 机场客户端安装与配置](/guides/windows-airport-client/)
