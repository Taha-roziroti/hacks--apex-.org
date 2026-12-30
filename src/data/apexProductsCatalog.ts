import type { IconName } from '../components/icons/types';
import { checkoutPath, type CheckoutProduct } from '../config/checkout';
import { productsSectionImageAlts } from './apexProductImages';
import { APEX_PRODUCT_HUB } from '../config/site';
import {
  productCatalogAnchors,
  productCheckoutAnchors,
  productSectionAnchors,
} from '../config/linkLabels';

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
  sidebarIcon?: IconName;
  badge?: string;
  variant?: 'essential' | 'popular' | 'limited';
  buyLabel: string;
  viewLabel: string;
  /** Sidebar / compact nav — must differ from `title` when both link the same href. */
  sidebarLabel: string;
}

export const apexProductHub = {
  path: APEX_PRODUCT_HUB,
  title: 'Apex Legends Products',
  subtitle:
    'Apex Legends Cheats, Cloud DMA, Game Accounts, and HWID Spoofer on one page—plus Skin Changer checkout when you need that listing.',
  seoTitle: 'Apex Legends Products | Apex Hacks',
  seoDescription:
    'Review Apex Legends Cheats, Cloud DMA, Game Accounts, HWID Spoofer, and Skin Changer. See listed features and compatibility, then continue to checkout.',
} as const;

const productImage = (file: string) => `/images/apex/products/${file}`;

export const apexMainCatalogProduct: ApexCatalogProduct = {
  title: 'Apex Legends Cheats',
  label: 'Apex Legends',
  href: '/products/#apex-legends-cheats',
  image: productImage('apex-legends-visuals.webp'),
  imageAlt: productsSectionImageAlts.apexLegends,
  buyUrl: checkoutPath('apexMain'),
  features: [
    'Player ESP, Weapon ESP, Health Bar, and Distance ESP',
    'Box ESP, Skeleton ESP, and Loot ESP',
    'Aimbot and No Recoil on the product listing',
    'Windows 10 and Windows 11',
  ],
  more: 5,
  icon: 'coreProduct',
  sidebarIcon: 'sidebarElite',
  variant: 'popular',
  buyLabel: productCheckoutAnchors.apexMain,
  viewLabel: productCatalogAnchors.apexMain,
  sidebarLabel: `Sidebar — ${productSectionAnchors.apexCheats}`,
};

export const cloudDmaCatalogProduct: ApexCatalogProduct = {
  title: 'Cloud DMA',
  label: 'Infrastructure',
  href: '/products/#cloud-dma',
  image: productImage('cloud-dma.jpg'),
  imageAlt: productsSectionImageAlts.cloudDma,
  buyUrl: checkoutPath('cloudDma'),
  features: [
    'Hyper-V virtual environment on one gaming PC',
    'Windows 10 or Windows 11 (64-bit) with CPU virtualization',
    '8 GB RAM minimum; 16 GB recommended',
    'Greenward, Static Server, and AWS noted in setup',
  ],
  more: 2,
  icon: 'cpu',
  sidebarIcon: 'sidebarPro',
  buyLabel: productCheckoutAnchors.cloudDma,
  viewLabel: productCatalogAnchors.cloudDma,
  sidebarLabel: `Sidebar — ${productSectionAnchors.cloudDma}`,
};

export const gameAccountsCatalogProduct: ApexCatalogProduct = {
  title: 'Game Accounts',
  label: 'Accounts',
  href: '/products/#game-accounts',
  image: productImage('game-accounts.jpg'),
  imageAlt: productsSectionImageAlts.gameAccounts,
  buyUrl: checkoutPath('ugc'),
  features: [
    'Ranked, Leveled, and Starter account categories',
    'Ready-made options across listed stock types',
    'Windows 10 and Windows 11 on the listing',
    'Details on the products page before checkout',
  ],
  more: 0,
  icon: 'users',
  sidebarIcon: 'sidebarUgc',
  buyLabel: productCheckoutAnchors.ugc,
  viewLabel: productCatalogAnchors.ugc,
  sidebarLabel: `Sidebar — ${productSectionAnchors.gameAccounts}`,
};

export const hwidSpooferCatalogProduct: ApexCatalogProduct = {
  title: 'HWID Spoofer',
  label: 'Compatibility',
  href: '/products/#hwid-spoofer',
  image: productImage('hwid-spoofer.webp'),
  imageAlt: productsSectionImageAlts.hwidSpoofer,
  buyUrl: checkoutPath('hwidSpoofer'),
  features: [
    'TPM 2.0 support on the supplied listing',
    'Windows 10/11 (64-bit) called out',
    'Compatibility details on the products page',
  ],
  more: 0,
  icon: 'shieldCheck',
  sidebarIcon: 'sidebarHwid',
  buyLabel: productCheckoutAnchors.hwidSpoofer,
  viewLabel: productCatalogAnchors.hwidSpoofer,
  sidebarLabel: `Sidebar — ${productSectionAnchors.hwidSpoofer}`,
};

export const skinChangerCatalogProduct: ApexCatalogProduct = {
  title: 'Skin Changer',
  label: 'Checkout',
  href: '/checkout/',
  image: productImage('skin-changer.png'),
  imageAlt: 'Skin Changer product artwork shown on the Apex Hacks checkout picker',
  buyUrl: checkoutPath('skinChanger'),
  features: [
    'Skin Changer available through the checkout picker',
    'Continue to the external checkout flow for this product',
    'See Support for links to guides and the products hub',
  ],
  more: 0,
  icon: 'tag',
  sidebarIcon: 'sidebarSkin',
  buyLabel: productCheckoutAnchors.skinChanger,
  viewLabel: productCatalogAnchors.skinChanger,
  sidebarLabel: 'Sidebar — Skin Changer checkout route',
};

/** Products page sections (four) plus Skin Changer checkout card. */
export const apexUtilityCatalogProducts: ApexCatalogProduct[] = [
  cloudDmaCatalogProduct,
  gameAccountsCatalogProduct,
  hwidSpooferCatalogProduct,
  skinChangerCatalogProduct,
];

export const apexAllCatalogProducts: ApexCatalogProduct[] = [
  apexMainCatalogProduct,
  ...apexUtilityCatalogProducts,
];

export const apexProductsOnProductsPage: ApexCatalogProduct[] = [
  apexMainCatalogProduct,
  cloudDmaCatalogProduct,
  gameAccountsCatalogProduct,
  hwidSpooferCatalogProduct,
];

const catalogByCheckoutProduct: Record<CheckoutProduct, ApexCatalogProduct> = {
  apexMain: apexMainCatalogProduct,
  cloudDma: cloudDmaCatalogProduct,
  hwidSpoofer: hwidSpooferCatalogProduct,
  ugc: gameAccountsCatalogProduct,
  skinChanger: skinChangerCatalogProduct,
};

/** Cards for /checkout/ in the same order as the picker options. */
export const apexCheckoutCatalogProducts: ApexCatalogProduct[] = (
  ['apexMain', 'cloudDma', 'hwidSpoofer', 'ugc', 'skinChanger'] satisfies CheckoutProduct[]
).map((key) => catalogByCheckoutProduct[key]);

export function apexCatalogSidebarLinks(): {
  label: string;
  href: string;
  icon: IconName;
}[] {
  return [
    { label: `Sidebar — ${productSectionAnchors.productsHub}`, href: APEX_PRODUCT_HUB, icon: 'sidebarHub' },
    ...apexProductsOnProductsPage.map((product) => ({
      label: product.sidebarLabel,
      href: product.href,
      icon: product.sidebarIcon ?? product.icon,
    })),
    {
      label: skinChangerCatalogProduct.sidebarLabel,
      href: skinChangerCatalogProduct.buyUrl,
      icon: 'sidebarSkin',
    },
  ];
}