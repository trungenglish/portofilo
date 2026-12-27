import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ToolsOfTheTrade from "../craft/ToolsOfTheTrade";
import { PROJECTS_REGISTRY } from "@/data/projects";

interface SectionPreviewProps {
  id: string;
  num: string;
  title: React.ReactNode;
  linkTo: string;
}

export default function SectionPreview({ id, num, title, linkTo }: SectionPreviewProps) {
  return (
    <section id={id} className="py-32 px-6 lg:px-24 max-w-7xl mx-auto border-t border-white/10 select-text">
      {/* Chapter indicator */}
      <div className="flex justify-center mb-12">
        <div className="inline-flex items-center gap-3">
          <div className="w-8 h-px bg-primary" />
          <span className="text-[11px] md:text-xs font-mono tracking-[0.2em] text-primary uppercase">
            CHAPTER · {num} / {id}
          </span>
        </div>
      </div>
      
      {/* Section Title */}
      <h2 className="font-serif text-5xl md:text-7xl text-center max-w-3xl mx-auto leading-tight mb-8 text-white">
        {title}
      </h2>

      {/* View all button */}
      <div className="text-center mb-20">
        <Link 
          href={linkTo} 
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-400 hover:text-primary transition-colors duration-300 group"
        >
          View all {id} <ArrowRight className="size-3.5 stroke-[1.25] group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {id === "craft" ? (
        <ToolsOfTheTrade />
      ) : (
        <div className="flex flex-col">
          {PROJECTS_REGISTRY.map((project, idx) => (
            <div 
              key={project.id} 
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-16 first:pt-0 last:pb-0 border-b border-white/[0.04] last:border-b-0 group"
            >
              {/* Monospace Indicator Column */}
              <div className="lg:col-span-3 flex flex-col justify-between">
                <div>
                  <span className="font-serif text-6xl text-slate-800/40 italic block leading-none select-none">
                    0{idx + 1}
                  </span>
                  <div className="mt-4 space-y-1">
                    <span className="text-[11px] font-mono text-muted-foreground tracking-[0.12em] block uppercase">
                      // {project.role}
                    </span>
                    <span className="text-[11px] font-mono text-muted-foreground tracking-[0.12em] block">
                      EST. {project.year}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content Column */}
              <div className="lg:col-span-9 lg:pl-12 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-3xl md:text-5xl font-light italic text-white tracking-tight leading-tight group-hover:text-primary transition-colors duration-500 mb-4">
                    {project.title}
                  </h3>
                  
                  <p className="text-[11px] font-mono tracking-[0.2em] text-primary/80 uppercase mb-5">
                    {project.subtitle}
                  </p>

                  <p className="font-sans text-sm md:text-base leading-relaxed text-slate-200 max-w-3xl mb-6">
                    {project.summary || project.description}
                  </p>
                </div>

                <div>
                  {/* Tech stack flat list */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-300 font-sans tracking-wide">
                    <span className="text-[11px] font-mono tracking-[0.12em] text-muted-foreground uppercase select-none">
                      Focus:
                    </span>
                    {project.tags.map((tag, tIdx) => (
                      <span key={tag} className="flex items-center gap-3">
                        {tIdx > 0 && <span className="text-slate-600 select-none">·</span>}
                        <span className="hover:text-white transition-colors duration-300 text-slate-300">
                          {tag}
                        </span>
                      </span>
                    ))}
                  </div>

                  {/* Explore Link */}
                  <div className="mt-6">
                    <Link
                      href={`${linkTo}#${project.id}`}
                      className="group/link inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-slate-200 hover:text-primary transition-colors duration-300"
                    >
                      <span>Explore Details</span>
                      <ArrowUpRight className="size-3.5 stroke-[1.25] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

