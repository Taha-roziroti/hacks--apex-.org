import {
  APEX_FAQ_FILTER_TOPICS,
  APEX_FAQ_PAGE_COPY,
  CONTEXTUAL_HOME_FAQ_COPY,
  apexFaqTopicLabels,
  apexSiteFaqs,
} from './apexFaq';

export type { FaqTopic, SiteFaqItem } from './faqTypes';

export const siteFaqs = apexSiteFaqs;

export const SITE_FAQ_FILTER_TOPICS = APEX_FAQ_FILTER_TOPICS;
export const SITE_FAQ_SECTION_COPY = APEX_FAQ_PAGE_COPY;
export const SITE_FAQ_TOPIC_LABELS = apexFaqTopicLabels;

export const CONTEXTUAL_FAQ_SECTION_COPY = CONTEXTUAL_HOME_FAQ_COPY;

export function faqFilterTopicsForItems(
  items: import('./faqTypes').SiteFaqItem[],
): import('./faqTypes').FaqTopic[] {
  const topics = new Set(items.map((item) => item.topic));
  return ['all', ...Array.from(topics).filter((topic) => topic !== 'all')];
}

export function getLandingFaqs() {
  return apexSiteFaqs.slice(0, 6);
}

export function getProductFaqs() {
  return apexSiteFaqs.filter((item) => item.topic === 'products').slice(0, 5);
}

export function getBlogFaqs(_tag: string, _slug: string) {
  return [];
}