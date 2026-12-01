# Managing the app database

The source of truth is `src/data/apps.json`. The build fails if an entry breaks the schema in `src/content.config.ts`.

## Rules enforced automatically
| Rule | Where |
|---|---|
| Every app has at least one `source` with URL and access date | Zod schema |
| An unverified fact cannot carry a value (`value: null` unless `status: "verified"`) | Zod schema |
| Store links must be `play.google.com` or `apps.apple.com` | Zod schema |
| `indexable: true` requires at least 3 `editorialNotes` (original findings) | Zod schema |
| Slugs are kebab-case and normalised names are unique | `npm run validate:data` |
| Status above "unverified" requires an `official-store` or `developer` source | `npm run validate:data` |
| Profiles not checked for 180+ days are reported as STALE | `npm run validate:data` |

## Adding an app
1. Find the name on a public page. Record that page as a source (`kind: "third-party-listing"`), with the access date.
2. Add an entry modelled on any unverified entry (for example `jaiho-777`): `verificationStatus: "unverified"`, all facts `null`, `indexable: false`.
3. Run `npm run validate:data && npm run build && npm run qa`.

## Verifying an app (unverified → partly verified / verified)
1. Search Google Play (India) for the exact name. Open each listing and record the developer, package (`id=`), category, rating, installs, update date and how the listing describes itself.
2. **Only add a `storeListings` entry if the listing describes a game with no real-money stakes.** Never add APK or mirror URLs as listings. They may appear only in `sources` with `kind: "apk-mirror"`.
3. Set each fact you confirmed to `status: "verified"` with a `value`. Leave the rest `null`, with a `note`.
4. Add `editorialNotes`: original, specific findings, each a full sentence. At least 3 are required before setting `indexable: true`.
5. Update `lastChecked`.

## Sources: what gets linked
Sources with `kind` `apk-mirror`, `third-party-listing` or `search-snippet` are rendered as **plain text with the domain, never as links**, because those pages promote downloads, codes or bonuses. `npm run qa` fails if any page links to a known promotional domain. Extend the list in `scripts/qa-dist.mjs` when you cite a new one.

## Same-named store apps
Many generic names ("Rummy 91", "Teen Patti Master") are also titles of unrelated Play Store games. Record these as a dated editorial note. Add a `storeListings` entry only when you can establish that the listing **is** the app in question, as with Teen Patti Gold, where the established store game is the primary bearer of the name.

## Fields
`realMoney`: `reported-by-third-parties | varies-by-product | no | unknown` · `distribution`: `apk-reported | apk-and-play-namesakes | official-store | unknown` · `verificationStatus`: `unverified | partially-verified | verified`.

## Removing an app
Delete the entry. Its URL will 404. If the profile was indexable, add a redirect to `/apps/` in `public/_redirects` (`/apps/old-id/ /apps/ 301`).

## Provenance scripts
`scripts/seed-apps.mjs` and `scripts/enrich-flagship.mjs` record how the initial data was created. **Do not re-run them** once apps.json has been edited by hand: they overwrite the file.

## SEO metadata (`seo` field)
Approved per-app metadata lives in each entry's `seo` object: `title` (≤60, rendered without the site suffix), `description` (120–160), `primaryKeyword`, `secondaryKeywords`, `searchPhrases` (Google Autocomplete India), `hook`, `topics`, `related` and an optional `note` ("Which X?" box). The approved source is [metadata-master-audit-2026-12-01.md](metadata-master-audit-2026-12-01.md).
- `topics` turn on short sections: `old-apk`, `login-safety`, `promo-codes`, `modded-apk`, `telegram-links`, `withdrawal-help`, `sbi-confusion`, `rummy-rules`, `directory`. The text lives in `src/components/AppSearchContext.astro`.
- **Every hook in a title must be answered on the page.** Add the matching topic, note or finding before you change a title.
- `npm run qa` fails app pages that have titles over 60 characters, the generic "Unverified App Listing" title, legal wording, or offer wording (bonus amounts, "join now", "sign up & get").
- To refresh keyword research, re-run the autocomplete fetch, then `node scripts/metadata-master.mjs` to regenerate the audit and CSVs.
- A new app without `seo` falls back to a neutral template. Draft and approve its metadata before indexing it.
