# Research findings and keyword map

Research date: **1 December 2026**. Everything below is labelled either **Verified** (directly observed, with source) or **Suggested** (editorial judgement, not measured).

## 1. What could and could not be researched

| Tool named in brief | Used? | Notes |
|---|---|---|
| Google Autocomplete (India, `hl=en&gl=in`) | **Yes** | Queried the public suggest endpoint for 12 seeds. Raw results in §3. |
| Google Search / People Also Ask / Related searches | **Partly** | SERP composition observed via a web-search tool (US-based index, so not identical to google.co.in). PAA boxes were not accessible, so the questions in §4 are suggested. |
| Google Play (India) search + listing pages | **Yes** | Read directly. Basis of the verified facts on the Yono Rummy profile. |
| Google Keyword Planner | **No** | Requires a Google Ads account. **No search volumes are stated anywhere in this project.** |
| Google Trends | **No** | No API access. Run manually (see §6). |
| Google Search Console | **No** | No property yet. Set it up at launch (docs/06-analytics.md). |

## 2. Verified findings that shaped the site

1. **Legal position (Verified).** The Promotion and Regulation of Online Gaming Act, 2025 (Act No. 32 of 2025) defines an "online money game" as one played by paying fees or depositing money in expectation of winnings, *irrespective of skill or chance*. It prohibits offering, **advertising** and facilitating such games. The Promotion and Regulation of Online Gaming Rules, 2026 were notified on 22 April 2026 and came into force on 1 May 2026. Sources: India Code, PIB, Business Today, India Today NE, Mondaq. **Consequence:** the site cannot be a download or promotion portal without legal exposure for the owner. It is built as an information and safety directory.
2. **SERP landscape (Verified, observed via search tool).** "Yono Rummy APK" results are dominated by APK mirrors and parasite pages on SourceForge, Google Sites, Tumblr, Hashnode, ReverbNation, GitLab and Scrapbox, plus keyword-stuffed list sites. Almost none identify a developer. **Gap:** no result answers *who makes it / is it legal / is it safe* with sources.
3. **Name collision (Verified).** Two Google Play listings are titled "Yono Rummy": `com.rummy.yono` by Manasha Enterprise (10K+ installs) and `com.rummy.yono12` by Satya Narayan Hardwares (1K+ installs). Both are offline, no-real-money **three-card (Teen Patti-rule)** games. This is unique, citable information no competitor page states.
4. **SBI confusion (Verified).** "YONO" is SBI's banking app. SBI and PIB Fact Check have repeatedly warned about fake YONO APKs. Autocomplete shows "is yono safe" and "yono games which country", which indicates user uncertainty about who operates these apps.
5. **User-harm signal (Verified as existing; content unverified).** Trustpilot pages exist for yonorummy.com and yonogames.com. Many reviews describe uncredited deposits and failed withdrawals. These are presented on the site only as unverified user reports.
6. **Name collisions on Google Play (Verified).** Several generic names on "Yono" lists are also titles of unrelated Google Play games: Teen Patti Gold (Moonfrog, states it is not a real-money game), Teen Patti Master (two Indra Studio listings), Rummy 91 (four different developers) and Boss Rummy (one developer). These are recorded on each profile as dated observations. No list page could be tied to any specific store listing.
7. **App names (Verified as appearing on sources).** 38 app names were collected from two readable list pages plus search-result snippets for a third (zigya.com returned HTTP 525 on direct fetch). Individual game titles inside apps (JetX, Ocean King and others) were excluded. **The brief's target of 60 was not met with real names; no names were invented.** The database and templates scale to any number.

## 3. Google Autocomplete, India (Verified, raw)

| Seed | Suggestions returned |
|---|---|
| yono rummy | yono rummy · yono rummy game · yono rummy app |
| yono rummy app | yono rummy app all games download apk · yono rummy app old · yono rummy app all aap |
| yono games | yono games apk · yono games google · yono games which country · yono games apk old |
| all yono | all yono games list apk · all yono games new apk |
| is yono rummy | what is yono rummy game · is yono safe · is yono app free |
| yono 777 | yono 777 old apk · yono 777 indian apk download |
| yono rummy apk / legal / real / withdrawal / is · yono slots | *(no suggestions)* |

Interpretation (Suggested): the empty sets for "apk", "legal" and "withdrawal" are consistent with Google suppressing suggestions for gambling-adjacent queries. They do not mean there is no demand. Searches with "old" ("old apk") suggest people looking for pre-ban versions; we do not target these.

## 4. Keyword map

Intent codes: **I** = informational, **N** = navigational, **T** = transactional (deliberately not served).

| URL | Primary keyword | Secondary keywords | Intent | Evidence | Title tag |
|---|---|---|---|---|---|
| `/` | yono rummy apps directory | all yono apps, yono games list, all yono games | I/N | Autocomplete "all yono games list" | Yono Rummy & All Yono Apps – Independent Directory |
| `/apps/` | all yono games list | yono apps list, yono rummy apps, all yono app | I/N | Autocomplete "all yono games list apk" | All Yono Apps List: Rummy, Teen Patti, Slots (A–Z) |
| `/apps/yono-rummy/` | **yono rummy** | yono rummy app, yono rummy apk, yono rummy game, what is yono rummy game | N/I | Autocomplete (3 direct suggestions) | Yono Rummy App & APK: Who Makes It? Is It Legal? |
| `/apps/yono-games/` | yono games | yono games apk, yono games which country | N/I | Autocomplete | Yono Games App & APK: Who Makes It? Is It Legal? |
| `/guides/is-yono-rummy-legal-in-india/` | is yono rummy legal | online gaming act 2025 rummy, is rummy legal in india 2026 | I | Suggested (PAA-style) | Is Yono Rummy Legal in India? The 2025 Act Explained |
| `/guides/yono-rummy-vs-sbi-yono/` | is yono rummy sbi | is yono safe, yono games sbi, yono rummy sbi app | I | Autocomplete "is yono safe" | Is Yono Rummy an SBI App? Yono Games vs YONO by SBI |
| `/guides/yono-apk-safety-checklist/` | yono games apk safe | yono rummy apk safe, sideload apk risks | I | Autocomplete "yono games apk" (safety angle) | Yono Games APK Safety: A Checklist Before You Sideload |
| `/guides/rummy-vs-teen-patti/` | rummy vs teen patti | yono rummy rules, is yono rummy teen patti | I | Verified Play listing content | Rummy vs Teen Patti: Why Some "Rummy" Apps Aren't Rummy |
| `/blog/online-gaming-rules-2026-what-changed/` | online gaming rules 2026 | online gaming authority of india, yono apps ban | I | News coverage | Online Gaming Rules 2026: What Changed for Yono Apps |
| `/categories/{id}/` | {category} yono apps | yono slots, yono 777, teen patti yono | I/N | Autocomplete "yono 777", "yono slots" (seed) | {Category} Yono Apps: N Listed & Sourced. **Indexed only while the category contains at least one reviewed profile** (currently rummy and multi-game). |
| `/apps/{other}/` (36 pages) | *none (noindex)* | n/a | n/a | n/a | {Name}: Unverified App Listing |

**Deliberately not targeted:** "download", "apk download", "old apk", "referral code", "bonus", "earning app". Each of these is transactional for a prohibited service.

## 5. Cannibalisation review

| Risk | Pages | Resolution |
|---|---|---|
| "Yono Rummy" on the homepage and the profile | `/`, `/apps/yono-rummy/` | The homepage targets the *directory / all apps* intent and links prominently to the profile. The profile alone carries "Yono Rummy App & APK" in its title and H1. |
| "Yono games list" on the homepage and the directory | `/`, `/apps/` | The directory owns "list" (title, H1, ItemList schema). The homepage title uses "Directory". Monitor in GSC: if Google swaps them, de-emphasise "list" phrasing on the homepage. |
| Legality topic in a guide and the blog post | guide, blog | The guide is evergreen ("is it legal"). The blog post is dated news ("what changed"). The blog links to the guide. |
| 36 thin unverified profiles | `/apps/*` | `noindex,follow` and excluded from the sitemap until each has at least 3 original findings (enforced in the schema). Avoids doorway and scaled-content risk. |
| "Yono Rummy" vs "Rummy" category | `/apps/yono-rummy/`, `/categories/rummy/` | The category title leads with "Rummy Yono Apps", so it does not compete for the exact phrase "Yono Rummy". |
| Recently added duplicates the directory | `/apps/recent/` | `noindex`, excluded from the sitemap. |

## 6. Next research steps (owner)

1. In Keyword Planner (free with an Ads account), pull India volumes for every keyword in §4 and add a "Volume (KP, date)" column. Do not estimate.
2. In Google Trends (India, past 5 years), compare "yono rummy", "yono games" and "yono 777", and look for a drop after August 2025.
3. After 4–6 weeks of Search Console data, replace §4's "Suggested" rows with actual queries and impressions per URL.
