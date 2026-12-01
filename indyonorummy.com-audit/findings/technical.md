# Technical SEO findings: indyonorummy.com (2026-12-02)

Method: curl against live site plus a script over all 87 built HTML files in dist/. Python claude-seo runtime unavailable.

**Technical score: 72/100**

## What works
- http to https is a 301 on the apex. Non-slash URLs 301 to the slash version (/apps, /guides, /101z).
- Old /apps/{slug}/ URLs 301 to /{slug}/ (checked /apps/101z/).
- Unknown URLs return a real 404 (/nonexistent-xyz/ gives 404).
- robots.txt is valid and declares the sitemap. Sitemap index and sitemap-0.xml return 200.
- Sitemap has 82 URLs, all built, none noindexed, and no sitemap URL is missing from dist.
- The 5 built pages left out of the sitemap are all intentional: 404.html, /apps/recent/, /categories/teen-patti/, /teen-patti-gold/ and /teen-patti-master/. The last four are noindex.
- All 87 pages have a self-referencing canonical on the https apex with a trailing slash (the 404 page uses /404/, which is harmless).
- All pages have `<html lang="en-IN">`, a viewport meta and a meta description.
- Every page carries `index, follow, max-image-preview:large` except the noindex pages.
- JSON-LD is present on the pages checked (home and a profile page).
- There are 0 broken internal src/href targets in dist, apart from the redirect problem below.
- Brotli on HTML, XML and txt. Gzip on CSS, SVG and PNG.
- Pages are static HTML (Astro), so no JS rendering dependency.

## Findings

### Critical
None.

### High
1. **The site-wide "Recently added" link goes to a 404.**
   - Footer.astro:21 and index.astro:109 link to `/apps/recent/`. This is a real page, `dist/apps/recent/index.html`.
   - The Nginx `/apps/{slug}/` to `/{slug}/` rule also catches it:
     - `curl -sIL https://indyonorummy.com/apps/recent/` returns `301 -> /recent/` and then `404`.
   - Every page's footer therefore sends users and crawlers into a 301 and then a 404. It also wastes crawl budget.
   - Fix, either of these:
     - Add an Nginx exception placed before the regex rule: `location = /apps/recent/ { try_files $uri $uri/index.html =404; }`, or `location ^~ /apps/recent/ { }`.
     - Restrict the redirect regex to exclude `recent`, for example `^/apps/(?!recent/)([^/]+)/?$`.
   - Re-test with curl afterwards.
   - The page is noindex, so consider also dropping the footer link or adding rel="nofollow".

2. **Security headers in dist/_headers are not served.**
   - `_headers` is a Cloudflare Pages/Netlify convention. Nginx on aaPanel ignores it.
   - Live response headers show only `strict-transport-security: max-age=31536000`, which comes from Cloudflare.
   - These are absent: CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP.
   - The HSTS value is also weaker than the file's 63072000 with preload.
   - Fix: add the headers to the Nginx server block, or set them in Cloudflare as Transform Rules, "Modify Response Header":
     ```
     add_header X-Content-Type-Options nosniff always;
     add_header X-Frame-Options DENY always;
     add_header Referrer-Policy strict-origin-when-cross-origin always;
     add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
     add_header Content-Security-Policy "<copy from _headers>" always;
     ```
   - Check that the CSP allows GTM before enforcing it. Consider starting with Report-Only.

3. **www host is not redirected to the apex.**
   - `http://www.indyonorummy.com/` returns 301 to `https://www.indyonorummy.com/`, which returns 200.
   - www serves the full site. Its canonical points to the apex, which limits the damage.
   - The result is duplicate hosts, and the http-to-https hop on www keeps the www host.
   - Fix: add a 301 from www to the apex over https, or use a Cloudflare Redirect Rule: `https://www.indyonorummy.com/*` to `https://indyonorummy.com/$1`.

### Medium
4. **Cache headers are short and inconsistent, and `_headers` is ignored.**
   - Intended policy: `/_astro/*` immutable for 1 year.
   - Live values:
     - `_astro` CSS: `max-age=43200` (12 h)
     - favicon.svg and favicon.ico: 14400 (4 h)
     - robots.txt: 14400
     - PNG: 2592000 (30 days)
     - HTML: no Cache-Control, `cf-cache-status: DYNAMIC`
   - svg, ico and xml fall outside the Nginx expires list.
   - Fix:
     - Hashed `/_astro/` assets: `location /_astro/ { expires 1y; add_header Cache-Control "public, immutable"; }`.
     - Add webp|svg|ico|woff2|avif to the static-asset expires regex, with 30 days.
     - Serve HTML with `Cache-Control: public, max-age=0, must-revalidate`.
     - Optionally add a Cloudflare "Cache Everything" rule for HTML.

5. **Minor sitemap and redirect hygiene.**
   - Sitemap entries have no lastmod, which is the Astro sitemap default. Add `lastmod` via the integration's `serialize` option.
   - The redirect chain for http://www is two hops, and non-slash www URLs may be longer. Resolving finding 3 flattens it.

6. **Noindex pages are still linked from indexable pages.**
   - `/teen-patti-gold/`, `/teen-patti-master/`, `/categories/teen-patti/` and `/apps/recent/` are noindex.
   - They are linked from /apps/ and elsewhere (grep on dist).
   - This is fine, since they are `noindex, follow`, but confirm it is intentional. These are compliance-driven noindexes, so keep them out of the sitemap, as they are now.

### Low
7. The 404 page's canonical is `/404/`, and robots.txt has `Disallow: /404/`. This is harmless. It could emit no canonical on the 404 page.
8. /rss.xml is served as `text/xml` with no cache headers. Use `application/rss+xml`.
9. robots.txt has no AI-crawler policy. This is optional; set one if you want it.
10. The CSP in `_headers` uses `'unsafe-inline'` for scripts. Consider hashes or nonces once it is enforced.

## Core Web Vitals (source inspection)
- Static HTML with few JS bundles (fuse.js and page.js) and a single CSS file. This is low risk.
- No HTML caching and the short asset TTLs will hurt repeat visits (finding 4).
- No field data was checked.

## Hreflang
- Single locale, en-IN, no hreflang alternates. This is acceptable.

## Priority order
1. Fix the /apps/recent/ redirect exception (High 1).
2. Enforce the security headers in Nginx or Cloudflare (High 2).
3. Redirect www to the apex (High 3).
4. Fix cache TTLs (Medium 4).
