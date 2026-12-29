import SurveyPage from "./SurveyPage.jsx";
import { SharePanel } from "../components/ShareSignup.jsx";
import { LINKS } from "../config.js";

export default function Registration() {
  return <SurveyPage id="registration" link={LINKS.registration} intro={<SharePanel />} />;
}
