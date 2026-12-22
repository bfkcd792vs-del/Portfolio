import { useEffect, useRef } from "react";

/** Curseur élastique : l'anneau suit la souris, s'étire avec la vitesse et s'ouvre sur les liens. */
const Cursor = () => {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.body.classList;
    let raf = 0, x = 0, y = 0, px = 0, py = 0, vx = 0, vy = 0, scale = 1;
    let over: Element | null = null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!root.contains("cur")) {
        px = x;
        py = y;
        root.add("cur");
      }
      over = (e.target as Element).closest?.("a, button, summary, .watch") ?? null;
      root.toggle("pale", !!(e.target as Element).closest?.("#contact, header.dark"));
      root.toggle("hot", !!over && !over.matches(".watch"));
    };
    const onLeave = () => root.remove("cur");
    const loop = () => {
      vx = (vx + (x - px) * 0.16) * 0.68;
      vy = (vy + (y - py) * 0.16) * 0.68;
      px += vx;
      py += vy;
      const stretch = Math.min(Math.hypot(vx, vy) / 70, 0.42);
      const target = over ? (over.matches(".watch") ? 2 : 1.6) : 1;
      scale += (target - scale) * 0.15;
      if (ring.current)
        ring.current.style.transform = `translate(${px}px, ${py}px) rotate(${Math.atan2(vy, vx)}rad) scale(${scale * (1 + stretch)}, ${scale * (1 - stretch)})`;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.remove("cur", "hot", "pale");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
};

export default Cursor;
