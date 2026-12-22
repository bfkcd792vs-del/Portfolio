import { useEffect, useRef } from "react";

type Props = { as?: "div" | "h2" | "li" | "figure"; className?: string; children: React.ReactNode };

/** Pose la classe « seen » quand l'élément entre à l'écran ; l'effet est dans site.css. */
const Reveal = ({ as: Tag = "div", className = "", children }: Props) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("seen");
        seen.disconnect();
      },
      { rootMargin: "0px 0px -14% 0px" }
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className}>
      {children}
    </Tag>
  );
};

export default Reveal;
