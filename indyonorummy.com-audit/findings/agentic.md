# Agent readiness: indyonorummy.com (re-audit 2026-12-02)

Method note: the claude-seo runtime was "not ready" again, so the three scripts did not run. Evidence comes from local Lighthouse 13.6.0 (mobile, headless), curl and HTML inspection. Agent-UX script score: unavailable. PSI and the desktop run were not done. The UA test was a small curl probe from one non-Cloudflare-verified IP, not the full UA matrix.

## Lighthouse Agentic Browsing: 3/3 counted (Lighthouse 13.6.0, mobile). Previous: 2/2
- agent-accessibility-tree: pass
- cumulative-layout-shift: pass
- llms-txt: pass (now counted, weight 1, because /llms.txt exists; this is the new audit)
- Not applicable (weight 0): webmcp-form-coverage, webmcp-registered-tools, webmcp-schema-validity, ard-schema
- Paths that add a counted audit: ard-schema (needs an ARD document) and the WebMCP audits (need registered tools or annotated forms). Weights may change, since the category is marked under development.

## Agent-facing score (manual heuristic, not the Agent-UX script): 86/100. Previous: 78
- Gains: /llms.txt live and rich (+4), Content-Signal present (+2), download labels now name the app (+2), headings now real h2s (home: 1 h1 + 4 h2; /apps/: 1 h1 + 1 h2).
- Remaining deductions: no Markdown delivery, no WebMCP, no /.well-known documents, duplicate-name labels.

## Comparison with previous run
| Item | Previous | Now |
|---|---|---|
| Lighthouse fraction | 2/2 | 3/3 (llms-txt added) |
| /llms.txt | 404 | 200 text/plain, 2026-12-01 build, summary plus guides, updates, directory, app profiles |
| robots.txt | no Content-Signal | `Content-Signal: search=yes, ai-input=yes` (draft); `Disallow: /404/` added |
| Download CTA labels | 36x identical "Download available" | per-app, e.g. "Yono Rummy: download available" (fixed) |
| Headings | Panel titles not headings | h2s present |
| Markdown, WebMCP, .well-known | absent | still absent |
| Score (manual) | 78 | 86 |

## Findings

### P2 (medium opportunity)
- Markdown delivery absent. `Accept: text/markdown` on / returns text/html with no Vary: Accept, and /index.md returns 404. llms.txt links point to HTML pages. Fix: emit .md siblings at build (Astro endpoint) and add `<link rel="alternate" type="text/markdown">`. Opportunity, not a defect.
- WebMCP absent (draft/proposal). The search form (`GET /apps/?q=`, role=search, label for #site-q, name=q) is an ideal declarative candidate: add toolname and tooldescription attributes, or register a tool through navigator.modelContext. This makes the webmcp audits applicable. Opportunity only.
- The /apps/ page has a second control, "Filter by name" (#dir-q) with its own label, but it sits outside a form. It is client-side only, so an agent can use it only by typing into the field. Low-cost fix: rely on the `?q=` form, which already works server-side.

### P3 (low)
- No /.well-known documents: ai-catalog.json, mcp.json, agent-card.json, api-catalog, http-message-signatures-directory and oauth-protected-resource all return 404 (custom HTML 404, correct status). security.txt also 404. security.txt is cheap and worthwhile; the others are drafts or not applicable to a static directory.
- Content-Signal is incomplete as a policy. It declares search and ai-input but has no `ai-train` value, so training is unspecified (neither yes nor no). Content-Signal is a draft; pick `ai-train=yes` or `ai-train=no` deliberately. It also has no per-bot groups. If the owner wants GPTBot or Google-Extended handled differently, add explicit groups.
- Cloudflare may add managed robots.txt or AI-bot blocking if enabled in the dashboard. The served robots.txt shows no such injection, and the site did not block any agent UA in this probe. Re-check after any dashboard change.
- The "Mobile" nav sits inside a `<details>` and is exposed only when opened, and there is a Primary nav alongside it. Acceptable, with distinct labels.

### Passes (info)
- Accessibility tree: header, nav (Primary, Mobile, Directory, Policies, Quick navigation, Breadcrumb on inner pages), main#main, aside "Downloads", footer. One h1 per page.
- Search form: `action=/apps/ method=get role=search`, sr-only label bound to input#site-q, `type=search name=q`, submit button. The form is a plain GET, so an agent can drive it without JS.
- Logo tiles and profile icons: 30 of the 32 `<img>` on the home page and 60 of 62 on /apps/ use empty alt (decorative, serialised as bare `alt`) next to a named link or aria-label. That is correct, not a missing-alt defect. If the profile icons were meant to carry names, check that the adjacent text provides them.
- Referral CTAs are real `<a href>` links with `rel="sponsored nofollow noopener noreferrer"` (6 on home, 53 on /apps/). This is consistent with the disclosure in llms.txt.
- Server-rendered static HTML (about 65 KB home, 140 KB /apps/), content available without JS.

## Access policy lines
- Training: unspecified (Content-Signal has no ai-train value; robots.txt `User-agent: *` Allow: /; only /404/ disallowed)
- Search: allowed (`search=yes`)
- User-triggered agents: allowed (`ai-input=yes`; no blocks)

## WAF and Cloudflare agent UA treatment (curl probe of /)
HTTP 200 for each of these user agents: Mozilla/5.0, GPTBot/1.1, ClaudeBot/1.0, Claude-User/1.0, ChatGPT-User/1.0, PerplexityBot/1.0, OAI-SearchBot/1.0, Google-Extended. No challenge or block was seen. Response `Server: cloudflare`, `cf-cache-status: DYNAMIC` (HTML is not edge-cached). Caveat: spoofed UAs from one IP do not prove that real crawler IPs or Web Bot Auth-signed agents are treated the same. Cloudflare bot-fight or AI-crawler rules may key on verified bots and ASN rather than the UA string.

## Standards status (drafts or proposals; vendor-matrix.md was not re-read, so verify check dates there)
WebMCP, Content-Signal, ai-catalog.json and Web Bot Auth are drafts or proposals as of 2026-12-02. llms.txt is a community convention that Lighthouse 13.6.0 now audits. No ranking, citation or traffic effect is promised.

## Recommendations in order
1. Decide on ai-train in Content-Signal, for example `search=yes, ai-input=yes, ai-train=no`.
2. Add WebMCP declarative attributes to the search form (about 10 minutes).
3. Emit Markdown siblings and the rel=alternate link.
4. Add /.well-known/security.txt.

## Structured findings (audit-data.json, AI Search Readiness)
```json
[
 {"title":"Content-Signal lacks ai-train value","severity":"low","description":"robots.txt declares search=yes, ai-input=yes only; training policy unspecified. Content-Signal is a draft.","recommendation":"Add an explicit ai-train value."},
 {"title":"No Markdown delivery","severity":"medium","description":"Accept: text/markdown returns text/html; /index.md is 404.","recommendation":"Generate .md siblings and add rel=alternate type=text/markdown."},
 {"title":"No WebMCP on search form","severity":"medium","description":"GET /apps/?q= search form is unannotated; WebMCP is a draft.","recommendation":"Add toolname and tooldescription or register via navigator.modelContext."},
 {"title":"No /.well-known discovery documents","severity":"low","description":"ai-catalog.json, mcp.json, security.txt and others return 404.","recommendation":"Add security.txt; other documents are optional drafts."},
 {"title":"llms.txt present and passing","severity":"info","description":"/llms.txt returns 200 and the Lighthouse llms-txt audit passes (3/3).","recommendation":"Regenerate on each build."}
]
```
