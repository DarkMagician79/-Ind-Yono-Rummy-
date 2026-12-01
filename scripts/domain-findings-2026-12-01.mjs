// Turns the {appname}.com checks of 2026-12-01 (scripts/domain-check-2026-12-01.txt) into dated, UNLINKED findings.
// Promotional wording in page titles (bonuses, referral codes, real cash, APK downloads, cashback) is described, never quoted.
// A matching domain name is NOT treated as verification of who runs an app. Re-runnable (replaces its own notes).
import { readFileSync, writeFileSync } from 'node:fs';
const D = '2026-12-01';
const MARK = 'name.com check, 1 December 2026';
const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const by = Object.fromEntries(apps.map((a) => [a.id, a]));
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#8377;/g, '₹').replace(/&rsquo;|&#39;/g, "'").replace(/&mdash;/g, '—').replace(/&acirc;&#128;&#153;/g, "'").trim();
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

const PROMO = [
  [/bonus|₹|rs\s?\d|free spins/i, 'sign-up or welcome bonuses'],
  [/referral|refer/i, 'referral rewards'],
  [/real.?cash|real money|win real/i, 'real-cash play'],
  [/cashback/i, 'cashback'],
  [/apk|download/i, 'app downloads'],
  [/join now|claim/i, 'registration offers'],
];
const rows = readFileSync('scripts/domain-check-2026-12-01.txt', 'utf8').trim().split('\n').map((l) => {
  const [id, domain, final, , , url, ...t] = l.split('|');
  return { id, domain, code: final.replace('final=', ''), url, title: decode(t.join('|')) };
});
const templated = rows.filter((r) => /Trusted Online Gaming site/i.test(r.title)).length;

let added = 0, skipped = 0;
for (const r of rows) {
  const a = by[r.id];
  if (!a) continue;
  a.editorialNotes = a.editorialNotes.filter((n) => !n.includes(MARK));
  a.sources = a.sources.filter((s) => !(s.kind === 'operator-site' && s.accessed === D));
  if (r.code === '000') { skipped++; continue; } // no response: not a finding worth publishing

  const finalHost = host(r.url);
  const moved = finalHost && finalHost !== r.domain ? ` and redirects to ${finalHost}` : '';
  let what;
  if (/atom\.com\/name/i.test(r.url)) what = 'leads to a page offering the domain for sale, so no app website is published at that address';
  else if (r.code === '404') what = 'returns "404 Not Found", so no app website is published at that address';
  else if (r.code === '403') what = 'refuses access (403 Forbidden)';
  else if (!r.title) what = 'serves a page with no title';
  else {
    const brand = r.title.split(/\s[|–—-]\s|\|/)[0].trim();
    const promo = PROMO.filter(([re]) => re.test(r.title)).map(([, d]) => d);
    const list = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0]);
    // "Different app" only when the title's brand is a short name that does not match this app (never a slogan).
    const other = !promo.length && brand.length <= 20 && !norm(brand).includes(norm(a.name).slice(0, 4)) && !norm(a.name).includes(norm(brand).slice(0, 4));
    if (other) what = `serves a page titled "${brand}", which is a different app's name`;
    else if (/Trusted Online Gaming site/i.test(r.title)) what = `serves a page using the "Trusted Online Gaming site" title template that ${templated} of the ${rows.length} app domains we checked share, which suggests one shared platform or operator network`;
    else if (/guide/i.test(r.title)) what = 'serves a page that describes itself as game guides rather than an app operator';
    else if (promo.length) what = `serves a page whose title advertises ${list(promo)}`;
    else what = `serves a page titled "${brand}"`;
    if (other && /Trusted Online Gaming site/i.test(r.title)) what += `, using the same "Trusted Online Gaming site" template as ${templated} of the domains we checked`;
  }
  const note = `The domain ${r.domain} ${r.code === '000' ? '' : 'responds'}${moved}, and ${what} (${MARK}). A website that matches an app's name does not show who runs the app, and we do not link to these sites.`
    .replace(' responds, and returns', ' returns').replace(' responds, and refuses', ' refuses').replace(' responds, and leads', ' leads');
  a.editorialNotes.push(note);
  a.sources.push({ title: `${r.domain}${moved ? ` → ${finalHost}` : ''} (checked; not linked)`, url: `https://${r.domain}/`, accessed: D, kind: 'operator-site' });
  a.lastChecked = D;
  added++;
}
writeFileSync('src/data/apps.json', JSON.stringify(apps, null, 2) + '\n');
console.log(`findings added: ${added}; no response (skipped): ${skipped}; template share: ${templated}/${rows.length}`);
const three = apps.filter((a) => !a.indexable && a.editorialNotes.length >= 3).map((a) => a.name);
console.log(`noindex profiles that now have 3+ findings (${three.length}): ${three.join(', ')}`);
