import { AIRPORT_BRANDS } from './brands';
import { AIRPORT_RANKING_CONFIG } from './ranking';
import type { AirportBrand } from './schema';

export * from './schema';
export { AIRPORT_RANKING_CONFIG } from './ranking';

function compareByRanking(a: AirportBrand, b: AirportBrand): number {
  const idxA = AIRPORT_RANKING_CONFIG.manualOrder.indexOf(a.id);
  const idxB = AIRPORT_RANKING_CONFIG.manualOrder.indexOf(b.id);
  if (idxA !== -1 && idxB !== -1) return idxA - idxB;
  if (idxA !== -1) return -1;
  if (idxB !== -1) return 1;
  return a.sortOrder - b.sortOrder;
}

/** 获取所有已发布且通过核验的品牌（按人工配置顺序排列） */
export function getPublishedBrands(): AirportBrand[] {
  return AIRPORT_BRANDS.filter((b) => b.status === 'published').sort(compareByRanking);
}

/** 获取首页与专题展示的重点推荐品牌 */
export function getFeaturedBrands(): AirportBrand[] {
  const published = getPublishedBrands();
  const featuredSet = new Set(AIRPORT_RANKING_CONFIG.featuredIds);
  const ordered = published.filter((b) => b.featured || featuredSet.has(b.id));
  return ordered.sort((a, b) => {
    const fa = AIRPORT_RANKING_CONFIG.featuredIds.indexOf(a.id);
    const fb = AIRPORT_RANKING_CONFIG.featuredIds.indexOf(b.id);
    if (fa !== -1 && fb !== -1) return fa - fb;
    if (fa !== -1) return -1;
    if (fb !== -1) return 1;
    return compareByRanking(a, b);
  });
}

/** 获取草稿状态待补充品牌数量（用于后台维护与透明说明） */
export function getDraftBrandCount(): number {
  return AIRPORT_BRANDS.filter((b) => b.status === 'draft').length;
}

/** 根据 slug 查找已发布品牌 */
export function getBrandBySlug(slug: string): AirportBrand | undefined {
  return getPublishedBrands().find((b) => b.slug === slug);
}

/** 获取用于筛选器的唯一维度集合 */
export function getBrandFilterFacets() {
  const published = getPublishedBrands();
  const routeTypes = new Set<string>();
  const protocols = new Set<string>();
  const clients = new Set<string>();
  const regions = new Set<string>();

  for (const b of published) {
    b.routeTypes.forEach((v) => routeTypes.add(v));
    b.protocols.forEach((v) => protocols.add(v));
    b.supportedClients.forEach((v) => clients.add(v));
    b.regions.forEach((v) => regions.add(v));
  }

  return {
    routeTypes: Array.from(routeTypes),
    protocols: Array.from(protocols),
    clients: Array.from(clients),
    regions: Array.from(regions),
  };
}
