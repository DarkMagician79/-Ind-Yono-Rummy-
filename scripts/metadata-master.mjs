// Metadata master audit (revision 2) for every app profile.
// Inputs: dist/ (current metadata), src/data/apps.json, scripts/metadata-proposals.json,
//         scripts/autocomplete-extended-2026-12-01.json (Google Autocomplete India, name x 6 modifiers).
// Outputs: docs/metadata-master-audit-2026-12-01.md, docs/metadata-master-apps.csv, docs/keyword-master-sheet.csv
// Run after `npm run build`: node scripts/metadata-master.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const P = JSON.parse(readFileSync('scripts/metadata-proposals.json', 'utf8'));
const AC = JSON.parse(readFileSync('scripts/autocomplete-extended-2026-12-01.json', 'utf8'));
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const GROUPS = {
  A: 'Priority: Yono-branded apps', B: 'Rummy apps', C: 'Slots and spin apps', D: 'Multi-game platforms', E: 'Other apps (Teen Patti, bingo, jackpot)',
};

// ---- Keyword intent classification (applied to the suggestion with the app name removed) ----
function classify(app, s) {
  const n = norm(app.name);
  const ns = norm(s);
  if (!ns.includes(n) && !(app.aliases ?? []).some((a) => ns.includes(norm(a)))) return 'noise';
  const rest = ' ' + s.toLowerCase().replace(new RegExp(app.name.toLowerCase().split(/\s+/).join('\\s*'), 'i'), ' ') + ' ';
  if (/promo|bonus|gift code|real cash|real money|withdraw|\bcash\b|reward|giveaway|treasure|gems|no ban|no verification|\bmod\b/.test(rest)) return 'money-promo';
  if (/login|password|sign ?in|telegram/.test(rest)) return 'login';
  if (/apk|download|install|version|uptodown|apkpure|play store|\bios\b|iphone|android|\blink\b|update|\bold\b|\bnew\b|latest|20\d\d|\bfile\b|\bdl\b/.test(rest)) return 'download';
  if (/^\s*(what|which|is|how|why)\b|rules|difference|mean|calculator|similar|\blist\b|google|website|\.in\b|charlie|review|country/.test(rest)) return 'informational';
  return 'navigational';
}
const TARGETABLE = new Set(['navigational', 'download', 'informational', 'login']);

// ---- Build per-app keyword data ----
const rows = [];
const kwSheet = [];
for (const a of apps) {
  const p = P[a.id];
  if (!p) throw new Error(`No proposal for ${a.id}`);
  const ac = AC.apps[a.id] ?? { all: [] };
  // Owner-excluded brand (removed 2026-12-01): suggestions mentioning it are dropped everywhere.
  const EXCLUDED = /diwa/i;
  const sugg = ac.all.filter((s) => norm(s) !== norm(a.name) && !EXCLUDED.test(s));
  const tagged = sugg.map((s) => ({ s, intent: classify(a, s) }));
  tagged.forEach((t) => kwSheet.push({ app: a.name, id: a.id, keyword: t.s, intent: t.intent, targeted: TARGETABLE.has(t.intent) ? 'yes' : 'no' }));
  const usable = tagged.filter((t) => TARGETABLE.has(t.intent));
  const words = (s) => s.trim().split(/\s+/).length;
  const nameWords = words(a.name);
  const secondary = usable.filter((t) => words(t.s) - nameWords <= 2).map((t) => t.s).slice(0, 5);
  const longtail = usable.filter((t) => words(t.s) - nameWords >= 3).map((t) => t.s).slice(0, 6);
  const counts = {};
  tagged.forEach((t) => (counts[t.intent] = (counts[t.intent] ?? 0) + 1));
  const ranked = Object.entries(counts).filter(([k]) => k !== 'noise').sort((x, y) => y[1] - x[1]);
  const dominant = ranked.length ? ranked[0][0] : 'navigational (no suggestions; brand lookup assumed)';

  const f = `dist/apps/${a.id}/index.html`;
  const html = existsSync(f) ? readFileSync(f, 'utf8') : '';
  const curT = dec(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const curD = dec(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const indexed = !/noindex/.test(html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '');

  const promoRec = a.storeListings.length
    ? `None. The store listing(s) state no real money or cash rewards; the hook "${p.hook}" is used instead.`
    : `None. No verified offer exists; the hook "${p.hook}" is used instead.`;
  rows.push({ a, p, tagged, secondary, longtail, counts, dominant, curT, curD, indexed, promoRec, checks: [], overlaps: [] });
}

// ---- Overlap / cannibalisation detection ----
for (const r of rows) {
  for (const t of r.tagged) {
    for (const o of rows) {
      if (o === r) continue;
      const on = norm(o.a.name);
      if (on.length < 4 || norm(r.a.name).includes(on)) continue;
      if (norm(t.s).includes(on)) r.overlaps.push(`"${t.s}" → ${o.a.name}`);
    }
  }
}
const CLUSTERS = [
  ['"777" names', ['yono-777', 'yn-777', 'svip-777', 'jaiho-777', 'spin-777', '777-game', 'hindi-777'], 'Each page targets its full name ("yono 777", "jaiho 777 apk"...). Only /apps/777-game/ uses the bare "777 game". Yn 777 deliberately compares itself with Yono 777 and links to it.'],
  ['"101" names', ['101z', 'spin-101', 'bingo-101', 'spin-gold', 'spin-winner', 'spin-crush'], 'Autocomplete links them ("spin gold 101 apk", "bingo 101 z apk", "spin crush 101"). Each title uses its own name, and Spin 101 carries the "101 family" section with cross-links.'],
  ['"789" names', ['789-jackpots', '101z', 'ind-bingo'], 'The suggestions "101z apk 789" and "ind bingo 789 apk" exist. 789 Jackpots owns the "789" topic and links out.'],
  ['VIP names', ['yono-vip', 'vip-rummy', 'neta-vip', 'svip-777'], 'Yono VIP targets "yono vip app"; VIP Rummy targets "vip rummy"; Neta VIP targets "neta vip app". Each pair cross-links.'],
  ['Winner names', ['spin-winner', 'slots-winner'], 'Slots Winner\'s hook is the disambiguation from Spin Winner.'],
  ['INR / IND / Club names', ['club-inr', 'ind-club', 'inr-rummy', 'ind-rummy', 'ind-slots', 'ind-bingo'], 'Autocomplete mixes "inr club" with "club inr" and "indian club" with "ind club". Each page names its counterpart.'],
  ['Generic rummy terms', ['ind-rummy', 'inr-rummy', 'ok-rummy', 'game-rummy', 'winrummy'], 'Do NOT target "indian rummy", "rummy rules", "rupee rummy" or "win rummy" on these profiles. Those belong to guides. Titles lead with the exact app name.'],
  ['Yono Rummy vs WINRUMMY', ['yono-rummy', 'winrummy'], 'The suggestion "winrummy" also returns "yono rummy". Only /apps/yono-rummy/ targets "yono rummy".'],
  ['All-games terms', ['yono-all-games', 'yono-games'], '/apps/ (the directory) owns "all yono games list". Yono All Games targets "yono all games apk", and Yono Games targets "yono games".'],
  ['Jaiho family', ['jaiho-rummy', 'jaiho-spin', 'jaiho-slots', 'jaiho-777', 'jaiho-win', 'jaiho-arcade', 'jaiho-91'], 'Each title names a distinct Jaiho product. Jaiho Rummy and Jaiho Slots carry the family overview, to avoid seven near-identical pages.'],
  ['Rummy Zip lookalikes', ['rummy-zip', 'top-rummy', 'vip-rummy'], 'The suggestions for "rummy zip" drift to "rummy top" and "rummy vip". Rummy Zip\'s hook is the disambiguation.'],
];

// ---- Checks ----
const LEGAL = /\b(legal|illegal|law|laws|ban|banned|prohibit\w*|act\b|lawful)\b/i;
const PROMO = /sign ?up (&|and) get|join now|welcome (bonus|offer)|get bonus|₹|download now|free cash|guaranteed|claim (your|now)/i;
const seenT = new Map(), seenD = new Map(), seenPK = new Map();
for (const r of rows) {
  const { a, p } = r;
  if (p.title.length > 60) r.checks.push(`title ${p.title.length} chars (>60)`);
  if (p.description.length < 120 || p.description.length > 160) r.checks.push(`description ${p.description.length} chars`);
  if (!p.title.toLowerCase().startsWith(a.name.toLowerCase())) r.checks.push('title does not start with app name');
  if (LEGAL.test(p.title) || LEGAL.test(p.description)) r.checks.push('legal wording present');
  if (PROMO.test(p.title) || PROMO.test(p.description)) r.checks.push('promotional offer wording present');
  if (/Unverified App Listing/i.test(p.title)) r.checks.push('generic title');
  for (const [m, k] of [[seenT, p.title], [seenD, p.description], [seenPK, p.primary]]) (m.get(k) ?? m.set(k, []).get(k)).push(a.id);
}
for (const [label, m] of [['title', seenT], ['description', seenD], ['primary keyword', seenPK]])
  for (const [, ids] of m) if (ids.length > 1) rows.filter((r) => ids.includes(r.a.id)).forEach((r) => r.checks.push(`duplicate ${label} with ${ids.filter((i) => i !== r.a.id).join(', ')}`));
// Repetition check: no two titles may share the same text after the app name.
const tails = new Map();
for (const r of rows) { const t = r.p.title.slice(r.a.name.length).trim().toLowerCase(); (tails.get(t) ?? tails.set(t, []).get(t)).push(r.a.id); }
for (const [, ids] of tails) if (ids.length > 1) rows.filter((r) => ids.includes(r.a.id)).forEach((r) => r.checks.push('title pattern repeated verbatim'));

// ---- Report ----
const esc = (s) => String(s).replace(/\|/g, '\\|');
const failing = rows.filter((r) => r.checks.length);
const intentTotals = {};
kwSheet.forEach((k) => (intentTotals[k.intent] = (intentTotals[k.intent] ?? 0) + 1));
const noSugg = rows.filter((r) => !r.tagged.length);

let md = `# Metadata master audit: all ${rows.length} app profiles (revision 2)

**Date:** 1 December 2026 · **Status:** proposals for owner review. Nothing has been applied to the site, committed or deployed.

## Method
- **Keyword research:** Google Autocomplete (India, \`hl=en&gl=in\`). Each app name was queried on its own and with the modifiers *apk, game, download, login, app*, giving **${AC.modifiers.length * rows.length} queries** in total. Raw results are in \`scripts/autocomplete-extended-2026-12-01.json\`.
- **No search volumes** are given. Autocomplete shows that a phrase is searched, not how often. Suggestion order is the only relative signal.
- **Intent classes** (assigned to each suggestion after removing the app name): *navigational* (the name alone, or with app/game), *download* (apk, version, iOS, link…), *login*, *informational* (what, which, list, rules, website…), *money-promo* (promo, bonus, cash, withdrawal, rewards…) and *noise* (the suggestion does not contain the app name).
- **What gets targeted:** navigational, download, login and informational keywords. Money-promo keywords are recorded in the sheet but not targeted. Noise is dropped.
- **Writing rules:** each title starts with the app name, is 60 characters or fewer, and renders without the site suffix. Each description is 120–160 characters. Titles and descriptions are unique, contain no legal wording, no offer claims and no promise of a download. Each app has a distinct click hook drawn from its own autocomplete data.

## Summary
| | |
|---|---|
| Apps audited | **${rows.length}** (A ${rows.filter((r) => r.p.group === 'A').length} · B ${rows.filter((r) => r.p.group === 'B').length} · C ${rows.filter((r) => r.p.group === 'C').length} · D ${rows.filter((r) => r.p.group === 'D').length} · E ${rows.filter((r) => r.p.group === 'E').length}) |
| Autocomplete suggestions collected | ${kwSheet.length}: ${Object.entries(intentTotals).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${v}`).join(' · ')} |
| Apps with no suggestions | ${noSugg.length} (${noSugg.map((r) => r.a.name).join(', ')}). The primary keyword for these is the exact name. |
| Current titles using "Unverified App Listing" | ${rows.filter((r) => /Unverified App Listing/.test(r.curT)).length} |
| Proposals failing automated checks | **${failing.length}** |
| Currently indexed profiles | ${rows.filter((r) => r.indexed).length}. The other ${rows.filter((r) => !r.indexed).length} are noindex until researched, so their new metadata will not reach Google until they are indexed. |

## Cannibalisation map and resolutions
| Cluster | Profiles | Resolution |
|---|---|---|
${CLUSTERS.map(([n, ids, res]) => `| ${n} | ${ids.map((i) => rows.find((r) => r.a.id === i)?.a.name ?? i).join(', ')} | ${esc(res)} |`).join('\n')}

Overlaps detected automatically (a suggestion for one app contains another app's name):
${rows.filter((r) => r.overlaps.length).map((r) => `- **${r.a.name}**: ${[...new Set(r.overlaps)].join('; ')}`).join('\n') || '- none'}

## Implementation plan after approval (not done)
1. Add an optional \`seo\` field (title, description, primaryKeyword, secondaryKeywords) to the app schema, and use it in \`[slug].astro\` with the current text as fallback. Add a \`brandSuffix={false}\` option to Base.
2. Add a short "What people search for" block to each profile, built from its targeted keywords, so that every hook in the metadata is answered on the page.
3. Write the sections listed under **Needs on page**, and do the store checks marked there. Love Rummy's "maharashtra gov in" hook must be researched before it is published.
4. Extend \`npm run qa\` with the same length, uniqueness, legal-wording and offer-wording checks.
`;

for (const g of Object.keys(GROUPS)) {
  const list = rows.filter((r) => r.p.group === g);
  md += `\n## ${g}. ${GROUPS[g]} (${list.length})\n\n| App | Proposed title | Chars | Primary keyword | Dominant intent | Checks |\n|---|---|---|---|---|---|\n`;
  md += list.map((r) => `| [${esc(r.a.name)}](#${r.a.id}) | ${esc(r.p.title)} | ${r.p.title.length} | ${esc(r.p.primary)} | ${r.dominant} | ${r.checks.length ? '⚠ ' + esc(r.checks.join('; ')) : 'pass'} |`).join('\n') + '\n';
  for (const r of list) {
    const ev = r.tagged.length ? r.tagged.slice(0, 10).map((t) => `${t.s} *(${t.intent})*`).join(' · ') : 'no suggestions returned for any of the 6 queries';
    md += `
### <a id="${r.a.id}"></a>${r.a.name}
| Field | Value |
|---|---|
| Profile | \`/apps/${r.a.id}/\` · ${r.a.verificationStatus} · ${r.indexed ? 'indexed' : 'noindex'} |
| Current title | ${esc(r.curT)} |
| **Proposed title** | **${esc(r.p.title)}** (${r.p.title.length}) |
| Current description | ${esc(r.curD)} |
| **Proposed description** | **${esc(r.p.description)}** (${r.p.description.length}) |
| Primary keyword | ${esc(r.p.primary)} |
| Secondary cluster | ${esc(r.secondary.join(', ') || '(exact name only)')} |
| Long-tail | ${esc(r.longtail.join(', ') || 'none found')} |
| Search intent | Dominant: **${r.dominant}**. Mix: ${Object.entries(r.counts).map(([k, v]) => `${k} ${v}`).join(', ') || 'n/a'} |
| CTR hook | ${esc(r.p.hook)} |
| Promotional wording | ${esc(r.promoRec)} |
| Keyword evidence | ${esc(ev)} |
| Overlaps | ${esc([...new Set(r.overlaps)].join('; ') || 'none detected')} |
| Needs on page | ${esc(r.p.needs.join('; ') || 'nothing extra')} |
| Checks | ${r.checks.length ? '⚠ ' + esc(r.checks.join('; ')) : 'pass'} |
| Approval | ☐ Pending owner review |
`;
  }
}
writeFileSync('docs/metadata-master-audit-2026-12-01.md', md);

const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
const appCsv = [
  ['Group', 'App', 'Slug', 'Verification', 'Indexed', 'Current title', 'Proposed title', 'Title chars', 'Current description', 'Proposed description', 'Desc chars', 'Primary keyword', 'Secondary cluster', 'Long-tail', 'Dominant intent', 'CTR hook', 'Promotional wording', 'Overlaps', 'Needs on page', 'Checks', 'Approval'],
  ...rows.map((r) => [r.p.group, r.a.name, r.a.id, r.a.verificationStatus, r.indexed ? 'yes' : 'no', r.curT, r.p.title, r.p.title.length, r.curD, r.p.description, r.p.description.length, r.p.primary, r.secondary.join('; '), r.longtail.join('; '), r.dominant, r.p.hook, r.promoRec, [...new Set(r.overlaps)].join('; '), r.p.needs.join('; '), r.checks.join('; ') || 'pass', 'Pending owner review']),
].map((row) => row.map(q).join(',')).join('\r\n');
writeFileSync('docs/metadata-master-apps.csv', '﻿' + appCsv);
const kwCsv = [['App', 'Slug', 'Keyword (Google Autocomplete India, 2026-12-01)', 'Intent', 'Targeted'], ...kwSheet.map((k) => [k.app, k.id, k.keyword, k.intent, k.targeted])].map((row) => row.map(q).join(',')).join('\r\n');
writeFileSync('docs/keyword-master-sheet.csv', '﻿' + kwCsv);

writeFileSync('scripts/metadata-computed.json', JSON.stringify(Object.fromEntries(rows.map((r) => [r.a.id, { secondary: r.secondary, longtail: r.longtail, phrases: r.tagged.filter((t) => TARGETABLE.has(t.intent)).map((t) => t.s).slice(0, 8) }])), null, 1));
console.log(`${rows.length} apps; ${kwSheet.length} keywords; ${failing.length} failing`);
failing.forEach((r) => console.log(' ', r.a.id, '→', r.checks.join('; ')));
