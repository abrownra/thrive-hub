import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { PrefsProvider } from "./prefs.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <PrefsProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PrefsProvider>
    </ErrorBoundary>
  </StrictMode>
);

window.__thriveReady = true;
sessionStorage.removeItem("thrive-auto-reload");
requestAnimationFrame(() => {
  window.__thriveDismissSplash?.();
});
