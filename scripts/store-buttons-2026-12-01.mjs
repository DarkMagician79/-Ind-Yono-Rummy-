// Records which official store listings state "no real money" (with the listing's own words) and adds the
// two Teen Patti Master listings by Indra Studio. Only flagged listings get a "Get the App now" button.
// Checked on Google Play (India) on 2026-12-01. Re-runnable.
import { readFileSync, writeFileSync } from 'node:fs';
const f = new URL('../src/data/apps.json', import.meta.url);
const apps = JSON.parse(readFileSync(f, 'utf8'));
const D = '2026-12-01';
const by = (id) => apps.find((a) => a.id === id);

const QUOTES = {
  'com.rummy.yono': 'No Real Money: This game DOES NOT offer real-money gambling, cash rewards, deposits, or withdrawals of any kind.',
  'com.rummy.yono12': 'zero real-money risk',
  'com.teenpatti.hd.gold': 'THIS IS NOT A REAL MONEY GAME. This game does NOT offer real money and does NOT offer any opportunity to win real money or prizes.',
};
for (const a of apps) for (const s of a.storeListings) {
  if (QUOTES[s.packageName]) { s.noRealMoney = true; s.noRealMoneyQuote = QUOTES[s.packageName]; }
  else s.noRealMoney = s.noRealMoney ?? false;
}

const tpm = by('teen-patti-master');
const listings = [
  { store: 'Google Play', title: 'Teen Patti Master - Teen Patti', packageName: 'com.indrastudio.teenpatti.cards.game', developer: 'Indra Studio', category: 'Card', contentRating: '18+', downloads: '5K+', updatedOn: '2026-11-17',
    selfDescription: 'Social Teen Patti card game with virtual chips; no in-app purchases.', noRealMoney: true,
    noRealMoneyQuote: 'Virtual chips for fun. No real-money gambling. Chips have no cash value, cannot be bought, sold or exchanged for money or prizes.',
    url: 'https://play.google.com/store/apps/details?id=com.indrastudio.teenpatti.cards.game', checkedOn: D },
  { store: 'Google Play', title: 'Teen Patti Master : 3 Patti', packageName: 'com.indrastudio.teen.patti.master', developer: 'Indra Studio', category: 'Card', contentRating: '3+', downloads: '5K+', updatedOn: '2026-10-23',
    selfDescription: 'Social Teen Patti card game for entertainment only.', noRealMoney: true,
    noRealMoneyQuote: 'It does not offer real money gambling or an opportunity to win real money or prizes.',
    url: 'https://play.google.com/store/apps/details?id=com.indrastudio.teen.patti.master', checkedOn: D },
];
Object.assign(tpm, {
  description: 'Teen Patti Master is the name of two Google Play card games from the developer Indra Studio, both of which state that they use no real money. The same name appears on third-party "Yono" app lists, and we have not established whether those lists refer to these games or to a different app.',
  verificationStatus: 'partially-verified',
  distribution: 'official-store',
  storeListings: listings,
  facts: {
    developer: { value: 'Indra Studio (Google Play listings)', status: 'verified', note: 'Applies to the two Google Play listings. Not established for any other app using this name.' },
    packageName: { value: 'com.indrastudio.teenpatti.cards.game, com.indrastudio.teen.patti.master', status: 'verified', note: 'Two separate Google Play listings by the same developer.' },
    version: { value: null, status: 'unverified', note: 'Not shown on the store pages when checked.' },
    androidRequirement: { value: null, status: 'unverified', note: 'Not shown on the store pages when checked.' },
  },
  lastChecked: D,
});
for (const l of listings) if (!tpm.sources.some((s) => s.url === l.url)) tpm.sources.push({ title: `Google Play — ${l.packageName}`, url: l.url, accessed: D, kind: 'official-store' });

writeFileSync(f, JSON.stringify(apps, null, 2) + '\n');
const flagged = apps.flatMap((a) => a.storeListings.filter((s) => s.noRealMoney).map((s) => `${a.id}: ${s.packageName}`));
console.log(`no-real-money listings (button-eligible): ${flagged.length}\n  ` + flagged.join('\n  '));
