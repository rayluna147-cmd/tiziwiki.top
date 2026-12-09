---
permalink: "guides/dns-troubleshooting"
title: "DNS异常及基础排查指南"
seoTitle: "DNS异常及基础排查指南｜Fake-IP、DNS泄漏与域名解析故障 - 梯子星球"
description: "深入解析代理环境下的 DNS 工作机制：Fake-IP 与 Redir-Host 原理对比、DNS 污染与 DNS 泄漏成因、浏览器安全 DNS（DoH）与系统私人 DNS 冲突，以及 nslookup/dig 实战排查命令。"
category: "troubleshooting"
tags: ["DNS排查", "Fake-IP", "DNS泄漏", "DNS污染", "DoH", "Redir-Host"]
keywords: ["DNS异常及基础排查指南", "Fake-IP和Redir-Host区别", "代理DNS泄漏怎么解决", "开启代理域名解析失败", "198.18.0.1是什么IP"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "代理环境下的 DNS 异常主要表现为三类：域名解析失败（网页提示 DNS_PROBE_FINISHED_NXDOMAIN）、国内 CDN 调度偏移（国内网站变慢或解析到海外节点）、以及 DNS 泄漏（海外域名解析请求走本地宽带暴露并遭遇污染）。现代 TUN 代理内核普遍默认使用 Fake-IP（返回 `198.18.0.0/15` 保留地址）来避免本地污染并降低首包延迟；排查 DNS 故障的核心是理清「客户端内置 DNS」「操作系统 DNS」与「浏览器内置 DoH」三者之间的优先级冲突。"
howToSteps:
  - name: "识别故障类型（解析失败 vs. 污染 vs. 泄漏）"
    text: "使用 `nslookup` 或 `dig` 查看目标域名返回的是真实 IP、Fake-IP（`198.18.x.x`）、明显错误的污染 IP 还是 `NXDOMAIN/timeout`。"
  - name: "关闭浏览器与系统层冲突的加密 DNS"
    text: "在排查代理 DNS 异常时，先临时关闭 Chrome/Edge/Firefox 的「使用安全 DNS（DoH）」以及 Android 私人 DNS / iOS iCloud 专用代理，避免绕过客户端 DNS 分流。"
  - name: "核对客户端 DNS 分流配置"
    text: "确认配置中的 `default-nameserver` 使用国内可用 IP 型 DNS（如 `223.5.5.5`、`119.29.29.29`）来解析节点自身与 DoH 域名，国内直连域名走国内 DNS，海外域名交由远程节点或加密 DNS 解析。"
  - name: "处理 Fake-IP 兼容性例外"
    text: "若发现某些局域网服务、游戏反作弊或本地开发工具无法识别 `198.18.x.x`，将其域名加入 `fake-ip-filter` 白名单，或按需切换为 `redir-host` 模式。"
  - name: "清理多级 DNS 缓存并验证"
    text: "清理操作系统 DNS 缓存、浏览器套接字池与客户端 Fake-IP 缓存后重新测试访问与 DNS 泄漏检测。"
faqs:
  - question: "为什么开启 TUN 模式后，ping 网站返回的 IP 都是 `198.18.0.x`？是不是中毒了？"
    answer: "完全不是中毒！`198.18.0.0/15` 是 IANA（RFC 2544）保留的基准测试私有网段。现代代理内核（Mihomo、sing-box、Surge、Stash）在启用 Fake-IP 模式时，会在本机收到 DNS 查询的瞬间立即返回一个 `198.18.x.x` 的虚拟占位 IP 并记录「域名 <-> Fake-IP」映射表；随后内核直接拿着原始域名按规则分流或交给远端代理节点解析。这种机制不仅极快，还能彻底杜绝本地 DNS 污染。"
  - question: "Fake-IP 和 Redir-Host（真实 IP 模式）有什么区别？日常该选哪个？"
    answer: "Fake-IP 响应极快（几乎零本地解析耗时）、防 DNS 污染能力最强、能极大减少 DNS 泄漏风险，但极少数依赖真实返回 IP 的应用（如部分游戏客户端、内网 NTP/STUN 服务、网络诊断工具）可能不兼容，需要配置 `fake-ip-filter`；Redir-Host 会先真实解析出 IP 再反查域名分流，兼容性好但首次连接延迟略高，且若未配好防污染规则容易受国内 DNS 污染影响。绝大多数用户推荐默认的 Fake-IP + 合理过滤列表。"
  - question: "什么是 DNS 泄漏（DNS Leak）？为什么它会导致海外网站打不开或流媒体解锁失败？"
    answer: "DNS 泄漏是指：虽然你的网页流量走的是海外代理节点，但你在访问前的「域名解析请求」却直接从本地宽带发往了国内运营商 DNS。后果有两个：一是被墙域名在本地 DNS 会直接拿到被污染的假 IP 导致连接失败；二是像 Netflix、ChatGPT、Google 等服务的 CDN 会根据发起 DNS 查询的地理位置分配机房，若解析请求来自国内或错误地区，就会导致速度变慢甚至触发地区风控。"
  - question: "为什么在 Chrome/Edge 里开启了「安全 DNS（DoH）」后，分流规则突然失效或网页打不开？"
    answer: "浏览器自带的 DoH（DNS over HTTPS）会直接通过 HTTPS 443 端口把域名解析请求发给 Google/Cloudflare 等公共 DoH 服务器，绕过了操作系统的 53 端口 DNS 和代理客户端的 Fake-IP 劫持。一旦代理客户端看不到你请求的原始域名（只看到一个直连目标 IP），基于域名的分流规则（`DOMAIN-SUFFIX`）就会部分失效。建议在使用现代代理客户端时，关闭浏览器的自定义 DoH，统一由代理内核接管 DNS。"
  - question: "配置正常但切换节点或断开代理后，部分网站一直打不开怎么办？"
    answer: "这是因为操作系统或浏览器缓存了之前代理阶段返回的 Fake-IP（`198.18.x.x`）或旧的错误解析结果。断开代理后，`198.18.x.x` 虚拟网段已无虚拟网卡承接，访问自然超时。执行系统刷新 DNS 缓存命令（Windows 为 `ipconfig /flushdns`）或重启浏览器即可立刻恢复。"
references:
  - title: "RFC 2544 - Benchmarking Methodology for Network Interconnect Devices (198.18.0.0/15)"
    url: "https://www.rfc-editor.org/rfc/rfc2544.html"
    note: "Fake-IP 所借用的 IANA 保留地址段规范"
  - title: "Mihomo Documentation - DNS Configuration"
    url: "https://wiki.metacubex.one/config/dns/"
    note: "Mihomo 内核 DNS、Fake-IP 与 nameserver-policy 配置详解"
  - title: "RFC 8484 - DNS Queries over HTTPS (DoH)"
    url: "https://www.rfc-editor.org/rfc/rfc8484.html"
    note: "DoH 加密域名解析标准"
relatedPermalinks:
  - "guides/tun-vs-system-proxy"
  - "guides/rule-global-direct"
  - "guides/node-connection-failed"
  - "guides/subscription-update-failed"
  - "guides/linux-airport-client"
  - "guides/latency-packet-loss-speed"
---

做网络排错干久了，圈子里流传着一句大实话：**“网页打不开，一半不是节点挂了，而是 DNS 打架了。”**

你肯定撞见过下面这些让人摸不着头脑的怪事：
- 客户端里节点测速清一色 50ms，浏览器一打开却弹出一张灰色的 `DNS_PROBE_FINISHED_NXDOMAIN`；
- 挂着代理刷国内 B 站、淘宝或者下载国内软件，速度比蜗牛还慢，一看连接面板，好家伙，国内视频 CDN 居然被解析到了美国硅谷；
- 明明挂着日本原生节点，打开流媒体或 AI 服务却提示“所在地区暂不支持”；
- 最诡异的是，你把代理客户端彻底退出了，结果电脑连百度和微信网页版都打不开了，过十分钟或者重启浏览器才莫名其妙恢复。

这些症状表面看五花八门，其实全都是同一件事引起的：**在代理环境下，操作系统 DNS、代理内核内置 DNS、浏览器自带的加密 DNS（DoH）以及本地运营商的 DNS 污染四股力量搅在了一起，谁也不服谁。**

这篇由梯子星球（TIZI PLANET）编写的排错手册，把代理环境里 DNS 的运转逻辑掰开了讲清楚，从 Fake-IP 到三层 DNS 冲突，再到 `nslookup`/`dig`/`curl` 的实操抓包命令，帮你把这些疑难杂症一次理顺。

## 一、为什么一开代理，DNS 就特别容易“精分”？

在不开代理的普通上网环境里，DNS 逻辑简单得像查电话簿：浏览器想访问 `www.example.com`，找操作系统问 IP，操作系统往路由器或运营商的 53 端口发个 UDP 查询包，拿到 IP 后建立 TCP 连接，完事。

但代理客户端一介入，事情立刻分成两条截然不同的路（如果不清楚系统代理和 TUN 模式的底层差异，建议先搭配阅读 [TUN模式与系统代理的区别](/guides/tun-vs-system-proxy/)）：

1. **系统代理模式（HTTP / SOCKS5 代理）**：浏览器非常聪明，它知道自己要走代理，所以根本不自己去查海外域名的 IP，而是直接把**原始域名字符串**塞进 `HTTP CONNECT www.google.com:443` 请求里交给代理客户端。本地 53 端口基本没参与，自然不容易受本地污染，但前提是软件得乖乖走系统代理。
2. **TUN 模式 / 手机 VPN 模式（L3 虚拟网卡）**：情况彻底变了。TUN 虚拟网卡工作在 IP 层，它只能接收已经填好「目标 IP 地址」的数据包。这就意味着，无论是终端里的 `curl`、桌面游戏还是浏览器，在把数据包扔给 TUN 网卡之前，**必须先向操作系统发一次 DNS 查询，拿到一个 IPv4 或 IPv6 地址才行**。

死结就卡在这里：如果让操作系统老老实实拿国内宽带的 DNS 去查 `www.google.com`，宽带 DNS 要么直接给你返回一个被污染的假 IP，要么把你的查询记录暴露给运营商，更糟的是——等数据包到了 TUN 网卡手里，内核看到的只剩下一串冰冷的 IP，连你原本想访问的域名长什么样都不知道，基于域名的分流规则（`DOMAIN-SUFFIX`）当场抓瞎。

为了破解这个死结，现代代理内核（Mihomo、sing-box、Surge、Stash）演化出了两套核心机制：**Fake-IP** 和 **Redir-Host**。

## 二、彻底看懂 Fake-IP 与 Redir-Host：198.18.0.x 不是中毒！

很多新手开了 TUN 模式，在终端顺手 `ping www.google.com`，一看返回的地址是 `198.18.0.14`，吓一跳：“我电脑是不是被劫持中毒了？Google 的 IP 怎么变成 198 开头了？”

完全放心，那不是病毒，而是现代代理内核最精妙的设计之一——**Fake-IP（虚假 IP 映射）**。

### 1. Fake-IP 的底层戏法是怎么变的？

`198.18.0.0/15`（范围 `198.18.0.0` 到 `198.19.255.255`）是国际互联网号码分配机构 IANA 在 **RFC 2544** 中专门保留给网络设备基准测试用的私有网段，公网上绝对不会有任何真实网站使用这个网段。

当你开启 TUN + Fake-IP 时，整个过程快得像闪电：
1. 你在浏览器输入 `www.youtube.com`，操作系统向本地 53 端口发 DNS 请求，请求被代理内核的 DNS 监听引擎（`dns-hijack`）半路截胡。
2. 代理内核**压根不去问任何上游 DNS 服务器**，而是花不到 1 毫秒在自己内存里随手抽一个空闲的虚拟地址（比如 `198.18.0.28`），顺手在小本本上记一笔：`198.18.0.28 <-> www.youtube.com`，然后立刻把 `198.18.0.28` 丢回给浏览器。
3. 浏览器拿到 IP，开开心心地构造数据包发往 `198.18.0.28`。路由表一看 `198.18.0.0/15` 归 TUN 虚拟网卡管，数据包顺理成章进到代理内核手里。
4. 代理内核查一下内存小本本，瞬间认出：“哦，你要找的是 `www.youtube.com`！”接着拿原始域名去匹配你的分流规则（详见 [Rule、Global、Direct模式区别](/guides/rule-global-direct/)）：
   - 如果规则命中「海外代理」，内核直接把 `www.youtube.com` 这个**域名**封装进加密隧道发给远端落地节点，**由海外落地服务器在当地做真实 DNS 解析**；
   - 如果规则命中「国内直连」，内核此时再去问国内 DNS（如 `223.5.5.5`）拿真实国内 IP，然后直连出去。

### 2. Fake-IP vs. Redir-Host 深度对比

另一套传统机制叫 **Redir-Host（真实 IP 模式）**。内核截获 DNS 请求后，会老老实实先向上游 DNS 查出网站的真实公网 IP 返回给应用，同时记下「真实 IP <-> 域名」的映射表，等应用发包时再反查域名（或通过 TLS SNI / HTTP Host 嗅探还原域名）决定分流。

| 对比维度 | Fake-IP 模式（绝大多数场景推荐） | Redir-Host 模式（真实 IP 模式） |
| --- | --- | --- |
| **首包连接延迟** | **极低**，本机毫秒级返回占位 IP，海外域名省掉一轮本地预解析耗时 | 略高，必须等上游 DNS 返回真实 IP 后应用才能发起 TCP 握手 |
| **防 DNS 污染能力** | **最强**，海外域名根本不在本地网络里发起真实解析 | 依赖上游配置了 DoH/DoT 且分流规则无漏网之鱼，否则极易撞污染 |
| **防 DNS 泄漏能力** | **最强**，所有代理域名天然交由远端节点解析，CDN 就近调度精准 | 若配错上游 DNS，容易把海外域名泄露给国内 DNS 或把国内域名送去海外 |
| **特殊软件兼容性** | 98% 的软件无感，但少数校验真实 IP 的软件（NTP、STUN、局域网 NAS、部分游戏反作弊）需要加 `fake-ip-filter` | 兼容性最好，应用程序看到的就是货真价实的真实 IP |
| **异常退出残留** | 如果代理突然崩溃或强杀，浏览器内存里还缓存着 `198.18.x.x`，会导致短时间打不开网页 | 退出后无假 IP 残留问题 |

### 3. 哪些域名必须放进 `fake-ip-filter` 白名单？

Fake-IP 唯一的软肋，是碰到那些**“拿到 IP 后自己还要拿去做别的事”**的软件。比如：
- **局域网私有域名**（`*.lan`、`*.local`、公司内网 `*.corp.internal`）：你访问家里 NAS 或公司 GitLab，如果内核给了个假 IP，内网设备根本认不出来。
- **NTP 时间同步域名**（`ntp.aliyun.com`、`time.windows.com`、`time.apple.com`）：前面在 [节点连接失败的常见原因与排查流程](/guides/node-connection-failed/) 里提过，如果系统时间错了需要联网校准，千万不能让 NTP 请求卡在代理假 IP 里形成死循环。
- **STUN / WebRTC / 游戏主机连通性检测**（`+.stun.*.*`、`dns.msftncsi.com`、`captive.apple.com`、PlayStation/Xbox/Switch 检测域名）：这类服务需要拿到真实的公网 IP 或探测当前网络门户状态，遇到 `198.18.x.x` 会误判自己处于离线状态。

所以在 Mihomo / Clash 配置里，保持一份精简靠谱的 `fake-ip-filter` 非常关键（大多数优质订阅模板已经内置了这些基础项，自己改配置时切忌把 `fake-ip-filter` 整段删空）。

## 三、分清三兄弟：DNS 污染、DNS 劫持与 DNS 泄漏

很多人排错时把这三个词混着叫，其实它们发生的位置和修法完全不同：

1. **DNS 污染（DNS Poisoning）**：当你通过明文 **UDP 53 端口** 向境外甚至部分国内 DNS 查询敏感域名时，跨境链路上的干扰设备会在真正的结果回来之前，抢先给你塞回来一个伪造的虚假 IP（比如把目标域名指到 Facebook、Twitter 的某个无关 IP，甚至指到保留地址）。你的浏览器拿着这个假 IP 去连，自然永远超时或者报证书不匹配（`ERR_CERT_COMMON_NAME_INVALID`）。
   - **解法**：海外域名绝不走本地明文 UDP 53 解析，要么用 Fake-IP 交给远端落地解析，要么走代理隧道内的加密 DoH/DoT。
2. **DNS 劫持（DNS Hijacking）**：常见于部分宽带运营商、酒店路由器或廉价免费公共 Wi-Fi。当你输入一个输错的域名或者访问某些下载站、广告位时，运营商 DNS 强行把结果篡改成自己的导航页、缓存服务器或弹窗页面。
   - **解法**：把路由器和本机的默认 DNS 从运营商自动分配，改成国内大厂的加密 DoH/DoT（如阿里 `https://dns.alidns.com/dns-query`、腾讯 `https://doh.pub/dns-query`）或干净的公共 IP（`223.5.5.5`、`119.29.29.29`）。
3. **DNS 泄漏（DNS Leak）**：这是最隐蔽、最坑人的一种。表面上看你的代理开着，网页也能打开，但实际上你的**网页数据走的是海外节点，而打开网页之前的“查 IP 动作”却偷偷走了国内宽带**。
   - **它带来的两个直接恶果**：第一，原本能上的被墙网站，因为解析走本地拿到了污染 IP，照样打不开；第二，像 **Netflix、Disney+、ChatGPT、Google、YouTube** 这种全球部署了海量边缘节点的巨无霸，CDN 调度系统会根据**发起 DNS 查询的出口地区**来给你派发内容服务器或判定归属地。你的流量明明从东京节点出去，DNS 解析却暴露了你在国内或另一个国家，轻则看视频绕远路卡顿，重则直接触发地区风控弹“当前地区不可用”。

## 四、90% 疑难杂症的源头：三层 DNS 互相截胡

很多用户明明订阅配置写得挺标准，可 DNS 还是三天两头抽风。一查环境，几乎都是设备里同时开了两三套 DNS 机制，谁都想当老大，最后互相截胡。按下面清单逐层排查，立竿见影：

### 第一层：浏览器内置“安全 DNS（DoH）”暗中绕过代理

这是桌面端最高频的隐蔽坑。新版 Chrome、Edge、Firefox 默认开启了 **安全 DNS（DNS over HTTPS，RFC 8484）**，或者用户自己曾经在设置里手选了 Cloudflare (`1.1.1.1`) / Google (`8.8.8.8`) 的 DoH。

**为什么这会搞乱代理分流？**
浏览器开启内置 DoH 后，它不再通过操作系统的 53 端口问 DNS，而是自己直接向 `cloudflare-dns.com` 的 **HTTPS 443 端口** 加密发请求拿真实 IP。结果就是：
- **在 TUN + Fake-IP 模式下**：代理客户端的 53 端口根本收不到浏览器的域名查询，Fake-IP 彻底架空。浏览器直接拿着查到的真实 IP 发起连接，代理内核如果没开 TLS 嗅探（Sniffing）或者遇到 ECH 加密，根本认不出这是哪个域名，整套 `DOMAIN-SUFFIX` 分流规则半瘫痪。
- **在部分网络下**：如果浏览器选的海外 DoH 服务器本身连不上（比如被墙或超时），浏览器就会卡死在“正在解析主机”，哪怕你代理节点好好的也打不开网页。

**排查与关闭路径**：
- **Chrome**：地址栏输入 `chrome://settings/security` -> 找到「使用安全 DNS」-> 建议**关闭**（或只在完全不开代理时使用）。
- **Edge**：地址栏输入 `edge://settings/privacy` -> 下拉到安全性 -> 关闭「使用安全的 DNS 指定如何查找网站的网络地址」。
- **Firefox**：设置 -> 隐私与安全 -> 最底部「基于 HTTPS 的 DNS」-> 选择「关闭」。

关闭浏览器内置 DoH 后，域名解析权重新收归操作系统，再由代理客户端的内置 DNS 引擎统一加密分流，整个链路立刻清爽。

### 第二层：手机与操作系统级加密 DNS 冲突

不只是浏览器，现代操作系统自己也藏了不少“好心办坏事”的加密 DNS 开关：

1. **Android「私人 DNS（Private DNS）」**：路径在「设置 -> 网络和互联网 -> 私人 DNS」。很多人为了去广告或防劫持，在这里手动填了 `dns.adguard.com`、`dns.google` 或 `one.one.one.one`。一旦开了代理客户端，手机在 Wi-Fi 与 5G 之间切换时，Android 的系统级 DoT（853 端口）经常和客户端的 VPN 虚拟网卡产生路由死锁，表现为“手机左上角挂着 VPN 钥匙，但所有 App 全都转圈断网”。建议在长期使用代理客户端的安卓机上，把私人 DNS 设为**关闭**或**自动**（去广告直接交给客户端的分流规则来做）。
2. **iOS / macOS「iCloud 专用代理（Private Relay）」与「限制 IP 地址跟踪」**：苹果这套机制会在 Safari 底层强行套一层苹果自家的双跳加密转发和 DNS 代理，跟 Shadowrocket、Stash、Surge 的分流规则天然冲突，极易导致国内网站变慢或 Safari 打不开特定网页。使用代理客户端时，建议在系统设置的「Apple ID -> iCloud -> 专用代理」以及对应 Wi-Fi 详情页里关闭这两项。
3. **Linux 的 `systemd-resolved`（`127.0.0.53`）打架**：在 Ubuntu / Debian / Arch 等现代 Linux 发行版上，`/etc/resolv.conf` 通常软链接指向 `127.0.0.53`（由 `systemd-resolved` 监听）。当你启动 Mihomo 或 sing-box 的 TUN 模式并开启 `dns-hijack: [any:53]` 时，如果 `systemd-resolved` 自己缓存了旧结果，或者把查询发给了本地接口而不是通过默认路由流经 TUN，就会出现浏览器能通但终端 `curl`/`apt` 解析失败的怪现象。可以用 `resolvectl status` 检查当前活动网卡的 DNS 指向，必要时按 [Linux 机场客户端配置与排错指南](/guides/linux-airport-client/) 调整 `auto-route` 与 `resolv.conf` 接管方式。

### 第三层：客户端配置里的「鸡生蛋」解析死锁

如果你喜欢自己手改 Mihomo / Clash 的 YAML 配置文件，下面这个经典死锁几乎人人踩过一次：

你在 `dns:` 模块的 `nameserver:` 里写了个非常优雅的域名型加密 DNS：
```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
```
看起来很完美，结果一启动客户端，所有网站和节点全部报 `no such host` 瘫痪。

原因像极了“先把钥匙锁在箱子里，再找钥匙开箱子”：**内核要想连上 `https://dns.alidns.com/dns-query`，得先知道 `dns.alidns.com` 的 IP 地址是什么；可你配置里没告诉它找谁查这个域名！**

**正确解法**：务必在 `dns:` 下明确配置 `default-nameserver`，而且里面**只能填纯 IP 地址**（不要填域名），专门用来引导解析节点入口域名和 DoH/DoT 服务器的域名：

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 1. 引导解析器：必须用国内可用纯 IP，破除「鸡生蛋」死锁
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 2. 专门解析代理节点自身的入口域名（避免节点域名走歪）
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # 3. 国内直连域名解析：用国内加密 DNS，确保国内 CDN 调度到最近机房
  direct-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # 4. 默认上游与分流策略
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
```

顺便提醒一个高发错误：千万不要图省事把 `https://1.1.1.1/dns-query` 或 `https://dns.google/dns-query` 直接塞进主 `nameserver` 来解析国内域名。一旦国内域名（比如淘宝、B 站、网易云、苹果国内 CDN）跑去问美国的 `8.8.8.8`，对方会以为你在美国，给你返回一个洛杉矶或新加坡的 CDN 节点 IP，你用着家里千兆宽带直连看国内视频都会卡出马赛克。**国内域名归国内 DNS 管，海外域名交由 Fake-IP 送给远端节点在海外解析**，各司其职才是最快最稳的架构。

### 第四层：两个经常被忽略的进阶暗坑（内网私有域名与 IPv6 AAAA 黑洞）

除了上面三层主流冲突，还有两类场景特别折磨开发者和家庭 NAS 玩家：

1. **公司内网域名 / 家庭 NAS 域名一开代理就失联**：
   你在公司要访问 `gitlab.corp.internal`，或者在家要访问 `nas.lan`，这类域名在公网的阿里云 DNS（`223.5.5.5`）上根本查不到记录，只有你公司内网 DNS（比如 `10.0.0.2`）或家里路由器（`192.168.1.1`）认识它们。一开 TUN + Fake-IP，请求被代理内核接管并转发给了公网 DNS，结果直接返回 `NXDOMAIN`。
   - **标准解法**：把内网域名同时放进 `fake-ip-filter`（不给假 IP）和 `nameserver-policy`（指定找内网路由器问路）：
     ```yaml
     dns:
       fake-ip-filter:
         - "*.lan"
         - "*.local"
         - "*.corp.internal"
         - "+.stun.*.*"
         - "time.*.com"
         - "ntp.*.com"
       nameserver-policy:
         "+.lan": 192.168.1.1
         "+.corp.internal": 10.0.0.2
     ```
   如果你平时在 Windows 上还同时开着 WSL2 开发环境，注意 WSL2 默认会自动把宿主机的 DNS 抄进 `/etc/resolv.conf`，一旦宿主机开了 TUN 模式并切过网卡，WSL2 里的解析很容易直接断掉。遇到 WSL2 里 `apt update` 或 `git pull` 解析超时，检查 `/etc/wsl.conf` 是否开启了 `dnsTunneling=true`（新版 Windows 11 的镜像网络模式与 DNS 隧道能极大缓解这个问题）。

2. **宽带 IPv6 残缺导致的 AAAA 解析白屏卡顿**：
   很多用户抱怨“网页最终能打开，但每次点开都要先白屏发呆三五秒”。打开开发者工具一看，DNS 查询同时发出了 **A 记录（IPv4）** 和 **AAAA 记录（IPv6）**。如果你的家里光猫分配了 IPv6 地址，或者代理内核开着 `dns.ipv6: true`，但你的宽带 IPv6 出口并不顺畅、或者当前代理节点本身不支持 IPv6 落地，浏览器就会先傻傻地尝试连接 IPv6 地址，等到超时后再触发 Happy Eyeballs 算法回落到 IPv4——白白浪费掉两三秒。
   - **快速验证**：把客户端 DNS 配置里的 `ipv6: false` 关掉（让内核丢弃或忽略不必要的 AAAA 解析），重启内核再刷几个网页。如果原本的“三秒白屏”瞬间消失、网页变成秒开，说明就是家宽或节点的 IPv6 双栈拖了后腿。

## 五、浏览器与终端常见 DNS 报错速查表

看不懂报错英文时，直接对照下表锁定根因，比漫无目的改配置快十倍：

| 浏览器 / 终端报错信息 | 背后真实含义 | 第一时间该查哪里 |
| --- | --- | --- |
| `DNS_PROBE_FINISHED_NXDOMAIN` / `ERR_NAME_NOT_RESOLVED` | DNS 服务器明确回复“查无此域名”，或上游根本不可达 | 检查域名是否拼错；检查是不是内网域名没配 `nameserver-policy`；检查客户端 `default-nameserver` 是否填错陷入死锁 |
| `DNS_PROBE_FINISHED_BAD_CONFIG` | 本机网卡的 DNS 配置本身坏了或指向了一个死掉的本地地址 | 常见于代理客户端异常闪退未还原系统 DNS；去网卡属性改回“自动获取 DNS”或重开一次客户端再正常退出 |
| `ERR_CERT_COMMON_NAME_INVALID`（且访问的是大厂正规海外站） | **高度疑似遭遇了本地 DNS 污染！** 浏览器拿着污染返回的假 IP 去握手，对方发来的 SSL 证书跟你想访问的域名根本对不上 | 立刻查 `nslookup` 是否返回了奇怪的真实 IP；确认已关闭浏览器自带 DoH，并确保海外域名走 Fake-IP 交给远端节点解析 |
| `SERVFAIL` | 上游 DNS 服务器在递归查询时内部出错或超时 | 常见于配置了不稳定的小众 DoH/DoT 服务器，或 DNSSEC 校验异常；换回 `223.5.5.5` / `119.29.29.29` 测试 |
| `REFUSED` | 目标 DNS 服务器拒绝为你提供解析服务 | 部分企业内网或校园网 DNS 只允许特定网段查询，或某些公共 DNS 对高频请求触发了限流 |
| 退出代理后访问任何网站都超时，但 `ping 223.5.5.5` 是通的 | 系统或浏览器缓存里残留了 `198.18.x.x` 的 Fake-IP 记录 | 执行下一节的清缓存命令（`ipconfig /flushdns`）并重启浏览器，立刻恢复 |

## 六、实战命令行诊断工具箱：别再盲目 F5 刷新了

浏览器给出的错误提示往往含糊其辞，想在 30 秒内看穿 DNS 到底卡在哪一步，直接开终端敲命令。

### 1. 用 `nslookup` / `dig` 看清解析结果到底是谁给的

**Windows / macOS / Linux 通用：**

```bash
# 查看当前默认 DNS 对海外域名的解析结果
nslookup www.google.com

# 指定国内阿里云纯 IP DNS 测试基础网络是否正常（排除本地路由器抽风）
nslookup www.baidu.com 223.5.5.5
```

**Windows PowerShell 进阶版（信息比 nslookup 更清爽）：**

```powershell
Resolve-DnsName www.google.com
Resolve-DnsName www.baidu.com -Server 223.5.5.5
```

**macOS / Linux 专业神器 `dig`：**

```bash
# 查看解析结果、耗时（Query time）以及实际响应你的 DNS 服务器（SERVER）
dig www.google.com +stats

# 指定特定 DNS 服务器测试，排查是否被本地宽带污染
dig @223.5.5.5 www.baidu.com +short
```

**怎么一眼判读输出？**
- **看到返回的 IP 是 `198.18.x.x`**：说明代理客户端的 TUN + Fake-IP 接管完全生效，53 端口劫持正常。
- **看到 `SERVER: 127.0.0.53` 或路由器 IP，且返回的海外域名 IP 很奇怪（比如 `0.0.0.0`、`127.0.0.1`，或者连上去报 SSL 证书错）**：典型的 **本地 DNS 污染**，你的请求压根没进客户端 Fake-IP。
- **提示 `connection timed out; no servers could be reached`**：说明系统当前指向的 DNS 服务器彻底失联（常见于刚退出代理后遗留了死掉的本地 DNS 地址，或防火墙拦了 53 端口）。
- **看到 `Query time` 高达 `2000 msec` 以上**：上游 DNS 严重丢包或选了国内直连不畅的海外 DoH，赶紧换国内 `223.5.5.5` / `119.29.29.29`。

### 2. 用 `curl --resolve` 强行绕过 DNS，验证“是不是纯 DNS 锅”

如果你怀疑某个网站打不开纯粹是因为 DNS 解析坏了，而不是线路不通，可以用 `curl` 强行把域名和已知的正确 IP 绑死发一次请求：

```bash
# 直接查看 curl 在各个阶段的详细耗时，盯紧 time_namelookup
curl -o /dev/null -s -w "DNS耗时: %{time_namelookup}s\nTCP连接: %{time_connect}s\nTLS握手: %{time_appconnect}s\n首包耗时: %{time_starttransfer}s\n" -x http://127.0.0.1:7890 https://www.google.com
```

如果 `DNS耗时` 动辄几秒甚至超时，而你换成代理端口直连 IP 或者切到 Fake-IP 后瞬间降到 `0.005s`，那百分之百就是 DNS 环节在拖后腿。

### 3. 进阶验证：查清为什么国内网站 CDN 变慢（ECS 与旁路由 DNS 环路）

如果你遇到“代理开着，国内大厂视频站或网盘反而龟速”，用 `dig` 查一下返回的 CNAME 和 IP 归属地，十秒就能抓出是不是 CDN 调度偏了：

```bash
# 对比：不指定服务器（走当前代理环境） vs. 直接问阿里云国内 DNS
dig www.bilibili.com +short
dig @223.5.5.5 www.bilibili.com +short
```

如果你发现两条命令返回的 IP 归属地天差地别——直问 `223.5.5.5` 返回的是你所在省市的电信/联通边缘节点，而代理环境下返回的却是香港、新加坡甚至美国西海岸的 IP，那就说明国内域名被误送到了海外 DNS 解析（或者你的代理配置里没有给国内 DNS 正确传递或屏蔽 EDNS Client Subnet）。赶紧回头核对配置里的 `direct-nameserver` 与 `nameserver-policy`，确保国内规则命中时老老实实走国内加密 DNS。

另外，如果你家里搭了 **OpenWrt 软路由 / 旁路由** 跑透明代理，还有一个经典杀手叫 **DNS 解析环路（DNS Loop）**：
- 路由器的 `dnsmasq` 把所有 53 端口查询转发给代理内核（比如 `127.0.0.1:7874`）；
- 而代理内核的 `default-nameserver` 或 `nameserver` 里又糊里糊涂地写了个 `192.168.1.1`（路由器自己）。
- 结果就是数据包在 `dnsmasq` 和代理内核之间像乒乓球一样疯狂互踢，几秒钟内产生上万条重复请求，路由器 CPU 瞬间飙到 100%，全屋断网。避坑方法非常简单：**旁路由代理内核的上游 DNS 永远直接填公网纯 IP（如 `223.5.5.5`、`119.29.29.29`）或直连加密 DoH，绝对不要指回路由器自己的局域网网关 IP**。

### 4. 全平台清理多级 DNS 缓存（专治“退出代理后上不了网”）

前面提过，很多用户正常关掉代理客户端，结果原本好好的国内网站突然打不开了。这不是系统坏了，而是操作系统和浏览器还在死记硬背刚才代理期间缓存下来的 `198.18.x.x` 假 IP——可代理已经退出了，虚拟网卡已经拆了，往 `198.18.x.x` 发包自然石沉大海。

按你用的平台，敲对应的清缓存命令即可秒恢复：

**Windows（PowerShell 或 CMD）：**

```powershell
ipconfig /flushdns
```

**macOS（终端）：**

```bash
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
```

**Linux（Ubuntu / Fedora 等采用 `systemd-resolved` 的发行版）：**

```bash
sudo resolvectl flush-caches
```

**别忘了浏览器自己还有一层私有缓存！** 很多时候你清了 Windows 缓存，Chrome 照样打不开，因为 Chrome 自己维护了一套独立的 Host Cache 和连接池。直接做两步：
1. 地址栏输入 `chrome://net-internals/#dns`（Edge 把 `chrome` 换成 `edge`），点击 **Clear host cache**；
2. 地址栏输入 `chrome://net-internals/#sockets`，点击 **Close idle sockets** 和 **Flush socket pools**。
或者干脆彻底关闭浏览器进程再重新打开，一劳永逸。

## 七、如何检测自己是否存在 DNS 泄漏？

把配置理顺之后，顺手做个 10 秒的“体检”，确认你的海外查询没有偷偷从本地宽带漏出去：

1. 打开代理客户端（保持在日常的 Rule 模式），选好你平时常用的海外节点（例如日本或新加坡节点）。
2. 在浏览器打开主流的 DNS 泄漏检测页（例如 `browserleaks.com/dns` 或 `ipleak.net`）。
3. 盯着页面上列出的 **DNS Servers** 列表：
   - **健康状态**：列表里显示的 DNS 出口归属地与你当前选中的代理节点地区一致（例如节点在日本，显示的 DNS 解析商也在日本，或者是 Cloudflare / Google 位于亚太的 Anycast 节点），且**没有任何中国大陆电信/联通/移动/阿里云/腾讯云的解析记录混在里面**。
   - **发生泄漏**：哪怕你挂着日本节点，页面里却赫然列着你本地宽带运营商（China Telecom / China Unicom / China Mobile）的 DNS IP。这时候立刻回头检查第四节：**浏览器是不是没关自带 DoH？是不是只开了系统代理但某些请求绕过去了？或者客户端配置里是不是没开 Fake-IP 导致海外域名走了本地解析？**

顺便提醒一个在 `ipleak.net` 上经常把新手看懵的误区：**别把 WebRTC 泄漏当成 DNS 泄漏**。页面上通常会有「IP Address」「WebRTC detection」和「DNS Address」三个独立模块。如果「DNS Address」清一色显示在海外节点所在国家，只有「WebRTC detection」里露出了你的局域网 IP（如 `192.168.x.x`）或者本地宽带公网 IP，那说明你的 DNS 已经完全没有泄漏，暴露地址的是浏览器底层的 WebRTC STUN 探测（跑 UDP 协议，在仅开系统代理的模式下经常绕开 HTTP 代理直出）。要堵住 WebRTC，要么改用 TUN 模式全流量接管，要么在浏览器里安装 WebRTC 屏蔽控制扩展即可，不用再去反复折腾 DNS 配置。

## 八、本地 DNS 全对了，为什么流媒体和 AI 还是报“地区不支持”？

聊完本地排错，还有一个现实情况必须说透。

有时候你已经把浏览器 DoH 关干净了，Fake-IP 跑得飞起，DNS 泄漏测试也干干净净全显示在海外，可打开 Netflix 依然只给你看自制剧，打开 ChatGPT / Claude / Gemini 依然频繁弹风控或提示地区受限。

这说明**你的本地 DNS 已经没有问题了，瓶颈在“远端落地节点的出口质量与服务端 DNS 解锁策略”**。

代理模式下，真正向海外目标站发起 DNS 查询和 HTTP 请求的，是机场的**远端落地服务器**。如果落地机使用的是被各大平台标记滥用的廉价机房广播 IP，或者服务商没有做好干净的落地 DNS 分流解锁，你在本地把 `dns:` 配置调出花来，远端吐出去的依然是脏出口。

当确认本地排查已经做到位、问题落在上游落地与 DNS 解锁质量上时，可以直接到 [梯子星球机场品牌库](/brands/) 横向对比不同服务商的节点地区结构、落地属性和套餐定位。按梯子星球当前的收录顺序，不同诉求可以参考这些方向：

- 如果你对 **AI 工具稳定访问、多地区流媒体解锁与日常低维护成本** 要求较高，可以优先了解排在前面的 [光年梯](/brands/guangnianti/)（站内参考优惠码 `GNT80`）和 [极连云](/brands/jilianyun/)（优惠码 `JLY888`），它们在常见解锁地区（港/台/日/新/美等）的节点覆盖相对完整。
- 如果你想兼顾**日常开发查阅、海外网站访问与灵活的套餐选择**，可以对比看看 [快狸](/brands/kuaili/)（优惠码 `kl888`）和 [速界](/brands/sujie/)（优惠码 `sujie888`）的节点配置与分流体验。
- 如果你本身主力订阅已经够用，只是想多备一条**轻量低门槛的备用线路**用来做交叉验证（比如遇到某个网站打不开，两秒切过去对比一下是不是原节点 DNS 抽风），[边缘节点](/brands/bianyuanjiedian/)（优惠码 `xk808`）和 [可信云](/brands/kexinyun/)（优惠码 `kxy80`）的入门档位都很适合拿来做第二路备份。

## 九、把代理 DNS 调稳的四个黄金习惯

最后给你留四条能直接省掉 90% 麻烦的实操原则：

1. **坚持单一控制面**：只要用了 Mihomo、sing-box、Surge、Stash 这类自带完整 DNS 引擎的现代客户端，就**关掉浏览器内置 DoH、安卓私人 DNS 和 iCloud 专用代理**，别让三套系统抢着管同一件事。
2. **默认拥抱 Fake-IP + 精简白名单**：除非你明确遇到某个特殊内网软件跟 `198.18.x.x` 犯冲且加 `fake-ip-filter` 无效，否则别轻易切回 Redir-Host。
3. **国内归国内，海外归远端**：`default-nameserver` 永远写纯 IP 国内 DNS（`223.5.5.5` / `119.29.29.29`），国内直连域名走国内加密 DNS 保 CDN 速度，海外代理域名交给远端落地解析防污染防泄漏。
4. **排错先看 `nslookup` 和 `curl`**：遇到打不开先别急着重装软件，一条命令看清是 `198.18.x.x` 残留、本地污染还是压根没连上节点。如果确认 DNS 返回完全正常，但节点依然连不上，请直接转到 [节点连接失败的常见原因与排查流程](/guides/node-connection-failed/) 继续顺藤摸瓜。
