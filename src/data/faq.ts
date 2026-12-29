import {
  CS2_FAQ_FILTER_TOPICS,
  CS2_FAQ_PAGE_COPY,
  cs2SiteFaqs,
} from './cs2Faq';

export type { FaqTopic, SiteFaqItem } from './faqTypes';

export const siteFaqs = cs2SiteFaqs;

export const SITE_FAQ_FILTER_TOPICS = CS2_FAQ_FILTER_TOPICS;
export const SITE_FAQ_SECTION_COPY = CS2_FAQ_PAGE_COPY;

export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Quick answers',
  subtitle: 'Common questions about CS2 FACEIT features, checkout and catalog utilities.',
};

export function faqFilterTopicsForItems(
  items: import('./faqTypes').SiteFaqItem[],
): import('./faqTypes').FaqTopic[] {
  const topics = new Set(items.map((item) => item.topic));
  return ['all', ...Array.from(topics).filter((topic) => topic !== 'all')];
}

export function getLandingFaqs() {
  return cs2SiteFaqs.slice(0, 6);
}

export function getProductFaqs() {
  return cs2SiteFaqs.filter((item) => item.topic === 'products').slice(0, 5);
}

export function getBlogFaqs(_tag: string, _slug: string) {
  return [];
}