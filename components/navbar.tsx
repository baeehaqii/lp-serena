"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { nav } from "@/data/content";

const links = nav.links;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-white shadow-sm border-b border-brand-outline/40"
          : "bg-white"
      )}
    >
      <nav className="flex items-center justify-between px-5 md:px-20 py-4 max-w-[1440px] mx-auto">
        <a href="#" className="flex items-center">
          <Image
            src="/logo&fav/sgm-cropped.png"
            alt="Sapphire Griya Modern"
            width={460}
            height={280}
            className="h-12 w-auto"
            style={{ width: "auto" }}
            loading="eager"
            priority
          />
        </a>

        <ul className="hidden md:flex gap-8 items-center">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium uppercase tracking-wider text-brand-on-surface hover:text-brand-primary transition-colors duration-200 cursor-pointer"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={nav.cta.href}
          className="hidden md:inline-flex items-center justify-center bg-brand-primary hover:bg-brand-primary-light text-white rounded-xl px-6 py-2.5 text-sm font-medium transition-colors cursor-pointer"
        >
          {nav.cta.label}
        </a>

        <button
          className="md:hidden text-brand-on-surface cursor-pointer"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-brand-outline/40 px-5 pb-5 pt-2 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-semibold uppercase tracking-wider text-brand-on-surface hover:text-brand-primary transition-colors py-2 cursor-pointer"
            >
              {l.label}
            </a>
          ))}
          <a
            href={nav.cta.href}
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center w-full bg-brand-primary hover:bg-brand-primary-light text-white rounded-xl px-6 py-3 text-sm font-medium transition-colors cursor-pointer"
          >
            {nav.cta.label}
          </a>
        </div>
      )}
    </header>
  );
}
