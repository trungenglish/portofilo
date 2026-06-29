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
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      {/* Backdrop with elegant backdrop-blur */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Modal - Unframed aesthetic, subtle dark border */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#0d0d0d] border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden font-sans select-text"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
          <div>
            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-[0.25em] mb-1">
              // System Architecture
            </div>
            <h3 className="font-serif text-lg md:text-xl italic text-white leading-none">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="size-8 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
          >
            <X className="size-4 stroke-[1.25]" />
          </button>
        </div>

        {/* Architecture layers */}
        <div className="p-6 space-y-4">
          {project.architecture.map((layer, idx) => (
            <motion.div
              key={layer.label}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08 + 0.1 }}
              className="border border-white/[0.05] rounded-lg bg-white/[0.01] p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[9px] font-mono text-slate-500 bg-white/[0.04] border border-white/[0.06] px-1.5 py-0.5 rounded uppercase tracking-wider">
                  L{idx}
                </span>
                <span className="text-xs font-mono font-medium text-white tracking-wide">
                  {layer.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="text-[10px] font-sans px-2.5 py-1 rounded bg-white/[0.02] border border-white/[0.04] text-slate-400 hover:text-white hover:border-white/[0.08] transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Tech footer */}
          <div className="pt-5 border-t border-white/[0.06] flex flex-col gap-2.5">
            <div className="text-[8px] font-mono text-slate-650 uppercase tracking-[0.25em]">
              // Stack Components
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => {
                const mapped = TAG_ICONS[tag];
                const Icon = mapped?.icon;
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 text-[10px] font-sans px-2.5 py-1 rounded bg-[#111111] border border-white/[0.04] text-slate-400"
                  >
                    {Icon && <Icon className="size-3" style={{ color: mapped.color }} />}
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
