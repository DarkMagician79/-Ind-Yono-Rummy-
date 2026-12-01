// Owner instruction (2026-12-01): record what each website says about itself, attributed to the site, with no
// legitimacy assessment. Still: no links to the sites and no promotional offers quoted.
// Usage: node scripts/website-findings-neutral.mjs <website-check.json> [--index]
import { readFileSync, writeFileSync } from 'node:fs';
const [file, flag] = process.argv.slice(2);
const MARK = 'website content, 1 December 2026';
const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const { results } = JSON.parse(readFileSync(file, 'utf8'));
const by = Object.fromEntries(apps.map((a) => [a.id, a]));
const list = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0]);
const PROMO = /bonus|₹|rs\.?\s?\d|cash|free|refer|real money|win |withdraw|join|claim|download|apk|%|crore|lakh|reward/i;
const clean = (s) => s.replace(/\s+/g, ' ').replace(/[|]+/g, ' ').trim();

let added = 0; const indexed = [];
for (const [id, o] of Object.entries(results)) {
  const a = by[id];
  if (!a || o.skipped || o.error) continue;
  a.editorialNotes = a.editorialNotes.filter((n) => !n.includes(MARK));
  const parts = [];
  if ((o.words ?? 0) < 40) {
    parts.push(`The site ${o.finalHost} shows an almost empty page with no description of the app`);
  } else {
    const blurb = [o.h1, o.metaDesc].map((s) => clean(s ?? '')).find((s) => s.length > 8 && s.length < 140 && !PROMO.test(s));
    parts.push(blurb ? `The site ${o.finalHost} presents the app with the headline "${blurb}"` : `The site ${o.finalHost} presents ${a.name} as an online gaming app`);
    if (o.gameTypes?.length) parts.push(`It lists games including ${list(o.gameTypes.slice(0, 6))}`);
    const co = o.company?.map((c) => c.replace(/^.*operated by\s+/i, '')).find((c) => /Tech|Ltd|Limited|LLP|Inc/.test(c));
    parts.push(co ? `It names its operator as "${co}"` : 'It does not name an operator company');
    if (o.launchClaim && /2017/.test(o.launchClaim)) parts.push('It states that the app launched in 2017');
    const support = [o.telegram && 'Telegram', o.whatsapp && 'WhatsApp', ...(o.helpDomains ?? []).map((h) => `a help site at ${h}`)].filter(Boolean);
    if (support.length) parts.push(`Support is offered through ${list(support)}`);
    parts.push(o.hasTerms || o.hasPrivacy ? `It links to ${[o.hasTerms && 'terms', o.hasPrivacy && 'privacy'].filter(Boolean).join(' and ')} pages` : 'It does not link to terms or privacy pages');
  }
  a.editorialNotes.push(`${parts.join('. ')} (${MARK}). Described as found; we do not link to the site.`);
  a.lastChecked = '2026-12-01';
  added++;
  if (flag === '--index' && a.editorialNotes.length >= 3 && !a.indexable) { a.indexable = true; indexed.push(a.name); }
}
writeFileSync('src/data/apps.json', JSON.stringify(apps, null, 2) + '\n');
console.log(`findings added: ${added}; newly indexed (${indexed.length}): ${indexed.join(', ')}`);
console.log(`total indexed: ${apps.filter((a) => a.indexable).length} of ${apps.length}`);
console.log(`still hidden (<3 findings): ${apps.filter((a) => !a.indexable).map((a) => `${a.name} (${a.editorialNotes.length})`).join(', ')}`);
