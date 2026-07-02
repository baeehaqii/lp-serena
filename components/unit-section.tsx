"use client";

import Image from "next/image";
import { useInView } from "@/hooks/use-in-view";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  Bed,
  ShowerHead,
  Zap,
  Droplets,
  Maximize2,
  Layers,
  Car,
  Trees,
  UtensilsCrossed,
  Sofa,
  Phone,
  ArrowRight,
} from "lucide-react";

import { units as unitContent, unitSection, site } from "@/data/content";

export type Unit = {
  name: string;
  tag: string;
  tagColor: "primary" | "secondary" | "outline";
  desc: string;
  bed: number;
  bath: number;
  listrik: string;
  air: string;
  luasTanah: number;
  luasBangunan: number;
  lantaiLabel: string;
  ruangan: { icon: React.ElementType; label: string }[];
  src: string;
};

/**
 * Presentation defaults for fields the source site does not expose
 * (utilities, room list, render images). Merged with the scraped copy
 * in `units` below — keyed by position.
 */
const unitPresentation: Pick<Unit, "listrik" | "air" | "luasTanah" | "ruangan" | "src">[] = [
  {
    listrik: "1.300 VA",
    air: "PDAM",
    luasTanah: 60,
    ruangan: [
      { icon: Sofa, label: "Ruang Keluarga" },
      { icon: UtensilsCrossed, label: "Dapur" },
      { icon: Car, label: "Carport" },
      { icon: Trees, label: "Taman" },
    ],
    src: "/image/gallery/gallery1.avif",
  },
  {
    listrik: "1.300 VA",
    air: "PDAM",
    luasTanah: 72,
    ruangan: [
      { icon: Sofa, label: "Ruang Keluarga" },
      { icon: UtensilsCrossed, label: "Ruang Makan & Dapur" },
      { icon: Car, label: "Carport" },
      { icon: Trees, label: "Taman" },
    ],
    src: "/image/gallery/gallery1.avif",
  },
  {
    listrik: "2.200 VA",
    air: "PDAM",
    luasTanah: 84,
    ruangan: [
      { icon: Layers, label: "3 Kamar Tidur" },
      { icon: Sofa, label: "Ruang Keluarga" },
      { icon: UtensilsCrossed, label: "Dapur" },
      { icon: Car, label: "Carport" },
      { icon: Trees, label: "Taman" },
    ],
    src: "/image/gallery/gallery1.avif",
  },
  {
    listrik: "2.200 VA",
    air: "PDAM",
    luasTanah: 108,
    ruangan: [
      { icon: Layers, label: "3 Kamar Tidur" },
      { icon: Sofa, label: "Ruang Keluarga" },
      { icon: UtensilsCrossed, label: "Ruang Makan & Dapur" },
      { icon: Car, label: "Carport" },
      { icon: Trees, label: "Taman" },
    ],
    src: "/image/gallery/gallery1.avif",
  },
  {
    listrik: "2.200 VA",
    air: "PDAM",
    luasTanah: 120,
    ruangan: [
      { icon: Layers, label: "3 Kamar Tidur" },
      { icon: Sofa, label: "Ruang Keluarga" },
      { icon: UtensilsCrossed, label: "Ruang Makan & Dapur" },
      { icon: Car, label: "Carport" },
      { icon: Trees, label: "Taman" },
    ],
    src: "/image/gallery/gallery1.avif",
  },
];

const units: Unit[] = unitContent.map((u, i) => ({
  ...u,
  ...unitPresentation[i % unitPresentation.length],
}));

function tagClass(color: Unit["tagColor"]) {
  if (color === "primary") return "bg-brand-primary text-white shadow-md border-0";
  if (color === "secondary") return "bg-brand-secondary text-white shadow-md border-0";
  return "bg-white/90 backdrop-blur text-brand-primary border-brand-outline/80 font-semibold";
}

/* ── Stat chips — single horizontal row ─────────────────── */
const STATS = (unit: Unit) => [
  { icon: Bed,        label: `${unit.bed} KT` },
  { icon: ShowerHead, label: `${unit.bath} KM` },
  { icon: Zap,        label: unit.listrik },
  { icon: Droplets,   label: unit.air },
];

function StatChips({ unit }: { unit: Unit }) {
  return (
    <div className="flex items-center justify-between gap-2 pt-4 border-t border-brand-outline/60">
      {STATS(unit).map(({ icon: Icon, label }, i) => (
        <div key={i} className="flex flex-col items-center gap-1.5 flex-1 min-w-0">
          <Icon size={18} className="text-brand-primary shrink-0" strokeWidth={2} />
          <span className="text-[11px] font-semibold text-brand-on-surface whitespace-nowrap leading-none">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ── Detail Modal ────────────────────────────────────────── */
function UnitModal({ unit }: { unit: Unit }) {
  return (
    <Dialog>
      <DialogTrigger
        className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary/8 border border-brand-primary/20 text-brand-primary hover:bg-brand-primary hover:text-white hover:border-brand-primary px-4 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer"
        aria-label={`Lihat detail ${unit.name}`}
      >
        Lihat Detail <ArrowRight size={14} />
      </DialogTrigger>

      <DialogContent className="max-w-lg w-full p-0 overflow-hidden rounded-3xl border border-brand-outline/60 shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>{unit.name}</DialogTitle>
        </DialogHeader>

        {/* Hero image */}
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={unit.src}
            alt={unit.name}
            fill
            className="object-cover"
            sizes="512px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-brand-primary/20 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
            <div>
              <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-1">
                {site.brand}
              </p>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                {unit.name}
              </h2>
            </div>
            <Badge className={tagClass(unit.tagColor)}>{unit.tag}</Badge>
          </div>
        </div>

        <div className="px-6 pt-5 pb-6 space-y-5">
          {/* Luas stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Maximize2, label: "Luas Tanah", value: `${unit.luasTanah} m²` },
              { icon: Layers,    label: "Luas Bangunan", value: `${unit.luasBangunan} m²` },
              { icon: Maximize2, label: "Lantai", value: unit.lantaiLabel },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-brand-surface rounded-2xl p-3 text-center border border-brand-outline/50"
              >
                <Icon size={18} className="text-brand-secondary mx-auto mb-1.5" />
                <p className="text-xs text-brand-on-muted">{label}</p>
                <p className="text-sm font-bold text-brand-primary mt-0.5">{value}</p>
              </div>
            ))}
          </div>

          <Separator className="bg-brand-outline/50" />

          {/* Fasilitas utama */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-secondary mb-3">
              Fasilitas Utama
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: Bed,        label: "Kamar Tidur", value: `${unit.bed} Kamar` },
                { icon: ShowerHead, label: "Kamar Mandi", value: `${unit.bath} Kamar` },
                { icon: Zap,        label: "Listrik",     value: unit.listrik },
                { icon: Droplets,   label: "Air",         value: unit.air },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 bg-brand-surface rounded-xl px-3.5 py-2.5 border border-brand-outline/50"
                >
                  <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-brand-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-brand-on-muted truncate">{label}</p>
                    <p className="text-sm font-semibold text-brand-on-surface">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator className="bg-brand-outline/50" />

          {/* Ruangan */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-secondary mb-3">
              Ruangan
            </p>
            <div className="flex flex-wrap gap-2">
              {unit.ruangan.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-1.5 bg-brand-surface border border-brand-outline/50 rounded-full px-3 py-1.5"
                >
                  <Icon size={13} className="text-brand-secondary" />
                  <span className="text-xs font-medium text-brand-on-surface">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 w-full bg-brand-primary hover:bg-brand-primary-light text-white rounded-xl py-3 text-sm font-bold transition-colors cursor-pointer"
          >
            <Phone size={15} />
            Tanya Ketersediaan {unit.name}
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ── Unit Card ───────────────────────────────────────────── */
function UnitCard({ unit, delay }: { unit: Unit; delay: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      suppressHydrationWarning
      className="overflow-hidden rounded-3xl border border-brand-outline/60 bg-white shadow-sm hover:shadow-xl hover:shadow-brand-primary/8 transition-all duration-300 group"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease-out ${delay}ms, transform 0.7s ease-out ${delay}ms`,
      }}
    >
      {/* Image */}
      <div className="h-52 relative overflow-hidden">
        <Image
          src={unit.src}
          alt={unit.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Badge */}
        <div className="absolute top-4 right-4">
          <Badge className={tagClass(unit.tagColor)}>{unit.tag}</Badge>
        </div>
        {/* Area info overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/65 to-transparent px-4 pt-8 pb-3">
          <div className="flex items-center gap-2 text-white text-xs font-semibold">
            <span>LT {unit.luasTanah} m²</span>
            <span className="w-1 h-1 rounded-full bg-white/60" />
            <span>LB {unit.luasBangunan} m²</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-2xl font-bold text-brand-primary tracking-tight mb-1">
          {unit.name}
        </h3>
        <p className="text-brand-on-muted text-sm leading-relaxed mb-4">
          {unit.desc}
        </p>

        <StatChips unit={unit} />
        <UnitModal unit={unit} />
      </div>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────── */
export default function UnitSection() {
  const { ref, inView } = useInView();
  return (
    <section id="unit" className="bg-brand-surface py-24 mb-24 md:mb-32">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          suppressHydrationWarning
          className="text-center mb-16"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
          }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-secondary mb-3">
            {unitSection.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4 tracking-[-0.03em]">
            {unitSection.title}
          </h2>
          <p className="text-brand-on-muted max-w-2xl mx-auto text-lg leading-relaxed">
            {unitSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {units.map((unit, i) => (
            <UnitCard key={unit.name} unit={unit} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
