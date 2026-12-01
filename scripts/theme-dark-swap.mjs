// One-off migration to the dark "game portal" theme (2026-12-01): swaps colour classes whose meaning flips on a
// dark background (dark-green text, light-on-dark "paper" text) to the new "cream" text token.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk('src').filter((f) => /\.(astro|ts|md)$/.test(f));
const RULES = [
  [/hover:text-forest-900/g, 'hover:text-cream'],
  [/text-forest-(900|800)/g, 'text-cream'],
  [/placeholder:text-paper\/55/g, 'placeholder:text-cream/55'],
  [/hover:text-paper\b/g, 'hover:text-cream'],
  [/text-paper\/(\d+)/g, 'text-cream/$1'],
  [/text-paper\b/g, 'text-cream'],
  [/text-emerald-100\/90/g, 'text-ink-2'],
  [/hover:border-forest-700/g, 'hover:border-emerald-600/70'],
  [/focus:border-forest-700/g, 'focus:border-emerald-600'],
];
let total = 0; const changed = [];
for (const f of files) {
  const before = readFileSync(f, 'utf8');
  let s = before;
  for (const [re, to] of RULES) s = s.replace(re, (...m) => { total++; return to.replace('$1', m[1] ?? ''); });
  if (s !== before) { writeFileSync(f, s); changed.push(f); }
}
console.log(`replacements: ${total} in ${changed.length} files`);
