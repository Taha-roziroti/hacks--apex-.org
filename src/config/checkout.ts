import { CHECKOUT_URLS } from './checkout-redirects.mjs';
import { normalizeSeoPath } from './pageSeo';

/**
 * External checkout URLs — server-side redirect targets only (never use as visible href).
 */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  cs2Faceit: 'cs2-faceit',
  cloudDma: 'cloud-dma',
  hwidSpoofer: 'hwid-spoofer',
  ugc: 'ugc',
  skinChanger: 'skin-changer',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

export const PURCHASE_PRODUCT_OPTIONS: { product: CheckoutProduct; label: string; description: string }[] = [
  {
    product: 'cs2Faceit',
    label: 'CS2 FACEIT Cheats',
    description: 'Main Counter-Strike 2 FACEIT product.',
  },
  {
    product: 'cloudDma',
    label: 'Cloud DMA',
    description: 'Hyper-V infrastructure setup.',
  },
  {
    product: 'hwidSpoofer',
    label: 'HWID Spoofer',
    description: 'Hardware identifier utility.',
  },
  {
    product: 'ugc',
    label: 'Game Accounts (UGC)',
    description: 'Ready-made account options.',
  },
  {
    product: 'skinChanger',
    label: 'Skin Changer',
    description: 'Cosmetic product listing.',
  },
];

const PAGE_PATH_TO_PRODUCT: Record<string, CheckoutProduct> = {
  '/cs2-faceit-cheats/': 'cs2Faceit',
  '/cs2-aimbot/': 'cs2Faceit',
  '/cs2-esp/': 'cs2Faceit',
  '/cloud-dma/': 'cloudDma',
  '/hwid-spoofer/': 'hwidSpoofer',
  '/ugc/': 'ugc',
  '/skin-changer/': 'skinChanger',
};

/** When set, header buy goes straight to this product (no picker). */
export function checkoutProductForPagePath(pathname: string): CheckoutProduct | undefined {
  return PAGE_PATH_TO_PRODUCT[normalizeSeoPath(pathname)];
}

/** Slug passed to product checkout panels / plan pricing on content product pages. */
export function checkoutCatalogSlugForProduct(product: CheckoutProduct): string {
  const slugs: Record<CheckoutProduct, string> = {
    cs2Faceit: 'cs2-faceit-cheats',
    cloudDma: 'cloud-dma',
    hwidSpoofer: 'hwid-spoofer',
    ugc: 'ugc',
    skinChanger: 'skin-changer',
  };
  return slugs[product];
}

/** Internal checkout path shown to users (hides external URL on hover). */
export function checkoutPath(product: CheckoutProduct = 'cs2Faceit'): string {
  return `/go/${CHECKOUT_SLUGS[product]}/`;
}

/** Default product checkout redirect. */
export const PRIMARY_CHECKOUT_PATH = checkoutPath('cs2Faceit');

/** Map internal product slugs to checkout redirect paths. */
export function checkoutForSlug(slug: string): string {
  switch (slug) {
    case 'unlock-all':
    case 'skin-changer':
      return checkoutPath('skinChanger');
    case 'hwid-spoofer':
      return checkoutPath('hwidSpoofer');
    case 'ugc':
    case 'account-recovery':
      return checkoutPath('ugc');
    case 'cloud-dma':
      return checkoutPath('cloudDma');
    case 'cs2-faceit-cheats':
    case 'lite':
    case 'pro':
    case 'elite':
    default:
      return checkoutPath('cs2Faceit');
  }
}

/** Resolve blog CTA or legacy href values to internal checkout paths. */
export function resolveCheckoutHref(href: string): string {
  if (href === 'AFFILIATE_LINK_PLACEHOLDER') {
    return checkoutPath('cs2Faceit');
  }

  if (!href.startsWith('http')) {
    if (href.startsWith('/go/')) {
      return href.endsWith('/') ? href : `${href}/`;
    }
    return href.startsWith('/') ? href : `/${href}`;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}?`) || href.startsWith(`${url}/`)) {
      return checkoutPath(product);
    }
  }

  if (href.includes('%2Fproducts%2Fcs2-faceit') || href.includes('/products/cs2-faceit')) {
    return checkoutPath('cs2Faceit');
  }
  if (href.includes('%2Fproducts%2Fcloud-dma') || href.includes('/products/cloud-dma')) {
    return checkoutPath('cloudDma');
  }
  if (href.includes('%2Fproducts%2Fskin-changer') || href.includes('/products/skin-changer')) {
    return checkoutPath('skinChanger');
  }
  if (href.includes('%2Fproducts%2Fhwid-spoofer') || href.includes('/products/hwid-spoofer')) {
    return checkoutPath('hwidSpoofer');
  }
  if (href.includes('%2Fproducts%2Fugc') || href.includes('/products/ugc')) {
    return checkoutPath('ugc');
  }
  if (href.includes('%2Fproducts%2Fdota-2') || href.includes('/products/dota-2')) {
    return checkoutPath('cs2Faceit');
  }

  return href;
}