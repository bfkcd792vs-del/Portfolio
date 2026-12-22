import { useEffect, useRef } from "react";
import Image from "next/image";
import projects from "@/data/projects";
import { useLanguage } from "@/contexts/language";
import Reveal from "./reveal";

// Exemple fictif : début et durée de chaque affaire, en % de l'horizon
const JOBS = ["A", "B", "C", "D"];
const PLAN = [
  [[0, 22], [23, 25], [49, 26], [76, 24]],
  [[10, 18], [29, 20], [50, 22], [73, 21]],
  [[24, 21], [46, 19], [66, 14]],
];

const LoadPlan = () => {
  const { t } = useLanguage();
  return (
    <div className="load" role="img" aria-label={t.loadPlan.label}>
      {PLAN.map((jobs, row) => (
        <div key={row}>
          {t.loadPlan.workshops[row]}
          <span>
            {jobs.map(([left, width], i) => (
              <i key={i} style={{ left: `${left}%`, width: `${width}%` }}>
                {JOBS[i]}
              </i>
            ))}
          </span>
        </div>
      ))}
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
      {projects.map((project) => {
        const text = project[lang];
        return (
          <article key={project.id} className={`work ${project.id}`}>
            <Reveal className={`scene${project.image && !project.screenshot ? " photo" : ""}`}>
              <div className="object">
                {project.image ? (
                  <Image src={project.image} alt={text.alt} sizes="(max-width: 820px) 100vw, 66vw" />
                ) : (
                  <LoadPlan />
                )}
              </div>
            </Reveal>
            <Reveal className="label">
              <h2>{text.title}</h2>
              <p>{text.text}</p>
              <small>{text.status}</small>
            </Reveal>
          </article>
        );
      })}
    </section>
  );
};

export default Projects;
