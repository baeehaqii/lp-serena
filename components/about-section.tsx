"use client";

import { useInView } from "@/hooks/use-in-view";
import { about } from "@/data/content";

export default function AboutSection() {
  const { ref, inView } = useInView();
  return (
    <section
      id="tentang-kami"
      className="max-w-[1440px] mx-auto px-5 md:px-20 pt-16 md:pt-24 mb-24 md:mb-32 scroll-mt-24"
    >
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        suppressHydrationWarning
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
        }}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-secondary mb-3">
            {about.eyebrow}
          </p>
          <p className="text-lg md:text-xl text-brand-on-muted leading-relaxed">
            {about.body}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {about.stats.map((s, i) => (
            <div
              key={s.label}
              suppressHydrationWarning
              className="bg-brand-surface-card rounded-3xl p-7 border border-brand-outline/60"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.6s ease-out ${i * 90}ms, transform 0.6s ease-out ${i * 90}ms`,
              }}
            >
              <p className="text-3xl md:text-4xl font-bold text-brand-primary tracking-[-0.03em]">
                {s.value}
              </p>
              <p className="text-sm text-brand-on-muted mt-2 leading-snug">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
