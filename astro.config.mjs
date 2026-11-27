// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chanrithya.com',
  output: 'static',
  // /photos instead of /photos/ (Cloudflare serves photos.html at /photos).
  trailingSlash: 'never',
  build: { format: 'file' },
  // Writing pages are only generated once a post has `draft: false`,
  // so the sitemap picks them up automatically. Endpoints are filtered out.
  integrations: [sitemap({ filter: (page) => !/\.(png|svg|xml)$/.test(page) })],
});
