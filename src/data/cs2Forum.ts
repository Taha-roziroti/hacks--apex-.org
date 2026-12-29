import type { IconName } from '../components/icons/types';
import {
  forumThreadParamFromSlug,
  getForumThreadPages,
  type ContentPageEntry,
} from '../utils/contentPages';

export type Cs2ForumCategoryTone = 'purple' | 'blue' | 'green' | 'orange';

export interface Cs2ForumCategory {
  id: string;
  label: string;
  icon: IconName;
  tone: Cs2ForumCategoryTone;
}

export const cs2ForumHubCopy = {
  eyebrow: 'CS Hacks community',
  titleLead: 'CS Hacks Forum —',
  titleAccent: 'Product, setup & requirements',
  subtitle:
    'Reference discussions for the CS2 FACEIT build, Visuals, Misc controls and Cloud DMA. Each thread summarizes confirmed catalog copy and links to product pages or guides.',
  supportHref: '/support/',
} as const;

export const cs2ForumCategories: Cs2ForumCategory[] = [
  { id: 'faceit', label: 'FACEIT & features', icon: 'rankedSafe', tone: 'purple' },
  { id: 'visuals', label: 'ESP & overlays', icon: 'featureEsp', tone: 'purple' },
  { id: 'misc', label: 'Misc & config', icon: 'toolkitProfiles', tone: 'green' },
  { id: 'cloud-dma', label: 'Cloud DMA', icon: 'dmaHardware', tone: 'orange' },
];

export const cs2ForumGuidelines: string[] = [
  'Threads are site-authored references—not live chat.',
  'Product pages are authoritative for features and checkout.',
  'Use Support for account, order and catalog navigation help.',
  'Report conflicting copy through Support so pages stay aligned.',
];

interface ThreadMeta {
  categoryId: Cs2ForumCategory['id'];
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
  'faceit-version': {
    categoryId: 'faceit',
    author: 'cs_hacks_team',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 48,
    footerTag: 'FACEIT',
    popularScore: 92,
    latestTs: Date.parse('2026-12-26'),
    discussedScore: 50,
  },
  'aimbot-controls': {
    categoryId: 'faceit',
    author: 'cs_hacks_team',
    age: '2 days ago',
    commentsCount: 3,
    upvotes: 41,
    footerTag: 'Aimbot',
    popularScore: 84,
    latestTs: Date.parse('2026-12-24'),
    discussedScore: 44,
  },
  'esp-visuals': {
    categoryId: 'visuals',
    author: 'cs_hacks_team',
    age: '2 days ago',
    commentsCount: 4,
    upvotes: 37,
    footerTag: 'Visuals',
    popularScore: 78,
    latestTs: Date.parse('2026-12-23'),
    discussedScore: 41,
  },
  'stream-proof-overlay': {
    categoryId: 'visuals',
    author: 'cs_hacks_team',
    age: '4 days ago',
    commentsCount: 2,
    upvotes: 33,
    footerTag: 'Stream proof',
    popularScore: 70,
    latestTs: Date.parse('2026-12-19'),
    discussedScore: 35,
  },
  'config-save-load': {
    categoryId: 'misc',
    author: 'cs_hacks_team',
    age: '5 days ago',
    commentsCount: 2,
    upvotes: 22,
    footerTag: 'Config',
    popularScore: 58,
    latestTs: Date.parse('2026-12-17'),
    discussedScore: 24,
  },
  hotkeys: {
    categoryId: 'misc',
    author: 'cs_hacks_team',
    age: '5 days ago',
    commentsCount: 1,
    upvotes: 19,
    footerTag: 'Hotkeys',
    popularScore: 52,
    latestTs: Date.parse('2026-12-16'),
    discussedScore: 20,
  },
  'cloud-dma-setup': {
    categoryId: 'cloud-dma',
    author: 'cs_hacks_team',
    age: '1 week ago',
    commentsCount: 3,
    upvotes: 45,
    footerTag: 'Cloud DMA',
    popularScore: 88,
    latestTs: Date.parse('2026-12-12'),
    discussedScore: 48,
  },
};

export interface Cs2ForumThread {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  category: Cs2ForumCategory;
  author: string;
  age: string;
  commentsCount: number;
  upvotes: number;
  footerTag: string;
  popularScore: number;
  latestTs: number;
  discussedScore: number;
}

function categoryById(id: string): Cs2ForumCategory {
  return cs2ForumCategories.find((c) => c.id === id) ?? cs2ForumCategories[0]!;
}

function entryToThread(entry: ContentPageEntry): Cs2ForumThread | null {
  const slug = forumThreadParamFromSlug(entry.data.slug);
  const meta = threadMeta[slug];
  if (!meta) return null;

  const category = categoryById(meta.categoryId);
  return {
    slug,
    href: `/forum/${slug}/`,
    title: entry.data.title,
    excerpt: entry.data.description,
    category,
    ...meta,
  };
}

export async function getCs2ForumThreads(): Promise<Cs2ForumThread[]> {
  const entries = await getForumThreadPages();
  return entries
    .map(entryToThread)
    .filter((thread): thread is Cs2ForumThread => thread != null)
    .sort((a, b) => b.popularScore - a.popularScore);
}