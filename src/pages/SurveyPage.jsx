import { useEffect } from "react";

// /survey-1 and /survey-2 are kept for old links and bookmarks: they send the
// browser straight to the Microsoft Form (direct load is much faster than an
// embed, which can't reuse the browser's cached Forms app or sign-in).
export default function SurveyPage({ link }) {
  useEffect(() => {
    window.location.replace(link.url);
  }, [link.url]);

  return (
    <div className="container">
      <p className="intro" role="status">
        Opening <strong>{link.title}</strong>…{" "}
        <a href={link.url}>Continue if nothing happens</a>.
      </p>
    </div>
  );
}
