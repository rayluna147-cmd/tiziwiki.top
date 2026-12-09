---
permalink: "guides/airport-subscription-guide"
title: "机场订阅指南：格式标准、多端同步与链接安全"
seoTitle: "机场订阅指南｜订阅链接格式、通用转换与安全管理 - 梯子星球"
description: "全面解析机场订阅链接的工作原理、Base64/Clash YAML/sing-box JSON 格式标准、订阅转换风险控制、多设备同步策略与链接防泄露安全规范。"
category: "guides"
tags:
  - "机场订阅"
  - "订阅格式"
  - "多端同步"
  - "订阅安全"
  - "使用教程"
keywords:
  - "机场订阅指南"
  - "订阅链接格式"
  - "Clash订阅格式"
  - "Base64订阅"
  - "订阅转换安全"
  - "重置订阅链接"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "机场订阅（Subscription）本质上是一个受 Token 保护的 HTTPS 配置文件分发接口，客户端通过 User-Agent 或参数拉取最新的节点清单、端口参数与分流规则。正确管理订阅的核心是：按客户端选择匹配的原生订阅格式（如 Clash YAML、Base64 通用节点或 sing-box JSON），避免随意使用不可信的第三方在线订阅转换，并定期审查设备接入数量与链接安全。"
howToSteps:
  - name: "确认客户端支持的订阅格式"
    text: "先识别目标设备使用的代理客户端类型，区分 Clash/Mihomo 系（YAML 配置）、v2rayN/v2rayNG/Shadowrocket 系（Base64 节点列表）或 sing-box 系（JSON 配置）。"
  - name: "在服务商控制台复制对应订阅地址"
    text: "登录所使用服务的用户面板，优先复制与当前客户端原生匹配的专属订阅链接，减少不必要的中间转换。"
  - name: "在客户端中导入并命名订阅分组"
    text: "打开客户端的订阅或配置管理界面，粘贴链接、填写清晰的名称，并设置合理的自动更新周期（通常为 12 至 24 小时）。"
  - name: "配置客户端 User-Agent 与代理更新策略"
    text: "当直连拉取订阅超时时，在客户端设置中开启通过代理更新订阅，并确保未误改 User-Agent 导致服务端返回错误格式。"
  - name: "落实链接防泄露与异常重置机制"
    text: "将订阅链接视为账号密码妥善保管，不在公共论坛、截图或非信任转换网站暴露；若发现异常流量消耗，立即在面板重置订阅 Token。"
faqs:
  - question: "为什么同一个订阅链接导入 Clash 成功，导入 v2rayN 却解析失败？"
    answer: "不同客户端依赖的文本结构不同。Clash 需要包含 proxies、proxy-groups 和 rules 的完整 YAML 文件，而 v2rayN 默认解析 Base64 编码的单行 URI 节点列表。部分服务商支持通过 HTTP 请求头中的 User-Agent 自动识别客户端并返回对应格式，若识别失败，则需要在面板复制对应格式的专用链接。"
  - question: "订阅链接可以直接在浏览器里打开看吗？"
    answer: "部分链接在浏览器访问会直接下载或显示明文/Base64 文本，但也有不少服务端会校验 User-Agent，对普通浏览器返回空白页或 403/404 提示，这是正常的安全防护策略。判断是否可用应以客户端实际拉取结果为准。"
  - question: "使用在线订阅转换网站安全吗？"
    answer: "存在明显的凭据暴露风险。在线订阅转换服务在转换过程中必须读取你的原始订阅链接及全部节点账号信息。若必须转换格式，建议优先使用客户端内置解析能力、服务商自带转换接口，或在自有设备上自建开源转换后端。"
  - question: "订阅自动更新频率设成多少最合适？"
    answer: "日常使用建议设置为 12 小时或 24 小时更新一次。过于频繁（如每 10 分钟）容易触发服务端的速率限制导致 429 报错；长期不更新则可能错过节点 IP 变更、端口轮换或新协议升级。"
  - question: "订阅链接不小心泄露给别人了怎么办？"
    answer: "第一时间登录服务商后台找到「重置订阅信息」或「更换订阅 Token」功能。重置后，旧链接会立即失效，所有已导入旧链接的自有设备需要重新复制新链接并替换配置。"
references:
  - title: "Mihomo (Clash.Meta) 官方配置文档"
    url: "https://wiki.metacubex.one/config/"
    note: "Clash 系 YAML 订阅结构、proxy-providers 与覆写规范参考"
  - title: "sing-box 官方配置规范"
    url: "https://sing-box.sagernet.org/configuration/"
    note: "sing-box JSON 配置文件架构与路由规则说明"
  - title: "梯子星球客户端百科"
    url: "https://tiziwiki.top/clients/"
    note: "各平台主流代理客户端协议与订阅格式兼容性总览"
relatedPermalinks:
  - "guides/clash-subscription"
  - "guides/clash-verge-rev-setup"
  - "guides/shadowrocket-subscription"
  - "guides/v2rayn-subscription"
  - "guides/v2rayng-subscription"
  - "guides/stash-subscription"
---

早几年用代理工具，最折磨人的事莫过于手动填参数：服务器域名、端口、UUID、加密算法、传输路径，少敲一个字母就死活连不上，遇上机房换 IP 还得把十几条节点全部重改一遍。现在大家都习惯了「复制一条链接、粘贴导入、自动更新」，但真正用久了你会发现，**机场订阅（Subscription）**并不是一条傻瓜式网址——格式对不上导入报错、乱用在线转换把账号漏了、多台设备撞上并发上限、域名被本地 DNS 污染导致更新失败，这些坑几乎每个人都踩过一遍。

梯子星球（TIZI PLANET）把这些年在多端配置、规则排错与订阅维护里攒下来的实战经验整理成这篇指南。不讲虚头巴脑的概念，直接拆开订阅链接的底层逻辑、五种常见格式的写法差异、订阅转换的安全红线、多设备同步习惯，以及遇到报错时怎么用最直接的办法定位根因。

## 一、机场订阅到底是什么？一次「更新订阅」背后发生了什么

很多人把订阅链接当成「节点本身」，以为订阅打不开就等于节点全挂了，或者觉得把链接发给朋友「只看一眼」没关系。其实订阅链接本质上是一个**带身份凭据的 HTTPS 配置下发接口**。

当你在 Clash Verge Rev、v2rayN 或 Shadowrocket 里点击「更新订阅」时，客户端向服务端发出的就是一次标准的 `HTTPS GET` 请求。服务端收到请求后，会在几十毫秒内按顺序做四件事：

1. **校验 Token 身份**：订阅 URL 里通常带着 `token=xxxx` 或一段 32 位随机哈希路径。服务端拿它去查数据库，确认你的账号有没有过期、流量有没有用完、有没有被风控封禁。
2. **嗅探客户端类型**：服务端会看 HTTP 请求头里的 `User-Agent`（比如 `clash-verge/v2.2.3`、`Mihomo/1.19`、`Shadowrocket/2456`、`v2rayN/7.x`），或者看 URL 末尾有没有显式带上 `flag=clash`、`flag=v2ray`、`flag=sing-box` 这类参数，以此决定吐给你哪一种格式的文本。
3. **动态拼装配置文件**：把你当前套餐能用的节点 IP、端口、协议参数、密码/UUID，连同该服务商预设的策略组和分流规则，即时渲染成纯文本响应体（Response Body）。
4. **回传额度与更新元数据**：除了正文里的节点信息，服务端还会在 HTTP 响应头（Response Headers）里塞进几行非常关键的指令，客户端正是靠它们来显示剩余流量和自动更新时间的。

你可以看一个典型的订阅响应头长什么样：

```http
HTTP/2 200 OK
content-type: text/plain; charset=utf-8
content-disposition: attachment; filename*=UTF-8''TiziPlanet-Example.yaml
profile-update-interval: 24
subscription-userinfo: upload=12884901888; download=45097156608; total=128849018880; expire=1798761599
```

这几行头信息里藏着不少平时容易忽略的细节：

- **`subscription-userinfo`**：单位全部是字节（Byte）。上面例子里的 `upload` 是已用上行（约 12 GB），`download` 是已用下行（约 42 GB），`total` 是套餐总量（120 GB），`expire` 是到期时间的 Unix 时间戳。客户端界面上看到的进度条和到期日，就是直接算这四个数字出来的；如果某天不显示流量了，八成是响应头没传过来，或者被中间的订阅转换站给剥掉了。
- **`profile-update-interval`**：服务端建议的自动更新间隔（单位是小时）。部分客户端会直接采纳这个数值作为默认轮询周期。
- **`content-disposition`**：告诉客户端下载下来之后默认给这份配置起什么名字。很多中文名称经过 URL 编码放在 `filename*=UTF-8''...` 里，如果客户端解码有 Bug，就可能出现乱码文件名，手动改名即可，不影响使用。

> **最核心的一条认知**：订阅链接相当于「拿着你的账号密码去拉取全部节点钥匙的接口」。只要 Token 没重置，拿到这条链接的人不需要登录你的网页后台，就能直接导入全部节点、刷光你的流量，甚至因为异地多 IP 并发触发风控把你主号连带锁掉。

## 二、五大主流订阅格式深度拆解

新手最常问的问题之一是：「我花钱买的订阅，为什么在手机小火箭里好好的，复制到电脑 Clash 里就报 `YAML Parse Error`？」原因很简单——不同客户端内核读的「语言」完全不一样。哪怕底层的服务器 IP 和协议一模一样，封装出来的订阅文本也天差地别。

下面把目前还在广泛使用的五种订阅格式摊开对比一下：

| 格式标准 | 文本形态与编码 | 包含哪些信息 | 主力适配客户端 | 优势与短板 |
| :--- | :--- | :--- | :--- | :--- |
| **Base64 通用订阅** | 多行节点 URI 拼接后再做 Base64 编码 | 仅包含 `ss://`、`vmess://`、`vless://`、`trojan://`、`hysteria2://` 等节点连接串 | v2rayN、v2rayNG、Shadowrocket、Nekoray | 几乎所有代理软件都认，体积极小；缺点是**不含分流规则**，国内外分流完全靠客户端本地规则库 |
| **Clash / Mihomo YAML** | 明文 `.yaml` / `.yml` 结构化文本 | `proxies`（节点）、`proxy-groups`（策略组）、`rules`（分流）、`dns`（解析设置） | Clash Verge Rev、Mihomo Party、Stash、Clash Meta for Android | 开箱即用，自动测速、故障转移、细粒度分流一次到位；缺点是老旧内核不认新协议字段，写错一个缩进整份文件都报错 |
| **sing-box JSON** | 严格符合 JSON Schema 的明文配置 | `log`、`dns`、`inbounds`、`outbounds`、`route`、`experimental` | sing-box 官方客户端、Hiddify、GUI.for.SingBox、SFA/SFI | 性能极高、内存占用克制、对新协议与路由规则集（`.srs`）支持最激进；缺点是 JSON 语法严苛，手改排查门槛高 |
| **Quantumult X 配置/节点** | `.conf` 风格分节文本或纯节点行 | 把 `server_remote`（节点）与 `filter_remote`（分流）、`rewrite_remote`（重写）彻底拆开 | Quantumult X（iOS / macOS） | 节点和规则互不干扰，折腾空间大；缺点是很多机场不直接维护 QX 专属订阅，常要靠内置资源解析器转译 |
| **SIP008 JSON** | Shadowsocks 官方定义的 JSON 数组 | 仅限 Shadowsocks 节点服务器、端口、密码、加密方式及插件参数 | 部分纯 Shadowsocks 客户端 | 格式最标准、无歧义；缺点是只服务 SS 协议，无法承载 Trojan、V2Ray 或 Hysteria2 混合节点 |

### 1. Base64 通用订阅：最朴素，但也最容易踩编码坑

如果你用命令行拉取一条通用订阅，看到的往往是一大坨看不懂的字母数字（比如 `dm1lc3M6Ly9leUoySWpvaU1pSX...`）。把它做一次 Base64 解码，里面其实就是一行一个节点链接：

```text
ss://YWVzLTI1Ni1nY206cGFzc3dvcmQ@hk01.example.net:443#%E9%A6%99%E6%B8%AF-01
trojan://your-uuid-here@jp02.example.net:443?sni=jp02.example.net&alpn=h2#%E6%97%A5%E6%9C%AC-02
vless://your-uuid-here@sg03.example.net:443?encryption=none&security=reality&sni=www.example.com&fp=chrome&pbk=xxxx&sid=1234&type=tcp#%E6%96%B0%E5%8A%A0%E5%9D%A1-03
```

有三个实战细节要留心：

- **节点名里的 URL 编码**：`#` 后面的文字就是客户端里显示的节点名，中文和国旗 Emoji 会被编码成 `%E9%A6%99...`。少数老版本客户端对特殊符号解码异常，会导致节点名乱码，但不影响连通性。
- **不带分流规则**：导入 v2rayN 或 Shadowrocket 后，如果你发现上国内网站变慢了或者刷剧在疯狂跑代理流量，不是订阅有问题，而是客户端本地的「路由规则（Routing）」没选成绕过大陆（Bypass China / 绕过局域网及大陆地址）。
- **URL-safe Base64 与换行符**：有些小面板后端生成的 Base64 漏了末尾的 `=` 补齐符，或者用了 `-` 和 `_` 替代 `+` 和 `/`，严苛的解析器会直接报错。主流客户端如今基本都做了容错，遇到解析失败时优先升级客户端版本。

### 2. Clash / Mihomo YAML：桌面与移动端最省心的完整方案

Clash 系订阅直接给你一份完整的运行蓝图，客户端拉下来就能跑。一份精简后的 Mihomo YAML 骨架大致长这样：

```yaml
mixed-port: 7897
allow-lan: false
mode: rule
log-level: info

dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - https://223.5.5.5/dns-query
    - https://doh.pub/dns-query

proxies:
  - name: "香港 BGP-01"
    type: trojan
    server: hk01.example.net
    port: 443
    password: "your-password"
    sni: hk01.example.net
    udp: true

proxy-groups:
  - name: "节点选择"
    type: select
    proxies:
      - "自动选择"
      - "香港 BGP-01"
      - DIRECT
  - name: "自动选择"
    type: url-test
    proxies:
      - "香港 BGP-01"
    url: "https://www.gstatic.com/generate_204"
    interval: 300

rules:
  - GEOIP,LAN,DIRECT
  - GEOIP,CN,DIRECT
  - MATCH,节点选择
```

这里最容易踩的坑是**内核代差**。原版 Clash 内核早在 2023 年底就停止维护了，现在各家机场普遍升级到了 **Mihomo（Clash.Meta）** 兼容语法，订阅里经常出现 `vless`、`reality-opts`、`hysteria2`、`tuic`、`client-fingerprint` 或者 `rule-providers` 的 `mrs` 二进制规则集。如果你电脑上还留着古早版本的 Clash for Windows，一导入就会直接红字报错或者把一半节点吞掉。

### 3. sing-box JSON：未来的主力内核，但对格式校验零容忍

sing-box 在最近两年成了很多极客和跨平台客户端（比如 iOS/Android 官方端、Hiddify、GUI.for.SingBox）的新宠。它的配置是纯 JSON，结构非常模块化，比如用 `rule_set` 替代了庞大的内置 GeoSite 文件，在内存吃紧的路由器或低配手机上优势很明显。

但 sing-box 的版本迭代非常快，**破坏性变更（Breaking Changes）**并不少见。比如旧版里写在 `outbound` 里的部分字段在 1.11/1.12 之后被废弃或迁移了。如果你发现某条 sing-box 订阅昨天还能用、升级客户端后突然报错，多半是服务端下发的 JSON 模板还没跟上客户端新内核的 Schema 变更，临时切回 Mihomo 系客户端或联系面板更新模板最快。

想进一步核对各协议在不同格式里的字段对应关系，可以顺手翻翻梯子星球的 [代理协议知识库](/protocols/) 和 [客户端百科](/clients/)。

## 三、各平台客户端匹配清单与服务商面板适配思路

挑订阅链接时，记住一条能省掉 80% 麻烦的铁律：**「客户端原生吃什么格式，就在面板复制什么链接，能不转换就不转换。」**

按设备平台来对照，实际落地的匹配关系非常清晰：

- **Windows 电脑**：
  - 想要图形化策略组、开机静默和 TUN 接管，装 Clash Verge Rev 或 Mihomo Party，在面板复制 **Clash / Mihomo 订阅**，具体步骤看 [Clash Verge Rev 配置教程](/guides/clash-verge-rev-setup/)。
  - 习惯轻量、自己折腾 Xray/sing-box 多内核切换的，装 v2rayN，在面板复制 **通用 Base64 订阅**，操作流程见 [v2rayN 订阅教程](/guides/v2rayn-subscription/)。
- **macOS 电脑**：
  - Apple Silicon（M1–M4）和 Intel Mac 都推荐 Clash Verge Rev 或 Mihomo Party，同样直接喂 Clash YAML；如果已经买了 Surge 或 Stash for Mac，也有对应的原生订阅入口。详细对比可以看 [Mac 机场客户端配置教程](/guides/macos-airport-client/)。
- **iPhone / iPad（iOS）**：
  - 用 **Shadowrocket（小火箭）** 的用户最多，直接复制通用 Base64 订阅就行（它也能从 Clash YAML 里自动提取节点），教程见 [Shadowrocket 小火箭订阅教程](/guides/shadowrocket-subscription/)。
  - 用 **Stash** 的话直接喂 Clash YAML，几乎和桌面端体验一致，见 [Stash 订阅教程](/guides/stash-subscription/)。
  - 用 **Quantumult X** 的，优先找面板有没有提供 QX 专用链接，没有的话再借助圈 X 内置的资源解析器，详见 [Quantumult X 订阅教程](/guides/quantumult-x-subscription/)。
- **Android 手机**：
  - 轻量稳妥选 **v2rayNG**，喂通用 Base64 订阅，详见 [v2rayNG 订阅教程](/guides/v2rayng-subscription/)。
  - 喜欢和电脑端保持同一套规则体验的，装 Clash Meta for Android（CMFA）或 FlClash，喂 Clash YAML。

很多用户手头同时有两三台不同系统的设备，挑服务商时自然会关心「是不是全平台客户端都原生兼容，不用我到处找转换站」。从梯子星球 [机场品牌档案](/brands/) 收录的六家主流服务来看，它们目前都以中转线路和 BGP 多线为主，协议覆盖 Shadowsocks、Trojan 与 V2Ray，并且对主流客户端的原生订阅做了覆盖：

- 如果你想找一家桌面端、移动端乃至 sing-box 都兼容得比较齐、适合当长期主力的订阅，可以先看排名第一的 [光年梯](/brands/guangnianti/)（月付 18 元 120G 起步，也有 89 元一年的限时年付小包、每月 50G，下单可用优惠码 `GNT80`），面板同时覆盖 Clash Verge Rev、Clash Meta、Shadowrocket、v2rayN、v2rayNG、Stash 和 sing-box。
- 如果你同时用着 Quantumult X 和 sing-box，又希望计费形态更全，排名第二的 [极连云](/brands/jilianyun/)（月付 18 元 100G 到 1T，限时年付 96 元/年每月 60G，还有 399 元 600G 不限时流量包，优惠码 `JLY888`）对这几类客户端的适配都很完整。
- 预算偏向按月灵活试水、主要用 Clash 系或小火箭/v2ray 系的用户，也可以按自己的月度用量去对比排名第三的 [快狸](/brands/kuaili/)（15 元 50G 起步，35 元 250G 灵狸档很实用，优惠码 `kl888`）和排名第四的 [速界](/brands/sujie/)（15 元 50G 到 200 元 1T 五档梯度工整，优惠码 `sujie888`）。
- 要是打算给手头现有的主力线路配一条不同上游的独立订阅做交叉备份，排名第五的 [边缘节点](/brands/bianyuanjiedian/)（25 元 100G 起步，支持包含 sing-box 在内的主流客户端，优惠码 `xk808`）以及排名第六的 [可信云](/brands/kexinyun/)（15 元 60G 起步一直到 200 元 1.2T，每档流量余量给得比较宽，优惠码 `kxy80`）都可以直接导入同一套 Clash/v2ray 客户端里做多配置切换。

不管用哪家服务，刚拿到订阅时都建议**先核对面板上有没有「通用订阅」与「Clash 订阅」的分开按钮**。现在很多面板（尤其是 V2Board / Xboard / SSPanel 新版）已经实现了「单链接自适应」：面板只给你一条地址，但会根据客户端发过去的 `User-Agent` 自动判断吐 YAML 还是 Base64。这确实方便，但也带来一个小坑——如果你在浏览器里直接点开这条自适应链接，它可能会默认吐给你一串 Base64，让你误以为它不支持 Clash；其实直接把同一条链接贴进 Clash Verge Rev，服务端看到 `clash-verge` 的 UA 就会乖乖返回完整 YAML。

## 四、订阅转换（Subconverter）的真实隐患与稳妥替代方案

「订阅转换」在几年前几乎是刚需：那时候很多机场只给 SS/VMess 通用节点，想在 Clash 里用上漂亮的分流规则，就得把链接塞进各种第三方在线转换网站，选一个 `ACL4SSR` 远程规则模板，再生成一条新的 Clash 链接。

但到了今天，**把自己的付费订阅丢进陌生人搭的公共在线转换网站，是一笔极不划算的风险买卖**。原因很现实，主要有三点：

### 1. 你的原始凭据在转换服务器眼里是完全裸奔的

订阅转换的工作原理，决定了转换服务器**必须**先拿到你的原始订阅链接，替你向机场发起请求，把明文节点信息拉到它的内存里，重新拼装成 YAML 后再吐给你。换句话说：

- 你的完整订阅 URL（含 Token）会明文出现在转换站的 Nginx/Caddy 访问日志里；
- 你的全部节点服务器地址、端口、UUID、密码都会经过第三方服务器；
- 更隐蔽的风险是**规则投毒**：如果某个不良公共转换站悄悄在生成的 YAML 顶部塞进一条规则，把某些金融、加密钱包或登录域名劫持到恶意节点，普通用户日常几乎察觉不到。

### 2. 老旧转换后端经常「静默吞节点」

开源项目 `subconverter` 官方主分支长期更新缓慢，网上大量免费公共转换站跑的还是两三年前编译的老版本二进制。它们压根不认识 `VLESS + Reality`、`Hysteria2`、`TUIC v5`、`AnyTLS` 等较新的协议参数。你把一条带 30 个节点的订阅塞进去转换，出来可能只剩 12 个老协议节点，而且页面还不报错，让你白白以为机场节点缩水了。

### 3. 三种更安全的替代路径

如果你真的不满意机场自带的分流规则，或者手头有多个机场想合并，完全没必要碰公共在线转换站，按优先级用下面三种办法：

1. **优先用服务商原生格式 + 客户端本地覆写（最推荐）**：
   直接把原生 Clash YAML 导入 Clash Verge Rev 或 Mihomo Party，然后用客户端自带的「全局扩展覆写（Merge）」或「JavaScript 扩展脚本」在本地追加你自己的直连规则、AI 分流规则或 DNS 设置。数据全程不离开你的电脑，机场更新节点时你的自定义规则也不会丢。具体写法可以参考 [Clash Verge Rev 配置教程](/guides/clash-verge-rev-setup/)。
2. **用 `proxy-providers` 在本地聚合多订阅**：
   Mihomo 内核原生支持 `proxy-providers`（代理集合），你可以自己写一份极简的本地 YAML 骨架，把两家不同机场的原生订阅链接分别填进 `proxy-providers` 里，由本机客户端直接向各自的服务商拉取并合并进同一个策略组，完全绕开任何中间人。
3. **确有跨格式刚需时，在自己机器上自建转换服务**：
   如果非要把一堆零散节点转成特定客户端格式，可以在自己的电脑或受控 VPS 上用 Docker 跑一套支持新协议的开源分支（例如 `metacubex/subconverter` 或 `sub-store`），并且**只监听 `127.0.0.1` 回环地址**，用完就关，绝不把接口暴露在公网上给别人扫。

```bash
# 示例：仅在本机回环地址启动本地转换容器，不对外网暴露端口
docker run -d --name local-subconverter -p 127.0.0.1:25500:25500 metacubex/subconverter:latest
```

如果你手头有两家不同服务商的原生 Clash 订阅，不想经过任何转换站，又想在同一个客户端里无缝切换节点，可以直接在本地建一份极简的 Mihomo 聚合配置，利用 `proxy-providers` 把两份远端订阅拉下来、顺手用正则把「剩余流量」「到期时间」「官网地址」这类提示性假节点过滤掉：

```yaml
mixed-port: 7897
mode: rule
allow-lan: false

proxy-providers:
  primary-airport:
    type: http
    url: "https://sub1.example.com/api/v1/client/subscribe?token=主订阅Token"
    path: ./providers/primary.yaml
    interval: 43200
    exclude-filter: "剩余|到期|官网|重置|流量|套餐"
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 600

  backup-airport:
    type: http
    url: "https://sub2.example.com/api/v1/client/subscribe?token=备用订阅Token"
    path: ./providers/backup.yaml
    interval: 86400
    exclude-filter: "剩余|到期|官网|重置|流量|套餐"
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 900

proxy-groups:
  - name: "主力手选"
    type: select
    use:
      - primary-airport
  - name: "备用兜底"
    type: select
    use:
      - backup-airport
  - name: "自动故障转移"
    type: fallback
    proxies:
      - "主力手选"
      - "备用兜底"
    url: https://www.gstatic.com/generate_204
    interval: 300
```

这种写法的妙处在于：整份配置完全跑在你自己的设备里，两条订阅链接各自直连对应的服务商拉取，没有任何第三方服务器能看到你的 Token。`interval: 43200` 代表每 12 小时同步一次节点，`exclude-filter` 则把那些只是用来展示套餐信息、根本不能连的提示节点挡在策略组门外，测速列表瞬间清爽一半。

## 五、多端同步与「主备双订阅」的实用架构

现在很少有人只在一台设备上用代理了：公司一台 Windows 台式机，家里一台 MacBook，兜里揣着 iPhone，包里可能还躺着一台 iPad 或安卓备用机。设备一多，如果不做一点规划，很快就会变成「电脑改了直连规则手机忘了改」「旧手机在抽屉里偷偷后台更新把并发名额占了」。

下面这套多端管理习惯，是实操下来最省心的：

### 1. 统一把自动更新间隔定在 12–24 小时

别图「最新」把更新间隔调成 10 分钟或 30 分钟。首先，机场节点 IP 又不是每十分钟换一次；其次，四五台设备同时高频轮询，极易触发服务商 CDN（如 Cloudflare）或面板的速率限制，直接甩给你一个 `429 Too Many Requests` 把订阅锁半小时。

另外，建议**关闭「每次启动软件时强制拉取更新」**。很多笔记本从休眠唤醒或者刚连上 Wi-Fi 的前两秒网络还没就绪，客户端一启动就强行拉订阅，遇到超时或路由跳转页，偶尔会把原本好好的本地缓存搞坏。设为 12 或 24 小时后台静默更新，外加需要时手动点一次刷新，稳得多。

### 2. 把「节点」和「个人规则」彻底解耦

多端维护最累人的事，就是每次机场更新订阅，你自己辛苦加的公司内网域名、家里 NAS 地址、某几个需要固定走日本节点的工具域名全被覆盖清空。

解决办法是让订阅只负责「喂节点」，个人习惯单独存一份：

- **Clash / Mihomo 桌面端**：全部写进「全局扩展覆写配置」或「全局扩展脚本」，再用客户端自带的 WebDAV 备份同步到另一台电脑。
- **iOS 端（Shadowrocket / Quantumult X）**：Shadowrocket 可以把自定义规则写进独立的 `.conf` 配置文件并开启 iCloud 同步，订阅只更新节点列表；Quantumult X 天生就是 `server_remote` 与 `filter_remote` 分离的，照着官方结构维护即可。

### 3. 盯紧「同时在线设备数」与「IP 并发限制」

很多套餐写着「不限设备数」，但底层其实有「同时在线 IP 数限制」（比如允许同一时间最多 3 个不同公网 IP 发起连接），或者有「在线客户端并发数」风控。

容易中招的三个场景：

- **家里宽带 + 手机 4G/5G + 公司宽带同时挂着**：这已经是 3 个不同的出口公网 IP 了，如果这时再把订阅分享给室友，很容易触发异常并发告警。
- **退役旧手机或重装前的系统没删订阅**：旧设备只要连着 Wi-Fi、后台还挂着定时更新或常驻代理，就会悄悄占掉一个在线名额。换设备前，养成习惯先把旧设备里的配置卡片删干净。
- **软路由 + 终端双开代理**：如果家里主路由/旁路由已经跑了 OpenClash 或 ShellCrash，手机连上家里 Wi-Fi 后就**关掉手机本地的代理客户端**，否则会产生「套娃代理（二次封装）」，不仅速度掉一半、延迟翻倍，还会让同一个连接在服务端看来行为异常。

### 4. 用「主力月付 + 轻量年付/不限时包」搭主备容灾

哪怕再稳的线路，也难免遇上海底光缆故障、上游机房割接或者突发波动。如果手里只有一条订阅，碰上赶工交稿、开跨国会议或者查关键文档时突然断流，那种抓狂感谁经历过谁知道。

最省钱也最稳的架构是**「一主一备」**：

- **主力订阅**：按自己每月的真实消耗选月付套餐，比如每月用 100G–250G 的人，可以在 [光年梯](/brands/guangnianti/)（18 元 120G / 34 元 220G，优惠码 `GNT80`）、[快狸](/brands/kuaili/)（35 元 250G 灵狸档，优惠码 `kl888`）或 [速界](/brands/sujie/)（25 元 130G 极速版 / 50 元 260G 超速版，优惠码 `sujie888`）里挑一家当日常主力。
- **备用订阅**：平时几乎不怎么耗流量，核心诉求是「一年到头都在那儿随时能切、别每月白交月费」。这种定位特别适合配一个轻量年付小包或不限时一次性包——比如 [光年梯](/brands/guangnianti/) 89 元一年的限时年付小包（每月 50G），或者 [极连云](/brands/jilianyun/) 96 元一年的限时年付（每月 60G）乃至 399 元 600G 用完为止的不限时套餐（优惠码 `JLY888`）。如果你主力已经在前两家里选了，也可以拿不同上游的 [边缘节点](/brands/bianyuanjiedian/)（优惠码 `xk808`）或 [可信云](/brands/kexinyun/)（优惠码 `kxy80`）交叉搭配，避免两家同时受同一上游波动影响。

在客户端里同时导入这两条订阅卡片，平时只激活主力卡片；万一主力抽风，鼠标点一下切换到备用卡片，三秒钟恢复工作，连重启软件都不用。

### 5. 更换服务商时的无痛迁移清单

如果旧套餐快到期，打算换一家新的服务商，别急着一上来就把旧订阅全删光。稳妥的交接顺序是先做「并行过渡」：新订阅导入所有常用设备后，先别删旧卡片，用新订阅正常跑两三天，重点核对三件事——常用海外站点有没有被分流规则误判成直连、平时依赖的流媒体或 AI 服务地区 IP 对不对、公司内网和家里 NAS 的自定义覆写规则还能不能正常触发（尤其注意新旧订阅的策略组名称可能不同，比如老订阅叫 `Proxy`，新订阅叫 `节点选择`，覆写规则里引用的组名要同步改掉）。确认全部跑顺之后，再逐台把旧订阅卡片删掉，顺便去旧面板取消自动续费或清理绑定的通知邮箱，避免以后平白多出一条后台报错的僵尸订阅。

## 六、订阅链接安全管理：把它当成高权限 API Key 来护

代理圈子里最憋屈的事，不是线路慢，而是明明自己一个月只用 30G，月底一看后台 200G 流量全被刷光了，还收到工单警告「疑似多人共享订阅」。90% 的这类事故，根源都是订阅链接无意间泄露出去了。

把下面五条安全卫生习惯落实到位，基本可以杜绝非本人消耗：

### 1. 截图与求助贴的「打码盲区」

去社区、Telegram 群组或工单里问排错问题时，很多人会随手截一张客户端界面图，或者把整份 YAML 复制出来贴到 Pastebin。千万记住：

- 订阅 URL 里哪怕只露出后半段 `token=` 参数，别人照样能拼出完整地址；
- Clash YAML 文件里的 `proxies:` 段落里明文写着你的 `password` 或 `uuid`，贴配置排错时**只贴 `dns:`、`rules:` 和 `proxy-groups:`，把 `proxies:` 整段删掉或替换成占位符**；
- 录屏演示教程时，先把客户端设置里的订阅地址栏折叠起来。

### 2. 清理剪贴板，防后台应用顺手读取

在 Windows 和部分安卓系统上，前台或后台应用读取系统剪贴板几乎没有门槛。你从浏览器复制完订阅链接、粘贴进客户端后，那条链接可能还在剪贴板历史里躺一整天。养成一个顺手动作：**粘贴完成并确认导入成功后，随便复制几个无关字符（或者清空系统剪贴板历史）把链接顶掉**。

### 3. 跨设备传链接别走明文公共通道

电脑上买完套餐，怎么把链接安全发到 iPhone 或安卓手机上？

- **推荐方式**：用端到端加密的密码管理器（如 Bitwarden、1Password、KeePass）同步；苹果全家桶直接用局域网 AirDrop；或者在手机浏览器里直接登录面板扫码/点击导入。
- **不推荐方式**：直接丢进未开启端到端加密的普通云笔记、网页版临时剪贴板网站、或者各种第三方「文本中转站」。这些站点很多都有公开索引或短链遍历风险。

### 4. 警惕公司内网审计与公共 Wi-Fi

部分企业办公网会强制在员工电脑上安装公司根证书来做 HTTPS 流量解密审计（MITM）。在这种受控网络环境下更新订阅或浏览机场面板，不仅域名会被记录，明文 URL 参数也可能被网关审计系统抓包留档。在公司电脑上尽量避免登录个人敏感后台，或者改用手机热点完成订阅拉取与管理。

### 5. 发现异常流量后的 3 分钟应急重置流程

如果你在客户端里发现明明一晚上没开电脑，已用流量却涨了十几 GB，或者面板的「在线设备/连接日志」里出现了陌生归属地，别犹豫，立刻按下面四步止损：

1. **登录用户面板，点击「重置订阅信息 / 更换订阅地址」**（通常在首页订阅卡片或个人安全设置里）。点击后，服务端会立即销毁旧 Token 并生成新 Token，泄露出去的旧链接瞬间变成 `403 Forbidden`。
2. **顺手修改面板登录密码**：如果对方不是只拿到订阅链接，而是撞库进了你的网页后台，光重置订阅没用，必须把登录密码改掉并开启二步验证（如有）。
3. **检查面板里的「重置 UUID / 节点密码」选项**：有些面板把订阅 Token 和节点连接 UUID 分开管理。如果你怀疑整份 YAML 已经泄露（而不仅是链接），务必确认节点密码/UUID 也一起刷新了，否则对方靠旧的本地缓存文件依然能直连你的节点。
4. **把自有设备全部替换为新链接**：在电脑和手机的客户端里删除旧订阅卡片，重新导入新链接并测速验证。

## 七、常见订阅异常速查与命令行诊断

遇到「更新订阅失败」时，客户端界面上的提示往往只有短短一句 `Network Error` 或 `Invalid YAML`，根本看不出到底是本地网断了、域名被墙了，还是账号过期了。

其实你只要在 Windows PowerShell 或 macOS/Linux 终端里敲一行 `curl` 命令（把下面的示例地址换成你的真实订阅链接，注意加上 `-A` 模拟客户端的 User-Agent），十秒钟就能把锅甩给真正的责任方：

```bash
# 模拟 Clash Verge 客户端仅查看 HTTP 响应头（不把节点明文刷满屏幕）
curl -I -A "clash-verge/v2.2.3" "https://sub.example.com/api/v1/client/subscribe?token=你的Token"
```

对照返回的 HTTP 状态码或报错信息，直接按下面这张表对症下药：

| 报错现象 / 返回状态 | 真实原因 | 怎么解决最快 |
| :--- | :--- | :--- |
| **`HTTP 403 Forbidden` 或 `401 Unauthorized`** | Token 已被重置、套餐已过期、流量耗尽，或服务端拦截了当前 `User-Agent` | 先登录网页后台确认套餐状态与剩余流量；若正常，重新复制最新订阅链接，并核对客户端没有自定义奇怪的 UA |
| **`HTTP 429 Too Many Requests`** | 触发了面板或 Cloudflare 的频率限制（多半是更新间隔设得太短，或多台设备同时拉取） | 等 15–30 分钟再重试，同时把所有设备的自动更新间隔统一改大到 12–24 小时 |
| **`HTTP 502 / 503 / 522`** | 机场面板后端临时维护、数据库过载或源站宕机 | 不是你本地的问题。先继续用客户端里已缓存的旧配置上网，过半小时再刷新，或去服务商公告频道看维护通知 |
| **返回 `HTTP 200` 但客户端报 `YAML Parse Error`** | 服务端实际上返回了一段 HTML（例如 Cloudflare 五秒盾人机验证页、运营商劫持提示页或登录跳转页），而非合法 YAML | 用 `curl -s -A "clash-verge/v2.2.3" "订阅URL" \| head -n 20` 看前 20 行是不是 `<html` 开头。如果是被墙或 CF 拦截，开启「通过代理更新」或换备用订阅域名 |
| **`Connection Reset` / `TLS Handshake Timeout`** | 当前本地宽带 DNS 污染或阻断了订阅域名 | 手机开 4G/5G 热点试一次；如果原本还有能连上的旧节点，先在客户端订阅属性里勾选「通过代理更新」再拉取；长期办法是去面板换官方提供的防屏蔽备用订阅域名 |
| **导入成功，但节点列表是空的** | ① 格式选错（把 YAML 塞进了只认 Base64 的旧工具）；② 节点协议太新，客户端内核太老直接全部过滤掉了 | 核对客户端与订阅格式是否匹配；把客户端升级到最新稳定版（Clash 系确认内核是 Mihomo，v2ray 系确认内核是 Xray/sing-box 最新版） |
| **节点都在，但测速全部 `Timeout`（超时）** | ① 本地系统时间误差超过 30–60 秒（VMess/TLS/Reality 会直接拒绝握手）；② 电脑同时开着别的 VPN 或代理插件产生回环；③ 本地防火墙拦了内核进程 | 第一时间打开系统设置开启「自动同步网络时间」；关闭其他代理工具和浏览器代理插件；Windows 上检查 Defender 或杀毒软件有没有把 `mihomo.exe` / `xray.exe` 拦截了 |
| **订阅能用，但界面不显示剩余流量和到期日** | ① 服务端本身没下发 `Subscription-Userinfo` 响应头；② 经过了剥离响应头的第三方转换站；③ 客户端开关没打开 | 用上面的 `curl -I` 确认响应头里有没有 `subscription-userinfo`。如果有，就在客户端设置里打开流量显示；如果没有，改用原生订阅链接 |

### 移动端与软路由更新订阅的四个特有坑

除了上面通用的 HTTP 报错，在手机和路由器上维护订阅，还会撞上几类桌面端少见的怪毛病：

1. **iOS 后台挂起导致「看似开了自动更新，其实几周没动过」**：iOS 对后台常驻进程的电量管控极严，哪怕你在 Shadowrocket 或 Stash 里设了 24 小时自动更新，只要你平时只是从控制中心开合 VPN 而不点进 App 主界面，系统很可能根本不给后台拉取订阅的机会。建议养成习惯：每隔一两周主动打开一次客户端手动下拉刷新，尤其在感觉节点突然变慢或部分地区失联的时候。
2. **Android 省电策略误杀内核或拦截后台定时任务**：小米、华为、OPPO、vivo 等国产定制 ROM 对后台进程清理非常激进。给 v2rayNG 或 CMFA 设了定时更新却总失败，多半是没在电池设置里把客户端改成「无限制」，同时还要在最近任务界面把软件加锁，防止锁屏五分钟后连代理带定时任务一起被系统干掉。
3. **软路由（OpenWrt / OpenClash）闪存爆满与内存 OOM**：很多家用硬路由或低配软路由的可用闪存只有几十 MB、内存只有 256MB–512MB。如果你导入了一份包含十几万条明文规则的巨型 YAML 订阅，再叠加多份远程 `rule-providers`，更新订阅的瞬间就可能把 `/tmp` 或 Overlay 空间撑爆，导致路由器重启甚至失联。软路由场景尽量优先选择支持 Mihomo 二进制 `.mrs` 规则集的精简配置，或者把冗余的广告拦截大列表移到独立的 AdGuard Home 里处理。
4. **国内宽带 IPv6 优先解析导致的订阅拉取卡死**：近两年三大运营商光猫默认普遍开启了 IPv6。部分机场的订阅域名同时解析出了 IPv4（A 记录）和 IPv6（AAAA 记录），但源站或 CDN 在国内某地运营商的 IPv6 链路绕路严重甚至直接黑洞丢包。表现为「浏览器开别的网站飞快，唯独点更新订阅一直转圈直到超时」。排查办法很简单：在终端分别跑 `curl -4 -I` 和 `curl -6 -I` 测一下订阅地址。如果 `-4` 秒开、`-6` 卡死，就在客户端设置里临时关闭 IPv6，或者强制走代理拉取订阅。

把订阅的底层原理、格式匹配和安全边界摸清楚之后，剩下的就是按手头的设备实操落地了。如果你正在用桌面端，下一篇可以直接去看 [Clash 机场订阅导入教程](/guides/clash-subscription/) 或更细致的 [Clash Verge Rev 配置教程](/guides/clash-verge-rev-setup/)；如果主要在手机上折腾，可以按系统直接跳转到 [Shadowrocket 小火箭订阅教程](/guides/shadowrocket-subscription/)、[Stash 订阅教程](/guides/stash-subscription/) 或 [v2rayNG 订阅教程](/guides/v2rayng-subscription/)。
