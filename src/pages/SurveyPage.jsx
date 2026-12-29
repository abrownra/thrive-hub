import { useEffect, useState } from "react";
import EmbedPage from "../components/EmbedPage.jsx";
import { formEmbedUrl } from "../config.js";

// Embedded Microsoft Form with a loading state; if it hasn't loaded after 6s,
// point to the direct link (the "Open in new tab" button is always available).
export default function SurveyPage({ link }) {
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <EmbedPage title={link.title} actionHref={link.url} actionLabel="Open in new tab">
      {slow && !loaded && (
        <p className="embed-help embed-help-alert" role="status">
          The form is taking a while to load.{" "}
          <a href={link.url} target="_blank" rel="noopener noreferrer">Open it directly</a>.
        </p>
      )}
      <div className="form-wrap">
        {!loaded && (
          <div className="form-loading" aria-hidden="true">
            <span className="spinner" />
            Loading form…
          </div>
        )}
        <iframe
          className="form-frame"
          src={formEmbedUrl(link.url)}
          title={link.title}
          onLoad={() => setLoaded(true)}
        />
      </div>
    </EmbedPage>
  );
}
