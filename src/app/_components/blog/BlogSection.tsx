import { Terminal, Construction } from "lucide-react";

export default function BlogSection() {
  return (
    <section id="blogs" className="relative z-10 py-28 md:py-36 px-6 scroll-mt-20 flex items-center justify-center">
      <div className="max-w-xl w-full">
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

        <div className="bg-[#06141d]/60 backdrop-blur-xl border border-white/10 rounded-b-2xl p-6 md:p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
          <div className="size-16 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex items-center justify-center mb-6 text-amber-500 relative">
            <div className="absolute inset-0 rounded-2xl bg-amber-500/10 blur-md pointer-events-none" />
            <Construction className="size-8" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-white font-medium mb-3">
            Articles coming soon.
          </h2>
          <p className="text-muted-foreground text-xs md:text-sm max-w-md leading-relaxed mb-8">
            This module is currently inactive. I&apos;m drafting a collection of technical articles, walkthroughs, and logs to share.
          </p>
          <div className="w-full bg-slate-950/80 border border-white/5 rounded-xl p-4 font-mono text-[10px] md:text-xs text-left text-neutral-400 flex flex-col gap-1.5 leading-normal">
            <div className="text-slate-500">$ systemctl status blogs-database.service</div>
            <div className="text-white">● blogs-database.service - Engineering Notes &amp; Logs</div>
            <div className="pl-4">Loaded: loaded (/etc/systemd/system/blogs.service; disabled)</div>
            <div className="pl-4 flex items-center gap-1.5">
              <span>Active:</span>
              <span className="text-amber-500 font-semibold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">inactive (coming soon)</span>
            </div>
            <div className="pl-4">Status: &quot;Writing articles, framework deep dives &amp; walkthroughs&quot;</div>
            <div className="pl-4">Main PID: 2048 (code: exited, status=0/SUCCESS)</div>
          </div>
        </div>
      </div>
    </section>
  );
}
