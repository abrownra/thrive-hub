import { useCallback, useEffect, useRef, useState } from "react";
import QrCode, { qrPng } from "./QrCode.jsx";
import { LINKS } from "../config.js";
import { STRINGS } from "../strings.js";
import { usePrefs } from "../prefs.jsx";

const url = () => LINKS.registration.shareUrl || LINKS.registration.url;

// Text / email / share / copy actions for the self-registration link.
function ShareActions({ onShowQr }) {
  const { t } = usePrefs();
  const [copied, setCopied] = useState(false);
  const msg = t.shareMsg(url());
  const canShare = typeof navigator !== "undefined" && !!navigator.share;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url();
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const share = () => {
    navigator.share({ title: t.shareSubject, text: msg }).catch(() => {});
  };

  return (
    <div className="share-actions">
      <a className="btn btn-gold" href={`sms:?&body=${encodeURIComponent(msg)}`}>
        <span aria-hidden="true">💬</span> {t.shareText}
      </a>
      <a className="btn" href={`mailto:?subject=${encodeURIComponent(t.shareSubject)}&body=${encodeURIComponent(msg)}`}>
        <span aria-hidden="true">✉</span> {t.shareEmail}
      </a>
      {canShare && (
        <button type="button" className="btn" onClick={share}>
          <span aria-hidden="true">↗</span> {t.shareOther}
        </button>
      )}
      <button type="button" className="btn" onClick={copy} aria-live="polite">
        <span aria-hidden="true">{copied ? "✓" : "⧉"}</span> {copied ? t.copied : t.copyLink}
      </button>
      {onShowQr && (
        <button type="button" className="btn" onClick={onShowQr}>
          <span aria-hidden="true">▦</span> {t.showQr}
        </button>
      )}
    </div>
  );
}

// Printable bilingual flyer with the QR code.
function printFlyer() {
  const en = STRINGS.en, es = STRINGS.es;
  const png = qrPng(url(), 900);
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(`<!DOCTYPE html><html><head><title>THRIVE sign-up</title>
<style>
  @page { size: letter; margin: 0.5in; }
  body { font-family: Poppins, system-ui, sans-serif; color: #2A1650; text-align: center; margin: 0; }
  .bar { background: linear-gradient(90deg,#2A1650,#4B2A8A); border-bottom: 8px solid #F2B530; padding: 28px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .bar img { height: 70px; }
  h1 { font-size: 34px; margin: 28px 0 6px; } h2 { font-size: 24px; margin: 0 0 18px; color: #4B2A8A; font-weight: 500; }
  .perks { font-size: 20px; line-height: 1.6; margin: 0 auto 18px; max-width: 6.5in; }
  .qr { width: 3.4in; height: 3.4in; border: 6px solid #F2B530; border-radius: 18px; padding: 8px; }
  .scan { font-size: 22px; font-weight: 700; margin: 12px 0 4px; } .url { font-size: 15px; color: #4B2A8A; }
  .foot { margin-top: 22px; font-size: 13px; color: #4b3d66; }
</style></head><body>
<div class="bar"><img src="${location.origin}/thrive-logo-white.svg" alt="THRIVE"></div>
<h1>${en.flyerHeadline}</h1><h2>${es.flyerHeadline}</h2>
<p class="perks">${en.flyerPerks}<br><span style="color:#4B2A8A">${es.flyerPerks}</span></p>
<img class="qr" src="${png}" alt="QR code">
<p class="scan">${en.flyerScan} · ${es.flyerScan}</p>
<p class="url">${url()}</p>
<p class="foot">Office of Community Wealth Building · Richmond Redevelopment &amp; Housing Authority · Virginia Department of Health</p>
<script>window.onload = function () { setTimeout(function () { window.print(); }, 300); };<\/script>
</body></html>`);
  w.document.close();
}

function downloadQr() {
  const a = document.createElement("a");
  a.href = qrPng(url(), 1024);
  a.download = "THRIVE-signup-QR.png";
  a.click();
}

// Full-screen QR + all share options.
export function ShareDialog({ onClose }) {
  const { t } = usePrefs();
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet share-sheet" role="dialog" aria-modal="true" aria-labelledby="share-title" onClick={(e) => e.stopPropagation()}>
        <h2 id="share-title">{t.shareTitle}</h2>
        <p className="sheet-note">{t.shareScanHint}</p>
        <div className="qr-big">
          <QrCode text={url()} size={260} label={t.qrLabel} />
        </div>
        <p className="share-url">{url()}</p>
        <ShareActions />
        <div className="share-actions share-secondary">
          <button type="button" className="btn" onClick={printFlyer}>
            <span aria-hidden="true">🖨</span> {t.printFlyer}
          </button>
          <button type="button" className="btn" onClick={downloadQr}>
            <span aria-hidden="true">⬇</span> {t.downloadQr}
          </button>
        </div>
        <button ref={closeRef} type="button" className="btn btn-gold sheet-close" onClick={onClose}>
          {t.done}
        </button>
      </div>
    </div>
  );
}

// Compact panel for the registration page: small QR + actions.
export function SharePanel() {
  const { t } = usePrefs();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <section className="share-panel" aria-labelledby="share-panel-title">
      <button type="button" className="share-panel-qr" onClick={() => setOpen(true)} aria-label={t.showQr}>
        <QrCode text={url()} size={112} label={t.qrLabel} />
      </button>
      <div className="share-panel-body">
        <h2 id="share-panel-title">{t.selfTitle}</h2>
        <p>{t.selfBody}</p>
        <ShareActions onShowQr={() => setOpen(true)} />
      </div>
      {open && <ShareDialog onClose={close} />}
    </section>
  );
}

// Button that opens the dialog (used on the home page).
export function ShareButton() {
  const { t } = usePrefs();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <button type="button" className="btn btn-gold" onClick={() => setOpen(true)}>
        <span aria-hidden="true">▦</span> {t.shareButton}
      </button>
      {open && <ShareDialog onClose={close} />}
    </>
  );
}
