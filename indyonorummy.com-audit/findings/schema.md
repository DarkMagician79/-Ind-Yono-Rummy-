# Schema / Structured Data Re-Audit: indyonorummy.com

Date: 2026-12-02. Method: curl of 13 live pages, JSON-LD parsed with Python, plus review of `src/lib/schema.ts`.
Sampled: home, /apps/, /categories/rummy/, /categories/teen-patti/, /yono-rummy/, /yono-slots/, /hi-rummy/, 3 guides (is-yono-rummy-safe, is-yono-rummy-legal-in-india, yono-withdrawal-problems), /new-yono-games/, 1 blog post, /about/.

**Score: 89 / 100** (previous run: 80 / 100, +9)

## Detection summary (sampled pages)
| Type | Where |
|---|---|
| Organization (logo = ImageObject) + WebSite/SearchAction | every page, in one @graph |
| WebPage | home (`/#page`), app profiles (`/{slug}/#page`) |
| BreadcrumbList | all except home |
| ItemList | /apps/ (60/60), /new-yono-games/ (60/60), /categories/rummy/ (24/24) |
| Article (with `@id` `<url>#article`) | 3 guides and 1 blog post |
| FAQPage | 3 sampled guides (5 or 6 questions each) |

Syntax: 0 parse errors, 1 JSON-LD block per page, `@context` is https://schema.org, all URLs absolute, dates ISO 8601, `<` escaped.

## Comparison with the previous run
| Previous finding | Status now |
|---|---|
| Logo was a bare string | Fixed. `ImageObject` with `@id` `/#logo`, url, contentUrl, 1254x1254 and caption. `image` references it. |
| No contactPoint or email | Fixed. `email` and `ContactPoint` (editorial) added. |
| Homepage had no WebPage | Fixed. `/#page` has isPartOf, about, primaryImageOfPage and dateModified. |
| Article had no `@id` | Fixed. `@id` is `<url>#article`. |
| ItemList count mismatch (60 vs 62) | Resolved. The sitemap has 85 URLs, 60 of them app profiles. The earlier "62" was a miscount. /apps/ lists 60 of 60 and `numberOfItems` matches the items. |
| Article author is an Organization | Still open. |
| Article `image` is the same `/og-default.png` everywhere | Still open. |
| No `sameAs` | Still open. Only add verified profiles. |
| /categories/teen-patti/ has no ItemList | Still open. |
| FAQPage on guides | Still Info only. |
| Article `isPartOf` and profile `about` is a bare Thing | Still open (low). |

## Validation per block
- **Organization**: pass. Has name, url, logo (ImageObject, at least 112px), email and contactPoint. `sameAs` is missing (recommended).
- **WebSite + SearchAction**: valid. It has no SERP value, because Google dropped the sitelinks searchbox. Harmless.
- **WebPage (home and profiles)**: pass. `@id` links to `/#website` and `/#org` all resolve. The home WebPage uses `primaryImageOfPage` pointing at `/#logo`, which resolves.
- **BreadcrumbList**: pass. It has position, name and absolute item.
- **ItemList**: pass for semantics. There is no Google rich result, because it is not a carousel type.
- **Article**: pass for required and recommended properties. It has headline (40 to 52 characters, under the 110 limit), description, dates, image, author, publisher and mainEntityOfPage. Weak E-E-A-T signals (see below).
- **FAQPage**: valid but obsolete (see below).

## Findings

### Critical / High
None.

### Medium
1. **Author is an Organization, not a Person.** All Articles use "IndYonoRummy Editorial Desk". This is valid and eligible, but these are YMYL-adjacent guides (legality, safety, withdrawals). A named Person author with a profile page (`/about/` or an author page), `jobTitle` and verified `sameAs` would help. Do not invent a name. Because `/about/` is the only target, consider a dedicated `/authors/<name>/` page with a Person `@id`.
2. **No `sameAs` on Organization.** This weakens entity disambiguation. Add verified social or Wikidata URLs only.
3. **Article image is the generic `/og-default.png` on every article.** Use a per-article 1200x630 image, or at least several images with different aspect ratios.

### Info
4. **FAQPage on guides (3 of 3 sampled).** Google retired FAQ rich results for all sites on 7 May 2026. The markup is valid and gives no SERP benefit. Any AI/GEO benefit is unconfirmed. It is harmless and can stay. Do not add it to more pages. If any guide shows real user questions and answers, use QAPage.

### Low
5. **/categories/teen-patti/ has no ItemList** while the other categories have one. Add it for consistency, or leave it out if the page is empty.
6. Article lacks `isPartOf` (`/#website`) and `about`. Profile WebPage `about` is an anonymous Thing. It could point at an `@id`.
7. `/new-yono-games/` has an ItemList but no WebPage node. `/apps/` and the category pages have none either. Consider using `webPageLd` (CollectionPage) on listing pages. The helper already exists in schema.ts.
8. The nested SoftwareApplication in `mentions` (seen on /yono-rummy/) is a mention only, with no ratings or offers. Keep it that way. Some profiles (e.g. /hi-rummy/, /yono-slots/) have no `mentions`, which is fine when there is no verified store listing.

## @id linking check
- `/#org` is referenced by WebSite.publisher, WebPage.about and Article.publisher, and is defined on every page.
- `/#website` is referenced by WebPage.isPartOf and is defined.
- `/#logo` is referenced by Organization.image and the home WebPage.primaryImageOfPage, and is defined.
- Article `#article` and WebPage `#page` ids are unique per page. No dangling references found.

## Rich-result eligibility
| Feature | Eligible? |
|---|---|
| Breadcrumb | Yes |
| Organization / logo knowledge panel | Yes (add `sameAs` to strengthen it) |
| Article (Top stories and similar) | Yes, with weak author signals |
| FAQ | No (retired 7 May 2026) |
| Sitelinks searchbox | No (retired) |
| Software app / Review / Product snippets | Not claimed, correctly. No fake ratings or offers. |

## Score breakdown
Syntax and validity 25/25. Required properties 20/20. @id linking 14/15. Rich-result eligibility and honesty 15/15. Entity and E-E-A-T completeness (Person author, sameAs, per-article image) 8/15. Consistency and coverage (teen-patti ItemList, listing WebPages) 7/10.
Total 89/100.

## Suggested fixes
Person author (replace the Organization author only if a real person exists):
```json
"author": { "@type": "Person", "@id": "https://indyonorummy.com/about/#author", "name": "REAL AUTHOR NAME", "url": "https://indyonorummy.com/about/", "jobTitle": "Editor" }
```
Article additions: `"isPartOf": {"@id": "https://indyonorummy.com/#website"}` and a per-article `image`.
Do not add: HowTo, SoftwareApplication with aggregateRating or offers, Review/AggregateRating without genuine first-party reviews.
