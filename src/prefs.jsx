import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { STRINGS } from "./strings.js";

// Per-device preferences (language, text size) + the PWA install prompt.
const PrefsContext = createContext(null);

// iPhone/iPad (iPadOS reports itself as a Mac with touch), not already installed.
const isIOS = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = () =>
  window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true;

const read = (key, fallback) => {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, value); } catch { /* private mode */ }
};

export function PrefsProvider({ children }) {
  const [lang, setLang] = useState(() => (read("thrive-lang", "en") === "es" ? "es" : "en"));
  const [largeText, setLargeText] = useState(() => read("thrive-text", "") === "lg");
  const [installEvent, setInstallEvent] = useState(null);
  const [iosHelpOpen, setIosHelpOpen] = useState(false);
  const iosInstallable = isIOS() && !isStandalone();

  useEffect(() => {
    document.documentElement.lang = lang;
    write("thrive-lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("text-lg", largeText);
    write("thrive-text", largeText ? "lg" : "");
  }, [largeText]);

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setInstallEvent(e);
    };
    const onInstalled = () => setInstallEvent(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = useCallback(async () => {
    if (!installEvent) {
      if (iosInstallable) setIosHelpOpen(true);
      return;
    }
    installEvent.prompt();
    await installEvent.userChoice.catch(() => {});
    setInstallEvent(null);
  }, [installEvent, iosInstallable]);

  const closeIosHelp = useCallback(() => setIosHelpOpen(false), []);

  const value = {
    lang,
    t: STRINGS[lang],
    toggleLang: () => setLang((l) => (l === "en" ? "es" : "en")),
    largeText,
    toggleText: () => setLargeText((v) => !v),
    canInstall: !!installEvent || iosInstallable,
    install,
    iosHelpOpen,
    closeIosHelp,
  };
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export const usePrefs = () => useContext(PrefsContext);
