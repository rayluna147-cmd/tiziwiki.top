---
permalink: "guides/linux-airport-client"
title: "Linux机场客户端配置教程"
seoTitle: "Linux机场客户端配置教程｜环境变量、TUN与systemd常驻 - 梯子星球"
description: "面向 Linux 桌面与服务器环境的工程级代理配置教程：Mihomo/sing-box 安装、HTTP/SOCKS5 环境变量与 sudo 透传、TUN 虚拟网卡权限配置、systemd 守护进程常驻与日志排查。"
category: "guides"
tags: ["Linux代理", "Mihomo", "sing-box", "TUN模式", "systemd", "终端代理"]
keywords: ["Linux机场客户端配置教程", "Linux终端代理环境变量", "Linux Mihomo systemd配置", "Linux TUN模式代理", "Ubuntu配置机场订阅"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
directAnswer: "在 Linux 上配置机场客户端主要分为桌面 GUI（如 Clash Verge Rev、FlClash）与无头 CLI/守护进程（Mihomo、sing-box）两条路线。核心难点不在拉取订阅，而在于流量接管方式：普通终端与开发工具可通过 `http_proxy`/`https_proxy`/`ALL_PROXY` 环境变量走混合端口（如 7890）；需要接管 Docker、ICMP、Go/Rust 工具链或全机流量时，应启用 TUN 虚拟网卡模式；长期运行则建议通过 systemd Unit 文件配置开机自启、失败自动重启与定时订阅更新。"
howToSteps:
  - name: "选择内核或桌面客户端"
    text: "Linux 桌面环境（Ubuntu/Fedora/Arch）可直接安装 Clash Verge Rev 或 FlClash AppImage/deb；服务器或 WSL/无头环境优先部署 Mihomo 或 sing-box 二进制内核。"
  - name: "拉取并校验订阅配置文件"
    text: "使用 curl 附带合适的 User-Agent 下载订阅 YAML/JSON 至 `/etc/mihomo/config.yaml`，并通过内核 `-t` 参数校验语法与端口配置。"
  - name: "配置环境变量或 TUN 模式"
    text: "按需在 `~/.bashrc`/`~/.zshrc` 中定义 `proxy_on`/`proxy_off` 函数走本地代理端口，或在配置中启用 `tun` 块接管全机流量。"
  - name: "编写 systemd 服务实现开机常驻"
    text: "创建 `/etc/systemd/system/mihomo.service`，配置 `CAP_NET_ADMIN` 与 `CAP_NET_BIND_SERVICE` 权限、`Restart=on-failure`，执行 `systemctl enable --now mihomo`。"
  - name: "验证连通性与日志诊断"
    text: "使用 `curl -I`、`journalctl -u mihomo -f` 及路由表检查确认代理生效且未破坏 SSH/本地服务连通性。"
faqs:
  - question: "为什么在 Linux 桌面设置了系统代理，终端里的 curl、git、apt 还是不走代理？"
    answer: "GNOME/KDE 的图形化系统代理仅写入桌面环境配置，很多命令行工具并不读取桌面配置，而是依赖 Shell 环境变量（`http_proxy`、`https_proxy`、`all_proxy`）或各自独立的配置文件（如 `apt.conf`、`dockerd` systemd drop-in）。解决方式要么在终端导出代理环境变量，要么直接启用 TUN 模式在三层网络接管流量。"
  - question: "为什么加了 sudo 之后代理环境变量失效了？"
    answer: "出于安全考虑，`sudo` 默认会启用 `env_reset` 清理当前用户的环境变量，导致 `sudo apt update` 看不到 `http_proxy`。可以通过 `sudo -E apt update` 临时保留环境变量，或在 `/etc/apt/apt.conf.d/99proxy` 中为 apt 单独配置代理，或者直接启用 TUN 模式彻底免去环境变量透传问题。"
  - question: "Linux 服务器（无桌面）开启 TUN 模式会把我的 SSH 连接踢掉吗？"
    answer: "配置不当确实可能断掉 SSH！尤其是启用了 Fake-IP 或接管了全部出站路由且未排除回程/管理网段时。部署在远程 VPS/服务器上时，强烈建议先只开放本地混合端口（`127.0.0.1:7890`）配合环境变量使用；若确需 TUN 模式，务必开启 `auto-route: true` 并配置 `strict-route: false` 或保留策略路由，操作前最好有控制台 VNC 兜底。"
  - question: "Docker pull 镜像拉取失败，明明终端已经设置了 http_proxy？"
    answer: "Docker 拉取镜像的动作是由后台守护进程 `dockerd` 执行的，它不继承你当前 Shell 的环境变量。必须在 `/etc/systemd/system/docker.service.d/http-proxy.conf` 中为 `dockerd` 单独配置 `HTTP_PROXY`、`HTTPS_PROXY` 和 `NO_PROXY`，再执行 `systemctl daemon-reload && systemctl restart docker`。"
  - question: "如何在无头 Linux 上可视化切换节点？"
    answer: "在 Mihomo 配置文件中设置 `external-controller: 127.0.0.1:9090` 并配置 `secret` 密钥，然后通过本地 SSH 端口转发（`ssh -L 9090:127.0.0.1:9090 user@host`）在自己电脑浏览器打开 Metacubexd 或 Yacd 面板即可安全管理节点，切勿直接将未鉴权的 `0.0.0.0:9090` 暴露在公网。"
references:
  - title: "Mihomo (Clash.Meta) Official Wiki"
    url: "https://wiki.metacubex.one/"
    note: "Mihomo 配置文件结构、TUN 模式与 systemd 部署参考"
  - title: "systemd.service Manual Page"
    url: "https://www.freedesktop.org/software/systemd/man/systemd.service.html"
    note: "Linux systemd 服务单元配置与重启策略文档"
  - title: "Docker Docs - Configure the daemon with systemd"
    url: "https://docs.docker.com/engine/daemon/proxy/"
    note: "Docker 守护进程代理配置官方指南"
relatedPermalinks:
  - "guides/tun-vs-system-proxy"
  - "guides/rule-global-direct"
  - "guides/dns-troubleshooting"
  - "guides/node-connection-failed"
  - "guides/subscription-update-failed"
  - "guides/android-subscription"
---

用惯了 Windows 和 macOS 的人，第一次在 Linux 上配机场代理，十有八九会被一连串反直觉的现象整懵：明明在 Ubuntu 桌面打开了系统代理，浏览器能上 Google 了，终端里一敲 `git clone` 还是超时；好不容易在终端 `export http_proxy` 跑通了 `curl`，加个 `sudo apt update` 又瞬间失效；更离谱的是，连 `docker pull` 都不认你终端里的环境变量，拉个基础镜像原地转圈。

原因很简单：Linux 压根没有一个“全系统强制统一”的代理总开关。桌面环境管图形界面，Shell 管交互命令行，包管理器有自己的配置，`dockerd` 跑在独立的 `systemd` 守护进程里，而 `sudo` 出于安全策略默认会把环境变量清空。不摸清这几层边界，你配出来的代理就会处处漏风。

这篇教程由梯子星球（TIZI PLANET）按一线开发和运维的真实环境编写。下面以目前生态最成熟、协议覆盖最全的 **Mihomo（Clash.Meta）** 内核为主线（同等架构与排错思路完全适用于 `sing-box`），把 Linux 桌面端、无头开发机/服务器、Docker 代理、TUN 虚拟网卡防失联、systemd 常驻与安全自动更新、以及 SSH 隧道可视化面板一口气讲透。

---

## 一、先选路线：桌面 GUI 还是无头守护进程？

动手之前，先根据手头机器的形态选对方案，别在无桌面的 Ubuntu Server 上硬装 Electron 客户端，也别在日常写代码的桌面笔记本上为了切个节点天天手改 YAML。

| 使用场景 | 推荐部署方案 | 优势 | 避坑提醒 |
| --- | --- | --- | --- |
| **Ubuntu / Fedora / Arch 桌面版** | **Clash Verge Rev** 或 **FlClash**（优先 `.deb` / `.rpm` / AUR，其次 `AppImage`） | 图形界面导入订阅、测速、切节点、点一下开 TUN，日常顺手 | Ubuntu 24.04 运行 AppImage 需先装 `libfuse2t64`；GNOME/KDE 系统代理依然覆盖不到所有终端与 Docker |
| **无头开发机 / 内网编译机 / 家庭服务器 / 树莓派** | **Mihomo** 或 **sing-box** 单二进制 + `systemd` 常驻 | 内存占用极低（约 20~40MB）、无图形依赖、开机稳启、排错全靠 `journalctl` 一目了然 | 用 SSH 端口转发连 Web 面板切节点，绝不要把控制端口裸奔在 `0.0.0.0` |
| **Windows 下的 WSL2** | 优先复用宿主机 Windows 代理，或开启 WSL2 镜像网络模式（`networkingMode=mirrored`） | 不用在 WSL2 里重复维护一份订阅和端口 | 老版 NAT 模式需用宿主机虚拟网卡 IP，且要在 Windows 客户端开「允许局域网连接」与防火墙放行 |

如果你用的是桌面 Linux 并且装好了 Clash Verge Rev 或 FlClash，导入订阅的动作跟 Windows/macOS 几乎一样——复制 Clash 订阅链接、新建远程配置、选 Rule 模式、开系统代理或 TUN。但即便用了 GUI，桌面发行版自己也有不少专属细节，后面**第三节（终端、sudo、git、Docker 透传）**和**第四节（TUN 与 `systemd-resolved` 冲突）**的知识点依然每天都会用到。

### 桌面端安装与系统代理的三个现实细节

1. **不同发行版的安装包选择**：
   - **Ubuntu / Debian / Linux Mint**：优先下载 `.deb` 包，用 `sudo apt install ./clash-verge_*.deb` 安装（用 `apt` 而不是裸 `dpkg -i`，可以自动补齐缺失的底层库依赖）。如果你习惯用 `AppImage`，在 Ubuntu 24.04 及更新版本里直接双击会没反应，因为系统移除了旧版 FUSE2，必须先执行 `sudo apt install libfuse2t64` 再赋予可执行权限 `chmod +x`。
   - **Fedora / RHEL 系**：优先用 `sudo dnf install ./clash-verge-*.rpm`，若启用 TUN 时遇到权限拒绝，记得核对 SELinux 是否拦截了服务提权。
   - **Arch / Manjaro**：直接通过 AUR 助手（如 `yay -S clash-verge-rev-bin` 或 `flclash-bin`）安装，后续跟着系统滚动更新最省心。
2. **为什么桌面开了「系统代理」，浏览器能上但终端和部分软件不行？**  
   在 GNOME 或 KDE 桌面里点开「系统代理」，客户端做的事情只是往桌面配置库（比如 GNOME 的 `gsettings`）写了一组代理地址。Chromium/Chrome 和 Electron 桌面软件大多会去读这套配置；Firefox 有时还需要手动进设置把网络代理切到「使用系统代理设置」；而 Bash/Zsh 终端、Snap/Flatpak 沙盒应用以及后台服务压根不看桌面设置。想在桌面端彻底省心，要么给终端配上第三节的 `proxy_on`，要么在 Clash Verge Rev 里安装内置的 **服务模式（Service Mode）** 后直接开启 TUN。
3. **WSL2 用户的两种省心接法**：  
   如果你是在 Windows 11 上用 WSL2 跑 Ubuntu 开发环境，完全没必要在 WSL2 里再装一遍 Mihomo 和重复拉订阅。最舒服的做法是在 Windows 用户目录 `C:\Users\<你的用户名>\.wslconfig` 里启用镜像网络模式：
   ```ini
   [wsl2]
   networkingMode=mirrored
   autoProxy=true
   ```
   执行 `wsl --shutdown` 重启 WSL2 后，WSL2 会直接复用宿主 Windows 的回环地址和代理设置，连 `127.0.0.1:7890` 都能直接互通，彻底告别以前那种去查 `nameserver` IP、还要在 Windows 防火墙放行虚拟网卡的麻烦。如果你还在用旧版 Windows 10 无法开启镜像模式，才需要在 Windows 客户端打开「允许局域网连接」，并在 WSL2 里把代理地址指向宿主机虚拟网关 IP。

---

## 二、无头环境核心部署：安装 Mihomo 与拉取校验订阅

下面演示如何在任意主流 Linux 发行版（Debian/Ubuntu/Rocky/Fedora/Arch）上把 Mihomo 干净地装进系统标准目录。

### 1. 确认 CPU 架构并安装二进制

先看一眼机器架构，别把 `amd64` 二进制往 ARM 树莓派或国产 ARM 服务器上塞：

```bash
uname -m
# 输出 x86_64 -> 下载 linux-amd64（老旧 CPU 可选 amd64-compatible）
# 输出 aarch64 -> 下载 linux-arm64
```

从 Mihomo 官方 GitHub Releases 下载对应压缩包（`.gz`），解压后用 `install` 命令规范放入 `/usr/local/bin/mihomo`：

```bash
# 假设已下载并解压得到 mihomo-linux-amd64
sudo install -m 0755 mihomo-linux-amd64 /usr/local/bin/mihomo
mihomo -v

# 创建标准配置与数据目录
sudo mkdir -p /etc/mihomo
```

### 2. 拉取订阅并做语法预检

很多机场后端会根据请求的 `User-Agent` 决定返回 Clash YAML 还是 Base64 节点串。如果直接裸跑 `curl <URL>`，拉回来的可能是不能被 Mihomo 识别的 Base64 文本甚至 403 页面。建议显式带上主流客户端 UA：

```bash
# 将 <SUBSCRIPTION_URL> 替换为你机场后台的 Clash/Mihomo 订阅链接
sudo curl -fsSL -A "clash-verge/v2.0.0" "<SUBSCRIPTION_URL>" -o /etc/mihomo/config.yaml

# 检查文件头几行，确认是正常的 YAML 而不是报错 HTML 页面
head -n 20 /etc/mihomo/config.yaml

# 用内核自带的 -t 参数校验语法和配置完整性
sudo mihomo -t -d /etc/mihomo
```

看到 `configuration file /etc/mihomo/config.yaml test is successful` 才算真正过关。

### 3. 一个极容易卡死的首次启动坑：GeoIP / GeoSite 离线准备

Mihomo 第一次启动时，如果 `/etc/mihomo` 目录下没有 `geoip.metadb`（或 `Country.mmdb`、`geosite.dat`），内核会自动去 GitHub 下载。问题在于：**你还没把代理跑起来，国内服务器直连 GitHub 往往直接超时！** 于是你会看到服务一直卡在启动阶段，端口死活起不来。

稳妥的解法是提前在有代理的本地电脑上把 `geoip.metadb`、`geosite.dat`（或 `Country.mmdb`）下好，用 `scp` 传进服务器的 `/etc/mihomo/` 目录：

```bash
scp geoip.metadb geosite.dat user@your-linux-host:/tmp/
# 登录服务器后移入配置目录
sudo mv /tmp/geoip.metadb /tmp/geosite.dat /etc/mihomo/
```

或者先把这份配置里指向 GitHub 的 `geox-url` 换掉，确保首次启动不卡在下载数据库上。

### 4. 如果你用的是 sing-box 内核（JSON 订阅）

部分机场后台会直接提供 sing-box 格式的订阅，或者你本身更偏爱 sing-box 极低的内存占用。它在 Linux 上的无头部署节奏跟 Mihomo 如出一辙：
- 下载对应架构的 `sing-box` 二进制放到 `/usr/local/bin/sing-box`，配置目录建在 `/etc/sing-box/`；
- 拉取 JSON 订阅保存为 `/etc/sing-box/config.json`，启动前务必用 `sing-box check -c /etc/sing-box/config.json` 做语法与入站/出站合法性校验；
- 写 systemd 单元时把 `ExecStart` 改为 `/usr/local/bin/sing-box run -c /etc/sing-box/config.json` 即可。两者在环境变量透传、Docker 代理、SSH 隧道和防失联原则上完全通用。

---

## 三、方案 A：Shell 环境变量与全套开发工具透传（服务器首选）

如果你的 Linux 主要是用来写代码、拉 GitHub、装 Python/Node/Go/Rust 依赖、拉 Docker 镜像，并且你**不想改动系统底层路由表**（尤其是远程 SSH 连接的服务器），那么「本地监听 `127.0.0.1:7890` 混合端口 + 按需透传环境变量」是最干净、零断联风险的黄金方案。

### 1. 给 Bash / Zsh 写一对顺手的 `proxy_on` / `proxy_off`

打开 `~/.bashrc` 或 `~/.zshrc`，把下面这段加到文件末尾（假设你的 `config.yaml` 中 `mixed-port: 7890`）：

```bash
proxy_on() {
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
  export all_proxy="socks5h://127.0.0.1:7890"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
  export NO_PROXY="$no_proxy"
  echo "[proxy] ON -> 127.0.0.1:7890"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "[proxy] OFF"
}
```

执行 `source ~/.bashrc`（或 `~/.zshrc`）生效。这里藏着三个资深 Linux 玩家才踩过的细节：
- **为什么用 `socks5h://` 而不是 `socks5://`？** 多出来的那个 **`h`** 代表远程主机名解析（remote DNS resolution）。用 `socks5://` 时域名先在本地解析，容易撞上本地 DNS 污染；用 `socks5h://` 会把域名直接交给 Mihomo 内部按规则解析，干净彻底。
- **为什么大小写全导出？** `curl` 认小写 `http_proxy`，部分 Python/Java/Go 工具库认大写 `HTTP_PROXY`，只写一套经常出现“curl 通了但 pip 不通”的灵异现象。
- **`no_proxy` 绝对不能省**：如果漏了 `127.0.0.1` 和内网私有网段，你本地调试 `http://127.0.0.1:8000` 或访问公司内网 GitLab 时，请求会被强行绕进代理端口报错。

### 2. 常见开发工具的专属代理透传（避开环境变量失效坑）

#### （1）`sudo` 与 `apt` / `dnf`
`sudo` 默认开启 `env_reset`，执行 `sudo apt update` 时你 Shell 里的 `http_proxy` 会被一刀切清空。两种解法：
- 临时使用：加 `-E` 参数保留当前环境变量，即 `sudo -E apt update`；
- 长期给 `apt` 固定代理：新建 `/etc/apt/apt.conf.d/99proxy`（注意：如果以后关掉 Mihomo 服务，要记得注释或删掉这行，否则 `apt` 会连不上）：
  ```conf
  Acquire::http::Proxy "http://127.0.0.1:7890/";
  Acquire::https::Proxy "http://127.0.0.1:7890/";
  ```

#### （2）Docker 守护进程（`dockerd`）与容器构建代理
这是 Linux 开发机最高频的坑：**`docker pull` 是由后台 `dockerd` 服务发起的，它完全看不见你终端里的 `export http_proxy`**。

必须给 `dockerd` 单独建一个 systemd drop-in 配置文件：

```bash
sudo mkdir -p /etc/systemd/system/docker.service.d
sudo tee /etc/systemd/system/docker.service.d/http-proxy.conf >/dev/null <<'EOF'
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7890"
Environment="HTTPS_PROXY=http://127.0.0.1:7890"
Environment="NO_PROXY=localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
EOF

sudo systemctl daemon-reload
sudo systemctl restart docker
# 验证 dockerd 是否已经吃进代理配置
systemctl show --property=Environment docker
```

顺便提醒一句：上面只解决了 `docker pull` 拉镜像的问题。如果你在 `docker build` 构建镜像期间，容器里的 `RUN apt-get` 或 `RUN pip install` 也需要走宿主机代理，可以在构建时加 `--network=host --build-arg http_proxy=http://127.0.0.1:7890 --build-arg https_proxy=http://127.0.0.1:7890`，或者在 `~/.docker/config.json` 中配置 `proxies` 块自动注入。

#### （3）Git（HTTPS 与 SSH 协议）
- **Git HTTPS**：只要终端开了 `proxy_on`，`git clone https://github.com/...` 默认就能走代理。如果想仅针对 GitHub 走代理而不影响公司内网 Git，可以这样精准绑定：
  ```bash
  git config --global http.https://github.com.proxy http://127.0.0.1:7890
  ```
- **Git SSH（`git@github.com:...`）**：SSH 流量天生不认 `http_proxy` 环境变量！可以在 `~/.ssh/config` 中为 GitHub 单独指定通过本地 SOCKS5 代理隧道转发：
  ```sshconfig
  Host github.com
    HostName ssh.github.com
    Port 443
    User git
    ProxyCommand nc -X 5 -x 127.0.0.1:7890 %h %p
  ```
  （确保系统装了 `netcat-openbsd`，这样 `git push` 和 `git pull` 走 SSH 协议也稳稳走代理，不再被 22 端口阻断。）

#### （4）Python (`pip` / `uv`)、Node (`npm`)、Go、Rust (`cargo`)
绝大多数现代包管理器在终端执行 `proxy_on` 后都会自动读取 `HTTPS_PROXY`。只有 `uv`、`pip` 或 `cargo` 在遇到代理端口同时暴露 SOCKS5 时偶尔报错（比如缺少 `PySocks` 依赖导致解析 `all_proxy=socks5h://...` 失败）。如果碰到 `Missing dependencies for SOCKS support`，临时 `unset all_proxy ALL_PROXY` 只保留 `http_proxy` 和 `https_proxy` 就能立刻解决。

#### （5）VS Code Remote-SSH 与 Docker 容器内部访问宿主机代理
有两个细节经常把老手也绕晕：
- **VS Code Remote-SSH 连上远程 Linux 后卡在下载 `vscode-server`**：因为非交互式 SSH 会话默认不加载 `~/.bashrc`，你写在 `.bashrc` 里的 `proxy_on` 根本没生效。如果在远程服务器上确实需要让 SSH 登录后自动带代理，可以把代理变量写入 `/etc/environment`（注意这会影响全机用户），或者在远程服务器的 VS Code 插件设置里单独填 `http.proxy` 为 `http://127.0.0.1:7890`。
- **已经跑起来的 Docker 容器内部无法访问 `127.0.0.1:7890`**：容器有自己独立的网络命名空间，在容器里面访问 `127.0.0.1` 指的是容器自己，而不是宿主机！如果想让桥接模式下的容器走宿主机 Mihomo，启动容器时要么加 `--network=host`，要么加 `--add-host=host.docker.internal:host-gateway` 并把容器内环境变量指向 `http://host.docker.internal:7890`（同时宿主机 Mihomo 需允许来自 `docker0` 网桥 `172.17.0.1` 的连接）。

---

## 四、方案 B：Linux TUN 虚拟网卡模式（全机透明接管与防失联）

有些程序根本不尊重 `http_proxy` 环境变量（比如部分桌面 IDE 插件、Electron 工具、需要 UDP/ICMP 的应用，或者你懒得给十几个工具挨个写代理配置）。这时就该请出 **TUN 模式**——内核在操作系统三层网络创建一张虚拟网卡（如 `Meta` 或 `utun`），接管全局 IP 包再按 Rule 规则分流。关于两种接管方式的底层差异，可参阅 [TUN模式与系统代理的区别](/guides/tun-vs-system-proxy/)。

### 1. Mihomo TUN 核心配置片段

在 `/etc/mihomo/config.yaml` 中加入（或合并覆写）以下 `dns` 与 `tun` 配置块：

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  strict-route: false
  dns-hijack:
    - any:53
    - tcp://any:53
```

几个关键参数为什么这么填：
- **`stack: mixed`**：TCP 走系统原生协议栈性能高，UDP 走用户态 gVisor 兼容性好，是目前 Linux 上最稳妥的默认选项；如果某些老内核机器（如内核版本低于 5.4）出现异常，可退回 `gvisor`。
- **`strict-route: false`**：很多人在网上抄配置顺手写了 `strict-route: true`，结果在有多个网卡、Docker 桥接网段或远程 SSH 管理的机器上，直接把回程路由和容器通信全掐死了。除非你明确需要极端防泄漏，Linux 开发机和服务器请保持 `strict-route: false`。
- **`dns-hijack` 含 `any:53`**：强制把发往 `127.0.0.53`（Ubuntu 默认的 `systemd-resolved`）或局域网路由器的 53 端口 DNS 请求截获进 Mihomo，防止 Fake-IP 模式和系统 DNS 打架。

### 2. 非 root 运行 TUN 的最小权限配置

如果不想直接以完整 `root` 身份跑代理内核，可以给 `/usr/local/bin/mihomo` 授予创建虚拟网卡与监听端口所需的最小 Linux Capabilities：

```bash
sudo setcap cap_net_admin,cap_net_bind_service,cap_net_raw=+ep /usr/local/bin/mihomo
```

### 3. 远程 SSH 服务器开 TUN 的保命操作（千万别把自己锁门外）

在没有显示器、全靠 SSH 远程连接的云主机或内网服务器上，第一次测试 TUN 配置最怕一回车 SSH 直接卡死失联。教你一招运维老手常用的**“三分钟自动后悔药”**：

在执行 `systemctl restart mihomo` 之前，先用 `systemd-run` 埋一个 3 分钟后自动停掉 mihomo 的定时炸弹：

```bash
# 3 分钟后自动停止 mihomo，防止路由配错导致永久失联
sudo systemd-run --on-active=180s --unit=mihomo-failsafe systemctl stop mihomo

# 现在再安全重启 mihomo 测试 TUN
sudo systemctl restart mihomo
```

如果重启后你的 SSH 依然活蹦乱跳、新开一个终端窗口也能连上来且 `curl -I https://www.google.com` 正常返回，立刻取消掉那个定时任务即可：

```bash
sudo systemctl stop mihomo-failsafe.timer
```

万一真配错了导致 SSH 断线，安心喝口水等 3 分钟，定时任务会自动关掉 mihomo 恢复原路由，不用狼狈地去机房接显示器或者进云厂商 VNC 救火。

### 4. 与 `ufw` / `nftables` / Docker 网桥的共存提醒

开启 TUN 后，如果机器上开着 `ufw` 防火墙，或者跑着一堆 Docker 容器：
- Docker 默认桥接网段（`172.17.0.0/16`）有时会被 `auto-route` 误吸进 TUN 导致容器互相通信异常。可以在 `tun` 块里显式加上 `route-exclude-address`，把内网和 Docker 网段排除在外：
  ```yaml
  tun:
    route-exclude-address:
      - 172.17.0.0/16
      - 192.168.0.0/16
      - 10.0.0.0/8
  ```
- 如果 `ufw` 启用了默认拒绝转发，检查 `/etc/ufw/sysctl.conf` 与 `ufw status`，确保本地虚拟网卡接口的出站/入站未被规则误杀。

### 5. 看懂 `systemd-resolved` 与 `/etc/resolv.conf`：治好 TUN 下的 DNS 失灵

在 Ubuntu 20.04/22.04/24.04、Debian 12、Fedora 等现代发行版里，系统默认用 `systemd-resolved` 管 DNS。如果你敲 `cat /etc/resolv.conf`，看到的通常不是路由器 IP，而是 `nameserver 127.0.0.53`。

开启 TUN 模式后，最常见的翻车现场是：`ping 1.1.1.1` 和 `curl https://1.1.1.1` 都通，但任何带域名的命令（`curl https://github.com`、`apt update`）全报 `Could not resolve host`。排错时别急着乱改 `/etc/resolv.conf`（它是个软链接，重启会被覆盖），按这个顺序查：
1. **先确认 Mihomo 自己的 DNS 模块确实启动了**：检查 `config.yaml` 里 `dns.enable` 是 `true`，并且 `tun.dns-hijack` 里写了 `any:53` 和 `tcp://any:53`。只要劫持生效，所有发往 53 端口的查询都会被收进 Mihomo 处理。
2. **用 `resolvectl query` 验明正身**：在终端跑 `resolvectl query github.com`（或 `dig github.com`）。如果开启了 `fake-ip` 模式，正常情况下应该立刻返回一个 `198.18.x.x` 段的虚拟地址。如果返回超时，说明 `127.0.0.53` 的上游请求被卡住了，或者 `dns.default-nameserver` 里填的上游 DNS 在你当前机房根本连不上（比如部分内网服务器屏蔽了外网 53 端口，只允许走机房内网 DNS，这时把 `default-nameserver` 换成机房内网 DNS IP 立刻打通）。
3. **别跟 `NetworkManager` 或 `tailscale` 抢 DNS 控制权**：如果你的 Linux 机器上同时装了 Tailscale、ZeroTier 或 WireGuard 组网，它们往往也会抢着接管 `/etc/resolv.conf`（例如 Tailscale 的 MagicDNS）。两套工具同时改写 DNS 极易陷入死循环，建议关掉其中一方的自动接管（比如 Tailscale 启动时加 `--accept-dns=false`），把 DNS 解析权统一留给 Mihomo，并在 `fake-ip-filter` 里放行内网组网域名。

---

## 五、配置 systemd 开机常驻与“永不炸配置”的自动更新

把 Mihomo 放到终端里用 `nohup` 或 `tmux` 挂着不是长久之计，机器重启或者进程偶发崩溃就断了。用 `systemd` 托管才是 Linux 的标准答案。

### 1. 编写 `/etc/systemd/system/mihomo.service`

```ini
[Unit]
Description=Mihomo Proxy Daemon
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
Restart=on-failure
RestartSec=5s
LimitNOFILE=1048576
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW

[Install]
WantedBy=multi-user.target
```

`LimitNOFILE=1048576` 非常实用——开发机同时跑多任务编译、拉包、开几十个网页连接时，默认 1024 的文件描述符上限很容易被打爆报 `too many open files`，提前拉高一劳永逸。

启用并观察运行状态：

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now mihomo
sudo systemctl status mihomo

# 实时跟踪日志（看节点握手、规则命中、DNS 报错全靠它）
sudo journalctl -u mihomo -f
```

### 2. 写一个“原子校验”定时更新脚本（拒绝覆盖坏配置）

很多人用 `crontab` 直接写一行 `curl <URL> -o /etc/mihomo/config.yaml && systemctl restart mihomo`。这是极危险的写法！万一某天半夜机场面板临时维护返回了一段 502 HTML 错误页，或者网络抖动下载到一半断了，`curl` 会直接把你原本好好的 `config.yaml` 覆盖成一堆乱码，接着重启直接把整台机器的代理干趴下。

工程上正确的做法是**先下到临时文件 -> 用 `mihomo -t` 校验语法 -> 校验通过再原子替换并热重载**。创建 `/usr/local/bin/mihomo-update.sh`：

```bash
#!/usr/bin/env bash
set -euo pipefail

SUB_URL="替换为你自己的Clash订阅链接"
CONF_DIR="/etc/mihomo"
TMP_FILE="${CONF_DIR}/config.yaml.tmp"
BAK_FILE="${CONF_DIR}/config.yaml.bak"

# 若直连拉取订阅容易超时，可加上 -x http://127.0.0.1:7890 通过当前代理拉取
curl -fsSL --connect-timeout 15 --max-time 60 \
  -A "clash-verge/v2.0.0" \
  "$SUB_URL" -o "$TMP_FILE"

# 校验新配置语法，不通过直接退出，绝不动线上配置
/usr/local/bin/mihomo -t -d "$CONF_DIR" -f "$TMP_FILE"

# 备份旧配置并原子覆盖
cp -f "${CONF_DIR}/config.yaml" "$BAK_FILE" 2>/dev/null || true
mv -f "$TMP_FILE" "${CONF_DIR}/config.yaml"

# 重启服务生效（或通过 REST API 热重载）
systemctl restart mihomo
echo "[mihomo-update] 订阅更新并校验通过 $(date)"
```

赋予执行权限后，配合 `systemd.timer`（比老旧 cron 日志更清晰）每天凌晨自动跑一次即可：

```bash
sudo chmod 0700 /usr/local/bin/mihomo-update.sh
```

> **权限细节**：因为脚本里包含你的订阅 URL（相当于账号凭证），用 `chmod 0700` 仅限 root 可读可写，防止同机其他低权限用户偷看订阅链接。

接着创建配套的服务单元 `/etc/systemd/system/mihomo-update.service` 和定时器 `/etc/systemd/system/mihomo-update.timer`：

```ini
# /etc/systemd/system/mihomo-update.service
[Unit]
Description=Update Mihomo Subscription Safely
After=network-online.target

[Service]
Type=oneshot
ExecStart=/usr/local/bin/mihomo-update.sh
```

```ini
# /etc/systemd/system/mihomo-update.timer
[Unit]
Description=Daily Mihomo Subscription Update Timer

[Timer]
OnCalendar=*-*-* 04:00:00
RandomizedDelaySec=1800
Persistent=true

[Install]
WantedBy=timers.target
```

启用定时器并确认下次触发时间：

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now mihomo-update.timer
systemctl list-timers | grep mihomo
```

这里有两个特别实用的设计：`RandomizedDelaySec=1800` 会让更新在凌晨 4:00 到 4:30 之间随机打散执行，避免整点和其他用户撞车触发机场 API 限流；`Persistent=true` 保证哪怕你的笔记本或家用机凌晨关机了，白天一开机也会自动补跑一次更新。如果你的机器上常年挂着不能断线的长连接，可以把脚本里最后的 `systemctl restart mihomo` 替换成调用本地控制接口热重载（`curl -X PUT "http://127.0.0.1:9090/configs?force=true" -H "Authorization: Bearer 你的密钥" -d '{"path":"/etc/mihomo/config.yaml"}'`），平滑换配置不踢断现有连接。

> **防止定时更新把你的本地 TUN 与 `secret` 冲掉**：很多机场下发的原始 YAML 里默认没有 `tun` 块，也没有你自定义的 `secret` 密钥和 `external-controller: 127.0.0.1:9090`。如果直接覆盖，凌晨更新完你的面板密码和 TUN 设置就会一夜回到解放前。最稳妥的工程习惯是在 `/etc/mihomo/` 下维护一份极简的 `override.yaml`（只放端口、密钥、TUN 和自定规则），在 `mihomo-update.sh` 校验前用 `yq` 把 `override.yaml` 合并覆盖到 `$TMP_FILE` 上再跑 `mihomo -t`。这样不管机场订阅怎么更新，你本机的安全密钥、端口绑定和路由排除项永远原封不动。

### 3. 把家用 Linux 迷你主机当成局域网共享代理网关（安全边界）

不少人家里有一台 24 小时开机的树莓派、N100 迷你主机或旧笔记本跑 Debian/Ubuntu，想顺便给客厅的电视、游戏机或者手机提供局域网代理，让其他设备不用各自折腾客户端。做法其实很直接：
1. 在 `/etc/mihomo/config.yaml` 里把 `allow-lan` 改为 `true`，并将 `bind-address` 明确绑定到这台主机的局域网静态 IP（例如 `192.168.1.10`），或者保持 `*` 但务必用防火墙做来源限制。
2. 用 `ufw` 严格限制只有家里内网网段能访问 `7890` 端口，绝不向公网开放：
   ```bash
   sudo ufw allow from 192.168.1.0/24 to any port 7890 proto tcp
   ```
3. 局域网里的其他设备（比如 Switch、Apple TV 或另一台电脑）只要把 Wi-Fi 的 HTTP 代理指向 `192.168.1.10:7890` 就能立刻走上规则分流。切记：**这套 `allow-lan: true` 只适合纯家庭内网环境，千万不要在带公网 IP 的云服务器上打开**，否则用不了半小时就会被全网扫描器当成免费跳板刷爆流量甚至惹来滥用投诉。

---

## 六、用 SSH 隧道安全打开 Web 控制面板（Metacubexd / Yacd）

在无头 Linux 服务器上，想切个节点、测个速、看一眼实时连接日志，总不能每次都手改 YAML 再重启。Mihomo 内置了 RESTful 控制接口，配合开源的 **Metacubexd** 或 **Yacd** 前端面板就能像桌面软件一样点点鼠标管理。

但这里有一个**极其严重的安全红线**：千万不要为了图省事，在配置里写 `external-controller: 0.0.0.0:9090` 还把 `secret` 留空！公网扫描器每天都在全网扫 `9090` 端口，一旦被扫到，陌生人不仅能白嫖你的节点流量，还能直接通过 API 改写你的配置、导出你的订阅链接甚至探测你的内网服务。

唯一推荐的工程级安全做法：**只监听本机回环 + 强密钥 + SSH 本地端口转发**：

1. 在 `/etc/mihomo/config.yaml` 中锁定控制端口和密钥：
   ```yaml
   external-controller: 127.0.0.1:9090
   secret: "请换成32位随机字母数字密码"
   ```
2. 重启 `mihomo` 后，在你自己的日常电脑（Windows PowerShell / macOS 终端 / 本地 Linux）上执行 SSH 隧道映射：
   ```bash
   ssh -N -L 9090:127.0.0.1:9090 user@your-linux-host
   ```
3. 保持这个 SSH 窗口开着，在你本地电脑浏览器里打开在线版 Metacubexd 或 Yacd 面板，后端地址填 `http://127.0.0.1:9090`，密钥填刚才设的 `secret`。所有控制流量全程走 SSH 加密通道，服务器防火墙不需要额外放行任何公网端口，既安全又丝滑。

### 两个让远程管理顺手十倍的小技巧

1. **把转发命令写进本地 `~/.ssh/config`，一行命令秒连**  
   每次敲一长串 `ssh -N -L 9090:127.0.0.1:9090 ...` 很烦人。直接在你自己电脑的 `~/.ssh/config` 里加上一段快捷别名：
   ```sshconfig
   Host mihomo-box
     HostName your-linux-host
     User your-user
     LocalForward 9090 127.0.0.1:9090
     ServerAliveInterval 30
   ```
   以后想切节点时，本地终端敲一句 `ssh -N mihomo-box`，浏览器就能直接打开面板。
2. **把 Metacubexd 静态前端直接放进服务器本地，离线也能开面板**  
   如果你担心“万一代理断了，连在线版 Metacubexd 网页本身都打不开，那还怎么去面板切节点？”，可以在 `/etc/mihomo/config.yaml` 中加一行 `external-ui: ui`，提前把 Metacubexd 的 Release 静态编译包（`compressed-dist.tgz`）解压放到 `/etc/mihomo/ui/` 目录下。这样只要 SSH 隧道一通，本地浏览器直接访问 `http://127.0.0.1:9090/ui` 就能秒开完整面板，哪怕服务器此时完全断了外网也能从容切节点、看日志、排查故障。

---

## 七、Linux 开发与多机部署怎么选机场订阅

Linux 用户的流量消耗特征跟纯手机用户差别很大：平时看文档、敲 SSH 不怎么费流量，但一旦开始 `docker pull` 拉几个大模型基础镜像、同步几十 GB 的 HuggingFace 权重或 Rust/Android 源码树，单日消耗几十 GB 非常常见；同时很多开发者往往是“家里一台 Ubuntu 桌面 + 公司一台 WSL2 + 机房一台内网编译机”多端并用。

挑选订阅时，优先确认服务商**原生提供标准 Clash/Mihomo 订阅（无需第三方转换）、协议覆盖全、且流量梯度贴合开发节奏**。[梯子星球品牌库](/brands/) 综合排序的 6 家品牌全部原生支持 Clash Meta / Clash Verge Rev / Mihomo，且覆盖 Shadowsocks、Trojan、V2Ray 协议，按你的开发场景可以对号选择：

1. **综合主力与轻量常驻首选：[光年梯](/brands/guangnianti/)（优惠码 `GNT80`）**  
   综合排在第一，对 Linux 桌面和轻量开发机很友好。基础月付 18 元给到 120G（比常规百 G 档多出 20% 余量），日常 `git`/`pip`/`npm` 绰绰有余；如果只是给一台偶尔拉包、查文档的测试机常年挂着，它的 **89 元限时年付小包（每月 50G）** 折合每月七块多，叠加优惠码 `GNT80` 成本极低。重度拉镜像需求也可以直接选 220G 晋级版或 450G 专业版，原生兼容 Mihomo 与 sing-box。

2. **大流量拉镜像与不限时备用首选：[极连云](/brands/jilianyun/)（优惠码 `JLY888`）**  
   排第二，对 Linux 开发者尤其契合的一点是**计费形态极全**：重度开发直接看它 60 元 500G 的旗舰档或 **122 元 1T** 的尊享月付档，在六家 1T 档位里单价优势非常明显；如果这台 Linux 服务器只是偶尔爆发式拉一次 Docker 镜像、平时几个月都闲置，它独有的 **399 元 600G 不限时一次性流量包**（用完为止不重置）完美避开了月付浪费，配合优惠码 `JLY888` 非常实用；轻量年付也有 96 元/年（每月 60G）可选。

3. **低门槛月付试水与 250G 开发甜点档：[快狸](/brands/kuaili/)（优惠码 `kl888`）**  
   排第三，15 元 50G 即可月付试水，零长约压力；对于经常拉 Docker 镜像、装 Conda/PyTorch 环境的中等强度开发机，它 35 元 250G 的「灵狸」档流量密度很突出，下单记得用优惠码 `kl888`。

4. **规整阶梯月付升级：[速界](/brands/sujie/)（优惠码 `sujie888`）**  
   位列第四，15 元 50G 起步，往上是 25 元极速版（130G）、50 元超速版（260G）、99 元光速版（550G）和 200 元跃迁版（1T），五档划分清晰工整，适合项目周期按月预算控费的团队或个人开发者，可用优惠码 `sujie888`。

5. **偏稳简洁的中端交叉副线：[边缘节点](/brands/bianyuanjiedian/)（优惠码 `xk808`）**  
   排第五，直接从 25 元/100G 月付起步，同时兼容 Clash Meta 与 sing-box。生产研发环境最怕单一上游偶发维护卡住发版，用优惠码 `xk808` 配一条独立副线放到 Mihomo 的 `proxy-providers` 里做故障转移很安心。

6. **每档余量更足的大包月付：[可信云](/brands/kexinyun/)（优惠码 `kxy80`）**  
   排第六，每档流量都比同价位常见规格多出一截：15 元 60G、25 元 150G、50 元 300G、100 元 600G，顶配 200 元直接给到 **1.2T**。如果你经常同步大型代码仓库、离线模型或几台开发机共用一条月付订阅，用优惠码 `kxy80` 入手大包很划算。

> **多台 Linux 机器共用同一份订阅的三个卫生习惯**：  
> 1. **错峰自动更新**：如果你有五台服务器同时跑 `mihomo-update.timer`，一定要保留 `RandomizedDelaySec=1800` 让每台机器随机错开拉取，或者选一台主控机拉完后通过内网 `scp`/`ansible` 分发给其他机器，避免同一分钟内多次请求订阅接口触发机场限流。  
> 2. **大文件拉取前先看一眼节点倍率**：部分机场的专线或冷门地区节点可能带有流量倍率（例如 2x 或 3x），跑 `docker pull` 拉一个 15GB 的 CUDA 镜像前，先在 Metacubexd 面板确认当前选中的是 1x 常规主力节点，免得一个镜像把整月流量直接打穿。  
> 3. **给系统时钟加上自动同步**：云主机和物理机偶尔会出现时钟漂移，确保 `systemd-timesyncd` 或 `chrony` 处于激活状态，这是让 Trojan/VMess/Reality 长年稳定握手不报 `EOF` 的最省心保险。

---

## 八、连通性验证命令与高频故障排错清单

配完服务别凭感觉猜通不通，直接敲下面四组命令做硬核验收：

```bash
# 1. 确认混合端口与控制端口已正常监听在 127.0.0.1
ss -tlnp | grep -E "7890|9090"

# 2. 绕过环境变量，显式指定代理测试海外 HTTPS 连通性（返回 HTTP/2 200 即正常）
curl -I --max-time 10 --proxy http://127.0.0.1:7890 https://www.google.com

# 3. 确认 Rule 分流生效：查国内外出口 IP 是否分离
curl -s --proxy http://127.0.0.1:7890 https://myip.ipip.net
curl -s --proxy http://127.0.0.1:7890 https://api.ip.sb/ip

# 4. 如果启用了 TUN 模式，检查虚拟网卡、策略路由与 DNS 状态
ip addr show | grep -E "utun|Meta|tun"
ip route show table all | head -n 30
resolvectl status | head -n 25
```

遇到异常时，对照下表精准定位：

| 故障现象 | 常见根因 | 排错命令与修复动作 |
| --- | --- | --- |
| **`systemctl status mihomo` 显示 `failed` 或反复重启** | YAML 缩进/语法错误、7890/9090 端口被占，或首次启动卡在下载 GeoIP 数据库 | 运行 `sudo mihomo -t -d /etc/mihomo` 看精确报错行；用 `ss -tlnp` 查端口占用；手动把 `geoip.metadb` 放入 `/etc/mihomo` |
| **开 TUN 后整机域名全解析失败，但 `ping 1.1.1.1` 通** | `systemd-resolved`（监听 `127.0.0.53:53`）与 Mihomo DNS 劫持冲突，或 `/etc/resolv.conf` 异常 | 检查 `cat /etc/resolv.conf` 与 `resolvectl status`；确认配置中 `dns.enable: true` 且 `tun.dns-hijack` 包含 `any:53`；深入排错见 [DNS异常及基础排查指南](/guides/dns-troubleshooting/) |
| **节点测速全红 / 日志满屏 `timeout` 或 `EOF`** | 服务器系统时钟偏差太大（VMess/Trojan/TLS 对时间极敏感），或出站防火墙拦截 | 运行 `timedatectl status` 确认 `System clock synchronized: yes`；检查云安全组与本机 `ufw`/`firewalld`；参阅 [节点连接失败的常见原因与排查流程](/guides/node-connection-failed/) |
| **定时脚本拉订阅失败，提示 TLS/连接超时** | 订阅域名在直连环境下被拦截 | 给脚本里的 `curl` 加上 `-x http://127.0.0.1:7890` 走现有代理拉取；若全网已断则临时切换备用节点或手工上传；详见 [订阅无法更新的解决方法](/guides/subscription-update-failed/) |
| **终端 `curl` 正常，但 `docker pull` 或 `sudo apt` 依旧超时** | `dockerd` 守护进程与 `sudo` 都不继承当前 Shell 环境变量 | 回到本文第三节，为 `dockerd` 配好 systemd drop-in，对 `apt` 使用 `sudo -E` 或 `/etc/apt/apt.conf.d/99proxy` |
| **下载大文件或拉 Git 仓库经常中途 `reset by peer`** | 当前节点处于弱网抖动、MTU 过大导致分片丢包，或误选了 Global 全局模式走错线路 | 在面板确认模式为 **Rule（规则模式）**（参考 [Rule、Global、Direct模式区别](/guides/rule-global-direct/)）；换一个近海低延迟节点；TUN 模式下可尝试把 `tun.mtu` 调小至 `1400` 测试 |

### 进阶排错：三分钟看懂 `journalctl -u mihomo` 里的真实日志

遇到玄学断网时，与其在网上到处搜偏方，不如直接敲 `sudo journalctl -u mihomo -n 80 --no-pager` 看内核自己报了什么错。Mihomo 的日志信息非常直白，盯住下面三种最常见的关键词就能瞬间分清锅在谁身上：

- **看到 `[TCP] 127.0.0.1:xxxxx --> github.com:443 match DomainSuffix(github.com) using Proxy[香港01]`**：这说明流量已经顺利进来了，而且规则分流命中准确。如果这一行后面没有报错但网页打不开，多半是客户端本地浏览器缓存或应用层问题。
- **看到 `dial Proxy[香港01] error: i/o timeout` 或 `connection refused`**：说明你的 Linux 机器跟这个节点入口压根没握上手。优先检查是不是这一单个节点正在维护（换同组另一个节点立刻见分晓）；如果所有节点全报 `i/o timeout`，则检查服务器本机防火墙、云安全组出站策略或本地网络本身是否断网。
- **看到 `tls: failed to verify certificate` 或 `EOF` / `unexpected EOF`**：首先敲 `timedatectl` 核对系统时间，Linux 虚拟机或老旧树莓派经常在休眠/断电重启后时间跑偏几分钟，只要偏差超过 90 秒，VMess、Trojan 和 TLS 握手都会直接被服务端掐断并返回 `EOF`；时间没问题的话，再检查节点协议参数是否已更新，需要拉取一次最新订阅。
- **看到请求全命中的是 `match Match using DIRECT`**：说明分流规则压根没把目标域名送进代理，或者规则集（Rule-Provider）首次拉取失败导致规则表是空的。进 Web 面板的「规则」页看一眼总规则数是不是只剩寥寥几条，就能立刻确认。

---

## 写在最后

Linux 下的代理配置，精髓从来不是把所有开关一股脑全打开，而是**边界清晰、变更可控**。

在无头服务器和日常开发机上，最稳妥的起手式就是：**`systemd` 托管 Mihomo/sing-box + 仅监听 `127.0.0.1` + `proxy_on`/`proxy_off` 环境变量 + `dockerd` 独立 drop-in + SSH 隧道看 Web 面板**。这套组合零侵入、不碰系统路由表、绝对不会把你锁在 SSH 门外；等你真正遇到不认环境变量的软件、需要全机透明分流时，再带着“三分钟自动停止”的安全网稳稳切入 TUN 模式。

如果你平时还要打理移动设备，可以顺手看看 [Android机场订阅导入教程](/guides/android-subscription/) 和 [iPhone机场订阅导入教程](/guides/iphone-subscription/)，把全平台的网络环境都理顺。
