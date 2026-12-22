import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Défilement amorti à la souris ; au doigt, le défilement natif reste. Renvoie la fonction d'arrêt. */
export function startSmoothScroll() {
  const wanted =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!wanted) return () => {};
  const instance = new Lenis({ lerp: 0.085 });
  lenis = instance;
  let raf = requestAnimationFrame(function loop(time) {
    instance.raf(time);
    raf = requestAnimationFrame(loop);
  });
  return () => {
    cancelAnimationFrame(raf);
    instance.destroy();
    lenis = null;
  };
}

/** Va à une section (« #projets ») ou en haut de page (0). */
export function scrollTo(target: string | 0, immediate = false) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, force: true, duration: 1.6 });
    return;
  }
  const el = target ? document.querySelector(target) : null;
  const behavior: ScrollBehavior = immediate ? "instant" : "smooth";
  if (el) el.scrollIntoView({ behavior });
  else window.scrollTo({ top: 0, behavior });
}
