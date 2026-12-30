import {
  apexProductHub,
  apexAllCatalogProducts,
  type ApexCatalogProduct,
} from './apexProductsCatalog';

export const homeUtilityProductsSection = {
  eyebrow: 'Apex Hacks — Products',
  title: 'Apex Legends products and utilities',
  subtitle:
    'Open the full products page for every listed feature, or continue straight to checkout for the option you want.',
  shopAllLabel: 'View all product details',
  shopAllHref: apexProductHub.path,
} as const;

export type HomeUtilityProductCard = ApexCatalogProduct;

export const homeUtilityProducts = apexAllCatalogProducts;