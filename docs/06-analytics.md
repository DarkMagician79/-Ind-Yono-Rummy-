# Analytics: GA4 via Google Tag Manager

Analytics are **off until configured and consented**. Nothing is requested from Google unless `PUBLIC_GTM_ID` is set at build time **and** the visitor clicks "Accept analytics". Consent Mode v2 defaults are all `denied`. Basic consent mode is used: GTM is not loaded at all before consent.

## Setup
1. Create a GA4 property (time zone India, currency INR) and a GTM web container.
2. Set the env var `PUBLIC_GTM_ID=GTM-XXXXXXX` in the hosting dashboard, then rebuild.
3. In GTM, add a **Google tag** (GA4 measurement ID) firing on *Initialization – All Pages*.
4. Add a **GA4 Event** tag for each custom event below. Use a *Custom Event* trigger with the event name, and map the parameters as Data Layer Variables.
5. In GA4, register the parameters as custom dimensions (event scope) and set data retention to 2 months, the minimum (matches the privacy policy).

## Data layer events (implemented)
| Event | When | Parameters |
|---|---|---|
| `app_profile_view` | Any app profile loads | `app_id`, `app_category`, `verification_status` |
| `directory_search` | 900 ms after typing stops on `/apps/` | `search_term` (max 60 characters), `results_count` |
| `category_select` | Category chip on `/apps/`, home category tiles, category page chips | `category`, `location` |
| `guide_engagement` | 25/50/75/100% of a guide or post scrolled into view | `guide_slug`, `scroll_depth` |
| `nav_click` | Any link with `data-nav` (header, mobile menu, footer, hero, cards…) | `nav_area`, `link_text`, `link_url` |

Mark `directory_search` with `results_count = 0` as an exploration report. These are the names people look for that the directory lacks: the backlog for new entries.

## Testing
GTM Preview mode → accept the banner → check that each event appears with its parameters. To reset consent, clear site data or run `localStorage.removeItem('iyr-consent')`.
