/**
 * Central titles/descriptions for high-traffic routes.
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'CS2 Hacks | FACEIT Cheats, Cloud DMA & Utilities',
    description:
      'CS2 FACEIT Cheats, Cloud DMA, Skin Changer, HWID Spoofer and Game Accounts—catalog features, Windows requirements and product guides.',
  },
  '/products/': {
    title: 'CS2 Products | FACEIT Cheats, Cloud DMA & Utilities',
    description:
      'Browse CS2 FACEIT Cheats, Cloud DMA, Skin Changer, HWID Spoofer and Game Accounts (UGC)—features, requirements and checkout for each catalog listing.',
  },
  '/blog/': {
    title: 'CS2 Guides | Setup, Features & Product Notes',
    description:
      'Long-form guides for CS2 FACEIT features, Cloud DMA requirements, ESP, aimbot controls, configs and Windows compatibility.',
  },
  '/forum/': {
    title: 'CS Hacks Forum | Product & Setup Reference',
    description:
      'Reference discussions for the CS2 FACEIT build, Visuals, Misc controls and Cloud DMA—aligned with catalog product pages.',
  },
  '/faq/': {
    title: 'FAQ | CS2 Products, Checkout & Setup',
    description:
      'Answers on CS2 FACEIT features, utilities, checkout, Windows requirements, and where to find each catalog listing.',
  },
  '/terms/': {
    title: 'Terms & Conditions | CS Hacks',
    description: 'Purchase terms, license use, and refund policy for CS Hacks catalog products.',
  },
  '/privacy/': {
    title: 'Privacy Policy | CS Hacks',
    description: 'How this site uses analytics, cookies, and contact data when you browse or request support.',
  },
  '/about/': {
    title: 'About CS Hacks',
    description:
      'What CS Hacks publishes: CS2 FACEIT product coverage, utilities, guides, and community reference threads.',
  },
  '/support/': {
    title: 'Support | CS Hacks',
    description: 'Get help with product navigation, checkout, Windows requirements, and catalog questions.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}