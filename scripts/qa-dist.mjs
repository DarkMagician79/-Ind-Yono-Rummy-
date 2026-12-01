// Post-build QA over dist/. Run after `npm run build`: `npm run qa`. Exits non-zero on errors.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const SITE = 'https://indyonorummy.com';
const errors = [], warns = [];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(DIST).filter((f) => f.endsWith('.html'));
const pathOf = (f) => '/' + relative(DIST, f).split(sep).join('/').replace(/index\.html$/, '').replace(/\.html$/, '/');
const one = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

const sitemapXml = walk(DIST).filter((f) => /sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('');
const inSitemap = new Set(one(sitemapXml, /<loc>([^<]+)<\/loc>/g).map((u) => new URL(u).pathname));

const ALLOWED_PACKAGES = new Set(
  JSON.parse(readFileSync('src/data/apps.json', 'utf8')).flatMap((a) => a.storeListings.filter((s) => s.noRealMoney).map((s) => s.packageName)),
);
// Operator domains recorded as findings (kind "operator-site") must never be linked.
const OPERATOR_HOSTS = new Set(
  JSON.parse(readFileSync('src/data/apps.json', 'utf8')).flatMap((a) => a.sources.filter((s) => s.kind === 'operator-site').map((s) => new URL(s.url).hostname.replace(/^www\./, ''))),
);
const titles = new Map(), descs = new Map();
let indexable = 0, linksChecked = 0;
for (const f of files) {
  const p = pathOf(f);
  const html = readFileSync(f, 'utf8');
  const t = one(html, /<title>([^<]*)<\/title>/g);
  const d = one(html, /<meta name="description" content="([^"]*)"/g);
  const c = one(html, /<link rel="canonical" href="([^"]*)"/g);
  const robots = one(html, /<meta name="robots" content="([^"]*)"/g)[0] ?? '';
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const noindex = robots.includes('noindex');
  if (t.length !== 1) errors.push(`${p}: ${t.length} <title> tags`);
  if (d.length !== 1) errors.push(`${p}: ${d.length} meta descriptions`);
  if (h1 !== 1) errors.push(`${p}: ${h1} <h1> elements`);
  // App-profile metadata rules (approved 2026-12-01, docs/metadata-master-audit-2026-12-01.md).
  if (/^\/apps\/[^/]+\/$/.test(p) && p !== '/apps/recent/') {
    const tt = decode(t[0] ?? ''), dd = decode(d[0] ?? '');
    if (/Unverified App Listing/i.test(tt)) errors.push(`${p}: generic "Unverified App Listing" title`);
    if (tt.length > 60) errors.push(`${p}: app title ${tt.length} chars (>60)`);
    if (/\b(legal|illegal|law|laws|ban|banned|prohibit\w*|lawful)\b/i.test(tt + ' ' + dd)) errors.push(`${p}: legal wording in title/description`);
    if (/sign ?up (&|and) get|join now|welcome (bonus|offer)|get bonus|₹|download now|free cash|guaranteed/i.test(tt + ' ' + dd)) errors.push(`${p}: promotional offer wording in title/description`);
  }
  if (!noindex) {
    indexable++;
    if (c[0] !== SITE + p) errors.push(`${p}: canonical ${c[0]} does not self-reference`);
    if (!inSitemap.has(p)) errors.push(`${p}: indexable but missing from sitemap`);
    const tt = decode(t[0] ?? ''), dd = decode(d[0] ?? '');
    if (tt.length > 70) warns.push(`${p}: title ${tt.length} chars (may truncate)`);
    if (dd.length < 70 || dd.length > 170) warns.push(`${p}: description ${dd.length} chars`);
    (titles.get(tt) ?? titles.set(tt, []).get(tt)).push(p);
    (descs.get(dd) ?? descs.set(dd, []).get(dd)).push(p);
  } else if (inSitemap.has(p)) errors.push(`${p}: noindex page is listed in sitemap`);

  for (const ld of one(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(ld); } catch (e) { errors.push(`${p}: invalid JSON-LD (${e.message})`); }
  }
  for (const href of one(html, /href="([^"]+)"/g).map(decode)) {
    if (/\.apk(\?|$)/i.test(href)) errors.push(`${p}: links to an APK file: ${href}`);
    if (/referral|refer_code|invite_code|[?&]code=/i.test(href)) errors.push(`${p}: referral-style link: ${href}`);
    // Domains that promote APK downloads/bonuses may be cited as text but never linked (see SourceList.astro).
    if (/^https?:\/\/([^/]*\.)?(liteapks\.com|yonostore\.pages\.dev|perplexityaimagazine\.com|zigya\.com|filehippo\.com|malavida\.com|sourceforge\.net\/app)/i.test(href))
      errors.push(`${p}: links to a promotional/APK source: ${href}`);
    // Store links may only point to listings flagged noRealMoney in apps.json (the "Get the App now" rule).
    const pkg = href.match(/^https:\/\/play\.google\.com\/store\/apps\/details\?id=([A-Za-z0-9._]+)/)?.[1];
    const linkHost = /^https?:\/\//.test(href) ? new URL(href).hostname.replace(/^www\./, '') : '';
    if (linkHost && OPERATOR_HOSTS.has(linkHost)) errors.push(`${p}: links to operator site ${linkHost} (must stay unlinked)`);
    if (pkg && !ALLOWED_PACKAGES.has(pkg)) errors.push(`${p}: links to Play listing ${pkg}, which is not flagged noRealMoney`);
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const clean = href.split(/[?#]/)[0];
    linksChecked++;
    const target = clean.endsWith('/') ? join(DIST, clean, 'index.html') : join(DIST, clean);
    if (!existsSync(target)) errors.push(`${p}: broken internal link ${href}`);
  }
  for (const img of one(html, /<img\b([^>]*)>/g)) if (!/\balt=/.test(img)) errors.push(`${p}: <img> without alt`);
  for (const a of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/noopener/.test(a[0])) errors.push(`${p}: target=_blank without noopener`);
}
for (const [k, v] of titles) if (v.length > 1) errors.push(`Duplicate title "${k}": ${v.join(', ')}`);
for (const [k, v] of descs) if (v.length > 1) errors.push(`Duplicate description on: ${v.join(', ')}`);
for (const u of inSitemap) if (!existsSync(join(DIST, u, 'index.html'))) errors.push(`Sitemap URL has no page: ${u}`);

console.log(`Pages: ${files.length} (${indexable} indexable, ${files.length - indexable} noindex). Sitemap URLs: ${inSitemap.size}. Internal links checked: ${linksChecked}.`);
warns.forEach((w) => console.log('WARN ', w));
errors.forEach((e) => console.log('ERROR', e));
console.log(errors.length ? `\n${errors.length} error(s)` : '\nQA passed with 0 errors');
process.exit(errors.length ? 1 : 0);
