export type BillingCycle = '月付' | '季付' | '半年付' | '年付' | '一次性';

export interface AirportPlan {
  name: string;
  price: number;
  currency?: string;
  billingCycle: BillingCycle;
  traffic: string;
  deviceLimit?: string;
  description?: string;
  highlight?: boolean;
}

export interface AirportBrand {
  id: string;
  slug: string;
  name: string;
  rank?: number;
  logo?: string;
  introduction: string;
  rankingReason: string;
  highlightNote?: string;
  promoCode?: string;
  officialUrl?: string;
  registerUrl?: string;

  plans: AirportPlan[];

  routeTypes: string[];
  protocols: string[];
  supportedClients: string[];
  regions: string[];

  officialClaims?: string[];
  verificationNotes?: string;

  source?: string;
  lastVerified?: string;

  featured: boolean;
  sortOrder: number;
  status: 'draft' | 'published';
}

/** 套餐展示固定排序：月付 -> 季付 -> 半年付 -> 年付 -> 一次性 */
export const BILLING_CYCLE_ORDER: Record<BillingCycle, number> = {
  月付: 1,
  季付: 2,
  半年付: 3,
  年付: 4,
  一次性: 5,
};

export function sortPlansByBillingCycle(plans: AirportPlan[]): AirportPlan[] {
  return [...plans].sort(
    (a, b) =>
      (BILLING_CYCLE_ORDER[a.billingCycle] ?? 99) -
      (BILLING_CYCLE_ORDER[b.billingCycle] ?? 99) || a.price - b.price
  );
}
