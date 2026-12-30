import type { IconName } from '../components/icons/types';
import {
  forumThreadParamFromSlug,
  getForumThreadPages,
  type ContentPageEntry,
} from '../utils/contentPages';

export type ApexForumCategoryTone = 'purple' | 'blue' | 'green' | 'orange';

export interface ApexForumCategory {
  id: string;
  label: string;
  icon: IconName;
  tone: ApexForumCategoryTone;
}

export const apexForumHubCopy = {
  eyebrow: 'Apex Hacks community',
  titleLead: 'Apex Forum —',
  titleAccent: 'Placeholder discussions',
  subtitle:
    'Reference threads for Apex Legends catalog pages. Non-Apex forum content was removed; new threads will be Apex-only.',
  supportHref: '/support/',
} as const;

export const apexForumCategories: ApexForumCategory[] = [
  { id: 'catalog', label: 'Catalog', icon: 'navProducts', tone: 'purple' },
];

export const apexForumGuidelines: string[] = [
  'Threads are site-authored references—not live chat.',
  'Product pages are authoritative once published.',
  'Use Support for navigation help while placeholders are active.',
];

interface ThreadMeta {
  categoryId: ApexForumCategory['id'];
  author: string;
  age: string;
  commentsCount: number;
  upvotes: number;
  footerTag: string;
  popularScore: number;
  latestTs: number;
  discussedScore: number;
}

const threadMeta: Record<string, ThreadMeta> = {
  'getting-started': {
    categoryId: 'catalog',
    author: 'apex_team',
    age: 'Today',
    commentsCount: 0,
    upvotes: 12,
    footerTag: 'Placeholder',
    popularScore: 40,
    latestTs: Date.parse('2026-12-30'),
    discussedScore: 10,
  },
};

export interface ApexForumThread {
  slug: string;
  title: string;
  excerpt: string;
  href: string;
  category: ApexForumCategory;
  author: string;
  age: string;
  commentsCount: number;
  upvotes: number;
  footerTag: string;
}

function categoryById(id: string): ApexForumCategory {
  return apexForumCategories.find((c) => c.id === id) ?? apexForumCategories[0]!;
}

function entryToThread(entry: ContentPageEntry): ApexForumThread | null {
  const slug = forumThreadParamFromSlug(entry.data.slug);
  const meta = threadMeta[slug];
  if (!meta) return null;

  return {
    slug,
    title: entry.data.title,
    excerpt: entry.data.description,
    href: entry.data.slug,
    category: categoryById(meta.categoryId),
    author: meta.author,
    age: meta.age,
    commentsCount: meta.commentsCount,
    upvotes: meta.upvotes,
    footerTag: meta.footerTag,
  };
}

export async function getApexForumThreads(): Promise<ApexForumThread[]> {
  const pages = await getForumThreadPages();
  return pages
    .map(entryToThread)
    .filter((thread): thread is ApexForumThread => thread != null)
    .sort((a, b) => threadMeta[b.slug]!.latestTs - threadMeta[a.slug]!.latestTs);
}