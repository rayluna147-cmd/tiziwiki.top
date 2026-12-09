export const SITE = {
  brandZh: '梯子星球',
  brandEn: 'TIZI PLANET',
  brandFull: '梯子星球 TIZI PLANET',
  domain: 'tiziwiki.top',
  url: 'https://tiziwiki.top',
  taglineZh: '探索网络世界，找到更好的连接方式。',
  taglineEn: 'EXPLORE NETWORKS. FIND BETTER CONNECTIONS.',
  heroEyebrow: 'TIZI PLANET · NETWORK ATLAS',
  defaultTitle: '2026机场推荐｜机场测评、排名与套餐对比 - 梯子星球',
  defaultDescription:
    '2026机场推荐与机场测评指南，整理机场品牌、套餐价格、线路类型、Clash与小火箭客户端使用知识，帮助用户了解机场选择、梯子推荐及不同网络连接方案。',
  language: 'zh-CN',
  locale: 'zh_CN',
  ogImage: '/images/og-default.svg',
  email: 'editorial@tiziwiki.top',
  foundedYear: 2026,
  searchVerification: {
    // 填写 Bing Webmaster Tools / Google Search Console 真实验证码后生效
    bing: '',
    google: '',
  },
  indexNow: {
    // 配置真实 IndexNow Key 后，将对应 <key>.txt 放置于 public/ 根目录并使用 scripts/indexnow.mjs 提交
    enabled: false,
    keyEnvVar: 'INDEXNOW_KEY',
    endpoint: 'https://api.indexnow.org/indexnow',
  },
} as const;
