// Deeper checks of yonorummy.com and yonoarcade.com (owner request, 2026-12-01): RDAP registration, DNS, page content,
// and HTTP headers only for the APK linked from yonorummy.com (the file was not downloaded). Findings are unlinked;
// promotional offers are not quoted and the APK URL is not published. Replaces the shorter name.com notes for these two apps.
import { readFileSync, writeFileSync } from 'node:fs';
const D = '2026-12-01';
const MARK = 'domain check, 1 December 2026';
const f = 'src/data/apps.json';
const apps = JSON.parse(readFileSync(f, 'utf8'));
const by = (id) => apps.find((a) => a.id === id);
const rdap = (d) => ({ title: `RDAP registration record for ${d} (not linked)`, url: `https://rdap.verisign.com/com/v1/domain/${d}`, accessed: D, kind: 'operator-site' });

const NOTES = {
  'yono-rummy': [
    `The domain yonorummy.com was registered on 17 January 2022 through NameSilo and is served through Cloudflare. Its homepage presents itself as "game guides" and names no company, address or contact (${MARK}).`,
    `yonorummy.com has an "APK download" page that links to an Android package named yonorummy1.apk, hosted on Amazon CloudFront: 31.7 MB, last modified 26 November 2026, according to the file's server headers. We did not download or install it. That is a different file from the 66 MB "version 2.0.19" listed by the APK mirror cited above. We do not link to either (${MARK}).`,
  ],
  'yono-arcade': [
    `The domain yonoarcade.com was registered on 25 November 2021 through GoDaddy. Its page says Yono Arcade was "launched in 2017" by "Yono Tech Co.Ltd. Inc.". We found no record of that company, and the domain is four years younger than the claimed launch (${MARK}).`,
    `yonoarcade.com claims "50 million registered users", "25M+ downloads", "ISO Certified" status and a "Zero Fraud Guarantee". None of these claims is supported by any evidence on the page. Several of its section headings are copied from Gamezy, a different fantasy-cricket app ("Why Choose Gamezy?") (${MARK}).`,
    `yonoarcade.com describes real-money rummy, deposit bonuses and withdrawals by bank transfer or UPI. Support is offered through a separate help domain (yonoarcadehelp.com), Telegram and WhatsApp. We do not link to any of them (${MARK}).`,
  ],
};
for (const [id, notes] of Object.entries(NOTES)) {
  const a = by(id);
  // Replace this app's generic name.com note with the deeper findings.
  a.editorialNotes = a.editorialNotes.filter((n) => !n.includes('name.com check') && !n.includes(MARK)).concat(notes);
  const d = id === 'yono-rummy' ? 'yonorummy.com' : 'yonoarcade.com';
  if (!a.sources.some((s) => s.url === rdap(d).url)) a.sources.push(rdap(d));
  a.lastChecked = D;
}
writeFileSync(f, JSON.stringify(apps, null, 2) + '\n');
for (const id of Object.keys(NOTES)) console.log(id, 'notes:', by(id).editorialNotes.length);
