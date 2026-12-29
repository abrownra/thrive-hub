// The THRIVE gold ladder, with rungs that climb in (CSS animation).
export default function Ladder({ className = "" }) {
  return (
    <svg className={`ladder ${className}`} viewBox="0 0 64 116" aria-hidden="true">
      <rect className="ladder-rail" x="0" y="0" width="11" height="116" rx="2" />
      <rect className="ladder-rail" x="53" y="0" width="11" height="116" rx="2" />
      {[94, 70, 46, 22].map((y, i) => (
        <rect key={y} className="ladder-rung" x="11" y={y} width="42" height="9" rx="2"
              style={{ animationDelay: `${0.25 + i * 0.13}s` }} />
      ))}
    </svg>
  );
}
