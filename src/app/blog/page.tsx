import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BLOG_POSTS, FEATURED_BLOG_POST } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Writing | Minh Trung",
  description: "Notes on interfaces, engineering, and the craft of building useful software.",
};

export default function BlogPage() {
  const otherPosts = BLOG_POSTS.filter((post) => post.slug !== FEATURED_BLOG_POST.slug);

  return (
    <main className="relative z-10 min-h-screen px-6 pb-24 pt-32 text-foreground md:px-12 md:pt-40 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          Back to portfolio
        </Link>

        <header className="mt-16 grid gap-10 border-b border-white/10 pb-14 md:mt-20 md:grid-cols-[minmax(0,1fr)_260px] md:items-end md:gap-16 md:pb-20">
          <div>
            <p className="mb-5 text-sm font-medium text-primary">Writing from the build</p>
            <h1 className="max-w-4xl font-serif text-5xl font-light leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl">
              Notes on making software feel considered.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Thoughts on interface craft, practical engineering, and the decisions that make digital work easier to use.
            </p>
          </div>
          <aside className="border-l border-primary/40 pl-5 md:pb-1">
            <p className="font-mono text-xs text-primary">A working notebook</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Short reads, built from questions that come up while making things for the web.
            </p>
          </aside>
        </header>

        <section aria-labelledby="featured-heading" className="py-12 md:py-16">
          <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#111a18] md:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col items-start p-7 sm:p-10 md:p-12">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="text-primary">Featured note</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-primary/70" />
                <span>{FEATURED_BLOG_POST.category}</span>
              </div>
              <h2 id="featured-heading" className="mt-8 max-w-xl font-serif text-4xl font-light leading-tight text-white sm:text-5xl">
                {FEATURED_BLOG_POST.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                {FEATURED_BLOG_POST.excerpt}
              </p>
              <div className="mt-9 flex w-full flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-5">
                <span className="text-sm text-muted-foreground">{FEATURED_BLOG_POST.readingTime}</span>
                <Link
                  href={`/blog/${FEATURED_BLOG_POST.slug}`}
                  className="group inline-flex items-center gap-2 rounded-sm text-sm font-medium text-primary transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-[#111a18]"
                >
                  Read the note
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
            <div className="relative flex min-h-64 items-end overflow-hidden border-t border-white/10 bg-[#17231f] p-7 sm:p-10 md:min-h-0 md:border-l md:border-t-0 md:p-12">
              <div aria-hidden="true" className="absolute inset-x-8 top-8 h-px bg-primary/25 md:inset-x-12 md:top-12" />
              <div aria-hidden="true" className="absolute bottom-8 right-8 top-8 w-px bg-primary/15 md:bottom-12 md:right-12 md:top-12" />
              <div className="relative max-w-sm pb-2 pr-5">
                <span className="font-mono text-xs text-primary">01 / Interface</span>
                <p className="mt-8 font-serif text-4xl italic leading-[1.08] text-white sm:text-5xl">
                  Clarity is part of the craft.
                </p>
                <div className="mt-8 h-px w-14 bg-primary" />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="recent-heading" className="pb-8">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Browse the notebook</p>
              <h2 id="recent-heading" className="mt-2 font-serif text-3xl font-light text-white sm:text-4xl">
                More notes
              </h2>
            </div>
            <span className="hidden font-mono text-xs text-muted-foreground sm:block">
              {String(otherPosts.length).padStart(2, "0")} entries
            </span>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {otherPosts.map((post, index) => (
              <article key={post.slug} className="grid gap-5 py-7 md:grid-cols-[100px_minmax(0,1fr)_140px] md:items-start md:gap-8 md:py-9">
                <span className="font-mono text-sm text-primary/80">0{index + 2}</span>
                <div>
                  <p className="text-sm text-muted-foreground">{post.category}</p>
                  <h3 className="mt-2 font-serif text-2xl font-light leading-snug text-white sm:text-3xl">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group inline-flex items-center gap-2 self-start text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:justify-self-end"
                >
                  {post.readingTime}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-muted-foreground">
          <span>Made for curious people and careful builders.</span>
          <Link href="/#contact" className="rounded-sm text-primary transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            Have a question? Get in touch
          </Link>
        </footer>
      </div>
    </main>
  );
}
