import CraftSection from "@/app/_components/craft/CraftSection";

export default function CraftPage() {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 opacity-[0.02]" style={{ backgroundImage: "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      <div className="pointer-events-none fixed -top-40 -right-40 size-[600px] rounded-full bg-primary/10 blur-[140px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 size-[600px] rounded-full bg-primary/5 blur-[140px]" />
      <main className="relative"><CraftSection /></main>
    </div>
  );
}
