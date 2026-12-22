import { useEffect, useRef, useState } from "react";
import { SKILLS, SkillNames } from "@/data/constants";
import { useLanguage } from "@/contexts/language";

const Tools = () => {
  const { t, lang } = useLanguage();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [picked, setPicked] = useState<SkillNames | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [touch, setTouch] = useState(false);

  // La scène 3D (1,2 Mo) ne se charge qu'à l'approche de la section
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    setTouch(!window.matchMedia("(hover: hover)").matches);
    let cancelled = false;
    let stop: (() => void) | undefined;
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        try {
          const { mountKeyboard } = await import("@/lib/keyboard");
          if (cancelled) return;
          const unmount = await mountKeyboard(el, {
            still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            onPick: (name) => name in SKILLS && setPicked(name as SkillNames),
          });
          if (cancelled) return unmount();
          stop = unmount;
          setTimeout(() => !cancelled && setReady(true), 120);
        } catch (error) {
          console.warn("Clavier 3D indisponible", error);
          if (!cancelled) setFailed(true);
        }
      },
      { rootMargin: "300px" }
    );
    near.observe(el);
    return () => {
      cancelled = true;
      near.disconnect();
      stop?.();
    };
  }, []);

  const label = (name: SkillNames) => (lang === "fr" && SKILLS[name].labelFr) || SKILLS[name].label;
  const all = Object.keys(SKILLS) as SkillNames[];
  let title = t.tools.title;
  let note = touch ? t.tools.touch : t.tools.hover;
  if (picked) {
    title = label(picked);
    note = lang === "fr" ? SKILLS[picked].shortDescriptionFr : SKILLS[picked].shortDescription;
  } else if (failed) {
    note = all.map(label).join(", ");
  }

  return (
    <section id="outils" className="tools" aria-label={t.nav.tools}>
      {/* Spline règle la taille du canvas sur celle de son parent */}
      <div className={`kbd${picked ? " lit" : ""}`} hidden={failed} style={{ opacity: ready ? 1 : 0 }}>
        <canvas ref={canvas} role="img" aria-label={`${t.tools.label} : ${all.map(label).join(", ")}`} />
      </div>
      <div className="say" aria-live="polite">
        <b className="m">{title}</b>
        <span className="soft">{note}</span>
      </div>
    </section>
  );
};

export default Tools;
