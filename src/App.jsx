import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Survey1 from "./pages/Survey1.jsx";
import Survey2 from "./pages/Survey2.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function Layout() {
  const { pathname } = useLocation();
  // Braces matter: newer Chrome/Edge return a Promise from scrollTo, and React
  // would call an implicitly returned value as the effect cleanup and crash.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="survey-1" element={<Survey1 />} />
        <Route path="survey-2" element={<Survey2 />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
