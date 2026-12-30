import type { IconName } from '../components/icons/types';
import { checkoutPath } from '../config/checkout';
import { productsSectionImageAlts } from './apexProductImages';
import { APEX_PRODUCT_HUB } from '../config/site';

export interface ApexCatalogProduct {
  title: string;
  label: string;
  href: string;
  image?: string;
  imageAlt?: string;
  buyUrl: string;
  features: string[];
  more: number;
  icon: IconName;
  badge?: string;
  variant?: 'essential' | 'popular' | 'limited';
  buyLabel: string;
  viewLabel: string;
}

export const apexProductHub = {
  path: APEX_PRODUCT_HUB,
  title: 'Apex Legends catalog — placeholder listing',
  subtitle:
    'Apex-focused product details and checkout will live here. This is a temporary placeholder while non-Apex content is removed from the site.',
  seoTitle: 'Apex Products | Apex Legends Catalog Placeholder',
  seoDescription:
    'Browse the Apex Legends catalog placeholder on Apex Hacks. Full product copy and imagery will be added soon.',
} as const;

export const apexMainCatalogProduct: ApexCatalogProduct = {
  title: 'Apex Legends Cheats',
  label: 'Core product',
  href: '/products/#apex-legends-cheats',
  image: '/images/apex/products/apex-legends-visuals.webp',
  imageAlt: productsSectionImageAlts.apexLegends,
  buyUrl: checkoutPath('apexMain'),
  features: [
    'Placeholder listing for Apex Legends on PC (Origin / EA App & Steam)',
    'Feature groups, requirements, and access options — coming soon',
    'Imagery and guides will be Apex-only',
    'Checkout path reserved for the main catalog SKU',
  ],
  more: 4,
  icon: 'coreProduct',
  badge: 'Coming soon',
  variant: 'popular',
  buyLabel: 'Checkout placeholder',
  viewLabel: 'View Apex listing',
};

export const apexUtilityCatalogProducts: ApexCatalogProduct[] = [];

export const apexAllCatalogProducts: ApexCatalogProduct[] = [
  apexMainCatalogProduct,
  ...apexUtilityCatalogProducts,
];