import { useState } from "react";
import { Link } from "react-router-dom";
import EditorialPhoto from "../components/EditorialPhoto";
import { PHOTOS } from "../data/photos";
import { SOURCES } from "../data/sources";
import { DOWNTOWN_CATEGORIES, DOWNTOWN_BUSINESSES, DIRECTORY_CHECKED, businessDirections } from "../data/downtown";
import "./Downtown.css";

export default function Downtown() {
  const [filter, setFilter] = useState("all");
  const items = filter === "all" ? DOWNTOWN_BUSINESSES : DOWNTOWN_BUSINESSES.filter((b) => b.category === filter);
  const coffee = DOWNTOWN_BUSINESSES[0];
  return (
    <div className="downtown-page">
      <section className="downtown-intro">
        <div className="wrap downtown-hero-grid">
          <div className="downtown-hero-copy">
            <p className="kicker">Around town / Knob Noster</p>
            <h1 tabIndex="-1">A few blocks.<br />A little discovery.</h1>
            <p>Come for a coffee. Stay for the shop you didn’t expect to find. Take your time around State Street.</p>
            <a href="#businesses" className="btn btn-solid">Find your next stop <span aria-hidden="true">⟶</span></a>
            <span className="downtown-field-note">Field guide 01 / The local side of town</span>
          </div>
          <EditorialPhoto photo={PHOTOS.jacksLegacy} eager className="downtown-hero-photo" />
        </div>
      </section>
      <section className="coffee-story">
        <div className="wrap coffee-story-grid">
          <EditorialPhoto photo={PHOTOS.coffeeExterior} className="photo-portrait" />
          <div>
            <p className="kicker">One good place to begin</p>
            <h2>A coffee.<br />A conversation.<br />A slower morning.</h2>
            <p>Find the hanging Sknobs sign on West McPherson Street. Coffee Sknobs makes a natural first stop before a browse around town.</p>
            <p className="business-address">{coffee.address} · Knob Noster</p>
            <div className="business-actions"><a href={coffee.website} target="_blank" rel="noreferrer">Visit Coffee Sknobs ↗</a><a href={businessDirections(coffee)} target="_blank" rel="noreferrer">Directions ↗</a></div>
          </div>
        </div>
      </section>
      <section className="town-directory" id="businesses" aria-labelledby="businesses-title">
        <div className="wrap">
          <div className="town-directory-heading"><div><p className="kicker">The local address book</p><h2 id="businesses-title">Follow your curiosity.</h2></div><p>A few places to start. Check each business’s page for today’s hours before heading over.</p></div>
          <div className="town-filters" role="group" aria-label="Filter local stops">{DOWNTOWN_CATEGORIES.map(c => <button key={c.key} aria-pressed={filter === c.key} onClick={() => setFilter(c.key)}>{c.label}</button>)}</div>
          <p className="directory-count" role="status">{items.length} {items.length === 1 ? "local stop" : "local stops"}</p>
          <div className="town-businesses">
            {items.map(b => <article className="town-business" key={b.num} id={b.anchor}>
              <span className="business-number">{b.num}</span>
              <div><p className="business-note">{b.note}</p><h3>{b.name}</h3><p>{b.description}</p><address>{b.address}, Knob Noster, MO</address></div>
              <div className="business-actions"><a href={businessDirections(b)} target="_blank" rel="noreferrer" aria-label={`Directions to ${b.name}`}>Directions ↗</a><a href={b.website} target="_blank" rel="noreferrer" aria-label={`Business page for ${b.name}`}>Business page ↗</a>{b.phone && <a href={`tel:+1${b.phone.replace(/\D/g, "")}`} aria-label={`Call ${b.name} at ${b.phone}`}>{b.phone}</a>}</div>
            </article>)}
          </div>
          <div className="directory-footnote"><p>Contact details checked against the Chamber directory on {DIRECTORY_CHECKED}. Business hours and availability can change.</p><a className="editorial-link" href={SOURCES.chamberDirectory} target="_blank" rel="noreferrer">Full Chamber directory ↗</a></div>
        </div>
      </section>
      <section className="town-next"><div className="wrap"><div><p className="kicker kicker--gold">Town is just the beginning</p><h2>Leave room for<br />a little green.</h2><p>Pair your downtown discoveries with a woodland walk and a quiet moment beside the water.</p><Link to="/itinerary" className="btn btn-outline-cream">Follow the day trip ⟶</Link></div><EditorialPhoto photo={PHOTOS.lakeshore} /></div></section>
    </div>
  );
}
