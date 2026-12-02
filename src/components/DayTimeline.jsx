import { Link } from "react-router-dom";
import EditorialPhoto from "./EditorialPhoto";
import { PHOTOS } from "../data/photos";
import "./DayTimeline.css";

export default function DayTimeline({ days }) {
  return (
    <div className="day-strip">
      {days.map((day, i) => (
        <div key={i}>
          {day.label && (
            <div className="day-block">
              <div className="day-label">{day.label}</div>
            </div>
          )}
          {day.rows.map((row) => (
            <div className={`day-row${row.photo ? " day-row--photo" : ""}`} key={row.time + row.title}>
              {row.photo && <EditorialPhoto photo={PHOTOS[row.photo]} />}
              <div className="time">{row.time}{row.duration && <small>{row.duration}</small>}</div>
              <div>
                <h3>{row.title}</h3>
                <p>{row.description}</p>
                {row.to && <Link className="editorial-link" to={row.to}>Explore this stop ⟶</Link>}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
