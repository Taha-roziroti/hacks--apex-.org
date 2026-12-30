import fs from 'node:fs';
import path from 'node:path';
import type { BlogPost } from '../i18n/types';
import { APEX_IMAGE_PLACEHOLDER, blogPostImages, productsSectionImageAlts } from './apexProductImages';
import { countMarkdownWords, formatBlogReadTime } from '../utils/blogReadTime';
import {
  blogArticleParamFromSlug,
  getBlogArticlePages,
  type ContentPageEntry,
} from '../utils/contentPages';

const blogContentDir = path.join(process.cwd(), 'content/pages/blog');

const PRODUCT_GUIDE_SLUGS = new Set(['cloud-dma-apex-legends', 'game-account-types']);

/** Display dates for sort badges (newest first in listing). */
const BLOG_DATE_ISO: Record<string, string> = {
  'apex-legends-player-esp': '2026-12-25',
  'apex-legends-weapon-esp': '2026-12-24',
  'apex-legends-health-bar': '2026-12-23',
  'apex-legends-distance-esp': '2026-12-22',
  'apex-legends-box-esp': '2026-12-21',
  'apex-legends-skeleton-esp': '2026-12-20',
  'apex-legends-loot-esp': '2026-12-19',
  'apex-legends-no-recoil': '2026-12-18',
  'cloud-dma-apex-legends': '2026-12-17',
  'game-account-types': '2026-12-16',
};

export interface ApexBlogPostMeta {
  tag: string;
  date: string;
  readTime: string;
  image: string;
}

export const apexBlogPostMeta: Record<string, ApexBlogPostMeta> = {};

function readTimeForSlug(slug: string, fallback: string): string {
  const filePath = path.join(blogContentDir, `${slug}.md`);
  try {
    const markdown = fs.readFileSync(filePath, 'utf8');
    return formatBlogReadTime(countMarkdownWords(markdown));
  } catch {
    return fallback;
  }
}

function formatBlogDisplayDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function blogReadLabel(slug: string): string {
  if (slug.startsWith('apex-legends-')) {
    return `Read ${slug.slice('apex-legends-'.length)}`;
  }
  if (slug === 'cloud-dma-apex-legends') return 'Read cloud-dma';
  if (slug === 'game-account-types') return 'Read accounts';
  return `Read ${slug.replace(/-/g, ' ')}`;
}

function blogCardDescription(title: string, description: string): string {
  const t = title.trim();
  const d = description.trim();
  if (!d) return 'Open the full guide for product and feature details.';
  if (d === t) {
    return 'Open the full guide for product and feature details.';
  }
  const titlePlain = t.replace(/\s*\|.*$/, '').trim();
  if (titlePlain && d.startsWith(titlePlain)) {
    return d.slice(titlePlain.length).replace(/^[:\s—-]+/, '').trim() || d;
  }
  return d;
}

const blogFeatureImageAlts: Record<string, string> = {
  'apex-legends-player-esp': 'Apex Legends Player ESP product visual with ESP overlay in a gameplay screenshot',
  'apex-legends-weapon-esp': 'Apex Legends Weapon ESP product visual with weapon ESP overlay in gameplay',
  'apex-legends-health-bar': 'Apex Legends Health Bar product visual with health bar overlay in gameplay',
  'apex-legends-distance-esp': 'Apex Legends Distance ESP product visual with distance readouts in gameplay',
  'apex-legends-box-esp': 'Apex Legends Box ESP product visual with box ESP markers in gameplay',
  'apex-legends-skeleton-esp': 'Apex Legends Skeleton ESP product visual with skeleton overlay in gameplay',
  'apex-legends-loot-esp': 'Apex Legends Loot ESP product visual with loot highlights in an environment view',
  'apex-legends-no-recoil': 'Apex Legends No Recoil product visual with recoil settings in a combat screenshot',
  'cloud-dma-apex-legends': productsSectionImageAlts.cloudDma,
  'game-account-types': productsSectionImageAlts.gameAccounts,
};

export function blogPostImageAlt(slug: string): string {
  return (
    blogFeatureImageAlts[slug] ??
    `Apex Hacks guide illustration for ${slug.replace(/^apex-legends-/, '').replace(/-/g, ' ')}`
  );
}

function toBlogPost(entry: ContentPageEntry): BlogPost | null {
  const slug = blogArticleParamFromSlug(entry.data.slug);
  if (!slug) return null;

  const meta = apexBlogPostMeta[slug];
  const tag = meta?.tag ?? (PRODUCT_GUIDE_SLUGS.has(slug) ? 'Guides' : 'Features');
  const dateIso = BLOG_DATE_ISO[slug] ?? '2026-12-01';

  return {
    tag,
    title: entry.data.title,
    slug,
    image: meta?.image ?? blogPostImages[slug] ?? APEX_IMAGE_PLACEHOLDER,
    desc: blogCardDescription(entry.data.title, entry.data.description),
    date: meta?.date ?? formatBlogDisplayDate(dateIso),
    readTime: readTimeForSlug(slug, meta?.readTime ?? '5 min read'),
    readLabel: blogReadLabel(slug),
  };
}

export async function getRelatedApexBlogPosts(slug: string, limit = 3): Promise<BlogPost[]> {
  const posts = await getApexBlogListingPosts();
  return posts.filter((post) => post.slug !== slug).slice(0, limit);
}

export async function getApexBlogListingPosts(): Promise<BlogPost[]> {
  const articles = await getBlogArticlePages();
  const posts = articles
    .map(toBlogPost)
    .filter((post): post is BlogPost => post != null);

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}