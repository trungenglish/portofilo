import Link from "next/link";
import { MapPin, ArrowRight, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="studio" className="relative pt-40 pb-32 px-6 lg:px-24 max-w-7xl mx-auto min-h-screen flex flex-col justify-center">
      <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-end">
        <div>
          <h1 className="font-serif text-7xl md:text-[140px] leading-[0.9] tracking-tight mb-10 text-white">
            Trung
            <br />
            <span className="italic bg-gradient-to-br from-white via-white/90 to-primary bg-clip-text text-transparent">
              Nguyen.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-lg mb-8 leading-relaxed">
            <span className="text-white font-medium">Full-Stack Developer</span> crafting software that feels{" "}
            <span className="italic font-serif text-primary">inevitable.</span>
          </p>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-10">
            <MapPin className="size-3.5" />
            Vietnam · UTC+7
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/#contact" className="group relative inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-full font-medium transition-all shadow-[0_0_30px_rgba(15,82,186,0.4)] hover:shadow-[0_0_60px_rgba(15,82,186,0.7)] hover:-translate-y-0.5">
              Get in Touch
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="/cv.pdf" download className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.03] backdrop-blur-xl text-white px-7 py-4 rounded-full font-medium hover:bg-white/[0.06] hover:border-primary/40 transition-all">
              Download CV
            </a>
          </div>
        </div>

        {/* KHU VỰC HIỂN THỊ ROBOT 3D HOẶC ẢNH CHÂN DUNG */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-primary/20 blur-3xl" />
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden ring-1 ring-primary/30 bg-white/[0.02] backdrop-blur-xl flex items-center justify-center">
            <img src="/images/portrait.jpg" alt="Trung Nguyen" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-5 -right-5 bg-black/70 backdrop-blur-xl border border-primary/30 px-5 py-4 rounded-2xl text-center shadow-xl">
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Since</div>
            <div className="text-2xl font-serif text-primary">2022</div>
          </div>
        </div>
      </div>

      <div className="mt-20 flex flex-col items-center gap-3 text-muted-foreground">
        <span className="text-[10px] font-mono uppercase tracking-[0.4em]">Scroll</span>
        <ArrowDown className="size-4 animate-bounce" />
      </div>
    </section>
  );
}
