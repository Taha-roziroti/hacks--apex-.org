import type { FaqTopic, SiteFaqItem } from './faqTypes';
import { normalizeInternalPath } from '../utils/path';

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

const apexListing = link('Apex Legends Cheats', '/apex-cheats/');
const products = link('Products hub', '/products/');
const blog = link('Apex guides', '/blog/');

export const APEX_FAQ_PAGE_COPY = {
  eyebrow: 'Apex Hacks — FAQ',
  title: 'Placeholder answers while the catalog is rebuilt',
  subtitle:
    'Non-Apex content has been removed. These answers point to placeholder pages until Apex Legends product copy is published.',
} as const;

export const APEX_FAQ_FILTER_TOPICS: FaqTopic[] = ['all', 'products', 'blog'];

export const apexFaqTopicLabels: Partial<Record<FaqTopic, string>> = {
  products: 'Catalog',
  blog: 'Guides',
};

export const apexSiteFaqs: SiteFaqItem[] = [
  {
    id: 'apex-main-product',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Where is the Apex Legends product page?',
    a: `The primary listing is ${apexListing}. Product details, imagery, and checkout are placeholders until the Apex catalog is finalized. Start from ${products} to see every current route.`,
  },
  {
    id: 'apex-content-cleanup',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'What happened to Counter-Strike and other game content?',
    a: 'All non-Apex pages, images, and copy were removed or replaced with placeholders. Only Apex Legends–focused routes remain on this project.',
  },
  {
    id: 'apex-guides',
    topic: 'blog',
    icon: 'faqProductsPage',
    q: 'Are there setup guides yet?',
    a: `${blog} lists Apex placeholder articles. New guides will be written for Apex Legends only.`,
  },
];

export function apexFaqItemsForSchema(): { q: string; a: string }[] {
  return apexSiteFaqs.map(({ q, a }) => ({ q, a: a.replace(/<[^>]+>/g, '') }));
}