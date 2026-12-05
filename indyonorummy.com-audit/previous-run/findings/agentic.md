# Agent readiness: indyonorummy.com (checked 2026-12-02)

Note: the claude-seo runtime was "not ready", so scripts were replaced by direct Lighthouse 13.6.0 (local, mobile emulation, headless) plus curl and HTML inspection. Agent-UX 0-100 heuristic: unavailable. Desktop run and PSI not done.

## Lighthouse Agentic Browsing: 2/2 counted (Lighthouse 13.6.0, mobile)
- agent-accessibility-tree: pass
- cumulative-layout-shift: pass (0.016)
- Not applicable (weight 0): webmcp-form-coverage, webmcp-registered-tools, webmcp-schema-validity, llms-txt, ard-schema
- Paths that add a counted audit: llms-txt (needs /llms.txt), ard-schema (needs an ARD document), WebMCP audits (need registered tools or annotated forms). The fraction would rise above 2 only if these gain weight in later versions.

## Agent-facing score (manual heuristic, not the Agent-UX script): 78/100

## Findings
- Medium - No WebMCP (draft/proposal, see vendor-matrix.md check date). The search form (GET /apps/?q=, role=search, labelled input#site-q) is an ideal candidate. Fix: add toolname/tooldescription attributes to the form (declarative) or register a search_apps tool via navigator.modelContext. CSP allows inline scripts. Opportunity, not a defect.
- Medium - Markdown delivery absent. Accept: text/markdown on / returns text/html; /index.md 404. Fix: emit .md siblings for app pages at build (Astro endpoint) and add rel=alternate type=text/markdown. Opportunity only.
- Medium - No /llms.txt (404; a custom 404 HTML with status 404 is correct). Covered by the GEO agent; it also makes the Lighthouse llms-txt audit applicable.
- Low - robots.txt has only `User-agent: * / Allow: /` plus sitemap. No Content-Signal (draft proposal) and no per-bot groups, so training, search and user-triggered agent access are all implicitly allowed. Fix if you want a policy: add `Content-Signal: search=yes, ai-input=yes, ai-train=no` (your choice) and explicit groups.
- Low - No ai-catalog.json or /.well-known/ documents (ai-catalog, mcp.json, security.txt all 404). ai-catalog is a draft; absence is an opportunity. security.txt is cheap and worthwhile.
- Low - Download CTAs: 36 elements with aria-label="Download available" on the homepage. The label is identical for each, so an agent cannot tell which app a button belongs to out of context. Fix: include the app name, e.g. "Download Boss Rummy APK". Also confirm download links are real <a href> (not JS) and disclose rel="sponsored nofollow" if affiliate.
- Low - Two landmarks named "Jump to an app" and several duplicated nav roles (Primary and Mobile both in DOM; Mobile is inside <details>, so it is exposed only when opened). Acceptable; keep distinct labels (already done).
- Info (pass) - Static server-rendered HTML (74 KB, content present without JS); one h1 per page; header/nav/main/footer landmarks; search form has role=search, an sr-only label and a submit button; mobile menu uses native <details>/<summary> (keyboard and agent friendly); bottom tab bar is a labelled nav; JSON-LD present on app pages; sitemap-index.xml valid; strong security headers via _headers.

## Access policy lines
- Training: not restricted (no rules)
- Search: allowed (Allow: /)
- User-triggered agents: allowed (no blocks; UA matrix not tested)

## Standards status (drafts; verify dates in vendor-matrix.md)
WebMCP, Content-Signal, ai-catalog.json, Web Bot Auth are drafts/proposals. No ranking or traffic effect is promised.
