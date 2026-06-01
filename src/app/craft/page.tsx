"use client";

import ToolsOfTheTrade from "../_components/craft/ToolsOfTheTrade";

export default function CraftPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden">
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

      <main className="relative py-32 px-6 lg:px-24 max-w-7xl mx-auto">
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-3">
            <div className="w-8 h-px bg-primary" />
            <span className="text-[10px] md:text-[11px] font-mono tracking-[0.4em] text-primary uppercase">
              CHAPTER · 04 / craft
            </span>
          </div>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl text-center max-w-3xl mx-auto leading-tight mb-8 text-white">
          Tools <span className="font-sans font-light text-slate-400">of the trade.</span>
        </h1>

        <ToolsOfTheTrade />
      </main>
    </div>
  );
}
