# MindMarket — evidence notes

Date: 2026-12-24
Target: `https://mindmarket.com/`
Scope: owner authorized this reverse-engineering rebuild.

## Method

1. Fetched the public HTML (`resources/index.html`, 335 KB) and response
   headers (`resources/headers.txt`).
2. Extracted the inline CSS (`resources/style.css`, 172 KB) and the inline
   scripts / lazy chunks (`resources/js/`).
3. Opened the page in a cloud browser at 1440×900 and 390–499 px wide, closed
   the cookie banner and took screenshots while scrolling
   (`evidence/screenshots/desk-*.png`, `d-*.png`).
4. Read the page DOM, computed geometry and menu content from the live page.
5. Downloaded every image, font, Rive file and SVG the page uses into
   `public/assets/` and rebuilt the home page in React + TypeScript.
6. Compared the rebuild at the same scroll offsets and tested the main
   interactions (`evidence/screenshots/clone-*.png`).

## Observed facts

| Fact | Value |
| --- | --- |
| Generator | Astro v5.17.1, hosted on Netlify |
| Font | Inter 400 / 500 / 700, latin subset, woff2 |
| Colours | beige `#f5f1e4`, beige-500 `#e0dbce`, charcoal `#2c2e2a`, green `#8ed462`, yellow `#f5e211`, pink `#ebc1ff`, red `#ff705d`, blue `#2ba0ff` |
| Breakpoints | 2xs 400, xs 500, sm 700, md 1000, lg 1200, xl 1400, 2xl 1600, 3xl 1800, 4xl 2000, 5xl 2400 (px) |
| Radius | sm 10 px, md 15 px, lg 35 px |
| Smooth scroll | Lenis (`.lenis` class on `<html>`) |
| Animations | Rive (`@rive-app/canvas`), 14 `.riv` files, GSAP for the path draw |
| Images | DatoCMS assets (`www.datocms-assets.com/166003/...`) |
| Analytics | GTM `G-WBFH893NER`, Meta Pixel `4471683339809331`, LinkedIn `10630225`, Microsoft Ads UET; all behind a cookie consent tool. Not copied. |
| Title | `Real human insights \| MindMarket` |

### Section geometry at 1440×900 (live and rebuild)

| Section | Top (px) | Height (px) |
| --- | --- | --- |
| `.c-hero-home` | 0 | 900 |
| `.c-homepage-timeline` | 900 | 5249 |
| Deluxe callout | 6149 | 1202 |
| Audience parallax block | 7351 | 848 |
| `.c-numbers-stack` | 8199 | 2466 |
| `.rounded-lg.bg-beige-500` (articles + brands) | 10665 | 2101 |
| `footer.c-footer` | 12766 | 901 |
| Document height | — | 13667 (at page top), 11957 after scrolling |

The rebuild produced the same numbers in the cloud browser.

### Content sources

- Menu, footer, article titles, brand order and number cards were read from
  the live DOM and stored typed in `src/data/site.ts`.
- Inline SVG icons (logo mascot, wordmark, arrows, chevrons, burger, numbers
  icons, preloader mascot, parallax overlays) were extracted from the live
  HTML into `evidence/icons.json` and turned into React components in
  `src/components/Icons.tsx`.
- The timeline path SVGs and their drawing ranges were taken from
  `evidence/timeline-path.html` and the lazy chunk
  `resources/js/HomepageTimeline.BCaTIgOW.js`.
- Preloader timings come from
  `resources/js/Preloader.astro_astro_type_script_index_0_lang.xSRRisHR.js`.
- Rive reveal timings come from
  `resources/js/Rive.iUYJ15Oq.js`.
- The callout "girl pops up on hover" behaviour comes from
  `resources/js/DeluxeCallout.js`.
- The quote button cursor/smiley logic comes from
  `resources/js/ButtonQuote.LvbIvViF.js`.

### Asset mapping (live URL → local file)

| Live URL | Local file |
| --- | --- |
| `/fonts/inter-latin-{400,500,700}-normal.woff2` | `public/assets/fonts/...` |
| `/timeline/*.svg` (25 props + 5 clouds + 3 hills) | `public/assets/timeline/...` |
| `/rive/*.riv` (13 + `mindmarket_cursor_crop.riv`) | `public/assets/rive/...` |
| `1761505611-favicon.svg` | `assets/images/favicon.svg` |
| `1764069140-qualitative-research-study-design.webp` | `assets/images/menu-services.webp` |
| `1763390946-methodology3.webp` | `assets/images/menu-methodology.webp` |
| `1762640405-cb5831…5e960fa.png` (focal crop) | `assets/images/menu-sectors.png` |
| `1789590561-strategy-desk-review.webp` | `assets/images/menu-strategy.webp` |
| `1763457633-contact4.webp` | `assets/images/menu-contact.webp` |
| `1763456118-about-us-3.webp` | `assets/images/menu-about.webp` |
| `1763458058-insight.webp` | `assets/images/menu-insights.webp` |
| `1770359785-international-qualitative-research-focus-group.webp` | `assets/images/article-international.webp` |
| `1791828455-cost-guide-hero-reading-a-research-quote.webp` | `assets/images/article-cost-guide.webp` |
| `1774886014-apple-mac-purchase-ux-research-consumer-study.webp` | `assets/images/article-apple-mac.webp` |
| `1771421344-amazon-prime-ethnographic-research-teen-streaming-living-room.webp` | `assets/images/article-amazon-prime.webp` |
| `1761409698-mm-audience-front.png` | `assets/images/audience-front.png` |
| `1761409711-mm-audience-bg.jpg` | `assets/images/audience-bg.jpg` |
| brand logo files (20 raster + 2 SVG + Discord icon) | `assets/brands/<original name>` |
| `/_astro/ESOMAR_corporate2025_blk_RGB.DxHmmlbD.png` | `assets/brands/esomar.png` |
| `rive.wasm` from the Rive package | `assets/rive/rive.wasm` |

Images were requested at higher sizes than the page's lazy placeholders
(menu photos 600×800, article images 900–1400 px wide, audience images
2400 px wide, brand logos 200×200) so the rebuild stays sharp on retina
screens.

## Inferred (not stated by the site)

- The `.c-tile-animated_bg.-white` layer covers the coloured layer inside it,
  so cards read as white with a 1 px coloured rim. The rebuild keeps the same
  layers and therefore the same look.
- The original scroll library adds `is-inview` when an element is 20 % inside
  the viewport (from `data-scroll-offset="20%"`). The rebuild uses an
  IntersectionObserver with a −20 % bottom margin.
- Parallax factors (`data-scroll-speed`) were mapped to the rebuild's
  `data-parallax` attribute. Overlay SVGs in the audience band use −0.05 as on
  the live page; the two photos use small positive values so the image never
  shows a gap inside its clipped box.

## Unknowns / not verified

- The site served updated content between screenshots (e.g. article list or
  Rive frames). Text captured in `src/data/site.ts` matches the DOM read on
  2026-12-24.
- Cookie consent dialog and analytics were not copied.
- The preloader curtain animation was exercised without console errors, but
  the exact frame sequence at 0–1 s was not compared side by side.
- Safari / Firefox were not tested. Only Chromium (cloud browser) was used.

## Inner pages and final verification (2026-12-24)

All 179 inner routes were crawled to `resources/pages/`, converted by
`scripts/extract-content.mjs` into `public/content/`, and checked in Chromium
against the live site.

- **Build:** `npx tsc --noEmit` exits 0; `npm run build` exits 0 (CSS 367 kB,
  JS 933 kB, only the >500 kB chunk warning).
- **Smoke test, all 179 routes (1440×900):** 0 page errors, 0 broken images,
  all document titles match `public/content/index.json`. Titles were read
  again with a wait for content load: 23 routes that were read too early all
  passed.
- **Height parity, clone vs live (document scrollHeight, 1440×900):**
  home 13667, `/about-us` 12207, `/pricing` 11727, `/articles` 4382,
  `/articles/page/2` 3901, `/articles?types=case-studies` 4344,
  `/contact-us` 2416, `/network` 13021, `/services` 15790,
  `/privacy-policy` 13074, `/synthetic-users-real-people` 11086 vs 11087,
  `/customer-led-strategy` 39711, `/customer-led-strategy/growth` 7657,
  `/methodology/focus-groups` 22210 — equal except the 1 px rounding above.
- **Height parity, mobile 390×844:** home, about-us, pricing, articles,
  network, customer-led-strategy, services, focus-groups, contact-us — all
  equal to live (contact-us 3128, focus-groups 26330, about-us 11478,
  network 12903).
- **Pricing estimator:** 8 states clicked on clone and live; ranges, units,
  summary rows, hint lines, brief text, hidden speed step and animated
  number settle — 0 differences. The live site's ranges changed since the
  first capture (e.g. recruit/3/niche/fast is now $37,000 to $97,500); the
  clone reads the current live `data-config`, so it matches today.
- **Articles filters:** toggle, checkbox behaviour, Apply filter, URL, card
  counts, labels, pager links, page 2 (11 cards, 3901), heights (4407
  filtered, 4344), Escape and click-outside close — 0 differences to live.
- **Contact form:** mobile block above the form ("Trusted by" strip with 3
  rails / 3 clones, 108 px) and single-pattern rails added; desktop card
  rails 3 rails with 6 clones match live.
- **Faults found and fixed in this pass:**
  - Extractor trimmed the space at the edge of inline tags
    ("screening.Six people"); fixed in `scripts/extract-content.mjs`, all
    content regenerated. This also removed the 23 px mobile gap on
    `/methodology/focus-groups`.
  - Estimator hid the whole questions wrapper for Ongoing listening instead
    of only the speed fieldset; hint order and monthly formula did not match
    the live script. Now matches live in all tested states.
  - Contact page missed the mobile-only brand strip above the form.
  - Customer-Led Strategy hero fit, manifesto words, decision-case tracker,
    hub dialogs, brand rails and card carousels had no behaviour; added in
    `src/hooks/useSiteComponents.ts` (dialog bodies generated from the 10
    detail pages).
  - `vite.config.ts` now reads preview hostnames from
    `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` (Vite 7 only applies it when
    `server.allowedHosts` is an array).
- **Known differences (not faults):**
  - `c-manifesto` on `/about-us` and `/network` does not fade words in on
    scroll (live uses GSAP SplitText); the text is fully visible instead.
    Page heights match live.
  - Card carousel is a light replacement for Swiper: same slide widths,
    next/prev buttons and drag settle, without Swiper's inertia.
  - Hub dialogs read their 4 parts from the generated data file instead of
    fetching the detail page HTML.
  - Live quirk copied as-is: `/services/moderation` is a 404 on the live site
    and in the clone; the live cookie banner is not rebuilt.

## Loading speed and final polish (2026-12-24)

- **Content prefetch:** an inline script in `index.html` starts the fetch of
  `/content/<path>.json` while the HTML parses. In the production preview the
  JSON request starts at 160–310 ms (before: after bundle load).
- **Code split:** routes are `React.lazy` chunks (HomePage 23 kB, ContentPage
  32 kB, ArticlesIndexPage 21.5 kB); `clsDialogs` (26 kB) loads on dialog
  open; `@rive-app/canvas` (378 kB) loads on demand through `loadRive()` in
  `src/lib/rive.ts`. Vite manual chunks separate react, motion, rive, lenis.
  Before: one 933 kB (271 kB gzip) JS file. After: main 54 kB (20 kB gzip),
  react 222 kB (69 kB gzip), motion 133 kB (44 kB gzip), CSS 367 kB
  (55 kB gzip) plus the page chunk.
- **Measured (production preview, Chromium 1440×900):** content in the DOM
  0.65 s (/pricing), 0.88 s (/network), 1.42 s (/customer-led-strategy),
  1.90 s (/about-us, first cold visit); live site 0.64–0.83 s. Client side
  navigation home → /pricing took 1.08 s including the page transition.
- **Manifesto reveal added:** `c-manifesto` on `/about-us` and `/network`
  now splits into word spans and fades from 0.3 to 1 on scroll (57 and 73
  words). Desktop and mobile heights still match live (about-us 12207 /
  11478, network 13021 / 12903).
- **Broken font URLs fixed:** three `@font-face` rules in `pages.css` pointed
  at `/fonts/…` instead of `/assets/fonts/…`; this caused a font decode
  warning on `/network`. Console is clean now.
- Hero, dialog, carousel, filter, form and home checks repeated after the
  split: 0 page errors, no broken images.
