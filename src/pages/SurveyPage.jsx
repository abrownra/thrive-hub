import { useEffect, useRef, useState } from "react";
import EmbedPage from "../components/EmbedPage.jsx";
import Ladder from "../components/Ladder.jsx";
import { formEmbedUrl } from "../config.js";
import { usePrefs } from "../prefs.jsx";

// Per-device, per-day completion count for proctors (never leaves the device).
const countKey = (id) => `thrive-count-${id}-${new Date().toISOString().slice(0, 10)}`;
const readCount = (id) => {
  try { return Number(localStorage.getItem(countKey(id))) || 0; } catch { return 0; }
};

export default function SurveyPage({ id, link, intro = null }) {
  const { t } = usePrefs();
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [armed, setArmed] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [count, setCount] = useState(() => readCount(id));
  const armTimer = useRef();

  useEffect(() => {
    setSlow(false);
    const timer = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(timer);
  }, [formKey]);

  useEffect(() => () => clearTimeout(armTimer.current), []);

  // Two taps so a form in progress is never wiped by accident.
  const onNext = () => {
    if (!armed) {
      setArmed(true);
      armTimer.current = setTimeout(() => setArmed(false), 3500);
      return;
    }
    clearTimeout(armTimer.current);
    setArmed(false);
    const n = count + 1;
    try { localStorage.setItem(countKey(id), String(n)); } catch { /* private mode */ }
    setCount(n);
    setLoaded(false);
    setFormKey((k) => k + 1); // fresh, empty form
    setCelebrate(true);
    setTimeout(() => setCelebrate(false), 2200);
  };

  return (
    <EmbedPage title={link.title} actionHref={link.url} actionLabel={t.openNewTab}>
      {intro}
      {slow && !loaded && (
        <p className="embed-help embed-help-alert" role="status">
          {t.slowForm}{" "}
          <a href={link.url} target="_blank" rel="noopener noreferrer">{t.openDirect}</a>.
        </p>
      )}
      <div className="form-wrap">
        {!loaded && !celebrate && (
          <div className="form-loading" aria-hidden="true">
            <span className="spinner" />
            {t.loadingForm}
          </div>
        )}
        {celebrate && (
          <div className="celebrate" role="status">
            <Ladder className="ladder-climb" />
            <p className="celebrate-title">{t.nextReady}</p>
            <p className="celebrate-count">✓ {t.nextCount(count)}</p>
          </div>
        )}
        <iframe
          key={formKey}
          className="form-frame"
          src={formEmbedUrl(link.url)}
          title={link.title}
          onLoad={() => setLoaded(true)}
        />
      </div>
      <div className="next-bar">
        <button type="button" className={`btn btn-gold btn-next${armed ? " armed" : ""}`} onClick={onNext}>
          {armed ? t.nextConfirm : <>{t.nextBtn} <span aria-hidden="true">→</span></>}
        </button>
        <p className="next-hint">
          {t.nextHint}
          {count > 0 && <strong className="next-count"> ✓ {t.nextCount(count)}</strong>}
        </p>
      </div>
    </EmbedPage>
  );
}
