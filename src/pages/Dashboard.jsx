import { useCallback, useState } from "react";
import EmbedPage from "../components/EmbedPage.jsx";
import DashboardFrame, { PreviewTabs } from "../components/DashboardFrame.jsx";
import DashboardViewer from "../components/DashboardViewer.jsx";
import { LINKS } from "../config.js";

export default function Dashboard() {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { title, url } = LINKS.dashboard;

  return (
    <EmbedPage title={title} actionHref={url || null} actionLabel="Open in Power BI">
      <div className="dash-controls">
        <PreviewTabs page={page} onPage={setPage} />
        <button type="button" className="btn btn-gold" onClick={() => setOpen(true)}>
          <span className="label-wide">Open full screen</span>
          <span className="label-phone">View dashboard (landscape)</span>
          <span aria-hidden="true"> ⤢</span>
        </button>
      </div>
      <DashboardFrame page={page} onPage={setPage} />
      <p className="phone-hint">Tip: tap <strong>View dashboard (landscape)</strong> and turn your phone sideways.</p>
      {open && <DashboardViewer page={page} onPage={setPage} onClose={close} />}
    </EmbedPage>
  );
}
