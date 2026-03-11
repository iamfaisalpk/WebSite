import type { Metadata } from "next";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import AboutGallerySection from "@/components/sections/AboutGallerySection";
import AboutHelpSection from "@/components/sections/AboutHelpSection";
import ContactCTASection from "@/components/sections/ContactCTASection";
import FAQSection from "@/components/sections/FAQSection";
import SubpageHeroSection from "@/components/sections/SubpageHeroSection";
import TeamSection from "@/components/sections/TeamSection";
import { aboutPageIntro, heroData } from "@/lib/data";

export const metadata: Metadata = {
  title: "About us",
  description:
    'Explore ProForma\'s "About Us" page: discover our company philosophy, benefits of expert consultations, customization, and quality assurance. Meet our dedicated team and find answers to frequently asked questions.',
};

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-canvas">
        <SubpageHeroSection
          title={aboutPageIntro.title}
          description={aboutPageIntro.description}
          background={heroData.background}
          backgroundAlt={heroData.backgroundAlt}
        />
        <AboutHelpSection />
        <AboutGallerySection />
        <TeamSection description={null} />
        <FAQSection description={null} />
        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
