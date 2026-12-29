// All embed URLs live here. Swap a URL and the matching page updates.
//
// Microsoft Forms: form must allow "Anyone can respond". `url` is the response
// page; the embed version (&embed=true) is derived automatically.
//
// Power BI: paste the "Publish to web" (public) URL. Only publish an aggregated
// report with no names or individual rows. While `url` is empty, the dashboard
// page shows static preview images (public/dashboard-preview/).

export const LINKS = {
  registration: {
    title: "THRIVE Project Registration Form",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=Y9ZWPxsUGES2bDJgM6uc4Tibw2lE4lhChkhlPIsyaFdUNTY0OFJHTktWRDYwOFFDMkNZSkxYQzBTSSQlQCN0PWcu",
    // Short link sent to residents (text/email/QR) so they can self-register.
    shareUrl: "https://forms.cloud.microsoft/g/PtWW10tk9P",
  },
  survey1: {
    title: "THRIVE Project Pre/Post Survey",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=Y9ZWPxsUGES2bDJgM6uc4Tibw2lE4lhChkhlPIsyaFdUMFNWQUdPTERRWjQ5NTlTVjBNMVlHN1FWSCQlQCN0PWcu",
  },
  survey2: {
    title: "THRIVE Project Service Form",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=Y9ZWPxsUGES2bDJgM6uc4Tibw2lE4lhChkhlPIsyaFdUMDJMSEUySTg5VDk3OEJHRjY2TDRESDVPViQlQCN0PWcu",
  },
  dashboard: {
    title: "THRIVE Dashboard",
    url: "", // PASTE_POWER_BI_PUBLISH_TO_WEB_URL
  },
};

// Preview pages shown until LINKS.dashboard.url is set.
export const DASHBOARD_PREVIEW = [
  { label: "Jobs", src: "/dashboard-preview/jobs.webp" },
  { label: "Services", src: "/dashboard-preview/services.webp" },
  { label: "Arrears", src: "/dashboard-preview/arrears.webp" },
];

export const formEmbedUrl = (url) =>
  url + (url.includes("?") ? "&" : "?") + "embed=true";
