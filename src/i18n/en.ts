import type { Translations } from './types';
import { CHECKOUT_PICKER_PATH, PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { APEX_PRODUCT_HUB, SITE_DOMAIN, SUPPORT_EMAIL } from '../config/site';

export const en: Translations = {
  site: {
    name: 'Apex Hacks',
    domain: SITE_DOMAIN,
    title: 'Apex Hacks | Apex Legends Cheats',
    description:
      'Explore Apex hacks for Windows 10 and 11. Review listed Apex Legends features plus Cloud DMA, Game Accounts, and HWID Spoofer.',
    discord: PRIMARY_CHECKOUT_PATH,
  },
  nav: [
    { href: APEX_PRODUCT_HUB, label: 'Products' },
    { href: '/blog/', label: 'Blog' },
    { href: '/forum/', label: 'Forum' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/support/', label: 'Support' },
  ],
  hero: {
    status: 'Windows 10 & 11 | Apex Legends',
    eyebrow: 'Apex Legends',
    titleLine1: 'Apex',
    titleLine2: 'Hacks',
    subtitle:
      'Review listed Apex Legends features and browse Cloud DMA, Game Accounts, and HWID Spoofer on the products page.',
    ctaPrimary: 'View products',
    ctaDiscord: 'Buy now',
    modesLabel: 'Site sections',
    modes: ['Products', 'Guides', 'FAQ', 'Forum', 'Support'],
    metrics: [
      { label: 'Windows', strong: '10 & 11' },
      { label: 'Features', strong: '9 named' },
      { label: 'Guides', strong: '10' },
      { label: 'Support', strong: 'FAQ' },
    ],
  },
  features: {
    eyebrow: 'Explore',
    title: 'Products, guides, and discussions',
    subtitle: 'Each section links to the same four product listings and their feature details.',
    items: [],
  },
  whyUs: {
    eyebrow: 'Why compare here',
    title: 'One hub for every listing',
    subtitle: 'Product copy, guides, and forum threads trace back to the same products page.',
    usLabel: 'Apex Hacks',
    otherLabel: 'Scattered listings',
    rows: [
      { title: 'Named features together', desc: 'ESP options, Aimbot, and No Recoil sit beside utilities on /products/.' },
      { title: 'Focused guides', desc: 'Blog articles cover one feature or product topic at a time.' },
    ],
    metrics: [
      { value: '4', title: 'Product sections', desc: 'Core listing plus Cloud DMA, accounts, and spoofer.' },
      { value: '8', title: 'Forum topics', desc: 'Threads for individual Apex Legends features.' },
    ],
  },
  quickStart: {
    eyebrow: 'Get oriented',
    title: 'Three steps to the right listing',
    subtitle: 'Compare products, read a guide, then continue to checkout.',
    steps: [
      {
        num: '01',
        title: 'Open products',
        desc: 'Read each product section with the supplied feature or compatibility list.',
        linkLabel: 'View products',
        linkHref: '/products/',
      },
      {
        num: '02',
        title: 'Read FAQ or guides',
        desc: 'Confirm Windows versions, Cloud DMA requirements, or account categories.',
        linkLabel: 'Read FAQ',
        linkHref: '/faq/',
      },
      {
        num: '03',
        title: 'Continue to checkout',
        desc: 'Use the listing button for your product or the checkout picker when needed.',
        linkLabel: 'Checkout',
        linkHref: PRIMARY_CHECKOUT_PATH,
      },
    ],
  },
  setup: {
    eyebrow: 'Setup',
    titleLead: 'From details to',
    titleHighlight: 'checkout',
    intro: 'Start on the products page, confirm answers on the FAQ, then continue to checkout.',
    ctaPrimary: 'View products',
    ctaSecondary: 'Read FAQ',
    ctaPrimaryHref: APEX_PRODUCT_HUB,
    ctaSecondaryHref: '/faq/',
    steps: [
      { step: '01', title: 'Open products', desc: 'Pick the section that matches your question.' },
      { step: '02', title: 'Read FAQ', desc: 'Windows, Cloud DMA, and account answers in one place.' },
      { step: '03', title: 'Checkout', desc: 'Continue on the external flow for your product.' },
    ],
  },
  compatibility: {
    eyebrow: 'Requirements',
    title: 'Listed Windows compatibility',
    subtitle: 'Operating system notes are published per product on the products page.',
    items: ['Windows 10 & 11 on Apex Legends Cheats', '64-bit notes for Cloud DMA and HWID Spoofer', 'Game Accounts listing names both Windows versions'],
  },
  cheats: {
    eyebrow: 'Main listing',
    title: 'Apex Legends Cheats',
    subtitle: 'ESP, Aimbot, and No Recoil features named on the products page.',
    viewAll: 'View products',
    explore: 'Explore',
    items: [
      {
        badge: 'Core',
        tier: 'Apex',
        name: 'Apex',
        title: 'Apex Legends Cheats',
        desc: 'Player ESP through Loot ESP plus Aimbot and No Recoil for Windows 10 and 11.',
        features: ['Nine named features on one section', 'Windows 10 and 11', 'Linked guides and forum threads'],
        more: 0,
        href: '/products/#apex-legends-cheats',
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Products',
    title: 'Apex Legends products',
    subtitle: 'Four sections on the products page plus Skin Changer on checkout.',
    viewAll: 'View all products',
    get: 'Get',
    explore: 'Explore',
    items: [],
  },
  blog: {
    eyebrow: 'Guides',
    title: 'Apex Legends articles',
    subtitle: 'One article per named feature plus Cloud DMA and Game Accounts topics from the products page.',
    latestTitle: 'Latest articles',
    latestSubtitle: 'Open the guide that matches the feature or product section you are researching.',
    filterAll: 'All articles',
    filterFeatures: 'Features',
    filterGuides: 'Guides',
    sortLabel: 'Sort by',
    sortNewest: 'Newest first',
    sortOldest: 'Oldest first',
    sortShortRead: 'Shortest read',
    sortLongRead: 'Longest read',
    emptyFilter: 'No articles match this filter.',
    viewAll: 'View all articles',
    read: 'Read',
    items: [],
  },
  toolkit: {
    eyebrow: 'Site map',
    title: 'Where to look',
    subtitle: 'Four information areas tied to the same product listings.',
    items: [
      { num: '01', label: 'Products', title: 'Hub', desc: 'Authoritative feature and compatibility copy.' },
      { num: '02', label: 'Guides', title: 'Blog', desc: 'Single-topic feature articles.' },
      { num: '03', label: 'Help', title: 'FAQ', desc: 'Compatibility and listing answers.' },
    ],
  },
  workflow: {
    eyebrow: 'How it works',
    badge: '4 steps',
    titleBefore: 'From product details to',
    titleHighlight: 'checkout',
    titleAfter: '',
    subtitle: 'Read on-site copy first, then finish on the external checkout flow.',
    ctaLabel: 'Continue to Apex Legends Cheats',
    ctaHref: PRIMARY_CHECKOUT_PATH,
    ctaSecondary: 'Browse products',
    ctaSecondaryHref: APEX_PRODUCT_HUB,
    items: [
      { num: '01', phase: 'Review', title: 'Read the product section', desc: 'Match your question to a products page section.' },
      { num: '02', phase: 'Confirm', title: 'Check FAQ or guides', desc: 'Use articles when you need a single feature explained.' },
      { num: '03', phase: 'Choose', title: 'Pick checkout', desc: 'Each listing has its own continue link.' },
      { num: '04', phase: 'Continue', title: 'Finish externally', desc: 'Payment is handled off-site.' },
    ],
  },
  fieldNotes: {
    eyebrow: 'Notes',
    title: 'Before you continue',
    items: [
      { num: '01', title: 'Authoritative copy', desc: 'Product sections on /products/ override informal summaries.' },
      { num: '02', title: 'Support hub', desc: 'Use /support/ to jump between FAQ, guides, and forum links.' },
    ],
  },
  support: {
    eyebrow: 'Support',
    title: 'Apex Hacks support',
    subtitle: 'Self-serve product pages, FAQ, forum references and guides.',
    channels: [
      {
        icon: 'mail',
        title: 'Email',
        desc: 'Include product name, Windows version and access type.',
        linkLabel: SUPPORT_EMAIL,
        href: `mailto:${SUPPORT_EMAIL}`,
      },
      {
        icon: 'navProducts',
        title: 'Products',
        desc: 'Open the listing that matches your question.',
        linkLabel: 'Products hub',
        href: APEX_PRODUCT_HUB,
      },
    ],
    ticketTitle: 'What to include',
    ticketItems: [
      { title: 'Product', desc: 'Which section on the products page you are asking about.' },
      { title: 'Windows', desc: 'Version shown in the product compatibility notes.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Straight answers about the listings',
    subtitle: 'Answers follow the supplied product information on the products page.',
    items: [
      { num: '01', q: 'Where is the Apex Legends listing?', a: 'On the products page under Apex Legends Cheats with all named ESP features.' },
      { num: '02', q: 'Where is Cloud DMA explained?', a: 'In the Cloud DMA section with Hyper-V and system requirements.' },
    ],
  },
  footer: {
    tagline: 'Apex Legends product details, guides, forum topics, and FAQ on one site.',
    explore: 'Explore',
    exploreLinks: [
      { href: '/products/', label: 'Browse product catalogs', ariaLabel: 'Products hub' },
      {
        href: '/products/#apex-legends-cheats',
        label: 'Apex cheats feature list',
        ariaLabel: 'Apex Legends Cheats section',
      },
      { href: '/blog/', label: 'Read feature guides', ariaLabel: 'Blog guides' },
      { href: '/faq/', label: 'Pre-purchase questions', ariaLabel: 'FAQ' },
    ],
    support: 'Support',
    external: 'Official references',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    about: 'About',
  },
  legalPages: {
    about: {
      title: 'About Apex Hacks',
      description: 'Apex Hacks publishes Apex Legends product details, guides, and forum topics for Windows PC.',
      sections: [
        {
          heading: 'Who we are',
          paragraphs: [
            'Apex Hacks is an Apex Legends–focused information site with product listings, FAQ answers, guides, and forum threads.',
          ],
        },
        {
          heading: 'What we publish',
          paragraphs: [
            'The products page lists Apex Legends Cheats, Cloud DMA, Game Accounts, and HWID Spoofer with supplied features and compatibility notes. Guides and forum threads link back to those sections.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'Use the Support page, FAQ and product detail pages for self-serve answers. Include product name and Windows version when contacting support by email.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      description: `How Apex Hacks handles analytics, cookies, and contact data on ${SITE_DOMAIN}.`,
      sections: [
        {
          heading: 'Information we collect',
          paragraphs: [
            'We may collect standard web analytics such as page views, device type, browser, and approximate region when analytics are enabled. Checkout happens on external flows—we do not store payment card data on this site.',
          ],
        },
        {
          heading: 'How we use data',
          paragraphs: [
            'Analytics help us improve guides and fix broken links. Support messages may retain the email and content you provide until the issue is resolved.',
          ],
        },
        {
          heading: 'Cookies',
          paragraphs: [
            'We use minimal cookies required for analytics. You can block cookies in your browser; core content remains accessible.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: ['For privacy questions, use the Support page. Purchase rules are in our Terms & Conditions.'],
        },
      ],
    },
    terms: {
      title: 'Terms & Conditions',
      description: `Purchase and use terms for Apex Hacks catalog products on ${SITE_DOMAIN}.`,
      sections: [
        {
          heading: 'Agreement',
          paragraphs: [
            `By using ${SITE_DOMAIN} or completing checkout for a listed product, you agree to these Terms & Conditions and our Privacy Policy.`,
          ],
        },
        {
          heading: 'What you purchase',
          paragraphs: [
            'We publish Apex Legends listings described on each product page. Feature names and compatibility notes are shown on the products page before you continue to checkout.',
          ],
        },
        {
          heading: 'Checkout and delivery',
          paragraphs: [
            'Payment and delivery follow the checkout flow for each listing. This site does not process or store payment card numbers.',
          ],
        },
        {
          heading: 'License use',
          paragraphs: ['Access is for your personal use unless the product page states otherwise. Do not share credentials or delivery links.'],
        },
        {
          heading: 'Refunds',
          paragraphs: [
            'Refund eligibility depends on the product and checkout flow you used. Contact support with order details if delivery fails on a supported Windows setup.',
          ],
        },
        {
          heading: 'Risk',
          paragraphs: [
            'Third-party tools for online games carry risk including account action. You use listed products at your own responsibility.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: ['We may update these terms; continued use means you accept the revised version.'],
        },
        {
          heading: 'Support',
          paragraphs: ['For billing or access questions, use the Support page and Privacy Policy as needed.'],
        },
      ],
    },
    support: {
      title: 'Apex Hacks Support',
      description: 'Product navigation, FAQ, forum threads and Apex guides.',
    },
  },
  ui: {
    skipLink: 'Skip to main content',
    browseCheats: 'Buy Now',
    browseCheatsMobile: 'Buy Now',
    homeAria: 'Apex Hacks home',
    checkoutAria: 'Start checkout',
    discordAria: 'Start checkout',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
};