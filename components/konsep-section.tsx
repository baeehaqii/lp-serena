"use client";

import Image from "next/image";
import { useInView } from "@/hooks/use-in-view";
import { Sun, Wind, Umbrella, Layers } from "lucide-react";
import { konsep } from "@/data/content";

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      suppressHydrationWarning
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease-out ${delay}ms, transform 0.7s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function KonsepSection() {
  return (
    <section
      id="konsep"
      className="relative overflow-hidden bg-[#FFFAF8] py-24 md:py-32"
    >
      {/* Ornamental line background */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {/* Diagonal stripe pattern */}
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
          <defs>
            <pattern id="konsep-diag" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="48" stroke="#B45309" strokeWidth="0.6" strokeOpacity="0.13" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#konsep-diag)" />
        </svg>

        {/* Top-right concentric arcs */}
        <svg className="absolute -top-16 -right-16 w-120 h-120 opacity-[0.09]" viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="480" cy="0" r="160" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="480" cy="0" r="240" stroke="#B45309" strokeWidth="1.2" />
          <circle cx="480" cy="0" r="320" stroke="#B45309" strokeWidth="0.8" />
          <circle cx="480" cy="0" r="400" stroke="#B45309" strokeWidth="0.6" />
        </svg>

        {/* Bottom-left concentric arcs */}
        <svg className="absolute -bottom-16 -left-16 w-100 h-100 opacity-[0.08]" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="0" cy="400" r="140" stroke="#B91C1C" strokeWidth="1.5" />
          <circle cx="0" cy="400" r="220" stroke="#B91C1C" strokeWidth="1" />
          <circle cx="0" cy="400" r="300" stroke="#B91C1C" strokeWidth="0.7" />
        </svg>

        {/* Horizontal rule lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-brand-secondary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-brand-secondary/20 to-transparent" />
      </div>

      <div className="max-w-360 mx-auto px-5 md:px-20 relative z-10">
        <FadeUp className="mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-secondary mb-3">
            {konsep.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4 tracking-[-0.03em]">
            {konsep.title}
          </h2>
          <p className="text-brand-on-muted max-w-2xl text-lg leading-relaxed">
            {konsep.subtitle}
          </p>
        </FadeUp>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 auto-rows-[280px] md:auto-rows-[300px]">
          {/* Large – image card */}
          <FadeUp
            delay={0}
            className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group cursor-default"
          >
            <Image
              src="/image/hero/hero2.avif"
              alt="Bangunan mewah modern Sapphire Serenity Adiwerna"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
              <Sun size={36} className="mb-4 opacity-90" />
              <h3 className="text-2xl font-bold mb-2">{konsep.feature.title}</h3>
              <p className="text-white/80 text-sm leading-relaxed max-w-xs">
                {konsep.feature.body}
              </p>
            </div>
          </FadeUp>

          {/* Small cards */}
          <FadeUp
            delay={80}
            className="md:col-span-1 md:row-span-1 bg-brand-surface-card rounded-3xl p-7 border border-brand-outline/60 flex flex-col justify-between hover:shadow-lg hover:shadow-brand-primary/5 transition-all duration-300 cursor-default"
          >
            <Wind size={36} className="text-brand-secondary" />
            <div>
              <h3 className="text-lg font-bold text-brand-primary mb-1">
                {konsep.cards[0].title}
              </h3>
              <p className="text-sm text-brand-on-muted leading-relaxed">
                {konsep.cards[0].body}
              </p>
            </div>
          </FadeUp>

          <FadeUp
            delay={160}
            className="md:col-span-1 md:row-span-1 bg-brand-surface-card rounded-3xl p-7 border border-brand-outline/60 flex flex-col justify-between hover:shadow-lg hover:shadow-brand-primary/5 transition-all duration-300 cursor-default"
          >
            <Umbrella size={36} className="text-brand-secondary" />
            <div>
              <h3 className="text-lg font-bold text-brand-primary mb-1">
                {konsep.cards[1].title}
              </h3>
              <p className="text-sm text-brand-on-muted leading-relaxed">
                {konsep.cards[1].body}
              </p>
            </div>
          </FadeUp>

          {/* Wide spec card */}
          <FadeUp
            delay={240}
            className="md:col-span-2 md:row-span-1 bg-brand-primary rounded-3xl p-7 flex items-center gap-6 cursor-default"
          >
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-3">
                {konsep.specTitle}
              </h3>
              <ul className="text-white/80 text-sm space-y-1.5">
                {konsep.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary-dim shrink-0" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
            <Layers size={64} className="text-white/15 hidden md:block shrink-0" />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
