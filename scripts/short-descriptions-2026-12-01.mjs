// Owner request (2026-12-01): shorter profile summaries. For "Website confirmed" apps, replaces the generic
// third-party-list paragraph with one short line based on what the app's own website states. Re-runnable.
import { readFileSync, writeFileSync } from 'node:fs';
const f = 'src/data/apps.json';
const apps = JSON.parse(readFileSync(f, 'utf8'));
const KEEP = new Set(['yono-rummy', 'yono-games', 'teen-patti-master', 'teen-patti-gold']);
const KIND = { rummy: 'rummy', 'teen-patti': 'Teen Patti', slots: 'slots', 'arcade-bingo': 'arcade and bingo', 'multi-game': 'multi-game' };
let n = 0;
for (const a of apps) {
  if (KEEP.has(a.id) || a.verificationStatus !== 'site-confirmed' || !a.website) continue;
  const host = a.website.finalHost ?? a.website.domain;
  const kind = KIND[a.category] ?? 'gaming';
  const article = /^[aeiou]/i.test(kind) ? 'an' : 'a';
  a.description = a.facts.developer.status === 'site-stated'
    ? `${a.name} is ${article} ${kind} app in the "Yono" family. Its website, ${host}, names the operator as "${a.facts.developer.value}" (as stated on the site).`
    : `${a.name} is ${article} ${kind} app in the "Yono" family. Its website is ${host}, which does not name an operator company.`;
  n++;
}
writeFileSync(f, JSON.stringify(apps, null, 2) + '\n');
console.log(`short descriptions: ${n}`);
