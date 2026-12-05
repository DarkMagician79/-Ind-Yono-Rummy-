# Performance / CWV Re-measurement - indyonorummy.com (2026-12-02, post-fix)

Method: Lighthouse (npx, Node 22.23, mobile emulation, simulated slow 4G, headless, performance category only), live site. PSI API without a key returned HTTP 429, so local Lighthouse was used. Two runs per page, four for the homepage. No CrUX field data pulled; these are lab values only.

## Score: 98/100 (mobile lab median; was 47 mobile / 55 overall)

| Page | Runs (score) | Median score | LCP | TBT | CLS | FCP | Speed Index |
|---|---|---|---|---|---|---|---|
| Homepage `/` | 73*, 100, 100, 100 | 100 | 1.1 s | 30-40 ms | 0.011-0.024 | 1.1 s | 1.7 s |
| `/yono-rummy/` (app) | 97, 100 | 97-100 | 0.9-1.0 s | 70-190 ms | 0 | 0.9-1.0 s | 1.6-2.2 s |
| `/guides/is-yono-rummy-safe/` | 98, 100 | 98-100 | 0.9-1.0 s | 50-80 ms | 0 | 0.9-1.0 s | 1.2-3.7 s |

*Run 1 on the homepage was an outlier (LCP 1.8 s, TBT 1,350 ms; main thread showed 1.7 s script plus 1.5 s style/layout, with GTM tasks of 580 and 467 ms). The next three runs were stable, so I treat it as a cold-start or CPU-contention artefact. It still shows that when the CPU is busy, the GTM idle-time load can land inside the load window. Treat TBT 30-1,350 ms as the observed range, with 30-40 ms typical.

## Before vs. after (homepage, mobile)

| Metric | Before (prior run) | After (median of 4) | Change |
|---|---|---|---|
| Performance score | 47 | 100 (73 in worst run) | +53 |
| LCP | 8.5 s | 1.1 s (worst 1.8 s) | -7.4 s |
| TBT | 1,570 ms | 30-40 ms (worst 1,350 ms) | -97% typical |
| CLS | 0.071 | 0.011-0.024 | pass, well under 0.1 |
| FCP | 1.2 s | 1.1 s | about equal |
| Speed Index | 3.5 s | 1.7 s | -1.8 s |
| Transfer size | 1,493 KiB | 286 KiB (first run) | -81% |
| Requests | 24-32 | 24 | about equal |
| DOM elements | 984 `<img>` site-wide, duplicated grids | 549 nodes | down |

Core Web Vitals (lab): LCP pass, CLS pass on all three pages. INP cannot be measured in the lab. TBT is low (30-190 ms), so INP risk is low. The homepage outlier run is the only sign of risk.

## Page weight and resources
- Homepage: 286 KiB, 24 requests. Guide: 232 KiB, 10 requests. App page: 261 KiB, 17 requests.
- The largest item on every page is now gtm.js (about 180 KiB), followed by about 10 KB each for the HTML, the CSS (`Base.CkIabsYX.css`) and one other 10 KB asset (the favicon.svg in the prior run).
- `logo-76.webp` is 3,986 B with `Cache-Control: max-age=2592000` (30 days).
- LCP breakdown (mobile): TTFB 167-332 ms, element render delay 841-997 ms on the first runs. The LCP element is text, so the load delay and duration are 0. Render delay is now the main LCP component, but the total is still near 1 s.
- Main-thread cost on the app and guide pages is mostly first-party document work (1.5 s and 0.4 s of "own" time on the cold runs) and GTM (190-300 ms).
- GTM is loaded in the Lighthouse run (deferred to idle), so it is still counted in TBT. It is no longer in the critical path before FCP/LCP.

## Fix verification
| Fix | Result |
|---|---|
| 1.36 MB logo replaced with logo-76.webp (4 KB) | Confirmed, 3,986 B. Main driver of the LCP drop and about 1.2 MB less transfer. |
| GTM deferred to interaction or idle | Confirmed in effect: FCP/LCP no longer wait on it. It still loads during the Lighthouse window and costs 190-580 ms of tasks, so TBT depends on timing. |
| Duplicate hero icon grid removed | Confirmed: DOM 549 on the homepage, 438-465 on the other pages. |
| Hero entrance animations removed | Confirmed: LCP 1.1 s with no opacity gating. CLS dropped from 0.071 to about 0.01-0.02. |
| `/_astro/` immutable cache | Confirmed: `Cache-Control: public, max-age=31536000, immutable`, `cf-cache-status: HIT`. |

## Remaining findings
### Medium
1. **HTML is not cached at the edge**: `cf-cache-status: DYNAMIC` on `/`, and no Cache-Control on the HTML response. Add a Cloudflare Cache Rule for HTML or send `s-maxage` plus `stale-while-revalidate` from Nginx. TTFB is already 170-330 ms, so this is optional but would make it more stable.
2. **Security headers still partial**: the response showed only HSTS and Referrer-Policy. No CSP or other headers from `public/_headers` (Netlify syntax, ignored by Nginx) appeared in the grep. Move them into `seo.conf` or Nginx.
3. **GTM tail risk**: gtm.js is 180 KiB and produced 467-580 ms tasks in the one bad run. Consider a longer idle timeout (for example 3-4 s or first interaction only) and pruning unused tags.
4. **Logo cache lifetime**: logo and icons are `max-age=2592000` (30 days) without `immutable`. Fine, but use hashed filenames or a longer TTL for static images.

### Low
5. App page TBT 190 ms in the first run vs 70 ms in the second: first-party document work (own time 1.5 s of cold main thread on the first run) varies with CPU load. Check view-transition and infinite animations (shimmer, glow-pulse, box-shadow pulse) for continuing paint cost.
6. Alt text: the prior audit found all `<img>` with `alt=""`. This run did not re-check it (not a performance metric).
7. `icon-512.png` (303 KB, manifest only) was not re-checked. It does not affect page load.

## Prioritised next steps
1. Cache HTML at Cloudflare (Cache Rule) and move the security headers into Nginx.
2. Push the GTM load to first interaction only (or a longer idle timeout) to remove the TBT outlier.
3. Check the animations and view transitions if app-page TBT stays above 100 ms.
4. Add CrUX or RUM field data once traffic allows. Lab scores here are from a fast developer machine with simulated throttling.

Raw Lighthouse JSON: C:\Users\R\AppData\Local\Temp\claude\eebc78689534fdb6\a44f8823-e365-4ab6-ac5c-a0bdc80175c5\scratchpad\new\ (home, home2-4, app, app2, guide, guide2).
