# Verity home page v2 — MOCKUP (3 Dec 2026)

**This is a mockup for Elvera to review. It is not live. Never copy this folder to the server.**
It has `noindex,nofollow` and a "MOCKUP for Elvera · not live · 3 Dec 2026" strip at the top
(on phones it shortens to "MOCKUP · not live"). It reuses the live `../../styles.css` (colours,
fonts, header, footer, FAQ, buttons), adds `mock.css` and `mock.js`, and makes no network
requests: system fonts only, no analytics, no YouTube, no libraries.

The approved plan: "one scroll is one woman's month". Each step is one real Sample screen or one
placeholder, with very few words.

## It is interactive

Elvera reviews the whole page and checks the navigation herself:

- **Header menu**: How it works, Ask Vera, Doctor report, About us, Questions, and "Get the app"
  (App Store, new tab). On phones the menu opens from the Menu button (aria-expanded; Escape,
  a choice or a tap outside closes it). The open menu sits above the cookie banner. The menu
  items are this mockup's proposal.
- **Own pages** are views inside the same `index.html`, opened by the address: `#about`,
  `#support`, `#clinicians`, `#workplaces`, `#facts`. Each has the real header and footer, a
  heading, placeholder boxes, and "Back to the home page" at the top and bottom (back to the
  section she came from). The logo opens the top of the home page. The browser Back button
  works and returns her to where she was. Any other address shows the home page.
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
| First screen | Short silent loop "A month in 20 seconds"; a still picture shows first. The play mark sits on the caption line, not on the picture | Not named in the plan (still today: the Home Sample screen) |
| 2. Sound familiar? | Painted character from our videos | Not named in the plan (video artwork) |
| 6. Watch | Short silent clips 1, 2, 3; tap opens the full video on YouTube | Iris chooses |
| 8. Report | Page 1 "since 12 Oct" wording is being fixed | Lux |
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
"SAMPLE · made-up data" band. They come from the capture session of **3 Dec 2026** on the
**`juno/sample-data`** build (light mode). For the screens, the phone status bar and the Android
navigation bar were cropped out with Python PIL; the Sample band was kept.

| File | Source capture |
|---|---|
| `img/screen-home.webp` (540×964) | `01a-home-top-light.png`, starting at the "Good afternoon, Sarah" card (the "Switch to supporting" card is cut out); Sample band kept |
| `img/screen-log.webp` (540×1146) | `08b-log-symptom-ticked-and-rated-light.png` (a cut-off line at the top was also removed) |
| `img/screen-trends.webp` (540×1160) | `03c-trends-two-things-chart-light.png` |
| `img/screen-ask-vera.webp` (540×1160) | `04b-ask-vera-answer-light.png` |
| `img/screen-watch.webp` (540×1160) | `11a-ask-vera-watch-light.png` |
| `img/screen-support.webp` (540×1160) | `05-support-person-light.png` |
| `img/report-1.webp` (900×1380) | `09a-report-page-1.png` (desktop: whole page) |
| `img/report-1-top.webp` (720×1032) | `09a-report-page-1.png`, top half (Wants help with, 90 days at a glance, Most noted symptoms), side margins trimmed, Sample band kept (phones, via `<picture>`) |
| `img/report-1-full.webp` … `report-7-full.webp` (1240×1901) | `09a-report-page-1…7.png` at full size; loaded only when she taps a page |
| `img/report-2…7.webp` (600×920) | `09a-report-page-2…7.png` (600 wide: they show at 230–260px, so 600 covers a 2x screen) |
| `img/founder.webp` (600×750) | Elvera's photo from Google Drive, cropped to head and shoulders |
| `../../assets/vera-avatar.webp`, `app-store-badge.svg`, `app-store-qr.svg`, `../../favicon-96.png` (Verity mark) | Existing site assets, referenced, not copied; the preview build copies them into `preview/assets/` (the mark as `verity-mark.png`) |

## Weight (measured from the files on 3 Dec 2026)

- `index.html` 26 KB, `mock.css` 23 KB, `mock.js` 7 KB (plus the live `styles.css` 33 KB).
- The preview build is 27 files, about 1.18 MB in all: `page.html` about 79 KB (all CSS and JS
  inside), the six app screens, founder photo, report pages (small and full size), Vera portrait,
  App Store badge and QR, and the Verity mark. Below the first screen, pictures use
  `loading="lazy"` with width and height set; the seven full-size report pages load only when
  she taps a page.

## Checked (3 Dec 2026, Chromium via Playwright, on the preview build)

- Every header item, card, footer link, Back link, the logo, browser Back, direct addresses
  (`#about` …) and an unknown address, at 390×844 and 1366×768. FAQ, share note, cookie banner,
  Light/Dark both ways, Escape and tap-outside for the phone menu, skip link.
- No request other than `file://`; no console errors.
- No sideways scrolling at 360, 390, 768 and 1366 wide, home and every own page (only the
  report pages row scrolls sideways, on purpose).
- Every link and button is at least 48×48 at 390 wide (the in-sentence "Privacy policy" link in
  the cookie banner is the one exception).
- Contrast in light and dark: text 5.16:1 or more, control edges 5.63:1 or more.
- Light/Dark switch: the forced look is byte-identical to the system look, home and every own
  page, phone and laptop.
- Text at 200%: no sideways scrolling; the strip and header wrap onto two lines each.
- `prefers-reduced-motion: reduce` turns the scroll-in fade off (content is shown at once).

## Not checked

- iPhone Safari, and the page inside the claude.ai host (only Chromium with a look-alike wrapper).
- A screen reader (alt text and headings are written, but no one has listened to it).
- Real slow-network timing.
- Real touch scrolling of the report row on a phone.

## Known, not fixed in this mockup

- The sample app pictures are the 3 Dec captures. The Home picture shows "Logged 5:40 am" and the
  Trends picture says "Much the same either way". A MOCKUP NOTE by the hero phone and by "See your
  pattern." says "these sample pictures are being retaken on 4 Dec." When the retakes land,
  rewrite the Trends alt text (and the Home alt text) to the new picture's numbers and words;
  today both alt texts describe the pictures that are shown.
- "Sound familiar?" lines are short speech bubbles with no names, faces or stars, so they read as
  common feelings, not reviews from real women. Left as they are.

- The Trends sample says "Much the same either way", so it shows no visible pattern. It needs a
  different sample pair or seed data (app side, for Juno).
- The Support person picture does not show the "you choose what they see" choices; that screen
  was not captured (app side, for Juno).
- Home says "hot flushes" where other screens say "hot flashes" (app side, for Juno).
- The header "Get the app" goes to the App Store only, until Android is live.
- On a phone, the text inside the report page 1 crop is still small (about 9px), because the
  page is A4-shaped. Tapping any page opens it full size.
- On a 360×780 phone the taller mockup strip (with the Light/Dark buttons) pushes "Free on
  iPhone" and the App Store badge just below the first screen; the cookie banner covered them
  before anyway.
