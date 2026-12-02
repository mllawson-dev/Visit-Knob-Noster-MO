import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { PHOTOS } from "../data/photos";
import Route50Diagram from "../components/Route50Diagram";
import TicketStrip from "../components/TicketStrip";
import SectionHead from "../components/SectionHead";
import WeatherWidget from "../components/WeatherWidget";
import { DRIVE_TIMES, STAY_OPTIONS, KNOW_BEFORE_YOU_GO, FAQS } from "../data/routes";
import { SOURCES } from "../data/sources";
import "./PlanYourVisit.css";

const STATS = [
  { label: "From Kansas City", value: "About 68 mi" },
  { label: "Nearest Highway", value: "U.S. Route 50" },
  { label: "Time Zone", value: "Central" },
  { label: "Best Season", value: "Fall & Spring" },
];

export default function PlanYourVisit() {
  return (
    <>
      <PageHero photo={PHOTOS.lakeshore} crumb="Plan Your Visit" title={<>Plan Your<br />Visit</>}>
        Everything you need to get here, find a place to sleep, and time your trip right — from a two-hour Kansas
        City day trip to a full weekend on the prairie.
      </PageHero>

      <TicketStrip items={STATS} />

      <section className="weather-section">
        <div className="wrap">
          <SectionHead kicker="Before you go" title="Check conditions before you pack">
            Live current conditions for Knob Noster, plus the next few days.
          </SectionHead>
          <div className="weather-wrap">
            <WeatherWidget />
          </div>
        </div>
      </section>

      <section className="route" id="route">
        <div className="wrap">
          <div>
            <SectionHead kicker="Getting here" title="Right on Route 50" />
            <p style={{ fontSize: "16px", lineHeight: 1.65, color: "#4C4038", marginBottom: "24px", marginTop: "-24px" }}>
              Knob Noster sits directly on U.S. Route 50, between Warrensburg and Sedalia — an easy stop for anyone crossing Missouri, and a straightforward day trip from Kansas
              City.
            </p>
            <div className="route-list">
              {DRIVE_TIMES.map((r) => (
                <div className="route-row" key={r.name}>
                  <div>
                    <div className="rn">{r.name}</div>
                    <span className="rt">{r.via}</span>
                  </div>
                  <div className="rd">{r.distance}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "13.5px", color: "#6B6156", marginTop: "16px" }}>
              Drive times vary with your exact starting point, traffic, and weather. Open live directions before leaving.
            </p>
            <a className="btn btn-outline-ink" href={SOURCES.directions} target="_blank" rel="noreferrer">Open live directions &rarr;</a>
          </div>
          <Route50Diagram />
        </div>
      </section>

      <section className="stay" id="stay">
        <div className="wrap">
          <SectionHead kicker="Where to stay" title="Camp, or bunk nearby">
            Camp inside the state park or compare lodging in nearby Warrensburg and Sedalia. Travel times and room
            availability vary, so check a live map and booking source before you commit.
          </SectionHead>
        </div>
        <div className="stay-grid">
          {STAY_OPTIONS.map((s) => (
            <div className="stay-card" key={s.title}>
              <span className="tag">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="know">
        <div className="wrap">
          <SectionHead kicker="Know before you go" kickerModifier="kicker--gold" title="A few things locals would tell you" style={{ color: "var(--cream)" }} />
          <div className="know-grid">
            {KNOW_BEFORE_YOU_GO.map((k) => (
              <div className="know-item" key={k.num}>
                <div className="kn">{k.num}</div>
                <div>
                  <h3>{k.title}</h3>
                  <p>{k.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq">
        <div className="wrap">
          <SectionHead kicker="Common questions" title="Frequently asked" />
        </div>
        <div className="faq-grid">
          {FAQS.map((f) => (
            <div className="faq-card" key={f.q}>
              <div className="q">{f.q}</div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta cta--rust">
        <div className="wrap">
          <h2>Time to Hit the Road</h2>
          <p>Open the printable guide for official maps and current links, then set your route for Knob Noster.</p>
          <div className="cta-actions">
            <Link to="/visitor-guide" className="btn btn-cta-solid">Open Visitor Guide</Link>
            <Link to="/itinerary" className="btn btn-cta-line">
              See a Sample Itinerary
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
