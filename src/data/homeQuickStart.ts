import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { APEX_PRODUCT_HUB } from '../config/site';

export const homeQuickStart = {
  eyebrow: 'Get oriented',
  title: 'Orientation shortcuts',
  subtitle:
    'Jump straight to products, open a single-topic guide, or continue to checkout without re-reading the full workflow below.',
  steps: [
    {
      num: '01',
      title: 'Open the products hub',
      desc: 'Review Apex Legends Cheats, Cloud DMA, Game Accounts, and HWID Spoofer in separate sections with the supplied feature lists.',
      linkLabel: 'View products',
      linkHref: APEX_PRODUCT_HUB,
    },
    {
      num: '02',
      title: 'Read the matching guide',
      desc: 'Blog articles cover one ESP feature or product topic each—open the guide that matches what you are researching.',
      linkLabel: 'Browse guides',
      linkHref: '/blog/',
    },
    {
      num: '03',
      title: 'Continue to checkout',
      desc: 'Use the listing link for your product or the checkout picker when you need Skin Changer or multiple options.',
      linkLabel: 'Checkout for Apex Legends Cheats',
      linkHref: PRIMARY_CHECKOUT_PATH,
    },
  ],
} as const;