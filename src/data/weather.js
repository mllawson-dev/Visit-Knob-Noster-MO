import { KNOB_NOSTER_COORDS } from "./weatherCodes.js";

const API = "https://api.weather.gov";
const CACHE_MS = 10 * 60 * 1000;
export const FORECAST_URL = `https://forecast.weather.gov/MapClick.php?lat=${KNOB_NOSTER_COORDS.latitude}&lon=${KNOB_NOSTER_COORDS.longitude}`;
let cached;
let pending;

export function localDate(date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(date));
}

export function conditionKind(description = "") {
  if (/thunder/i.test(description)) return "storm";
  if (/snow|sleet|ice|freezing/i.test(description)) return "snow";
  if (/rain|shower|drizzle/i.test(description)) return "rain";
  if (/fog|mist|haze/i.test(description)) return "fog";
  if (/cloud|overcast/i.test(description)) return "cloud";
  return /clear|sunny|fair/i.test(description) ? "clear" : "cloud";
}

export function parseObservation(payload) {
  const p = payload?.properties;
  const value = p?.temperature?.value;
  const unit = p?.temperature?.unitCode;
  if (!Number.isFinite(value) || !["wmoUnit:degC", "wmoUnit:degF"].includes(unit) || !Number.isFinite(Date.parse(p?.timestamp))) {
    throw new Error("Missing observation temperature or timestamp");
  }
  return {
    temperature: unit === "wmoUnit:degC" ? value * 9 / 5 + 32 : value,
    label: p.textDescription || "Conditions unavailable",
    kind: conditionKind(p.textDescription),
    timestamp: p.timestamp,
  };
}

export function parseForecast(payload, now = Date.now()) {
  const periods = payload?.properties?.periods;
  if (!Array.isArray(periods)) throw new Error("Missing forecast periods");
  const days = new Map();
  const today = localDate(now);
  for (const p of periods) {
    if (!Number.isFinite(Date.parse(p.startTime)) || !Number.isFinite(Date.parse(p.endTime)) || !Number.isFinite(p.temperature) || !["C", "F"].includes(p.temperatureUnit) || typeof p.isDaytime !== "boolean") continue;
    const date = localDate(p.startTime);
    if (date < today || Date.parse(p.endTime) <= now) continue;
    const day = days.get(date) || { date, high: null, low: null, label: p.shortForecast || "Forecast", kind: conditionKind(p.shortForecast) };
    const temperature = p.temperatureUnit === "C" ? p.temperature * 9 / 5 + 32 : p.temperature;
    day[p.isDaytime ? "high" : "low"] = temperature;
    if (p.isDaytime) {
      day.label = p.shortForecast || "Forecast";
      day.kind = conditionKind(p.shortForecast);
    }
    days.set(date, day);
  }
  if (!days.size) throw new Error("No valid forecast temperatures");
  return [...days.values()].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
}

async function request(url) {
  // Only follow NWS API links; reject unexpected URLs before making a request.
  const target = new URL(url);
  if (target.origin !== API) throw new Error("Unexpected weather API origin");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(target, { signal: controller.signal, headers: { Accept: "application/geo+json" } });
    if (!response.ok) throw new Error(`Weather HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

export function loadWeather({ force = false } = {}) {
  if (pending) return pending;
  if (!force && cached && Date.now() - cached.loadedAt < CACHE_MS) return Promise.resolve(cached);
  pending = (async () => {
    const forecast = async () => {
      const { latitude, longitude } = KNOB_NOSTER_COORDS;
      const point = await request(`${API}/points/${latitude},${longitude}`);
      if (typeof point?.properties?.forecast !== "string") throw new Error("Missing forecast URL");
      return parseForecast(await request(point.properties.forecast));
    };
    const [observation, outlook] = await Promise.allSettled([
      request(`${API}/stations/KSZL/observations/latest`).then(parseObservation),
      forecast(),
    ]);
    if (observation.status === "rejected" && outlook.status === "rejected") throw new Error("Weather unavailable");
    const result = {
      current: observation.status === "fulfilled" ? observation.value : null,
      days: outlook.status === "fulfilled" ? outlook.value : [],
      loadedAt: Date.now(),
    };
    // Cache complete responses only so a partial outage can recover on the next visit.
    if (result.current && result.days.length) cached = result;
    return result;
  })().finally(() => { pending = null; });
  return pending;
}
