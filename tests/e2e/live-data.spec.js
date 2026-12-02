import { test, expect } from "./fixtures.js";

test.describe("weather", () => {
  test("shows observed temperature and four days from NWS", async ({ page, weather }) => {
    await page.goto("/plan-your-visit");
    const card = page.locator(".weather-card");
    await expect(card).toContainText("58°F");
    await expect(card).toContainText("Clear");
    await expect(card.locator(".weather-day")).toHaveCount(4);
    await expect.poll(() => weather.requests.length).toBe(3);
    expect(weather.requests.map(url => url.pathname).sort()).toEqual([
      "/gridpoints/EAX/78,35/forecast", "/points/38.7519,-93.5994", "/stations/KSZL/observations/latest",
    ]);
    await expect(card).toContainText("Whiteman AFB station");
  });

  test("tells the visitor what to do when the service is down", async ({ page, weather }) => {
    weather.respond(503, { error: true, reason: "Service unavailable" });
    await page.goto("/plan-your-visit");
    await expect(page.getByRole("status")).toContainText("Weather is temporarily unavailable");
    await expect(page.locator(".weather-card")).not.toContainText("°F");
  });
});

test.describe("directions", () => {
  test("Open live directions hands off to Google Maps in a new tab", async ({ page }) => {
    await page.goto("/plan-your-visit");
    const link = page.getByRole("link", { name: /Open live directions/ });
    await expect(link).toHaveAttribute("href", "https://www.google.com/maps/dir/?api=1&destination=Knob+Noster%2C+MO");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noreferrer/);
  });

  test("the visitor guide uses the same directions link", async ({ page }) => {
    await page.goto("/visitor-guide");
    await expect(page.getByRole("link", { name: "Open driving directions" })).toHaveAttribute("href", /google\.com\/maps\/dir\//);
  });
});

test.describe("official links and credits", () => {
  for (const path of ["/", "/state-park", "/visitor-guide", "/contact", "/downtown"]) {
    test(`${path}: every outside link opens safely in a new tab`, async ({ page }) => {
      await page.goto(path);
      const external = page.locator('a[href^="http"]');
      expect(await external.count()).toBeGreaterThan(0);
      for (const link of await external.all()) {
        await expect(link).toHaveAttribute("target", "_blank");
        await expect(link).toHaveAttribute("rel", /noreferrer/);
      }
    });
  }

  test("every photo and map on the homepage is credited with a link to its source", async ({ page }) => {
    await page.goto("/");
    const photos = page.locator("figure.destination-photo");
    await expect(photos).toHaveCount(6);
    for (const photo of await photos.all()) {
      const credit=photo.locator("figcaption a");
      await expect(credit).toHaveCount(1);
      await expect(credit).toHaveAttribute("href", /^https:\/\//);
      await expect(credit).toContainText(/Photo:|Source:|Map:/);
    }
  });
});
