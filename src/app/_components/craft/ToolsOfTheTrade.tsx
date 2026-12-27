"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar } from "lucide-react";
import { SiGo, SiReact, SiFlutter, SiFastapi, SiPostgresql, SiGrafana } from "react-icons/si";
import { IconType } from "react-icons";

interface SkillItem {
  id: string;
  name: string;
  category: "BACKEND" | "FRONTEND" | "DATABASE" | "DEVOPS";
  exp: string;
  description: string;
  level: number; // percentage (e.g. 65)
  proficiency: "EXPERT" | "INTERMEDIATE";
  icon: IconType;
  glowColor: string;
}

const skillsDataset: SkillItem[] = [
  {
    id: "go",
    name: "Go (Golang)",
    category: "BACKEND",
    exp: "6+ mos",
    description: "Robust RESTful API architecture using the Gin framework and integration testing.",
    level: 65,
    proficiency: "INTERMEDIATE",
    icon: SiGo,
    glowColor: "#00add8"
  },
  {
    id: "react",
    name: "React.js / Next.js",
    category: "FRONTEND",
    exp: "1+ yrs",
    description: "Type-safe UI components, bundle optimization with lazy loading, and state tracking.",
    level: 85,
    proficiency: "EXPERT",
    icon: SiReact,
    glowColor: "#61dafb"
  },
  {
    id: "flutter",
    name: "Flutter",
    category: "FRONTEND",
    exp: "8+ mos",
    description: "Decoupled repository patterns, AI image integration, and native app distribution.",
    level: 80,
    proficiency: "EXPERT",
    icon: SiFlutter,
    glowColor: "#02569b"
  },
  {
    id: "fastapi",
    name: "FastAPI (Python)",
    category: "BACKEND",
    exp: "6+ mos",
    description: "Service layers, Pydantic validations, and clean backend controller management.",
    level: 70,
    proficiency: "INTERMEDIATE",
    icon: SiFastapi,
    glowColor: "#009688"
  },
  {
    id: "postgres",
    name: "PostgreSQL / MySQL",
    category: "DATABASE",
    exp: "1+ yrs",
    description: "Database optimization, indexing, advanced loading strategies, and migrations via Alembic.",
    level: 80,
    proficiency: "EXPERT",
    icon: SiPostgresql,
    glowColor: "#336791"
  },
  {
    id: "grafana",
    name: "Grafana / Docker",
    category: "DEVOPS",
    exp: "6+ mos",
    description: "Continuous application monitoring, health metric log aggregation, and isolated staging environments.",
    level: 60,
    proficiency: "INTERMEDIATE",
    icon: SiGrafana,
    glowColor: "#f46800"
  }
];

export default function ToolsOfTheTrade() {
  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredSkills = useMemo(() => {
    return skillsDataset.filter((skill) => {
      const matchesCategory = activeTab === "ALL" || skill.category === activeTab;
      const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            skill.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="w-full max-w-7xl mx-auto mt-12 font-sans text-left">
      
      {/* Optional internal header details */}
      <p className="text-muted-foreground text-sm md:text-base max-w-2xl text-center mx-auto leading-relaxed mb-12">
        The languages, frameworks, and tools I reach for daily — with the years of shipped systems to back them up.
      </p>

      {/* Filters & Search Controls bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-white/10 pb-6">
        
        {/* Horizontal Tabs */}
        <div className="flex flex-wrap gap-2">
          {["ALL", "BACKEND", "FRONTEND", "DATABASE", "DEVOPS"].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2 rounded-xl text-xs font-mono tracking-widest font-semibold transition-all duration-300 ${
                  isActive 
                    ? "text-white z-10" 
                    : "text-slate-400 hover:text-white border border-white/5 bg-white/[0.01] hover:bg-white/[0.04]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-primary rounded-xl -z-10 shadow-[0_0_15px_rgba(134,183,165,0.16)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {tab}
              </button>
            );
          })}
        </div>

        {/* Search Input Box */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search technology..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/40 border border-white/10 hover:border-primary/20 focus:border-primary/40 focus:ring-1 focus:ring-primary/40 rounded-xl text-xs font-mono text-white placeholder-slate-500 transition-all outline-none focus:shadow-[0_0_15px_rgba(134,183,165,0.08)]"
          />
        </div>

      </div>

      {/* Cards Responsive Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              key={skill.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="group p-7 rounded-[22px] border border-white/[0.03] bg-[#131a19] hover:border-primary/20 hover:shadow-[0_0_25px_rgba(134,183,165,0.04)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Card Top: Icon & Exp */}
                <div className="flex justify-between items-start">
                  <div className="size-12 rounded-[14px] bg-[#0b1110] border border-white/[0.05] group-hover:border-primary/20 transition-colors duration-300 flex items-center justify-center relative shrink-0">
                    <skill.icon className="size-6 transition-transform duration-300 group-hover:scale-110" style={{ color: skill.glowColor }} />
                  </div>
                  
                  <div className="text-right font-mono">
                    <div className="text-[9px] text-neutral-500 uppercase tracking-widest leading-none">EXP</div>
                    <div className="text-sm font-semibold text-primary mt-1.5">{skill.exp}</div>
                  </div>
                </div>

                {/* Tech Name */}
                <h3 className="font-serif text-2xl font-normal mt-6 mb-2 text-white group-hover:text-primary transition-colors duration-300">
                  {skill.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-neutral-400 leading-relaxed font-sans min-h-[36px]">
                  {skill.description}
                </p>
              </div>

              {/* Progress Level Bar */}
              <div className="mt-8 flex flex-col gap-2.5">
                <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary shadow-[0_0_8px_rgba(134,183,165,0.2)]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                  />
                </div>
                <div className="flex justify-end text-[9px] font-mono text-neutral-500 tracking-wider font-semibold">
                  <span>{skill.proficiency}</span>
                </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredSkills.length === 0 && (
        <div className="text-center py-20 font-mono text-slate-500 border border-dashed border-white/5 rounded-2xl bg-white/[0.01]">
          No technologies found matching your query.
        </div>
      )}

    </div>
  );
}
