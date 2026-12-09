---
permalink: "clients/clash-verge-rev"
title: "Clash Verge Rev机场使用指南"
seoTitle: "Clash Verge Rev机场使用指南｜下载安装、订阅导入与内核配置 - 梯子星球"
description: "全面解析 Clash Verge Rev 的 Tauri 架构优势、跨平台安装要点、Mihomo 内核配置、服务模式 TUN 虚拟网卡开启及规则覆写技巧。"
category: "clients"
tags:
  - "Clash Verge Rev"
  - "Mihomo"
  - "TUN模式"
  - "规则覆写"
  - "桌面客户端"
keywords:
  - "Clash Verge机场"
  - "Clash Verge Rev机场"
  - "Clash Verge Rev教程"
  - "Clash Verge Rev下载"
  - "Clash Verge开启TUN"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "Clash Verge Rev 是目前 Windows、macOS 与 Linux 平台上活跃度最高、社区口碑最稳健的开源 Clash GUI 客户端，采用 Rust + Tauri 架构并原生内置 Mihomo（原 Clash.Meta）内核。相较于已停更的 Clash for Windows，它不仅内存占用显著更低，还完整支持 VLESS Reality、Hysteria2、TUIC v5 等现代协议，并提供服务模式 TUN 虚拟网卡与灵活的 YAML/JavaScript 规则覆写功能。"
featured: true
faqs:
  - question: "Clash Verge 和 Clash Verge Rev 有什么区别？"
    answer: "原版 Clash Verge 已由原作者停止维护；Clash Verge Rev 是社区接手后持续迭代的活跃分支，修复了大量跨平台兼容性问题，保持对最新 Mihomo 内核的同步更新，并完善了服务模式、覆写脚本与 WebDAV 配置同步。"
  - question: "Clash Verge Rev 支持哪些机场协议？"
    answer: "由于内置最新 Mihomo 内核，Clash Verge Rev 完整支持 Shadowsocks（含 2022）、VMess、VLESS（含 XTLS-Vision 与 Reality）、Trojan、Hysteria2、TUIC v5、WireGuard 与 AnyTLS 等主流协议。"
  - question: "开启 TUN 模式时提示需要安装服务模式（Service Mode）怎么办？"
    answer: "在 Windows 与部分 Linux 桌面环境中，普通用户权限无法创建或接管系统虚拟网卡。只需在 Clash Verge Rev 的「设置 → Clash 设置」中点击安装「服务模式（Service Mode）」，授予管理员权限并重启内核后即可正常开启 TUN 模式。"
  - question: "Clash Verge Rev 的全局扩展配置（Merge）和扩展脚本（Script）有什么用？"
    answer: "当机场下发的默认配置缺少特定分流规则或 DNS 优化时，无需手动修改原始订阅（每次更新会被覆盖），只需通过 Merge YAML 或 JavaScript 覆写脚本在内存加载阶段动态注入自定义规则，即可在订阅自动更新时永久保留个人偏好。"
  - question: "Clash Verge Rev 在 macOS 上提示「已损坏，无法打开」如何处理？"
    answer: "这是 macOS Gatekeeper 对未通过 Apple 付费公证的开源软件的常规拦截，并非文件本身损坏。在确认安装包来自官方 GitHub Releases 后，可在终端执行移除隔离属性的命令或在系统「隐私与安全性」中放行。"
references:
  - title: "Clash Verge Rev 官方 GitHub 仓库与发行版"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
    note: "获取 Windows、macOS 与 Linux 官方签名的安装包及更新日志。"
  - title: "Mihomo 内核配置参考手册"
    url: "https://wiki.metacubex.one/"
    note: "Clash Verge Rev 底层默认调用的内核引擎文档。"
  - title: "Clash Verge Rev 详细配置与覆写教程"
    url: "/guides/clash-verge-rev-setup/"
    note: "梯子星球站内分步操作指南。"
relatedPermalinks:
  - "clients/clash"
  - "clients/clash-meta"
  - "clients/clash-for-windows"
  - "clients/windows"
  - "clients/macos"
  - "guides/clash-verge-rev-setup"
---

如果你在 2023 年底之前是 Clash for Windows（CFW）或原版 Clash Verge 的老用户，换到 **Clash Verge Rev** 的第一天大概会有一种很明显的体感：界面干净利索、托盘常驻几乎不吃内存，原来在老客户端里导入就报错的 VLESS Reality 和 Hysteria2 节点，在这里点一下就全亮了。

这不是偶然。原版 Clash Verge 停止维护之后，社区开发者接手重构出了 Clash Verge Rev，把跨平台权限、服务模式 TUN、规则覆写以及 WebDAV 多端同步这些桌面端最核心的刚需打磨得非常扎实。梯子星球这篇指南不照念菜单翻译，直接按你每天打开电脑的真实使用链路，讲清楚怎么选安装包、怎么配订阅、怎么无痛跑通 TUN，以及怎么用 Merge 和 JavaScript 覆写脚本把客户端调教成真正顺手的日常生产力工具。

## 一、为什么 Clash Verge Rev 能成为桌面端主力？

过去很多桌面代理客户端基于 Electron 打包，为了渲染一个几页设置界面，不得不往安装包里塞进一整套 Chromium 浏览器和 Node.js 运行时。平时最小化到系统托盘什么都不干，任务管理器里动辄占掉 250MB 到 400MB 内存，笔记本合盖休眠再唤醒时还容易卡死。

Clash Verge Rev 换用了 **Rust + Tauri** 架构，实际用下来有四点非常实在的差别：

1. **轻量常驻，退到托盘几乎无存在感**：界面直接借用操作系统自带的 WebView（Windows 用 WebView2、macOS 用 WKWebView、Linux 用 WebKitGTK），当你关闭主窗口只留后台托盘和内核运行时，前端 WebView 进程可以彻底释放，只剩下一个轻量级的 `verge-mihomo` 内核在干活，内存占用通常只有老牌 Electron 客户端的三分之一左右。
2. **原生紧跟 Mihomo 内核迭代**：设置里内置了 Mihomo 稳定版（Release）与测试版（Alpha）一键切换和在线升级入口。机场只要上线了新协议或新传输参数，不用苦等客户端作者大改架构，切一下内核就能跟上。
3. **三端操作逻辑高度统一**：家里台式机跑 Windows 11、出门背 MacBook、公司工位用 Ubuntu 或 Arch Linux，三台机器装上 Clash Verge Rev 后，连快捷键、覆写写法和备份结构都完全一样，不用来回切换肌肉记忆。
4. **非侵入式覆写 + WebDAV 云备份**：自己辛苦整理的公司内网直连规则、AI 工具专属分流、DNS 调优，全部独立存在覆写文件里，机场订阅每天自动更新也不会冲掉你的个人配置；顺手填一个 WebDAV（比如坚果云、自建 Alist 或 Nextcloud），换新电脑两分钟还原全部环境。

## 二、不同系统怎么挑安装包与避开首次启动坑

下载前只有一条铁律：**只从 Clash Verge Rev 官方 GitHub Releases 页面下载**。搜索引擎排在前面的所谓“中文官网”“高速镜像下载站”，有不少是蹭关键词的仿冒站，轻则塞流氓推广，重则替换核心二进制文件窃取隐私。

| 操作系统 | CPU 架构 | 建议下载的文件名特征 | 安装与首次运行避坑要点 |
| :--- | :--- | :--- | :--- |
| **Windows 10 / 11** | Intel / AMD 64位 | `*_x64-setup.exe` | 优先选安装版，会自动检测并补全 WebView2 运行时；便携版适合放 U 盘，但开启服务模式 TUN 相对麻烦 |
| **Windows 11 ARM** | 骁龙等 ARM64 芯片 | `*_arm64-setup.exe` | 务必下原生 ARM64 包，用 x64 转译跑虚拟网卡驱动容易报服务启动失败 |
| **macOS** | M1 / M2 / M3 / M4 | `*_aarch64.dmg` | Apple Silicon 必须选 `aarch64`，别误装 Intel 版导致 Rosetta 额外耗电 |
| **macOS** | Intel 芯片 | `*_x64.dmg` | 老款 Intel Mac 专用 |
| **Linux** | x86_64 / aarch64 | `.deb` / `.rpm` / `.AppImage` | Ubuntu/Debian 装 `.deb`，Fedora 装 `.rpm`，Arch 可直接从 AUR 安装；AppImage 建议仅作临时测试 |

### macOS 提示“已损坏，无法移至废纸篓”怎么处理？

很多刚用 Mac 的朋友看到这个弹窗会吓一跳，以为下到了坏包。其实这是因为开源社区项目通常不会每年花钱去买苹果开发者证书做公证（Notarization），macOS 的 Gatekeeper 看到带有浏览器下载隔离标记（`com.apple.quarantine`）的未公证应用，就会统一弹出“已损坏”拦截。

只要你确认安装包来自官方 GitHub Releases，把 `Clash Verge.app` 拖进「应用程序」文件夹后，打开终端执行这一行命令移除隔离属性即可正常打开：

```bash
sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
```

### Linux 桌面端的两个小细节

在 Ubuntu、Fedora 或 Arch 上跑 Clash Verge Rev 时，如果你用的是 **Wayland** 桌面会话配合 NVIDIA 独立显卡，偶尔会遇到主窗口打开一片白屏的情况。这属于 WebKitGTK 的 DMA-BUF 硬件渲染兼容性问题，启动时加上环境变量 `WEBKIT_DISABLE_DMABUF_RENDERER=1` 就能解决。另外，Linux 下要使用 TUN 模式，需要安装自带的 systemd 服务或在权限允许的情况下给内核赋予 `CAP_NET_ADMIN` 网络管理能力。

## 三、从零导入订阅与日常多订阅搭配思路

装好软件第一次打开，先别急着到处乱勾设置，按下面四步把基础盘跑稳（带截图的逐菜单说明可对照 [Clash Verge Rev 详细配置教程](/guides/clash-verge-rev-setup/)）。

### 1. 导入订阅与 User-Agent 细节

进入左侧 **「订阅（Profiles）」** 页面，把机场后台复制出来的 Clash 订阅地址粘贴到顶部输入框，点击「导入」。如果拉取成功，下方会出现一张带流量进度条和到期时间的订阅卡片，**记得鼠标左键点一下这张卡片让它处于高亮激活状态**（很多新手导进去了却没选中，结果代理页一直是空的）。

右键点击订阅卡片 → **「编辑信息」**，有两个字段建议顺手设好：

- **更新间隔（分钟）**：推荐设为 `720`（每 12 小时）或 `1440`（每 24 小时）。设太短（比如 10 分钟）既没必要，还可能触发部分机场面板的请求频率限制；完全不自动更新，又会在机场更换入口 IP 时突然全线超时。
- **自定义 User-Agent**：Clash Verge Rev 默认发送的 UA 已经包含 `clash-verge` 标识，绝大多数机场都能正确识别并下发 Mihomo 增强配置。如果某家机场面板规则较老、下发的节点里少了 VLESS Reality 或 Hysteria2，可以在这里把 UA 改成 `clash.meta` 或 `mihomo` 再点一次刷新，往往能直接解锁新协议节点。

### 2. 代理页怎么选节点才不被“测速延迟”误导

切到 **「代理（Proxies）」** 页面，先确认顶部模式停在 **规则（Rule）**。点击分组右上角的闪电图标可以批量测速。

这里有个新手特别容易掉进去的认知误区：**测速出来的 `45ms` 和 `180ms` 只是单次轻量 HTTP 握手的往返延迟，不代表实际看视频或拉代码时的吞吐带宽**。有些节点入口近，ping 出来只有 30ms，但晚高峰出口堵得水泄不通；有些日本或新加坡节点延迟 90ms，但带宽充裕、拉镜像稳如老狗。真正靠谱的选节点方式，是在晚上 8 点到 11 点之间实际打开日常要用的服务体感一下，挑两三个稳的放进常用，或者交给带 `tolerance` 容差的自动测速组。

### 3. 多订阅管理：主力 + 备用怎么在 Clash Verge Rev 里配最省心

Clash Verge Rev 的订阅页天然支持并排存放多份机场订阅卡片，点哪张就切哪张，切换耗时不到一秒。在日常高频工作流里，很多人习惯用“一家高频主力 + 一家低成本年付或不限时兜底”的组合，避免单家线路维护时干瞪眼。

结合梯子星球 [机场品牌库](/brands/) 里支持标准 Clash / Mihomo 订阅的六家主流品牌，你可以按自己的月度用量和预算习惯来配对：

- **主力兼长期省心档**：[光年梯](/brands/guangnianti/) 的月付基础档 18 元给到 120G，更适合常驻轻中度用户的是 89 元/年的限时年付小包（每月 50G），配合优惠码 `GNT80`，拿来在 Clash Verge Rev 里常驻查资料、挂 AI 工具成本极低；如果是重度开发和影音，它也有 220G 和 450G 月付档可以直接承接。
- **主力大流量 + 不限时防失联兜底**：[极连云](/brands/jilianyun/) 是六家里计费形态最全的一家——月付从 18 元 100G 一路覆盖到 122 元 1T，年付有 96 元/年（每月 60G）的限时档，最实用的是它还提供 **399 元 600G 不限时一次性流量包**（用完为止、月底不清零），叠加优惠码 `JLY888` 后，直接作为 Clash Verge Rev 里的第二张备用订阅卡片放着，主力一旦波动随手切过去救急，完全不用担心白交月费。
- **按月灵活续费、高流量密度**：不打算一次性买年付的话，[快狸](/brands/kuaili/) 15 元 50G 起步，35 元灵狸档给到 250G 月流量，中段单价很扎实（优惠码 `kl888`）；[速界](/brands/sujie/) 同样 15 元 50G 起步，25 元极速版给到 130G，一路平滑分档到 1T（优惠码 `sujie888`），导入 Clash Verge Rev 后都能直接识别全部分组与流量统计。
- **独立上游备选与宽裕余量档**：想给主力找一家不同上游的中端交叉备选，[边缘节点](/brands/bianyuanjiedian/) 25 元/100G 起步（优惠码 `xk808`）；要是觉得常规 50G/100G 档每个月总差临门一脚，[可信云](/brands/kexinyun/) 从 15 元 60G、25 元 150G 到 200 元 1.2T，每一档都多出 20% 左右的流量余量（优惠码 `kxy80`），同样原生兼容 Clash Verge Rev。

## 四、系统代理 vs 服务模式 TUN：怎么选、怎么装、怎么避坑

打开左侧 **「设置（Settings）」** 页面，最显眼的两个开关就是 **系统代理（System Proxy）** 和 **虚拟网卡模式（TUN Mode）**。

### 1. 什么时候只开系统代理就够了？

如果你电脑上 90% 的外网需求都在 Chrome、Edge 或 Firefox 浏览器里完成，平时不跑命令行拉海外包，也不打跨区联机游戏，**只开系统代理其实是最省心、最稳妥的选择**。它不碰操作系统路由表，不会和公司 VPN、本地虚拟机、Docker 网桥打架，也不需要管理员权限。

顺手点开「系统代理设置」里的 **绕过列表（Bypass）**，确认里面已经包含了 `localhost`、`127.*`、`10.*`、`172.16.*`、`192.168.*` 以及你公司内网的私有后缀（比如 `*.corp.internal`），这样访问局域网路由器、NAS 和公司 OA 时完全不经代理端口，响应速度最快。

### 2. 什么时候必须开 TUN 模式？怎么正确安装服务模式？

只要你碰到下面任何一种场景，系统代理就力不从心了：

- 在终端里跑 `git clone`、`npm install`、`pip`、`cargo`、`brew`、`docker pull`，懒得每次手动配置终端代理环境变量；
- 使用 Discord 语音、Telegram 桌面端（不单独配代理时）、Slack、Cursor/VS Code 底层语言服务或跨区游戏客户端；
- 微软商店（UWP）应用连不上网，或者希望彻底杜绝个别软件绕过系统代理产生 DNS 泄露。

在 Windows 上开启 Clash Verge Rev 的 TUN 模式，**强烈建议通过「服务模式（Service Mode）」来运行**，而不是每次右键“以管理员身份运行主程序”（以管理员身份跑 GUI 往往会触发拖拽文件失效等烦人的权限隔离问题）：

1. 进入 **「设置 → Clash 设置」**，找到 **「服务模式（Service Mode）」** 旁边的盾牌图标。
2. 点击 **「安装（Install）」**，在弹出的 Windows UAC 权限确认框里点“是”。
3. 看到盾牌变绿且状态显示已安装、已激活后，内核会自动以系统服务权限重启。
4. 回到设置页顶部，打开 **「虚拟网卡模式（TUN 模式）」** 开关，同时把上面的 **「系统代理」** 关掉，避免两套机制叠在一起添乱。

在 macOS 上开启 TUN 模式相对直接，首次打开开关时会弹出系统密码授权框，授权安装并启动后台提权守护进程后，内核会在系统里创建一张 `utun` 虚拟网卡接管流量。

### 3. 开启 TUN 后和 WSL2、Docker、公司 VPN 共存的正确姿势

开着 TUN 写代码，最常撞上的就是虚拟网卡路由冲突。把下面这段 `tun` 参数通过全局 Merge 覆写进去，能省掉一大半莫名其妙的断网问题：

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53
    - tcp://any:53
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 100.64.0.0/10
```

解释两个关键参数：`stack: mixed` 在 Windows 和 macOS 上兼顾了 TCP 吞吐性能（system 栈）与 UDP 稳定性（gVisor 栈），比纯 `system` 更不容易在长时间高并发下载时卡死；`route-exclude-address` 里的 `100.64.0.0/10` 是 Tailscale / CGNAT 常用网段，排除掉之后，你开着 Clash Verge Rev 的 TUN 模式同时连 Tailscale 回家访问 NAS 或公司跳板机，两边互不干扰。

另外别忘了一件事：**开 TUN 模式一定要确保 `dns.enable: true` 且 `enhanced-mode: fake-ip`**。如果机场下发的原始订阅里把 `dns` 关掉了，开启 TUN 后很容易出现网页打不开或者本地 DNS 泄露。

### 4. 用局域网共享给主机、电视盒或手机提供代理

不少人在家里并没有专门买软路由，但偶尔会想给 Switch 下载游戏、给 PS5 更新系统，或者让 Apple TV、电视盒子临时走一下代理。这时候不需要额外折腾硬件，直接把电脑上的 Clash Verge Rev 当成局域网临时代理入口就行：

1. 先确认电脑和游戏机/电视盒连在同一个路由器下，最好在路由器后台给电脑分配一个固定的局域网 IP（比如 `192.168.1.50`），省得下次重启 IP 变了还得重新填。
2. 打开 Clash Verge Rev 的 **「设置 → Clash 设置」**，把 **「允许局域网连接（Allow LAN）」** 打开，记下当前的混合端口号（默认 `7897`）。
3. 在 Windows 电脑上，别忘了检查 Windows Defender 防火墙是否把当前 Wi-Fi 识别成了“公用网络”。如果处在公用网络配置下，系统默认会拦截来自局域网其他设备的 `7897` 端口入站请求。把当前家庭 Wi-Fi 改成“专用网络”，或者在防火墙高级设置里给 `verge-mihomo.exe` 放行入站即可。
4. 切到 Switch、PS5、手机或平板的 Wi-Fi 设置里，找到“代理服务器 → 手动”，服务器填电脑的局域网 IP（如 `192.168.1.50`），端口填 `7897`，保存即可生效。

用完之后如果你背着笔记本出门去了咖啡馆、机场候机厅或者酒店，**一定要顺手把「允许局域网连接」关掉**。公共 Wi-Fi 如果没有做客户端隔离，同网段的任何设备只要扫到你的 7897 端口，就能不花一分钱直接通过你的电脑蹭走你的机场流量，甚至带来不必要的安全隐患。

### 5. 日常效率调优：开机静默启动、托盘常驻与全局快捷键

真正每天都在用的工具，最理想的状态是“开机就默默在后台就位，需要切换时一秒搞定，平时绝不弹窗刷存在感”。在 **「设置 → 系统设置 / 杂项设置」** 里，有四个小开关建议装完就一次性调好：

- **开机自启 + 静默启动**：两个一起开。开机后 Clash Verge Rev 会直接缩进右下角系统托盘（macOS 在顶部菜单栏），不会每次开机都在桌面正中央弹个大窗口挡视野。
- **开启「轻量模式（Lightweight Mode）」**：这是 Clash Verge Rev 的一个宝藏功能。开启并设好延迟时间（比如关闭主窗口后 1 分钟自动进入轻量模式），软件会自动销毁前端 WebView 渲染进程，只留下极轻的托盘图标和 Mihomo 内核进程，整机内存占用瞬间再降一大截；下次点击托盘图标时再按需唤起界面。
- **自定义全局快捷键**：如果你经常在写代码（开 TUN）和连公司内网 VPN（关 TUN）之间来回切换，可以在「快捷键设置」里给「开关系统代理」「开关 TUN 模式」「切换规则/全局/直连模式」绑上顺手的组合键。不用每次鼠标移到托盘右键一层层找菜单，按一下快捷键直接到位。
- **关闭「自动启动主窗口」类的多余提醒**：日志级别日常保持在 `Warning` 或 `Error` 即可，只有在排查疑难杂症时才临时调成 `Info` 或 `Debug`，避免长时间挂机在后台狂写日志文件占硬盘。

## 五、进阶核心：用 Merge 与 JavaScript 覆写把订阅彻底驯服

用过一段 Clash 后，几乎所有人都会遇到同一个痛点：机场下发的配置大框架没问题，但总有几处不合心意——比如你想把某几个小众开发文档站强行走代理、把某款国产网盘强行直连、把 AI 工具固定绑到美国/日本节点，或者想强行开启 `sniffer` 域名嗅探。如果你直接去编辑原始订阅的 YAML 文件，**下一次订阅自动更新时，你辛苦改的所有内容会被瞬间覆盖得干干净净**。

Clash Verge Rev 提供的 **Merge（YAML 合并覆写）** 和 **Script（JavaScript 脚本覆写）** 就是专门根治这个问题的。它们在内存加载配置阶段动态注入你的修改，原始订阅怎么更新都动不到你的规则一根毫毛。

### 实战 1：全局扩展配置（Merge）—— 90% 用户最常用的无痛方案

在 **「订阅（Profiles）」** 页面，找到 **「全局扩展配置（Global Merge）」**，右键选择「编辑文件」，粘贴下面这套日常可直接落地的模板：

```yaml
# 开启域名嗅探，防止浏览器内置 DoH 绕过域名分流
sniffer:
  enable: true
  parse-pure-ip: true
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    - "Mijia Cloud"
    - "+.push.apple.com"

# 强壮的防污染与防死锁 DNS 配置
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

# 置顶个人自定义规则（永远优先于机场默认规则执行）
prepend-rules:
  - PROCESS-NAME,WeChat.exe,DIRECT
  - PROCESS-NAME,BaiduNetdisk.exe,DIRECT
  - PROCESS-NAME,aDrive.exe,DIRECT
  - DOMAIN-SUFFIX,internal.company.com,DIRECT
  - DOMAIN-SUFFIX,cursor.sh,节点选择
```

注意里面的 `prepend-rules` 字段——这是 Clash Verge Rev 专门为 Merge 设计的语法糖，意思是“把这几条规则插在原订阅 `rules` 数组的最前面”。如果直接写 `rules:`，会把机场原本几百条规则全部替换清空导致失灵；用 `prepend-rules` 则是精准置顶，想放末尾兜底则用 `append-rules`。

### 实战 2：全局扩展脚本（JavaScript）—— 自动清洗节点 + 搭建 AI 专属故障转移组

当你的需求升级到“想自动删掉订阅里烦人的到期提示占位节点”、“想自动把所有日本/新加坡/美国节点挑出来建一个 `AI专用` 故障转移组，而不用管不同机场的节点命名格式”，YAML Merge 就不够用了，这时直接上 **全局扩展脚本（Global Script）**。

右键「全局扩展脚本」→「编辑文件」，Clash Verge Rev 会把解析后的完整配置对象传给 `main(config)` 函数，你用标准 JavaScript 改完再 `return config` 就行：

```javascript
function main(config) {
  if (!config || !Array.isArray(config.proxies)) return config;

  // 1. 过滤掉常见的流量/到期/官网占位节点，保持列表清爽
  const junkPattern = /剩余流量|套餐到期|官网|失联|重置|过期|群组/i;
  config.proxies = config.proxies.filter((p) => !junkPattern.test(p.name));

  // 2. 自动筛选适合 AI 服务的非香港节点（日本 / 新加坡 / 美国 / 台湾）
  const aiNodes = config.proxies
    .filter((p) => /日本|JP|Japan|新加坡|SG|Singapore|美国|US|America|台湾|TW/i.test(p.name))
    .map((p) => p.name);

  if (aiNodes.length > 0) {
    config["proxy-groups"] = config["proxy-groups"] || [];
    // 防止重复注入
    const exists = config["proxy-groups"].some((g) => g.name === "AI专用");
    if (!exists) {
      config["proxy-groups"].unshift({
        name: "AI专用",
        type: "fallback",
        proxies: aiNodes,
        url: "https://www.gstatic.com/generate_204",
        interval: 300,
      });
    }

    // 3. 在规则最顶部注入 AI 域名分流
    const aiRules = [
      "DOMAIN-SUFFIX,openai.com,AI专用",
      "DOMAIN-SUFFIX,chatgpt.com,AI专用",
      "DOMAIN-SUFFIX,oaistatic.com,AI专用",
      "DOMAIN-SUFFIX,oaiusercontent.com,AI专用",
      "DOMAIN-SUFFIX,anthropic.com,AI专用",
      "DOMAIN-SUFFIX,claude.ai,AI专用",
      "DOMAIN-SUFFIX,gemini.google.com,AI专用",
      "DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI专用",
      "DOMAIN-SUFFIX,cursor.sh,AI专用",
      "DOMAIN-SUFFIX,cursor.com,AI专用",
    ];
    config.rules = [...aiRules, ...(config.rules || [])];
  }

  return config;
}
```

保存后，可以在脚本上右键验证语法，然后点一下订阅卡片右上角的刷新或切换一下配置，切回「代理」页面就能看到一个热腾腾的 `AI专用` 策略组已经自动建好了，而且以后你换任何一家机场订阅，这套脚本都会自动适配、无需重写。

### 实战 3：在覆写里引入 `.mrs` 二进制规则集，告别臃肿文本规则

很多老牌机场下发的订阅还停留在传统写法：把成千上万行域名规则直接硬编码进 YAML，或者引用动辄几兆大小的纯文本 `rule-providers`。在 Clash Verge Rev 里，既然底层已经是最新版 Mihomo 内核，完全可以直接在全局 Merge 里引入编译好的 **`.mrs` 二进制规则集**。

`.mrs` 是 MetaCubeX 专门为 Mihomo 设计的二进制规则格式，解析速度比纯文本快一个数量级，内存占用能砍掉一半以上。比如你想把广告拦截、国内直连补充规则或者流媒体规则用 `.mrs` 的方式接进来，只需在全局 Merge 里加上 `rule-providers` 并配合 `prepend-rules` 调用：

```yaml
rule-providers:
  openai_mrs:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/openai.mrs"
    path: ./ruleset/openai.mrs
    interval: 86400
  cn_domain_mrs:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn.mrs
    interval: 86400

prepend-rules:
  - RULE-SET,openai_mrs,AI专用
```

配好之后，打开 Clash Verge Rev 左侧的 **「规则（Rules）」** 页面，你可以在搜索框里直接输入某个域名（比如 `chatgpt.com` 或 `taobao.com`），一眼核对它目前排在列表什么位置、命中的是哪一条规则、走的是直连还是哪个代理组，不用靠猜。

### 覆写改炸导致客户端打不开？记住数据目录急救路径

玩覆写脚本久了，难免有手抖写错语法、或者某条错误配置把内核卡死的时候。万一改完某个全局覆写后，主界面提示内核报错甚至界面卡死切不回去，千万别急着卸载重装——你所有的订阅、覆写和设置都明明白白存在本地数据目录里：

- **Windows**：按下 `Win + R`，输入 `%APPDATA%\io.github.clash-verge-rev.clash-verge-rev` 回车。
- **macOS**：在访达按下 `Cmd + Shift + G`，输入 `~/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev` 前往。
- **Linux**：直接打开 `~/.local/share/io.github.clash-verge-rev.clash-verge-rev`。

进到目录下的 `profiles` 文件夹里，把你刚才改坏的 `Merge.yaml` 或 `Script.js` 移走或清空，再重新打开 Clash Verge Rev，客户端立刻就能恢复正常启动。记下这个路径，以后随便折腾覆写都有退路。

### 全局扩展 vs 单订阅覆写：什么时候分开绑？

- **全局扩展（Global Merge / Global Script）**：对所有导入的订阅统一生效。适合放通用的 DNS 优化、Sniffer 开关、国产软件进程直连白名单和上面的 `AI专用` 自动分组脚本。
- **单订阅覆写（右键单个订阅 → 编辑规则/覆写）**：只对某一张特定订阅生效。比如你有一张公司测试环境专用订阅，只需要把某几个内网域名绑到那张订阅上，就不必污染全局覆写。

### 用 WebDAV 把整套配置同步到多台电脑

调好一套顺手的覆写脚本不容易，重装系统或者换新电脑时重新配一遍很折腾。打开 **「设置 → 备份设置」**，填入支持 WebDAV 的网盘地址（国内用坚果云的第三方应用密码最省事，或者自建 Nextcloud / Alist）、账号和密码，点击「备份」就会把订阅列表、Merge 文件、Script 脚本和基础偏好打包上传。到了另一台电脑装好 Clash Verge Rev，填同一组 WebDAV 信息点「恢复」，三分钟直接原地满血复活。

## 六、高频故障与翻车急救手册

日常长期用下来，95% 的报错都逃不出下面这六个典型场景：

### 1. 内核启动失败或 `7897` 端口被占用

Clash Verge Rev 默认的混合监听端口是 `7897`。如果你电脑上还留着旧版 Clash、v2rayN 或者上次异常退出残留了一个僵尸内核进程，新内核就会因端口被占直接启动失败。

- 打开任务管理器（macOS 用活动监视器），搜 `mihomo` 或 `clash`，把残留进程结束掉；
- 或者进 **「设置 → Clash 设置 → 端口设置」**，把混合端口改成一个不冲突的数字（比如 `7899`），顺手记得把浏览器插件和终端环境变量里的端口一并同步。

### 2. 服务模式装完依然点不开 TUN，或者一开 TUN 全网断流

Windows 端碰到这情况，优先查两处：

- **安全软件静默拦截**：第三方杀软甚至偶尔抽风的 Windows Defender 会把 `clash-verge-service.exe` 或 `wintun.dll` 隔离掉。进安全软件隔离区看一眼，把 Clash Verge Rev 的安装目录和 `%APPDATA%\io.github.clash-verge-rev.clash-verge-rev` 数据目录加进白名单，然后进「服务模式」点卸载再重装一次。
- **旧版虚拟网卡残留**：如果你以前装过 CFW、游戏加速器或 OpenVPN，去控制面板「网络连接」里看看有没有灰色或冲突的虚拟网卡，清理掉多余的适配器后重启电脑。

### 3. 节点全超时，但同一条订阅在手机上好好的

按顺序排查三件事：

1. **检查电脑系统时间**：TLS 和 VMess/VLESS 节点对时间精度要求很高，系统时间偏差超过 90 秒就会被服务端直接拒连。去系统日期时间设置里点一下“立即同步”。
2. **核对内核版本**：进 **「设置 → Clash 内核」**，确认当前选中的是最新的 Mihomo 稳定版，没有误切到很久之前的老版本。
3. **查「连接（Connections）」和「日志（Logs）」面板**：这是 Clash Verge Rev 最被低估的排错神器。把日志级别临时切到 `Info` 或 `Debug`，刷新一下打不开的网页，看看报错到底是 `i/o timeout`（节点入口不通）、`EOF`（协议参数或时间不匹配），还是 `dns resolve failed`（本地 DNS 解析卡死），对症下药比盲猜快十倍。

### 4. 电脑睡眠唤醒后代理假死、网页一直转圈

笔记本合盖休眠几个小时再打开，操作系统重新拿到 Wi-Fi IP，但内核里之前的长连接池和 Fake-IP 映射可能还没来得及刷新，表现出来就是头一分钟网页打不开。处理办法很简单：在 Clash Verge Rev 的「连接」页面点一下「关闭全部连接」，或者在设置里顺手点一下「重启内核」即可瞬间恢复。

### 5. 关闭客户端或卸载后，浏览器彻底打不开任何网页

典型症状是 Chrome 报 `ERR_PROXY_CONNECTION_FAILED`。原因是在你关掉「系统代理」之前程序意外崩溃或直接被卸载了，导致 Windows 注册表（或 macOS 网络代理设置）里还残留着 `127.0.0.1:7897`。打开 Windows「设置 → 网络和 Internet → 代理」，把“使用代理服务器”手动拨回关闭即可立刻恢复直连上网。

### 6. 流量跑得飞快，但自己明明没看视频

打开左侧 **「连接（Connections）」** 页面，点击表头按「下载流量」从大到小排序，几秒钟就能抓出真凶——十有八九是某个下载工具、云盘同步进程、Steam 更新或 Windows 更新走错了代理组。记下它的进程名，丢进前面讲过的全局 Merge `prepend-rules` 里设为 `DIRECT`，立竿见影。

### 7. 怎么自己验证分流有没有生效、有没有 DNS 泄露？

配置调完之后，别光凭感觉觉得“好像能上了”，花一分钟在 Clash Verge Rev 里做三项自检，心里更有底：

1. **查国内直连是否干净**：打开国内常用站点（如百度、淘宝或国内视频网站），同时切回 Clash Verge Rev 的「连接」面板，筛选该域名。正常情况下「链路（Chains）」一栏应当明确显示 `DIRECT`；如果显示走了某个海外节点，说明你的模式误切成了全局，或者国内直连规则集没加载成功。
2. **查 AI / 流媒体分流是否落到指定组**：打开 ChatGPT、Claude 或你常用的海外工具，同样在「连接」面板搜索对应域名，确认「规则」列命中的是你写的 `AI专用` 或指定地区策略组，而不是落到了 `MATCH` 兜底走去了香港节点。
3. **查 TUN 模式下的 DNS 行为**：在「连接」面板里留意那些目标端口为 `53` 或 `443` 的域名请求。如果开启了 Fake-IP，绝大多数海外域名请求在列表里会直接显示完整的域名而非裸 IP 地址；如果满屏都是纯 IP 地址且频繁走错分组，回去检查全局 Merge 里的 `sniffer.enable` 和 `dns.enhanced-mode: fake-ip` 有没有正确生效。

## 七、Clash Verge Rev 还是 Mihomo Party？桌面端选型实话

在现在的桌面 Clash 生态里，经常有人把 **Clash Verge Rev** 和 **Mihomo Party** 放在一起比。两款都是开源活跃项目，底层跑的都是同一个 Mihomo 内核，导入同一条机场订阅跑出来的网络性能其实没有本质差别，真正的区别在交互理念和资源占用：

- **偏爱轻量、省内存、爱用覆写脚本的选 Clash Verge Rev**：Rust + Tauri 加上「轻量模式」，长期挂在后台几乎感觉不到它占内存；YAML Merge 和 JavaScript 覆写体系极其成熟，社区里现成的覆写脚本模板最多，Windows / macOS / Linux 三端一致性极好，老笔记本或 8GB/16GB 内存机器开着完全无压力。
- **不想写一行 YAML、希望所有内核参数都有图形开关的可以看 Mihomo Party**：它把覆写、子配置、DNS 参数、规则集管理做成了更细碎的可视化表单，纯鼠标流新手上手很直观，但代价是前端体积与常驻内存相对偏高一些。

对绝大多数人而言，先把 Clash Verge Rev 装好当主力，配合本文前面的那套 Merge 和 JS 覆写模板，就已经能稳稳覆盖从日常办公到开发调试的几乎全部场景。

## 八、日常维护与版本升级的实用习惯

把 Clash Verge Rev 当成常驻基础设施来用，养成下面这几个习惯，一年到头几乎不会出幺蛾子：

- **订阅更新走定时，内核更新看稳定版**：订阅交给 12–24 小时自动更新，内核没必要天天追 Alpha 测试版尝鲜，等稳定版发布新版本再点升级，遇到偶发兼容 Bug 的概率低得多。
- **软件大版本升级前先退服务、先点一次 WebDAV 备份**：Clash Verge Rev 迭代速度很快，覆盖安装新版本前，建议先在托盘彻底退出程序；如果跨大版本更新后发现 TUN 开关灰掉或报错，不要反复重启电脑，直接进「设置 → 服务模式」点一次卸载再重新安装即可让新版本服务进程就位。平时改覆写脚本前顺手点一次 WebDAV 备份，就算手滑少写个括号也能秒回滚。
- **不要在同一台机器上同时开两套代理工具**：很多莫名其妙的断网，都是因为桌面上同时开着 Clash Verge Rev 和 v2rayN、游戏加速器或者公司代理软件，彼此抢占系统代理注册表和虚拟网卡路由。日常只留一套主力开机自启，其余工具要用时再手动开启并确保端口错开。
- **机场更换订阅地址或重置 Token 时的正确做法**：如果因为怀疑订阅泄露在机场后台点了“重置订阅链接”，旧卡片会立刻报 403/404。此时不用把辛苦绑好的单订阅覆写全部删掉重来，直接右键旧订阅卡片选「编辑信息」，把新的订阅 URL 粘进去保存并点一次刷新，既更新了节点又保留了原有卡片和规则绑定。
- **养成看「连接」面板排错的肌肉记忆**：遇到某个新网站打不开或者某款软件加载转圈，别急着到处找教程乱改参数，打开「连接」列表搜一下域名或进程名，三秒钟就能看出它是直连了、走错地区了还是根本没进内核，把自己的覆写规则越养越顺手。

## 九、相关阅读

- 想系统了解 Clash 生态全貌、YAML 结构与全平台对比：阅读 [Clash 机场完整指南](/clients/clash/)。
- 想深入研究底层内核的 `.mrs` 二进制规则集、链式代理与协议特性：继续看 [Clash Meta 与 Mihomo 客户端完整解析](/clients/clash-meta/)。
- 如果你正准备从停更的旧版 CFW 搬家过来，想把旧 Mixin 规则无损迁移：请看 [Clash for Windows 历史版本与替代客户端指南](/clients/clash-for-windows/)。
- 想对比 Clash Verge Rev 与 v2rayN 在 Windows 下的差异：可参考 [Windows 机场客户端选择指南](/clients/windows/)。
