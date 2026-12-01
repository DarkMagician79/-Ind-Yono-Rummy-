// Inserts each app's .com domain (owner's list) as an UNLINKED "Website (as found)" fact, plus one dated finding per app
// about registration, redirects, APK distribution and shared-registration clusters. Source: scripts/domain-deep-check-2026-12-01.json.
// A domain matching an app's name is not treated as proof of who runs the app. Re-runnable (replaces its own notes).
import { readFileSync, writeFileSync } from 'node:fs';
const D = '2026-12-01';
const MARK = 'domain registration check, 1 December 2026';
const apps = JSON.parse(readFileSync('src/data/apps.json', 'utf8'));
const { results } = JSON.parse(readFileSync('scripts/domain-deep-check-2026-12-01.json', 'utf8'));
const by = Object.fromEntries(apps.map((a) => [a.id, a]));
const fmt = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const mb = (b) => (b / 1048576).toFixed(1);
const list = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0]);

// Clusters: same registration date + registrar; same APK download host.
const regKey = (r) => (r.rdap?.registered && r.rdap?.registrar ? `${r.rdap.registered}|${r.rdap.registrar}` : null);
const regGroups = {};
for (const r of results) { const k = regKey(r); if (k) (regGroups[k] ??= []).push(r); }
const apkGroups = {};
for (const r of results) if (r.apk?.host) (apkGroups[r.apk.host] ??= []).push(r);
const apkSized = results.filter((r) => r.apk?.bytes);

let n = 0;
for (const r of results) {
  const a = by[r.appId];
  if (!a) continue;
  const status = r.status === 0 ? 'no-response' : r.finalHost === 'atom.com' ? 'for-sale' : r.status === 404 ? 'not-found' : r.status === 403 ? 'forbidden' : r.finalHost && r.finalHost !== r.domain ? 'redirects' : 'live';
  a.website = {
    domain: r.domain,
    ...(r.finalHost && r.finalHost !== r.domain && status !== 'for-sale' ? { finalHost: r.finalHost } : {}),
    ...(r.rdap?.registered ? { registered: r.rdap.registered } : {}),
    ...(r.rdap?.registrar ? { registrar: r.rdap.registrar } : {}),
    status, checkedOn: D,
  };

  a.editorialNotes = a.editorialNotes.filter((x) => !x.includes(MARK));
  a.sources = a.sources.filter((s) => !(s.kind === 'operator-site' && s.title.startsWith('Registration record') && s.accessed === D));
  // yono-rummy and yono-arcade already carry detailed registration findings from the deep check.
  if (['yono-rummy', 'yono-arcade'].includes(a.id) || !r.rdap?.registered) continue;

  const parts = [];
  const year = Number(r.rdap.registered.slice(0, 4));
  parts.push(`The domain ${r.domain} was first registered on ${fmt(r.rdap.registered)} through ${r.rdap.registrar.replace(/\.$/, '')}${year < 2018 ? '. That is the original registration date, so it does not show when the current owner acquired the name' : ''}`);
  if (r.finalHost && r.finalHost !== r.domain && status === 'redirects') {
    parts.push(r.rdapFinal?.registered ? `It redirects to ${r.finalHost}, registered on ${fmt(r.rdapFinal.registered)}` : `It redirects to ${r.finalHost}`);
  }
  const twins = (regGroups[regKey(r)] ?? []).filter((x) => x !== r).map((x) => x.domain);
  if (twins.length) parts.push(`${list(twins)} ${twins.length > 1 ? 'were' : 'was'} registered on the same day through the same registrar, which suggests a common buyer`);
  a.editorialNotes.push(`${parts.join('. ')} (${MARK}). We do not link to these sites.`);
  // APK distribution is a separate fact from registration, so it is recorded as its own finding.
  if (r.apk) {
    const same = (apkGroups[r.apk.host] ?? []).filter((x) => x !== r).map((x) => x.domain);
    const size = r.apk.bytes ? `${mb(r.apk.bytes)} MB` : 'of unknown size';
    const similar = r.apk.bytes ? apkSized.filter((x) => x !== r && Math.abs(x.apk.bytes - r.apk.bytes) < 300000).length : 0;
    const where = /cloudfront\.net$/.test(r.apk.host) ? 'on Amazon CloudFront' : r.apk.host === r.finalHost ? 'on the site itself' : `on ${r.apk.host}`;
    a.editorialNotes.push(`The site ${r.finalHost ?? r.domain} links to an Android APK file (${size}${r.apk.lastModified ? `, last modified ${fmt(new Date(r.apk.lastModified).toISOString().slice(0, 10))}` : ''}) hosted ${where}. We read only the file's headers and did not download or install it${same.length ? `. The same download server also serves the APK linked from ${list(same)}` : ''}${similar ? `. ${similar} other app sites in this directory link to APKs within 0.3 MB of the same size, which suggests one underlying app sold under different names` : ''} (${MARK}). We do not link to these files.`);
  }
  a.sources.push({ title: `Registration record for ${r.domain} (RDAP; not linked)`, url: `https://rdap.org/domain/${r.domain}`, accessed: D, kind: 'operator-site' });
  a.lastChecked = D;
  n++;
}
writeFileSync('src/data/apps.json', JSON.stringify(apps, null, 2) + '\n');
console.log(`website rows: ${apps.filter((a) => a.website).length}; registration findings: ${n}`);
console.log('noindex with 3+ findings:', apps.filter((a) => !a.indexable && a.editorialNotes.length >= 3).map((a) => `${a.name} (${a.editorialNotes.length})`).join(', '));
