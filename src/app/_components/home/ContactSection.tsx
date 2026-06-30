"use client";

import { useState, useEffect } from "react";
import {
  User,
  Mail,
  MessageSquare,
  Send,
  RotateCcw,
  Copy,
  Check,
  Phone,
  Clock,
  ArrowUpRight
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function ContactSection() {
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const maxChars = 500;

  // Copy status state
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Time States
  const [mounted, setMounted] = useState(false);
  const [myTime, setMyTime] = useState("");
  const [yourTime, setYourTime] = useState("");

  useEffect(() => {
    setMounted(true);

    const updateClocks = () => {
      const now = new Date();

      // My time (Vietnam Asia/Ho_Chi_Minh GMT+7)
      const formattedMy = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setMyTime(formattedMy);

      // Your time (Browser local)
      const formattedYour = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setYourTime(formattedYour);
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for sending message goes here
    alert("Thank you for your message!");
  };

  return (
    <section id="contact" className="py-28 md:py-40 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto border-t border-white/[0.06] select-text">

      {/* Top Header */}
      <div className="mb-16">
        <div className="inline-flex items-center gap-3 mb-6 select-none">
          <div className="w-8 h-px bg-primary" />
          <span className="text-[10px] md:text-[11px] font-mono tracking-[0.4em] text-primary uppercase">
            CHAPTER · 03 / CONTACT
          </span>
        </div>
        <h2 className="font-serif text-5xl md:text-7xl font-light tracking-tight text-white leading-tight">
          Make something <span className="italic text-primary">inevitable.</span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 items-start">

        {/* Left Column: Send a Message Card */}
        <div className="border border-white/10 rounded-2xl bg-[#0b0b0b] p-6 md:p-8 relative overflow-hidden">
          {/* Decorative subtle dot gradient */}
          <div className="absolute -top-24 -left-24 size-48 rounded-full bg-primary/10 blur-[80px] pointer-events-none" />

          {/* Card Title */}
          <div className="flex items-center gap-2.5 mb-8 select-none">
            <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-[0.2em]">
              Send a message
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div className="space-y-2">
              <label htmlFor="form-name" className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-neutral-500" />
                <input
                  type="text"
                  id="form-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#070707] border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 text-sm text-white placeholder-neutral-600 pl-11 pr-4 py-3.5 rounded-xl transition-all outline-none"
                  placeholder="Your name"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <label htmlFor="form-email" className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-neutral-500" />
                <input
                  type="email"
                  id="form-email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#070707] border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 text-sm text-white placeholder-neutral-600 pl-11 pr-4 py-3.5 rounded-xl transition-all outline-none"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Message Area */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                <label htmlFor="form-message">Message</label>
                <span className="text-[9px] text-neutral-600 lowercase select-none">
                  {message.length}/{maxChars}
                </span>
              </div>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-[18px] size-4 text-neutral-500" />
                <textarea
                  id="form-message"
                  required
                  maxLength={maxChars}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="w-full bg-[#070707] border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 text-sm text-white placeholder-neutral-600 pl-11 pr-4 py-4 rounded-xl transition-all outline-none resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                className="flex-1 group inline-flex items-center justify-center gap-3 bg-primary hover:opacity-95 text-white py-3.5 rounded-xl font-mono text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer shadow-md hover:shadow-lg"
              >
                Send message
                <Send className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="size-12 flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.08] text-white transition-all cursor-pointer"
                title="Reset Form"
              >
                <RotateCcw className="size-4 text-neutral-400 hover:text-white transition-colors" />
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Information Cards Stack */}
        <div className="space-y-6">

          {/* Card 1: DIRECT Contact */}
          <div className="border border-white/10 rounded-2xl bg-[#0b0b0b] p-6 relative overflow-hidden group">
            <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-[0.2em] mb-4 select-none">
              Direct
            </div>

            <div className="flex items-center justify-between gap-4">
              <a
                href="mailto:nhmt1407@gmail.com"
                className="text-lg md:text-xl font-sans font-medium text-white hover:text-primary transition-all tracking-tight"
              >
                nhmt1407 <span className="text-primary font-mono font-light">@</span> gmail.com
              </a>

              <button
                onClick={() => handleCopy("nhmt1407@gmail.com", "email")}
                className="size-9 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-all cursor-pointer"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-white/[0.04] text-[11px] font-mono text-neutral-500">
              → Available for work. I reply within 24 hours.
            </div>
          </div>

          {/* Card 2: ELSEWHERE Links */}
          <div className="border border-white/10 rounded-2xl bg-[#0b0b0b] p-6 relative overflow-hidden">
            <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-[0.2em] mb-4 select-none">
              Elsewhere
            </div>

            <div className="divide-y divide-white/[0.04]">
              {/* GitHub */}
              <a
                href="https://github.com/trungenglish"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 text-sm text-neutral-300 hover:text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <FaGithub className="size-4" />
                  <span className="font-medium">GitHub</span>
                </div>
                <ArrowUpRight className="size-4 text-neutral-500 group-hover:text-white transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/trungenglish"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 text-sm text-neutral-300 hover:text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <FaLinkedin className="size-4" />
                  <span className="font-medium">LinkedIn</span>
                </div>
                <ArrowUpRight className="size-4 text-neutral-500 group-hover:text-white transition-colors" />
              </a>

              {/* Phone / Whatsapp / Zalo / Telegram */}
              <div className="flex items-center justify-between py-3.5 text-sm text-neutral-300 group">
                <div className="flex items-center gap-3">
                  <Phone className="size-4 text-neutral-400" />
                  <span className="font-medium">Phone / Zalo</span>
                  <span className="text-xs text-neutral-500 font-mono">(+84) 767249907</span>
                </div>

                <button
                  onClick={() => handleCopy("(+84)767249907", "phone")}
                  className="size-7 rounded border border-white/5 bg-white/[0.01] hover:bg-white/[0.05] flex items-center justify-center text-neutral-400 hover:text-white transition-all cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedPhone ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Working Hours & Client Clocks */}
          <div className="border border-white/10 rounded-2xl bg-[#0b0b0b] p-6 relative overflow-hidden">
            <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-[0.2em] mb-4 select-none flex items-center gap-2">
              <Clock className="size-3.5 text-neutral-500" />
              Availability & Time
            </div>

            <div className="space-y-4">
              {/* Working Hours */}
              <div>
                <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider block mb-1">Working Hours</span>
                <span className="text-sm font-medium text-neutral-200">Monday - Friday: 9:00 AM to 7:00 PM</span>
              </div>

              {/* Clocks Row */}
              {mounted && (
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/[0.04]">
                  <div>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider block mb-1">Your Local Time</span>
                    <span className="text-sm font-semibold text-primary font-mono tracking-tight">{yourTime}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider block mb-1">My Local Time (GMT+7)</span>
                    <span className="text-sm font-semibold text-emerald-400 font-mono tracking-tight">{myTime}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
