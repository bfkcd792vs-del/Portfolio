"use client";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/language";
import Image from "next/image";

const AboutSection = () => {
  const { t } = useLanguage();
  const [lead, ...paragraphs] = t.about.paragraphs;

  return (
    <SectionWrapper id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader id="about" index="01" title={t.about.title} />
        <div className="grid gap-12 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] md:gap-16">
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "-80px" }}
            className="md:sticky md:top-28 self-start"
          >
            <Image
              src="/assets/victor-feneis.webp"
              alt="Victor Feneis"
              width={640}
              height={795}
              sizes="(max-width: 768px) 100vw, 320px"
              className="w-full max-w-[320px] h-auto rounded-xl border border-border object-cover"
            />
            <dl className="mt-6 grid grid-cols-3 gap-3 md:grid-cols-1">
              {t.about.facts.map((fact) => (
                <div key={fact.label} className="keycap rounded-lg bg-card p-3">
                  <dt className="font-display text-2xl text-accent">{fact.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-muted-foreground">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
          <div className="max-w-[68ch]">
            <p className="text-xl md:text-2xl leading-relaxed text-foreground">{lead}</p>
            <div className="mt-8 space-y-5">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
