"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { SiLinkedin } from "react-icons/si";
import { Mail } from "lucide-react";
import { usePreloader } from "../preloader";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language";
import SectionWrapper from "../ui/section-wrapper";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const { t } = useLanguage();
  const [first, ...rest] = config.author.split(" ");

  return (
    <SectionWrapper id="hero" className="w-full min-h-[100svh]">
      <div className="mx-auto grid max-w-7xl md:grid-cols-2 px-6 md:px-10 min-h-[100svh]">
        <div className="flex flex-col justify-center pt-28 pb-16 md:py-0 z-[2]">
          {!isLoading && (
            <>
              <motion.p
                {...fadeUp(0.1)}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {t.hero.tagline}
              </motion.p>

              <motion.h1
                {...fadeUp(0.2)}
                className="mt-6 font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-foreground"
              >
                {first}
                <br />
                {rest.join(" ")}
                <span className="text-accent">.</span>
              </motion.h1>

              <motion.p
                {...fadeUp(0.35)}
                className="mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-muted-foreground"
              >
                {t.hero.subtitle}
              </motion.p>

              <motion.div {...fadeUp(0.5)} className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3">
                <a
                  href="/assets/CV_Victor_Feneis_FR.pdf"
                  download="CV_Victor_Feneis_FR.pdf"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-4 sm:px-5 text-sm font-semibold text-accent-foreground",
                    "shadow-[0_4px_0_0_hsl(22_100%_35%)] transition-transform hover:translate-y-[2px] hover:shadow-[0_2px_0_0_hsl(22_100%_35%)]"
                  )}
                >
                  <Download size={16} />
                  CV (FR)
                </a>
                <a
                  href="/assets/CV_Victor_Feneis_EN.pdf"
                  download="CV_Victor_Feneis_EN.pdf"
                  className="keycap inline-flex h-11 items-center gap-2 rounded-lg bg-card px-4 sm:px-5 text-sm font-semibold text-foreground"
                >
                  <Download size={16} />
                  Resume (EN)
                </a>
                <span className="mx-1 hidden h-6 w-px bg-border sm:block" aria-hidden />
                <a
                  href={config.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="keycap inline-flex h-11 w-11 items-center justify-center rounded-lg bg-card text-foreground"
                >
                  <SiLinkedin size={18} />
                </a>
                <a
                  href={`mailto:${config.email}`}
                  aria-label="Email"
                  className="keycap inline-flex h-11 w-11 items-center justify-center rounded-lg bg-card text-foreground"
                >
                  <Mail size={18} />
                </a>
              </motion.div>
            </>
          )}
        </div>
        {/* Colonne droite laissée libre : le clavier 3D s'y pose (desktop) */}
        <div className="hidden md:block" aria-hidden />
      </div>
      <a
        href="#about"
        aria-label="Scroll"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground"
      >
        <ArrowDown size={14} className="animate-bounce" />
        scroll
      </a>
    </SectionWrapper>
  );
};

export default HeroSection;
