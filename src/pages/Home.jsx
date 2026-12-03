import EditorialPhoto from "../components/EditorialPhoto";
import LocalOrientation from "../components/LocalOrientation";
import { FEATURED_STOPS } from "../data/itineraries";
import { Link } from "react-router-dom";
import WeatherWidget from "../components/WeatherWidget";
import { PHOTOS } from "../data/photos";
import { SOURCES } from "../data/sources";
import "./Home.css";

function Chapter({ children }) {
  return <p className="chapter">{children}<span aria-hidden="true" /></p>;
}

export default function Home() {
  return (
    <div className="destination-home">
      <section className="destination-hero" aria-labelledby="destination-title">
        <EditorialPhoto photo={PHOTOS.prairie} eager className="destination-hero-photo" />
        <div className="wrap destination-hero-content">
          <p className="field-label">Knob Noster, Missouri · U.S. Route 50</p>
          <h1 id="destination-title" tabIndex="-1">Small town.<br />Wide open.</h1>
          <p className="destination-lede">Trails to wander. A town to discover.<br className="mobile-break" /> Room to slow down.</p>
          <Link className="btn btn-solid" to="/itinerary">Plan Your Day <span aria-hidden="true">⟶</span></Link>
        </div>
      </section>

      <section className="place-apart">
        <div className="wrap">
          <Chapter>01 — A place apart</Chapter>
          <div className="place-intro">
            <h2>Woods on one side.<br />Wings on the other.</h2>
            <p>Wander woodland trails at Knob Noster State Park, explore local storefronts, and discover the town’s connection to nearby Whiteman Air Force Base, home of the B-2 Spirit.</p>
          </div>
          <div className="destination-pair">
            <article>
              <EditorialPhoto photo={PHOTOS.forestTrail} />
              <h3><Link to="/state-park">Find your quiet</Link></h3>
              <Link className="editorial-link" to="/state-park">Explore the state park <span aria-hidden="true">⟶</span></Link>
            </article>
            <article>
              <EditorialPhoto photo={PHOTOS.b2Liftoff} />
              <h3><Link to="/things-to-do">Look a little higher</Link></h3>
              <Link className="editorial-link" to="/things-to-do">Discover the Whiteman connection <span aria-hidden="true">⟶</span></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="day-out" aria-labelledby="day-out-title">
        <div className="wrap">
          <Chapter>02 — Make a day of it</Chapter>
          <div className="day-out-heading">
            <h2 id="day-out-title">A little wandering.<br />A day well spent.</h2>
            <p>No packed schedule required. Start with the woods, take your time around town, and leave a little room for the lake.</p>
          </div>
          <ol className="day-out-stops">
            {FEATURED_STOPS.map((stop) => <li key={stop.time}>
              {stop.photo ? <EditorialPhoto photo={PHOTOS[stop.photo]} /> : <div className="town-note"><span className="field-label">Around town / State Street</span><strong>A coffee.<br />A browse.<br />A little discovery.</strong><span>Make time for the local side.</span></div>}
              <Link to={stop.to}><h3>{stop.title}</h3><span aria-hidden="true">↗</span></Link>
              <p className="stop-duration">{stop.duration}</p>
              <p>{stop.description}</p>
            </li>)}
          </ol>
          <Link className="btn btn-outline-cream" to="/itinerary">See the Day Trip <span aria-hidden="true">⟶</span></Link>
        </div>
      </section>

      <section className="local-discoveries">
        <div className="wrap">
          <Chapter>03 — Follow your curiosity</Chapter>
          <div className="discoveries-grid">
            <div><h2>Stay a little curious.</h2><p>There’s more than one way to spend a day here. Find your next stop, or see what’s on during your visit.</p><Link to="/things-to-do" className="editorial-link">Explore things to do <span aria-hidden="true">⟶</span></Link><div className="local-shop-feature"><EditorialPhoto photo={PHOTOS.coffeeSknobs} className="photo-portrait" /><h3>Good coffee. Local company.</h3><Link className="editorial-link" to="/downtown#coffee-sknobs">Discover Coffee Sknobs and more <span aria-hidden="true">⟶</span></Link></div></div>
            <div className="visit-updates"><WeatherWidget /><div className="calendar-links">
              <a href={SOURCES.chamber} target="_blank" rel="noreferrer"><span><small>Around town</small>Chamber events</span><span aria-hidden="true">↗</span></a>
              <a href={SOURCES.stateParkEvents} target="_blank" rel="noreferrer"><span><small>In the outdoors</small>State park programs</span><span aria-hidden="true">↗</span></a>
              <p>Check the official calendars for current dates and details.</p>
            </div></div>
          </div>
        </div>
      </section>

      <LocalOrientation chapter />

      <section className="detour">
        <div className="wrap detour-grid">
          <h2>Your detour starts here.</h2>
          <div className="detour-links">
            <Link to="/plan-your-visit#route"><span className="detour-icon" aria-hidden="true">↗</span>Getting Here <span aria-hidden="true">⟶</span></Link>
            <Link to="/plan-your-visit#stay"><span className="detour-icon" aria-hidden="true">⌂</span>Where to Stay <span aria-hidden="true">⟶</span></Link>
            <Link to="/visitor-guide"><span className="detour-icon" aria-hidden="true">☷</span>Visitor Guide <span aria-hidden="true">⟶</span></Link>
          </div>
          <svg className="detour-route" viewBox="0 0 1000 55" aria-hidden="true"><path d="M0 28H1000" /><circle cx="24" cy="28" r="7" /><circle cx="500" cy="28" r="12" /><circle cx="976" cy="28" r="7" /></svg>
        </div>
      </section>
    </div>
  );
}
