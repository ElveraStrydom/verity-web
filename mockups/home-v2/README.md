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
| First screen, phone | Short silent loop "A month in 20 seconds"; a still picture shows first | Not named in the plan (still today: the Home Sample screen) |
| 2. Something's changed | Painted character from our videos | Not named in the plan (video artwork) |
| 6. Watch | Short silent clips 1, 2, 3; tap opens the full video on YouTube | Iris chooses |
| 8. Report | Page 1 "since 12 Oct" wording is being fixed | Lux |
| 9. Laugh with us | One Bella vs Peri episode, only once it is public | Not named in the plan |
| 10. Who made this | Elvera's three lines on why she built Verity, in her own words, from the video script | Iris |
| 12. Get it | Google Play button, the day Android is live | Appears when Android is live |
| 12. Get it | "Send Verity to a friend" does nothing yet | Not named in the plan |
| Footer | Gabsor badge: EU and UK representative (hosted on our site, links to Gabsor) | Not named in the plan |
| 11 and 10 | The three audience pages and "Where our facts come from" are dead links (`#`) | Pages not written yet |
| Bottom | Cookie banner is a mock: both buttons only close it; nothing is stored or loaded | — |

## Where each picture came from

All app screens and report pages show a **made-up woman, "Sarah"**, and each carries its own
"SAMPLE · made-up data" band. They come from the capture session of **3 Dec 2026** on the
**`juno/sample-data`** build (light mode). For the screens, the phone status bar and the Android
navigation bar were cropped out with Python PIL; the Sample band was kept.

| File | Source capture |
|---|---|
| `img/screen-home.webp` (540×1160) | `01a-home-top-light.png` |
| `img/screen-log.webp` (540×1146) | `08b-log-symptom-ticked-and-rated-light.png` (a cut-off line at the top was also removed) |
| `img/screen-trends.webp` (540×1160) | `03c-trends-two-things-chart-light.png` |
| `img/screen-ask-vera.webp` (540×1160) | `04b-ask-vera-answer-light.png` |
| `img/screen-watch.webp` (540×1160) | `11a-ask-vera-watch-light.png` |
| `img/screen-support.webp` (540×1160) | `05-support-person-light.png` |
| `img/report-1.webp` (900×1380) | `09a-report-page-1.png` |
| `img/report-2…7.webp` (600×920) | `09a-report-page-2…7.png` (600 wide: they show at 230–260px, so 600 covers a 2x screen) |
| `img/founder.webp` (600×750) | Elvera's photo from Google Drive, cropped to head and shoulders |
| `../../assets/vera-avatar.webp`, `app-store-badge.svg`, `app-store-qr.svg`, `favicon-*.png` | Existing site assets, referenced, not copied |

## Weight (measured from the files on 3 Dec 2026)

- **First screen: about 130 KB** — `index.html` 16.2, `styles.css` 32.8, `mock.css` ~15, `mock.js` 1.1,
  favicons 13.2, `screen-home.webp` 40.9, App Store badge 10.6.
- **Whole page: about 630 KB** — the above plus the five other screens (174), founder photo (72),
  seven report pages (220), Vera avatar (31) and the QR (3). Everything below the first screen
  uses `loading="lazy"` with width and height set.

## Checked

- 360px and 1280px wide: no sideways scrolling of the page (`scrollWidth == innerWidth` in both);
  only the report pages row scrolls sideways, on purpose.
- Light and dark (`prefers-color-scheme`, same as the live site). Sample pictures stay light, in a
  neutral frame.
- Text size 130% (root font size): nothing overlaps; header button stays on one line.
- No broken images; zero non-file requests.
- `prefers-reduced-motion: reduce` turns the scroll-in fade off (content is shown at once).

## Not checked

- iPhone Safari (only Chromium, via Playwright).
- A screen reader (alt text and headings are written, but no one has listened to it).
- Real slow-network timing (weights are measured from files, not from a throttled load).
- Real touch scrolling of the report row on a phone.
