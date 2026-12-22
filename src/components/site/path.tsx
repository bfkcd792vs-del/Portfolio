import { useLanguage } from "@/contexts/language";
import Reveal from "./reveal";

const Path = () => {
  const { t } = useLanguage();
  return (
    <section id="parcours" className="path">
      <h2 className="sr-only">{t.experience.title}</h2>
      <ul className="houses">
        {t.experience.entries.map((entry) => (
          <Reveal as="li" key={entry.title}>
            <h3>{entry.place}</h3>
            <p>
              {entry.title}, {entry.detail}
            </p>
            <small>{entry.period}</small>
          </Reveal>
        ))}
      </ul>
      <Reveal className="schools">
        <h2>{t.education.title}</h2>
        <ul>
          {t.education.entries.map((entry) => (
            <li key={entry.title}>
              <h3>{entry.title}</h3>
              <p>{entry.place}</p>
              <small>{entry.period}</small>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default Path;
