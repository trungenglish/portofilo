"use client";

import { useEffect, useState } from "react";

export default function RightRail() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      className={`fixed top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-8 transition-all duration-700 ease-out ${
        isVisible ? "right-10 opacity-100" : "-right-20 opacity-0 pointer-events-none"
      }`}
    >
      <div className="w-0.5 h-24 bg-gradient-to-b from-transparent to-primary/60" />
      <a
        href="mailto:nhmt1407@gmail.com"
        className="[writing-mode:vertical-rl] text-xl font-sans tracking-widest text-muted-foreground hover:text-primary hover:scale-105 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(15,82,186,0.6)]"
      >
        nhmt1407@gmail.com
      </a>
      <div className="w-0.5 h-40 bg-gradient-to-b from-primary/60 to-transparent" />
    </aside>
  );
}
