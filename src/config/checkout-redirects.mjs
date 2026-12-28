/** External checkout destinations (server-side redirect targets only). */
export const CHECKOUT_URLS = {
  cs2Faceit: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fcs2-faceit&sf=zadeyo',
  cloudDma: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fcloud-dma',
  hwidSpoofer: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fhwid-spoofer',
  ugc: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fugc&sf=zadeyo',
  skinChanger: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fskin-changer&sf=zadeyo',
};

const go = (slug) => [`/go/${slug}`, `/go/${slug}/`];

/** Checkout paths → external product URLs (used by Node serve + Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map(
  [
    ['cs2-faceit', CHECKOUT_URLS.cs2Faceit],
    ['cloud-dma', CHECKOUT_URLS.cloudDma],
    ['hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
    ['ugc', CHECKOUT_URLS.ugc],
    ['skin-changer', CHECKOUT_URLS.skinChanger],
    /** Legacy blog /go paths → CS2 FACEIT affiliate */
    ['dota-2', CHECKOUT_URLS.cs2Faceit],
  ].flatMap(([slug, url]) => go(slug).map((path) => [path, url])),
);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}