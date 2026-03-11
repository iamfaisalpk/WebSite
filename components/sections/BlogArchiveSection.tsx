"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import RoundArrow from "@/components/ui/RoundArrow";
import { blogArchivePosts } from "@/lib/data";
import { canAnimate, premiumEase, premiumEaseSoft, registerGsap, revealMask, revealOnScroll } from "@/lib/animations";

export default function BlogArchiveSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const cleanup = [
      revealMask("[data-blog-archive-card]", {
        trigger: sectionRef.current,
        start: "top 88%",
        y: 22,
        stagger: 0.08,
        duration: 0.86,
        ease: premiumEaseSoft,
        clipStart: "inset(0 0 18% 0 round 1.8rem)",
        clipEnd: "inset(0 0 0% 0 round 1.8rem)",
      }),
      revealOnScroll("[data-blog-archive-copy]", {
        trigger: sectionRef.current,
        start: "top 90%",
        y: 26,
        stagger: 0.06,
        duration: 0.9,
        ease: premiumEase,
      }),
    ];

    return () => {
      cleanup.forEach((item) => item?.revert?.());
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-canvas pb-[6rem] md:pb-[7rem] xl:pb-[8rem]">
      <Container>
        <div className="flex flex-col gap-5">
          {blogArchivePosts.map((post, index) => (
            <Link
              key={`${post.date}-${index}`}
              href={post.href}
              data-blog-archive-card
              className="group grid overflow-hidden rounded-[1.8rem] bg-white shadow-[var(--shadow-card)] lg:grid-cols-[0.45fr_0.55fr]"
            >
              <div className="relative aspect-[1.1] overflow-hidden lg:aspect-auto lg:min-h-[23rem]">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-premium)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-col justify-between p-6 md:p-8">
                <div>
                  <div className="text-[0.95rem] leading-[1.6] tracking-[-0.03em] text-muted">
                    {post.date}
                  </div>
                  <h2 className="mt-4 max-w-[18ch] text-[1.7rem] leading-[1.05] tracking-[-0.05em] text-ink md:text-[2rem]">
                    {post.title}
                  </h2>
                  <p className="mt-4 max-w-[35rem] text-[0.98rem] leading-[1.72] tracking-[-0.03em] text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <div className="text-[0.95rem] leading-[1.6] tracking-[-0.03em] text-muted">
                    {post.readTime}
                  </div>
                  <div data-blog-archive-copy>
                    <RoundArrow className="bg-[var(--color-surface)]" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
