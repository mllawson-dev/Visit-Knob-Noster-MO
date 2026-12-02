// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import WeatherWidget from "../../src/components/WeatherWidget";
import { loadWeather } from "../../src/data/weather";

vi.mock("../../src/data/weather", () => ({
  FORECAST_URL: "https://forecast.weather.gov/MapClick.php?lat=38.7519&lon=-93.5994",
  loadWeather: vi.fn(),
  localDate: (date) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(date)),
}));
const forecast = {
  current: { temperature: 57.6, label: "Clear", kind: "clear", timestamp: new Date().toISOString() },
  days: [0, 1, 2, 3].map(i => ({ date: `2026-12-0${i + 1}`, high: 72.4 - i, low: 48.6 - i, label: "Clear", kind: "clear" })),
};
beforeEach(() => { loadWeather.mockReset(); loadWeather.mockResolvedValue(forecast); });
afterEach(() => cleanup());

describe("weather UI states", () => {
  test("announces loading through a live region", () => {
    loadWeather.mockReturnValue(new Promise(() => {}));
    render(<WeatherWidget />);
    expect(screen.getByRole("status").textContent).toBe("Loading current conditions…");
    expect(screen.getByRole("status").getAttribute("aria-live")).toBe("polite");
  });
  test("shows rounded observed temperature, source time and four forecast days", async () => {
    const { container } = render(<WeatherWidget />);
    expect(await screen.findByText("58°F")).toBeTruthy();
    expect(screen.getByText("Clear")).toBeTruthy();
    expect(screen.getByText(/Whiteman AFB station/)).toBeTruthy();
    expect(container.querySelectorAll(".weather-day")).toHaveLength(4);
    expect(screen.queryByRole("status")).toBeNull();
  });
  test("offers retry and official forecast when both services fail", async () => {
    loadWeather.mockRejectedValueOnce(new Error("offline"));
    render(<WeatherWidget />);
    expect(await screen.findByText(/Weather is temporarily unavailable/)).toBeTruthy();
    expect(screen.getByRole("link", { name: /National Weather Service/ }).getAttribute("href")).toContain("forecast.weather.gov");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("58°F")).toBeTruthy();
    expect(loadWeather).toHaveBeenLastCalledWith({ force: true });
  });
  test("keeps a successful forecast when current observation is missing", async () => {
    loadWeather.mockResolvedValue({ current: null, days: forecast.days });
    const {container} = render(<WeatherWidget />);
    expect(await screen.findByText(/Current temperature unavailable/)).toBeTruthy();
    expect(container.querySelectorAll(".weather-day")).toHaveLength(4);
    expect(screen.queryByText(/°F/)).toBeNull();
  });
  test("keeps a successful observation when forecast is missing", async () => {
    loadWeather.mockResolvedValue({ current: forecast.current, days: [] });
    render(<WeatherWidget />);
    expect(await screen.findByText("58°F")).toBeTruthy();
    expect(screen.getByText(/multi-day forecast is temporarily unavailable/)).toBeTruthy();
  });
  test("marks older observations and never replaces missing temperatures with zero", async () => {
    loadWeather.mockResolvedValue({ current: {...forecast.current,timestamp:"2020-01-01T00:00:00Z"}, days: [{...forecast.days[0],high:null}] });
    const {container}=render(<WeatherWidget />);
    expect(await screen.findByText(/Last available observation/)).toBeTruthy();
    expect(container.querySelector('.wd-hi')).toBeNull();
    expect(container.querySelector('.wd-lo').textContent).toBe('49°');
  });
  test("labels the remaining overnight period Tonight and hides a missing high", async () => {
    const date = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    loadWeather.mockResolvedValue({ current: forecast.current, days: [{ ...forecast.days[0], date, high: null }] });
    const { container } = render(<WeatherWidget />);
    expect(await screen.findByText("Tonight")).toBeTruthy();
    expect(container.querySelector(".wd-hi")).toBeNull();
    expect(container.querySelector(".weather-day").textContent).not.toContain("—");
  });
  test("ignores a response arriving after unmount", async () => {
    let resolve;
    loadWeather.mockReturnValue(new Promise(r => {resolve=r;}));
    const errors=vi.spyOn(console,"error").mockImplementation(()=>{});
    const {unmount}=render(<WeatherWidget />); unmount(); resolve(forecast);
    await waitFor(()=>expect(errors).not.toHaveBeenCalled()); errors.mockRestore();
  });
});
