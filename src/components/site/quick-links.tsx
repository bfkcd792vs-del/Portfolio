import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";

const CV_FR = "CV_Victor_Feneis_FR.pdf";
const CV_EN = "CV_Victor_Feneis_EN.pdf";

/** CV, LinkedIn et e-mail, à portée de clic dès l'accueil et en bas de page. */
const QuickLinks = ({ className, email = true, children }: { className: string; email?: boolean; children?: React.ReactNode }) => {
  const { t } = useLanguage();
  return (
    <div className={className}>
      {children}
      <a className="l" href={`/assets/${CV_FR}`} download={CV_FR}>
        {t.links.cvFr}
      </a>
      <a className="l" href={config.social.linkedin} target="_blank" rel="noopener noreferrer">
        {t.links.linkedin}
      </a>
      <a className="l" href={`/assets/${CV_EN}`} download={CV_EN}>
        {t.links.cvEn}
      </a>
      {email && (
        <a className="l" href={`mailto:${config.email}`}>
          {t.links.email}
        </a>
      )}
    </div>
  );
};

export default QuickLinks;
