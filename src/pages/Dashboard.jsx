import { useCallback, useState } from "react";
import EmbedPage from "../components/EmbedPage.jsx";
import DashboardFrame, { PreviewTabs } from "../components/DashboardFrame.jsx";
import DashboardViewer from "../components/DashboardViewer.jsx";
import { LINKS } from "../config.js";
import { usePrefs } from "../prefs.jsx";

export default function Dashboard() {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { t } = usePrefs();
  const { url } = LINKS.dashboard;

  return (
    <EmbedPage title={t.dashTitle} actionHref={url || null} actionLabel={t.openPowerBI}>
      <div className="dash-controls">
        <PreviewTabs page={page} onPage={setPage} />
        <button type="button" className="btn btn-gold" onClick={() => setOpen(true)}>
          <span className="label-wide">{t.openFull}</span>
          <span className="label-phone">{t.viewLandscape}</span>
          <span aria-hidden="true"> ⤢</span>
        </button>
      </div>
      <DashboardFrame page={page} onPage={setPage} />
      <p className="phone-hint">{t.phoneTip}</p>
      {open && <DashboardViewer page={page} onPage={setPage} onClose={close} />}
    </EmbedPage>
  );
}
