import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import KonsepSection from "@/components/konsep-section";
import UnitSection from "@/components/unit-section";
import FasilitasSection from "@/components/fasilitas-section";
import TestimonialsSection from "@/components/testimonials-section";
import BankPartnersSection from "@/components/bank-partners-section";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <KonsepSection />
        <UnitSection />
        <FasilitasSection />
        <TestimonialsSection />
        <BankPartnersSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
