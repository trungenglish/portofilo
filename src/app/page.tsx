import Hero from "./_components/home/Hero";
import StorySection from "./_components/home/StorySection";
import ContactSection from "./_components/home/ContactSection";
import ProjectsSection from "./_components/project/ProjectsSection";
import CraftSection from "./_components/craft/CraftSection";
import BlogSection from "./_components/blog/BlogSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* Hiệu ứng Grid nền */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Các khối màu phát sáng (Glow) Sapphire mờ ảo */}
      <div className="pointer-events-none fixed -top-40 -right-40 size-[600px] rounded-full bg-primary/10 blur-[140px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 size-[600px] rounded-full bg-primary/5 blur-[140px]" />

      <main className="relative">
        <Hero />

        <StorySection />

        <ProjectsSection />
        <CraftSection />
        <BlogSection />

        <ContactSection />

        <footer className="py-10 px-6 text-center text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground border-t border-white/10">
          © 2026 Trung Nguyen
        </footer>
      </main>
    </div>
  );
}
