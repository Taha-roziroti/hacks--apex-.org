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
    '/products/dota-2-cheats/': '/products/',
    '/products/dota-2-cheats/utilities/': '/products/',
    '/products/dota-2-cheats/elite/': '/cs2-faceit-cheats/',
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