# Editorial refinement review — December 1, 2026

Review branch: `refinement/editorial-consistency`. Production is unchanged by this branch.

## Requested changes

| Item | Result |
| --- | --- |
| 1. Two visual systems | Shared light editorial `PageHero` replaces dark tinted heroes; Itinerary and Downtown also use it. Photo panels on destination/planning pages; Downtown and utility pages deliberately use a text opening. |
| 2. Photo quality | Original park files replace small derivatives; landscape Itinerary hero replaces the stretched portrait lodge. Watermarked Coffee Sknobs and MenuTuff images removed. Original downtown shop photography remains the next content opportunity. |
| 3. Loading | Responsive AVIF/WebP with JPEG fallback, real dimensions, blurred thumbnails and dominant colors; eager/high-priority heroes; lazy below-fold photos. |
| 4. Woods and wings | Clearer headline plus an airborne Whiteman B-2, credited to the Air Force photographer and public-domain source. Photo location is Arizona, identified in alt text. |
| 5. Numbering | Homepage chapters run 01–04; hero/stop numbers removed. Orientation map uses letter keys A–C. |
| 6. Captions | Redundant hero tag removed; a single photo-credit caption sits at lower left. |
| 7. Route 50 | Horizontal west–east stops; Columbia branches northeast via connecting roads. Diagram includes accessible title, description and not-to-scale caption. Incorrect sentence mileage removed; existing approximate distance listings retained. |
| 8. Planning navigation | Desktop and mobile primary CTA lead to Plan Your Visit. That page links to itineraries. |
| 9. Data details | Nearly 4,000 acres; Tonight for the remaining overnight forecast; missing highs/lows omitted. Live temperature and weather resilience retained. |
| 10. Closing CTA | Larger warm-rust band, three substantial planning links, simple symbols and an SVG route line; accommodation links land on the stay section. |
| 11. Rust | Closing band, town editorial panels, planning/park statistics, and an itinerary note add larger warm accents with accessible text colors. |

## Photo delivery measurements

AVIF is preferred; WebP and progressive JPEG remain compatibility fallbacks. The preferred 24 variants are all below 250,000 bytes. High-density WebP/JPEG fallbacks can be larger. Portrait creek and butterfly originals were cropped for their landscape placements rather than shipping pixels that CSS hides. No source was enlarged.

| Photo | Original dimensions | Largest AVIF width | Largest AVIF file |
| --- | --- | --- | --- |
| prairie | 2400 × 1600 | 2200px | 248.8KB |
| forestTrail | 2400 × 1600 | 2200px | 156.5KB |
| picnic | 2400 × 1600 | 2200px | 249.4KB |
| woodland | 2400 × 1600 | 2200px | 244.6KB |
| creek | 2848 × 4272 | 2200px | 197.1KB |
| lakeshore | 4272 × 2848 | 2200px | 226.6KB |
| butterfly | 1803 × 2705 | 1803px | 35.6KB |
| b2Sunset | 2000 × 1125 | 2000px | 7.9KB |

## Creative QA

| Dimension | Score / 10 | Evidence and remaining limitation |
| --- | --- | --- |
| Conversion clarity | 8 | Planning is prominent in the header and closing band. |
| Visual distinctiveness | 8 | Missouri imagery, editorial serif, forest/ivory/rust and route diagrams. |
| Typography and hierarchy | 8 | Shared page openings and consistent chapter labels. |
| Trust and proof | 7 | Traceable photo credits and official visitor links; original shop photography still needed. |
| Mobile quality | 8 | Phone layouts visually checked; browser tests cover navigation, spacing and accessibility. |
| Niche fit | 8 | Park/town/aviation identity remains specific to Knob Noster. |

47/60 — pass for review, with the downtown photo shoot recorded as a content improvement. Automated accessibility checks are not a complete accessibility conformance audit.

Photo shoot brief: capture wide 3:2 storefront and interior views of Coffee Sknobs and two other directory businesses, 3000px or larger, with clear permission/photographer credit, level verticals, natural light, and no baked-in watermarks. Capture enough space around the subject for both wide and phone crops.

## Verification

- `npm run lint`, `npm test` (74 passed), and `npm run test:weather` (7 passed).
- `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e -- --workers=2`: 101 passed, 3 device-specific skips, including all-route desktop/phone axe scans and twelve photo-delivery checks.
- Production build passed through the browser test harness; `git diff --check` passed.
- Local visual review at desktop and 390px phone width; live NWS temperature and Tonight forecast observed. Screenshot: `outputs/editorial-refinement-park.jpg` (local, excluded from Git).
- No new library APIs or dependencies; existing React state and repository conventions retained. Library research was not needed for this pass.
