"use client";

import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import BlogCard from "@/components/ui/BlogCard";
import Button from "@/components/ui/Button";
import { projectBlogPreviewPosts } from "@/lib/data";
import { canAnimate, premiumEase, premiumEaseSoft, registerGsap, revealMask, revealOnScroll } from "@/lib/animations";

export default function ProjectsBlogPreviewSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const cleanup = [
      revealOnScroll("[data-project-blog-copy]", {
        trigger: sectionRef.current,
        start: "top 86%",
        y: 30,
        stagger: 0.06,
        duration: 0.9,
        ease: premiumEase,
      }),
      revealMask("[data-project-blog-card]", {
        trigger: "[data-project-blog-grid]",
        start: "top 90%",
        y: 20,
        stagger: 0.08,
        duration: 0.82,
        ease: premiumEaseSoft,
      }),
    ];

    return () => {
      cleanup.forEach((item) => item?.revert?.());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-canvas py-[5.5rem] md:py-[7rem] xl:py-[8rem]"
    >
      <Container>
        <div className="mb-10 md:mb-12">
          <h2
            data-project-blog-copy
            className="text-[clamp(2.4rem,1.95rem+2.4vw,4.3rem)] leading-[0.96] tracking-[-0.07em] text-ink"
          >
            Our blog
          </h2>
        </div>

        <div
          data-project-blog-grid
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {projectBlogPreviewPosts.map((post, index) => (
            <div key={`${post.date}-${index}`} data-project-blog-card>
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

        <div className="mt-10 flex justify-center md:mt-12" data-project-blog-copy>
          <Button href="/blog" variant="surface">
            Go to blog
          </Button>
        </div>
      </Container>
    </section>
  );
}
