import { useEffect, useState } from "react";
import { usePrefs } from "../prefs.jsx";

// Warns proctors when the device loses its connection (surveys can't submit).
export default function OfflineBanner() {
  const { t } = usePrefs();
  const [online, setOnline] = useState(() => navigator.onLine);
  const [justBack, setJustBack] = useState(false);

  useEffect(() => {
    let timer;
    const up = () => {
      setOnline(true);
      setJustBack(true);
      timer = setTimeout(() => setJustBack(false), 3000);
    };
    const down = () => {
      clearTimeout(timer);
      setJustBack(false);
      setOnline(false);
    };
    window.addEventListener("online", up);
    window.addEventListener("offline", down);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("online", up);
      window.removeEventListener("offline", down);
    };
  }, []);

  if (online && !justBack) return null;
  return (
    <div className={`net-banner${online ? " net-ok" : ""}`} role="status" aria-live="polite">
      <span aria-hidden="true">{online ? "✓" : "⚠"}</span> {online ? t.backOnline : t.offline}
    </div>
  );
}
