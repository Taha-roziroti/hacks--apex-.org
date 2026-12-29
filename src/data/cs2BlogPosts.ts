import fs from 'node:fs';
import path from 'node:path';
import type { BlogPost } from '../i18n/types';
import { countMarkdownWords, formatBlogReadTime } from '../utils/blogReadTime';
import {
  blogArticleParamFromSlug,
  getBlogArticlePages,
  type ContentPageEntry,
} from '../utils/contentPages';

const blogContentDir = path.join(process.cwd(), 'content/pages/blog');

export interface Cs2BlogPostMeta {
  tag: string;
  date: string;
  readTime: string;
  image: string;
}

/** Listing metadata for CS2 markdown articles (card grid). */
export const cs2BlogPostMeta: Record<string, Cs2BlogPostMeta> = {
  'cs2-aimbot-controls': {
    tag: 'Guides',
    date: 'Dec 18, 2026',
    readTime: '8 min read',
    image: '/images/cs2/dust2-ak-firefight.webp',
  },
  'cs2-player-esp': {
    tag: 'Guides',
    date: 'Dec 16, 2026',
    readTime: '7 min read',
    image: '/images/cs2/overpass-esp-smoke.webp',
  },
  'cs2-stream-proof-overlay': {
    tag: 'Setup',
    date: 'Dec 12, 2026',
    readTime: '6 min read',
    image: '/images/cs2/office-interior-esp.webp',
  },
  'cs2-config-save-load': {
    tag: 'Setup',
    date: 'Dec 10, 2026',
    readTime: '5 min read',
    image: '/images/cs2/train-yard-scene.webp',
  },
  'cs2-cheat-hotkeys': {
    tag: 'Setup',
    date: 'Dec 8, 2026',
    readTime: '5 min read',
    image: '/images/cs2/inferno-b-site.webp',
  },
  'cs2-faceit-version': {
    tag: 'Updates',
    date: 'Dec 6, 2026',
    readTime: '7 min read',
    image: '/images/cs2/mirage-skin-changer.webp',
  },
  'cloud-dma-hyper-v': {
    tag: 'Guides',
    date: 'Dec 4, 2026',
    readTime: '9 min read',
    image: '/images/cs2/train-yard-scene.webp',
  },
  'cloud-dma-requirements': {
    tag: 'Guides',
    date: 'Dec 2, 2026',
    readTime: '8 min read',
    image: '/images/cs2/nuke-outdoor-esp.webp',
  },
  'cs2-windows-compatibility': {
    tag: 'Setup',
    date: 'Nov 28, 2026',
    readTime: '6 min read',
    image: '/images/cs2/dust2-long-wide.webp',
  },
  'cs2-skeleton-bone-esp': {
    tag: 'Features',
    date: 'Nov 24, 2026',
    readTime: '6 min read',
    image: '/images/cs2/ancient-temple-esp.webp',
  },
  'cs2-hwid-spoofer-overview': {
    tag: 'Guides',
    date: 'Nov 20, 2026',
    readTime: '7 min read',
    image: '/images/cs2/dust2-mid-esp.webp',
  },
};

function readTimeForSlug(slug: string, fallback: string): string {
  const filePath = path.join(blogContentDir, `${slug}.md`);
  try {
    const markdown = fs.readFileSync(filePath, 'utf8');
    return formatBlogReadTime(countMarkdownWords(markdown));
  } catch {
    return fallback;
  }
}

function toBlogPost(entry: ContentPageEntry): BlogPost | null {
  const slug = blogArticleParamFromSlug(entry.data.slug);
  const meta = cs2BlogPostMeta[slug];
  if (!meta) return null;

  return {
    tag: meta.tag,
    title: entry.data.title,
    slug,
    image: meta.image,
    desc: entry.data.description,
    date: meta.date,
    readTime: readTimeForSlug(slug, meta.readTime),
  };
}

export async function getRelatedCs2BlogPosts(slug: string, limit = 3): Promise<BlogPost[]> {
  const posts = await getCs2BlogListingPosts();
  const current = posts.find((post) => post.slug === slug);
  if (!current) return posts.filter((post) => post.slug !== slug).slice(0, limit);

  const sameTag = posts.filter((post) => post.slug !== slug && post.tag === current.tag);
  const others = posts.filter((post) => post.slug !== slug && post.tag !== current.tag);
  return [...sameTag, ...others].slice(0, limit);
}

export async function getCs2BlogListingPosts(): Promise<BlogPost[]> {
  const articles = await getBlogArticlePages();
  const posts = articles
    .map(toBlogPost)
    .filter((post): post is BlogPost => post != null);

  return posts.sort((a, b) => {
    const ta = new Date(a.date).getTime();
    const tb = new Date(b.date).getTime();
    return tb - ta;
  });
}