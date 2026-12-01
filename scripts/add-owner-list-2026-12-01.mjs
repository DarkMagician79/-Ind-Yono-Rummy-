// Adds app names supplied by the site owner on 2026-12-01. Provenance only; do not re-run.
// Categories are assigned from the name alone and say so on the page. No download links are stored, by policy.
import { readFileSync, writeFileSync } from 'node:fs';
const f = new URL('../src/data/apps.json', import.meta.url);
const apps = JSON.parse(readFileSync(f, 'utf8'));
const D = '2026-12-01';
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const NEW = {
  rummy: ['123 Rummy', 'VIP Rummy', 'Cash Rummy', 'ABC Rummy', 'Gogo Rummy', 'Hi Rummy', 'IND Rummy', 'INR Rummy', 'Love Rummy', 'OK Rummy', 'Rumble Rummy', 'Rummy Zip', 'Rummy77', 'Rummy 888', 'WINRUMMY', 'Money Rummy'],
  slots: ['IND Slots', 'Share Slots', 'Slot Spin', 'Spin 101', 'Spin 777', 'Spin Crush', 'Jeet Spin', 'Spin Lucky', 'Yes Spin'],
  'multi-game': ['101Z', 'Club INR', 'IND Club', 'Jaiho 91', 'Maha Games', 'MBM Bet', 'Neta VIP', 'Rush Gala', 'Spindost', 'Rummy Ludo'],
};
const unv = () => ({ value: null, status: 'unverified', note: 'Not yet researched.' });
const ids = new Set(apps.map((a) => a.id));
let added = 0;
for (const [category, names] of Object.entries(NEW)) {
  for (const name of names) {
    const id = slug(name);
    if (ids.has(id)) throw new Error(`duplicate id ${id}`);
    apps.push({
      id, name, aliases: [], category,
      sources: [{ title: 'Name supplied by the site owner for research (list of 1 December 2026). Not yet observed on a citable public page.', accessed: D, kind: 'owner-submitted' }],
      description: `${name} is a name awaiting research. It was added from a list of "Yono"-style apps, and we have not yet found it on a public source we can cite. Its publisher, distribution, game type and whether it involves real money are unverified. Its category is assigned from the name only.`,
      realMoney: 'unknown', distribution: 'unknown',
      facts: { developer: unv(), packageName: unv(), version: unv(), androidRequirement: unv() },
      storeListings: [], verificationStatus: 'unverified', editorialNotes: [], indexable: false,
      addedOn: D, lastChecked: D,
    });
    ids.add(id); added++;
  }
}
// Spelling variants from the same list map to existing entries.
const alias = { '789-jackpots': '789 Jackpot', 'hindi-777': 'Hindi777', 'jaiho-slots': 'Jaiho Slot' };
for (const [id, al] of Object.entries(alias)) { const a = apps.find((x) => x.id === id); if (!a.aliases.includes(al)) a.aliases.push(al); }
writeFileSync(f, JSON.stringify(apps, null, 2) + '\n');
console.log(`added ${added}; total ${apps.length}`);
