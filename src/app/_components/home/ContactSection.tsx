"use client";

import { Mail, Phone, Send } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-40 px-6 lg:px-24 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-primary" />
          <span className="text-[10px] md:text-[11px] font-mono tracking-[0.4em] text-primary uppercase">
            CHAPTER · 03 / CONTACT
          </span>
        </div>
        <h2 className="font-serif text-6xl md:text-8xl mt-6 mb-4 leading-none text-white">
          Make something <span className="italic text-primary">inevitable.</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">Have a project in mind? Drop a line and let's start the conversation.</p>
      </div>
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-5">
          {[
            { Icon: Mail, label: "Email", value: "nhmt1407@gmail.com" },
            { Icon: Phone, label: "Phone", value: "+84 76 724 9907" },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="group p-7 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl hover:border-primary/40 hover:bg-primary/[0.04] transition-all">
              <div className="size-12 rounded-2xl bg-primary/15 ring-1 ring-primary/30 flex items-center justify-center mb-5 group-hover:shadow-[0_0_24px_rgba(15,82,186,0.6)] transition-all">
                <Icon className="size-5 text-primary" />
              </div>
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-2">{label}</div>
              <div className="text-lg font-medium text-primary">{value}</div>
            </div>
          ))}
        </div>

        <form className="p-8 lg:p-10 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <input placeholder="Your name" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-primary/[0.04] transition-all" />
            <input placeholder="Your email" type="email" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-primary/[0.04] transition-all" />
          </div>
          <input placeholder="Subject" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-primary/[0.04] transition-all" />
          <textarea placeholder="Tell me about your project…" rows={5} className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-primary/[0.04] transition-all resize-none" />
          <button type="button" className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-medium shadow-[0_0_30px_rgba(15,82,186,0.45)] hover:shadow-[0_0_60px_rgba(15,82,186,0.75)] hover:-translate-y-0.5 transition-all">
            Send message
            <Send className="size-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>
      </div>
    </section>
  );
}
