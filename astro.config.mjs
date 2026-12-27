// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync, readdirSync } from 'node:fs';

// Profiles that are not editorially reviewed are noindex and must stay out of the sitemap.
/** @type {{ id: string; indexable: boolean; category: string; lastChecked: string; addedOn: string; seo?: { updated?: string } }[]} */
const apps = JSON.parse(readFileSync(new URL('./src/data/apps.json', import.meta.url), 'utf8'));
const noindexPaths = new Set(
  apps.filter((a) => !a.indexable).map((a) => `/${a.id}/`)
);
// Category pages are noindex unless they list at least one reviewed profile (mirrors src/pages/categories/[slug].astro).
const reviewedCats = new Set(apps.filter((a) => a.indexable).map((a) => a.category));
for (const c of new Set(apps.map((a) => a.category))) if (!reviewedCats.has(c)) noindexPaths.add(`/categories/${c}/`);

// lastmod comes from real content dates only (never build time); hubs take their newest child's date.
/** @type {Map<string, string>} */
const lastmod = new Map();
for (const a of apps) lastmod.set(`/${a.id}/`, a.seo?.updated ?? a.lastChecked);
for (const [dir, base] of [['guides', '/guides'], ['blog', '/blog']]) {
  const d = new URL(`./src/content/${dir}/`, import.meta.url);
  for (const f of readdirSync(d)) {
    const u = readFileSync(new URL(f, d), 'utf8').match(/^updated:\s*"?(\d{4}-\d{2}-\d{2})/m)?.[1];
    if (u) lastmod.set(`${base}/${f.replace(/\.mdx?$/, '')}/`, u);
  }
}
/** @param {string[]} paths */
const newest = (paths) => paths.map((p) => lastmod.get(p)).filter(Boolean).sort().pop();
const known = [...lastmod.keys()];
const reviewed = apps.filter((a) => a.indexable);
lastmod.set('/guides/', newest(known.filter((k) => k.startsWith('/guides/'))) ?? '');
lastmod.set('/blog/', newest(known.filter((k) => k.startsWith('/blog/'))) ?? '');
lastmod.set('/apps/', newest(reviewed.map((a) => `/${a.id}/`)) ?? '');
lastmod.set('/categories/', lastmod.get('/apps/') ?? '');
for (const c of reviewedCats) {
  lastmod.set(`/categories/${c}/`, newest(reviewed.filter((a) => a.category === c).map((a) => `/${a.id}/`)) ?? '');
}
lastmod.set('/new-yono-games/', reviewed.map((a) => a.addedOn).sort().pop() ?? '');
lastmod.set('/', [...lastmod.values()].sort().pop() ?? '');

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
      serialize(item) {
        const d = lastmod.get(new URL(item.url).pathname);
        if (d) item.lastmod = d;
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
