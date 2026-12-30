/** Static path redirects (301). Keys are pathname without query/hash. */
export const PATH_REDIRECTS = new Map([
  ['/blog', '/blog/'],
  ['/about', '/support/'],
  ['/about/', '/support/'],
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/support', '/support/'],
  ['/privacy', '/support/'],
  ['/privacy/', '/support/'],
  ['/terms', '/support/'],
  ['/terms/', '/support/'],
  ['/faq', '/faq/'],
  ['/cheats', '/products/'],
  ['/cheats/', '/products/'],
  ['/cheats/lite', '/products/'],
  ['/cheats/lite/', '/products/'],
  ['/cheats/pro', '/products/'],
  ['/cheats/pro/', '/products/'],
  ['/cheats/elite', '/products/'],
  ['/cheats/elite/', '/products/'],
  ['/cheats/compare', '/blog/'],
  ['/cheats/compare/', '/blog/'],
  ['/cs2-faceit-cheats', '/apex-cheats/'],
  ['/cs2-faceit-cheats/', '/apex-cheats/'],
  ['/cs2-aimbot', '/apex-cheats/'],
  ['/cs2-aimbot/', '/apex-cheats/'],
  ['/cs2-esp', '/apex-cheats/'],
  ['/cs2-esp/', '/apex-cheats/'],
  ['/cloud-dma', '/products/'],
  ['/cloud-dma/', '/products/'],
  ['/skin-changer', '/products/'],
  ['/skin-changer/', '/products/'],
  ['/hwid-spoofer', '/products/'],
  ['/hwid-spoofer/', '/products/'],
  ['/ugc', '/products/'],
  ['/ugc/', '/products/'],
  ['/blog/vac-patch-day-checklist', '/blog/'],
  ['/blog/vac-patch-day-checklist/', '/blog/'],
  ['/blog/cs2-radar-overlay', '/blog/'],
  ['/blog/cs2-radar-overlay/', '/blog/'],
  ['/forum/how-to-tune-script-delay-settings', '/forum/'],
  ['/forum/how-to-tune-script-delay-settings/', '/forum/'],
  ['/forum/how-to-check-stream-proof-capture', '/forum/'],
  ['/forum/how-to-check-stream-proof-capture/', '/forum/'],
  ['/forum/what-to-check-before-installing-tools', '/forum/'],
  ['/forum/what-to-check-before-installing-tools/', '/forum/'],
  ['/forum/radar-overlay', '/forum/'],
  ['/forum/radar-overlay/', '/forum/'],
  ['/forum/getting-started', '/forum/'],
  ['/forum/getting-started/', '/forum/'],
]);

/** Paths that should not receive a forced trailing slash. */
export const TRAILING_SLASH_SKIP = /\.[a-z0-9]+$/i;

export function resolvePathRedirect(pathname) {
  const direct = PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/') && !TRAILING_SLASH_SKIP.test(pathname)) {
    return `${pathname}/`;
  }

  return null;
}