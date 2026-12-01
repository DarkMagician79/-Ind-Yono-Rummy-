# Performance / CWV Audit - indyonorummy.com (2026-12-02)

Method: Lighthouse 13 (Chrome 158, headless) mobile + desktop on `/` (live), curl headers, static analysis of dist. No CrUX field data pulled; lab values only.

## Score: 55/100 (mobile lab 47, desktop lab 100)

| Metric | Mobile (simulated slow 4G) | Desktop | Status |
|---|---|---|---|
| LCP | 8.5 s (score 0.02) | 0.3 s | Mobile FAIL |
| INP | not measurable in lab; TBT 1,570 ms means at risk (est. 250-400 ms) | TBT 0 | Mobile at risk |
| CLS | 0.071 | 0 | Pass (near limit) |
| FCP | 1.2 s | 0.3 s | Pass |
| TTFB | 120-180 ms | 140 ms | Pass |
| Speed Index | 3.5 s | 0.9 s | Pass |

LCP breakdown (mobile): TTFB 179 ms, element render delay 827 ms. The LCP node is the hero `<p class="anim-fade">` lead paragraph (see Critical #2). The 1.24 MB logo.png also competes for bandwidth on the throttled profile.

## Page weight (homepage, transfer)
- Total 1,493 KiB mobile / 1,531 KiB desktop, 24-32 requests.
- HTML 10.4 KB (br; 74 KB raw), CSS 10.1 KB (46 KB raw), site JS 1.5 KB (page.js), **logo.png 1,241 KB (about 81% of page)**, 12-18 app icons ~4-5 KB each WebP, GTM 184 KB, Cloudflare beacon 10 KB, GA collect 0.5 KB, favicon.svg 9 KB.
- /yono-rummy/: 45.6 KB raw HTML, same CSS/logo, icons lazy. /apps/ is 139 KB raw HTML (/apps/recent 123 KB), still brotli-compressed.
- dist total 5.9 MB: 87 html, 60 webp, 6 png, 3 js (fuse.js 26 KB only on search), 1 css.

## Findings

### Critical
1. **/logo.png is 1,355,920 B (1254x1254 px) displayed at 38x38 px** in the header on every page. 1.24 MB per first visit, Lighthouse est. savings 1,212 KiB. Fix: export 76x76 (2x) WebP/AVIF or use SVG (~1-3 KB). Expected mobile LCP 8.5 s down to about 2-3 s.
2. **Curly quotes in `src/pages/index.astro` lines 34-37 (hero)**: `class=”anim-fade eyebrow” style=”--i:0”`. Live HTML renders `<h1 class="”anim-fade" mt-2 text-[1.95rem] ...>`, so hero Tailwind and animation classes are broken attributes (mt-*, text sizes, text-ink-2, stagger delay `--i`). Lighthouse's LCP snippet shows the same malformed markup. Fix: replace ” with " on those 4 lines (`grep -n '=”' src`), rebuild, re-measure LCP element.

### High
3. **Mobile TBT 1,570 ms**; main thread: Style & Layout 1,438 ms, script eval 954 ms (GTM about 437 ms), Other 1,803 ms. The homepage emits the same 12 icons twice (64px and 72px variants) plus a 46px strip: 984 `<img>` across the site. Fix: render the icon grid once with responsive sizing; reduce DOM.
4. **Hidden duplicate icon grids still fetch**: Lighthouse downloaded 12-18 icons on load. Use one grid; keep `loading=eager` only for visible above-fold icons; others lazy.
5. **Entrance-animation gating**: `.js .stagger > *:not(.anim-bounce){opacity:0}` and `.anim-fade` (0.6 s plus --i x 70 ms delay, `both` fill) keep hero text at opacity 0 until the animation runs. The hero text is the LCP candidate, so LCP waits on it (827 ms render delay). Fix: no opacity entrance on above-fold LCP text (transform-only or none); limit `.stagger` hiding to below-fold content.
6. **GTM third-party cost**: 184 KB, about 465 ms main thread, 75 KiB unused JS, plus GA collect and Cloudflare Insights beacon (10 KB) and cdn-cgi/rum. Load GTM on idle/first interaction (or 3 s timeout) and prune unused tags.

### Medium
7. **Caching headers not applied**: `public/_headers` is Netlify/Cloudflare-Pages syntax and ignored by Nginx. Live: HTML has no Cache-Control and cf-cache-status DYNAMIC, webp icons `max-age=14400` (4 h), logo.png 30 d. Add Nginx: `/_astro/` expires 1y immutable; images 30 d+; HTML must-revalidate plus a Cloudflare Cache Rule for HTML. The CSP/HSTS/security headers in `_headers` are likely not served either (verify with `curl -I`).
8. **Render-blocking CSS**: one 10 KB (br) stylesheet; insight score 0.5. Inline critical CSS optional (about 100 ms mobile).
9. **`@view-transition { navigation: auto }`** plus per-icon `view-transition-name` on app pages can delay paint of the next page on slow devices; consider scoping.

### Low
10. CLS 0.071: source is the absolute decorative blob in the hero (`div.pointer-events-none`, -left-24, 256 px). Add `contain: layout`. System fonts, so no font-swap shift.
11. Infinite animations (button shimmer, `dl-cta` box-shadow pulse, `glow-pulse` on every hero icon, `anim-float`) repaint continuously; box-shadow animation is not compositor-only. Rendering cost 536 ms. Trim on mobile.
12. Compression is fine: br on HTML (8,970 B of 74 KB), gzip on PNG; HTTP/3 advertised via alt-svc. Prefer WebP/AVIF over gzip'd PNG.
13. Site JS is small (count-up/IO scripts 1.5 KB + 4.3 KB); INP risk comes from GTM and DOM size, not first-party code.

## Images (score: 45/100)

| Check | Result |
|---|---|
| Formats | 60 app icons are WebP, 128x128, 2-7 KB each (excellent). PNG chrome: logo.png 1.36 MB, icon-512.png 303 KB, icon-192 52 KB, apple-touch-icon 46 KB, og-default.png 52 KB (1200x630, fine). |
| Oversized | **logo.png 1254x1254 displayed at 38x38 (1.24 MB wasted).** icon-512.png 303 KB (manifest only; quantize to about 40 KB). Icons 128px shown at 46-84px (fine for 2x). |
| width/height attrs | 984 of 984 `<img>` have both (CLS-safe). |
| Lazy loading | Hero first 6 eager, rest lazy; app-page icons lazy. Good. Duplicate hidden grids undermine it. |
| Alt text | **0 of 984 `<img>` have non-empty alt; all 984 are `alt=""`.** Fine for icons beside an app-name label in the same link, but the header logo and standalone/linked app icons need alt (e.g. "IndYonoRummy logo", "Yono Rummy app icon"). Lost image-search signal. |
| srcset | None; unnecessary for fixed-size icons, but the logo needs a right-sized asset. |

## Prioritised fix list
1. Replace logo.png with about 76px WebP/SVG (-1.2 MB, mobile LCP -4 to -5 s).
2. Fix curly quotes in index.astro hero.
3. Remove opacity entrance animation from above-fold LCP text.
4. Defer GTM to idle/interaction (TBT about -400 ms).
5. De-duplicate hero icon grids and trim DOM.
6. Fix Nginx cache headers and Cloudflare HTML caching; confirm security headers are actually served.
7. Add meaningful alt text on linked/standalone images; compress icon-512.png.

Raw Lighthouse JSON: C:\Users\R\AppData\Local\Temp\claude\eebc78689534fdb6\a44f8823-e365-4ab6-ac5c-a0bdc80175c5\scratchpad\m.json (mobile) and d.json (desktop).
