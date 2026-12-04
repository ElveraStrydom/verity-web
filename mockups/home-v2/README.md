# Verity home page v2 — MOCKUP (4 Dec 2026)

**This is a mockup for Elvera to review. It is not live. Never copy this folder to the server.**
It has `noindex,nofollow` and a "MOCKUP for Elvera · not live · 4 Dec 2026" strip at the top
(on phones it shortens to "MOCKUP · not live"). It reuses the live `../../styles.css` (colours,
fonts, header, footer, FAQ, buttons), adds `mock.css` and `mock.js`, and makes no network
requests: system fonts only, no analytics, no YouTube, no libraries.

The approved plan: "one scroll is one woman's month". Each step is one real Sample screen (two
steps add a small second picture) or one placeholder, with very few words.

The first screen uses Rowan's words of 4 Dec, which Iris confirmed, copied exactly: the label
"For perimenopause and menopause" (inside the `<h1>`), the headline "Something's changed. Now you
can see what.", the A1 sentence, five jump links (Log · Your patterns · Ask Vera · Bring someone
along · Doctor report), "Free on iPhone" with the App Store button, and "Here for someone else?
For partners · For clinicians · For workplaces". The page title is "Verity: free perimenopause and
menopause app" and the meta description is the A1 sentence. As Rowan's doc says, the slogan
"Your body's truth, in your hands." is not on the first screen: it is the heading of the last
section (the one that was "Get it and share it.") and a line in the footer; it is also still on
`#about`.

## It is interactive

Elvera reviews the whole page and checks the navigation herself:

- **First screen**: the five jump links go down the page to `#log`, `#pattern`, `#vera`,
  `#bring` and `#report`; "For partners", "For clinicians" and "For workplaces" open `#support`,
  `#clinicians` and `#workplaces`. On phones (560px and narrower) the question sits on its own
  line and the dots between the three links are hidden, so no dot is left at the end of a line.
- **Header menu**: How it works, Ask Vera, Doctor report, About us, Questions, and "Get the app"
  (App Store, new tab). On phones the menu opens from the Menu button (aria-expanded; Escape,
  a choice or a tap outside closes it). The open menu sits above the cookie banner. The menu
  items are this mockup's proposal.
- **Own pages** are views inside the same `index.html`, opened by the address: `#about`,
  `#support`, `#clinicians`, `#workplaces`, `#facts`. Each has the real header and footer, a
  heading, placeholder boxes, and "Back to the home page" at the top and bottom. "Back to the
  home page" and the browser Back button do the same thing: they return her to the place on the
  home page she tapped from, whichever link opened the page (first screen, header menu, the
  cards in section 11, the footer), and also after she went on from one own page to another.
  `mock.js` numbers each history entry (`history.state`) to tell a step back from a new tap.
  An own page opened cold by its address has no home page behind it, so "Back to the home page"
  opens the top of the home page. The logo opens the top of the home page. Any other address
  shows the home page. Links inside an own page to a home section (such as "See the sample
  report") still go to that section.
- **"For the people around you"** cards say "Read more" (screen readers hear "Read more: for
  clinicians" and so on) and open `#support`, `#clinicians`, `#workplaces`.
  "Where our facts come from" opens `#facts`; "More about us" opens `#about`.
- **Footer**: the five own pages and Questions; Privacy, Terms, Delete account and Consumer
  health data open the live pages on veritywomen.com in a new tab. The support email is plain
  text she can select (no mailto).
- **Light / Dark** buttons in the mockup strip override the system setting for this visit
  (never stored). With neither tapped the page follows the system, like the live site.
  `mock.css` re-declares the styles.css dark tokens under `:root[data-theme="dark"]` and the
  light ones under `:root[data-theme="light"]`; `build-preview.mjs` fails if they drift from
  styles.css.
- FAQ items open and close. "Send Verity to a friend" shows a marked MOCKUP note. Report pages
  open full size in a new tab. The cookie banner is a mock: both buttons only close it.
- Without JavaScript the home page still shows in full (no fades, no menu button, no Light/Dark
  buttons); the own pages cannot be opened.

## How to open it

- On this computer: open `index.html` straight from disk in a browser.
- For Elvera's laptop and phone (one private link, nothing to install): run
  `node mockups/home-v2/build-preview.mjs`. It writes `preview/` (git-ignored): `page.html` with
  all CSS and JS inlined and no `<html>/<head>/<body>` tags (the host adds them), plus the
  pictures at relative paths (`img/…`, `assets/…`). It prints the files and sizes, and fails if
  the page points outside the folder, at an absolute path, at an external stylesheet or script,
  at `href="#"`, or if the Light/Dark tokens drifted. Juno hosts `preview/` as a private
  claude.ai Artifact.
- Pictures of it are in `shots/`, taken from the preview build.

## Placeholders (dashed boxes, labelled PLACEHOLDER:, MOCKUP NOTE: or MOCKUP:)

| Where | What goes there | Who supplies it |
|---|---|---|
| First screen | Short silent loop "A month in 20 seconds"; a still picture shows first. The play mark sits on the caption line, not on the picture | Not named in the plan (still today: part of the Home Sample screen) |
| 2. Sound familiar? | Painted character from our videos | Not named in the plan (video artwork) |
| 6. Watch | Short silent clips 1, 2, 3; tap opens the full video on YouTube | Iris chooses |
| 8. Report | Page 1 "since 14 Aug" (under the 50 mcg patch) wording is being fixed | Lux |
| 9. Laugh with us | One Bella vs Peri episode, only once it is public | Not named in the plan |
| 10. Who made this | Elvera's three lines on why she built Verity, in her own words, from the video script | Iris |
| 12. Get it | Google Play button, the day Android is live | Appears when Android is live |
| 12. Get it | "Send Verity to a friend" shows "MOCKUP: this will open your phone's share sheet" | Not named in the plan |
| Footer | Gabsor badge: EU and UK representative (hosted on our site, links to Gabsor) | Not named in the plan |
| `#about` | Why Elvera built Verity, in her own words; the rest of the page | Iris (her words); page not written |
| `#support` | What a support person can see and do, and how they are invited | Page not written |
| `#clinicians` | What the page tells clinicians about Verity and the report a patient may bring | Page not written |
| `#workplaces` | What the page tells employers and workplaces | Page not written |
| `#facts` | How we choose sources, and the list of sources behind Vera's answers | Page not written |
| Bottom | Cookie banner is a mock: both buttons only close it; nothing is stored or loaded | — |

On the page itself placeholders say "the team", never an agent's name; the table above keeps
the names. The own pages carry only lines already on the home page (for example "No pharma money. We
don't sell HRT or supplements.") plus their placeholders. Nothing else on them is written yet.

## Where each picture came from

All app screens and report pages show a **made-up woman, "Sarah"**, and each carries its own
"SAMPLE · made-up data" band. All are the **labelled light** copies (the band is part of the
capture). For the screens, the phone status bar (rows 97–159 of the 1080×2497 capture) and the
Android navigation bar (row 2362 down) were cropped out with Python PIL; the band (rows 0–96)
was kept and joined straight onto the part used. Sizes below are measured from the files.

**4 Dec 2026 captures** (branch `juno/sample-data` at 3a07e7ab):

| File | Source capture |
|---|---|
| `img/screen-home.webp` (540×636, 20 KB) | `01c-home-report-card-light.png`, rows 160–1334: the energy chart card and "Report for my doctor · Built from 90 logged days." It stops above the "James noted" card. Not `01a`: on `01a` the "What causes hot flushes?" text sits inside the same card as "Good morning, Sarah", so no crop starts at the greeting without it. `01c` is Iris's choice for this step |
| `img/screen-trends.webp` (540×1150, 34 KB) | `03c-trends-two-things-chart-light.png`, whole screen |
| `img/inset-trends.webp` (540×288, 13 KB) | `03b-trends-see-two-things-together-light.png`, rows 620–1099: "See two things together" and its card |
| `img/screen-support.webp` (540×1150, 46 KB) | `B6-what-james-can-see-linked-light.png`, whole screen ("What James can see", four switches on) |
| `img/inset-support.webp` (540×348, 11 KB) | `01a-home-top-light.png`, rows 1295–1894: the "James added a note about you" card |
| `img/report-1.webp` (900×1352, 56 KB) | `09a-report-page-1.png` (desktop: whole page) |
| `img/report-1-top.webp` (720×937, 41 KB) | `09a-report-page-1.png`, x 135–1104, rows 0–1261: band, header, Wants help with, 90 days at a glance, Most noted symptoms (phones) |
| `img/report-1-full.webp`, `report-4-full` … `report-7-full.webp` (1240×1863, 43–79 KB) | `09a-report-page-1, 4, 5, 6, 7.png` at full size; loaded only when she taps a page |
| `img/report-4…7.webp` (600×901, 17–33 KB) | `09a-report-page-4…7.png` |

Page 1 is two `<img>` elements, each with its own alt, and CSS shows one: the whole page above
900px wide (its alt also says what she is on: an estrogen patch, 50 mcg, and a progesterone
tablet on some days each month, and "2 conditions and 2 other medicines" in her profile), the
top crop at 900px and narrower (its alt stops at her most noted symptoms). Neither alt gives the
"since" date. Only the shown one loads (measured: `report-1-top.webp` at 390, `report-1.webp` at
1366).

The 7-page report (`09a`, notes on) has two pages that are **not on the site**: page 2 shows
Sarah's three typed questions for her doctor, and page 3 ("Her own answers") names a thyroid
condition, migraine, Levothyroxine and Sumatriptan. The page says "More pages from the same
report" and gives no page count; each picture's own footer says "Page N of 7", which is true.

**3 Dec 2026 captures, still standing** (not retaken on 4 Dec):

| File | Source capture |
|---|---|
| `img/screen-log.webp` (540×1146) | `08b-log-symptom-ticked-and-rated-light.png` (a cut-off line at the top was also removed) |
| `img/screen-ask-vera.webp` (540×1160) | `04b-ask-vera-answer-light.png` |
| `img/screen-watch.webp` (540×1160) | `11a-ask-vera-watch-light.png` |

**Other pictures**

| File | Source |
|---|---|
| `img/founder.webp` (600×750) | Elvera's photo from Google Drive, cropped to head and shoulders |
| `../../assets/vera-avatar.webp`, `app-store-badge.svg`, `app-store-qr.svg`, `../../favicon-96.png` (Verity mark) | Existing site assets, referenced, not copied; the preview build copies them into `preview/assets/` (the mark as `verity-mark.png`) |

## Weight (measured from the files on 4 Dec 2026)

- `index.html` 27 KB, `mock.css` 26 KB, `mock.js` 8 KB (plus the live `styles.css` 33 KB).
- The preview build is 25 files, 1,001 KB in all: `page.html` 84 KB (all CSS and JS inside), five
  app screens, two inset pictures, founder photo, report pages 1, 4, 5, 6, 7 (small and full
  size, plus the phone crop of page 1), Vera portrait, App Store badge and QR, and the Verity
  mark. Below the first screen, pictures use `loading="lazy"` with width and height set; the
  five full-size report pages load only when she taps a page.

## Checked (4 Dec 2026, Chromium via Playwright, on the preview build in a look-alike wrapper)

- No sideways scrolling at 360, 390, 768 and 1366 wide, light and dark (home page).
- No element of the home page, header, strip or footer reaches past the screen edge at 360 and
  390 wide, at normal text and at 200% text, light only (the report row, which scrolls on purpose,
  left out).
- No request other than `file://`; no console errors (all eight width × light/dark runs).
- Every visible link and button is at least 48×48 at 360, 390, 768 and 1366 wide, except the
  in-sentence "Privacy policy" link in the cookie banner (106×20). "Skip to content", focused
  with Tab, is 146×48 at 390 and 1366.
- Back, at 390 and 1366, both "Back to the home page" and the browser Back button; scroll
  position when she tapped → after Back (390 / 1366):
  - first-screen "For partners" and "For workplaces": 0 → 0 / 0 → 0;
  - a card in section 11 ("Clinicians"): 9978 → 9978 / 8320 → 8320 (browser Back at 1366: 8322);
  - footer "About us": 11795 → 11795 / 9626 → 9626;
  - jump link "Log", scrolled 600px further, then footer "Where our facts come from":
    2748 → 2748 / 1939 → 1939;
  - "More about us", then "Where our facts come from" inside `#about`, then "Back to the home
    page": 9078 → 9078 / 7699 → 7699;
  - header menu "About us": the header is not sticky, so she taps it at the top: 0 → 0 / 0 → 0;
  - `#about` opened cold, then "Back to the home page": the top of the home page (0);
  - "See the sample report" inside `#clinicians` still lands on the report section (72px).
  No console errors in these runs.
- The five jump links, at 390 and 1366, light and dark: each lands with its section's top 70–72px
  from the top of the window (just under the sticky strip). "For partners", "For clinicians" and
  "For workplaces" open their own pages.
- Text contrast of the new and changed text, light / dark: label 5.28 / 5.98, headline and A1
  sentence 13.98 / 14.11, jump links 8.85 / 7.22 (on their own pill), "Here for someone else?"
  13.98 / 14.11, its links 7.68 / 7.94, the dots 5.16 / 5.64, footer slogan 13.98 / 14.11, report
  MOCKUP NOTE 6.89 / 10.37, "More pages…" line 5.16 / 5.64. The slogan heading is white on the
  plum-to-teal band: 8.85 on plum, 6.08 on teal.
- Text at 200% (root font size 200%) at 360 and 390, light and dark: no sideways scrolling, and no
  word in the first screen is split across two lines (measured word by word). On phones the
  headline stops growing at 13vw, so at 200% it is 46.8px at 360 and 50.7px at 390 (the sentence
  under it is 34px); at normal text it stays 31.2px. "Bring someone along" wraps onto two lines
  inside its pill and stays readable (looked at, light and dark).
- JavaScript off (390 wide): the home page shows in full, all 13 sections visible at full
  opacity, the jump links are plain links.
- Where the store button lands: bottom edge at 733px on 360×780 (the cookie banner covers it
  until she closes the banner), 642px on 390×844, 497px on 768×1024, 638px on 1366×768.
- Every picture in `shots/` was taken from a 4 Dec build and looked at.
  `home-phone-light-large-text.jpg` was retaken after the Back, alt-text, skip-link and headline
  changes. The other ten were taken before those changes; the changes do not alter what they
  show (the headline rule only takes effect under large text, the skip link only shows on focus,
  and page 1 shows the same two pictures as before), but they were not retaken.

Checked on 3 Dec and **not re-run on 4 Dec**: every header item, every card and footer link
(only the ones in the Back list above were re-run), the logo, direct addresses other than
`#about`, and an unknown address; FAQ, share note, cookie banner,
Light/Dark both ways, Escape and tap-outside for the phone menu, skip link; the forced Light/Dark
look being byte-identical to the system look; `prefers-reduced-motion: reduce`.

## Not checked

- iPhone Safari, and the page inside the claude.ai host (only Chromium with a look-alike wrapper).
- A screen reader (alt text and headings are written, but no one has listened to it; the label
  inside the `<h1>` is read as part of the headline).
- Real slow-network timing.
- Real touch scrolling of the report row on a phone.
- The items listed above as checked on 3 Dec and not re-run.

## Known, not fixed in this mockup

- "Sound familiar?" lines are short speech bubbles with no names, faces or stars, so they read as
  common feelings, not reviews from real women. Left as they are.
- The header "Get the app" goes to the App Store only, until Android is live.
- On a phone, the text inside the report page 1 crop is still small, because the page is
  A4-shaped. Tapping any page opens it full size.
- Report page 1 says "since 14 Aug" under the 50 mcg patch (the patch's start date, not the date
  of the 50 mcg dose). A MOCKUP NOTE under page 1 says the team is fixing it.
- The Trends and Support pictures show a thin grey line at the right edge, beside the chart and
  the HRT switch: the phone's own edge-panel handle, part of the capture.
- At 1366×768 the open cookie banner overlaps the end of "Here for someone else?" until she
  closes it.
