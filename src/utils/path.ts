import { APEX_PRODUCT_HUB } from '../config/site';

const PRODUCT_PATHS: Record<string, string> = {
  'apex-cheats': '/apex-cheats/',
  elite: '/apex-cheats/',
  lite: '/apex-cheats/',
  pro: '/apex-cheats/',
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
  '/cheats': APEX_PRODUCT_HUB,
  '/cheats/': APEX_PRODUCT_HUB,
  '/cheats/lite': APEX_PRODUCT_HUB,
  '/cheats/lite/': APEX_PRODUCT_HUB,
  '/cheats/pro': APEX_PRODUCT_HUB,
  '/cheats/pro/': APEX_PRODUCT_HUB,
  '/cheats/elite': APEX_PRODUCT_HUB,
  '/cheats/elite/': APEX_PRODUCT_HUB,
  '/cheats/compare': '/blog/apex-legends-player-esp/',
  '/cheats/compare/': '/blog/apex-legends-player-esp/',
  '/cs2-faceit-cheats': '/products/#apex-legends-cheats',
  '/cs2-faceit-cheats/': '/products/#apex-legends-cheats',
  '/cs2-aimbot': '/products/#apex-legends-cheats',
  '/cs2-aimbot/': '/products/#apex-legends-cheats',
  '/cs2-esp': '/products/#apex-legends-cheats',
  '/cs2-esp/': '/products/#apex-legends-cheats',
  '/cloud-dma': APEX_PRODUCT_HUB,
  '/cloud-dma/': APEX_PRODUCT_HUB,
  '/skin-changer': APEX_PRODUCT_HUB,
  '/skin-changer/': APEX_PRODUCT_HUB,
  '/hwid-spoofer': APEX_PRODUCT_HUB,
  '/hwid-spoofer/': APEX_PRODUCT_HUB,
  '/ugc': APEX_PRODUCT_HUB,
  '/ugc/': APEX_PRODUCT_HUB,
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
  products: APEX_PRODUCT_HUB,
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