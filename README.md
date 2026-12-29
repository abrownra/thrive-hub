# THRIVE Hub

Public hub for the THRIVE program (OCWB · RRHA · VDH): two Microsoft Forms surveys and the aggregated Power BI dashboard.

Live: https://thrive-hub-rouge.vercel.app

## Updating links
All embed URLs live in `src/config.js`. Edit, commit, push to `main` — Vercel redeploys automatically.

- **Surveys:** paste the form's response-page URL (form must allow "Anyone can respond").
- **Dashboard:** paste the Power BI *Publish to web* URL into `LINKS.dashboard.url`. While it's empty, the page shows the preview images in `public/dashboard-preview/`. Only publish aggregated reports (no names or individual rows).

## Develop
```
npm install
npm run dev
npm run build   # static output in dist/
```
