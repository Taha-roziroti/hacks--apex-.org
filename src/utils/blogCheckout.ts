import {
  checkoutHrefForProduct,
  checkoutProductForBlogSlug,
} from '../config/checkout';

export function blogSidebarCheckout(slug: string): { href: string; label: string } {
  const product = checkoutProductForBlogSlug(slug);
  const href = checkoutHrefForProduct(product);
  const labels: Record<string, string> = {
    cloudDma: 'Continue to Cloud DMA',
    picker: 'Choose a product',
    apexMain: 'Continue to Apex Legends Cheats',
    ugc: 'Continue to Game Accounts',
  };
  const label =
    product === 'picker'
      ? labels.picker!
      : labels[product] ?? 'Continue to checkout';

  return { href, label };
}