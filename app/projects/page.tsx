import type { Metadata } from "next";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ContactCTASection from "@/components/sections/ContactCTASection";
import ProjectsArchiveSection from "@/components/sections/ProjectsArchiveSection";
import ProjectsBlogPreviewSection from "@/components/sections/ProjectsBlogPreviewSection";
import SimplePageHeaderSection from "@/components/sections/SimplePageHeaderSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Discover ProForma's extensive project gallery. Browse our architecture, interior design, renovation, and exterior projects. See our realized visions and contact us to discuss your ideas.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-canvas">
        <SimplePageHeaderSection title="Projects" />
        <ProjectsArchiveSection />
        <ProjectsBlogPreviewSection />
        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
