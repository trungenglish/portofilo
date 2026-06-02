"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Briefcase, Code2, MessageSquare, Mail } from "lucide-react";

const navItems = [
  { id: "intro", label: "Intro", icon: Home, path: "/#intro" },
  // { id: "studio", label: "Studio", icon: Box, path: "/#studio" },
  { id: "story", label: "Story", icon: User, path: "/#story" },
  { id: "project", label: "Project", icon: Briefcase, path: "/project" },
  { id: "craft", label: "Craft", icon: Code2, path: "/craft" },
  { id: "blogs", label: "Blogs", icon: MessageSquare, path: "/blog" },
  { id: "contact", label: "Contact", icon: Mail, path: "/#contact" },
];

export default function FloatingNav() {
  const pathname = usePathname();
  const [active, setActive] = useState("intro");
  const [coords, setCoords] = useState<{ left: number; width: number } | null>(null);
  const itemRefs = useRef<{ [key: string]: HTMLAnchorElement | null }>({});

  const isManualScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sync active nav item with route changes
  useEffect(() => {
    if (pathname === "/craft") {
      setActive("craft");
    } else if (pathname.startsWith("/project") || pathname.startsWith("/work")) {
      setActive("project");
    } else if (pathname.startsWith("/blog")) {
      setActive("blogs");
    } else if (pathname === "/") {
      const hash = window.location.hash;
      if (hash) {
        const sectionId = hash.replace("#", "");
        const validHomeSections = ["intro", "studio", "story", "contact"];
        if (validHomeSections.includes(sectionId)) {
          setActive(sectionId);
          return;
        }
      }
      setActive("intro");
    }
  }, [pathname]);

  // Handle page scrolling and tracking active section (only on the homepage)
  useEffect(() => {
    if (pathname !== "/") return;

    // Only these sections exist on the homepage as DOM elements
    const homeSections = ["intro", "story", "contact"];

    const onScroll = () => {
      if (isManualScrollRef.current) return;

      let current = "intro";
      for (const id of homeSections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
          current = id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // Run immediately to set correct initial state
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Update background pill position when active element or window layout changes
  useEffect(() => {
    const updateCoords = () => {
      const activeEl = itemRefs.current[active];
      if (activeEl) {
        setCoords({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
        });
      }
    };

    // Run immediately and wait for fonts/rendering if needed
    updateCoords();

    // Add small delay to ensure rendering and layout are settled
    const timeout = setTimeout(updateCoords, 50);

    window.addEventListener("resize", updateCoords);
    return () => {
      window.removeEventListener("resize", updateCoords);
      clearTimeout(timeout);
    };
  }, [active]);

  // Clean up manual scroll timeout on unmount
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  const activeItem = navItems.find((item) => item.id === active) || navItems[0];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 p-1.5 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl relative">
        <div className="relative z-10 flex items-center gap-2 px-3 py-1.5 text-[10px] font-mono font-bold tracking-[0.15em] text-white border-r border-white/10 uppercase mr-1 pr-3 leading-none">
          <span className="size-1.5 rounded-full bg-primary animate-pulse shrink-0" />
          <span className="relative top-[0.5px] md:hidden">{activeItem.label}</span>
          <span className="relative top-[0.5px] hidden md:inline">T · N</span>
        </div>

        {/* Sliding pill indicator */}
        {coords && (
          <div
            className="absolute top-1.5 bottom-1.5 bg-primary rounded-full transition-all duration-300 ease-out shadow-lg shadow-primary/30 pointer-events-none"
            style={{
              left: `${coords.left}px`,
              width: `${coords.width}px`,
            }}
          />
        )}

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              href={item.path}
              onClick={(e) => {
                if (item.path.startsWith("/#")) {
                  const id = item.path.substring(2);
                  const el = document.getElementById(id);
                  if (el) {
                    e.preventDefault();

                    isManualScrollRef.current = true;
                    setActive(id);

                    el.scrollIntoView({ behavior: "smooth" });
                    window.history.pushState(null, "", item.path);

                    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
                    scrollTimeoutRef.current = setTimeout(() => {
                      isManualScrollRef.current = false;
                    }, 800);
                  } else {
                    // Element does not exist yet (navigating from a sub-page to the home page)
                    isManualScrollRef.current = true;
                    setActive(id);

                    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
                    scrollTimeoutRef.current = setTimeout(() => {
                      isManualScrollRef.current = false;
                    }, 1000); // Lock scroll checking for 1s to allow page change and scroll alignment
                  }
                }
              }}
              className={`relative z-10 flex items-center gap-2 rounded-full text-xs font-medium transition-all justify-center
                size-8 md:size-auto md:px-4 md:py-2 ${isActive
                  ? "text-primary-foreground"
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
