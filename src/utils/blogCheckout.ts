import { checkoutPath, type CheckoutProduct } from '../config/checkout';
import { cs2AllCatalogProducts } from '../data/cs2ProductsCatalog';

/** Map a CS2 blog slug to the most relevant catalog checkout product. */
export function checkoutProductForBlogSlug(slug: string): CheckoutProduct {
  if (slug.startsWith('cloud-dma')) return 'cloudDma';
  if (slug.includes('hwid')) return 'hwidSpoofer';
  return 'cs2Faceit';
}

export function blogSidebarCheckout(slug: string): { href: string; label: string } {
  const product = checkoutProductForBlogSlug(slug);
  const href = checkoutPath(product);
  const catalog = cs2AllCatalogProducts.find((item) => item.buyUrl === href);
  return { href, label: catalog?.buyLabel ?? 'Buy now' };
}