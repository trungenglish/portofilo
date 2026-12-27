"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Briefcase, Code2, MessageSquare, Mail } from "lucide-react";

const navItems = [
  { id: "intro", label: "Intro", icon: Home },
  { id: "story", label: "Story", icon: User },
  { id: "project", label: "Projects", icon: Briefcase },
  { id: "craft", label: "Craft", icon: Code2 },
  { id: "blogs", label: "Blogs", icon: MessageSquare },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function FloatingNav() {
  const pathname = usePathname();
  const [active, setActive] = useState("intro");
  const [coords, setCoords] = useState<{ left: number; width: number } | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    if (pathname.startsWith("/blog")) {
      setActive("blogs");
      return;
    }

    if (pathname !== "/") {
      setActive("intro");
      return;
    }

    const hash = window.location.hash.slice(1);
    if (navItems.some((item) => item.id === hash)) setActive(hash);

    const updateActive = () => {
      let current = "intro";
      for (const { id } of navItems) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 180) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener("scroll", updateActive);
  }, [pathname]);

  useEffect(() => {
    const updateCoords = () => {
      const activeEl = itemRefs.current[active];
      if (activeEl) setCoords({ left: activeEl.offsetLeft, width: activeEl.offsetWidth });
    };
    updateCoords();
    const timeout = setTimeout(updateCoords, 50);
    window.addEventListener("resize", updateCoords);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", updateCoords);
    };
  }, [active]);

  const activeItem = navItems.find((item) => item.id === active) || navItems[0];
  const target = (id: string) => {
    if (id === "blogs") return "/blog";
    return pathname === "/" ? `#${id}` : `/#${id}`;
  };

  return (
    <nav aria-label="Main navigation" className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 p-1.5 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl relative">
        <div className="relative z-10 flex items-center gap-2 px-3 py-1.5 text-[10px] font-mono font-bold tracking-[0.15em] text-white border-r border-white/10 uppercase mr-1 pr-3 leading-none">
          <span className="size-1.5 rounded-full bg-primary animate-pulse shrink-0" />
          <span className="relative top-[0.5px] md:hidden">{activeItem.label}</span>
          <span className="relative top-[0.5px] hidden md:inline">T · N</span>
        </div>
        {coords && <div className="absolute top-1.5 bottom-1.5 bg-primary rounded-full transition-all duration-300 ease-out shadow-lg shadow-primary/30 pointer-events-none" style={{ left: coords.left, width: coords.width }} />}
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              ref={(el) => { itemRefs.current[item.id] = el; }}
              href={target(item.id)}
              aria-current={isActive ? "location" : undefined}
              className={`relative z-10 flex items-center gap-2 rounded-full text-xs font-medium transition-all justify-center size-8 md:size-auto md:px-4 md:py-2 ${isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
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
