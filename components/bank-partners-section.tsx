"use client";

import Image from "next/image";
import { useInView } from "@/hooks/use-in-view";

const banks = [
  { name: "Bank BRI", src: "/bank/bri.png" },
  { name: "Bank BSI", src: "/bank/bsi.png" },
  { name: "Bank BTN", src: "/bank/btn.png" },
  { name: "Bank Mandiri", src: "/bank/mandiri.png" },
];

export default function BankPartnersSection() {
  const { ref, inView } = useInView();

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
          <h2 className="text-xl md:text-2xl font-semibold text-brand-primary uppercase tracking-[0.1em]">
            Partner Bank Kami
          </h2>
          <div className="h-0.5 w-10 bg-brand-primary/20 mx-auto rounded-full mt-3" />
        </div>

        <div className="relative overflow-hidden">
          {/* Gradient masks */}
          <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* Marquee */}
          <div
            className="flex gap-16 md:gap-28 py-4 w-max"
            style={{ animation: "marquee 28s linear infinite" }}
            aria-hidden="true"
          >
            {[...banks, ...banks].map((bank, i) => (
              <div
                key={i}
                className="relative flex h-12 md:h-14 w-24 md:w-32 shrink-0 items-center justify-center"
              >
                <Image
                  src={bank.src}
                  alt={bank.name}
                  fill
                  sizes="128px"
                  className="object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
