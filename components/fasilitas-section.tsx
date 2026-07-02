"use client";

import { useInView } from "@/hooks/use-in-view";
import { Shield, Lock, Route, Trees, School, ShoppingCart, Car, Hospital } from "lucide-react";
import {
  fasilitas as fasilitasContent,
  lokasi as lokasiContent,
} from "@/data/content";

const fasilitasIcons = [Shield, Lock, Route, Trees];
const fasilitas = fasilitasContent.items.map((f, i) => ({
  ...f,
  icon: fasilitasIcons[i % fasilitasIcons.length],
}));

const lokasiIcons = [School, ShoppingCart, Car, Hospital];
const lokasi = lokasiContent.items.map((l, i) => ({
  ...l,
  icon: lokasiIcons[i % lokasiIcons.length],
}));

function FadeUp({ children, delay = 0, className = "", id }: { children: React.ReactNode; delay?: number; className?: string; id?: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      suppressHydrationWarning
      id={id}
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

export default function FasilitasSection() {
  return (
    <section
      id="fasilitas"
      className="max-w-[1440px] mx-auto px-5 md:px-20 mb-24 md:mb-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24">
        {/* Fasilitas */}
        <FadeUp>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-secondary mb-3">
            {fasilitasContent.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-8 tracking-[-0.03em]">
            {fasilitasContent.title}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {fasilitas.map(({ icon: Icon, label, sub }, i) => (
              <FadeUp
                key={label}
                delay={i * 80}
                className="bg-brand-surface-card p-6 rounded-2xl border border-brand-outline/60 flex flex-col items-center text-center hover:shadow-lg hover:shadow-brand-primary/5 transition-all duration-300 cursor-default"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/8 flex items-center justify-center mb-3">
                  <Icon size={26} className="text-brand-secondary" />
                </div>
                <h4 className="font-bold text-brand-primary text-sm">{label}</h4>
                <p className="text-xs text-brand-on-muted mt-1">{sub}</p>
              </FadeUp>
            ))}
          </div>
        </FadeUp>

        {/* Lokasi */}
        <FadeUp delay={200} id="lokasi" className="scroll-mt-24">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-secondary mb-3">
            {lokasiContent.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4 tracking-[-0.03em]">
            {lokasiContent.title}
          </h2>
          <p className="text-lg text-brand-on-muted mb-8 leading-relaxed">
            {lokasiContent.subtitle}
          </p>

          {/* Peta dengan overlay daftar lokasi di bawah-tengah.
              Tinggi dibuat menyamai grid card kiri (mobile lebih tinggi untuk ruang peta). */}
          <div
            className="map-box relative w-full rounded-2xl overflow-hidden border border-brand-outline/60 shadow-lg shadow-brand-primary/5"
            style={{ height: "var(--map-h, 420px)" }}
          >
            <iframe
              src="https://www.google.com/maps?q=Sapphire+Serenity+Adiwerna,+Jl.+Raya+Singkil+Kaliwadas,+Adiwerna,+Tegal&output=embed"
              title="Lokasi Sapphire Serenity Adiwerna"
              className="absolute inset-0"
              style={{ border: 0, width: "100%", height: "100%" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Overlay keterangan lokasi — gradasi merah, bawah-tengah.
                Gradien via inline style supaya pasti ter-render (tidak tergantung utility).
                Selalu 4 kolom dalam satu baris. */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0"
              style={{
                paddingTop: "5rem",
                paddingBottom: "1rem",
                paddingLeft: "1rem",
                paddingRight: "1rem",
                background:
                  "linear-gradient(to top, var(--color-brand-primary, #b91c1c) 0%, var(--color-brand-primary, #b91c1c) 22%, color-mix(in srgb, var(--color-brand-primary, #b91c1c) 55%, transparent) 60%, transparent 92%)",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                  gap: "0.75rem",
                }}
              >
                {lokasi.map(({ icon: Icon, menit, desc }) => (
                  <div
                    key={menit}
                    className="text-center text-white"
                    style={{ minWidth: 0 }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.35rem",
                      }}
                    >
                      <Icon size={15} className="text-white shrink-0" />
                      <span style={{ fontWeight: 700, fontSize: "0.875rem", lineHeight: 1 }}>
                        {menit}
                      </span>
                    </div>
                    <p
                      style={{
                        marginTop: "0.25rem",
                        fontSize: "0.7rem",
                        lineHeight: 1.25,
                        color: "rgba(255,255,255,0.85)",
                      }}
                    >
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
