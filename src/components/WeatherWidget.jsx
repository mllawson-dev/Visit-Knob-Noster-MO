import { useEffect, useState } from "react";
import WeatherIcon from "./WeatherIcon";
import { FORECAST_URL, loadWeather, localDate } from "../data/weather";
import "./WeatherWidget.css";

function dayLabel(day) {
  const { date } = day;
  const today = localDate(Date.now());
  if (date === today) return !Number.isFinite(day.high) && Number.isFinite(day.low) ? "Tonight" : "Today";
  const tomorrow = new Date(`${today}T12:00:00-06:00`);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  if (date === localDate(tomorrow)) return "Tomorrow";
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { weekday: "short" });
}

const temperature = (value) => Number.isFinite(value) ? `${Math.round(value)}°` : "—";

export default function WeatherWidget() {
  const [state, setState] = useState({ status: "loading", data: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const refresh = (force = false) => {
      loadWeather({ force }).then((data) => {
        if (!cancelled) setState({ status: "ready", data });
      }).catch(() => {
        if (!cancelled) setState({ status: "error", data: null });
      });
    };
    refresh(attempt > 0);
    const interval = setInterval(() => refresh(true), 10 * 60 * 1000);
    return () => { cancelled = true; clearInterval(interval); };
  }, [attempt]);

  const current = state.data?.current;
  const olderObservation = current && Date.now() - Date.parse(current.timestamp) > 2 * 60 * 60 * 1000;
  const retry = () => {
    setState({ status: "loading", data: null });
    setAttempt((value) => value + 1);
  };

  return (
    <div className="weather-card">
      <div className="weather-head">
        <h3>Current Conditions</h3>
        <span className="weather-updated">Knob Noster, MO</span>
      </div>
      {state.status === "loading" && <p className="weather-state" role="status" aria-live="polite">Loading current conditions…</p>}
      {state.status === "error" && (
        <p className="weather-state" role="status">Weather is temporarily unavailable. <button className="weather-retry" onClick={retry}>Try again</button></p>
      )}
      {state.status === "ready" && (
        <>
          {current ? (
            <>
              <div className="weather-now">
                <WeatherIcon kind={current.kind} size={44} className="icon" />
                <div><div className="temp">{temperature(current.temperature)}F</div><div className="cond">{current.label}</div></div>
              </div>
              <p className="weather-observed">{olderObservation ? "Last available observation" : "Observed"} {new Date(current.timestamp).toLocaleString("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" })} · Whiteman AFB station</p>
            </>
          ) : <p className="weather-state">Current temperature unavailable; forecast shown below.</p>}
          {state.data.days.length > 0 ? (
            <div className="weather-forecast">
              {state.data.days.map((day) => (
                <div className="weather-day" key={day.date} title={day.label}>
                  <div className="wd-label">{dayLabel(day)}</div>
                  <WeatherIcon kind={day.kind} size={22} className="icon" />
                  {Number.isFinite(day.high) && <div className="wd-hi" aria-label={`High ${temperature(day.high)}`}>{temperature(day.high)}</div>}
                  {Number.isFinite(day.low) && <div className="wd-lo" aria-label={`Low ${temperature(day.low)}`}>{temperature(day.low)}</div>}
                </div>
              ))}
            </div>
          ) : <p className="weather-state">The multi-day forecast is temporarily unavailable.</p>}
        </>
      )}
      <p className="weather-source"><a href={FORECAST_URL} target="_blank" rel="noreferrer">National Weather Service forecast ↗</a></p>
    </div>
  );
}
