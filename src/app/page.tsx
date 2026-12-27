import Hero from "./_components/home/Hero";
import StorySection from "./_components/home/StorySection";
import ContactSection from "./_components/home/ContactSection";
import ProjectsSection from "./_components/project/ProjectsSection";
import CraftSection from "./_components/craft/CraftSection";
import BlogSection from "./_components/blog/BlogSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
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
