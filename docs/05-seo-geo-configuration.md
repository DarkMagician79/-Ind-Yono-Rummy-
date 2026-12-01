# SEO, AEO and GEO configuration

SEO, AEO, GEO, AIO, LLMO, AISO, SXO, AISEO and AIEO are treated as one discipline. Google states that its AI features rest on its core ranking systems and need no special markup or files. In practice this means crawlable HTML, clear entities, direct answers, sources, and pages that fully satisfy the query.

## Implemented
| Area | Implementation |
|---|---|
| Rendering | 100% static HTML. Search and filter are progressive enhancement. |
| Titles/descriptions | Unique per page. QA fails on duplicates. Templates in each page. |
| Canonical | Self-referencing absolute URL with trailing slash, on every page. |
| Robots meta | `index, follow, max-image-preview:large, max-snippet:-1`, or `noindex, follow` for unreviewed profiles, `/apps/recent/` and 404. |
| Sitemap | `@astrojs/sitemap`. The filter in `astro.config.mjs` excludes noindex URLs, read from apps.json, so the sitemap and robots meta cannot disagree. QA verifies this. |
| robots.txt | Allows all crawlers, including AI crawlers. Being cited accurately is the goal. Sitemap declared. |
| JSON-LD | `Organization`, `WebSite` (+ SearchAction), and `BreadcrumbList` on every page. `ItemList` on the directory and categories. `Article` + `FAQPage` on guides. Profiles use `WebPage` with `about` and `mentions` → `SoftwareApplication` only for verified store listings. **No `aggregateRating`, `offers` or `downloadUrl`, by policy.** |
| Open Graph/Twitter | Title, description, 1200×630 image, locale `en_IN`. |
| Direct answers (AEO) | `AnswerBox` at the top of every guide and profile: a 2–4 sentence standalone answer. |
| Entities | SBI/YONO disambiguation guide. Explicit developer and package entities for verified listings. Act named with its number. |
| Trust (E-E-A-T) | Sources with access dates on every profile and guide. Editorial and verification policies. Corrections route. "Last checked" dates. |
| Thin content | Schema-enforced: no profile is indexed without at least 3 original findings. Category pages are noindex (and excluded from the sitemap) until they contain at least one reviewed profile. `ItemList` markup lists only reviewed profiles. |
| Internal links | Breadcrumbs, related apps, related guides, guide → app and app → guide, category chips. |
| RSS | `/rss.xml` for guides and updates. |
| Language | `lang="en-IN"`, `og:locale en_IN`. |

## Not implemented (by decision)
- **llms.txt**: Google says it is not used. It can be added later if other AI platforms adopt it.
- **Hindi or other languages / hreflang**: not until content can be produced and fact-checked natively.
- **FAQ rich results**: FAQPage markup is present for semantics, but Google limits FAQ rich results to authoritative government and health sites, so do not expect them.

## Owner actions at launch
1. Verify the domain in Search Console (DNS is preferred; or set `PUBLIC_GSC_VERIFICATION`). Submit `https://indyonorummy.com/sitemap-index.xml`.
2. Check *Search generative AI features* eligibility in Search Console settings.
3. Run Google's Rich Results Test on `/guides/is-yono-rummy-legal-in-india/` and `/apps/`.
4. Verify in Bing Webmaster Tools (feeds Copilot) and submit the sitemap.
5. **E-E-A-T gap:** content is published as "IndYonoRummy Editorial Desk". Adding a real, named editor with a short bio on `/about/` would strengthen trust. **We did not invent one.**
