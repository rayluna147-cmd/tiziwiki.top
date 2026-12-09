---
permalink: "clients/sing-box"
title: "sing-box机场客户端完整指南"
seoTitle: "sing-box机场客户端完整指南｜全平台部署与订阅格式说明 - 梯子星球"
description: "全面解析新一代通用代理平台 sing-box 的全平台官方客户端（Android SFA、iOS SFI、macOS SFM、Windows/Linux），详解 JSON 订阅配置结构、Rule-Set 规则分流与机场适配方案。"
category: "clients"
tags:
  - "sing-box"
  - "SFA"
  - "SFI"
  - "全平台客户端"
  - "JSON配置"
keywords:
  - "sing-box客户端"
  - "sing-box教程"
  - "sing-box机场订阅"
  - "sing-box全平台"
  - "sing-box规则集"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "sing-box 是由 SagerNet 团队打造的下一代通用代理平台，提供 Android（SFA）、iOS（SFI）、macOS（SFM）以及 Windows/Linux 命令行与第三方 GUI 全平台支持。它以单一高性能 Go 内核原生统一了 VLESS Reality、Hysteria2、TUIC、Trojan、Shadowsocks 等几乎所有现代协议，使用标准 JSON 配置与二进制 `.srs` 规则集，非常适合追求低资源占用与全平台统一架构的进阶用户。"
featured: true
faqs:
  - question: "sing-box 官方客户端和 Clash（Mihomo）客户端有什么核心区别？"
    answer: "Clash 系使用 YAML 配置，机场生态开箱即用程度最高；sing-box 使用严格的 JSON 配置，在内存管理、并发性能、新协议原生集成以及二进制规则集（`.srs`）加载效率上更具架构优势，但对机场原生订阅支持或用户手动转换配置有一定要求。"
  - question: "我的机场没有提供 sing-box 专用订阅链接，还能用 sing-box 吗？"
    answer: "可以。你可以通过支持 sing-box 模板的开源订阅转换工具将 Clash 或通用订阅转为 sing-box JSON，或者使用支持多订阅格式自动解析的第三方 sing-box 套壳客户端（如 Hiddify、GUI.for.SingBox、NekoBox 等）直接导入机场订阅。"
  - question: "sing-box 的 `.srs` 规则集和传统的 `geoip.dat` / `geosite.dat` 有什么区别？"
    answer: "传统的 `.dat` 资产文件体积庞大，移动端启动时一次性加载极易触发内存峰值（尤其是 iOS 的 50MB 内存墙）。sing-box 推出了轻量的二进制 Rule-Set（`.srs`）格式，按需加载、解析极快且内存占用极低，现已成为 sing-box 1.8+ 版本的官方推荐分流标准。"
  - question: "iOS 上的 sing-box（SFI）需要付费吗？"
    answer: "sing-box 官方 iOS 客户端（SFI）在非中国大陆区 App Store 上免费开源上架，但需要外区 Apple ID 下载。需要注意的是，它的界面偏向极简与工程化，没有内置可视化规则编辑器。"
  - question: "为什么导入网上找的 sing-box JSON 配置经常报错「unknown field」或「deprecated」？"
    answer: "sing-box 迭代非常活跃，不同主版本（如 1.8、1.10、1.11、1.12）会废弃旧字段（如旧版 `geoip/geosite` 字段、旧版 DNS 写法或 `sniff` 入站选项改移至路由动作）。务必确保你的 JSON 模板版本与当前安装的 sing-box 客户端内核版本保持一致。"
references:
  - title: "sing-box 官方文档"
    url: "https://sing-box.sagernet.org/"
    note: "全平台客户端下载、JSON 配置规范、Rule-Set 与版本迁移指南"
  - title: "sing-box GitHub 开源仓库"
    url: "https://github.com/SagerNet/sing-box"
    note: "sing-box 核心代码与 Release 发行版发布页"
relatedPermalinks:
  - "protocols/sing-box"
  - "clients/android"
  - "clients/ios"
  - "protocols/vless"
---

用过几年代理工具的老玩家，大概率都经历过一段「每个设备学一套软件」的割裂时期：Windows 上开着 Clash，iPhone 上买着 Shadowrocket 或 Quantumult X，安卓机里装个 v2rayNG，家里软路由再单独折腾一套规则。每换一次机场、每改一条自定义分流规则，四五个平台全得手动同步一遍，光是维护分流列表就足够让人头大。

**[sing-box](/protocols/sing-box/)** 之所以在这两年迅速成为进阶用户和开源社区的宠儿，核心就在于它把这件事从根上重构了：它不是某款单一平台的套壳客户端，而是一套**用 Go 语言重写、原生整合几乎所有现代代理协议的通用代理平台**。官方直接维护 Android、iOS、macOS 原生客户端，桌面端和 Linux 软路由也能共用同一套严格规范的 JSON 配置。

不过话也得说在前面：sing-box 的脾气和 Clash 系不太一样。Clash（Mihomo）主打的是「机场原生直出、开箱即用」，而 sing-box 偏向「工程化、高性能、语法迭代果断」。梯子星球这篇完整指南，会把 sing-box 的全平台客户端格局、JSON 配置拆解、`.srs` 二进制规则集优势、三种机场订阅落地路线，以及最容易让人抓狂的版本语法变更坑位，全部按真实上手路径讲清楚。

---

## 一、sing-box 全平台客户端矩阵：官方版与第三方前端怎么选？

很多刚接触 sing-box 的朋友一搜下载就犯迷糊：怎么一会是 SFA、SFI、SFM，一会又冒出来 Hiddify、Karing、GUI.for.SingBox、NekoBox？

其实把「底层内核」和「交互前端」分开看，整张生态图瞬间就清晰了：

| 平台 | 官方客户端 / 形态 | 常见第三方 GUI 生态 | 典型安装方式 | 真实使用体感与选型建议 |
| :--- | :--- | :--- | :--- | :--- |
| **Android** | **SFA**（sing-box for Android） | Karing、Hiddify、NekoBox | GitHub Releases / F-Droid 安装 APK | SFA 极度省电轻量，但只吃标准 sing-box JSON；机场没给原生订阅就选 Karing 或 Hiddify |
| **iOS / iPadOS** | **SFI**（sing-box for iOS） | Karing、Hiddify（外区商店） | 非国区 App Store 免费下载 | 开源免费无内购，支持 iCloud 同步 Profile；无可视化规则编辑器，适合配置已定型的用户 |
| **macOS** | **SFM**（sing-box for macOS） | GUI.for.SingBox、Karing、Hiddify | 非国区 App Store 或 GitHub 独立 DMG | 独立 DMG 版功能比商店沙盒版更完整（支持系统级 TUN 和更灵活的文件路径） |
| **Windows** | `sing-box.exe` 命令行内核 | GUI.for.SingBox、Hiddify、Karing、v2rayN | 配合 GUI 前端，或命令行注册为服务 | 官方不提供 Windows 原生图形界面，日常桌面强烈建议套 GUI 前端使用 |
| **Linux / 软路由** | `sing-box` 二进制 / 官方软件源 | HomeProxy（OpenWrt）、ShellCrash 等 | APT / DNF / Pacman / OpenWrt 包 | 原生支持 `tun`、`tproxy`、`redirect` 透明代理，内存占用极低，是软路由与服务器利器 |

### 官方客户端（SFA / SFI / SFM）和第三方前端，核心分歧在哪？

别盲目迷信「官方一定比第三方好用」，这取决于你的机场订阅形态：
- **官方客户端（SFA / SFI / SFM）** 的定位非常纯粹：它是一个「严格执行标准 JSON 配置的干净运行器」。它不内置五花八门的订阅格式解析器，也不会替你把 Clash YAML 转换成 sing-box JSON。如果你的机场直接提供适配最新版的 sing-box 订阅，或者你自己维护了一套干净的 JSON 托管配置，官方客户端就是最稳、最省电、更新最及时的选择。
- **第三方多格式前端（Karing / Hiddify / GUI.for.SingBox）** 解决的则是「机场只给了 Clash 订阅或通用 V2Ray 订阅」的现实痛点。它们内置了本地配置生成器，你把普通机场订阅直接粘进去，前端会在本地自动翻译成与当前 sing-box 内核版本严丝合缝的 JSON 并启动，大大降低了新手门槛。
- 顺带提一句，老牌桌面客户端 **[v2rayN](/clients/v2rayn/)** 如今也把 `sing-box` 深度集成为了内置内核之一（尤其在开启 TUN 模式或运行 Hysteria2 / TUIC 节点时），如果你习惯 v2rayN 的列表交互，完全没必要强行换壳。

---

## 二、彻底读懂 sing-box 配置：六大顶层模块与现代 JSON 模板

和 Clash 的 YAML 比起来，JSON 少了缩进错位就全盘崩溃的毛病，多了引号、逗号必须严格配对的纪律感。好在 sing-box 的配置骨架非常规整，不管一份配置文件有一百行还是三千行，扒开看全都是下面这六个顶层模块：

1. **`log`（日志模块）**：决定日志输出等级（日常建议 `warn` 或 `info`，排障时切 `debug`）和是否带时间戳。sing-box 的报错信息写得非常直白，遇到启动失败，90% 的答案都在日志第一条红色记录里。
2. **`dns`（DNS 解析与分流模块）**：负责定义多组上游 DNS（支持普通 UDP/TCP、DoT、DoH、DoQ、H3 以及 FakeIP）和 DNS 路由规则。它的核心任务是「国内域名走国内 DNS 拿就近 CDN，海外域名走加密 DNS 或 FakeIP 防污染」，同时避免代理服务器自身域名陷入解析死循环。
3. **`inbounds`（入站入口）**：定义流量怎么进到 sing-box 里。桌面端和移动端最常用的是 `tun`（虚拟网卡接管全系统流量）和 `mixed`（一个端口同时兼容 HTTP 和 SOCKS5 代理）；Linux 软路由还会用到 `tproxy` 或 `redirect`。
4. **`outbounds`（出站节点与策略组）**：存放所有机场节点（原生通吃 `vless`、`vmess`、`trojan`、`shadowsocks`、`hysteria2`、`tuic`、`wireguard`、`anytls` 等），以及策略组容器——`selector`（手动选择节点）、`urltest`（自动测速择优）和 `direct`（直连出口）。
5. **`route`（核心路由引擎）**：全配置的大脑。新版 sing-box 把协议嗅探（`action: "sniff"`）、DNS 劫持（`action: "hijack-dns"`）、广告拦截（`action: "reject"`）以及域名/IP 规则匹配全部统一成了按顺序执行的路由规则链，并配合轻量级 `rule_set`（`.srs`）实现毫秒级分流。
6. **`experimental`（实验与增强模块）**：名字叫实验，其实里面两个功能几乎是现代标配——`clash_api`（兼容 Yacd / MetaCubeXD 等 Web 面板，方便在浏览器里点选节点和看实时连接）和 `cache_file`（本地 SQLite 缓存，持久化你上次手动选中的节点、远程 `.srs` 规则集缓存以及 FakeIP 映射表，重启不断记忆）。

下面给出一份精简但结构符合现代 sing-box（1.11+ 路由动作规范）的骨架参考，方便你对照理解各模块怎么咬合在一起：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      {
        "tag": "dns_proxy",
        "address": "https://1.1.1.1/dns-query",
        "detour": "Proxy"
      },
      {
        "tag": "dns_direct",
        "address": "https://223.5.5.5/dns-query",
        "detour": "direct"
      }
    ],
    "rules": [
      {
        "rule_set": "geosite-cn",
        "server": "dns_direct"
      }
    ],
    "final": "dns_proxy",
    "strategy": "prefer_ipv4"
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true
    },
    {
      "type": "mixed",
      "tag": "mixed-in",
      "listen": "127.0.0.1",
      "listen_port": 7897
    }
  ],
  "outbounds": [
    {
      "type": "selector",
      "tag": "Proxy",
      "outbounds": ["Auto", "Node-HK", "Node-SG", "direct"]
    },
    {
      "type": "urltest",
      "tag": "Auto",
      "outbounds": ["Node-HK", "Node-SG"],
      "url": "https://www.gstatic.com/generate_204",
      "interval": "3m",
      "tolerance": 50
    },
    {
      "type": "direct",
      "tag": "direct"
    }
  ],
  "route": {
    "auto_detect_interface": true,
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "Proxy"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-cn.srs",
        "download_detour": "Proxy"
      }
    ],
    "final": "Proxy"
  },
  "experimental": {
    "cache_file": {
      "enabled": true,
      "store_fakeip": true
    },
    "clash_api": {
      "external_controller": "127.0.0.1:9090"
    }
  }
}
```

看懂上面这份骨架后，你再去读机场下发或者转换工具生成的几千行 JSON，就不会觉得眼花缭乱了——本质上只是把 `outbounds` 里的节点数组拉长了、把 `rule_set` 按流媒体/AI/广告拆细了而已。

---

## 三、为什么移动端和软路由都在吹 `.srs` 二进制规则集？

如果你在 iPhone 上用过早期依赖传统 `geosite.dat` 和 `geoip.dat` 的客户端，一定遇到过那种莫名其妙的体验：代理开着好好的，刷着刷着突然顶部 VPN 图标一闪就断了，切回客户端一看已经停止运行。

背后的罪魁祸首就是 **iOS 的 50MB Network Extension 内存硬上限**。苹果规定，任何 VPN 后台扩展进程只要瞬时内存超过 50MB，系统二话不说直接杀进程（OOM）。而传统的 `geosite.dat` + `geoip.dat` 加起来动辄二三十兆，启动时一股脑反序列化加载进内存，再加上连接表和 TLS 缓冲区，稍微开几个并发网页就撞墙崩溃；老旧的低内存路由器（比如 64MB/128MB 内存的 OpenWrt 设备）也是一模一样的死法。

sing-box 推出的 **`.srs`（Sing-box Rule-Set）二进制规则集** 彻底改变了游戏规则：
- **按需拆包，不用背一整座图书馆**：你只分流国内网站和广告，就只需要加载 `geosite-cn.srs` 和 `geoip-cn.srs` 这两个加起来只有几百 KB 的精简二进制文件，不需要把全球几百个冷门分类全塞进内存；
- **专为极速匹配和极低内存设计的二进制结构**：`.srs` 文件在编译时就把域名后缀树和 IP CIDR 前缀树压缩编排好了，客户端启动时读取几乎是毫秒级，内存占用比传统 `.dat` 暴跌一个数量级；
- **支持远程热更新且配合 `cache_file` 断网也能起**：在配置里把远程 `.srs` 挂载好并打开 `cache_file`，首次拉取后就会缓存到本地数据库，以后每天后台静默按 `update_interval` 自动更新，哪怕某次开机时还没联网，客户端也能直接用本地缓存秒启。

如果你自己有一堆公司内网域名或私有规则，也可以把纯文本的规则写成 `.json` 源文件，直接用命令行 `sing-box rule-set compile my-rules.json` 一键编译成 `my-rules.srs` 本地引用，执行效率和官方规则集完全一致。

---

## 四、机场订阅接入 sing-box 的三条现实落地路线

目前行业里的真实情况是：几乎所有机场都标配 Clash（Mihomo）订阅和通用 V2Ray 订阅，但**直接原生提供最新主版本 sing-box JSON 订阅的机场还不是 100% 覆盖**（或者部分机场后台的 sing-box 模板还停留在旧版 1.8/1.10 语法，导入最新 1.11/1.12 客户端会直接报语法警告或错误）。

结合这几年的实际使用经验，下面三条路线基本覆盖了所有用户的落地姿势：

### 路线一：机场原生提供最新 sing-box 订阅（最省心，适合官方客户端）
如果你的机场后台已经明确提供了「sing-box 订阅链接」，在 **SFA（Android）**、**SFI（iOS）** 或 **SFM（macOS）** 里操作非常干净：
1. 打开客户端进入 **Profiles（配置）** 页面，点击右上角新建；
2. 名称自定义，类型（Type）选 **`Remote`（远程）**；
3. 粘贴机场提供的 sing-box 订阅 URL，打开 **Auto Update（自动更新）**，周期设成 `1440` 分钟（24 小时）即可；
4. 点击创建拉取成功后，切回 **Dashboard（仪表盘）**，选中这份配置点启动，随后进入 **Groups（分组）** 页面测速选节点即可。

### 路线二：借助多格式第三方 sing-box 前端自动解析（最推荐给绝大多数人）
如果你看中了 sing-box 内核的省电、全协议兼容和 `.srs` 低内存，但手里的机场只提供 Clash YAML 或通用 Base64 订阅，完全没必要自己手搓 JSON。直接安装 **Karing**（全平台覆盖，iOS/Android/macOS/Windows 都有，内置自动转换且跟进最新内核极快）、**Hiddify** 或 **GUI.for.SingBox**（Windows/macOS/Linux 桌面端）。

你只需要像用普通客户端一样把机场的 Clash 或通用订阅链接粘进去，这些前端会在本地把节点提取出来，套上与当前内置 sing-box 版本严格匹配的规则模板直接运行。既享受了 sing-box 的性能红利，又彻底绕开了「模板版本跟内核对不上」的报错噩梦。

### 路线三：开源转换脚本 / 自托管统一配置（适合全端极客与多机场聚合）
如果你手里同时捏着两三家机场、外加几台自己搭的 VPS，而且希望 iPhone、Mac、Windows 和家里软路由全部用同一套丝毫不乱的自定义分流规则，最高级的玩法是用开源转换方案（例如 `sing-box` 社区的 `sub-store` 本地自建实例、或本地运行的开源转换脚本）把多个机场订阅聚合成一份严格针对当前 sing-box 版本的 JSON，托管在自己的私有对象存储或加密接口上，所有设备直接订阅你自己的聚合地址。

> **安全提醒**：千万不要把你的付费机场订阅链接随便粘进搜索引擎搜出来的陌生「免费在线订阅转换网站」！机场订阅 URL 里包含你的账户鉴权密钥，交给来路不明的第三方在线转换后端，轻则订阅被记录白嫖流量，重则被静默替换成恶意中间人节点。要做订阅转换，要么用上面路线二的**本地客户端内置转换**，要么自己部署开源的 `Sub-Store` / `subconverter`。

---

## 五、挑配对机场：sing-box 用户该重点看什么？

sing-box 天生就是为 **VLESS Reality、Hysteria2、TUIC v5、Trojan、Shadowsocks** 这些现代协议准备的。用它搭配机场时，最舒服的状态是「机场协议跟得上时代、订阅节点命名规范（方便按地区正则分组）、而且主力加备用能随时无缝切换」。

结合梯子星球 [机场品牌库](/brands/) 里支持现代主流协议、可直接对接 Karing/Hiddify/GUI.for.SingBox 或转换接入 sing-box 官方客户端的六家主力品牌，你可以按自己的多端习惯来配对：

- **全端主力兼高性价比长驻**：日常在手机 SFI/SFA 和电脑之间来回切换、流量偏轻中度的话，[光年梯](/brands/guangnianti/) 的 89 元/年限时年付档（每月 50G）配合优惠码 `GNT80` 挂全端常驻非常划算；如果平时在桌面和移动端都要看高清流媒体或跑大流量研发，直接上它的 18 元 120G、220G 或 450G 月付档就能稳稳接住。
- **全档位覆盖 + 不限时防失联二号配置**：在 sing-box 里放两份 Profile 切换只需要点一下，[极连云](/brands/jilianyun/) 既有从 18 元 100G 到 122 元 1T 的完整月付阶梯和 96 元/年（每月 60G）的限时年付，还提供 **399 元 600G 不限时一次性流量包**（月底不清零，用完为止），用优惠码 `JLY888` 配一份当作 sing-box 的「备用救急 Profile」，主力偶发波动时三秒切换过去，平时放半年也不心疼。
- **按月灵活续费、中段流量扎实**：不想一次性买年付的朋友，[快狸](/brands/kuaili/) 15 元 50G 起步，35 元灵狸档直接给到 250G 月流量（优惠码 `kl888`）；[速界](/brands/sujie/) 同样 15 元 50G 起步，25 元极速版 130G 一路覆盖到 1T（优惠码 `sujie888`），节点地区结构规整，导入 Karing 或做成 sing-box 聚合模板都很顺手。
- **跨上游交叉备份与多留余量**：想给主力配一家独立上游做多路线容灾，[边缘节点](/brands/bianyuanjiedian/) 25 元/100G 起步（优惠码 `xk808`）是个干净的二号位选择；要是多设备同时在线总觉得 50G/100G 档差那么一点就撞红线，[可信云](/brands/kexinyun/) 从 15 元 60G、25 元 150G 到 200 元 1.2T，每一档都比同价位多出 20% 左右的流量余量（优惠码 `kxy80`），多端共享时宽松很多。

---

## 六、四大平台的实战落地细节

同样一份核心逻辑，在不同操作系统上跑起来，总有几个平台专属的小脾气需要注意：

### 1. iOS / iPadOS（SFI）与 macOS（SFM）的丝滑联动
如果你是苹果全家桶用户，官方 SFI 和 SFM 有一个非常低调但极香的功能：**iCloud 同步配置**。你在 Mac 上把 JSON 配置文件改好、测通、确认无报错，直接存成 iCloud Profile，iPhone 和 iPad 打开 SFI 就能自动同步拿到同一份配置，连扫码和隔空投送都省了。

在 macOS 上下载 SFM 时有个细节：App Store 版本受苹果沙盒限制，而 GitHub Releases 提供的独立安装包（Standalone DMG）支持直接注册系统级扩展，对命令行终端和自定义本地文件路径的兼容性更好。另外，在 iOS 上务必把不用的旧版 `.dat` 规则全部替换成 `.srs` 远程二进制规则集，并在配置里确保 `tun` 的 `mtu` 保持默认或合理值（如 `9000` / `1500`），避免蜂窝网络下偶发卡顿。

### 2. Android（SFA）的分应用代理与后台保活
在安卓上用官方 SFA，最实用的功能之一是 **Per-App Proxy（分应用代理）**。可以在设置里直接开启「绕过模式（Exclude）」，把国内网银 App、微信、支付宝、地图导航和本地视频软件勾选排除，让它们压根不经过虚拟网卡，既省电又能彻底避免某些银行 App 检测到代理环境弹窗报错。

国产定制安卓系统（如澎湃 OS、ColorOS、OriginOS、HarmonyOS）杀后台非常激进，装完 SFA 后顺手把电池优化改成「无限制」、在多任务界面给应用加把锁，并开启系统 VPN 设置里的「始终开启的 VPN」（注意别随便勾选「阻止未经 VPN 的连接」，否则机场维护时手机会完全断网）。

### 3. Windows 桌面端的正确打开方式
sing-box 官方没有做 Windows 原生 GUI，直接在 PowerShell 里敲 `sing-box run -c config.json` 对普通人来说显然太硬核。Windows 用户更推荐两条舒服的路径：
- **想要纯正 sing-box 体验**：用开源的 **GUI.for.SingBox**、**Karing** 或 **Hiddify**，自动管理内核更新、系统代理开关、TUN 虚拟网卡驱动和开机自启；
- **习惯老牌工具**：用 **[v2rayN](/clients/v2rayn/)**，在核心设置里把 Hysteria2 / TUIC 以及 TUN 驱动核心全部指定给 `sing-box`，兼得两家之长。

### 4. Linux 服务器与 OpenWrt 软路由
在 Linux 上，sing-box 的优势会被彻底放大。通过官方 APT/DNF 源安装后，配合 `systemd` 托管，常驻内存往往只有二三十 MB。如果你在 OpenWrt 软路由上部署，现在社区维护得非常成熟的 **HomeProxy**（或者 ImmortalWrt 官方源集成的 sing-box 组件）可以直接在 LuCI 网页后台完成节点订阅、`.srs` 分流和 nftables TProxy 透明代理，老旧路由器跑起来也不喘气。更详细的 Linux 守护进程与命令代理玩法可以对照 [Linux 机场客户端选择指南](/clients/linux/)。

---

## 七、进阶实战：DNS 防泄漏设计、FakeIP 取舍与 `detour` 链式代理

只要你开始自己微调 sing-box 配置，很快就会撞上两道真正区分「能用」和「好用」的分水岭：一道是 **DNS 分流策略**，另一道是 **链式代理（前置机场 + 固定落地节点）**。把这两块弄透，sing-box 的威力才算真正释放出来。

### 1. DNS 为什么是 sing-box 配置里最容易写烂的部分？

很多人觉得只要节点延迟低、带宽大，上网就一定快。可实际用起来却发现：打开国内购物网站图片半天刷不出来，或者连着新加坡节点访问 AI 工具却被提示所在地区不支持。十次里有八次，锅都在 DNS 没分干净。

在 sing-box 里设计 DNS 分流，核心只抓三条原则：
- **国内域名必须交给国内 DNS 解析，且走直连**：像淘宝、微信、B 站这些国内大厂都做了极其细致的省份/运营商 CDN 调度。如果你把国内域名扔给了海外的 `1.1.1.1` 或 `8.8.8.8`，返回给你的可能是新加坡甚至美国的海外回源节点，国内网页瞬间慢成蜗牛；
- **海外域名必须在代理隧道内解析（或交给 FakeIP）**：不要在本地直接用明文 UDP 去问海外 DNS，否则不仅极易遭遇 DNS 污染拿到假 IP，还会暴露你的访问记录。在 sing-box 的 `dns.servers` 里，给海外 DoH 服务器配好 `"detour": "Proxy"`，就能让解析请求老老实实从代理节点出去；
- **国内用 Real-IP，海外可按需选 FakeIP 或远程解析**：开启 FakeIP 后，本地应用发起海外域名请求时，sing-box 瞬间返回一个 `198.18.x.x` 的虚拟 IP，根本不等远端 DNS 返回，然后再把真实域名直接塞给代理节点去远端解析。体感上网页「秒开」的爽感很大一部分就来自这里。但如果你平时频繁在终端里 `dig` / `nslookup` 排障，或者某些老旧软件、公司内网客户端对 `198.18.x.x` 水土不服，也可以通过 DNS 规则只对海外域名启用 FakeIP，把国内域名和私有后缀全部留给真实 IP。

### 2. 用 `detour` 几行 JSON 搭出「机场中转 + 固定纯净落地」链式代理

这可能是 sing-box 让无数重度开发者和跨境业务用户爱不释手的设计：**任何出站协议（outbound）里，只要加一行 `"detour": "前置节点或策略组名"`，就能瞬间变成链式代理。**

举个最真实的场景：很多机场节点虽然晚高峰速度和稳定性都很棒，但因为是多人共享出口 IP，拿去登某些风控极严的海外银行、PayPal 或者特定 AI 开发平台时，偶尔会弹验证码甚至风控锁号；反过来，你自己买的冷门静态住宅 VPS 落地 IP 极其干净，可直连国内网络又丢包卡顿得没法用。

在 sing-box 里，你完全可以把这两者的长处拼起来——让流量先走机场的优质香港/日本专线节点做「前段高速传输」，再在出站里通过 `detour` 转发给你的静态落地节点做「最终出口」：

```json
{
  "outbounds": [
    {
      "type": "socks",
      "tag": "Clean-Landing-US",
      "server": "203.0.113.10",
      "server_port": 1080,
      "username": "myuser",
      "password": "mypassword",
      "detour": "Proxy"
    }
  ]
}
```

写完之后，在 `route.rules` 里把需要固定纯净 IP 的域名（比如你常登的几个海外账号域名）指向 `"outbound": "Clean-Landing-US"`。从此日常刷视频、查资料照旧走普通机场高速线路，只有那几个关键网站自动走「机场专线 → 纯净静态落地」双跳链路，既稳如专线又独享干净 IP。相比传统客户端需要配复杂的端口转发或中继规则，sing-box 这一行 `detour` 干净得不像话。

---

## 八、不吹不黑：sing-box 和 Clash（Mihomo）到底该怎么选？

逛社区时经常能看到两派用户互相争论「Mihomo 和 sing-box 谁才是终极答案」。其实把两套内核都长期跑过一年以上就会明白，它们根本不是你死我活的替代关系，而是各自踩准了不同的使用重心：

| 对比维度 | Clash 生态（Clash Verge Rev / Mihomo Party） | sing-box 生态（SFA / SFI / SFM / Karing） |
| :--- | :--- | :--- |
| **机场开箱即用度** | **绝对领先**：几乎 100% 机场原生提供现成 YAML 订阅，复制粘贴即跑 | **中等**：原生提供最新主版本 JSON 订阅的机场仍属少数，常需套 Karing/Hiddify 或自转换 |
| **配置文件易读性** | YAML 支持注释、人类阅读和手改规则都很轻松，Merge 覆写体验成熟 | 标准 JSON 不允许注释，手写门槛偏高，但机器生成与严格校验更不容易出隐性歧义 |
| **移动端内存与省电** | 表现不错，但 iOS 端第三方商业客户端（Stash/Shadowrocket）大多收费 | **极强**：原生 `.srs` 二进制规则集 + 免费开源 SFI/SFA，iOS 50MB 内存墙下极度从容 |
| **版本升级兼容性** | 向后兼容相对温和，两年前的老规则改几行照样能跑 | **演进激进**：跨大版本经常废弃旧字段，要求配置模板紧跟内核版本 |
| **协议支持广度** | VLESS Reality、Hysteria2、TUIC、AnyTLS 等主流现代协议均已完整覆盖 | 同等甚至更早跟进前沿协议，原生集成度极高，且支持双向入站/出站服务端与客户端一体 |

**给三类用户的实在建议**：
- **桌面为主、图省事、不想研究 JSON 语法**：继续稳稳用 **[Clash Verge Rev](/clients/clash-verge-rev/)** 或 **Mihomo Party**，把精力留给工作和生活，完全没必要为了追新而强上纯手写 sing-box；
- **iOS + Android + macOS 多端党，且不想在苹果外区商店花钱买收费客户端**：官方 **SFI + SFA + SFM**（配合机场原生订阅或自建转换）或者 **Karing** 是目前最香的免费开源组合；
- **Linux 服务器、OpenWrt 软路由、以及需要 `detour` 链式落地与全端统一规则的进阶玩家**：花一个周末把 sing-box 的 JSON 骨架和 `.srs` 规则集吃透，后面几年你会发现它顺手得离谱。

---

## 九、sing-box 版本迁移与高频排障手册（新手最容易踩的 9 个坑）

sing-box 在开源圈里出了名的「不背历史包袱」——只要作者觉得旧配置设计不够优雅，就会在新主版本里标记 `deprecated`，再过一两个版本直接移除。这也是为什么新手在网上随便抄一份去年的 JSON 模板，放进新版客户端里经常直接满屏红字报错。

遇到启动失败别慌，先对照下面这九个高频坑位逐一排查：

### 1. 启动报错 `unknown field "geoip"` / `geosite is removed`
**原因**：sing-box 从 1.8 引入 `rule_set`，到 1.12 已经彻底移除了老旧的 `geoip` 和 `geosite` 配置块与路由字段。  
**解法**：把模板里所有 `"geosite": ["cn"]`、`geoip: ["cn"]` 替换成 `"rule_set": ["geosite-cn", "geoip-cn"]`，并在 `route.rule_set` 中挂载对应的 `.srs` 二进制规则集。如果是机场原生订阅报这个错，提醒机场客服更新 sing-box 模板，或改用 Karing / Hiddify 自动生成最新配置。

### 2. 报错 `inbound sniff is deprecated` 或 `outbound "dns-out" / "block" is deprecated`
**原因**：从 sing-box 1.11 开始，原本写在 `inbounds` 里的 `"sniff": true`、以及 `outbounds` 里专门占位用的 `{"type": "dns", "tag": "dns-out"}` 和 `{"type": "block", "tag": "block"}` 被重构为了更清晰的 **路由动作（Rule Actions）**。  
**解法**：删掉入站里的 `sniff` 和出站里的 `dns`/`block` 占位对象，改在 `route.rules` 最前面直接写 `{"action": "sniff"}` 和 `{"protocol": "dns", "action": "hijack-dns"}`，拦截广告则直接写 `{"rule_set": "ads", "action": "reject"}`。代码更短，逻辑也更直观。

### 3. 报错 `missing default domain resolver` 或节点域名无法解析
**原因**：较新版本的 sing-box 要求明确节点服务器域名（比如你的机场节点地址 `hk1.example.com`）由哪个本地 DNS 解析，防止它傻傻地试图通过代理自己去解析自己，形成「先有鸡还是先有蛋」的死锁。  
**解法**：在 `route` 下配置 `"default_domain_resolver": "dns_direct"`（指向一个走 `direct` 出口的国内可靠 DNS，如 `223.5.5.5` 或 `119.29.29.29`），或者在对应节点/拨号配置里显式指定 `domain_resolver`。

### 4. 开启 TUN 后本地完全断网，日志疯狂刷屏回环连接
**原因**：最常见的原因是 `route` 里漏写了 `"auto_detect_interface": true`（在桌面端和 Linux 命令行尤其致命），导致代理内核发往远端机场服务器的加密数据包，又被系统默认路由吸回了 TUN 虚拟网卡，原地无限打转。  
**解法**：在 `route` 顶层加上 `"auto_detect_interface": true`，同时在路由规则前部放行私有局域网 IP（`"ip_is_private": true, "outbound": "direct"`）。

### 5. 首次启动卡死在下载 `.srs` 规则集
**原因**：如果你把 `.srs` 规则集的 `url` 指向了 `raw.githubusercontent.com`，同时 `download_detour` 写成了 `direct`，在国内网络环境下拉 GitHub 经常超时，导致内核一直卡在初始化阶段。  
**解法**：把 `download_detour` 设为你的代理总出口（如 `"Proxy"`），或者给 `.srs` 换用国内可稳定访问的 CDN 镜像地址；同时一定要开启 `experimental.cache_file.enabled: true`，这样只要成功拉下来一次，后续重启就再也不会卡初始化了。

### 6. 切换了节点，但网页看到的出口 IP 还是旧节点
**原因**：两个常见因素——第一是浏览器或 HTTP/3（QUIC）保持着旧的长连接复用了之前的 TCP/UDP 会话；第二是你的配置里 `urltest` 自动测速组的 `interval` 刚触发了一次重选。  
**解法**：切换节点后，在面板里点一下「断开全部连接（Close All Connections）」或者刷新页面重试；如果你不想让自动测速频繁跳来跳去导致银行/AI 账号风控，直接把 `Proxy` 策略组切到一个固定的手动节点，别一直挂在 `Auto` 上。

### 7. 怎么快速验证一份手改的 JSON 有没有语法错？
**解法**：千万别盲目往手机 SFI 里传完再看红屏。在电脑终端里跑一句官方自带的体检命令：
```bash
sing-box check -c config.json
```
只要有任何字段拼写错误、多了一个逗号、或者踩中了当前版本已废弃的旧语法，它会精确指出哪一行、哪个字段不合法。看到无输出返回状态码 `0` 再推到手机或服务器上，能省下大量来回折腾的时间。

---

## 十、延伸阅读

- 深入了解 sing-box 的内核设计与协议生态：[sing-box 协议与客户端生态](/protocols/sing-box/)
- 对比各移动端最佳客户端方案：[Android 机场客户端指南](/clients/android/) 与 [iOS 机场客户端指南](/clients/ios/)
- 了解新一代抗封锁核心协议：[VLESS 协议与 Reality 完整解析](/protocols/vless/)
- 查看 Linux 命令行与透明网关实战：[Linux 机场客户端选择指南](/clients/linux/)
