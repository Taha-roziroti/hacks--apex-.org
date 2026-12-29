export type ProductPlanId = 'monthly' | 'lifetime' | 'onetime';

export interface ProductPlan {
  id: ProductPlanId;
  label: string;
  priceUsd: number;
  priceNote: string;
}

const standardPlans: ProductPlan[] = [
  { id: 'monthly', label: 'Monthly', priceUsd: 35, priceNote: 'USD / 30 days' },
  { id: 'lifetime', label: 'Lifetime', priceUsd: 150, priceNote: 'USD · one-time' },
];

const cloudDmaPlans: ProductPlan[] = [
  { id: 'lifetime', label: 'Lifetime', priceUsd: 50, priceNote: 'USD · one-time' },
];

const hwidSpooferPlans: ProductPlan[] = [
  { id: 'monthly', label: '31-day access', priceUsd: 50, priceNote: 'USD / 31 days' },
  { id: 'lifetime', label: 'Lifetime', priceUsd: 150, priceNote: 'USD · unlimited' },
];

export function getProductPlans(productSlug: string): ProductPlan[] {
  if (productSlug === 'cloud-dma') return cloudDmaPlans;
  if (productSlug === 'hwid-spoofer') return hwidSpooferPlans;
  return standardPlans;
}

export function formatPlanPrice(usd: number): string {
  return `$${usd}`;
}

export function checkoutUrlWithPlan(baseUrl: string, planId: ProductPlanId): string {
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}plan=${planId}`;
}
