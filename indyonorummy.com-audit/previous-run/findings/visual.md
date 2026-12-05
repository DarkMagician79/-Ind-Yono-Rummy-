# Visual / Mobile Audit: indyonorummy.com (2026-12-02)

Score: 72/100

Screenshots: d:\IndYonorummy\indyonorummy.com-audit\screenshots\ ({home,app,apps,guide}-{desktop,mobile}-{fold,full}.png). Desktop 1366x900, mobile 390x844.

## Findings

### High
1. Content hidden until scroll (.stagger / anim-scale-in). Evidence: home-mobile-full.png shows "In-depth profiles" and "Guides" sections as empty gaps of about 500px each. On mobile the hero logo grid (.anim-scale-in) has opacity 0 after 2s with no scroll, even though it is partly in the viewport. On the desktop home page 10 `.stagger > *` children are at opacity<0.5 (app-item cards, guide cards). Googlebot's tall-viewport render may trigger the IntersectionObserver, but this is not guaranteed. Fix: make the hidden state opt-in (`html.js .stagger > *{opacity:0}`), add `@media (prefers-reduced-motion)` and `<noscript>` overrides, and animate with transform only (or add a 1-2s fallback timeout that reveals everything). Never gate the hero grid on scroll.
2. The H1 is 16px, the same size as body text, with colour #F5EFE0 (home-desktop-fold.png, home-mobile-fold.png). The hero reads as a body paragraph with no hierarchy, and the eyebrow, H1 and lede blend together. Fix: set H1 to about 32-44px (clamp(2rem,5vw,3rem)) with display serif. Check that Tailwind preflight and the heading class are not being overridden.

### Medium
3. Tap targets under 44px (WCAG 2.5.5 / Google guidance of 48px). Mobile home has 27 targets below 44px, including the 36x36 "Download X" icon buttons in app lists (home, apps), 36px-high filter chips and sort select on /apps/ (90 small targets), and breadcrumb and TOC links at about 19-20px high (guide-mobile-fold.png, app-mobile-fold.png). Fix: set min-height 44-48px or add padding on icon buttons, chips and TOC links, and raise the breadcrumb hit area.
4. Mobile hero logo row bleeds off the right edge (the carousel on home-mobile-fold.png). It is intentional horizontal scroll with no overflow at document level (scrollWidth 390 = clientWidth, pass), but there is no visual cue other than the cropped icon. This is fine as a design choice. On /apps/ the `.chip` row also overflows its container by design.
5. Sticky download bar and bottom tab bar (app-mobile-fold.png): the download bar spans y731-788 and the tab bar y787-844, a 1px overlap. They are visually stacked correctly, but together they consume 113px of the 844px viewport (13%). Fix: add padding-bottom to body of at least 120px so the footer is not hidden, and consider merging the CTA into the page header on small phones, or hiding the tab bar on profile pages.
6. The mobile header uses about 200px (disclaimer strip, logo and menu, full-width search) before the hero. The H1 and primary CTA ("Browse all 62 apps") still land above the fold at y≈390 (pass). The /yono-rummy/ "Get the App" CTA is visible at y≈390 (pass).

### Low
7. Disclaimer link in the top strip is 57x16px, which is small.
8. Small muted text (for example "apps listed", "Website confirmed" sublabels, stat labels) is grey on dark green, and looks lower than 4.5:1 in the screenshots. Run a contrast check on the muted-grey token; the gold CTA text (#040906 on #FFD56B to #F0AA2A) is about 11:1 (pass).
9. Desktop home hero has an unused band of about 80px above the copy, and the H1 area is vertically centred against the logo grid. This is acceptable once the H1 is enlarged.

## Passes
- No horizontal document overflow on any page at either viewport (scrollWidth equals clientWidth).
- Viewport meta is present. Base font is 16px.
- /yono-rummy/, /apps/ and the guide have no opacity-0 content (opacity0 = 0).
- Primary CTA is above the fold on the home and profile pages on mobile and desktop.
- Tab bar is hidden on desktop (display:none) and appears only on mobile.

## Notes
- The profile CTA links to an external domain with a referral code (yonorummy065.com/?code=...). This is outside visual scope but relevant to the "Download available" claims and any rel attribute (sponsored/nofollow).
