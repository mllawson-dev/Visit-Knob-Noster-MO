import { test, expect } from "./fixtures.js";

for (const path of ["/", "/things-to-do", "/state-park", "/downtown", "/plan-your-visit", "/itinerary"]) {
  test(`${path}: editorial photographs load from modern responsive assets`, async ({ page }) => {
    await page.goto(path);
    const photos = page.locator("figure.destination-photo img");
    const sources = [];
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await expect.poll(() => photo.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
      const source = await photo.evaluate(img => img.currentSrc);
      expect(source).toMatch(/\.(avif|webp)$/);
      sources.push(source);
    }
    // Each page should bring a different view rather than repeat a photo.
    expect(new Set(sources).size).toBe(sources.length);
  });
}
