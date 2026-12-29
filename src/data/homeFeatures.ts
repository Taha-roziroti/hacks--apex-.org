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
  eyebrow: 'Features',
  title: 'Everything you need in one package',
  subtitle:
    'CS2 cheats organized around the FACEIT product—aimbot controls, player ESP and misc options on Windows, with related catalog listings on their own pages.',
} as const;

export const homeFeatureBentoItems: HomeFeatureBentoItem[] = [
  {
    title: 'CS2 ESP',
    subtitle: 'See opponents before they swing.',
    desc: 'The ESP page covers the visual options listed for the CS2 FACEIT product, including player ESP, skeleton, box, health and stream-proof overlay.',
    bullets: [
      'Player ESP with name, distance and weapon readouts',
      'Skeleton and 2D box overlays for tracking through cover',
      'Health and armor bars beside each target',
      'Stream-proof overlay modes for capture software',
    ],
    tags: ['player esp', 'skeleton', 'box esp', 'stream proof'],
    icon: 'featureEsp',
    hero: true,
    cta: { label: 'Explore CS2 ESP features', href: '/cs2-esp/' },
    bento: 'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
  },
  {
    title: 'CS2 Aimbot',
    subtitle: 'Control smooth aim and FOV.',
    desc: 'The aimbot page covers the controls listed for the CS2 FACEIT product, including smooth aim, FOV control, bone selection and visible check.',
    bullets: [
      'Smooth aim and FOV sliders for natural movement',
      'Bone selection for head, chest and custom points',
      'Visible check before acquisition',
      'Full control list on the dedicated aimbot feature page',
    ],
    tags: ['aimbot', 'fov', 'bone select'],
    icon: 'featureAimbot',
    cta: { label: 'View the CS2 aimbot features', href: '/cs2-aimbot/' },
    bento: 'sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-2',
  },
  {
    title: 'Visual settings',
    subtitle: 'Tune overlays and colors.',
    desc: 'Visual options stay grouped with ESP controls—box styles, snaplines, chams-style highlights and distance limits for ranked readability.',
    bullets: [
      'Layer toggles for boxes, skeletons and snaplines',
      'Distance and opacity limits per module',
      'Stream-proof overlay modes for capture software',
    ],
    tags: ['visuals', 'stream proof', 'interface'],
    icon: 'streamProof',
    bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-2',
  },
  {
    title: 'FACEIT version',
    subtitle: 'Dedicated CS2 FACEIT build.',
    desc: 'The CS2 FACEIT product has its own dedicated listing. Its product information is organized around the FACEIT version, aimbot features, visual features and miscellaneous controls.',
    bullets: [
      'FACEIT Version section on the main product page',
      'Aimbot, Visuals and Misc groups in one catalog entry',
      'Windows requirements and access options listed on the product page',
    ],
    tags: ['faceit', 'cs2', 'catalog'],
    icon: 'rankedSafe',
    cta: { label: 'View CS2 FACEIT Cheats', href: '/cs2-faceit-cheats/' },
    bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-3',
  },
  {
    title: 'Misc & hotkeys',
    subtitle: 'Configs, saves and shortcuts.',
    desc: 'Miscellaneous controls cover configuration save/load, hotkey binding and interface options listed alongside the FACEIT product.',
    bullets: [
      'Config profiles with save and load',
      'Hotkey editor for module toggles',
      'Interface switches for HUD elements',
    ],
    tags: ['config', 'hotkeys', 'misc'],
    icon: 'toolkitProfiles',
    bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-3',
  },
  {
    title: 'Cloud DMA',
    subtitle: 'Hyper-V gaming environment.',
    desc: 'A separate product page covering the Cloud DMA setup, its Hyper-V environment and the listed system requirements.',
    bullets: [
      'Hyper-V environment overview on the Cloud DMA page',
      'System requirements for cloud gaming hosts',
      'Separate listing from the core CS2 FACEIT build',
    ],
    tags: ['cloud dma', 'hyper-v', 'infrastructure'],
    icon: 'dmaHardware',
    cta: { label: 'Explore Cloud DMA', href: '/cloud-dma/' },
    bento: 'sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-4',
  },
  {
    title: 'Catalog utilities',
    subtitle: 'Skin Changer, HWID and accounts.',
    desc: 'The CS Hacks catalog includes Skin Changer, HWID Spoofer and Game Accounts (UGC), each on its own page with dedicated product information.',
    bullets: [
      'Skin Changer — weapon skins and knife variants',
      'HWID Spoofer — hardware spoofer, cleaner and TPM 2.0',
      'Game Accounts (UGC) — ranked, leveled and starter options',
    ],
    tags: ['skin changer', 'hwid', 'ugc'],
    icon: 'compareSkinChanger',
    bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-4',
  },
];

export interface HomeCatalogCard {
  title: string;
  desc: string;
  href: string;
  icon: IconName;
  tag: string;
}

export const homeCatalogSection = {
  eyebrow: 'Product catalog',
  title: 'Browse the product catalog',
  subtitle:
    'The CS Hacks catalog includes five separately listed products. Each has a dedicated page with its own product information.',
} as const;

export const homeCatalogCards: HomeCatalogCard[] = [
  {
    title: 'CS2 FACEIT Cheats',
    desc: 'The main Counter-Strike 2 product. Its dedicated page covers the FACEIT version, available features, system requirements and access options.',
    href: '/cs2-faceit-cheats/',
    icon: 'coreProduct',
    tag: 'CS2',
  },
  {
    title: 'Cloud DMA',
    desc: 'A separate product page covering the Cloud DMA setup, its Hyper-V environment and the listed system requirements.',
    href: '/cloud-dma/',
    icon: 'dmaHardware',
    tag: 'Infrastructure',
  },
  {
    title: 'Skin Changer',
    desc: 'A separate cosmetics product listing covering weapon skins, character outfits and knife variants.',
    href: '/skin-changer/',
    icon: 'cosmetic',
    tag: 'Cosmetics',
  },
  {
    title: 'HWID Spoofer',
    desc: 'A separate hardware-identifier utility listing with a hardware spoofer, cleaner and TPM 2.0 support.',
    href: '/hwid-spoofer/',
    icon: 'systemUtility',
    tag: 'Utility',
  },
  {
    title: 'Game Accounts (UGC)',
    desc: 'The Game Accounts listing covers ready-made account options, including ranked, leveled and starter accounts.',
    href: '/ugc/',
    icon: 'accountRecovery',
    tag: 'Accounts',
  },
];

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
    'The CS Hacks FAQ covers common questions about the catalog and its product pages. The Support page organizes product details, FAQ, forum discussions and guides.',
} as const;

export const homeResourceCards: HomeResourceCard[] = [
  {
    title: 'CS2 product FAQ',
    desc: 'Common questions about the catalog and its product pages.',
    href: '/faq/',
    icon: 'navFaq',
    cta: 'Read the CS2 product FAQ',
  },
  {
    title: 'CS Hacks Support',
    desc: 'Self-service hub for product details, FAQ, forum and guides.',
    href: '/support/',
    icon: 'headphones',
    cta: 'Open the CS Hacks Support page',
  },
  {
    title: 'CS2 guides library',
    desc: 'Longer articles about listed features and product details.',
    href: '/blog/',
    icon: 'navBlog',
    cta: 'Visit the CS2 guides library',
  },
  {
    title: 'Community forum',
    desc: 'Discussions about configuration, overlays and product setup.',
    href: '/forum/',
    icon: 'messageCircle',
    cta: 'Browse forum threads',
  },
];