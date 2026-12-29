import { Link } from "react-router-dom";

// Shared page shell: back link, title, external-open action, then the embed.
export default function EmbedPage({ title, actionHref, actionLabel, children }) {
  return (
    <div className="container">
      <Link to="/" className="back-link">← All THRIVE tools</Link>
      <div className="embed-head">
        <h1 className="page-title">{title}</h1>
        {actionHref && (
          <a className="btn" href={actionHref} target="_blank" rel="noopener noreferrer">
            {actionLabel} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
      {children}
    </div>
  );
}
