import { useLanguage } from "@/contexts/language";
import Reveal from "./reveal";

const Path = () => {
  const { t } = useLanguage();
  return (
    <>
      <section id="experiences" className="path">
        <h2 className="title">{t.experience.title}</h2>
        <ul className="houses">
          {t.experience.entries.map(({ place, role, text, period }) => (
            <Reveal as="li" key={place}>
              <h3>{place}</h3>
              <p className="role">{role}</p>
              {text && <p>{text}</p>}
              <small>{period}</small>
            </Reveal>
          ))}
        </ul>
      </section>
      <section id="formation" className="schools">
        <h2 className="title">{t.education.title}</h2>
        <Reveal className="degrees">
          {t.education.main.map(({ school, degree, text, period }) => (
            <div key={school}>
              <h3>{school}</h3>
              <p className="role">{degree}</p>
              <p>{text}</p>
              <small>{period}</small>
            </div>
          ))}
        </Reveal>
        <ul className="before">
          {t.education.before.map(({ degree, school, period }) => (
            <li key={degree}>
              <h3>{degree}</h3>
              <p>{school}</p>
              <small>{period}</small>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default Path;
