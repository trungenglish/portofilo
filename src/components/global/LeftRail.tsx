import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons"
import { Mail } from "lucide-react";


export default function LeftRail() {
  const links = [
    { Icon: GitHubLogoIcon, href: "https://github.com/trungenglish" },
    { Icon: LinkedInLogoIcon, href: "https://www.linkedin.com/in/nhmtrg" },
    { Icon: Mail, href: "mailto:nhmt1407@gmail.com" },
  ];
  return (
    <aside className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-6">
      <div className="w-px h-16 bg-gradient-to-b from-transparent to-primary/60" />
      {links.map(({ Icon, href }, i) => (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground/60 hover:text-primary hover:scale-125 transition-all duration-300"
        >
          <Icon className="size-[18px]" />
        </a>
      ))}
      <div className="w-px flex-1 min-h-32 bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />
    </aside>
  );
}
