"use client";

import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons"
import { FileText } from "lucide-react";
import { useScrollVisibility } from "@/hooks/useScrollVisibility";

export default function LeftRail() {
  const isVisible = useScrollVisibility(300);

  const links = [
    { Icon: GitHubLogoIcon, href: "https://github.com/trungenglish" },
    { Icon: LinkedInLogoIcon, href: "https://www.linkedin.com/in/nhmtrg" },
    { Icon: FileText, href: "https://docs.google.com/document/d/1LUR937Ao8oStKDJVc5sHC7za_j3M3scjFjtiiBEp6P8/edit?usp=sharing" },
  ];

  return (
    <aside
      className={`fixed top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-8 transition-all duration-700 ease-out ${isVisible ? "left-10 opacity-100" : "-left-20 opacity-0 pointer-events-none"
        }`}
    >
      <div className="w-0.5 h-24 bg-gradient-to-b from-transparent to-primary/60" />
      {links.map(({ Icon, href }, i) => (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground/60 hover:text-primary hover:scale-135 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(134,183,165,0.22)]"
        >
          <Icon className="size-[22px]" />
        </a>
      ))}
      <div className="w-0.5 flex-1 min-h-40 bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />
    </aside>
  );
}
