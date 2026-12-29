import { useEffect } from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_PREVIEW, LINKS } from "../config.js";

// Surveys open the Microsoft Form itself (not an embed): browsers partition
// cache/cookies for embedded third-party pages, which made embedded Forms far
// slower than the direct link.
const CARDS = [
  { href: LINKS.survey1.url, title: LINKS.survey1.title, text: "Complete with participants at intake and follow-up.", cta: "Open survey ↗" },
  { href: LINKS.survey2.url, title: LINKS.survey2.title, text: "Log services provided to participants.", cta: "Open form ↗" },
  { to: "/dashboard", title: LINKS.dashboard.title, text: "Aggregated program results: jobs, services, and arrears.", cta: "Open →" },
];

export default function Home() {
  // Warm the cache with the dashboard preview images once the page is idle,
  // so opening the dashboard is instant.
  useEffect(() => {
    const warm = () => DASHBOARD_PREVIEW.forEach(({ src }) => { new Image().src = src; });
    const id = window.requestIdleCallback ? requestIdleCallback(warm) : setTimeout(warm, 1500);
    return () => (window.cancelIdleCallback ? cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  return (
    <div className="container">
      <h1 className="page-title">THRIVE Hub</h1>
      <p className="intro">
        One place for partner staff to open the THRIVE surveys and view the program dashboard.
      </p>
      <ul className="cards">
        {CARDS.map((c) => {
          const body = (
            <>
              <span className="card-title">{c.title}</span>
              <span className="card-text">{c.text}</span>
              <span className="card-cta" aria-hidden="true">{c.cta}</span>
            </>
          );
          return (
            <li key={c.title}>
              {c.href ? (
                <a href={c.href} className="card" target="_blank" rel="noopener noreferrer"
                   aria-label={`${c.title} (opens Microsoft Forms in a new tab)`}>
                  {body}
                </a>
              ) : (
                <Link to={c.to} className="card">{body}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
