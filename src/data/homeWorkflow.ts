import { APEX_PRODUCT_HUB } from '../config/site';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';

export const homeWorkflow = {
  eyebrow: 'How it works',
  badge: '4 steps',
  titleBefore: 'From product details to',
  titleHighlight: 'checkout',
  titleAfter: '',
  subtitle:
    'Stay on the products page for authoritative copy, use guides or forum threads for single-feature context, then finish on checkout.',
  ctaLabel: 'Continue to Apex Legends Cheats',
  ctaHref: PRIMARY_CHECKOUT_PATH,
  ctaSecondary: 'Compare all products',
  ctaSecondaryHref: APEX_PRODUCT_HUB,
  items: [
    {
      num: '01',
      phase: 'Review',
      title: 'Read the product section',
      desc: 'Match your question to Apex Legends, Cloud DMA, Game Accounts, or HWID Spoofer on the products page.',
    },
    {
      num: '02',
      phase: 'Confirm',
      title: 'Check FAQ or guides',
      desc: 'Windows versions, Cloud DMA system details, and account categories are spelled out in the FAQ and blog.',
    },
    {
      num: '03',
      phase: 'Choose',
      title: 'Pick a checkout path',
      desc: 'Each listing links to its own checkout route; use the picker when you need Skin Changer or want to switch products.',
    },
    {
      num: '04',
      phase: 'Continue',
      title: 'Finish on checkout',
      desc: 'Complete the external checkout flow for the product you selected—this site does not host payment forms.',
    },
  ],
} as const;