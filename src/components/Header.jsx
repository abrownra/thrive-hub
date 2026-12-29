import { Link } from "react-router-dom";
import UtilityBar from "./UtilityBar.jsx";
import { usePrefs } from "../prefs.jsx";

const PARTNERS = [
  ["Office of Community", "Wealth Building"],
  ["Richmond Redevelopment", "& Housing Authority"],
  ["Virginia Department", "of Health"],
];

export default function Header() {
  const { t } = usePrefs();
  return (
    <header className="header">
      <UtilityBar />
      <div className="header-inner">
        <div className="brand">
          <Link to="/" className="brand-logo" aria-label="THRIVE Hub home">
            <img src="/thrive-logo-white.svg" alt="THRIVE" width="1147" height="235" />
          </Link>
          <span className="gold-divider" aria-hidden="true" />
          <p className="tagline">
            <span>Training · Housing · Resources</span>
            <span>Income · Vision · Employment</span>
          </p>
        </div>
        <div className="partners">
          <p className="partners-label">{t.sharedInitiative}</p>
          <ul className="partners-list">
            {PARTNERS.map(([a, b]) => (
              <li key={a}>
                {a} <br className="partner-break" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
