import { Link } from "react-router-dom";
import { SOURCES } from "../data/sources";
import "./LocalOrientation.css";

export default function LocalOrientation({ chapter = false }) {
  return (
    <section className="local-orientation" aria-labelledby="orientation-title">
      <div className="wrap orientation-grid">
        <div>
          <p className={chapter ? "chapter" : "kicker"}>{chapter ? "04 — A little local perspective" : "A little local perspective"}{chapter && <span aria-hidden="true" />}</p>
          <h2 id="orientation-title">Town. Woods.<br />A wide-open sky.</h2>
          <p>Let Route 50 bring you here. Make downtown your stop for a coffee or a browse, then head southwest for the park.</p>
          <ol className="orientation-stops">
            <li><Link to="/downtown"><span>A</span> Around town <span aria-hidden="true">↗</span></Link></li>
            <li><Link to="/state-park"><span>B</span> Into the park <span aria-hidden="true">↗</span></Link></li>
            <li><a href={SOURCES.whitemanTours} target="_blank" rel="noreferrer"><span>C</span> The Whiteman connection <span aria-hidden="true">↗</span></a></li>
          </ol>
          <a className="editorial-link" href={SOURCES.directions} target="_blank" rel="noreferrer">Open live directions <span aria-hidden="true">⟶</span></a>
        </div>
        <figure className="orientation-map">
          <svg viewBox="0 0 640 460" role="img" aria-labelledby="map-title map-description">
            <title id="map-title">Orientation around Knob Noster</title>
            <desc id="map-description">Schematic, not to scale. Route 50 runs east to west near town. Knob Noster State Park is southwest of downtown; Whiteman Air Force Base is south of town. Use live directions for roads and access.</desc>
            <defs><pattern id="map-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="currentColor" strokeOpacity=".07" /></pattern></defs>
            <rect width="640" height="460" fill="url(#map-grid)" />
            <path d="M65 258Q140 205 240 236L278 290 252 391Q143 420 68 356Z" fill="currentColor" opacity=".10" />
            <path d="M30 130H610" stroke="currentColor" strokeWidth="3" />
            <path d="M375 130V218Q375 258 299 280L218 320" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 7" fill="none" />
            <path d="M375 220L475 352" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 7" />
            <path d="M113 292q32-38 58-1t47 6q-26 35-57 23t-48-28" fill="#809f9a" opacity=".5" />
            <g className="map-label"><text x="34" y="108">WEST / WARRENSBURG</text><text x="465" y="108">EAST / SEDALIA</text></g>
            <rect x="286" y="112" width="68" height="36" rx="2" fill="var(--cream)" stroke="currentColor" /><text x="302" y="136" className="map-route">US 50</text>
            <g className="map-marker"><circle cx="375" cy="194" r="17" /><text x="375" y="199">A</text><circle cx="214" cy="321" r="17" /><text x="214" y="326">B</text><circle cx="477" cy="354" r="17" /><text x="477" y="359">C</text></g>
            <g className="map-place"><text x="402" y="195">Knob Noster</text><text x="88" y="362">State Park</text><text x="398" y="400">Whiteman AFB</text></g>
            <g className="map-label"><text x="402" y="215">DOWNTOWN / STATE ST.</text><text x="88" y="383">WOODLAND & WATER</text><text x="398" y="420">BASE ACCESS RESTRICTED</text><text x="571" y="45">N ↑</text></g>
          </svg>
          <figcaption>For orientation only · Not to scale · Dotted lines show connections, not driving routes.</figcaption>
        </figure>
      </div>
    </section>
  );
}
