import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';

export default defineConfig({
  site: 'https://hacks-cs.org',
  trailingSlash: 'always',
  redirects: {
    '/cheats/': '/products/',
    '/cheats/lite/': '/products/',
    '/cheats/pro/': '/products/',
    '/cheats/elite/': '/products/',
    '/cheats/compare/': '/blog/cs2-faceit-version/',
    '/contact/': '/support/',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  integrations: [
    sitemap({
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});