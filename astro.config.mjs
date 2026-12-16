import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change to your real domain before deploying
export default defineConfig({
  site: 'https://www.poojajewellers.example',
  integrations: [sitemap()],
});
