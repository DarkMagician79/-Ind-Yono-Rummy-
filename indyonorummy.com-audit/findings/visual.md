# Visual / Mobile Re-audit: indyonorummy.com (2026-12-02, re-run)

Score: 84/100 (previous run: 72/100, +12)

Screenshots: D:\IndYonorummy\indyonorummy.com-audit\screenshots\rerun-{home,app,guide}-{desktop,mobile}-{fold,full}.png
Desktop 1366x768, mobile 390x844 (touch). Pages: /, /yono-rummy/ (linked from the home hero), /guides/is-yono-rummy-safe/.

## Fix verification
| Prior finding | Result |
|---|---|
| H1 rendered at 16px (curly quotes) | FIXED. Computed H1 size: home 41.6px desktop / 31.2px mobile, app 38.4 / 30.4, guide 37.6 / 29.6. Curly-quote title renders correctly, with "Yono Rummy" in gold. |
| Counters showed 0 | FIXED. Hero stats read "62 apps listed", "5 categories", "Checked 1 December 2026" on both viewports. |
| Stagger content hidden until scroll | FIXED. Mobile home had 17 hidden elements at 0.3s and 0 at 2.3s with no scroll, so the 1.5s fallback works. Desktop has 0 hidden at both times. Residual: there is a 1.5s flash of empty hero grid and cards on mobile. |
| Tap targets raised to 44px | PARTIAL. See below. |
| Sticky CTA changed | OK. On the app page a sticky bar (icon, name, "Get App") sits directly above the tab bar, and the in-page "Get the App" CTA is also above the fold (y=394). The two do not overlap. |
| App H1 subtitle | OK. "App download, legality & risks" renders under the H1, followed by "Domain checked" and category chips. |

## Findings
### Medium
1. Tap targets are still under 44px, so the fix is incomplete. Download buttons (h=44), the home hero CTA (44) and the sticky CTA pass. Still failing:
   - Breadcrumb links are 40px high (Home 38x40, All apps 49x40, Rummy 47x40), a hit area raised from about 19px.
   - Guide TOC links are 40px high.
   - Desktop nav links (All apps, Categories, Guides, Updates, Safety) are 36px high.
   - Logo link is 38px high.
   - Disclaimer link in the top strip is 57x16px, unchanged.
   - Home: "All categories" (83x20), "See all new games" (114x20), "APK safety tips" (91x19), "referral links" (76x19), cybercrime.gov.in (108x19) and the footer links (about 19px) are inline text links under 44px.
   - App page: "referral link" (60x16) in the disclosure box, small inline links (85x16), and a repeated "Rummy" chip/link that is 20px high.
   - Mobile counts of elements under 44px in either dimension: home 24, app 43, guide 55. Many are inline links, which WCAG 2.5.8 exempts, but the chrome links above are not inline.
   Fix: raise the breadcrumb and TOC padding from py-2.5 to py-3 (44px), set min-h-11 on the nav links, and make the disclaimer strip link a larger target.
2. Mobile fold on the home page is crowded. The header, disclaimer strip and full-width search take about 200px, and the logo row sits behind the tab bar at the bottom. The H1 and the "Browse all 62 apps" CTA (y=451) are still visible above the fold, so this passes, but the CTA sits in the lower half of the viewport.

### Low
3. Small text: 11.2-12.5px text is used in the disclaimer strip, sublabels and apps-count labels (about 40-60 nodes per page). The body is 16px and 14px elsewhere. The disclaimer strip at 12.48px is the smallest important text and is legible in the screenshots, but I did not measure contrast (muted grey on dark green looks borderline).
4. The home mobile hero logo row is an intentional horizontal carousel. Document scrollWidth equals clientWidth (390/390), so there is no page overflow. The cropped fourth icon is the only scroll cue.
5. The sticky CTA and tab bar together take about 110px on profile pages (13% of the viewport). Both are visible and do not overlap. The guide page has no CTA, which is right for that page type.

## Referral disclosure
Visible and clear on the app page above the fold on mobile and desktop. A bordered green "Download available" box reads "Opens the operator's download site. This is a referral link; we may earn if you sign up." It sits right next to the "Get the App" button, with a linked "referral link". Text size is small (about 12px) but legible. The home page carries a "Downloads available ... referral links" notice below the category row, which is below the fold on mobile (y about 760 at desktop). The site-wide strip says only "Independent directory. Not affiliated with SBI...". It does not mention referrals, but the notices on the home page and the app page do. The "referral link" anchors are 16-19px high, which is a small tap target.

## Passes
- No horizontal document overflow on any of the six page/viewport combinations (scrollWidth = clientWidth). The only elements past the viewport edge are the intentional carousel and a decorative pointer-events-none glow.
- The H1 is above the fold on all pages. The primary CTA is above the fold on the home page (desktop y=405, mobile y=451) and the app page (desktop y=361, mobile y=394).
- The CTA copy is clear and the gold buttons have strong contrast. Home: "Browse all 62 apps" plus the "Is it legal?" secondary. App: "Get the App".
- The guide page is clean: breadcrumb, H1, byline, "Short answer" callout and TOC, with readable 17px body text.

## Comparison with previous run (72 -> 84)
- Resolved: both High items (hidden content, 16px H1), counters at 0, app H1 hierarchy and the sticky CTA/tab bar spacing.
- Improved but not resolved: tap targets (breadcrumb/TOC 19px -> 40px, buttons 36px -> 44px, but nav, inline and disclaimer links remain under 44px).
- Unchanged: small disclaimer link (57x16), small muted text, carousel cue.
- New small issue: 1.5s blank flash on mobile before the stagger fallback fires.
