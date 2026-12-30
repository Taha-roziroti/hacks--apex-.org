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

export function blogPostImageAlt(slug: string): string | undefined {
  return blogFeatureImageAlts[slug];
}

function toBlogPost(entry: ContentPageEntry): BlogPost | null {
  const slug = blogArticleParamFromSlug(entry.data.slug);
  const meta = apexBlogPostMeta[slug];
  const isFeatureGuide = Boolean(blogFeatureImageAlts[slug]);

  if (!meta && !isFeatureGuide) return null;

  return {
    tag: meta?.tag ?? 'Feature guides',
    title: entry.data.title,
    slug,
    image: meta?.image ?? blogPostImages[slug] ?? APEX_IMAGE_PLACEHOLDER,
    desc: entry.data.description,
    date: meta?.date ?? '',
    readTime: readTimeForSlug(slug, meta?.readTime ?? '5 min read'),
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