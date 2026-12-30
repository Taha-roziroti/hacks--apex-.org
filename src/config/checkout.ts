import { CHECKOUT_URLS } from './checkout-redirects.mjs';
import { normalizeSeoPath } from './pageSeo';

/**
 * External checkout URLs — server-side redirect targets only (never use as visible href).
 */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  apexMain: 'apex-main',
  cloudDma: 'cloud-dma',
  hwidSpoofer: 'hwid-spoofer',
  ugc: 'ugc',
  skinChanger: 'skin-changer',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

/** Site page where visitors choose a product (no plan/subscription selection). */
export const CHECKOUT_PICKER_PATH = '/checkout/';

export const PURCHASE_PRODUCT_OPTIONS: {
  product: CheckoutProduct;
  label: string;
  description: string;
}[] = [
  {
    product: 'apexMain',
    label: 'Apex Legends Cheats',
    description: 'Apex Legends Cheats listing with the named ESP, Aimbot, and No Recoil features.',
  },
  {
    product: 'cloudDma',
    label: 'Cloud DMA',
    description: 'Hyper-V infrastructure layer listed on the products page.',
  },
  {
    product: 'hwidSpoofer',
    label: 'HWID Spoofer',
    description: 'HWID Spoofer compatibility details from the products page.',
  },
  {
    product: 'ugc',
    label: 'Game Accounts',
    description: 'Game Accounts categories listed on the products page.',
  },
  {
    product: 'skinChanger',
    label: 'Skin Changer',
    description: 'Skin Changer option from the checkout picker.',
  },
];

const BLOG_SLUG_TO_PRODUCT: Record<string, CheckoutProduct | 'picker'> = {
  'cloud-dma-apex-legends': 'cloudDma',
  'game-account-types': 'ugc',
};

const AFFILIATE_HREF_MAP: Record<string, string> = {
  AFFILIATE_LINK_PLACEHOLDER: 'apexMain',
  AFFILIATE_LINK_APEX_MAIN: 'apexMain',
  AFFILIATE_LINK_CLOUD_DMA: 'cloudDma',
  AFFILIATE_LINK_HWID_SPOOFER: 'hwidSpoofer',
  AFFILIATE_LINK_GAME_ACCOUNTS: 'ugc',
  AFFILIATE_LINK_CHECKOUT: 'picker',
};

const PAGE_PATH_TO_PRODUCT: Record<string, CheckoutProduct> = {};

/** When set, buy CTAs on this path go straight to that product (no picker). */
export function checkoutProductForPagePath(pathname: string): CheckoutProduct | undefined {
  return PAGE_PATH_TO_PRODUCT[normalizeSeoPath(pathname)];
}

export function checkoutProductForBlogSlug(slug: string): CheckoutProduct | 'picker' {
  return BLOG_SLUG_TO_PRODUCT[slug] ?? 'apexMain';
}

/** Slug passed to checkout panels on content product pages. */
export function checkoutCatalogSlugForProduct(product: CheckoutProduct): string {
  const slugs: Record<CheckoutProduct, string> = {
    apexMain: 'apex-legends-cheats',
    cloudDma: 'cloud-dma',
    hwidSpoofer: 'hwid-spoofer',
    ugc: 'ugc',
    skinChanger: 'skin-changer',
  };
  return slugs[product];
}

/** Internal checkout path shown to users (hides external URL on hover). */
export function checkoutPath(product: CheckoutProduct = 'apexMain'): string {
  return `/go/${CHECKOUT_SLUGS[product]}/`;
}

/** Nav bar Buy now — main plan only. */
export const PRIMARY_CHECKOUT_PATH = checkoutPath('apexMain');

export function checkoutHrefForProduct(product: CheckoutProduct | 'picker'): string {
  return product === 'picker' ? CHECKOUT_PICKER_PATH : checkoutPath(product);
}

/** Resolve markdown affiliate tokens and legacy href values to internal checkout paths. */
export function resolveCheckoutHref(href: string): string {
  const mapped = AFFILIATE_HREF_MAP[href];
  if (mapped === 'picker') return CHECKOUT_PICKER_PATH;
  if (mapped) return checkoutPath(mapped as CheckoutProduct);

  if (!href.startsWith('http')) {
    if (href.startsWith('/go/')) {
      return href.endsWith('/') ? href : `${href}/`;
    }
    return href.startsWith('/') ? href : `/${href}`;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}?`) || href.startsWith(`${url}&`)) {
      return checkoutPath(product);
    }
  }

  return href;
}