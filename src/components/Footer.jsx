import { Link } from "react-router-dom";
import { usePrefs } from "../prefs.jsx";

export default function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="footer">
      <p>
        THRIVE · Office of Community Wealth Building · Richmond Redevelopment &amp; Housing
        Authority · Virginia Department of Health
      </p>
      <p className="footer-help">
        <Link to="/help#contact">{t.footerHelp}</Link>
      </p>
    </footer>
  );
}
