# SXO Findings: indyonorummy.com

Audit date: 2 December 2026. Research only; no project source was changed.
Method: I parsed the built static HTML in `d:\IndYonorummy\dist`. The `claude-seo render_page.py` runtime returned "runtime is not ready" (rc=3), so no live render was done. For the SERP side I ran 9 WebSearch queries (US-index tool; Google India results may differ).

## SXO Gap Score: 52 / 100

This score is separate from the SEO Health Score.

| Dimension | Score | Evidence |
|---|---|---|
| Page Type | 9/15 | The legality guide and the app profiles match their SERPs. The `/apps/` list matches "all yono games", but its title targets "apps" instead. Nothing on the site serves "withdrawal/login", "new yono games" or "apk download" intent in an honest way. |
| Content Depth | 10/15 | Profiles run 880-1,160 words with WHOIS and Play-listing facts and dated sources, which is deeper than every result in the SERP. Homepage (397 words), `/categories/rummy/` (373) and `/apps/` (805) are thin list pages. |
| UX Signals | 5/15 | Every profile has a "Get the App" CTA that goes to a referral link, and on at least 12 profiles that link opens a **different app's** site. The text on the same pages says "We do not provide ... download links, codes". In the static HTML the homepage stats read "0 apps listed / 0 categories". |
| Schema | 9/15 | Found: ItemList, BreadcrumbList, Article and FAQPage on guides, and SoftwareApplication on profiles that have a Play listing. Profiles without a Play listing only get `WebPage`/`Thing`. List pages have no `dateModified`. |
| Media | 5/15 | Only logos. No screenshots, no comparison graphics, no video. The SERP includes SourceForge and APK mirrors with screenshot galleries. |
| Authority | 8/15 | Sourced, dated claims and a cybercrime/1930 helpline are strong YMYL signals. They are undercut by 742 referral links (`?code=`) with `rel="noopener noreferrer"` only (no `sponsored`), and by a "Website confirmed" badge on 60/62 apps, which reads like a safety endorsement. |
| Freshness | 6/10 | Profiles are "Checked 1 December 2026" and the guides cover the 2026 Rules. `/apps/recent/` puts all 62 apps under one date (1 Dec 2026), so it carries no "new apps" signal. |

---

## SERP-backwards analysis (page-type consensus)

The SERP is unusually low quality. Across every Yono query, most results are parasite/spam hosts: Google Sites (`sites.google.com/guge.j8b5.com/*`), hijacked .edu.co, .edu.in and .gov.kh subdomains, nancyheppner.com, Tumblr, HackMD and dev.to. A real, sourced page has a clear quality advantage here. Not one result covers the 2025 Act correctly except legal blogs.

| Query | Ranking page types (observed) | Dominant intent | Consensus | Matching indyonorummy page | Fit |
|---|---|---|---|---|---|
| yono rummy | SourceForge app pages (x2), Trustpilot (x3), spam microsites/Google Sites, dev.to/Tumblr parasites, one "how to play" blog | Navigational/transactional (find the app) plus trust check | App landing/listing ~60% | `/yono-rummy/` (app profile/review) | MEDIUM mismatch. The type is close (profile vs app-landing). It wins on trust but has no screenshots, no "how to play" and no clear "official site?" answer above the fold. |
| yono rummy apk download | APK download listings: SourceForge (x4), liteapks (x3), malavida, filehippo, spam APK pages | Transactional download | APK download listing ~80% | `/yono-rummy/` + `/guides/yono-apk-safety-checklist/` | HIGH mismatch. The site says it does not host APKs, which is correct, but then hides a referral link behind "Get the App". This is neither an honest safety page nor a download page. |
| all yono games | zigya.com list ("59 apps", per-app pages at `/all-yono-games/{slug}/`), csm.edu.co, spam .edu/.gov.kh pages, Tumblr | Commercial investigation (a list) | App list/directory ~85% | `/apps/` ("All Yono Apps List...") | ALIGNED on type. Keyword mismatch: the SERP phrase is "games", while the title/H1 says "apps"/"All Yono apps". The page has no table and no comparison columns. |
| new yono app 2026 | **SBI YONO 2.0** news (angelone, india.com, uniindia, euromoney) plus the Apple App Store | Informational/news about SBI banking | Bank news ~95% | `/apps/recent/` | CRITICAL intent conflict. Do not target this query, because Google reads "yono app" as SBI. The gaming variant "new/upcoming yono games 2026" ranks yonostore.pages.dev "Upcoming Yono Game Apps 2026" and app.mitmidsr "all new yono apps". |
| yono 777 | Google Sites spam, apkmody (x2), liteapks (x2), nancyheppner, unicordoba spam | Transactional (APK) | APK listing ~70% | `/yono-777/` (profile, "APK: Old Version, Indian APK & Who Publishes It") | MEDIUM. The title matches APK modifiers well. The page body matches safety intent, not download intent. |
| yono vip | zigya `/yono-vip`, Google Sites spam, unicordoba spam, nancyheppner, Trustpilot yonogames.com | Transactional/navigational | App listing ~70% | `/yono-vip/` | MEDIUM. The type fits. The CTA goes to `uonovipfast.com`, while the page names the site as `yonovip.com` (see C2). |
| is yono rummy legal | zigya legal blog, techbullion, ipleaders (x2), pokernews, pages.dev affiliate "is it legal", Trustpilot, deccanrummy FAQ | Informational (YMYL) | Explainer/guide ~75% | `/guides/is-yono-rummy-legal-in-india/` | ALIGNED. This is the best page on the site: up to date on the 2025 Act and 2026 Rules, with an FAQPage. Most ranking pages still give the pre-Act "game of skill" answer. |
| yono rummy withdrawal problem (extra) | Trustpilot (x8), lawrato "customer care number", spam "how to withdraw" pages (lovable.app, pages.dev) | Problem-solving/recovery | Reviews + how-to ~80% | **None** | MISSING page type. |
| all yono apps list new yono games (extra) | zigya list (x2), yonostore "upcoming 2026", spam pages | List + freshness | List ~70% | `/apps/`, `/apps/recent/` | Partial. No "new this month" view exists. |

SERP features: the WebSearch tool does not expose PAA, featured snippets or AI Overviews. Trustpilot shows up on almost every brand query, which makes complaints/withdrawals a major sub-intent.

---

## Findings

### CRITICAL

**C1. "Download" CTAs contradict the site's own editorial and legal stance**
- Evidence: there are 742 outbound links with referral `?code=` parameters (for example `https://yonorummy065.com/?code=DAARJX9WDGJ`, `https://101zvip4.com/?code=398B5241EP5`). Each profile has a primary CTA plus a sticky "Get App" CTA (`data-nav="get-app"`, `get-app-sticky`). The same pages say: "We do not provide APK files, download links, codes or login access", "We do not link to these sites", and "Offering, advertising and facilitating online money games is prohibited" (2025 Act). The legality guide itself carries "Download Yono Rummy / Download Yono Games" CTAs.
- SXO impact: the cautious-user persona reads the safety text, then sees a big download button. That breaks trust in the one thing that sets this site apart from the spam SERP. Quality raters and Helpful Content systems on a YMYL topic will read this as an affiliate doorway dressed up as a fact-check.
- Fix: choose one model.
  - (a) Information site: remove the referral CTAs. Replace "Get the App" with "Is it safe? Read before installing" (links to the APK checklist) and "Check legality" (links to the guide).
  - (b) Keep the links: at minimum use `rel="sponsored nofollow noopener"`, put a visible affiliate disclosure next to each button, remove the "we do not provide download links/codes" statements that are now false, and get legal review. The site's own guide says advertising or facilitating money games is prohibited under the 2025 Act.

**C2. CTAs send users to a different app than the one named**
- Evidence (Get-the-App target per profile):
  - `/teen-patti-master/` goes to `101zvip4.com`. That page also says the Play-Store Teen Patti Master "uses no real money".
  - `/teen-patti-gold/`, `/money-rummy/`, `/spin-lucky/` and `/yes-spin/` also go to `101zvip4.com`.
  - `/rush-gala/` and `/spindost/` go to `123rummy34.com`.
  - `/rummy77/` goes to `mahagames-a.com`.
  - `/ind-rummy/` goes to `slots-win.com`.
  - `/ind-bingo/` goes to `join789jackpots1.com`.
  - `/jaiho-spin/` goes to `rummyzip9.com`.
  - `/top-rummy/` goes to `spinrummy.now`.
  - `/yono-vip/` goes to `uonovipfast.com`, while the page says the app's site is `yonovip.com`.
  - `/yono-rummy/` goes to `yonorummy065.com`, while the page discusses `yonorummy.com`.
- SXO impact: a user clicks "Download Teen Patti Master" and lands on a different real-money app. That is a bait-and-switch, and it is exactly the sideloading pattern the APK safety guide warns against.
- Fix: remove any CTA whose destination is not the named app. If C1(b) is kept, show the destination domain in the button ("Opens 101zvip4.com, not affiliated with Teen Patti Master").

**C3. "new yono app 2026" belongs to SBI and cannot be won**
- Evidence: all of the top ~19 results are about SBI YONO 2.0 (launched 15 Dec 2025, AI "YONO Ji" July 2026).
- Fix: do not optimise `/apps/recent/` for "new yono app". Target "new Yono games 2026" / "upcoming Yono game apps" (see H3), and link to `/guides/yono-rummy-vs-sbi-yono/` from any "new Yono" page to catch people who meant SBI.

### HIGH

**H1. `/apps/` misses the "all yono games" query wording and the list format**
- Evidence: the title is "All Yono Apps List: Rummy, Teen Patti, Slots (A-Z)" and the H1 is "All Yono apps". The top organic competitor uses "All Yono Games: Complete List" and has one page per app. The page has 0 tables, and the only H2 is "Get the App".
- Fix:
  - Title: "All Yono Games List 2026: 62 Rummy, Teen Patti & Slots Apps Checked".
  - H1: "All Yono games (62 apps), checked".
  - Add a sortable table with columns: App, Category, Real-money? (Yes/No/Unknown), On Google Play?, Publisher named?, Domain age, Trustpilot complaints, Last checked.
  - Add H2 sections per category and an intro of about 150 words covering "is there an official all-Yono-games list?" and SBI disambiguation.
  - Add `dateModified` to the ItemList page.
- On the brief's "₹ bonus table" request: I do not recommend listing ₹ bonus offers. Publishing bonus amounts for real-money apps is advertising/promotion under the 2025 Act, as the site's own legality guide explains. A "Bonus claim vs. reality" column ("claims ₹51 signup bonus; 14 Trustpilot reports of unpaid withdrawals") serves the bonus-seeker query without promoting it.

**H2. No page exists for the withdrawal/login problem intent (returning-player persona)**
- Evidence: "yono rummy withdrawal problem" returns 8 Trustpilot pages, a lawrato "customer care number" page, and spam "how to withdraw" pages. The site has 0 withdrawal or login help pages (the homepage has 0 mentions of "withdraw" or "login").
- Fix: create `/guides/yono-withdrawal-not-received/`, "Yono Rummy withdrawal not received or money stuck: what you can do". Cover:
  - The legal position under the 2025 Act, and why recovery is hard.
  - Raising a UPI dispute with your bank/PSP.
  - Calling 1930 and filing at cybercrime.gov.in.
  - Fake "customer care number" scams. Lawrato already ranks with an unverified number.
  - Never sharing OTPs or installing "support" APKs.
  - FAQPage and HowTo-style steps.

  Add a "login/customer care scams" section. The site rightly will not give login access, so state that explicitly.

**H3. There is no real "new Yono games" freshness page**
- Evidence: `/apps/recent/` has one H2, "1 December 2026 · 62 added", the title "Recently Added Yono Apps", and no Article/ItemList schema. Competitor: yonostore.pages.dev "Upcoming Yono Game Apps 2026".
- Fix: build `/apps/new/` (or rework `/apps/recent/`):
  - Title: "New Yono Games 2026: Apps Added This Month".
  - Monthly H2s (December 2026...), each with "first seen" date, domain registration date, and verification status.
  - ItemList schema plus `dateModified`, and an RSS link.
  - Record first-seen dates honestly. Seeding all 62 under one day reads as a bulk import.

**H4. APK-download intent: the profile and checklist do not answer it directly**
- Evidence: the SERP is 80% APK listings (SourceForge, liteapks, malavida, filehippo). liteapks tells users to tap "Install anyway (unsafe)". The site's checklist (831 words, no table) is generic.
- Fix: on each high-volume profile (`/yono-rummy/`, `/yono-777/`, `/yono-vip/`, `/yono-games/`), add an above-the-fold answer box: "Is there an official Yono Rummy APK? No verified publisher. Here are the 3 files circulating (size, version, host) and what Play Protect says." The site already has this data (31.7 MB `yonorummy1.apk` vs 66 MB v2.0.19) buried in "What we found". Move it to the top, and add a "Yono Rummy APK safety check" H2 so the page competes on the safety version of the download query.

### MEDIUM

**M1. Homepage stats render as "0 apps listed / 0 categories" without JS.** These are probably count-up widgets, but the server HTML gives crawlers and slow devices "0". Fix: render the real numbers (62, 5) in HTML and animate on top of them.

**M2. The "Website confirmed" badge is on 60 of 62 apps.** It reads as "verified/safe" next to a Download button. Fix: rename it to "Domain found", add a colour-neutral style, and add a separate "Publisher verified: No" badge.

**M3. The homepage H1 lacks the primary query.** "Yono Rummy and the 'Yono' apps, checked and sourced" does not contain "All Yono Games". There are no H3s and only 4 generic H2s ("Browse by category", "In-depth profiles"). Fix: H1 "Yono Rummy & All Yono Games: Independent, Sourced Directory". Add a short "Is Yono Rummy safe/legal/an SBI app?" answer block with 3 links before the app grid.

**M4. No screenshots or visuals on profiles.** Fix: add comparison images of logos/icons (the "same logo used for Yono Games and Yono Slots" finding is very visual), annotated screenshots of Play listings for same-name apps, and a "Play Protect warning" illustration on the APK guide.

**M5. Profiles without a Play listing only get `WebPage` + `Thing` schema** (`/yono-vip/`, `/yono-777/`). Fix: use `WebPage` with `about` pointing to a `SoftwareApplication` stub (name, applicationCategory "GameApplication", operatingSystem "Android"). Do not add ratings or offers. See `/seo schema`.

**M6. Thin category description with a broken sentence.** The `/categories/rummy/` meta description says "...three-card games under a  24 apps listed with sources", which is truncated, and the page has 373 words and 0 H2s. Fix: write 200-300 words explaining 13-card rummy vs three-card games and link to `/guides/rummy-vs-teen-patti/`.

### LOW

**L1. The legality guide has 1,237 words and FAQPage.** It is strong. Add a dated "Last reviewed" line next to the H1 and a state-by-state note, because the SERP still lists Assam, Odisha, Telangana etc. from the pre-Act era.

**L2. Guides do not cross-link from the "What people search for" blocks on profiles.** Those blocks list Google suggestions ("yono rummy app old", "all list apk"). Link each suggestion to the section that answers it.

**L3. The site does not appear in any of the 9 SERPs checked.** That is expected for a domain launched 1 Dec 2026. Watch index coverage in GSC.

---

## User stories (from SERP signals)

1. **Awareness.** "As someone who saw 'Yono Rummy' on WhatsApp, I want to know if it's the SBI app, so I don't hand my bank details to a scam." Signal: "new yono app 2026" is all SBI, and spam pages mention SBI.
2. **Consideration.** "As a player, I want a complete list of all Yono games with which ones are on Play Store, so I can pick a less risky one." Signal: zigya "59 apps" list ranks #1-3 for "all yono games".
3. **Consideration.** "As an Android user, I want to know if the Yono Rummy APK is safe before tapping 'Install anyway'." Signal: liteapks instructs "Install anyway (unsafe)", and 80% of results are APK listings.
4. **Decision.** "As a user in India, I want to know if real-money rummy is legal now, so I know whether my deposit is protected." Signal: ipleaders, pokernews and zigya legal pages, with conflicting pre-Act and post-Act answers.
5. **Post-decision.** "As a player whose withdrawal hasn't arrived, I want steps to recover money and avoid fake support numbers." Signal: 8 Trustpilot results plus lawrato "customer care number" for "withdrawal problem".

## Persona scoring (weakest first)

| Persona | Key page | Relevance | Clarity | Trust | Action | Total |
|---|---|---|---|---|---|---|
| Returning player: login/withdrawal help | none (falls on `/yono-rummy/`) | 5 | 8 | 15 | 6 | **34/100** |
| Bonus seeker: wants download fast | `/yono-rummy/`, `/apps/` | 14 | 15 | 6 | 16 | **51/100** |
| Cautious first-timer: checking safety | `/guides/is-yono-rummy-legal-in-india/`, `/guides/yono-apk-safety-checklist/`, profiles | 22 | 18 | 12 | 14 | **66/100** |

- **Returning player (34).** No withdrawal or login page exists. The 1930/cybercrime tip sits in a footer-style "Safety tips" block. Improve with H2 (withdrawal guide), plus a "Money stuck?" link in the profile key-facts box and on the homepage.
- **Bonus seeker (51).** The CTA is visible and works (Action 16). Trust is low because the CTA may open a different app (C2) and the page says it gives no links. There is no bonus information anywhere: 0 "₹" on the homepage and `/apps/`. Improve with an honest "Bonus claims vs. complaints" column (H1), a destination domain shown on the button, and C1/C2 fixed. Do not add promotional bonus tables.
- **Cautious first-timer (66).** Excellent sourcing and current law. Trust is lost when the legality guide itself shows "Download Yono Rummy" CTAs and when 60/62 apps have a green "Website confirmed" badge. Improve by removing download CTAs from guides, renaming the badge (M2), and putting the APK-file facts at the top (H4).

---

## Limitations

- `render_page.py`/`parse_html.py` could not run ("Claude SEO runtime is not ready"). The analysis used static `dist/` HTML, so post-JS DOM, above-the-fold layout, CWV and mobile rendering were not measured.
- WebSearch is a US-index tool. Google.co.in results, PAA, featured snippets, AI Overviews, ads and YouTube carousels could not be observed. YouTube is likely present for "apk download" queries in India but is unverified.
- No search volume or ranking data (no GSC/Ahrefs access for this domain).
- Referral destinations were not visited (deliberately, for safety). Whether each lands on the named app was judged from domain names only.
- Legal assessment of affiliate links under the 2025 Act is not legal advice. Get counsel.

Next steps: `/seo content` (E-E-A-T, affiliate disclosure), `/seo schema` (SoftwareApplication stubs, ItemList dates), `/seo page` for `/apps/` and `/categories/*`. Generate a PDF report? Use `/seo google report`.

---

## Structured findings (audit-data.json, category "Search Experience")

```json
{
  "category": "Search Experience",
  "sxo_gap_score": 52,
  "dimensions": {"page_type": 9, "content_depth": 10, "ux_signals": 5, "schema": 9, "media": 5, "authority": 8, "freshness": 6},
  "findings": [
    {"id": "SXO-C1", "severity": "Critical", "title": "Referral download CTAs contradict 'we do not provide download links/codes' and the site's own 2025 Act guidance", "evidence": "742 ?code= links, rel='noopener noreferrer' only; CTAs on legality guide", "fix": "Remove the CTAs, or add rel=sponsored nofollow, a disclosure and legal review"},
    {"id": "SXO-C2", "severity": "Critical", "title": "CTAs open a different app than the one named", "evidence": "teen-patti-master, teen-patti-gold, money-rummy, spin-lucky, yes-spin -> 101zvip4.com; yono-vip -> uonovipfast.com; ind-rummy -> slots-win.com; +6 more", "fix": "Remove mismatched CTAs; show the destination domain"},
    {"id": "SXO-C3", "severity": "Critical", "title": "'new yono app 2026' SERP is 100% SBI YONO 2.0", "evidence": "angelone, india.com, uniindia, App Store", "fix": "Target 'new Yono games 2026'; link the SBI disambiguation guide"},
    {"id": "SXO-H1", "severity": "High", "title": "/apps/ misses the 'all yono games' wording and has no comparison table", "fix": "Retitle, add a status table, intro, dateModified; no promotional bonus tables"},
    {"id": "SXO-H2", "severity": "High", "title": "No withdrawal/login problem page", "fix": "/guides/yono-withdrawal-not-received/ with 1930, cybercrime.gov.in, UPI dispute, fake-support warnings"},
    {"id": "SXO-H3", "severity": "High", "title": "No real 'new Yono games' freshness page", "fix": "Monthly first-seen list with ItemList schema"},
    {"id": "SXO-H4", "severity": "High", "title": "APK-download intent not answered above the fold", "fix": "Answer box listing the circulating APK files and their risk"},
    {"id": "SXO-M1", "severity": "Medium", "title": "Homepage counters render 0 in static HTML"},
    {"id": "SXO-M2", "severity": "Medium", "title": "'Website confirmed' badge implies verification (60/62)"},
    {"id": "SXO-M3", "severity": "Medium", "title": "Homepage H1/headings lack the target query"},
    {"id": "SXO-M4", "severity": "Medium", "title": "No screenshots/visuals"},
    {"id": "SXO-M5", "severity": "Medium", "title": "Non-Play profiles only have WebPage/Thing schema"},
    {"id": "SXO-M6", "severity": "Medium", "title": "Broken/thin category meta and content (/categories/rummy/)"},
    {"id": "SXO-L1", "severity": "Low", "title": "Legality guide: add last-reviewed and state notes"},
    {"id": "SXO-L2", "severity": "Low", "title": "Link 'What people search for' terms to answering sections"},
    {"id": "SXO-L3", "severity": "Low", "title": "Not yet visible in any checked SERP (new domain)"}
  ],
  "personas": {"returning_player_withdrawal_login": 34, "bonus_seeker_fast_download": 51, "cautious_first_timer_safety": 66}
}
```
