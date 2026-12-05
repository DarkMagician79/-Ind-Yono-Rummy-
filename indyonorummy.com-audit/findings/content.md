# Content Quality and E-E-A-T Re-audit: indyonorummy.com

Re-audit date: 2 December 2026. Previous run: `previous-run/findings/content.md` (same day, before commits `4cfd08b` and `9db808d`).

**Method.**
- Fetched 22 live URLs with curl: 10 app profiles, all 6 guides, the blog post, `/new-yono-games/`, `/`, `/about/`, `/apps/recent/` and `/categories/rummy/`. All returned 200, and `/` is byte-identical to `dist/`.
- Parsed main content (inside `<main>`, excluding header, footer, nav and aside) with a stdlib Python script.
- Duplication metrics were run over all 62 built profiles in `dist/`.
- `src/data/apps.json`, the guide markdown, `[slug].astro`, `LegalNotice.astro`, `AppCard.astro` and all policy pages were read directly.
- The bundled `render_page.py` and `metadata_template.py` could not run ("Claude SEO runtime is not ready"). Their checks were reproduced with deterministic string comparison.
- No project source was edited. Referral destinations were deliberately not fetched.

Live profile sample (10): `/yono-rummy/`, `/jaiho-spin/`, `/boss-rummy/`, `/inr-rummy/`, `/money-rummy/`, `/yono-arcade/`, `/saga-slots/`, `/yn-777/`, `/top-rummy/`, `/maha-games/`.

| Score | Previous | Now |
|---|---|---|
| **Content Quality** | 38 / 100 | **52 / 100** |
| AI citation readiness | 60 / 100 | **70 / 100** |

### E-E-A-T breakdown (this skill's internal weighting, not Google's)

| Factor | Weight | Prev | Now | Basis |
|---|---|---|---|---|
| Experience | 20% | 55 | 60 | More original first-hand checks are now in the guides: APK file sizes from server headers, a 32-of-73 template count, the "Yono Tech Co.Ltd. Inc." operator string found on 17 sites, and six sites serving ~30.1 MB files. The guides state plainly "We did not install the app and we did not deposit money." There is still no hands-on testing. |
| Expertise | 25% | 40 | 45 | The legal guide is accurate and nuanced: sections 5 to 10, 14 and 18, the 2026 Rules, and the interplay with state law. The withdrawal guide correctly limits what the RBI Ombudsman can do. There is still no named author, credentials or legal reviewer (open by design). |
| Authoritativeness | 25% | 25 | 25 | Unchanged. The site is new, has no external recognition, and publishes no named person or legal entity. |
| Trustworthiness | 30% | 20 | 30 | The undisclosed-affiliate deception is fixed: there is a disclosure on every CTA, `rel="sponsored nofollow"` on 686 of 686 links, policies rewritten, Organization schema corrected and the privacy policy made accurate. Trust is now held down by a different problem. The site earns referral income from the apps its own guides call unsafe and prohibited, and its legal guide says that sharing such referral links may itself be an advertisement under the Act. Every CTA also goes to a domain the site never checked. |
| **Weighted** | | **~34** | **~39** | |

The overall content score (52) is above the E-E-A-T composite. The guide depth, sourcing, readability and structure gains are real and substantial. Trust is the cap. On a YMYL money topic, the score cannot rise much further while C1 stands.

---

## Comparison with the previous run

| Prev ID | Issue | Status | Evidence now |
|---|---|---|---|
| C1 | Undisclosed referral CTAs contradict "no downloads, no referral codes" | **Partly resolved: deception fixed, harm remains** | The disclosure "This is a referral link; we may earn if you sign up" appears on every profile CTA. All 686 `get-app` links carry `rel="sponsored nofollow noopener noreferrer"`. `/about/` has a "How we are funded" section. `/editorial-policy/`, `/disclaimer/`, `/terms/`, `/verification-policy/` and the Organization JSON-LD all describe referral links. The strings "no downloads", "no referral" and "no affiliations" appear on 0 pages. The monetisation conflict with the legal and safety content remains: see new **C1**. |
| C2 | Download buttons go to another app's domain | **Open, and wider** | jaiho-spin goes to rummyzip9.com, top-rummy to spinrummy.now, ind-rummy to slots-win.com and rummy77 to mahagames-a.com. New cases: yono-arcade goes to **yonoreferral1.com** and jaiho-arcade to **jaihoreferral8.com**. **0 of 53** CTA hosts match the domain the profile checked. See **C2**. |
| H1 | No named author or reviewer | Open (by design) | The byline is "By IndYonoRummy Editorial Desk" and Article `author` is an Organization. |
| H2 | Privacy policy describes the removed consent banner | **Resolved** | The policy now says "every page loads Google Tag Manager and Google Analytics 4 … Google sets cookies", and covers referral-code tracking. The word "consent" appears on 0 pages. A residual nit is listed under L4. |
| H3 | Templated app profiles | **Improved** | Boilerplate share: median 37% (was 40%), range 19 to 52%. 5-word-shingle Jaccard: median 0.30; pairs at 0.5 or above fell from **78 to 14**; pairs at 0.6 or above fell from 8 to 0; the maximum fell from 0.68 to 0.56 (inr-rummy vs money-rummy). Main-content words: median 591, minimum 451 (`/boss-rummy/`), maximum 959 (`/yono-rummy/`). There are still no family hubs, 60 of 62 profiles remain indexable, and the description intro "{APP} is a {category} app in the 'Yono' family" covers **58 of 62**. See H3. |
| H4 | Thin guides | **Resolved** | Main-content words: is-yono-rummy-safe 2,248; yono-withdrawal-problems 2,161; legal 2,133 (was 974); APK safety 1,964 (was 608); rummy-vs-teen-patti 1,819 (was 422); SBI vs Yono 1,535 (was 528). Each has 6 to 10 sources. The blog post has not been expanded (351 words). |
| H5 | Unserved safe intents | **Mostly resolved** | Added: the withdrawal guide, the is-it-safe guide and `/new-yono-games/` (indexable; `/apps/recent/` is now noindex, so there is no cannibalisation). Still missing: a login and phishing guide. |
| M1 | Raw autocomplete lists on profiles | **Open** | For example, `/yono-rummy/` lists "yono rummy download all list apk" and "yono rummy app all games download apk". |
| M2 | "Website confirmed" badge reads as an endorsement next to Download | **Partly resolved** | Renamed "Domain checked", and the verification policy defines it as "not a safety or legality rating". It is still paired with a "Download X" button on every card, and the checked domain is not the one the button opens (C2). |
| M3 | Thin hubs | **Open** | Homepage 218 words, `/categories/rummy/` 143 words with no H2, blog post 351 words. |
| M4 | Skewed internal linking | **Improved** | Every profile now links the safe, legal and withdrawal guides. Related apps are rotated by position rather than alphabetical. |
| M5 | Counters render 0 without JS | **Resolved** | The live HTML text reads "62 apps listed", "5 categories". |
| M6 | Shallow freshness | Open (acceptable for now) | All 62 apps have `lastChecked` and `addedOn` of 2026-12-01. Guides are dated 1 to 2 Dec 2026. There is no changelog yet. |
| OP2/OP3 | Bare H1; profile sections in `<span>`s; H1 to H3 skips | **Resolved** | H1 is "{App}" plus "App download, legality & risks". Panels are H2s, with H3 "Sources" nested under them. A new nit is listed under L1. |
| OP4 | Templated meta descriptions | **Open** | 43 of 62 descriptions start "{APP} is searched as/for/with/by…" and about 38 of 62 close with "See what is known/verified about…". See M3. |
| OP5 | Meta and schema contradict behaviour | **Resolved** | |
| OP6 | Hub targeting | Mostly resolved | `/new-yono-games/` targets "new yono games". Category H1s are still generic ("Rummy apps"). |

---

## What works (new or improved)

- **The guides are now strong YMYL content.** They use question H2s with a bold one-sentence answer first, numbered "do these first" steps, and honest limits ("It does not promise that you will get your money back, because often you will not"). They have FAQ blocks and 6 to 10 sources each, weighted towards primary sources: India Code, PIB, RBI, MeitY and Google Help.
- **They are specific.** `is-yono-rummy-safe` contains the kind of first-hand detail scraper sites do not have: yonorummy.com registered 17 Jan 2022 via NameSilo, a 31.7 MB `yonorummy1.apk` on CloudFront against a 66 MB mirror file, the "Yono Tech Co.Ltd. Inc." operator wording, and "Zero Fraud" and "RNG Certified" claims with no evidence.
- **The withdrawal guide is genuinely helpful.** It explains the 1930 and I4C process, UPI dispute escalation via NPCI, the precise scope of the RBI Ombudsman (bank or wallet only, after 30 days), fee-to-unlock and recovery-agent scams, Sanchar Saathi, and Tele-MANAS.
- **Readability is good.** Guides score Flesch Reading Ease 53 to 73 and FK grade 6.8 to 10.8, with 15 to 20 words per sentence. Profiles score FRE 56 to 73. The densest page is the legal guide (FRE 53, 20 words per sentence).
- **Disclosure is now clear and consistent** across the CTAs, about page, editorial policy, disclaimer, terms, verification policy, privacy policy and schema.
- **Profile structure is fixed.** Real H2 sections, a contextual "Is it safe / legal / withdrawal" link row, and a "Same-name apps on Google Play" panel with quoted no-real-money statements.

---

## Findings

### CRITICAL

**C1. The site earns referral income from apps that its own content calls unsafe, prohibited and possibly illegal to promote.**

Disclosure removed the deception, but the conflict is now stated on the record by the site itself.

The site's own words:
- Legal guide, line 87: "The advertising ban covers anything that 'directly or indirectly' promotes or induces anyone to play an online money game."
- Legal guide, line 97: "**If you share referral links** or post videos urging others to join a real-money app, **you may be 'causing' an advertisement under section 6.** Many 'earning app' promoters on social media are doing exactly that."
- Legal guide, line 85: section 14 allows "any content linked to an online money gaming service to be blocked."
- The same guide, line 152: "App profiles may carry a 'Get the App' button, which is a disclosed referral link to the operator's own download site; we may earn from it."
- `/guides/is-yono-rummy-safe/` answers: "No. We would not deposit money in the real-money Yono Rummy app." Its checklist asks: "Did the link come from a referral post…? Do not install APKs sent this way." It ends: "If any answer is wrong, do not deposit and do not install."

What the site does:
- `/yono-rummy/`, which the safety guide links to, opens with "Download available … Get the App" pointing to `yonorummy065.com/?code=DAARJX9WDGJ`.
- 53 of 62 profiles carry referral CTAs (686 links site-wide).
- 51 of those 53 apps have `realMoney: "unknown"`, yet the site sends users to the operator sign-up flow.

QRG view (September 2025):
- On a YMYL financial-harm topic, monetising sign-ups to services the page itself says are prohibited and likely to lose users' money is a "harmful to users or society" signal. Disclosure does not neutralise that.
- Raters are told to consider the page's purpose and potential for harm, not only its honesty.
- The "independent directory that warns you" positioning (site tagline, Organization schema, each profile's `name: "{App}: independent profile"`) is undercut by a commercial interest in the opposite action.

Business and legal risk: the site's own reading of sections 6 and 14 suggests possible exposure and IT Act blocking risk for the domain. This is not legal advice; the owner should get it.

Fix, preferred: remove `downloadUrl` CTAs, the sticky bar, card download icons and the "Downloads available" banners. Monetise, if at all, through something consistent with the content, such as display ads that exclude gambling categories.

Fix, if the owner keeps the CTAs after legal advice:
- remove them from every app that takes deposits;
- never place a CTA on a page whose findings include withdrawal complaints (yono-rummy, yono-games);
- rewrite the safety guide's verdict and checklist so the site is not advising against what it sells.

**C2. CTAs send users to unchecked domains, sometimes another brand's, while labelled "the operator's download site" next to a "Domain checked" badge.**

- **0 of 53** CTA hosts equal the profile's checked `website.domain` or `finalHost`. Every CTA goes to an unverified variant: yonorummy065.com (checked: yonorummy.com), yono777register2027.com, youonogamelotto.com, uonovipfast.com, join567slots0.cc, hindi777agent1.com, rummyludo6.download, and others. None has an RDAP or content check in `sources`.
- Different brand, or an explicit referral domain:

| Profile | CTA domain |
|---|---|
| `/jaiho-spin/` | rummyzip9.com (the profile itself says jaihospin.com "serves a page titled 'Rummy Zip', which is a different app's name") |
| `/top-rummy/` | spinrummy.now |
| `/ind-rummy/` | slots-win.com |
| `/rummy77/` | mahagames-a.com |
| `/yono-arcade/` | **yonoreferral1.com** |
| `/jaiho-arcade/` | **jaihoreferral8.com** |

- Shared hosts: rummyzip9.com serves both jaiho-spin and rummy-zip, spinrummy.now serves top-rummy and spin-rummy, and mahagames-a.com serves rummy77 and maha-games.
- The CTA microcopy, "Opens the operator's download site", is an unverifiable claim: on the same page, Developer is "Not verified" and the editorial notes say the operator cannot be identified.
- The green "Domain checked" badge refers to a domain the button does not open.
- This is a factual-accuracy defect on YMYL pages, and the shape of it (numbered, rotating domains) matches the churn-domain pattern the guides themselves describe.
- Fix: covered by C1. If the CTAs are kept, check each CTA host (RDAP, content, brand match) and record it as a source. Remove CTAs whose brand does not match. Change the microcopy to "Opens a third-party site we have not verified."

### HIGH

**H1. Leftover copy contradictions about downloads and independence.**

| Where | Text | Conflict |
|---|---|---|
| `LegalNotice` (compact), on **78 pages**: all 62 profiles, all 6 guides, home, categories, `/new-yono-games/` | "**Downloads available.** Get the app directly from each profile page." | It sits in the sidebar of `/guides/yono-apk-safety-checklist/` ("We advise against installing any Yono APK") and `/guides/is-yono-rummy-safe/` ("do not install"). The full `LegalNotice` variant opens "Use the 'Get the App' button on each app's page to download directly." |
| `yono-withdrawal-problems.md:152` | "IndYonoRummy is an independent directory and **is not connected to any app operator**" | The site has referral relationships with the operators. |
| Homepage intro | "Download apps directly from each profile." | The site's own safety guides advise against it. |
| Site footer | "Independent app directory with facts, sources and **download links**." | This positions the site as a download directory. |
| Profile panel heading | "Is {App} safe? **Tips before you install**" | The heading assumes installation. The tips themselves say APKs can steal OTPs and deposits are unrecoverable. |
| Profile H1 subtitle | "App **download**, legality & risks" | This leads with download intent. |
| `AppSearchContext` footnote | "We do not host APK files or provide login access" | It sits directly under a list of "…download apk" queries. |

Fix: remove the "Downloads available" banner from all guides and from the full notice, at minimum. Correct the withdrawal guide's closing line. Reword the homepage, footer and panel heading to safety-first copy ("Before you consider installing…").

**H2. No named, accountable author or reviewer on YMYL legal and financial guidance** (carried over, open by design).
- The byline links to `/about/`, which names no person, legal entity or location. The guides give legal-procedure guidance (RBI Ombudsman timelines, section 6 exposure).
- The withdrawal guide relies on "Legal commentators note…" without naming one.
- Fix when ready: a named editor with a bio and Person schema, plus a "Reviewed by [Advocate]" line on the legal and withdrawal guides.

**H3. App profiles remain templated at scale, though much less than before.**
- 14 profile pairs have Jaccard similarity of 0.5 or above. In the live sample: inr-rummy vs money-rummy 0.56, saga-slots vs yn-777 0.54.
- Boilerplate is 37% median and up to 52%.
- 58 of 62 intros follow "{APP} is a {rummy|slots|multi-game} app in the 'Yono' family. Its website is {domain}, which does not name an operator company."
- On `/jaiho-spin/`, every fact row (Developer, Package, Version, Android) reads "Not verified. Not stated by any source we checked."
- The real differentiation is in 3 to 7 editorial notes per app (median 151 words).
- 60 of 62 are indexable, while the editorial policy says only profiles "with original findings of our own" are indexable. Most do have at least a domain and RDAP note, so this is defensible but thin.
- Fix:
  - Build family hubs: Jaiho ×7 (same registrar day), the "Trusted Online Gaming site" template network (32 domains), and the "Yono Tech Co.Ltd. Inc." group (17 sites).
  - Noindex or canonicalise profiles whose only unique content is a domain or RDAP line.
  - Collapse the all-"Not verified" fact rows into one sentence.

### MEDIUM

**M1. The "What people search for" block is still a raw autocomplete list on most profiles.** It contains download-intent queries and answers none of them. Convert each one to a one-line answered Q&A, or remove the block. (Carried over.)

**M2. Thin hubs and the blog post.**
- Homepage: 218 words.
- `/categories/rummy/`: 143 words, no H2. Other categories were similarly thin last run.
- Blog post: 351 words. It is a timeline plus three paragraphs, and it is the only "latest update" on the homepage.
- Fix: write 300 to 500-word category intros (how the game type works, its legal status, specific red flags, links to the relevant guides), and expand the blog post or fold it into the legal guide.

**M3. Templated meta descriptions.** This is a deterministic check; the bundled script could not run.
- 43 of 62 profile descriptions open "{APP} is searched as/for/with/by…".
- About 38 of 62 close with the same stock sentence: "See what is known about…" ×18, "See what is verified about…" ×18, "See what we could verify about…" ×4.
- 4 of 62 descriptions restate the title. No brand suffix appears in descriptions.
- A repeated closing CTA on more than half the URLs is the strongest bulk-metadata indicator. Estimated site_risk: moderate; templated_ratio about 0.6 (opening pattern 0.69, closing pattern about 0.61).
- Fix: lead each description with the profile's single most distinctive finding, and drop the stock closer.

**M4. `/new-yono-games/` uses "new" to mean "new to the directory".**
- All 60 entries were added on site launch (1 Dec 2026), and each entry is the templated first sentence of the description. The 1,233 words are mostly the list; readability metrics are meaningless here.
- The intro is good ("A new name is not a new safe option").
- Fix: show `website.registered` dates, so users see which apps are genuinely new. Add 2 to 3 sentences per month on what changed, or the page will read as a re-skinned A-Z list.

**M5. Freshness.** Every app is `lastChecked` 2026-12-01, and the guides' `updated` dates equal `published`. That is fine at launch. Add a public changelog, and show "Rechecked" lines when the promised 90-day cycle runs.

### LOW

- **L1.** The count badge is rendered inside the H2 (`Panel.astro`), so heading text reads "What we found about Yono Rummy7" and "Sources & guides8" for extractors and screen readers. Move the `<span>` outside the `<h2>`, or give it `aria-hidden` plus a visually hidden " (7 items)".
- **L2.** The withdrawal guide cites the RBI BE(A)WARE PDF as `kind: "search-snippet"` ("seen in search results"). Read and cite the PDF directly. Name the "legal commentators" or cite the Act's section 9 directly.
- **L3.** The legal guide is the densest page (FRE 53, FK 10.8, 20 words per sentence). Split its long sentences. The blog post is FRE 45.5, FK 11.4.
- **L4.** The privacy policy says retention is set "in our Google Analytics configuration (see docs/analytics.md in our records)". That is an internal reference that means nothing to users. State the period (for example, 14 months). Separately, loading GA4 on every page without consent is a DPDP compliance question for the owner, not a content defect.
- **L5.** Category H1s are still generic ("Rummy apps"). Use "Yono rummy apps".

---

## Safety advice vs referral buttons: consistency matrix

| Page | Safety verdict on page | CTA or download prompt on the same page |
|---|---|---|
| `/guides/is-yono-rummy-safe/` | "No. We would not deposit money"; "do not install" | Sidebar: "Downloads available. Get the app directly from each profile page." Links to `/yono-rummy/`, which has a CTA. |
| `/guides/yono-apk-safety-checklist/` | "We advise against installing any Yono APK" | Same sidebar banner |
| `/guides/yono-withdrawal-problems/` | Users report deposits not credited; stop depositing | Same banner. Cites `/yono-arcade/` as evidence, and that profile's CTA goes to yonoreferral1.com |
| `/guides/is-yono-rummy-legal-in-india/` | Sharing referral links "may be causing an advertisement" | Same banner, plus a disclosure that the site does exactly that |
| `/yono-rummy/` | Notes cite Trustpilot reports of withdrawals that never arrived; "Tips before you install" | "Download available / Get the App" to yonorummy065.com, plus a sticky mobile "Get App" bar |
| `/` | "Is it legal?" button | "Download apps directly from each profile"; 6 "Download X" icons |

---

## AI citation readiness: 70 / 100 (was 60)

- Positive:
  - Question H2s, each followed by a bold one-sentence answer.
  - "Short answer" frontmatter.
  - Dated, sourced, quotable facts: the Act number, S.O. 1994(E), the 1 May 2026 commencement, the 3-year / ₹1 crore penalty, 1930, 14416, Ombudsman timelines.
  - FAQPage and Article JSON-LD on 6 guides.
  - Profile sections are real H2s.
  - Homepage counters render server-side.
  - llms.txt is present.
- Negative:
  - The same page says "do not install" and "Downloads available", which makes the site a risky source to quote on safety.
  - The Organization author.
  - Count digits fused into H2 text.
  - Templated profile intros give LLMs little to quote per app beyond the editorial notes.

---

## Structured findings (for audit-data.json, Content Quality category)

```json
{
  "category": "Content Quality",
  "score": 52,
  "previous_score": 38,
  "ai_citation_readiness": 70,
  "eeat": {"experience": 60, "expertise": 45, "authoritativeness": 25, "trustworthiness": 30},
  "word_counts": {"is-yono-rummy-safe": 2248, "yono-withdrawal-problems": 2161, "is-yono-rummy-legal-in-india": 2133, "yono-apk-safety-checklist": 1964, "rummy-vs-teen-patti": 1819, "yono-rummy-vs-sbi-yono": 1535, "blog/online-gaming-rules-2026": 351, "home": 218, "categories/rummy": 143, "new-yono-games": 1233, "profiles_median": 591, "profiles_min": 451},
  "profile_similarity": {"boilerplate_median_pct": 37, "jaccard_median": 0.30, "pairs_ge_0_5": 14, "pairs_ge_0_6": 0, "max": 0.56},
  "metadata_template": {"site_risk": "moderate (estimated; script unavailable)", "templated_ratio": 0.6, "shared_cta_phrases": ["See what is known about", "See what is verified about", "See what we could verify about"], "opening_pattern": "{APP} is searched as/for/with/by (43/62)"},
  "findings": [
    {"id": "C1", "severity": "critical", "status": "new (replaces prev C1)", "title": "Referral monetisation of apps the site calls unsafe and prohibited; legal guide says sharing referral links may be advertising under s.6", "evidence": "legal guide lines 87, 97, 152; is-yono-rummy-safe verdict 'No... do not install'; /yono-rummy/ CTA to yonorummy065.com; 53/62 profiles, 686 links; 51/53 realMoney unknown", "fix": "Remove CTAs; or legal advice + remove from deposit-taking apps and from pages with withdrawal complaints"},
    {"id": "C2", "severity": "critical", "status": "open, wider", "title": "CTAs go to unchecked and sometimes other-brand domains labelled 'operator's download site' beside 'Domain checked'", "evidence": "0/53 CTA hosts equal checked domain; jaiho-spin->rummyzip9.com, top-rummy->spinrummy.now, ind-rummy->slots-win.com, rummy77->mahagames-a.com, yono-arcade->yonoreferral1.com, jaiho-arcade->jaihoreferral8.com", "fix": "Remove; or verify each CTA host, drop mismatches, change microcopy"},
    {"id": "H1", "severity": "high", "status": "new", "title": "Leftover download/independence contradictions", "evidence": "LegalNotice 'Downloads available' on 78 pages incl. APK and safety guides; withdrawal guide 'not connected to any app operator'; homepage 'Download apps directly'; footer 'download links'; 'Tips before you install'", "fix": "Remove banner from guides, fix copy"},
    {"id": "H2", "severity": "high", "status": "open by design", "title": "No named author/reviewer on YMYL guides", "fix": "Named editor + legal reviewer"},
    {"id": "H3", "severity": "high", "status": "improved", "title": "Templated profiles", "evidence": "14 pairs J>=0.5 (was 78); boilerplate 37%; intro template 58/62; 60/62 indexable", "fix": "Family hubs; noindex domain-only profiles; collapse Not-verified rows"},
    {"id": "M1", "severity": "medium", "status": "open", "title": "Raw autocomplete query lists on profiles"},
    {"id": "M2", "severity": "medium", "status": "open", "title": "Thin hubs/blog", "evidence": "home 218w, categories/rummy 143w, blog 351w"},
    {"id": "M3", "severity": "medium", "status": "open", "title": "Templated meta descriptions with shared closing CTA", "evidence": "43/62 open 'is searched'; ~38/62 close 'See what is known/verified about'"},
    {"id": "M4", "severity": "medium", "status": "new", "title": "/new-yono-games/ lists launch-day additions as 'new' with templated blurbs"},
    {"id": "M5", "severity": "medium", "status": "open", "title": "Single launch date everywhere; no changelog"},
    {"id": "L1", "severity": "low", "status": "new", "title": "Panel count badge inside H2 ('Yono Rummy7')"},
    {"id": "L2", "severity": "low", "status": "new", "title": "RBI PDF cited via search snippet; unnamed 'legal commentators'"},
    {"id": "L3", "severity": "low", "status": "open", "title": "Legal guide and blog densest (FRE 53 / 45.5)"},
    {"id": "L4", "severity": "low", "status": "new", "title": "Privacy policy references internal docs/analytics.md; retention unstated"},
    {"id": "L5", "severity": "low", "status": "open", "title": "Generic category H1s"}
  ],
  "resolved_since_previous": ["prev C1 deception (disclosure + rel=sponsored + policy rewrite)", "prev H2 privacy policy", "prev H4 guide depth", "prev H5 withdrawal/safety/new-games intents", "prev M5 counters", "prev OP2/OP3 headings", "prev OP5 schema/meta contradictions", "prev OP6 /apps/recent noindex + /new-yono-games/"]
}
```
