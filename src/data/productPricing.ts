export type ProductPlanId = 'monthly' | 'lifetime' | 'onetime';

export interface ProductPlan {
  id: ProductPlanId;
  label: string;
  priceUsd: number;
  priceNote: string;
}

const apexPlaceholderPlans: ProductPlan[] = [
  { id: 'monthly', label: 'Placeholder', priceUsd: 0, priceNote: 'Pricing TBD' },
];

export function getProductPlans(_productSlug: string): ProductPlan[] {
  return apexPlaceholderPlans;
}

export function formatPlanPrice(usd: number): string {
  return usd === 0 ? 'TBD' : `$${usd}`;
}

export function checkoutUrlWithPlan(baseUrl: string, planId: ProductPlanId): string {
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}plan=${planId}`;
}