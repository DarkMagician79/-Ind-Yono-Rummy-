# Sitemap and Site Architecture Audit: indyonorummy.com

Score: 84/100. The sitemap is valid, clean and correctly filtered. Deductions: no lastmod, no image data, one inbound link to the only blog post, and an unguarded root-slug design.

## Validation summary
| Check | Result |
|---|---|
| sitemap-index.xml -> sitemap-0.xml, well-formed | Pass (82 URLs, far below the 50k / 50MB limits) |
| All sitemap URLs exist in dist | Pass (0 extras) |
| Trailing slash and canonical consistency | Pass (trailingSlash 'always'; canonical matches the sitemap form) |
| Noindex leakage | Pass (0 noindex pages in the sitemap) |
| robots.txt | Pass (Allow /, Disallow /404/, Sitemap line present) |
| priority / changefreq | Pass (none emitted) |
| lastmod | Missing on all 82 URLs |
| Image extension | Namespace declared, no entries |

## The 5 excluded pages (87 built, 82 listed): all correct
1. /404.html: error page (filtered in config, and Disallow in robots.txt).
2. /apps/recent/: noindex,follow utility page (filtered).
3. /categories/teen-patti/: noindex because it has no reviewed profile (reviewedCats logic).
4. /teen-patti-master/: indexable=false, noindex.
5. /teen-patti-gold/: indexable=false, noindex.

The built HTML robots meta confirms exactly these 4 noindex pages (plus the 404), and none is in the sitemap. /rss.xml is a feed, not a page, and is correctly absent.
Risk: the filter logic is duplicated between astro.config.mjs (apps.json) and the page templates, so the two can drift. Add a post-build check that compares the noindex pages in dist with the sitemap.

## Findings

### High
**H1. No lastmod on any URL.**
Evidence: dist/sitemap-0.xml contains only <loc>. Google uses lastmod only when it is consistently accurate, and it helps recrawl prioritisation on a brand-new site.

Date fields that exist:
- apps.json: `addedOn`, `lastChecked` (all 62 = 2026-12-01), plus `storeListings[].updatedOn` and `checkedOn`.
- Guides and blog frontmatter: `published` and `updated` (all 2026-12-01).

All dates are identical today, so lastmod will not differentiate pages yet. It becomes useful once `lastChecked` and `updated` change. Do not stamp build time, because that is boilerplate and Google learns to ignore it. Hubs take the max date of their children.

Fix (astro.config.mjs). Add `readdirSync` to the existing `node:fs` import. Build the map after `apps` and `reviewedCats` are defined:
```js
const lm = new Map(); // pathname -> YYYY-MM-DD
for (const a of apps) lm.set(`/${a.id}/`, a.lastChecked);
for (const [dir, base] of [['guides', '/guides'], ['blog', '/blog']]) {
  const d = new URL(`./src/content/${dir}/`, import.meta.url);
  for (const f of readdirSync(d)) {
    const t = readFileSync(new URL(f, d), 'utf8');
    const u = t.match(/^updated:\s*"?(\d{4}-\d{2}-\d{2})/m)?.[1];
    if (u) lm.set(`${base}/${f.replace(/\.md$/, '')}/`, u);
  }
}
const max = (ps) => ps.map((p) => lm.get(p)).filter(Boolean).sort().pop();
const keys = [...lm.keys()];
lm.set('/guides/', max(keys.filter((k) => k.startsWith('/guides/'))));
lm.set('/blog/', max(keys.filter((k) => k.startsWith('/blog/'))));
lm.set('/apps/', max(apps.filter((a) => a.indexable).map((a) => `/${a.id}/`)));
lm.set('/categories/', lm.get('/apps/'));
for (const c of reviewedCats)
  lm.set(`/categories/${c}/`, max(apps.filter((a) => a.indexable && a.category === c).map((a) => `/${a.id}/`)));
lm.set('/', [...lm.values()].sort().pop());

// in integrations:
sitemap({
  filter: (page) => { /* unchanged */ },
  serialize(item) {
    const d = lm.get(new URL(item.url).pathname);
    if (d) item.lastmod = new Date(d).toISOString();
    return item;
  },
}),
```
Static pages (about, legal) can keep no lastmod, or use a real date from a frontmatter or constant. Bump `lastChecked` or `updated` only on real content changes.

### Medium
**M1. Image sitemap opportunity.** The urlset already declares the image namespace, but no <image:image> entries exist. 60 of 62 apps have `icon.src` (/icons/apps/{id}.webp). The icons are small logos used as UI, and some are shared across profiles (the yono-rummy note says the same logo is used for Yono Games and Yono Slots), so the value is modest. In `serialize`, for profile URLs, add `item.img = [{ url: 'https://indyonorummy.com' + icon.src, title: name + ' logo' }]`. Alt text and file names matter more than the sitemap entry.

**M2. The only blog post has 1 inbound internal link** (/blog/online-gaming-rules-2026-what-changed/, from the blog index only). It is the lowest-linked page on the site. Link it from the relevant guides, the home page and the related app profiles (yono-rummy, yono-games).

**M3. Root-level slug collision risk.** App profiles use `src/pages/[slug].astro`, so every app id sits in the root namespace next to /about/, /apps/, /blog/, /guides/, /categories/, /contact/, /terms/, /privacy-policy/, /disclaimer/, /editorial-policy/, /responsible-gaming/ and /verification-policy/. There is no collision today (all 62 ids checked). Future risk: an app id such as "blog" or "terms", or a new top-level section (/news/, /compare/, /reviews/). A static route outranks the dynamic one, so the profile would be silently shadowed. Fix: add a reserved-slug check to the content schema or `getStaticPaths` that fails the build when an id matches an existing route. Do not move profiles to /apps/{slug}/ now, because the URLs are already submitted; if you ever do, use 301s.

### Low
**L1. 2 apps have no `icon`.** Fill them before adding image entries.
**L2. Uniform dates.** All `addedOn` and `lastChecked` are 2026-12-01, so lastmod will start uniform. This is honest. Do not fake variation.
**L3. Duplicated filter logic** (see above).
**L4. teen-patti category** holds only the 2 noindex apps, so the category is noindex by design. Index it when one reviewed profile is added.

### Passed / informational
- **Noindex leakage:** none. The 2 noindex profiles still receive 5 internal links each (noindex,follow), which is fine.
- **Click depth:** home = 0; 43 pages at depth 1 (21 app profiles linked directly from the home page, plus hubs and static pages); 42 at depth 2 (the other 41 app profiles via /apps/ or category pages, plus the blog post). Maximum depth is 2. 0 orphan pages: all 87 built pages are reachable from the home page.
- **Category coverage:** all 62 apps are linked from their own category page (rummy 24, slots 18, multi-game 13, arcade-bingo 5, teen-patti 2).
- **Quality gate:** about 60 indexable programmatic profiles, below the 100-page scale concern. The schema requires at least 3 editorialNotes per indexable profile, which is a good thin-content gate. Spot-check the profiles with the fewest notes for genuinely unique text before adding more.

## Priority actions
1. Add `serialize` lastmod from `lastChecked` and `updated` (H1).
2. Add internal links to the blog post (M2).
3. Add a reserved-slug build guard (M3).
4. Optionally add image entries once the 2 missing icons are supplied (M1, L1).
