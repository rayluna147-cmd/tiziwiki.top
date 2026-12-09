---
permalink: "clients/clash"
title: "Clash机场完整指南：订阅、客户端与常见问题"
seoTitle: "Clash机场完整指南｜订阅、主流客户端与常见问题 - 梯子星球"
description: "系统解析 Clash 机场生态的内核演进、YAML 订阅结构、主流桌面与移动端客户端选型、规则分流机制及常见连接故障排查。"
category: "clients"
tags:
  - "Clash"
  - "Mihomo"
  - "订阅配置"
  - "规则分流"
  - "客户端百科"
keywords:
  - "Clash机场"
  - "Clash机场推荐"
  - "Clash订阅"
  - "Clash机场订阅"
  - "Clash客户端推荐"
  - "Clash规则分流"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "Clash 并不是某一家机场服务商，而是以规则驱动为核心的跨平台代理内核与配置标准。随着原版 Clash 及 Clash for Windows 在 2023 年底停止维护，当前活跃的 Clash 生态已全面迁移至 Mihomo（原 Clash.Meta）内核。使用 Clash 机场只需准备兼容 Mihomo 内核的主流客户端（如 Clash Verge Rev、Mihomo Party、Stash 或 Clash Meta for Android），导入机场提供的 YAML 格式订阅链接即可实现自动分流与多节点切换。"
featured: true
faqs:
  - question: "Clash 机场和 Clash 客户端是什么关系？"
    answer: "Clash 客户端是安装在电脑或手机上的代理软件，负责解析配置、分流流量并加密转发；所谓「Clash 机场」是指提供 Clash 标准 YAML 订阅链接的节点服务商。两者需要配合使用，客户端本身不自带任何代理节点。"
  - question: "原版 Clash 停更后，Clash 订阅还能继续使用吗？"
    answer: "可以。原版 Clash 虽已归档，但其 YAML 配置规范由社区分支 Mihomo（原 Clash.Meta）完整继承并向下兼容。只要将客户端更新为内置 Mihomo 内核的新一代软件（如 Clash Verge Rev），原有及新一代 Clash 订阅均可正常解析。"
  - question: "为什么导入 Clash 订阅后部分节点显示不可用或报错？"
    answer: "最常见的原因是内核版本过旧。现代机场广泛采用 VLESS Reality、Hysteria2 或 TUIC v5 等新协议，而旧版 Clash Premium 内核并不支持这些协议。将客户端内核切换或升级至最新 Mihomo 内核即可解决。"
  - question: "Clash 的规则模式（Rule）和全局模式（Global）有什么区别？"
    answer: "规则模式依据预设的域名、IP 与 GeoSite/GeoIP 规则表自动判断流量去向：国内直连、海外走代理、广告域名拦截，是日常使用最省流量且体验最好的模式；全局模式则将所有符合代理条件的数据全部转发至指定节点，适合临时测试或规则覆盖不全的场景。"
  - question: "开启系统代理和开启 TUN 模式应该怎么选？"
    answer: "系统代理仅对遵循操作系统代理设置的应用（如主流浏览器）生效，资源占用低；TUN 模式通过创建虚拟网卡在网络层接管全部流量，适合命令行终端、桌面游戏或不支持系统代理的软件。"
references:
  - title: "Mihomo (原 Clash.Meta) 官方文档与内核规范"
    url: "https://wiki.metacubex.one/"
    note: "涵盖 YAML 配置语法、分流规则类型、DNS Fake-IP 机制及协议支持清单。"
  - title: "Clash Verge Rev 开源仓库"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
    note: "当前跨平台桌面端主流 Clash GUI 客户端项目。"
  - title: "梯子星球客户端百科总览"
    url: "/clients/"
    note: "覆盖全平台代理客户端选型与架构对比。"
relatedPermalinks:
  - "clients/clash-verge-rev"
  - "clients/clash-meta"
  - "clients/clash-for-windows"
  - "clients/windows"
  - "clients/macos"
  - "guides/clash-subscription"
---

很多刚接触代理工具的新手，在搜索框里敲下“Clash 机场”四个字时，往往会先懵一下：有人说 Clash 是一款免费开源软件，有人说 Clash 早就停更不能用了，还有人发来一串带 `subscribe` 的链接让你“直接粘进小猫咪”。信息一团乱麻，其实问题只出在一件事上——大家把**底层内核、桌面外壳、节点订阅**这三个完全不同的东西，全都简称为“Clash”了。

如果你每天都要在电脑上查资料、写代码、跑终端命令，同时又不想国内网盘、微信、企业内网跟着绕一圈海外服务器，Clash 体系至今依然是桌面端最顺手的选择。梯子星球这篇长文不讲空泛概念，直接按真实日常使用路径，把 Clash 生态的前世今生、YAML 订阅拆解、策略组搭法、全平台客户端选型、系统代理与 TUN 的坑，以及高频故障排查一次讲透。

## 一、先把概念捋顺：内核、客户端外壳与订阅的三角关系

用手机做个类比最直观：底层内核好比操作系统里的基带和网络协议栈，图形客户端（GUI）是你点来点去的控制面板，而机场提供的订阅链接则是插进去的 SIM 卡和路由表。三者缺一不可，但又彼此独立。

### 1. 为什么大家老提“2023 年底停更事件”？

早年由 Dreamacro 维护的原版 Clash（包括闭源的 Clash Premium）定下了整套游戏规则：用人类可读的 YAML 文件写配置，把节点塞进策略组，再通过自上而下的规则表决定每条连接是直连、走代理还是直接拦截。那几年里，Windows 上几乎人手一个 Clash for Windows（CFW），macOS 上则是 ClashX 占主导。

转折发生在 2023 年 11 月。原版 Clash 内核、CFW 以及一批早期衍生客户端在几天内相继清空仓库并停止维护。很多老博客的教程停留在那个时间点之前，导致不少人至今还在搜索引擎里找“CFW 最新版”。实际上，Clash 生态并没有消失，只是完成了换芯——社区分支 **Clash.Meta** 接过了大旗，并在随后正式更名为 **Mihomo**（隶属 MetaCubeX 组织）。

现在市面上活跃的桌面客户端，比如 [Clash Verge Rev](/clients/clash-verge-rev/)、Mihomo Party、FlClash，以及安卓端的 Clash Meta for Android，背后跑的全都是 Mihomo 内核。你从机场后台复制出来的“Clash 订阅”，本质上就是写给 Mihomo 内核吃的 YAML 配置文件。如果你手里还装着几年前的旧版 CFW，建议直接看这篇 [Clash for Windows 历史版本与替代客户端指南](/clients/clash-for-windows/)，先把安全隐患和协议断层的问题解决掉。

### 2. “Clash 机场”到底指什么？

没有任何一家正规机场叫“Clash 官方机场”。所谓的 Clash 机场，指的是服务商在后台做好了订阅适配，能直接吐出符合 Clash / Mihomo 规范的 YAML 订阅地址。好的订阅适配不只是把节点塞进去就完事，还会做好三件事：

- **User-Agent 智能识别**：客户端拉取订阅时会带上自己的 UA 标识（例如 `clash-verge/v2.x` 或 `mihomo`）。机场面板识别到现代内核后，自动下发 VLESS Reality、Hysteria2、Shadowsocks-2022 等新协议节点；识别到老客户端则回退到兼容性更高的节点，避免解析直接报错。
- **流量与到期信息透传**：在 HTTP 响应头里返回 `subscription-userinfo`，这样客户端卡片上就能直接显示剩余流量和重置日期，不用每次开浏览器登面板查。
- **合理的初始分流与地区分组**：至少把香港、日本、新加坡、台湾、美国等常用地区拆成独立组，并且默认放好国内直连规则，新手导入后开箱就能正常刷国内网页。

## 二、拆解一份真实的 Clash YAML 订阅：普通人看懂这五块就够了

点开任意一份 Clash 订阅的源文件，动辄几百上千行，初看确实吓人。但把它按结构切开，真正决定日常体验的只有五个区块。搞懂这五块，以后不管换哪家机场、遇到哪种怪毛病，你都能自己定位。

| 配置区块 | 关键字段 | 实际管什么 | 日常最容易踩的坑 |
| :--- | :--- | :--- | :--- |
| 基础入站 | `mixed-port`、`allow-lan`、`mode` | 本地代理端口、是否允许局域网设备连入、分流模式 | 不同客户端默认端口不同（7890 vs 7897），浏览器插件没改端口直接断网 |
| DNS 引擎 | `dns.enable`、`enhanced-mode`、`nameserver` | 防止 DNS 污染、控制 Fake-IP 虚拟网段与直连解析 | 没配 `proxy-server-nameserver`，导致机场节点域名本身解析死锁 |
| 节点定义 | `proxies`、`proxy-providers` | 存放节点服务器地址、端口、加密方式、TLS/SNI 参数 | 订阅里含新协议字段，旧内核直接报 `unsupported proxy type` |
| 策略组 | `proxy-groups` | 把节点编排成手动组、测速组、故障转移组、流媒体/AI 专属组 | 节点名正则写错导致分组为空，或测速间隔过短引发频繁断流 |
| 分流规则 | `rules`、`rule-providers` | 自上而下逐条匹配域名、IP、进程名，决定最终出口 | 漏写 `no-resolve` 触发不必要的本地 DNS 查询，拖慢海外域名打开速度 |

### 1. 基础入站与端口统一

Clash 最方便的一点是 `mixed-port`，一个端口同时监听 HTTP 和 SOCKS5 协议，不用像老工具那样记两个端口号。早期 CFW 习惯用 `7890`，而现在 Clash Verge Rev 默认改为 `7897`。如果你平时在终端里写死了 `export https_proxy=http://127.0.0.1:7890`，或者浏览器装了 SwitchyOmega，换客户端时记得把端口统一，不然会出现“客户端明明连上了，但终端和浏览器全超时”的假象。

至于 `allow-lan: true`，只有当你打算把这台电脑当成局域网代理入口——比如给同一 Wi-Fi 下的 Switch、PS5、Apple TV 或者手机共享代理时才需要打开；在咖啡馆、酒店这类公共 Wi-Fi 下务必保持关闭，防止同网段陌生设备蹭走你的机场流量。

### 2. DNS 引擎：Fake-IP 和 Redir-Host 怎么理解

很多“网页首屏转圈三秒才出来”的问题，根源不在节点带宽，而在 DNS。

在传统的 **Redir-Host** 模式下，应用发起请求后，Clash 必须先去问上游 DNS 服务器拿到真实 IP，再拿这个 IP 去匹配规则，最后决定直连还是发给代理节点。这个过程既多了一次往返延迟，又容易在本地宽带运营商环节遭遇 DNS 污染。

现代 Clash 配置（尤其是开启 TUN 模式时）普遍推荐使用 **Fake-IP** 模式。它的逻辑很巧妙：应用一查域名，Clash 瞬间返回一个 `198.18.0.1/16` 网段里的虚拟 IP，应用立刻带着这个假 IP 发包；Clash 拦截到包后，根据内部映射表还原出真实域名，直接走域名规则分流。如果是代理流量，域名会原封不动交给远程节点在海外解析，本地压根不碰真实 IP，既消灭了 DNS 泄露，首屏响应也干脆利落。

Fake-IP 唯一的副作用是会干扰少数依赖真实 IP 校验的场景——比如某些局域网设备发现、公司内网域名、或者 STUN/NTP 时间同步服务。解决办法很简单，在 `fake-ip-filter` 里把这些域名排除掉，让它们老老实实返回真实 IP：

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  respect-rules: true
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
    - https://doh.pub/dns-query
  nameserver:
    - https://223.5.5.5/dns-query
    - https://doh.pub/dns-query
  fallback:
    - https://1.1.1.1/dns-query
    - https://8.8.8.8/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.stun.*.*"
    - "time.*.com"
    - "ntp.*.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
```

注意上面那行 `proxy-server-nameserver`。它的作用是专门用来解析“机场节点服务器域名本身”的。如果没有它，当 `nameserver` 指向海外 DoH 时，就会陷入经典的先有鸡还是先有蛋死锁：连不上代理就解析不了 DoH，解析不了 DoH 就拿不到代理节点 IP。把国内稳定的阿里/腾讯 DoH 填进 `proxy-server-nameserver`，开机断网死锁的问题基本就绝迹了。

### 3. 规则匹配顺序与 `no-resolve` 的门道

Clash 的 `rules` 严格按**从上到下**的顺序执行，命中第一条就立刻停止，不再往下看。所以你自己的特例规则（比如把公司 OA 域名设为 `DIRECT`，把某个容易误判的 API 域名设为 `PROXY`）一定要插在最前面，而兜底规则 `MATCH,节点选择` 永远放在最后一行。

另外一个常被忽略的细节是 IP 规则末尾的 `no-resolve` 参数，例如：

```yaml
rules:
  - DOMAIN-SUFFIX,openai.com,AI专用
  - DOMAIN-SUFFIX,anthropic.com,AI专用
  - DOMAIN-SUFFIX,github.com,开发加速
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,节点选择
```

为什么要在 `GEOIP,CN,DIRECT` 后面加上 `no-resolve`？因为如果请求进来时携带的是域名，且前面所有域名规则都没命中，一旦走到不带 `no-resolve` 的 IP 规则，内核就会强制在本地发起一次 DNS 查询来判断它是不是中国 IP。对海外被污染的域名来说，这一步不仅白白增加延迟，还可能拿到假 IP 导致误判。加上 `no-resolve` 后，域名请求会直接跳过该 IP 规则进入 `MATCH` 兜底，只有本身就是纯 IP 发起的连接才会去匹配 `GEOIP`。

## 三、策略组与多机场工作流：把日常体验调到“无感”

很多人用 Clash 只停留在“打开软件 → 随便点一个延迟低的香港节点 → 用完关掉”，其实这只发挥了 Clash 两成功力。真正用顺手之后，你会希望它像自来水一样在后台安静运行，白天写代码不卡、晚上看流媒体不掉、AI 工具不频繁触发风控、主力机场万一临时维护还能无缝切到备用线。

### 1. 四种核心策略组的正确打开方式

- **`select`（手动选择）**：最基础也最不可替代。适合放顶层入口（比如「节点选择」「AI 服务」「流媒体」），把具体地区分组嵌套在里面，想切哪里点一下就行。
- **`url-test`（自动测速）**：每隔一段时间（比如 300 秒）对组内节点发一次轻量 HTTP 请求（常用 `http://www.gstatic.com/generate_204`），自动选延迟最低的那个。关键参数是 `tolerance`（容差，建议设 `50` 到 `100` 毫秒）：意思是只有当别的节点比当前节点快超过 80ms 时才切换，避免两个节点延迟在 42ms 和 46ms 之间反复横跳，把正在进行的 SSH 连接或长下载直接震断。
- **`fallback`（故障转移）**：按列表从上到下死磕第一个节点，只要它没挂就绝不换 IP；一旦探测超时，自动顶上第二个。这对写代码挂 SSH、登跨境电商后台、用 ChatGPT/Claude 这类对出口 IP 变动极其敏感的业务非常实用。
- **`load-balance`（负载均衡）**：按散列或轮询把请求分散到多个节点。日常网页浏览并不推荐开它，因为同一个网站的不同资源从不同出口 IP 出去，很容易把登录态踢掉或触发人机验证；它只适合多线程下载大文件等特定场景。

### 2. 真实日常工作流：AI 工具、开发与主力/备用订阅组合

以我自己在桌面端长期跑的一套逻辑为例，策略组大概会拆成四条业务线：

1. **日常浏览与开发主力**：默认走香港或新加坡的 `url-test` 组，延迟低、拉 GitHub 仓库和查文档响应快。
2. **AI 工具独立分组**：把 OpenAI、Claude、Gemini、Cursor 相关域名单独拎出来，绑定到一个以日本、新加坡或美国节点组成的 `fallback` 组。为什么不用香港？因为多数主流 AI 服务对香港出口 IP 做了地区限制，拆出来单独走日美新加坡，既不影响日常网页走低延迟香港线，又不会在对话写到一半时突然弹出地区不可用提示。
3. **国内与局域网直连**：除了常规 `geosite:cn`，把公司内网域名、网银、本地 NAS 的局域网段全部置顶 `DIRECT`，避免开着代理进不去报销系统或者传局域网文件变龟速。
4. **双订阅容灾备份**：单靠一家机场跑全年，总有遇到线路割接、入口维护或者月底流量告急的时候。Clash 生态支持在一个客户端里同时保留多份订阅，或者用 `proxy-providers` 把两家不同上游的节点合并到一个策略组里做热备。

选订阅时，核心看三件事：**是否原生提供规范的 Clash/Mihomo 订阅、计费周期是否贴合你的真实消耗、以及多设备同时在线有没有苛刻限制**。你可以在梯子星球的 [机场品牌库](/brands/) 里横向对比各家套餐结构和支持客户端。按日常搭配习惯，这六家支持标准 Clash 订阅的品牌各有落点：

- 如果你想找一套省心主力或者给常驻设备配个超低成本全年打底，排名第一的 [光年梯](/brands/guangnianti/) 月付基础档 18 元就能拿到 120G，更亮眼的是它的 89 元限时年付小包（全年每月 50G），折算下来每月才七块多，叠加优惠码 `GNT80` 后入门门槛很低，直接导入 Clash Verge Rev 或 Clash Meta 就能跑。
- 如果你既需要完整月付阶梯（18 元 100G 一直到 1T 大流量），又想手头留一份**不过期不清零**的应急备用线，[极连云](/brands/jilianyun/) 的套餐形态最全——除了 96 元/年（每月 60G）的限时年付，还提供 399 元 600G 的不限时一次性流量包，用优惠码 `JLY888` 入手后塞进 Clash 备用配置里，平时主力维护时切过去救急，完全没有月底清零的心理负担。
- 习惯按月灵活付费、不想一次性押注年费的用户，可以看看 [快狸](/brands/kuaili/)（15 元 50G 起步，35 元灵狸档给到 250G，中段流量密度很实在，优惠码 `kl888`）和 [速界](/brands/sujie/)（同样 15 元 50G 起步，25 元极速版给到 130G，五档梯度一路平滑过渡到 1T，优惠码 `sujie888`）。
- 要是打算给主力线路配一条不同上游的交叉备选，[边缘节点](/brands/bianyuanjiedian/) 跳过低价小包直接从 25 元/100G 起步，定位偏简洁中端（优惠码 `xk808`）；而每月流量总差那么一点点、希望每档余量更宽裕的话，[可信云](/brands/kexinyun/) 从 15 元 60G、25 元 150G 一直到 200 元 1.2T，每档都比常见规格多出一截（优惠码 `kxy80`），全系也都兼容标准 Clash 客户端。

这里提醒一句实话：别轻信网上那些“全网最快 1000Mbps 测速图”，测速截图极易挑时段挑节点造假，同一家机场在电信、联通、移动三条宽带上的晚高峰体感也能差出一大截。最稳妥的办法永远是先用低门槛月付试跑一周晚高峰，确认本地宽带相性合适再考虑长周期套餐。

### 3. 用 `proxy-providers` 把两家机场融进同一套策略组

很多进阶用户会同时保留一份主力月付订阅和一份不限时或低价年付备用订阅（比如主力跑高频流量，备用拿极连云的不限时 600G 流量包或光年梯的年付小包兜底）。如果每次主力抽风都要手动切整份配置文件，其实挺烦人的。Clash 原生支持的 `proxy-providers` 可以把两家机场的订阅当成两个“节点池”同时拉进同一份配置里，再交给 `fallback` 故障转移组统一调度：

```yaml
proxy-providers:
  main-airport:
    type: http
    url: "https://你的主力机场订阅地址"
    interval: 43200
    path: ./providers/main.yaml
    health-check:
      enable: true
      interval: 300
      url: https://www.gstatic.com/generate_204
  backup-airport:
    type: http
    url: "https://你的备用机场订阅地址"
    interval: 86400
    path: ./providers/backup.yaml
    health-check:
      enable: true
      interval: 600
      url: https://www.gstatic.com/generate_204

proxy-groups:
  - name: 主力香港
    type: url-test
    use:
      - main-airport
    filter: "香港|HK|Hong Kong"
    tolerance: 80
  - name: 备用救急
    type: url-test
    use:
      - backup-airport
    filter: "香港|日本|新加坡"
    tolerance: 100
  - name: 节点选择
    type: fallback
    proxies:
      - 主力香港
      - 备用救急
    url: https://www.gstatic.com/generate_204
    interval: 300
```

这套写法的舒服之处在于完全无感：平时 `节点选择` 死磕 `主力香港`，你的备用流量一字节都不会消耗；只有当主力节点全线超时探测失败时，内核才会自动把连接切到 `备用救急`，等主力恢复后再默默切回来。配合 `filter` 正则表达式，还能自动过滤掉机场列表里那些“剩余流量：XX GB”“官网地址”之类的信息占位节点，不用每次更新订阅后手动清理。

### 4. 把高频偷跑流量的国产软件关进直连白名单

日常跑桌面端时，最容易在不知不觉中把月付流量吃干抹净的，往往不是你看 4K 视频，而是后台静默更新的软件——比如 Steam 下载国产大作、网盘同步几十 GB 素材、Windows 系统更新或者国内云盘客户端。哪怕规则模式已经覆盖了大部分国内域名，部分 P2P 分发节点走的是纯 IP 或海外 CDN 域名，依然可能误入代理通道。

在规则最前面加上几条按进程名直连的规则，能省下大量冤枉流量：

```yaml
rules:
  - PROCESS-NAME,WeChat.exe,DIRECT
  - PROCESS-NAME,BaiduNetdisk.exe,DIRECT
  - PROCESS-NAME,aDrive.exe,DIRECT
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT
```

在 macOS 上对应的进程名去掉 `.exe` 后缀即可（例如 `WeChat`、`Transmission`）。这类进程级规则放在自定义覆写里一劳永逸，以后机场怎么更新订阅都不会把它冲掉。

## 四、全平台 Clash 生态客户端选型：按设备对号入座

桌面端和移动端对网络权限的管控完全不同，挑客户端别只看颜值，先看两项硬指标：**仓库有没有持续更新**、**底层是不是最新 Mihomo 内核**。

| 客户端 | 覆盖平台 | 底层引擎 | 上手体验与核心特色 | 适合谁 |
| :--- | :--- | :--- | :--- | :--- |
| **[Clash Verge Rev](/clients/clash-verge-rev/)** | Windows / macOS / Linux | Mihomo | Tauri + Rust 轻量架构，内存占用低，服务模式 TUN 稳定，支持 YAML Merge 与 JS 脚本覆写及 WebDAV 同步 | 绝大多数桌面用户的默认主力 |
| **Mihomo Party** | Windows / macOS / Linux | Mihomo | 图形化开关极其丰富，内核切换、子配置、覆写模板与连接监控全部可视化，几乎不用手写 YAML | 不想碰代码、喜欢点点鼠标调优的桌面用户 |
| **FlClash** | Windows / macOS / Linux / Android | Mihomo | 基于 Flutter 开发，电脑和安卓端界面几乎一模一样，学习成本低 | 追求多端交互高度一致的跨平台用户 |
| **Clash Meta for Android** | Android | Mihomo | MetaCubeX 官方维护，支持分应用代理（白名单/黑名单）与完整 `.mrs` 规则集 | 安卓端原生 Clash 订阅主力 |
| **[Stash](/clients/stash/)** | iOS / macOS / tvOS | 自研兼容引擎 | 苹果生态原生设计，支持 Clash YAML、覆写脚本、MITM 抓包与 iCloud 同步（付费买断） | iPhone / iPad / Mac 全家桶深度用户 |
| **[Clash for Windows](/clients/clash-for-windows/)** | Windows / macOS（已停更） | 旧版 Clash | 2023 年 11 月已永久归档，缺乏安全补丁且不支持新协议 | **仅作历史了解，切勿新装** |

如果你在 Windows 或 macOS 上还在犹豫到底用 Clash 体系，还是去试试 v2rayN、sing-box，可以对照看看 [Windows 机场客户端选择指南](/clients/windows/) 和 [Mac 机场客户端选择指南](/clients/macos/)，把不同内核的取舍摸清楚再决定。

### 桌面、手机与软路由协同时的三个现实细节

真正把 Clash 用成全屋基础设施的人，往往同时有电脑、手机和家里的一台软路由（跑 OpenWrt + OpenClash 或 Nikki）。三端共用同一套机场订阅时，有三个细节提前注意能少折腾半天：

1. **手机端别照搬电脑端的超长文本规则**：电脑 16GB/32GB 内存对几万行规则毫无压力，但手机后台常驻加上系统杀后台策略，规则越大越容易被系统回收导致断连。安卓端 CMFA 和桌面端一样，优先选用 Mihomo 的 `.mrs` 二进制规则集，加载快、省电，后台存活时间明显更长。
2. **软路由旁路由注意内存上限与并发数**：不少百元级硬路由或老旧 ARM 盒子只有 128MB 到 256MB 内存，导入一份包含十万行纯文本规则的订阅直接就会 OOM（内存溢出）重启。路由器上跑 Mihomo 内核时，务必精简规则集、关闭不必要的 Geodata 全量加载，或者直接改用 `.mrs` 规则集；同时留意机场套餐的在线设备数限制，把全家流量汇总到路由器单一出口，其实比给每台手机电脑分别开客户端更省设备配额。
3. **局域网嵌套代理记得避开回环**：如果家里软路由已经开了全屋透明代理，电脑或手机回到家连上 Wi-Fi 后，记得把本机客户端的代理开关关掉。两层 Clash 套娃不仅徒增一次加解密延迟，还经常因为两边的 Fake-IP 网段重叠导致网页打不开或连接超时。

## 五、系统代理 vs TUN 虚拟网卡：日常使用最容易踩的五个坑

几乎每个用 Clash 的人，迟早都会在“系统代理”和“TUN 模式”之间纠结一番。简单说，**系统代理**是在操作系统里写一个“代理服务器地址 `127.0.0.1:7897`”，谁自觉去读这个设置（比如 Chrome、Edge、Firefox），谁的流量就走 Clash；**TUN 模式**则是直接往系统里插一张虚拟网卡，改写默认路由表，把整台机器的 TCP/UDP 包在网络层统统兜走。

听起来 TUN 好像全面碾压系统代理，但真天天开着 TUN 跑，下面这五个坑你早晚会撞上：

### 1. 终端命令行不走系统代理，非得开 TUN 吗？

未必。在 Windows 的 PowerShell 或 macOS/Linux 的 zsh/bash 里，`git`、`curl`、`npm`、`pip`、`go get` 默认不一定会读系统代理（尤其是 Linux 和 macOS 终端）。如果你平时只写代码、不想动系统路由表，其实可以在 shell 配置文件（如 `~/.zshrc`）里加两个快捷函数，需要代理时敲一行 `proxy_on`，不用时 `proxy_off`：

```bash
proxy_on() {
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5://127.0.0.1:7897"
  echo "Terminal proxy enabled (7897)"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy
  echo "Terminal proxy disabled"
}
```

但如果你要跑 Docker 拉镜像、玩 Steam 联机、用 Discord 语音，或者某些压根不认环境变量的桌面软件，那就老老实实开 TUN 模式，省得一个个软件单独配代理。

### 2. 开启 TUN 后，公司 VPN / Tailscale / ZeroTier 直接瘫痪

这是上班族和远程开发者最常碰到的惨案。原因很直白：TUN 模式和企业 VPN、Tailscale、WireGuard 组网工具本质上都在争抢操作系统的虚拟网卡路由表。两边一打架，轻则内网全部失联，重则整机断网。

解法有两条：要么在连公司 VPN 时临时关掉 TUN，只开系统代理配浏览器；要么在 Mihomo 的 `tun.route-exclude-address` 字段里把公司内网网段、Tailscale 的 `100.64.0.0/10` 网段明确排除出虚拟网卡接管范围，同时在 `dns.fake-ip-filter` 里放行内网域名，让两者井水不犯河水。

### 3. Windows 下 UWP 应用与 WSL2 的网络隔离

Windows 微软商店下载的 UWP 应用默认禁止访问回环地址 `127.0.0.1`，所以只开系统代理时，商店本身或部分 UWP 软件会显示无网络。要么用客户端自带的「UWP 工具」解除回环限制，要么直接开 TUN 模式绕过回环限制。

至于用 WSL2 写代码的开发者，Windows 11 新版已经在 `.wslconfig` 里提供了 `networkingMode=mirrored`（镜像网络模式）和 `autoProxy=true`，开启之后 WSL2 里的 Linux 子系统可以直接共享宿主机的代理与 TUN 网卡，比早年手动查宿主机宿网 IP、放行 Windows 防火墙入站规则省心十倍。

### 4. 系统代理和 TUN 同时开着，会怎样？

不会直接报错，但没必要且偶尔会添乱。当你开了 TUN 模式，所有流量已经在网络层被兜进 Clash 了；如果同时开着系统代理，浏览器流量会先走 HTTP 代理端口，某些扩展又可能和 Fake-IP 互相干扰。日常习惯建议二选一：**轻度上网只开系统代理，全流量接管只开 TUN 模式**（把系统代理关掉）。

### 5. 异常断电或强杀进程后，浏览器彻底打不开网页

这是因为 Clash 开启系统代理时会修改 Windows 注册表（或 macOS 网络偏好设置）里的代理地址。如果软件崩溃、电脑蓝屏或者你直接卸载了软件而没先关开关，系统里还留着 `127.0.0.1:7897` 的指向，但本地已经没人监听这个端口了，于是所有网页全部 `ERR_PROXY_CONNECTION_FAILED`。遇到这种情况别慌，重新打开客户端把“系统代理”点开再点关，或者手动进系统网络设置里把“使用代理服务器”的勾去掉即可恢复。

## 六、高频故障排查手册：按症状一步步定位

出了问题最忌讳到处乱改配置或者反复重装软件。按下面四个常见症状顺藤摸瓜，九成故障五分钟内就能定位。

### 症状一：订阅链接粘贴进去，拉取失败或直接报错

先分清楚是**网络拦了**还是**格式错了**：

1. **浏览器直接访问测试**：把订阅链接复制到浏览器地址栏里打开（注意别在公共电脑上干这事）。如果浏览器能下载出一个文本文件，说明链接本身没被墙，问题出在客户端设置（比如客户端开了“通过代理更新”，而当前节点已经失效）。
2. **检查是不是 Base64 节点串**：把下载下来的文本用记事本打开。如果开头是 `mixed-port:`、`proxies:` 这种带冒号缩进的结构，才是标准 Clash YAML；如果是一大坨毫无换行、由大小写字母和数字组成的乱码，那是 V2Ray 通用 Base64 订阅，直接塞给 Clash 是解析不了的。回机场面板找专门的“Clash 订阅”按钮，千万别随手搜一个来路不明的在线订阅转换网站就把自己的订阅贴进去。
3. **核对报错关键词**：如果客户端明确提示 `unsupported proxy type: vless` 或 `hysteria2`，百分百是内核太老，升级客户端并切到最新 Mihomo 稳定版内核即可（详细排错也可对照 [订阅更新失败排查指南](/guides/subscription-update-failed/)）。

### 症状二：测速全是绿色低延迟，但浏览器就是打不开网页

这是最让人抓狂的假连通状态，按优先级查四处：

- **第一步查系统时间**：VMess、VLESS、Trojan 和所有基于 TLS 的协议都严格校验客户端与服务器的时间差。只要你电脑时钟慢了或快了超过 90 秒（常见于双系统 Windows/Linux 切换后主板 RTC 时区错乱），握手会被服务端直接静默丢弃。去系统设置里点一下“立即同步时间”，立竿见影。
- **第二步查浏览器插件**：检查 Chrome/Edge 里有没有装 SwitchyOmega、ZeroOmega 或其他带代理功能的扩展。一旦扩展接管了浏览器代理，它就会无视系统代理，如果里面配的还是老端口 `7890`，或者规则指向了不存在的直连/代理情景，网页就会全部转圈。临时把扩展切到“系统代理”模式就能立刻验证。
- **第三步清 Fake-IP 缓存**：刚切换完 Wi-Fi、插拔网线或者开关过 TUN 模式，偶尔会有旧的虚拟 IP 映射残留在系统 DNS 缓存里。在客户端设置里点一下清除 Fake-IP 缓存，Windows 终端再顺手敲一句 `ipconfig /flushdns`。
- **第四步看客户端连接日志（Connections / Logs）**：打开 Clash 客户端的「连接」面板，刷新一下打不开的网页，看看这条请求到底有没有出现在列表里。如果压根没出现，说明流量根本没进 Clash（系统代理或 TUN 没生效）；如果出现了但状态是 `DIRECT`，说明分流规则把它误判成直连了；如果走了代理节点但瞬间断开，换个同地区节点就能判断是不是单节点故障。

### 症状三：开启 TUN 后部分软件依然走直连，或者干脆全网断流

- **权限不够**：Windows 下如果没安装「服务模式（Service Mode）」，普通用户权限无法创建并接管 Wintun 虚拟网卡；Linux 下则需要给内核赋予 `CAP_NET_ADMIN` 能力或通过 systemd 服务启动。
- **安全软件拦截**：部分第三方国产杀软甚至 Windows Defender 会把虚拟网卡驱动或 `verge-mihomo.exe` 当成可疑行为静默拦掉，导致数据包只进不出。把客户端安装目录与内核所在目录加入白名单后重启服务即可。
- **多网卡路由冲突**：检查控制面板的“网络连接”里，有没有以前卸载不干净留下的旧版 CFW 虚拟网卡、加速器网卡或 OpenVPN TAP 网卡，禁用或卸载掉多余的虚拟适配器。

### 症状四：国内网站变慢、视频加载转圈，或者流量消耗异常快

十有八九是误切到了 **全局模式（Global）**，或者规则列表太久没更新导致国内新域名掉进了 `MATCH` 兜底。打开客户端顶部模式栏，确认处在 **规则（Rule）** 模式；再进「连接」面板按流量倒序排一下，一眼就能揪出是哪个软件（比如网盘客户端、Steam 游戏更新、系统更新）在偷偷走代理偷跑流量，把它加进进程直连规则（`PROCESS-NAME,xxx.exe,DIRECT`）就能立刻止血。

## 七、容易被忽视的安全与隐私底线

代理客户端接管的是你电脑上最核心的网络出入口，日常用得再顺手，三条底线不能松：

1. **绝不从搜索引擎广告位下客户端**：无论 Clash Verge Rev、Mihomo Party 还是安卓端 CMFA，安装包一律只认官方 GitHub Releases 页面。搜索引擎里打着“中文官网”“高速下载站”旗号的网站，二次打包塞木马、劫持加密货币剪贴板和窃取浏览器 Cookie 的案例屡见不鲜。
2. **订阅链接等同于账号密码**：订阅 URL 里通常自带你的专属 Token，谁拿到这串链接，就能直接白嫖你的流量甚至看到你的节点配置。截图发帖求助时务必给订阅 URL 打码；也尽量避免把私人订阅丢进陌生人搭的公网在线订阅转换站，真需要自定义转换，优先用客户端自带的覆写脚本在本地完成。
3. **养成定期更新与备份习惯**：保持客户端内置的 Mihomo 内核处于活跃稳定版，既能第一时间跟上机场的新协议升级，也能修补底层依赖的安全隐患。配置调顺手之后，用 WebDAV 把自己的覆写脚本同步备份一份，换电脑或重装系统时三分钟就能还原整套环境。

## 八、延伸阅读与进阶路线

看完这篇，你对 Clash 生态的底层脉络和日常排错已经有了完整地图。接下来可以根据自己手头的设备和需求，直接跳到对应的专题深入：

- 想一步步照着把桌面端装好、配齐覆写脚本和 TUN 服务模式：阅读 [Clash Verge Rev 机场使用指南](/clients/clash-verge-rev/) 与 [Clash 机场订阅导入教程](/guides/clash-subscription/)。
- 想搞懂 `.mrs` 二进制规则集、Sniffer 域名嗅探、链式代理 `dialer-proxy` 等硬核内核玩法：继续看 [Clash Meta 与 Mihomo 客户端完整解析](/clients/clash-meta/)。
- 电脑里还躺着几年前的旧版 CFW，想无痛清理并迁移规则：直接参考 [Clash for Windows 历史版本与替代客户端指南](/clients/clash-for-windows/)。
- 想横向对比 Clash 以外的客户端体系（如 v2rayN、sing-box）：可前往 [v2rayN 机场使用指南](/clients/v2rayn/) 与 [sing-box 协议与客户端生态](/protocols/sing-box/)。
