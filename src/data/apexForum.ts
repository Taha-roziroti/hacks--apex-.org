import type { IconName } from '../components/icons/types';
import {
  forumThreadParamFromSlug,
  getForumThreadPages,
  type ContentPageEntry,
} from '../utils/contentPages';
import { getForumThreadContent } from './apexForumThreadContent';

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

function formatThreadAge(ts: number): string {
  const now = Date.parse('2026-12-30T12:00:00Z');
  const diffMs = now - ts;
  const days = Math.max(0, Math.floor(diffMs / 86_400_000));
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 14) return `${days} days ago`;
  return new Date(ts).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function threadEngagementFromPosts(
  slug: string,
  replyCount: number,
  latestTs: number,
  upvoteBase: number,
) {
  return {
    upvotes: upvoteBase,
    commentsCount: replyCount,
    popularScore: upvoteBase + replyCount * 4,
    discussedScore: replyCount * 12,
    latestTs,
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

function entryToThread(entry: ContentPageEntry): ApexForumThread | null {
  const slug = forumThreadParamFromSlug(entry.data.slug);
  if (!slug) return null;

  const content = getForumThreadContent(slug);
  if (!content) return null;

  const meta = threadMeta[slug] ?? { categoryId: 'esp' as const, footerTag: 'Feature topic' };
  const question = content.posts[0];
  const replies = content.posts.slice(1);
  const latestTs = replies.at(-1)?.postedTs ?? question?.postedTs ?? content.closedTs;
  const upvoteBase = 18 + (slug.length % 40);
  const engagement = threadEngagementFromPosts(slug, replies.length, latestTs, upvoteBase);

  return {
    slug,
    title: content.title,
    excerpt: question?.body.slice(0, 180) ?? entry.data.description,
    href: entry.data.slug,
    category: categoryById(meta.categoryId),
    footerTag: content.footerTag,
    author: question?.author ?? 'u/apex-hacks',
    age: formatThreadAge(question?.postedTs ?? latestTs),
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