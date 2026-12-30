import { getCollection, type CollectionEntry } from 'astro:content';
import { normalizeSeoPath } from '../config/pageSeo';
import { DEFAULT_OG_IMAGE } from '../config/seo';
import {
  articleSchema,
  blogSchema,
  breadcrumbSchema,
  collectionPageSchema,
  faqPageSchema,
  parseBlogDate,
  productSchemaWithOffers,
  webPageSchema,
  type BreadcrumbItem,
} from './schema';

export type ContentPageEntry = CollectionEntry<'pages'>;

export function normalizePageSlug(slug: string): string {
  return normalizeSeoPath(slug);
}

export async function getAllContentPages(): Promise<ContentPageEntry[]> {
  return getCollection('pages');
}

export async function getContentPageBySlug(slug: string): Promise<ContentPageEntry | undefined> {
  const normalized = normalizePageSlug(slug);
  const pages = await getAllContentPages();
  return pages.find((page) => normalizePageSlug(page.data.slug) === normalized);
}

export function isBlogArticleSlug(slug: string): boolean {
  const normalized = normalizePageSlug(slug);
  return normalized.startsWith('/blog/') && normalized !== '/blog/';
}

export async function getBlogHubPage(): Promise<ContentPageEntry | undefined> {
  return getContentPageBySlug('/blog/');
}

export async function getBlogArticlePages(): Promise<ContentPageEntry[]> {
  const pages = await getAllContentPages();
  return pages.filter((page) => isBlogArticleSlug(page.data.slug));
}

export function blogArticleParamFromSlug(slug: string): string {
  return normalizePageSlug(slug).replace(/^\/blog\/|\/$/g, '');
}

export function isForumThreadSlug(slug: string): boolean {
  const normalized = normalizePageSlug(slug);
  return normalized.startsWith('/forum/') && normalized !== '/forum/';
}

export async function getForumHubPage(): Promise<ContentPageEntry | undefined> {
  return getContentPageBySlug('/forum/');
}

export async function getForumThreadPages(): Promise<ContentPageEntry[]> {
  const pages = await getAllContentPages();
  return pages.filter((page) => isForumThreadSlug(page.data.slug));
}

export function forumThreadParamFromSlug(slug: string): string {
  return normalizePageSlug(slug).replace(/^\/forum\/|\/$/g, '');
}

export async function getContentPageById(id: string): Promise<ContentPageEntry | undefined> {
  const stem = id.replace(/\.md$/, '');
  const pages = await getAllContentPages();
  return pages.find(
    (page) =>
      page.id === stem ||
      page.id === id ||
      page.id.endsWith(`/${stem}`) ||
      page.id.endsWith(`/${stem}.md`),
  );
}

export function stripFrontmatter(source: string): string {
  if (!source.startsWith('---')) return source;
  const end = source.indexOf('\n---', 3);
  if (end === -1) return source;
  return source.slice(end + 4).replace(/^\s+/, '');
}

export function parseFaqFromMarkdown(source: string): { q: string; a: string }[] {
  const body = source.startsWith('---') ? stripFrontmatter(source) : source;
  const sections = body.split(/^## /m).slice(1);
  return sections.map((section) => {
    const lines = section.split('\n');
    const q = lines[0]?.trim() ?? '';
    const a = lines
      .slice(1)
      .join('\n')
      .trim()
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    return { q, a };
  });
}

export function productNameFromTitle(title: string): string {
  const pipe = title.indexOf(' | ');
  return pipe === -1 ? title : title.slice(0, pipe);
}

function schemaTypes(entry: ContentPageEntry): string[] {
  const value = entry.data.schema;
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function defaultBreadcrumbs(path: string): BreadcrumbItem[] {
  if (path === '/') return [{ name: 'Home', path: '/' }];
  const label = path.replace(/^\/|\/$/g, '').replace(/-/g, ' ');
  return [
    { name: 'Home', path: '/' },
    { name: label.replace(/\b\w/g, (c) => c.toUpperCase()), path },
  ];
}

export function buildContentPageJsonLd(
  entry: ContentPageEntry,
  options: { faqItems?: { q: string; a: string }[]; breadcrumbs?: BreadcrumbItem[] } = {},
): Record<string, unknown>[] {
  const path = normalizePageSlug(entry.data.slug);
  const breadcrumbs = options.breadcrumbs ?? defaultBreadcrumbs(path);
  const types = schemaTypes(entry);
  const graphs: Record<string, unknown>[] = [];

  const hasBreadcrumbType = types.includes('BreadcrumbList');
  if (!hasBreadcrumbType && breadcrumbs.length > 0) {
    graphs.push(breadcrumbSchema(breadcrumbs));
  }

  for (const type of types) {
    if (type === 'WebPage') {
      graphs.push(
        webPageSchema({
          name: entry.data.title,
          description: entry.data.description,
          url: path,
        }),
      );
    }
    if (type === 'BreadcrumbList') {
      graphs.push(breadcrumbSchema(breadcrumbs));
    }
    if (type === 'FAQPage' && options.faqItems?.length) {
      const items = options.faqItems.map((item, index) => ({
        num: String(index + 1).padStart(2, '0'),
        q: item.q,
        a: item.a,
      }));
      graphs.push(faqPageSchema(items));
    }
    if (type === 'Product' && entry.data.offers?.length) {
      graphs.push(
        productSchemaWithOffers({
          name: productNameFromTitle(entry.data.title),
          description: entry.data.description,
          url: path,
          offers: entry.data.offers,
        }),
      );
    }
    if (type === 'Blog') {
      graphs.push(
        blogSchema({
          name: entry.data.title,
          description: entry.data.description,
          url: path,
        }),
      );
    }
    if (type === 'CollectionPage') {
      graphs.push(
        collectionPageSchema({
          name: entry.data.title,
          description: entry.data.description,
          url: path,
        }),
      );
    }
    if (type === 'BlogPosting') {
      const rawPublished = entry.data.datePublished?.trim() ?? '';
      const published =
        rawPublished.length > 0 ? parseBlogDate(rawPublished) : undefined;
      graphs.push(
        articleSchema({
          name: entry.data.title,
          description: entry.data.description,
          url: path,
          image: DEFAULT_OG_IMAGE,
          datePublished: published,
        }),
      );
    }
  }

  return graphs;
}

export const STATIC_CONTENT_PAGE_SLUGS = [] as const;