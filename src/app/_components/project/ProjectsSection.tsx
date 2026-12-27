"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { PROJECTS_REGISTRY, Project } from "@/data/projects";
import ProjectSection from "@/app/_components/project/ProjectSection";
import ArchModal from "@/app/_components/project/ArchModal";

function PageHero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto select-text font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-3 mb-6 select-none">
          <div className="w-8 h-px bg-primary" />
          <span className="text-[11px] md:text-xs font-mono tracking-[0.2em] text-primary uppercase">
            CHAPTER · 03 / project
          </span>
        </div>
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-light tracking-tightest leading-[0.9] mb-6 max-w-3xl">
          Selected <span className="italic text-primary">craft &amp; build.</span>
        </h2>
        <p className="text-sm md:text-base text-muted-foreground max-w-xl leading-relaxed font-sans">
          An interactive index of core engineering work. Dive directly into architectural specifications, source stacks, and live deployments.
        </p>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="project" className="relative z-10 scroll-mt-20">
      <PageHero />
      <div className="flex flex-col">
        {PROJECTS_REGISTRY.map((project, idx) => (
          <ProjectSection
            key={project.id}
            project={project}
            index={idx}
            reversed={idx % 2 !== 0}
            onShowCaseStudy={setSelectedProject}
          />
        ))}
      </div>
      <div className="h-20" />
      <AnimatePresence>
        {selectedProject && (
          <ArchModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
