import type { Metadata } from "next";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import BlogArchiveSection from "@/components/sections/BlogArchiveSection";
import SimplePageHeaderSection from "@/components/sections/SimplePageHeaderSection";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Explore ProForma's blog: dive into the world of architecture and interior design with our expert insights, articles, and tips. Find inspiration for creating your ideal space.",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="bg-canvas">
        <SimplePageHeaderSection title="Blog" />
        <BlogArchiveSection />
      </main>
      <Footer />
    </>
  );
}
