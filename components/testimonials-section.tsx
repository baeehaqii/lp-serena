"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { useInView } from "@/hooks/use-in-view";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials as testimonialContent } from "@/data/content";

const avatars = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDLOwZJ_vsUlnXhZltbyFHtLYrW6MoYeU9WjgJXRUUREMR7Y5o96iZrUNs-Zw7zhc_5ihowAyu8t7VObkVpvtLDe5Uc8dQGBOoYPQ9CqEBfXXDOu7xl6JHMc5zuoXViMI-O5u0uHeqciDxrm6VTcClbfXB0Cxux6JzV4xeE6EbeGFBoCpr8iphl-MP7JhJFjSRjxxj_TMgTfgg4G25kOgMnQdaoEIBOIByz1PjffgFa5hPWXxPXdmPSRQY7goD7aqfzx8gYs0MGOeeC",
];

const testimonials = testimonialContent.map((t, i) => ({
  ...t,
  src: avatars[i % avatars.length],
}));

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const { ref, inView } = useInView();

  const prev = useCallback(
    () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1)),
    []
  );
  const next = useCallback(
    () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1)),
    []
  );

  // Auto-advance
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [inView, next]);

  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 mb-24 md:mb-32">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        suppressHydrationWarning
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
        }}
      >
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-secondary mb-3">
            Testimoni
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary tracking-[-0.03em]">
            Apa Kata Mereka?
          </h2>
        </div>

        {/* Slider */}
        <div className="relative max-w-3xl mx-auto">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.name} className="min-w-full px-1">
                  <Card className="border border-brand-outline/60 rounded-3xl shadow-sm">
                    <CardContent className="p-8 md:p-10">
                      <Quote
                        size={32}
                        className="text-brand-primary/20 mb-5"
                        fill="currentColor"
                      />
                      <p className="text-brand-on-muted text-lg italic leading-relaxed mb-8">
                        {t.text}
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 ring-2 ring-brand-primary/20">
                          <Image
                            src={t.src}
                            alt={t.name}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-primary">
                            {t.name}
                          </h4>
                          <p className="text-xs text-brand-on-muted">
                            {t.role}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center items-center gap-4 mt-7">
            <button
              onClick={prev}
              aria-label="Sebelumnya"
              className="w-10 h-10 rounded-full bg-white border border-brand-outline/60 flex items-center justify-center text-brand-primary hover:bg-brand-surface transition-colors shadow-sm cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={[
                  "h-2.5 rounded-full transition-all duration-300 cursor-pointer",
                  i === current
                    ? "w-6 bg-brand-primary"
                    : "w-2.5 bg-brand-primary/25 hover:bg-brand-primary/50",
                ].join(" ")}
              />
            ))}
            <button
              onClick={next}
              aria-label="Selanjutnya"
              className="w-10 h-10 rounded-full bg-white border border-brand-outline/60 flex items-center justify-center text-brand-primary hover:bg-brand-surface transition-colors shadow-sm cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
