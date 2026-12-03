# Visit Knob Noster

An independent visitor-guide portfolio concept built with React 19, React Router, Vite, and plain CSS. Visitor facts link to the Chamber, Knob Noster State Park, and Whiteman Air Force Base for current details.

## Development

Use Node 24 and the committed lockfile:

```sh
npm ci
npm run dev
```

Checks:

```sh
npm run lint
npm test
npm run test:weather
npm run build
npm run test:e2e -- --workers=2
```

On macOS 13, use the installed Chrome browser with `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e -- --workers=2`. CI installs Chromium on Linux. Browser tests build the app and start an isolated preview on port 4175; `PLAYWRIGHT_PORT` can override it.

## Editorial design and photographs

`PageHero` supplies the shared light editorial opening. Things to Do, State Park, Plan Your Visit, and Itinerary use a photo panel; Downtown and the utility pages use the same typography without a substitute destination photograph. Downtown remains an address book with filters, business pages, directions, and phone links. New high-resolution shop photographs are the next content improvement.

Photo descriptions and rights are in `src/data/photos.js`; responsive delivery properties are in `src/data/photoDelivery.json`. `EditorialPhoto` serves AVIF, WebP, then JPEG, with explicit dimensions, a blurred thumbnail/dominant-color background, visible attribution, eager hero loading, and lazy loading below the fold. All 24 AVIF variants are under 250KB. Larger WebP and JPEG compatibility fallbacks can exceed that budget.

- Four park originals are public domain via Wikimedia Commons: [lake](https://commons.wikimedia.org/wiki/File:KnobNoster-1.jpg), [kayaking](https://commons.wikimedia.org/wiki/File:KnobNoster-4.jpg), [picnic area](https://commons.wikimedia.org/wiki/File:KnobNoster-2.jpg), and [woodland](https://commons.wikimedia.org/wiki/File:KnobNoster-3.jpg).
- The [official Knob Noster State Park gallery](https://mostateparks.com/park/knob-noster-state-park) supplied creek, lakeshore, and butterfly images. The owner confirmed reuse permission on December 1, 2026. Records say `owner-confirmed`; no license agreement was supplied. Captions use **Knob Noster State Park**.
- The homepage B-2 is a lift-off at Whiteman AFB on April 15, 2024 ([U.S. Air Force / Airman 1st Class Matthew S. Domingos, public domain via DVIDS](https://www.dvidshub.net/image/8351002/spirit-vigilance-2024)), encoded from DVIDS's public 2000px preview. It uses `fit: "contain"` so the full wingspan always shows; the blurred placeholder fills any letterbox. The earlier Luke AFB photo (`whiteman-b2-in-flight-*`) is no longer referenced and can be deleted.
- Downtown uses a 1922 Sanborn fire-insurance map of State Street (Sanborn Map Company; Library of Congress, via the University of Central Missouri's [Historic Missouri](https://historicmissouri.org/files/show/113) archive). Published before 1929, it is public domain in the U.S. Two crops ship as `sanborn-1922-state-street-*` (Downtown hero) and `sanborn-1922-downtown-strip-*` (the afternoon stop on the homepage and itinerary). They're encoded from a 1612×1912 scan; for sharper art, swap in a higher-resolution Library of Congress download using the same crop boxes (`140,640,1080,1460` and `130,660,1110,1240` on the 1612px sheet).
- The Coffee Sknobs exterior (Home "Good coffee. Local company." and the Downtown coffee story) is by Katy Trail Creations, used with the photographer's permission for this portfolio site (confirmed by the site owner on 2026-12-02). It is the unwatermarked original. The earlier watermarked copy and the MenuTuff storefront image stay removed, and no stock image substitutes for a local business.

The final photo loading checks verify successful decoding, modern formats, and no repeated photo on each main page. See [the refinement review](docs/editorial-refinement.md) for the eleven requested changes and asset measurements.

## Weather and visitor content

`src/data/weather.js` discovers the local NWS forecast and uses KSZL observations for temperature. Requests are shared and cached in memory for ten minutes, refresh every ten minutes, and have an eight-second limit. Observation and forecast failures are independent, with retry and official forecast links. The remaining overnight period says Tonight and omits its unavailable high. Missing readings never become zero.

`FEATURED_STOPS` supplies the shared homepage/day-trip route. Durations are suggestions. Both maps are orientation diagrams, not driving routes; live directions open Google Maps. Business contacts were checked against the Chamber directory on November 30, 2026; visitors should confirm hours with each business.

## Hosting

- GitHub: https://github.com/mllawson-dev/Visit-Knob-Noster-MO ; production branch `main`.
- Vercel project: `visit-knob-noster-mo` in Michael Lawson's projects; Node 24, Vite, `npm run build`, output `dist`.
- Production: https://visit-knob-noster-mo.vercel.app . The Hostinger portfolio links to this origin; it does not host this app.
- `vercel.json` provides the SPA fallback and security headers, including NWS access in the CSP. Preview protection remains unchanged.
- If a custom domain is chosen, update `index.html`, `src/components/Layout.jsx`, `public/sitemap.xml`, and `public/robots.txt` together.

This is a client-rendered SPA. Route titles and canonicals update in the browser; social crawlers that do not execute JavaScript may show homepage metadata on deep links. Per-route social cards require prerendering or server rendering.
