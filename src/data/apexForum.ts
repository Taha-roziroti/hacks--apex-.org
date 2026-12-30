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
  /** Short label for sidebar subline */
  sublabel: string;
}

export const apexForumHubCopy = {
  eyebrow: 'Apex Hacks community',
  titleLead: 'Apex Hacks Forum —',
  titleAccent: 'Features, Products & Setup',
  subtitle:
    'Site-authored threads about each named Apex Legends feature, product sections, compatibility notes, and how to reach checkout through Support.',
  supportHref: '/support/',
} as const;

export const apexForumCategories: ApexForumCategory[] = [
  {
    id: 'esp',
    label: 'ESP & Visuals',
    icon: 'featureEsp',
    tone: 'purple',
    sublabel: 'Feature Q&A',
  },
  {
    id: 'combat',
    label: 'Combat & Recoil',
    icon: 'featureAimbot',
    tone: 'orange',
    sublabel: 'Feature Q&A',
  },
];

export const apexForumGuidelines: string[] = [
  'Each thread covers one listed feature — keep questions on that topic.',
  'Use Support for checkout and delivery questions, not public posts.',
  'Product and FAQ pages are the source of truth for compatibility.',
];

interface ThreadMeta {
  categoryId: ApexForumCategory['id'];
  footerTag: string;
}

const espMeta = (footerTag: string): ThreadMeta => ({
  categoryId: 'esp',
  footerTag,
});

const threadMeta: Record<string, ThreadMeta> = {
  'apex-legends-player-esp': espMeta('Player ESP'),
  'apex-legends-weapon-esp': espMeta('Weapon ESP'),
  'apex-legends-health-bar': espMeta('Health Bar'),
  'apex-legends-distance-esp': espMeta('Distance ESP'),
  'apex-legends-box-esp': espMeta('Box ESP'),
  'apex-legends-skeleton-esp': espMeta('Skeleton ESP'),
  'apex-legends-loot-esp': espMeta('Loot ESP'),
  'apex-legends-no-recoil': { categoryId: 'combat', footerTag: 'No Recoil' },
};

const THREAD_PUBLISHED_ISO: Record<string, string> = {
  'apex-legends-player-esp': '2026-12-24',
  'apex-legends-weapon-esp': '2026-12-23',
  'apex-legends-health-bar': '2026-12-22',
  'apex-legends-distance-esp': '2026-12-21',
  'apex-legends-box-esp': '2026-12-20',
  'apex-legends-skeleton-esp': '2026-12-19',
  'apex-legends-loot-esp': '2026-12-18',
  'apex-legends-no-recoil': '2026-12-17',
};

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) {
    h = (Math.imul(31, h) + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

function formatThreadAge(iso: string): string {
  const published = new Date(`${iso}T12:00:00Z`);
  const now = new Date('2026-12-30T12:00:00Z');
  const diffMs = now.getTime() - published.getTime();
  const days = Math.max(0, Math.floor(diffMs / 86_400_000));
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 14) return `${days} days ago`;
  return published.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function threadEngagement(slug: string) {
  const h = hashSlug(slug);
  const upvotes = 22 + (h % 38);
  const commentsCount = 1 + (h % 5);
  return {
    upvotes,
    commentsCount,
    popularScore: upvotes + commentsCount * 3,
    discussedScore: commentsCount * 10 + (h % 7),
    latestTs: Date.parse(`${THREAD_PUBLISHED_ISO[slug] ?? '2026-12-01'}T12:00:00Z`),
  };
}

export interface ApexForumThread {
  slug: string;
  title: string;
  excerpt: string;
  href: string;
  category: ApexForumCategory;
  footerTag: string;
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

function forumCardExcerpt(title: string, description: string): string {
  const d = description.trim();
  if (d && d !== title.trim()) return d;
  return 'Open the thread for the full discussion overview and links to the product listing.';
}

function entryToThread(entry: ContentPageEntry): ApexForumThread | null {
  const slug = forumThreadParamFromSlug(entry.data.slug);
  if (!slug) return null;

  const meta = threadMeta[slug] ?? { categoryId: 'esp' as const, footerTag: 'Feature topic' };
  const iso = THREAD_PUBLISHED_ISO[slug] ?? '2026-12-01';
  const engagement = threadEngagement(slug);

  return {
    slug,
    title: entry.data.title,
    excerpt: forumCardExcerpt(entry.data.title, entry.data.description),
    href: entry.data.slug,
    category: categoryById(meta.categoryId),
    footerTag: meta.footerTag,
    author: 'u/apex-hacks',
    age: formatThreadAge(iso),
    ...engagement,
  };
}

export async function getApexForumThreads(): Promise<ApexForumThread[]> {
  const pages = await getForumThreadPages();
  return pages
    .map(entryToThread)
    .filter((thread): thread is ApexForumThread => thread != null)
    .sort((a, b) => b.popularScore - a.popularScore);
}