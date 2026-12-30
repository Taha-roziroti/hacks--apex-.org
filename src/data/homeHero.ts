import type { IconName } from '../components/icons/types';
import { heroStatusPills } from './sectionIcons';
import { APEX_PRODUCT_HUB } from '../config/site';

export const homeHeroCopy = {
  statusLabel: 'Windows 10 & 11 | Apex Legends',
  statusHref: '/products/',
  title: 'Apex Hacks',
  tagline: 'Apex Legends cheats for Windows 10 and 11',
  subtitle:
    'Review the listed Apex Legends features and browse Cloud DMA, Game Accounts, and HWID Spoofer on the products page.',
  ctaCheckout: 'View Apex Legends Cheats',
  compareHref: APEX_PRODUCT_HUB,
  compareLabel: 'All products',
  guideHref: '/blog/',
  guideLabel: 'Guides',
  supportHref: '/support/',
  supportLabel: 'Support hub',
} as const;

export const homeHeroMetrics: { label: string; strong: string; icon: IconName }[] = [
  { strong: 'Yes', label: 'Stream-safe', icon: 'streamProof' },
  { strong: '<24h', label: 'Patch speed', icon: 'autoUpdates' },
  { strong: 'Catalog', label: 'Products', icon: 'navProducts' },
  { strong: '24/7', label: 'Support hub', icon: 'headphones' },
];

const homeCompatPills: { label: string; icon: IconName }[] = [
  { label: 'Season build', icon: 'rankedSafe' },
  { label: 'Placeholder', icon: 'heroStatStream' },
  { label: 'Windows 10 & 11', icon: 'reqWindows' },
  { label: 'EA App / Steam', icon: 'reqSteam' },
  { label: 'Configs', icon: 'toolkitProfiles' },
  { label: 'Discord support', icon: 'messageCircle' },
];

export const homeHeroMarqueePills = [...heroStatusPills.slice(0, 4), ...homeCompatPills];