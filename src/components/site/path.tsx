import { useLanguage } from "@/contexts/language";

const Path = () => {
  const { t } = useLanguage();
  return (
    <section id="parcours" className="path">
      {[t.experience, t.education].map(({ title, entries }) => (
        <div key={title}>
          <h2>{title}</h2>
          <ul>
            {entries.map((entry) => (
              <li key={entry.title}>
                <span>{entry.period}</span>
                <span>
                  {entry.title}
                  <small>{entry.place}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

export default Path;
