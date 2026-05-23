"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Home, Box, User, Briefcase, Code2, MessageSquare, Mail } from "lucide-react";

const navItems = [
  { id: "intro", label: "Intro", icon: Home, path: "/#intro" },
  { id: "studio", label: "Studio", icon: Box, path: "/#studio" },
  { id: "story", label: "Story", icon: User, path: "/#story" },
  { id: "work", label: "Work", icon: Briefcase, path: "/work" },
  { id: "craft", label: "Craft", icon: Code2, path: "/craft" },
  { id: "words", label: "Words", icon: MessageSquare, path: "/blog" },
  { id: "contact", label: "Contact", icon: Mail, path: "/#contact" },
];

export default function FloatingNav() {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const onScroll = () => {
      let current = "intro";
      const currentHomeSections = ["intro", "studio", "story", "contact"];

      for (const id of currentHomeSections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 p-1.5 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary animate-pulse" />
          T · A
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              href={item.path}
              className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-full text-xs font-medium transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="size-3.5" />
              <span className="hidden md:inline">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
