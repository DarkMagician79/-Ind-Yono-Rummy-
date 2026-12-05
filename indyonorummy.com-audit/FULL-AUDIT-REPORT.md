# SEO Audit (re-run): indyonorummy.com

**Date:** 2 December 2026, after Phases 0–3 went live
**Scope:**
- all 89 built pages (85 in the sitemap, 4 noindex)
- checked against the live site with curl, Lighthouse 13.6 (mobile), Playwright, and 11 live searches

**Baseline:** the morning run, which scored 60/100. It is saved in [previous-run/](previous-run/FULL-AUDIT-REPORT.md).

**Business type:** an independent directory of India's "Yono" rummy, slots and teen patti apps. The content is gambling-adjacent YMYL, and app pages carry disclosed referral download links.

## SEO Health Score: 76 / 100 (was 60)

| Category | Before | Now | Weight | Weighted |
|---|---|---|---|---|
| Technical SEO | 72 | **89** | 22% | 19.6 |
| Content Quality | 38 | **52** | 23% | 12.0 |
| On-Page SEO | 66 | **80** | 20% | 16.0 |
| Schema / Structured Data | 80 | **89** | 10% | 8.9 |
| Performance (CWV) | 55 | **92** | 10% | 9.2 |
| AI Search Readiness (GEO 65, agent readiness 86) | 62 | **74** | 10% | 7.4 |
| Images | 45 | **65** | 5% | 3.3 |
| **Total** | **59.7** | | | **76.3** |

These are reported but not weighted:
- Search experience (SXO): 52 → **63**
- Visual and mobile: 72 → **84**
- Sitemap: 84 → **92**

The technical and performance work landed. Mobile Lighthouse went from 47 to about 98–100: LCP fell from 8.5 s to 1.1 s and TBT from 1,570 ms to 30–40 ms.

What holds the score back now is **content trust**. The referral buttons are disclosed, but the site still earns from apps its own guides call unsafe and possibly illegal to promote. A leftover "Downloads available" banner also appears on 78 pages, including the safety guides.

---

## What was fixed (verified live)

**Technical**
- www→apex 301 in a single hop.
- `/apps/recent/` returns 200 (noindex).
- `/apps/<slug>/` 301s to `/<slug>/`.
- Real 404 status for unknown URLs.
- 0 broken internal links across 96 unique hrefs.

**Headers and caching**
- nosniff, X-Frame-Options, Referrer-Policy and Permissions-Policy are served.
- `/_astro/*.css` is cached for 1 year, immutable.

**Sitemap**
- 85 URLs, all 200, indexable and self-canonical.
- lastmod comes from real content dates on 77 URLs.
- The noindex pages are excluded.

**Performance**
- The logo is now 4 KB (was 1.36 MB).
- The duplicate hero grid is gone. CLS is about 0.01.
- GTM no longer blocks FCP or LCP.

**Schema**
- The logo is an ImageObject.
- There is a homepage WebPage node.
- Article nodes have `@id`.
- The ItemList counts are correct (60/60).

**Content**
- Referral disclosure appears on every button and policy page, and 686 links carry `rel="sponsored nofollow"`.
- The privacy policy matches what the site does.
- The guides run 1,535–2,248 words each, with 6–10 primary sources apiece.
- Near-duplicate profile pairs fell from 78 to 14.

**AI and agents**
- llms.txt is live.
- Content-Signal is set.
- Lighthouse Agentic Browsing is 3/3.
- All AI crawlers get a 200 through Cloudflare.

**Visual**
- The H1 renders at 31–42 px.
- The counters show real numbers.
- No horizontal overflow.
- The sticky CTA does not overlap other content.

---

## Top 5 issues now

1. **The referral buttons conflict with the site's own advice** (Critical, needs the owner). *(Content, SXO, GEO)*
   - `/guides/is-yono-rummy-safe/` says "We would not deposit money… do not install". It then links to `/yono-rummy/`, which has a referral button to `yonorummy065.com`.
   - The legal guide (line 97) says sharing referral links may count as advertising under s.6 of the 2025 Act.
   - Disclosure fixed the deception, but not the trust and legal problem.
   - This is the main thing stopping Google AI Overviews and Copilot from citing the site.
2. **Leftover "Downloads available" copy on 78 pages** (High, fixable in code).
   - The shared `LegalNotice` component says "Downloads available. Get the app directly from each profile page."
   - It shows on the APK, safety and withdrawal guides and the disclaimer, which contradicts those pages.
   - The homepage intro says "Download apps directly from each profile".
   - The profile panel is titled "…Tips before you install".
   - `yono-withdrawal-problems.md:152` says the site "is not connected to any app operator", which contradicts the referral disclosure.
3. **The buttons go to domains the profile never checked** (Critical, needs the owner).
   - None of the 53 buttons opens the domain the page names or checked, and the destination is never shown.
   - Four buttons point to another brand's domain:
     - jaiho-spin → rummyzip9.com
     - ind-rummy → slots-win.com
     - rummy77 → mahagames-a.com
     - top-rummy → spinrummy.now
   - Two go to domains with "referral" in the name: yono-arcade → yonoreferral1.com and jaiho-arcade → jaihoreferral8.com.
   - The button text says "Opens the operator's download site" even where the profile says the operator can't be identified.
4. **No named author or reviewer** (High, needs the owner). Every Article author is an Organization, which is weak E-E-A-T for YMYL legal and money content.
5. **The site is not in Bing, and it has no off-site entity signals** (High). *(GEO)*
   - A `site:` search on Bing returns nothing, and there is no IndexNow key. ChatGPT Search and Copilot depend on Bing's index.
   - There are no `sameAs` profiles and no brand mentions found anywhere.

## Top quick wins

1. **Reword `LegalNotice`, the homepage intro and the "Tips before you install" title** (15 min). Remove the "Downloads available" banner from guides and policy pages.
2. **Turn off Cloudflare email obfuscation.** It is under Scrape Shield → Email Address Obfuscation. Crawlers currently see "[email protected]" on /about/ and in the SBI guide's phishing-report FAQ answer.
3. **Fix the heading text in extracted output** (10 min). Move the count badge out of the H2, which currently reads "What we found about Yono Rummy7". Add a space in the H1 so it doesn't read "Yono RummyApp download".
4. **Send HSTS once.** It currently arrives twice, from Cloudflare and Nginx. Remove one source.
5. **Make the Nginx `/apps/` redirect accept a missing slash.** `^/apps/(?!recent/?$)([^/]+)/?$`, so `/apps/101z` no longer 404s.
6. **Set up Bing Webmaster Tools and IndexNow.** Import the site from GSC and submit the sitemap.
7. **Purge the Cloudflare cache, then recheck `/_astro/*.js`.** It still showed `max-age=43200` from an older cached copy (the CSS is already immutable).

---

## Technical SEO: 89

Full detail: [findings/technical.md](findings/technical.md).

| Severity | Issue | Fix |
|---|---|---|
| High | HSTS header sent twice | Keep one: either Cloudflare (SSL/TLS → Edge Certificates) or the `add_header` in seo.conf. |
| High | `/apps/<slug>` without a slash returns 404 | `location ~ ^/apps/(?!recent/?$)([^/]+)/?$ { return 301 /$1/; }` |
| Medium | `/_astro/*.js` served with `max-age=43200` (Cloudflare HIT) | Purge Cloudflare, then recheck. The CSS is already immutable. |
| Medium | HTML has no Cache-Control; Cloudflare never caches it | Optional: a Cloudflare cache rule for HTML with a short edge TTL, purged on each deploy. |
| Medium | Redirect chains: `https://www…/yono-rummy` takes 2 hops, `http://www` takes 3 | Redirect www straight to the final URL with a slash, or accept it. |
| Medium | `/index.html` returns 200 as a duplicate of `/` | `location = /index.html { return 301 /; }` |
| Medium | No CSP or COOP header | Deliberately skipped (GTM + inline scripts). |
| Low | Sitemaps and RSS served as `text/xml`; the 404 page has a `/404/` canonical; the footer links to noindex `/apps/recent/` | Point the footer to `/new-yono-games/`. |

## Content Quality: 52

Full detail: [findings/content.md](findings/content.md).

**E-E-A-T composite:** about 39 (was 34).

**Improved:**
- The six guides run 1,535–2,248 words, with Flesch reading ease 53–73.
- Question H2s have answer-first paragraphs.
- Near-duplicate profile pairs fell from 78 to 14.

**Open:**
- Issues 1–4 above.
- 58 of 62 profile intros share the pattern "{APP} is a {category} app in the 'Yono' family", and up to 52% of each profile is boilerplate.
- Raw autocomplete lists are still shown on profiles.
- Thin hub pages: homepage 218 words, rummy category 143, blog post 351.
- `/new-yono-games/` shows all 60 apps as added on 1 Dec 2026 (the launch date), so it doesn't show real "first seen" history yet.
- The withdrawal guide cites unnamed "legal commentators" and has no sourced statistic.
- The privacy policy refers to an internal file (`docs/analytics.md`) and gives no data-retention period.

## On-Page SEO: 80

My scan of `dist/`:
- Titles and meta descriptions:
  - 0 duplicate titles and 0 duplicate meta descriptions.
  - 20 titles are over 60 characters, mostly because of the ` | IndYonoRummy` suffix. The longest is `/guides/rummy-vs-teen-patti/` at 84.
  - 22 descriptions are over 160 characters. No description is under 110.
  - 43 of 62 profile descriptions still open "{APP} is searched as…".
- Headings: every page has exactly one H1, and profile sections are now real H2s.

## Schema: 89

Full detail: [findings/schema.md](findings/schema.md).
- No parse errors, and every `@id` resolves.
- BreadcrumbList is rich-result eligible.
- **Open:**
  - The author is an Organization, not a Person.
  - No `sameAs`.
  - Every Article uses the same `og-default.png`.
  - FAQPage is still present. It is valid, but Google no longer shows it as a rich result, so don't add more.
  - `/categories/teen-patti/` has no ItemList.

## Performance: 92

Full detail: [findings/performance.md](findings/performance.md).

| Page (mobile, lab) | Score | LCP | TBT | CLS |
|---|---|---|---|---|
| Home (before) | 47 | 8.5 s | 1,570 ms | 0.071 |
| Home (now, median of 4) | 100 | 1.1 s | 30–40 ms | 0.01–0.02 |
| /yono-rummy/ | 97–100 | 0.9–1.0 s | 70–190 ms | 0 |
| /guides/is-yono-rummy-safe/ | 98–100 | 0.9–1.0 s | 50–80 ms | 0 |

There was one cold run at 73, with TBT 1,350 ms, when GTM (about 180 KiB) executed inside the measurement window. If field INP is poor, move GTM to first interaction only.

There is no CrUX field data yet.

## AI Search Readiness: 74

Full detail: [findings/geo.md](findings/geo.md) and [findings/agentic.md](findings/agentic.md).

**GEO 65** (was 55). Per platform, from before to now:

| Platform | Before | Now |
|---|---|---|
| Google AI Overviews | 30 | 38 |
| ChatGPT | 40 | 48 |
| Perplexity | 50 | 62 |
| Copilot | 35 | 42 |

**What works:**
- 37 of 47 guide H2s are questions, each with a 26–53-word direct answer.
- The guides include original stats.

**Open:**
- Bing indexing.
- Authorship and `sameAs`.
- Cloudflare email obfuscation.
- The llms.txt app entries have no descriptions, and it lists the noindex `/categories/teen-patti/`.
- No original images or video.

**Agent readiness 86** (was 78), with Lighthouse Agentic Browsing at 3/3.

**Open:**
- No Markdown delivery.
- No `/.well-known/security.txt`.
- Content-Signal has no `ai-train` value.
- No WebMCP on the search form. It is an optional draft standard.

## Images: 65

**Fixed:** the logo is 4 KB, `icon-512.png` is about 60 KB, and the app icons are WebP.

The 739 icons with a bare `alt` count as empty alt. They are correctly decorative, because the name or aria-label sits beside them.

**Open:**
- No app screenshots.
- No per-guide OG images.
- The homepage loads its 68 px rail icons eagerly. Only the first row needs `loading="eager"`.

## Search experience (SXO): 63

Full detail: [findings/sxo.md](findings/sxo.md).

Persona scores:

| Persona | Before | Now |
|---|---|---|
| Withdrawal help | 34 | 82 |
| First-timer | 66 | 80 |
| SBI-confused | — | 63 |
| New-games browser | — | 60 |
| Bonus seeker | 51 | 55 |
| APK seeker | — | 46 |

**Still mismatched:**
- "<app> apk" searches: about 80% of results are APK download listings. Add an "Is there an official APK?" answer box under the profile H1.
- "yono withdrawal problem": about 35% of results are about SBI's YONO app. Add a "Using SBI YONO? This guide isn't about that…" note at the top.

## Visual and mobile: 84

Full detail: [findings/visual.md](findings/visual.md). Screenshots are in `screenshots/rerun-*.png`.

**Open:**
- Inline links are 16–20 px tall, and the desktop nav is 36 px, so tap targets are below the 44 px minimum.
- Text is 11–12.5 px in places.
- The stagger content flashes blank for about 1.5 s on mobile.
- The homepage's referral notice is below the fold on mobile.
