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
    <div
      ref={ref}
      className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto select-text font-sans"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Monospace Indicator */}
        <div className="flex items-center gap-3 mb-6 select-none">
          <div className="w-8 h-px bg-primary" />
          <span className="text-[10px] md:text-[11px] font-mono tracking-[0.4em] text-primary uppercase">
            CHAPTER · 05 / project
          </span>
        </div>

        {/* Title in Spectral Serif */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-light tracking-tightest leading-[0.9] mb-6 max-w-3xl">
          Selected <span className="italic text-primary">craft &amp; build.</span>
        </h1>

        {/* Description in Work Sans */}
        <p className="text-sm md:text-base text-slate-500 max-w-xl leading-relaxed font-sans">
          An interactive index of core engineering work. Dive directly into architectural specifications, source stacks, and live deployments.
        </p>
      </motion.div>
    </div>
  );
}

export default function ProjectPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Editorial grid backdrop */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Subtlest background accents */}
      <div className="pointer-events-none fixed -top-40 -right-40 size-[600px] rounded-full bg-primary/5 blur-[160px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 size-[600px] rounded-full bg-primary/3 blur-[160px]" />

      <main className="relative z-10">
        <PageHero />

        {/* Mapping PROJECTS_REGISTRY dynamically */}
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

        {/* Clear space for rails navigation spacing */}
        <div className="h-32" />
      </main>

      {/* Modal rendered at root to avoid stacking context overlaps */}
      <AnimatePresence>
        {selectedProject && (
          <ArchModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}