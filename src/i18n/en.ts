import type { Translations } from './types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { CS2_PRODUCT_HUB, SITE_DOMAIN, SUPPORT_EMAIL } from '../config/site';

export const en: Translations = {
  site: {
    name: 'CS2 Hacks',
    domain: SITE_DOMAIN,
    title: 'CS2 Hacks | FACEIT Cheats, Cloud DMA & Utilities',
    description:
      'CS2 FACEIT Cheats with aimbot, ESP and stream-proof visuals on Windows—plus Cloud DMA, Skin Changer, HWID Spoofer and Game Accounts in one catalog.',
    discord: PRIMARY_CHECKOUT_PATH,
  },
  nav: [
    { href: CS2_PRODUCT_HUB, label: 'Products' },
    { href: '/blog/', label: 'Blog' },
    { href: '/forum/', label: 'Forum' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/support/', label: 'Support' },
  ],
  hero: {
    status: 'Counter-Strike 2 — catalog live',
    eyebrow: 'CS2 FACEIT build',
    titleLine1: 'CS2',
    titleLine2: 'Hacks',
    subtitle:
      'Buy CS2 FACEIT Cheats with aimbot, player ESP and stream-proof visuals—monthly or lifetime access on Windows. Cloud DMA, Skin Changer, HWID Spoofer and Game Accounts ship from the same catalog.',
    ctaPrimary: 'View products',
    ctaDiscord: 'Buy now',
    modesLabel: 'Catalog',
    modes: ['FACEIT build', 'Cloud DMA', 'Skin Changer', 'HWID Spoofer', 'Game Accounts'],
    metrics: [
      { label: 'Windows', strong: '10 & 11' },
      { label: 'Access', strong: 'Monthly' },
      { label: 'Access', strong: 'Lifetime' },
      { label: 'Support', strong: 'FAQ' },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'CS2 FACEIT product groups',
    subtitle: 'Aimbot, Visuals and Misc modules documented on the catalog with Windows requirements.',
    items: [
      {
        title: 'Aimbot',
        subtitle: 'Combat controls',
        desc: 'Smooth aim, FOV control, bone selection and visible check on the FACEIT listing.',
        bullets: ['Smooth aim', 'FOV control', 'Bone selection', 'Visible check'],
        tags: ['cs2 aimbot', 'faceit', 'aimbot'],
        bento: 'sm:col-span-2 lg:col-span-12 lg:col-start-1 lg:row-start-1',
      },
      {
        title: 'Visuals',
        subtitle: 'ESP & overlay',
        desc: 'Player ESP, skeleton, box, health and stream-proof overlay.',
        bullets: ['Player ESP', 'Skeleton', 'Box ESP', 'Health bars', 'Stream-proof'],
        tags: ['cs2 esp', 'stream proof'],
        bento: 'sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-2',
      },
    ],
  },
  whyUs: {
    eyebrow: 'Why compare',
    title: 'Catalog-first documentation',
    subtitle: 'Product pages list features, requirements and checkout—guides and forum threads link back.',
    usLabel: 'CS Hacks',
    otherLabel: 'Scattered forums',
    rows: [
      { title: 'Named modules', desc: 'Aimbot, Visuals and Misc use the same labels across FAQ, blog and forum.' },
      { title: 'Utilities separated', desc: 'Cloud DMA, Skin Changer, HWID and UGC are their own listings.' },
    ],
    metrics: [
      { value: '5', title: 'Catalog products', desc: 'FACEIT build plus four utilities.' },
      { value: '2', title: 'Access lengths', desc: '30-day and lifetime on the FACEIT page.' },
    ],
  },
  setup: {
    eyebrow: 'Setup',
    titleLead: 'From catalog to',
    titleHighlight: 'checkout',
    intro: 'Open the product you need, confirm Windows requirements, then use checkout on that listing.',
    ctaPrimary: 'View products',
    ctaSecondary: 'Read FAQ',
    ctaPrimaryHref: CS2_PRODUCT_HUB,
    ctaSecondaryHref: '/faq/',
    steps: [
      { step: '01', title: 'Pick a listing', desc: 'FACEIT Cheats, Cloud DMA or a utility from the products hub.' },
      { step: '02', title: 'Check requirements', desc: 'Windows 10/11 with HVCI, Core Isolation, TPM and Secure Boot where listed.' },
      { step: '03', title: 'Checkout', desc: 'Use the Checkout control on the card or product page for that SKU.' },
    ],
  },
  compatibility: {
    eyebrow: 'Requirements',
    title: 'Windows & security baseline',
    subtitle: 'Match the settings on each product page before purchase.',
    items: ['Windows 10 & 11 64-bit', 'HVCI enabled', 'Core Isolation', 'TPM', 'Secure Boot', 'Steam PC client'],
  },
  cheats: {
    eyebrow: 'Main listing',
    title: 'CS2 FACEIT Cheats',
    subtitle: 'The FACEIT Version with Aimbot, Visuals and Misc groups.',
    viewAll: 'View FACEIT listing',
    explore: 'Explore',
    items: [
      {
        badge: 'FACEIT',
        tier: 'CS2',
        name: 'FACEIT',
        title: 'CS2 FACEIT Cheats',
        desc: 'Core Counter-Strike 2 build with aimbot controls, ESP, stream-proof overlay, configs and hotkeys.',
        features: ['Smooth aim & FOV', 'Player ESP', 'Stream-proof overlay', 'Config save/load'],
        more: 8,
        href: '/cs2-faceit-cheats/',
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Products',
    title: 'CS2 catalog utilities',
    subtitle: 'Infrastructure and utilities beside the FACEIT build.',
    viewAll: 'View all products',
    get: 'Get',
    explore: 'Explore',
    items: [
      {
        badge: 'Available',
        category: 'Infrastructure',
        title: 'Cloud DMA',
        subtitle: 'Hyper-V setup',
        desc: 'Single-PC Cloud DMA environment with documented Windows and virtualization requirements.',
        features: ['Hyper-V provisioning', 'Activation workflow', 'Companion stack noted on listing'],
        more: 3,
        href: '/cloud-dma/',
      },
      {
        badge: 'Available',
        category: 'System utility',
        title: 'HWID Spoofer',
        subtitle: 'Hardware utility',
        desc: 'Spoofer, cleaner and TPM 2.0 support on the HWID product page.',
        features: ['Hardware spoofer', 'Cleaner included', 'TPM 2.0 support'],
        more: 2,
        href: '/hwid-spoofer/',
      },
      {
        badge: 'Available',
        category: 'Cosmetic',
        title: 'Skin Changer',
        subtitle: 'Cosmetic listing',
        desc: 'Standalone cosmetic product with its own requirements and access options.',
        features: ['Weapon skins', 'Outfits & knives', 'Catalog access options'],
        more: 4,
        href: '/skin-changer/',
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'CS2 guides',
    subtitle: 'Feature walkthroughs, Cloud DMA notes and Windows compatibility for the catalog.',
    latestTitle: 'Latest articles',
    latestSubtitle: 'Sort and filter CS2 setup and feature guides.',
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
    title: 'Module groups',
    subtitle: 'How the FACEIT listing is organized.',
    items: [
      { num: '01', label: 'Aimbot', title: 'Combat', desc: 'Smooth aim, FOV, bones, visible check.' },
      { num: '02', label: 'Visuals', title: 'ESP', desc: 'Player ESP, skeleton, box, health, stream-proof.' },
      { num: '03', label: 'Misc', title: 'Ops', desc: 'Config save/load, hotkeys, Cloud DMA note.' },
    ],
  },
  workflow: {
    eyebrow: 'Workflow',
    badge: 'Checkout',
    titleBefore: 'Pick a product,',
    titleHighlight: 'checkout',
    titleAfter: ', then follow delivery',
    subtitle: 'Each listing has its own page, requirements and checkout path.',
    ctaLabel: 'Buy CS2 FACEIT',
    ctaHref: PRIMARY_CHECKOUT_PATH,
    ctaSecondary: 'Browse products',
    ctaSecondaryHref: CS2_PRODUCT_HUB,
    items: [
      { num: '01', phase: 'Browse', title: 'Products hub', desc: 'Compare all five catalog listings.' },
      { num: '02', phase: 'Read', title: 'Requirements', desc: 'Confirm Windows and security settings.' },
      { num: '03', phase: 'Checkout', title: 'Access', desc: 'Monthly or lifetime on the FACEIT page.' },
    ],
  },
  fieldNotes: {
    eyebrow: 'Notes',
    title: 'Before you buy',
    items: [
      { num: '01', title: 'FACEIT vs utilities', desc: 'Combat modules live on CS2 FACEIT Cheats—utilities are separate SKUs.' },
      { num: '02', title: 'Windows parity', desc: 'FACEIT, Cloud DMA and HWID share a security baseline on their pages.' },
    ],
  },
  support: {
    eyebrow: 'Support',
    title: 'CS Hacks support',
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
        href: CS2_PRODUCT_HUB,
      },
    ],
    ticketTitle: 'What to include',
    ticketItems: [
      { title: 'Product', desc: 'FACEIT, Cloud DMA, Skin Changer, HWID or UGC.' },
      { title: 'Windows', desc: 'Version plus HVCI, TPM and Secure Boot state.' },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Straight answers before checkout',
    subtitle: 'CS2 catalog, features, checkout and Windows requirements.',
    items: [
      { num: '01', q: 'Where is the main CS2 product?', a: 'CS2 FACEIT Cheats on the products hub and /cs2-faceit-cheats/.' },
      { num: '02', q: 'Where are utilities?', a: 'Cloud DMA, Skin Changer, HWID Spoofer and UGC each have dedicated pages.' },
    ],
  },
  footer: {
    tagline: 'CS2 FACEIT Cheats and utilities — CS Hacks catalog.',
    explore: 'Explore',
    exploreLinks: [
      { href: '/products/', label: 'Products', ariaLabel: 'Products' },
      { href: '/cs2-faceit-cheats/', label: 'CS2 FACEIT Cheats', ariaLabel: 'FACEIT listing' },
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
      title: 'About CS Hacks',
      description: 'CS Hacks publishes CS2 FACEIT product coverage, utilities, guides and forum references.',
      sections: [
        {
          heading: 'Who we are',
          paragraphs: [
            'CS Hacks is a catalog-focused resource for Counter-Strike 2 players evaluating the CS2 FACEIT build, Cloud DMA and utility listings. We publish long-form guides, FAQ answers and forum threads that mirror product copy.',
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
      description: `How CS Hacks handles analytics, cookies, and contact data on ${SITE_DOMAIN}.`,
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
      description: `Purchase and use terms for CS Hacks catalog products on ${SITE_DOMAIN}.`,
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
            'We sell access to CS2 FACEIT Cheats and utility listings described on each product page. Feature names and access lengths are shown on the catalog at purchase time.',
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
      title: 'CS Hacks Support',
      description: 'Product navigation, FAQ, forum threads and CS2 guides.',
    },
  },
  ui: {
    skipLink: 'Skip to main content',
    browseCheats: 'Buy Now',
    browseCheatsMobile: 'Buy Now',
    homeAria: 'CS2 Hacks home',
    checkoutAria: 'Start checkout',
    discordAria: 'Start checkout',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
};