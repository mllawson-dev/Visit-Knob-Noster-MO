# Visit Knob Noster

## How to see the site

1. Run `npm install`.
2. Run `npm run dev`.
3. Open the local address shown in the terminal.

For a production check, run `npm run lint` and `npm run build`.

## Content and source policy

This is an independent portfolio concept, not an official tourism authority website. Visitor facts and destinations were checked against the Knob Noster Chamber of Commerce, Missouri State Parks, the U.S. Air Force, the Missouri Department of Conservation, and the U.S. Census. Hours, access rules, events, weather, and conditions can change; the interface sends visitors to the responsible official source for final confirmation.

Local photography:

- Original four Knob Noster State Park images: Missouri State Parks, public domain, archived through Wikimedia Commons. Additional official-gallery images are tracked separately below; the site owner confirmed reuse permission on December 1, 2026.
- B-2 Spirit image: U.S. Air Force photo by Airman 1st Class Hailey Farrell, public domain, via DVIDS.

## Before a public launch

- Confirm the final production domain, then add canonical URLs, an XML sitemap, `llms.txt`, and absolute social-sharing image URLs.
- Confirm brand ownership and authorization to present the concept as an official visitor site.
- Recheck all business listings, park rules, tour requirements, and seasonal details immediately before launch.
- Add a 1200×630 social-sharing image after the domain and approved brand identity are final.

## Redesign photography sources

Park captions use the destination name **Knob Noster State Park**. The underlying public-domain images were published by Missouri State Parks and archived on Wikimedia Commons. New images: [picnic area](https://commons.wikimedia.org/wiki/File:KnobNoster-2.jpg), [woodland](https://commons.wikimedia.org/wiki/File:KnobNoster-3.jpg).

Local preview shop photographs:

- `public/images/jacks-legacy-storefront.jpg`: Jack’s Legacy storefront, sourced from https://menutuff.com/pizza-restaurants/jacks-legacy-7431 (reuse permission confirmed by the site owner on December 1, 2026; original photographer and license terms not supplied).
- `public/images/coffee-sknobs.jpg`: Coffee Sknobs anniversary photo, sourced from the Chamber feature https://www.knchamber.org/post/coffee-sknobs-7-years-of-serving-coffee-community-and-connection (reuse permission confirmed by the site owner on December 1, 2026; license terms not supplied).

The site owner confirmed reuse permission for the shop and additional park-gallery photographs on December 1, 2026. Image records use `rights: "owner-confirmed"` and retain their source captions. This records the owner’s confirmation; no license text or photographer agreement was supplied.

Live weather remains on Plan Your Visit and is also displayed on the redesigned homepage using the National Weather Service widget.

## Weather

`src/data/weather.js` uses NWS `/points` discovery for the local forecast and KSZL (Whiteman AFB) for observed temperature. Requests are shared across widget instances; complete responses are cached in memory for ten minutes and widgets refresh every ten minutes. Each request has an eight-second limit. A failed observation does not hide a successful forecast, and vice versa. Missing values render as unavailable; observations older than two hours are labeled as the last available reading. No API key or server proxy is required.

Validation: `node --test tests/weather.test.js`, `npm run lint`, `npm run build`.

## Creative review implementation

- Downtown now features photography, a filtered address book with outbound business links, Google Maps directions, and tap-to-call numbers. Contacts were rechecked against https://www.knchamber.org/member-directory on November 30, 2026. Older Meyer's Market and In The Attic entries were replaced with current directory entries for Drew’s Bike Shop and Sparrow’s Nest; no closure is inferred from their absence. Always Vintage's address was updated to 103 S State Street.
- `FEATURED_STOPS` in `src/data/itineraries.js` is the shared homepage/day-trip route. Durations are suggested time allowances, not measured travel times.
- `LocalOrientation` is a schematic only. Connections are not driving routes; directions links open Google Maps. Whiteman links lead to official tour guidance.
- The official park gallery supplied `knob-noster-creek.jpg` (knobnoster4_15420046695_o.jpg), `knob-noster-lakeshore.jpg` (knobnoster7_15419703292_o.jpg), `knob-noster-butterfly.jpg` (knobnoster8_15233364830_o.jpg), and `knob-noster-lodge.jpg` (knobnoster3_15233455028_o.jpg): https://mostateparks.com/park/knob-noster-state-park . New gallery images retain a source link; reuse permission for these files was confirmed by the site owner on December 1, 2026.
- `coffee-sknobs-exterior.jpg` comes from https://katytrailcreations.com/2025/04/26/coffee-sknobs-a-coffee-shop/ (image `sknobs.jpeg`). The photographer's visible watermark is retained, and the portrait is displayed uncropped with source attribution. Reuse permission was confirmed by the site owner on December 1, 2026; source attribution and the visible watermark are retained.
- Shared editorial photos include native dimensions and a 600px responsive JPEG variant where appropriate. Existing JPEGs were retained to avoid adding an image-processing dependency.
- Pre-review source backup: `outputs/design-review-backup/source-before-review.tgz`.

## Final QA — December 1, 2026

Production preview (`npm run preview -- --host 127.0.0.1 --port 4173`) was checked at 375px across all nine public routes and a not-found route. Each had one page heading, route-specific title, no horizontal overflow, no empty link labels, and no missing image alt attributes. This is an accessibility spot-check, not a full conformance audit. Primary text and solid-action colors were measured at 10.41:1 (forest/ivory) and 4.53:1 (rust/ivory).

Mobile navigation now closes with Escape and returns focus to its toggle. The favicon uses the approved forest/ivory/rust palette. Weather parser/service tests, lint, and production build are the required local checks.

Deployment still needs the owner-selected host and production domain. Configure SPA fallback so direct visits to `/downtown`, `/itinerary`, and the other client routes load the app; Vite preview's fallback does not prove a production host is configured. Canonical URLs, sitemap, and absolute sharing metadata must use that real domain. No public deployment has been performed.

Photo permission update, December 1, 2026: the site owner confirmed reuse permission for the shop and additional park-gallery photographs and requested that the current images be kept. Source records identify this as owner confirmation, separately from the original public-domain photographs.

## GitHub → Vercel → portfolio

Existing targets confirmed December 1, 2026:

- Repository: https://github.com/mllawson-dev/Visit-Knob-Noster-MO (default branch `main`).
- Vercel project: `visit-knob-noster-mo` in `Michael Lawson's projects`.
- Assigned production domain: https://visit-knob-noster-mo.vercel.app . Canonical, Open Graph, robots, and sitemap URLs use this origin. Update `index.html`, `src/components/Layout.jsx`, `public/sitemap.xml`, and `public/robots.txt` together if a custom domain is later chosen.
- Vercel framework: Vite; Node 24.x; build `npm run build`; output `dist`.
- The Hostinger portfolio should link to the Vercel production URL; no Hostinger deployment or DNS changes are needed for that link.

`vercel.json` retains the SPA rewrite and security headers. Its CSP now permits `https://api.weather.gov`, matching the NWS widget, rather than the retired Open-Meteo provider. Source/backups/screenshots, dependencies, builds, local environment files, and Vercel state are excluded by `.gitignore`.

The redesign is integrated on `redesign/editorial-field-guide` from the existing repository, preserving its Vitest/Playwright setup and locked dependencies. CI uses Node 24, runs lint, unit/data tests, weather service tests, and desktop/phone browser and axe accessibility checks. React Router was patched within the existing 7.18 series to resolve install-time advisories. No production promotion or deployment-protection change is included.

For local macOS 13 verification, bundled Chromium is unsupported by this Playwright release. With Google Chrome installed, run `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`; CI continues to install the supported bundled Chromium on Linux. Tests use isolated port 4175 and never reuse an unrelated preview server.

The project currently reports Vercel Authentication protection for non-custom domains. Verify anonymous access before placing the portfolio link; deployment access settings have not been changed. The owner’s image reuse confirmation is recorded above.

Metadata limits: this is a client-rendered SPA. The HTML has homepage sharing metadata; route canonical/title updates run in the browser. Social crawlers that do not execute JavaScript may show the homepage card on deep links. Per-route social cards require prerendering or server rendering.

## Integration verification

The `redesign/editorial-field-guide` integration passed on Node 24.23.0:

- `npm run lint` and `git diff --check`.
- `npm test`: 77 unit/data checks.
- `npm run test:weather`: 7 weather-service checks.
- `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e -- --workers=2`: 89 browser/accessibility checks passed, with 3 device-specific skips, including axe scans of every route and the not-found page on desktop and phone.
- Production build succeeded as part of the browser suite; the patched dependency install reported zero npm audit vulnerabilities.

Muted weather/footer text, selected-tab text, rust text on darker ivory, and business-link accessible names were corrected to satisfy the preserved accessibility checks. The decorative rust accent remains; `--rust-ink` supplies the darker text color.
