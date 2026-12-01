// Turns website-only checks (scripts/website-check-batch*.json) into one dated, unlinked finding per app.
// Usage: node scripts/website-findings.mjs <website-check.json> [--index]
// --index marks a profile indexable once it has 3+ findings (the schema enforces the same minimum).
import { readFileSync, writeFileSync } from 'node:fs';
const [file, flag] = process.argv.slice(2);
const MARK = 'website content check, 1 December 2026';
const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const { results } = JSON.parse(readFileSync(file, 'utf8'));
const by = Object.fromEntries(apps.map((a) => [a.id, a]));
const list = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0]);
const isTemplate = (o) => o.launchClaim && /2017/.test(o.launchClaim) && o.company?.some((c) => /Tech Co\.Ltd\. Inc\./.test(c));
const templated = Object.entries(results).filter(([, o]) => isTemplate(o)).map(([id]) => id);
// Yono Arcade (checked earlier) uses the same template.
const templateTotal = templated.length + (templated.includes('yono-arcade') ? 0 : 1);
const years = (a, b) => { const n = b - a; return n === 1 ? 'one year' : `${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'][n] ?? n} years`; };

let added = 0;
const indexed = [];
for (const [id, o] of Object.entries(results)) {
  const a = by[id];
  if (!a || o.skipped || o.error) continue;
  a.editorialNotes = a.editorialNotes.filter((n) => !n.includes(MARK));
  const support = [o.telegram && 'Telegram', o.whatsapp && 'WhatsApp', ...(o.helpDomains ?? []).map((h) => `a separate help domain (${h})`)].filter(Boolean);
  let note;
  if (isTemplate(o)) {
    const co = o.company.find((c) => /Tech Co\.Ltd\. Inc\./.test(c));
    const opName = co === 'Yono Tech Co.Ltd. Inc.' ? '"Yono Tech Co.Ltd. Inc."' : 'a "… Tech Co.Ltd. Inc." company built from the app\'s own name, a variant of the "Yono Tech Co.Ltd. Inc." used on other sites';
    const reg = a.website?.registered ? Number(a.website.registered.slice(0, 4)) : null;
    const parts = [
      `The site ${o.finalHost} names its operator as ${opName}`,
      `It says the app "launched in 2017" and shows a "4.9" rating and "25M+ downloads". The same operator wording, launch year and figures appear on ${templateTotal - 1} other app sites in this directory, so they cannot all be true`,
    ];
    if (reg && reg > 2017) parts.push(`This domain was first registered in ${reg}, ${years(2017, reg)} after the claimed launch`);
    parts.push(`The page also claims ISO certification and a "Zero Fraud" guarantee without evidence${o.otherBrands?.includes('Gamezy') ? ', and parts of its text are copied from Gamezy, a different fantasy-cricket app' : ''}`);
    if (support.length) parts.push(`Support runs through ${list(support)}`);
    note = parts.join('. ');
  } else if ((o.words ?? 0) < 150) {
    note = `The site ${o.finalHost} serves a nearly empty page (about ${Math.round(o.words / 10) * 10} words) that names no operator${!o.hasTerms && !o.hasPrivacy ? ' and links to no terms or privacy pages' : ''}`;
  } else {
    const parts = [];
    parts.push(o.company?.length ? `The site ${o.finalHost} names its operator as "${o.company[0]}". We have not verified that this company exists` : `The site ${o.finalHost} names no operator company`);
    if (o.certClaims?.length) parts.push(`It claims ${list(o.certClaims.map((c) => `"${c}"`))} without giving any evidence`);
    if (support.length) parts.push(`Support runs through ${list(support)}`);
    parts.push(o.hasTerms || o.hasPrivacy ? `It links to ${[o.hasTerms && 'terms', o.hasPrivacy && 'privacy'].filter(Boolean).join(' and ')} pages` : 'It links to no terms or privacy pages');
    note = parts.join('. ');
  }
  a.editorialNotes.push(`${note} (${MARK}). We do not link to these sites.`);
  a.lastChecked = '2026-12-01';
  added++;
  if (flag === '--index' && a.editorialNotes.length >= 3 && !a.indexable) { a.indexable = true; indexed.push(a.name); }
}
writeFileSync('src/data/apps.json', JSON.stringify(apps, null, 2) + '\n');
console.log(`findings added: ${added}; template sites in this batch: ${templated.length} (+ Yono Arcade = ${templateTotal})`);
console.log(`newly indexed (${indexed.length}): ${indexed.join(', ')}`);
console.log(`total indexed: ${apps.filter((a) => a.indexable).length}`);
