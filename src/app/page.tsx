"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import EducationSection from "@/components/sections/education";

function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <div className="fixed inset-0 -z-10 bg-blueprint [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" aria-hidden />
      <main className={cn("canvas-overlay-mode")}>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
