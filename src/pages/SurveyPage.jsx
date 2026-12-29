import EmbedPage from "../components/EmbedPage.jsx";
import { formEmbedUrl } from "../config.js";

export default function SurveyPage({ link }) {
  return (
    <EmbedPage title={link.title} actionHref={link.url} actionLabel="Open in new tab">
      <iframe
        className="form-frame"
        src={formEmbedUrl(link.url)}
        title={link.title}
        loading="lazy"
      />
    </EmbedPage>
  );
}
