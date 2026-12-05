# GEO / AI Search Readiness: indyonorummy.com (re-audit)

Audit date: 2 December 2026 (second run; the previous run is in `previous-run/findings/geo.md`).
Method: everything was checked live. That covers robots.txt, llms.txt, response headers, user-agent fetches for 16 crawler and browser strings through Cloudflare, and the sitemap. I downloaded 12 pages: home, about, editorial policy, all 6 guides, the 2026 rules post, and the `/yono-rummy/` and `/boss-rummy/` profiles. I parsed them with a stdlib HTML parser at passage level. The bundled `render_page.py` runtime still is not set up ("Claude SEO runtime is not ready"). The site is static, server-rendered Astro, so the raw HTML is what crawlers see. I checked brand presence with Wikipedia's API and Bing's public SERP. DuckDuckGo returned a bot challenge and Reddit returned 403, so neither of those checks could run.

## GEO Readiness Score: 65 / 100 (previous: 55, +10)

| Dimension | Weight | Previous | Now | Weighted |
|---|---|---|---|---|
| Citability | 25% | 60 | 74 | 18.5 |
| Structural Readability | 20% | 68 | 80 | 16.0 |
| Multi-Modal Content | 15% | 30 | 33 | 5.0 |
| Authority & Brand Signals | 20% | 25 | 38 | 7.6 |
| Technical Accessibility | 20% | 85 | 90 | 18.0 |
| **Total** | | **55** | | **65** |

The guides are now among the most extractable content in this niche. Every guide has 5-8 question H2s. Each opens with a 26-53 word direct answer and cites primary Indian government or regulator sources. What holds the score down is no longer on-page structure. Three things do:
1. Entity and authorship are anonymous: an "Editorial Desk" Organization author, with no `sameAs`, no named person and no off-site footprint.
2. The site sends referral traffic to real-money operators that its own legal guide says are prohibited. Disclosure has fixed the *consistency* problem but not the YMYL *trust* problem.
3. There is no original visual or video content.

### Platform likelihood (0-100, near-term)

| Platform | Previous | Now | Rationale |
|---|---|---|---|
| Google AI Overviews | 30 | 38 | The guides are now strong AIO passage candidates: question H2s, short answers, and PIB, India Code and RBI sources. Two things still hold it back. The domain is 1 day old with no links. "Get the App" referral buttons to real-money operators (for example `yonorummy065.com/?code=...` on `/yono-rummy/`) sit on 60+ profiles, and that pattern still weighs against YMYL grounding on legality and safety. |
| ChatGPT Search | 40 | 48 | OAI-SearchBot and ChatGPT-User get 200 and the pages are server-rendered. Bing shows no `site:indyonorummy.com` results yet, and ChatGPT discovery leans on Bing, so this is the gating item. |
| Perplexity | 50 | 62 | This is the best fit. Perplexity favours fresh, dated pages with answer-first passages and primary sources, and the new "Is Yono Rummy safe?" and "withdrawal" guides map exactly to high-intent prompts. |
| Bing Copilot | 35 | 42 | Same Bing-index dependency as ChatGPT. IndexNow is not set up (`/indexnow.txt` returns 404, and no key file was found). |

### Target query outlook

| Query | Best page | Previous | Now |
|---|---|---|---|
| is yono rummy safe | /guides/is-yono-rummy-safe/ | Low-Medium (no page answered it) | **Medium-High**. The H1 matches the query exactly, the short answer opens "No. We would not deposit money...", and the page holds original findings (32 of 73 domains share one template, 17 sites repeat identical rating claims, 6 APKs within 0.3 MB). |
| is yono rummy legal | /guides/is-yono-rummy-legal-in-india/ | Medium / Low (AIO) | **Medium-High**. There are 8 question H2s and 10 dated sources (India Code, PIB, AIR, SCC Online). Referral links were removed from the guides, so the "we do not link downloads" contradiction is gone on this page. |
| yono rummy vs sbi yono | /guides/yono-rummy-vs-sbi-yono/ | Medium (secondary sources) | **Medium-High**. It now cites sbi.bank.in, PIB Fact Check (via AIR), and the official Play listing. |
| yono withdrawal problem / not received | /guides/yono-withdrawal-problems/ | (no page) | **Medium-High**. Answer-first steps, and it cites MHA, I4C, RBI and NPCI. This query has very little quality competition. |

---

## AI Crawler Access

Live robots.txt (133 bytes; identical for every user agent, so Cloudflare is not injecting a managed robots.txt):
```
User-agent: *
Content-Signal: search=yes, ai-input=yes
Allow: /
Disallow: /404/
Sitemap: https://indyonorummy.com/sitemap-index.xml
```
`Content-Signal` is Cloudflare's Content Signals Policy line. `search=yes, ai-input=yes` clearly allows search indexing and RAG/grounding use. `ai-train` is not set, which means no stated preference. Crawlers that do not support the line ignore it, so it is harmless.

### Live user-agent test through Cloudflare (2 December 2026)

Each UA fetched `/guides/is-yono-rummy-safe/`, `/robots.txt` and `/llms.txt`. **All returned HTTP 200 with byte-identical bodies** (49,487 / 133 / 6,543 bytes), the same as a normal Chrome UA. No challenge page, no 403, and no alternative content.

| Crawler | Governs | robots.txt | Cloudflare UA fetch |
|---|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed | 200 |
| ChatGPT-User | ChatGPT user-initiated fetches | Allowed | 200 |
| GPTBot | OpenAI model **training** only (not ChatGPT Search) | Allowed | 200 |
| Claude-SearchBot | Claude search citations | Allowed | 200 |
| Claude-User | Claude user-initiated fetches | Allowed | 200 |
| ClaudeBot | Anthropic model **training** only (not Claude search) | Allowed | 200 |
| PerplexityBot | Perplexity search index | Allowed | 200 |
| Perplexity-User | Perplexity user-initiated fetches | Allowed | 200 |
| Googlebot | Google Search **and AI Overviews** | Allowed | 200 |
| Google-Extended | Gemini/Vertex training and grounding only; **not** AIO or Search | Allowed (wildcard) | 200 (robots token only; Google does not crawl with this UA) |
| Bingbot | Bing, Copilot, much of ChatGPT discovery | Allowed | 200 |
| Applebot | Siri/Spotlight/Safari | Allowed | 200 |
| Applebot-Extended | Apple Intelligence training only | Allowed (wildcard) | n/a (token) |
| CCBot, cohere-ai, Bytespider | Training only | Allowed | 200 |

**Cloudflare verdict:** these UA strings were spoofed from a non-crawler IP. Cloudflare's "Block AI bots" managed rule and AI Crawl Control blocking act on the UA and bot category, and they would have returned 403 or a challenge here. Getting 200 shows those rules are **off**. Bot Fight Mode could in theory still treat traffic from real crawler IPs differently. To confirm, check Security > Events (filter on Verified Bot category "AI Crawler") or the AI Crawl Control dashboard after the first real crawls.

## llms.txt / RSL

| Item | Previous | Now |
|---|---|---|
| `/llms.txt` | Missing (404) | **Present, well-formed**: 200, `text/plain`, 6.5 KB, 79 links |
| `/.well-known/llms.txt` | 404 | 404 (fine; root location is the convention) |
| `/llms-full.txt` | 404 | 404 (optional) |
| RSL 1.0 | None | None (optional) |

llms.txt quality: **good (8/10)**
- It follows the spec: H1 name, a `>` summary blockquote, and H2 sections (Guides, Updates, Directory, App profiles, Policies) with `[title](url): description` entries.
- The identity statement matches the Organization JSON-LD, the footer, About and the editorial policy word for word on referral disclosure. This was the C1 consistency fix, and it is carried through here.
- It includes the key legal fact (the 2025 Act, prohibition) and the verification vocabulary ("Not verified", check dates).
- Gaps:
  - The 61 app profile entries have no descriptions. Add a one-line status to each, for example "real-money APK, operator not identified, Play namesakes are offline games".
  - There is no "Key facts" block, for example Act No. 32 of 2025, in force 1 May 2026, YONO is SBI's banking app with no known link, 1930 / cybercrime.gov.in.
  - There is no last-updated date.
  - `/categories/teen-patti/` is listed but carries `noindex, follow`. Remove it or make it indexable.
  - The `Content-Type` has no `charset=utf-8`. The file is pure ASCII today, so this is harmless.

---

## Passage-level citability

Paragraph and section statistics for the 6 guides, the rules post and `/yono-rummy/` (235 `<p>` elements in main content):

| Metric | Result |
|---|---|
| Guide H2s phrased as questions | 37 of 47 content H2s (legal 8/12, safe 6/11, SBI 6/9, checklist 6/9, withdrawal 6/10, teen patti 5/8). Previously: almost none. |
| First paragraph under each question H2 | 26-53 words. Every one opens with a direct verdict ("No.", "Not as a real-money app.", "Nobody that can be identified.", "Usually because the operator is choosing not to pay..."). This is the strongest change since the last run. |
| "Short answer" block under H1 | Present on all 6 guides (46-84 words) |
| H2 section blocks in the 134-167 word window | 10 sections (e.g. legal "Is Yono Rummy legal in India in 2026?" 174w, safe "Can you withdraw..." 148w, "Is Yono Rummy legal?" 156w, SBI "How is the Yono name overlap exploited?" 144w, withdrawal "What evidence should I keep?" 164w). Most others are 180-350 words; a few are long (withdrawal "How do I report it?" 479w, safe "Who runs Yono Rummy?" 383w). |
| Single paragraphs of 134-167 words | 0. Only 2 paragraphs are 100+ words, and 91 are 40-99 words. Passages are short and modular. Because each section leads with its answer, the section rather than the paragraph is the extractable unit, which is fine. Google says content need not be chunked for AI, and 134-167 is a third-party heuristic, not a requirement. |
| FAQ sections + FAQPage JSON-LD | All 6 guides (5-6 Q&As each, 30-73 word answers) |
| Primary sources | indiacode.nic.in, pib.gov.in / static.pib.gov.in, newsonair.gov.in, cybercrime.gov.in, rbi.org.in, sbi.bank.in, developer.android.com, support.google.com, play.google.com. Each guide lists 6-10 sources with "accessed YYYY-MM-DD" dates. |
| Definitions | Strong: "online money game" quoted from the Act ("irrespective of whether such game is based on skill, chance or both"); "online social games"; "YONO ('You Only Need One') is State Bank of India's banking app"; Play Protect defined in one sentence. |
| Original statistics | Strong and unique: 32 of 73 app domains share one title template; 17 sites repeat identical operator, "launched in 2017" and rating claims; 6 APKs within 0.3 MB of about 30.1 MB; yonorummy1.apk 31.7 MB vs mirror 66 MB v2.0.19; registration dates via RDAP. |
| Sourced statistics | Penalties (3 years / ₹1 crore; 2 years / ₹50 lakh; repeat-offence ranges) in a table tied to section 9 and the PIB release; dates (assent 22 Aug 2025, notified 22 Apr 2026, in force 1 May 2026). The withdrawal guide has **no quantitative stat**, for example I4C/CFCFRMS figures on complaints or amounts saved from a PIB release. Adding one sourced figure would help Perplexity and AIO pick it up. |

### Profile pages (`/yono-rummy/`, `/boss-rummy/`)
- The structure has improved. "Yono Rummy details", "What we found about Yono Rummy", "Same-name apps on Google Play" and "Is Yono Rummy safe? Tips before you install" are now real `<h2>` elements (previous H2 finding fixed). The content sits inside closed `<details>`, but it is in the HTML, so it can be indexed.
- **New issue (text-extraction hygiene):**
  - Count badges are inside the H2, so plain-text extractors read "What we found about Yono Rummy7" and "Same-name apps on Google Play2".
  - The H1 subtitle `<span>` has no whitespace, so it reads "Yono RummyApp download, legality & risks".
  - Fix: move the badge outside `<h2>`, or add `aria-hidden` and a leading space. Put a space or `: ` before the H1 subtitle span. This is template-wide (`src/pages/[slug].astro`).
- "Is Yono Rummy safe? Tips before you install" has no answer sentence. It goes straight to 4 generic tips repeated on every profile. Start it with a profile-specific one-sentence verdict, for example: "We advise against depositing: no operator is identified, and the domain names no company."
- The first thing under the H1 is "Download available. Opens the operator's download site. This is a referral link..." and a "Get the App" button, which comes *before* the definition paragraph. For extraction and trust, move the "Yono Rummy is a name shared by several unrelated products..." definition above the referral block.
- `/boss-rummy/` is thin, at 489 main-content words with a 21-word intro.

### Homepage
- The SSR counter is fixed: crawlers now read "62 apps listed / 5 categories" (previously "0").
- There is still no definition or answer block, and no `ItemList` JSON-LD. The extractable copy is "Download apps directly from each profile" and "Downloads available. Get the app directly from each profile page.", which presents the site as a download hub for a prohibited category. That is the worst possible first passage for a YMYL engine to quote.

---

## Authority, entity and brand signals

| Signal | Previous | Now |
|---|---|---|
| Self-description vs behaviour (old Critical finding) | Contradictory | **Consistent.** The Org JSON-LD, footer, About ("How we are funded"), editorial policy, llms.txt, legal guide ("What this site does and does not do") and profile CTA note all say the "Get the App" buttons are referral links and that "we may earn". Links carry `rel="sponsored nofollow noopener noreferrer"`. The guides themselves have 0 referral links. |
| Underlying YMYL trust issue | n/a | **Still open.** `/yono-rummy/` alone has 7 referral links: yonorummy065.com, okrummy39.com, rumblerummy1.vip, spincrush71.com, rummy888vip31.com, spin101-e.net. The profile describes these operators as casino-style real-money apps, and the legal guide says advertising and facilitating them is prohibited. Disclosure makes the site honest but does not make it a source an AI engine wants to ground "is it safe/legal" answers in. This is the largest remaining cap on AIO and Copilot. It is a business decision; flagging for GEO impact only. |
| Article author | Organization "IndYonoRummy Editorial Desk" | Unchanged. No Person author, no reviewer, no credentials. |
| Organization JSON-LD | name, logo, description | Added `email` and `contactPoint` (editorial). Still missing: `sameAs` (0 on all pages), `foundingDate`, `publishingPrinciples`, `areaServed`, `knowsAbout`. |
| Policies | About, editorial, verification | Same, plus a clear AI-assistance disclosure and a 90-day review cycle. Good. |
| Dates | Guides only | Guides have `datePublished` / `dateModified` and visible "Updated" dates. Profiles now emit `dateModified` (previous L3 partly fixed). |
| Wikipedia | None | None (Wikipedia API: 0 hits; not appropriate yet) |
| Reddit | None | None found (Reddit search API returned 403; Bing shows no exact-match mentions) |
| YouTube | None | None found (YouTube is the strongest correlate of AI citation, at about 0.737) |
| LinkedIn / X / other profiles | None | None found; nothing to put in `sameAs` |
| Bing index | Unknown | `site:indyonorummy.com` on Bing returns unrelated results. **Not indexed yet.** |

**New issue: Cloudflare Email Address Obfuscation hides emails from crawlers.**
- `/about/` renders "Corrections, developer submissions and press: [email protected]" in the HTML.
- `/guides/yono-rummy-vs-sbi-yono/` has 3 instances. One is the FAQ answer "SBI asks customers to forward phishing messages to [email protected]", which corrupts a citable fact.
- The JSON-LD emails are unaffected.
- Fix: turn off Scrape Shield > Email Address Obfuscation in Cloudflare, or wrap those addresses in `<!--email_off-->...<!--/email_off-->`.

---

## Technical accessibility

- Fully server-rendered. All guide, FAQ, table and profile text is in the raw HTML, and none of it needs JS. Collapsed `<details>` content is present in the HTML.
- `robots` meta: `index, follow, max-image-preview:large, max-snippet:-1` on guides.
- Sitemap: 85 URLs, and all 61 profiles are in it.
- llms.txt is present, and the Content-Signal line is present.
- Response headers: CSP is not shown on `/llms.txt`, but `x-frame-options`, `x-content-type-options`, `referrer-policy` and `permissions-policy` are now live. **`strict-transport-security` is sent twice** (origin plus Cloudflare). This is harmless for crawlers; dedupe it at the origin.
- IndexNow: no key file found. Bing has not indexed the site yet.

---

## Status of previous findings

| ID | Previous finding | Status |
|---|---|---|
| C1 | Self-description contradicts referral download links | **Fixed (consistency)**: disclosed everywhere, `rel="sponsored nofollow"`, removed from guides. **Residual:** linking to prohibited real-money operators is still a YMYL trust drag (now N1). |
| H1 | No page answers "Is Yono Rummy safe?" | **Fixed**: new `/guides/is-yono-rummy-safe/` plus an H2 on profiles. |
| H2 | Profiles lack H2 structure | **Mostly fixed**: real H2s now. New hygiene issue with badges in headings (N4). |
| H3 | Weak entity (org author, no sameAs) | **Partly fixed**: email and contactPoint added. Still no sameAs, Person, foundingDate or publishingPrinciples. |
| H4 | llms.txt missing | **Fixed**: good quality, minor gaps. |
| M1 | Homepage SSR "0 apps listed" | **Fixed** |
| M2 | Homepage lacks definition block / ItemList | **Open** |
| M3 | Guide H2s not questions | **Fixed** (37/47 question H2s with answer-first leads) |
| M4 | SBI guide lacks primary sources | **Fixed** (sbi.bank.in, PIB/AIR, official Play listing) |
| M5 | No original images/video, single OG image | **Open** (still `og-default.png` on every page; 0 `<figure>`; images are app icons only; tables added) |
| L1 | No off-site brand presence | **Open** |
| L2 | Bing Webmaster / IndexNow | **Open** (not indexed on Bing, no IndexNow key) |
| L3 | No dateModified on profiles | **Fixed** |
| L4 | `_headers` not applied live | **Mostly fixed** (security headers live; HSTS duplicated) |
| L5 | No RSL | Open (optional; Content-Signal now covers intent) |

---

## Current findings

### High
**N1. Referral links to real-money operators remain the main AIO/Copilot trust cap.**
- Evidence: 7 `?code=` links on `/yono-rummy/`, including yonorummy065.com, the domain family the profile calls a "casino-style app with deposits and withdrawals".
- Homepage copy: "Download apps directly from each profile" and "Downloads available."
- Fix options:
  - (a) Keep referral buttons only on apps whose verified status is no-real-money.
  - (b) At minimum, remove download-hub copy from the homepage and move the definition above the CTA on profiles.
- Effort: 1-2 h. Impact: very high for Google AIO and Copilot, moderate for Perplexity.

**N2. Anonymous authorship and no entity graph.**
- Fix:
  - Add a named, accountable editor as a `Person` (with `jobTitle`, a short bio page and `sameAs`) as Article `author`, or as `reviewedBy` on the legal guide.
  - Add `sameAs`, `foundingDate: 2026-12-01`, `publishingPrinciples: /editorial-policy/` and `areaServed: IN` to the Organization in `src/lib/site.ts`.
  - Create at least LinkedIn and X/YouTube profiles to reference.
- Effort: 2 h plus off-site work. Impact: high.

**N3. Not in the Bing index; no IndexNow.** ChatGPT Search and Copilot depend on it. Verify in Bing Webmaster Tools, submit `sitemap-index.xml`, and add an IndexNow key file with a ping on deploy. Effort: 30 min. Impact: high for ChatGPT and Copilot.

### Medium
**N4. Heading text hygiene on profiles.** Count badges sit inside H2s ("...Yono Rummy7"), and the H1 subtitle has no space before it ("Yono RummyApp download"). The safety H2 has no lead answer. The fix is template-wide. Effort: 30 min.

**N5. Cloudflare email obfuscation shows "[email protected]" to crawlers** on About and the SBI guide, which corrupts the SBI phishing-report fact. Disable it or use `email_off`. Effort: 5 min.

**N6. Homepage has no definition block and no ItemList** (carried over from M2). Add a 60-100 word "What is Yono Rummy?" paragraph that uses the "three different products" fact, and `ItemList` JSON-LD of the in-depth profiles. Effort: 30 min.

**N7. Multi-modal content still minimal** (carried over from M5). Add annotated screenshots with captions and descriptive alt text: the two Play listings with their developer fields, the "Trusted Online Gaming site" template across domains, and a permissions screen. Add per-guide OG images. Make one short YouTube explainer for "Is Yono Rummy safe?"; YouTube is the strongest correlate of AI citation. Effort: 4-8 h.

**N8. Withdrawal guide lacks a sourced quantitative statistic.** Add one PIB or MHA figure on CFCFRMS/1930 outcomes, quoted with its date. Do not invent or round numbers. Effort: 20 min.

### Low
**N9. llms.txt polish.** Add descriptions to the profile entries and a "Key facts" block with a last-updated date. Drop the noindexed `/categories/teen-patti/`. Optionally add `llms-full.txt`. Effort: 30 min.

**N10. Long sections.** Split "How do I report it?" (479w) and "Who runs Yono Rummy?" (383w) with H3 question subheads so each sub-answer stands alone. Effort: 20 min.

**N11. Duplicate HSTS header.** Remove it at the origin (Nginx `seo.conf` or the site conf) or in Cloudflare. Effort: 5 min.

**N12. Off-site brand seeding** (carried over from L1). Once N1 is settled, answer genuine Reddit threads (r/india, r/IndianGaming, r/personalfinanceindia, r/AndroidQuestions) about Yono apps or withdrawal scams with links to the safety and withdrawal guides. Ongoing effort.

---

## Top 5 highest-impact changes

| # | Change | Effort | Impact |
|---|---|---|---|
| 1 | N1: restrict referral buttons to verified no-real-money apps; remove "download hub" homepage copy; put the definition before the CTA on profiles | 1-2 h | Very high (AIO, Copilot YMYL trust) |
| 2 | N3: Bing Webmaster Tools, sitemap submission and IndexNow | 30 min | High (ChatGPT Search and Copilot discovery) |
| 3 | N2: named editor as Person author/reviewer plus Organization `sameAs`/`publishingPrinciples`/`foundingDate`, and create the profiles to link | 2 h + off-site | High |
| 4 | N4 + N5 + N6: fix heading badges and H1 spacing, disable email obfuscation, add the homepage definition and ItemList | 1 h | Medium-High (62 profiles plus homepage extraction) |
| 5 | N7: original annotated screenshots, per-guide OG images, one YouTube explainer | 4-8 h | Medium-High (multi-modal score and the strongest brand-mention correlate) |

---

## Structured findings (for audit-data.json, category "AI Search Readiness")

```json
{
  "category": "AI Search Readiness",
  "score": 65,
  "previous_score": 55,
  "dimensions": {"citability": 74, "structural_readability": 80, "multimodal": 33, "authority_brand": 38, "technical_accessibility": 90},
  "previous_dimensions": {"citability": 60, "structural_readability": 68, "multimodal": 30, "authority_brand": 25, "technical_accessibility": 85},
  "platform_scores": {"google_aio": 38, "chatgpt": 48, "perplexity": 62, "bing_copilot": 42},
  "crawler_access": {"OAI-SearchBot": "allowed (200)", "ChatGPT-User": "allowed (200)", "GPTBot": "allowed (200)", "Claude-SearchBot": "allowed (200)", "Claude-User": "allowed (200)", "ClaudeBot": "allowed (200)", "PerplexityBot": "allowed (200)", "Perplexity-User": "allowed (200)", "Googlebot": "allowed (200)", "Google-Extended": "allowed (token)", "Bingbot": "allowed (200)", "Applebot": "allowed (200)", "Applebot-Extended": "allowed (token)", "CCBot": "allowed (200)", "cohere-ai": "allowed (200)", "Bytespider": "allowed (200)"},
  "cloudflare_ai_block": "not active (spoofed AI UAs receive identical 200 responses)",
  "content_signal": "search=yes, ai-input=yes",
  "llms_txt": "present, well-formed (minor gaps)",
  "rsl": "missing (optional)",
  "findings": [
    {"id": "GEO-N1", "severity": "High", "title": "Referral links to real-money operators cap YMYL trust despite disclosure", "evidence": "7 ?code= links on /yono-rummy/ incl. yonorummy065.com; homepage 'Download apps directly from each profile'", "fix": "Limit referral CTAs to verified no-real-money apps; remove download-hub homepage copy; definition before CTA"},
    {"id": "GEO-N2", "severity": "High", "title": "Anonymous Organization author; no sameAs/foundingDate/publishingPrinciples; no off-site profiles", "fix": "Person author/reviewer, Organization sameAs etc., create LinkedIn/X/YouTube"},
    {"id": "GEO-N3", "severity": "High", "title": "Not indexed in Bing; no IndexNow", "fix": "Bing Webmaster Tools, sitemap submission, IndexNow key + deploy ping"},
    {"id": "GEO-N4", "severity": "Medium", "title": "Profile heading text hygiene: count badges inside H2, H1 subtitle concatenation, safety H2 lacks lead answer", "evidence": "'What we found about Yono Rummy7', 'Yono RummyApp download'", "fix": "Move badges out of headings, add spacing, add a one-line verdict"},
    {"id": "GEO-N5", "severity": "Medium", "title": "Cloudflare email obfuscation shows '[email protected]' to crawlers", "evidence": "/about/ (1), /guides/yono-rummy-vs-sbi-yono/ (3)", "fix": "Disable Email Address Obfuscation or wrap in email_off"},
    {"id": "GEO-N6", "severity": "Medium", "title": "Homepage lacks definition block and ItemList schema"},
    {"id": "GEO-N7", "severity": "Medium", "title": "No original images/video; single OG image site-wide"},
    {"id": "GEO-N8", "severity": "Medium", "title": "Withdrawal guide has no sourced quantitative statistic"},
    {"id": "GEO-N9", "severity": "Low", "title": "llms.txt polish: profile descriptions, key facts, date; remove noindexed teen-patti category"},
    {"id": "GEO-N10", "severity": "Low", "title": "Two guide sections exceed 380 words; split with H3 question subheads"},
    {"id": "GEO-N11", "severity": "Low", "title": "Duplicate strict-transport-security header"},
    {"id": "GEO-N12", "severity": "Low", "title": "No off-site brand mentions (Wikipedia 0, Reddit/YouTube/LinkedIn none found)"}
  ],
  "resolved_since_previous": ["GEO-C1 (consistency)", "GEO-H1", "GEO-H2 (mostly)", "GEO-H4", "GEO-M1", "GEO-M3", "GEO-M4", "GEO-L3", "GEO-L4 (mostly)"]
}
```
