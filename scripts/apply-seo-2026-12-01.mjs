// Applies the owner-approved metadata (docs/metadata-master-audit-2026-12-01.md, approved 2026-12-01)
// and the store checks done the same day. Provenance only; safe to re-run (idempotent on seo + store notes).
import { readFileSync, writeFileSync } from 'node:fs';
const f = new URL('../src/data/apps.json', import.meta.url);
const apps = JSON.parse(readFileSync(f, 'utf8'));
const P = JSON.parse(readFileSync('scripts/metadata-proposals.json', 'utf8'));
const C = JSON.parse(readFileSync('scripts/metadata-computed.json', 'utf8'));
const D = '2026-12-01';
const by = Object.fromEntries(apps.map((a) => [a.id, a]));

const JAIHO = ['jaiho-rummy', 'jaiho-spin', 'jaiho-slots', 'jaiho-777', 'jaiho-win', 'jaiho-arcade', 'jaiho-91'];
const S777 = ['yono-777', 'yn-777', 'svip-777', 'jaiho-777', 'spin-777', '777-game', 'hindi-777'];
const S101 = ['spin-101', '101z', 'bingo-101', 'spin-gold', 'spin-crush', 'spin-winner'];
const VIP = ['yono-vip', 'vip-rummy', 'neta-vip', 'svip-777'];

// Topic sections, related profiles and "which one is it?" notes, per the approved "Needs on page" column.
const X = {
  'yono-777': { topics: ['old-apk'], related: S777 },
  'yono-vip': { topics: ['old-apk'], related: VIP },
  'yono-slots': { topics: ['sbi-confusion'] },
  'yono-arcade': { topics: ['old-apk'] },
  'yono-all-games': { topics: ['directory'], note: '"Yono All Games" is used both for a single app and as a label for collections of Yono APKs. To see every app name in this family, browse the A–Z directory.' },
  'rummy-365': {},
  'jaiho-rummy': { related: JAIHO, note: 'Jaiho Rummy, Jaiho Spin, Jaiho Slots, Jaiho 777, Jaiho Win, Jaiho Arcade and Jaiho 91 all appear under the Jaiho name. We have not established that one publisher is behind all of them.' },
  'jaiho-slots': { related: JAIHO, note: 'Jaiho Slots is one of seven Jaiho-named apps in this directory. We have not established that one publisher is behind all of them.' },
  'game-rummy': { topics: ['old-apk', 'rummy-rules'] },
  'top-rummy': { topics: ['promo-codes'] },
  'vip-rummy': { related: VIP },
  'cash-rummy': { note: 'Searches also mention "Cash Rummy 666". We have not established whether that is a separate app or a version of Cash Rummy.' },
  'abc-rummy': { topics: ['old-apk'], note: 'Searches ask for the "original" ABC Rummy. Without an identified publisher, no file can be confirmed as the original, so treat every ABC Rummy APK as unverified.' },
  'gogo-rummy': { topics: ['login-safety'] },
  'ind-rummy': { topics: ['rummy-rules'], note: 'IND Rummy is an app name. "Indian Rummy" is the 13-card card game itself, and searches for one often surface the other.' },
  'inr-rummy': { note: 'INR Rummy is an app name, searched as "INR Rummy game 777". It is not the same thing as rummy played in rupees, and we have not linked it to a specific publisher.' },
  'love-rummy': { topics: ['login-safety', 'withdrawal-help'], note: 'Searches pair Love Rummy with "maharashtra gov in", login and withdrawal. On 1 December 2026 we found no Maharashtra government page, notice or listing connected with Love Rummy. Official Maharashtra government websites use the maharashtra.gov.in domain. A game or download page that borrows a government-style name or address is a warning sign.' },
  'ok-rummy': { topics: ['rummy-rules'], note: 'Most searches for "OK Rummy" are about rules ("ok rummy rules"). This page is about the app of that name on Yono lists. For how rummy is played, see our rules guide.' },
  'rumble-rummy': { topics: ['login-safety'] },
  'rummy-zip': { related: ['top-rummy', 'vip-rummy'], note: 'Searches for Rummy Zip drift to "Rummy Top" and "Rummy VIP". The names are similar, but we have not linked them to the same publisher.' },
  'winrummy': { related: ['yono-rummy'], note: '"WINRUMMY" searches often return "win rummy" and "Yono Rummy". We have no evidence that WINRUMMY and Yono Rummy are the same app.' },
  'money-rummy': { topics: ['withdrawal-help'] },
  'jaiho-spin': { related: JAIHO },
  '567-slots': { topics: ['old-apk'] },
  'super-slots': { note: 'Searches for "Super Slots" also return results for an online casino brand of the same name. We have not linked that brand to the Super Slots app on Indian Yono lists.' },
  'good-slots': { topics: ['old-apk'] },
  'spin-winner': { topics: ['promo-codes'], related: ['slots-winner'] },
  'spin-gold': { related: S101, note: 'Spin Gold is also searched as "Spin Gold 101". We have not established whether that is a separate app or a version of Spin Gold.' },
  'jaiho-777': { topics: ['old-apk'], related: S777 },
  '777-game': { related: S777, note: '"777" is a common slot-machine term, so many unrelated apps use it. This profile covers the "777 Game" named on Yono lists. Other 777 names are listed below.' },
  'hindi-777': { related: S777, note: 'Searches for "Hindi 777" often mean 777 Charlie, a 2022 film. This page is about the Hindi 777 game app named on Yono lists.' },
  'slots-winner': { related: ['spin-winner'], note: 'Slots Winner and Spin Winner are different names on Yono lists. We have not linked them to the same publisher.' },
  'yn-777': { related: S777, note: 'We have not established any relationship between Yn 777 and Yono 777. The similar names may be coincidental or deliberate.' },
  'share-slots': { topics: ['promo-codes'] },
  'slot-spin': { topics: ['old-apk'] },
  'spin-101': { related: S101, note: 'Several names share the "101" label: Spin 101, 101Z and Bingo 101, plus searches such as "spin gold 101" and "spin crush 101". We have not linked them to one publisher.' },
  'spin-777': { related: S777 },
  'spin-crush': { topics: ['promo-codes'], related: S101 },
  'spin-lucky': { note: '"Spin lucky" is also a generic phrase used by many lucky-wheel apps. This page covers the Spin Lucky app named on Yono lists.' },
  'yes-spin': { topics: ['old-apk'] },
  'jaiho-win': { topics: ['modded-apk', 'login-safety'], related: JAIHO },
  '101z': { related: ['789-jackpots', ...S101], note: '"101Z" searches also include "789" and "Spinfest". We have not established whether these are versions of 101Z or separate apps.' },
  'club-inr': { related: ['ind-club', 'inr-rummy'], note: 'Club INR is also searched as "INR Club". It is a different name from IND Club, and we have not linked the two.' },
  'ind-club': { topics: ['telegram-links'], related: ['club-inr'] },
  'jaiho-91': { topics: ['login-safety'], related: JAIHO },
  'mbm-bet': { topics: ['login-safety'] },
  'neta-vip': { related: VIP },
  'rush-gala': { note: 'Searches also mention "Rush Gold". We have not established whether it is related to Rush Gala.' },
  'spindost': { topics: ['promo-codes'], note: 'Spindost is also written "Spin Dost". Searches lead to a bonus-code website. We do not link to such sites or publish codes.' },
  'jaiho-arcade': { topics: ['old-apk', 'telegram-links'], related: JAIHO },
  'teen-patti-gold': { note: 'To identify Moonfrog\'s original Teen Patti Gold on Google Play, check that the developer is shown as Moonfrog and the package is com.teenpatti.hd.gold. A file from elsewhere using the same name may be a different app.' },
  'teen-patti-guru': { related: ['teen-patti-gold', 'teen-patti-master'] },
  'teen-patti-master': { related: ['teen-patti-gold', 'teen-patti-guru'] },
  'bingo-101': { topics: ['login-safety'], related: S101 },
  'ind-bingo': { topics: ['promo-codes', 'login-safety'], related: ['789-jackpots', 'rummy-365'], note: 'IND Bingo is also searched with "365" and "789". We have not established whether these are versions of IND Bingo or separate apps.' },
  '789-jackpots': { related: ['101z', 'ind-bingo'], note: 'The label "789" also appears in searches for 101Z and IND Bingo. We have not linked these names to one publisher.' },
};

// Store checks run on 2026-12-01 (Google Play India search pages and the App Store search API, country=in).
const play = (q) => ({ title: `Google Play search (India): "${q}"`, url: `https://play.google.com/store/search?q=${encodeURIComponent(q).replace(/%20/g, '+')}&c=apps&hl=en_IN&gl=IN`, accessed: D, kind: 'official-store' });
const ios = (q) => ({ title: `App Store search (India): "${q}"`, url: `https://itunes.apple.com/search?term=${encodeURIComponent(q).replace(/%20/g, '+')}&country=in&entity=software`, accessed: D, kind: 'official-store' });
const noPlay = (n) => `A Google Play search (India) on 1 December 2026 found no listing titled "${n}" among the top results.`;
const noIos = (n) => `An App Store search (India) on 1 December 2026 found no app titled "${n}".`;
const STORE = {
  'hi-rummy': [[noPlay('Hi Rummy')], [play('Hi Rummy')]],
  'rummy-888': [[noPlay('Rummy 888')], [play('Rummy 888')]],
  'rummy-365': [[noPlay('Rummy 365'), noIos('Rummy 365')], [play('Rummy 365'), ios('Rummy 365')]],
  'jaiho-spin': [[noPlay('Jaiho Spin'), noIos('Jaiho Spin')], [play('Jaiho Spin'), ios('Jaiho Spin')]],
  '567-slots': [[noIos('567 Slots')], [ios('567 Slots')]],
  'vip-rummy': [[noIos('VIP Rummy')], [ios('VIP Rummy')]],
  'jaiho-777': [[noIos('Jaiho 777')], [ios('Jaiho 777')]],
  'jaiho-arcade': [[noIos('Jaiho Arcade')], [ios('Jaiho Arcade')]],
  'mbm-bet': [[noIos('MBM Bet')], [ios('MBM Bet')]],
  'jaiho-91': [[
    'A Google Play listing titled "Jaiho 91" (package com.game.jaihonineone) is published by DAS ELECTRIC. It is in the Casino category, rated 18+, with 1K+ installs, and was updated on 1 December 2026. Its description calls the app "Rummy Fun Game", a free arcade hub of mini-games with coins and daily spins, including games described in terms of payouts and cashing out. It does not state that it uses no real money, so we cite the listing but do not link to it. We have not established whether it is the Jaiho 91 named on Yono lists.',
  ], [play('Jaiho 91'), { title: 'Google Play listing com.game.jaihonineone (Casino category; not linked)', url: 'https://play.google.com/store/apps/details?id=com.game.jaihonineone', accessed: D, kind: 'store-unlinked' }]],
};

for (const a of apps) {
  const p = P[a.id];
  if (!p) throw new Error(`no approved metadata for ${a.id}`);
  const c = C[a.id] ?? { secondary: [], phrases: [] };
  const x = X[a.id] ?? {};
  // Related ids that no longer exist (apps removed 2026-12-01) are dropped.
  a.seo = {
    title: p.title, description: p.description, primaryKeyword: p.primary,
    secondaryKeywords: c.secondary, searchPhrases: c.phrases, hook: p.hook,
    topics: x.topics ?? [], related: (x.related ?? []).filter((r) => r !== a.id && by[r]),
    ...(x.note ? { note: x.note } : {}),
  };
  const s = STORE[a.id];
  if (s) {
    for (const n of s[0]) if (!a.editorialNotes.includes(n)) a.editorialNotes.push(n);
    for (const src of s[1]) if (!a.sources.some((o) => o.url === src.url)) a.sources.push(src);
    a.lastChecked = D;
  }
}
writeFileSync(f, JSON.stringify(apps, null, 2) + '\n');
console.log(`seo applied to ${apps.length} apps; store notes added to ${Object.keys(STORE).length}`);
