import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";
import { scrollTo } from "@/lib/scroll";
import type { Face } from "./site";

type Props = { away: boolean; dark: boolean; selected: Face; face: Face; onTurn: (to: Face) => void };

const Header = ({ away, dark, selected, face, onTurn }: Props) => {
  const { t, lang, setLang } = useLanguage();
  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollTo(e.currentTarget.hash);
  };
  return (
    <header className={`${away ? "away" : ""}${dark ? " dark" : ""}`}>
      <div className="faces" role="group" aria-label={t.faces.label}>
        <button aria-pressed={selected === 0} onClick={() => onTurn(0)}>
          {t.faces.work}
        </button>
        <button aria-pressed={selected === 1} onClick={() => onTurn(1)}>
          {t.faces.life}
        </button>
      </div>
      <h1>
        <button onClick={() => scrollTo(0)}>{config.author}</button>
      </h1>
      <div className="right">
        <nav aria-label={t.nav.label}>
          {!face && (
            <>
              <a href="#experiences" onClick={go}>{t.nav.path}</a>
              <a href="#formation" onClick={go}>{t.nav.education}</a>
              <a href="#projets" onClick={go}>{t.nav.projects}</a>
              <a href="#outils" onClick={go}>{t.nav.tools}</a>
            </>
          )}
          <a href="#contact" onClick={go}>{t.nav.contact}</a>
        </nav>
        <button className="lang" aria-label={t.language.label} onClick={() => setLang(lang === "fr" ? "en" : "fr")}>
          {t.language.short}
        </button>
      </div>
    </header>
  );
};

export default Header;
