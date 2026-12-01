// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

// Profiles that are not editorially reviewed are noindex and must stay out of the sitemap.
/** @type {{ id: string; indexable: boolean; category: string }[]} */
const apps = JSON.parse(readFileSync(new URL('./src/data/apps.json', import.meta.url), 'utf8'));
const noindexPaths = new Set(
  apps.filter((a) => !a.indexable).map((a) => `/${a.id}/`)
);
// Category pages are noindex unless they list at least one reviewed profile (mirrors src/pages/categories/[slug].astro).
const reviewedCats = new Set(apps.filter((a) => a.indexable).map((a) => a.category));
for (const c of new Set(apps.map((a) => a.category))) if (!reviewedCats.has(c)) noindexPaths.add(`/categories/${c}/`);

export default defineConfig({
  site: 'https://indyonorummy.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !noindexPaths.has(path) && !['/404/', '/apps/recent/'].includes(path);
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
