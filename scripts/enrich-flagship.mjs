// Applies researched, verified facts to flagship profiles. Each fact carries its check date.
import { readFileSync, writeFileSync } from 'node:fs';
const f = new URL('../src/data/apps.json', import.meta.url);
const apps = JSON.parse(readFileSync(f, 'utf8'));
const D = '2026-12-01';
const by = (id) => apps.find((a) => a.id === id);

const yr = by('yono-rummy');
Object.assign(yr, {
  aliases: ['Yono Rummy app', 'Yono Rummy APK', 'Yono Rummy game'],
  description: 'Yono Rummy is a name shared by several unrelated products. As of 1 December 2026, an Android APK distributed through third-party download sites is described as a real-money casino-style app. Separately, two Google Play listings from two different developers use the same name and describe themselves as offline card games with no real money.',
  verificationStatus: 'partially-verified',
  realMoney: 'varies-by-product',
  distribution: 'apk-and-play-namesakes',
  facts: {
    developer: { value: null, status: 'unverified', note: 'No developer is identified for the APK version. The two Google Play listings name two different developers (see Store listings).' },
    packageName: { value: null, status: 'unverified', note: 'Not established for the APK version. Play listings use com.rummy.yono and com.rummy.yono12.' },
    version: { value: null, status: 'unverified', note: 'One APK mirror (liteapks.com) lists version 2.0.19 (about 66 MB). We cannot confirm the file is authentic or current.' },
    androidRequirement: { value: null, status: 'unverified', note: 'Google Play did not show a minimum Android version for either listing when checked.' },
  },
  storeListings: [
    { store: 'Google Play', title: 'Yono Rummy', packageName: 'com.rummy.yono', developer: 'Manasha Enterprise', category: 'Card', contentRating: '18+', downloads: '10K+', updatedOn: '2026-10-15', selfDescription: 'Offline, single-player card game against computer opponents.', url: 'https://play.google.com/store/apps/details?id=com.rummy.yono', checkedOn: D },
    { store: 'Google Play', title: 'Yono Rummy', packageName: 'com.rummy.yono12', developer: 'Satya Narayan Hardwares', category: 'Card', contentRating: '18+', downloads: '1K+', updatedOn: '2026-10-28', selfDescription: 'Three-card game against computer opponents; states "zero real-money risk".', url: 'https://play.google.com/store/apps/details?id=com.rummy.yono12', checkedOn: D },
  ],
  editorialNotes: [
    'At least three different products use the name "Yono Rummy": one APK distributed through download-mirror sites and two Google Play listings from two different developers. Searching the name alone does not tell you which one you will get.',
    'Both Google Play listings describe three-card gameplay (Trail, Pure Sequence, Blind, Chaal, Show). These are Teen Patti rules, not 13-card Indian Rummy, even though both titles say "Rummy".',
    'Third-party listings describe the APK version as a casino-style app with slots, Teen Patti, Andar Bahar and crash games. We did not install it and have not confirmed its publisher, signing certificate or contents.',
    'Trustpilot hosts a review page for the domain yonorummy.com. Many of its reviews describe deposits that were never credited and withdrawals that were delayed or never arrived. These are unverified user accounts, but the pattern is consistent.',
    'Since 1 May 2026, India\'s Promotion and Regulation of Online Gaming Act, 2025 and its 2026 Rules have been in force. Offering, advertising and facilitating online money games is prohibited.',
  ],
  sources: [
    ...yr.sources,
    { title: 'Google Play — com.rummy.yono', url: 'https://play.google.com/store/apps/details?id=com.rummy.yono', accessed: D, kind: 'official-store' },
    { title: 'Google Play — com.rummy.yono12', url: 'https://play.google.com/store/apps/details?id=com.rummy.yono12', accessed: D, kind: 'official-store' },
    { title: 'Trustpilot — reviews of yonorummy.com', url: 'https://www.trustpilot.com/review/yonorummy.com', accessed: D, kind: 'user-reviews' },
    { title: 'liteapks.com — Yono Rummy APK mirror listing', url: 'https://liteapks.com/yono-rummy.html', accessed: D, kind: 'apk-mirror' },
  ],
  indexable: true,
});

const yg = by('yono-games');
Object.assign(yg, {
  aliases: ['Yono Games APK', 'All Yono Games'],
  description: '"Yono Games" is used both as the name of a single app and as a catch-all label for a loose family of APK-distributed card, slot and casino-style apps sold under "Yono", "Jaiho", "777" and similar names. No single publisher behind the family has been identified.',
  editorialNotes: [
    'In Google Autocomplete for India (checked 1 December 2026), "yono games which country" appears as a suggestion. That suggests many people cannot tell who operates these apps or where they are based. We could not establish that either.',
    'A Google Play search for "yono games" returned no listing titled "Yono Games". The results were unrelated slot and card games plus the two "Yono Rummy" namesakes described on the Yono Rummy profile.',
    'Trustpilot hosts a review page for the domain yonogames.com. We treat its reviews as unverified user accounts.',
    'The "Yono" in these names has no known connection to YONO by SBI, the State Bank of India banking app. SBI advises installing YONO only from official app stores.',
  ],
  sources: [
    ...yg.sources,
    { title: 'Trustpilot — reviews of yonogames.com', url: 'https://www.trustpilot.com/review/yonogames.com', accessed: D, kind: 'user-reviews' },
  ],
  indexable: true,
});

writeFileSync(f, JSON.stringify(apps, null, 2) + '\n');
console.log('enriched', yr.id, yg.id);
