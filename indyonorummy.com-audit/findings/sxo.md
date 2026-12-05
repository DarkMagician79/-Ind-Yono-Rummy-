# SXO Findings: indyonorummy.com (re-run)

Audit date: 2 December 2026 (re-run). Research only; no project source was changed.
Method: `claude-seo render_page.py` still returns "Claude SEO runtime is not ready" (rc=3), so no live render or `parse_html.py` was possible. I parsed the built static HTML in `d:\IndYonorummy\dist` (built 2 Dec 2026 02:26, which includes all four new items) with a local HTML parser. For the SERP side I ran 11 WebSearch queries (a US-index tool; Google India results may differ). Previous run: `previous-run/findings/sxo.md` (score 52).

## SXO Gap Score: 63 / 100 (previous: 52, change +11)

This score is separate from the SEO Health Score.

| Dimension | Now | Before | Evidence |
|---|---|---|---|
| Page Type | 12/15 | 9 | Three intents that had no page or the wrong page now have a matching page type: safety (`/guides/is-yono-rummy-safe/`), withdrawal problems (`/guides/yono-withdrawal-problems/`) and new games (`/new-yono-games/`). Still open: "all yono games" wording on `/apps/`, and APK intent, which is still answered by a profile whose main action is a referral button. |
| Content Depth | 12/15 | 10 | The safety guide (2,656 words, 11 H2s) and the withdrawal guide (2,550 words, 10 H2s) are deeper and better sourced than any ranking page. `/new-yono-games/` (1,580 words) is 60 one-line, templated entries ("X is a rummy app in the 'Yono' family"). `/apps/` still has 0 tables. |
| UX Signals | 8/15 | 5 | Better: CTAs on 8 mismatched profiles were removed, there is a disclosure next to each button, and the homepage counters now render "62". Worse or unchanged: a "Downloads available. Get the app directly from each profile page" panel on 77 pages, including the safety and withdrawal guides. Every one of the 53 remaining CTAs opens an unnamed domain that differs from the site named on the page (see C1). |
| Schema | 10/15 | 9 | New guides have Article + FAQPage + BreadcrumbList with datePublished/dateModified 2026-12-02. `/new-yono-games/` has ItemList + BreadcrumbList but no `dateModified`. `/yono-777/` and other non-Play profiles still use only `WebPage`/`Thing`. |
| Media | 5/15 | 5 | No change. Logos only (`alt=""` on guide images). No screenshots, no APK-file or Play Protect visuals, no comparison graphics. |
| Authority | 9/15 | 8 | Better: all 686 referral links now carry `rel="sponsored nofollow noopener noreferrer"`, the "Website confirmed" badge is now "Domain checked" (65 pages, 0 left with the old wording), and the new guides cite PIB, AIR, I4C/1930 and Play Protect help. Holding it back: the site's own legality guide says sharing referral links "may be 'causing' an advertisement under section 6", and the site does exactly that 686 times. |
| Freshness | 7/10 | 6 | The new guides are dated 2 Dec 2026, and there is a monthly "New Yono games: December 2026" page. `/apps/recent/` is now `noindex, follow`, which removes the duplicate. However, all 60 entries read "added 1 December 2026", so the page has no real "first seen" signal yet. |

---

## Primary finding: the referral buttons contradict the safety advice (CRITICAL)

The safety advice is now excellent. The money path still contradicts it, and that is the main SXO issue on the site. The new safety and withdrawal guides make the gap more visible, not less, because they tell users clearly not to do what the profile buttons invite.

What the site now says:

| Source | Exact wording |
|---|---|
| `/guides/is-yono-rummy-safe/`, short answer | "No. We would not deposit money in the real-money Yono Rummy app." |
| Same guide, APK section | "Is the Yono Rummy APK safe to install? We advise against it." |
| Same guide, checklist | "Did the link come from a referral post or a chat message? Do not install APKs sent this way." "If any answer is wrong, do not deposit and do not install." |
| `/guides/is-yono-rummy-legal-in-india/` | "If you share referral links or post videos urging others to join a real-money app, you may be 'causing' an advertisement under section 6." |
| Profile key facts (for example `/yono-rummy/`, `/yono-777/`) | "Website ... (not linked). Not linked: a site matching the app's name does not show who runs the app." |

What the site does:

1. **Every CTA opens an unnamed variant domain.** I checked all 53 profiles that still have a "Get the App" button. In 53 of 53, the button opens a different domain from the "Website (as found)" that the page names and declines to link. The destination domain is never mentioned in the page text (0 matches on each page checked). Examples:
   - `/yono-rummy/`: names `yonorummy.com`, button opens `yonorummy065.com`.
   - `/yono-777/`: names `yono777.com`/`yono777main.com`, button opens `yono777register2027.com`.
   - `/yono-vip/`: names `yonovip.com`, button opens `uonovipfast.com`.
   - `/yono-games/`: names `yonogames.com`, button opens `youonogamelotto.com`.
   - `/yono-arcade/`: button opens `yonoreferral1.com`.
   - `/jaiho-arcade/`: button opens `jaihoreferral8.com`.

   A cautious reader has just been told that a name-matching site is not trustworthy enough to link. The button then sends them to a numbered or lookalike domain that is even less traceable.
2. **4 profiles still open a different brand's site** (down from about 13):
   - `/ind-rummy/` opens `slots-win.com`.
   - `/jaiho-spin/` opens `rummyzip9.com`, the same target as `/rummy-zip/`.
   - `/rummy77/` opens `mahagames-a.com`, the same target as `/maha-games/`.
   - `/top-rummy/` opens `spinrummy.now`, the same target as `/spin-rummy/`.

   The button label still says "Get the App" for the named app.
3. **A "Downloads available. Get the app directly from each profile page." panel appears on 77 pages.** This includes all 6 guides, `/blog/online-gaming-rules-2026-what-changed/`, `/disclaimer/` and `/new-yono-games/`. On the safety guide it sits directly after "Our verdict: ... not safe to deposit money in". On the withdrawal guide it reaches people who have already lost money. It also appears on profiles that no longer have a CTA (for example `/teen-patti-master/` and `/spin-lucky/`), where it points to a button that is not there.
4. **The footer on every page** reads "Independent app directory with facts, sources and download links."
5. **Order on profiles:** "Download available / Get the App" is the first element under the H1, above the "Key facts" box (Developer: Not verified) and above "Is Yono Rummy safe? Tips before you install" (the last content H2).

What has improved since the last run:
- `rel="sponsored nofollow"` on all 686 links (previously 742 links with `noopener noreferrer` only).
- A visible disclosure next to every button: "Opens the operator's download site. This is a referral link; we may earn if you sign up."
- The false claim "We do not provide ... download links, codes" is gone.
- The legality and safety guides carry 0 referral links.
- Mismatched CTAs were removed from `/teen-patti-master/`, `/teen-patti-gold/`, `/money-rummy/`, `/spin-lucky/`, `/yes-spin/`, `/rush-gala/`, `/spindost/` and `/ind-bingo/`.

The site has therefore moved from undisclosed to disclosed. It has not resolved the contradiction.

**SXO impact.** The site's clearest edge over a SERP full of spam is its honest "No, do not deposit" answer. Quality raters read the page and then the button. On a YMYL query, a page that says "we would not deposit" and then offers a referral button to an unnamed deposit site reads as an affiliate doorway with a safety skin. This is also the main reason the Trust score is capped for every persona below.

**Fix options (owner decision; the site's own legality guide is relevant here):**
- **(a) Information-only (recommended for SXO):**
  - Remove all `Get the App` buttons and the "Downloads available" panel.
  - Change the footer to "Independent directory with facts and sources".
  - Put "Before you install: is it safe?" (linking to the safety guide) and "Money stuck?" (linking to the withdrawal guide) in the profile CTA slot.
- **(b) Keep referrals, minimum consistency:**
  - Remove the "Downloads available" panel from all guides, `/disclaimer/`, `/new-yono-games/` and CTA-less profiles.
  - Remove CTAs where the destination is a different brand (the 4 profiles listed in item 2).
  - Show the destination domain on the button ("Opens yonorummy065.com, not yonorummy.com").
  - Move the button below "Key facts" and the safety tips.
  - Never show a button on a profile whose verdict is "do not deposit".
  - Get legal review of section 6 of the 2025 Act. The site's own guide flags this risk.

---

## SERP-backwards analysis (page-type consensus)

The SERP is still dominated by parasite and spam hosts: Google Sites `guge.j8b5.com`, `nancyheppner.com`, hijacked `unicordoba.edu.co`, `app.mitmidsr.edu.in` and `odslicensing.moe.gov.kh`, plus Tumblr, HackMD, dev.to, Hashnode and SpeakerDeck. Trustpilot pages for `yonorummy.com`, `yonoapk.com`, `yonogames.com` and `yonoarcade.com` appear on every trust or problem query. indyonorummy.com did not appear in any of the 11 SERPs, and a brand search for "indyonorummy" returns nothing from the site.

| Query | Ranking page types (observed, top ~10) | Dominant intent | Consensus | Target page | Fit now | Before |
|---|---|---|---|---|---|---|
| yono rummy | SourceForge app pages (x2), Trustpilot (x2), dev.to/Tumblr/HackMD/SpeakerDeck parasites, Google Sites, nancyheppner, one "how to play" blog | Navigational/app lookup plus trust check | App listing about 60% | `/yono-rummy/` (profile, H1 "Yono Rummy / App download, legality & risks") | MEDIUM. The type is close. The new H1 subtitle matches the download+trust mix. It still lacks screenshots and "how to play", and the "official site?" question is answered ambiguously (named site not linked, button opens a different domain). | MEDIUM |
| is yono rummy safe | Trustpilot (x7 locales, yonorummy.com and yonoapk.com), Gridinsoft URL scanner (x3), techbullion "safety legal checks", pages.dev "safe or not" affiliate, yonostore "gambling app safety" | Informational trust check (YMYL) | Reviews/verdict about 55%, explainer about 30% | `/guides/is-yono-rummy-safe/` (Article+FAQ, "Short answer: No") | ALIGNED. Google shows reviews and verdicts, and this page gives a sourced verdict that cites the Trustpilot pattern. It is the best answer available for this query. | MISSING |
| yono rummy real or fake | Trustpilot (x8), nancyheppner, scam-detector validator, dev.to, jotform, pages.dev "honest review" | Trust verdict | Reviews about 60% | `/guides/is-yono-rummy-safe/` (FAQ "Is Yono Rummy a fake or a scam?") | ALIGNED (secondary). The FAQ answers this, but the H2 wording does not contain "real or fake". | n/a |
| yono rummy legal in india | zigya legal blog, ipleaders (x2), pokernews, scconline, chambers, thequint, medianews4u, tech-insider (2026), pages.dev "Is YONO Games legal" | Informational/legal explainer | Explainer about 85% | `/guides/is-yono-rummy-legal-in-india/` | ALIGNED. Most ranking pages still give the pre-Act "game of skill, varies by state" answer. The site's post-2025-Act answer is a clear differentiator. | ALIGNED |
| new yono games | Google Sites spam (x2), unrelated games (rawg, GameSpot "Yono and the Celestial Elephants"), csm.edu.co, unicordoba spam, zigya "All Yono Games: Complete List", Trustpilot yonogames | Mixed/ambiguous list | List about 40%, no clear consensus | `/new-yono-games/` | ALIGNED on type. There is a weak-competition opening, because zigya is the only real list. The page's freshness claim is thin, since all 60 entries share one date. | MISSING |
| new yono games 2026 list | Generic 2026 video-game roundups (Rolling Stone, GamesRadar, PC Gamer), techbullion "Yono New Games" promo | Ambiguous (Google treats "games 2026" as video games) | Game-release roundup about 80% | `/new-yono-games/` | HIGH intent conflict for the "2026 list" variant. Target "new Yono games" and "new Yono rummy apps", not "2026 list". As in the last run, "new yono app 2026" belongs to SBI. | CRITICAL (app variant) |
| yono withdrawal problem | Trustpilot yonogames/yonoarcade, **SBI YONO Cash pages (x2)**, Wikipedia YONO, Samsung community (SBI), lawrato (SBI), lovable.app/pages.dev "how to withdraw" | Problem-solving, split between gaming and SBI banking | Gaming complaints about 45%, SBI banking about 35% | `/guides/yono-withdrawal-problems/` | MEDIUM. Strong page for the gaming intent, but it never mentions SBI or YONO Cash (0 matches in the body), so SBI users who land there get no redirect. | MISSING |
| yono rummy withdrawal problem | Trustpilot (x8), lawrato "yono rummy customer care helpline number", nancyheppner, lovable.app, pages.dev, mitmidsr spam, yonostore "how to withdraw", consumercomplaints.in | Problem-solving/recovery | Reviews + how-to about 85% | `/guides/yono-withdrawal-problems/` | ALIGNED. It has an H2 "Is the 'customer care' number real?", which directly counters the lawrato and nancyheppner pages that list unverified numbers. | MISSING |
| yono rummy apk | SourceForge (x2), liteapks (x2), malavida (x2), filehippo (x2), zigya per-app pages, Google Sites, nancyheppner, mitmidsr, Tumblr, reverbnation | Transactional download | APK download listing about 80% | `/yono-rummy/` + `/guides/yono-apk-safety-checklist/` | HIGH mismatch. The SERP wants a file. The site rightly gives a safety answer, but the file facts (66 MB v2.0.19 vs 31.7 MB `yonorummy1.apk`) are in mid-page "What we found", and the only above-the-fold action is a referral button to an unnamed domain. | HIGH |
| yono 777 apk | unicordoba spam (x2), liteapks (x2), apkmody (x2, "ignore Play Protect"), Google Sites (x2), nancyheppner, mitmidsr, GitLab, Tumblr | Transactional download | APK listing about 75% | `/yono-777/` (title "Yono 777 APK: Old Version, Indian APK & Who Publishes It") | MEDIUM. The title matches the query well. The body matches safety intent. The button opens `yono777register2027.com`, a domain the page never mentions. | MEDIUM |
| indyonorummy (brand) | Indian Rummy apps/Wikipedia, Google Sites spam | n/a | n/a | homepage | Not indexed or not ranking for its own brand name yet (domain launched 1 Dec 2026). | n/a |

SERP features: the WebSearch tool does not expose PAA, featured snippets, AI Overviews or ads. Trust-type results (Trustpilot, Gridinsoft, scam-detector) are a recurring feature of the SERP, which confirms that trust is a major sub-intent for every brand query.

---

## Status of previous findings

| ID | Previous finding | Status | Evidence now |
|---|---|---|---|
| C1 | Referral CTAs contradict editorial stance | **Partly fixed, still CRITICAL** | Disclosure and `sponsored` added, false "we do not provide" removed, guides have 0 referral links. But: "Downloads available" panel on 77 pages, footer says "download links", and the CTA sits above the safety facts. See the primary finding. |
| C2 | CTAs open a different app | **Partly fixed (about 13 down to 4 cross-brand)** | Remaining: ind-rummy, jaiho-spin, rummy77, top-rummy. New detail: 53 of 53 CTAs open a domain that is not the named site, and the domain is never disclosed. |
| C3 | "new yono app 2026" is SBI | Resolved by targeting | `/new-yono-games/` targets "New Yono Games (December 2026)". Watch the "2026 list" variant (see SERP table). |
| H1 | `/apps/` misses "all yono games" wording and has no table | **Open** | Title still "All Yono Apps List: Rummy, Teen Patti, Slots (A-Z)", H1 still "All Yono apps", 0 tables, no `dateModified`. |
| H2 | No withdrawal/login page | **Fixed** | `/guides/yono-withdrawal-problems/` (2,550 words, FAQPage, 1930, cybercrime.gov.in, UPI dispute, fake customer care, recovery scams, Tele-MANAS). Linked from 64 pages. |
| H3 | No "new Yono games" page | **Fixed (type), partly (freshness)** | `/new-yono-games/` exists, has ItemList and is linked from 75 pages, and `/apps/recent/` is noindexed. All 60 entries are "added 1 December 2026", entries are one templated line each, and there is no `dateModified`. |
| H4 | APK intent not answered above the fold | **Open** | File facts are still mid-page on `/yono-rummy/`. `/yono-777/` has an H3 "Old and 'latest version' APK files", also mid-page. |
| M1 | Homepage counters show 0 | **Fixed** | Static HTML renders "62 apps listed". |
| M2 | "Website confirmed" badge | **Fixed** | Renamed "Domain checked" (0 pages with the old wording). |
| M3 | Homepage H1 lacks the query | Open | H1 still "Yono Rummy and the 'Yono' apps, checked and sourced". The title now says "All Yono Apps". |
| M4 | No screenshots | Open | Logos only. |
| M5 | Non-Play profiles get WebPage/Thing only | Open | `/yono-777/`: WebPage, Thing, BreadcrumbList. |
| M6 | Thin category pages | Not re-checked in depth | `/categories/rummy/` title is now "Rummy Yono Apps: 24 Listed & Sourced". |
| (new) | App H1 subtitle | Done | Every profile H1 reads "{App} / App download, legality & risks". This fits the mixed download+trust SERP. See N3 for the "download" wording risk. |

---

## New and remaining findings

### CRITICAL
**C1 (carried, narrowed). The referral buttons and the "Downloads available" panel contradict the safety verdicts.** See the primary finding. Fix options (a) or (b) above.

### HIGH
**N1. Four profiles still send users to another brand's site.** `/ind-rummy/` opens `slots-win.com`, `/jaiho-spin/` opens `rummyzip9.com`, `/rummy77/` opens `mahagames-a.com`, and `/top-rummy/` opens `spinrummy.now`. Fix: remove these 4 CTAs, as was done for the other 8.

**N2. The "Downloads available" panel appears on safety, withdrawal, legal, disclaimer and CTA-less pages (77 pages).** Fix: render it only on profiles that actually have a CTA, or nowhere. It must never appear on `/guides/*`, `/disclaimer/`, `/blog/*` or `/new-yono-games/`.

**H1 (carried). `/apps/` wording and format.** Retitle to "All Yono Games List (62 Apps): Rummy, Teen Patti & Slots, Checked". Add a status table with columns: App | Category | On Google Play? | Publisher named? | Domain age | Complaints pattern | Last checked. Add `dateModified`.

**H4 (carried). APK intent.** On `/yono-rummy/`, `/yono-777/`, `/yono-vip/` and `/yono-games/`, put a box directly under the H1, before any button. Example: "Is there an official Yono Rummy APK? No named publisher. 2 different files circulate: 66 MB v2.0.19 (mirror) and 31.7 MB yonorummy1.apk (yonorummy.com). We do not link either." Link it to the APK checklist.

### MEDIUM
**N3. The H1 subtitle "App download, legality & risks" promises a download.** It helps match "<app> apk" queries, but combined with the button it frames the page as a download page. If you choose option (a), change it to "APK, legality & risks: what we found".

**N4. The withdrawal guide misses the SBI half of "yono withdrawal problem".** About 35% of that SERP is SBI YONO Cash/banking. Add a 2-line box at the top: "Using SBI's YONO banking app (YONO Cash)? This guide is not for you. Contact SBI at sbi.co.in or 1800 1234." Link to `/guides/yono-rummy-vs-sbi-yono/`.

**N5. `/new-yono-games/` freshness is thin.** All 60 entries are dated 1 December 2026, each has a one-line template description, and there is no `dateModified` in the ItemList. Fix:
- Record real first-seen dates from January onwards.
- Add a "What changed this month" intro (new domains, domains that went offline, Play listings removed).
- Add 1-2 facts per entry (domain registered date, Play: yes/no).
- Add `dateModified`.
- Rename the H2 "Added in December 2026 (60)" to "New Yono games found in December 2026".

**N6. The safety guide H2s do not include the "real or fake" and "scam" wording.** The SERP for "yono rummy real or fake" is all Trustpilot. Rename the FAQ "Is Yono Rummy a fake or a scam?" into an H2 near the top ("Is Yono Rummy real or fake?").

**M3, M4, M5 (carried).** Homepage H1, screenshots/visuals (for example a Play Protect warning, APK size comparison, the shared logo), and SoftwareApplication stubs for non-Play profiles. See `/seo schema`.

### LOW
**L1.** Guide images have empty `alt` text. Add descriptive alt text where the image is not purely decorative.

**L3 (carried).** The site appears in none of the 11 SERPs and not for its own brand name. Expected for a 2-day-old domain. Check GSC index coverage for the 3 new URLs.

---

## User stories (from SERP signals)

1. **Awareness (skeptical).** As someone who saw a Yono Rummy referral link on Telegram, I want to know if it is real or a scam, because I've heard of people losing deposits. I'm blocked by a trust gap: every result is either Trustpilot complaints or the operator's own spam.
   - Signal: "yono rummy real or fake" and "is yono rummy safe" return Trustpilot in 7-8 of the top 10, plus the Gridinsoft and scam-detector validators.
   - Page: `/guides/is-yono-rummy-safe/`. Served well.
2. **Awareness (confused).** As an SBI customer, I want to know whether "Yono" games are part of my bank's YONO app, so I don't hand over my banking details. I'm blocked by name confusion.
   - Signal: "yono withdrawal problem" mixes Trustpilot gaming complaints with SBI YONO Cash, Samsung community and Wikipedia YONO results. "new yono app" belongs to SBI.
   - Page: `/guides/yono-rummy-vs-sbi-yono/`, but the withdrawal guide does not route SBI users (N4).
3. **Consideration (evaluating).** As an Android user, I want to know if the Yono Rummy or Yono 777 APK is safe before I sideload it. I'm blocked by the fact that the results are download mirrors that tell me to "ignore Play Protect".
   - Signal: about 80% APK listings (liteapks, apkmody, malavida, filehippo, SourceForge), and apkmody tells users to ignore Play Protect.
   - Page: profiles + checklist. The answer is mid-page and the only button is a download (H4, C1).
4. **Consideration (overwhelmed).** As a player, I want a current list of new and all Yono games so I can see which are new. I'm blocked by spam lists with no dates.
   - Signal: "new yono games" has no consensus. zigya "All Yono Games: Complete List" is the only real list, and the rest is Google Sites and unicordoba spam.
   - Page: `/new-yono-games/`, `/apps/`. The type is right but freshness is thin (N5, H1).
5. **Post-decision (frustrated).** As a player whose withdrawal is "processing", I want to know what to do and whether the "customer care number" is real. I'm blocked by pages that list unverified helpline numbers.
   - Signal: "yono rummy withdrawal problem" returns 8 Trustpilot pages, the lawrato "customer care helpline number" page, and nancyheppner/lovable/pages.dev "how to withdraw" spam.
   - Page: `/guides/yono-withdrawal-problems/`. Served well, apart from the "Downloads available" panel (N2).

---

## Persona scoring (weakest first)

Weighting: trust and problem intents (personas 4-6) make up the largest share of observed SERP results. Download intent (1, 2) dominates the "apk" queries.

| # | Persona | Key page | Relevance | Clarity | Trust | Action | Total | Rating | Previous |
|---|---|---|---|---|---|---|---|---|---|
| 1 | APK seeker ("<app> apk") | `/yono-777/`, `/yono-rummy/` | 14 | 12 | 9 | 11 | **46** | Needs Work | (new) |
| 2 | Bonus seeker / fast download | `/yono-rummy/`, `/apps/` | 14 | 18 | 8 | 15 | **55** | Needs Work | 51 |
| 3 | New-games browser | `/new-yono-games/` | 18 | 17 | 13 | 12 | **60** | Good (low) | (new) |
| 4 | SBI-confused user | `/guides/yono-rummy-vs-sbi-yono/`, withdrawal guide | 16 | 15 | 18 | 14 | **63** | Good | (new) |
| 5 | Returning player: withdrawal help | `/guides/yono-withdrawal-problems/` | 23 | 21 | 17 | 21 | **82** | Excellent | 34 |
| 6 | Cautious first-timer: is it safe/legal? | `/guides/is-yono-rummy-safe/`, legality guide | 24 | 22 | 17 | 17 | **80** | Excellent | 66 |

Persona notes and fixes (weakest first):

1. **APK seeker (46).**
   - Relevance: the title targets "APK".
   - Clarity: the file facts sit mid-page under "What we found".
   - Trust: the page says the name-matching site is "not linked", then the button opens `yono777register2027.com`, which the page never names.
   - Action: the only action above the fold is that button.
   - Fix: add an "APK answer" box under the H1 (H4). Replace the button with "Check this APK before installing", linking to `/guides/yono-apk-safety-checklist/`, or at minimum name the destination domain (C1b).
2. **Bonus seeker (55, was 51).**
   - Clarity and Action: the button is the first element under the H1.
   - Trust: improved by the disclosure and `sponsored` (+2), but 4 cross-brand CTAs remain, and the safety guide says "we would not deposit" about the same app.
   - No "₹ bonus" content exists, which is correct under the 2025 Act.
   - Fix: N1, show the destination domain, and add a "Bonus claim vs. complaints" column on `/apps/` (H1). Do not add promotional bonus tables.
   - Raising this persona's score is not a goal in itself if the owner chooses option (a).
3. **New-games browser (60).**
   - Relevance: the H1 "New Yono games: December 2026" matches the query.
   - Trust: all 60 entries are dated the same day with a templated sentence.
   - Action: each entry leads to a profile whose first element is a referral button.
   - Fix: N5 (real first-seen dates, 1-2 facts per entry, `dateModified`). Remove the "Downloads available" panel (N2).
4. **SBI-confused user (63).**
   - The SBI disambiguation guide exists and every page has a header disclaimer ("Not affiliated with SBI, YONO by SBI").
   - The withdrawal guide, which ranks for a query that is about 35% SBI, never mentions SBI.
   - Fix: add the N4 box at the top of the withdrawal guide, linking to `/guides/yono-rummy-vs-sbi-yono/`.
5. **Returning player, withdrawal help (82, was 34). Biggest gain.**
   - Clarity: the short answer leads with "Stop depositing ... report on 1930 or cybercrime.gov.in".
   - The H2s map to the SERP's sub-questions (fee/tax to unlock, customer care number, evidence, reporting, getting money back).
   - The page is linked from 64 profiles.
   - Trust (-8): the sidebar shows "Downloads available. Get the app directly from each profile page." to someone who has just lost money, and the footer says "download links".
   - Fix: N2.
6. **Cautious first-timer (80, was 66).**
   - The short answer "No. We would not deposit money" sits above the fold, with sourced sections, a checklist and an FAQPage.
   - Trust (-8): the same page says "Downloads available ...". On the profile page they came from, the referral button sits above "Developer: Not verified". The site's own checklist ("Did the link come from a referral post? Do not install") fails the site's own buttons.
   - Fix: C1 option (a), or (b) with N2.

**Systemic issue:** Trust is the lowest dimension for every persona (8-18). In each case the cause is the same: referral/download elements placed next to safety verdicts. Fixing C1 and N2 lifts all six personas at once.

**Priority actions:**
1. Remove the "Downloads available" panel from the 77 pages where it conflicts (N2). This is one component, and it lifts personas 3-6.
2. Decide C1, (a) information-only or (b) consistent disclosure. Remove the 4 cross-brand CTAs either way (N1).
3. Add the APK answer box to the high-volume profiles (H4). This lifts the weakest persona.
4. Retitle `/apps/` and add the table (H1). Give `/new-yono-games/` real dates (N5).
5. Add the SBI routing box to the withdrawal guide (N4).

---

## Score comparison with previous run

| | Previous | Now | Change |
|---|---|---|---|
| SXO Gap Score | 52 | 63 | +11 |
| Page Type | 9 | 12 | +3 |
| Content Depth | 10 | 12 | +2 |
| UX Signals | 5 | 8 | +3 |
| Schema | 9 | 10 | +1 |
| Media | 5 | 5 | 0 |
| Authority | 8 | 9 | +1 |
| Freshness | 6 | 7 | +1 |
| Persona: withdrawal help | 34 | 82 | +48 |
| Persona: cautious first-timer | 66 | 80 | +14 |
| Persona: bonus seeker | 51 | 55 | +4 |
| New personas | n/a | APK seeker 46, new-games browser 60, SBI-confused 63 | n/a |

Estimated ceiling with C1(a) + N2 + H1 + H4 + N5: about 75-78. Media (screenshots/visuals) is the next limiting dimension after that.

---

## Limitations

- `render_page.py`/`parse_html.py` could not run ("Claude SEO runtime is not ready", rc=3). The analysis used the static `dist/` build from 2 Dec 2026 02:26. I did not confirm that this build is the one deployed live. Post-JS DOM, above-the-fold pixel layout, CWV and mobile rendering were not measured. "Above the fold" is inferred from DOM order.
- WebSearch is a US-index tool. Google.co.in results, PAA, featured snippets, AI Overviews, ads and video carousels could not be observed. Percentages are estimates from 10-20 results per query.
- No search volume, GSC or ranking data, so persona weights are estimated from SERP composition.
- Referral destinations were deliberately not visited. "Different brand" is judged from domain names and from CTA targets shared with other profiles.
- I did not do a full content re-audit of `/categories/*` or the remaining profiles.
- The legal points about section 6 of the 2025 Act repeat the site's own guide. They are not legal advice.

Next steps:
- `/seo content` for E-E-A-T and the referral-vs-verdict conflict.
- `/seo schema` for the ItemList `dateModified` and SoftwareApplication stubs.
- `/seo page` for `/apps/` and `/new-yono-games/`.

Generate a PDF report? Use `/seo google report`.

---

## Structured findings (audit-data.json, category "Search Experience")

```json
{
  "category": "Search Experience",
  "sxo_gap_score": 63,
  "previous_sxo_gap_score": 52,
  "dimensions": {"page_type": 12, "content_depth": 12, "ux_signals": 8, "schema": 10, "media": 5, "authority": 9, "freshness": 7},
  "findings": [
    {"id": "SXO-C1", "severity": "Critical", "status": "partly_fixed", "title": "Referral buttons and 'Downloads available' panel contradict the safety verdicts", "evidence": "Safety guide: 'We would not deposit', 'Do not install APKs' from referral links; 53/53 CTAs open an undisclosed domain different from the named site; CTA above Key facts; legality guide says sharing referral links may be advertising under s.6", "fix": "(a) Remove CTAs and panel, or (b) remove panel from guides, name the destination domain, move the CTA below the facts, get legal review"},
    {"id": "SXO-N1", "severity": "High", "status": "open", "title": "4 profiles still open a different brand's site", "evidence": "ind-rummy->slots-win.com, jaiho-spin->rummyzip9.com, rummy77->mahagames-a.com, top-rummy->spinrummy.now", "fix": "Remove these CTAs"},
    {"id": "SXO-N2", "severity": "High", "status": "open", "title": "'Downloads available. Get the app' panel on 77 pages incl. safety, withdrawal, legality guides, disclaimer, CTA-less profiles", "fix": "Render only next to an actual CTA on profiles, or remove"},
    {"id": "SXO-H1", "severity": "High", "status": "open", "title": "/apps/ still 'All Yono apps', no table, no dateModified", "fix": "Retitle to 'All Yono Games List'; add a status table"},
    {"id": "SXO-H4", "severity": "High", "status": "open", "title": "APK intent not answered above the fold", "fix": "APK answer box under H1 on yono-rummy, yono-777, yono-vip, yono-games"},
    {"id": "SXO-N3", "severity": "Medium", "status": "new", "title": "H1 subtitle 'App download, legality & risks' frames profiles as download pages"},
    {"id": "SXO-N4", "severity": "Medium", "status": "new", "title": "Withdrawal guide does not route SBI YONO Cash users (about 35% of 'yono withdrawal problem' SERP)"},
    {"id": "SXO-N5", "severity": "Medium", "status": "new", "title": "/new-yono-games/: all 60 entries 'added 1 December 2026', template one-liners, no dateModified"},
    {"id": "SXO-N6", "severity": "Medium", "status": "new", "title": "Safety guide lacks 'real or fake' H2 for the Trustpilot-dominated trust SERP"},
    {"id": "SXO-M3", "severity": "Medium", "status": "open", "title": "Homepage H1 lacks the target query"},
    {"id": "SXO-M4", "severity": "Medium", "status": "open", "title": "No screenshots/visuals"},
    {"id": "SXO-M5", "severity": "Medium", "status": "open", "title": "Non-Play profiles only have WebPage/Thing schema"},
    {"id": "SXO-L1", "severity": "Low", "status": "new", "title": "Guide images have empty alt text"},
    {"id": "SXO-L3", "severity": "Low", "status": "open", "title": "Not visible in any of 11 SERPs or for its own brand name"},
    {"id": "SXO-H2", "severity": "High", "status": "fixed", "title": "Withdrawal page created (/guides/yono-withdrawal-problems/)"},
    {"id": "SXO-H3", "severity": "High", "status": "fixed_partly", "title": "/new-yono-games/ created; /apps/recent/ noindexed"},
    {"id": "SXO-C2", "severity": "Critical", "status": "mostly_fixed", "title": "Cross-brand CTAs down from about 13 to 4 (see N1)"},
    {"id": "SXO-M1", "severity": "Medium", "status": "fixed", "title": "Homepage counters render 62"},
    {"id": "SXO-M2", "severity": "Medium", "status": "fixed", "title": "Badge renamed 'Domain checked'"}
  ],
  "personas": {
    "apk_seeker": 46,
    "bonus_seeker_fast_download": 55,
    "new_games_browser": 60,
    "sbi_confused_user": 63,
    "returning_player_withdrawal_help": 82,
    "cautious_first_timer_safety": 80
  },
  "previous_personas": {"returning_player_withdrawal_login": 34, "bonus_seeker_fast_download": 51, "cautious_first_timer_safety": 66}
}
```

Sources (SERP queries, December 2026): [Trustpilot yonorummy.com](https://au.trustpilot.com/review/yonorummy.com), [Trustpilot yonogames.com](https://www.trustpilot.com/review/yonogames.com?page=2), [Gridinsoft yonorummy.com](https://gridinsoft.com/online-virus-scanner/url/yonorummy-com), [techbullion Yono safety](https://techbullion.com/yono-games-online-rummy-access-safety-legal-checks/), [zigya All Yono Games](https://www.zigya.com/blog/all-yono-games-complete-list-android), [zigya legal](https://zigya.com/blog/is-online-rummy-legal-in-india/), [ipleaders](https://blog.ipleaders.in/legal-facets-of-online-rummy-in-india/), [pokernews](https://www.pokernews.com/card-games/rummy/is-rummy-legal-in-india.htm), [lawrato customer care](https://lawrato.com/recovery-legal-advice/yono-rummy-customer-care-helpline-number-270601), [SBI YONO Cash](https://sbi.co.in/web/customer-care/yono-cash), [liteapks Yono Rummy](https://liteapks.com/yono-rummy.html), [malavida](https://www.malavida.com/en/soft/yono-rummy/android/), [SourceForge Yono Rummy APK](https://sourceforge.net/app/yono-rummy-apk/android/), [apkmody yono777](https://apkmody.com/id/games/yono777/download), [scam-detector](https://www.scam-detector.com/validator/yonoapp-bet-review/).
