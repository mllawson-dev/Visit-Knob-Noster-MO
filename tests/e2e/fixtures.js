import { test as base, expect } from "@playwright/test";

export const ROUTES = {
  "/": "Visit Knob Noster, Missouri",
  "/things-to-do": "Things to Do in Knob Noster | Visit Knob Noster",
  "/state-park": "Knob Noster State Park Guide | Visit Knob Noster",
  "/downtown": "Downtown Knob Noster | Visit Knob Noster",
  "/plan-your-visit": "Plan a Trip to Knob Noster | Visit Knob Noster",
  "/itinerary": "Knob Noster Itineraries | Visit Knob Noster",
  "/visitor-guide": "Printable Knob Noster Visitor Guide",
  "/accessibility": "Accessibility | Visit Knob Noster",
  "/contact": "Visitor Contacts | Visit Knob Noster",
};

const dateAt = (offset) => {
  const day = new Date();
  day.setUTCDate(day.getUTCDate() + offset);
  return day.toISOString().slice(0, 10);
};
const FORECAST = { properties: { periods: Array.from({length: 4}, (_, i) => [
  {startTime: `${dateAt(i)}T06:00:00-06:00`, endTime: `${dateAt(i)}T18:00:00-06:00`, isDaytime: true, temperature: 72 - i, temperatureUnit: "F", shortForecast: "Sunny"},
  {startTime: `${dateAt(i)}T18:00:00-06:00`, endTime: `${dateAt(i+1)}T06:00:00-06:00`, isDaytime: false, temperature: 49 - i, temperatureUnit: "F", shortForecast: "Clear"},
]).flat() } };
const OBSERVATION = { properties: { temperature: { value: 14.2, unitCode: "wmoUnit:degC" }, timestamp: new Date().toISOString(), textDescription: "Clear" } };

// Stub NWS discovery, station observations and forecasts independently of the network.
export const test = base.extend({
  weather: [async ({ context }, use) => {
    const state = { status: 200, override: null, requests: [] };
    await context.route("https://api.weather.gov/**", (route) => {
      const url = new URL(route.request().url());
      state.requests.push(url);
      const body = state.override || (url.pathname.startsWith("/points/")
        ? {properties: {forecast: "https://api.weather.gov/gridpoints/EAX/78,35/forecast"}}
        : url.pathname.includes("/observations/") ? OBSERVATION : FORECAST);
      return route.fulfill({ status: state.status, contentType: "application/geo+json", body: JSON.stringify(body) });
    });
    await use({
      requests: state.requests,
      respond(status, body) { state.status = status; state.override = body; },
    });
  }, { auto: true }],
});

export { expect };
