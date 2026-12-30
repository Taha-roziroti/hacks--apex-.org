import type { IconName } from '../components/icons/types';

export interface HomeFeatureBentoItem {
  title: string;
  subtitle: string;
  desc: string;
  bullets?: string[];
  tags: string[];
  bento?: string;
  icon: IconName;
  hero?: boolean;
  cta?: { label: string; href: string };
}

export const homeFeaturesSection = {
  eyebrow: 'Explore',
  title: 'Products, guides, and discussions',
  subtitle:
    'Browse the four product sections, read feature guides, and open forum threads that reference the same listed details.',
} as const;

export const homeFeatureBentoItems: HomeFeatureBentoItem[] = [
  {
    title: 'Four catalogs, one hub',
    subtitle: 'Apex Legends Cheats plus utilities',
    desc: 'Apex Legends Cheats, Cloud DMA, Game Accounts, and HWID Spoofer each have a dedicated section with the supplied features, compatibility notes, and checkout links.',
    bullets: [
      'ESP features from Player ESP through Loot ESP, plus Aimbot and No Recoil',
      'Windows 10 and Windows 11 called out on the Apex Legends listing',
      'Cloud DMA setup details and Game Accounts categories on the same hub',
    ],
    tags: ['apex legends', 'products', 'catalog'],
    icon: 'featureEsp',
    hero: true,
    cta: { label: 'Open products hub', href: '/products/' },
    bento: 'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
  },
  {
    title: 'Guides',
    subtitle: 'Ten Apex Legends articles',
    desc: 'The blog publishes one article per named feature, plus Cloud DMA for Apex Legends and Game Accounts types—each guide stays on a single subject from the product page.',
    bullets: [
      'Player ESP, Weapon ESP, Health Bar, Distance ESP, Box ESP, Skeleton ESP, and Loot ESP',
      'No Recoil and Cloud DMA articles tied to the products page',
      'Game account types guide for the Game Accounts section',
    ],
    tags: ['blog', 'guides', 'features'],
    icon: 'navBlog',
    cta: { label: 'Browse all guides', href: '/blog/' },
    bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-2',
  },
  {
    title: 'Forum',
    subtitle: 'Eight feature discussions',
    desc: 'Forum threads mirror the Apex Legends feature list: each topic covers one listed option with site-authored discussion and links back to the products page.',
    bullets: [
      'Threads for Player ESP through Loot ESP and No Recoil',
      'Focused topics without invented usernames or vote counts',
      'Cross-links to guides and the information hub when you need more context',
    ],
    tags: ['forum', 'discussions', 'features'],
    icon: 'messageCircle',
    cta: { label: 'Open forum', href: '/forum/' },
    bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-2',
  },
];

export const homeCatalogSection = {
  eyebrow: 'Products',
  title: 'Apex Legends products and utilities',
  subtitle:
    'Compare Apex Legends Cheats, Cloud DMA, Game Accounts, HWID Spoofer, and Skin Changer checkout options.',
} as const;

export interface HomeResourceCard {
  title: string;
  desc: string;
  href: string;
  icon: IconName;
  cta: string;
}

export const homeResourcesSection = {
  eyebrow: 'Resources',
  title: 'Find product information and answers',
  subtitle:
    'FAQ, Support, forum threads, and guides all reference the same product sections and listed features.',
} as const;

export const homeResourceCards: HomeResourceCard[] = [
  {
    title: 'Apex product FAQ',
    desc: 'Answers about Windows compatibility, Cloud DMA, Game Accounts, and the listed Apex Legends features.',
    href: '/faq/',
    icon: 'navFaq',
    cta: 'Read the FAQ',
  },
  {
    title: 'Apex Hacks Support',
    desc: 'Self-service hub for product details, FAQ, forum, and guides in one directory.',
    href: '/support/',
    icon: 'headphones',
    cta: 'Open Support',
  },
  {
    title: 'Apex guides',
    desc: 'Feature articles and product guides that match the listings on the products page.',
    href: '/blog/',
    icon: 'navBlog',
    cta: 'Visit the blog',
  },
  {
    title: 'Community forum',
    desc: 'Discussion topics for each named Apex Legends feature on the product listing.',
    href: '/forum/',
    icon: 'messageCircle',
    cta: 'Browse forum threads',
  },
];