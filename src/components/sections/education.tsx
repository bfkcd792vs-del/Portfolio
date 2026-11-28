"use client";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/language";

const EducationSection = () => {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="education" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader id="education" index="04" title={t.education.title} desc={t.education.desc} />
        <div className="grid gap-6 md:grid-cols-2">
          {t.education.entries.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
              viewport={{ once: true, margin: "-60px" }}
              className="keycap rounded-xl bg-card p-6"
            >
              <div className="font-mono text-xs text-accent">{edu.period}</div>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-card-foreground">{edu.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{edu.school}</p>
              {edu.description.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {edu.description.map((point, i) => (
                    <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-accent">
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default EducationSection;
