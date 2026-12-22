import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";
import type { Face } from "./site";

type Props = { selected: Face; face: Face; onTurn: (to: Face) => void };

const Header = ({ selected, face, onTurn }: Props) => {
  const { t, lang, setLang } = useLanguage();
  return (
    <header>
      <div className="faces" role="group" aria-label={t.faces.label}>
        <button aria-pressed={selected === 0} onClick={() => onTurn(0)}>
          {t.faces.work}
        </button>
        <button aria-pressed={selected === 1} onClick={() => onTurn(1)}>
          {t.faces.life}
        </button>
      </div>
      <h1>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{config.author}</button>
      </h1>
      <div className="right">
        <nav aria-label={t.nav.label}>
          {!face && (
            <>
              <a href="#projets">{t.nav.projects}</a>
              <a href="#parcours">{t.nav.path}</a>
              <a href="#outils">{t.nav.tools}</a>
            </>
          )}
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <button className="lang" aria-label={t.language.label} onClick={() => setLang(lang === "fr" ? "en" : "fr")}>
          {t.language.short}
        </button>
      </div>
    </header>
  );
};

export default Header;
