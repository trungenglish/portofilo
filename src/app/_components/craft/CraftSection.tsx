import ToolsOfTheTrade from "./ToolsOfTheTrade";

export default function CraftSection() {
  return (
    <section id="craft" className="relative z-10 py-24 md:py-32 px-6 lg:px-24 max-w-7xl mx-auto scroll-mt-20">
      <div className="flex justify-center mb-8">
        <div className="inline-flex items-center gap-3">
          <div className="w-8 h-px bg-primary" />
          <span className="text-[10px] md:text-[11px] font-mono tracking-[0.4em] text-primary uppercase">
            CHAPTER · 04 / craft
          </span>
        </div>
      </div>
      <h2 className="font-serif text-5xl md:text-7xl text-center max-w-3xl mx-auto leading-tight mb-8 text-white">
        Tools <span className="font-sans font-light text-slate-400">of the trade.</span>
      </h2>
      <ToolsOfTheTrade />
    </section>
  );
}
