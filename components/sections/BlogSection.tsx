"use client";

import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import BlogCard from "@/components/ui/BlogCard";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  canAnimate,
  gsap,
  premiumEase,
  premiumEaseSoft,
  registerGsap,
  revealOnScroll,
} from "@/lib/animations";
import { blogData } from "@/lib/data";

export default function BlogSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      revealOnScroll("[data-blog-copy]", {
        trigger: sectionRef.current,
        start: "top 82%",
        y: 38,
        stagger: 0.08,
        duration: 0.96,
        ease: premiumEase,
      });

      gsap.fromTo(
        "[data-blog-card]",
        {
          y: 34,
          autoAlpha: 0,
          scale: 1.02,
          clipPath: "inset(0 0 16% 0 round 1.75rem)",
        },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          clipPath: "inset(0 0 0% 0 round 1.75rem)",
          duration: 0.88,
          stagger: 0.08,
          ease: premiumEaseSoft,
          scrollTrigger: {
            trigger: "[data-blog-grid]",
            start: "top 84%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="bg-canvas py-[5.5rem] md:py-[7rem] xl:py-[8.5rem]"
    >
      <Container>
        <div className="mb-10 md:mb-12" data-blog-copy>
          <SectionHeader
            title={blogData.title}
            description="Editorial insight cards styled to mirror the premium tone and spacing of the homepage reference."
            className="max-w-[40rem]"
          />
        </div>

        <div
          data-blog-grid
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {blogData.items.map((post, index) => (
            <div key={`${post.date}-${index}`} data-blog-card>
              <BlogCard
                date={post.date}
                title={post.title ?? post.excerpt}
                readTime={post.readTime}
                image={post.image}
                alt={post.alt}
                href={post.href}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:mt-12" data-blog-copy>
          <Button href={blogData.cta.href} variant="surface">
            {blogData.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
