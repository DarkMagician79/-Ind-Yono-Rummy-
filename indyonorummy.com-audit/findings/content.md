# Content Quality, E-E-A-T and On-Page: indyonorummy.com

Audit date: 2 December 2026. Method: all 87 built HTML pages in `dist/` were parsed with a stdlib Python script (main-content text excluding header, footer and nav; titles, meta, headings, JSON-LD, links). Spot-checks of `/`, `/jaiho-spin/` and `/guides/is-yono-rummy-legal-in-india/` on the live site returned 200 and matched dist, including the referral-coded download links. `src/data/apps.json` and `docs/keyword-master-sheet.csv` were cross-referenced. No project source was edited.

| Score | Value |
|---|---|
| **Content Quality** | **38 / 100** |
| **On-Page SEO** | **66 / 100** |
| AI citation readiness | 60 / 100 |

### E-E-A-T breakdown (this skill's internal weighting, not Google's)

| Factor | Weight | Score | Basis |
|---|---|---|---|
| Experience | 20% | 55 | Original first-hand checks: RDAP domain registration dates, shared site templates across 32 domains, direct reads of Play listings, APK hosting observations. No hands-on testing of any app. |
| Expertise | 25% | 40 | Legal guide is accurate and well sourced (India Code, PIB, SCC Online). There are no named authors, credentials or legal reviewer. The byline is "IndYonoRummy Editorial Desk" (Organization). Content is AI-assisted per the about page. |
| Authoritativeness | 25% | 25 | New site; all 87 pages are dated 1 December 2026. No external recognition, no named people, no organisation details (no address or legal entity). |
| Trustworthiness | 30% | 20 | The site's core trust claims ("no downloads, no referral codes, no affiliate commission") are contradicted on 53 profiles and on every guide. The privacy policy describes a consent banner that the latest commit removed. Details below. |
| **Weighted** | | **~34** | |

---

## What works

- **Sourcing discipline is strong.** Every profile lists sources with access dates and marks unverified facts as "Not verified" rather than inventing them. apps.json has developer verified for only 2 of 62 apps and package verified for 2 of 62, and the pages say so honestly.
- **There is real original research.** The `editorialNotes` (median 172 words, 3 to 7 per app) contain domain registration dates, shared-buyer patterns and template reuse across 32 domains. Scraper competitors do not have this, and it is the site's best differentiator.
- **The guides are answer-first.** Each opens with a "Short answer" block, then uses tables (rummy vs teen patti, product-vs-legal-status), FAQ blocks with FAQPage JSON-LD, and Article schema with datePublished and dateModified.
- **The legal guide is accurate and well cited.** It covers the Promotion and Regulation of Online Gaming Act 2025, S.O. 1994(E), and the Rules in force from 1 May 2026, with 7 sources including India Code and PIB.
- **YMYL safety content fits the topic.** It covers 1930, cybercrime.gov.in, Tele-MANAS 14416, SMS-OTP malware warnings and practical UPI-limit steps. The SBI/YONO trademark disclaimer appears on every page.
- **Readability is reasonable for the audience.** Flesch Reading Ease is 53 to 65 on the guides (FK grade 7.9 to 9.8). The blog (FRE 43, grade 11.4) and about page (FRE 45) are denser.
- **No duplicate titles or meta descriptions** across all 87 pages. Every page has exactly one H1.

---

## Findings

### CRITICAL

**C1. Referral-coded download CTAs directly contradict the site's own editorial, verification and legal statements. This is a trust and YMYL failure across the site.**
- Evidence: 53 of 62 profiles have a primary "Get the App" button. All 53 `downloadUrl` values carry a `?code=` referral parameter, for example `/jaiho-spin/` links to `https://rummyzip9.com/?code=416UJGRDPU9&t=…`. In total there are **689 `data-nav="get-app"` links** site-wide, including the related-app cards on every guide, the blog post and the homepage. All 689 use `rel="noopener noreferrer"` only, with no `sponsored` or `nofollow`.
- On the same pages, the site states:
  - `/editorial-policy/`: "We publish no download links to APKs, no referral codes and no bonus or earning claims. Indian law prohibits advertising online money games."
  - `/about/`: "What we never do: Publish referral codes… Accept payment, affiliate commission or free credit from any app operator."
  - `/guides/is-yono-rummy-legal-in-india/`: "Because the Act prohibits advertising and facilitation, IndYonoRummy does not link to APK files. We do not publish referral codes…" This is immediately followed by the boilerplate "Downloads available. Get the app directly from each profile page" and "Download Yono Rummy" buttons.
  - `/guides/yono-apk-safety-checklist/`: "We advise against installing any Yono APK", followed by the same download banner.
  - Every profile: "We do not provide APK files, download links, codes or login access." Every profile also links its own sources as "not linked" because they "promote APK downloads, referral codes or bonuses."
  - Meta descriptions of `/disclaimer/` and `/terms/` ("offers no downloads or gaming services") and Organization JSON-LD ("We provide no downloads and have no affiliations").
- Under the September 2025 QRG, a YMYL page whose stated purpose contradicts what it does, and that monetises through undisclosed affiliate links to apps it describes as likely illegal and unsafe, fits Lowest-quality deceptive-purpose criteria. Google's spam policies also require `rel="sponsored"` on paid or affiliate links. The site's own legal guide says the 2025 Act penalises **advertising and facilitating** online money games. 51 of the 53 linked apps have `realMoney: "unknown"`, and the profiles say most are reported as real-money.
- Fix, recommended: remove `downloadUrl` CTAs, the "Downloads available" banner and the related-card download icons. That brings the site in line with its published policies and with the legal position it explains. If the owner still wants to monetise, take legal advice under the 2025 Act first. Any remaining links would need, at minimum, `rel="sponsored nofollow"`, a prominent affiliate disclosure, and rewrites of the about, editorial, verification, disclaimer and terms pages, the Organization schema and the guides. Even then, the "independent, we never promote" positioning that the E-E-A-T case rests on would be lost.

**C2. Some download buttons send users to a domain for a different app.**
- Evidence: 6 profiles have a CTA domain that does not match the app: `/jaiho-spin/` → rummyzip9.com, `/ind-rummy/` → slots-win.com, `/rummy77/` → mahagames-a.com, `/top-rummy/` → spinrummy.now, `/yono-games/` → youonogamelotto.com, `/yono-vip/` → uonovipfast.com. The jaiho-spin profile itself notes that jaihospin.com "serves a page titled 'Rummy Zip', which is a different app's name."
- This is a factual-accuracy and user-deception problem on YMYL pages. It is resolved by removing the CTAs (C1).

### HIGH

**H1. No named, accountable authors on YMYL legal, financial-safety and app-safety content.**
- Evidence: Article JSON-LD `author` is `{"@type":"Organization","name":"IndYonoRummy Editorial Desk"}`. There are no person bylines, bios, credentials or reviewer on any page. The about page says "Research is assisted by software tools, including AI", without naming the human who "checks every published fact". No legal entity, address or named owner is given. The contact page offers only a generic email.
- Fix: add a named editor with a bio page (Person schema, `sameAs` to LinkedIn or press), and a "Legally reviewed by [name, Advocate, Bar Council enrolment]" line on the legal guide and blog. Add the publisher entity name and city on the about page. Show "Written by / Reviewed by / Last checked" on each guide.

**H2. The privacy policy is inaccurate after the latest commit (consent banner removed, GTM fires immediately).**
- Evidence: commit `ba8dfec` "Remove analytics consent banner — load GTM directly". GTM is present in `dist/index.html`. `/privacy-policy/` still says "consent-based Google Analytics only" in its meta description, and its body says "clearing this site's data… The consent banner will then reappear."
- A privacy policy that misstates data collection is a Trust defect. It is also a compliance question under the DPDP Act 2023, which the policy itself cites.
- Fix: restore consent gating, or rewrite the privacy policy and meta description to match actual behaviour. Get compliance review.

**H3. App profiles are heavily templated, and the actual differentiation is thin.**
- Main-content words per profile: median 624, minimum 484 (`/boss-rummy/`). That clears a ~300-word floor, but:
  - **Median 40% of each profile** (range 22% to 57%) is lines repeated on 50% or more of profiles once the app name is normalised: the facts grid, safety tips, the source disclaimer and the download banner. 20 lines appear verbatim on all 62 profiles.
  - 5-word-shingle Jaccard similarity between profile pairs: median 0.33, **78 pairs at 0.5 or above, 8 pairs at 0.6 or above**. The highest are `/inr-rummy/` vs `/money-rummy/` at 0.68, `/maha-games/` vs `/rummy-ludo/` at 0.64, and `/saga-slots/` vs `/yn-777/` at 0.64.
  - The intro `description` field (median 26 words) follows 5 templates covering 50 of 62 apps, for example `{APP} is a rummy app in the "Yono" family. Its website, {domain}, names the…` (13 apps).
  - Editorial notes are also patterned: "The domain {D} responds, and serves a page using the 'Trusted Online Gaming site' title template…" appears on 25 apps, and "first registered on {DATE} through {registrar}" on 28.
  - The facts grid shows Version and Android requirement as "Not verified" on 62 of 62 profiles, and Package name as "Not verified" on 60. On most pages the "Key facts" block is a grid of "Not verified" and "Unknown" values.
- Risk: under the QRG's scaled-content criteria (repetitive structure across pages, little unique value per page), most of the 62 URLs look like one page with names swapped. That is especially true for the ~20 "Trusted Online Gaming site" template apps.
- Fix: consolidate low-differentiation apps into family hubs, for example a "Jaiho family" page (jaiho-rummy, -slots, -777, -spin, -win, -arcade, -91 share a registrar day and template) and a "Trusted Online Gaming template network" page. Keep standalone profiles only where there is unique evidence: Play listings, APK hosting details, a named operator, complaints. Collapse the all-"Not verified" facts grid into one sentence. Apply the noindex rule the editorial policy already promises ("A profile that contains only a name and a source is… marked noindex") more strictly: currently 60 of 62 are indexable.

**H4. The guides are thin for the YMYL questions they target.**
- Words: legal guide 974, APK safety 608, SBI vs Yono 528, rummy vs teen patti 422, blog post 445. All are below a 1,500-word coverage floor for article content. Only 4 guides and 1 post support 62 profiles.
- Missing depth: state-law interplay (Tamil Nadu, Karnataka, Telangana), what players can do to recover money (bank chargeback, UPI dispute, NPCI, 1930 timeline), how to read APK permissions or check a signing certificate step by step, and screenshots.
- Fix: expand the legal and APK guides to 1,500 to 2,000 words with these sections. Add the gap guides listed in H5.

**H5. There are content gaps against actual search intent, and the safe, high-value intents are unserved.**
- `docs/keyword-master-sheet.csv` lists 710 autocomplete queries. It deliberately leaves "money-promo" intents such as "123 rummy game yono withdrawal" untargeted (correct). However, there is no informational page that serves those users safely:
  - **Withdrawal or bonus queries** ("yono withdrawal not received", "yono 777 bonus", "₹51 bonus"): add a guide such as "Yono App Withdrawal Not Received: What You Can Do". It would cover the bank or UPI dispute, 1930, cybercrime.gov.in, why bonus offers are illegal since 1 May 2026, and fake "customer care" numbers. It fits the site's purpose and E-E-A-T.
  - **Login queries** ("yono 777 login", "… games login"; 9 profile titles include "Login"): add a "Yono app login page safety / phishing" guide. Login intent currently ends in a profile with no login content beyond an H3 on some pages.
  - **"new yono app" / "new yono game 2026"**: `/apps/recent/` ("Recently Added Yono Apps", 319 words) is the natural target but neither its title nor its H1 ("Recently added") uses "new". Retitle it to something like "New Yono Apps (December 2026): Recently Listed and Checked".
  - **"yono rummy apk download"**: answer it on the APK safety guide and the Yono Rummy profile with a clear section such as "Looking for the Yono Rummy APK download? Read this first". At present that intent is answered by an affiliate button (C1).
  - **"all yono games list"**: `/apps/` targets it well. Add a short intro and counts by verification status.

### MEDIUM

**M1. A "What people search for" block shows raw autocomplete lists on 56 of 62 profiles.**
- Evidence: `/jaiho-spin/` lists "jaiho spin apk game latest version download", "jaiho spin game download for android", "jaiho spin app link" and so on. This is a visible keyword list with no answers attached. It reads as keyword stuffing and adds no user value.
- Fix: turn each query into a short Q&A that answers it, for example "Is there a Jaiho Spin iOS app? No App Store listing was found on 1 Dec 2026.", or remove the block.

**M2. The "Website confirmed" badge reads like an endorsement and sits next to the Download button.**
- Evidence: 60 of 62 are `site-confirmed`. The green badge plus "Download X" appears in every card. For jaiho-spin the "confirmed" site actually serves a different app (Rummy Zip).
- Fix: rename the badge to "Website found (operator unconfirmed)" or a neutral grey "Site found", and never pair it with a CTA.

**M3. Thin hub pages.**
- `/blog/` has 42 words, `/categories/arcade-bingo/` 58, `/categories/teen-patti/` 67, `/categories/multi-game/` 91, `/categories/slots/` 136, `/categories/rummy/` 156, and the homepage 213 (well under a 500-word floor). Category pages are lists with one intro sentence and no H2s.
- Fix: give each category page 300 to 500 words: how the game type works, its legal status, red flags specific to the category, and links to the relevant guide.

**M4. Internal linking is skewed by alphabetical "Related apps" lists, and key guides are under-linked.**
- In-content inbound links per profile: median 5, minimum 3 (`/ind-rummy/`, `/jeet-spin/`, `/joy-rummy/`, `/love-rummy/`, `/max-rummy/`, `/ok-rummy/` and others). Alphabetically early apps get 42 to 62: `/789-jackpots/` 62, `/bingo-101/` 61, `/101z/` 53.
- The most important YMYL page, `/guides/is-yono-rummy-legal-in-india/`, has only **7** in-content inbound links. The APK guide has 75 and the SBI guide 64. The blog post has **1**. 55 of 62 profiles link to only 2 guides.
- Fix: replace "Related apps" with same-family or same-category neighbours, and drop the alphabetical fill. Add a contextual "Is this legal?" link in every profile's real-money row. Link the blog post from the legal guide and the homepage. Cross-link all 4 guides to each other (the APK guide links 0 other guides).

**M5. The homepage stat counters render "0 apps listed / 0 categories" without JavaScript.**
- `<strong class="count-up" data-target="62">0</strong>`. Crawlers, AI fetchers and no-JS users see "0 apps listed".
- Fix: render the real number server-side and animate from it.

**M6. Freshness signals are shallow.**
- All 87 pages show "1 December 2026" (site launch). The editorial policy promises 90-day rechecks.
- Fix: show "Last checked" per profile, which is already in the data, and add a public changelog or "What changed" line when rechecks happen. That will build genuine update signals over time.

### LOW

**L1.** The blog post (FRE 43, grade 11.4) and about page (FRE 45) are denser than the guides. Shorten sentences and lead with plain-language summaries.

**L2.** The rummy-vs-teen-patti guide has the strongest unique angle: both "Yono Rummy" Play listings are actually Teen Patti. It is underused at 422 words with 8 inbound links. Promote it from the rummy category page and from all 24 rummy profiles.

**L3.** Some source labels contain a mojibake character in apps.json (`yonostore.pages.dev � "Yono App Game Types"`). Check how em-dashes render in source titles.

---

## AI citation readiness: 60 / 100

- Positive: "Short answer" blocks, dated and sourced statements ("As of 1 December 2026…"), comparison tables, FAQPage and Article JSON-LD, and quotable facts such as the Act number, commencement date, S.O. number and penalties.
- Negative:
  - Contradictory statements on the same page ("we don't link downloads" next to download links) make the site an unreliable source to quote.
  - The 0-value counters, missing Person authors, and app-profile sections marked up as `<span>` instead of headings (Key facts, What we found, Similar names, Safety tips) give LLM extractors no section structure on 62 pages.

---

## On-Page SEO: 66 / 100

Scripted over all 87 dist pages.

| Check | Result |
|---|---|
| Unique titles | 87 of 87 unique |
| Unique meta descriptions | 87 of 87 unique |
| Exactly one H1 | 87 of 87 |
| Title length > 60 chars | 10 pages: `/guides/rummy-vs-teen-patti/` 70, `/guides/yono-apk-safety-checklist/` 69, `/categories/` 68, `/guides/is-yono-rummy-legal-in-india/` 67, `/blog/online-gaming-rules-2026-what-changed/` 67, `/`, `/apps/`, `/guides/` 65, `/guides/yono-rummy-vs-sbi-yono/` 66, `/disclaimer/` 63. All are caused by the " \| IndYonoRummy" suffix, so the keyword part survives truncation. |
| Title length < 30 chars | `/about/`, `/contact/`, `/privacy-policy/`, 404 (acceptable for utility pages) |
| Description > 160 chars | `/apps/` 164, `/categories/` 162, `/disclaimer/` 162 |
| Description < 120 chars | `/about/` 119, 404 61 |
| App titles | 44 to 56 chars, no brand suffix (fine). Patterns: "{APP} APK…" ×23, "{APP} App…" ×10. "apk" is in 38 of 62 titles. |
| Heading-level skips (H1 → H3) | **26 profiles**, e.g. `/yono-777/` H1 "Yono 777" → H3 "Old and 'latest version' APK files" |
| Profile sections as headings | On all 62 profiles only H1 + H2 "Sources" + H2 "Related apps" are real headings. "Key facts", "Full details", "What we found", "What people search for", "Similar names" and "Safety tips" are `<span>`s. |

### On-page findings

**OP1 (High). Two category meta descriptions are truncated mid-sentence.**
- `/categories/rummy/`: "…while others use three-card games under a  24 apps listed with sources."
- `/categories/teen-patti/`: "Several well-known Teen Patti titles on Google Play state 2 apps listed with sources."
- The template cuts the intro sentence before appending the count. Fix the truncation logic so it cuts at a sentence boundary.

**OP2 (High). Profile H1 is the bare app name on 62 of 62 pages, while the titles carry the intent.**
- For example, the title is "Jaiho Spin APK Game: Latest Version & iOS Questions" but the H1 is "Jaiho Spin". The H1 is acceptable for entity matching but gives up the modifier.
- Fix: use an H1 such as "Jaiho Spin app: who runs it, APK and iOS facts" and keep the bare name in the eyebrow or breadcrumb.

**OP3 (High). Profile section structure: promote the `<span>` section labels to H2/H3 and fix the 26 H1→H3 skips.** Make "What we found" an H2 and nest the topical H3s under it.

**OP4 (Medium). Templated meta descriptions.**
- 40 of 62 profile descriptions start "{APP} is searched as/for/with/by…" (29 use "is searched as"), and 38 end with "See what is known…".
- The descriptions do not echo the titles and there is no repeated CTA, so this is the secondary `description_echoes`-style pattern rather than high-severity `templated_metadata`. It still reads as SEO-first copy ("is searched as an APK game, a latest version and on iOS").
- Fix: lead with the finding, for example "Jaiho Spin's site shows a different app's name, and its domain was registered alongside two other Jaiho apps on 18 Mar 2024. No Play or App Store listing found."
- Note: the bundled `metadata_template.py` could not run (runtime not set up). These checks were reproduced with deterministic string comparison.

**OP5 (Medium). Meta descriptions and schema contradict page behaviour.**
- `/disclaimer/` and `/terms/` say "offers no downloads". `/privacy-policy/` says "consent-based Google Analytics only". The Organization JSON-LD says "We provide no downloads and have no affiliations." Align these with C1 and H2.

**OP6 (Medium). Weak keyword targeting on hubs.**
- `/apps/recent/` (H1 "Recently added") should target "new yono apps".
- Category H1s are generic ("Rummy apps", "Slots and 777 apps"). Use "Yono rummy apps", "Yono slots & 777 apps".
- `/blog/` H1 is "Updates" with 42 words.

**OP7 (Low).** Shorten the 10 guide and hub titles that exceed 60 characters, or drop the brand suffix on guides. Trim the three descriptions over 160 characters. Add ItemList JSON-LD to `/categories/teen-patti/`, which is the only category without it.

---

## Structured findings (for audit-data.json, Content Quality category)

```json
{
  "category": "Content Quality",
  "score": 38,
  "onpage_score": 66,
  "ai_citation_readiness": 60,
  "eeat": {"experience": 55, "expertise": 40, "authoritativeness": 25, "trustworthiness": 20},
  "findings": [
    {"id": "C1", "severity": "critical", "title": "Referral-coded download CTAs contradict stated no-download/no-referral policy and legal guide", "evidence": "53/62 profiles with ?code= downloadUrl; 689 get-app links sitewide, none rel=sponsored; editorial-policy, about, legal guide, disclaimer, terms, Organization schema all state no downloads/referrals", "fix": "Remove CTAs, or take legal review under the 2025 Act and add rel=sponsored plus disclosure and rewrite policies"},
    {"id": "C2", "severity": "critical", "title": "Download buttons point to domains of different apps", "evidence": "jaiho-spin->rummyzip9.com, ind-rummy->slots-win.com, rummy77->mahagames-a.com, top-rummy->spinrummy.now, yono-games->youonogamelotto.com, yono-vip->uonovipfast.com", "fix": "Remove (see C1)"},
    {"id": "H1", "severity": "high", "title": "No named authors/reviewers on YMYL content", "evidence": "Article author = Organization 'IndYonoRummy Editorial Desk'; no bios, credentials, legal reviewer, entity/address", "fix": "Named editor with Person schema; legal reviewer on legal pages"},
    {"id": "H2", "severity": "high", "title": "Privacy policy describes removed consent banner", "evidence": "commit ba8dfec loads GTM directly; policy says consent-based GA and banner reappears", "fix": "Restore consent or rewrite policy; compliance review"},
    {"id": "H3", "severity": "high", "title": "Templated app profiles", "evidence": "median 40% boilerplate; 78 pairs Jaccard>=0.5, max 0.68; 5 intro templates cover 50/62; Version/Android 'Not verified' on 62/62", "fix": "Family hub consolidation; noindex low-evidence profiles; collapse empty facts grid"},
    {"id": "H4", "severity": "high", "title": "Thin guides for YMYL topics", "evidence": "974/608/528/422 words; blog 445", "fix": "Expand to 1500-2000 words with recovery, state law, permission checks"},
    {"id": "H5", "severity": "high", "title": "Unserved safe search intents", "evidence": "no withdrawal-problem, login-phishing, 'new yono app' or APK-download-intent content", "fix": "Add withdrawal/scam, login safety guides; retitle /apps/recent/"},
    {"id": "M1", "severity": "medium", "title": "Raw autocomplete keyword lists on 56 profiles", "fix": "Convert to answered Q&A or remove"},
    {"id": "M2", "severity": "medium", "title": "'Website confirmed' badge reads as endorsement next to Download", "fix": "Neutral 'Site found (operator unconfirmed)' label"},
    {"id": "M3", "severity": "medium", "title": "Thin hubs", "evidence": "blog 42w, categories 58-156w, home 213w", "fix": "300-500 word category intros"},
    {"id": "M4", "severity": "medium", "title": "Skewed internal linking", "evidence": "profiles min 3 inbound vs 62 for 789-jackpots; legal guide 7 inbound; blog post 1", "fix": "Family/category related links; link legal guide from every profile"},
    {"id": "M5", "severity": "medium", "title": "Homepage counters render 0 without JS", "fix": "Server-render values"},
    {"id": "M6", "severity": "medium", "title": "Single launch date on all pages", "fix": "Per-profile last-checked + changelog"},
    {"id": "OP1", "severity": "high", "title": "Truncated category meta descriptions", "evidence": "/categories/rummy/, /categories/teen-patti/"},
    {"id": "OP2", "severity": "high", "title": "Profile H1 = bare name on 62/62"},
    {"id": "OP3", "severity": "high", "title": "Profile sections in spans; 26 H1->H3 skips"},
    {"id": "OP4", "severity": "medium", "title": "Templated meta descriptions ('is searched as' 40/62, 'See what is known' 38/62)"},
    {"id": "OP5", "severity": "medium", "title": "Meta/schema contradict page behaviour (no downloads, consent GA)"},
    {"id": "OP6", "severity": "medium", "title": "Weak hub keyword targeting (/apps/recent/, category H1s, /blog/)"},
    {"id": "OP7", "severity": "low", "title": "10 titles >60 chars, 3 descriptions >160, teen-patti category lacks ItemList"}
  ]
}
```
