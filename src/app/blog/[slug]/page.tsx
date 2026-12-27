import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((entry) => entry.slug === slug);

  if (!post) return { title: "Note not found | Minh Trung" };

  return {
    title: `${post.title} | Minh Trung`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((entry) => entry.slug === slug);

  if (!post) notFound();

  return (
    <main className="relative z-10 min-h-screen px-6 pb-24 pt-32 text-foreground md:px-12 md:pt-40 lg:px-16">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          All notes
        </Link>

        <header className="mt-16 border-b border-white/10 pb-10 md:mt-20 md:pb-12">
          <p className="text-sm text-primary">{post.category}</p>
          <h1 className="mt-5 font-serif text-5xl font-light leading-[1.02] tracking-tight text-white sm:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <p className="mt-7 font-mono text-xs text-muted-foreground">{post.readingTime}</p>
        </header>

        <div className="pt-4">
          {post.sections.map((section) => (
            <section key={section.heading} className="mt-9 first:mt-8">
              <h2 className="font-serif text-2xl font-medium text-white sm:text-3xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-8 text-slate-200 sm:text-lg sm:leading-9">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <footer className="mt-14 border-t border-white/10 pt-6">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Back to all notes
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </footer>
      </article>
    </main>
  );
}
