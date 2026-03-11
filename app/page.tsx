import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogSection from "@/components/sections/BlogSection";
import ContactCTASection from "@/components/sections/ContactCTASection";
import FAQSection from "@/components/sections/FAQSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import HeroSection from "@/components/sections/HeroSection";
import LogoStripSection from "@/components/sections/LogoStripSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import TeamSection from "@/components/sections/TeamSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-canvas">
        <HeroSection />
        <LogoStripSection />
        <ServicesSection />
        <FeaturesSection />
        <ProjectsSection />
        <ShowcaseSection />
        <FAQSection />
        <TeamSection />
        <TestimonialsSection />
        <BlogSection />
        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
