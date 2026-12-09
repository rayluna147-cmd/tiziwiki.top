/**
 * 机场品牌推荐顺序与主推独立配置文件
 *
 * 当前人工排序：
 * 1. 光年梯 (guangnianti)
 * 2. 极连云 (jilianyun)
 * 3. 快狸 (kuaili)
 * 4. 速界 (sujie)
 * 5. 边缘节点 (bianyuanjiedian)
 * 6. 可信云 (kexinyun)
 */
export interface RankingConfig {
  featuredIds: string[];
  manualOrder: string[];
  lastReviewed: string;
}

export const AIRPORT_RANKING_CONFIG: RankingConfig = {
  featuredIds: [
    'guangnianti',
    'jilianyun',
    'kuaili',
    'sujie',
    'bianyuanjiedian',
    'kexinyun',
  ],
  manualOrder: [
    'guangnianti',
    'jilianyun',
    'kuaili',
    'sujie',
    'bianyuanjiedian',
    'kexinyun',
  ],
  lastReviewed: '2026-12-09',
};
