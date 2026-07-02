"use client";

import { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { cta } from "@/data/content";

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  // progress 0 → 1 mengikuti posisi scroll card terhadap viewport.
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 saat bagian atas card baru masuk dari bawah viewport,
      // 1 saat card sudah naik ke ~tengah-atas layar.
      const start = vh * 0.95; // mulai melebar
      const end = vh * 0.45; // selesai melebar (full)
      const p = (start - rect.top) / (start - end);
      setProgress(Math.min(1, Math.max(0, p)));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Lebar card mengikuti scroll: 60% (sempit, di tengah) → 100% (penuh).
  const widthPct = 60 + progress * 40;

  return (
    <section
      id="contact"
      className="max-w-[1440px] mx-auto px-5 md:px-20 mb-24 md:mb-32"
    >
      <div
        ref={ref}
        suppressHydrationWarning
        className="relative overflow-hidden bg-brand-primary rounded-3xl p-12 md:p-20 text-center mx-auto"
        style={{
          // Card melebar ke kiri-kanan mengikuti scroll user (scroll-linked).
          width: `${widthPct}%`,
          opacity: 0.55 + progress * 0.45,
        }}
      >
        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-white/5 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary-dim mb-4">
            {cta.eyebrow}
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-[-0.03em] max-w-3xl leading-tight">
            {cta.title}
          </h2>
          <p className="text-lg md:text-xl text-white/75 mb-10 max-w-xl leading-relaxed">
            {cta.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={cta.ctaPrimary.href}
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-primary hover:bg-brand-primary-dim font-bold rounded-xl px-10 py-3.5 shadow-xl shadow-black/20 transition-colors cursor-pointer text-sm"
            >
              <Phone size={18} />
              {cta.ctaPrimary.label}
            </a>
            <a
              href={cta.ctaSecondary.href}
              className="inline-flex items-center justify-center border-2 border-white/40 text-white hover:bg-white/10 hover:border-white/60 bg-transparent rounded-xl px-10 py-3.5 font-semibold text-sm transition-colors cursor-pointer"
            >
              {cta.ctaSecondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
