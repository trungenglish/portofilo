"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Terminal } from "lucide-react";
import { SiGo, SiReact, SiFlutter, SiFastapi } from "react-icons/si";
import { IconType } from "react-icons";

interface SkillData {
  tag: string;
  name: string;
  icon: IconType;
  experience: string;
  status: "PRODUCTION READY" | "ARCHITECTURE LEVEL" | "INTERN LEVEL";
  load: number;
  details: string;
  gradient: string;
  themeColor: string;
  glowClass: string;
  borderHoverClass: string;
  badgeClass: string;
  glowColor: string;
}

const skillsDataset: SkillData[] = [
  {
    tag: "GO.ENGINE",
    name: "Go (Golang)",
    icon: SiGo,
    experience: "6 mos intensive",
    status: "PRODUCTION READY",
    load: 75,
    details: "RESTful APIs with Gin framework, Integration Tests using testify, and system health monitoring via Grafana.",
    gradient: "from-cyan-500 to-blue-600",
    themeColor: "text-cyan-400",
    glowClass: "hover:shadow-[0_0_25px_rgba(6,182,212,0.15)]",
    borderHoverClass: "hover:border-cyan-500/30",
    badgeClass: "border-cyan-500/30 bg-cyan-950/20 text-cyan-400",
    glowColor: "#00add8"
  },
  {
    tag: "REACT.CORE",
    name: "React.js / Next.js",
    icon: SiReact,
    experience: "12 mos active",
    status: "ARCHITECTURE LEVEL",
    load: 85,
    details: "Type-safe UIs with TypeScript, Redux Toolkit state management, and performance tuning via Code Splitting.",
    gradient: "from-purple-500 to-indigo-600",
    themeColor: "text-purple-400",
    glowClass: "hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]",
    borderHoverClass: "hover:border-purple-500/30",
    badgeClass: "border-purple-500/30 bg-purple-950/20 text-purple-400",
    glowColor: "#61dafb"
  },
  {
    tag: "FLUTTER.UI",
    name: "Flutter",
    icon: SiFlutter,
    experience: "8 mos active",
    status: "PRODUCTION READY",
    load: 80,
    details: "Clean cross-platform UI, Repository Pattern & Service Layer architecture, shipped real-world apps to CH Play.",
    gradient: "from-blue-500 to-cyan-500",
    themeColor: "text-blue-400",
    glowClass: "hover:shadow-[0_0_25px_rgba(59,130,246,0.15)]",
    borderHoverClass: "hover:border-blue-500/30",
    badgeClass: "border-blue-500/30 bg-blue-950/20 text-blue-400",
    glowColor: "#02569b"
  },
  {
    tag: "FASTAPI.API",
    name: "FastAPI (Python)",
    icon: SiFastapi,
    experience: "6 mos active",
    status: "PRODUCTION READY",
    load: 70,
    details: "Decoupled backend business logic with MySQL, Alembic migrations, and Pydantic validation.",
    gradient: "from-emerald-500 to-teal-600",
    themeColor: "text-emerald-400",
    glowClass: "hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]",
    borderHoverClass: "hover:border-emerald-500/30",
    badgeClass: "border-emerald-500/30 bg-emerald-950/20 text-emerald-400",
    glowColor: "#009688"
  }
];

export default function SkillMetricsDashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto mt-8 font-sans">
      {/* Console Header Bar */}
      <div className="bg-[#0b1b24] border border-white/10 border-b-0 rounded-t-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 font-mono text-[10px] md:text-xs text-slate-400 tracking-wider">
        <div className="flex items-center gap-2">
          <Terminal className="size-4 text-primary animate-pulse" />
          <span className="font-bold text-white uppercase">Telemetry Monitor // Core Stack</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            STATUS: <span className="text-emerald-400 font-semibold">ONLINE</span>
          </span>
          <span>UPTIME: <span className="text-white font-semibold">100.0%</span></span>
          <span className="hidden md:inline">HOST: <span className="text-white font-semibold">TRUNG_SYSTEM</span></span>
        </div>
      </div>

      {/* Rows Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="bg-[#06141d]/60 backdrop-blur-xl border border-white/10 rounded-b-2xl p-6 md:p-8 flex flex-col gap-6 shadow-2xl relative overflow-hidden"
      >
        {skillsDataset.map((skill, index) => (
          <SkillRow key={skill.tag} skill={skill} index={index} />
        ))}
      </motion.div>
    </div>
  );
}

function SkillRow({ skill, index }: { skill: SkillData; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <motion.div
      variants={rowVariants}
      transition={{ duration: 0.4, ease: "easeOut" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative p-5 md:p-6 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300 ${skill.glowClass} ${skill.borderHoverClass} overflow-hidden`}
    >
      {/* Scanning laser line sweep */}
      <motion.div
        className="absolute top-0 bottom-0 w-1/4 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none z-10"
        initial={{ x: "-100%" }}
        animate={isHovered ? { x: "400%" } : { x: "-100%" }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-6 relative z-20">
        
        {/* Left Block: Tech Icon + Core Title + System Tag */}
        <div className="lg:col-span-7 flex items-center gap-4">
          {/* Glowing Brand Icon Container */}
          <div className="relative size-12 flex items-center justify-center rounded-xl bg-slate-900/90 border border-white/10 shrink-0 transition-colors duration-300 group-hover:border-white/20">
            <div 
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 pointer-events-none" 
              style={{ backgroundColor: skill.glowColor }}
            />
            <skill.icon className="size-6 transition-transform duration-300 group-hover:scale-110" style={{ color: skill.glowColor }} />
          </div>

          {/* Titles Stack */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center flex-wrap gap-2">
              <span className={`font-mono text-[9px] px-2 py-0.5 rounded border tracking-wider font-semibold ${skill.badgeClass}`}>
                [{skill.tag}]
              </span>
              <h4 className="font-sans font-bold text-white text-base md:text-lg tracking-tight">
                {skill.name}
              </h4>
            </div>

            {/* Timeline & Status */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] md:text-xs text-neutral-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="size-3.5 text-neutral-500" />
                {skill.experience}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                {skill.status}
              </span>
            </div>
          </div>
        </div>

        {/* Right Block: System Load Progress Widget */}
        <div className="lg:col-span-5 flex flex-col gap-2 w-full">
          <div className="flex justify-between items-center font-mono text-[9px] md:text-[10px] text-slate-500 tracking-wider">
            <span>METRIC LOAD</span>
            <span className={`font-semibold ${skill.themeColor}`}>{skill.load}%</span>
          </div>
          {/* Thick segmented progress bar */}
          <div className="relative h-3.5 w-full bg-slate-950 rounded border border-white/5 overflow-hidden">
            {/* Progress Fill */}
            <motion.div
              className={`h-full bg-gradient-to-r ${skill.gradient}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.load}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }}
            />
            {/* Grid Tick Segments Overlay */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 6px, #06141d 6px, #06141d 8px)",
                backgroundSize: "8px 100%"
              }}
            />
          </div>
        </div>

      </div>

      {/* Bottom Block: Shell log details */}
      <div className="mt-4 pt-4 border-t border-white/5 relative z-20">
        <div className="bg-slate-950/40 border border-white/5 rounded-xl p-3.5 font-mono text-[11px] md:text-xs text-neutral-400 flex items-start gap-2.5">
          <span className={`font-semibold shrink-0 select-none ${skill.themeColor}`}>$ system_log:</span>
          <span className="font-sans text-neutral-300 leading-relaxed text-pretty">
            {skill.details}
          </span>
        </div>
      </div>

    </motion.div>
  );
}
