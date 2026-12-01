// One-off seed generator. Kept in the repo so the provenance of the initial entries is auditable.
// Every entry below was observed by name on a third-party listing on 2026-12-01. Nothing else is asserted.
import { writeFileSync } from 'node:fs';

const D = '2026-12-01';
const SRC = {
  P: { title: 'perplexityaimagazine.com — "All Yono Game" list', url: 'https://perplexityaimagazine.com/blog/all-yono-game/', accessed: D, kind: 'third-party-listing' },
  Y: { title: 'yonostore.pages.dev — "Yono App Game Types"', url: 'https://yonostore.pages.dev/blog/yono-app-game-types', accessed: D, kind: 'third-party-listing' },
  Z: { title: 'zigya.com — "All Yono Games" list (seen in a search-result snippet; direct fetch returned HTTP 525)', url: 'https://www.zigya.com/blog/all-yono-games-complete-list-android', accessed: D, kind: 'search-snippet' },
  ZJ: { title: 'zigya.com — "joy rummy" page (seen as a search result title)', url: 'https://zigya.com/joy-rummy', accessed: D, kind: 'search-snippet' },
};

const rows = [
  ['yono-rummy','Yono Rummy','rummy',['Y','P']],
  ['teen-patti-master','Teen Patti Master','teen-patti',['Y','P'],['Teenpatti Master']],
  ['teen-patti-gold','Teen Patti Gold','teen-patti',['Y','P'],['Teenpatti Gold']],
  ['yono-slots','Yono Slots','slots',['P']],
  ['yono-777','Yono 777','slots',['P','Z']],
  ['jaiho-spin','Jaiho Spin','slots',['P']],
  ['bingo-101','Bingo 101','arcade-bingo',['P']],
  ['yono-vip','Yono VIP','multi-game',['P','Z'],['Yono Vip']],
  ['yono-all-games','Yono All Games','multi-game',['P']],
  ['rummy-91','Rummy 91','rummy',['P']],
  ['rummy-365','Rummy 365','rummy',['P']],
  ['boss-rummy','Boss Rummy','rummy',['P']],
  ['jaiho-rummy','Jaiho Rummy','rummy',['P']],
  ['567-slots','567 Slots','slots',['P','Z']],
  ['super-slots','Super Slots','slots',['P']],
  ['jaiho-slots','Jaiho Slots','slots',['P']],
  ['good-slots','Good Slots','slots',['P']],
  ['spin-winner','Spin Winner','slots',['P']],
  ['spin-gold','Spin Gold','slots',['P']],
  ['svip-777','SVIP 777','slots',['P']],
  ['yono-arcade','Yono Arcade','arcade-bingo',['P']],
  ['ind-bingo','IND Bingo','arcade-bingo',['P']],
  ['789-jackpots','789 Jackpots','arcade-bingo',['P','Z'],['789 Jackpot']],
  ['jaiho-win','Jaiho Win','multi-game',['P','Z']],
  ['yono-games','Yono Games','multi-game',['Y','Z']],
  ['spin-rummy','Spin Rummy','rummy',['Y']],
  ['game-rummy','Game Rummy','rummy',['Y']],
  ['max-rummy','Max Rummy','rummy',['Y']],
  ['jaiho-777','Jaiho 777','slots',['Y','Z']],
  ['top-rummy','Top Rummy','rummy',['Z']],
  ['teen-patti-guru','Teen Patti Guru','teen-patti',['Z']],
  ['jaiho-arcade','Jaiho Arcade','arcade-bingo',['Z']],
  ['777-game','777 Game','slots',['Z']],
  ['hindi-777','Hindi 777','slots',['Z']],
  ['saga-slots','Saga Slots','slots',['Z']],
  ['slots-winner','Slots Winner','slots',['Z']],
  ['yn-777','Yn 777','slots',['Z']],
  ['joy-rummy','Joy Rummy','rummy',['ZJ']],
];

const unv = (note = 'Not stated by any source we checked.') => ({ value: null, status: 'unverified', note });

const apps = rows.map(([id, name, category, src, aliases = []]) => ({
  id, name, aliases, category,
  sources: src.map((k) => SRC[k]),
  description: `${name} is a name that appears on third-party "Yono" app lists. Those lists describe these apps as card, slot or casino-style games, many involving real money. We have not identified a developer, package name or official distribution channel for this name.`,
  realMoney: 'reported-by-third-parties',
  distribution: 'apk-reported',
  facts: {
    developer: unv(), packageName: unv(), version: unv(), androidRequirement: unv(),
  },
  storeListings: [],
  verificationStatus: 'unverified',
  editorialNotes: [],
  indexable: false,
  addedOn: D,
  lastChecked: D,
}));
writeFileSync(new URL('../src/data/apps.json', import.meta.url), JSON.stringify(apps, null, 2) + '\n');
console.log(`wrote ${apps.length} apps`);
