/**
 * Central titles/descriptions for high-traffic routes.
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Apex Hacks | Apex Legends Catalog Placeholder',
    description:
      'Apex Legends–focused catalog placeholder on PC. Non-Apex content was removed while new product pages are prepared.',
  },
  '/products/': {
    title: 'Apex Products | Catalog Placeholder',
    description: 'Browse the Apex Legends placeholder listing with reserved checkout and imagery.',
  },
  '/blog/': {
    title: 'Apex Guides | Placeholder Articles',
    description: 'Apex-only guides replace former non-Apex blog content.',
  },
  '/forum/': {
    title: 'Apex Hacks Forum | Placeholder Threads',
    description: 'Reference discussions for the Apex Legends catalog placeholder.',
  },
  '/faq/': {
    title: 'FAQ | Apex Catalog Placeholder',
    description: 'Answers about the Apex rebuild, placeholder routes, and removed non-Apex content.',
  },
  '/terms/': {
    title: 'Terms & Conditions | Apex Hacks',
    description: 'Purchase terms, license use, and refund policy for Apex Hacks catalog products.',
  },
  '/privacy/': {
    title: 'Privacy Policy | Apex Hacks',
    description: 'How this site uses analytics, cookies, and contact data when you browse or request support.',
  },
  '/about/': {
    title: 'About Apex Hacks',
    description: 'What Apex Hacks publishes: Apex Legends catalog placeholders, guides, and forum references.',
  },
  '/support/': {
    title: 'Support | Apex Hacks',
    description: 'Get help with product navigation and placeholder catalog questions.',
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