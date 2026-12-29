import { useMemo } from "react";
import qrcode from "qrcode-generator";

// Builds the QR matrix once per text value.
export function qrMatrix(text) {
  const qr = qrcode(0, "Q");
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  return { n, dark: (r, c) => qr.isDark(r, c) };
}

// Crisp SVG QR code (dark purple on white, 4-module quiet zone).
export default function QrCode({ text, size = 240, label }) {
  const { path, total } = useMemo(() => {
    const { n, dark } = qrMatrix(text);
    let d = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (dark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`;
      }
    }
    return { path: d, total: n + 8 };
  }, [text]);

  return (
    <svg
      className="qr"
      viewBox={`0 0 ${total} ${total}`}
      width={size}
      height={size}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
    >
      <rect width={total} height={total} fill="#fff" />
      <path d={path} fill="#2A1650" />
    </svg>
  );
}

// PNG data URL for downloads/printing.
export function qrPng(text, px = 1024) {
  const { n, dark } = qrMatrix(text);
  const total = n + 8;
  const scale = Math.floor(px / total);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = total * scale;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#2A1650";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (dark(r, c)) ctx.fillRect((c + 4) * scale, (r + 4) * scale, scale, scale);
    }
  }
  return canvas.toDataURL("image/png");
}
