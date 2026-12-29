import type { IconName } from '../components/icons/types';
import { checkoutPath } from '../config/checkout';

export interface Cs2CatalogProduct {
  title: string;
  label: string;
  href: string;
  buyUrl: string;
  features: string[];
  more: number;
  icon: IconName;
  badge?: string;
  variant?: 'essential' | 'popular' | 'limited';
  buyLabel: string;
  viewLabel: string;
}

import { CS2_PRODUCT_HUB } from '../config/site';

export const cs2ProductHub = {
  path: CS2_PRODUCT_HUB,
  title: 'Choose your CS2 package — FACEIT build & utilities',
  subtitle:
    'Compare the main CS2 FACEIT listing with Cloud DMA, Skin Changer, HWID Spoofer and Game Accounts. Every product has its own detail page, Windows requirements and secure checkout.',
  seoTitle: 'CS2 Products | FACEIT Cheats, Cloud DMA & Utilities',
  seoDescription:
    'Browse all five CS Hacks products: CS2 FACEIT Cheats, Cloud DMA, Skin Changer, HWID Spoofer and Game Accounts (UGC) with features and checkout links.',
} as const;

export const cs2FaceitCatalogProduct: Cs2CatalogProduct = {
  title: 'CS2 FACEIT Cheats',
  label: 'Core product',
  href: '/cs2-faceit-cheats/',
  buyUrl: checkoutPath('cs2Faceit'),
  features: [
    'CS2 FACEIT Version with Aimbot, Visuals and Misc groups',
    'Smooth aim, FOV, bone selection and visible check',
    'Player ESP, skeleton, box, health and stream-proof overlay',
    'Windows 10 and 11 with HVCI, Core Isolation and TPM listed',
    'Monthly ($35) and lifetime ($150) access on the product page',
  ],
  more: 8,
  icon: 'coreProduct',
  badge: 'Available',
  variant: 'popular',
  buyLabel: 'Checkout CS2 FACEIT',
  viewLabel: 'View CS2 FACEIT Cheats',
};

export const cs2UtilityCatalogProducts: Cs2CatalogProduct[] = [
  {
    title: 'Cloud DMA',
    label: 'Cloud DMA',
    href: '/cloud-dma/',
    buyUrl: checkoutPath('cloudDma'),
    features: [
      'Single-PC Hyper-V environment installer',
      'Encrypted activation through the service link',
      'Listed TPM, Secure Boot and HVCI requirements',
      'Windows Pro, Enterprise or Education recommended',
      '16 GB RAM recommended for stable hosting',
    ],
    more: 5,
    icon: 'dmaHardware',
    badge: 'Available',
    buyLabel: 'Checkout Cloud DMA',
    viewLabel: 'View Cloud DMA',
  },
  {
    title: 'Skin Changer',
    label: 'Cosmetics',
    href: '/skin-changer/',
    buyUrl: checkoutPath('skinChanger'),
    features: [
      'Premium weapon skins and knife variants',
      'Character outfits across supported titles',
      'Cosmetic categories on the product page',
      'Windows 10 and 11 compatibility listed',
      'HVCI, Core Isolation and TPM requirements',
    ],
    more: 6,
    icon: 'cosmetic',
    badge: 'Available',
    buyLabel: 'Checkout Skin Changer',
    viewLabel: 'View Skin Changer',
  },
  {
    title: 'HWID Spoofer',
    label: 'System utility',
    href: '/hwid-spoofer/',
    buyUrl: checkoutPath('hwidSpoofer'),
    features: [
      'Hardware spoofer with cleaner included',
      'TPM 2.0 support on the product listing',
      'HVCI, Core Isolation and Secure Boot required',
      'Windows 10 or 11 64-bit support',
      '31-day and lifetime access options',
    ],
    more: 7,
    icon: 'systemUtility',
    badge: 'Available',
    buyLabel: 'Checkout HWID Spoofer',
    viewLabel: 'View HWID Spoofer',
  },
  {
    title: 'Game Accounts (UGC)',
    label: 'Accounts',
    href: '/ugc/',
    buyUrl: checkoutPath('ugc'),
    features: [
      'Starter, leveled and ranked account categories',
      'Ready-made account options in the catalog',
      'Account handoff process on the product page',
      'Stock updated regularly per listing',
      '30-day and lifetime access options',
    ],
    more: 4,
    icon: 'accountRecovery',
    badge: 'Available',
    buyLabel: 'Checkout UGC',
    viewLabel: 'View Game Accounts',
  },
];

export const cs2AllCatalogProducts: Cs2CatalogProduct[] = [
  cs2FaceitCatalogProduct,
  ...cs2UtilityCatalogProducts,
];