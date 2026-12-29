import type { APIRoute } from 'astro';
import { getCs2BlogListingPosts } from '../data/cs2BlogPosts';
import { buildRssFeed } from '../utils/rss';

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = await getCs2BlogListingPosts();
  return new Response(buildRssFeed(posts), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};