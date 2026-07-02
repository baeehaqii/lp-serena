"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MapPin } from "lucide-react";
import { hero, site } from "@/data/content";

export default function HeroSection() {
  return (
    <section className="bg-white w-full">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 pt-28 md:pt-36 pb-24 md:pb-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center min-h-[580px] md:min-h-[680px]">
        {/* Text */}
        <div
          className="md:col-span-5 space-y-6 z-10"
          style={{ animation: "fadeUp 0.7s ease-out forwards" }}
        >
          <Badge className="bg-brand-primary/10 text-brand-primary border-0 rounded-full px-4 py-1.5 font-semibold text-xs uppercase tracking-widest">
            <MapPin size={12} className="mr-1.5" />
            {site.locationBadge}
          </Badge>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-primary leading-[1.08] tracking-[-0.04em]">
            {hero.title}
            <br />
            <span className="text-brand-secondary">{hero.titleAccent}</span>
          </h1>

          <p className="text-lg md:text-xl text-brand-on-muted max-w-md leading-relaxed">
            {hero.subtitle}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={hero.ctaPrimary.href}
              className="inline-flex items-center justify-center bg-brand-primary hover:bg-brand-primary-light text-white rounded-xl px-8 py-3.5 font-semibold text-sm shadow-lg shadow-brand-primary/20 transition-colors cursor-pointer"
            >
              {hero.ctaPrimary.label}
            </a>
            <a
              href={hero.ctaSecondary.href}
              className="inline-flex items-center justify-center gap-2 border-2 border-brand-outline text-brand-primary hover:bg-brand-surface bg-transparent rounded-xl px-8 py-3.5 font-semibold text-sm transition-colors cursor-pointer"
            >
              {hero.ctaSecondary.label} <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Hero image */}
        <div
          className="md:col-span-7 h-[380px] md:h-[560px] relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-primary/10"
          style={{ animation: "fadeUp 0.7s 0.18s ease-out both" }}
        >
          <Image
            src="/image/hero/hero1.avif"
            alt="Tampak depan rumah modern Sapphire Serenity Adiwerna"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 58vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/20 via-transparent to-transparent" />

          {/* Floating stat */}
          <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm rounded-2xl px-5 py-3 shadow-lg">
            <p className="text-xs text-brand-muted font-medium uppercase tracking-wider">
              {hero.stat.label}
            </p>
            <p className="text-2xl font-bold text-brand-primary">{hero.stat.value}</p>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
}
