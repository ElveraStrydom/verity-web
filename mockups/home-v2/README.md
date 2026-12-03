# Verity home page v2 — MOCKUP (3 Dec 2026)

**This is a mockup for Elvera to review. It is not live. Never copy this folder to the server.**
It has `noindex,nofollow`, a "MOCKUP for Elvera · not live · 3 Dec 2026" strip at the top, and
dead links. It reuses the live `../../styles.css` (colours, fonts, header, footer, FAQ, buttons)
and adds `mock.css` and a tiny `mock.js` (scroll-in fade, cookie banner close). It makes no
network requests: system fonts only, no analytics, no YouTube, no libraries.

The approved plan: "one scroll is one woman's month". Each step is one real Sample screen or one
placeholder, with very few words.

Open `index.html` straight from disk in a browser. Pictures of it are in `shots/`.

## Placeholders (dashed boxes, labelled PLACEHOLDER: or MOCKUP NOTE:)

| Where | What goes there | Who supplies it |
|---|---|---|
| First screen, phone | Short silent loop "A month in 20 seconds"; a still picture shows first. The play mark sits on the caption line, not on the picture | Not named in the plan (still today: the Home Sample screen) |
| 2. Sound familiar? | Painted character from our videos | Not named in the plan (video artwork) |
| 6. Watch | Short silent clips 1, 2, 3; tap opens the full video on YouTube | Iris chooses |
| 8. Report | Page 1 "since 12 Oct" wording is being fixed | Lux |
| 9. Laugh with us | One Bella vs Peri episode, only once it is public | Not named in the plan |
| 10. Who made this | Elvera's three lines on why she built Verity, in her own words, from the video script | Iris |
| 12. Get it | Google Play button, the day Android is live | Appears when Android is live |
| 12. Get it | "Send Verity to a friend" does nothing yet | Not named in the plan |
| Footer | Gabsor badge: EU and UK representative (hosted on our site, links to Gabsor) | Not named in the plan |
| 11. For the people around you | Each card says "PLACEHOLDER: opens its own short page"; the cards are not links yet | Pages not written yet |
| 10. Who made this | "Where our facts come from" is a dead link (`#`) | Page not written yet |
| Bottom | Cookie banner is a mock: both buttons only close it; nothing is stored or loaded | — |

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
| `../../assets/vera-avatar.webp`, `app-store-badge.svg`, `app-store-qr.svg`, `favicon-*.png` | Existing site assets, referenced, not copied |

## Weight (measured from the files on 3 Dec 2026)

- **First screen: about 128 KB** — `index.html` 18.5, `styles.css` 32.8, `mock.css` 17.2, `mock.js` 1.1,
  favicons 13.2, `screen-home.webp` 34.7, App Store badge 10.6.
- **Whole page: about 628 KB on desktop, 616 KB on a phone** — the above plus the five other
  screens, founder photo, report pages 2–7, Vera avatar and QR (445 KB together), plus report
  page 1 (55.5 KB whole on desktop, 42.8 KB top-half crop on a phone). Everything below the
  first screen uses `loading="lazy"` with width and height set.
- The seven full-size report pages (499 KB together) load only when she taps a page.

## Checked

- 360px and 1280px wide: no sideways scrolling of the page (`scrollWidth == innerWidth` in both);
  only the report pages row scrolls sideways, on purpose.
- Light and dark (`prefers-color-scheme`, same as the live site). Sample pictures stay light, in a
  neutral frame.
- Text size 130% (root font size): nothing overlaps; header button stays on one line; "Send Verity to a friend" wraps inside its button with room to the edge.
- Phone first screen (360×780): the mockup strip, header, midlife line, headline, the Home Sample screen (top part, Sample band readable), its caption, "Free on iPhone" and the App Store badge are all above 780px. With the cookie banner showing, the banner covers "Free on iPhone" and the badge.
- No broken images; zero non-file requests.
- `prefers-reduced-motion: reduce` turns the scroll-in fade off (content is shown at once).

## Not checked

- iPhone Safari (only Chromium, via Playwright).
- A screen reader (alt text and headings are written, but no one has listened to it).
- Real slow-network timing (weights are measured from files, not from a throttled load).
- Real touch scrolling of the report row on a phone.

## Known, not fixed in this mockup

- The Trends sample says "Much the same either way", so it shows no visible pattern. It needs a
  different sample pair or seed data (app side, for Juno).
- The Support person picture does not show the "you choose what they see" choices; that screen
  was not captured (app side, for Juno).
- Home shows "Logged 5:40 am" and says "hot flushes" where other screens say "hot flashes"
  (app side, for Juno).
- The header "Get the app" goes to the App Store only, until Android is live.
- On a phone, the text inside the report page 1 crop is still small (about 9px), because the
  page is A4-shaped. Tapping any page opens it full size.
