import {
  apexProductHub,
  apexAllCatalogProducts,
  type ApexCatalogProduct,
} from './apexProductsCatalog';

export const homeUtilityProductsSection = {
  eyebrow: 'Apex Hacks — Catalog',
  title: 'Apex Legends listing (placeholder)',
  subtitle:
    'The catalog currently contains a single Apex-focused placeholder while former non-Apex products were removed.',
  shopAllLabel: 'Shop all products',
  shopAllHref: apexProductHub.path,
} as const;

export type HomeUtilityProductCard = ApexCatalogProduct;

export const homeUtilityProducts = apexAllCatalogProducts;