import { Link } from "react-router-dom";
import { usePrefs } from "../prefs.jsx";

const CONTACT = {
  name: "Aaron Brown",
  phoneDisplay: "(804) 910-4477",
  phoneHref: "tel:+18049104477",
  email: "aaron.brown4@rva.gov",
};

export default function Help() {
  const { t, canInstall, install } = usePrefs();
  return (
    <div className="container help">
      <Link to="/" className="back-link">{t.back}</Link>
      <h1 className="page-title">{t.helpTitle}</h1>
      <p className="intro">{t.helpIntro}</p>

      <section id="tour" className="help-section">
        <h2>{t.tourTitle}</h2>
        <p>{t.tourIntro}</p>
        <div className="video-frame">
          <video
            controls
            playsInline
            preload="none"
            poster="/media/thrive-hub-tour-poster.webp"
            aria-label={t.tourTitle}
          >
            <source src="/media/thrive-hub-tour.mp4" type="video/mp4" />
            <a href="/media/thrive-hub-tour.mp4">{t.tourDownload}</a>
          </video>
        </div>
        <p className="muted">
          {t.tourNote}{" "}
          <a href="/media/thrive-hub-tour.mp4" download="THRIVE Hub tour.mp4">{t.tourDownload}</a>
        </p>
      </section>

      <section id="tips" className="help-section">
        <h2>{t.tipsTitle}</h2>
        <ol className="tips">
          {t.tips.map(([title, body]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{body}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="privacy" className="help-section">
        <h2>{t.privacyTitle}</h2>
        <p>{t.privacyIntro}</p>
        <blockquote className="script">{t.privacyScript}</blockquote>
        <p className="muted">{t.privacyNote}</p>
      </section>

      <section id="install" className="help-section">
        <h2>{t.installTitle}</h2>
        <ul className="install-steps">
          {t.installSteps.map(([device, how]) => (
            <li key={device}><strong>{device}:</strong> {how}</li>
          ))}
        </ul>
        {canInstall && (
          <button type="button" className="btn btn-gold" onClick={install}>⬇ {t.install}</button>
        )}
      </section>

      <section id="contact" className="help-section">
        <h2>{t.contactTitle}</h2>
        <p>{t.contactIntro}</p>
        <div className="contact-card">
          <p className="contact-name">{CONTACT.name}</p>
          <p className="contact-role">{t.contactRole}</p>
          <p className="contact-org">{t.contactOrg}</p>
          <div className="contact-actions">
            <a className="btn btn-gold" href={CONTACT.phoneHref}>
              <span aria-hidden="true">☎</span> {t.call} {CONTACT.phoneDisplay}
            </a>
            <a className="btn" href={`mailto:${CONTACT.email}?subject=THRIVE%20Hub`}>
              <span aria-hidden="true">✉</span> {t.email} {CONTACT.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
