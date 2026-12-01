// Website-only research (owner instruction: no app-store checks). For each app's .com domain, reads the final page
// (after redirects) and extracts what the site says about itself. Read-only: no files downloaded, nothing submitted.
// Usage: node scripts/website-check.mjs <ids.json> <out.json>
import { readFileSync, writeFileSync } from 'node:fs';
const [idsFile, outFile] = process.argv.slice(2);
const ids = JSON.parse(readFileSync(idsFile, 'utf8'));
const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const H = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'Accept-Language': 'en-IN,en;q=0.9' };
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#8377;|&#x20b9;/gi, '₹').replace(/&rsquo;|&#39;|&#039;/g, "'").replace(/&quot;/g, '"');
const OTHER_BRANDS = apps.map((a) => a.name).concat(['Gamezy', 'Dream11', 'MPL', 'RummyCircle', 'Junglee', 'A23', 'Teen Patti Gold']);

async function check(a) {
  const domain = a.website?.domain;
  if (!domain || ['no-response', 'for-sale'].includes(a.website.status)) return { skipped: a.website?.status ?? 'no domain' };
  let r;
  try { r = await fetch(`https://${domain}/`, { headers: H, redirect: 'follow', signal: AbortSignal.timeout(20000) }); if (r.status >= 400) throw 0; }
  catch { r = await fetch(`http://${domain}/`, { headers: H, redirect: 'follow', signal: AbortSignal.timeout(20000) }); }
  const html = (await r.text()).slice(0, 600000);
  const finalHost = host(r.url);
  const text = decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  const hrefs = [...html.matchAll(/href\s*=\s*["']([^"'#]+)["']/gi)].map((m) => { try { return new URL(m[1], r.url).href; } catch { return null; } }).filter(Boolean);
  const extHosts = [...new Set(hrefs.map(host).filter((h) => h && h !== finalHost && !h.endsWith('.' + finalHost)))];
  const snip = (re, n = 140) => { const m = text.match(re); return m ? text.slice(Math.max(0, m.index - 40), m.index + n).trim() : null; };
  return {
    status: r.status, finalHost,
    h1: decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim().slice(0, 120),
    metaDesc: decode(html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']{0,300})/i)?.[1] ?? '').trim(),
    gameTypes: ['Rummy', 'Teen Patti', 'Slots', 'Aviator', 'Ludo', 'Poker', 'Andar Bahar', 'Dragon Tiger', 'Fishing', 'Crash', 'Bingo', 'Roulette', 'Jackpot'].filter((g) => new RegExp(`\\b${g}\\b`, 'i').test(text)),
    hosting: r.headers.get('cf-ray') ? 'Cloudflare' : r.headers.get('x-amz-cf-id') ? 'Amazon CloudFront' : (r.headers.get('server') ?? 'unknown'),
    company: [...new Set([...text.matchAll(/\b([A-Z][A-Za-z0-9&.\- ]{2,40}?(?:Pvt\.? Ltd\.?|Private Limited|Co\.,? ?Ltd\.?(?: Inc\.?)?|Limited|LLP|L\.L\.C\.|LLC|Inc\.))/g)].map((m) => m[1].trim()))].slice(0, 4),
    launchClaim: snip(/(launched|founded|established|since)\s+(in\s+)?(19|20)\d\d/i),
    userClaim: snip(/(\d[\d,.]*\s*(crore|lakh|million|M|K)\+?\s*(registered\s+)?(users|players|downloads))|((users|players|downloads)\s*[:\-]?\s*\d[\d,.]*\s*(crore|lakh|million|M)\+?)/i),
    certClaims: [...new Set([...text.matchAll(/\b(ISO[\s-]?\d*\s*certified|RNG certified|licen[sc]ed by [A-Za-z ]{3,40}|Curacao|Malta Gaming|100% (safe|secure|legal)|zero fraud)/gi)].map((m) => m[0]))].slice(0, 4),
    telegram: hrefs.some((h) => /t\.me|telegram\./i.test(h)),
    whatsapp: hrefs.some((h) => /wa\.me|whatsapp\.com/i.test(h)),
    emails: [...new Set(text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/g) ?? [])].slice(0, 3),
    helpDomains: extHosts.filter((h) => /help|support|service|kefu|cs\./i.test(h)),
    externalHosts: extHosts.slice(0, 12),
    hasTerms: hrefs.some((h) => /terms|tnc|conditions/i.test(h)),
    hasPrivacy: hrefs.some((h) => /privacy/i.test(h)),
    otherBrands: OTHER_BRANDS.filter((b) => b.toLowerCase() !== a.name.toLowerCase() && b.length > 4 && new RegExp(`\\b${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text)).slice(0, 6),
    words: text.split(' ').length,
  };
}

const out = {};
for (const id of ids) {
  const a = apps.find((x) => x.id === id);
  try { out[id] = await check(a); } catch (e) { out[id] = { error: String(e.name) }; }
  const o = out[id];
  console.log(id.padEnd(14), o.skipped ? `skipped (${o.skipped})` : o.error ? `error ${o.error}` :
    `${o.finalHost} | ${o.hosting} | company:${o.company.join('/') || '-'} | launch:${o.launchClaim ? 'Y' : '-'} | users:${o.userClaim ? 'Y' : '-'} | cert:${o.certClaims.join('/') || '-'} | tg:${o.telegram ? 'Y' : '-'} wa:${o.whatsapp ? 'Y' : '-'} | help:${o.helpDomains.join(',') || '-'} | terms:${o.hasTerms ? 'Y' : '-'} privacy:${o.hasPrivacy ? 'Y' : '-'} | brands:${o.otherBrands.join(',') || '-'} | ${o.words}w`);
}
writeFileSync(outFile, JSON.stringify({ checked: '2026-12-01', results: out }, null, 1));
