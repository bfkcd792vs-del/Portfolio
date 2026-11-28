import { cn } from "@/lib/utils";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

// Conteneur de section : plus d'effet de fondu/zoom au scroll, qui rendait
// le texte à moitié transparent pendant la lecture.
const SectionWrapper = ({ id, className, children, ...props }: SectionWrapperProps) => {
  return (
    <section id={id} className={cn("relative scroll-mt-20", className)} {...props}>
      {children}
    </section>
  );
};

export default SectionWrapper;
