"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import {
  canAnimate,
  gsap,
  premiumEase,
  premiumEaseSoft,
  registerGsap,
  revealOnScroll,
} from "@/lib/animations";
import { features, featuresIntro } from "@/lib/data";

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      revealOnScroll("[data-feature-copy]", {
        trigger: sectionRef.current,
        start: "top 77%",
        y: 42,
        stagger: 0.08,
        duration: 1,
        ease: premiumEase,
      });

      gsap.fromTo(
        "[data-feature-card]",
        {
          y: 42,
          autoAlpha: 0,
          scale: 1.04,
          clipPath: "inset(0 0 14% 0 round 1.75rem)",
        },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          clipPath: "inset(0 0 0% 0 round 1.75rem)",
          duration: 1,
          stagger: 0.12,
          ease: premiumEaseSoft,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
          },
        },
      );

      gsap.fromTo(
        "[data-feature-bg]",
        { scale: 1.06, yPercent: -3 },
        {
          scale: 1,
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-[7rem] text-white md:py-[8rem] xl:py-[9.5rem]"
    >
      <div data-feature-bg className="absolute inset-0">
        <Image
          src={featuresIntro.background}
          alt={featuresIntro.backgroundAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        {/* ✅ FIXED: was bg-black/46 (invalid Tailwind value) → now bg-black/45 */}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <Container className="relative z-10">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-10">
          <div className="lg:sticky lg:top-[8rem] lg:self-start">
            <p
              data-feature-copy
              className="mb-4 text-[0.78rem] uppercase tracking-[0.22em] text-white/60"
            >
              About
            </p>
            <h2
              data-feature-copy
              className="max-w-[10ch] text-[clamp(2.6rem,2rem+3.2vw,5.1rem)] leading-[0.95] tracking-[-0.07em]"
            >
              <span className="block">{featuresIntro.title[0]}</span>
              <span className="block">{featuresIntro.title[1]}</span>
            </h2>
            <p
              data-feature-copy
              className="mt-5 max-w-[29rem] text-[1rem] leading-[1.7] tracking-[-0.03em] text-white/75 md:text-[1.08rem]"
            >
              {featuresIntro.description}
            </p>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-14 rounded-t-[1.75rem] bg-gradient-to-b from-[rgba(255,255,255,0.95)] via-[rgba(255,255,255,0.72)] to-transparent lg:block" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-14 rounded-b-[1.75rem] bg-gradient-to-t from-[rgba(255,255,255,0.95)] via-[rgba(255,255,255,0.72)] to-transparent lg:block" />

            <div className="overflow-hidden rounded-[1.75rem] bg-transparent p-0 shadow-none">
              <div
                data-feature-scroll
                className="hide-scrollbar flex max-h-none flex-col gap-3 overflow-y-visible overscroll-contain md:gap-4 lg:h-[30rem] lg:overflow-y-auto lg:pr-1 xl:h-[32rem]"
              >
                {features.map((item) => (
                  <article
                    key={item.number}
                    data-feature-card
                    className="rounded-[1.45rem] border border-black/7 bg-white p-5 text-ink shadow-[0_14px_36px_rgba(13,11,11,0.08)] md:min-h-[15.5rem] md:p-6"
                  >
                    <div className="mb-8 flex h-[2.9rem] w-[2.9rem] items-center justify-center rounded-full border border-black/10 text-[0.78rem] tracking-[0.16em] text-muted">
                      {item.number}
                    </div>
                    <h3 className="max-w-[12ch] text-[1.35rem] leading-[1.08] tracking-[-0.05em] text-ink md:text-[1.45rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-[30rem] text-[0.94rem] leading-[1.65] tracking-[-0.03em] text-muted">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}