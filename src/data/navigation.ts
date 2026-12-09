export interface NavItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface NavGroup {
  id: string;
  label: string;
  href: string;
  summary: string;
  items?: NavItem[];
}

export const PRIMARY_NAV: NavGroup[] = [
  {
    id: 'home',
    label: '首页',
    href: '/',
    summary: '梯子星球首页与全站导航入口',
  },
  {
    id: 'recommendations',
    label: '机场推荐',
    href: '/airport-recommendations/',
    summary: '2026机场推荐、梯子推荐、排名、测评与套餐横向对比',
    items: [
      { label: '2026机场推荐', href: '/airport-recommendations/', description: '机场品牌、线路、套餐与客户端全景指南' },
      { label: '2026梯子推荐', href: '/ladder-recommendations/', description: '不同网络环境与使用场景的选型策略' },
      { label: '机场推荐排名', href: '/airport-ranking/', description: '2026机场品牌与套餐横向对比评估' },
      { label: '机场排行榜', href: '/airport-ranking/#ranking-matrix', description: '按线路、协议与计费周期分类查看' },
      { label: '机场测评', href: '/airport-reviews/', description: '如何判断线路质量、晚高峰稳定性与实际表现' },
      { label: '机场对比', href: '/airport-comparison/', description: '多维度横向对比方法与实操清单' },
      { label: '机场套餐价格', href: '/airport-pricing/', description: '月付、年付、流量包与有效期解析' },
      { label: '机场选购指南', href: '/airport-buying-guide/', description: '新手与进阶用户的科学选型流程' },
      { label: '机场订阅指南', href: '/guides/airport-subscription-guide/', description: '订阅链接原理、转换与多端同步' },
    ],
  },
  {
    id: 'brands',
    label: '品牌档案',
    href: '/brands/',
    summary: '可扩展的机场品牌数据库、套餐价格、线路与客户端兼容档案',
    items: [
      { label: '全部机场品牌', href: '/brands/', description: '动态扩展的机场品牌目录与多维筛选' },
      { label: '机场套餐价格', href: '/airport-pricing/', description: '月付 → 年付 → 一次性套餐结构对比' },
      { label: '品牌线路介绍', href: '/routes/', description: '中转、BGP、直连、IPLC/IEPL 线路说明' },
      { label: '协议兼容性', href: '/protocols/', description: 'SS、V2Ray、Trojan、VLESS、sing-box 兼容关系' },
      { label: '客户端兼容性', href: '/clients/', description: '全平台客户端与订阅格式支持说明' },
      { label: '品牌更新记录', href: '/updates/', description: '全站内容与品牌档案核验更新日志' },
    ],
  },
  {
    id: 'routes-ip',
    label: '线路与IP',
    href: '/routes/',
    summary: '中转、BGP、直连、IPLC/IEPL 专线与原生/住宅/家宽/机房 IP 深度百科',
    items: [
      { label: '中转机场', href: '/routes/transit/', description: '国内入口中继转发架构与晚高峰表现' },
      { label: 'BGP机场', href: '/routes/bgp/', description: '多线 BGP 入口智能选路与三网适配' },
      { label: '直连机场', href: '/routes/direct/', description: '直连海外节点原理、成本与适用场景' },
      { label: 'IPLC与IEPL专线', href: '/routes/iplc-iepl/', description: '跨境以太网专线原理、延迟与价格特征' },
      { label: '线路对比与选择', href: '/routes/comparison/', description: '中转、BGP、直连与专线全面横向对比' },
      { label: '原生IP机场', href: '/ip/native/', description: '原生 IP 定义、ASN 归属与识别方式' },
      { label: '家宽IP机场', href: '/ip/home-broadband/', description: '家庭宽带出口特征与适用边界' },
      { label: '住宅IP机场', href: '/ip/residential/', description: '住宅 IP 概念辨析与防误导指南' },
      { label: '数据中心IP', href: '/ip/datacenter/', description: '机房 IP 特征、带宽优势与风控差异' },
      { label: 'IP类型知识', href: '/ip/', description: '原生、住宅、家宽与机房 IP 完整图谱' },
    ],
  },
  {
    id: 'clients',
    label: '客户端中心',
    href: '/clients/',
    summary: '覆盖 Windows、macOS、Android、iOS、Linux 全平台代理客户端百科',
    items: [
      { label: 'Windows机场客户端', href: '/clients/windows/', description: 'Clash Verge Rev、v2rayN 等桌面方案' },
      { label: 'Mac机场客户端', href: '/clients/macos/', description: 'macOS Apple Silicon 与 Intel 客户端推荐' },
      { label: 'Android机场客户端', href: '/clients/android/', description: 'v2rayNG、Clash Meta、sing-box 移动方案' },
      { label: 'iOS机场客户端', href: '/clients/ios/', description: 'Shadowrocket、Quantumult X、Stash 对比' },
      { label: 'Linux机场客户端', href: '/clients/linux/', description: '命令行与桌面端 sing-box、Mihomo 方案' },
      { label: 'Clash客户端专题', href: '/clients/clash/', description: 'Clash 生态演进与主流衍生客户端全景' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/', description: '基于 Tauri 与 Mihomo 内核的跨平台客户端' },
      { label: 'Clash Meta / Mihomo', href: '/clients/clash-meta/', description: '现代 Mihomo 内核协议支持与规则特性' },
      { label: 'v2rayN', href: '/clients/v2rayn/', description: 'Windows 经典多内核代理客户端详解' },
      { label: 'v2rayNG', href: '/clients/v2rayng/', description: 'Android 轻量高兼容代理客户端详解' },
      { label: 'Shadowrocket (小火箭)', href: '/clients/shadowrocket/', description: 'iOS 装机量最高的通用代理客户端' },
      { label: 'Quantumult X', href: '/clients/quantumult-x/', description: '支持分流重写与脚本的 iOS 进阶工具' },
      { label: 'Stash', href: '/clients/stash/', description: '原生兼容 Clash 配置体系的 iOS/macOS 工具' },
      { label: 'sing-box', href: '/clients/sing-box/', description: '新一代通用代理平台与全平台客户端生态' },
    ],
  },
  {
    id: 'knowledge',
    label: '知识中心',
    href: '/guides/',
    summary: '代理协议百科、多平台订阅教程、网络技术与常见故障排查',
    items: [
      { label: 'SS / SSR 协议', href: '/protocols/ss/', description: 'Shadowsocks 加密原理与演进历史' },
      { label: 'V2Ray / VLESS 协议', href: '/protocols/v2ray/', description: 'VMess、VLESS 与 Reality 传输机制' },
      { label: 'Trojan 协议', href: '/protocols/trojan/', description: '基于 TLS 伪装的轻量高隐蔽代理协议' },
      { label: 'Clash 订阅教程', href: '/guides/clash-subscription/', description: '订阅导入、规则分流与节点测速实操' },
      { label: '小火箭订阅教程', href: '/guides/shadowrocket-subscription/', description: 'iPhone 扫码/链接导入与分流配置' },
      { label: 'Windows / Mac 教程', href: '/guides/windows-airport-client/', description: '桌面端安装、系统代理与 TUN 模式' },
      { label: 'Android / iPhone 教程', href: '/guides/android-subscription/', description: '移动端导入订阅与后台保活技巧' },
      { label: 'TUN模式与分流模式', href: '/guides/tun-vs-system-proxy/', description: 'TUN、系统代理与 Rule/Global/Direct 解析' },
      { label: '订阅与连接故障排查', href: '/guides/subscription-update-failed/', description: '订阅拉取失败、节点超时与 DNS 排查' },
      { label: '全部教程与百科', href: '/guides/', description: '按主题与标签浏览全站技术文档' },
    ],
  },
];

export const FOOTER_COLUMNS = {
  explore: [
    { label: '2026机场推荐', href: '/airport-recommendations/' },
    { label: '2026梯子推荐', href: '/ladder-recommendations/' },
    { label: '机场推荐排名', href: '/airport-ranking/' },
    { label: '机场测评指南', href: '/airport-reviews/' },
    { label: '机场套餐价格', href: '/airport-pricing/' },
    { label: '全部机场品牌', href: '/brands/' },
    { label: '线路知识地图', href: '/routes/' },
    { label: 'IP类型知识', href: '/ip/' },
  ],
  knowledge: [
    { label: '客户端中心', href: '/clients/' },
    { label: 'Clash客户端指南', href: '/clients/clash/' },
    { label: '小火箭 (Shadowrocket)', href: '/clients/shadowrocket/' },
    { label: '协议百科总览', href: '/protocols/' },
    { label: 'Clash 订阅教程', href: '/guides/clash-subscription/' },
    { label: '小火箭订阅教程', href: '/guides/shadowrocket-subscription/' },
    { label: '故障排查专题', href: '/guides/subscription-update-failed/' },
    { label: '全站搜索', href: '/search/' },
  ],
  legal: [
    { label: '关于我们', href: '/about/' },
    { label: '编辑原则', href: '/editorial-policy/' },
    { label: '内容更新', href: '/updates/' },
    { label: '联系我们', href: '/contact/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '使用条款', href: '/terms/' },
    { label: '网站地图', href: '/site-map/' },
    { label: 'RSS 订阅', href: '/rss.xml' },
  ],
};
