import type { Metadata } from "next";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ContactCTASection from "@/components/sections/ContactCTASection";
import FAQSection from "@/components/sections/FAQSection";
import ServicesSection from "@/components/sections/ServicesSection";
import SubpageHeroSection from "@/components/sections/SubpageHeroSection";
import { heroData } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore ProForma services including decoration, exterior design, space planning, architecture design, and interior design.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-canvas">
        <SubpageHeroSection
          eyebrow="Services"
          title="Design services tailored to every space and lifestyle"
          description="From decoration to architecture and interior design, each service is shaped with the same refined premium rhythm as the reference experience."
          background={heroData.background}
          backgroundAlt={heroData.backgroundAlt}
        />
        <ServicesSection />
        <FAQSection />
        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
