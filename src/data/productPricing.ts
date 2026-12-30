export type ProductPlanId = 'access';

export interface ProductPlan {
  id: ProductPlanId;
  label: string;
  priceNote: string;
}

const apexPlans: ProductPlan[] = [{ id: 'access', label: 'Listing', priceNote: 'See checkout' }];

export function getProductPlans(): ProductPlan[] {
  return apexPlans;
}

export function formatPlanPrice(): string {
  return '';
}