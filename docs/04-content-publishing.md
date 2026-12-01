# Publishing guides and updates

## Create
- Guide: `src/content/guides/{slug}.md`. Update: `src/content/blog/{slug}.md`. The slug becomes the URL.
- Front matter (validated): `title` (max 70 characters), `description` (70–165), `answer` (the direct answer shown at the top: 2–4 sentences that stand alone), `published`, `updated` (YYYY-MM-DD), `relatedApps` (app ids), `faq` (q/a), `sources` (title/url), `draft`, and for guides only `order`.

## Writing standards
1. **Answer first.** The `answer` field must fully answer the title question in plain language, because it is the passage most likely to be quoted by search and AI answers.
2. **One fact, one source.** Every legal, numerical or factual claim needs an entry in `sources`. Use primary sources (India Code, MeitY, PIB, store pages) wherever possible.
3. **Label uncertainty.** Write "users report" for review-site claims and "reported" for single-source news figures.
4. **Never publish:** download links to APKs, referral or invite codes, bonus or "earning" claims, "best app to win" rankings, or ratings we did not produce.
5. **Headings** are H2/H3 in Markdown. The layout supplies the H1 from `title`.
6. **Internal links:** link to at least one app profile and one other guide where relevant.
7. **AI assistance** is allowed for drafting. A person must check every fact against its source before `draft: false`.

## Update cycle
- Legal guides and the blog: review when MeitY or the Online Gaming Authority of India issues anything new, and at least every 90 days. Change `updated` only when the content materially changes.
- If the legal baseline changes, also update `SITE.legal` in `src/lib/site.ts`. It drives the legal notice on every page.

## Release checklist
`npm run validate:data` → `npm run build` → `npm run qa` → review in `npm run preview` → commit → deploy.
