"use client";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/language";

// Frise verticale : dates en colonne mono à gauche, contenu à droite.
const ExperienceSection = () => {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="experience" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader id="experience" index="03" title={t.experience.title} desc={t.experience.desc} />
        <ol className="relative border-l border-border md:border-l-0">
          {t.experience.entries.map((exp, index) => (
            <motion.li
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
              viewport={{ once: true, margin: "-60px" }}
              className="relative grid gap-3 pl-6 pb-12 last:pb-0 md:grid-cols-[200px_1fr] md:gap-10 md:pl-0"
            >
              <span
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent md:hidden"
                aria-hidden
              />
              <div className="font-mono text-sm text-muted-foreground md:pt-1 md:text-right">
                {exp.startDate} — {exp.endDate}
              </div>
              <div className="md:border-l md:border-border md:pl-10 relative">
                <span
                  className="absolute -left-[5px] top-2 hidden h-2.5 w-2.5 rounded-full bg-accent md:block"
                  aria-hidden
                />
                <h3 className="text-xl md:text-2xl font-semibold text-foreground">{exp.title}</h3>
                <p className="mt-1 text-base text-muted-foreground">{exp.company}</p>
                <ul className="mt-4 space-y-2 text-base leading-relaxed text-muted-foreground">
                  {exp.description.map((point, i) => (
                    <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-accent">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
};

export default ExperienceSection;
