import { DASHBOARD_PREVIEW, LINKS } from "../config.js";
import { usePrefs } from "../prefs.jsx";

// Hotspots over the report's own left-hand nav buttons (as % of the 16:9 image),
// so the preview behaves like the real Power BI page navigation.
const HOTSPOTS = [
  { top: 41.0, height: 6.8 },
  { top: 49.6, height: 6.6 },
  { top: 57.9, height: 6.7 },
];

// The 16:9 dashboard surface: the live Power BI embed if a URL is configured,
// otherwise the static preview pages from the reference PDF.
export default function DashboardFrame({ page, onPage }) {
  const { t } = usePrefs();
  const { url } = LINKS.dashboard;
  const title = t.dashTitle;

  if (url) {
    return (
      <div className="dash-frame">
        <iframe src={url} title={title} allowFullScreen />
      </div>
    );
  }

  const current = DASHBOARD_PREVIEW[page];
  return (
    <div className="dash-frame">
      <img src={current.src} alt={`${title}: ${t.dashPages[page]} (${t.previewBadge})`} />
      {DASHBOARD_PREVIEW.map((p, i) => (
        <button
          key={p.label}
          type="button"
          className="hotspot"
          style={{ top: `${HOTSPOTS[i].top}%`, height: `${HOTSPOTS[i].height}%` }}
          aria-label={t.dashPages[i]}
          onClick={() => onPage(i)}
        />
      ))}
      <span className="preview-badge">{t.previewBadge}</span>
    </div>
  );
}

export function PreviewTabs({ page, onPage }) {
  const { t } = usePrefs();
  if (LINKS.dashboard.url) return null;
  return (
    <div className="tabs" role="group" aria-label={t.dashPageGroup}>
      {DASHBOARD_PREVIEW.map((p, i) => (
        <button
          key={p.label}
          type="button"
          className="tab"
          aria-pressed={page === i}
          onClick={() => onPage(i)}
        >
          {t.dashPages[i]}
        </button>
      ))}
    </div>
  );
}
