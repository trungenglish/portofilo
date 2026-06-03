"use client";

import { useState, useRef, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  SiFlutter,
  SiFastapi,
  SiMysql,
  SiNextdotjs,
  SiNestjs,
  SiPostgresql,
  SiPrisma,
  SiAlembic,
} from "react-icons/si";
import {
  ArrowRight,
  Lock,
  RefreshCw,
  ExternalLink,
  X,
  Layers,
  Database,
  Server,
  Globe,
  Smartphone,
  MousePointerClick,
} from "lucide-react";
import type { IconType } from "react-icons";

// ─── Types ────────────────────────────────────────────────────────────────────

interface TechItem {
  name: string;
  icon: IconType;
  color: string;
}

interface ArchLayer {
  label: string;
  items: string[];
  color: string;
}

interface ProjectData {
  id: string;
  index: string;
  category: string;
  name: string;
  headline: string;
  description: string;
  type: "web" | "mobile";
  tech: TechItem[];
  embedUrl?: string;
  architecture: ArchLayer[];
}

// ─── Dataset ──────────────────────────────────────────────────────────────────

const projects: ProjectData[] = [
  {
    id: "torungphim",
    index: "01",
    category: "WEB ECOSYSTEM",
    name: "TorungPhim",
    headline: "Full-stack movie streaming platform",
    description:
      "Engineered a high-performance movie discovery and streaming platform with server-side rendering for SEO, real-time full-text search across 10K+ titles, and an optimized media delivery pipeline. The NestJS backend implements a clean Repository pattern with Prisma ORM, achieving sub-200ms API response times under load.",
    type: "web",
    tech: [
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
      { name: "Prisma", icon: SiPrisma, color: "#5A67D8" },
    ],
    embedUrl: "https://torung-phim.vercel.app",
    architecture: [
      {
        label: "Frontend — Next.js App Router",
        items: ["React Server Components", "ISR / SSG Pages", "Image Optimization Pipeline"],
        color: "from-blue-500/20 to-blue-500/5 border-blue-500/25",
      },
      {
        label: "API — NestJS Controllers",
        items: ["Repository Pattern", "DTO Validation", "Guards & Interceptors"],
        color: "from-rose-500/20 to-rose-500/5 border-rose-500/25",
      },
      {
        label: "Data — PostgreSQL + Prisma",
        items: ["Full-Text Search Index", "Relational Schema", "Migration Workflows"],
        color: "from-violet-500/20 to-violet-500/5 border-violet-500/25",
      },
    ],
  },
  {
    id: "macroshot",
    index: "02",
    category: "MOBILE & BACKEND ECOSYSTEM",
    name: "Macroshot AI Nutrition Tracker",
    headline: "AI-powered macro tracking mobile app",
    description:
      "Designed and built an end-to-end nutrition tracking solution where users scan meals via camera to get instant AI-powered macronutrient breakdowns. The Flutter frontend delivers a fluid 60fps experience while the FastAPI backend handles image analysis and nutritional database queries with sub-100ms latency. Database migrations managed through Alembic.",
    type: "mobile",
    tech: [
      { name: "Flutter", icon: SiFlutter, color: "#54C5F8" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "MySQL", icon: SiMysql, color: "#00758F" },
    ],
    architecture: [
      {
        label: "Mobile — Flutter UI Layer",
        items: ["Material 3 Design", "BLoC State Management", "Camera & Image Pipeline"],
        color: "from-sky-500/20 to-sky-500/5 border-sky-500/25",
      },
      {
        label: "API — FastAPI Backend",
        items: ["AI Nutrition Analyzer", "Auth Middleware", "Rate Limiting"],
        color: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/25",
      },
      {
        label: "Data — MySQL + Alembic",
        items: ["Nutritional Schema", "Query Optimization", "Version-controlled Migrations"],
        color: "from-amber-500/20 to-amber-500/5 border-amber-500/25",
      },
    ],
  },
];

// ─── Architecture Modal ───────────────────────────────────────────────────────

function ArchModal({
  project,
  onClose,
}: {
  project: ProjectData;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#0a0a14] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/60 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
          <div>
            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-[0.2em] mb-1">
              System Architecture
            </div>
            <h3 className="text-base font-semibold text-white">
              {project.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="size-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Architecture layers */}
        <div className="p-6 space-y-3">
          {project.architecture.map((layer, idx) => (
            <motion.div
              key={layer.label}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 + 0.15 }}
              className={`border rounded-xl bg-gradient-to-r ${layer.color} p-4`}
            >
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-[9px] font-mono text-slate-500 bg-black/20 px-1.5 py-0.5 rounded">
                  L{idx}
                </span>
                <span className="text-xs font-mono font-semibold text-white">
                  {layer.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-black/20 border border-white/[0.06] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Tech footer */}
          <div className="pt-4 border-t border-white/[0.06]">
            <div className="text-[8px] font-mono text-slate-600 uppercase tracking-[0.2em] mb-2">
              Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => {
                const Icon = t.icon;
                return (
                  <span
                    key={t.name}
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-300"
                  >
                    <Icon className="size-3" style={{ color: t.color }} />
                    {t.name}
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

// ─── Browser Frame Mockup ─────────────────────────────────────────────────────

function BrowserFrame({
  url,
  name,
}: {
  url: string;
  name: string;
}) {
  const [interacting, setInteracting] = useState(false);

  return (
    <div className="relative w-full">
      {/* Ambient glow */}
      <div className="absolute -inset-6 bg-gradient-to-br from-blue-500/6 via-transparent to-violet-500/6 rounded-[28px] blur-2xl pointer-events-none" />

      <div className="relative rounded-xl border border-white/[0.1] bg-[#0c0c18] shadow-2xl shadow-black/50 overflow-hidden">
        {/* Chrome bar */}
        <div className="flex items-center gap-3 px-4 py-2.5 bg-[#111120] border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5">
            <div className="size-[10px] rounded-full bg-[#ff5f56]" />
            <div className="size-[10px] rounded-full bg-[#ffbd2e]" />
            <div className="size-[10px] rounded-full bg-[#27c93f]" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.05] max-w-sm w-full">
              <Lock className="size-3 text-emerald-400/60" />
              <span className="text-[10px] font-mono text-slate-500 truncate">
                {url}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <RefreshCw className="size-3" />
            <a href={url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-3 hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        {/* Viewport */}
        <div className="relative w-full aspect-[16/10] bg-[#080812]">
          <iframe
            src={url}
            title={`${name} Live Preview`}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin allow-popups"
            style={{ pointerEvents: interacting ? "auto" : "none" }}
            loading="lazy"
          />

          {/* UX Shield overlay */}
          <AnimatePresence>
            {!interacting && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setInteracting(true)}
                className="absolute inset-0 bg-transparent cursor-pointer group flex items-center justify-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/[0.1] flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <MousePointerClick className="size-3.5 text-primary" />
                  <span className="text-[11px] font-mono text-slate-300">
                    Click to interact directly
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ─── Smartphone Mockup ────────────────────────────────────────────────────────

function PhoneMockup() {
  return (
    <div className="relative flex justify-center">
      {/* Outer glow */}
      <div className="absolute -inset-6 bg-gradient-to-b from-cyan-500/8 via-transparent to-violet-500/8 rounded-[56px] blur-2xl pointer-events-none" />

      {/* Phone chassis */}
      <div className="relative w-[300px] h-[620px] bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1a] rounded-[48px] border border-white/[0.1] shadow-2xl shadow-black/50 p-[11px]">
        <div className="w-full h-full rounded-[37px] bg-[#08080f] border border-white/[0.05] overflow-hidden relative">
          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-7 pt-3.5 pb-2">
            <span className="text-[9px] font-mono text-white/50 font-medium">
              9:41
            </span>
            <div className="flex items-center gap-1">
              <div className="flex gap-[2px]">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-[3px] rounded-full bg-white/50"
                    style={{ height: `${i * 2 + 4}px` }}
                  />
                ))}
              </div>
              <div className="w-4 h-[7px] border border-white/30 rounded-[2px] ml-1.5 relative">
                <div className="absolute inset-[1px] right-[2px] bg-emerald-400 rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* Dynamic Island */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-[100px] h-[28px] bg-black rounded-full">
            <div className="absolute right-[20px] top-1/2 -translate-y-1/2 size-[8px] rounded-full bg-[#1a1a3a] border border-white/[0.06]">
              <div className="absolute inset-[2px] rounded-full bg-emerald-500/20" />
            </div>
          </div>

          {/* App content */}
          <div className="w-full h-full pt-14 flex flex-col bg-gradient-to-b from-[#0d1117] to-[#0a0e14]">
            {/* Header */}
            <div className="px-6 pt-3 pb-4">
              <div className="text-[15px] font-semibold text-white">
                Macroshot
              </div>
              <div className="text-[9px] text-slate-500 font-mono mt-0.5">
                AI Nutrition Tracker
              </div>
            </div>

            {/* Calorie ring */}
            <div className="flex justify-center py-3">
              <div className="relative size-[110px]">
                <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="rgba(255,255,255,0.03)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="url(#macroGrad)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 42 * 0.72} ${2 * Math.PI * 42}`}
                  />
                  <defs>
                    <linearGradient
                      id="macroGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-white font-mono">
                    1,842
                  </span>
                  <span className="text-[8px] text-slate-500 font-mono">
                    / 2,500 kcal
                  </span>
                </div>
              </div>
            </div>

            {/* Macro bars */}
            <div className="px-6 space-y-3 mt-1">
              {[
                { label: "Protein", value: "124g", pct: 78, color: "bg-cyan-400" },
                { label: "Carbs", value: "198g", pct: 62, color: "bg-violet-400" },
                { label: "Fat", value: "56g", pct: 45, color: "bg-amber-400" },
              ].map((m) => (
                <div key={m.label} className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-slate-400">{m.label}</span>
                    <span className="text-white/80">{m.value}</span>
                  </div>
                  <div className="h-[5px] bg-white/[0.04] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${m.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${m.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Meals */}
            <div className="px-6 mt-5 flex-1">
              <div className="text-[8px] font-mono text-slate-600 uppercase tracking-[0.15em] mb-2">
                Recent Meals
              </div>
              <div className="space-y-1.5">
                {[
                  { name: "Grilled Chicken Salad", cal: 420, time: "12:30 PM" },
                  { name: "Greek Yogurt Bowl", cal: 280, time: "8:15 AM" },
                  { name: "Protein Smoothie", cal: 310, time: "7:00 AM" },
                ].map((meal) => (
                  <div
                    key={meal.name}
                    className="flex items-center justify-between py-2 px-3 bg-white/[0.02] rounded-lg border border-white/[0.04]"
                  >
                    <div>
                      <div className="text-[10px] text-white/90">
                        {meal.name}
                      </div>
                      <div className="text-[8px] text-slate-600 font-mono">
                        {meal.time}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400">
                      {meal.cal} kcal
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom nav */}
            <div className="px-6 pb-4 pt-2 flex justify-around border-t border-white/[0.04]">
              {["Home", "Scan", "Stats", "Profile"].map((tab, i) => (
                <div
                  key={tab}
                  className={`flex flex-col items-center gap-1 ${
                    i === 0 ? "text-cyan-400" : "text-slate-600"
                  }`}
                >
                  <div
                    className={`size-1 rounded-full ${
                      i === 0 ? "bg-cyan-400" : "bg-transparent"
                    }`}
                  />
                  <span className="text-[8px] font-mono">{tab}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[100px] h-[4px] bg-white/15 rounded-full" />
        </div>
      </div>
    </div>
  );
}

// ─── Project Section ──────────────────────────────────────────────────────────

function ProjectSection({
  project,
  reversed,
}: {
  project: ProjectData;
  reversed: boolean;
}) {
  const [showModal, setShowModal] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const infoBlock = (
    <motion.div
      initial={{ opacity: 0, x: reversed ? 40 : -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="w-full lg:w-[40%] flex flex-col justify-center"
    >
      {/* Metadata tag */}
      <div className="inline-flex items-center gap-2 mb-6">
        <span className="text-[10px] font-mono text-slate-500 bg-white/[0.03] border border-white/[0.06] px-3 py-1.5 rounded-md tracking-[0.15em]">
          [ {project.index} // {project.category} ]
        </span>
      </div>

      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
        {project.name}
      </h2>

      {/* Headline */}
      <p className="text-sm text-slate-400 font-medium mb-4">
        {project.headline}
      </p>

      {/* Description */}
      <p className="text-[13px] text-slate-500 leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mb-8">
        {project.tech.map((t) => {
          const Icon = t.icon;
          return (
            <span
              key={t.name}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-slate-300 hover:bg-white/[0.06] hover:border-white/[0.1] transition-all duration-200"
            >
              <Icon className="size-3.5" style={{ color: t.color }} />
              {t.name}
            </span>
          );
        })}
      </div>

      {/* CTA */}
      <button
        onClick={() => setShowModal(true)}
        className="group inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-primary/10 border border-primary/25 text-primary text-sm font-semibold hover:bg-primary/20 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 w-fit"
      >
        View Architecture Case Study
        <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Modal */}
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
      initial={{ opacity: 0, x: reversed ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="w-full lg:w-[60%]"
    >
      {project.type === "web" && project.embedUrl ? (
        <BrowserFrame url={project.embedUrl} name={project.name} />
      ) : (
        <PhoneMockup />
      )}
    </motion.div>
  );

  return (
    <section
      ref={sectionRef}
      className="min-h-[90vh] py-16 md:py-20 flex items-center border-b border-white/[0.04] relative"
    >
      {/* Subtle section glow */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 size-[500px] rounded-full blur-[180px] opacity-30 ${
          project.type === "web"
            ? "bg-blue-500/10 -right-40"
            : "bg-cyan-500/10 -left-40"
        }`}
      />

      <div
        className={`relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col ${
          reversed ? "lg:flex-row-reverse" : "lg:flex-row"
        } gap-12 lg:gap-16 items-center`}
      >
        {infoBlock}
        {deviceBlock}
      </div>
    </section>
  );
}

// ─── Page Hero ────────────────────────────────────────────────────────────────

function PageHero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div
      ref={ref}
      className="pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="size-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-mono text-primary/70 uppercase tracking-[0.2em]">
            Selected Projects
          </span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-medium mb-4 max-w-2xl leading-[1.15]">
          Interactive{" "}
          <span className="italic text-primary">arcade.</span>
        </h1>
        <p className="text-sm md:text-base text-slate-500 max-w-xl leading-relaxed">
          Explore my work through live, interactive previews. Click into any
          project to test it directly — no context switching required.
        </p>
      </motion.div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProjectPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Grid background */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Glow accents */}
      <div className="pointer-events-none fixed -top-40 -right-40 size-[600px] rounded-full bg-primary/10 blur-[140px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 size-[600px] rounded-full bg-primary/5 blur-[140px]" />

      <main className="relative">
        <PageHero />

        {projects.map((project, idx) => (
          <ProjectSection
            key={project.id}
            project={project}
            reversed={idx % 2 !== 0}
          />
        ))}

        {/* Bottom spacer for nav clearance */}
        <div className="h-24" />
      </main>
    </div>
  );
}