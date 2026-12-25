import ProjectsSection from "@/app/_components/project/ProjectsSection";

export default function ProjectPage() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 opacity-[0.015]" style={{ backgroundImage: "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
      <div className="pointer-events-none fixed -top-40 -right-40 size-[600px] rounded-full bg-primary/5 blur-[160px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 size-[600px] rounded-full bg-primary/3 blur-[160px]" />
      <main className="relative z-10"><ProjectsSection /></main>
    </div>
  );
}
