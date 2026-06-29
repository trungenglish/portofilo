"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Activity, Code, Layers } from "lucide-react";
import { experiencesData as projectsData, Project } from "@/data/experiences";

export default function StorySection() {
  const [activeYear, setActiveYear] = useState<number>(2026);
  const [selectedProject, setSelectedProject] = useState<Project>(projectsData[0]);

  // Filter projects by activeYear
  const filteredProjects = projectsData.filter((p) => p.year === activeYear);

  return (
    <section id="story" className="py-32 px-6 lg:px-16 max-w-7xl mx-auto border-t border-white/10 text-center relative overflow-hidden">
      {/* Decorative cybernetic glow */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] blur-[150px] pointer-events-none rounded-full transition-all duration-700 ${selectedProject.theme.mainGlowBg}`}
      />

      <div className="inline-flex items-center gap-3 mb-6 relative z-10">
        <div className={`w-8 h-px bg-current ${selectedProject.theme.text}`} />
        <span className={`text-[10px] md:text-[11px] font-mono tracking-[0.4em] uppercase transition-colors duration-300 ${selectedProject.theme.text}`}>
          CHAPTER · 02 / Story
        </span>
      </div>

      <h2 className="font-serif text-5xl md:text-7xl mt-6 mb-4 text-white relative z-10">
        Built for interaction.
      </h2>
      <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-20 relative z-10">
        A chronological timeline of core systems architecture, full-stack solutions, and professional engineering milestones over the years.
      </p>

      {/* 3-Column Timeline Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left relative z-10">

        {/* COLUMN 1: Year selection (vertical line) */}
        <div className="lg:col-span-2 flex lg:flex-col items-center gap-6 relative">
          {/* Vertical line (desktop only) */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-primary/10 via-primary/40 to-primary/10" />

          <div className="flex lg:flex-col gap-4 w-full justify-center relative z-10">
            {[2026, 2025].map((year) => {
              const isActive = activeYear === year;
              return (
                <button
                  key={year}
                  onClick={() => {
                    setActiveYear(year);
                    // Select the first project of that year automatically
                    const firstProj = projectsData.find((p) => p.year === year);
                    if (firstProj) setSelectedProject(firstProj);
                  }}
                  className={`px-4 py-3 rounded-xl border text-center transition-all duration-300 font-mono text-xs tracking-wider flex items-center justify-center gap-2 flex-1 lg:flex-none ${isActive
                    ? `border-current ${selectedProject.theme.text} ${selectedProject.theme.bg} ${selectedProject.theme.accentGlow}`
                    : "bg-transparent border-white/5 text-muted-foreground hover:text-white hover:border-white/20"
                    }`}
                >
                  <Calendar className="size-3.5" />
                  {year}
                </button>
              );
            })}
          </div>
        </div>

        {/* COLUMN 2: List of Project Cards */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-4">
          <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-2">
            <Code className={`size-3.5 transition-colors duration-300 ${selectedProject.theme.text}`} /> Work Nodes
          </h3>
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const isSelected = selectedProject.id === project.id;
                return (
                  <motion.div
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => setSelectedProject(project)}
                    className={`cursor-pointer p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group ${isSelected
                      ? `${project.theme.bg} ${project.theme.border} ${project.theme.accentGlow}`
                      : "bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]"
                      }`}
                  >
                    {/* Glowing active bar on the left */}
                    {isSelected && (
                      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-current ${project.theme.text} ${project.theme.leftBorderGlow}`} />
                    )}

                    <div className="flex justify-between items-center mb-3">
                      <span className={`text-[10px] md:text-[11px] font-mono uppercase tracking-widest transition-colors duration-300 ${isSelected ? project.theme.text : "text-muted-foreground/80"}`}>{project.role}</span>
                      <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/5 text-[10px] md:text-[11px] font-mono text-muted-foreground/80">
                        <Calendar className="size-3 shrink-0" />
                        <span>{project.duration}</span>
                      </div>
                    </div>

                    <h4 className={`text-base md:text-lg font-semibold transition-colors duration-300 ${isSelected ? project.theme.text : "text-white group-hover:text-white/90"}`}>
                      {project.title}
                    </h4>

                    <p className={`text-xs md:text-sm text-muted-foreground mt-1.5 leading-relaxed transition-all duration-300 ${isSelected ? "lg:block hidden" : "block line-clamp-2"}`}>
                      {project.summary || project.description}
                    </p>

                    {/* Accordion detail drawer: only visible on mobile/tablet (below lg) when selected */}
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="block lg:hidden mt-6 pt-6 border-t border-white/5"
                      >
                        {/* Image inside accordion */}
                        <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-6 border border-white/5 bg-slate-900 flex items-center justify-center">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                        </div>

                        {/* Details */}
                        <p className={`text-xs font-mono mb-4 tracking-wider uppercase transition-colors duration-300 ${project.theme.text}`}>
                          {project.subtitle}
                        </p>

                        {/* Tech Pills */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.tags.map((tag) => (
                            <span key={tag} className={`px-2.5 py-1 text-[9px] font-mono rounded-md border transition-all duration-300 ${project.theme.tagBg} ${project.theme.tagBorder} ${project.theme.tagText}`}>
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Bullet points description */}
                        <ul className="space-y-3 text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                          {project.description.split("\n").filter(Boolean).map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className={`text-[10px] mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-current transition-colors duration-300 ${project.theme.text}`} />
                              <span>{bullet.replace(/^[-\u2022\s\*]+/, "")}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-3 gap-2.5 border-t border-white/5 pt-6 mt-4">
                          {project.metrics.map((metric, i) => (
                            <div key={i} className="text-center p-2.5 rounded-xl bg-white/[0.01] border border-white/5 flex flex-col justify-center min-h-[60px]">
                              <div className={`text-xs md:text-sm font-mono font-semibold tracking-tight transition-colors duration-300 ${project.theme.text}`}>{metric.value}</div>
                              <div className="text-[8px] text-muted-foreground mt-1 font-mono uppercase tracking-wider leading-tight">{metric.label}</div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* COLUMN 3: Dashboard Panel (Details) */}
        <div className="hidden lg:block lg:col-span-6">
          <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-2">
            <Activity className={`size-3.5 transition-colors duration-300 ${selectedProject.theme.text}`} /> Engineering Blueprint
          </h3>
          <div className="bg-slate-950/30 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col">
            {/* Banner block */}
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-6 border border-white/10 bg-slate-900 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedProject.id}
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
            </div>

            {/* Details block */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border transition-colors duration-300 ${selectedProject.theme.tagBorder} ${selectedProject.theme.tagBg} ${selectedProject.theme.tagText}`}>
                    {selectedProject.role}
                  </span>
                  <span className="text-[9px] font-mono text-muted-foreground">
                    Chapter 0{selectedProject.year === 2026 ? "2a" : "2b"} · {selectedProject.year}
                  </span>
                </div>

                <h4 className="font-serif text-2xl md:text-3xl text-white font-medium mb-1">
                  {selectedProject.detailTitle || selectedProject.title}
                </h4>
                <p className={`text-xs font-mono mb-4 tracking-wider uppercase transition-colors duration-300 ${selectedProject.theme.text}`}>
                  {selectedProject.subtitle}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className={`px-2.5 py-1 text-[9px] font-mono rounded-md border transition-all duration-300 ${selectedProject.theme.tagBg} ${selectedProject.theme.tagBorder} ${selectedProject.theme.tagText}`}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bullet points description */}
                <ul className="space-y-3 text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                  {selectedProject.description.split("\n").filter(Boolean).map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className={`text-[10px] mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-current transition-colors duration-300 ${selectedProject.theme.text}`} />
                      <span>{bullet.replace(/^[-\u2022\s\*]+/, "")}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-3 border-t border-white/5 pt-6 mt-auto">
                {selectedProject.metrics.map((metric, i) => (
                  <div key={i} className="text-center p-3 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col justify-center min-h-[70px]">
                    <div className={`text-sm font-mono font-semibold tracking-tight transition-colors duration-300 ${selectedProject.theme.text}`}>{metric.value}</div>
                    <div className="text-[8px] text-muted-foreground mt-1 font-mono uppercase tracking-wider leading-tight">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
