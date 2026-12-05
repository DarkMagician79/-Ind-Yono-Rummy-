# Technical SEO re-audit: indyonorummy.com (2026-12-02, after fixes)

Method: curl against the live site. I fetched all 85 sitemap URLs plus 4 noindex pages, the 404 page, /llms.txt, /rss.xml and the redirect cases. I also crawled every unique internal href (96) and checked each for status. The Python claude-seo runtime was not used.

**Technical score: 89/100** (previous run: 72)

| Category | Status |
|---|---|
| Crawlability | Pass |
| Indexability | Pass |
| Security headers | Partial (duplicate HSTS, no CSP, XFO SAMEORIGIN) |
| URL structure and redirects | Partial (non-slash and /apps/ edge cases) |
| Mobile | Pass |
| Core Web Vitals (source) | Pass, with caching gaps |
| Structured data | Pass (JSON-LD on every page sampled, 85 of 85 plus the 404 page) |
| JS rendering | Pass (static Astro HTML, no CSR dependency) |
| IndexNow | Not checked (no key file in scope) |

## Fixed since the previous run (verified live)
- **www to apex.** `http://www.indyonorummy.com/` goes 301 to `https://indyonorummy.com/` in one hop. `https://www.../apps/` goes 301 to the apex `/apps/`. The www host no longer serves content. Previously it returned 200.
- **/apps/recent/.** It now returns 200 with `noindex, follow`. The footer link no longer leads to a 301 then 404.
- **Security headers (partial).** `x-content-type-options: nosniff`, `x-frame-options: SAMEORIGIN`, `referrer-policy: strict-origin-when-cross-origin` and `permissions-policy` are now served. See H1 and M1 for what is left.
- **/_astro/ cache (partial).** The hashed CSS returns `Cache-Control: public, max-age=31536000, immutable`. See M2.
- **Sitemap lastmod.** sitemap-index.xml carries `2026-12-02`. sitemap-0.xml has 85 URLs, all with lastmod: 69 on 2026-12-01 and 8 on 2026-12-02. The previous run found no lastmod.
- **Sitemap content.** Every sitemap URL returns 200, is indexable, and has a self-referencing canonical. No noindex page is in the sitemap. The new count is 85, up from 82, because the new guides were added.
- **logo-76.webp.** It returns 200 as `image/webp` (3,986 bytes) and is used on the home page with `fetchpriority=high` and explicit dimensions.
- **GTM.** It is injected by script only (`gtm.js?id=` built in JS). There is no `<script src>` tag in the head and no render-blocking preload.
- **llms.txt.** It returns 200 as `text/plain`, 6.5 KB.
- **robots.txt.** It is valid, with `Content-Signal: search=yes, ai-input=yes`, `Allow: /`, `Disallow: /404/` and the sitemap-index declaration. The sitemap URL is reachable. HTTP/1.1 200, `max-age=14400`.

## Verified OK
- 85 of 85 sitemap URLs return 200. Each has one h1, a viewport meta (`width=device-width, initial-scale=1, viewport-fit=cover`), `lang="en-IN"`, a canonical on the https apex with a trailing slash, and `index, follow, max-image-preview:large, max-snippet:-1`.
- The four noindex pages (`/apps/recent/`, `/teen-patti-gold/`, `/teen-patti-master/`, `/categories/teen-patti/`) return 200 with `noindex, follow` and are not in the sitemap. The 404 page is also noindex.
- The 404 page returns a real 404 with an h1 ("We couldn't find that page") and a title.
- `http://indyonorummy.com/` goes 301 to https in a single hop. `/apps` goes 301 to `/apps/`. `/yono-rummy` goes 301 to `/yono-rummy/`.
- `/apps/101z/` goes 301 to `/101z/`, which returns 200.
- Internal link crawl: 96 unique internal hrefs, 0 broken. The only 404 is `/cdn-cgi/l/email-protection` (Cloudflare email obfuscation placeholder, harmless).
- All images in the home HTML have width and height. The hero logo is eager and high priority.
- Brotli on HTML and JS.

## Open issues

### Critical
None.

### High
**H1. HSTS is sent twice on almost every response.**
- Evidence: `curl -sI https://indyonorummy.com/` shows two identical `strict-transport-security: max-age=31536000` lines. The duplicate also appears on 301s, on /sitemap-index.xml and on www. The 404 response carries only one.
- Cause: one copy is probably from Cloudflare's HSTS setting and the other from an Nginx `add_header`.
- Browsers tolerate it, but it is invalid per RFC 6797 section 8.1, which says to ignore all but the first, and it signals a double-configured stack.
- Fix: remove one source. Keep it in Cloudflare (SSL/TLS, Edge Certificates, HSTS) or in Nginx, not both.
- While there, raise the value to `max-age=63072000; includeSubDomains; preload`, which matches the intended `_headers` file. Only do this once every subdomain is HTTPS.

**H2. Non-slash URLs under /apps/ 404 instead of redirecting.**
- Evidence:
  - `https://indyonorummy.com/apps/101z` returns **404**. With the slash it returns 301 to `/101z/`.
  - `http://indyonorummy.com/apps/101z` goes 301 to https `/apps/101z`, then 404.
- The `/apps/{slug}/` rule requires the trailing slash, and the slash-adding rule does not run first.
- Impact: old external links without the slash are lost.
- Fix: make the regex slash-optional: `rewrite ^/apps/(?!recent/?$)([^/]+)/?$ /$1/ permanent;`.

### Medium
**M1. Security header gaps.**
- No `Content-Security-Policy` is sent. No `Cross-Origin-Opener-Policy` either.
- `x-frame-options` is SAMEORIGIN, but the intended policy was DENY. SAMEORIGIN is acceptable.
- The 404 response is missing `permissions-policy`. Nginx `add_header` in an `error_page` location does not inherit. Add `always` and repeat the headers there.
- Fix: add CSP in Report-Only first, allowing `googletagmanager.com`. The inline scripts in the head (JSON-LD does not need it, but the `js` class script and GTM loader do) require hashes or `'unsafe-inline'`.

**M2. JS and image caching are inconsistent.**
- `/_astro/Base.CkIabsYX.css`: immutable, 1 year. Good.
- `/_astro/page.BsuiZEAU.js`: `Cache-Control: max-age=43200` (12 h). This is the same hashed directory, so it should also be immutable. The Nginx rule probably matches on file extension before the `/_astro/` location. Use `location ^~ /_astro/`.
- `/icons/apps/*.webp`, `/logo-76.webp`, favicons and `apple-touch-icon.png` use `max-age=2592000` (30 days). That is fine. Use `immutable` or versioned names if you want longer.
- `robots.txt` is `max-age=14400`, which is fine.
- HTML, llms.txt and rss.xml have no Cache-Control and `cf-cache-status: DYNAMIC`, so Cloudflare never caches the HTML and every request hits the origin.
- Fix: `Cache-Control: public, max-age=0, must-revalidate` for HTML. Add a Cloudflare Cache Rule (Cache Everything with Edge TTL, for example 1 h) to cut TTFB, particularly for the 140 KB /apps/ page.

**M3. Redirect chains of 2 or 3 hops for non-slash URLs.**
- Evidence:
  - `https://www.indyonorummy.com/yono-rummy` goes 301 to apex `/yono-rummy`, then 301 to `/yono-rummy/`, then 200.
  - `http://www.indyonorummy.com/yono-rummy` takes 3 hops: https/apex, then slash, then 200.
  - Apex with `/apps/101z/` is 1 hop, which is good.
- Impact: a small crawl-budget cost. The home page is already a single hop.
- Fix: do the trailing-slash redirect in the same rule as the host redirect.

**M4. `/index.html` returns 200** (a duplicate of `/`). The canonical on it is `/`, so the damage is limited. Better: 301 `/index.html` to `/`.

### Low
- L1. `/rss.xml` is served as `text/xml` and `/sitemap-*.xml` as `text/xml`. Use `application/rss+xml` and `application/xml`.
- L2. The 404 page emits a canonical `/404/` together with `Disallow: /404/` in robots.txt. It is harmless, but a 404 does not need a canonical.
- L3. The 4 noindex pages (including `/apps/recent/`, a 124 KB page) are linked from every page in the footer. This is fine with `noindex, follow`, but consider `rel="nofollow"` on the footer link to save crawl budget.
- L4. 30 app-icon `<img>` tags on the home page use a bare `alt` attribute (equivalent to `alt=""`, valid). That is fine if the icons are decorative next to named links.
- L5. Content-Signal omits an `ai-train` value. Setting `ai-train=no` or `yes` makes the preference explicit.
- L6. Hreflang: a single locale (en-IN), so no alternates are needed.

## Core Web Vitals (source inspection only, no field data)
- LCP: low risk. The page is static HTML with one CSS file and one JS file (`page.js`). The logo is `fetchpriority=high`, and the app icons are eager with explicit dimensions. HTML sizes are 40-65 KB (140 KB for /apps/ and 124 KB for /apps/recent/), which is large for a listing page.
- CLS: low risk, since images have width and height.
- INP: low risk. GTM is deferred and loaded from script.
- Main gains: M2 (caching) and trimming the /apps/ listing weight.

## Priority order
1. H1: remove the duplicate HSTS header.
2. H2: handle non-slash `/apps/<slug>` and the http-then-404 chain.
3. M2: `/_astro/` JS immutable, plus HTML Cache-Control and Cloudflare caching.
4. M1: add CSP (Report-Only first) and put the security headers on the 404 response.
5. M3 and M4: flatten the redirect chains and redirect `/index.html`.

## Score rationale
Start at 100, then deduct: duplicate HSTS (-3), non-slash `/apps/` 404 (-3), missing CSP and the 404 headers (-2), incomplete caching (-2), redirect chains and `/index.html` (-1). The result is about 89.
