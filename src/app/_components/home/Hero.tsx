"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, ArrowRight, ArrowDown } from "lucide-react";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";

export default function Hero() {
  const words = ["Full-Stack Developer", "Creative Coder", "Problem Solver", "UI/UX Enthusiast"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const activeWord = words[currentWordIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        setCurrentText(activeWord.substring(0, currentText.length + 1));
        setTypingSpeed(80);

        if (currentText.length + 1 === activeWord.length) {
          // Pause at full word
          setTypingSpeed(1800);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setCurrentText(activeWord.substring(0, currentText.length - 1));
        setTypingSpeed(40);

        if (currentText.length === 0) {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(400);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section id="intro" className="relative pt-32 pb-32 px-6 lg:px-16 max-w-7xl mx-auto min-h-screen flex flex-col justify-center scroll-mt-20">
      <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-end">
        <div className="order-2 lg:order-none">
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-white/10 bg-background/60 backdrop-blur-xl">
            <span className="size-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_10px_oklch(0.58_0.22_255)]" />
            <span className="text-[10px] font-mono font-semibold tracking-[0.3em] uppercase text-muted-foreground">Available for work</span>
          </div>
          <h1 className="font-serif text-7xl md:text-[140px] leading-[0.9] tracking-tight mb-10 text-white">
            Trung
            <br />
            <span className="italic bg-gradient-to-br from-white via-white/90 to-primary bg-clip-text text-transparent">
              Nguyen.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-lg mb-8 leading-relaxed">
            <span className="text-white font-medium block min-h-[36px]">
              I'm a{" "}
              <span className="text-primary font-semibold">
                {currentText}
                <span className="text-primary font-normal animate-pulse ml-0.5">|</span>
              </span>
            </span>
            <span>
              crafting software that feels <span className="italic text-primary">inevitable.</span>
            </span>
          </p>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-10">
            <MapPin className="size-3.5" />
            Vietnam · UTC+7
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              onClick={(e) => {
                const el = document.getElementById("contact");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                  window.history.pushState(null, "", "/#contact");
                }
              }}
              className="group relative inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-full font-medium transition-all shadow-[0_0_30px_rgba(15,82,186,0.4)] hover:shadow-[0_0_60px_rgba(15,82,186,0.7)] hover:-translate-y-0.5"
            >
              Get in Touch
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="/NguyenHoangMinhTrung_Fullstack.pdf" download="NguyenHoangMinhTrung_Fullstack.pdf" className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.03] backdrop-blur-xl text-white px-7 py-4 rounded-full font-medium hover:bg-white/[0.06] hover:border-primary/40 transition-all">
              Download CV
            </a>

            <div className="flex items-center gap-3 md:ml-2">
              <a
                href="https://github.com/trungenglish"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center size-12 border border-white/10 bg-white/[0.03] backdrop-blur-xl text-muted-foreground hover:text-primary hover:border-primary/40 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(15,82,186,0.3)]"
                title="GitHub"
              >
                <GitHubLogoIcon className="size-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/nhmtrg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center size-12 border border-white/10 bg-white/[0.03] backdrop-blur-xl text-muted-foreground hover:text-primary hover:border-primary/40 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(15,82,186,0.3)]"
                title="LinkedIn"
              >
                <LinkedInLogoIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>

        {/* KHU VỰC HIỂN THỊ ROBOT 3D HOẶC ẢNH CHÂN DUNG */}
        <div className="relative order-1 lg:order-none max-w-[280px] sm:max-w-[320px] lg:max-w-none mx-auto lg:mx-0 w-full mb-12 lg:mb-0">
          <div className="absolute -inset-4 rounded-[2rem] bg-primary/20 blur-3xl" />
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden ring-1 ring-primary/30 bg-white/[0.02] backdrop-blur-xl flex items-center justify-center">
            <img src="/images/avatar1.jpg" alt="Trung Nguyen" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-5 -right-5 bg-black/70 backdrop-blur-xl border border-primary/30 px-5 py-4 rounded-2xl text-center shadow-xl">
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Since</div>
            <div className="text-2xl font-serif text-primary">2022</div>
          </div>
        </div>
      </div>

      <div className="mt-20 flex flex-col items-center gap-3 text-muted-foreground">
        <span className="text-[10px] font-mono uppercase tracking-[0.4em]">Scroll</span>
        <ArrowDown className="size-4 animate-bounce" />
      </div>
    </section>
  );
}
