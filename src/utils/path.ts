import { CS2_PRODUCT_HUB, PRODUCT_BASE } from '../config/site';

/** Legacy Dota cheat tier and utility pages (unchanged routes). */
export const DOTA_PRODUCT_BASE = PRODUCT_BASE;

/** Normalize internal paths to match trailingSlash: 'always' and canonical URLs. */
export function withTrailingSlash(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const [pathname, hash = ''] = path.split('#');
  const normalized = pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return hash ? `${normalized}#${hash}` : normalized;
}

/** Former /cheats/* URLs → current routes (301 targets match astro.config + scripts/redirects.mjs). */
export const LEGACY_PATH_MAP: Record<string, string> = {
  '/cheats': CS2_PRODUCT_HUB,
  '/cheats/': CS2_PRODUCT_HUB,
  '/cheats/lite': CS2_PRODUCT_HUB,
  '/cheats/lite/': CS2_PRODUCT_HUB,
  '/cheats/pro': CS2_PRODUCT_HUB,
  '/cheats/pro/': CS2_PRODUCT_HUB,
  '/cheats/elite': `${DOTA_PRODUCT_BASE}elite/`,
  '/cheats/elite/': `${DOTA_PRODUCT_BASE}elite/`,
  '/cheats/compare': '/blog/dota-2-lite-vs-pro/',
  '/cheats/compare/': '/blog/dota-2-lite-vs-pro/',
  '/contact': '/support/',
  '/contact/': '/support/',
};

export function normalizeInternalPath(href: string): string {
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('/go/')) {
    return href;
  }

  const hashIndex = href.indexOf('#');
  const rawPath = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';

  let pathname = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  pathname = LEGACY_PATH_MAP[pathname] ?? pathname;

  return withTrailingSlash(pathname) + hash;
}

export const ROUTES = {
  home: '/',
  blog: '/blog/',
  forum: '/forum/',
  products: CS2_PRODUCT_HUB,
  productsElite: `${DOTA_PRODUCT_BASE}elite/`,
  productsUtilities: `${DOTA_PRODUCT_BASE}utilities/`,
  faq: '/faq/',
  terms: '/terms/',
  about: '/about/',
  support: '/support/',
  privacy: '/privacy/',
} as const;

export function blogPostPath(slug: string): string {
  return `/blog/${slug}/`;
}

/** @deprecated Use productPath — cheat tier pages live under products. */
export function cheatPath(slug: string): string {
  return productPath(slug);
}

export function productPath(slug: string): string {
  return `${DOTA_PRODUCT_BASE}${slug}/`;
}
