import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import "./Header.css";

const NAV_LINKS = [
  { to: "/things-to-do", label: "Explore" },
  { to: "/state-park", label: "State Park" },
  { to: "/downtown", label: "Around Town" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        event.currentTarget.querySelector(".menu-toggle")?.focus();
      }
    }}>
      <div className="wrap">
        <Link to="/" className="brand">
          <span>
            <span className="name">Visit Knob Noster</span>
            <span className="sub">Missouri</span>
          </span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
          <span>{open ? "Close" : "Menu"}</span>
        </button>
        <nav id="primary-navigation" className={`primary-nav${open ? " is-open" : ""}`} aria-label="Primary">
          <Link to="/plan-your-visit" className="mobile-plan">Plan Your Visit →</Link>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/plan-your-visit" className="btn btn-solid header-cta">
          Plan Your Visit
        </Link>
      </div>
    </header>
  );
}
