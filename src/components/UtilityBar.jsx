import { Link } from "react-router-dom";
import { usePrefs } from "../prefs.jsx";

// Slim top bar: install, help, text size, language.
export default function UtilityBar() {
  const { t, lang, toggleLang, largeText, toggleText, canInstall, install } = usePrefs();
  return (
    <div className="util-bar">
      <div className="util-inner">
        {canInstall && (
          <button type="button" className="util-btn util-install" onClick={install}>
            <span aria-hidden="true">⬇</span> {t.install}
          </button>
        )}
        <Link to="/help" className="util-btn">{t.help}</Link>
        <button
          type="button"
          className="util-btn"
          onClick={toggleText}
          aria-pressed={largeText}
          aria-label={largeText ? t.textSmaller : t.textLarger}
          title={largeText ? t.textSmaller : t.textLarger}
        >
          {largeText ? "A−" : "A+"}
        </button>
        <button
          type="button"
          className="util-btn"
          onClick={toggleLang}
          lang={lang === "en" ? "es" : "en"}
          aria-label={t.langSwitchLabel}
        >
          {t.langSwitch}
        </button>
      </div>
    </div>
  );
}
