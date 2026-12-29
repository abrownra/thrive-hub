import { Link } from "react-router-dom";
import { LINKS } from "../config.js";

const CARDS = [
  { to: "/survey-1", title: LINKS.survey1.title, text: "Complete with participants at intake and follow-up." },
  { to: "/survey-2", title: LINKS.survey2.title, text: "Log services provided to participants." },
  { to: "/dashboard", title: LINKS.dashboard.title, text: "Aggregated program results: jobs, services, and arrears." },
];

export default function Home() {
  return (
    <div className="container">
      <h1 className="page-title">THRIVE Hub</h1>
      <p className="intro">
        One place for partner staff to open the THRIVE surveys and view the program dashboard.
      </p>
      <ul className="cards">
        {CARDS.map((c) => (
          <li key={c.to}>
            <Link to={c.to} className="card">
              <span className="card-title">{c.title}</span>
              <span className="card-text">{c.text}</span>
              <span className="card-cta" aria-hidden="true">Open →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
