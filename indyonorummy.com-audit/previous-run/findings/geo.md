# GEO / AI Search Readiness: indyonorummy.com

Audit date: 2 December 2026 (site launched 1 December 2026)
Method: live HTTP checks (robots.txt, llms.txt, AI-crawler user-agent fetches) plus passage-level review of the static build in `d:\IndYonorummy\dist` (the live HTML is the same static output). The bundled `render_page.py` runtime was not set up (`/seo setup` not run), so text was pulled from dist HTML with a stdlib parser. The site uses no client-side rendering for its core text, so the result matches what a crawler sees.

## GEO Readiness Score: 55 / 100

| Dimension | Weight | Score | Weighted |
|---|---|---|---|
| Citability | 25% | 60 | 15.0 |
| Structural Readability | 20% | 68 | 13.6 |
| Multi-Modal Content | 15% | 30 | 4.5 |
| Authority & Brand Signals | 20% | 25 | 5.0 |
| Technical Accessibility | 20% | 85 | 17.0 |
| **Total** | | | **55** |

The site's editorial design scores well, at around 70 or more on its own. One problem caps the score: what the site says about itself contradicts what it does (see C1). Until that is fixed, it limits both trust and citability on every platform.

### Platform likelihood (0-100, near-term, assuming indexing)

| Platform | Score | Rationale |
|---|---|---|
| Google AI Overviews | 30 | YMYL gambling/legal topic, a 1-day-old domain with no links, and a referral "Download" link on 74/86 pages. Google is unlikely to ground AIO answers about legality or safety in a site that sends people to the apps it warns about. |
| ChatGPT Search | 40 | OAI-SearchBot is allowed and pages are SSR. Discovery largely depends on the Bing index, so Bing Webmaster Tools and IndexNow matter. |
| Perplexity | 50 | Perplexity favours fresh, dated, source-linked pages, and these niche queries have little competition. The guides have strong "Short answer" blocks. This is the most likely first citation source. |
| Bing Copilot | 35 | Same Bing dependency as ChatGPT, and the same YMYL trust penalty as Google. |

### Target query outlook

| Query | Best page | Citation likelihood | Notes |
|---|---|---|---|
| is yono rummy legal | /guides/is-yono-rummy-legal-in-india/ | Medium (Perplexity), Low (AIO) | Excellent 85-word "Short answer", 7 primary/press sources. Undercut by the referral download links on the same page. |
| is yono rummy safe | /guides/yono-apk-safety-checklist/, /yono-rummy/ | Low-Medium | No page or heading literally answers "Is Yono Rummy safe?". The checklist title is about "Yono Games APK". The answer is spread across sections. |
| yono rummy vs sbi yono | /guides/yono-rummy-vs-sbi-yono/ | Medium | A clear "No" answer in the first sentence. Only 3 sources, and no direct SBI/PIB primary link (cites cybersecuritynews/IBTimes instead). |

---

## AI Crawler Access

Live robots.txt (identical to `dist/robots.txt`):
```
User-agent: *
Allow: /
Disallow: /404/
Sitemap: https://indyonorummy.com/sitemap-index.xml
```
Live fetch of `/guides/is-yono-rummy-legal-in-india/` with each crawler user-agent string returned HTTP 200 and the same 36,017 bytes. Cloudflare's bot management and its managed robots.txt are not blocking or rewriting anything.

| Crawler | Governs | robots.txt | Live UA fetch |
|---|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed (wildcard) | 200 |
| ChatGPT-User | ChatGPT user-initiated fetches | Allowed | 200 |
| GPTBot | OpenAI model training only | Allowed | 200 |
| Claude-SearchBot | Claude search citations | Allowed | 200 |
| ClaudeBot | Anthropic model training only | Allowed | 200 |
| PerplexityBot | Perplexity search index | Allowed | 200 |
| Googlebot | Google Search and AI Overviews | Allowed | 200 |
| Google-Extended | Gemini/Vertex training and grounding only (not AIO) | Allowed (wildcard) | n/a (token) |
| Bingbot | Bing, Copilot, and much of ChatGPT discovery | Allowed | 200 |
| Applebot-Extended | Apple Intelligence training only | Allowed (wildcard) | n/a |
| CCBot, cohere-ai | Training only | Allowed | CCBot 200 |

All search crawlers have access. Training crawlers are allowed through the wildcard. That is a business choice, and it may slightly help long-term brand recall for a new entity.

## llms.txt / RSL

- `/llms.txt`: **missing** (live 404). `/.well-known/llms.txt` also returns 404.
- RSL 1.0 licensing: none (no `License:` line in robots.txt, no RSL feed).
- RSS: present (`/rss.xml`). Sitemap: present (82 URLs in `sitemap-0.xml`).

---

## What works

- **Fully server-rendered.** All guide and profile text, FAQs, tables and sources are in the static HTML. Core content does not depend on JS.
- **"Short answer" blocks lead every guide.** These are self-contained, extractable answers of 50-90 words placed right under the H1. Examples: "Not as a real-money app. The Promotion and Regulation of Online Gaming Act, 2025 has been in force since 1 May 2026..." and "No. YONO ('You Only Need One') is State Bank of India's banking app...".
- **Specific facts with source attribution:** Act No. 32 of 2025, S.O. 1994(E), notified 22 April 2026, in force 1 May 2026, penalties (3 years / Rs 1 crore; 2 years / Rs 50 lakh). They are linked to India Code, PIB, SCC Online and AIR News with access dates.
- **Visible FAQ sections plus FAQPage JSON-LD** on the guides. The questions are real user questions ("Can I be punished for playing Yono Rummy?", "Does SBI run Yono Rummy or Yono Games?").
- **App profiles contain original, verifiable research:** package names, Play developers, install counts, RDAP registration dates, a shared title template across 32 of 73 domains, and same-day registrations. This is unique data an LLM can only get from this site, which makes it highly citable once trust is established.
- **Clear verification vocabulary** ("Not verified", "Website confirmed", "Checked 1 December 2026") and dated checks.
- **Disambiguation content.** "At least three different products use the name 'Yono Rummy'" is exactly the kind of entity-clarifying statement LLMs quote.
- Article schema with datePublished/dateModified, BreadcrumbList, canonical, `max-snippet:-1`, `max-image-preview:large`, `og:locale en_IN`.
- An About page, editorial policy, verification policy, a corrections contact (editorial@indyonorummy.com), and an AI-assistance disclosure.

---

## Findings

### Critical

**C1. The site's stated identity contradicts its behaviour: "no downloads, no affiliations, no referral codes" next to referral download buttons on 74 of 86 pages.**
Evidence:
- The Organization JSON-LD on all 86 pages (`src/lib/site.ts:7`) says: "We provide no downloads and have no affiliations."
- The legal guide body says: "IndYonoRummy does not link to APK files. We do not publish referral codes, bonus offers or 'earning' claims for any app." The same page's "Apps mentioned" block links to `https://yonorummy065.com/?code=DAARJX9WDGJ&t=1795059464` ("Download Yono Rummy").
- The About page says: "What we never do: Publish referral codes... Accept payment, affiliate commission..." The site footer on every page says: "Independent app directory with direct download links. Browse apps and get them instantly."
- `/yono-rummy/` places a "Get the App" button (with a `?code=` parameter) above text saying "Website: yonorummy.com (not linked)" and "We do not provide APK files, download links, codes or login access" (`src/components/AppSearchContext.astro:74`).
- `/boss-rummy/` says "we do not link to these sites" yet links to `bossrummyjj.com/?code=9HFVP1WZAGU`.
- The legal guide states that *advertising and facilitating* online money games is prohibited. The site then links, with tracking codes, to the domain its own profile describes as a "casino-style app with deposits and withdrawals".
- `src/content.config.ts:39` says only no-real-money listings may show "Get the App". The data does not follow this: `downloadUrl` is set for real-money APK domains.
- There are 52 unique `?code=` URLs. Links use `rel="noopener noreferrer"` and lack `sponsored`/`nofollow`.

Impact:
- LLMs and Google's quality systems weigh internal consistency and YMYL trust heavily. A passage saying "we do not link to downloads" that sits next to a download link is not safely quotable.
- On Google, this pattern (warning content plus affiliate links to the warned-about apps) matches thin-affiliate and scaled-abuse signals in a gambling YMYL niche. It is the biggest single blocker to AIO inclusion.
- It may also create legal exposure under the Act the site itself explains (a business/legal decision outside GEO scope; flagging only).

Fix (pick one and make every surface match):
- (a) Recommended for GEO: remove `downloadUrl` from real-money apps, or drop it entirely. Remove the "Get the App" components (`[slug].astro:80-87`, `AppCard.astro:25-26`, `AppLogoTile.astro:17`) and the "Downloads available" banner (`LegalNotice.astro:11-21`). Restore the footer and disclaimer to the "information only" wording.
- (b) If the links stay: rewrite the Organization description, About, legal guide, AppSearchContext and terms so they truthfully say the site contains referral links. Add `rel="sponsored nofollow"` and a visible affiliate disclosure. Expect much lower AI citation for legal and safety queries.
- Effort: about 1-2 hours of code and copy. Impact: very high.

### High

**H1. No page directly answers "Is Yono Rummy safe?"**
Evidence: The checklist H1 is "Yono Games APK Safety: A Checklist Before You Sideload". The `/yono-rummy/` profile has no "safe" heading. Safety tips are a generic bulleted list repeated on all 62 profiles.
Fix: Retitle the checklist, or add a section titled "Is Yono Rummy safe?". Open it with a 60-100 word direct answer that names the verified facts: no identified developer, unverified signing certificate, Trustpilot pattern of unpaid withdrawals, prohibited under the 2025 Act, two Play listings that are offline games. Add it to the FAQPage schema. On `/yono-rummy/`, add H2 sections "Is Yono Rummy legal?" and "Is Yono Rummy safe?" with 2-3 sentence answers linking to the guides. Effort: 1 hour.

**H2. Profile pages have almost no heading structure: research is not chunked under extractable headings.**
Evidence: On `/yono-rummy/` and `/boss-rummy/`, the only H2s are "Sources" and "Related apps". "Key facts", "What we found", "Same-name apps on Google Play" and "Safety tips" are not headings. Thin profiles run about 470-510 words, and roughly 40% of that is shared boilerplate (safety tips, verification labels).
Fix: Make "What we found", "Key facts about X", "Is X legal?", "Is X linked to SBI?" and "Same-name apps on Google Play" real `<h2>` elements in `src/pages/[slug].astro`. Make the per-app fact sentence (for example "32 of 73 app domains share one title template") the first line under its heading. Effort: 1 hour (template-wide).

**H3. Weak entity signals: anonymous organizational author, no `sameAs`, no founding information.**
Evidence: Article schema author is `{"@type":"Organization","name":"IndYonoRummy Editorial Desk"}`. The Organization node has no `sameAs`, `foundingDate`, `email`, `contactPoint` or `publishingPrinciples`. The About page names no person, location or legal entity. The `sameAs` count on the homepage is 0.
Fix:
- Add `publishingPrinciples` (editorial policy URL), `email`, `foundingDate: 2026-12-01` and `areaServed: IN` to the Organization in `src/lib/site.ts`.
- Create and link at least one consistent profile (LinkedIn page, X/Twitter, GitHub org or Crunchbase) and add it to `sameAs`.
- If possible, name a responsible editor (Person with `jobTitle` and `sameAs`) as the Article author. For a YMYL legal topic, a named, accountable person materially raises citation trust.
- Effort: 1-2 hours plus off-site profile creation.

**H4. llms.txt missing.**
Evidence: `https://indyonorummy.com/llms.txt` and `/.well-known/llms.txt` return 404.
Fix: Add `public/llms.txt`. Include a one-paragraph identity statement (it must match the corrected C1 position), the four guides with one-line summaries, links to `/apps/`, `/editorial-policy/` and `/verification-policy/`, and a note that facts are dated and sourced. Optionally add `llms-full.txt` with the guide text. Effort: 20 minutes. Impact is modest; few AI engines rely on it today, but it is cheap.

### Medium

**M1. Homepage server-renders "0 apps listed / 0 categories".**
Evidence: In `src/pages/index.astro:48-49`, `<strong class="count-up" data-target={apps.length}>0</strong>` animates via JS. Non-JS crawlers and text extractors read "0 apps listed 0 categories". This contradicts "Browse all 62 apps".
Fix: Render the real number server-side (`{apps.length}`) and animate from it, or keep the number in the HTML and animate visually only. Effort: 10 minutes.

**M2. Homepage has no extractable "what is this site" or "what is Yono Rummy" answer block.**
Evidence: The H1 "Yono Rummy and the 'Yono' apps, checked and sourced" is followed by one tagline sentence, and the rest is a logo marquee and link lists. There is no ItemList schema for the 62 apps.
Fix: Add a 60-100 word "What is Yono Rummy?" definition paragraph (the disambiguation fact from the profile works well) and a sentence stating the site's corrected purpose. Add `ItemList` JSON-LD of the in-depth profiles. Effort: 30 minutes.

**M3. H2s in the guides are statements, not questions, and some sections lack a lead answer.**
Evidence: "What changed, and when", "What is prohibited", "How this applies to 'Yono Rummy'". The content under them is good, but query-matching headings ("Is online rummy for money banned in India?", "Can players be punished?", "Is rummy still a game of skill?") would align better with conversational prompts.
Fix: Rephrase 2-3 H2s per guide as questions and keep a direct first sentence under each. Effort: 30 minutes.

**M4. The SBI comparison guide leans on secondary sources.**
Evidence: There are 3 sources (cybersecuritynews.com, IBTimes, Google Play), but no link to SBI's own advisory, the PIB Fact Check post, or the official YONO by SBI Play/App Store listing.
Fix: Add the official YONO by SBI store listings (developer "State Bank of India") and a PIB Fact Check or SBI official link. Primary-source links are strongly preferred by Perplexity and AIO grounding. Effort: 20 minutes.

**M5. Low multi-modal value.**
Evidence: Every page uses the same `og-default.png`. There are no original screenshots (for example of the two Play listings, the permission red flags, or the developer field), no diagrams, no video, and only one data table (in the legal guide). Images are app logos only.
Fix: Add 2-3 annotated screenshots per guide with descriptive alt text and captions (for example "Google Play listing for com.rummy.yono showing developer Manasha Enterprise"). Generate per-page OG images. Consider a short YouTube explainer for "Is Yono Rummy legal?", since YouTube mentions are the strongest correlate of AI citation. Effort: 3-6 hours.

### Low

**L1. No brand presence off-site (expected at launch).** There is no Wikipedia entity (not appropriate yet), no Reddit, YouTube or LinkedIn presence, and no backlinks. Fix: After C1 is resolved, answer relevant r/india, r/IndiaInvestments, r/personalfinanceindia and r/AndroidQuestions threads about Yono apps or APK scams with links to the safety and legal guides where they genuinely help. Publish one YouTube explainer. Effort: ongoing.

**L2. Bing discovery for ChatGPT and Copilot.** Fix: Verify in Bing Webmaster Tools, submit the sitemap, and add IndexNow (simple key file plus ping on deploy). Effort: 30 minutes.

**L3. Article `dateModified` equals `datePublished`, and app profiles have no `dateModified` in JSON-LD** (they have only a visible "Checked" date). Fix: Emit `dateModified` from each profile's last-check date on the WebPage node so freshness-weighted engines (Perplexity) can see re-checks. Effort: 15 minutes.

**L4. `_headers` rules are not applied live** (outside GEO scope; noted for the technical team). Live responses show `strict-transport-security: max-age=31536000` and no CSP or X-Frame-Options, whereas `dist/_headers` sets HSTS to 63072000 plus CSP. The host or proxy is not honouring `_headers`.

**L5. No RSL / content licensing declaration.** This is optional. Add only if the owner wants to signal AI-use licensing terms.

---

## Top 5 highest-impact changes

| # | Change | Effort | Impact |
|---|---|---|---|
| 1 | Resolve C1: remove the referral download links, or disclose them truthfully with `rel="sponsored nofollow"`, and make every surface (schema, footer, About, guides, disclaimer, terms) say the same thing | 1-2 h | Very high (gates AIO and YMYL trust) |
| 2 | Add explicit "Is Yono Rummy safe?" and "Is Yono Rummy legal?" answer sections on `/yono-rummy/` and the checklist, with FAQ schema | 1 h | High |
| 3 | Turn profile sections into real H2s and lead each with its unique fact | 1 h | High (62 pages) |
| 4 | Strengthen the entity: named editor (Person), Organization `sameAs`/`publishingPrinciples`/`email`, plus 1-2 real off-site profiles | 2 h + off-site | High |
| 5 | Add llms.txt, fix the "0 apps listed" SSR counter, set up Bing Webmaster and IndexNow | 1 h | Medium |

---

## Structured findings (for audit-data.json, category "AI Search Readiness")

```json
{
  "category": "AI Search Readiness",
  "score": 55,
  "dimensions": {"citability": 60, "structural_readability": 68, "multimodal": 30, "authority_brand": 25, "technical_accessibility": 85},
  "platform_scores": {"google_aio": 30, "chatgpt": 40, "perplexity": 50, "bing_copilot": 35},
  "crawler_access": {"OAI-SearchBot": "allowed", "ChatGPT-User": "allowed", "GPTBot": "allowed", "Claude-SearchBot": "allowed", "ClaudeBot": "allowed", "PerplexityBot": "allowed", "Googlebot": "allowed", "Google-Extended": "allowed", "Bingbot": "allowed", "Applebot-Extended": "allowed", "CCBot": "allowed"},
  "llms_txt": "missing",
  "rsl": "missing",
  "findings": [
    {"id": "GEO-C1", "severity": "Critical", "title": "Self-description ('no downloads, no referral codes') contradicts referral download links on 74/86 pages", "evidence": "Org JSON-LD 'We provide no downloads and have no affiliations' vs ?code= links (52 unique) e.g. yonorummy065.com/?code=DAARJX9WDGJ; footer 'direct download links'", "fix": "Remove downloadUrl links or disclose truthfully with rel=sponsored nofollow; align all copy and schema"},
    {"id": "GEO-H1", "severity": "High", "title": "No direct 'Is Yono Rummy safe?' answer block", "fix": "Add question H2 plus 60-100 word answer and FAQ schema on /yono-rummy/ and the checklist"},
    {"id": "GEO-H2", "severity": "High", "title": "Profile pages lack H2 structure; findings not chunked", "fix": "Make Key facts / What we found / Is X legal / Same-name apps real H2s in [slug].astro"},
    {"id": "GEO-H3", "severity": "High", "title": "Weak entity: org-only author, no sameAs, no named editor", "fix": "Add Person author, sameAs, publishingPrinciples, email, foundingDate"},
    {"id": "GEO-H4", "severity": "High", "title": "llms.txt missing (404)", "fix": "Add public/llms.txt with identity and guide index"},
    {"id": "GEO-M1", "severity": "Medium", "title": "Homepage SSR shows '0 apps listed / 0 categories'", "fix": "Render real counts server-side"},
    {"id": "GEO-M2", "severity": "Medium", "title": "Homepage lacks definition block and ItemList schema"},
    {"id": "GEO-M3", "severity": "Medium", "title": "Guide H2s not question-form"},
    {"id": "GEO-M4", "severity": "Medium", "title": "SBI guide lacks primary SBI/PIB sources"},
    {"id": "GEO-M5", "severity": "Medium", "title": "No original images/video; single OG image site-wide"},
    {"id": "GEO-L1", "severity": "Low", "title": "No off-site brand presence (expected at launch)"},
    {"id": "GEO-L2", "severity": "Low", "title": "Bing Webmaster / IndexNow not confirmed"},
    {"id": "GEO-L3", "severity": "Low", "title": "No dateModified on profile JSON-LD"},
    {"id": "GEO-L4", "severity": "Low", "title": "_headers security headers not applied live"},
    {"id": "GEO-L5", "severity": "Low", "title": "No RSL licensing declaration"}
  ]
}
```
