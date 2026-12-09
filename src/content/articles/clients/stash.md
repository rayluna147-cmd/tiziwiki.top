---
permalink: "clients/stash"
title: "Stash机场订阅指南"
seoTitle: "Stash机场订阅指南｜iOS与macOS原生Clash规则客户端 - 梯子星球"
description: "全面介绍苹果生态原生 Clash 规则客户端 Stash 的架构优势、机场 Clash YAML 订阅导入方法、覆写（Override）机制、Fake-IP DNS 优化及与 Shadowrocket 的选型对比。"
category: "clients"
tags:
  - "Stash"
  - "Clash客户端"
  - "iOS客户端"
  - "macOS客户端"
  - "覆写Override"
keywords:
  - "Stash教程"
  - "Stash机场订阅"
  - "Stash覆写配置"
  - "iOS Clash客户端"
  - "Stash使用指南"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "Stash 是专为 iOS、iPadOS 与 macOS 打造的原生规则代理客户端，全面兼容 Clash / Mihomo YAML 订阅格式。用户只需将机场提供的 Clash 订阅链接直接导入 Stash，即可开箱获得完整的策略组与规则分流；配合其强大的「覆写（Override）」功能，还能在不改动机场原订阅的前提下叠加自定义分流、DNS 优化与脚本。"
featured: false
faqs:
  - question: "Stash 和桌面端的 Clash（Mihomo）订阅完全通用吗？"
    answer: "绝大多数标准 Clash / Mihomo YAML 订阅都可以直接导入 Stash 使用，包括 `proxies`、`proxy-groups`、`rules` 和 `rule-providers`。但极少数非标语法或某些特定桌面内核专属字段可能会被 Stash 忽略，必要时可通过 Stash 的覆写（Override）微调。"
  - question: "Stash 的「覆写（Override）」功能有什么用？"
    answer: "机场订阅每次更新都会覆盖本地配置文件。通过 Stash 的覆写功能，你可以把自己的个性化配置（如新增自定义分流规则、屏蔽特定域名、修改 DNS 服务器、添加 MITM 或去广告规则）独立保存，每次更新订阅时自动叠加生效，永不丢失。"
  - question: "Stash 支持 Hysteria2、TUIC 和 VLESS Reality 等新协议吗？"
    answer: "新版 Stash 已持续跟进现代代理生态，原生支持 Shadowsocks、VMess、VLESS（含 Reality）、Trojan、Hysteria2、TUIC、WireGuard 等主流协议，能够满足绝大多数新一代机场的节点接入需求。"
  - question: "Stash 和 Shadowrocket（小火箭）最主要的区别是什么？"
    answer: "小火箭偏向通用单节点与轻量 `.conf` 配置，价格更低；Stash 则是深度拥抱 Clash YAML 生态与苹果原生交互（SwiftUI 仪表盘、iCloud 同步、快捷指令、覆写体系），在多策略组管理和跨平台配置统一上体验更胜一筹。"
  - question: "Stash 开启后发现部分 App 解析缓慢怎么优化？"
    answer: "检查当前配置文件的 `dns` 区块是否启用了 `enhanced-mode: fake-ip`，并确保 `nameserver` 配置了低延迟的国内 DNS（如运营商 DNS 或国内 DoH），同时检查 `fake-ip-filter` 是否保留了常见系统服务、NTP 时间服务器和本地局域网域名。"
references:
  - title: "Stash 官方文档"
    url: "https://stash.wiki/"
    note: "Stash 配置规范、覆写（Override）语法、DNS 与网络调试官方手册"
  - title: "iOS 机场客户端选择指南 - 梯子星球"
    url: "https://tiziwiki.top/clients/ios/"
    note: "Stash 与小火箭、圈X、sing-box 的横向对比"
relatedPermalinks:
  - "clients/ios"
  - "clients/shadowrocket"
  - "clients/quantumult-x"
  - "protocols/vless"
---

## 为什么选择 Stash？Clash 生态在苹果端的最佳落脚点

如果你在 Windows 或 macOS 上主力用的是 [Clash Verge Rev](/clients/clash-verge-rev/) 或其他 Mihomo（原 Clash Meta）内核客户端，换到 iPhone 上往往会遇到一个挺膈应的断层：电脑上调得顺手无比的 Clash YAML 规则、策略组嵌套和 `rule-providers`，到了手机端要么得换 [Shadowrocket（小火箭）](/clients/shadowrocket/) 重新用另一套轻量配置，要么得在 [Quantumult X（圈X）](/clients/quantumult-x/) 里从零折腾 `.conf` 区块和资源解析器。

**Stash** 就是冲着抹平这个断层来的。它用纯苹果原生技术栈（SwiftUI）构建，覆盖 iOS、iPadOS、macOS 乃至 tvOS，把 Clash / Mihomo YAML 配置体系与苹果系统能力揉到了一起。你从机场后台复制一条 Clash 订阅链接丢进去，策略组、图标、分流规则原封不动直接跑起来，几乎没有学习成本；而当你想往深处玩时，它的「覆写（Override）」、可视化实时流量仪表盘、iCloud 同步和快捷指令联动又能给到极高的上限。

先把 Stash 和苹果端另外三款热门客户端的真实差异摆在台面上，方便你判断是否契合自己的习惯：

| 对比维度 | Stash | Shadowrocket（小火箭） | Quantumult X（圈X） | sing-box（SFI） |
| :--- | :--- | :--- | :--- | :--- |
| **原生配置格式** | Clash / Mihomo YAML | 通用订阅 + `.conf` | 独立 `.conf` 区块 | 严格 JSON + `.srs` |
| **机场开箱体验** | 极高，直接吃 Clash 订阅 | 高，支持各类通用链接 | 中，常需配分流与解析器 | 偏硬核，需专属订阅或转换 |
| **新协议跟进** | 快（含 VLESS Reality / Hysteria2 / TUIC） | 快，几乎全覆盖 | 偏保守（主力 SS/Trojan/VMess） | 最快，原生统一新协议 |
| **个性定制机制** | 独立 `.stoverride` 覆写，订阅更新不丢失 | 修改本地规则易被覆盖 | 高度解耦的本地/远程区块 | 依赖外部模板重新生成 |
| **苹果生态融合** | 原生 SwiftUI、iCloud 同步、小组件、按需连接 | 轻量简洁，老牌稳定 | 可玩性高，支持 Rewrite 与 Task | 极简工程风，内存占用最低 |

如果你的桌面设备已经在用 Clash 体系，或者你不想每次更新机场订阅都被迫重做一遍自定义规则，Stash 往往是苹果全家桶里最省心的一块拼图。

---

## 第一步：导入机场 Clash YAML 订阅并读懂内部结构

在 Stash 里跑通机场订阅非常直接，主要有两种方式。

### 方式一：机场后台一键导入

1. 在 iPhone 的 Safari 浏览器里登录你的机场后台（尽量用 Safari，微信或第三方 App 内置浏览器经常拦截 URL Scheme 跳转）。
2. 找到「一键导入」按钮，点击 **「导入到 Stash」**；如果机场没单独写 Stash 按钮，点 **「一键导入 Clash」** 往往也能直接唤起 Stash。
3. 系统弹出跳转提示后点「打开」，Stash 会自动弹出下载确认框，核对配置名称后点保存，等待几秒钟把 YAML 文件拉取到本地。

### 方式二：手动复制 Clash 订阅链接导入（推荐，更稳）

遇到一键导入没反应或者你想给配置文件起更清晰的名字时，手动导入最稳妥：

1. 在机场后台点击复制 **Clash 订阅链接**（注意别复制成 V2Ray Base64 订阅，Stash 虽然对部分链接做了兼容，但原生 Clash YAML 才能完整带出策略组和规则）。
2. 打开 Stash，点击首页最顶部的配置文件标题栏，进入 **「配置文件」** 管理页。
3. 点击右上角 `+` 号，选择 **「从 URL 下载」**。
4. 粘贴订阅链接，起一个便于区分的名称（比如 `主用线路-Clash`），建议顺手把「自动更新间隔」设成 24 小时。
5. 保存后在列表里点选这份新配置，使其成为当前激活配置；返回首页，确认运行模式停在 **「规则模式（Rule）」**，点击「启动」并在系统弹窗中授权添加 VPN 配置。

### 顺带看懂机场 YAML 里的五大核心区块

很多用户把订阅导进 Stash 就直接用，但稍微认识一下配置文件里这五个区块，以后排障和写覆写会顺手得多：

- **`proxies`**：机场下发的所有真实节点明细，包含服务器地址、端口、协议类型（如 [Shadowsocks](/protocols/ss/)、[Trojan](/protocols/trojan/)、[VLESS](/protocols/vless/)、[VMess](/protocols/v2ray/)、Hysteria2 等）和加密参数。
- **`proxy-groups`**：策略组定义，把零散的节点打包成「节点选择」「自动测速」「故障转移」「流媒体」「AI 专线」等分组。
- **`proxy-providers`**：远程节点集（高阶用法），允许一份配置同时拉取多个外部机场的节点列表并在本地统一编排。
- **`rule-providers`**：远程规则集，把庞大的域名列表托管在远端按需更新，避免把上万行规则全塞进主 YAML 里。
- **`rules`**：从上到下逐条执行的分流规则，最后一行通常是 `MATCH,节点选择` 作为兜底出口。

### 策略组类型与「链式代理（Relay）」进阶用法

打开一份标准 Clash 订阅，你会看到 `proxy-groups` 里有好几种 `type`。平时只点着玩可能不在意，但如果你想自己编排策略组或用覆写微调，分清它们的真实行为非常关键：

1. **`select`（手动选择）**：最稳妥也最常用的类型。你选定哪个节点或子策略组，流量就老老实实走哪条线，不会半路乱跳。访问 OpenAI、Claude、海外银行、券商或需要稳定登录态的社媒账号时，务必挂在 `select` 组下。
2. **`url-test`（自动测速优选）**：按设定的 `interval`（例如 300 秒或 600 秒）定期探测组内所有节点的 HTTP 延迟，自动切到最快的那个。记得给它加上合理的 `tolerance`（容差值，比如 `50` 或 `80` 毫秒），否则两个节点一个 48ms、一个 51ms，来回抖动会导致你的连接不断重建，打视频电话或开 SSH 终端时能把人气疯。
3. **`fallback`（故障转移）**：严格按列表顺序检测，排第一的节点只要没超时就死死用它，只有第一挂了才顺延到第二。非常适合把「高速主力线」排第一、「高稳定备用线」排第二，平时不折腾、关键时刻自动救火。
4. **`load-balance`（负载均衡）**：支持 `consistent-hashing`（按目标域名哈希固定出口）和 `round-robin`（逐连接轮询）。除非你明确在做大并发抓取或明确知道目标站点不校验出口 IP 一致性，日常上网极少推荐 `round-robin`，很容易刚登录账号就被风控踢出来。
5. **`relay`（链式代理 / 代理套娃）**：这是很多进阶用户留在 Stash 的隐形杀手锏。假设你的机场香港中转节点速度飞快、晚高峰一点不丢包，但出口 IP 是万人共用的机房 IP，登某些严苛的海外银行、电商后台或 AI 接口老弹验证码；而你手里又有一个速度一般、直连卡顿但 IP 极其干净的海外静态住宅落地节点（关于机房 IP 与住宅 IP 的差异，可参考 [数据中心 IP 与住宅 IP 区别](/ip/comparison/)）。在 Stash 里建一个 `type: relay` 策略组，把机场高速中转节点放第一位、干净住宅落地节点放第二位，流量就会先走高速中转出国，再由海外中转无缝转发到你的住宅落地出口——既有中转的低延迟与稳定性，又拿到干净的独享出口 IP，两全其美。

---

## 第二步：玩转 Stash 的灵魂功能——覆写（Override）

用过 Clash 系客户端的人几乎都踩过同一个坑：辛辛苦苦在机场配置文件里加了十条公司内网直连规则、改好了 DNS 服务器，结果第二天订阅一自动更新，昨晚改的东西全被机场新拉下来的 YAML 冲得干干净净。

Stash 的 **覆写（Override，后缀 `.stoverride`）** 就是为了根治这个毛病而设计的。它的思路非常干净：**机场的订阅原封不动，你永远不要去手改它；你把自己的所有个性化需求写进独立的 `.stoverride` 文件里，Stash 每次启动或更新订阅后，都会在内存里把覆写动态叠加到原始配置上。** 哪怕机场一天更新十次订阅，你的定制规则纹丝不动。

动手写覆写前，花三十秒记住它的三条合并逻辑，能避开九成以上的报错：
- **普通键值对直接覆盖**：比如覆写里写了 `mode: rule` 或改了 `dns.enhanced-mode`，会直接替换掉原配置文件里的同名字段。
- **`rules` 列表默认前置（Prepend）**：你在覆写 `rules:` 下写的规则，会自动插到原订阅 `rules` 的最顶部，享受最高匹配优先级，而不会把机场原本的几千条规则清空。
- **`proxy-groups` 或 `proxies` 尽量别直接硬覆盖**：如果你在覆写顶层直接写 `proxy-groups:`，往往会把原订阅原有的策略组整个替掉，导致原规则里引用不到的组名报错。想动态增删节点、修改已有策略组里的成员，最优雅的办法是下面实战二里演示的 `script` 脚本钩子。

下面给出三个日常最实用的覆写实战模板，你可以直接在 Stash 的「覆写」页面点 `+` 号新建文本覆写，也可以在电脑上写好存进 iCloud Drive 供多端共享。

### 实战一：精准补充直连与 AI 专项分流（最常用）

假如你的机场默认规则把公司内部系统送去了代理导致打不开，或者你想把 OpenAI / Claude / Gemini 相关域名死死锁在某个特定策略组里，不需要去翻几千行的原配置，写一份十几行的覆写就够了：

```yaml
name: 日常办公与AI精准分流
desc: 追加公司内网直连规则，并将常用 AI 接口固定到指定策略组

rules:
  # Stash 覆写中的 rules 默认会前置（prepend）到原订阅规则顶部，优先级最高
  - DOMAIN-SUFFIX,corp.example.cn,DIRECT
  - IP-CIDR,10.20.0.0/16,DIRECT,no-resolve
  - DOMAIN-SUFFIX,openai.com,🇺🇸 美国节点
  - DOMAIN-SUFFIX,chatgpt.com,🇺🇸 美国节点
  - DOMAIN-SUFFIX,claude.ai,🇺🇸 美国节点
  - DOMAIN-SUFFIX,anthropic.com,🇺🇸 美国节点
```

这里有个细节务必注意：上面写的 `🇺🇸 美国节点` 必须和你当前激活的机场订阅里**真实存在的策略组名称一字不差**（包括空格和 emoji）。如果机场订阅里没有叫这个名字的组，Stash 加载覆写时会报错提示策略组不存在，把它改成你订阅里对应的组名（比如 `PROXY` 或 `节点选择`）即可。

### 实战二：用轻量 JS 脚本自动清洗订阅里的「广告/流量提示」伪节点

不少机场会在节点列表最前面塞两条假节点，写着「剩余流量：88GB」「官网地址：xxx.com」。它们不仅碍眼，还会拉低测速组的整洁度。Stash 支持在覆写里用 `script` 区块挂一段极简的 JavaScript，在配置生效前动态过滤掉这些脏条目：

```yaml
name: 清洗非节点提示信息
desc: 自动剔除订阅中携带剩余流量、到期时间、官网提示的伪节点

script:
  code: |
    const keywords = ['剩余', '到期', '官网', '套餐', '重置', '失联', '公告'];
    function main(config) {
      if (!config.proxies) return config;
      const validNames = new Set();
      config.proxies = config.proxies.filter(p => {
        const isJunk = keywords.some(k => p.name.includes(k));
        if (!isJunk) validNames.add(p.name);
        return !isJunk;
      });
      if (config['proxy-groups']) {
        config['proxy-groups'].forEach(g => {
          if (Array.isArray(g.proxies)) {
            g.proxies = g.proxies.filter(name =>
              ['DIRECT', 'REJECT', 'PASS'].includes(name) ||
              validNames.has(name) ||
              config['proxy-groups'].some(sub => sub.name === name)
            );
          }
        });
      }
      return config;
    }
```

写好这份覆写并启用后，无论你换哪家机场，主界面永远干干净净，只剩能真正连出去的线路。

### 实战三：在覆写里优雅管理轻量 Rewrite 与 MITM 安全边界

Stash 同样支持 HTTP 重写和 MITM 解密，而且全部可以收束在独立的 `.stoverride` 文件里，随时一键开关，比把重写和主配置揉在一起清爽得多：

```yaml
name: 轻量链接重定向示例
desc: 仅对明确指定的单域名做 URL 重定向，严控 MITM 解密范围

http:
  mitm:
    - "example-redirect.com"
  rewrite:
    - ^https://example-redirect\.com/old/ https://example-redirect.com/new/ 302
```

启用 MITM 前同样需要在 Stash 设置中生成自签名根证书、下载安装描述文件，并前往 iOS 系统「设置 → 通用 → 关于本机 → 证书信任设置」里开启完全信任。安全底线和在 [Quantumult X](/clients/quantumult-x/) 里完全一致：**绝不使用 `*` 全量解密，绝不对银行、支付宝、微信支付、密码管理器或 Apple 账号域名开启 MITM，也绝不盲目导入加密混淆、来源不明的远程覆写链接。**

---

## 第三步：iCloud 跨设备同步与苹果全家桶协同

很多用户买 Stash 是冲着「买一份 iOS + macOS 生态打通」去的。Stash 原生深度集成了 iCloud Drive，只要你的 iPhone、iPad、Mac 登录了同一个 Apple ID 并在系统设置里开启了 Stash 的 iCloud 权限，你在 Mac 端用 VS Code 或文本编辑器调校好的配置文件和 `.stoverride` 覆写文件，几秒钟内就会自动同步到手机上。

这套跨端工作流用起来极爽，但有三个实战细节提前避开，能省去不少莫名其妙的同步事故：

1. **只在一台主力设备做配置编辑，其他设备当「只读消费端」**：iCloud Drive 偶尔存在同步延迟。如果你刚在 iPhone 上改了某条覆写，不到十秒又在 Mac 上打开同一个文件保存，很容易触发文件冲突，生成 `xxx 2.stoverride` 的副本导致规则重复加载。养成习惯——改覆写都在 Mac 上改完保存，手机端只负责点开关和切节点。
2. **注意 macOS 端「系统代理」与「TUN 虚拟网卡」的区别**：在 Mac 上跑 Stash 时，浏览器流量走系统代理（HTTP/SOCKS5）就能通，但终端里的 `git`、`curl`、`brew`、`docker` 或部分 Electron 应用默认不吃系统代理。如果你需要全机接管，记得在 macOS Stash 里开启 **TUN 模式（虚拟网卡）**；关于两种接管方式的底层差异与性能影响，可以对照阅读 [TUN 虚拟网卡与系统代理的区别](/guides/tun-vs-system-proxy/)。顺带提醒一句，同一台 Mac 上千万不要同时开启 Stash 的 TUN 模式和 Clash Verge Rev / sing-box 的 TUN 模式，两个虚拟网卡抢占默认路由表，轻则断网重则路由死循环。
3. **把 Mac 上的 Stash 当作局域网代理网关**：家里如果有 PS5、Nintendo Switch、未装代理的测试机或智能电视，不需要折腾软路由也能临时借道 Mac 的 Stash。只需在覆写里加上 `allow-lan: true` 并固定端口（例如 `mixed-port: 7890`），确认 macOS 防火墙放行 Stash 传入连接，然后在游戏机或测试机的 Wi-Fi 设置里填入 Mac 的局域网 IP 和 `7890` 端口，流量就能直接走 Mac 上的 Clash 分流规则出去。
4. **Apple TV（tvOS）端配合**：如果你家里用 Apple TV 看海外流媒体，Stash for tvOS 支持直接从同账号 iCloud 拉取你在手机端整理好的配置文件和覆写，连遥控器打字输订阅链接的痛苦都省了。

### 用好 Stash 的可视化磁贴（Tile）面板

打开 Stash 首页，除了实时网速曲线和节点策略组，最显眼的就是可以自由排版的 **Tile 磁贴**。社区里有很多开源的磁贴覆写，能把你最关心的信息直接铺在首页：
- **出口 IP 与纯净度磁贴**：实时显示当前主力节点的落地 IP、ASN 运营商、国家地区，方便你一眼核实节点有没有发生漂移；
- **流媒体与 AI 解锁检测磁贴**：点一下即可探测当前节点能否打开 Netflix 非自制剧、Disney+、YouTube 地区以及 ChatGPT/Claude 可用状态；
- **机场流量与到期提醒磁贴**：读取订阅响应头里的 `subscription-userinfo`，把本月已用流量、剩余额度、距离下次重置还有几天清清楚楚挂在首页。

不过磁贴也有个小讲究：别把刷新频率设得太激进，也别一次往首页塞十几个外部探测脚本。尤其是流媒体和 AI 检测类磁贴，每次刷新都会向目标站点发测试请求，改成「仅手动点击时刷新」既省后台电量，又能避免频繁探测把干净 IP 刷出风控。

---

## 第四步：Fake-IP DNS 优化与网络性能调校

同样连着高速节点，为什么有人点开链接瞬间渲染，有人却要先卡一两秒「正在解析主机」？在 Stash 里，九成原因是 `dns` 区块没配顺。

### 为什么 Stash 强烈推荐 `enhanced-mode: fake-ip`？

传统的 `redir-host` 模式在收到 App 的域名请求时，客户端必须先向远端 DNS 发一次查询、等真实 IP 返回来、再拿着 IP 去匹配规则、最后决定直连还是代理。这一来一回，哪怕网络再好也要白白多花几十到上百毫秒，还容易遭遇本地运营商的 DNS 污染。

开启 **`fake-ip`** 后，流程彻底变了：App 刚发起域名解析，Stash 毫秒级直接塞给它一个保留段的虚拟 IP（默认 `198.18.0.1/16`），App 立刻开始建立连接；Stash 拦截连接后，通过内存映射表还原出真实域名：
- 命中 `DIRECT` 的国内域名，才由本地低延迟国内 DNS 解析并直连；
- 命中代理策略组的海外域名，直接把域名原封不动打包发给远端机场节点，让节点在海外做真实解析。

这样既把首屏解析耗时压到了接近零，又从根源上杜绝了本地 DNS 污染。

### 一份可直接叠加的 DNS 优化覆写

如果你的机场下发的 YAML 里 DNS 配得太粗糙（比如漏了 `fake-ip-filter` 或者 `nameserver` 填了一堆慢吞吞的公共 DNS），直接套用下面这份独立 DNS 覆写即可：

```yaml
name: DNS 与 Fake-IP 稳态优化
desc: 加快国内域名解析速度，防止 NTP、Apple 服务与局域网设备受 Fake-IP 干扰

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://223.5.5.5/dns-query
    - https://doh.pub/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "time.*.com"
    - "time.*.gov"
    - "time.*.edu.cn"
    - "ntp.*.com"
    - "*.ntp.org.cn"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "WORKGROUP"
```

这里面最容易被忽视的是 **`fake-ip-filter`**。像局域网里的 NAS、打印机（`*.lan`、`*.local`）、系统自动对时服务器（`ntp.*`、`time.*`）、微信/QQ 本地快捷登录探测接口（`localhost.ptlogin2.qq.com`）以及游戏联机用的 STUN 打洞服务，它们必须拿到真实 IP 才能工作，一旦给它们发了 `198.18.x.x` 的假地址，就会出现系统时间同步失败、连不上家里路由后台或者微信扫码登录转圈。把它们放进 `fake-ip-filter` 里，Stash 遇到这些域名时会自动绕过虚拟 IP，返回真实解析结果。想进一步排查复杂 DNS 故障，可以看 [代理 DNS 故障排查指南](/guides/dns-troubleshooting/)。

### 善用 Stash 可视化「请求」面板做真凭实据的排障

Stash 首页自带的「请求」日志面板比很多客户端都直观：每条连接都会标出**耗时、命中的具体规则、最终走的节点、上传下载字节数以及 DNS 解析用时**。当你觉得某个网页或 App 卡顿时，别盲猜节点坏了，切回 Stash 点开「请求」搜一下这个 App 的域名：
- 如果看到大量国内域名被送进了 `PROXY` 组，说明直连规则漏了，加一条 `DOMAIN-SUFFIX,xxx,DIRECT` 覆写就好；
- 如果看到 DNS 耗时动辄 800ms 以上，说明当前网络环境下你的 DoH 上游不稳定，把 `nameserver` 换回纯 UDP `223.5.5.5` 或 `system` 立刻见效；
- 如果看到某个域名一秒发几十次请求且全部 `REJECT`，那是 App 的报错死循环，把那条拦截规则放宽或删掉，手机立刻不发烫。

---

## 第五步：按需连接与快捷指令，做到真正的「无感挂机」

日常用 iPhone 最烦的事情之一，就是在家连着已经配好软路由的 Wi-Fi 时忘了关手机代理（导致双层套娃、延迟翻倍、白耗手机电量），或者出了门切到 5G 忘了开代理（刷半天推特加载不出来才想起来去点开关）。

Stash 原生支持 iOS 的 **按需连接（On Demand）** 与 **快捷指令（Shortcuts）**，花两分钟配好就能彻底解放双手：

1. **配置 Wi-Fi 信任白名单**：进入 Stash 的「设置」→「按需连接」→ 打开开关，在规则里添加你家里（或公司已配透明代理）的 Wi-Fi 名称（SSID），动作设为 **「断开连接」**，其余网络（所有蜂窝数据与其他未知 Wi-Fi）设为 **「自动连接」**。从此只要一踏进家门连上自家 Wi-Fi，Stash 自动静默断开；一走出门切上 5G，几秒钟内自动恢复加密隧道。
2. **添加 iOS 桌面与锁屏小组件**：在 iPhone 桌面长按空白处添加 Stash 小组件，可以直接在桌面一眼看到当前连接状态、实时网速和今日流量，点一下就能快速启停。
3. **配合快捷指令自动切换策略组**：比如你平时把主力组放在延迟最低的香港节点，但打开 ChatGPT 或特定流媒体 App 时希望切到美国节点。除了靠分流规则自动分流外，你也可以在苹果「快捷指令 → 自动化」里新建「当打开某个 App 时 → 调用 Stash 切换指定策略组动作」，实现精细到单个应用的自动化控制。

---

## 第六步：Stash 与多机场订阅适配建议

Stash 对协议栈的覆盖非常全面——传统的 Shadowsocks、Trojan、VMess，加上新一代的 VLESS Reality、Hysteria2、TUIC 和 WireGuard 全部原生通吃；更重要的是，它完美支持 Clash 的 **`proxy-providers` 远程节点集**。这意味着你既可以单机场一键导入开箱即用，也可以把两家不同上游的机场通过 `proxy-providers` 聚合在同一份配置里，用「主力 + 备用」策略组实现断流自动切换。

结合 [梯子星球机场品牌库](/brands/) 收录的六家主流机场，它们均提供标准 Clash 订阅，导入 Stash 后可以直接识别完整策略组与分流规则。你可以按自己的预算周期和流量强度来挑主力与备用：

- **综合主力与轻量长驻首选**：如果你打算在 iPhone、iPad、Mac 上长期常驻 Stash，[光年梯](/brands/guangnianti/) 的基础月付 18 元即给到 120G，同时提供 89 元一年的限时年付小包（每月 50G），折算月成本非常克制，结账叠加优惠码 `GNT80` 很适合作为 Stash 的默认主力配置；若重度办公或影音需求更高，往上也有 220G、450G 等月付阶梯平滑承接。
- **需要大流量月付或「不限时流量包」做备用聚合**：在 Stash 里做双机场容灾时，备用线最怕「按月买但根本用不完、月底白白清零」。[极连云](/brands/jilianyun/) 除了 18 元/100G 到 122 元/1T 的完整月付档和 96 元/年（每月 60G）的限时年付外，还提供 399 元 600G 的不限时一次性流量包（用完为止），配合优惠码 `JLY888`，无论是单独当主力，还是放进 Stash 的备用配置文件里随用随扣，都非常合理。
- **按月灵活试水、看重中段流量性价比**：如果你偏好月付不绑定长周期，[快狸](/brands/kuaili/) 15 元 50G 起步、35 元灵狸档给到 250G（优惠码 `kl888`），适合每月 100G–250G 的中度多端用户；[速界](/brands/sujie/) 同样 15 元 50G 起步，25 元极速版给到 130G、一路阶梯排到 200 元 1T（优惠码 `sujie888`），五档划分工整，方便按月度实际用量随时升降档。
- **独立上游备选与大余量单包**：想给现有 Clash 配置增加一条独立上游做交叉分流，可以看看 25 元/100G 简洁起步的 [边缘节点](/brands/bianyuanjiedian/)（优惠码 `xk808`）；而如果平时多设备共享或高频看高码率视频、习惯每档多留一截流量余量，[可信云](/brands/kexinyun/) 从 15 元/60G、25 元/150G 一直覆盖到 200 元/1.2T 旗舰版（优惠码 `kxy80`），全系每档都比常规档多出 20% 左右余量，导入 Stash 同样省事。

一个小技巧：在 Stash 的「配置文件」列表里，你可以同时存放 2～3 份不同机场的订阅配置，平时只激活主力那份；如果遇到某家机场临时维护或晚高峰波动，直接点一下切换激活另一份配置，所有已启用的 `.stoverride` 覆写会自动无缝叠加到新配置上，一秒完成热切换，连规则都不用重配。

### 进阶玩法：用 `proxy-providers` 把两家机场融进同一份配置

如果你连手动切配置文件都嫌麻烦，想做到「一套策略组里同时看到两家机场的香港、日本、美国节点，主力挂了自动切备用」，就可以直接用 Clash 规范里的 **`proxy-providers`（远程节点提供者）** 机制。与其依赖机场给的固定模板，不如自己在 Mac 上写一份精简的本地主配置文件存进 iCloud，只负责定义策略组和规则骨架，把节点来源交给 `proxy-providers` 动态拉取：

```yaml
proxy-providers:
  MainAirport:
    url: "https://example.com/sub/main-clash"
    interval: 86400
    health-check:
      enable: true
      url: http://www.gstatic.com/generate_204
      interval: 600
  BackupAirport:
    url: "https://example.com/sub/backup-clash"
    interval: 172800
    health-check:
      enable: true
      url: http://www.gstatic.com/generate_204
      interval: 600

proxy-groups:
  - name: "🚀 节点选择"
    type: select
    proxies:
      - "♻️ 主备故障转移"
      - "🇭🇰 香港聚合"
      - "🇯🇵 日本聚合"
      - "🇺🇸 美国聚合"
  - name: "♻️ 主备故障转移"
    type: fallback
    use:
      - MainAirport
      - BackupAirport
    url: http://www.gstatic.com/generate_204
    interval: 600
  - name: "🇭🇰 香港聚合"
    type: url-test
    use:
      - MainAirport
      - BackupAirport
    filter: "(?i)(港|HK|Hong)"
    tolerance: 60
```

这套写法的舒服之处在于彻底拿回了主导权：机场只管供线路，你怎么分地区、怎么给主力线和备用线排优先级、怎么屏蔽 UDP 443（QUIC）流量，全按你自己的习惯来。

顺手提一个非常实用的排障细节——**为什么要偶尔关注 QUIC（UDP 443）流量？** 如今 YouTube、Chrome 和不少移动端 App 默认优先走基于 UDP 的 HTTP/3（QUIC）协议。如果你的主力机场节点本身对 UDP 转发支持一般，或者晚高峰运营商对 UDP 做了严格限速（QoS），就会出现「网页打得开、视频却一直黑屏转圈或画质锁在 480P」的怪现象。在 Stash 里遇到这种情况，只需在覆写 `rules` 顶部临时加一条 `AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`，强迫客户端优雅降级回 TCP（HTTP/2）传输，很多莫名其妙的视频卡顿和断流立刻就治好了。

---

## 绕不开的 iOS 内存墙与高频排障清单

无论 Stash 界面多漂亮，在 iOS 上跑起来依然要遵守苹果系统对 Network Extension 进程约 50MB 的内存硬红线。把下面这几条常见故障和减负原则记在心里，日常几乎不会掉链子：

1. **导入订阅提示 YAML 解析失败或格式错误**：首先确认你在机场后台复制的是 **Clash 订阅链接**，而不是 Base64 通用订阅或 Shadowrocket 链接；如果浏览器里都打不开这个订阅链接，说明当前宽带拦截了机场订阅域名，切换 5G 蜂窝网络或借助已有备用代理拉取即可。具体排查步骤也可参考 [机场订阅更新失败排查](/guides/subscription-update-failed/)。
2. **用着用着右上角 VPN 图标突然消失（后台闪退）**：九成是触发了 iOS 50MB 内存墙。点开 Stash 首页的「内存占用」监控看一眼——如果常态就已经飙到 35MB～45MB，赶紧去「覆写」里排查有没有叠加了多个动辄数万行的去广告 `rule-providers`，或者同时引入了庞大的 `GEOIP`/`GEOSITE` 全量数据库。只保留机场自带分流 + 1 份精简去广告覆写，把常态内存压在 20MB～25MB 以下，连续稳挂一两周毫无压力。
3. **节点测速全红超时，但节点其实能连**：检查配置文件里的测速链接（默认多为 `http://www.gstatic.com/generate_204`）是不是在当前环境下异常，顺手核对一下 iPhone 的「设置 → 通用 → 日期与时间」是否开启了自动设置（系统时间误差超过 90 秒会导致 VMess、Trojan、TLS 握手直接被拒）。
4. **开启 Stash 后 Apple 推送延迟、iCloud 照片同步卡住、国内 App 变慢**：先确认首页运行模式是 **「规则模式（Rule）」** 而不是「全局模式（Global）」（两种模式的具体区别见 [代理规则、全局与直连模式区别](/guides/rule-global-direct/)）；然后去「请求」面板搜一下卡顿 App 的域名，看是不是被误判送去了海外节点，或者因为 `dns` 区块没配好国内 `nameserver` 导致 CDN 绕路。
5. **同时启用了多个覆写，规则打架怎么办？**：在 Stash 的「覆写」页面，你可以长按拖动覆写条目的上下顺序。尽量把「通用 DNS 优化」「节点清洗脚本」「自定义业务分流」拆分成职责单一的小覆写，不要把所有东西糊在一个几百行的大文件里；出了问题逐个关掉开关二分排查，十秒钟就能揪出惹祸的那一条。
6. **明明切了新节点，网页或 App 怎么还卡在旧节点的地区或报错？**：这是长连接缓存导致的典型假象。像 Telegram、Discord、ChatGPT 网页端或流媒体 App 都会维持持久的 TCP/WebSocket 长连接；你在 Stash 里切换了策略组节点，**只对之后新建的连接生效**，已经建立好的旧连接还会继续吊在原来的节点上，直到自然超时断开。解决办法很简单：在 Stash 的「连接」页面点击右上角的「断开全部连接」（或者直接把总开关关掉再打开），强制所有 App 重新握手，新节点的地区和出口 IP 瞬间就会生效。
7. **从 Wi-Fi 走出门切到 5G，偶发前十几秒彻底没网**：手机在蜂窝网络与无线局域网瞬间切换时，底层出口网卡和本地 DNS 都会变化，个别老旧连接会出现半开僵死状态。除了前面提到的配合「按需连接」自动启停外，建议把 Stash 更新到较新版本，并在遇到切换僵死时下拉刷新或重连一次隧道；如果你开启了 `fake-ip`，确认没有把运营商的认证域名（如校园网/酒店 Wi-Fi 弹出的 Captive Portal 登录页域名）误送进代理组，否则连公共 Wi-Fi 时连认证弹窗都弹不出来。

---

## 订阅安全与长期维护的三条小习惯

工具配得再顺手，日常维护的安全底线也不能松：

1. **尽量别把自己的机场订阅链接丢进陌生在线订阅转换网站**：订阅 URL 里带着你的账号专属 Token，一旦交给第三方不明站点转换，对方服务端日志里就完整留存了你的订阅地址，轻则流量被偷跑，重则节点列表被爬去滥用。用 Stash 最大的安全红利之一，就是你完全可以**直接导入原汁原味的 Clash 订阅，所有二次加工全部在手机本地通过 `.stoverride` 覆写完成**，订阅链接从始至终不经过任何第三者之手。
2. **订阅链接疑似泄露时第一时间重置**：如果不小心把带链接的截图或配置文件发到了公开群里，立刻登录机场后台点击「重置订阅链接」，旧链接瞬间作废，再把新链接更新进 Stash 即可。
3. **备份好外区 Apple ID 与已购状态**：Stash 属于非中国大陆区 App Store 买断制应用（iOS/iPadOS 与 macOS 各自独立授权或按官方商店政策购买）。日常登录自己常用的外区账号下载和更新，千万不要去网上借用公共共享 Apple ID 在手机系统设置里登录 iCloud，否则存在锁机风险；只应在 App Store 商店内单独登录自己的个人外区账号完成安装与版本升级。

---

如果你更追求极致的低内存占用、全平台（含 Android、Windows、Linux 与 OpenWrt 软路由）统一内核，或者想深入探索下一代 `.srs` 二进制规则集架构，可以接着阅读 [sing-box 机场客户端完整指南](/clients/sing-box/)；如果还在纠结苹果端几款客户端之间怎么选，也可以回到 [iOS 机场客户端选择指南](/clients/ios/) 做一次横向对照。
