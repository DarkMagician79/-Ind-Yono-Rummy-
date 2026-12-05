# Sitemap Re-audit: indyonorummy.com (2026-12-02)

Score: 92/100 (previous run: 84/100, +8). The sitemap is valid and clean. Every listed URL returns 200, is indexable and has a self-matching canonical. lastmod is now present on most URLs. The remaining deductions are minor.

## Validation summary
| Check | Result |
|---|---|
| sitemap-index.xml returns 200 and is well-formed, with one child (sitemap-0.xml) | Pass |
| URL count | Pass: 85 (was 82). +3 are /guides/is-yono-rummy-safe/, /guides/yono-withdrawal-problems/ and /new-yono-games/. The limit is 50k, so there is plenty of headroom. |
| Every listed URL returns 200 (live fetch of all 85) | Pass: 85/85 are 200, with no redirects |
| Indexable (robots meta) | Pass: all 85 carry `index, follow, max-image-preview:large, max-snippet:-1` and none has noindex |
| Canonical equals the sitemap URL (trailing slash form) | Pass: 85/85 match |
| Noindex app pages excluded | Pass: see below |
| robots.txt references the sitemap | Pass: `Sitemap: https://indyonorummy.com/sitemap-index.xml`. Also `Allow: /` and `Disallow: /404/`. |
| lastmod format | Pass: ISO 8601 / W3C datetime (`2026-12-01T00:00:00.000Z`) |
| lastmod accuracy | Pass, with caveats (see M1) |
| priority / changefreq | Pass: none emitted |
| Built pages vs sitemap (dist) | Pass: 89 built pages = 85 listed + 4 intentional noindex. 0 extras and 0 missing. |
| New pages in sitemap | Pass: all 3 are present, return 200 and are indexable |

## Noindex exclusion (dist robots meta vs sitemap)
The 4 built pages with `noindex, follow` are all absent from the sitemap:
- /apps/recent/
- /categories/teen-patti/
- /teen-patti-gold/
- /teen-patti-master/

/404.html is also excluded. No other built page is excluded. The exclusion follows the source filter in astro.config.mjs, which uses the indexable flags in apps.json and the reviewed-category logic. No leakage.

## lastmod review
The astro.config.mjs `serialize` hook (lines 17-55) takes lastmod from content dates only and states that it never uses build time.
- App profiles use `lastChecked`, which is 2026-12-01.
- Guides and blog posts use `updated`. The five guides using 2026-12-02 match their frontmatter. The two new guides have `published` and `updated` of 2026-12-02.
- Hubs (/guides/, /blog/, /apps/, /categories/, category pages) take their newest child's date. This is a sound approach.
- /new-yono-games/ takes the newest `addedOn` (2026-12-01), which fits a "newest apps" page.
- / takes the newest date overall (2026-12-02).
- The index file lastmod is 2026-12-02.

No future dates, no malformed values and no fake variation.

## Findings

### Medium
**M1. Reduced differentiation, and one weak spot.** About 72 URLs share 2026-12-01 and 8 share 2026-12-02. This is honest, because everything was last touched on those dates. Google can still treat uniform dates as low signal until real edits spread them. Do not fake variation. Only bump `lastChecked` or `updated` on real content changes.
Possible inaccuracy: the "home = newest anywhere" rule means / changes whenever any guide changes. That is acceptable, but home lastmod should only count if the home page content (featured links, new-app list) changes too.

### Low
**L1. 7 static pages have no lastmod:** /about/, /contact/, /terms/, /privacy-policy/, /disclaimer/, /editorial-policy/, /responsible-gaming/ and /verification-policy/ (8 URLs in total). Omitting lastmod is acceptable. Better still, add a real "last reviewed" date constant for the legal and policy pages. They display or imply review dates, and E-E-A-T pages benefit from a visible, matching date.
**L2. Image namespace declared with no image entries** (unchanged from the previous run). 60 of 62 apps have icons. The value is modest, so this is optional.
**L3. Filter logic is duplicated** between astro.config.mjs and the page templates (unchanged). Add a post-build check that compares the noindex pages in dist with the sitemap. This is a cheap guard, and today's output proves they agree.
**L4. Unused namespaces** (news, video, xhtml) are declared by the Astro sitemap integration. They are harmless.

### Carried forward from the previous run (not re-tested in this scope)
- Reserved-slug collision guard for root-level app slugs (the previous M3). The new /new-yono-games/ is another static root route, which raises the collision surface. Confirm that no app id equals `new-yono-games`. Today there is no collision, because the sitemap shows 85 unique URLs and all return the expected page.
- Blog post inbound links (the previous M2). Not re-checked here.

## Missing important pages
None. Every indexable built page is listed. /rss.xml and /llms.txt are non-HTML resources and are correctly not listed.

## Comparison with the previous run
| Item | Previous (84) | Now (92) |
|---|---|---|
| URLs listed | 82 | 85 |
| lastmod | Missing on all URLs (High) | Present on 77 of 85, valid format, derived from real dates (resolved) |
| Noindex leakage | 0 | 0 |
| robots.txt Sitemap line | Pass | Pass |
| All URLs 200 and canonical match | Pass (built check) | Pass (live check, 85/85) |
| New pages | n/a | 3 added, all valid |
| Image entries | Not present | Not present (unchanged) |
| Duplicated filter logic | Open | Open |

Remaining deductions: -3 for lastmod coverage and low differentiation (M1, L1), -3 for the duplicated filter logic with no automated guard (L3), and -2 for the unused image extension and the unverified slug guard.

## Priority actions
1. Add a post-build script that asserts (sitemap URLs) = (indexable built pages), with 0 noindex pages in the sitemap (L3).
2. Add real review dates for the 8 static policy pages and feed them into lastmod (L1).
3. Add a reserved-slug build guard (carried forward).
4. Keep lastmod bumps tied to real edits (M1).
