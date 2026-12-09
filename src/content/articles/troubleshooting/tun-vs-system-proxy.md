---
permalink: "guides/tun-vs-system-proxy"
title: "TUN模式与系统代理的区别"
seoTitle: "TUN模式与系统代理的区别｜工作原理、适用软件与切换建议 - 梯子星球"
description: "从 OSI 网络分层视角彻底讲透 TUN 虚拟网卡模式与系统代理（System Proxy）的区别：流量拦截机制、UDP/终端/游戏兼容性、DNS 行为与 Fake-IP 关系，以及日常切换与避坑建议。"
category: "troubleshooting"
tags: ["TUN模式", "系统代理", "虚拟网卡", "网络原理", "代理模式", "UDP代理"]
keywords: ["TUN模式与系统代理的区别", "什么时候开TUN模式", "系统代理不生效怎么办", "TUN模式和系统代理可以同时开吗", "代理虚拟网卡原理"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "系统代理（System Proxy）工作在应用层，仅向操作系统登记一个本地 HTTP/SOCKS 监听地址，只有主动读取该设置的软件（如浏览器）才会走代理，对 UDP、大多数终端工具和游戏无效；TUN 模式则在操作系统内核层创建一张虚拟网卡，在三层（IP 层）强制接管几乎所有 TCP/UDP/ICMP 流量，无需应用配合即可生效。日常仅用浏览器时开系统代理最轻量；使用终端、IDE、游戏、UWP 应用或需要代理 UDP 流量时，应切换到 TUN 模式。"
howToSteps:
  - name: "识别当前使用的应用类型"
    text: "如果仅使用 Chrome/Edge/Safari 等标准浏览器，优先使用系统代理；若涉及终端 CLI、Docker、Steam/游戏客户端、Telegram 语音或微软商店/UWP 应用，则选择 TUN 模式。"
  - name: "按场景启用单一接管模式"
    text: "开启 TUN 模式时建议关闭系统代理，避免应用层与三层路由双重接管引发回环、日志重复或局部软件连接异常。"
  - name: "检查管理员/服务权限"
    text: "Windows 上启用 TUN 需安装客户端服务模式（Service Mode）或以管理员身份运行；macOS 需输入密码授权 Helper；Linux 需 root 或 `CAP_NET_ADMIN` 能力。"
  - name: "验证流量与 DNS 行为"
    text: "开启后在客户端连接面板查看目标进程是否命中预期分流规则，并确认局域网设备与国内直连服务未被异常劫持。"
faqs:
  - question: "TUN 模式和系统代理可以同时开启吗？"
    answer: "不建议同时开启。虽然部分现代客户端做了一定兼容，但同时开启会让支持系统代理的软件先发往本地 HTTP 端口、其余软件进入虚拟网卡，容易导致规则命中不一致、连接日志混乱，甚至在部分网络环境下出现端口回环或浏览器断网。最佳实践是二选一：日常轻度浏览用系统代理，需要全机接管时关掉系统代理、只开 TUN 模式。"
  - question: "开启 TUN 模式是不是就等于开启了全局代理（Global）？"
    answer: "不是！这是新手最常混淆的两个维度。TUN 模式与系统代理决定的是「哪些软件的流量会被送进代理客户端」，而 Rule / Global / Direct 决定的是「流量进入客户端后走节点还是走直连」。开启 TUN + Rule 模式时，所有软件流量都会进入内核接受分流，但国内流量依然走直连、海外流量才走节点。"
  - question: "为什么开了系统代理后，浏览器能上网，但终端里的 curl、git、Python pip 还是连不上？"
    answer: "因为大多数命令行工具和编程语言运行库不会去读取操作系统的图形化系统代理设置，而是直接发起底层 Socket 连接（或只读取 `http_proxy`/`https_proxy` 环境变量）。开启 TUN 模式后，这些流量在三层被虚拟网卡直接捕获，无需逐个配置环境变量即可生效。"
  - question: "为什么在 Windows 上点 TUN 模式开关弹错或无法开启？"
    answer: "创建虚拟网卡和修改系统路由表属于高权限操作。在 Windows 上，需要为客户端安装「服务模式（Service Mode）」或者右键以管理员身份运行客户端；如果系统安装了某些强拦截型安全软件或残留了旧版虚拟网卡驱动（Wintun），也可能导致创建失败。"
  - question: "开启 TUN 模式会导致局域网 NAS、打印机或公司内网打不开吗？"
    answer: "配置正常的客户端默认会跳过私有 IP 网段（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`），一般不影响局域网访问。但若公司内网使用了非常规路由、私有域名解析或同时运行了企业 VPN，TUN 模式的路由接管与 Fake-IP 可能会与之冲突，此时切回系统代理或将内网域名/网段加入 TUN 排除列表即可解决。"
references:
  - title: "Linux Kernel Documentation - Universal TUN/TAP device driver"
    url: "https://docs.kernel.org/networking/tuntap.html"
    note: "TUN 三层虚拟网络设备内核机制说明"
  - title: "Wintun - Layer 3 TUN Driver for Windows"
    url: "https://www.wintun.net/"
    note: "Windows 平台高性能三层 TUN 驱动说明"
  - title: "Mihomo Documentation - TUN Inbound"
    url: "https://wiki.metacubex.one/config/inbound/tun/"
    note: "Mihomo TUN 栈模式（system/gvisor/mixed）与路由接管文档"
relatedPermalinks:
  - "guides/rule-global-direct"
  - "guides/dns-troubleshooting"
  - "guides/linux-airport-client"
  - "guides/android-subscription"
  - "guides/iphone-subscription"
  - "guides/node-connection-failed"
---

折腾代理客户端久了，你一定遇到过这种让人抓狂的场景：浏览器里 YouTube 4K 秒开、Google 搜啥都顺畅，可一转头切进终端敲 `git clone` 或者 `pip install`，光标就在那干瞪眼，最后甩给你一个 `Connection timed out`；又或者手贱把主界面的 **TUN 模式** 点亮了，终端是通了，结果公司的 OA、内网 GitLab、甚至局域网里的 NAS 全断了。

几乎所有「明明开了代理却没生效」和「一开代理内网就炸」的疑难杂症，追根溯源都绕不开客户端首页那两个最显眼的开关：**系统代理（System Proxy）** 和 **TUN 模式（虚拟网卡模式）**。

很多人把它们理解成“普通代理”和“强力代理”，这种模糊印象平时应付刷网页还行，一旦涉及开发环境、Docker、联机游戏、企业 VPN 或排错抓包，就会处处碰壁。这篇指南由梯子星球（TIZI PLANET）从 L3/L7 网络分层、操作系统路由表和真实排错命令出发，把两者的底层脾气一次讲透。

## 一、底层工作原理：应用层的“礼貌告示” vs. 内核三层的“强制改道”

要真正分清这两个开关，最好的办法是跟着一个数据包从应用程序出发，看看它在操作系统里到底走了哪几步。

### 1. 系统代理（L7 应用层）：只在系统里贴张纸条

系统代理的本质，其实不是什么高深的技术，而是操作系统提供的一块**公共布告栏**。

当你点亮 Clash Verge Rev、v2rayN 或 FlClash 里的「系统代理」开关时，后台只做了两件事：
1. 客户端内核在本地回环接口开一个监听端口（常见是 `127.0.0.1:7890` 或 `127.0.0.1:7897`，同时兼容 HTTP 和 SOCKS5 的 `mixed-port`）。
2. 客户端往操作系统的配置库里写一条记录，告诉系统：“各位软件，本地有个代理在 `127.0.0.1:7890`，谁想走就往这发。”

具体写在哪？三大桌面系统各有各的脾气：
- **Windows**：写进注册表 `HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Internet Settings`，把 `ProxyEnable` 改成 `1`，把 `ProxyServer` 填成 `127.0.0.1:7890`，再往 `ProxyOverride` 里塞一堆 `localhost;127.*;10.*;192.168.*;<local>` 之类的跳过列表。这里藏着 Windows 历史遗留的一大暗坑：**WinINET 与 WinHTTP 是两套分离的网络库**。注册表里的这套设置只管 WinINET（Chrome、Edge、部分桌面应用），而很多后台服务、Windows Update、部分 PowerShell 模块走的是 WinHTTP（需要用 `netsh winhttp show proxy` 单独查），根本不认注册表里的系统代理。
- **macOS**：通过 `networksetup` 写入对应网络服务（如 Wi-Fi 或以太网）的 HTTP/HTTPS/SOCKS 代理配置，在终端敲 `scutil --proxy` 就能看到完整的字典状态。Safari、Chrome、系统自带工具会乖乖读取，但绝大多数命令行工具压根不理这套 SystemConfiguration 框架。
- **Linux**：分裂得更彻底。GNOME 写进 `gsettings`，KDE 写进 `kioslaverc`，桌面浏览器可能会读，但你在终端里跑的 `curl`、`apt`、`docker`、`go get` 只认 `http_proxy`/`https_proxy` 环境变量或各自的配置文件。

更关键的一点是协议限制：**系统代理在绝大多数情况下走的是 HTTP 代理协议（利用 `HTTP CONNECT` 隧道转发 HTTPS）**。这套机制天生工作在 L7 应用层，只管 TCP，对 **UDP 流量基本无能为力**。哪怕客户端把 `mixed-port` 同时也写进了 SOCKS5 字段，绝大多数软件在读取系统代理时依然优先用 HTTP 端口，UDP 包根本进不去。

所以系统代理就像门口贴的一张礼貌告示——“请由此门通行”。懂规矩的软件（Chrome、Edge、Safari、部分配置了系统代理继承的 Electron 应用）会主动把请求改发给 `127.0.0.1:7890`；而不看告示的软件（绝大多数 CLI 工具、游戏客户端、底层运行库、Windows UWP 沙箱应用），直接无视告示，照常把数据包往物理网卡扔出去。

### 2. TUN 模式（L3 网络层）：在内核里直接改路标

如果你不想求着每个软件“配合读取代理设置”，那就必须把拦截点往下压——压到操作系统内核的 **L3 网络层（IP 层）**。这就是 TUN 模式的做法。

TUN（Network Tunnel）是操作系统内核原生支持的**三层虚拟网络设备**（Windows 上常用 WireGuard 团队开源的 **Wintun** 驱动，macOS 上叫 `utun`，Linux 上通过 `/dev/net/tun` 创建）。开启 TUN 模式后，客户端会向系统申请管理员权限，干三件硬核的事：

1. **插一张虚拟网卡**：系统网络连接列表里会多出一块名为 `Meta`、`Mihomo` 或 `sing-box` 的虚拟适配器，并分配一个私有 IP（比如 `198.18.0.1`）。
2. **改写系统路由表**：客户端不会粗暴地删掉你原来的默认网关（`0.0.0.0/0`），而是巧妙地往路由表里塞两条更精细的路由：`0.0.0.0/1` 和 `128.0.0.0/1`，下一跳全部指向刚才那张 TUN 虚拟网卡。
   - **为什么拆成两条 `/1` 而不是覆盖 `/0`？** 这是 IP 路由表「最长前缀匹配（Longest Prefix Match）」的经典技巧。`0.0.0.0/1` 覆盖前半段所有 IPv4 地址，`128.0.0.0/1` 覆盖后半段，两者合起来正好等于整个互联网；因为掩码长度 `/1` 大于原默认路由的 `/0`，所有流量都会优先命中 TUN 网卡。等你关掉客户端时，系统只需撤掉这两条临时路由，你原本的 Wi-Fi/宽带默认网关毫发无伤，不会把电脑整断网。
3. **截获并重组流量**：电脑上任何进程——不管它是 `git`、`python`、`Steam` 还是 `ping`——只要发出一个 IP 数据包，操作系统内核查路由表发现要走虚拟网卡，就会把原始 IP 包交给用户态的代理内核（Mihomo / sing-box）。内核再通过内置的 TCP/IP 协议栈把流量还原出来，结合 DNS/Fake-IP 还原出目标域名，丢进分流规则引擎，决定走直连还是发给海外代理节点。

### 3. 防死循环的关键：为什么代理客户端自己的包不会再次跌进 TUN？

细心的读者看到这里肯定会问一个非常尖锐的问题：**既然 `0.0.0.0/1` 和 `128.0.0.0/1` 把整台电脑发往公网的包全拦进虚拟网卡了，那代理客户端自己加密好准备发给海外节点服务器的数据包，岂不是也会再撞回 TUN 网卡，原地无限套娃死循环？**

问到点子上了。历史上早期代理工具配置稍有不慎，确实会因为路由回环（Routing Loop）直接把 CPU 吃满、全机断网。现代内核用了几套成熟手段来**打破代理回环**：
- **绑定物理网卡出站（`auto-detect-interface: true`）**：内核在启动 TUN 之前，会先侦测你当前真正的默认物理网卡（比如 `WLAN` 或 `en0`），之后客户端自己对外发起的真实连接（包括直连流量和连向代理服务器的隧道流量），全部显式绑定到这块物理网卡发出，直接绕过 TUN 路由。
- **Linux 下的 `fwmark` / `SO_MARK` 策略路由**：Linux 代理内核会给自身发出的 Socket 打上特定的防火墙标记（如 `routing-mark: 6666`），再配合 `ip rule` 规则，凡是带这个标记的数据包直接走 `main` 路由表从物理网卡出去，不进 TUN 专属路由表。
- **节点 IP 直通路由**：部分老方案或自定义脚本会直接把代理服务器 IP 写进路由表，指定下一跳为原始局域网网关。

一旦你手动把 `auto-detect-interface` 关掉、或者机器上装了多块虚拟网卡（如 Docker、VMware、企业 VPN）导致内核选错了“默认出口网卡”，回环就会立刻爆发——表现为代理面板里瞬间刷出成千上万条指向自己或机场落地 IP 的死循环日志，整个系统彻底失联。

> **手机端为什么没有这两个开关？** 在 Android 和 iOS 上，系统分别提供了 `VpnService` 和 `NEPacketTunnelProvider` 接口，它们本质上就是移动端内置的 TUN 虚拟网卡。只要你在小火箭（Shadowrocket）、Stash 或 FlClash 里点下连接，系统就已经在三层接管全机流量了，所以手机端不存在「系统代理 vs TUN」的切换烦恼。

## 二、核心差异全维度对比表

把底层逻辑理顺之后，下面这张表能帮你一眼看清两个模式在实战里的所有差异：

| 对比维度 | 系统代理 (System Proxy) | TUN 模式 (虚拟网卡) |
| --- | --- | --- |
| **工作层级** | L7 应用层（HTTP CONNECT / SOCKS5） | L3 网络层（IP 三层虚拟网卡） |
| **接管范围** | 仅限主动读取系统设置的软件（主要是浏览器） | 几乎全部进程（含终端、IDE 子进程、游戏、UWP 等） |
| **UDP 协议支持** | 基本不支持（HTTP 代理只走 TCP） | 原生完整支持（联机游戏、语音、QUIC/HTTP3 刚需） |
| **ICMP (`ping`) 支持** | 不支持（`ping` 永远走本地直连） | 支持（搭配 Fake-IP 时会返回虚拟延迟，并非真实节点延迟） |
| **所需权限** | 普通用户权限即可运行 | 需高权限（Windows 服务模式/管理员、macOS Helper、Linux `CAP_NET_ADMIN`） |
| **DNS 机制依赖** | 较低（浏览器可直接把域名交给代理端口远程解析） | 极高（必须配合 DNS 劫持与 Fake-IP / Redir-Host 才能识别域名分流） |
| **资源开销** | 极低，几乎不占额外 CPU | 略高（存在内核态与用户态拷贝及协议栈重组开销，现代 CPU 日常几乎无感） |
| **异常崩溃残留** | **高风险**：客户端强杀后注册表代理未清理，浏览器直接报无法连接代理 | **低风险**：进程退出后虚拟网卡销毁、临时路由自动回收，网络通常秒恢复 |
| **企业 VPN 共存** | 相对温和，按需开关不易冲掉公司路由 | 冲突高发区，极易与企业 SSL VPN 抢占默认路由 |
| **抓包调试工具共存** | 易与 Charles/Fiddler/mitmproxy 抢占系统代理端口 | 可通过规则或关闭系统代理实现分层调试，但 Fake-IP 可能干扰抓包域名显示 |

## 三、六大高频真实场景拆解：到底该开哪一个？

脱离具体软件谈“哪个更好”没有意义。下面挑出日常最容易踩坑的 6 类真实场景，逐个把坑位和解法交代清楚。

### 场景 1：纯浏览器日常办公（Chrome / Edge / Safari / Firefox）

如果你的需求只是查资料、刷视频、逛海外论坛，**老老实实开系统代理是最省心的**。

浏览器对系统代理的支持是桌面端最完善的，不仅不消耗虚拟网卡的封包开销，也不会动你的系统路由表，更不会触发 Fake-IP 带来的各种偏门问题。但即便在浏览器里，也有三个细节经常让人摸不着头脑：
- **浏览器插件抢权**：如果你以前装过 SwitchyOmega、ZeroOmega 或某些免费 VPN 插件，插件里设置了“直接连接”或另一个代理端口，它会直接覆盖操作系统的系统代理设置。排查时第一件事就是把插件切回「系统代理」模式或直接禁用。
- **Firefox 的独立脾气**：Firefox 默认有时会选“使用系统代理设置”，有时会因为历史配置停在“不使用代理”，如果 Chrome 能上而 Firefox 上不去，去 Firefox 设置里搜 `proxy` 看一眼就行。
- **QUIC (HTTP/3) 走 UDP 443**：现代网站（尤其是 YouTube、Google、Cloudflare CDN 站点）默认优先尝试基于 UDP 的 QUIC 协议。在纯系统代理模式下，浏览器知道代理是 HTTP 隧道，会自动回退到 TCP TLS；极少数情况下如果浏览器抽风强走 QUIC 直连导致图片刷不出来，可以切 TUN 模式，或者在分流规则里加一条拒绝 UDP 443 的规则强迫它回退 TCP。

### 场景 2：终端与开发者工具链（Git / curl / npm / pip / Homebrew / Go / Cargo / SSH）

这是新手转向 TUN 模式的第一大推手。

很多程序员第一次遇到“浏览器能打开 GitHub，终端 `git clone` 却报错 `Failed to connect to github.com port 443`”时，第一反应是怀疑节点挂了。其实节点好好的，只是 `git`、`curl`、`pip`、`npm`、`brew`、`go`、`cargo` 这些命令行工具**默认压根不读 Windows 注册表或 macOS 的图形化代理设置**。

面对终端，你有两条路可选：

**路线 A：保持系统代理，手动给终端配环境变量**
适合不想开 TUN（比如同时挂着公司 VPN）的开发者。
- 在 macOS / Linux（bash/zsh）里：
```bash
export http_proxy="http://127.0.0.1:7890"
export https_proxy="http://127.0.0.1:7890"
export ALL_PROXY="socks5://127.0.0.1:7890"
export NO_PROXY="localhost,127.0.0.1,::1,.local,192.168.0.0/16,10.0.0.0/8"
```
- 在 Windows PowerShell 里（注意 PowerShell 和 CMD 语法完全不同，别把 `set` 当成环境变量命令，PowerShell 里 `set` 是 `Set-Variable` 的别名！）：
```powershell
$env:HTTP_PROXY="http://127.0.0.1:7890"
$env:HTTPS_PROXY="http://127.0.0.1:7890"
$env:NO_PROXY="localhost,127.0.0.1,::1,192.168.0.0/16,10.0.0.0/8"
```
这条路的痛点非常明显：第一，**容易漏配 `NO_PROXY`**，一旦忘了写 `127.0.0.1`，你本地起个后端服务用 `curl http://127.0.0.1:8080` 调试，请求会被送进代理客户端再绕一圈，轻则 502，重则卡死；第二，**SSH 协议走 22 端口根本不认 `http_proxy`**，遇到 `git@github.com:xxx/yyy.git` 还得单独在 `~/.ssh/config` 里写 `ProxyCommand` 调 `nc` 或 `connect.exe`；第三，IDE（VS Code、Cursor、JetBrains）拉起的一堆后台 Language Server、Copilot / AI 插件子进程，经常不继承终端环境变量，排查起来能把人逼疯。

**路线 B：关闭系统代理，直接开 TUN 模式（搭配 Rule 规则模式）**
只要开了 TUN，不管是 `git` 走 HTTPS 还是 SSH 22 端口，不管是 `pip`、`npm`、`cargo` 还是 Cursor 后台偷偷起的 MCP/AI 守护进程，流量一离开应用就被内核拦进虚拟网卡，按规则自动分流——国内镜像源直连，GitHub、PyPI、npm 官方源和 AI 接口走节点，彻底告别到处填环境变量的痛苦。

### 场景 3：Docker Desktop 与 WSL2 / 虚拟机

Docker 和 WSL2 是代理配置里最容易翻车的地方，因为它们本质上**跑在独立的 Linux 虚拟机里，和宿主机不在同一个网络命名空间**。

- **Docker 拉镜像（`docker pull`）**：在 Windows 或 macOS 上，你以为开了宿主机的系统代理，`docker pull` 就会跟着走，结果往往直接超时。原因在于 `dockerd` 守护进程跑在 Linux VM 里，它只认 Docker Desktop 设置里的代理（`Settings -> Resources -> Proxies`），或者 Linux 原生环境下的 `/etc/systemd/system/docker.service.d/http-proxy.conf`。
- **宿主机开 TUN 对 WSL2 的影响**：在 Windows 11 上，WSL2 默认的 NAT 模式下，宿主机开启 TUN 有时不仅帮不了 WSL2，反而会导致 WSL2 内部彻底断网——因为 WSL2 默认通过虚拟交换机把 DNS 转发给宿主机，而宿主机开启 TUN 的 `strict-route` 或 Fake-IP 劫持会打断这条转发链路。
- **最稳妥的解法**：Windows 11（22H2 及以上）强烈建议在 `%USERPROFILE%\.wslconfig` 里把 WSL2 改成镜像网络模式：
```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```
开启 `mirrored` 模式后，WSL2 直接共享宿主机的网络接口，宿主机开 TUN 时，WSL2 里的 `curl`、`git`、`apt` 和 Docker 容器流量就能非常顺滑地被宿主机 TUN 接管，不再出现莫名其妙的断网和回环。

### 场景 4：联机游戏、Steam 与语音通讯（Discord / Telegram 语音）

只要涉及实时对战游戏（Apex、Valorant、CS2、Switch/PS5 局域网共享代理）或者 Discord/Telegram 语音频道，**系统代理直接出局，必须开 TUN 模式**。

原因很简单：网页加载慢半秒你最多眨下眼，但游戏位置同步和语音通话全跑在 **UDP** 上，要求极低延迟、宁可丢包也不能等 TCP 重传。系统代理压根接管不了游戏进程的 UDP Socket，只有 TUN 模式能在 IP 层把 TCP 和 UDP 一锅端。

这里顺手提醒两个游戏玩家常踩的坑：
1. **开了 TUN 但语音频道还是连不上（卡在 RTC Connecting）**：问题大概率不在 TUN 开关，而在**当前选中的机场节点本身不支持 UDP 转发，或者只支持对称型 NAT（Symmetric NAT）**。切一个明确支持 UDP Full Cone（NAT1）的节点，或者把客户端内核的 TUN 栈切到 `mixed` / `gvisor` 往往立刻就好。
2. **反作弊驱动冲突**：少数游戏的内核级反作弊程序（如 Vanguard、EAC）对系统里突然冒出来的虚拟网卡比较敏感，遇到游戏启动闪退或局域网联机搜不到房间，记得把游戏进程名或对应本地网段加入规则直连/排除列表。

### 场景 5：Windows UWP 应用（Microsoft Store / Xbox / Copilot / 邮件）

很多 Windows 用户发现：开了系统代理后，浏览器一切正常，但打开微软商店（Microsoft Store）或 Xbox 客户端直接提示“无法连接到网络，错误代码 0x80072EFD”。

这不是微软商店抽风，而是微软给 UWP 应用加了 **AppContainer 网络隔离沙箱**——默认情况下，UWP 应用被禁止向 `127.0.0.1`（本地回环地址）发送任何网络请求。而系统代理恰恰是指向 `127.0.0.1:7890`，等于让一个被禁止出门看门卫的人去找门卫寄信，必然失败。

解决办法有两个：
- 要么用代理客户端自带的「UWP 工具 / 回环豁免（Loopback Exemption）」勾选微软商店和 Xbox（底层就是调用 Windows 的 `CheckNetIsolation.exe`）；
- 要么更干脆——**关掉系统代理，直接开 TUN 模式**。因为 TUN 是虚拟网卡路由转发，UWP 应用以为自己在正常访问外网 IP，根本不会触发 `127.0.0.1` 回环限制。

### 场景 6：公司内网与企业 SSL VPN 共存

在办公电脑上，很多人同时挂着公司的 Cisco AnyConnect、Sangfor EasyConnect、FortiClient、GlobalProtect，或者自己搭的 Tailscale / WireGuard。这时候**盲目开启 TUN 模式是头号灾难**。

原因在前面讲原理时已经埋下伏笔了：**企业 VPN 自己也是通过创建虚拟网卡 + 修改系统路由表来接管公司内网流量的**。当代理客户端的 TUN 和企业 VPN 同时开起来，两张虚拟网卡会疯狂争夺 `0.0.0.0/1` 和系统 DNS 解析权，结果往往是“连上公司 VPN 后梯子断了”，或者“一开 TUN 公司内网代码库瞬间失联”。

遇到企业 VPN 共存，最稳妥的策略分两档：
- **省心方案（推荐）**：办公需要连公司 VPN 时，**关掉代理客户端的 TUN 模式，只开系统代理**。把公司内网域名（比如 `*.corp.example.com`）和内网网段加进系统代理的忽略列表（Bypass），这样浏览器访问公网海外资料走代理，公司内部系统和终端走企业 VPN，井水不犯河水。
- **进阶方案（确实需要 TUN + VPN 共存）**：在代理客户端的 TUN 配置里，把公司内网网段写进 `route-exclude-address`，同时把公司内网私有域名写进 `fake-ip-filter`（让内网域名走公司内网 DNS 真实解析，绝不返回 `198.18.x.x` 假 IP），并关闭 `strict-route`。

### 场景 7：抓包调试工具（Charles / Fiddler / Proxyman / mitmproxy）与代理共存

前端、客户端开发和测试工程师经常要一边挂梯子查文档或调海外接口，一边开 Charles、Fiddler 或 Proxyman 抓本地 HTTPS 包。这事如果没理清 L7 和 L3 的层级关系，90% 会变成“一开抓包软件梯子就断，一开梯子抓包软件就一片空白”。

根源在于**抢占系统代理**。Charles / Fiddler 启动时，默认会自动把操作系统的系统代理改写成自己的端口（比如 `127.0.0.1:8888`），直接把代理客户端写进去的 `127.0.0.1:7890` 顶掉了。结果就是抓包软件能抓到包，但它不知道要把海外流量转给梯子，导致所有外网接口全部超时。

最干净的两种工程解法：
- **L7 串联方案（推荐用于日常抓包）**：关闭代理客户端的「系统代理」和「TUN 模式」（但保持代理客户端后台运行，监听 `127.0.0.1:7890`），让 Charles / Fiddler 独占系统代理；然后在抓包软件的「External Proxy Settings / 外部代理」里，把上游 HTTP/HTTPS 代理指向 `127.0.0.1:7890`。这样流量链路就变成：**浏览器/App → Charles(8888) 解密抓包 → 代理客户端(7890) 按规则分流 → 国内直连 / 海外走节点**，既能看到明文报文，又不丢分流能力。
- **L3 托底方案（适合抓命令行或移动端 App）**：如果被测程序压根不走系统代理，或者你不想折腾外部代理串联，可以关掉抓包软件的“自动接管系统代理”，让代理客户端开 TUN，但记住：**如果开了 Fake-IP，抓包软件里看到的目标主机可能变成 `198.18.x.x`，排查域名会很别扭**，此时把客户端 DNS 切回 `redir-host` 或把调试域名放进 `fake-ip-filter` 会舒服得多。

### 场景 8：Linux 桌面与无头服务器（Ubuntu / Debian / Arch）的 TUN 权限坑

很多在 Linux 上跑 Mihomo 或 sing-box 的用户，明明配置文件里把 `tun.enable` 设成了 `true`，启动日志里却直接报 `operation not permitted` 或 `create tun device failed`。

Linux 不会像 Windows 那样弹个 UAC 确认框，它严格依赖内核权限模型。你不需要（也不建议）长期把整个桌面 GUI 客户端用 `sudo` 裸跑，更规范的办法是给代理内核二进制文件单独授予 `CAP_NET_ADMIN` 和 `CAP_NET_BIND_SERVICE` 能力：

```bash
# 给 mihomo 内核赋予创建虚拟网卡和修改路由的最小权限
sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/local/bin/mihomo

# 验证权限是否生效
getcap /usr/local/bin/mihomo
```

同时，如果你在 Ubuntu/Debian 上启用了 `systemd-resolved`（监听 `127.0.0.53:53`），开启 TUN 后偶尔会遇到本机 DNS 解析卡顿或内网域名丢失，记得检查 `/etc/resolv.conf` 是否指向了正确的 stub 解析器，并确保 `ufw` 或 `nftables` 防火墙没有默认丢弃来自 `utun` / `Meta` 虚拟接口的转发包。更完整的 Linux 部署与权限细节，可以配合阅读 [Linux 机场客户端配置指南](/guides/linux-airport-client/)。

## 四、TUN 模式的四个工程级深坑与调优参数

光知道什么时候点开关还不够，实际用起来，下面这 4 个细节决定了你用 TUN 是丝滑无感还是天天抓狂。

### 1. 铁律：不要同时开启系统代理和 TUN 模式

不少人抱着“开一个管一半，开两个双保险”的想法，把客户端首页的「系统代理」和「TUN 模式」同时点亮。实际上，这不仅不会提速，反而会制造一堆极难排查的灵异现象：
- 浏览器等软件走 `127.0.0.1:7890`（L7 入口），而系统后台、终端走虚拟网卡（L3 入口），同一台电脑的流量分两条路进内核，导致**连接监控日志里规则命中逻辑不统一**；
- 在部分老客户端或规则配置不严谨的环境下，某些浏览器发出的请求走完系统代理后，如果 DNS 解析和出口绑定配合失误，会直接触发端口回环或莫名其妙的 `ERR_CONNECTION_RESET`；
- 关掉 TUN 时如果忘了系统代理还开着，或者系统代理异常残留，你根本分不清到底是哪一层出了问题。

养成肌肉记忆：**开系统代理就关 TUN，开 TUN 就关系统代理，永远只保留一个入口开关亮着**。

### 2. 彻底理清正交关系：开 TUN ≠ 开全局（Global）

这是中文社区里流传最广的误解之一。经常有人问：“我开 TUN 模式之后，是不是看 B 站、刷抖音、下微信文件全都要走海外节点扣机场流量？”

**完全不是！** 这是两个互不干涉的维度：
- **入口接管维度（系统代理 vs. TUN）**：解决的是「**哪些软件的流量能进代理客户端的大门**」；
- **出口分流维度（Rule vs. Global vs. Direct）**：解决的是「**流量进了大门之后，到底走直连还是走海外节点**」。

你可以把它们拼成一张 2×3 的组合表：

| 入口接管 \ 出口策略 | Rule（规则模式） | Global（全局模式） | Direct（直连模式） |
| --- | --- | --- | --- |
| **系统代理** | 仅浏览器等软件进客户端，且国内直连、海外走节点（轻量办公推荐） | 仅浏览器等软件全部强制走节点，终端和游戏依然完全不走代理 | 客户端基本处于旁路直连状态 |
| **TUN 模式** | **全机软件（含终端/游戏）都进客户端，国内流量依然直连，海外走节点（开发者/重度用户黄金组合）** | 整台电脑所有软件不分国内外全部强走节点（仅用于临时极限排错） | 全机流量过虚拟网卡但全部本地直连（适合临时停代或测本地宽带） |

关于 Rule、Global、Direct 三种分流策略的详细匹配顺序与避坑，可以继续看梯子星球的另一篇专文：[Rule、Global、Direct模式区别](/guides/rule-global-direct/)。

### 3. TUN 协议栈（Stack）怎么选：`system`、`gvisor` 还是 `mixed`？

打开 Mihomo（Clash.Meta）或 sing-box 的 TUN 高级设置，你会看到一个 `stack` 选项，通常有三个值：
- **`system`**：直接调用操作系统的原生 TCP/IP 协议栈处理虚拟网卡里的包。**优点**是转发吞吐量最高、CPU 占用最低，跑满千兆宽带很轻松；**缺点**是在 Windows 上非常容易被系统自带防火墙（Windows Defender Firewall）或第三方安全软件误拦 TCP 握手，表现为网页半天转圈打不开。
- **`gvisor`**：把 Google 开源的用户态网络协议栈嵌进代理内核里，不依赖操作系统原生协议栈。**优点**是兼容性拉满，几乎不怕 Windows 防火墙干扰，UDP 转发非常稳；**缺点**是在高并发、大带宽下载时，CPU 占用比 `system` 高一截。
- **`mixed`（绝大多数场景的默认推荐）**：非常聪明的折中方案——**TCP 走 `system` 栈保证吞吐和低 CPU，UDP 走 `gvisor` 栈保证兼容和稳定**。日常无脑选 `mixed` 就行；只有在 Windows 上遇到开启 TUN 后所有网页都打不开（疑似防火墙拦截 `system` 栈）时，再手动切到 `gvisor` 测试。

### 4. MTU、DNS 劫持与 Fake-IP 的联动

有三个参数平时藏在配置文件里，一旦出问题却很致命：
- **`mtu`**：虚拟网卡的最大传输单元，Mihomo 默认常设为 `9000`（本地环回大包减少分片开销），但在某些奇葩路由环境或嵌套 VPN 场景下，过大的 MTU 会引发数据包分片黑洞（现象是小文本网页秒开，一传大文件、拉大 Git 仓库或者开视频就卡死）。遇到这种现象，试着把 TUN 的 `mtu` 改回 `1500` 甚至 `1400`、`1280` 测试。
- **`dns-hijack: ["any:53"]`**：因为 TUN 工作在三层，收到的原始数据包里只有目标 IP、没有域名。客户端必须把系统发往 53 端口的 DNS 查询统统劫持下来，才知道你到底想访问 `github.com` 还是 `baidu.com`。
- **Fake-IP（`198.18.0.1/16`）**：为了让 TUN 模式下不需要等远程 DNS 返回真实 IP 就能秒级分流，内核会立刻给应用返回一个 `198.18.x.x` 的假 IP，并在内存里记住“这个假 IP 对应 `github.com`”。等应用往这个假 IP 发包进 TUN 时，内核查表还原出域名再分流。代价是：**部分对真实 IP 有强校验的工具（比如某些游戏反作弊、企业内网认证、SSH 严格校验、或者本地抓包分析）看到 `198.18.x.x` 会直接报错**。这类问题怎么精准加 `fake-ip-filter` 或切换 `redir-host`，我们专门写在了 [DNS异常及基础排查指南](/guides/dns-troubleshooting/) 里。

## 五、实战排错手册：用命令行一眼看穿流量到底去哪了

与其在客户端界面上盲目点重启、卸载重装，不如花 30 秒敲几行系统自带命令，直接看操作系统底层到底发生了什么。

### 故障 1：关掉客户端后浏览器彻底断网，报 `ERR_PROXY_CONNECTION_FAILED`

**根因**：这是典型的**系统代理残留**。代理客户端崩溃、被任务管理器强杀，或者电脑异常蓝屏重启时，来不及把注册表里的 `ProxyEnable` 改回 `0`。浏览器依然傻傻地把请求发往 `127.0.0.1:7890`，但此时已经没人监听那个端口了。

**快速验证与修复**：
- **Windows PowerShell**：
```powershell
# 查看当前注册表系统代理状态
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object ProxyEnable, ProxyServer, ProxyOverride

# 一键关闭残留的系统代理
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyEnable -Value 0
```
- **macOS 终端**：
```bash
# 查看当前代理状态
scutil --proxy

# 若 HTTPEnable/HTTPSEnable 仍为 1，手动关闭 Wi-Fi 系统代理
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```

### 故障 2：点了 TUN 开关，但怀疑虚拟网卡根本没接管成功

不要猜，直接查操作系统的网卡列表和路由表：
- **Windows PowerShell**：
```powershell
# 查看虚拟网卡是否已拉起（通常能看到 Meta / Mihomo / sing-box / Wintun）
Get-NetAdapter | Where-Object { $_.Status -eq "Up" } | Format-Table Name, InterfaceDescription, Status

# 查看是否存在 0.0.0.0/1 和 128.0.0.0/1 劫持路由
route print -4 | Select-String -Pattern "0\.0\.0\.0|128\.0\.0\.0|198\.18"
```
- **macOS 终端**：
```bash
# 查看 utun 接口与路由表前 20 行
ifconfig | grep -E "^utun|inet 198\.18"
netstat -rn -f inet | head -n 20
```
- **Linux 终端**：
```bash
ip addr show | grep -E "tun|Meta|198\.18"
ip route show table all | head -n 30
```
如果连虚拟网卡都没出现，或者路由表里压根没有 `0.0.0.0/1` / `128.0.0.0/1`，说明 TUN 根本没启动成功，直接去查权限和服务模式。

### 故障 3：用 `curl -i` 与 `--noproxy` 30 秒定位是“入口问题”还是“节点问题”

当你遇到“某个站点打不开”时，别急着怀疑人生，在终端依次敲这三条命令，答案立现：

```bash
# 1. 不带任何代理参数，测试当前终端默认链路（测 TUN 或环境变量是否生效）
curl -i -sS --max-time 8 https://www.google.com/generate_204

# 2. 强制绕过所有环境变量/系统代理（如果 TUN 开了，依然会进 TUN；如果只开系统代理，会走纯直连）
curl -i -sS --noproxy '*' --max-time 8 https://www.google.com/generate_204

# 3. 直接把请求打给本地代理端口（跳过系统代理注册表和 TUN，直接测节点本身通不通）
curl -i -sS -x http://127.0.0.1:7890 --max-time 8 https://www.google.com/generate_204
```

**怎么看结果？**
- **第 3 条返回 `HTTP/2 204`（成功），但第 1 条超时**：节点完全健康！问题 100% 出在**入口没接管到终端**（你只开了系统代理没开 TUN，或者终端没配环境变量）。
- **第 1 条和第 3 条全都超时或 `Connection reset`**：问题不在 TUN 也不在系统代理，而是**你选的代理节点本身挂了、订阅过期了或者本地规则把目标误分流到直连了**，直接转去排查 [节点连接失败的常见原因与排查流程](/guides/node-connection-failed/)。
- **第 3 条报 `Failed to connect to 127.0.0.1 port 7890: Connection refused`**：代理客户端压根没启动，或者你的混合端口不是 `7890`（比如 Clash Verge Rev 新版默认常用 `7897`，v2rayN 常用 `10808` / `10809`），去客户端设置里核对真实端口号。

### 故障 4：Windows 上点 TUN 模式弹错、灰掉或反复提示需要服务模式

Windows 创建 Wintun 虚拟网卡和改写全局路由必须具备管理员权限，常见卡点有三个：
1. **未安装 Service Mode（服务模式）**：像 Clash Verge Rev 这类客户端，建议在「设置 -> 系统设置」里点击安装服务模式（会注册一个系统后台服务，开机自启且以后切 TUN 不用每次弹窗点 UAC 管理员确认）。如果不想装服务，就必须彻底退出客户端后，右键图标「以管理员身份运行」。
2. **安全软件拦截 `wintun.dll`**：部分杀毒软件会把代理客户端释放的虚拟网卡驱动或服务程序误报隔离。打开安全软件隔离区看一眼，把客户端安装目录加入白名单。
3. **旧版驱动残留或虚拟网卡名字冲突**：如果你以前装过多个不同客户端（比如老版 CFW、Clash Nyanpasu、v2rayN 轮流装），可能在系统设备管理器里残留了失效的 Wintun 适配器。打开 Windows「设备管理器 -> 网络适配器」，勾选顶部菜单「查看 -> 显示隐藏的设备」，把灰色半透明的旧版 `Wintun Userspace Tunnel` 全部右键卸载，再重启客户端重开 TUN。

### 故障 5：开启 TUN 后发生代理回环（CPU 飙升、日志疯狂刷屏、全机断网）

如果你在客户端的「连接（Connections）」面板里看到成百上千条连向机场节点 IP 或 `127.0.0.1` 的死循环连接，立刻执行三步止血：
1. 先把 TUN 开关关掉，恢复基础网络；
2. 检查配置文件里的 `tun:` 字段，确保 `auto-detect-interface: true` 已开启（不要写死一个已经拔掉或改名的网卡名 `interface-name`）；
3. 检查是不是同时开了「系统代理 + TUN」，或者在环境变量里写了 `http_proxy=http://127.0.0.1:7890` 同时客户端分流规则又把 `127.0.0.1` 漏放进代理组了。把 `IP-CIDR,127.0.0.0/8,DIRECT,no-resolve` 放在规则最顶部，问题即可根除。

## 六、从工具回到线路：为什么调好了 TUN 还是偶尔卡顿？

把系统代理和 TUN 的原理摸透之后，有句大实话必须提前说清楚：**客户端的接管模式只负责把电脑里的流量“准确送进内核”，它变不出带宽，也修不好上游线路的丢包。**

尤其是开启 TUN 模式跑开发终端（长时间不断线的 SSH、拉取几百 MB 的 Git 仓库或 Docker 镜像）、刷 QUIC/HTTP3 网页或者进 Discord 语音频道时，对节点本身的**长连接稳定性、UDP 转发支持度以及多地区冗余**要求比纯刷普通网页高得多。如果你已经用上面的 `curl -x` 排除了本地入口问题，但终端依然动不动断流、UDP 语音丢包严重，通常就该审视手头的订阅线路了。

如果你正在找一套支持主流 Clash / Mihomo / sing-box 客户端、方便同时在电脑 TUN 模式和手机端稳定使用的线路方案，可以参考 [梯子星球机场品牌库](/brands/) 整理的 6 家核验品牌，按自己的实际用量和付费习惯挑一家主力，再视情况配一条低成本备用：

- **综合主力与高性价比年付首选**：[光年梯](/brands/guangnianti/) 在 2026 年综合排序第一，基础月付 18 元就给到 120G 流量，重度开发也能往上选 220G / 450G 档位；如果你日常主要跑终端查资料、流量不算夸张，它的 **89 元限时年付小包（每月 50G）** 折算下来每月才七块多，搭配优惠码 `GNT80` 入手门槛很低。
- **计费形态最全、适合主力或长备**：[极连云](/brands/jilianyun/) 排在第二，除了 18 元 100G 到 1T 的完整月付阶梯和 **96 元/年（每月 60G）** 的限时年付档，还提供 **399 元 600G 不限时一次性流量包**（用完为止、没有月度清零焦虑），特别适合给开 TUN 的主力机准备一条随时兜底的备用订阅，可用优惠码 `JLY888`。
- **按月灵活续费、中流量甜点档**：不想一次性付年费的话，排第三的 [快狸](/brands/kuaili/) 15 元 50G 就能起步试水，中段的 35 元 250G 灵狸档流量密度很突出（优惠码 `kl888`）；排第四的 [速界](/brands/sujie/) 同样 15 元 50G 起步，25 元极速版给到 130G，五档阶梯一直覆盖到 1T，适合对月度预算有清晰阶梯规划的用户（优惠码 `sujie888`）。
- **独立备用线与大流量单包补充**：如果你想给日常主力配一家不同上游的交叉备用线路，排第五的 [边缘节点](/brands/bianyuanjiedian/) 走的是 25 元 100G 起步的简洁中端路线（优惠码 `xk808`）；排第六的 [可信云](/brands/kexinyun/) 则是每档流量都比常见标准多给出一截——15 元 60G、25 元 150G、50 元 300G 一直到 200 元 1.2T 旗舰版，适合大流量月付刚需或单独备用（优惠码 `kxy80`）。

## 七、一句话切换口诀

记住下面这三条，日常用代理基本不会再在入口模式上栽跟头：

1. **只用浏览器、或者办公电脑同时连着公司企业 VPN** → 只开**系统代理**，关闭 TUN；
2. **用终端 CLI（Git/curl/pip/npm/SSH）、AI 编程 IDE、Docker/WSL2、联机游戏、语音或微软商店 UWP** → 关掉系统代理，只开 **TUN 模式 + Rule 规则模式**（协议栈默认选 `mixed`）；
3. **永远不要把系统代理和 TUN 同时打开**，遇到异常先用 `curl -x http://127.0.0.1:端口` 把「入口接管故障」和「节点本身故障」一刀切开，排错效率能直接提十倍。
