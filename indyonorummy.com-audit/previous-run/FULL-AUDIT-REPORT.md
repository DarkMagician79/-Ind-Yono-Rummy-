# SEO Audit: indyonorummy.com

**Date:** 2 December 2026
**Scope:** all 87 built pages (static `dist/`), checked against the live site with curl, Lighthouse 13.6 and Playwright
**Business type:** independent app directory for India's "Yono" rummy, slots and teen patti apps. This is gambling-adjacent YMYL ("Your Money or Your Life") content that carries referral download links.

## SEO Health Score: 60 / 100

| Category | Score | Weight | Weighted |
|---|---|---|---|
| Technical SEO | 72 | 22% | 15.8 |
| Content Quality | 38 | 23% | 8.7 |
| On-Page SEO | 66 | 20% | 13.2 |
| Schema / Structured Data | 80 | 10% | 8.0 |
| Performance (CWV) | 55 | 10% | 5.5 |
| AI Search Readiness (GEO 55, agent readiness 78) | 62 | 10% | 6.2 |
| Images | 45 | 5% | 2.3 |
| **Total** | | | **59.7** |

Search experience (SXO) scored 52/100 and visual/mobile scored 72/100. They are reported below but are not part of the weighted score.

The site is built well: static HTML, clean canonicals, a valid sitemap, no broken links, no orphan pages, and every page within 2 clicks of the homepage. Three things pull the score down: the site's text contradicts its own download buttons, a broken hero section, and a 1.36 MB logo.

---

## Top 5 critical issues

1. **The site's text contradicts its download links (74 of 86 pages).** Every page's Organization schema, the About page, the editorial policy, the disclaimer, the terms and the legal guide all say the site gives *no downloads, no referral codes and no affiliations*. Yet 53 app pages carry "Download / Get the App" buttons with `?code=` referral parameters: 689–742 links site-wide, none with `rel="sponsored"`. For YMYL gambling content this is the biggest trust problem on the site, and it is the main reason AI Overviews will avoid citing the site. *(Content, GEO, SXO)*
   - **Legal note:** the site's own legal guide says the 2025 online gaming law penalises advertising and facilitating real-money games. Linking to real-money apps with referral codes may create legal exposure for the site owner. This is a business decision, and a lawyer should review it before you rely on it.
2. **Broken hero HTML.** [src/pages/index.astro:34-37](../src/pages/index.astro#L34-L37) uses curly quotes in attributes (`class=”…”`), so the hero's classes and styles are not applied and the H1 renders at 16px. This malformed paragraph is the mobile LCP element. *(Performance, Visual)*
3. **The header logo is 1.36 MB.** `/logo.png` is 1254×1254 px but is shown at 38 px. It accounts for about 81% of the homepage's bytes and drives the 8.5 s mobile LCP. *(Performance)*
4. **The "Recently added" link returns a 404 on every page.** The Nginx rule `^/apps/([^/]+)/$` also catches `/apps/recent/`, which redirects to `/recent/` and then 404s. *(Technical)*
5. **Some content is hidden until the visitor scrolls.** The `.stagger` and `.anim-scale-in` items start at opacity 0. Static renders show the "In-depth profiles" and "Guides" sections as empty, and the hero logo grid is still invisible on mobile 2 s after load. Separately, the homepage HTML says "0 apps listed / 0 categories" until JavaScript runs. *(Visual, GEO, Content)*

## Top 5 quick wins

1. Fix the curly quotes in `index.astro` (5 minutes).
2. Replace `logo.png` with a 76 px WebP (~3 KB) in the header and footer. Keep the full-size file only for schema and og:image.
3. Exclude `recent` from the Nginx redirect: `location ~ ^/apps/(?!recent/)([^/]+)/$`.
4. Put the real counts in the HTML (`>62<`, not `>0<`) and add a fallback timer that reveals `.stagger` content without scrolling.
5. Add `rel="sponsored nofollow"` to every referral link, and redirect `www` to the bare domain.

---

## Technical SEO (72)

**What works:** http→https and non-slash→slash URLs return 301. `/apps/{slug}/` returns 301 to `/{slug}/`. Missing pages return a true 404. The 82 sitemap URLs are all indexable. All 87 pages have a self-canonical, `lang="en-IN"`, a viewport tag and a meta description. There are 0 broken internal links. Brotli, gzip, HTTP/2 and HTTP/3 are all on. AI crawlers (GPTBot, ClaudeBot, PerplexityBot and others) are all allowed and get a 200 response.

| Severity | Finding | Fix |
|---|---|---|
| High | `/apps/recent/` returns 404 because the redirect rule catches it | Add `(?!recent/)` to the Nginx regex |
| High | No security headers. `dist/_headers` is a Netlify/Cloudflare Pages file and Nginx ignores it, so only HSTS is sent | Add `add_header` lines in Nginx (see the action plan) |
| High | `www.indyonorummy.com` serves the full site with a 200 | Redirect www to the bare domain with a 301 |
| Medium | `/_astro/*` hashed assets are cached for 12 h, HTML has no Cache-Control, and webp/svg/ico/xml are missing from the Nginx expires rules | Cache `/_astro/` for 1 year as immutable and add the missing extensions |
| Low | rss.xml is served as `text/xml`, the 404 page's canonical is `/404/`, and the CSP in `_headers` uses `unsafe-inline` | Minor |

## Content quality (38)

E-E-A-T: Experience 55, Expertise 40, Authority 25, Trust 20.

**What works:** claims have dated sources, unverified facts are labelled honestly, the domain-registration research is original, the legal guide is accurate, and each guide opens with a short-answer block.

| Severity | Finding |
|---|---|
| Critical | Policy pages and schema say the opposite of what the download buttons do (see Critical #1) |
| Critical | About 6–12 download buttons go to a domain that looks like a different app's (see the list in the action plan) |
| High | No named author or legal reviewer on YMYL pages. The byline is "Editorial Desk" |
| High | The privacy policy still describes the consent banner, which commit `ba8dfec` removed |
| High | App pages are heavily templated: a median 40% of each is boilerplate, and 78 page pairs are at least 50% similar |
| High | The guides are thin at 422–974 words |
| High | No pages cover withdrawal problems, login safety or "new Yono games" searches |
| Medium | 56 app pages show raw Google-autocomplete keyword lists |
| Medium | A green "Website confirmed" badge next to the Download button reads like an endorsement |
| Medium | "Related apps" links follow alphabetical order, so a few apps get 42–62 inbound links and most get 3 |

## On-page SEO (66)

**What works:** all 87 titles and meta descriptions are unique, and every page has exactly one H1.

- On all 62 app pages the H1 is just the app name (e.g. "Yono Rummy"), with no modifier such as "APK download, legality & risks".
- 26 pages jump from H1 straight to H3, and most sections on app pages are styled text rather than real headings.
- 40 of 62 app meta descriptions start with the same "{App} is searched as/for…" pattern.
- 2 category meta descriptions are cut off mid-sentence.
- The homepage H1 renders unstyled at 16px (the curly-quote bug).

## Schema (80)

**What works:** 0 parse errors across 87 pages, consistent `@id`s, Organization and WebSite on every page, BreadcrumbList on 84 pages, and Article on the guides. There are no fake ratings: app pages are WebPage with SoftwareApplication only under `mentions`.

- Medium: the Organization `logo` is a plain string, and there is no `sameAs` or `contactPoint`. The Organization `description` also claims "no downloads" (see Critical #1).
- Medium: the Article author is the Organization, and every article uses the same `og-default.png` image.
- Info: FAQPage is on 4 guides. It is valid, but Google retired FAQ rich results, so adding more brings no benefit.
- Low: the `/apps/` ItemList says 60 items but there are 62, the homepage has no WebPage node, `/apps/recent/` has no breadcrumb, and Article has no `@id`.

## Performance (55)

These are Lighthouse lab results for the homepage. There is no field (CrUX) data yet because the site is new.

| Metric | Mobile | Desktop |
|---|---|---|
| Lighthouse score | 47 | 100 |
| LCP (Largest Contentful Paint) | **8.5 s** ✗ | 0.3 s |
| TBT (Total Blocking Time) | 1,570 ms (INP at risk) | — |
| CLS (layout shift) | 0.071 | 0 |
| TTFB (server response) | 120–180 ms | |

Causes, in order of impact:
1. The 1.36 MB logo.
2. The broken hero markup.
3. Entrance animations delay the LCP text (827 ms render delay).
4. The 12-icon grid is rendered twice, at 64 px and 72 px, plus a 46 px strip.
5. GTM is 184 KB and takes about 465 ms of main-thread time; defer it to idle.
6. Infinite shimmer and pulse animations repaint continuously.

## Images (45)

- **Good:** the 60 app icons are WebP at 2–7 KB, all 984 `<img>` tags have width and height, and lazy loading is used.
- **Problems:** all 984 images have `alt=""`. That is fine for decorative duplicates, but the linked app icons and the logo need real alt text. `logo.png` is 1.36 MB and `icon-512.png` is 303 KB.

## AI search readiness (62)

**GEO 55:** citability 60, structure 68, authority 25, technical 85.

- Critical: the contradiction in Critical #1 makes the site's passages unsafe for AI systems to quote.
- High:
  - There is no `/llms.txt`.
  - No page directly answers "Is Yono Rummy safe?".
  - App pages have almost no H2 headings.
  - There is no named author and no `sameAs`.
- Medium: guide H2s are statements rather than questions, and the SBI guide lacks primary SBI/PIB sources.

**Agent readiness 78:** Lighthouse Agentic Browsing passes 2/2, and landmarks and labelled forms are good.

- No WebMCP `search_apps` tool, no Markdown delivery, and no robots.txt Content-Signal.
- The 36 download buttons on the homepage are all labelled "Download available", so AI agents can't tell them apart.

## Sitemap & architecture (84)

- **Good:** the sitemap is valid, and the 5 excluded pages are correctly noindexed (404, `/apps/recent/`, teen-patti category and 2 apps). Maximum click depth is 2, there are no orphan pages, and all 62 apps are linked from their category page.
- **High:** no `<lastmod>`. Use `lastChecked` from apps.json and `updated` from frontmatter.
- **Medium:** add an image sitemap for the app icons. The only blog post has a single inbound link. Add a reserved-slug guard against root-level route collisions.

## Search experience (52)

| Query | Fit |
|---|---|
| is yono rummy legal | ✓ The legal guide is the strongest page |
| all yono games | ~ Page type matches, but there is no comparison table and the title says "apps" |
| yono rummy / yono 777 / yono vip | ~ The profiles are only a partial match for these searches |
| yono rummy apk download | ✗ About 80% of results are APK-listing sites |
| new yono app 2026 | ✗ Results are dominated by SBI YONO 2.0. Target "new Yono games 2026" instead |
| yono withdrawal / login problem | ✗ No page exists; Trustpilot dominates these results |

Persona scores: cautious first-timer 66, bonus seeker 51, returning player needing withdrawal help 34.

## Visual / mobile (72)

- **Good:** no horizontal overflow, and the primary call to action is above the fold on the homepage and app pages.
- **Problems:**
  - Content is hidden until scroll (Critical #5).
  - The H1 is 16px.
  - Tap targets are under 44 px: 90 on `/apps/`, plus 36 px download icons, breadcrumbs and table-of-contents links.
  - On mobile, the sticky download bar and the tab bar together take 113 px of the 844 px screen and overlap by 1 px.

Screenshots: `screenshots/{home,app,apps,guide}-{desktop,mobile}-{fold,full}.png`

---

Specialist detail is in `findings/`: technical, content, schema, performance, geo, agentic, sitemap, sxo and visual.
