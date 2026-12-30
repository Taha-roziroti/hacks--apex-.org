import type { Translations } from './types';
import { CHECKOUT_PICKER_PATH, PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { APEX_PRODUCT_HUB, SITE_DOMAIN, SUPPORT_EMAIL } from '../config/site';

export const en: Translations = {
  site: {
    name: 'Apex Hacks',
    domain: SITE_DOMAIN,
    title: 'Apex Hacks | Apex Legends Catalog Placeholder',
    description:
      'Apex Legends–focused catalog placeholder on PC. Non-Apex content was removed while new product pages are prepared.',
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
    status: 'Apex Legends — placeholder catalog',
    eyebrow: 'Apex Legends',
    titleLine1: 'Apex',
    titleLine2: 'Hacks',
    subtitle:
      'Placeholder home for an Apex Legends–only site on PC. Product details, imagery, and checkout copy will replace temporary pages soon.',
    ctaPrimary: 'View products',
    ctaDiscord: 'Buy now',
    modesLabel: 'Catalog',
    modes: ['Apex listing', 'Guides', 'FAQ', 'Forum', 'Support'],
    metrics: [
      { label: 'Windows', strong: '10 & 11' },
      { label: 'Access', strong: 'Monthly' },
      { label: 'Access', strong: 'Lifetime' },
      { label: 'Support', strong: 'FAQ' },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'Apex Legends modules (coming soon)',
    subtitle: 'Placeholder copy until Apex feature groups are documented on the catalog.',
    items: [
      {
        title: 'Apex listing',
        subtitle: 'Catalog placeholder',
        desc: 'The main Apex Legends route is /apex-cheats/ while product copy is written.',
        bullets: ['PC client support', 'Placeholder imagery', 'Checkout path reserved'],
        tags: ['apex legends', 'placeholder'],
        bento: 'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
      },
    ],
  },
  whyUs: {
    eyebrow: 'Why compare',
    title: 'Apex-only rebuild',
    subtitle: 'Non-Apex games were removed; navigation still works via placeholders.',
    usLabel: 'Apex Hacks',
    otherLabel: 'Mixed catalogs',
    rows: [
      { title: 'Apex routes only', desc: 'Blog, forum, FAQ, and product pages reference Apex placeholders.' },
      { title: 'Clean media', desc: 'Former CS2 screenshots were deleted in favor of /images/apex/placeholder.svg.' },
    ],
    metrics: [
      { value: '1', title: 'Placeholder SKU', desc: 'Main listing at /apex-cheats/.' },
      { value: '0', title: 'Non-Apex pages', desc: 'CS2 utilities and articles removed.' },
    ],
  },
  quickStart: {
    eyebrow: 'From zero to ready',
    title: 'Get your Apex catalog running in minutes',
    subtitle:
      'Placeholder setup flow matching the site layout. Your final loader and delivery steps will replace this copy.',
    steps: [
      {
        num: '01',
        title: 'Choose your access',
        desc: 'Open the products hub and pick the Apex listing when checkout is live.',
        linkLabel: 'Browse products',
        linkHref: '/products/',
      },
      {
        num: '02',
        title: 'Run the loader',
        desc: 'Install and verify your PC client when delivery docs are published.',
        linkLabel: 'Read setup FAQ',
        linkHref: '/faq/',
      },
      {
        num: '03',
        title: 'Tune and play',
        desc: 'Adjust modules from the in-game overlay once feature pages are written.',
        linkLabel: 'View features',
        linkHref: '/#features',
      },
    ],
  },
  setup: {
    eyebrow: 'Setup',
    titleLead: 'From catalog to',
    titleHighlight: 'checkout',
    intro: 'Open the Apex placeholder listing, then use checkout when live copy is published.',
    ctaPrimary: 'View products',
    ctaSecondary: 'Read FAQ',
    ctaPrimaryHref: APEX_PRODUCT_HUB,
    ctaSecondaryHref: '/faq/',
    steps: [
      { step: '01', title: 'Open products', desc: 'Start at the products hub or /apex-cheats/.' },
      { step: '02', title: 'Read FAQ', desc: 'Confirm the site is placeholder-only for now.' },
      { step: '03', title: 'Checkout', desc: 'Use /go/apex-main/ when checkout is wired up.' },
    ],
  },
  compatibility: {
    eyebrow: 'Requirements',
    title: 'PC requirements (placeholder)',
    subtitle: 'Final Apex Legends Windows requirements will publish on the product page.',
    items: ['Windows 10 & 11 64-bit', 'EA App or Steam client', 'Placeholder catalog'],
  },
  cheats: {
    eyebrow: 'Main listing',
    title: 'Apex Legends Cheats',
    subtitle: 'Placeholder product page for Apex on PC.',
    viewAll: 'View Apex listing',
    explore: 'Explore',
    items: [
      {
        badge: 'Soon',
        tier: 'Apex',
        name: 'Apex',
        title: 'Apex Legends Cheats',
        desc: 'Placeholder listing while Apex-only features and imagery are prepared.',
        features: ['Apex Legends on PC', 'Placeholder gallery', 'Reserved checkout'],
        more: 3,
        href: '/apex-cheats/',
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Products',
    title: 'Apex catalog',
    subtitle: 'Additional SKUs will appear here when Apex utilities are defined.',
    viewAll: 'View all products',
    get: 'Get',
    explore: 'Explore',
    items: [],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Apex guides',
    subtitle: 'Apex-only articles replace former CS2 content.',
    latestTitle: 'Latest articles',
    latestSubtitle: 'Sort and filter Apex placeholder guides.',
    filterAll: 'All articles',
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
    eyebrow: 'Toolkit',
    title: 'Catalog areas',
    subtitle: 'How Apex placeholder routes are organized.',
    items: [
      { num: '01', label: 'Products', title: 'Hub', desc: 'Compare placeholder listings.' },
      { num: '02', label: 'Guides', title: 'Blog', desc: 'Apex-only articles.' },
      { num: '03', label: 'Help', title: 'FAQ', desc: 'Placeholder answers.' },
    ],
  },
  workflow: {
    eyebrow: 'How it works',
    badge: '4 easy steps',
    titleBefore: 'From status check to',
    titleHighlight: 'saved profile.',
    titleAfter: '',
    subtitle: 'A straight path from purchase to settings you can reuse every session.',
    ctaLabel: 'Buy Apex placeholder',
    ctaHref: CHECKOUT_PICKER_PATH,
    ctaSecondary: 'Browse products',
    ctaSecondaryHref: APEX_PRODUCT_HUB,
    items: [
      { num: '01', phase: 'Check', title: 'Review catalog status', desc: 'Confirm placeholder routes before purchase.' },
      { num: '02', phase: 'Choose', title: 'Pick your listing', desc: 'Select the Apex product when copy is live.' },
      { num: '03', phase: 'Configure', title: 'Launch and configure', desc: 'Follow delivery docs when published.' },
      { num: '04', phase: 'Save', title: 'Save your profile', desc: 'Store presets for future sessions.' },
    ],
  },
  fieldNotes: {
    eyebrow: 'Notes',
    title: 'Before you buy',
    items: [
      { num: '01', title: 'Placeholders', desc: 'Copy and images are temporary until Apex content ships.' },
      { num: '02', title: 'Redirects', desc: 'Old CS2 URLs redirect to Apex routes or the products hub.' },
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
      { title: 'Product', desc: 'Apex Legends placeholder listing.' },
      { title: 'Windows', desc: 'Version and PC client (EA App / Steam).' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Straight answers before checkout',
    subtitle: 'Apex placeholder catalog and routes.',
    items: [
      { num: '01', q: 'Where is the main Apex product?', a: 'Apex Legends Cheats placeholder at /apex-cheats/ and the products hub.' },
      { num: '02', q: 'What happened to CS2 content?', a: 'Non-Apex pages and images were removed; old URLs redirect to Apex placeholders.' },
    ],
  },
  footer: {
    tagline: 'Apex Legends catalog placeholder — Apex Hacks.',
    explore: 'Explore',
    exploreLinks: [
      { href: '/products/', label: 'Products', ariaLabel: 'Products' },
      { href: '/products/#apex-legends-cheats', label: 'Apex Legends Cheats', ariaLabel: 'Apex Legends Cheats' },
      { href: '/blog/', label: 'Guides', ariaLabel: 'Blog' },
      { href: '/faq/', label: 'FAQ', ariaLabel: 'FAQ' },
    ],
    support: 'Support',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    about: 'About',
  },
  legalPages: {
    about: {
      title: 'About Apex Hacks',
      description: 'Apex Hacks publishes Apex Legends catalog placeholders, guides and forum references.',
      sections: [
        {
          heading: 'Who we are',
          paragraphs: [
            'Apex Hacks is being rebuilt as an Apex Legends–only catalog. Former non-Apex content was removed and replaced with placeholders.',
          ],
        },
        {
          heading: 'What we publish',
          paragraphs: [
            'Product pages document Aimbot, Visuals and Misc groups, Windows requirements and access options. Blog and forum content links back to those listings when features change.',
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
            'We sell access to Apex Legends listings described on each product page. Feature names and access lengths are shown on the catalog at purchase time.',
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