import type { IconName } from '../components/icons/types';
import { CHECKOUT_PICKER_PATH } from '../config/checkout';
import { APEX_PRODUCT_HUB, SITE_URL } from '../config/site';
import { ROUTES } from '../utils/path';
import { siteExternalReferenceLinks } from '../config/externalLinks';

export const apexSupportHubCopy = {
  eyebrow: 'Support hub',
  title: 'Product help before checkout',
  subtitle:
    'Route yourself through FAQ, listings, forum archives, and feature guides without opening a ticket for basic listing questions.',
} as const;

export interface SupportChannelCard {
  icon: IconName;
  title: string;
  desc: string;
  linkLabel: string;
  href: string;
}

export const apexSupportChannels: SupportChannelCard[] = [
  {
    icon: 'navFaq',
    title: 'Pre-purchase FAQ',
    desc: 'Tier-style questions about listed features, Windows versions, Cloud DMA requirements, and HWID compatibility notes.',
    linkLabel: 'Read FAQ',
    href: ROUTES.faq,
  },
  {
    icon: 'navProducts',
    title: 'Products & listings',
    desc: 'Compare Apex Legends Cheats, Cloud DMA, Game Accounts, and HWID Spoofer sections on one hub.',
    linkLabel: 'Browse products',
    href: ROUTES.products,
  },
  {
    icon: 'navBlog',
    title: 'Feature guides',
    desc: 'One article per named feature plus Cloud DMA and Game Accounts topics from the products page.',
    linkLabel: 'Read guides',
    href: ROUTES.blog,
  },
  {
    icon: 'messageCircle',
    title: 'Forum discussions',
    desc: 'Site-authored threads grouped by ESP and combat topics—open the thread that matches your question.',
    linkLabel: 'Open forum',
    href: ROUTES.forum,
  },
];

export const apexSupportTrust = {
  title: 'Why customers use this hub',
  items: [
    {
      stat: '4 listings',
      title: 'One products hub',
      desc: 'Apex Legends, Cloud DMA, Game Accounts, and HWID Spoofer each keep their own section with supplied details.',
      icon: 'instantDelivery' as IconName,
    },
    {
      stat: 'On-site FAQ',
      title: 'Listing-backed answers',
      desc: 'FAQ entries stay within the compatibility and feature copy published on the products page.',
      icon: 'whyShield' as IconName,
    },
    {
      stat: 'Self-serve',
      title: 'Guides & forum links',
      desc: 'Jump from Support to blog guides or forum threads without waiting on a ticket for basic product questions.',
      icon: 'heroStatClock' as IconName,
    },
  ],
} as const;

export interface SupportSitemapLink {
  label: string;
  href: string;
}

export const apexSupportSitemap = {
  title: 'On-site shortcuts',
  columns: [
    [
      { label: 'Apex Legends Cheats section', href: `${APEX_PRODUCT_HUB}#apex-legends-cheats` },
      { label: 'Cloud DMA product section', href: `${APEX_PRODUCT_HUB}#cloud-dma` },
      { label: 'Game Accounts section', href: `${APEX_PRODUCT_HUB}#game-accounts` },
      { label: 'HWID Spoofer section', href: `${APEX_PRODUCT_HUB}#hwid-spoofer` },
      { label: 'How to read the FAQ', href: ROUTES.faq },
    ],
    [
      { label: 'Open products hub for all listings', href: ROUTES.products },
      { label: 'Apex Legends Player ESP guide', href: '/blog/apex-legends-player-esp/' },
      { label: 'Cloud DMA for Apex Legends guide', href: '/blog/cloud-dma-apex-legends/' },
      { label: 'Forum — feature discussions', href: ROUTES.forum },
      { label: 'Checkout product picker', href: CHECKOUT_PICKER_PATH },
    ],
  ] satisfies SupportSitemapLink[][],
  checkoutLabel: 'Go to secure checkout',
  checkoutHref: CHECKOUT_PICKER_PATH,
} as const;

const supportShareUrl = encodeURIComponent(`${SITE_URL}/support/`);
const supportShareText = encodeURIComponent('Apex Hacks Support — product help and checkout');

const supportExternalLabels = [
  'EA — Apex Legends overview',
  'Steam — Apex Legends store page',
  'Microsoft — Windows 11 requirements',
  'Microsoft — Enable Hyper-V',
] as const;

export const apexSupportExternalLinks = {
  title: 'Official game & platform references',
  subtitle: 'Outbound links to publishers, stores, and Microsoft documentation cited in FAQ answers.',
  links: siteExternalReferenceLinks.map((entry, index) => ({
    ...entry,
    label: supportExternalLabels[index] ?? entry.label,
  })),
} as const;

export const apexSupportShare = {
  title: 'Share',
  links: [
    {
      label: 'Share on X',
      href: `https://twitter.com/intent/tweet?url=${supportShareUrl}&text=${supportShareText}`,
    },
    {
      label: 'Share on Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${supportShareUrl}`,
    },
    {
      label: 'Share on Telegram',
      href: `https://t.me/share/url?url=${supportShareUrl}&text=${supportShareText}`,
    },
  ],
} as const;
