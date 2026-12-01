# QA report: 1 December 2026

## Automated checks (all passing on the final build)
| Check | Result |
|---|---|
| `astro check` (TypeScript, 43 files) | 0 errors, 0 warnings |
| Content schema (Zod) on 38 apps, 5 categories, 5 guides, 1 post | passes |
| `npm run validate:data` | 38 apps, 2 indexable, 0 errors |
| `npm run qa` over 64 built pages | **0 errors**: 23 indexable / 41 noindex. Every indexable page is in the sitemap, and no noindex page is. Self-canonicals correct. No duplicate titles or descriptions. One H1 per page. All JSON-LD parses. 2,951 internal links resolve. No APK, referral or promotional-domain links. |

## Lighthouse (mobile, simulated throttling, local preview server)
| Page | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/apps/` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| `/apps/yono-rummy/` | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/guides/is-yono-rummy-legal-in-india/` | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/categories/teen-patti/` | 100 | 100 | 100 | 66* | 0.8 s | 0 | 0 ms |

\* The SEO score drops because the page is intentionally `noindex` (no reviewed profile yet).
These are **lab** results from a local server. INP cannot be measured in the lab: TBT of 0 ms is the proxy. Field CWV must be confirmed in Search Console / CrUX after launch.

## Browser testing (Playwright, Chromium)
- No horizontal overflow on 14 page types at 360, 768 and 1280 px. A grid min-width bug on `/apps/` was found and fixed.
- Directory: search, category filter, all sort modes, "Best match" while searching, URL state round-trip (`?q=&cat=&sort=`), an invalid `?cat=` ignored, and clearing the search resets. The `<noscript>` note is present.
- Consent: with a test GTM ID, the banner shows, nothing loads before consent, and Accept pushes `consent update → granted` and loads gtm.js on the same page. "Change analytics choice" withdraws consent and shows the banner again.
- Analytics events observed in `dataLayer`: `app_profile_view`, `directory_search`, `category_select`.
- Zero console errors or warnings on the pages tested.

## Independent review
A separate review agent audited content accuracy, compliance, SEO, accessibility, security and functionality. Outcomes:

| Finding | Status |
|---|---|
| **Critical:** sources hyperlinked to pages offering APK downloads, codes and bonuses | **Fixed.** These source kinds now render as unlinked text. A QA guard blocks known domains. |
| **Critical:** Teen Patti Gold wrongly described as APK-only and real-money | **Fixed.** Re-verified on Google Play: Moonfrog, "THIS IS NOT A REAL MONEY GAME". Per-app real-money and APK claims removed from all unreviewed entries. Play namesakes recorded for Teen Patti Master, Rummy 91 and Boss Rummy. |
| Legal guide implied the ban began in 2025 | **Fixed.** The Act's commencement on 1 May 2026 (S.O. 1994(E), 22 April 2026) is now stated in the guide, blog and legal notice. |
| "Unverified" label contradicted the Yono Games findings; meta mentioned a non-existent Play listing | **Fixed.** Notice, meta and label definitions now depend on the data. |
| "Most-searched profiles" implied volume data | **Fixed** → "In-depth profiles" |
| Unsupported SBI non-affiliation claim; Play Protect contradiction; Teen Patti legal phrasing | **Fixed** |
| Consent update never applied on the same page | **Fixed** (`window.gtag`). Verified in the browser. |
| Directory sort and URL state bugs; no no-JS feedback | **Fixed.** Verified in the browser. |
| Thin indexed category pages; ItemList pointing to noindex URLs | **Fixed.** Categories are noindex until reviewed; ItemList lists reviewed profiles only. |
| Guide sources lacked access dates; some claims uncited | **Fixed.** `accessed` is required. Sources added for the draft rules and Act commencement, plus research observations. |
| A11y: focus ring contrast, input borders, removed outline, menu Escape, heading inside summary | **Fixed** |
| No way to withdraw consent (DPDP) | **Fixed** ("Change analytics choice" in the footer) |
| `'unsafe-inline'` in the CSP | **Kept.** Needed for Astro's inline scripts. Hashes are a documented follow-up. |
| Profile titles target "APK" queries | **Kept, deliberately.** People search "Yono Rummy APK". The page answers it with safety and legal information and offers no download. |
| Sitemap `<lastmod>` missing | **Open.** Low priority. |

## Not tested (requires owner action or the live site)
- Firefox and Safari/WebKit, and real iOS/Android devices. Only Chromium was available in this environment.
- Field Core Web Vitals (CrUX / Search Console), live GA4 data, and the GTM container configuration.
- Google Rich Results Test and the Schema.org validator against the live URLs.
- External link health. Third-party pages change, so re-check the sources on each 90-day review.
- Screen-reader pass with NVDA or TalkBack.
