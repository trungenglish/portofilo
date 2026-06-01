"use client";

import Link from "next/link";
import { Terminal, Cpu, ArrowLeft, Construction } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden flex items-center justify-center">
      {/* Hiệu ứng Grid nền */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Các khối màu phát sáng (Glow) Sapphire mờ ảo */}
      <div className="pointer-events-none fixed -top-40 -right-40 size-[600px] rounded-full bg-primary/10 blur-[140px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 size-[600px] rounded-full bg-primary/5 blur-[140px]" />

      <main className="relative z-10 max-w-xl w-full mx-6">
        {/* Terminal Header */}
        <div className="bg-[#0b1b24] border border-white/10 border-b-0 rounded-t-2xl p-4 flex justify-between items-center font-mono text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Terminal className="size-4 text-amber-500 animate-pulse" />
            <span className="font-bold text-white uppercase">System Service Monitor</span>
          </div>
          <span className="flex items-center gap-1.5 font-semibold text-amber-500">
            <span className="size-1.5 rounded-full bg-amber-500 animate-ping shrink-0" />
            MAINTENANCE
          </span>
        </div>

        {/* Terminal Body */}
        <div className="bg-[#06141d]/60 backdrop-blur-xl border border-white/10 rounded-b-2xl p-6 md:p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
          {/* Centered Graphic */}
          <div className="size-16 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex items-center justify-center mb-6 text-amber-500 relative">
            <div className="absolute inset-0 rounded-2xl bg-amber-500/10 blur-md pointer-events-none" />
            <Construction className="size-8" />
          </div>

          {/* Heading */}
          <h1 className="font-serif text-3xl md:text-4xl text-white font-medium mb-3">
            Projects coming soon.
          </h1>
          <p className="text-muted-foreground text-xs md:text-sm max-w-md leading-relaxed mb-8">
            This module is currently inactive. I'm preparing a collection of high-quality case studies and full-stack repositories to share soon.
          </p>

          {/* Systemctl status mock block */}
          <div className="w-full bg-slate-950/80 border border-white/5 rounded-xl p-4 font-mono text-[10px] md:text-xs text-left text-neutral-400 mb-8 flex flex-col gap-1.5 leading-normal">
            <div className="text-slate-500">$ systemctl status projects-dashboard.service</div>
            <div className="text-white">● projects-dashboard.service - Fullstack Projects Showcase</div>
            <div className="pl-4">Loaded: loaded (/etc/systemd/system/projects.service; disabled)</div>
            <div className="pl-4 flex items-center gap-1.5">
              <span>Active:</span>
              <span className="text-amber-500 font-semibold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">inactive (coming soon)</span>
            </div>
            <div className="pl-4">Status: "Drafting detailed architecture blueprints & metrics"</div>
            <div className="pl-4">Main PID: 1042 (code: exited, status=0/SUCCESS)</div>
          </div>

          {/* Return button */}
          <Link href="/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/10 text-xs font-mono tracking-widest uppercase transition-all duration-300 text-slate-300 hover:text-white group">
            <ArrowLeft className="size-3.5 group-hover:-translate-x-1 transition-transform" />
            Return to Terminal
          </Link>
        </div>
      </main>
    </div>
  );
}