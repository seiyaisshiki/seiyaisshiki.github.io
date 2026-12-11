import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PAGES_ORIGIN,
  base: process.env.PAGES_BASE_PATH || '/',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en', 'ja'], routing: { prefixDefaultLocale: false } },
  integrations: process.env.PAGES_ORIGIN ? [sitemap()] : [],
  devToolbar: { enabled: false },
});
