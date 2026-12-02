import { useState } from "react";
import { Link } from "react-router-dom";
import EditorialPhoto from "../components/EditorialPhoto";
import { PHOTOS } from "../data/photos";
import { SOURCES } from "../data/sources";
import PageHero from "../components/PageHero";
import SectionHead from "../components/SectionHead";
import { CATEGORIES, THINGS_TO_DO } from "../data/thingsToDo";
import "./ThingsToDo.css";

const CATEGORY_CLASS = {
  outdoors: "cat-outdoors",
  "only-here": "cat-only-here",
  downtown: "cat-downtown",
  seasonal: "cat-seasonal",
};

export default function ThingsToDo() {
  const [filter, setFilter] = useState("all");
  const items = filter === "all" ? THINGS_TO_DO : THINGS_TO_DO.filter((i) => i.category === filter);

  return (
    <>
      <PageHero variant="poster" crumb="Things to Do" title={<>Find your kind<br />of day.</>} photo={PHOTOS.b2Sunset.url} photoAlt={PHOTOS.b2Sunset.alt} photoCredit={PHOTOS.b2Sunset.credit} photoCreditUrl={PHOTOS.b2Sunset.creditUrl}>
        Take a woodland walk, follow your curiosity downtown, or discover the town’s aviation connection. There’s room to make the day your own.
      </PageHero>

      <section className="explore-features"><div className="wrap">
        <article><EditorialPhoto photo={PHOTOS.creek} /><div><p className="kicker">Outdoors / State park</p><h2>Take the slower path.</h2><Link className="editorial-link" to="/state-park">Explore the park ⟶</Link></div></article>
        <article><EditorialPhoto photo={PHOTOS.jacksLegacy} /><div><p className="kicker">Around town / State Street</p><h2>A stop worth making.</h2><Link className="editorial-link" to="/downtown">Discover local stops ⟶</Link></div></article>
      </div></section>
      <nav className="filters" aria-label="Filter by category">
        <div className="wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              className="filter-btn"
              aria-pressed={filter === c.key}
              onClick={() => setFilter(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </nav>

      <section className="listing">
        <div className="wrap">
          <SectionHead kicker="Build your day" title="Choose your kind of visit">
            Start with whatever catches your eye. Follow the links for places to explore and the details to plan around.
          </SectionHead>
          <div className="listing-grid">
            {items.map((item) => (
              <article className="item-card" key={item.num}>
                <div className="item-top">
                  <span className="num">{item.num}</span>
                  <span className={`cat ${CATEGORY_CLASS[item.category]}`}>
                    {CATEGORIES.find((c) => c.key === item.category)?.label}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="item-meta">
                  {item.meta.map((m) => (
                    <span className="m" key={m}>
                      {m}
                    </span>
                  ))}
                </div>
                {item.to ? <Link className="editorial-link" to={item.to}>Explore this idea ⟶</Link> : <a className="editorial-link" href={SOURCES[item.source]} target="_blank" rel="noreferrer">View details ↗</a>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta cta--rust">
        <div className="wrap">
          <h2>Ready to Plan Your Visit?</h2>
          <p>
            Use the guide for official maps, current source links, and a practical route through town and park.
          </p>
          <div className="cta-actions">
            <Link to="/visitor-guide" className="btn btn-cta-solid">Open Visitor Guide</Link>
            <Link to="/plan-your-visit" className="btn btn-cta-line">
              Plan Your Trip
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
