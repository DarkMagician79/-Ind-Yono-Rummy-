# Deployment and maintenance

## Build
```
npm ci
npm run build        # astro check + astro build → dist/
npm run qa           # post-build checks (must pass)
```
Node 22+.

## Cloudflare Pages (recommended)
- Build command `npm run build` · Output `dist` · env `NODE_VERSION=22`, `PUBLIC_GTM_ID` (optional).
- `public/_headers` is applied automatically (security headers, CSP, immutable caching for `/_astro/*`).
- Custom domain: `indyonorummy.com`, with `www` redirected to the apex (Bulk Redirect or a Page Rule). Turn on *Always Use HTTPS*.

## Netlify (alternative)
Same build settings. `_headers` is supported as-is. Add `www → apex` in the domain settings.

## Security notes
- The CSP allows `'unsafe-inline'` for scripts because Astro inlines small scripts and the consent/GTM bootstrap. Everything else is locked down: `frame-ancestors 'none'`, `object-src 'none'`, `form-action 'self'`. To move to hashes later, generate them from `dist/` after each build.
- The HSTS preload directive is set. Submit to hstspreload.org only once you are sure every subdomain serves HTTPS.
- No forms post anywhere. Contact is by mailto, so there is no server-side attack surface.
- `editorial@indyonorummy.com` must exist before launch. Set up the mailbox or forwarding.

## Recurring maintenance
| Interval | Task |
|---|---|
| Weekly | Search Console: coverage errors, queries for `/apps/yono-rummy/`. GA4: zero-result `directory_search` terms. |
| Monthly | `npm outdated` and update. Rebuild, run QA, run Lighthouse on 4 key pages. |
| Every 90 days | Re-check both "Yono Rummy" Play listings (installs, update date, still live?) and update `lastChecked`. Re-read legal guides against MeitY / OGAI publications. |
| On legal change | Update `SITE.legal`, the legal guide, and a new blog post. |
| On correction request | Verify the evidence, edit the data, update `lastChecked`, and reply. |

## Rollback
Each deploy is immutable on Cloudflare and Netlify. Use "Rollback to this deployment" in the dashboard.
