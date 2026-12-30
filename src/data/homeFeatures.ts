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
  title: 'Apex Legends catalog (placeholder)',
  subtitle:
    'Feature groups and module documentation for Apex Legends will replace this section. Non-Apex copy was removed.',
} as const;

export const homeFeatureBentoItems: HomeFeatureBentoItem[] = [
  {
    title: 'Apex listing',
    subtitle: 'Single placeholder product.',
    desc: 'The main route is /apex-cheats/ until requirements, visuals, and checkout copy are finalized.',
    bullets: [
      'Apex Legends on PC only',
      'Placeholder imagery at /images/apex/placeholder.svg',
      'Checkout path reserved via /go/apex-main/',
    ],
    tags: ['apex legends', 'placeholder', 'catalog'],
    icon: 'featureEsp',
    hero: true,
    cta: { label: 'Open Apex listing', href: '/apex-cheats/' },
    bento: 'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
  },
  {
    title: 'Guides',
    subtitle: 'Apex-only blog.',
    desc: 'Former CS2 articles were deleted. New guides will publish under /blog/.',
    bullets: ['Placeholder article live', 'CS2 URLs redirect to Apex routes'],
    tags: ['blog', 'guides'],
    icon: 'featureMinimap',
    cta: { label: 'Browse guides', href: '/blog/apex-legends-player-esp/' },
    bento: 'sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-2',
  },
];

export const homeCatalogSection = {
  eyebrow: 'Catalog',
  title: 'Apex Legends placeholder listing',
  subtitle: 'Former non-Apex products were removed from the catalog.',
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
    'FAQ, Support, forum threads, and guides now reference Apex Legends placeholders only.',
} as const;

export const homeResourceCards: HomeResourceCard[] = [
  {
    title: 'Apex product FAQ',
    desc: 'Common questions about the placeholder catalog.',
    href: '/faq/',
    icon: 'navFaq',
    cta: 'Read the FAQ',
  },
  {
    title: 'Apex Hacks Support',
    desc: 'Self-service hub for product details, FAQ, forum, and guides.',
    href: '/support/',
    icon: 'headphones',
    cta: 'Open Support',
  },
  {
    title: 'Apex guides',
    desc: 'Placeholder articles while Apex-only guides are written.',
    href: '/blog/',
    icon: 'navBlog',
    cta: 'Visit the blog',
  },
  {
    title: 'Community forum',
    desc: 'Placeholder threads for the Apex catalog.',
    href: '/forum/',
    icon: 'messageCircle',
    cta: 'Browse forum threads',
  },
];