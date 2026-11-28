import { cn } from "@/lib/utils";
import { ReactNode } from "react";

// En-tête de section : index façon keycap + titre aligné à gauche.
// Plus de titre « sticky » qui passait par-dessus le contenu.
export const SectionHeader = ({
  id,
  index,
  title,
  desc,
  className,
}: {
  id: string;
  index?: string;
  title: string | ReactNode;
  desc?: string;
  className?: string;
}) => {
  return (
    <header className={cn("mb-10 md:mb-14", className)}>
      {index && (
        <a
          href={`#${id}`}
          className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="keycap inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-card px-1.5 text-[11px] text-accent">
            {index}
          </span>
          <span className="h-px w-10 bg-border" aria-hidden />
        </a>
      )}
      <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] tracking-tight text-foreground">
        {title}
      </h2>
      {desc && (
        <p className="mt-4 max-w-2xl text-base md:text-lg text-muted-foreground">
          {desc}
        </p>
      )}
    </header>
  );
};
