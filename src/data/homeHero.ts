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
  { strong: '9', label: 'Named features', icon: 'featureEsp' },
  { strong: '4', label: 'Product sections', icon: 'navProducts' },
  { strong: '10', label: 'Guides', icon: 'navBlog' },
  { strong: '24/7', label: 'Support hub', icon: 'headphones' },
];

const homeCompatPills: { label: string; icon: IconName }[] = [
  { label: 'Player ESP', icon: 'espActive' },
  { label: 'Cloud DMA', icon: 'cpu' },
  { label: 'Windows 10 & 11', icon: 'reqWindows' },
  { label: 'Game Accounts', icon: 'users' },
  { label: 'HWID Spoofer', icon: 'shieldCheck' },
  { label: 'Guides & forum', icon: 'messageCircle' },
];

export const homeHeroMarqueePills = [...heroStatusPills, ...homeCompatPills];