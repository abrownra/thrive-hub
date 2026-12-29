import { useEffect, useState } from "react";
import EmbedPage from "../components/EmbedPage.jsx";
import { formEmbedUrl } from "../config.js";

// Embedded Microsoft Forms can be blocked or stall in some browsers
// (Safari tracking prevention, blocked third-party cookies, signed-in work
// accounts). The page always offers opening the form directly, shows a loading
// state, and calls out the direct link if the embed is slow.
export default function SurveyPage({ link }) {
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <EmbedPage title={link.title} actionHref={link.url} actionLabel="Open in new tab">
      <p className={`embed-help${slow && !loaded ? " embed-help-alert" : ""}`} role="status">
        {slow && !loaded
          ? "The form is taking a while to load here. "
          : "Form blank or not loading? "}
        <a href={link.url} target="_blank" rel="noopener noreferrer">
          Open the survey directly
        </a>
        {" "}— it works on every device.
      </p>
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
