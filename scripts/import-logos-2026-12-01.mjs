// Imports owner-supplied app logos from "WEBP YONO LOGO/" into public/icons/apps/{id}.webp (128px, ~4-8 KB)
// and records provenance in apps.json (icon.source = "owner-supplied"). Re-runnable.
import sharp from 'sharp';
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
const SRC = 'WEBP YONO LOGO';
const OUT = 'public/icons/apps';
mkdirSync(OUT, { recursive: true });
const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const norm = (s) => s.toLowerCase().replace(/\.(webp|png|jpe?g)$/, '').replace(/[^a-z0-9]/g, '');
const PRIORITY = { webp: 0, png: 1, jpg: 2, jpeg: 2 };
const ext = (f) => f.split('.').pop().toLowerCase();
const index = new Map();
for (const a of apps) for (const n of [a.name, a.id, ...a.aliases]) index.set(norm(n), a);
// Explicit decisions (see conversation of 2026-12-01).
const FIX = { jahio777: 'jaiho-777' };
const SKIP = {
  'Jaiho-Arcade.webp': 'byte-identical duplicate of "Jaiho Arcade.webp"',
  'at9zwghcmujmrj8fze1h.webp': 'second Love Rummy icon; "Love Rummy.webp" used',
};
// Owner confirmed (2026-12-01) that these three apps use the same logo.
const NOTE = {
  'yono-games': 'The same logo is used for Yono Rummy and Yono Slots.',
  'yono-slots': 'The same logo is used for Yono Games and Yono Rummy.',
  'yono-rummy': 'This is the logo of the APK version. The two Google Play games named Yono Rummy have their own listings. The same logo is used for Yono Games and Yono Slots.',
};
const done = [], skipped = [], unmatched = [];
// WebP first, then PNG, then JPG: when an app has several files, the first one wins and the rest are reported.
const assigned = new Map();
const files = readdirSync(SRC).filter((x) => ext(x) in PRIORITY).sort((a, b) => PRIORITY[ext(a)] - PRIORITY[ext(b)] || a.localeCompare(b));
for (const f of files) {
  if (SKIP[f]) { skipped.push(`${f}: ${SKIP[f]}`); continue; }
  const a = FIX[norm(f)] ? apps.find((x) => x.id === FIX[norm(f)]) : index.get(norm(f));
  if (!a) { unmatched.push(f); continue; }
  if (assigned.has(a.id)) { skipped.push(`${f}: ${a.name} already uses "${assigned.get(a.id)}"`); continue; }
  assigned.set(a.id, f);
  // "contain" keeps non-square logos (e.g. VIP Rummy 536x504) whole instead of cropping them.
  await sharp(`${SRC}/${f}`).resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 82 }).toFile(`${OUT}/${a.id}.webp`);
  a.icon = { src: `/icons/apps/${a.id}.webp`, source: 'owner-supplied', file: f, ...(NOTE[a.id] ? { note: NOTE[a.id] } : {}) };
  done.push(`${f} → ${a.id}`);
}
writeFileSync('src/data/apps.json', JSON.stringify(apps, null, 2) + '\n');
console.log(`imported ${done.length}`); done.forEach((d) => console.log('  ' + d));
console.log(`skipped ${skipped.length}`); skipped.forEach((d) => console.log('  ' + d));
console.log(`unmatched ${unmatched.length}: ${unmatched.join(', ')}`);
console.log(`apps without a logo: ${apps.filter((a) => !a.icon).map((a) => a.name).join(', ')}`);
