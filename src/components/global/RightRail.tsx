export default function RightRail() {
  return (
    <aside className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-5">
      <div className="w-px h-16 bg-white/10" />
      <a
        href="mailto:nhmt1407@gmail.com"
        className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-mono tracking-[0.4em] uppercase text-muted-foreground hover:text-primary transition-colors"
      >
        nhmt1407@gmail.com
      </a>
      <div className="w-px h-16 bg-white/10" />
    </aside>
  );
}
