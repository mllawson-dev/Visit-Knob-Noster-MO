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
        <div className="hero-coordinate" aria-hidden="true">01 / Knob Noster State Park</div>
      </section>

      <section className="place-apart">
        <div className="wrap">
          <Chapter>01 — A place apart</Chapter>
          <div className="place-intro">
            <h2>Two skies, one town.</h2>
            <p>Wander woodland trails at Knob Noster State Park, explore local storefronts, and discover the town’s connection to nearby Whiteman Air Force Base, home of the B-2 Spirit.</p>
          </div>
          <div className="destination-pair">
            <article>
              <EditorialPhoto photo={PHOTOS.forestTrail} />
              <h3><Link to="/state-park">Find your quiet</Link></h3>
              <Link className="editorial-link" to="/state-park">Explore the state park <span aria-hidden="true">⟶</span></Link>
            </article>
            <article>
              <EditorialPhoto photo={PHOTOS.b2Sunset} />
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
            {FEATURED_STOPS.map((stop, index) => <li key={stop.time}>
              <EditorialPhoto photo={PHOTOS[stop.photo]} />
              <Link to={stop.to}><span className="stop-number">0{index + 1}</span><h3>{stop.title}</h3><span aria-hidden="true">↗</span></Link>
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
            <div><h2>Stay a little curious.</h2><p>There’s more than one way to spend a day here. Find your next stop, or see what’s on during your visit.</p><Link to="/things-to-do" className="editorial-link">Explore things to do <span aria-hidden="true">⟶</span></Link><div className="local-shop-feature"><EditorialPhoto photo={PHOTOS.coffeeExterior} className="photo-portrait" /><h3>Follow the Sknobs sign.</h3><Link className="editorial-link" to="/downtown#coffee-sknobs">Discover Coffee Sknobs and more <span aria-hidden="true">⟶</span></Link></div></div>
            <div className="visit-updates"><WeatherWidget /><div className="calendar-links">
              <a href={SOURCES.chamber} target="_blank" rel="noreferrer"><span><small>Around town</small>Chamber events</span><span aria-hidden="true">↗</span></a>
              <a href={SOURCES.stateParkEvents} target="_blank" rel="noreferrer"><span><small>In the outdoors</small>State park programs</span><span aria-hidden="true">↗</span></a>
              <p>Check the official calendars for current dates and details.</p>
            </div></div>
          </div>
        </div>
      </section>

      <LocalOrientation />

      <section className="detour">
        <div className="wrap detour-grid">
          <h2>Your detour<br />starts here.</h2>
          <div className="detour-links">
            <Link to="/plan-your-visit#route">Getting Here <span aria-hidden="true">⟶</span></Link>
            <Link to="/plan-your-visit">Where to Stay <span aria-hidden="true">⟶</span></Link>
            <Link to="/visitor-guide">Visitor Guide <span aria-hidden="true">⟶</span></Link>
          </div>
          <div className="route-annotation" aria-hidden="true"><span>U.S. 50</span><span>Knob Noster, MO</span><i /></div>
        </div>
      </section>
    </div>
  );
}
