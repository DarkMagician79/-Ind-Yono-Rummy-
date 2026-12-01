// Applies corrections from the independent review of 2026-12-01 (see docs/08-qa-report.md). Provenance only; do not re-run.
import { readFileSync, writeFileSync } from 'node:fs';
const f = new URL('../src/data/apps.json', import.meta.url);
const apps = JSON.parse(readFileSync(f, 'utf8'));
const D = '2026-12-01';
const by = (id) => apps.find((a) => a.id === id);
const playSearch = (q) => ({ title: `Google Play search (India): "${q}"`, url: `https://play.google.com/store/search?q=${encodeURIComponent(q).replace(/%20/g, '+')}&c=apps&hl=en_IN&gl=IN`, accessed: D, kind: 'official-store' });

// 1. Per-app real-money / APK-only claims were not supported per app: reset for unreviewed entries.
for (const a of apps) {
  if (a.verificationStatus === 'unverified' && a.id !== 'yono-games') {
    a.realMoney = 'unknown';
    a.distribution = 'unknown';
    a.description = `${a.name} is a name that appears on third-party "Yono" app lists. Those lists group it with card, slot and casino-style apps, many of which they describe as real-money games. We have not established who publishes the app those lists refer to, or how it is distributed.`;
  }
}

// 2. Teen Patti Gold: established Google Play game by Moonfrog that states it is not a real-money game.
Object.assign(by('teen-patti-gold'), {
  description: 'Teen Patti Gold is the name of an established Google Play game published by Moonfrog. Its listing states that it is not a real-money game. The same name appears on third-party "Yono" app lists, and we have not established whether those lists refer to Moonfrog\'s game or to a different app using the name.',
  verificationStatus: 'partially-verified',
  realMoney: 'unknown',
  distribution: 'official-store',
  facts: {
    developer: { value: 'Moonfrog (Google Play listing)', status: 'verified', note: 'Applies to the Google Play listing. Not established for any other app using this name.' },
    packageName: { value: 'com.teenpatti.hd.gold', status: 'verified', note: 'Google Play listing titled "Teen Patti GOLD: 3 Patti Rummy".' },
    version: { value: null, status: 'unverified', note: 'Not shown on the store page when checked.' },
    androidRequirement: { value: null, status: 'unverified', note: 'Not shown on the store page when checked.' },
  },
  storeListings: [{ store: 'Google Play', title: 'Teen Patti GOLD: 3 Patti Rummy', packageName: 'com.teenpatti.hd.gold', developer: 'Moonfrog', category: 'Card', contentRating: '18+', updatedOn: '2026-11-27', selfDescription: 'States "THIS IS NOT A REAL MONEY GAME": virtual chips only, no cash withdrawal or cash-out.', url: 'https://play.google.com/store/apps/details?id=com.teenpatti.hd.gold', checkedOn: D }],
  editorialNotes: [
    'Third-party "Yono" lists include "Teen Patti Gold" alongside real-money apps. Moonfrog\'s Google Play game of the same name explicitly states it offers no real money and no cash-out. Do not assume that an APK using this name is Moonfrog\'s game.',
  ],
});
by('teen-patti-gold').sources.push({ title: 'Google Play — com.teenpatti.hd.gold', url: 'https://play.google.com/store/apps/details?id=com.teenpatti.hd.gold', accessed: D, kind: 'official-store' });

// 3. Google Play namesakes for generic names (recorded as findings, not as store listings).
const namesake = {
  'teen-patti-master': ['teen patti master', 'A Google Play search on 1 December 2026 returned two listings titled "Teen Patti Master" from the developer Indra Studio (com.indrastudio.teenpatti.cards.game and com.indrastudio.teen.patti.master), both stating they involve no real money. We have not established whether third-party "Yono" lists refer to either of them.'],
  'rummy-91': ['rummy 91', 'A Google Play search on 1 December 2026 returned four listings titled "Rummy 91" from four different developers: DAYALA TECH ENTERPRISES, 3NEX GLOBAL INDIA PRIVATE LIMITED, KB CAKES AND PASTRIES., and MAHIEE TECH SOLUTIONS. A shared name says nothing about which app a list or download page means.'],
  'boss-rummy': ['boss rummy', 'A Google Play search on 1 December 2026 returned a listing titled "Boss Rummy" from DAYALA TECH ENTERPRISES (com.dayalbossrummy.app). We have not established whether third-party "Yono" lists refer to it.'],
};
for (const [id, [q, note]] of Object.entries(namesake)) {
  const a = by(id);
  a.editorialNotes = [note];
  a.sources.push(playSearch(q));
}

// 4. Yono Rummy: com.rummy.yono explicitly states "No Real Money".
const yr = by('yono-rummy');
yr.storeListings[0].selfDescription = 'Offline, single-player card game. States "No Real Money": no deposits, withdrawals or cash rewards.';

// 5. Yono Games: cite the autocomplete and Play search observations.
by('yono-games').sources.push(
  { title: 'Google Autocomplete (India) for "yono games" (research observation)', url: 'https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=in&q=yono+games', accessed: D, kind: 'search-snippet' },
  playSearch('yono games'),
);

for (const a of apps) a.lastChecked = D;
writeFileSync(f, JSON.stringify(apps, null, 2) + '\n');
console.log('applied');
