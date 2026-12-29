import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import OfflineBanner from "./components/OfflineBanner.jsx";
import IosInstallSheet from "./components/IosInstallSheet.jsx";
import Home from "./pages/Home.jsx";
import Registration from "./pages/Registration.jsx";
import Survey1 from "./pages/Survey1.jsx";
import Survey2 from "./pages/Survey2.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Help from "./pages/Help.jsx";
import { usePrefs } from "./prefs.jsx";

function Layout() {
  const { pathname, hash } = useLocation();
  const { t } = usePrefs();
  // Braces matter: newer Chrome/Edge return a Promise from scrollTo/scrollIntoView,
  // and React would call an implicitly returned value as the effect cleanup and crash.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <Header />
      <main id="main" className="main page-enter" key={pathname}>
        <Outlet />
      </main>
      <Footer />
      <OfflineBanner />
      <IosInstallSheet />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="register" element={<Registration />} />
        <Route path="survey-1" element={<Survey1 />} />
        <Route path="survey-2" element={<Survey2 />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="help" element={<Help />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
