import { CS2_PRODUCT_HUB } from '../config/site';

const PRODUCT_PATHS: Record<string, string> = {
  elite: '/cs2-faceit-cheats/',
  lite: '/cs2-faceit-cheats/',
  pro: '/cs2-faceit-cheats/',
  'cs2-faceit-cheats': '/cs2-faceit-cheats/',
  'cloud-dma': '/cloud-dma/',
  'hwid-spoofer': '/hwid-spoofer/',
  'skin-changer': '/skin-changer/',
  'unlock-all': '/skin-changer/',
  ugc: '/ugc/',
  'account-recovery': '/ugc/',
};

/** Normalize internal paths to match trailingSlash: 'always' and canonical URLs. */
export function withTrailingSlash(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const [pathname, hash = ''] = path.split('#');
  const normalized = pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return hash ? `${normalized}#${hash}` : normalized;
}

export const LEGACY_PATH_MAP: Record<string, string> = {
  '/cheats': CS2_PRODUCT_HUB,
  '/cheats/': CS2_PRODUCT_HUB,
  '/cheats/lite': CS2_PRODUCT_HUB,
  '/cheats/lite/': CS2_PRODUCT_HUB,
  '/cheats/pro': CS2_PRODUCT_HUB,
  '/cheats/pro/': CS2_PRODUCT_HUB,
  '/cheats/elite': CS2_PRODUCT_HUB,
  '/cheats/elite/': CS2_PRODUCT_HUB,
  '/cheats/compare': '/blog/cs2-faceit-version/',
  '/cheats/compare/': '/blog/cs2-faceit-version/',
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
  faq: '/faq/',
  terms: '/terms/',
  about: '/about/',
  support: '/support/',
  privacy: '/privacy/',
} as const;

export function blogPostPath(slug: string): string {
  return `/blog/${slug}/`;
}

export function productPath(slug: string): string {
  return PRODUCT_PATHS[slug] ?? `/${slug}/`;
}

/** @deprecated Use productPath. */
export function cheatPath(slug: string): string {
  return productPath(slug);
}