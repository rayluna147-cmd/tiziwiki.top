export type CategoryKey =
  | 'recommendations'
  | 'routes'
  | 'ip'
  | 'clients'
  | 'protocols'
  | 'guides'
  | 'troubleshooting';

export interface CategoryMeta {
  key: CategoryKey;
  label: string;
  enLabel: string;
  href: string;
  description: string;
}

export const CATEGORIES: Record<CategoryKey, CategoryMeta> = {
  recommendations: {
    key: 'recommendations',
    label: '机场推荐与选购',
    enLabel: 'RECOMMENDATIONS',
    href: '/airport-recommendations/',
    description: '2026机场推荐、梯子推荐、品牌排名、测评方法与套餐价格对比。',
  },
  routes: {
    key: 'routes',
    label: '网络线路',
    enLabel: 'NETWORK ROUTES',
    href: '/routes/',
    description: '中转、BGP、直连、IPLC与IEPL专线架构原理与晚高峰稳定性评估。',
  },
  ip: {
    key: 'ip',
    label: 'IP知识中心',
    enLabel: 'IP ATLAS',
    href: '/ip/',
    description: '原生IP、住宅IP、家宽IP与数据中心机房IP的定义、识别与应用场景。',
  },
  clients: {
    key: 'clients',
    label: '客户端百科',
    enLabel: 'CLIENTS',
    href: '/clients/',
    description: 'Windows、macOS、Android、iOS、Linux 与 Clash、小火箭、sing-box 客户端解析。',
  },
  protocols: {
    key: 'protocols',
    label: '代理协议',
    enLabel: 'PROTOCOLS',
    href: '/protocols/',
    description: 'SS、SSR、V2Ray、Trojan、VLESS 与 sing-box 协议原理与演进。',
  },
  guides: {
    key: 'guides',
    label: '使用教程',
    enLabel: 'GUIDES',
    href: '/guides/',
    description: '各平台订阅导入、规则分流、TUN模式与多端配置实操步骤。',
  },
  troubleshooting: {
    key: 'troubleshooting',
    label: '故障排查',
    enLabel: 'TROUBLESHOOTING',
    href: '/guides/#troubleshooting',
    description: '订阅更新失败、节点无法连接、DNS异常与延迟丢包系统排查。',
  },
};
