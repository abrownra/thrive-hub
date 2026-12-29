import { useEffect } from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_PREVIEW, LINKS } from "../config.js";
import { usePrefs } from "../prefs.jsx";
import { ShareButton } from "../components/ShareSignup.jsx";

export default function Home() {
  const { t } = usePrefs();
  const cards = [
    { to: "/register", title: LINKS.registration.title, text: t.cardReg },
    { to: "/survey-1", title: LINKS.survey1.title, text: t.card1 },
    { to: "/survey-2", title: LINKS.survey2.title, text: t.card2 },
    { to: "/dashboard", title: t.dashTitle, text: t.cardDash },
  ];

  // Warm the cache with the dashboard preview images once the page is idle,
  // so opening the dashboard is instant.
  useEffect(() => {
    const warm = () => DASHBOARD_PREVIEW.forEach(({ src }) => { new Image().src = src; });
    const id = window.requestIdleCallback ? requestIdleCallback(warm) : setTimeout(warm, 1500);
    return () => {
      if (window.cancelIdleCallback) cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, []);

  return (
    <div className="container">
      <h1 className="page-title">THRIVE Hub</h1>
      <p className="intro">{t.homeIntro}</p>
      <ul className="cards">
        {cards.map((c, i) => (
          <li key={c.to} style={{ animationDelay: `${i * 70}ms` }} className="card-item">
            <Link to={c.to} className="card">
              <span className="card-title">{c.title}</span>
              <span className="card-text">{c.text}</span>
              <span className="card-cta" aria-hidden="true">{t.open}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="self-strip">
        <p><strong>{t.selfHome}</strong></p>
        <ShareButton />
      </div>
      <nav className="help-row" aria-label={t.helpRow}>
        <span className="help-row-label">{t.helpRow}</span>
        <Link to="/help#tour">{t.helpTour}</Link>
        <Link to="/help#tips">{t.helpTips}</Link>
        <Link to="/help#privacy">{t.helpPrivacy}</Link>
        <Link to="/help#contact">{t.helpContact}</Link>
      </nav>
    </div>
  );
}
