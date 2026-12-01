# Architecture

## Stack
- **Astro 7** static output (`output: static`, `trailingSlash: always`, directory build format). All indexable content is pre-rendered HTML.
- **TypeScript (strict)** via `astro check`, run as part of `npm run build`.
- **Tailwind CSS 4** via `@tailwindcss/vite`, with design tokens in `src/styles/global.css` (`@theme`).
- **Astro Content Collections** (content layer): `apps` and `categories` from JSON (`file()` loader), `guides` and `blog` from Markdown (`glob()` loader). Schemas live in `src/content.config.ts`.
- **Fuse.js**: lazy-loaded only on the `/apps/` page, on first focus or input (~8 KB gzip).
- No UI framework, no web fonts, no client router. Total first-party JS on most pages is a few hundred bytes of inline script.

## Directory layout
```
src/
  content.config.ts      Collection schemas, including verification rules
  data/apps.json         App database (source of truth)
  data/categories.json   Categories
  content/guides/*.md    Evergreen guides
  content/blog/*.md      Dated updates
  layouts/Base.astro     <head>, SEO meta, JSON-LD, consent-gated GTM, header/footer
  layouts/Article.astro  Guide/blog template (answer box, TOC, FAQ, sources)
  layouts/Page.astro     Policy pages
  components/            AppCard, AppTile, StatusBadge, AnswerBox, LegalNotice, FaqList, SourceList, Breadcrumbs, Header, Footer
  lib/site.ts            Site constants, navigation, legal baseline dates
  lib/schema.ts          JSON-LD builders
  lib/text.ts            Labels, monogram tiles
  pages/                 Routes (see table)
scripts/                 seed/enrich (provenance), validate-apps, qa-dist, make-assets
public/                  Icons, OG image, manifest, _headers
```

## Routes
| Route | Source | Indexed |
|---|---|---|
| `/` | pages/index.astro | yes |
| `/apps/` | directory with search, filter and sort | yes |
| `/apps/{id}/` | one per app in apps.json | only if `indexable: true` |
| `/apps/recent/` | grouped by `addedOn` | no |
| `/categories/`, `/categories/{id}/` | categories.json | yes |
| `/guides/`, `/guides/{slug}/` | content/guides | yes (unless `draft`) |
| `/blog/`, `/blog/{slug}/` | content/blog | yes (unless `draft`) |
| `/about/ /contact/ /privacy-policy/ /terms/ /disclaimer/ /editorial-policy/ /verification-policy/ /responsible-gaming/` | pages/*.astro | yes |
| `/robots.txt`, `/rss.xml`, `/sitemap-index.xml` | generated | n/a |

## Directory features
- **Search:** Fuse.js over name (weight 3), aliases and category. Threshold 0.34.
- **Filter:** category chips (`aria-pressed`). **Sort:** A–Z, Z–A, recently added. State syncs to `?q=&cat=`, so results are shareable, and the header search form submits `?q=` to `/apps/`.
- **No-JS:** the full A–Z list is server-rendered. Filtering is a progressive enhancement.
- **Related apps** on profiles: reviewed profiles first, then the same category.

## Design system
Forest (`forest-*`), emerald, amber and paper (off-white) tokens. Serif display headings use the system stack (Iowan Old Style, Palatino, Georgia), giving an editorial voice without a font download. App logos: when an entry has an `icon` (data/apps.json), the card and profile show it from `public/icons/apps/{id}.webp` (128px WebP, about 7 KB, lazy-loaded except the profile header). Logos supplied by the site owner are imported from `WEBP YONO LOGO/` with `node scripts/import-logos-2026-12-01.mjs` and marked `source: "owner-supplied"`. The profile states that they are not checked against a store listing. Apps without a logo show an original monogram tile generated from the slug.

## Motion and mobile navigation
- **CSS-only motion** (`src/styles/global.css`, "Motion" section). It uses only transform and opacity, so it causes no layout shift. All of it is disabled under `prefers-reduced-motion: reduce`.
  - `anim-fade` / `anim-pop`: staggered entrance; set `--i` on each item. Never put these on the H1, which is the LCP element.
  - `reveal`: scroll-driven section fade-in (`animation-timeline: view()`). Browsers without support show content immediately.
  - `lift`, `nudge`, `grow-logo`: hover lift, tap press, arrow nudge, logo grow.
  - Page transitions: `@view-transition { navigation: auto; }`. Cross-document and progressive, with no JavaScript router.
  - Logo glide: `AppTile vt` sets `view-transition-name: app-{id}`. It is enabled only where each app appears once (the directory, category pages and the profile header), because duplicate names cancel the transition.
- **Mobile tab bar** (`MobileTabBar.astro`): Home, Apps, Categories and Guides, below `md`. It respects the safe area; the body gets matching bottom padding, and the consent banner sits above it.
- **Swipe rails** (`.rail`): horizontal scroll-snap lists with faded edges, used for the hero logos and Recently added.
