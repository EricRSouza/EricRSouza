// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ericramos.com.br',
  trailingSlash: 'ignore',
  // Preserve legacy Google Sites URLs and consolidated content paths.
  redirects: {
    '/home': '/pt/',
    '/projetos': '/pt/projects/',
    '/experiencia-profissional': '/pt/about/',
    '/blog/revenue-and-margin-explorer': '/blog/revenue-grew/',
    '/pt/blog/revenue-and-margin-explorer': '/pt/blog/revenue-grew/',
  },
  integrations: [
    mdx(),
    // React powers interactive islands inside posts (charts, simulators, dashboards).
    react(),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } },
    }),
  ],
});
