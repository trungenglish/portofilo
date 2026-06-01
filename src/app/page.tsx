import Hero from "./_components/home/Hero";
import StorySection from "./_components/home/StorySection";
import SectionPreview from "./_components/home/SectionPreview";
import ContactSection from "./_components/home/ContactSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden">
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
        <div id="intro" className="absolute top-0" />
        <Hero />

        <StorySection />

        {/* <SectionPreview 
          id="work" 
          num="03" 
          title={<>Selected <span className="italic text-primary">work.</span></>} 
          linkTo="/work" 
        /> */}
        {/* <SectionPreview
          id="craft"
          num="04"
          title={<>Tools <span className="font-sans font-light text-slate-400">of the trade.</span></>}
          linkTo="/craft"
        /> */}
        {/* <SectionPreview
          id="words"
          num="05"
          title={<>Field <span className="italic text-primary">notes.</span></>}
          linkTo="/blog"
        /> */}

        <ContactSection />

        <footer className="py-10 px-6 text-center text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground border-t border-white/10">
          © 2026 Trung Nguyen
        </footer>
      </main>
    </div>
  );
}