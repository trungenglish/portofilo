import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import ToolsOfTheTrade from "../craft/ToolsOfTheTrade";

interface SectionPreviewProps {
  id: string;
  num: string;
  title: React.ReactNode;
  linkTo: string;
}

export default function SectionPreview({ id, num, title, linkTo }: SectionPreviewProps) {
  return (
    <section id={id} className="py-32 px-6 lg:px-24 max-w-7xl mx-auto border-t border-white/10">
      <div className="flex justify-center mb-12">
        <div className="inline-flex items-center gap-3">
          <div className="w-8 h-px bg-primary" />
          <span className="text-[10px] md:text-[11px] font-mono tracking-[0.4em] text-primary uppercase">
            CHAPTER · {num} / {id}
          </span>
        </div>
      </div>
      <h2 className="font-serif text-5xl md:text-7xl text-center max-w-3xl mx-auto leading-tight mb-8 text-white">
        {title}
      </h2>

      {/* Nút bấm dẫn dắt xem toàn bộ nội dung ở trang riêng */}
      <div className="text-center mb-16">
        <Link href={linkTo} className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary hover:text-white transition-colors group">
          View all {id} <ArrowRight className="size-3 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {id === "craft" ? (
        <ToolsOfTheTrade />
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="group p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl hover:bg-primary/[0.06] hover:border-primary/40 transition-all">
              <div className="size-10 rounded-xl bg-primary/15 ring-1 ring-primary/30 flex items-center justify-center mb-6">
                <Code2 className="size-4 text-primary" />
              </div>
              <h3 className="text-xl font-medium mb-3 text-white">Featured Example {i}</h3>
              <p className="text-muted-foreground text-pretty text-sm">
                Architecture designed for velocity, balancing sophisticated motion with structural integrity.
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
