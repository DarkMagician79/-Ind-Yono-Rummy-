# Action Plan: indyonorummy.com

The first audit (2 December 2026) scored **60/100**. The re-run after Phases 0–3 scored **76/100**; see [FULL-AUDIT-REPORT.md](FULL-AUDIT-REPORT.md). The first run is kept in [previous-run/](previous-run/).

## Phase 5: from the re-run (2 December 2026)

**Code: can be done now**
1. Reword `src/components/LegalNotice.astro` ("Downloads available…") and show it only on app profiles, not on guides or policy pages.
2. Remove "Download apps directly from each profile" from the homepage intro.
3. Rename the profile panel "Tips before you install" to "Before you install anything".
4. Fix `yono-withdrawal-problems.md:152`, which says "not connected to any app operator".
5. Move the count badge out of the profile H2s, and add a space between the H1 name and its subtitle.
6. Add an "Is there an official APK?" answer box under the profile H1.
7. Add an SBI YONO note at the top of the withdrawal guide.
8. Point the footer link to `/new-yono-games/` instead of `/apps/recent/`.
9. Remove the noindex `/categories/teen-patti/` from llms.txt and add one-line app descriptions.
10. Shorten the 20 titles that are over 60 characters and the 22 descriptions that are over 160.
11. Vary the 43 profile descriptions that start "{APP} is searched as…".
12. Lazy-load the homepage rail icons beyond the first row.
13. Add `/.well-known/security.txt`.

**Server and Cloudflare: the owner does these**
- Send HSTS only once. Remove either the Cloudflare setting or the seo.conf header.
- Turn off Cloudflare Scrape Shield → Email Address Obfuscation.
- Nginx: `location ~ ^/apps/(?!recent/?$)([^/]+)/?$ { return 301 /$1/; }` and `location = /index.html { return 301 /; }`.
- Purge Cloudflare, then check that `/_astro/*.js` returns `immutable`.
- Bing Webmaster Tools: import from GSC, submit the sitemap, and enable IndexNow.

**Owner decisions**
- Keep or remove the referral buttons. The re-run rates this the main remaining blocker for trust and for AI citation.
- Remove the 4 cross-brand buttons (jaiho-spin, ind-rummy, rummy77, top-rummy) and the 2 `*referral*` domains (yono-arcade, jaiho-arcade).
- Name an author or reviewer. Create social profiles for `sameAs`.

## Status (2 December 2026)

| Phase | Status | Commit |
|---|---|---|
| 0: Referral links | Option **A** chosen: links disclosed, `rel="sponsored nofollow"`, no download buttons in guides | `af805ad` |
| 1: Critical fixes | Done and deployed | `af805ad` |
| 2: High-impact | Done and deployed. Nginx rules are in `/www/server/panel/vhost/nginx/extension/indyonorummy.com/seo.conf` | `4cfd08b` |
| 3: Content & authority | Done and deployed: 2 new guides, 4 guides expanded, `/new-yono-games/` | `9db808d` |
| 4: Monitoring | Ongoing | — |

**Still open (needs the owner):**
- Named author or reviewer for the guides (item 11). This needs a real name and bio.
- Download URLs that point to a different app's domain (table below).
- Legal advice on the referral buttons. The site's own legal guide now says sharing referral links for real-money apps may count as advertising under s.6 of the 2025 Act.
- App screenshots for profiles (item 16).
- Request indexing in GSC for `/guides/is-yono-rummy-safe/`, `/guides/yono-withdrawal-problems/` and `/new-yono-games/`.

**Deliberately not done:**
- Small app icons keep `alt=""`, because the name is printed beside them.
- The 43 "is searched…" meta descriptions are unique, so they were not rewritten.
- The `/apps/` ItemList counts the 60 indexable apps on purpose.
- No CSP header, because GTM plus inline scripts would need `unsafe-inline`.

## Phase 0: Decision needed from the owner

**Download and referral links vs. the site's own statements.** Pick one option. You can't keep both the buttons and the current wording.

- **A. Keep the download buttons and disclose them honestly.**
  - Rewrite the Organization schema `description` in `src/lib/schema.ts`, plus the About, editorial policy, disclaimer, terms, legal guide, APK guide and footer, so they say the site contains referral download links and may earn from them.
  - Add `rel="sponsored nofollow noopener"` to every `data-nav="get-app"` link.
  - Remove "Download" buttons from the legal and safety guides.
  - Get legal advice first. The site's own legal guide says the 2025 Act penalises advertising and facilitating real-money games.
- **B. Remove the referral buttons.** The site becomes an information-only directory that matches its current wording. This is the safest option for trust and for AI citation.

**Check these download URLs.** Each one points to a domain that looks like a different app's:

| Profile | Current download domain |
|---|---|
| /jaiho-spin/ | rummyzip9.com |
| /ind-rummy/ | slots-win.com |
| /rummy77/ | mahagames-a.com |
| /top-rummy/ | spinrummy.now |
| /yono-games/ | youonogamelotto.com |
| /yono-vip/ | uonovipfast.com (the page names yonovip.com as the app's site) |
| /teen-patti-master/, /teen-patti-gold/, /money-rummy/, /spin-lucky/, /yes-spin/ | 101zvip4.com |

## Phase 1: Critical fixes (this week)

1. **Curly quotes in the hero.** In [src/pages/index.astro:34-37](../src/pages/index.astro#L34-L37), replace `”` with `"` in the attributes.
2. **Logo weight.** Generate `public/logo-76.webp` (about 3 KB) and use it in `Header.astro` and `Footer.astro`. Keep `logo.png` for schema and OG images, and compress `icon-512.png`.
3. **Nginx redirect for /apps/recent/.**
   ```nginx
   location ~ ^/apps/(?!recent/)([^/]+)/$ { return 301 /$1/; }
   ```
4. **Hidden-until-scroll content.**
   - Render the real counts in the HTML: change `>0<` to `>{apps.length}<` and let the animation count from 0 only in JS.
   - Remove the entrance animation from the hero H1, intro text and logo grid.
   - Add a 1.5 s fallback that adds `anim-bounce` to any `.stagger` child that hasn't been revealed yet.
5. **Privacy policy.** Remove the consent-banner text and state that GA/GTM loads on every visit.

## Phase 2: High-impact improvements (weeks 2–3)

6. **Nginx server block.** Add a www→apex redirect, security headers and cache rules:
   ```nginx
   if ($host = www.indyonorummy.com) { return 301 https://indyonorummy.com$request_uri; }
   add_header X-Content-Type-Options "nosniff" always;
   add_header X-Frame-Options "SAMEORIGIN" always;
   add_header Referrer-Policy "strict-origin-when-cross-origin" always;
   add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
   location /_astro/ { expires 1y; add_header Cache-Control "public, immutable"; }
   location ~* \.(webp|svg|ico|xml|webmanifest)$ { expires 30d; }
   ```
7. **Sitemap `lastmod`.** Use `lastChecked` from apps.json and `updated` from frontmatter in `astro.config` `sitemap({ serialize })`.
8. **Defer GTM.** Load GTM on `requestIdleCallback` or the first interaction instead of at parse time.
9. **Remove the duplicated hero icon grid.** Render one grid instead of 64 px + 72 px + 46 px copies.
10. **App page headings.**
    - Change the H1 to "{App}: APK, Legality & Risks (2026)".
    - Turn the section labels into real `<h2>`s.
    - Vary the meta descriptions away from the repeated "{App} is searched as…" pattern.
11. **Named author.** Add a named author or reviewer with a bio page to the guides, as a `Person` author in Article schema.
12. **`/llms.txt`.** Add one listing the guides, `/apps/` and the policies.
13. **Alt text.** Use the app name for linked app icons and the logo; keep `alt=""` for decorative duplicates.

## Phase 3: Content and authority (month 2)

14. Write new pages: "Is Yono Rummy safe?", "Yono withdrawal problems: what to do", and "New Yono games (monthly)".
15. Expand the guides from 422–974 words to 1,500 or more, use question-style H2s, and add primary SBI/PIB sources to the SBI guide.
16. Cut the boilerplate on app pages: replace the raw autocomplete lists with unique notes and add screenshots.
17. Rewrite "Website confirmed" as "Domain checked", so it doesn't read as an endorsement.
18. Link related apps by category or similarity instead of alphabetically, and add more inbound links to the legal guide.
19. Schema: change the Organization `logo` to an ImageObject, add `sameAs` once social profiles exist, add a homepage WebPage node, and fix the ItemList count (60 vs 62).
20. Make tap targets at least 44 px on the `/apps/` filters, the download icons, breadcrumbs and table-of-contents links.

## Phase 4: Monitoring (ongoing)

- In GSC, track the indexed count (82 submitted) and Core Web Vitals once field data appears, about 28 days after traffic starts.
- Re-run Lighthouse mobile after Phase 1. Targets: LCP under 2.5 s and TBT under 300 ms.
- Re-run this audit monthly.
