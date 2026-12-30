import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';

export default defineConfig({
  site: 'https://hacks-apex.org',
  trailingSlash: 'always',
  redirects: {
    '/cheats/': '/products/',
    '/cheats/lite/': '/products/',
    '/cheats/pro/': '/products/',
    '/cheats/elite/': '/products/',
    '/cheats/compare/': '/blog/',
    '/contact/': '/support/',
    '/about/': '/support/',
    '/privacy/': '/support/',
    '/terms/': '/support/',
    '/apex-cheats/': '/products/#apex-legends-cheats',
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