"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, RefreshCw, ExternalLink, MousePointerClick } from "lucide-react";

interface BrowserFrameProps {
  url: string;
  name: string;
}

export default function BrowserFrame({ url, name }: BrowserFrameProps) {
  const [interacting, setInteracting] = useState(false);

  return (
    <div className="relative w-full">
      {/* Ambient glow - subtle and organic, no harsh neon */}
      <div className="absolute -inset-6 bg-gradient-to-br from-white/3 via-transparent to-white/1 rounded-[28px] blur-2xl pointer-events-none" />

      <div className="relative rounded-xl border border-white/[0.08] bg-[#111918] shadow-2xl overflow-hidden">
        {/* Chrome bar */}
        <div className="flex items-center gap-3 px-4 py-2.5 bg-[#17211f] border-b border-white/[0.06] select-none">
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-white/[0.15]" />
            <div className="size-2.5 rounded-full bg-white/[0.15]" />
            <div className="size-2.5 rounded-full bg-white/[0.15]" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="flex items-center gap-2 px-3 py-1 rounded bg-white/[0.02] border border-white/[0.04] max-w-sm w-full">
              <Lock className="size-3 text-slate-500" />
              <span className="text-[10px] font-mono text-slate-400 truncate">
                {url}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <RefreshCw className="size-3" />
            <a href={url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-3 hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        {/* Viewport */}
        <div className="relative w-full aspect-[16/10] bg-[#0d1413]">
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
                  className="px-4 py-2 rounded-full bg-black/80 backdrop-blur-sm border border-white/[0.08] flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <MousePointerClick className="size-3.5 text-primary" />
                  <span className="text-[11px] font-mono text-slate-300">
                    Click to interact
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

export function PhoneMockup() {
  return (
    <div className="relative flex justify-center w-full select-none">
      {/* Outer subtle glow */}
      <div className="absolute -inset-6 bg-white/2 rounded-[56px] blur-2xl pointer-events-none" />

      {/* Phone chassis */}
      <div className="relative w-[280px] h-[580px] bg-gradient-to-b from-[#1b2523] to-[#111918] rounded-[40px] border border-white/[0.08] shadow-2xl p-[10px]">
        <div className="w-full h-full rounded-[30px] bg-[#0d1413] border border-white/[0.04] overflow-hidden relative">
          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 pt-3.5 pb-2">
            <span className="text-[9px] font-mono text-white/30 font-medium">
              9:41
            </span>
            <div className="flex items-center gap-1">
              <div className="flex gap-[2px]">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-[2px] rounded-full bg-white/30"
                    style={{ height: `${i * 1.5 + 3}px` }}
                  />
                ))}
              </div>
              <div className="w-3.5 h-[6px] border border-white/20 rounded-[2px] ml-1.5 relative">
                <div className="absolute inset-[1px] right-[2px] bg-white/40 rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* Dynamic Island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 w-[80px] h-[22px] bg-black rounded-full" />

          {/* App content placeholder */}
          <div className="w-full h-full pt-14 flex flex-col justify-between bg-gradient-to-b from-[#131b19] to-[#17211f]">
            {/* Header */}
            <div className="px-5 pt-3 pb-4 border-b border-white/[0.03]">
              <div className="text-[13px] font-medium text-white tracking-wide">
                Ecosystem App
              </div>
              <div className="text-[8px] text-slate-500 font-mono tracking-wider mt-0.5 uppercase">
                Active Environment
              </div>
            </div>

            {/* Middle preview */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 gap-3">
              <div className="size-16 rounded-full bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-slate-500">
                <Lock className="size-6 stroke-[1.25]" />
              </div>
              <div className="text-center">
                <div className="text-[10px] text-slate-400 font-medium">Application Active</div>
                <div className="text-[8px] text-slate-650 font-mono mt-1">SECURE CLIENT INTERACTION</div>
              </div>
            </div>

            {/* Bottom Nav */}
            <div className="px-4 pb-6 pt-3 flex justify-around border-t border-white/[0.03]">
              {["Dash", "Active", "Profile"].map((tab, i) => (
                <div
                  key={tab}
                  className={`flex flex-col items-center gap-1 ${i === 1 ? "text-primary" : "text-slate-650"}`}
                >
                  <div className={`size-1 rounded-full ${i === 1 ? "bg-primary" : "bg-transparent"}`} />
                  <span className="text-[8px] font-mono tracking-wider uppercase">{tab}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[80px] h-[3px] bg-white/10 rounded-full" />
        </div>
      </div>
    </div>
  );
}

// ─── Stacked Screenshots Mockup ───────────────────────────────────────────────

export function StackedScreenshots({ images }: { images: string[] }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const cardVariants = [
    // Left card
    {
      idle: { rotate: -12, x: "-35%", y: 15, scale: 0.85, zIndex: 10 },
      hoveredActive: { rotate: -2, x: "-70%", y: -10, scale: 0.95, zIndex: 40 },
      hoveredInactive: { rotate: -22, x: "-55%", y: 30, scale: 0.75, zIndex: 5 },
    },
    // Center card
    {
      idle: { rotate: -2, x: "0%", y: 0, scale: 0.95, zIndex: 30 },
      hoveredActive: { rotate: 0, x: "0%", y: -15, scale: 1.05, zIndex: 40 },
      hoveredInactive: { rotate: 2, x: "0%", y: 20, scale: 0.8, zIndex: 10 },
    },
    // Right card
    {
      idle: { rotate: 10, x: "35%", y: 15, scale: 0.85, zIndex: 20 },
      hoveredActive: { rotate: 2, x: "70%", y: -10, scale: 0.95, zIndex: 40 },
      hoveredInactive: { rotate: 22, x: "55%", y: 30, scale: 0.75, zIndex: 5 },
    },
  ];

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] flex items-center justify-center select-none overflow-visible font-sans">
      {/* Ambient subtle glow */}
      <div className="absolute -inset-6 bg-gradient-to-b from-white/2 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Stack container */}
      <div className="relative w-[160px] h-[320px] sm:w-[200px] sm:h-[400px] md:w-[230px] md:h-[460px]">
        {images.map((src, index) => {
          const isHovered = hoveredIndex === index;
          const isAnyHovered = hoveredIndex !== null;

          let state = "idle";
          if (isAnyHovered) {
            state = isHovered ? "hoveredActive" : "hoveredInactive";
          }

          const variant = cardVariants[index] || cardVariants[1];

          return (
            <motion.div
              key={src}
              initial="idle"
              animate={state}
              variants={variant}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => {
                setHoveredIndex(hoveredIndex === index ? null : index);
              }}
              className="absolute inset-0 cursor-pointer"
              style={{ originX: 0.5, originY: 0.5 }}
            >
              {/* Card design with phone frame look */}
              <div className="w-full h-full rounded-[24px] sm:rounded-[32px] bg-gradient-to-b from-[#1b2523] to-[#131b19] border border-white/[0.08] p-[6px] sm:p-[8px] md:p-[10px] shadow-2xl transition-all duration-300 relative overflow-hidden">
                {/* Status Bar notch / island look */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[35%] h-[12px] bg-black rounded-full z-20" />

                {/* Screen container */}
                <div className="w-full h-full rounded-[18px] sm:rounded-[24px] bg-[#0d1413] border border-white/[0.04] overflow-hidden relative">
                  <img
                    src={src}
                    alt={`Screen ${index + 1}`}
                    className="w-full h-full object-cover object-top pointer-events-none"
                  />
                  {/* Glass shimmer overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent pointer-events-none" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
