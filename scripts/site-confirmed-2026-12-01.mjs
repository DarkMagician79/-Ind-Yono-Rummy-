// Owner request (2026-12-01): status from each app's own website. Apps with a live website under their name become
// "site-confirmed" (label: "Website confirmed"); the operator the site names is recorded as a "site-stated" developer fact.
// This is deliberately NOT "verified": the only source is the app's own site. Re-runnable.
import { readFileSync, writeFileSync } from 'node:fs';
const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const checks = {
  ...JSON.parse(readFileSync('scripts/website-check-batch1-2026-12-01.json', 'utf8')).results,
  ...JSON.parse(readFileSync('scripts/website-check-batch2-2026-12-01.json', 'utf8')).results,
  ...JSON.parse(readFileSync('scripts/website-check-batch3-2026-12-01.json', 'utf8')).results,
};
// Earlier deep checks (scripts/domain-deep-check-2026-12-01.mjs): operator names read directly from the page.
const EARLIER = { 'yono-arcade': 'Yono Tech Co.Ltd. Inc.' };
const clean = (c) => c.replace(/^.*operated by\s+/i, '').replace(/\s+/g, ' ').trim();
const complete = (c) => c && !/^(Tech|Co\.|Ltd|Inc)/i.test(c) && c.length >= 8;

let confirmed = 0, withDev = 0;
for (const a of apps) {
  const live = a.website && ['live', 'redirects'].includes(a.website.status);
  if (!live) continue;
  if (!['verified'].includes(a.verificationStatus)) a.verificationStatus = 'site-confirmed';
  confirmed++;
  const raw = EARLIER[a.id] ?? checks[a.id]?.company?.map(clean).find(complete);
  if (raw && a.facts.developer.status !== 'verified') {
    a.facts.developer = { value: raw, status: 'site-stated', note: `As stated on ${a.website.finalHost ?? a.website.domain}, checked 1 December 2026. Not independently confirmed.` };
    withDev++;
  }
}
writeFileSync('src/data/apps.json', JSON.stringify(apps, null, 2) + '\n');
const c = {}; apps.forEach((x) => (c[x.verificationStatus] = (c[x.verificationStatus] ?? 0) + 1));
console.log('status counts:', c, `| developer named from site: ${withDev}/${confirmed}`);
