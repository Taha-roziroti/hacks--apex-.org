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
  titleAccent: 'feature discussions',
  subtitle:
    'Site-authored threads about each named Apex Legends feature and the product details published on the products page.',
  supportHref: '/support/',
} as const;

export const apexForumCategories: ApexForumCategory[] = [
  { id: 'features', label: 'Features', icon: 'featureEsp', tone: 'purple' },
];

export const apexForumGuidelines: string[] = [
  'Each thread covers one listed feature or product topic.',
  'Product sections on /products/ are the authoritative source.',
  'Use Support to jump between FAQ, guides, and forum links.',
];

interface ThreadMeta {
  categoryId: ApexForumCategory['id'];
  footerTag: string;
  sortTitle: string;
}

const defaultThreadMeta: ThreadMeta = {
  categoryId: 'features',
  footerTag: 'Feature topic',
  sortTitle: '',
};

const threadMeta: Record<string, ThreadMeta> = {
  'apex-legends-player-esp': { ...defaultThreadMeta, footerTag: 'Player ESP', sortTitle: 'Player ESP' },
  'apex-legends-weapon-esp': { ...defaultThreadMeta, footerTag: 'Weapon ESP', sortTitle: 'Weapon ESP' },
  'apex-legends-health-bar': { ...defaultThreadMeta, footerTag: 'Health Bar', sortTitle: 'Health Bar' },
  'apex-legends-distance-esp': { ...defaultThreadMeta, footerTag: 'Distance ESP', sortTitle: 'Distance ESP' },
  'apex-legends-box-esp': { ...defaultThreadMeta, footerTag: 'Box ESP', sortTitle: 'Box ESP' },
  'apex-legends-skeleton-esp': { ...defaultThreadMeta, footerTag: 'Skeleton ESP', sortTitle: 'Skeleton ESP' },
  'apex-legends-loot-esp': { ...defaultThreadMeta, footerTag: 'Loot ESP', sortTitle: 'Loot ESP' },
  'apex-legends-no-recoil': { ...defaultThreadMeta, footerTag: 'No Recoil', sortTitle: 'No Recoil' },
};

export interface ApexForumThread {
  slug: string;
  title: string;
  excerpt: string;
  href: string;
  category: ApexForumCategory;
  footerTag: string;
  /** Display-only; forum content is site-authored (no live profiles). */
  author: string;
  age: string;
  commentsCount: number;
  upvotes: number;
  popularScore: number;
  latestTs: number;
  discussedScore: number;
}

function categoryById(id: string): ApexForumCategory {
  return apexForumCategories.find((c) => c.id === id) ?? apexForumCategories[0]!;
}

function entryToThread(entry: ContentPageEntry): ApexForumThread | null {
  const slug = forumThreadParamFromSlug(entry.data.slug);
  const meta = threadMeta[slug] ?? defaultThreadMeta;

  return {
    slug,
    title: entry.data.title,
    excerpt: entry.data.description,
    href: entry.data.slug,
    category: categoryById(meta.categoryId),
    footerTag: meta.footerTag,
    author: 'Apex Hacks',
    age: '',
    commentsCount: 0,
    upvotes: 0,
    popularScore: 0,
    latestTs: 0,
    discussedScore: 0,
  };
}

export async function getApexForumThreads(): Promise<ApexForumThread[]> {
  const pages = await getForumThreadPages();
  return pages
    .map(entryToThread)
    .filter((thread): thread is ApexForumThread => thread != null)
    .sort((a, b) => a.title.localeCompare(b.title));
}