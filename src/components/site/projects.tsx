import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import projects from "@/data/projects";
import { useLanguage } from "@/contexts/language";

// Exemple fictif : début et durée de chaque affaire, en % de l'horizon
const JOBS = ["A", "B", "C", "D"];
const PLAN = [
  [[0, 22], [23, 25], [48, 26], [76, 24]],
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
  const [open, setOpen] = useState<string | null>(null);
  const [peek, setPeek] = useState<string | null>(null);
  const peekBox = useRef<HTMLDivElement>(null);

  // L'aperçu suit le pointeur avec un léger retard (souris seulement)
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0, x = 0, y = 0, px = 0, py = 0, started = false;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!started) { px = x; py = y; started = true; }
    };
    const hide = () => setPeek(null);
    const loop = () => {
      px += (x - px) * 0.1;
      py += (y - py) * 0.1;
      if (peekBox.current)
        peekBox.current.style.transform = `translate(${Math.min(px + 44, window.innerWidth - 370)}px, ${py - 113}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", hide);
    };
  }, []);

  return (
    <section id="projets" className="works" aria-label={t.nav.projects}>
      {projects.map((project) => {
        const text = project[lang];
        const isOpen = open === project.id;
        return (
          <details key={project.id} open={isOpen}>
            <summary
              onClick={(e) => {
                e.preventDefault();
                setOpen(isOpen ? null : project.id);
                setPeek(null);
              }}
              onPointerEnter={(e) => e.pointerType === "mouse" && !isOpen && setPeek(project.id)}
              onPointerLeave={() => setPeek(null)}
            >
              <h3>{text.title}</h3>
              <span className="soft">{text.status}</span>
            </summary>
            <div className="in">
              {project.image ? (
                <div className={project.screenshot ? "shot" : undefined}>
                  <Image src={project.image} alt={text.alt} sizes="(max-width: 820px) 170vw, 66vw" />
                </div>
              ) : (
                <LoadPlan />
              )}
              <p>{text.text}</p>
            </div>
          </details>
        );
      })}
      <div ref={peekBox} className={`peek${projects.some((p) => p.id === peek && p.image) ? " on" : ""}`} aria-hidden>
        {projects.map(
          (p) => p.image && <Image key={p.id} src={p.image} alt="" sizes="340px" style={{ opacity: p.id === peek ? 1 : 0 }} />
        )}
      </div>
    </section>
  );
};

export default Projects;
