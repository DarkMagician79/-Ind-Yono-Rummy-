# Metadata master audit: all 62 app profiles (revision 2)

**Date:** 1 December 2026 · **Status:** proposals for owner review. Nothing has been applied to the site, committed or deployed.

## Method
- **Keyword research:** Google Autocomplete (India, `hl=en&gl=in`). Each app name was queried on its own and with the modifiers *apk, game, download, login, app*, giving **372 queries** in total. Raw results are in `scripts/autocomplete-extended-2026-12-01.json`.
- **No search volumes** are given. Autocomplete shows that a phrase is searched, not how often. Suggestion order is the only relative signal.
- **Intent classes** (assigned to each suggestion after removing the app name): *navigational* (the name alone, or with app/game), *download* (apk, version, iOS, link…), *login*, *informational* (what, which, list, rules, website…), *money-promo* (promo, bonus, cash, withdrawal, rewards…) and *noise* (the suggestion does not contain the app name).
- **What gets targeted:** navigational, download, login and informational keywords. Money-promo keywords are recorded in the sheet but not targeted. Noise is dropped.
- **Writing rules:** each title starts with the app name, is 60 characters or fewer, and renders without the site suffix. Each description is 120–160 characters. Titles and descriptions are unique, contain no legal wording, no offer claims and no promise of a download. Each app has a distinct click hook drawn from its own autocomplete data.

## Summary
| | |
|---|---|
| Apps audited | **62** (A 6 · B 23 · C 16 · D 12 · E 5) |
| Autocomplete suggestions collected | 711: download 448 · navigational 90 · noise 90 · login 40 · money-promo 27 · informational 16 |
| Apps with no suggestions | 5 (Boss Rummy, 789 Jackpots, Saga Slots, Yn 777, Rummy77). The primary keyword for these is the exact name. |
| Current titles using "Unverified App Listing" | 0 |
| Proposals failing automated checks | **0** |
| Currently indexed profiles | 60. The other 2 are noindex until researched, so their new metadata will not reach Google until they are indexed. |

## Cannibalisation map and resolutions
| Cluster | Profiles | Resolution |
|---|---|---|
| "777" names | Yono 777, Yn 777, svip-777, Jaiho 777, spin-777, 777-game, Hindi 777 | Each page targets its full name ("yono 777", "jaiho 777 apk"...). Only /apps/777-game/ uses the bare "777 game". Yn 777 deliberately compares itself with Yono 777 and links to it. |
| "101" names | 101Z, Spin 101, Bingo 101, Spin Gold, Spin Winner, Spin Crush | Autocomplete links them ("spin gold 101 apk", "bingo 101 z apk", "spin crush 101"). Each title uses its own name, and Spin 101 carries the "101 family" section with cross-links. |
| "789" names | 789 Jackpots, 101Z, IND Bingo | The suggestions "101z apk 789" and "ind bingo 789 apk" exist. 789 Jackpots owns the "789" topic and links out. |
| VIP names | Yono VIP, VIP Rummy, Neta VIP, svip-777 | Yono VIP targets "yono vip app"; VIP Rummy targets "vip rummy"; Neta VIP targets "neta vip app". Each pair cross-links. |
| Winner names | Spin Winner, Slots Winner | Slots Winner's hook is the disambiguation from Spin Winner. |
| INR / IND / Club names | Club INR, IND Club, INR Rummy, IND Rummy, IND Slots, IND Bingo | Autocomplete mixes "inr club" with "club inr" and "indian club" with "ind club". Each page names its counterpart. |
| Generic rummy terms | IND Rummy, INR Rummy, OK Rummy, Game Rummy, WINRUMMY | Do NOT target "indian rummy", "rummy rules", "rupee rummy" or "win rummy" on these profiles. Those belong to guides. Titles lead with the exact app name. |
| Yono Rummy vs WINRUMMY | Yono Rummy, WINRUMMY | The suggestion "winrummy" also returns "yono rummy". Only /apps/yono-rummy/ targets "yono rummy". |
| All-games terms | yono-all-games, Yono Games | /apps/ (the directory) owns "all yono games list". Yono All Games targets "yono all games apk", and Yono Games targets "yono games". |
| Jaiho family | Jaiho Rummy, Jaiho Spin, Jaiho Slots, Jaiho 777, Jaiho Win, Jaiho Arcade, Jaiho 91 | Each title names a distinct Jaiho product. Jaiho Rummy and Jaiho Slots carry the family overview, to avoid seven near-identical pages. |
| Rummy Zip lookalikes | Rummy Zip, Top Rummy, VIP Rummy | The suggestions for "rummy zip" drift to "rummy top" and "rummy vip". Rummy Zip's hook is the disambiguation. |

Overlaps detected automatically (a suggestion for one app contains another app's name):
- **Bingo 101**: "bingo 101 z apk 2022" → 101Z
- **Slots Winner**: "slots winner yono games apk" → Yono Games
- **123 Rummy**: "123 rummy yono games" → Yono Games
- **VIP Rummy**: "vip rummy yono games apk" → Yono Games
- **WINRUMMY**: "yono rummy" → Yono Rummy
- **Spin 101**: "spin 101 z apk" → 101Z
- **Spin Lucky**: "spin crush lucky download" → Spin Crush
- **Rummy Ludo**: "rummy ludo yono games list" → Yono Games

## Implementation plan after approval (not done)
1. Add an optional `seo` field (title, description, primaryKeyword, secondaryKeywords) to the app schema, and use it in `[slug].astro` with the current text as fallback. Add a `brandSuffix={false}` option to Base.
2. Add a short "What people search for" block to each profile, built from its targeted keywords, so that every hook in the metadata is answered on the page.
3. Write the sections listed under **Needs on page**, and do the store checks marked there. Love Rummy's "maharashtra gov in" hook must be researched before it is published.
4. Extend `npm run qa` with the same length, uniqueness, legal-wording and offer-wording checks.

## A. Priority: Yono-branded apps (6)

| App | Proposed title | Chars | Primary keyword | Dominant intent | Checks |
|---|---|---|---|---|---|
| [Yono Rummy](#yono-rummy) | Yono Rummy App & Game: 3 Versions Compared (2026) | 49 | yono rummy | navigational | pass |
| [Yono Slots](#yono-slots) | Yono Slots Game APK vs SBI YONO: What It Really Is | 50 | yono slots | download | pass |
| [Yono 777](#yono-777) | Yono 777 APK: Old Version, Indian APK & Who Publishes It | 56 | yono 777 | download | pass |
| [Yono VIP](#yono-vip) | Yono VIP App APK: Old vs Latest Version, Facts Checked | 54 | yono vip app | download | pass |
| [Yono Arcade](#yono-arcade) | Yono Arcade APK: Plus, Old Versions, Updates & Login | 52 | yono arcade apk | download | pass |
| [Yono Games](#yono-games) | Yono Games APK: Who Runs It & Which Country? (2026) | 51 | yono games | download | pass |

### <a id="yono-rummy"></a>Yono Rummy
| Field | Value |
|---|---|
| Profile | `/apps/yono-rummy/` · site-confirmed · indexed |
| Current title | Yono Rummy App & Game: 3 Versions Compared (2026) |
| **Proposed title** | **Yono Rummy App & Game: 3 Versions Compared (2026)** (49) |
| Current description | "Yono Rummy" is used by one APK and two separate Google Play games. Compare their developers, game rules, real-money status and user complaints in one place. |
| **Proposed description** | **"Yono Rummy" is used by one APK and two separate Google Play games. Compare their developers, game rules, real-money status and user complaints in one place.** (157) |
| Primary keyword | yono rummy |
| Secondary cluster | yono rummy game, yono rummy game logo, yono rummy app old, yono rummy app |
| Long-tail | yono rummy download all list apk, yono rummy app all games download apk, yono rummy app all aap |
| Search intent | Dominant: **navigational**. Mix: navigational 4, download 3 |
| CTR hook | 3 versions compared |
| Promotional wording | None. The store listing(s) state no real money or cash rewards; the hook "3 versions compared" is used instead. |
| Keyword evidence | yono rummy game *(navigational)* · yono rummy game logo *(navigational)* · yono rummy download all list apk *(download)* · yono rummy app all games download apk *(download)* · yono rummy app old *(download)* · yono rummy app all aap *(navigational)* · yono rummy app *(navigational)* |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="yono-slots"></a>Yono Slots
| Field | Value |
|---|---|
| Profile | `/apps/yono-slots/` · site-confirmed · indexed |
| Current title | Yono Slots Game APK vs SBI YONO: What It Really Is |
| **Proposed title** | **Yono Slots Game APK vs SBI YONO: What It Really Is** (50) |
| Current description | Yono Slots is a slot game APK with no known link to SBI's YONO banking app. See what is known about Yono Slots, its publisher and where the APK comes from. |
| **Proposed description** | **Yono Slots is a slot game APK with no known link to SBI's YONO banking app. See what is known about Yono Slots, its publisher and where the APK comes from.** (155) |
| Primary keyword | yono slots |
| Secondary cluster | (exact name only) |
| Long-tail | yono slots download game apk |
| Search intent | Dominant: **download**. Mix: download 1, noise 3 |
| CTR hook | SBI YONO confusion |
| Promotional wording | None. No verified offer exists; the hook "SBI YONO confusion" is used instead. |
| Keyword evidence | yono slots download game apk *(download)* · is yono sbi free *(noise)* · is yono app free *(noise)* · function of yono sbi *(noise)* |
| Overlaps | none detected |
| Needs on page | Link to the Yono vs SBI YONO guide |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="yono-777"></a>Yono 777
| Field | Value |
|---|---|
| Profile | `/apps/yono-777/` · site-confirmed · indexed |
| Current title | Yono 777 APK: Old Version, Indian APK & Who Publishes It |
| **Proposed title** | **Yono 777 APK: Old Version, Indian APK & Who Publishes It** (56) |
| Current description | Searching for the Yono 777 APK, an old version or the "Indian APK"? See what is known about who publishes Yono 777 and why old APK files carry extra risk. |
| **Proposed description** | **Searching for the Yono 777 APK, an old version or the "Indian APK"? See what is known about who publishes Yono 777 and why old APK files carry extra risk.** (154) |
| Primary keyword | yono 777 |
| Secondary cluster | yono 777 old apk |
| Long-tail | yono 777 indian apk download, yono 777 apk old version download |
| Search intent | Dominant: **download**. Mix: download 3 |
| CTR hook | old version / Indian APK |
| Promotional wording | None. No verified offer exists; the hook "old version / Indian APK" is used instead. |
| Keyword evidence | yono 777 old apk *(download)* · yono 777 indian apk download *(download)* · yono 777 apk old version download *(download)* |
| Overlaps | none detected |
| Needs on page | Section: old APK versions and their risks |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="yono-vip"></a>Yono VIP
| Field | Value |
|---|---|
| Profile | `/apps/yono-vip/` · site-confirmed · indexed |
| Current title | Yono VIP App APK: Old vs Latest Version, Facts Checked |
| **Proposed title** | **Yono VIP App APK: Old vs Latest Version, Facts Checked** (54) |
| Current description | Yono VIP is searched as an APK in old and latest versions. Check what is known about the Yono VIP app, who runs it, and what to verify before installing it. |
| **Proposed description** | **Yono VIP is searched as an APK in old and latest versions. Check what is known about the Yono VIP app, who runs it, and what to verify before installing it.** (156) |
| Primary keyword | yono vip app |
| Secondary cluster | (exact name only) |
| Long-tail | yono vip app apk old version, yono vip app apk download old version, yono vip app apk latest version, yono vip app apk 2022 |
| Search intent | Dominant: **download**. Mix: download 4 |
| CTR hook | old vs latest version |
| Promotional wording | None. No verified offer exists; the hook "old vs latest version" is used instead. |
| Keyword evidence | yono vip app apk old version *(download)* · yono vip app apk download old version *(download)* · yono vip app apk latest version *(download)* · yono vip app apk 2022 *(download)* |
| Overlaps | none detected |
| Needs on page | Section: old vs latest versions |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="yono-arcade"></a>Yono Arcade
| Field | Value |
|---|---|
| Profile | `/apps/yono-arcade/` · site-confirmed · indexed |
| Current title | Yono Arcade APK: Plus, Old Versions, Updates & Login |
| **Proposed title** | **Yono Arcade APK: Plus, Old Versions, Updates & Login** (52) |
| Current description | Yono Arcade is searched as a Plus APK, in old versions, as updates and for login. Learn what is verified about Yono Arcade and how to judge any APK update file. |
| **Proposed description** | **Yono Arcade is searched as a Plus APK, in old versions, as updates and for login. Learn what is verified about Yono Arcade and how to judge any APK update file.** (160) |
| Primary keyword | yono arcade apk |
| Secondary cluster | yono arcade plus apk, yono arcade apk update, yono arcade old versions, yono arcade apk login, yono arcade apk game |
| Long-tail | yono arcade games apk old version, yono arcade all apk list, yono arcade apk download latest version, yono arcade apk update latest version, yono arcade apk old version, yono arcade apk download all |
| Search intent | Dominant: **download**. Mix: download 28, login 2, navigational 7, noise 3 |
| CTR hook | Plus / old versions / updates |
| Promotional wording | None. No verified offer exists; the hook "Plus / old versions / updates" is used instead. |
| Keyword evidence | yono arcade plus apk *(download)* · yono arcade games apk old version *(download)* · yono arcade apk update *(download)* · yono arcade old versions *(download)* · yono arcade all apk list *(download)* · yono arcade apk download latest version *(download)* · yono arcade apk update latest version *(download)* · yono arcade apk login *(login)* · yono arcade apk game *(download)* · yono arcade apk all *(download)* |
| Overlaps | none detected |
| Needs on page | Section: unofficial updates, Plus editions and old versions |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="yono-games"></a>Yono Games
| Field | Value |
|---|---|
| Profile | `/apps/yono-games/` · site-confirmed · indexed |
| Current title | Yono Games APK: Who Runs It & Which Country? (2026) |
| **Proposed title** | **Yono Games APK: Who Runs It & Which Country? (2026)** (51) |
| Current description | Who is behind Yono Games, and which country is it from? What we could and couldn't trace about the operator, the APK, Google Play results and user complaints. |
| **Proposed description** | **Who is behind Yono Games, and which country is it from? What we could and couldn't trace about the operator, the APK, Google Play results and user complaints.** (158) |
| Primary keyword | yono games |
| Secondary cluster | yono games apk, yono games google, yono games which country, yono games apk old, yono games apk store |
| Long-tail | yono games apk download all, yono games apk download apkpure |
| Search intent | Dominant: **download**. Mix: download 5, informational 2 |
| CTR hook | which country |
| Promotional wording | None. No verified offer exists; the hook "which country" is used instead. |
| Keyword evidence | yono games apk *(download)* · yono games google *(informational)* · yono games which country *(informational)* · yono games apk old *(download)* · yono games apk store *(download)* · yono games apk download all *(download)* · yono games apk download apkpure *(download)* |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

## B. Rummy apps (23)

| App | Proposed title | Chars | Primary keyword | Dominant intent | Checks |
|---|---|---|---|---|---|
| [Boss Rummy](#boss-rummy) | Boss Rummy App: Google Play Namesake vs Yono Listing | 52 | boss rummy | navigational (no suggestions; brand lookup assumed) | pass |
| [Jaiho Rummy](#jaiho-rummy) | Jaiho Rummy APK: Part of the Jaiho App Family Explained | 55 | jaiho rummy | download | pass |
| [Spin Rummy](#spin-rummy) | Spin Rummy APK: The 'New Yono Game' People Search For | 53 | spin rummy | download | pass |
| [Game Rummy](#game-rummy) | Game Rummy APK: Free Download Claims & Old Versions | 51 | game rummy | download | pass |
| [Max Rummy](#max-rummy) | Max Rummy Game: What's Known About the New Yono App | 51 | max rummy | download | pass |
| [Top Rummy](#top-rummy) | Top Rummy APK: Gift Codes & Monthly Treasure Explained | 54 | top rummy apk | download | pass |
| [Joy Rummy](#joy-rummy) | Joy Rummy App & Website: Who Runs Joy Rummy? | 44 | joy rummy | informational | pass |
| [123 Rummy](#123-rummy) | 123 Rummy Yono Game: APK Versions & Who Publishes It | 52 | 123 rummy | download | pass |
| [VIP Rummy](#vip-rummy) | VIP Rummy APK: New Yono Game on Android & iOS | 45 | vip rummy | download | pass |
| [Cash Rummy](#cash-rummy) | Cash Rummy Yono Game APK: Versions & 666 Variant | 48 | cash rummy | download | pass |
| [ABC Rummy](#abc-rummy) | ABC Rummy App: Is It the Original Game? 2026 Check | 50 | abc rummy | download | pass |
| [Gogo Rummy](#gogo-rummy) | Gogo Rummy Games Login: What's Known About Gogo Rummy | 53 | gogo rummy | login | pass |
| [Hi Rummy](#hi-rummy) | Hi Rummy APK: Is It on Google Play? Latest Version Facts | 56 | hi rummy apk | download | pass |
| [IND Rummy](#ind-rummy) | IND Rummy App: Not the Same as the Indian Rummy Game | 52 | ind rummy app | navigational (no suggestions; brand lookup assumed) | pass |
| [INR Rummy](#inr-rummy) | INR Rummy Game 777: What the App Is & Who Runs It | 49 | inr rummy | navigational | pass |
| [Love Rummy](#love-rummy) | Love Rummy Game: 'Maharashtra gov' Searches & App Facts | 55 | love rummy game | download | pass |
| [OK Rummy](#ok-rummy) | OK Rummy Rules or OK Rummy App: Which Are You After? | 52 | ok rummy | download | pass |
| [Rumble Rummy](#rumble-rummy) | Rumble Rummy Game Online: Login & App Facts | 43 | rumble rummy | navigational | pass |
| [Rummy Zip](#rummy-zip) | Rummy Zip App: Top Rummy, VIP Rummy & Lookalike Names | 53 | rummy zip | navigational | pass |
| [Rummy77](#rummy77) | Rummy77 App: Who Runs It? Publisher & Source Check | 50 | rummy77 | navigational (no suggestions; brand lookup assumed) | pass |
| [Rummy 888](#rummy-888) | Rummy 888 Download for Android: Play Store or APK? | 50 | rummy 888 | download | pass |
| [WINRUMMY](#winrummy) | WINRUMMY App: Is It Win Rummy, Yono Rummy or Neither? | 53 | winrummy | navigational (no suggestions; brand lookup assumed) | pass |
| [Money Rummy](#money-rummy) | Money Rummy Game: 'All' Version & Withdrawal Searches | 53 | money rummy | navigational | pass |

### <a id="boss-rummy"></a>Boss Rummy
| Field | Value |
|---|---|
| Profile | `/apps/boss-rummy/` · site-confirmed · indexed |
| Current title | Boss Rummy App: Google Play Namesake vs Yono Listing |
| **Proposed title** | **Boss Rummy App: Google Play Namesake vs Yono Listing** (52) |
| Current description | A Google Play app titled Boss Rummy is published by DAYALA TECH ENTERPRISES. See how it compares with the Boss Rummy on Yono app lists and what is unconfirmed. |
| **Proposed description** | **A Google Play app titled Boss Rummy is published by DAYALA TECH ENTERPRISES. See how it compares with the Boss Rummy on Yono app lists and what is unconfirmed.** (159) |
| Primary keyword | boss rummy |
| Secondary cluster | (exact name only) |
| Long-tail | none found |
| Search intent | Dominant: **navigational (no suggestions; brand lookup assumed)**. Mix: n/a |
| CTR hook | Play Store namesake |
| Promotional wording | None. No verified offer exists; the hook "Play Store namesake" is used instead. |
| Keyword evidence | no suggestions returned for any of the 6 queries |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="jaiho-rummy"></a>Jaiho Rummy
| Field | Value |
|---|---|
| Profile | `/apps/jaiho-rummy/` · site-confirmed · indexed |
| Current title | Jaiho Rummy APK: Part of the Jaiho App Family Explained |
| **Proposed title** | **Jaiho Rummy APK: Part of the Jaiho App Family Explained** (55) |
| Current description | Jaiho Rummy sits alongside Jaiho 777, Jaiho Spin and other Jaiho titles. See what is known about the Jaiho Rummy APK and what we could trace about the name. |
| **Proposed description** | **Jaiho Rummy sits alongside Jaiho 777, Jaiho Spin and other Jaiho titles. See what is known about the Jaiho Rummy APK and what we could trace about the name.** (156) |
| Primary keyword | jaiho rummy |
| Secondary cluster | jaiho rummy apk 2022 |
| Long-tail | none found |
| Search intent | Dominant: **download**. Mix: download 1 |
| CTR hook | Jaiho app family |
| Promotional wording | None. No verified offer exists; the hook "Jaiho app family" is used instead. |
| Keyword evidence | jaiho rummy apk 2022 *(download)* |
| Overlaps | none detected |
| Needs on page | Section: the Jaiho family, cross-linking the Jaiho profiles |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="spin-rummy"></a>Spin Rummy
| Field | Value |
|---|---|
| Profile | `/apps/spin-rummy/` · site-confirmed · indexed |
| Current title | Spin Rummy APK: The 'New Yono Game' People Search For |
| **Proposed title** | **Spin Rummy APK: The 'New Yono Game' People Search For** (53) |
| Current description | Spin Rummy is searched as a new Yono game, both as an APK and online. See what is verified about Spin Rummy, its publisher and the latest-version APK claims. |
| **Proposed description** | **Spin Rummy is searched as a new Yono game, both as an APK and online. See what is verified about Spin Rummy, its publisher and the latest-version APK claims.** (157) |
| Primary keyword | spin rummy |
| Secondary cluster | spin rummy games online, spin rummy apk yono, spin rummy yono online, spin rummy new yono, spin rummy apk new |
| Long-tail | spin rummy all yono game, spin rummy apk yono game, spin rummy new yono game, spin rummy apk download latest version, spin rummy apk download for android, spin rummy apk yono download |
| Search intent | Dominant: **download**. Mix: navigational 8, download 22, login 2, money-promo 1 |
| CTR hook | the 'new Yono game' |
| Promotional wording | None. No verified offer exists; the hook "the 'new Yono game'" is used instead. |
| Keyword evidence | spin rummy games online *(navigational)* · spin rummy apk yono *(download)* · spin rummy yono online *(navigational)* · spin rummy all yono game *(navigational)* · spin rummy apk yono game *(download)* · spin rummy new yono game *(download)* · spin rummy new yono *(download)* · spin rummy apk download latest version *(download)* · spin rummy apk new *(download)* · spin rummy apk download for android *(download)* |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="game-rummy"></a>Game Rummy
| Field | Value |
|---|---|
| Profile | `/apps/game-rummy/` · site-confirmed · indexed |
| Current title | Game Rummy APK: Free Download Claims & Old Versions |
| **Proposed title** | **Game Rummy APK: Free Download Claims & Old Versions** (51) |
| Current description | Game Rummy is searched for free and old-version APKs. Learn what is verified about the Game Rummy app on Yono lists and how it differs from classic rummy games. |
| **Proposed description** | **Game Rummy is searched for free and old-version APKs. Learn what is verified about the Game Rummy app on Yono lists and how it differs from classic rummy games.** (160) |
| Primary keyword | game rummy |
| Secondary cluster | game rummy apk, game rummy download, game rummy free, game rummy apk 2022, game rummy game yono |
| Long-tail | game rummy apk old version, game rummy apk download 2022, what is a rummy in the game rummy, game rummy download for android, game rummy app download old version |
| Search intent | Dominant: **download**. Mix: download 7, navigational 2, informational 1, noise 3 |
| CTR hook | free / old version |
| Promotional wording | None. No verified offer exists; the hook "free / old version" is used instead. |
| Keyword evidence | game rummy apk *(download)* · game rummy download *(download)* · game rummy apk old version *(download)* · game rummy free *(navigational)* · game rummy apk download 2022 *(download)* · game rummy apk 2022 *(download)* · what is a rummy in the game rummy *(informational)* · what is a rummy game *(noise)* · game rummy game yono *(navigational)* · game rummy download for android *(download)* |
| Overlaps | none detected |
| Needs on page | Section: old APK versions; Link to the rummy rules guide |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="max-rummy"></a>Max Rummy
| Field | Value |
|---|---|
| Profile | `/apps/max-rummy/` · site-confirmed · indexed |
| Current title | Max Rummy Game: What's Known About the New Yono App |
| **Proposed title** | **Max Rummy Game: What's Known About the New Yono App** (51) |
| Current description | Max Rummy is searched as a new rummy game on Yono app lists. See what is verified about Max Rummy, who publishes it, and what to check before installing. |
| **Proposed description** | **Max Rummy is searched as a new rummy game on Yono app lists. See what is verified about Max Rummy, who publishes it, and what to check before installing.** (153) |
| Primary keyword | max rummy |
| Secondary cluster | max rummy game new |
| Long-tail | none found |
| Search intent | Dominant: **download**. Mix: download 1 |
| CTR hook | new game |
| Promotional wording | None. No verified offer exists; the hook "new game" is used instead. |
| Keyword evidence | max rummy game new *(download)* |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="top-rummy"></a>Top Rummy
| Field | Value |
|---|---|
| Profile | `/apps/top-rummy/` · site-confirmed · indexed |
| Current title | Top Rummy APK: Gift Codes & Monthly Treasure Explained |
| **Proposed title** | **Top Rummy APK: Gift Codes & Monthly Treasure Explained** (54) |
| Current description | Top Rummy is searched for gift codes and "monthly treasure" rewards. What these reward schemes usually involve, and what we could verify about Top Rummy. |
| **Proposed description** | **Top Rummy is searched for gift codes and "monthly treasure" rewards. What these reward schemes usually involve, and what we could verify about Top Rummy.** (153) |
| Primary keyword | top rummy apk |
| Secondary cluster | top rummy apk |
| Long-tail | top rummy apk download apkpure latest version |
| Search intent | Dominant: **download**. Mix: download 2, money-promo 2 |
| CTR hook | gift codes / monthly treasure |
| Promotional wording | None. No verified offer exists; the hook "gift codes / monthly treasure" is used instead. |
| Keyword evidence | top rummy apk *(download)* · top rummy monthly treasure *(money-promo)* · top rummy mega gift code *(money-promo)* · top rummy apk download apkpure latest version *(download)* |
| Overlaps | none detected |
| Needs on page | Section: reward and gift-code schemes (no codes published) |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="joy-rummy"></a>Joy Rummy
| Field | Value |
|---|---|
| Profile | `/apps/joy-rummy/` · site-confirmed · indexed |
| Current title | Joy Rummy App & Website: Who Runs Joy Rummy? |
| **Proposed title** | **Joy Rummy App & Website: Who Runs Joy Rummy?** (44) |
| Current description | Joy Rummy is searched by app name and by website address. See what we could verify about who runs Joy Rummy, where the app comes from and how to check it. |
| **Proposed description** | **Joy Rummy is searched by app name and by website address. See what we could verify about who runs Joy Rummy, where the app comes from and how to check it.** (154) |
| Primary keyword | joy rummy |
| Secondary cluster | joy rummy.in |
| Long-tail | none found |
| Search intent | Dominant: **informational**. Mix: informational 1 |
| CTR hook | app vs website |
| Promotional wording | None. No verified offer exists; the hook "app vs website" is used instead. |
| Keyword evidence | joy rummy.in *(informational)* |
| Overlaps | none detected |
| Needs on page | Research the website seen in searches |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="123-rummy"></a>123 Rummy
| Field | Value |
|---|---|
| Profile | `/apps/123-rummy/` · site-confirmed · indexed |
| Current title | 123 Rummy Yono Game: APK Versions & Who Publishes It |
| **Proposed title** | **123 Rummy Yono Game: APK Versions & Who Publishes It** (52) |
| Current description | 123 Rummy is searched as a Yono game in new and old APK versions. Check what is verified about the 123 Rummy app, its publisher and its download sources. |
| **Proposed description** | **123 Rummy is searched as a Yono game in new and old APK versions. Check what is verified about the 123 Rummy app, its publisher and its download sources.** (153) |
| Primary keyword | 123 rummy |
| Secondary cluster | 123 rummy yono games, 123 rummy apk yono, 123 rummy yono app, 123 rummy yono download, 123 rummy apk game |
| Long-tail | 123 rummy yono apk download, 123 rummy yono app download, 123 rummy new game download, 123 rummy apk yono game, 123 rummy yono game download, 123 rummy apk download old version |
| Search intent | Dominant: **download**. Mix: navigational 7, download 30, money-promo 2, noise 5, login 1 |
| CTR hook | Yono game, APK versions |
| Promotional wording | None. No verified offer exists; the hook "Yono game, APK versions" is used instead. |
| Keyword evidence | 123 rummy yono games *(navigational)* · 123 rummy apk yono *(download)* · 123 rummy yono app *(navigational)* · 123 rummy yono download *(download)* · 123 rummy yono apk download *(download)* · 123 rummy yono app download *(download)* · 123 rummy new game download *(download)* · 123 rummy apk yono game *(download)* · 123 rummy yono game download *(download)* · 123 rummy apk download old version *(download)* |
| Overlaps | "123 rummy yono games" → Yono Games |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="vip-rummy"></a>VIP Rummy
| Field | Value |
|---|---|
| Profile | `/apps/vip-rummy/` · site-confirmed · indexed |
| Current title | VIP Rummy APK: New Yono Game on Android & iOS |
| **Proposed title** | **VIP Rummy APK: New Yono Game on Android & iOS** (45) |
| Current description | VIP Rummy is searched as a new Yono game for Android and iOS. See what is known about the VIP Rummy app, its publisher, and how it differs from Yono VIP. |
| **Proposed description** | **VIP Rummy is searched as a new Yono game for Android and iOS. See what is known about the VIP Rummy app, its publisher, and how it differs from Yono VIP.** (153) |
| Primary keyword | vip rummy |
| Secondary cluster | vip rummy game, vip rummy download yono, vip rummy new apk, vip rummy new yono, vip rummy game link |
| Long-tail | vip rummy apk yono download, vip rummy new yono game, vip rummy new apk download, vip rummy apk download 2026, vip rummy yono games apk, vip rummy apk yono game |
| Search intent | Dominant: **download**. Mix: navigational 3, download 28, money-promo 1, informational 1, login 1 |
| CTR hook | vs Yono VIP |
| Promotional wording | None. No verified offer exists; the hook "vs Yono VIP" is used instead. |
| Keyword evidence | vip rummy game *(navigational)* · vip rummy download yono *(download)* · vip rummy new apk *(download)* · vip rummy new yono *(download)* · vip rummy apk yono download *(download)* · vip rummy new yono game *(download)* · vip rummy new apk download *(download)* · vip rummy apk download 2026 *(download)* · vip rummy yono games apk *(download)* · vip rummy apk yono game *(download)* |
| Overlaps | "vip rummy yono games apk" → Yono Games |
| Needs on page | Cross-link to Yono VIP |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="cash-rummy"></a>Cash Rummy
| Field | Value |
|---|---|
| Profile | `/apps/cash-rummy/` · site-confirmed · indexed |
| Current title | Cash Rummy Yono Game APK: Versions & 666 Variant |
| **Proposed title** | **Cash Rummy Yono Game APK: Versions & 666 Variant** (48) |
| Current description | Cash Rummy is searched as a new Yono game, an APK and a "666" variant. See what is verified about Cash Rummy, who publishes it, and which version is which. |
| **Proposed description** | **Cash Rummy is searched as a new Yono game, an APK and a "666" variant. See what is verified about Cash Rummy, who publishes it, and which version is which.** (155) |
| Primary keyword | cash rummy |
| Secondary cluster | cash rummy games, cash rummy new game, cash rummy apk new, cash rummy all yono, cash rummy 666 |
| Long-tail | cash rummy games apk yono, cash rummy new yono game, cash rummy yono apk download, cash rummy apk download yono, cash rummy apk yono game, cash rummy apk download latest version |
| Search intent | Dominant: **download**. Mix: navigational 7, download 24 |
| CTR hook | versions & 666 variant |
| Promotional wording | None. No verified offer exists; the hook "versions & 666 variant" is used instead. |
| Keyword evidence | cash rummy games *(navigational)* · cash rummy new game *(download)* · cash rummy games apk yono *(download)* · cash rummy new yono game *(download)* · cash rummy apk new *(download)* · cash rummy all yono *(navigational)* · cash rummy 666 *(navigational)* · cash rummy yono apk download *(download)* · cash rummy apk download yono *(download)* · cash rummy apk yono game *(download)* |
| Overlaps | none detected |
| Needs on page | Section: the 666 variant and other versions |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="abc-rummy"></a>ABC Rummy
| Field | Value |
|---|---|
| Profile | `/apps/abc-rummy/` · site-confirmed · indexed |
| Current title | ABC Rummy App: Is It the Original Game? 2026 Check |
| **Proposed title** | **ABC Rummy App: Is It the Original Game? 2026 Check** (50) |
| Current description | ABC Rummy is searched as an app and as the "original" game, with 2026 APK versions. See what is verified about ABC Rummy and how to tell its versions apart. |
| **Proposed description** | **ABC Rummy is searched as an app and as the "original" game, with 2026 APK versions. See what is verified about ABC Rummy and how to tell its versions apart.** (156) |
| Primary keyword | abc rummy |
| Secondary cluster | abc rummy download 2026, abc rummy app, abc rummy game original |
| Long-tail | abc rummy new game 2022, abc rummy apk yono game 2026 latest version, abc rummy download 2022 free download apk, abc rummy app for android |
| Search intent | Dominant: **download**. Mix: download 5, navigational 2 |
| CTR hook | the 'original' game |
| Promotional wording | None. No verified offer exists; the hook "the 'original' game" is used instead. |
| Keyword evidence | abc rummy download 2026 *(download)* · abc rummy app *(navigational)* · abc rummy game original *(navigational)* · abc rummy new game 2022 *(download)* · abc rummy apk yono game 2026 latest version *(download)* · abc rummy download 2022 free download apk *(download)* · abc rummy app for android *(download)* |
| Overlaps | none detected |
| Needs on page | Section: original vs lookalike versions |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="gogo-rummy"></a>Gogo Rummy
| Field | Value |
|---|---|
| Profile | `/apps/gogo-rummy/` · site-confirmed · indexed |
| Current title | Gogo Rummy Games Login: What's Known About Gogo Rummy |
| **Proposed title** | **Gogo Rummy Games Login: What's Known About Gogo Rummy** (53) |
| Current description | Gogo Rummy is mainly searched for its games login. See what is known about the Gogo Rummy app, who runs it, and what to check before entering login details. |
| **Proposed description** | **Gogo Rummy is mainly searched for its games login. See what is known about the Gogo Rummy app, who runs it, and what to check before entering login details.** (156) |
| Primary keyword | gogo rummy |
| Secondary cluster | gogo rummy games login |
| Long-tail | none found |
| Search intent | Dominant: **login**. Mix: login 1 |
| CTR hook | games login |
| Promotional wording | None. No verified offer exists; the hook "games login" is used instead. |
| Keyword evidence | gogo rummy games login *(login)* |
| Overlaps | none detected |
| Needs on page | Section: login safety |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="hi-rummy"></a>Hi Rummy
| Field | Value |
|---|---|
| Profile | `/apps/hi-rummy/` · site-confirmed · indexed |
| Current title | Hi Rummy APK: Is It on Google Play? Latest Version Facts |
| **Proposed title** | **Hi Rummy APK: Is It on Google Play? Latest Version Facts** (56) |
| Current description | Hi Rummy is searched on Google and on APK sites. Find out whether Hi Rummy has an official store listing, who publishes it, and how to spot a genuine version. |
| **Proposed description** | **Hi Rummy is searched on Google and on APK sites. Find out whether Hi Rummy has an official store listing, who publishes it, and how to spot a genuine version.** (158) |
| Primary keyword | hi rummy apk |
| Secondary cluster | hi rummy apk google, hi rummy game google |
| Long-tail | hi rummy apk download apkpure, hi rummy apk game download, hi rummy app download latest version |
| Search intent | Dominant: **download**. Mix: download 4, informational 1 |
| CTR hook | on Google Play or not |
| Promotional wording | None. No verified offer exists; the hook "on Google Play or not" is used instead. |
| Keyword evidence | hi rummy apk google *(download)* · hi rummy apk download apkpure *(download)* · hi rummy apk game download *(download)* · hi rummy game google *(informational)* · hi rummy app download latest version *(download)* |
| Overlaps | none detected |
| Needs on page | Google Play check for Hi Rummy |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="ind-rummy"></a>IND Rummy
| Field | Value |
|---|---|
| Profile | `/apps/ind-rummy/` · site-confirmed · indexed |
| Current title | IND Rummy App: Not the Same as the Indian Rummy Game |
| **Proposed title** | **IND Rummy App: Not the Same as the Indian Rummy Game** (52) |
| Current description | IND Rummy is an app name on Yono lists, easily confused with the classic Indian Rummy card game. See what is known about the IND Rummy app and its publisher. |
| **Proposed description** | **IND Rummy is an app name on Yono lists, easily confused with the classic Indian Rummy card game. See what is known about the IND Rummy app and its publisher.** (157) |
| Primary keyword | ind rummy app |
| Secondary cluster | (exact name only) |
| Long-tail | none found |
| Search intent | Dominant: **navigational (no suggestions; brand lookup assumed)**. Mix: noise 14 |
| CTR hook | not the Indian Rummy card game |
| Promotional wording | None. No verified offer exists; the hook "not the Indian Rummy card game" is used instead. |
| Keyword evidence | indian rummy game *(noise)* · indian rummy apk download old version uptodown *(noise)* · indian rummy apk download link *(noise)* · indian rummy apk 2022 *(noise)* · indian rummy apk download 2026 *(noise)* · indian rummy apk download 2022 *(noise)* · indian rummy apk do *(noise)* · indian rummy game rules *(noise)* · indian rummy game app *(noise)* · indian rummy game offline *(noise)* |
| Overlaps | none detected |
| Needs on page | Disambiguation line; link to the rummy rules guide |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="inr-rummy"></a>INR Rummy
| Field | Value |
|---|---|
| Profile | `/apps/inr-rummy/` · site-confirmed · indexed |
| Current title | INR Rummy Game 777: What the App Is & Who Runs It |
| **Proposed title** | **INR Rummy Game 777: What the App Is & Who Runs It** (49) |
| Current description | INR Rummy is searched as "INR Rummy game 777" and is easily confused with rupee rummy games. See what is known about the INR Rummy app and its publisher. |
| **Proposed description** | **INR Rummy is searched as "INR Rummy game 777" and is easily confused with rupee rummy games. See what is known about the INR Rummy app and its publisher.** (153) |
| Primary keyword | inr rummy |
| Secondary cluster | inr rummy game 777 |
| Long-tail | none found |
| Search intent | Dominant: **navigational**. Mix: navigational 1, noise 4 |
| CTR hook | 'INR Rummy game 777' |
| Promotional wording | None. No verified offer exists; the hook "'INR Rummy game 777'" is used instead. |
| Keyword evidence | inr rummy game 777 *(navigational)* · rupee rummy game *(noise)* · indian rummy online *(noise)* · is rummy legal in india *(noise)* · what is indian rummy *(noise)* |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="love-rummy"></a>Love Rummy
| Field | Value |
|---|---|
| Profile | `/apps/love-rummy/` · site-confirmed · indexed |
| Current title | Love Rummy Game: 'Maharashtra gov' Searches & App Facts |
| **Proposed title** | **Love Rummy Game: 'Maharashtra gov' Searches & App Facts** (55) |
| Current description | Love Rummy is searched with "maharashtra gov in", login and withdrawals. What we found about that link, who runs Love Rummy, and how to check a real website. |
| **Proposed description** | **Love Rummy is searched with "maharashtra gov in", login and withdrawals. What we found about that link, who runs Love Rummy, and how to check a real website.** (157) |
| Primary keyword | love rummy game |
| Secondary cluster | love rummy game, love rummy download 2022 |
| Long-tail | love rummy game maharashtra gov in, love rummy game maharashtra gov in 777, love rummy game maharashtra gov in login, love rummy game maharashtra gov in 777 login, love rummy game maharashtra gov in apk download, love rummy game maharashtra gov in apk |
| Search intent | Dominant: **download**. Mix: navigational 3, login 2, money-promo 3, download 4 |
| CTR hook | 'Maharashtra gov' searches |
| Promotional wording | None. No verified offer exists; the hook "'Maharashtra gov' searches" is used instead. |
| Keyword evidence | love rummy game *(navigational)* · love rummy game maharashtra gov in *(navigational)* · love rummy game maharashtra gov in 777 *(navigational)* · love rummy game maharashtra gov in login *(login)* · love rummy game maharashtra gov in 777 withdrawal *(money-promo)* · love rummy game maharashtra gov in 777 login *(login)* · love rummy game maharashtra gov in apk download *(download)* · love rummy game maharashtra gov in apk *(download)* · love rummy game maharashtra gov in withdrawal *(money-promo)* · love rummy game maharashtra gov in 777 withdrawal online *(money-promo)* |
| Overlaps | none detected |
| Needs on page | Note: no government connection found (checked 1 Dec 2026) |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="ok-rummy"></a>OK Rummy
| Field | Value |
|---|---|
| Profile | `/apps/ok-rummy/` · site-confirmed · indexed |
| Current title | OK Rummy Rules or OK Rummy App: Which Are You After? |
| **Proposed title** | **OK Rummy Rules or OK Rummy App: Which Are You After?** (52) |
| Current description | "OK Rummy" searches mix game rules with an APK and app login. See how the OK Rummy app on Yono lists differs from rummy rules guides, and what is verified. |
| **Proposed description** | **"OK Rummy" searches mix game rules with an APK and app login. See how the OK Rummy app on Yono lists differs from rummy rules guides, and what is verified.** (155) |
| Primary keyword | ok rummy |
| Secondary cluster | ok rummy rules, ok rummy apk login |
| Long-tail | ok rummy rules 2026 download, ok rummy rules 2022 2 player, ok rummy rules 2026 india download, ok rummy rules 2026 download free, ok rummy game you know |
| Search intent | Dominant: **download**. Mix: informational 1, download 4, login 1, noise 3, navigational 1 |
| CTR hook | rules vs app |
| Promotional wording | None. No verified offer exists; the hook "rules vs app" is used instead. |
| Keyword evidence | ok rummy rules *(informational)* · ok rummy rules 2026 download *(download)* · ok rummy rules 2022 2 player *(download)* · ok rummy rules 2026 india download *(download)* · ok rummy rules 2026 download free *(download)* · ok rummy apk login *(login)* · difference between rummy and rummy o *(noise)* · what does rummy mean *(noise)* · difference between rummy and rummy 500 *(noise)* · ok rummy game you know *(navigational)* |
| Overlaps | none detected |
| Needs on page | Disambiguation section; link to the rummy rules guide |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="rumble-rummy"></a>Rumble Rummy
| Field | Value |
|---|---|
| Profile | `/apps/rumble-rummy/` · site-confirmed · indexed |
| Current title | Rumble Rummy Game Online: Login & App Facts |
| **Proposed title** | **Rumble Rummy Game Online: Login & App Facts** (43) |
| Current description | Rumble Rummy is searched as an online game, with login and download queries. See what is verified about Rumble Rummy, who runs it, and what to check first. |
| **Proposed description** | **Rumble Rummy is searched as an online game, with login and download queries. See what is verified about Rumble Rummy, who runs it, and what to check first.** (155) |
| Primary keyword | rumble rummy |
| Secondary cluster | rumble rummy game online |
| Long-tail | rumble rummy game online download, rumble rummy game online login |
| Search intent | Dominant: **navigational**. Mix: navigational 1, download 1, login 1, money-promo 1 |
| CTR hook | online game & login |
| Promotional wording | None. No verified offer exists; the hook "online game & login" is used instead. |
| Keyword evidence | rumble rummy game online *(navigational)* · rumble rummy game online download *(download)* · rumble rummy game online login *(login)* · rumble rummy game online real money *(money-promo)* |
| Overlaps | none detected |
| Needs on page | Section: login safety |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="rummy-zip"></a>Rummy Zip
| Field | Value |
|---|---|
| Profile | `/apps/rummy-zip/` · site-confirmed · indexed |
| Current title | Rummy Zip App: Top Rummy, VIP Rummy & Lookalike Names |
| **Proposed title** | **Rummy Zip App: Top Rummy, VIP Rummy & Lookalike Names** (53) |
| Current description | Searches for Rummy Zip lead to Rummy Top and Rummy VIP too. See what is known about the Rummy Zip app and how to tell it apart from similar rummy app names. |
| **Proposed description** | **Searches for Rummy Zip lead to Rummy Top and Rummy VIP too. See what is known about the Rummy Zip app and how to tell it apart from similar rummy app names.** (156) |
| Primary keyword | rummy zip |
| Secondary cluster | rummy zip up |
| Long-tail | none found |
| Search intent | Dominant: **navigational**. Mix: navigational 1, noise 7 |
| CTR hook | lookalike names |
| Promotional wording | None. No verified offer exists; the hook "lookalike names" is used instead. |
| Keyword evidence | rummy zip up *(navigational)* · rummy top game yono *(noise)* · what is rummy game *(noise)* · rummy vip download apk 2021 *(noise)* · rummy top download game *(noise)* · rummy vip download apk 2022 *(noise)* · rummy vip download apk latest version uptodown *(noise)* · rummy top app info *(noise)* |
| Overlaps | none detected |
| Needs on page | Cross-links to Top Rummy and VIP Rummy |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="rummy77"></a>Rummy77
| Field | Value |
|---|---|
| Profile | `/apps/rummy77/` · site-confirmed · indexed |
| Current title | Rummy77 App: Who Runs It? Publisher & Source Check |
| **Proposed title** | **Rummy77 App: Who Runs It? Publisher & Source Check** (50) |
| Current description | Rummy77 is a rummy app name on Yono-style lists. See what is known about who publishes Rummy77, where it is distributed, and which details remain unconfirmed. |
| **Proposed description** | **Rummy77 is a rummy app name on Yono-style lists. See what is known about who publishes Rummy77, where it is distributed, and which details remain unconfirmed.** (158) |
| Primary keyword | rummy77 |
| Secondary cluster | (exact name only) |
| Long-tail | none found |
| Search intent | Dominant: **navigational (no suggestions; brand lookup assumed)**. Mix: n/a |
| CTR hook | publisher check |
| Promotional wording | None. No verified offer exists; the hook "publisher check" is used instead. |
| Keyword evidence | no suggestions returned for any of the 6 queries |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="rummy-888"></a>Rummy 888
| Field | Value |
|---|---|
| Profile | `/apps/rummy-888/` · site-confirmed · indexed |
| Current title | Rummy 888 Download for Android: Play Store or APK? |
| **Proposed title** | **Rummy 888 Download for Android: Play Store or APK?** (50) |
| Current description | Rummy 888 is searched as a Play Store download for Android and as an APK. Find out where Rummy 888 is actually distributed and who publishes it. |
| **Proposed description** | **Rummy 888 is searched as a Play Store download for Android and as an APK. Find out where Rummy 888 is actually distributed and who publishes it.** (144) |
| Primary keyword | rummy 888 |
| Secondary cluster | (exact name only) |
| Long-tail | rummy 888 game play store download, rummy 888 download for android, rummy 888 download 2022 apk, rummy 888 download for android latest version, rummy 888 download 2022 free, rummy 888 app icon rummy 888 |
| Search intent | Dominant: **download**. Mix: download 5, navigational 1 |
| CTR hook | Play Store or APK |
| Promotional wording | None. No verified offer exists; the hook "Play Store or APK" is used instead. |
| Keyword evidence | rummy 888 game play store download *(download)* · rummy 888 download for android *(download)* · rummy 888 download 2022 apk *(download)* · rummy 888 download for android latest version *(download)* · rummy 888 download 2022 free *(download)* · rummy 888 app icon rummy 888 *(navigational)* |
| Overlaps | none detected |
| Needs on page | Google Play check for Rummy 888 |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="winrummy"></a>WINRUMMY
| Field | Value |
|---|---|
| Profile | `/apps/winrummy/` · site-confirmed · indexed |
| Current title | WINRUMMY App: Is It Win Rummy, Yono Rummy or Neither? |
| **Proposed title** | **WINRUMMY App: Is It Win Rummy, Yono Rummy or Neither?** (53) |
| Current description | WINRUMMY searches often turn into "win rummy" and "Yono Rummy". See what is known about the WINRUMMY app and how it differs from similarly named rummy apps. |
| **Proposed description** | **WINRUMMY searches often turn into "win rummy" and "Yono Rummy". See what is known about the WINRUMMY app and how it differs from similarly named rummy apps.** (156) |
| Primary keyword | winrummy |
| Secondary cluster | (exact name only) |
| Long-tail | none found |
| Search intent | Dominant: **navigational (no suggestions; brand lookup assumed)**. Mix: noise 1 |
| CTR hook | Win Rummy vs Yono Rummy |
| Promotional wording | None. No verified offer exists; the hook "Win Rummy vs Yono Rummy" is used instead. |
| Keyword evidence | yono rummy *(noise)* |
| Overlaps | "yono rummy" → Yono Rummy |
| Needs on page | Cross-link to Yono Rummy |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="money-rummy"></a>Money Rummy
| Field | Value |
|---|---|
| Profile | `/apps/money-rummy/` · site-confirmed · indexed |
| Current title | Money Rummy Game: 'All' Version & Withdrawal Searches |
| **Proposed title** | **Money Rummy Game: 'All' Version & Withdrawal Searches** (53) |
| Current description | Money Rummy is searched for its "all" version and for withdrawals. See what is verified about Money Rummy, who runs it, and where to get help with withdrawals. |
| **Proposed description** | **Money Rummy is searched for its "all" version and for withdrawals. See what is verified about Money Rummy, who runs it, and where to get help with withdrawals.** (159) |
| Primary keyword | money rummy |
| Secondary cluster | money rummy game all |
| Long-tail | none found |
| Search intent | Dominant: **navigational**. Mix: navigational 1, money-promo 1 |
| CTR hook | 'all' version & withdrawals |
| Promotional wording | None. No verified offer exists; the hook "'all' version & withdrawals" is used instead. |
| Keyword evidence | money rummy game all *(navigational)* · money rummy yono all withdrawal *(money-promo)* |
| Overlaps | none detected |
| Needs on page | Link to the fraud-reporting guide |
| Checks | pass |
| Approval | ☐ Pending owner review |

## C. Slots and spin apps (16)

| App | Proposed title | Chars | Primary keyword | Dominant intent | Checks |
|---|---|---|---|---|---|
| [Jaiho Spin](#jaiho-spin) | Jaiho Spin APK Game: Latest Version & iOS Questions | 51 | jaiho spin | download | pass |
| [567 Slots](#567-slots) | 567 Slots APK: Old Versions, iOS & Who Is Behind It | 51 | 567 slots | download | pass |
| [Jaiho Slots](#jaiho-slots) | Jaiho Slots APK: Android Version & the Jaiho App Family | 55 | jaiho slots | download | pass |
| [Spin Winner](#spin-winner) | Spin Winner: Real Cash, Giveaway & Promo Code Searches | 54 | spin winner | download | pass |
| [Spin Gold](#spin-gold) | Spin Gold APK & 'Spin Gold 101': What Each Name Means | 53 | spin gold apk | download | pass |
| [Jaiho 777](#jaiho-777) | Jaiho 777 APK: 2022 Version, iOS & Latest Releases | 50 | jaiho 777 apk | download | pass |
| [Hindi 777](#hindi-777) | Hindi 777 Game App (Not 777 Charlie): Facts Checked | 51 | hindi 777 | money-promo | pass |
| [Saga Slots](#saga-slots) | Saga Slots App: Publisher, Distribution & Open Questions | 56 | saga slots | navigational (no suggestions; brand lookup assumed) | pass |
| [Slots Winner](#slots-winner) | Slots Winner APK: Yono Games Listing vs Spin Winner | 51 | slots winner apk | download | pass |
| [Yn 777](#yn-777) | Yn 777 vs Yono 777: Same App or a Lookalike? | 44 | yn 777 | navigational (no suggestions; brand lookup assumed) | pass |
| [IND Slots](#ind-slots) | IND Slots APK: Versions, Website & Who Runs It | 46 | ind slots apk | download | pass |
| [Spin 101](#spin-101) | Spin 101 APK: Spin 101 Z, Game Versions & Publisher | 51 | spin 101 apk | download | pass |
| [Spin Crush](#spin-crush) | Spin Crush APK: All Version, Promo Code & App Facts | 51 | spin crush apk | download | pass |
| [Jeet Spin](#jeet-spin) | Jeet Spin App APK: Old & Latest Version Facts | 45 | jeet spin apk | download | pass |
| [Spin Lucky](#spin-lucky) | Spin Lucky APK: Lucky Wheel, All Games & Versions | 49 | spin lucky apk | download | pass |
| [Yes Spin](#yes-spin) | Yes Spin APK: 'Real' Version, Old APK & App Facts | 49 | yes spin apk | download | pass |

### <a id="jaiho-spin"></a>Jaiho Spin
| Field | Value |
|---|---|
| Profile | `/apps/jaiho-spin/` · site-confirmed · indexed |
| Current title | Jaiho Spin APK Game: Latest Version & iOS Questions |
| **Proposed title** | **Jaiho Spin APK Game: Latest Version & iOS Questions** (51) |
| Current description | Jaiho Spin is searched as an APK game, a latest version and on iOS. See what is known about the Jaiho Spin app, its publisher and its place in the Jaiho family. |
| **Proposed description** | **Jaiho Spin is searched as an APK game, a latest version and on iOS. See what is known about the Jaiho Spin app, its publisher and its place in the Jaiho family.** (160) |
| Primary keyword | jaiho spin |
| Secondary cluster | jaiho spin apk game, jaiho spin app link, jaiho spin app ios |
| Long-tail | jaiho spin apk game latest version, jaiho spin apk game latest version download, jaiho spin game download for android |
| Search intent | Dominant: **download**. Mix: download 6, noise 2 |
| CTR hook | latest version & iOS |
| Promotional wording | None. No verified offer exists; the hook "latest version & iOS" is used instead. |
| Keyword evidence | jaiho spin apk game *(download)* · jaiho spin apk game latest version *(download)* · jaiho spin apk game latest version download *(download)* · spin app cost *(noise)* · jaiho spin game download for android *(download)* · jaiho spin app link *(download)* · jaiho spin app ios *(download)* · what is spin app *(noise)* |
| Overlaps | none detected |
| Needs on page | Note on iOS availability (to be checked) |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="567-slots"></a>567 Slots
| Field | Value |
|---|---|
| Profile | `/apps/567-slots/` · site-confirmed · indexed |
| Current title | 567 Slots APK: Old Versions, iOS & Who Is Behind It |
| **Proposed title** | **567 Slots APK: Old Versions, iOS & Who Is Behind It** (51) |
| Current description | 567 Slots is searched for Yono APK downloads, old versions and iOS. See what is verified about the 567 Slots app, its publisher and where its files come from. |
| **Proposed description** | **567 Slots is searched for Yono APK downloads, old versions and iOS. See what is verified about the 567 Slots app, its publisher and where its files come from.** (158) |
| Primary keyword | 567 slots |
| Secondary cluster | 567 slots download ios |
| Long-tail | 567 slots all download apk yono, 567 slots app download old version |
| Search intent | Dominant: **download**. Mix: download 3, noise 2 |
| CTR hook | old versions & iOS |
| Promotional wording | None. No verified offer exists; the hook "old versions & iOS" is used instead. |
| Keyword evidence | 567 slots all download apk yono *(download)* · 567 slots download ios *(download)* · 567 slots app download old version *(download)* · what is the best free slots game app *(noise)* · slot play near me *(noise)* |
| Overlaps | none detected |
| Needs on page | Section: old APK versions |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="jaiho-slots"></a>Jaiho Slots
| Field | Value |
|---|---|
| Profile | `/apps/jaiho-slots/` · site-confirmed · indexed |
| Current title | Jaiho Slots APK: Android Version & the Jaiho App Family |
| **Proposed title** | **Jaiho Slots APK: Android Version & the Jaiho App Family** (55) |
| Current description | Jaiho Slots is searched as an APK and an Android game. See what is known about the Jaiho Slots app, its publisher and how it relates to the other Jaiho titles. |
| **Proposed description** | **Jaiho Slots is searched as an APK and an Android game. See what is known about the Jaiho Slots app, its publisher and how it relates to the other Jaiho titles.** (159) |
| Primary keyword | jaiho slots |
| Secondary cluster | jaiho slots apk dl |
| Long-tail | jaiho slots game download for android |
| Search intent | Dominant: **download**. Mix: download 2, noise 2 |
| CTR hook | Jaiho family |
| Promotional wording | None. No verified offer exists; the hook "Jaiho family" is used instead. |
| Keyword evidence | jaiho slots apk dl *(download)* · jaiho slots game download for android *(download)* · slot game rules *(noise)* · slot games near me *(noise)* |
| Overlaps | none detected |
| Needs on page | Section: the Jaiho family |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="spin-winner"></a>Spin Winner
| Field | Value |
|---|---|
| Profile | `/apps/spin-winner/` · site-confirmed · indexed |
| Current title | Spin Winner: Real Cash, Giveaway & Promo Code Searches |
| **Proposed title** | **Spin Winner: Real Cash, Giveaway & Promo Code Searches** (54) |
| Current description | Spin Winner is searched with real cash, giveaways and promo codes. See what is verified about the app and its website, and the warning signs of fake giveaways. |
| **Proposed description** | **Spin Winner is searched with real cash, giveaways and promo codes. See what is verified about the app and its website, and the warning signs of fake giveaways.** (159) |
| Primary keyword | spin winner |
| Secondary cluster | spin winner all, spin winner 101 apk, spin winner website, spin winner download 2021 |
| Long-tail | spin winner apk download for android, spin winner apk old version ios, spin winner game download apk, spin winner download for android, spin winner app download old version, spin winner app customer care number |
| Search intent | Dominant: **download**. Mix: navigational 2, money-promo 4, download 9, informational 1 |
| CTR hook | real cash / giveaway searches |
| Promotional wording | None. No verified offer exists; the hook "real cash / giveaway searches" is used instead. |
| Keyword evidence | spin winner all *(navigational)* · spin winner real cash *(money-promo)* · spin winner giveaway *(money-promo)* · spin winner 101 apk *(download)* · spin winner website *(informational)* · spin winner real cash apk *(money-promo)* · spin winner apk download for android *(download)* · spin winner apk old version ios *(download)* · spin winner game download apk *(download)* · spin winner game promo code *(money-promo)* |
| Overlaps | none detected |
| Needs on page | Section: fake giveaway warning signs (no codes published) |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="spin-gold"></a>Spin Gold
| Field | Value |
|---|---|
| Profile | `/apps/spin-gold/` · site-confirmed · indexed |
| Current title | Spin Gold APK & 'Spin Gold 101': What Each Name Means |
| **Proposed title** | **Spin Gold APK & 'Spin Gold 101': What Each Name Means** (53) |
| Current description | Spin Gold is searched as an app, a Yono APK and "Spin Gold 101". See what is verified about Spin Gold, its publisher and how its different versions relate. |
| **Proposed description** | **Spin Gold is searched as an app, a Yono APK and "Spin Gold 101". See what is verified about Spin Gold, its publisher and how its different versions relate.** (155) |
| Primary keyword | spin gold apk |
| Secondary cluster | spin gold 101 apk, spin gold new apk, spin gold app, spin gold apk download, spin gold app apk |
| Long-tail | spin gold apk latest version, spin gold apk download latest version 2022, spin gold apk game download, spin gold apk latest version 2022, spin gold download apk for android, spin gold app apk download |
| Search intent | Dominant: **download**. Mix: download 16, navigational 1, login 1 |
| CTR hook | Spin Gold 101 |
| Promotional wording | None. No verified offer exists; the hook "Spin Gold 101" is used instead. |
| Keyword evidence | spin gold 101 apk *(download)* · spin gold new apk *(download)* · spin gold app *(navigational)* · spin gold apk download *(download)* · spin gold app apk *(download)* · spin gold yono apk *(download)* · spin gold apk all *(download)* · spin gold apk latest version *(download)* · spin gold apk download latest version 2022 *(download)* · spin gold apk app *(download)* |
| Overlaps | none detected |
| Needs on page | Section: Spin Gold vs Spin Gold 101 |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="jaiho-777"></a>Jaiho 777
| Field | Value |
|---|---|
| Profile | `/apps/jaiho-777/` · site-confirmed · indexed |
| Current title | Jaiho 777 APK: 2022 Version, iOS & Latest Releases |
| **Proposed title** | **Jaiho 777 APK: 2022 Version, iOS & Latest Releases** (50) |
| Current description | Jaiho 777 is searched mostly as a 2022 APK, for iOS and in latest versions. See what is verified about the Jaiho 777 app and why old APK files need extra care. |
| **Proposed description** | **Jaiho 777 is searched mostly as a 2022 APK, for iOS and in latest versions. See what is verified about the Jaiho 777 app and why old APK files need extra care.** (159) |
| Primary keyword | jaiho 777 apk |
| Secondary cluster | jaiho 777 apk 2022 |
| Long-tail | jaiho 777 apk 2022 download, jaiho 777 apk 2022 free download, jaiho 777 apk 2022 latest version, jaiho 777 apk 2022 free download ios, jaiho 777 apk 2022 latest version download, jaiho 777 apk 2022 download old version |
| Search intent | Dominant: **download**. Mix: download 9 |
| CTR hook | 2022 version & iOS |
| Promotional wording | None. No verified offer exists; the hook "2022 version & iOS" is used instead. |
| Keyword evidence | jaiho 777 apk 2022 *(download)* · jaiho 777 apk 2022 download *(download)* · jaiho 777 apk 2022 free download *(download)* · jaiho 777 apk 2022 latest version *(download)* · jaiho 777 apk 2022 free download ios *(download)* · jaiho 777 apk 2022 latest version download *(download)* · jaiho 777 apk 2022 download old version *(download)* · jaiho 777 apk 2022 ios *(download)* · jaiho 777 game free download apk *(download)* |
| Overlaps | none detected |
| Needs on page | Section: old APK versions |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="hindi-777"></a>Hindi 777
| Field | Value |
|---|---|
| Profile | `/apps/hindi-777/` · site-confirmed · indexed |
| Current title | Hindi 777 Game App (Not 777 Charlie): Facts Checked |
| **Proposed title** | **Hindi 777 Game App (Not 777 Charlie): Facts Checked** (51) |
| Current description | Looking for the Hindi 777 game app rather than the film 777 Charlie? See what we could verify about the app on Yono lists, its publisher and its APK versions. |
| **Proposed description** | **Looking for the Hindi 777 game app rather than the film 777 Charlie? See what we could verify about the app on Yono lists, its publisher and its APK versions.** (158) |
| Primary keyword | hindi 777 |
| Secondary cluster | hindi 777 charlie |
| Long-tail | none found |
| Search intent | Dominant: **money-promo**. Mix: informational 1, money-promo 3 |
| CTR hook | not the film 777 Charlie |
| Promotional wording | None. No verified offer exists; the hook "not the film 777 Charlie" is used instead. |
| Keyword evidence | hindi 777 charlie *(informational)* · hindi 777 apk no ban *(money-promo)* · hindi 777 apk no ban download 2022 *(money-promo)* · hindi 777 apk no ban 2022 *(money-promo)* |
| Overlaps | none detected |
| Needs on page | One-line disambiguation from the film |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="saga-slots"></a>Saga Slots
| Field | Value |
|---|---|
| Profile | `/apps/saga-slots/` · site-confirmed · indexed |
| Current title | Saga Slots App: Publisher, Distribution & Open Questions |
| **Proposed title** | **Saga Slots App: Publisher, Distribution & Open Questions** (56) |
| Current description | Saga Slots is a slot app name on Yono-style lists. See what we could find about its publisher and distribution, and which key details remain unconfirmed. |
| **Proposed description** | **Saga Slots is a slot app name on Yono-style lists. See what we could find about its publisher and distribution, and which key details remain unconfirmed.** (153) |
| Primary keyword | saga slots |
| Secondary cluster | (exact name only) |
| Long-tail | none found |
| Search intent | Dominant: **navigational (no suggestions; brand lookup assumed)**. Mix: n/a |
| CTR hook | open questions |
| Promotional wording | None. No verified offer exists; the hook "open questions" is used instead. |
| Keyword evidence | no suggestions returned for any of the 6 queries |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="slots-winner"></a>Slots Winner
| Field | Value |
|---|---|
| Profile | `/apps/slots-winner/` · site-confirmed · indexed |
| Current title | Slots Winner APK: Yono Games Listing vs Spin Winner |
| **Proposed title** | **Slots Winner APK: Yono Games Listing vs Spin Winner** (51) |
| Current description | Slots Winner is searched as a Yono games APK and is often mixed up with Spin Winner. See what is verified about Slots Winner and how to tell the two apart. |
| **Proposed description** | **Slots Winner is searched as a Yono games APK and is often mixed up with Spin Winner. See what is verified about Slots Winner and how to tell the two apart.** (155) |
| Primary keyword | slots winner apk |
| Secondary cluster | slots winner apk, slots winner apk list, slots winner apk game, slots winner app apk |
| Long-tail | slots winner yono games apk |
| Search intent | Dominant: **download**. Mix: download 5, noise 1 |
| CTR hook | vs Spin Winner |
| Promotional wording | None. No verified offer exists; the hook "vs Spin Winner" is used instead. |
| Keyword evidence | slots winner apk *(download)* · slots winner yono games apk *(download)* · slots winner apk list *(download)* · slots winner apk game *(download)* · slots winner app apk *(download)* · slots winning app *(noise)* |
| Overlaps | "slots winner yono games apk" → Yono Games |
| Needs on page | Cross-link to Spin Winner |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="yn-777"></a>Yn 777
| Field | Value |
|---|---|
| Profile | `/apps/yn-777/` · site-confirmed · indexed |
| Current title | Yn 777 vs Yono 777: Same App or a Lookalike? |
| **Proposed title** | **Yn 777 vs Yono 777: Same App or a Lookalike?** (44) |
| Current description | Is Yn 777 the same as Yono 777? See what we could and couldn't confirm about this 777-style app, its publisher and how it relates to similar app names. |
| **Proposed description** | **Is Yn 777 the same as Yono 777? See what we could and couldn't confirm about this 777-style app, its publisher and how it relates to similar app names.** (151) |
| Primary keyword | yn 777 |
| Secondary cluster | (exact name only) |
| Long-tail | none found |
| Search intent | Dominant: **navigational (no suggestions; brand lookup assumed)**. Mix: n/a |
| CTR hook | same as Yono 777? |
| Promotional wording | None. No verified offer exists; the hook "same as Yono 777?" is used instead. |
| Keyword evidence | no suggestions returned for any of the 6 queries |
| Overlaps | none detected |
| Needs on page | Cross-link to Yono 777; state that the relationship is not established |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="ind-slots"></a>IND Slots
| Field | Value |
|---|---|
| Profile | `/apps/ind-slots/` · site-confirmed · indexed |
| Current title | IND Slots APK: Versions, Website & Who Runs It |
| **Proposed title** | **IND Slots APK: Versions, Website & Who Runs It** (46) |
| Current description | IND Slots is searched by APK version numbers and an "app.in" web address. See what is known about the IND Slots app, its publisher and how it is distributed. |
| **Proposed description** | **IND Slots is searched by APK version numbers and an "app.in" web address. See what is known about the IND Slots app, its publisher and how it is distributed.** (157) |
| Primary keyword | ind slots apk |
| Secondary cluster | ind slots apk 13.10, ind slots app.in 28.09 |
| Long-tail | none found |
| Search intent | Dominant: **download**. Mix: download 1, noise 1, informational 1 |
| CTR hook | versions & web address |
| Promotional wording | None. No verified offer exists; the hook "versions & web address" is used instead. |
| Keyword evidence | ind slots apk 13.10 *(download)* · slot play near me *(noise)* · ind slots app.in 28.09 *(informational)* |
| Overlaps | none detected |
| Needs on page | Research the web address seen in searches |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="spin-101"></a>Spin 101
| Field | Value |
|---|---|
| Profile | `/apps/spin-101/` · site-confirmed · indexed |
| Current title | Spin 101 APK: Spin 101 Z, Game Versions & Publisher |
| **Proposed title** | **Spin 101 APK: Spin 101 Z, Game Versions & Publisher** (51) |
| Current description | Spin 101 is searched as an APK, as "Spin 101 Z" and as a game in many versions. See what is verified about Spin 101 and how it relates to other "101" app names. |
| **Proposed description** | **Spin 101 is searched as an APK, as "Spin 101 Z" and as a game in many versions. See what is verified about Spin 101 and how it relates to other "101" app names.** (160) |
| Primary keyword | spin 101 apk |
| Secondary cluster | spin 101 apk, spin 101 z apk, spin 101 game, spin 101 game apk, spin 101 apk 2026 |
| Long-tail | spin 101 apk latest version, spin 101 apk latest version 2022, spin 101 apk for android, spin 101 apk download latest version, spin 101 apk 2026 latest version, spin 101 apk all game |
| Search intent | Dominant: **download**. Mix: download 18, navigational 3, login 1, noise 1 |
| CTR hook | Spin 101 Z & the '101' names |
| Promotional wording | None. No verified offer exists; the hook "Spin 101 Z & the '101' names" is used instead. |
| Keyword evidence | spin 101 apk *(download)* · spin 101 z apk *(download)* · spin 101 game *(navigational)* · spin 101 game apk *(download)* · spin 101 apk latest version *(download)* · spin 101 apk 2026 *(download)* · spin 101 apk latest version 2022 *(download)* · spin 101 apk for android *(download)* · spin 101 game doubles *(navigational)* · spin 101 apk download latest version *(download)* |
| Overlaps | "spin 101 z apk" → 101Z |
| Needs on page | Section: the '101' family, cross-linking 101Z and Bingo 101 |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="spin-crush"></a>Spin Crush
| Field | Value |
|---|---|
| Profile | `/apps/spin-crush/` · site-confirmed · indexed |
| Current title | Spin Crush APK: All Version, Promo Code & App Facts |
| **Proposed title** | **Spin Crush APK: All Version, Promo Code & App Facts** (51) |
| Current description | Spin Crush is searched as an all-games APK, a "101" version and with promo codes. See what is verified about Spin Crush, its publisher and its APK sources. |
| **Proposed description** | **Spin Crush is searched as an all-games APK, a "101" version and with promo codes. See what is verified about Spin Crush, its publisher and its APK sources.** (155) |
| Primary keyword | spin crush apk |
| Secondary cluster | spin crush download apk, spin crush apk, spin crush game, spin crush all apk, spin crush app store |
| Long-tail | spin crush apk for android, spin crush 101 free apk, spin crush all apk new version, spin crush apk download latest version, spin crush apk new version download, spin crush apk download free |
| Search intent | Dominant: **download**. Mix: download 29, navigational 6, money-promo 2, informational 2, login 5 |
| CTR hook | all version & promo searches |
| Promotional wording | None. No verified offer exists; the hook "all version & promo searches" is used instead. |
| Keyword evidence | spin crush download apk *(download)* · spin crush apk *(download)* · spin crush game *(navigational)* · spin crush all apk *(download)* · spin crush apk for android *(download)* · spin crush 101 free apk *(download)* · spin crush all apk new version *(download)* · spin crush app store *(navigational)* · spin crush promo code *(money-promo)* · spin crush apk download *(download)* |
| Overlaps | none detected |
| Needs on page | Section: why promo-code sites are a red flag (no codes published) |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="jeet-spin"></a>Jeet Spin
| Field | Value |
|---|---|
| Profile | `/apps/jeet-spin/` · site-confirmed · indexed |
| Current title | Jeet Spin App APK: Old & Latest Version Facts |
| **Proposed title** | **Jeet Spin App APK: Old & Latest Version Facts** (45) |
| Current description | Jeet Spin is searched as an app APK in old and latest versions on APK sites. See what is known about the Jeet Spin app, its publisher and its download sources. |
| **Proposed description** | **Jeet Spin is searched as an app APK in old and latest versions on APK sites. See what is known about the Jeet Spin app, its publisher and its download sources.** (159) |
| Primary keyword | jeet spin apk |
| Secondary cluster | jeet spine, jeet spin app apk |
| Long-tail | jeet spin apk old version, jeet spin apk download apkpure, jeet spin download apk latest version, jeet spin app download apk |
| Search intent | Dominant: **download**. Mix: navigational 1, download 5, noise 1 |
| CTR hook | old & latest versions |
| Promotional wording | None. No verified offer exists; the hook "old & latest versions" is used instead. |
| Keyword evidence | jeet spine *(navigational)* · jeet spin apk old version *(download)* · jeet spin apk download apkpure *(download)* · jeet spin download apk latest version *(download)* · jeet spin app download apk *(download)* · jeet spin app apk *(download)* · spin app cost *(noise)* |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="spin-lucky"></a>Spin Lucky
| Field | Value |
|---|---|
| Profile | `/apps/spin-lucky/` · site-confirmed · indexed |
| Current title | Spin Lucky APK: Lucky Wheel, All Games & Versions |
| **Proposed title** | **Spin Lucky APK: Lucky Wheel, All Games & Versions** (49) |
| Current description | Spin Lucky is searched as an APK, an "all games" app and a lucky wheel. See which Spin Lucky is on Yono lists, what is verified and how to avoid lookalikes. |
| **Proposed description** | **Spin Lucky is searched as an APK, an "all games" app and a lucky wheel. See which Spin Lucky is on Yono lists, what is verified and how to avoid lookalikes.** (156) |
| Primary keyword | spin lucky apk |
| Secondary cluster | spin lucky all apk, spin lucky apk, spin lucky number, spin lucky grove apk, spin lucky wheel app |
| Long-tail | spin lucky apk old version, spin lucky apk download all, spin lucky apk for android, spin lucky apk download 2026, spin lucky apk all games, spin lucky game apk download |
| Search intent | Dominant: **download**. Mix: download 21, navigational 7, money-promo 1, noise 5, login 4 |
| CTR hook | lucky wheel lookalikes |
| Promotional wording | None. No verified offer exists; the hook "lucky wheel lookalikes" is used instead. |
| Keyword evidence | spin lucky all apk *(download)* · spin lucky apk *(download)* · spin lucky number *(navigational)* · spin lucky grove apk *(download)* · spin lucky wheel app *(navigational)* · spin lucky game *(navigational)* · spin lucky download *(download)* · spin lucky wheel *(navigational)* · spin lucky all game *(navigational)* · spin lucky apk old version *(download)* |
| Overlaps | "spin crush lucky download" → Spin Crush |
| Needs on page | Section: name disambiguation |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="yes-spin"></a>Yes Spin
| Field | Value |
|---|---|
| Profile | `/apps/yes-spin/` · site-confirmed · indexed |
| Current title | Yes Spin APK: 'Real' Version, Old APK & App Facts |
| **Proposed title** | **Yes Spin APK: 'Real' Version, Old APK & App Facts** (49) |
| Current description | Yes Spin is searched as a "real" APK, in old versions and as a spin-the-wheel app. See what is known about the Yes Spin app on Yono lists and its publisher. |
| **Proposed description** | **Yes Spin is searched as a "real" APK, in old versions and as a spin-the-wheel app. See what is known about the Yes Spin app on Yono lists and its publisher.** (156) |
| Primary keyword | yes spin apk |
| Secondary cluster | yes spin apk, yes spin the wheel, yes spin apk old, yes spin apk real, yes spin app apk |
| Long-tail | yes spin apk old version 2022, yes spin apk real 2022 |
| Search intent | Dominant: **download**. Mix: download 6, navigational 1 |
| CTR hook | 'real' version |
| Promotional wording | None. No verified offer exists; the hook "'real' version" is used instead. |
| Keyword evidence | yes spin apk *(download)* · yes spin the wheel *(navigational)* · yes spin apk old *(download)* · yes spin apk real *(download)* · yes spin apk old version 2022 *(download)* · yes spin apk real 2022 *(download)* · yes spin app apk *(download)* |
| Overlaps | none detected |
| Needs on page | Section: genuine vs copy APKs |
| Checks | pass |
| Approval | ☐ Pending owner review |

## D. Multi-game platforms (12)

| App | Proposed title | Chars | Primary keyword | Dominant intent | Checks |
|---|---|---|---|---|---|
| [Jaiho Win](#jaiho-win) | Jaiho Win APK: Login, 'All' Version & Mod Searches | 50 | jaiho win apk | login | pass |
| [Jaiho Arcade](#jaiho-arcade) | Jaiho Arcade APK: All Games, Old Versions & iOS | 47 | jaiho arcade apk | download | pass |
| [101Z](#101z) | 101Z APK: 789 Version, Spinfest & All-Games App | 47 | 101z apk | download | pass |
| [Club INR](#club-inr) | Club INR App APK: Old & Latest Versions Explained | 49 | club inr app | download | pass |
| [IND Club](#ind-club) | IND Club Games APK: Telegram Channels & Login Facts | 51 | ind club apk | download | pass |
| [Jaiho 91](#jaiho-91) | Jaiho 91 App: Play Store Claims & Login Questions | 49 | jaiho 91 | download | pass |
| [Maha Games](#maha-games) | Maha Games: Where It Appears on Yono Game Lists | 47 | maha games | informational | pass |
| [MBM Bet](#mbm-bet) | MBM Bet App: APK, iOS & Login Searches Explained | 48 | mbm bet | download | pass |
| [Neta VIP](#neta-vip) | Neta VIP App for Android: APK & Review Facts | 44 | neta vip app | download | pass |
| [Rush Gala](#rush-gala) | Rush Gala Yono Game: Rummy, Gems & APK Facts | 44 | rush gala | download | pass |
| [Spindost](#spindost) | Spindost (Spin Dost) App: Bonus-Code Sites Explained | 52 | spindost | money-promo | pass |
| [Rummy Ludo](#rummy-ludo) | Rummy Ludo: The '30 Games' App on Yono Lists | 44 | rummy ludo | informational | pass |

### <a id="jaiho-win"></a>Jaiho Win
| Field | Value |
|---|---|
| Profile | `/apps/jaiho-win/` · site-confirmed · indexed |
| Current title | Jaiho Win APK: Login, 'All' Version & Mod Searches |
| **Proposed title** | **Jaiho Win APK: Login, 'All' Version & Mod Searches** (50) |
| Current description | Jaiho Win is searched for APK login, an "all" version and mods. See what is known about the Jaiho Win app, and why modded APK files carry extra risk. |
| **Proposed description** | **Jaiho Win is searched for APK login, an "all" version and mods. See what is known about the Jaiho Win app, and why modded APK files carry extra risk.** (149) |
| Primary keyword | jaiho win apk |
| Secondary cluster | jaiho win apk login, jaiho win apk all |
| Long-tail | none found |
| Search intent | Dominant: **login**. Mix: login 1, download 1, money-promo 1 |
| CTR hook | login, all version, mods |
| Promotional wording | None. No verified offer exists; the hook "login, all version, mods" is used instead. |
| Keyword evidence | jaiho win apk login *(login)* · jaiho win apk all *(download)* · jaiho win apk mod *(money-promo)* |
| Overlaps | none detected |
| Needs on page | Section: modded APK risks |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="jaiho-arcade"></a>Jaiho Arcade
| Field | Value |
|---|---|
| Profile | `/apps/jaiho-arcade/` · site-confirmed · indexed |
| Current title | Jaiho Arcade APK: All Games, Old Versions & iOS |
| **Proposed title** | **Jaiho Arcade APK: All Games, Old Versions & iOS** (47) |
| Current description | Jaiho Arcade is searched as an all-games APK, in old and new versions and for iOS. See what is known about Jaiho Arcade and how to judge shared APK links. |
| **Proposed description** | **Jaiho Arcade is searched as an all-games APK, in old and new versions and for iOS. See what is known about Jaiho Arcade and how to judge shared APK links.** (154) |
| Primary keyword | jaiho arcade apk |
| Secondary cluster | jaiho arcade apk link, jaiho arcade app link |
| Long-tail | jaiho arcade game all apk, jaiho arcade apk old version ios, jaiho arcade apk old version download, jaiho arcade apk new version download, jaiho arcade games apk old version, jaiho arcade app apk yono |
| Search intent | Dominant: **download**. Mix: download 8 |
| CTR hook | all games, old versions, iOS |
| Promotional wording | None. No verified offer exists; the hook "all games, old versions, iOS" is used instead. |
| Keyword evidence | jaiho arcade game all apk *(download)* · jaiho arcade apk old version ios *(download)* · jaiho arcade apk link *(download)* · jaiho arcade apk old version download *(download)* · jaiho arcade apk new version download *(download)* · jaiho arcade games apk old version *(download)* · jaiho arcade app apk yono *(download)* · jaiho arcade app link *(download)* |
| Overlaps | none detected |
| Needs on page | Section: old APK versions |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="101z"></a>101Z
| Field | Value |
|---|---|
| Profile | `/apps/101z/` · site-confirmed · indexed |
| Current title | 101Z APK: 789 Version, Spinfest & All-Games App |
| **Proposed title** | **101Z APK: 789 Version, Spinfest & All-Games App** (47) |
| Current description | 101Z is searched as an all-games APK, a "789" version and "Spinfest". See what is verified about the 101Z app and how it links to other 101 and 789 app names. |
| **Proposed description** | **101Z is searched as an all-games APK, a "789" version and "Spinfest". See what is verified about the 101Z app and how it links to other 101 and 789 app names.** (158) |
| Primary keyword | 101z apk |
| Secondary cluster | 101z all apk, 101z apk, 101z spinfest, 101z apk 789, 101z apk 2022 |
| Long-tail | 101z all apk new, 101z apk 789 ios, 101z apk old version 2022, 101z apk 789 download 2022, 101z apk 789 2022, 101z apk 789 latest version |
| Search intent | Dominant: **download**. Mix: download 17, navigational 1 |
| CTR hook | 789 version & Spinfest |
| Promotional wording | None. No verified offer exists; the hook "789 version & Spinfest" is used instead. |
| Keyword evidence | 101z all apk *(download)* · 101z all apk new *(download)* · 101z apk *(download)* · 101z spinfest *(navigational)* · 101z apk 789 *(download)* · 101z apk 789 ios *(download)* · 101z apk old version 2022 *(download)* · 101z apk 789 download 2022 *(download)* · 101z apk 2022 *(download)* · 101z apk 789 2022 *(download)* |
| Overlaps | none detected |
| Needs on page | Section: the 101/789 naming overlap |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="club-inr"></a>Club INR
| Field | Value |
|---|---|
| Profile | `/apps/club-inr/` · site-confirmed · indexed |
| Current title | Club INR App APK: Old & Latest Versions Explained |
| **Proposed title** | **Club INR App APK: Old & Latest Versions Explained** (49) |
| Current description | Club INR is searched as an APK in old and latest versions, and as "INR Club". See what is known about Club INR, who runs it, and how it differs from IND Club. |
| **Proposed description** | **Club INR is searched as an APK in old and latest versions, and as "INR Club". See what is known about Club INR, who runs it, and how it differs from IND Club.** (158) |
| Primary keyword | club inr app |
| Secondary cluster | club inr calculator, club inr members, club inr app apk |
| Long-tail | club inr apk game download, club inr app apk old version, club inr app apk latest version, club inr app apk latest version download |
| Search intent | Dominant: **download**. Mix: informational 1, download 5, navigational 1, noise 3 |
| CTR hook | vs IND Club / INR Club |
| Promotional wording | None. No verified offer exists; the hook "vs IND Club / INR Club" is used instead. |
| Keyword evidence | club inr calculator *(informational)* · club inr apk game download *(download)* · club inr members *(navigational)* · inr club apk old version *(noise)* · club inr app apk old version *(download)* · club inr app apk *(download)* · club inr app apk latest version *(download)* · club inr app apk latest version download *(download)* · what is club app *(noise)* · 44usd in inr *(noise)* |
| Overlaps | none detected |
| Needs on page | Cross-link to IND Club |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="ind-club"></a>IND Club
| Field | Value |
|---|---|
| Profile | `/apps/ind-club/` · site-confirmed · indexed |
| Current title | IND Club Games APK: Telegram Channels & Login Facts |
| **Proposed title** | **IND Club Games APK: Telegram Channels & Login Facts** (51) |
| Current description | IND Club is searched for Telegram channels, games login and APK links. See what is verified about IND Club and why app links shared on Telegram need care. |
| **Proposed description** | **IND Club is searched for Telegram channels, games login and APK links. See what is verified about IND Club and why app links shared on Telegram need care.** (154) |
| Primary keyword | ind club apk |
| Secondary cluster | ind club telegram, ind club apk link, ind club games login |
| Long-tail | ind club apk download all play store, ind club apk old version download, ind club apk login ios, ind club games apk download |
| Search intent | Dominant: **download**. Mix: login 3, download 4, noise 1 |
| CTR hook | Telegram channels |
| Promotional wording | None. No verified offer exists; the hook "Telegram channels" is used instead. |
| Keyword evidence | ind club telegram *(login)* · ind club apk download all play store *(download)* · ind club apk old version download *(download)* · ind club apk link *(download)* · ind club apk login ios *(login)* · ind club games apk download *(download)* · ind club games login *(login)* · indian club game yono apk *(noise)* |
| Overlaps | none detected |
| Needs on page | Section: Telegram-shared APK links |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="jaiho-91"></a>Jaiho 91
| Field | Value |
|---|---|
| Profile | `/apps/jaiho-91/` · site-confirmed · indexed |
| Current title | Jaiho 91 App: Play Store Claims & Login Questions |
| **Proposed title** | **Jaiho 91 App: Play Store Claims & Login Questions** (49) |
| Current description | Jaiho 91 is searched as a free Play Store download and for login passwords. Find out whether Jaiho 91 has an official store listing, and who publishes it. |
| **Proposed description** | **Jaiho 91 is searched as a free Play Store download and for login passwords. Find out whether Jaiho 91 has an official store listing, and who publishes it.** (154) |
| Primary keyword | jaiho 91 |
| Secondary cluster | jaiho 91 login password |
| Long-tail | jaiho 91 download play store free android |
| Search intent | Dominant: **download**. Mix: download 1, login 1 |
| CTR hook | Play Store claims |
| Promotional wording | None. No verified offer exists; the hook "Play Store claims" is used instead. |
| Keyword evidence | jaiho 91 download play store free android *(download)* · jaiho 91 login password *(login)* |
| Overlaps | none detected |
| Needs on page | Google Play check for Jaiho 91 |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="maha-games"></a>Maha Games
| Field | Value |
|---|---|
| Profile | `/apps/maha-games/` · site-confirmed · indexed |
| Current title | Maha Games: Where It Appears on Yono Game Lists |
| **Proposed title** | **Maha Games: Where It Appears on Yono Game Lists** (47) |
| Current description | Maha Games is searched as part of Yono game lists. See what is known about the Maha Games app, its publisher and the other Yono titles it is listed alongside. |
| **Proposed description** | **Maha Games is searched as part of Yono game lists. See what is known about the Maha Games app, its publisher and the other Yono titles it is listed alongside.** (158) |
| Primary keyword | maha games |
| Secondary cluster | maha games yono list |
| Long-tail | none found |
| Search intent | Dominant: **informational**. Mix: informational 1 |
| CTR hook | where it is listed |
| Promotional wording | None. No verified offer exists; the hook "where it is listed" is used instead. |
| Keyword evidence | maha games yono list *(informational)* |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="mbm-bet"></a>MBM Bet
| Field | Value |
|---|---|
| Profile | `/apps/mbm-bet/` · site-confirmed · indexed |
| Current title | MBM Bet App: APK, iOS & Login Searches Explained |
| **Proposed title** | **MBM Bet App: APK, iOS & Login Searches Explained** (48) |
| Current description | MBM Bet is searched as an APK, an iOS app and for login. See what is verified about MBM Bet, who operates it, and what to check before sharing login details. |
| **Proposed description** | **MBM Bet is searched as an APK, an iOS app and for login. See what is verified about MBM Bet, who operates it, and what to check before sharing login details.** (157) |
| Primary keyword | mbm bet |
| Secondary cluster | mbm bet new apk, mbm bet apk download, mbm bet login, mbm bet download ios, mbm bet game download |
| Long-tail | mbm bet apk for ios 2022, mbm bet apk download latest version uptodown, mbm bet apk download latest version, mbm bet apk for android, mbm bet apk download 2022, mbm bet apk latest version |
| Search intent | Dominant: **download**. Mix: download 25, login 6, navigational 1 |
| CTR hook | APK, iOS & login |
| Promotional wording | None. No verified offer exists; the hook "APK, iOS & login" is used instead. |
| Keyword evidence | mbm bet new apk *(download)* · mbm bet apk download *(download)* · mbm bet login *(login)* · mbm bet download ios *(download)* · mbm bet apk for ios 2022 *(download)* · mbm bet game download *(download)* · mbm bet new *(download)* · mbm bet apk download latest version uptodown *(download)* · mbm bet apk download latest version *(download)* · mbm bet apk for android *(download)* |
| Overlaps | none detected |
| Needs on page | Section: login safety |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="neta-vip"></a>Neta VIP
| Field | Value |
|---|---|
| Profile | `/apps/neta-vip/` · site-confirmed · indexed |
| Current title | Neta VIP App for Android: APK & Review Facts |
| **Proposed title** | **Neta VIP App for Android: APK & Review Facts** (44) |
| Current description | Neta VIP is searched as an Android APK and for reviews. See what we could verify about the Neta VIP app and its publisher, and how it differs from Yono VIP. |
| **Proposed description** | **Neta VIP is searched as an Android APK and for reviews. See what we could verify about the Neta VIP app and its publisher, and how it differs from Yono VIP.** (156) |
| Primary keyword | neta vip app |
| Secondary cluster | neta vipaksh |
| Long-tail | neta vip apk download for android, neta vip app for android |
| Search intent | Dominant: **download**. Mix: navigational 1, money-promo 1, download 2, noise 2 |
| CTR hook | reviews / vs Yono VIP |
| Promotional wording | None. No verified offer exists; the hook "reviews / vs Yono VIP" is used instead. |
| Keyword evidence | neta vipaksh *(navigational)* · neta vip apk download bonus & review *(money-promo)* · neta vip apk download for android *(download)* · difference between vvip and vip *(noise)* · vip in network means *(noise)* · neta vip app for android *(download)* |
| Overlaps | none detected |
| Needs on page | Cross-link to Yono VIP |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="rush-gala"></a>Rush Gala
| Field | Value |
|---|---|
| Profile | `/apps/rush-gala/` · site-confirmed · indexed |
| Current title | Rush Gala Yono Game: Rummy, Gems & APK Facts |
| **Proposed title** | **Rush Gala Yono Game: Rummy, Gems & APK Facts** (44) |
| Current description | Rush Gala is searched as a new Yono game, a rummy app and for gems. See what is verified about Rush Gala, its publisher and how it differs from Rush Gold. |
| **Proposed description** | **Rush Gala is searched as a new Yono game, a rummy app and for gems. See what is verified about Rush Gala, its publisher and how it differs from Rush Gold.** (154) |
| Primary keyword | rush gala |
| Secondary cluster | rush gala rummy yono, rush gala rummy, rush gala apk, rush gala apk yono, rush gala game download |
| Long-tail | rush gala yono game new, rush gala yono game download, rush gala all yono game, rush gala game download yono |
| Search intent | Dominant: **download**. Mix: noise 16, navigational 5, download 7, money-promo 1 |
| CTR hook | rummy, gems, vs Rush Gold |
| Promotional wording | None. No verified offer exists; the hook "rummy, gems, vs Rush Gold" is used instead. |
| Keyword evidence | rush game *(noise)* · rush game app *(noise)* · rush gala rummy yono *(navigational)* · rush gala yono game new *(download)* · rush gala yono game download *(download)* · rush wala game yono *(noise)* · rush gala all yono game *(navigational)* · rush gala rummy *(navigational)* · rush gala gems *(money-promo)* · rush gala apk *(download)* |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="spindost"></a>Spindost
| Field | Value |
|---|---|
| Profile | `/apps/spindost/` · site-confirmed · indexed |
| Current title | Spindost (Spin Dost) App: Bonus-Code Sites Explained |
| **Proposed title** | **Spindost (Spin Dost) App: Bonus-Code Sites Explained** (52) |
| Current description | Spindost, also searched as Spin Dost, is linked to bonus-code websites. See what we could verify about the Spindost app and why code sites deserve caution. |
| **Proposed description** | **Spindost, also searched as Spin Dost, is linked to bonus-code websites. See what we could verify about the Spindost app and why code sites deserve caution.** (155) |
| Primary keyword | spindost |
| Secondary cluster | (exact name only) |
| Long-tail | none found |
| Search intent | Dominant: **money-promo**. Mix: money-promo 1 |
| CTR hook | Spin Dost & bonus-code sites |
| Promotional wording | None. No verified offer exists; the hook "Spin Dost & bonus-code sites" is used instead. |
| Keyword evidence | spindostbonuscode com *(money-promo)* |
| Overlaps | none detected |
| Needs on page | Section: third-party bonus-code sites (no codes published) |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="rummy-ludo"></a>Rummy Ludo
| Field | Value |
|---|---|
| Profile | `/apps/rummy-ludo/` · site-confirmed · indexed |
| Current title | Rummy Ludo: The '30 Games' App on Yono Lists |
| **Proposed title** | **Rummy Ludo: The '30 Games' App on Yono Lists** (44) |
| Current description | Rummy Ludo is searched as a "poker and 30 games" app on Yono game lists. See what is verified about Rummy Ludo, its publisher and the games it bundles. |
| **Proposed description** | **Rummy Ludo is searched as a "poker and 30 games" app on Yono game lists. See what is verified about Rummy Ludo, its publisher and the games it bundles.** (151) |
| Primary keyword | rummy ludo |
| Secondary cluster | rummy ludo games list |
| Long-tail | rummy ludo yono games list, rummy ludo poker and 30 games |
| Search intent | Dominant: **informational**. Mix: informational 2, navigational 1 |
| CTR hook | '30 games' bundle |
| Promotional wording | None. No verified offer exists; the hook "'30 games' bundle" is used instead. |
| Keyword evidence | rummy ludo yono games list *(informational)* · rummy ludo poker and 30 games *(navigational)* · rummy ludo games list *(informational)* |
| Overlaps | "rummy ludo yono games list" → Yono Games |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

## E. Other apps (Teen Patti, bingo, jackpot) (5)

| App | Proposed title | Chars | Primary keyword | Dominant intent | Checks |
|---|---|---|---|---|---|
| [Teen Patti Master](#teen-patti-master) | Teen Patti Master APK: Play Store vs Yono Version | 49 | teen patti master apk | download | pass |
| [Teen Patti Gold](#teen-patti-gold) | Teen Patti Gold: Original Moonfrog App vs Copycat APKs | 54 | teen patti gold | download | pass |
| [Bingo 101](#bingo-101) | Bingo 101 APK & Game: New Version, Login & All Apps | 51 | bingo 101 apk | download | pass |
| [IND Bingo](#ind-bingo) | IND Bingo APK: Login, 365 & 789 Versions Explained | 50 | ind bingo | download | pass |
| [789 Jackpots](#789-jackpots) | 789 Jackpots App: Publisher & Links to Other 789 Apps | 53 | 789 jackpots | navigational (no suggestions; brand lookup assumed) | pass |

### <a id="teen-patti-master"></a>Teen Patti Master
| Field | Value |
|---|---|
| Profile | `/apps/teen-patti-master/` · partially-verified · noindex |
| Current title | Teen Patti Master APK: Play Store vs Yono Version |
| **Proposed title** | **Teen Patti Master APK: Play Store vs Yono Version** (49) |
| Current description | Teen Patti Master on Google Play is published by Indra Studio and says it uses no real money. Compare it with the Teen Patti Master APK named on Yono lists. |
| **Proposed description** | **Teen Patti Master on Google Play is published by Indra Studio and says it uses no real money. Compare it with the Teen Patti Master APK named on Yono lists.** (156) |
| Primary keyword | teen patti master apk |
| Secondary cluster | teen patti master apk, teen patti master apk download, teen patti master 2023 apk, teen patti master download, teen patti master ios apk |
| Long-tail | teen patti master apk new version, teen patti master gold apk linkedin, teen patti master apk latest version, teen patti master apk download uptodown 2020, teen patti master apk download uptodown 2021 |
| Search intent | Dominant: **download**. Mix: download 13, navigational 1, login 1 |
| CTR hook | Play Store vs Yono version |
| Promotional wording | None. The store listing(s) state no real money or cash rewards; the hook "Play Store vs Yono version" is used instead. |
| Keyword evidence | teen patti master apk *(download)* · teen patti master apk new version *(download)* · teen patti master apk download *(download)* · teen patti master 2023 apk *(download)* · teen patti master download *(download)* · teen patti master gold apk linkedin *(download)* · teen patti master ios apk *(download)* · teen patti master apk iphone *(download)* · teen patti master apk latest version *(download)* · teen patti master apk download uptodown 2020 *(download)* |
| Overlaps | none detected |
| Needs on page | nothing extra |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="teen-patti-gold"></a>Teen Patti Gold
| Field | Value |
|---|---|
| Profile | `/apps/teen-patti-gold/` · partially-verified · noindex |
| Current title | Teen Patti Gold: Original Moonfrog App vs Copycat APKs |
| **Proposed title** | **Teen Patti Gold: Original Moonfrog App vs Copycat APKs** (54) |
| Current description | Teen Patti Gold is Moonfrog's Google Play game, played with virtual chips. Learn how to spot the original listing and why same-named APK files may differ. |
| **Proposed description** | **Teen Patti Gold is Moonfrog's Google Play game, played with virtual chips. Learn how to spot the original listing and why same-named APK files may differ.** (154) |
| Primary keyword | teen patti gold |
| Secondary cluster | teen patti gold apk, teen patti gold poker, teen patti gold 2025 apk, teen patti gold apk old, teen patti gold apk original |
| Long-tail | teen patti gold all version apk, teen patti gold original apk download, teen patti gold chips purchase apk, teen patti gold apk 2026 latest version, teen patti gold apk new version, teen patti gold apk download old version uptodown |
| Search intent | Dominant: **download**. Mix: download 20, navigational 4, money-promo 1 |
| CTR hook | original vs copycats |
| Promotional wording | None. The store listing(s) state no real money or cash rewards; the hook "original vs copycats" is used instead. |
| Keyword evidence | teen patti gold apk *(download)* · teen patti gold poker *(navigational)* · teen patti gold all version apk *(download)* · teen patti gold original apk download *(download)* · teen patti gold chips purchase apk *(download)* · teen patti gold 2025 apk *(download)* · teen patti gold apk old *(download)* · teen patti gold apk 2026 latest version *(download)* · teen patti gold apk original *(download)* · teen patti gold apk new version *(download)* |
| Overlaps | none detected |
| Needs on page | Section: how to identify the original listing |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="bingo-101"></a>Bingo 101
| Field | Value |
|---|---|
| Profile | `/apps/bingo-101/` · site-confirmed · indexed |
| Current title | Bingo 101 APK & Game: New Version, Login & All Apps |
| **Proposed title** | **Bingo 101 APK & Game: New Version, Login & All Apps** (51) |
| Current description | Bingo 101 is searched as a new APK, as a game and for login passwords. See what we could verify about Bingo 101, its publisher and the risks of shared logins. |
| **Proposed description** | **Bingo 101 is searched as a new APK, as a game and for login passwords. See what we could verify about Bingo 101, its publisher and the risks of shared logins.** (158) |
| Primary keyword | bingo 101 apk |
| Secondary cluster | bingo 101 apk download, bingo 101 new apk, bingo 101 all apps, bingo 101 game, bingo 101 login password |
| Long-tail | bingo 101 z apk 2022, bingo 101 new apk 2022, bingo 101 game app download for android, bingo 101 game app apk, bingo 101 game free download, bingo 101 game app yono |
| Search intent | Dominant: **download**. Mix: download 15, navigational 3, login 4 |
| CTR hook | new version & login |
| Promotional wording | None. No verified offer exists; the hook "new version & login" is used instead. |
| Keyword evidence | bingo 101 apk download *(download)* · bingo 101 new apk *(download)* · bingo 101 all apps *(navigational)* · bingo 101 game *(navigational)* · bingo 101 z apk 2022 *(download)* · bingo 101 new apk 2022 *(download)* · bingo 101 login password *(login)* · bingo 101 game app download for android *(download)* · bingo 101 apk new *(download)* · bingo 101 apk game *(download)* |
| Overlaps | "bingo 101 z apk 2022" → 101Z |
| Needs on page | Section: login safety |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="ind-bingo"></a>IND Bingo
| Field | Value |
|---|---|
| Profile | `/apps/ind-bingo/` · site-confirmed · indexed |
| Current title | IND Bingo APK: Login, 365 & 789 Versions Explained |
| **Proposed title** | **IND Bingo APK: Login, 365 & 789 Versions Explained** (50) |
| Current description | IND Bingo is searched with logins, promo codes and 365 or 789 variants. Find what we could verify about IND Bingo and how its versions relate to similar names. |
| **Proposed description** | **IND Bingo is searched with logins, promo codes and 365 or 789 variants. Find what we could verify about IND Bingo and how its versions relate to similar names.** (159) |
| Primary keyword | ind bingo |
| Secondary cluster | ind bingo apk download, ind bingo apk, ind bingo yono apk, ind bingo app, ind bingo 365 |
| Long-tail | ind bingo apk download link, ind bingo apk download old version, ind bingo apk download (latest 2025), ind bingo game download apk, ind bingo game app apk old version, ind bingo download apk for android |
| Search intent | Dominant: **download**. Mix: download 18, navigational 2, money-promo 1, login 2, noise 10 |
| CTR hook | 365 & 789 versions |
| Promotional wording | None. No verified offer exists; the hook "365 & 789 versions" is used instead. |
| Keyword evidence | ind bingo apk download *(download)* · ind bingo apk *(download)* · ind bingo yono apk *(download)* · ind bingo app *(navigational)* · ind bingo 365 *(navigational)* · ind bingo 789 apk *(download)* · ind bingo promo code *(money-promo)* · ind bingo login password *(login)* · ind bingo apk download link *(download)* · ind bingo apk download old version *(download)* |
| Overlaps | none detected |
| Needs on page | Section: variants; why promo codes are a red flag (no codes published) |
| Checks | pass |
| Approval | ☐ Pending owner review |

### <a id="789-jackpots"></a>789 Jackpots
| Field | Value |
|---|---|
| Profile | `/apps/789-jackpots/` · site-confirmed · indexed |
| Current title | 789 Jackpots App: Publisher & Links to Other 789 Apps |
| **Proposed title** | **789 Jackpots App: Publisher & Links to Other 789 Apps** (53) |
| Current description | 789 Jackpots is a jackpot app name on Yono lists, and "789" also appears in 101Z and IND Bingo searches. See what is known about 789 Jackpots and its publisher. |
| **Proposed description** | **789 Jackpots is a jackpot app name on Yono lists, and "789" also appears in 101Z and IND Bingo searches. See what is known about 789 Jackpots and its publisher.** (160) |
| Primary keyword | 789 jackpots |
| Secondary cluster | (exact name only) |
| Long-tail | none found |
| Search intent | Dominant: **navigational (no suggestions; brand lookup assumed)**. Mix: n/a |
| CTR hook | the '789' name overlap |
| Promotional wording | None. No verified offer exists; the hook "the '789' name overlap" is used instead. |
| Keyword evidence | no suggestions returned for any of the 6 queries |
| Overlaps | none detected |
| Needs on page | Cross-links to 101Z and IND Bingo |
| Checks | pass |
| Approval | ☐ Pending owner review |
