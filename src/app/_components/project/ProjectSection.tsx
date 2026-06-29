"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";
import ArchModal, { TAG_ICONS } from "./ArchModal";
import BrowserFrame, { PhoneMockup, StackedScreenshots } from "./BrowserFrame";

interface ProjectSectionProps {
  project: Project;
  index: number;
  reversed: boolean;
}

export default function ProjectSection({ project, index, reversed }: ProjectSectionProps) {
  const [showModal, setShowModal] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const infoBlock = (
    <motion.div
      initial={{ opacity: 0, x: reversed ? 30 : -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full lg:w-[45%] flex flex-col justify-center select-text"
    >
      {/* Chapter/Metadata Footnote Annotation */}
      <div className="inline-flex items-center gap-2 mb-6">
        <span className="text-[10px] font-mono text-slate-500 bg-white/[0.02] border border-white/[0.05] px-3 py-1.5 rounded tracking-[0.15em] select-none">
          [ 0{index + 1} // {project.role} ]
        </span>
      </div>

      {/* Title - Elegant Spectral Serif */}
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light italic tracking-tight text-white leading-tight mb-5">
        {project.title}
      </h2>

      {/* Subtitle - Clean Work Sans, heavily tracked */}
      <p className="text-[11px] font-mono tracking-[0.22em] text-primary uppercase mb-6 leading-relaxed">
        {project.subtitle}
      </p>

      {/* Bulleted Description in Work Sans */}
      {project.description.includes("\n") ? (
        <ul className="space-y-3.5 mb-8 text-sm text-slate-400 font-sans tracking-wide leading-relaxed">
          {project.description.split("\n").filter(Boolean).map((bullet, bulletIdx) => (
            <li key={bulletIdx} className="flex items-start gap-3">
              <span className="text-[4px] mt-2.5 shrink-0 block w-1 h-1 rounded-full bg-primary/80" />
              <span>{bullet.replace(/^[-\u2022\s\*]+/, "")}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm md:text-base text-slate-400 font-sans tracking-wide leading-relaxed mb-8">
          {project.description}
        </p>
      )}

      {/* Flat Editorial Tech List */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-8 select-none text-xs text-slate-500 font-sans tracking-wide">
        <span className="text-[10px] font-mono tracking-[0.15em] text-slate-650 uppercase">
          Stack:
        </span>
        {project.tags.map((tag, tIdx) => {
          const mapped = TAG_ICONS[tag];
          const Icon = mapped?.icon;
          return (
            <span key={tag} className="flex items-center gap-3">
              {tIdx > 0 && <span className="text-slate-800">·</span>}
              <span className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-300">
                {Icon && <Icon className="size-3.5" style={{ color: mapped.color }} />}
                <span>{tag}</span>
              </span>
            </span>
          );
        })}
      </div>

      {/* Action CTA block */}
      <div className="flex flex-wrap items-center gap-4">
        {project.architecture && (
          <button
            onClick={() => setShowModal(true)}
            className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-lg bg-[#111111] border border-white/5 hover:border-primary/45 text-white text-xs font-mono uppercase tracking-widest hover:bg-primary/5 transition-all duration-300 w-fit cursor-pointer"
          >
            Case Study
            <ArrowRight className="size-3.5 stroke-[1.25] group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        )}

        {project.embedUrl && (
          <a
            href={project.embedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono uppercase tracking-widest text-slate-400 hover:text-primary transition-all duration-300 w-fit"
          >
            Visit Live Demo
            <ArrowUpRight className="size-3.5 stroke-[1.25] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </a>
        )}
      </div>

      {/* Modal portal */}
      <AnimatePresence>
        {showModal && (
          <ArchModal
            project={project}
            onClose={() => setShowModal(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );

  const deviceBlock = (
    <motion.div
      initial={{ opacity: 0, x: reversed ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="w-full lg:w-[55%] flex justify-center items-center"
    >
      {project.type === "web" && project.embedUrl ? (
        <BrowserFrame url={project.embedUrl} name={project.title} />
      ) : project.images ? (
        <StackedScreenshots images={project.images} />
      ) : (
        <PhoneMockup />
      )}
    </motion.div>
  );

  return (
    <section
      ref={sectionRef}
      className="min-h-[80vh] py-20 md:py-28 flex items-center border-b border-white/[0.04] last:border-b-0 relative overflow-hidden"
    >
      {/* Dynamic ultra-subtle backing glow */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 size-[600px] rounded-full blur-[200px] opacity-[0.03] transition-all duration-1000 ${
          reversed ? "-right-80 bg-primary" : "-left-80 bg-white"
        }`}
      />

      <div
        className={`relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col ${
          reversed ? "lg:flex-row-reverse" : "lg:flex-row"
        } gap-16 items-center`}
      >
        {infoBlock}
        {deviceBlock}
      </div>
    </section>
  );
}
