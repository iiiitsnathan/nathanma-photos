// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://nathanma.photos',
  output: 'static',
  integrations: [sitemap()],

  build: {
    format: 'directory',
  },

  adapter: cloudflare(),
});