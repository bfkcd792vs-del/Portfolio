import { useEffect, useRef } from "react";
import Image from "next/image";
import projects from "@/data/projects";
import { useLanguage } from "@/contexts/language";
import Reveal from "./reveal";

/** Le même meuble, suivi du devis au planning. */
const Loop = () => {
  const { t } = useLanguage();
  const { label, note, steps } = t.projects.loop;
  return (
    <div className="loop" role="group" aria-label={label}>
      <ol>
        {steps.map(({ title, text, value, unit }) => (
          <li key={title}>
            <h4>{title}</h4>
            <p>{text}</p>
            <b className="m">{value}</b>
            <small>{unit}</small>
          </li>
        ))}
      </ol>
      <small>{note}</small>
    </div>
  );
};

const Projects = () => {
  const { t, lang } = useLanguage();
  const list = useRef<HTMLElement>(null);

  // Chaque écran arrive incliné et se redresse en approchant du centre
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scenes = Array.from(list.current?.querySelectorAll<HTMLElement>(".scene") ?? []);
    let raf = 0;
    const update = () => {
      raf = 0;
      scenes.forEach((scene) => {
        const { top, height } = scene.getBoundingClientRect();
        const offset = (top + height / 2) / window.innerHeight - 0.5;
        scene.style.setProperty("--off", String(Math.max(-1, Math.min(1, offset))));
      });
    };
    const ask = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  return (
    <section ref={list} id="projets" className="works" aria-label={t.nav.projects}>
      <h2 className="title">{t.projects.title}</h2>
      {projects.map((project) => {
        const text = project[lang];
        return (
          <article key={project.id} className={`work ${project.id}`}>
            <h3>{text.title}</h3>
            <Reveal className="scene">
              <div className="object">
                {project.image ? (
                  <Image src={project.image} alt={text.alt} sizes="(max-width: 820px) 180vw, 62vw" />
                ) : (
                  <Loop />
                )}
              </div>
              {project.id === "camera" && (
                <ul className="parts">
                  <li>{t.projects.parts.camera}</li>
                  <li>{t.projects.parts.motors}</li>
                  <li>{t.projects.parts.computer}</li>
                </ul>
              )}
            </Reveal>
            <dl>
              <dt>{t.projects.need}</dt>
              <dd>{text.need}</dd>
              <dt>{t.projects.made}</dt>
              <dd>{text.made}</dd>
              <dt>{t.projects.status}</dt>
              <dd>{text.status}</dd>
            </dl>
          </article>
        );
      })}
    </section>
  );
};

export default Projects;
