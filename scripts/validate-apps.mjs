// Data checks beyond the Zod schema (which runs on every build). Run: npm run validate:data
import { readFileSync } from 'node:fs';
const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const cats = new Set(JSON.parse(readFileSync('src/data/categories.json', 'utf8')).map((c) => c.id));
const errs = [];
const seen = new Map();
for (const a of apps) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.id)) errs.push(`${a.id}: slug must be lowercase kebab-case`);
  const key = a.name.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (seen.has(key)) errs.push(`${a.id}: duplicate of ${seen.get(key)} (same normalised name)`);
  seen.set(key, a.id);
  if (!cats.has(a.category)) errs.push(`${a.id}: unknown category ${a.category}`);
  for (const [k, f] of Object.entries(a.facts)) if (f.status === 'unverified' && f.value) errs.push(`${a.id}: ${k} has a value but is unverified`);
  if (a.verificationStatus === 'verified' && Object.values(a.facts).some((f) => f.status !== 'verified')) errs.push(`${a.id}: marked verified but has unverified facts`);
  if (a.verificationStatus === 'site-confirmed' && !a.website) errs.push(a.id + ': site-confirmed requires a website record');
  if (['partially-verified', 'verified'].includes(a.verificationStatus) && !a.sources.some((s) => s.kind === 'official-store' || s.kind === 'developer')) errs.push(`${a.id}: status above unverified requires an official-store or developer source`);
  const ownerOnly = a.sources.every((s) => s.kind === 'owner-submitted');
  if (ownerOnly && (a.indexable || a.verificationStatus !== 'unverified')) errs.push(`${a.id}: owner-submitted-only entries must stay unverified and noindex until a public source is found`);
  for (const s of a.sources) if (s.kind === 'owner-submitted' ? s.url : !s.url) errs.push(`${a.id}: source URL rule broken (${s.title})`);
  if (new Date(a.lastChecked) < new Date(Date.now() - 180 * 864e5)) console.log(`STALE ${a.id}: last checked ${a.lastChecked} (>180 days)`);
}
console.log(`${apps.length} apps, ${apps.filter((a) => a.indexable).length} indexable`);
errs.forEach((e) => console.log('ERROR', e));
process.exit(errs.length ? 1 : 0);
