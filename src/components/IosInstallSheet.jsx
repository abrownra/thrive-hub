import { useEffect, useRef } from "react";
import { usePrefs } from "../prefs.jsx";

const ShareIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="share-icon">
    <path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// iOS can't show an install prompt, so explain Share → Add to Home Screen.
export default function IosInstallSheet() {
  const { t, iosHelpOpen, closeIosHelp } = usePrefs();
  const btn = useRef(null);

  useEffect(() => {
    if (!iosHelpOpen) return undefined;
    btn.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") closeIosHelp();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [iosHelpOpen, closeIosHelp]);

  if (!iosHelpOpen) return null;
  return (
    <div className="sheet-backdrop" onClick={closeIosHelp}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="ios-title" onClick={(e) => e.stopPropagation()}>
        <img src="/icon-192.png" alt="" width="64" height="64" className="sheet-icon" />
        <h2 id="ios-title">{t.iosTitle}</h2>
        <ol className="sheet-steps">
          {t.iosSteps.map((s, i) => (
            <li key={i}>
              {i === 0 && <ShareIcon />} {s}
            </li>
          ))}
        </ol>
        <p className="sheet-note">{t.iosWhere}</p>
        <p className="sheet-note">{t.iosOtherBrowser}</p>
        <button ref={btn} type="button" className="btn btn-gold sheet-close" onClick={closeIosHelp}>
          {t.gotIt}
        </button>
      </div>
    </div>
  );
}
