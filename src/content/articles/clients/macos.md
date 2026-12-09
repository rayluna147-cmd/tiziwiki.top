---
permalink: "clients/macos"
title: "Mac机场客户端选择指南"
seoTitle: "Mac机场客户端选择指南｜macOS Apple Silicon与Intel方案 - 梯子星球"
description: "全面对比 macOS（Apple Silicon M1-M4 与 Intel）平台主流机场客户端：Clash Verge Rev、Stash、Mihomo Party、sing-box 与 Surge，涵盖增强模式与命令行代理配置。"
category: "clients"
tags:
  - "macOS"
  - "Mac"
  - "Apple Silicon"
  - "Clash Verge Rev"
  - "Stash"
keywords:
  - "Mac机场"
  - "Mac机场推荐"
  - "机场Mac客户端"
  - "macOS机场客户端"
  - "Mac Clash客户端"
  - "Mac V2Ray客户端"
  - "M系列芯片机场客户端"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "在 macOS（含 M1/M2/M3/M4 Apple Silicon 与 Intel 机型）上选择机场客户端，开源免费首选 Clash Verge Rev（基于 Tauri + Mihomo 内核，资源占用极低且原生适配 M 系列芯片）；如果已习惯 Apple 生态原生体验并需要与 iPhone/iPad 通过 iCloud 同步 Clash 配置，可选择 Stash；若偏向多内核或轻量化终端集成，v2rayN macOS 版与 sing-box 也是稳健选择。"
featured: true
faqs:
  - question: "M1/M2/M3/M4 芯片的 Mac 下载客户端要注意什么？"
    answer: "务必选择标有 `aarch64` 或 `arm64`（Apple Silicon）的原生安装包，避免下载 `x64`（Intel）版本。虽然 macOS 可通过 Rosetta 2 转译运行 Intel 程序，但代理客户端属于高频转发网络数据的后台常驻工具，原生 ARM64 版本在功耗、发热与高吞吐稳定性上明显更优。"
  - question: "Mac 打开开源客户端时提示「无法验证开发者」或「已损坏，无法打开」怎么办？"
    answer: "这是 macOS Gatekeeper 对未缴纳 Apple 开发者年费签名的开源软件的常规安全拦截。在确保安装包来自官方 GitHub Releases 的前提下，可在系统「隐私与安全性」中点击「仍要打开」，或在终端运行 `xattr -cr /Applications/应用名.app` 移除下载隔离标记即可正常启动。"
  - question: "Mac 上开启 TUN 模式（增强模式）会影响 AirDrop 或局域网设备吗？"
    answer: "配置得当时不会影响。Clash Verge Rev（Mihomo 内核）和 Stash 在开启 TUN 或增强模式时，默认会绕过私有局域网网段与 Apple 本地发现协议（mDNS / Bonjour）。若遇到隔空投送变慢，检查 `fake-ip-filter` 中是否保留了 `*.local` 与 `*.lan` 排除项即可。"
  - question: "Mac 终端（iTerm2 / Zsh）为什么开了系统代理还是无法 git clone 或 curl？"
    answer: "因为 macOS 命令行工具默认不读取系统网络偏好设置中的 HTTP/SOCKS 代理。解决方式有两种：一是在终端配置文件 `~/.zshrc` 中封装快捷命令导出 `http_proxy`、`https_proxy` 和 `all_proxy` 环境变量；二是直接在客户端中开启 TUN / 增强模式接管全部底层流量。"
  - question: "Stash、Surge 和 Clash Verge Rev 在 Mac 上怎么选？"
    answer: "Clash Verge Rev 免费开源、性能轻量，适合绝大多数 Mac 用户；Stash 支持 iOS/macOS 买断跨端同步且完整兼容 Clash 规则，适合深度苹果全家桶用户；Surge 则是面向专业网络调试与高阶规则玩家的商业旗舰，授权门槛较高，普通机场用户并非必需。"
references:
  - title: "Clash Verge Rev macOS 发行版"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
    note: "提供 Apple Silicon (aarch64) 与 Intel (x64) 原生 DMG 安装包。"
  - title: "Stash 官方文档"
    url: "https://stash.wiki/"
    note: "面向 macOS 与 iOS 的原生 Clash 规则兼容客户端。"
  - title: "梯子星球客户端百科总览"
    url: "/clients/"
    note: "对比桌面与移动端全生态客户端方案。"
relatedPermalinks:
  - "clients/clash-verge-rev"
  - "clients/stash"
  - "clients/clash"
  - "clients/windows"
  - "clients/linux"
  - "clients/ios"
---

刚从 Windows 换到 MacBook 的朋友，在折腾代理软件时往往会经历一段短暂的“水土不服”：从 GitHub 下载了 `.dmg` 拖进应用程序文件夹，双击却弹出一个冷冰冰的“已损坏，无法打开，你应该将它移到废纸篓”；好不容易放行打开了，Safari 能刷海外网站，打开终端敲一行 `brew install` 或 `git clone` 却卡在那里一动不动；开了虚拟网卡之后，原本顺滑的 AirDrop 隔空投送偶尔找不着 iPhone，合上盖子睡一晚再掀开，网页又开始转圈圈。

这些体验上的小摩擦，根源在于 macOS 的底层网络栈与安全哲学和 Windows 截然不同。macOS 拥有严格的 **Gatekeeper 公证签名拦截**、独立的 **Network Extension（网络扩展）与 `utun` 虚拟接口机制**、极其看重能耗比的 **Apple Silicon（M1/M2/M3/M4）统一内存架构**，以及深度依赖命令行与局域网 Bonjour/mDNS 协同的生态习惯。

在 Mac 上挑机场客户端，绝不是“能连上就行”那么简单——它得足够省电、不在后台悄悄吃掉几百兆内存或让 MacBook Air 莫名温热，得原生支持 Apple Silicon，得在休眠唤醒后稳稳续上连接，最好还能兼顾你终端里的开发工具和手边的 iPhone。梯子星球这篇指南就把 macOS 平台主流客户端的真实差异、芯片与权限细节、Zsh 终端配置、常见坑点以及机场订阅搭配一次讲透。

## 一、macOS 主流机场客户端横向对比

macOS 上的代理客户端明显分为两大阵营：一边是活跃在 GitHub 上的**免费开源跨平台派**（基于 Mihomo、sing-box 或 Xray 内核），另一边是深耕苹果生态、采用 Swift/SwiftUI 原生开发的**商业买断或订阅派**。下表整理了当前仍在高频维护的主流选项：

| 客户端 | 授权模式 | 芯片支持 | 底层引擎 | 核心优势 | 推荐人群 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Clash Verge Rev](/clients/clash-verge-rev/)** | 免费开源 | ARM64 / Intel | Mihomo (原 Clash.Meta) | Tauri 调用系统原生 WebKit 渲染，内存占用极低，支持服务模式 TUN 与覆写脚本 | **绝大多数 Mac 用户的首选** |
| **Mihomo Party** | 免费开源 | ARM64 / Intel | Mihomo | 图形化覆写开关丰富、内置内核切换与 WebDAV 配置同步直观 | 喜欢在界面里精细调参、不想手写 YAML 的用户 |
| **[Stash](/clients/stash/)** | 付费买断（App Store / 官网） | ARM64 / Intel | 自研兼容 Clash 规则引擎 | 原生 SwiftUI 界面，支持 macOS / iOS / tvOS iCloud 配置同步与系统级增强模式 | 苹果全家桶 Clash 规则用户 |
| **[v2rayN](/clients/v2rayn/)** | 免费开源 | ARM64 / Intel | Xray / sing-box / Mihomo | 多内核自由切换、节点批量真连接测速强，兼容通用 V2Ray 订阅与自建节点 | 同时管理机场与自建 VPS 的开发者 |
| **[sing-box](/clients/sing-box/)**（SFM） | 免费开源（App Store 提供 SFM） | ARM64 / Intel | sing-box | 原生集成苹果 Network Extension，极简低功耗，支持 JSON 统一路由 | 熟悉 sing-box 配置体系的极客用户 |
| **Surge for Mac** | 高价商业授权 | ARM64 / Intel | 自研网络引擎 | 顶级的 HTTP/HTTPS 抓包、MitM 脚本改写、Ponte 异地组网与软路由网关能力 | 专业网络工程师、移动开发调试与重度极客 |

> **老用户迁移提醒**：前几年在 Mac 圈里几乎人手一个的 **ClashX** 与 **ClashX Pro** 早已停止维护。旧版内核不仅不支持 VLESS Reality、Hysteria2 等新一代协议，在新版 macOS（Sonoma / Sequoia 及后续版本）上也频繁出现系统代理失灵或菜单栏假死。如果你还在用 ClashX，建议直接平滑迁移到 **[Clash Verge Rev](/clients/clash-verge-rev/)** 或 **[Stash](/clients/stash/)**，原有的 Clash YAML 订阅链接通常可以直接复用。

细看这几款主力工具，各自的定位其实拉得很开：

如果你追求**免费、开源、轻量且省心**，**[Clash Verge Rev](/clients/clash-verge-rev/)** 几乎没有短板。相比基于 Electron 打包、动辄自带一整套 Chromium 浏览器内核的软件，Clash Verge Rev 使用 Tauri 框架，直接借用 macOS 系统自带的 WebKit 引擎来渲染界面。实际跑起来，它常驻菜单栏时的内存占用非常克制，对 8GB 或 16GB 统一内存的 MacBook 尤其友好。加上底层搭载活跃更新的 Mihomo 内核，无论是传统 Shadowsocks、Trojan、VMess，还是 VLESS Reality 和 Hysteria2 都能直接解析。

如果你是重度**苹果全家桶用户**，手机上已经在用 Stash，并且非常在意 macOS 原生菜单栏动画、深色模式跟随、触控板手势以及“在 Mac 上改完覆写规则，iPhone 和 iPad 通过 iCloud 自动同步”的无缝体验，那么花钱买断 **[Stash](/clients/stash/)** 确实物有所值。它直接走苹果官方的 Network Extension 接口实现增强模式，休眠唤醒与系统网络切换的衔接手感非常顺滑。

至于 **Surge for Mac**，它的定位早已超出“机场客户端”的范畴，更像是一把带代理功能的瑞士军刀级网络调试工作站——内置完整的 HTTP/HTTPS 抓包分析、请求体改写脚本、模块托管和 Ponte 回家组网。如果你本身是 iOS/前端开发需要日常抓包调接口，Surge 能帮你省掉一堆代理调试工具；但如果你的需求仅仅是稳定导入机场订阅、日常浏览和终端开发，花大几百元买 Surge 授权属于明显的配置过剩，把预算留给更靠谱的机场订阅反而更实在。

而对于手头有一堆通用 Base64 订阅链接、或者自己在海外服务器上搭了 Xray VLESS Reality 节点的开发者，**[v2rayN](/clients/v2rayn/)** 的 macOS 版（基于 Avalonia UI 跨平台重构）则提供了另一套思路：不强制绑死 Clash 策略组，而是把所有节点直观铺在列表里，按协议自动调度 Xray-core 或 sing-box 内核，测速、编辑单节点参数和切换分组都非常利索。

## 二、Apple Silicon（M1–M4）与 Intel 架构选型细节

从 2020 年底 M1 发布至今，绝大多数在用 Mac 已经全面转向 Apple Silicon（M1/M2/M3/M4 及其 Pro/Max/Ultra 变体），不过仍有不少工作室和个人留着旧款 Intel MacBook Pro 或 iMac。下载开源客户端时，看清发布页里的架构后缀是第一道基本功：

- **M1 / M2 / M3 / M4 系列芯片**：认准文件名里的 `aarch64` 或 `arm64`（例如 `Clash.Verge_x.x.x_aarch64.dmg`）。
- **旧款 Intel 芯片**：认准 `x64` 或 `x86_64`（例如 `Clash.Verge_x.x.x_x64.dmg`）。
- **Universal（通用二进制）**：部分应用（如 Stash 或官方统一包）同时打包了 ARM64 和 x86_64 两份机器码，两种芯片都能直接跑，只是安装包体积会翻倍。

很多人会问：我的 M3 MacBook 装了 Rosetta 2，不小心下了个 `x64` 版本好像也能打开上网，有必要折腾重装吗？

**非常有必要。** 代理客户端和那些偶尔打开看一眼的文档工具不一样，它是从开机亮屏一直跑到合盖休眠的常驻后台进程，所有流经代理的网页、视频流和开发依赖包都要经过本地内核做实时的 TLS 加解密与数据包重组。在 Rosetta 2 转译层下运行 x64 内核，不仅会白白增加额外的 CPU 指令翻译开销，还无法充分调用 Apple Silicon 原生的 **ARMv8 硬件加密扩展指令集**。直观的代价就是：下载大文件或看 4K 视频时，活动监视器里的内核 CPU 占用明显偏高，无风扇设计的 MacBook Air 掌托容易变温，不插电外出办公时的续航也会悄悄缩水一截。

顺手教你一个五秒自检的方法：打开 macOS 自带的「活动监视器（Activity Monitor）」，切到「CPU」标签页，搜索 `mihomo`、`verge`、`xray` 或 `sing-box`，看「种类（Kind）」那一列。只要显示的是 **Apple**，就说明你的客户端和底层内核都是纯血原生运行；如果显示的是 **Intel**，建议立刻去官方 Releases 换成 `aarch64` / `arm64` 版本。

除了芯片架构本身，Mac 用户对内存占用的敏感度往往远高于 Windows 台式机——毕竟苹果的统一内存升级价格摆在那里，市面上依然有大量 8GB 和 16GB 内存的 MacBook Air / Pro 在高强度服役。如果你同时开着十几个 Chrome 标签页、Xcode 或 VS Code、外加微信和 Docker，再塞进一个基于传统 Electron 打包的代理客户端，主进程加渲染进程动辄吃掉 300MB–500MB 内存，后台常驻久了很容易把活动监视器里的内存压力推向黄色。相比之下，基于 Tauri + 原生 WebKit 的 Clash Verge Rev 在静默托盘状态下通常只占几十兆内存，而纯 SwiftUI 原生开发的 Stash 或 App Store 版 sing-box（SFM）在内存控制和休眠能耗上更加克制。

另外，很多习惯用 Homebrew 管理软件的 Mac 开发者喜欢敲 `brew install --cask clash-verge-rev` 来安装客户端。用 Homebrew Cask 确实省去了手动开浏览器找 DMG 的麻烦，而且能顺手跟着 `brew upgrade --cask` 统一升级，但有两点小细节要留心：第一，部分热门客户端的 Cask 仓库更新节奏可能比 GitHub Releases 晚一两天；第二，用 `brew` 升级覆盖 `/Applications` 下的 `.app` 之后，如果你的客户端开启了 Service Mode（服务模式），偶尔需要在软件设置里点一下“重装服务”，确保后台特权守护进程和新的前端版本完全对齐。

## 三、macOS 特有的权限与安全机制实战

在 Mac 上安装和配置开源代理软件，几乎绕不开三道系统关口：Gatekeeper 首次放行、后台特权服务（LaunchDaemon），以及系统网络扩展（Network Extension）。把这三件事弄明白，以后换任何开源工具都不会再被弹窗吓住。

### 1. Gatekeeper 拦截：“已损坏，无法打开”并不是真的损坏

macOS 为了防范恶意软件，默认要求所有从浏览器下载的 `.dmg` 或 `.zip` 应用都必须具备苹果开发者账号签名与公证（Notarization）。商业软件（如 Stash、Surge）每年向苹果缴纳开发者年费并走公证流程，所以双击就能直接开；但绝大多数免费开源项目（如 Clash Verge Rev、Mihomo Party、v2rayN）由社区维护者无偿开发，通常不会去买商业公证签名。

当你通过浏览器把这类开源软件下载下来并拖进 `/Applications` 时，macOS 会给文件贴上一个名为 `com.apple.quarantine` 的扩展隔离属性。双击启动时，系统就会拦截并弹出「无法验证开发者」或者更吓人的「“xxx.app”已损坏，无法打开。你应该将它移到废纸篓」。

**安全前提**：务必确认文件是从官方 GitHub Releases 下载的，绝不要对来路不明的第三方打包文件执行放行命令。确认来源无误后，打开「终端（Terminal）」，执行下面这行命令清除隔离标记即可（以 Clash Verge 为例，其他软件替换对应的 `.app` 名称）：

```bash
sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
```

敲回车后输入你的 Mac 开机锁屏密码（终端里输入密码不会显示星号，输完直接按回车），命令瞬间完成。之后再去访达或启动台双击图标，就能丝滑打开。如果系统弹出的是「无法验证开发者」而非“已损坏”，也可以不用敲命令，直接打开「系统设置 → 隐私与安全性」，拉到最底部找到对应拦截提示，点击「仍要打开」即可。

### 2. Service Mode（服务模式）与 `utun` 虚拟网卡权限

和 Windows 一样，macOS 在创建虚拟网卡（`utun` 接口）以及改写系统路由表时，必须拥有 `root` 管理员权限。

- **开源客户端路线（Clash Verge Rev / Mihomo Party / v2rayN）**：通常采用安装 **LaunchDaemon 系统守护服务**（即界面里的「服务模式 / Service Mode」）的方式。首次点击安装服务时，macOS 会弹出一次指纹或密码授权框；注册成功后，底层特权服务由 `launchd` 托管，你以后在菜单栏随时开关 TUN 模式就再也不用反复输密码了。
- **App Store / 苹果原生路线（Stash / SFM / Surge）**：采用苹果官方提供的 **Network Extension（NEPacketTunnelProvider）** 框架。首次开启增强模式时，macOS 会弹出系统级的“想要添加 VPN 配置”提示，点击允许并验证指纹即可。这套机制与 macOS 的网络切换（比如从公司 Wi-Fi 切到手机热点）集成度极高，不需要折腾额外的 root 守护进程。

顺带提醒一点：如果你在系统设置的「VPN 与网络扩展」里看到好几个过去装过的代理软件残留的 VPN 配置，建议把已经卸载不用的旧配置删干净，避免它们在后台和当前主力客户端互相抢占路由。

## 四、系统代理 vs TUN 增强模式，以及 Mac 开发者终端配置

很多用 Mac 写代码的朋友，最常遇到的尴尬就是：浏览器里看文档、刷视频一切正常，切回 iTerm2、Warp 或自带终端敲 `brew update`、`git clone`、`pip install`、`npm install` 或 `docker pull` 时，终端要么纹丝不动，要么直接报 `Failed to connect to github.com port 443`。

这背后的原因和 Windows 如出一辙：**macOS 的「系统代理」只写入系统网络偏好设置，命令行工具默认根本不读它。** 你可以根据自己的工作习惯，在下面两种解法里二选一（或者组合使用）。

### 解法一：开启 TUN / 增强模式（省心度拉满）

在 Clash Verge Rev 里装好服务模式后打开 **TUN 模式**，或在 Stash / Surge 里打开 **增强模式（Enhanced Mode）**。

开启后，客户端会接管底层 `utun` 网卡并拦截全系统的 TCP 与 UDP 流量。此时你的终端里**不需要设置任何环境变量**，`brew`、`git`、`curl`、`ssh`、`cargo`、`go`、`python`、Telegram 桌面端、Discord 乃至运行在 macOS 里的虚拟机和容器，全部自动按照你的订阅分流规则走直连或代理。

同样遵循一条经验法则：**开了 TUN / 增强模式后，建议把「系统代理」关掉**（部分原生客户端如 Stash 会在增强模式下自动协调，Clash Verge Rev 则建议手动关闭系统代理只留 TUN），避免流量绕重复路径。

### 解法二：日常只开系统代理 + Zsh 终端按需代理函数（适合需要连公司内网 VPN 的开发者）

如果你在公司上班需要同时连企业 VPN（如 GlobalProtect、Cisco AnyConnect、WireGuard），或者你的本地开发服务对虚拟网卡路由比较敏感，那么最稳妥的姿势就是：**日常只开系统代理给浏览器用，终端需要拉海外依赖时手动开一下代理环境变量。**

macOS 从 Catalina 开始默认 Shell 都是 Zsh。你可以用任意编辑器打开 `~/.zshrc`（例如 `nano ~/.zshrc` 或 `code ~/.zshrc`），把下面这段函数粘到文件末尾（以 Clash Verge Rev 默认混合端口 `7897` 为例；如果用 Stash 默认多为 `7890`，v2rayN 默认多为 `10808`，按你客户端实际显示的端口修改即可）：

```bash
# 开启当前终端会话代理
proxy_on() {
  local port="${1:-7897}"
  export http_proxy="http://127.0.0.1:${port}"
  export https_proxy="http://127.0.0.1:${port}"
  export HTTP_PROXY="http://127.0.0.1:${port}"
  export HTTPS_PROXY="http://127.0.0.1:${port}"
  export all_proxy="socks5://127.0.0.1:${port}"
  export ALL_PROXY="socks5://127.0.0.1:${port}"
  export no_proxy="localhost,127.0.0.1,::1,.local,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
  export NO_PROXY="$no_proxy"
  echo "终端代理已开启 -> 127.0.0.1:${port}"
}

# 关闭当前终端会话代理
proxy_off() {
  unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY all_proxy ALL_PROXY no_proxy NO_PROXY
  echo "终端代理已关闭"
}
```

保存后执行 `source ~/.zshrc` 让它立刻生效。这段脚本特意同时导出了小写和大写变量（因为有些工具如 `curl` 认小写，有些 Go/Python/Java 工具认大写），还加了 `no_proxy` 绕过本地回环与内网地址，避免你请求 `localhost:3000` 调试本地项目时莫名其妙被送去代理绕一圈。甚至还支持临时传参指定端口，比如临时切到 v2rayN 时敲一行 `proxy_on 10808` 就行，用完敲 `proxy_off` 瞬间复原。

### 几个 Mac 开发者常踩的细分工具代理坑

1. **Git 走 SSH 协议（`git@github.com`）**：环境变量 `http_proxy` 只对 `https://` 开头的 Git 仓库生效，对 SSH 协议无效。如果你习惯用 SSH 拉代码又不想开全局 TUN，可以在 `~/.ssh/config` 里给 GitHub 加上一条通过本地代理端口走 443 或 22 端口的 `ProxyCommand`（利用 macOS 自带的 `nc`）：

```text
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
```

2. **Docker Desktop for Mac 与 OrbStack**：在 Mac 上跑容器拉镜像时，Docker Desktop 可以在 Settings → Resources → Proxies 里直接开启手动代理（新版也会自动同步系统代理）；如果你用的是更轻量的 **OrbStack**，它在网络栈设计上对 macOS 系统代理与 TUN 模式的兼容都极好，通常开箱就能跟着宿主机走，无需在容器里单独折腾环境变量。
3. **Homebrew 装包慢**：`brew` 底层调用 `curl` 和 `git`，执行 `proxy_on` 后再运行 `brew install` 或 `brew upgrade` 就会立刻提速。如果平时拉国内镜像源已经够快，记得装完特定海外包后敲一下 `proxy_off`。
4. **用 `scutil --dns` 和 `curl` 快速核验代理是否真生效**：很多人改完配置不确定终端到底有没有走代理，最直白的方法是在终端敲一行 `curl -I --max-time 5 https://www.google.com`。如果返回 `HTTP/2 200` 或 `301`，说明应用层已经打通；如果想检查 macOS 当前系统级的 DNS 解析器有没有被 TUN 正确接管，可以直接运行 `scutil --dns | head -n 40`，看看主解析器（`resolver #1`）的 `nameserver` 是否已经指向本地代理内核的 DNS 地址（常见为 `198.18.0.2` 或 `127.0.0.1`）。如果那里依然死死挂着宽带光猫分配的 `192.168.1.1`，而且国外域名解析出来是明显异常的 IP，那就说明 TUN 的 DNS 劫持没有生效，需要回头检查订阅配置里的 `dns.enable` 是否为 `true`。
5. **浏览器 QUIC（HTTP/3）与流媒体/AI 偶发卡顿排查**：在 macOS 上用 Chrome、Arc 或 Edge 浏览海外视频或调用部分 AI 网页端时，偶尔会出现“测速明明正常，网页却时不时卡一下、图片半天刷不出来”的怪现象。这有时是因为浏览器默认优先走基于 UDP 的 QUIC（HTTP/3）协议，而部分中转链路或本地运营商对 UDP 流量存在 QoS 限速。排查思路很简单：在浏览器地址栏输入 `chrome://flags/#enable-quic`，把 Experimental QUIC protocol 临时改成 `Disabled` 重启浏览器试一下；如果顺滑了，也可以在 Clash / Mihomo 覆写规则里直接用一条 `AND,((NETWORK,UDP),(DST-PORT,443)),REJECT` 让浏览器优雅回退到更稳的 TCP HTTPS 通道，既省心又不影响其他软件的正常 UDP 通信。

## 五、苹果全家桶跨端协同与局域网网关实战

很多买 Mac 的用户手上往往同时凑齐了 iPhone、iPad，甚至客厅里还摆着一台 Apple TV。多台苹果设备一起用机场，最让人头疼的其实不是“装不上”，而是“改起来太烦”——今天在 Mac 上发现某个新出的 AI 工具域名需要单独分流到美国节点，改完 Mac 的规则，回头拿 iPad 或 iPhone 访问时又忘了同步，同样的自定义规则得在三四台设备上重复敲三四遍。

针对不同预算和使用习惯，macOS 端主要有两种非常成熟的多端协同思路：

### 1. 原生 iCloud 同步路线（Stash 全家桶）

如果你在 Mac、iPhone、iPad 甚至 Apple TV 上都选用 **[Stash](/clients/stash/)**，它会直接利用你登录的同一个 Apple ID，通过 iCloud Drive 自动同步配置文件、覆写规则（Overrides）与图标资源。你在 Mac 大屏幕上舒舒服服写好一段 YAML 覆写规则、调好策略组顺序，保存几秒钟后，掏出 iPhone 打开 Stash 就能看到规则已经同步过来了，不需要自己折腾第三方网盘或服务器。这套工作流对不想在规则同步上花心思的苹果生态用户来说，体验确实是最接近“苹果原生味”的。

### 2. 开源跨端 WebDAV 同步路线（Clash Verge Rev / Mihomo Party）

如果你坚持免费开源路线，在 Mac 上用 Clash Verge Rev 或 Mihomo Party，同时在 Windows 台式机或 Android 手机上也用同系工具，那么 **WebDAV 同步**就是最好的免费解法。

Clash Verge Rev 与 Mihomo Party 都内置了 WebDAV 备份与恢复功能。你只需要准备一个支持 WebDAV 协议的免费云盘（例如坚果云的免费账号，或者自己家里 NAS / Alist 挂载的 WebDAV 目录），在客户端设置里填好地址、账号和应用密码，点击上传备份即可把当前的订阅列表、全局覆写脚本（Merge / JavaScript）和自定义规则打包存上云端。换新 Mac 重装系统，或者切到另一台电脑时，点一下拉取恢复，几秒钟就能把整套调教了半年的代理环境原样搬过来。

### 3. 把 Mac 变成局域网代理网关（共享给 Apple TV / Switch / 平板）

在家里给客厅的 Apple TV、游戏主机（Switch / PS5）或没装代理软件的访客手机临时提供代理时，插着电源常开着的 Mac mini 或 MacBook 完全可以客串一台局域网透明代理网关：

1. 在 Clash Verge Rev、Stash 或 v2rayN 的设置里打开 **「允许局域网连接（Allow LAN）」**，记下当前的混合端口（例如 `7897` 或 `7890`）。
2. 打开 Mac 的「系统设置 → 网络 → Wi-Fi / 以太网 → 详细信息」，记下 Mac 的局域网 IP 地址（例如 `192.168.1.50`）。如果长期打算拿 Mac mini 当家庭网关，建议在家里路由器后台把这台 Mac 的 MAC 地址绑定成静态局域网 IP，防止哪天重启路由器 IP 变了导致其他设备断网。
3. 检查 macOS 防火墙：打开「系统设置 → 网络 → 防火墙」。如果防火墙处于开启状态，点进「选项」，确认代理客户端和内核程序处于「允许传入连接」状态，且没有勾选“阻止所有传入连接”。
4. 在其他设备的 Wi-Fi 设置里把 HTTP 代理改为手动，填上 Mac 的局域网 IP 和端口即可生效。需要提醒的是，如果只是用笔记本临时共享，记得把 Mac「电池 / 锁定屏幕」里的“显示器关闭时防止自动进入睡眠”临时打开，否则 Mac 一休眠，连在它上面的电视和游戏机也会跟着断网。

## 六、macOS 常见问题与真实排障清单

Mac 用久了，代理相关的小毛病大多集中在下面这七个场景。每一条都给出直击根因的排查思路：

### 1. 合盖休眠一夜，早上掀开屏幕后全部网页超时

这是 MacBook 用户反馈最高频的现象。macOS 在休眠（特别是开启了低电量模式或 Power Nap）期间会挂起网络接口并释放部分底层 Socket 句柄，唤醒瞬间 Wi-Fi 重新获取 DHCP 租约时，代理内核里维护的长连接池和 TUN 路由表可能还没同步过来，就会出现“Wi-Fi 满格、客户端图标正常、但网页转半天打不开”的假死。

排查和预防办法：
- 保持客户端和 Mihomo / sing-box 内核在最新稳定版，社区近年的更新专门针对 macOS 唤醒后的网卡事件监听做了大量修复；
- 偶发假死时，直接点一下菜单栏重启内核，或者关闭再打开一次 TUN/系统代理即可恢复；
- 如果你重度依赖合盖秒醒秒连、完全不能忍受偶尔手动切一下，原生集成 Network Extension 的 **Stash** 在休眠唤醒衔接上通常会比第三方守护进程模式更稳一些。

### 2. 开启 TUN 后，AirDrop 隔空投送变慢、通用剪贴板失灵或连不上局域网 NAS

AirDrop、接力（Handoff）、随航（Sidecar）以及局域网打印机、SMB 文件共享、HomeKit 设备，高度依赖苹果的 **Bonjour / mDNS（`*.local` 域名）** 与局域网直连广播。如果在 TUN 模式下开启了 `Fake-IP` DNS，而又没有把这些本地发现域名放进排除列表，系统去查 `MacBook.local` 时拿到一个假 IP，局域网协同就会瞬间失灵。

解决很简单：检查你的订阅配置或覆写脚本里的 `dns.fake-ip-filter`，确保里面包含以下常见排除项：

```yaml
dns:
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "time.*.apple.com"
    - "*.apple.com" # 仅在遇到苹果本地服务异常时按需排查
```

同时确认你的分流规则顶部保留了私有局域网 IP 段（`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`）与 `GEOIP,LAN,DIRECT` 直连规则。如果你同时开了 iCloud+ 的「专用代理（Private Relay）」，建议在系统设置里把它关掉——苹果自带的 Private Relay 本质上也是一层代理链路，和本地机场客户端叠加在一起极易引发 DNS 冲突与网页打不开。

### 3. 异常退出或卸载旧客户端后，Mac 彻底断网

如果你直接把某个旧代理软件拖进废纸篓删掉了，或者客户端意外崩溃退出，而它之前开启了「系统代理」，macOS 的网络偏好设置里会残留着 `127.0.0.1:7890` 这条死链，导致 Safari 和 Chrome 打开任何网页都报错。

清理路径非常直观：打开「系统设置 → 网络」，点进你当前连接的「Wi-Fi」（或以太网）→「详细信息」→「代理」，把里面的「网页代理 (HTTP)」「安全网页代理 (HTTPS)」「SOCKS 代理」以及「自动代理配置」开关全部关掉，点「好」保存，网络立刻恢复。

熟悉终端的话，也可以用一行 `networksetup` 命令查看或关闭 Wi-Fi 的代理状态：

```bash
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```

如果你是从旧版 ClashX / ClashX Pro 迁移过来，光把应用程序拖进废纸篓往往还不够干净。旧版增强模式会在系统目录里留下一份后台辅助工具和配置文件，建议顺手检查并清理这几个常见残留位置（操作前先确保旧客户端已经完全退出）：用户主目录下的 `~/.config/clash`、`~/Library/Preferences/` 中以旧客户端命名的 `.plist` 偏好文件，以及 `/Library/LaunchDaemons/` 里旧版遗留的 Helper 启动项。清理完重启一次 Mac，再启用新版 Clash Verge Rev 或 Stash，能彻底杜绝莫名其妙的端口抢占和开机自动改写系统代理的幽灵故障。

### 4. Safari 和 Chrome 正常，但 Firefox 或个别桌面软件不走代理

Firefox 默认使用自己的独立网络配置，不一定跟着 macOS 的系统代理走。打开 Firefox 设置，搜索“代理”或拉到最底部的「网络设置 → 设置」，选中 **「使用系统代理设置」** 即可。至于 Telegram、Discord 这类独立桌面端，要么在软件内部设置里手动填一次 `SOCKS5 127.0.0.1:7897`，要么直接开 TUN 模式省去逐个配置的麻烦。

另外，如果你的 MacBook 平时插着雷电扩展坞走有线网口，拔掉扩展坞又自动切回 Wi-Fi，要注意 macOS 的系统代理设置是按「网络服务接口」分开保存的。极少数时候插拔扩展坞后会出现新接入的以太网口没有同步写入代理配置的情况，表现为“拔掉网线用 Wi-Fi 正常，一插网线反而不走代理”。遇到这种现象，只需关闭再重新打开一次客户端里的「系统代理」开关，让它重新给当前活跃接口写入代理配置，或者干脆改用 TUN 模式即可彻底免疫接口切换。

### 5. 菜单栏图标太多被刘海挡住看不到

新款 MacBook Pro 和 MacBook Air 屏幕顶部带有刘海，如果你装了一堆菜单栏小工具，Clash Verge Rev 或 Stash 的图标偶尔会被挤到刘海后面点不到。最省事的办法是搭配 Ice 或 Bartender 这类菜单栏管理工具收纳不常用的图标，或者在客户端设置里把「显示实时网速」关掉，给菜单栏腾出宝贵的横向空间。

### 6. 升级 macOS 大版本后，TUN 模式突然打不开或提示服务异常

每年秋天苹果推送 macOS 大版本更新（例如跨版本升级到 Sequoia 或更新的系统迭代），系统安全策略和 `launchd` 后台权限清单有时会做一轮重新校验，导致之前好好的 Clash Verge Rev 服务模式在升级后突然报错，点击 TUN 开关毫无反应或者反复弹红字提示。

遇到这种情况不用怀疑订阅坏了，也无需重装软件：直接打开 Clash Verge Rev 的「设置 → Clash 设置 / 系统设置」，先点击 **「卸载服务（Uninstall Service）」**，等几秒后再点击 **「安装服务（Install Service）」** 重新授权一次指纹或密码，最后重启一次客户端，TUN 模式就会恢复如初。如果是 Stash 或 SFM 在系统大更新后无法拉起增强模式，去「系统设置 → 通用 → 登录项与扩展 → 网络扩展」里确认对应扩展是否被系统默认关闭，重新打开即可。

### 7. 公司配发的 Mac 受 MDM 管控，无法安装系统服务或网络扩展

不少在大型互联网或跨国企业上班的开发者，手里用的是公司统一采购并开启了 MDM 策略管控的 MacBook。这类机器通常会被管理员禁止安装第三方 `LaunchDaemon` 或 `Network Extension`，甚至限制普通用户修改系统网络设置。

碰到这种受限环境，强行折腾 TUN 模式只会撞墙，反而应该化繁为简：
- 下载便携版或免管理员权限运行的开源客户端（如 Clash Verge Rev 或 v2rayN），**完全关闭服务模式和 TUN 模式**，只让代理内核在用户态监听本地端口（例如 `127.0.0.1:7897`）；
- 如果连系统代理都被企业策略锁定，直接在 Chrome / Edge 里装一个浏览器代理切换插件（如 ZeroOmega / SwitchyOmega），把插件里的代理服务器指向 `127.0.0.1:7897`，浏览器即可独立走代理，丝毫不碰系统设置；
- 终端开发工具（Git / Homebrew / pip / npm）则配合前面第四节写好的 `~/.zshrc` 里的 `proxy_on` 函数按需走代理。这套纯用户态方案零侵入、不改系统路由、不惊动企业 VPN，在受限办公机上非常稳健。

## 七、Mac 用户如何搭配机场订阅更省心

选对了顺手的客户端，接下来就是挑一份在 macOS 生态里省心、订阅规范、套餐刚好贴合自己日常用量的机场。

Mac 用户通常有两个很鲜明的特点：一是很多人同时持有 MacBook、iPhone 甚至 iPad，希望一份订阅能原生兼容 Clash Verge Rev / Stash / Shadowrocket / sing-box，不用天天到处找在线订阅转换；二是不少人是开发者、设计师或文字工作者，平时查英文文档、用 AI 工具、看高清教程、同步代码仓库的流量需求比较平稳，但也讨厌动辄因为单家波动耽误干活。

在梯子星球的 [机场品牌库](/brands/) 里，我们收录并核验了六家排序清晰的品牌。结合 Mac 桌面与苹果多端协同的常见需求，你可以按下面这个思路对号入座：

- **综合主力与轻量长驻首选：[光年梯](/brands/guangnianti/)（优惠码 `GNT80`）**  
  光年梯原生支持 Clash Verge Rev、Stash、Shadowrocket、v2rayN 和 sing-box，对苹果多端非常友好。日常轻中度办公如果不想每个月记着续费，它的 89 元一年限时年付小包（每月 50G）算下来每月才七块多，查技术资料、刷网页和日常用 AI 绰绰有余；如果平时还会看高清视频、多设备共用，18 元 120G 的月付基础档起步也很扎实，叠加优惠码 `GNT80` 后整体入手门槛很舒服。
- **套餐形态最全、应对潮汐流量最灵活：[极连云](/brands/jilianyun/)（优惠码 `JLY888`）**  
  如果你的 Mac 流量消耗忽高忽低——比如做项目期间天天拉 Docker 镜像、下大模型权重，忙完一阵子又只是轻度浏览——[极连云](/brands/jilianyun/) 在六家里套餐选择最完整。除了 18 元 100G 到 122 元 1T 的月付阶梯和 96 元一年（每月 60G）的限时年付套餐外，它还单独提供了 399 元 600G 的不限时一次性流量包，用完为止、不按月清零。配合优惠码 `JLY888`，无论是作为长期备用订阅存在 Stash / Clash Verge Rev 里，还是主力冲大流量都很顺手。
- **按月灵活试水、中流量高性价比：[快狸](/brands/kuaili/)（优惠码 `kl888`）**  
  刚换上 Mac 想先低成本按月体验一下的朋友，可以看 [快狸](/brands/kuaili/)。15 元 50G 基础档月付切入没负担，等摸清自己每月实际消耗后，如果用量落在 150G–250G 区间，它家的 35 元 250G 灵狸套餐单价很有优势，记得下单时填优惠码 `kl888`。
- **预算工整、按档位平滑升级：[速界](/brands/sujie/)（优惠码 `sujie888`）**  
  [速界](/brands/sujie/) 提供了从 15 元 50G、25 元 130G 极速版、50 元 260G、99 元 550G 到 200 元 1T 的五档工整月付梯度，支持 Clash 与主流苹果客户端，适合习惯按固定月度预算规划支出的用户，搭配优惠码 `sujie888` 使用更划算。
- **独立备用线与双线冗余：[边缘节点](/brands/bianyuanjiedian/)（优惠码 `xk808`）**  
  靠 Mac 吃饭的远程办公和开发人群，最稳妥的习惯都是在客户端里多备一条不同上游的订阅。[边缘节点](/brands/bianyuanjiedian/) 直接从 25 元/100G 的中端简洁档起售，支持 Clash、v2rayN 和 sing-box，搭配优惠码 `xk808` 拿来做第二条交叉备用线非常合适，主力线路偶发抖动时一秒切过去不耽误开会或提交代码。
- **每档流量余量宽裕的大流量备选：[可信云](/brands/kexinyun/)（优惠码 `kxy80`）**  
  如果你的 MacBook 经常外接大屏看 4K 影音、或者和家里多台苹果设备共用一份月付订阅，[可信云](/brands/kexinyun/) 从 15 元 60G、25 元 150G、50 元 300G、100 元 600G 一直到 200 元 1.2T，每一档都比常见规格多留出一截余量，配合优惠码 `kxy80` 可以作为大流量月付方案列入对比清单。

拿到订阅后，建议在 Mac 客户端里始终保持「规则模式（Rule）」运行，定期检查是否开启了「开机自启」与「静默启动」，并把订阅更新频率设为每 24 小时自动更新一次，基本就能做到“装完即忘、常年省心”。如果你平时还会频繁在咖啡馆、高铁热点和公司网络之间来回切换，建议把 Clash Verge Rev 或 Stash 的「节点选择」策略组放在最趁手的位置，同时保留一个机场自带的「自动选择（URL-Test）」分组作为兜底；遇到某个地区出口临时抖动，点一下菜单栏切到另一个地区节点，整个过程不超过三秒。想进一步了解怎么挑选机场套餐、避开虚标流量与低质线路，可以顺手看看梯子星球的 [机场推荐综合对比](/airport-comparison/)、[机场购买避坑指南](/airport-buying-guide/) 与 [Clash 订阅配置详解](/guides/clash-subscription/)。

## 八、相关阅读

- 查看 Mac 免费开源主力工具详解：[Clash Verge Rev 机场使用指南](/clients/clash-verge-rev/)
- 苹果生态原生 Clash 客户端深度解析：[Stash 机场订阅指南](/clients/stash/)
- 手机端 iPhone / iPad 配套方案：[iOS 机场客户端选择指南](/clients/ios/) 与 [Shadowrocket 小火箭教程](/clients/shadowrocket/)
- 跨平台桌面对比：[Windows 机场客户端选择指南](/clients/windows/) 与 [Linux 机场客户端选择指南](/clients/linux/)
