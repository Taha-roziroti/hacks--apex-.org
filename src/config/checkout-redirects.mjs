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
    ['dota-2', CHECKOUT_URLS.cs2Faceit],
  ].flatMap(([slug, url]) => go(slug).map((path) => [path, url])),
);

function withQuery(baseUrl, search) {
  if (!search || search === '?') return baseUrl;

  const dest = new URL(baseUrl);
  const incoming = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  incoming.forEach((value, key) => dest.searchParams.set(key, value));
  return dest.toString();
}

export function resolveCheckoutPathRedirect(pathname, search = '') {
  let base = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (!base && pathname !== '/' && !pathname.endsWith('/')) {
    base = CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }
  if (!base) return null;

  return withQuery(base, search);
}