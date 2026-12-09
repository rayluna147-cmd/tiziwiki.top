---
permalink: "clients/linux"
title: "Linux机场客户端选择指南"
seoTitle: "Linux机场客户端选择指南｜sing-box、Mihomo与命令行代理 - 梯子星球"
description: "系统解析 Linux 桌面版与无头服务器环境的机场客户端方案：Clash Verge Rev、Mihomo、sing-box 与 v2rayN，涵盖 systemd 守护进程、TUN 路由与命令行代理配置。"
category: "clients"
tags:
  - "Linux"
  - "sing-box"
  - "Mihomo"
  - "命令行代理"
  - "systemd"
keywords:
  - "Linux机场"
  - "Linux机场客户端"
  - "Linux代理客户端"
  - "Linux V2Ray"
  - "Linux sing-box"
  - "Linux Clash"
  - "liunx机场"
  - "Ubuntu代理客户端"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "在 Linux 平台上选择机场客户端需要区分「桌面环境（GUI）」与「无头服务器/纯终端（CLI）」两类场景：Ubuntu、Fedora、Arch 等桌面发行版首选 Clash Verge Rev 或 v2rayN 图形客户端；无桌面环境、开发机或软路由旁路由则首选直接部署 Mihomo（原 Clash.Meta）或 sing-box 二进制内核，通过 systemd 常驻后台，并结合环境变量、ProxyChains 或 TUN/TProxy 实现精细化代理。"
featured: false
faqs:
  - question: "Ubuntu / Debian 桌面版最省心的机场客户端是什么？"
    answer: "首选 Clash Verge Rev 的 `.deb` 原生安装包。它会自动处理桌面图标与依赖，支持 GNOME/KDE 系统代理自动写入，安装服务模式后也能一键开启 TUN 虚拟网卡，体验与 Windows、macOS 几乎一致。"
  - question: "Linux 服务器没有图形界面（Headless）怎么使用机场订阅？"
    answer: "在无图形界面的 Linux 主机上，最稳妥的做法是直接下载 Mihomo 或 sing-box 单文件二进制内核，通过 `curl` 定期拉取机场订阅配置文件，再使用 `systemd` 将内核托管为系统服务常驻后台，最后通过本地端口环境变量或 TUN 模式转发流量。"
  - question: "Linux 终端配置了 `http_proxy` 环境变量，为什么 `ping` 或 `apt` 不走代理？"
    answer: "两个原因：一是 `ping` 使用 ICMP 协议，而 HTTP/SOCKS 代理仅工作在 TCP/UDP 应用层，无法代理 ICMP；二是 `sudo apt update` 默认会重置普通用户的环境变量，需在 `/etc/apt/apt.conf.d/` 中显式配置 APT 代理，或直接开启 TUN 模式在网络层接管。"
  - question: "Mihomo 和 sing-box 在 Linux 上哪个更适合作为后台常驻服务？"
    answer: "两者都非常优秀。如果机场直接提供 Clash YAML 订阅，直接用 Mihomo 可省去订阅转换步骤，配合 Web 控制面板（如 MetacubeXD / Yacd）远程管理极方便；如果追求更低的内存占用、统一 JSON 配置以及强大的 TProxy/TUN 透明代理能力，sing-box 是极佳选择。"
  - question: "Linux 开启 TUN 模式需要什么权限？"
    answer: "创建 `/dev/net/tun` 虚拟网卡并修改系统路由表需要 `CAP_NET_ADMIN` 权限（或直接以 root 权限通过 systemd 运行）。桌面版客户端通常通过安装系统服务或 `setcap` 赋权来实现免密启动 TUN。"
references:
  - title: "Mihomo (MetaCubeX) Linux 部署文档"
    url: "https://wiki.metacubex.one/"
    note: "包含 Linux 二进制运行、systemd 服务配置与 Web UI 控制面板说明。"
  - title: "sing-box 官方文档"
    url: "https://sing-box.sagernet.org/"
    note: "涵盖 Linux 安装包源、TUN 入站配置与透明代理路由指南。"
  - title: "Clash Verge Rev Linux 发行版"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
    note: "提供 .deb、.rpm 与 .AppImage 格式的桌面安装包。"
relatedPermalinks:
  - "clients/clash-verge-rev"
  - "clients/clash-meta"
  - "clients/sing-box"
  - "clients/v2rayn"
  - "clients/windows"
  - "clients/macos"
---

在 Windows 和 macOS 上，找个机场客户端基本就是「下安装包 → 粘订阅 → 开开关」三步走；但到了 Linux 世界，事情一下子就分叉了。有人用的是日常办公的 Ubuntu 24.04 或 Arch + KDE 桌面工作站，有人面对的是连显示器都没有的局域网 Ubuntu Server 开发机、Docker 宿主机、树莓派或者软路由旁路由，还有不少人是在 Windows 里的 WSL2 折腾 Python 和容器。

顺便提一句，后台搜索词里经常能看到不少同学手快拼成 `liunx机场`，其实大家找的都是同一件事：怎么在 Linux 里把机场订阅稳稳接进来，让浏览器、Git、Docker、pip、apt 这些日常工具不再动不动卡死在连接超时上，而且尽量别把宿主机原本好端端的网络路由搞崩。

梯子星球这篇指南不讲虚的，直接按 **「桌面 GUI 路线」** 和 **「无头服务器 / 纯命令行路线」** 拆开，把从选型、systemd 托管、开发工具逐一走代理，到 TUN / DNS 排坑的真实工作流全摊开讲透。

---

## 一、先定路线：Linux 主流机场客户端全景对比

Linux 生态里工具看着五花八门，其实底层核心逃不出 Mihomo、sing-box、Xray 这三个，差别只在于你需不需要图形界面，以及你想把代理粒度控制在应用层还是网络层。

| 方案名称 | 运行形态 | 底层内核 | 推荐安装方式 | 内存占用 | 最适合的场景 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Clash Verge Rev](/clients/clash-verge-rev/)** | 桌面 GUI | Mihomo | `.deb` / `.rpm` / AUR（次选 AppImage） | 低（Tauri 架构） | Ubuntu、Debian、Fedora、Arch 等日常桌面发行版首选 |
| **Mihomo Party** | 桌面 GUI | Mihomo | `.deb` / `.rpm` / AUR | 中 | 桌面用户，希望 DNS、覆写、子配置、WebDAV 同步全图形化操作 |
| **[v2rayN](/clients/v2rayn/)** | 桌面 GUI | Xray / sing-box / Mihomo | `.deb` / `.rpm` / tar.gz | 低～中 | 同时维护机场订阅与自建 VLESS Reality 节点的开发者桌面 |
| **[Mihomo](/clients/clash-meta/) CLI** | 无头后台服务 | Mihomo | 单文件二进制 + `systemd` | 极低 | 无桌面开发机、实验室 GPU 服务器、Docker 宿主机、旁路由 |
| **[sing-box](/clients/sing-box/) CLI** | 无头后台服务 | sing-box | 官方 APT/RPM 源或二进制 + `systemd` | 极低 | 追求极致低内存、原生 TProxy/TUN 透明代理与统一 JSON 路由的进阶用户 |

**一眼选型法则**：
- 电脑接了显示器、跑着 GNOME / KDE / Hyprland 桌面，直接装 **[Clash Verge Rev](/clients/clash-verge-rev/)**（或者喜欢多内核列表就装 **[v2rayN](/clients/v2rayn/)**）；
- 纯 SSH 连进去的 Linux 服务器、内网编译机、GPU 训练机，别折腾什么 X11 转发去开图形客户端，老老实实上 **Mihomo CLI + systemd**（如果你机场给的是 Clash YAML 订阅，这是最省心的）或者 **sing-box CLI + systemd**（如果你偏爱原生包管理源和低开销 JSON 配置）。

---

## 二、桌面发行版部署实战（Ubuntu / Debian / Fedora / Arch）

在 Linux 桌面上装代理客户端，踩坑大多不在代理本身，而在桌面环境差异、Wayland 托盘和权限机制上。

### 1. 打包格式怎么选：原生包永远排在 AppImage 前面

去 GitHub Releases 下载 **[Clash Verge Rev](/clients/clash-verge-rev/)** 时，你会同时看到 `.deb`、`.rpm` 和 `.AppImage` 三种文件：
- **Ubuntu / Debian / Linux Mint / Pop!_OS**：无脑选 `.deb`，终端直接 `sudo apt install ./Clash.Verge_*.deb`，APT 会自动补齐 `libwebkit2gtk` 等运行时依赖，卸载也干净；
- **Fedora / Rocky / RHEL**：选 `.rpm`，用 `sudo dnf install ./Clash.Verge-*.rpm`；
- **Arch Linux / Manjaro / EndeavourOS**：直接走 AUR，比如 `yay -S clash-verge-rev-bin`（注意带 `-bin` 后缀，不然本地从头编译 Rust + 前端能把你 CPU 烤半小时）；
- **尽量少用 `.AppImage`**：虽然双击就能跑，但 AppImage 在注册桌面启动器、关联系统服务模式（Service Mode）和开机自启时常常水土不服，只适合临时试用。

### 2. Wayland 桌面看不到托盘图标？两个常见解法

现在的 Ubuntu 24.04、Fedora Workstation 默认都切到了 Wayland。很多人装完客户端一关主窗口，发现右上角根本找不到托盘小图标，以为程序崩了，其实它还在后台默默跑着。
- **GNOME 桌面**：安装系统扩展 `gnome-shell-extension-appindicator`（Ubuntu 默认通常已装，Fedora 需手动装 `gnome-shell-extension-appindicator` 并在 Extensions 里启用 `AppIndicator and KStatusNotifierItem Support`），注销重登即可看到托盘；
- **KDE Plasma 桌面**：系统托盘对 StatusNotifierItem 原生支持最好，一般开箱即显；
- **部分 Nvidia 闭源驱动 + Wayland 出现窗口白屏/黑屏**：这是 WebKitGTK 硬件加速的老毛病，启动命令前加上环境变量 `WEBKIT_DISABLE_DMABUF_RENDERER=1`（或写进 `.desktop` 文件的 `Exec=` 头部）通常立竿见影。

### 3. 系统代理 vs TUN 模式：桌面端怎么取舍？

在 GNOME 或 KDE 里打开客户端的「系统代理」，本质上是往 `gsettings`（GNOME）或 `kioslaverc`（KDE）写入本地代理地址（例如 `127.0.0.1:7897`）。
- Chrome、Chromium、Firefox（设为使用系统代理）、部分 Electron 应用会立刻生效；
- **但终端里的 `curl`、`git`、Docker、`pip` 往往完全不理会桌面系统代理**（或者只在新开的终端里偶尔继承一部分）。

所以 Linux 桌面用户的最佳体验其实是两种二选一：
1. **省心全接管派**：在 Clash Verge Rev 里安装 **Service Mode**，打开 **TUN 模式**，同时把「系统代理」关掉。从此不管是终端、VS Code 远程插件、Docker 拉镜像还是浏览器，全系统按规则自动分流；
2. **洁癖精细派**：不开 TUN，只留本地混合端口 `127.0.0.1:7897`，浏览器装 SwitchyOmega，终端写一对 `proxy_on` / `proxy_off` 别名，按需开关，绝不碰系统路由表。

---

## 三、无头服务器与纯命令行部署架构（Mihomo / sing-box）

在实验室 GPU 服务器、内网构建机或者云端开发机上，没有桌面环境，最稳、最容易维护的架构就是：**单文件二进制内核 + systemd 守护进程 + 本地/SSH 转发 Web 控制面板**。

### 路线 A：Mihomo + systemd + 自动更新订阅（最契合 Clash 订阅）

如果你的机场直接提供 Clash YAML 订阅，这套方案从零配到跑起来不超过五分钟。

#### 1. 安装 Mihomo 二进制文件
先确认你的 CPU 架构（`uname -m`，常见的是 `x86_64` 对应 `amd64`，树莓派或 ARM 服务器 `aarch64` 对应 `arm64`），从官方 GitHub Releases 下载对应压缩包并解压：

```bash
# 示例：以 amd64 为例（版本号请替换为最新 Release）
gzip -d mihomo-linux-amd64-*.gz
sudo mv mihomo-linux-amd64-* /usr/local/bin/mihomo
sudo chmod +x /usr/local/bin/mihomo
mihomo -v
```

#### 2. 准备配置目录并拉取订阅
创建配置目录 `/etc/mihomo`，用 `curl` 拉取机场订阅。注意加上 `-A "clash.meta"`（或者 `mihomo`），确保机场后端能识别出你是现代内核，从而下发 VLESS Reality、Hysteria2 等全部新协议节点：

```bash
sudo mkdir -p /etc/mihomo
sudo curl -L -A "clash.meta" "你的机场Clash订阅链接" -o /etc/mihomo/config.yaml
```

拉下来之后，建议检查一下 `/etc/mihomo/config.yaml` 顶部这几个关键字段：
- `mixed-port: 7897`（统一监听 HTTP + SOCKS5 的本地端口，别忘确认端口没被占用）
- `allow-lan: false`（单机开发用保持 `false`；如果是做局域网共享代理再改 `true`）
- `external-controller: 127.0.0.1:9090`（**强烈建议只监听 `127.0.0.1`**，千万别裸奔监听 `0.0.0.0` 暴露在公网或校园网里）
- `secret: "你自己的随机高强度密码"`（给控制面板加把锁）

#### 3. 编写 systemd 守护服务
创建 `/etc/systemd/system/mihomo.service`：

```ini
[Unit]
Description=Mihomo Proxy Daemon
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
RestartSec=5s
LimitNOFILE=1048576

[Install]
WantedBy=multi-user.target
```

启用并启动服务，顺手看一眼日志确认没有报错：

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now mihomo
sudo journalctl -u mihomo -n 30 --no-pager
```

#### 4. 怎么在无头服务器上可视化切节点、测延迟？
很多人以为命令行下就只能盲人摸象，其实完全不用。既然我们在配置里开了 `external-controller: 127.0.0.1:9090`，在你自己的日常电脑上开一条 SSH 端口转发：

```bash
ssh -N -L 9090:127.0.0.1:9090 user@你的Linux服务器IP
```

接着在你自己电脑的浏览器里打开开源面板（如 MetacubeXD 或 Yacd，或者干脆把面板静态文件下载到服务器 `/etc/mihomo/ui` 配合 `external-ui: ui` 本地托管），后端地址填 `http://127.0.0.1:9090` 和你的 `secret`，就能像用桌面软件一样点选节点、看实时流量连接和测延迟，既安全又顺手。

#### 5. 定时安全更新订阅（别直接覆盖！）
很多新手喜欢在 `crontab` 里直接 `curl ... -o /etc/mihomo/config.yaml && systemctl restart mihomo`。这其实很危险——万一某天拉订阅时网络抽风，下回来一个 502 HTML 错误页面直接覆盖了 `config.yaml`，重启后整个代理服务就彻底起不来了。

稳妥的写法是**先下载到临时文件 → 用 `mihomo -t` 校验语法通过 → 再原子替换并重载**：

```bash
#!/usr/bin/env bash
set -euo pipefail

SUB_URL="你的机场Clash订阅链接"
TMP_FILE="/tmp/mihomo-config.yaml"
CONF_DIR="/etc/mihomo"

curl -fsSL --retry 3 -A "clash.meta" "$SUB_URL" -o "$TMP_FILE"
# 用内核自带的配置检查功能验证合法性
/usr/local/bin/mihomo -t -d "$CONF_DIR" -f "$TMP_FILE"

mv "$TMP_FILE" "$CONF_DIR/config.yaml"
systemctl restart mihomo
```

把这个脚本放进 `/usr/local/bin/update-mihomo.sh` 加可执行权限，再配一个每天凌晨 4 点跑一次的 `cron` 或 `systemd timer`，稳得像磐石一样。

### 路线 B：sing-box 官方软件源部署（极低内存与透明代理利器）

如果你偏爱系统原生包管理、希望更新内核直接跟着 `apt upgrade` 走，或者打算在 Linux 上折腾高性能 TProxy / TUN 透明网关，**[sing-box](/clients/sing-box/)** 官方直接维护了 Debian/Ubuntu（APT）、Fedora/RHEL（DNF）和 Arch（AUR/官方源）软件仓库。

以 Debian/Ubuntu 为例，添加官方源安装后会自带标准的 `/etc/sing-box/config.json` 与 `sing-box.service`：

```bash
# 安装完成后，检查 JSON 配置语法是否与当前 sing-box 主版本匹配
sudo sing-box check -c /etc/sing-box/config.json

# 启用并启动服务
sudo systemctl enable --now sing-box
```

需要注意的一点是：sing-box 的配置是严格校验的 JSON，而且不同主版本（1.10 / 1.11 / 1.12）语法演进很快。如果你的机场没有直接提供最新版 sing-box JSON 订阅，建议在可信的本地环境或使用支持新版 `.srs` 规则集的转换工具生成配置后再放进 `/etc/sing-box/config.json`，每次升级 `sing-box` 软件包前也顺手跑一遍 `sing-box check` 防止废弃字段导致服务起不来。

---

## 四、Linux 命令行与研发工具代理配置全集

在服务器上或者不开全局 TUN 的桌面机上，代理内核跑在 `127.0.0.1:7897` 只是第一步。Linux 下每个开发工具「认不认代理、认哪种变量」脾气都不一样，下面把日常最常用的工具挨个捋一遍。

### 1. Shell 会话快捷开关（影响 curl / wget / pip / uv / npm / go / cargo）

千万别把 `export http_proxy=...` 永久写死在 `~/.bashrc` 里！一旦哪天代理服务停了，你连内网服务、本地 `curl` 和常规脚本都会跟着卡死。更好的习惯是在 `~/.bashrc` 或 `~/.zshrc` 里放一对随时开关的函数：

```bash
proxy_on() {
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5://127.0.0.1:7897"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
  export NO_PROXY="$no_proxy"
  echo "Proxy enabled -> 127.0.0.1:7897"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "Proxy disabled"
}
```

大小写两套变量都导出来的原因很实际：有些 Linux 程序只认小写 `https_proxy`（比如部分老版 `curl` 和 Python 库），而另一些（比如 Go 工具链、部分 Node 工具）偏偏只认大写 `HTTPS_PROXY`，两套齐上省得猜。另外，`no_proxy` 里把私有网段排除掉，可以防止访问局域网 GitLab 或本机 API 时被代理拦截。

### 2. APT / DNF 系统包管理器代理

很多人疑惑：「我明明执行了 `proxy_on`，为什么 `sudo apt update` 还是慢如蜗牛？」因为出于安全机制，`sudo` 默认会清空当前用户的环境变量（`env_reset`）。

临时救急可以用 `sudo -E apt update`（保留环境变量），或者干脆为 APT 写一个独立配置 `/etc/apt/apt.conf.d/95proxy`：

```conf
Acquire::http::Proxy "http://127.0.0.1:7897/";
Acquire::https::Proxy "http://127.0.0.1:7897/";
```

Fedora 的 `dnf` 则可以在 `/etc/dnf/dnf.conf` 里加一行 `proxy=http://127.0.0.1:7897`。记得如果哪天停掉了本地代理，要把这两行注释掉，否则 `apt`/`dnf` 会报连接拒绝。

### 3. Docker 守护进程拉取镜像（与容器内代理的区别）

这是 Linux 开发者踩坑率排第一的地方。**`docker pull` 是由后台的 `dockerd` 守护进程发起的，跟你终端里设的 `http_proxy` 半毛钱关系都没有。**

让 `docker pull` 走代理，必须给 `docker.service` 建一个 systemd drop-in 覆盖文件：

```bash
sudo mkdir -p /etc/systemd/system/docker.service.d
sudo tee /etc/systemd/system/docker.service.d/http-proxy.conf <<'EOF'
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7897"
Environment="HTTPS_PROXY=http://127.0.0.1:7897"
Environment="NO_PROXY=localhost,127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
EOF

sudo systemctl daemon-reload
sudo systemctl restart docker
```

顺带区分一下：上面管的是**宿主机拉镜像**；如果你想让**构建镜像（`docker build`）或运行中的容器内部**也能走宿主机代理，可以在宿主机开启 `allow-lan: true`（或监听 `docker0` 网桥地址），然后在 `~/.docker/config.json` 里配置 `proxies` 块，或者在 `docker build` 时通过 `--network=host` 配合 `--build-arg` 传入。

### 4. Git（区分 HTTPS 与 SSH 协议）

- **HTTPS 仓库**（`https://github.com/...`）：只要你开了 `proxy_on`，Git 会自动继承环境变量；也可以只针对 GitHub 单独配代理，不影响公司内网 GitLab：
  ```bash
  git config --global http.https://github.com.proxy http://127.0.0.1:7897
  ```
- **SSH 仓库**（`git@github.com:...`）：`http_proxy` 对 SSH 完全无效！需要借助 `nc`（OpenBSD netcat）或 `socat` 在 `~/.ssh/config` 里走 `ProxyCommand`：
  ```sshconfig
  Host github.com
      HostName ssh.github.com
      Port 443
      User git
      ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
  ```
  把端口顺手改成 `ssh.github.com:443` 还有一个好处：很多公司防火墙封了 22 端口，走 443 加上 SOCKS5 代理，推送代码稳得不行。

### 5. 完全不认环境变量的程序：ProxyChains 与 TUN 模式

遇到某些闭源命令行工具、老旧 Java 客户端或者压根不读环境变量的二进制程序，有两条路：
- **临时单命令包装**：装一个 `proxychains4`，编辑 `/etc/proxychains4.conf` 末尾改为 `socks5 127.0.0.1 7897`，运行命令前加个前缀 `proxychains4 curl https://ipinfo.io` 即可。但要记住 `proxychains4` 基于 `LD_PRELOAD` 动态库劫持，对 **Go 语言静态编译的二进制文件**（比如 Docker、kubectl、Terraform）通常是无效的；
- **终极全系统接管**：直接在 Mihomo 或 sing-box 里开启 **TUN 模式（`auto-route: true`）**，在三层网络栈通过虚拟网卡 + 策略路由统一接管 TCP/UDP 流量。不管你是 Go 程序、Rust 程序、Python 脚本还是容器，一律无需单独配代理。

---

### 6. 更多研发工具的代理脾气（Python / Node / Go / Rust / VS Code）

光配好 Shell 环境变量，往往只能解决七成问题。剩下的三成，都是各种语言生态和 IDE 自己的一套缓存或代理逻辑在作祟：

- **Python（`pip` / `uv` / `conda` / Hugging Face）**：`pip` 和新一代极速包管理器 `uv` 都会老老实实读取 `HTTPS_PROXY` 环境变量；但如果你下载 Hugging Face 模型权重，除了开代理，记得检查自己有没有同时设置过国内镜像变量 `HF_ENDPOINT`，两者混用时经常把代理绕成一团浆糊。用 `conda` 或 `mamba` 时，若环境变量偶发不生效，可以直接在 `~/.condarc` 里显式写入 `proxy_servers` 指向本地端口。
- **Node.js（`npm` / `pnpm` / `yarn`）**：新版 `npm` 和 `pnpm` 基本遵循环境变量，但如果你以前为了提速手动执行过 `npm config set registry ...` 切到了国内源，或者留过失效的旧 `npm config set proxy`，它会覆盖环境变量导致报错，遇到超时先跑一句 `npm config list` 把历史遗留的脏配置清干净。
- **Go 与 Rust（`go get` / `cargo`）**：Go 工具链默认走 `GOPROXY=https://proxy.golang.org,direct`，开了 `HTTPS_PROXY` 就能直连官方代理；Rust 的 `cargo` 在更新 crates.io 索引时，新版默认已经改用 `sparse` 稀疏协议（走普通 HTTPS，直接吃 `HTTPS_PROXY`），但如果你维护老项目还在用 Git 协议拉索引，记得把上面第四节的 Git 代理也配齐。
- **VS Code Remote-SSH 远程开发**：这是 Linux 开发机最经典的痛点——你在本地电脑开着代理，通过 SSH 连上内网的 Linux 服务器，结果在远程 VS Code 里装插件、拉 Copilot 补全或者下载 VS Code Server 安装包全卡死。原因很简单：下载和请求是在**远程 Linux 服务器那一侧**发起的，走的是服务器自己的网络。解决办法有两种：要么在远程 Linux 服务器上直接部署上面第三节讲的 Mihomo / sing-box 常驻服务，然后在远程 VS Code 设置里把 `http.proxy` 填成 `http://127.0.0.1:7897`；要么直接在本地连 SSH 时加上反向端口转发 `ssh -R 7897:127.0.0.1:7897 user@服务器IP`，把你本机的代理端口临时借给远程服务器用，连在服务器上装代理内核都省了。

---

## 五、进阶玩法：Linux 旁路由与局域网透明代理（TUN / TProxy / Redirect）

很多 Linux 折腾党走到这一步，往往不再满足于只给单台电脑挂代理，而是想拿家里闲置的小主机、树莓派、N1 盒子或者虚拟机跑一个 Linux，把全家所有设备（包括没法装客户端的电视、游戏机、智能家居和公司限制安装软件的办公本）统一接管起来。

在 Linux 网络栈里做局域网透明代理，核心绕不开三种模式：**Redirect**、**TProxy** 和 **TUN**。网上教程经常把这三个词写得玄之又玄，其实从工程落地角度看，差别非常直白：

1. **Redirect（iptables / nftables REDIRECT）**：最古老的透明代理方式，直接把 TCP 流量重定向到代理内核监听的本地端口。优点是几乎所有老内核都支持、配置简单；致命缺点是**不支持 UDP 透明代理**（也就没法优雅处理游戏联机、QUIC、DNS 以外的 UDP 业务），现在基本只用来兜底老设备。
2. **TProxy（Transparent Proxy）**：Linux 内核原生的透明代理机制，配合 `nftables`（现代发行版推荐）或 `iptables` + 策略路由标记（fwmark），能够**同时零拷贝透明接管 TCP 和 UDP 流量**，不需要额外创建虚拟网卡，CPU 吞吐效率最高、延迟损耗最低。缺点是防火墙和路由表规则写错一行就容易导致全网环路，排查门槛相对高，适合熟悉 Linux 网络协议栈的进阶玩家。
3. **TUN 模式（虚拟网卡三层接管）**：Mihomo 和 sing-box 都在 Linux 上把 TUN 做得极其成熟。开启 `auto-route: true` 后，内核自动创建虚拟网卡、自动写入路由表，**天然通吃 TCP、UDP 甚至 ICMP 伪造响应**，几乎不需要你手写几十行晦涩的 `nftables` 规则。虽然数据经过内核态与用户态之间会多一次拷贝，但在现代 x86 软路由甚至树莓派 4/5 上，跑满几百兆宽带依然轻轻松松。

**给普通 Linux 用户的透明网关建议**：
- 如果你用的是普通 Ubuntu / Debian 实体机或虚拟机做旁路由，优先用 **Mihomo 或 sing-box 的 TUN 模式**（把 `auto-route`、`strict-route` 和 `auto-detect-interface` 配好），再在 `/etc/sysctl.conf` 中打开 IP 转发 `net.ipv4.ip_forward=1`，把局域网其他设备的网关指向这台 Linux 主机即可；
- 如果你追求极致吞吐、且运行在性能较弱的 ARM 路由器（如 OpenWrt），再考虑基于 **sing-box + nftables TProxy**（例如 OpenWrt 上的 HomeProxy 插件就是把这套逻辑封装好了）。

---

## 六、不同 Linux 发行版的真实避坑差异

同样叫 Linux，不同发行版在防火墙、安全模块、网络管理器和包管理上的默认脾气差得非常远。下面把四大常见阵营最容易绊脚的细节挑出来讲清楚：

### 1. Ubuntu / Debian 系
整体生态最省心，桌面版和服务器版教程也最多。唯一要盯紧两个地方：一是默认开启的 **`systemd-resolved`** 占着 53 端口，配内置 DNS 监听时别硬撞 53；二是服务器如果开了 **`ufw` 防火墙**，当你把 `allow-lan` 设为 `true` 想给局域网其他机器共享 `7897` 端口时，别忘了执行 `sudo ufw allow from 192.168.1.0/24 to any port 7897 proto tcp`（只放行你自己的局域网网段，千万别对着公网全放开）。

### 2. Fedora / Rocky Linux / RHEL 系
这类发行版有两个鲜明特色：**SELinux 默认处于强制模式（Enforcing）**，以及默认防火墙是 **`firewalld`**。
- 当你手动把 `mihomo` 二进制扔进 `/usr/local/bin/` 并配好 `systemd` 服务启动时，如果 `journalctl` 报 `Permission denied` 却查不出文件权限问题，八成是 SELinux 上下文拦住了，跑一句 `sudo restorecon -v /usr/local/bin/mihomo` 往往就能恢复正常；
- 局域网共享代理端口时，需要用 `sudo firewall-cmd --add-port=7897/tcp --permanent && sudo firewall-cmd --reload` 放行，否则同网段设备连接一律超时。

### 3. Arch Linux / Manjaro / EndeavourOS
Arch 用户的幸福在于 AUR 里几乎什么最新客户端都有，比如 `clash-verge-rev-bin`、`mihomo-bin`、`sing-box-bin`，更新速度比 Debian/Ubuntu 快几个身位。需要注意的反而是「更新太快」带来的副作用：像 `sing-box` 每次大版本滚动升级都有可能废弃旧的 JSON 配置字段，所以每次 `yay -Syu` 看到 `sing-box` 在升级列表里时，更新完顺手跑一遍 `sing-box check -c /etc/sing-box/config.json`，别等第二天重启电脑才发现服务起不来。

### 4. 轻量级与特殊环境（Alpine / 容器 / 树莓派）
在 Alpine Linux 容器里跑二进制内核要注意它是 **`musl libc`** 而不是常规发行版的 `glibc`。好在 Go 语言编译出来的 `mihomo` 和 `sing-box` 官方 Release 通常都提供静态链接版本，一般能直接运行；如果遇到 `not found` 的诡异报错（文件明明在却提示找不到），基本就是动态链接库不匹配，换静态编译包或安装兼容层 `gcompat` 即可。树莓派等 ARM 设备则要分清自己装的是 64 位系统（`aarch64` → 下 `arm64`）还是老旧 32 位系统（`armv7l` → 下 `armv7`），下错架构直接报 `Exec format error`。

---

## 七、日常运维与日志排障的三把瑞士军刀

代理服务在 Linux 上跑久了，偶尔遇到节点抽风、内存上涨或者某个应用死活连不上，不要盲目重启机器，记住下面三条命令，三分钟内就能定位病根：

1. **查端口到底有没有正常监听、有没有撞车**：
   ```bash
   sudo ss -tulpn | grep -E '7897|9090|10808'
   ```
   一眼就能看清是哪个进程占着端口、绑定在 `127.0.0.1` 还是 `0.0.0.0`。如果发现监听地址是 `0.0.0.0:9090` 又没设密码，立刻去改配置文件收口到 `127.0.0.1`。
2. **实时盯紧守护进程日志**：
   ```bash
   sudo journalctl -u mihomo -f --since "5 minutes ago"
   ```
   把 `mihomo` 换成 `sing-box` 同样适用。节点 TLS 握手失败、系统时间漂移报错、YAML 语法少了个缩进、或者某个域名到底命中了哪条分流规则，全都会在日志里明明白白打出来。
3. **用 `curl -v` 验证代理链路到底是卡在本地还是卡在远端**：
   ```bash
   curl -v -x http://127.0.0.1:7897 https://www.google.com/generate_204
   ```
   看输出里有没有成功建立 `CONNECT` 隧道：如果连 `127.0.0.1:7897` 都直接 `Connection refused`，说明本地内核压根没起来；如果 `CONNECT` 通了但 TLS 握手卡死或返回超时，那问题出在当前选中的机场节点或远端线路，去面板换个节点测一下立见分晓。

### 4. 没有 root 权限的共享实验室/GPU 服务器怎么用？（非 root 方案）

现实中非常多高校研究生或公司算法工程师面对的都是**多人共用的 Linux GPU 服务器**——管理员根本不会给你 `sudo` 权限，更不可能让你开 TUN 虚拟网卡或者改 `/etc/systemd/system/`。其实完全不用发愁，普通用户照样能跑得舒舒服服：

1. **把二进制和配置全放在自己的家目录**：在 `~/bin/` 下放 `mihomo` 或 `sing-box` 单文件，在 `~/.config/mihomo/` 下放自己的 `config.yaml`；
2. **挑一个不和别人撞车的冷门端口**：共享服务器上大家默认都抢 `7890`、`7897`、`10808`，你直接把 `mixed-port` 改成一个五位数的私有高位端口（例如 `27897`），把 `external-controller` 改到 `127.0.0.1:29090` 并加上强密码 `secret`，防止同机器其他用户顺着本地端口白嫖你的机场流量；
3. **用用户级 systemd 托管（无需 sudo）**：把服务单元写到 `~/.config/systemd/user/mihomo.service`，执行 `systemctl --user daemon-reload && systemctl --user enable --now mihomo`。如果希望你退出 SSH 后进程不被系统自动杀掉，可以请管理员顺手开一次 linger（或者如果系统限制了 user systemd，直接用 `tmux` / `screen` 丢在后台会话里常驻，同样稳定）；
4. **严格做好凭据隔离**：千万不要把带机场订阅链接的脚本放进同组共享目录，配置文件夹执行 `chmod 700 ~/.config/mihomo && chmod 600 ~/.config/mihomo/config.yaml`，确保只有你自己的账号能读取里面的订阅密钥和节点密码。

### 5. Linux 代理服务器的安全底线与时间同步

在公网云服务器、校园网或者公司办公网里跑 Linux 代理客户端，有三条安全与稳定底线一定别碰：
- **绝不把无密码的代理端口裸奔在 `0.0.0.0` 上**：如果你确实开了 `allow-lan: true` 给同网段设备用，务必在配置文件里同时加上 `authentication` 用户名密码，或者通过防火墙规则把来源 IP 死死锁在自家局域网网段里。公网或校园网扫描器扫到无鉴权代理端口往往只需要几分钟，一旦被当成肉鸡跳板，不仅机场流量会被瞬间刷光，还可能引来网络合规麻烦；
- **盯紧系统时间同步（`timedatectl`）**：很多虚拟机快照恢复或者老旧无电池树莓派重启后，系统时钟会漂移几分钟甚至几年。现代代理协议（尤其是 VMess、VLESS、Trojan 的 TLS 握手）对系统时间极其敏感，时间差超过一两分钟就会全线握手失败。随时跑一句 `timedatectl status` 确认 `System clock synchronized: yes`，若没开启就启用 `systemd-timesyncd` 或 `chrony`；
- **留意文件描述符上限（`ulimit -n`）**：Linux 终端默认单进程最多只允许打开 `1024` 个文件描述符，在跑并发编译、大量容器拉取或者浏览器同时开几十个标签页时很容易打满，导致代理突然报 `too many open files`。前面我们在 `mihomo.service` 里特意写的那行 `LimitNOFILE=1048576` 就是专门防这个坑的；如果你是手动在 `tmux` 里前台运行，启动内核前顺手执行一句 `ulimit -n 65535` 也能立竿见影。

---

## 八、Linux 开发者挑机场的几个现实考量

Linux 用户的流量特征和普通刷视频用户不太一样：平时可能一整天只跑一点 Git、文档查询和 AI API，流量消耗极低；但某天一拉大模型权重、同步容器基础镜像或者刷一堆 Hugging Face / npm 依赖，半小时就能吃掉几十 GB。另外，Linux 环境下对**原生 Clash / Mihomo 订阅和现代协议（VLESS Reality / Hysteria2）的规范度**要求更高，如果机场给的 YAML 语法乱七八糟，无头服务器上的自动更新脚本天天报错会很烦人。

结合梯子星球 [机场品牌库](/brands/) 里支持标准 Clash / Mihomo 订阅的六家主力品牌，按 Linux 常见的研发用量场景给你理个配对思路：

- **日常开发主力与长驻低成本**：如果平时主要是查技术文档、写代码、跑终端 AI 工具和拉中小型依赖，[光年梯](/brands/guangnianti/) 的 89 元/年限时年付档（每月 50G）叠加优惠码 `GNT80` 挂在工作站上几乎感觉不到成本；月度镜像拉取多一点的话，它也有 18 元 120G、220G 和 450G 月付档可以直接承接。
- **服务器备选 + 爆发流量不焦虑**：实验室或开发机最怕主力订阅刚好到期或临时维护导致构建中断，[极连云](/brands/jilianyun/) 既有从 18 元 100G 到 122 元 1T 的全段月付和 96 元/年（每月 60G）的限时年付，还提供 **399 元 600G 不限时一次性流量包**（月底不清零），用优惠码 `JLY888` 配一份放在备用配置里，平时拉大体积 Docker 镜像或应急切线时非常踏实。
- **按月灵活采购、高流量密度**：项目周期不确定、不想绑年付的团队或个人，[快狸](/brands/kuaili/) 15 元 50G 起步、35 元灵狸档给到 250G 月流量（优惠码 `kl888`）；[速界](/brands/sujie/) 同样 15 元 50G 起步，25 元极速版给到 130G 并一路平滑延伸到 1T（优惠码 `sujie888`），拉取标准 Clash YAML 放进 Mihomo systemd 服务里都能直接跑通。
- **多上游交叉备份与宽裕余量**：想在主力之外准备一条不同上游的独立线路做交叉验证，[边缘节点](/brands/bianyuanjiedian/) 25 元/100G 起步（优惠码 `xk808`）很适合做二号订阅；要是你每个月拉完依赖总是在 50G 或 100G 线上差临门一脚，[可信云](/brands/kexinyun/) 从 15 元 60G、25 元 150G 到 200 元 1.2T，每一档都多留出约 20% 流量余量（优惠码 `kxy80`），对容易超量的研发环境友好很多。

---

## 九、Linux 代理高频翻车排查手册

在 Linux 上跑代理，最怕的不是「完全连不上」，而是「看起来启动了但一开 TUN 就失联」。下面六个坑几乎每个 Linux 玩家都至少踩过一次：

### 1. 开启 TUN 报错 `operation not permitted` 或无法创建 `utun`
**原因**：Linux 内核规定创建 `/dev/net/tun` 虚拟网卡并操作路由表需要 `CAP_NET_ADMIN` 能力，普通用户直接跑二进制肯定被拒。  
**解法**：要么直接通过 `systemd` 以 `root` 身份启动服务；要么给二进制文件授予最小必要权限，无需每次 `sudo`：
```bash
sudo setcap cap_net_admin,cap_net_bind_service,cap_net_raw=+ep /usr/local/bin/mihomo
```
（注意：如果是在 Docker 容器里跑 Mihomo/sing-box 且要开 TUN，启动容器时必须加上 `--cap-add=NET_ADMIN --device=/dev/net/tun`。）

### 2. DNS 监听 53 端口冲突（`address already in use`）
**原因**：Ubuntu、Fedora 等现代发行版默认运行着 `systemd-resolved`，它占着 `127.0.0.53:53`（有时还会监听通配地址）。当你把代理内核的 `dns.listen` 写成 `0.0.0.0:53` 时直接撞车。  
**解法**：单机使用完全没必要去抢 53 端口！把代理配置里的 `dns.listen` 改成 `127.0.0.1:1053`（配合 TUN 的 `dns-hijack: ["any:53"]`），内核会自动把发往任意 53 端口的 DNS 请求劫持到自己的内置 DNS 模块处理，既不跟 `systemd-resolved` 打架，也不破坏宿主机原本的 `/etc/resolv.conf`。

### 3. 远程 Linux 服务器一开 TUN，当前 SSH 连接瞬间卡死断联！
**原因**：这是无头服务器开 TUN 最惊心动魄的翻车——`auto-route` 接管了默认路由，导致你从外网或跨网段连进来的 SSH 回包被吸进了 TUN 虚拟网卡，走了代理节点出去，TCP 状态直接错乱断开。  
**解法**：在服务器开启 TUN 之前，务必先做好两件事：
1. 在 `tun` 配置里开启 `auto-detect-interface: true`（sing-box 同理），并把你连接 SSH 所在的局域网段或客户端固定出口网段加入 `route-exclude-address`（排除路由）；
2. **永远先开一个临时恢复保险**：比如用 `at` 或后台 `sleep 120 && systemctl stop mihomo` 先定个两分钟自毁定时器，确认开完 TUN 后新开一个 SSH 窗口依然能连上，再取消定时器。这招能救你无数次跑机房或进 VNC 控制台的命。

### 4. 配置了 `http_proxy`，为什么 `ping google.com` 依然 100% 丢包？
**原因**：`ping` 走的是网络层的 ICMP 协议，而 HTTP / SOCKS5 代理只处理传输层的 TCP/UDP 流量，天生不代理 ICMP。  
**解法**：测试代理通不通，别用 `ping`，改用 `curl -I https://www.google.com` 或者 `curl -x http://127.0.0.1:7897 https://ipinfo.io`。如果开了 TUN + FakeIP 模式，你 `ping google.com` 可能会看到 `198.18.x.x` 的极低延迟回应——那只是本地虚拟网卡直接替你回的包，**并不代表真实海外节点连通**，验证连通性永远以 `curl` 返回真实 HTTP 状态码为准。

### 5. WSL2 里怎么优雅复用 Windows 宿主机的代理？
很多在 Windows 上写代码的朋友其实天天泡在 WSL2 的 Ubuntu 里。早期 WSL2 需要写一堆脚本去 `/etc/resolv.conf` 里抓宿主机虚拟网卡 IP、还要去改 Windows 防火墙，非常折腾。  
如果你已经升级到 **Windows 11 22H2 及以上版本**，只需要在 Windows 的 `C:\Users\你的用户名\.wslconfig` 文件里加上两行：
```ini
[wsl2]
networkingMode=mirrored
autoProxy=true
```
保存后在 PowerShell 执行 `wsl --shutdown` 重启 WSL2。从此 WSL2 和 Windows 共享同一套本地回环网络，你在 Windows 上开着 Clash Verge Rev 或 v2rayN，WSL2 里直接就能通过 `127.0.0.1` 或自动继承的系统代理畅通无阻，再也不用折腾虚拟网桥 IP 了。

### 6. 笔记本休眠唤醒后，Linux 桌面 TUN 断网无流量
**原因**：笔记本合盖休眠再唤醒时，NetworkManager 会重建 Wi-Fi 接口并刷新路由表，旧版内核有时没及时把 TUN 策略路由重新挂载上去。  
**解法**：升级到最新版 Mihomo 或 sing-box 内核（新版已大幅改善网卡热插拔监听）；若偶发卡死，桌面端切一下 TUN 开关，命令行端执行 `sudo systemctl restart mihomo` 即可瞬间恢复。

### 7. 明明配了国内镜像源（清华/中科大源），开 TUN 后下载速度反而变慢了？
**原因**：如果你把 APT、pip 或 Docker 配置成了国内高校镜像源，但代理分流规则没有把对应高校域名或大陆 IP 精准命中为 `DIRECT`，流量就会先绕道海外节点再折返回国内镜像站，速度自然断崖式下跌。  
**解法**：一方面，定期更新代理内核的 `geoip.dat` / `geosite.dat`（或 sing-box 的 `.srs` 规则集），确保国内教育网与主流云厂商 IP 段都在直连规则里；另一方面，在自定义前置规则里把你常用的镜像站域名（如 `mirrors.tuna.tsinghua.edu.cn`、`mirrors.ustc.edu.cn`、`mirrors.aliyun.com`）明确设为 `DIRECT`，国内拉包走满宽带、海外拉 GitHub 和官方源走代理，互不打架。

### 8. 公司内网域名或私有 GitLab 在开 TUN 后打不开了怎么办？
**原因**：企业内网域名（比如 `*.corp.internal`、`*.oa.local`）通常只能由公司 DHCP 下发的内网 DNS 服务器解析，而公共加密 DNS（如 `8.8.8.8` 或 `223.5.5.5`）根本不知道这些私有记录。一旦代理内核接管了全局 DNS，所有内网域名全部返回 `NXDOMAIN`。  
**解法**：在 Mihomo 配置的 `dns.nameserver-policy`（或 sing-box 的 `dns.rules`）里，把公司内网域名后缀显式指定给公司内网 DNS IP 解析，并把对应的私有域名和内网网段（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`）放进 `fake-ip-filter` 和 `DIRECT` 分流规则中。配好这一步，办公内网和海外研发资料就能彻底井水不犯河水。

---

## 十、给不同 Linux 用户的落地收尾建议

如果你刚把主力工作站从 Windows 迁到 Linux，或者刚拿到一台新的内网开发机，其实不用一口气把上面所有玩法全装一遍，按自己的真实环境对号入座最省时间：
- **日常 Ubuntu / Fedora / Arch 桌面办公**：装原生包格式的 **[Clash Verge Rev](/clients/clash-verge-rev/)**，开服务模式 TUN，配好国内镜像直连，基本一劳永逸；
- **无头开发机 / Docker 宿主机**：用 **Mihomo CLI + systemd + 校验式自动更新脚本**，配合本地 SSH 转发看 Web 面板，轻巧又可控；
- **无 root 权限的共享实验室 GPU 服务器**：家目录自建 `~/bin` 与冷门高位端口，按需用 `proxy_on` / `proxy_off` 控制下载依赖，既不干扰同机室友，也不担心凭据泄露；
- **软路由 / 家庭透明网关**：优先考虑 **[sing-box](/clients/sing-box/)** 或 Mihomo 的 TUN / TProxy 方案，一次配稳，全家设备直接受用。

---

## 十一、延伸阅读

- 深入了解 Mihomo 内核特性与规则体系：[Clash Meta 与 Mihomo 客户端完整解析](/clients/clash-meta/)
- 桌面端主力工具详细配置：[Clash Verge Rev 机场使用指南](/clients/clash-verge-rev/)
- 探索新一代通用代理内核：[sing-box 机场客户端完整指南](/clients/sing-box/) 与 [sing-box 协议与客户端生态](/protocols/sing-box/)
- 对比其他桌面系统方案：[Windows 机场客户端选择指南](/clients/windows/) 与 [Mac 机场客户端选择指南](/clients/macos/)
