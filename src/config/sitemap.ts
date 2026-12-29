import type { SitemapItem } from '@astrojs/sitemap';
import { parseBlogDate } from '../utils/schema';

const buildDate = new Date().toISOString();

/** ISO dates for CS2 markdown blog routes (matches cs2BlogPostMeta). */
const BLOG_LASTMOD: Record<string, string> = {
  '/blog/cs2-aimbot-controls/': parseBlogDate('Dec 18, 2026'),
  '/blog/cs2-player-esp/': parseBlogDate('Dec 16, 2026'),
  '/blog/cs2-stream-proof-overlay/': parseBlogDate('Dec 12, 2026'),
  '/blog/cs2-config-save-load/': parseBlogDate('Dec 10, 2026'),
  '/blog/cs2-cheat-hotkeys/': parseBlogDate('Dec 8, 2026'),
  '/blog/cs2-faceit-version/': parseBlogDate('Dec 6, 2026'),
  '/blog/cloud-dma-hyper-v/': parseBlogDate('Dec 4, 2026'),
  '/blog/cloud-dma-requirements/': parseBlogDate('Dec 2, 2026'),
  '/blog/cs2-windows-compatibility/': parseBlogDate('Nov 28, 2026'),
  '/blog/cs2-skeleton-bone-esp/': parseBlogDate('Nov 24, 2026'),
  '/blog/cs2-hwid-spoofer-overview/': parseBlogDate('Nov 20, 2026'),
};

function pathnameFromUrl(url: string): string {
  const path = new URL(url).pathname;
  return path.endsWith('/') ? path : `${path}/`;
}

export function sitemapSerialize(item: SitemapItem): SitemapItem | undefined {
  const path = pathnameFromUrl(item.url);

  if (path.includes('/404') || path.startsWith('/go/') || path.includes('/rss.xml')) {
    return undefined;
  }

  item.lastmod = buildDate;

  if (path === '/') {
    item.priority = 1;
    item.changefreq = 'weekly';
    return item;
  }

  if (path === '/blog/') {
    item.priority = 0.9;
    item.changefreq = 'weekly';
    return item;
  }

  if (path === '/forum/') {
    item.priority = 0.8;
    item.changefreq = 'daily';
    return item;
  }

  if (path.startsWith('/forum/')) {
    item.priority = 0.6;
    item.changefreq = 'weekly';
    return item;
  }

  if (path.startsWith('/blog/')) {
    item.priority = 0.7;
    item.changefreq = 'monthly';
    item.lastmod = BLOG_LASTMOD[path] ?? buildDate;
    return item;
  }

  if (path.startsWith('/products/')) {
    item.priority = 0.8;
    item.changefreq = 'weekly';
    return item;
  }

  if (
    path === '/about/' ||
    path === '/support/' ||
    path === '/privacy/' ||
    path === '/terms/' ||
    path === '/faq/'
  ) {
    item.priority = 0.5;
    item.changefreq = 'yearly';
    return item;
  }

  item.priority = 0.6;
  item.changefreq = 'monthly';
  return item;
}