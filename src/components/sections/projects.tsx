"use client";
import Image from "next/image";
import React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
  useModal,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";

import SmoothScroll from "../smooth-scroll";
import projects, { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";
import { useLanguage } from "@/contexts/language";

import SectionWrapper from "../ui/section-wrapper";

const ProjectsSection = () => {
  const { t } = useLanguage();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  return (
    <SectionWrapper id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader id="projects" index="02" title={t.projects.title} desc={t.projects.desc} />
        <div className="flex flex-col gap-6">
          {featured.map((project) => (
            <Modall key={project.id} project={project} featured />
          ))}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((project) => (
              <Modall key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
const CloseButton = () => {
  const { setOpen } = useModal();
  const { t } = useLanguage();
  return (
    <button
      onClick={() => setOpen(false)}
      className="keycap px-3 py-1.5 bg-card text-foreground rounded-md text-sm w-28"
    >
      {t.projects.close}
    </button>
  );
};
const ProjectCard = ({ project, featured }: { project: Project; featured?: boolean }) => {
  const { lang, t } = useLanguage();
  const text = project[lang];
  return (
    <article
      className={cn(
        "keycap group h-full overflow-hidden rounded-xl bg-card text-left",
        featured && "md:grid md:grid-cols-[1.2fr_1fr]"
      )}
    >
      <div className={cn("relative overflow-hidden border-b border-border bg-muted", featured ? "aspect-[16/10] md:aspect-auto md:min-h-[340px] md:border-b-0 md:border-r" : "aspect-[16/10]")}>
        <Image
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          src={project.src}
          alt={text.title}
          fill
          sizes={featured ? "(max-width: 768px) 100vw, 700px" : "(max-width: 640px) 100vw, 400px"}
        />
      </div>
      <div className={cn("flex flex-col gap-3", featured ? "p-6 md:p-10 justify-center" : "p-5")}>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{text.category}</span>
        <h3 className={cn("font-semibold leading-snug text-card-foreground", featured ? "text-2xl md:text-3xl" : "text-lg")}>
          {text.title}
        </h3>
        {text.summary && (
          <p className={cn("text-muted-foreground leading-relaxed", featured ? "text-base" : "text-sm")}>{text.summary}</p>
        )}
        <span className="mt-auto pt-2 inline-flex items-center gap-1 text-sm font-medium text-foreground">
          {t.projects.open}
          <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
        </span>
      </div>
    </article>
  );
};

const Modall = ({ project, featured }: { project: Project; featured?: boolean }) => {
  return (
    <Modal>
      <ModalTrigger className="block w-full h-full p-0 rounded-xl overflow-visible">
        <ProjectCard project={project} featured={featured} />
      </ModalTrigger>
      <ModalBody className="md:max-w-4xl md:max-h-[80%] overflow-auto">
        <SmoothScroll isInsideModal={true}>
          <ModalContent>
            <ProjectContents project={project} />
          </ModalContent>
        </SmoothScroll>
        <ModalFooter className="gap-4">
          <CloseButton />
        </ModalFooter>
      </ModalBody>
    </Modal>
  );
};
export default ProjectsSection;

const ProjectContents = ({ project }: { project: Project }) => {
  const { lang, t } = useLanguage();
  const text = project[lang];
  const tools = [...project.skills.frontend, ...project.skills.backend];
  return (
    <>
      <h4 className="text-xl md:text-3xl text-foreground font-display text-center mb-8 text-balance">
        {text.title}
      </h4>
      {tools.length > 0 && (
        <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
          <p className="text-sm mt-1 text-muted-foreground font-mono uppercase tracking-widest text-xs">
            {t.projects.tools}
          </p>
          <FloatingDock items={tools} />
        </div>
      )}
      {/* <div className="flex justify-center items-center">
        {project.screenshots.map((image, idx) => (
          <motion.div
            key={"images" + idx}
            style={{
              rotate: Math.random() * 20 - 10,
            }}
            whileHover={{
              scale: 1.1,
              rotate: 0,
              zIndex: 100,
            }}
            whileTap={{
              scale: 1.1,
              rotate: 0,
              zIndex: 100,
            }}
            className="rounded-xl -mr-4 mt-4 p-1 bg-white dark:bg-neutral-800 dark:border-neutral-700 border border-neutral-100 flex-shrink-0 overflow-hidden"
          >
            <Image
              src={`${project.src.split("1.png")[0]}${image}`}
              alt="screenshots"
              width="500"
              height="500"
              className="rounded-lg h-20 w-20 md:h-40 md:w-40 object-cover flex-shrink-0"
            />
          </motion.div>
        ))}
      </div> */}
      {text.content}
    </>
  );
};
