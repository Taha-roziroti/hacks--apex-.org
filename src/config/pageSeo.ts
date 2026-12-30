/**
 * Central titles/descriptions for high-traffic routes.
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Apex Hacks | Apex Legends Cheats',
    description:
      'Explore Apex hacks for Windows 10 and 11. Review the listed Apex Legends features and browse the other products on the site.',
  },
  '/products/': {
    title: 'Apex Legends Products | Apex Hacks',
    description:
      'Review Apex Legends Cheats, Cloud DMA, Game Accounts, and HWID Spoofer. See the supplied feature and compatibility details in one place.',
  },
  '/blog/': {
    title: 'Apex Legends Guides | Apex Hacks',
    description:
      'Browse focused Apex Legends feature guides, Cloud DMA information, and articles about the Game Accounts categories listed on Apex Hacks.',
  },
  '/forum/': {
    title: 'Apex Hacks Forum | Apex Legends Discussions',
    description:
      'Browse focused, site-authored discussion topics about Apex Legends product features and the product information listed on Apex Hacks.',
  },
  '/faq/': {
    title: 'Apex Hacks FAQ | Apex Legends Product Answers',
    description:
      'Read answers about Apex Legends features, Windows compatibility, Cloud DMA system details, Game Accounts, and HWID Spoofer compatibility.',
  },
  '/terms/': {
    title: 'Terms & Conditions | Apex Hacks',
    description: 'Terms of use and support expectations for Apex Hacks visitors.',
  },
  '/privacy/': {
    title: 'Privacy Policy | Apex Hacks',
    description: 'How this site uses analytics, cookies, and contact data when you browse or request support.',
  },
  '/about/': {
    title: 'About Apex Hacks',
    description:
      'Apex Hacks publishes Apex Legends product details, feature guides, forum topics, and FAQ answers for Windows PC players.',
  },
  '/support/': {
    title: 'Apex Hacks Support | Product Information',
    description:
      'Find Apex Hacks product details, answers to common questions, forum discussions, and guides from one central page.',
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