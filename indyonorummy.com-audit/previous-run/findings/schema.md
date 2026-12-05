# Schema / Structured Data Audit: indyonorummy.com

Method: scripted extraction of all `application/ld+json` blocks in `dist/` (87 HTML pages). Source reviewed: `src/lib/schema.ts`, `src/layouts/Base.astro`.

**Score: 80 / 100**

## Detection summary
| Type | Count | Pages |
|---|---|---|
| Organization | 87 | every page (in @graph) |
| WebSite + SearchAction | 87 | every page |
| BreadcrumbList | 84 | all except 404, home, /apps/recent/ |
| WebPage (+ nested SoftwareApplication in `mentions`) | 62 | app profiles |
| ItemList | 5 | /apps/, 4 of 5 category pages (teen-patti has none) |
| Article | 5 | 4 guides + 1 blog post |
| FAQPage | 4 | 4 guides |

JSON-LD syntax: 0 parse errors. Context is https://schema.org, all URLs absolute, dates ISO 8601. @id values are consistent: `/#org` and `/#website` are referenced by `publisher` and `isPartOf`, and each profile has `/{slug}/#page`. The Article node has no @id of its own.

## What works
- Valid, consistent @graph with stable @ids, `<` escaped.
- No fake ratings, offers or review markup. `appProfileLd` states "No ratings, offers or download URLs, by policy". This is the right call.
- App profiles use WebPage and do not claim SoftwareApplication rich results. The SoftwareApplication is nested under `mentions` only, so it is not eligible for a rich result. That avoids a missing aggregateRating/offers warning and a spam risk.
- BreadcrumbList is correct (position, name, absolute item) on all content pages.
- Article has headline, description, datePublished, dateModified, image, author and publisher.
- WebSite SearchAction is valid, and `/apps/?q=` does work. `apps/index.astro` reads `params.get('q')` at line 142 and runs a client-side Fuse.js search. The sitelinks searchbox is no longer shown by Google, so this is harmless but has no SERP value.

## Findings

### Medium
1. **Organization logo is not logo-eligible.** `logo` is `/logo.png` at 1254x1254 (square, which is fine). It is a bare string. Google prefers an ImageObject, and the file must be at least 112x112 and crawlable. There is no `sameAs`, `email` or `contactPoint`. Entity disambiguation is weak. If real social profiles or a Wikidata entry exist, add them. Do not invent any.
2. **Article author is an Organization** ("IndYonoRummy Editorial Desk"). That is valid. For YMYL-adjacent legal content (legality of gambling apps), a named Person author with credentials helps E-E-A-T. Article `image` is the same `/og-default.png` for every article, so there is no per-article image. `headline` may exceed 110 characters on some pages, so check this.
3. **FAQPage on 4 guides (Info).** Google retired FAQ rich results for all sites on 7 May 2026. The markup is valid but has no SERP benefit, and any AI/GEO benefit is unconfirmed. It is harmless and can stay. Do not add more. Remove it if you want a leaner page.

### Low
4. **Homepage has no WebPage or ItemList node**, and `/categories/teen-patti/` has no ItemList while its siblings do. Add them for consistency.
5. **ItemList count mismatch.** /apps/ declares `numberOfItems: 60`, but there are 62 profile pages (WebPage count 62). Verify that all apps are listed or that the 2 omissions are intentional. ItemList also gets no Google rich result unless it is a carousel (which needs Recipe, Course, Movie or Restaurant pages), so this is for semantics only.
6. **Article node lacks `@id`** and `isPartOf`/`about` links. The profile WebPage `about` is a bare `Thing`. It could point to a SoftwareApplication `@id`.
7. **`/apps/recent/` and 404 have no breadcrumb.** 404 is fine; add a breadcrumb for /apps/recent/.
8. The nested SoftwareApplication in `mentions` has `url` pointing at a Google Play listing and `author` as the developer. This is acceptable as a "mention". Keep it free of aggregateRating and offers, because adding them without first-party data would be a spam/manual-action risk.

### Critical / High
None.

## Ready-to-use fixes

Organization (replace `orgLd`; fill `sameAs` only with verified profiles):
```json
{
  "@type": "Organization",
  "@id": "https://indyonorummy.com/#org",
  "name": "IndYonoRummy",
  "url": "https://indyonorummy.com/",
  "logo": {
    "@type": "ImageObject",
    "@id": "https://indyonorummy.com/#logo",
    "url": "https://indyonorummy.com/logo.png",
    "contentUrl": "https://indyonorummy.com/logo.png",
    "width": 1254,
    "height": 1254
  },
  "image": { "@id": "https://indyonorummy.com/#logo" },
  "sameAs": ["https://www.facebook.com/VERIFIED_PAGE"],
  "contactPoint": { "@type": "ContactPoint", "contactType": "customer support", "url": "https://indyonorummy.com/contact/" }
}
```

Article tweaks (in `articleLd`): add `"@id": "<url>#article"`, `"isPartOf": {"@id": "https://indyonorummy.com/#website"}`, a per-article `image` (1200x630), and optionally a Person author:
```json
"author": { "@type": "Person", "name": "REAL AUTHOR NAME", "url": "https://indyonorummy.com/about/", "sameAs": [] }
```

Homepage WebPage:
```json
{ "@type": "WebPage", "@id": "https://indyonorummy.com/#page", "url": "https://indyonorummy.com/", "name": "IndYonoRummy", "isPartOf": {"@id": "https://indyonorummy.com/#website"}, "about": {"@id": "https://indyonorummy.com/#org"} }
```

Do not add: HowTo, SoftwareApplication with aggregateRating/offers, Review or AggregateRating without genuine first-party reviews.
