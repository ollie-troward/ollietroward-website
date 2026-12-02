// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ollietroward.com',
  trailingSlash: 'never',
  build: {
    // writing.html rather than writing/index.html, served by Firebase cleanUrls.
    format: 'file',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404'),
    }),
  ],
});
