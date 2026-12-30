import {
  checkoutHrefForProduct,
  checkoutProductForBlogSlug,
} from '../config/checkout';
import { productCheckoutAnchors, productSectionAnchors } from '../config/linkLabels';

export function blogSidebarCheckout(slug: string): { href: string; label: string } {
  const product = checkoutProductForBlogSlug(slug);
  const href = checkoutHrefForProduct(product);
  const labels: Record<string, string> = {
    cloudDma: productCheckoutAnchors.cloudDma,
    picker: productSectionAnchors.checkoutPicker,
    apexMain: productCheckoutAnchors.apexMain,
    ugc: productCheckoutAnchors.ugc,
    hwidSpoofer: productCheckoutAnchors.hwidSpoofer,
    skinChanger: productCheckoutAnchors.skinChanger,
  };
  const label =
    product === 'picker'
      ? labels.picker!
      : labels[product] ?? 'Continue to checkout';

  return { href, label };
}