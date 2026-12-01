// Deep check of each app's .com domain (owner's list of 2026-12-01): RDAP registration (via rdap.org bootstrap),
// redirect chain, page title, and any APK link on the homepage or one linked "download" page.
// APK files are NEVER downloaded: only a HEAD request for size/date/host. Output: scripts/domain-deep-check-2026-12-01.json
import { readFileSync, writeFileSync } from 'node:fs';

const DEFAULT_LIST = `101Z|123 Rummy|567 Slots|VIP Rummy|789 Jackpot|Cash Rummy|ABC Rummy|Bingo 101|Boss Rummy|Club INR|Game Rummy|Gogo Rummy|Hi Rummy|Hindi777|IND Club|IND Rummy|IND Slots|INR Rummy|Jaiho 777|Jaiho Arcade|Jaiho Rummy|Jaiho Slot|Jaiho Spin|Jaiho Win|Jaiho 91|Joy Rummy|Love Rummy|Maha Games|Max Rummy|MBM Bet|Neta VIP|OK Rummy|Rumble Rummy|Rummy 91|Rummy Zip|Rummy77|Rummy 888|Rummy Ludo|Saga Slots|Share Slots|Slot Spin|Slots Winner|Spin 101|Spin 777|Spin Crush|Spin Gold|Spin Rummy|Spin Winner|Top Rummy|Yono 777|Yono Arcade|Yono Games|Yono Rummy|Yono Slots|Yono VIP|Jeet Spin|WINRUMMY|Money Rummy|Rush Gala|Spin Lucky|Yes Spin`.split('|');
// Optional: node scripts/domain-deep-check-all.mjs "Name A|Name B" checks only those names and merges into the existing results.
const LIST = process.argv[2] ? process.argv[2].split('|') : DEFAULT_LIST;
const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const idx = new Map();
for (const a of apps) for (const n of [a.name, ...a.aliases]) idx.set(norm(n), a);
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' };
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

async function fetchText(url, ms = 15000) {
  const ctl = AbortSignal.timeout(ms);
  const r = await fetch(url, { headers: UA, redirect: 'follow', signal: ctl });
  const buf = await r.arrayBuffer();
  return { status: r.status, url: r.url, html: new TextDecoder().decode(buf.slice(0, 400000)) };
}
async function rdap(domain) {
  try {
    const r = await fetch(`https://rdap.org/domain/${domain}`, { headers: UA, signal: AbortSignal.timeout(15000) });
    if (!r.ok) return { ok: false, status: r.status };
    const j = await r.json();
    const ev = Object.fromEntries((j.events ?? []).map((e) => [e.eventAction, e.eventDate?.slice(0, 10)]));
    const reg = (j.entities ?? []).find((e) => e.roles?.includes('registrar'));
    const fn = reg?.vcardArray?.[1]?.find((x) => x[0] === 'fn')?.[3] ?? reg?.publicIds?.[0]?.identifier ?? null;
    return { ok: true, registered: ev.registration ?? null, expires: ev.expiration ?? null, registrar: fn };
  } catch (e) { return { ok: false, error: String(e.name) }; }
}
const titleOf = (h) => (h.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').replace(/\s+/g, ' ').trim().slice(0, 160);
const links = (h, base) => [...h.matchAll(/href\s*=\s*["']([^"'#]+)["']/gi)].map((m) => { try { return new URL(m[1], base).href; } catch { return null; } }).filter(Boolean);

async function check(listName) {
  const a = idx.get(norm(listName));
  const out = { listName, appId: a?.id ?? null, domain: `${norm(listName)}.com` };
  try {
    // https first (some sites only answer on https), then http.
    let p; try { p = await fetchText(`https://${out.domain}/`); if (p.status >= 400) throw 0; } catch { p = await fetchText(`http://${out.domain}/`); }
    out.status = p.status; out.finalUrl = p.url; out.finalHost = host(p.url); out.title = titleOf(p.html);
    let apk = links(p.html, p.url).find((l) => /\.apk(\?|$)/i.test(l));
    if (!apk) {
      const dl = links(p.html, p.url).find((l) => host(l) === out.finalHost && /download|apk/i.test(l) && !/\.apk/i.test(l));
      if (dl) { try { const d = await fetchText(dl); apk = links(d.html, d.url).find((l) => /\.apk(\?|$)/i.test(l)); out.downloadPage = dl; } catch {} }
    }
    if (apk) {
      out.apk = { host: host(apk), file: apk.split('/').pop().split('?')[0] };
      try {
        const h = await fetch(apk, { method: 'HEAD', headers: UA, redirect: 'follow', signal: AbortSignal.timeout(15000) });
        out.apk.status = h.status; out.apk.bytes = Number(h.headers.get('content-length')) || null;
        out.apk.lastModified = h.headers.get('last-modified'); out.apk.type = h.headers.get('content-type'); out.apk.finalHost = host(h.url);
      } catch {}
    }
  } catch (e) { out.status = 0; out.error = String(e.name); }
  out.rdap = await rdap(out.domain);
  if (out.finalHost && out.finalHost !== out.domain) out.rdapFinal = await rdap(out.finalHost.split('.').slice(-2).join('.'));
  return out;
}

const results = [];
const queue = [...LIST];
await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) { const n = queue.shift(); results.push(await check(n)); process.stdout.write('.'); } }));
results.sort((x, y) => x.listName.localeCompare(y.listName));
const OUT = 'scripts/domain-deep-check-2026-12-01.json';
if (process.argv[2]) { const prev = JSON.parse(readFileSync(OUT, 'utf8')).results.filter((r) => !LIST.includes(r.listName)); results.push(...prev); results.sort((x, y) => x.listName.localeCompare(y.listName)); }
writeFileSync(OUT, JSON.stringify({ checked: '2026-12-01', results }, null, 1));
console.log(`\nchecked ${results.length}; unmatched to apps: ${results.filter((r) => !r.appId).map((r) => r.listName).join(', ') || 'none'}`);
for (const r of results) console.log([r.listName.padEnd(13), r.status, (r.finalHost || '-').padEnd(22), r.rdap?.registered ?? '?', (r.rdap?.registrar ?? '').slice(0, 22).padEnd(22), r.apk ? `APK ${r.apk.host} ${r.apk.bytes ? (r.apk.bytes / 1048576).toFixed(1) + 'MB' : ''} ${r.apk.lastModified ?? ''}` : ''].join(' | '));
