import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function BlogSection() {
  return (
    <section id="blogs" className="relative z-10 scroll-mt-20 border-t border-white/10 px-6 py-28 md:px-12 md:py-36 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:items-end md:gap-16">
        <div>
          <p className="text-sm font-medium text-primary">From the notebook</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-tight text-white sm:text-5xl md:text-6xl">
            Ideas take shape while the work is happening.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Notes on interface decisions, practical engineering, and the small details that make software feel considered.
          </p>
        </div>
        <div className="border-l border-primary/40 pl-5">
          <p className="font-mono text-xs text-muted-foreground">A few things worth keeping</p>
          <Link
            href="/blog"
            className="group mt-4 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-primary transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            Visit the notebook
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
