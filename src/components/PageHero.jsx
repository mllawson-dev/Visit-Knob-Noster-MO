import { Link } from "react-router-dom";
import EditorialPhoto from "./EditorialPhoto";
import "./PageHero.css";

export default function PageHero({ crumb, title, children, photo, action }) {
  return (
    <section className={`page-hero editorial-hero${photo ? " editorial-hero--photo" : ""}`}>
      <div className="wrap editorial-hero-grid">
        <div className="editorial-hero-copy">
          <p className="crumb"><Link to="/">Visit Knob Noster</Link><span aria-hidden="true">/</span>{crumb}</p>
          <h1 tabIndex="-1">{title}</h1>
          <p className="lede">{children}</p>
          {action}
        </div>
        {photo && <EditorialPhoto photo={photo} eager className="editorial-hero-photo" sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1200px) 48vw, 580px" />}
      </div>
    </section>
  );
}
