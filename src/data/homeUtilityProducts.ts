import {
  cs2ProductHub,
  cs2UtilityCatalogProducts,
  type Cs2CatalogProduct,
} from './cs2ProductsCatalog';

export const homeUtilityProductsSection = {
  eyebrow: 'CS Hacks — Products',
  title: 'Cloud DMA, spoofer & skin tools beside the main plan',
  subtitle:
    'CS2 FACEIT Cheats is the core Counter-Strike 2 build. The four listings below are separate catalog products with their own pages, Windows requirements and checkout through CS Hacks on Steam for PC.',
  shopAllLabel: 'Shop all products',
  shopAllHref: cs2ProductHub.path,
} as const;

export type HomeUtilityProductCard = Cs2CatalogProduct;

export const homeUtilityProducts = cs2UtilityCatalogProducts;