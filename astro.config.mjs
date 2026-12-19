import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.davidecristanelli.eu',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
