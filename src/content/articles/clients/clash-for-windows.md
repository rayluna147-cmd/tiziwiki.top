---
permalink: "clients/clash-for-windows"
title: "Clash for Windows历史版本与替代客户端指南"
seoTitle: "Clash for Windows历史版本与替代客户端指南 - 梯子星球"
description: "客观说明 Clash for Windows（CFW）自 2023 年底停更归档的现状与安全风险，提供向 Clash Verge Rev、Mihomo Party、v2rayN 及 sing-box 的安全迁移方案。"
category: "clients"
tags:
  - "Clash for Windows"
  - "CFW停更"
  - "替代客户端"
  - "迁移指南"
  - "客户端安全"
keywords:
  - "Clash for Windows机场"
  - "Clash for Windows停更"
  - "CFW替代客户端"
  - "Clash for Windows还能用吗"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "Clash for Windows（简称 CFW）已于 2023 年 11 月正式停止维护并清空官方仓库，目前不存在任何官方发布的所谓「2026 最新版」。继续寻找来路不明的第三方安装包不仅存在严重的木马与后门风险，其内置的旧版内核也无法兼容 VLESS Reality、Hysteria2 等现代机场协议。建议所有桌面用户尽快安全迁移至持续维护的开源替代方案：Clash 生态首选 Clash Verge Rev 或 Mihomo Party，多内核体系可选 v2rayN 或 sing-box。"
featured: false
faqs:
  - question: "Clash for Windows 现在还能继续用吗？"
    answer: "如果你的电脑上原本就安装了官方最后发布的正版归档版本，且所用机场仍仅使用传统 Shadowsocks、VMess 或 Trojan 协议，它短期内仍可能运行。但由于软件和底层 Electron 框架长期缺乏安全更新，且不支持新一代抗干扰协议，梯子星球强烈不建议继续作为主力工具使用。"
  - question: "网上搜到的「Clash for Windows 2026 最新汉化版」可信吗？"
    answer: "极不可信。CFW 原作者早已永久停止该项目开发，搜索引擎或第三方下载站中打着「最新官网」「破解汉化最新版」旗号的安装包，绝大多数属于仿冒钓鱼站点或被二次打包植入恶意程序的危险文件，切勿下载运行。"
  - question: "从 Clash for Windows 迁移到 Clash Verge Rev 需要重新买机场吗？"
    answer: "不需要。你只需从机场后台复制原有的 Clash 订阅链接，直接导入到 Clash Verge Rev 或 Mihomo Party 中即可无缝使用，甚至能自动解锁此前 CFW 旧内核无法识别的 VLESS Reality 和 Hysteria2 等高速节点。"
  - question: "以前在 CFW 里写的 Mixin 或 Parsers 规则还能在替代客户端用吗？"
    answer: "核心思路完全通用，但语法载体有所变化。在 Clash Verge Rev 中，CFW 的 Mixin/Parsers 对应为「全局扩展配置（YAML Merge）」和「扩展脚本（JavaScript Script）」，只需将自定义规则段落迁移至对应的覆写文件中即可。"
  - question: "卸载 Clash for Windows 时需要注意什么？"
    answer: "卸载前务必先在 CFW 界面中关闭「System Proxy（系统代理）」「TUN Mode」以及「Start with Windows（开机自启）」，并卸载其 Service Mode 服务，避免卸载后系统代理端口残留导致浏览器无法正常上网。"
references:
  - title: "Clash Verge Rev 官方开源仓库"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
    note: "当前最主流的 CFW 开源替代客户端，基于 Tauri 与 Mihomo 内核。"
  - title: "v2rayN 官方开源仓库"
    url: "https://github.com/2dust/v2rayN"
    note: "支持 Xray、sing-box 与 Mihomo 多内核的跨平台客户端。"
  - title: "梯子星球 Clash 生态总览"
    url: "/clients/clash/"
    note: "了解 Clash 体系在 Mihomo 时代的完整演进。"
relatedPermalinks:
  - "clients/clash-verge-rev"
  - "clients/clash-meta"
  - "clients/clash"
  - "clients/windows"
  - "clients/v2rayn"
  - "clients/sing-box"
---

如果你是在 2020 到 2023 年之间接触科学上网的，那你大概率对那只蓝白配色的小猫咪图标再熟悉不过了。在很长一段时间内，**Clash for Windows（简称 CFW）** 几乎是 Windows 乃至 macOS 桌面用户使用机场订阅的默认答案，甚至连很多机场后台的「一键导入」按钮都直接写着 `clash://install-config`，默认指向的就是它。

但现实必须先说透：**Clash for Windows 已于 2023 年 11 月正式停止维护并清空了官方 GitHub 仓库**。从那个时间点往后，原作者再也没有发布过任何更新、补丁或汉化版本。市面上任何打着「Clash for Windows 2025/2026 最新官方版」「永久免费破解汉化版」旗号的下载页，背后都不是原作者。

不少老用户心里其实有个纠结：「我电脑上这个 CFW 还能打开、还能连上节点，为什么一定要折腾换软件？」也有新用户因为搜到了几年前的图文教程，稀里糊涂到处找 CFW 安装包，结果差点把剪贴板劫持木马请进电脑。梯子星球写这篇指南，就是想把 CFW 停更后的真实处境、继续硬撑会踩到哪些具体坑，以及如何零翻车迁移到现代开源客户端的完整实操步骤，一次讲清楚。

---

## 一、先把底线讲明白：CFW 停更之后，到底发生了什么？

很多刚搜到这个名字的朋友以为「停更」只是意味着「不再出新功能」，就像某些老版记事本软件一样还能凑合用十年。但在代理客户端这个领域，停更两三年以上带来的后果要严峻得多。

### 1. 官方渠道归零，搜索引擎沦为仿冒重灾区

CFW 原作者删库归档后，原本排名靠前的 GitHub Release 页面直接变成了 404。搜索需求还在，但正版入口没了，结果就是大量 SEO 仿冒站在过去两年里迅速占领了搜索结果前列。

这些站点通常长得非常逼真：套用开源项目的文档排版，挂着「Clash for Windows 中文官网」「高速直连下载」的标题，甚至还会贴心地提供「免安装绿色汉化版」。你一旦把这种来源不明的 `.exe` 装进系统，轻则被塞进静默弹窗和浏览器主页劫持，重则遭遇加密货币钱包地址替换、浏览器 Cookie 窃取或键盘记录。代理客户端本身就拥有接管全机流量的高权限，很多用户为了开 TUN 还会习惯性点「以管理员身份运行」——把来路不明的二进制文件放到管理员权限下跑，无异于把家门钥匙直接交出去。

### 2. 底层 Electron 与 Chromium 早已过期，存在明牌漏洞

很多人忘了，CFW 本质上是一个套着 Electron 壳子的桌面应用，里面打包了完整的旧版 Chromium 和 Node.js 运行时。停更之前，CFW 的最后一个公开版本是 `0.20.39`，它内置的 Electron 版本停留在 2023 年的构建线。

这带来的不仅是日常开机后常驻 200MB～350MB 内存的臃肿问题，更麻烦的是安全和稳定性：
- 过去这两年里，Chromium 和 V8 引擎修复了大量高危远程代码执行与内存越界漏洞，CFW 永远不可能收到这些补丁；
- 更要命的是 CFW 曾在历史上出现过通过恶意配置或本地控制端口（RESTful API）触发的跨站/本地提权隐患，后续虽然修过一轮，但没人维护的代码库就像一栋断了物业的老楼，出了新裂缝没人会来补；
- 随着 Windows 11 不断推送年度大版本更新（如 24H2 及后续版本），旧版 WinTun 驱动和旧版 Electron 在高分屏缩放、休眠唤醒断网、托盘图标假死等小毛病上越来越频繁。

### 3. 协议生态彻底脱节：你买的现代机场，CFW 根本吃不下

这其实是对日常体验冲击最直接的一点。CFW 停更前默认捆绑的是老版 Clash Premium 内核（闭源核心），而 2024 年之后，主流机场的技术栈已经全面转向 **Mihomo（原 Clash.Meta）** 和 **sing-box** 生态。

具体表现为：当你把一家现代机场的订阅链接粘贴进老版 CFW 时，经常会遇到下面几种让人抓狂的状况：
- **直接报错无法下载或解析**：配置文件里只要出现了 `vless`、`reality-opts`、`hysteria2`、`tuic`、`client-fingerprint`、`flow: xtls-rprx-vision` 或者新版 `rule-providers` 语法，老版内核直接甩出一串 `yaml: unmarshal errors` 或 `unsupported proxy type`；
- **能导入，但节点少了一大半**：机场后端为了兼容老客户端，通过 User-Agent 识别出你是老版 CFW 后，被迫把 VLESS Reality 和 Hysteria2 节点全部过滤掉，只下发几条老旧的 Shadowsocks 或 VMess 节点。你花着同样的钱，却用不上晚高峰最稳的那批线路；
- **流媒体与 AI 工具分流失效**：新版 Mihomo 广泛使用的 `GEOSITE` 规则和二进制 `MRS` 规则集，老版 CFW 一概不认，导致 ChatGPT、Claude 或部分海外研发工具莫名其妙走直连被拦截。

有些人曾经折腾过「给 CFW 手动替换 Meta 内核」的野路子：把 `clash-win64.exe` 换成下载来的 `mihomo.exe`。这招在 2023 年底刚停更时确实应急过一阵，但现在已经彻底过时了——不仅前端 UI 根本不支持新版 Mihomo 的新参数（比如新式 DNS 策略、Sniffer 细粒度开关、新版 TUN 栈参数），每次你想调个设置还得手改底层文件，维护成本比直接换一个现代客户端高得多。

---

## 二、怎么判断自己电脑上的 CFW 安不安全？旧版还要留着吗？

如果你电脑里现在正躺着一个 CFW，不妨花两分钟做个快速体检：

1. **回想安装来源**：如果是 2023 年 11 月之前你亲自从原 GitHub 仓库下载的 `0.20.39`（或更早版本），并且从未安装过第三方所谓的「汉化补丁包」，那它本身大概率是干净的归档程序，不必过度恐慌，但依然建议择机迁移；
2. **检查是不是第三方魔改汉化版**：如果是 2024 年之后才通过搜索引擎、网盘链接或某些不知名的「下载站」装上的，尤其是安装包体积异常、或者启动时带有来路不明的「中文增强版」字样，建议立刻断网卸载，并用 Windows Defender 做一次全盘扫描，同时修改重要网站的登录密码；
3. **检查后台连接与端口**：打开 CFW 的 `Connections` 页面或系统资源监视器，看看有没有你自己完全没访问过的陌生境外 IP 持续产生心跳流量，或者检查外部控制端口 `9090` 是否被错误地绑定到了 `0.0.0.0`（公网/局域网暴露）且未设置 `secret` 密钥。

一句话总结现在的正确态度：**不必妖魔化你自己早年留存的正版旧包，但也绝不要再给它续命，更不要去网上新找 CFW 安装包。** 替代客户端如今已经非常成熟，迁移过程顺利的话十分钟就能搞定，而且内存占用通常只有 CFW 的三分之一。

---

## 三、四大安全替代客户端横向深度对比

很多人迟迟不肯换掉 CFW，说白了是怕「换个软件又要重新学一遍」。其实完全多虑了——现在的开源替代品，界面逻辑大多就是照着 CFW 的好习惯进化出来的，甚至比当年的 CFW 更顺手。

下面这四款是目前桌面端活跃维护、口碑最稳的开源替代方案：

| 替代客户端 | 底层内核 | 支持平台 | 从 CFW 迁移难度 | 内存占用体感 | 核心优势与最适合哪类人 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Clash Verge Rev](/clients/clash-verge-rev/)** | Mihomo (原 Clash.Meta) | Windows / macOS / Linux | 极低 | 低（Tauri 架构，常驻约 40-80MB） | 社区最活跃的桌面端首选，界面干净，完整承接 Clash 订阅、Service Mode TUN、全局覆写与 JS 脚本 |
| **Mihomo Party** | Mihomo | Windows / macOS / Linux | 极低 | 中（Electron，但持续跟随新版优化） | 界面现代，把覆写、DNS、子配置、WebDAV 同步、内核切换全做成了可视化开关，适合爱折腾又不想手写 YAML 的人 |
| **[v2rayN](/clients/v2rayn/)** | Xray / sing-box / Mihomo | Windows / macOS / Linux | 低 | 低～中（.NET + Avalonia UI） | 老牌多内核调度工具，V2Ray 通用订阅和 Clash 节点都能吃，适合习惯节点列表+快捷测速的开发者 |
| **[sing-box](/clients/sing-box/)** | sing-box | 全平台（桌面/移动/软路由） | 中 | 极低（纯 Go 二进制） | 统一 JSON 配置与 `.srs` 二进制规则集，适合想手机、电脑、Linux 服务器全端一套配置打通的进阶玩家 |

### 到底怎么选？给你三条最省脑子的决策线

- **90% 的原 CFW 用户，闭眼选 [Clash Verge Rev](/clients/clash-verge-rev/)**：左侧菜单栏（代理、订阅、连接、规则、日志、设置）的排布逻辑和 CFW 高度神似，你打开三分钟就知道每个按钮在哪。最香的是它用 Rust + Tauri 取代了笨重的 Electron，后台开一天内存纹丝不动，风扇也不会莫名其妙起飞。
- **平时爱调 DNS、喜欢全图形化配置、或者习惯多设备 WebDAV 同步的，选 Mihomo Party**：它在功能粒度上比 Verge Rev 放得更开，比如想单独给某个订阅挂载覆写规则、或者一键切换 Mihomo Alpha 测试内核，点几下鼠标就能完成。
- **手里既有 Clash 机场，又有自建 VLESS Reality 节点或传统 V2Ray 订阅的，选 [v2rayN](/clients/v2rayn/)**：它的多内核切换机制非常灵活，不需要你为了一个自建节点专门去手写 Clash YAML 片段。至于 **[sing-box](/clients/sing-box/)**，更推荐给有明确全平台统一架构需求、或者已经熟悉 JSON 配置的进阶用户。

---

## 四、从 Clash for Windows 零翻车迁移的四步完整实操

我见过太多人迁移时翻车，症状千奇百怪：新客户端装好了却死活打不开网页；或者新软件一开 TUN 就和旧驱动打架导致蓝屏断网；再或者卸载完 CFW 之后，连百度、微信都登不上了。

这些坑几乎全都是因为**没有按顺序清理旧状态**。请严格按照下面这四个步骤推进，全程不需要重启电脑也能干干净净切过去。

### 第一步：先备份，别急着点卸载

在动卸载按钮之前，先花两分钟把三样东西拎出来：

1. **重新确认机场订阅链接**：登录你正在用的机场官网后台，复制一份最新的 Clash / Mihomo 订阅链接。不要偷懒直接去 CFW 的本地缓存文件夹里抠旧的 `.yaml` 节点文件——很多机场早已在服务端升级了节点协议，重新拉一次最新订阅，你换完新客户端后往往会多出一批原本看不到的高速节点。
2. **导出自定义的 Mixin / Parsers 规则**：如果你以前在 CFW 的 `Settings → Profiles → Mixin` 或者 `Parsers` 里自己写过公司内网直连域名、广告屏蔽或者指定 AI 网站走美国节点的规则，把里面的代码全文复制到一个新建的 `.txt` 文件里存好。如果以前从没碰过 Mixin 和 Parsers，这一步直接跳过。
3. **记下你的本地代理端口（如果你配过 Git / IDE / SwitchyOmega）**：CFW 默认混合端口是 `7890`，而 Clash Verge Rev 默认是 `7897`。如果你在终端的 `.gitconfig`、VS Code 设置或者浏览器插件里写死过 `127.0.0.1:7890`，记下来，等会儿装好新客户端把端口改成 `7890`，就能免去到处改配置表的麻烦。

### 第二步：安全停用并彻底清理 CFW（最关键的一步）

千万不要在开着代理或 TUN 的状态下直接去「添加或删除程序」里卸载 CFW！一旦你这么干，Windows 注册表里的系统代理开关（`ProxyEnable`）和虚拟网卡服务会残留在系统里，卸载完瞬间全机断网。

正确的清理顺序如下：

1. 打开 CFW 主界面，进入 `General` 页面：
   - 取消勾选 **System Proxy（系统代理）**；
   - 取消勾选 **TUN Mode（如果开着的话）**；
   - 取消勾选 **Start with Windows（开机自启）**。
2. 紧接着看 `General` 里的 **Service Mode**：如果右侧地球图标是绿色的，点击旁边的 `Manage` → 点击 **Uninstall**，等待它卸载完后台服务（图标变灰）。如果不卸这个服务，后续装 Clash Verge Rev 的服务模式时极容易发生驱动冲突。
3. 在系统托盘右键 CFW 图标，点击 **Quit** 彻底退出程序。打开任务管理器（`Ctrl + Shift + Esc`），检查详细信息里是否还有 `Clash for Windows.exe` 或 `clash-win64.exe` 残留，有的话直接结束任务。
4. 通过 Windows「设置 → 应用 → 已安装的应用」正常卸载 CFW；如果你当初用的是绿色免安装压缩包，直接删除对应文件夹即可。
5. **做一次直连体检**：打开浏览器访问一个国内常用网站（比如知乎或 B 站）。如果页面直接提示「代理服务器出现问题」或 `ERR_PROXY_CONNECTION_FAILED`，说明系统代理没关干净——按 `Win + I` 打开 Windows 设置 →「网络和 Internet」→「代理」→ 找到「手动设置代理」，把「使用代理服务器」的开关拨回**关闭**并保存。
6. **清理旧残留配置目录（可选）**：确认所有规则都已备份后，可以打开文件资源管理器输入 `%USERPROFILE%\.config\clash`，把这个旧目录删掉或改名备份，省得以后混淆。

### 第三步：安装替代客户端并导入订阅

这里以最主流的 **[Clash Verge Rev](/clients/clash-verge-rev/)** 为例（详细图文和进阶调优也可以对照站内专篇）：

1. 前往官方 GitHub Releases 页面，Windows 64 位常规电脑下载 `Clash.Verge_x.x.x_x64-setup.exe`（如果你是 ARM64 笔记本，则下载 `arm64-setup.exe`）。
2. 双击安装。建议安装路径保持默认或选择不含中文字符的路径，避免个别脚本读写路径出错。
3. 启动 Clash Verge Rev，在左侧进入 **「订阅（Profiles）」** 页面：
   - 将第一步复制的机场最新 Clash 订阅链接粘贴到顶部输入框，点击 **「导入」**；
   - 如果你的本地网络对机场订阅域名有干扰导致导入超时，可以在机场后台换一个备用订阅域名，或者先临时连手机热点拉取一次订阅。
4. 订阅卡片出现并高亮选中后，切换到左侧 **「代理（Proxies）」** 页面：
   - 确认顶部模式处于 **「规则（Rule）」**；
   - 点一下策略组右侧的延迟测试图标，看看节点有没有正常返回延迟数值。
5. 切回左侧 **「设置（Settings）」**：
   - 日常只用来逛网页、查资料，直接打开 **「系统代理（System Proxy）」** 即可；
   - 需要让终端命令行、桌面版 AI 客户端、Steam/游戏或 Docker 全部稳定走代理，先在设置里点击安装 **「服务模式（Service Mode）」**，看到状态变成运行中后，打开 **「虚拟网卡模式（Tun Mode）」**（开了 TUN 之后，系统代理通常可以关掉，避免流量绕双重代理）。
6. 如果你第一步记下了原本的 `7890` 端口，在「设置 → Clash 设置 → 端口设置」里把混合端口从默认的 `7897` 改成 `7890`，这样你以前配过的 Git、pip、浏览器插件全部无缝复活。

### 第四步：把以前 CFW 的 Mixin 和 Parsers 规则优雅迁过来

这是老玩家最关心的环节。以前在 CFW 里，大家习惯用 **Mixin** 往配置里注入 DNS 或自定义规则，或者用 **Parsers** 在每次更新订阅时自动改写 YAML。换到 Clash Verge Rev 之后，这两个概念对应得非常工整：

- **CFW 的 Mixin / 静态 YAML 注入** → 对应 Clash Verge Rev 的 **「全局扩展配置（Merge）」**
- **CFW 的 Parsers（JS 预处理脚本）** → 对应 Clash Verge Rev 的 **「全局扩展脚本（Script）」**

#### 场景 A：把常用的自定义直连/代理规则迁到 Merge

在 Clash Verge Rev 的「订阅」页面，右键（或点击编辑图标）打开 **「全局扩展配置（Merge）」**，你可以直接用 `prepend-rules`（在订阅原有规则的最前面插入）来写自己的私有规则。这样即便机场订阅每天自动更新，你的规则也永远排在最前面、不会被冲掉：

```yaml
prepend-rules:
  # 公司内网或私有域名强制直连
  - DOMAIN-SUFFIX,corp.example.internal,DIRECT
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  # 指定某个开发文档或工具站强制走指定策略组（注意策略组名字需与你的订阅一致）
  - DOMAIN-SUFFIX,openai.com,🚀 节点选择
  - DOMAIN-SUFFIX,anthropic.com,🚀 节点选择
  # 屏蔽某个烦人的软件遥测域名
  - DOMAIN-SUFFIX,telemetry.example.com,REJECT
```

**迁移避坑提醒**：
1. 注意上面示例里的 `🚀 节点选择`，必须替换成你当前机场订阅里真实存在的策略组名称（去「代理」页面看一眼组名，一字不差地填进去，包括前面的 Emoji 或空格），否则内核会报错 `proxy group not found`。
2. 以前在 CFW 的 Mixin 里需要把整段配置包在 `mixin:` 键下面，但在 Clash Verge Rev 的 Merge 文件里**不需要外层 `mixin:`**，直接从顶层写 `prepend-rules:`、`dns:` 或 `tun:` 即可。

#### 场景 B：把 CFW 的 Parsers 脚本迁到全局扩展脚本（Script）

如果你以前在 CFW 的 Parsers 里写过 JavaScript（比如自动把所有包含「实验性」字样的节点过滤掉，或者统一给每个代理组加上某个自定义规则），在 Clash Verge Rev 里只需要套一层 `function main(config)` 外壳即可。

对比一下写法差异：
- 老版 CFW Parsers 习惯使用 `module.exports.parse = (raw, { axios, yaml, notify, console }, { name, url, interval, selected }) => { ... }`，而且需要自己 `yaml.parse(raw)` 再 `yaml.stringify(obj)`；
- 新版 Clash Verge Rev 的扩展脚本直接把解析好的 `config` 对象传给你，改完直接 `return config` 就完事，清爽得多：

```javascript
function main(config) {
  // 1. 给配置前置插入自定义规则
  const customRules = [
    "DOMAIN-SUFFIX,github.com,🚀 节点选择",
    "DOMAIN-SUFFIX,mycompany.local,DIRECT"
  ];
  config.rules = [...customRules, ...(config.rules || [])];

  // 2. 自动清理掉常见机场的流量提示/官网信息占位节点（按需调整正则）
  const dropPattern = /剩余流量|套餐到期|官网|失联|重置/;
  if (Array.isArray(config.proxies)) {
    config.proxies = config.proxies.filter((p) => !dropPattern.test(p.name));
  }
  if (Array.isArray(config["proxy-groups"])) {
    for (const group of config["proxy-groups"]) {
      if (Array.isArray(group.proxies)) {
        group.proxies = group.proxies.filter((name) => !dropPattern.test(name));
      }
    }
  }

  return config;
}
```

写完保存后，如果在「订阅」页面看到扩展脚本没有报红叹号，切回「连接」和「规则」页面验证一下规则是否排到了最顶端，整套迁移就算彻底完工了。

---

## 五、进阶迁移细节：macOS 用户、DNS 机制变化与局域网共享

上面那套四步迁移主要围绕最常见的 Windows 桌面环境展开，但在实际换机过程中，有三类进阶场景特别容易让人卡壳，顺手在这里补齐。

### 1. 曾经在 macOS 上用 Clash for Windows 的用户怎么迁？

很多新手看到名字带「for Windows」以为它只跑在 Windows 上，其实当年 CFW 也发布过 macOS 版本（包括 Intel 和 Apple Silicon 芯片版），至今仍有不少 Mac 老用户的应用程序目录里躺着它。

在 macOS 上迁移的清理逻辑和 Windows 略有不同：
- 先在 CFW 界面取消勾选 `System Proxy` 和 `Start with macOS`，然后彻底退出应用；
- 打开 macOS「系统设置 → 网络 → 当前正在使用的 Wi-Fi 或以太网 → 详细信息 → 代理」，手动确认「网页代理（HTTP）」「安全网页代理（HTTPS）」「SOCKS 代理」三个开关都已经处于关闭状态；
- 如果当年在 CFW 里折腾过 macOS 端的 Enhanced Mode / TUN，最好去终端里顺手检查一下 `/Library/LaunchDaemons` 或 `~/.config/clash` 下有没有残留的提权 helper 进程，删干净之后再把应用本身拖进废纸篓；
- **macOS 替代首选**：开源免费路线首选 **[Clash Verge Rev](/clients/clash-verge-rev/)**（Apple Silicon 请务必下载 `aarch64.dmg`，别误下 `x64.dmg` 走 Rosetta 转译）或 **Mihomo Party**；如果你本来就有美区 Apple ID 且愿意为原生体验付费，也可以了解 [Mac 机场客户端选择指南](/clients/macos/) 里提到的 Stash 或 Surge。

### 2. 从老版 CFW 迁到 Mihomo 内核，DNS 和 FakeIP 的体验变化

不少老用户换完新客户端之后会发现一个微妙现象：在终端里 `ping google.com` 的时候，返回的 IP 变成了 `198.18.x.x`，以为自己配置写错了或者中了 DNS 劫持。

其实完全不是故障——这恰恰是现代 Mihomo 内核配合 TUN 模式默认启用 **FakeIP** 机制的正常表现。简单说，`198.18.0.0/15` 是 IANA 预留的基准测试网段，客户端在本地直接给你返回一个「虚拟占位 IP」，然后根据真实域名瞬间把流量交给对应的代理节点，省去了一来一回的真实海外 DNS 查询延迟，打开网页和切换节点的响应速度会明显快一截。

唯一需要注意的是：**部分公司内网 VPN、局域网 NAS 管理页或者某些老旧软件（比如微信内置浏览器偶发缓存、部分游戏反作弊组件）不喜欢 FakeIP。** 如果你遇到某个特定内网域名解析异常，完全不用关掉整个 FakeIP，只需要在全局扩展配置（Merge）里的 `dns.fake-ip-filter` 列表中把对应域名加进去，让它回退到真实 IP 解析即可：

```yaml
dns:
  fake-ip-filter:
    - "+.lan"
    - "+.local"
    - "+.corp.example.com"
    - "time.*.com"
    - "ntp.*.com"
```

### 3. 局域网共享（Allow LAN）与 WSL2 开发环境平滑衔接

很多在 CFW 里习惯开 `Allow LAN` 给手机、Switch、PS5 或者本机 WSL2 子系统共享代理的朋友，换到 Clash Verge Rev 后记得同步调整两处：
- 在 Clash Verge Rev 的「设置 → Clash 设置」中打开 **「允许局域网连接（Allow LAN）」**；
- Windows 首次弹窗询问「Windows Defender 防火墙是否允许 Clash Verge / Mihomo 访问网络」时，务必同时勾选 **专用网络**，否则同局域网下的手机或 WSL2 根本连不上你的宿主机端口；
- 如果你使用的是 Windows 11 较新版本的 WSL2，强烈建议在宿主机 `%USERPROFILE%\.wslconfig` 中开启 `networkingMode=mirrored`（镜像网络模式）和 `autoProxy=true`，这样连手动填宿主机局域网 IP 的麻烦都省了，Clash Verge Rev 开了系统代理或 TUN 之后，WSL2 里的 Linux 终端能直接共享网络。

### 4. 如何一眼识破仿冒下载站？（通用防坑习惯）

借着这次从 CFW 迁移的机会，顺手养成两个受益终身的客户端下载习惯，以后不管换什么代理工具都不会中招：
- **只认官方 GitHub Releases，不认搜索引擎前排的「中文官网」**：像 Clash Verge Rev、v2rayN、sing-box 这些正经开源项目，真正的安装包永远发布在 GitHub 仓库的 `Releases` 页面。凡是域名长得像 `clashforwindows-cn.com`、`clashverge-download.net` 这种蹭热度的独立站点，一律直接关掉；
- **警惕「绿色免配置内置节点版」**：任何开源代理客户端都只是「空壳工具」，本身绝对不内置节点、不卖套餐、不弹窗引流。只要你下的安装包一打开就自带所谓「免费高速节点」或者弹窗让你加群/买卡密，百分之百是被二次打包过的危险文件，立刻删掉别犹豫。

---

## 六、迁移完客户端，顺手检查一下你的机场订阅跟上时代了吗？

很多老用户换完 Clash Verge Rev 之后，第一次体验到了 Mihomo 内核的丝滑，但也顺带发现了一个尴尬的事实：自己用了两三年的老机场，面板里居然还只提供老旧的 Shadowsocks 订阅，甚至晚高峰丢包严重、新协议一个没有。

既然客户端已经升级到了支持 **Mihomo / VLESS Reality / Hysteria2** 的现代架构，如果你的旧订阅本来也快到期，或者想趁机配一条备用线路防失联，可以参考梯子星球 [机场品牌库](/brands/) 里原生兼容 Clash / Mihomo 现代订阅的六家主力品牌，按自己的实际月流量和预算习惯搭配：

- **日常主力兼长期省心**：[光年梯](/brands/guangnianti/) 的月付基础档 18 元给到 120G，更适合常驻轻中度桌面用户的是 89 元/年的限时年付小包（每月 50G），结算叠加优惠码 `GNT80` 之后日均成本非常低；如果你平时经常拉大镜像、看 4K 视频，也可以直接选它的 220G 或 450G 月付档。
- **全档位覆盖 + 不限时防失联兜底**：[极连云](/brands/jilianyun/) 的套餐跨度最全——月付从 18 元 100G 一路覆盖到 122 元 1T，年付有 96 元/年（每月 60G）的限时档；对桌面端老用户最实用的是它的 **399 元 600G 不限时一次性流量包**（月底不清零，用完为止），配合优惠码 `JLY888`，直接作为第二张订阅卡片塞进 Clash Verge Rev 里备用，主力万一临时维护，点一下就能无缝切过去。
- **偏爱按月灵活续费、看重中段流量密度**：不想一口气买年付的话，[快狸](/brands/kuaili/) 从 15 元 50G 起步，35 元灵狸档直接给到 250G 月流量，中段单价很扎实（优惠码 `kl888`）；[速界](/brands/sujie/) 同样 15 元 50G 起步，25 元极速版给到 130G，一路平滑分档到 1T（优惠码 `sujie888`），导入 Clash Verge Rev 或 Mihomo Party 后都能直接解析完整分组与剩余流量卡片。
- **跨上游双保险与宽裕余量**：想给主力搭配一家不同上游的交叉备选，[边缘节点](/brands/bianyuanjiedian/) 25 元/100G 起步（优惠码 `xk808`）是个干净的补充；要是你每个月总是卡在 50G 或 100G 边缘差那么十几 G，[可信云](/brands/kexinyun/) 从 15 元 60G、25 元 150G 到 200 元 1.2T，每一档都比同价位多留出大约 20% 的余量（优惠码 `kxy80`），在现代 Mihomo 客户端里同样开箱即用。

---

## 七、迁移过程中最常见的 9 个翻车现场与急救方案

哪怕步骤写得再细，每个人的 Windows 环境千差万别，实际动手时还是容易碰到几个典型拦路虎。下面这 9 个问题是我在社区里见得最多的，对号入座就能解：

### 1. 卸载 CFW 后，系统彻底断网（浏览器提示代理错误）
**原因**：卸载前没关 `System Proxy`，Windows 注册表 `HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings` 里的 `ProxyEnable` 依然是 `1`，指向了一个已经不存在的 `127.0.0.1:7890`。  
**解法**：打开 Windows「设置 → 网络和 Internet → 代理」，把「手动设置代理」彻底关闭。如果发现关掉后过几秒又自动弹回开启状态，说明后台还有残留代理进程或者某个浏览器扩展（如 SwitchyOmega）在接管代理，去任务管理器清进程、把浏览器插件切回「系统代理」或「直接连接」。

### 2. 新装 Clash Verge Rev 后，点击 `clash://` 一键导入依然拉起报错或无反应
**原因**：系统注册表里 `clash://` 这个 URL Protocol 协议处理器以前绑定给了 CFW 的旧路径，CFW 被删后路径失效了。  
**解法**：最直接的方法是别点一键导入，直接复制机场的订阅 URL，粘贴到 Clash Verge Rev 的订阅输入框手动导入；如果想恢复一键导入，在 Clash Verge Rev 设置里重新切换一次关联，或者直接用安装版覆盖安装一遍即可重写注册表协议关联。

### 3. 开启 TUN 模式报错，提示网卡创建失败或服务未运行
**原因**：多半是旧版 CFW 的 Service Mode 没卸干净，或者系统安全软件（某些国产杀软或火绒）拦截了虚拟网卡驱动 `wintun.dll` 的加载。  
**解法**：先打开 Windows 服务管理器（`Win + R` 输入 `services.msc`），检查列表里是否还有 `Clash Core Service` 之类的旧服务，若有则停止并禁用；接着在 Clash Verge Rev 里卸载再重装一次 Service Mode，并把软件安装目录加入杀毒软件白名单。

### 4. 导入机场订阅后，节点全部超时（Timeout），但手机用同一个机场正常
**原因**：排查三个地方——第一，**Windows 系统时间**误差超过 90 秒（VMess/VLESS/Trojan 对时间戳校验极其严格），去「设置 → 时间和语言」点一下「立即同步」；第二，检查是不是同时开着 Clash Verge Rev 的 TUN 和其他 VPN（比如公司内网 VPN、游戏加速器、Tailscale 等），虚拟网卡路由冲突了；第三，在订阅卡片的设置里勾选「使用系统代理更新」或者取消后再重新拉一次最新订阅，确保节点 IP 没过期。

### 5. 以前 CFW 里好好的，换了新客户端之后，部分国内网站变慢甚至走海外流量
**原因**：老版 CFW 习惯依赖机场下发的长长的域名列表，而新客户端里如果你不小心开了全局覆写覆盖了 `dns` 或 `rules`，或者误点了顶部模式里的 **「全局（Global）」**，国内流量就会绕一圈海外再回来。  
**解法**：先确认顶部代理模式处于 **「规则（Rule）」**；其次打开「连接（Connections）」页面，搜索那个变慢的国内域名，看它命中的是哪条规则。如果显示 `MATCH` 走代理，说明分流规则没覆盖到它，在全局扩展配置的 `prepend-rules` 里加一条 `DOMAIN-SUFFIX,xxx.com,DIRECT` 即可。

### 6. Git / npm / Python pip 在终端里不走代理，或者报 SSL 证书错误
**原因**：如果你只开了「系统代理」没开 TUN，PowerShell、CMD 和 WSL2 里的命令行工具默认不会自动读取系统代理（或者只读部分）。如果报错 `SSL_ERROR_SYSCALL` 或 `ProxyError`，通常是因为代理端口填错（比如新客户端换成了 `7897` 但环境变量还写着 `7890`）。  
**解法**：要么直接安装服务模式并开启 **TUN 模式**一劳永逸；要么把 Clash Verge Rev 的混合端口改回 `7890`，或者在终端更新 `HTTP_PROXY` / `HTTPS_PROXY` 指向 `http://127.0.0.1:7897`。

### 7. 从 CFW 换到 v2rayN 后，为什么导入 Clash 订阅看不到原来的策略组？
**原因**：v2rayN 的设计理念与 Clash 系不同。虽然新版 v2rayN 能解析 Clash YAML 里的节点，但它只提取节点信息，并不会套用 YAML 里的 `proxy-groups`（自动选择、流媒体分组等），而是统一由 v2rayN 自己的路由规则集（绕过大陆 / 黑名单 / 全局）来分流。  
**解法**：如果你非常依赖机场做好的精细化分组（比如 ChatGPT 自动走美国、Netflix 自动走新加坡、日常网页自动测速），那还是用 **Clash Verge Rev** 或 **Mihomo Party** 最顺手；如果你习惯自己挑一个主力节点跑全部海外流量，那 v2rayN 反而更清爽。

### 8. 换到 Mihomo Party 或 v2rayN 后，如何把机场订阅和配置同步到另一台电脑？
**原因**：不少从 CFW 过来的老用户以前习惯直接把 `.config/clash` 文件夹拷到 U 盘或网盘里做多机同步，换了新客户端后不知道配置文件藏在哪。  
**解法**：如果你用的是 **Mihomo Party**，它原生内置了 WebDAV 同步功能（支持坚果云、Nextcloud、自建 WebDAV 等），填好账号后一键就能把订阅链接、覆写脚本和偏好设置同步到家里和公司的电脑；如果你用的是 **Clash Verge Rev**，同样可以在「设置 → 备份与恢复」里配置 WebDAV 自动备份或导出本地压缩包。切记不要把包含机场订阅 URL 的配置文件直接推送到公开的 GitHub 仓库里，一旦订阅链接泄露，别人拿去白嫖流量会把你套餐直接刷空。

### 9. 为什么换完新客户端，有些软件（比如微信、QQ、网易云音乐）偶尔加载变慢？
**原因**：开启 TUN 模式接管全系统流量后，所有桌面程序的流量都会先过一遍虚拟网卡和分流规则。如果机场下发的规则集漏掉了某些国产客户端的 CDN 域名，或者你选的 `geoip` 数据库几个月没更新，国内 CDN 流量就可能被误判成海外流量绕了一圈。  
**解法**：定期在 Clash Verge Rev 的「设置 → Clash 设置 → 更新 GeoData」里点一下更新，确保 `geoip.dat` / `geosite.dat` 和 `Country.mmdb` 保持最新；遇到特定国内软件依然走代理，打开「连接」页搜索该进程名，确认走偏的域名后丢进全局扩展配置的 `prepend-rules` 里强制 `DIRECT`，或者直接把它加进 TUN 的进程排除列表（`exclude-package` / 进程名直连规则）即可。

---

## 八、给不同习惯老用户的收尾建议

回头看，Clash for Windows 在它服役的那几年里确实帮无数人跨过了桌面代理的门槛，功成身退本就是开源与免费软件生态里的常态。真正拖慢你效率的，往往不是换软件本身，而是对「重新配置」的心理抵触。

给不同使用习惯的朋友留一句最务实的落脚点：
- **只想安安静静用电脑、越少折腾越好**：今天花十分钟卸干净 CFW，装上 **[Clash Verge Rev](/clients/clash-verge-rev/)**，导入最新订阅，开「规则」模式，基本可以管未来几年省心。
- **同时用 Windows、macOS、Linux 或想把代理规则玩出花**：可以在 Clash Verge Rev 之外了解一下 **Mihomo Party** 或 **[sing-box](/clients/sing-box/)**，一套规则体系打通多台设备后，换电脑重装系统时爽感极高。
- **平时既用机场又自己搭 VPS 节点**：直接上 **[v2rayN](/clients/v2rayn/)**，Xray、sing-box、Mihomo 三核随时切，调试协议时比任何纯 Clash 前端都直观。

---

## 九、延伸阅读

- 查看 Windows 平台各大客户端深度横评：[Windows 机场客户端选择指南](/clients/windows/)
- 了解新一代内核特性与协议支持：[Clash Meta 与 Mihomo 客户端完整解析](/clients/clash-meta/)
- 学习更完整的 Clash 订阅配置技巧：[Clash 机场订阅导入教程](/guides/clash-subscription/)
- 对比老牌多内核桌面工具：[v2rayN 机场订阅完整教程与客户端解析](/clients/v2rayn/)
