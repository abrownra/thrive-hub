import { useEffect, useRef, useState } from "react";
import DashboardFrame, { PreviewTabs } from "./DashboardFrame.jsx";
import { usePrefs } from "../prefs.jsx";

const isPortrait = () => window.innerHeight > window.innerWidth;

// Full-screen dashboard overlay. Tries real fullscreen + landscape lock
// (Android Chrome). Where that isn't possible (iOS Safari) and the phone is
// held upright, the 16:9 stage is rotated 90° so the report fills the screen
// sideways; turning the phone then reads it naturally.
export default function DashboardViewer({ page, onPage, onClose }) {
  const { t } = usePrefs();
  const [portrait, setPortrait] = useState(isPortrait);
  const enteredFullscreen = useRef(false);
  const closeBtn = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const el = document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen()
        .then(() => {
          enteredFullscreen.current = true;
          return screen.orientation?.lock?.("landscape");
        })
        .catch(() => {});
    }

    const onResize = () => setPortrait(isPortrait());
    const onKey = (e) => e.key === "Escape" && onClose();
    const onFsChange = () => {
      // User left fullscreen via system back/gesture: close the viewer too.
      if (enteredFullscreen.current && !document.fullscreenElement) onClose();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFsChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFsChange);
      try { screen.orientation?.unlock?.(); } catch { /* not supported */ }
      if (enteredFullscreen.current && document.fullscreenElement) {
        enteredFullscreen.current = false;
        document.exitFullscreen().catch(() => {});
      }
    };
  }, [onClose]);

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={t.dashTitle}>
      <div className={`viewer-stage${portrait ? " rotated" : ""}`}>
        <div className="viewer-bar">
          <PreviewTabs page={page} onPage={onPage} />
          <button ref={closeBtn} type="button" className="viewer-close" onClick={onClose} aria-label={t.closeViewer}>
            ✕
          </button>
        </div>
        <div className="viewer-fit">
          <DashboardFrame page={page} onPage={onPage} />
        </div>
      </div>
    </div>
  );
}
