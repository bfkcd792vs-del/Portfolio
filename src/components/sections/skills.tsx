"use client";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { useLanguage } from "@/contexts/language";
import { SKILLS } from "@/data/constants";

// Section finale : le clavier 3D occupe la scène (desktop).
const SkillsSection = () => {
  const { t, lang } = useLanguage();
  return (
    <SectionWrapper id="skills" className="w-full pt-24 md:pt-32 pb-16 md:pb-0 md:h-[150dvh] md:pointer-events-none">
      <div className="mx-auto max-w-7xl px-6 md:px-10 md:h-full">
        <SectionHeader id="skills" index="05" title={t.skills.title} desc={t.skills.desc} className="md:sticky md:top-24 md:mb-0" />
        {/* Sur mobile, le clavier 3D n'est pas chargé : grille de touches statique */}
        <div className="md:hidden grid grid-cols-2 gap-3">
          {Object.values(SKILLS).map((skill) => (
            <div key={skill.id} className="keycap rounded-lg bg-card p-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-card-foreground">
                <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: skill.color }} aria-hidden />
                {lang === "fr" ? skill.labelFr ?? skill.label : skill.label}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {lang === "fr" ? skill.shortDescriptionFr : skill.shortDescription}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
