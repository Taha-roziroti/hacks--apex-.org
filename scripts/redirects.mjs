/** Static path redirects (301). Keys are pathname without query/hash. */
export const PATH_REDIRECTS = new Map([
  ['/blog', '/blog/'],
  ['/about', '/about/'],
  ['/contact', '/support/'],
  ['/contact/', '/support/'],
  ['/support', '/support/'],
  ['/privacy', '/privacy/'],
  ['/terms', '/terms/'],
  ['/faq', '/faq/'],
  ['/cheats', '/products/'],
  ['/cheats/', '/products/'],
  ['/cheats/lite', '/products/'],
  ['/cheats/lite/', '/products/'],
  ['/cheats/pro', '/products/'],
  ['/cheats/pro/', '/products/'],
  ['/cheats/elite', '/products/'],
  ['/cheats/elite/', '/products/'],
  ['/cheats/compare', '/blog/cs2-faceit-version/'],
  ['/cheats/compare/', '/blog/cs2-faceit-version/'],
  ['/blog/vac-patch-day-checklist', '/blog/cs2-windows-compatibility/'],
  ['/blog/vac-patch-day-checklist/', '/blog/cs2-windows-compatibility/'],
  ['/blog/cs2-radar-overlay', '/blog/cs2-player-esp/'],
  ['/blog/cs2-radar-overlay/', '/blog/cs2-player-esp/'],
  ['/forum/how-to-tune-script-delay-settings', '/forum/aimbot-controls/'],
  ['/forum/how-to-tune-script-delay-settings/', '/forum/aimbot-controls/'],
  ['/forum/how-to-check-stream-proof-capture', '/forum/stream-proof-overlay/'],
  ['/forum/how-to-check-stream-proof-capture/', '/forum/stream-proof-overlay/'],
  ['/forum/what-to-check-before-installing-tools', '/blog/cs2-windows-compatibility/'],
  ['/forum/what-to-check-before-installing-tools/', '/blog/cs2-windows-compatibility/'],
  ['/forum/radar-overlay', '/forum/esp-visuals/'],
  ['/forum/radar-overlay/', '/forum/esp-visuals/'],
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