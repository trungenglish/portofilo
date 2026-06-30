"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Project } from "@/data/projects";
import {
  SiFlutter,
  SiFastapi,
  SiMysql,
  SiNextdotjs,
  SiNestjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiExpress,
  SiMongodb,
  SiAntdesign,
  SiRedis,
  SiGo,
  SiRedux,
  SiAxios,
  SiGrafana,
} from "react-icons/si";

// Tag to icon mapping helper
export const TAG_ICONS: Record<string, { icon: any; color: string }> = {
  "Flutter": { icon: SiFlutter, color: "#54C5F8" },
  "FastAPI": { icon: SiFastapi, color: "#009688" },
  "PostgreSQL": { icon: SiPostgresql, color: "#336791" },
  "Redis": { icon: SiRedis, color: "#DC382D" },
  "Next.js": { icon: SiNextdotjs, color: "#ffffff" },
  "NestJS": { icon: SiNestjs, color: "#E0234E" },
  "Prisma": { icon: SiPrisma, color: "#5A67D8" },
  "React.js": { icon: SiReact, color: "#61DAFB" },
  "ReactJS": { icon: SiReact, color: "#61DAFB" },
  "Redux Toolkit": { icon: SiRedux, color: "#764ABC" },
  "Axios": { icon: SiAxios, color: "#5A29E4" },
  "Go": { icon: SiGo, color: "#00ADD8" },
  "Gin Framework": { icon: SiGo, color: "#00ADD8" },
  "Grafana": { icon: SiGrafana, color: "#F46800" },
  "ExpressJS": { icon: SiExpress, color: "#ffffff" },
  "MongoDB": { icon: SiMongodb, color: "#47A248" },
  "Ant Design": { icon: SiAntdesign, color: "#0170FE" },
  "MySQL": { icon: SiMysql, color: "#00758F" },
};

interface ArchModalProps {
  project: Project;
  onClose: () => void;
}

export default function ArchModal({ project, onClose }: ArchModalProps) {
  if (!project.architecture) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6"
      onClick={onClose}
    >
      {/* Backdrop with backdrop-blur */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

      {/* Modal - Editorial Spec-sheet layout, subtle dark border */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 15 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-[#080808] border border-white/10 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden font-sans select-text flex flex-col max-h-[90vh]"
      >
        {/* Subtle decorative radial glow based on project theme */}
        <div 
          className="absolute right-0 top-0 w-[450px] h-[450px] rounded-full pointer-events-none opacity-20 filter blur-[80px]" 
          style={{
            background: `radial-gradient(circle, ${project.theme.glow} 0%, transparent 70%)`
          }}
        />

        {/* Subtle decorative tech lines background */}
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100%_8px] pointer-events-none opacity-45" />

        {/* Header */}
        <div className="relative flex items-start justify-between px-6 py-6 md:px-8 md:py-8 border-b border-white/[0.08] bg-[#090909] z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full pr-10">
            <div className="md:col-span-2">
              <div className="text-xs font-mono text-neutral-400 uppercase tracking-[0.2em] mb-2">
                Architectural Specification
              </div>
              <h3 className="font-serif text-3xl md:text-4xl italic text-white leading-tight">
                {project.title}
              </h3>
            </div>
            
            <div className="hidden md:flex gap-6 justify-end text-right font-mono text-[10px] md:text-xs text-neutral-400 self-center">
              <div>
                <span className="text-neutral-500 block uppercase tracking-wider mb-0.5">Role</span>
                <span className={`font-semibold ${project.theme.text}`}>{project.role}</span>
              </div>
              <div className="w-px bg-white/10 self-stretch my-1" />
              <div>
                <span className="text-neutral-500 block uppercase tracking-wider mb-0.5">Year</span>
                <span className={`font-semibold ${project.theme.text}`}>{project.year}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="absolute top-6 right-6 md:top-8 md:right-8 size-9 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 cursor-pointer"
          >
            <X className="size-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Content Body (Scrollable) */}
        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8 md:py-8 space-y-8 scrollbar-thin scrollbar-thumb-white/10 z-10">
          
          {/* Architecture layers schematic timeline */}
          <div className="relative">
            {/* The vertical connection line */}
            <div className="absolute left-[47px] top-4 bottom-4 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent hidden md:block" />

            <div className="space-y-8">
              {project.architecture.map((layer, idx) => (
                <motion.div
                  key={layer.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 + 0.1 }}
                  className="relative md:pl-24 flex flex-col md:flex-row md:items-start gap-5 group"
                >
                  {/* Timeline Dot Indicator with theme colored glow */}
                  <div 
                    className="absolute left-[43px] top-[16px] size-2.5 rounded-full border bg-[#080808] transition-all duration-300 hidden md:block"
                    style={{
                      borderColor: project.theme.glow,
                      boxShadow: `0 0 8px ${project.theme.glow}`
                    }}
                  />
                  
                  {/* Layer Meta Number */}
                  <div className="flex items-center gap-3 shrink-0 md:absolute md:left-0 md:top-2.5">
                    <span className={`text-xs font-mono font-bold bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md uppercase tracking-wider ${project.theme.text}`}>
                      L0{idx}
                    </span>
                  </div>

                  {/* Layer Content Card */}
                  <div className="flex-1 border border-white/[0.08] rounded-xl bg-white/[0.02] p-6 group-hover:bg-white/[0.04] group-hover:border-white/20 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
                    <h4 className={`text-sm md:text-base font-sans font-bold tracking-wide uppercase mb-4 ${project.theme.text}`}>
                      {layer.label}
                    </h4>
                    
                    <div className="flex flex-wrap gap-2.5">
                      {layer.items.map((item) => (
                        <span
                          key={item}
                          className="text-xs md:text-sm font-sans px-4 py-2 rounded-xl bg-[#0e0e0e] border border-white/[0.04] text-neutral-200 group-hover:text-white transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech Footer: Integrations & Stack */}
          <div className="pt-8 border-t border-white/[0.08] space-y-5">
            <div className="text-xs md:text-sm font-mono text-neutral-400 uppercase tracking-wider">
              Tech Stack & Integrations
            </div>
            
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag) => {
                const mapped = TAG_ICONS[tag];
                const Icon = mapped?.icon;
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-3 text-xs md:text-sm px-4.5 py-2.5 rounded-xl bg-[#0c0c0c] border border-white/[0.06] hover:border-white/[0.12] text-neutral-200 hover:text-white transition-all duration-300 hover:shadow-[0_4px_15px_rgba(255,255,255,0.03)] cursor-default"
                  >
                    {Icon && <Icon className="size-4" style={{ color: mapped.color }} />}
                    <span className="font-medium">{tag}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer info-bar */}
        <div className="px-6 py-4 md:px-8 bg-[#090909] border-t border-white/[0.04] flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-widest select-none z-10">
          <span>SPEC SHEET ID: {project.id.toUpperCase()}</span>
          <span>© {project.year} PORTFOLIO ENGINE</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
