"use client";

import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import { aboutHelpItems } from "@/lib/data";
import { canAnimate, premiumEase, premiumEaseSoft, registerGsap, revealMask, revealOnScroll } from "@/lib/animations";

export default function AboutHelpSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const cleanup = [
      revealOnScroll("[data-about-help-copy]", {
        trigger: sectionRef.current,
        start: "top 82%",
        y: 36,
        duration: 1,
        ease: premiumEase,
      }),
      revealMask("[data-about-help-card]", {
        trigger: "[data-about-help-grid]",
        start: "top 86%",
        y: 24,
        stagger: 0.1,
        duration: 0.9,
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
      className="bg-canvas py-[5.5rem] md:py-[7rem] xl:py-[8.5rem]"
    >
      <Container>
        <div className="mb-10 md:mb-12">
          <h2
            data-about-help-copy
            className="text-[clamp(2.6rem,1.95rem+2.8vw,4.8rem)] leading-[0.96] tracking-[-0.07em] text-ink"
          >
            How we help
          </h2>
        </div>

        <div
          data-about-help-grid
          className="grid gap-5 lg:grid-cols-3"
        >
          {aboutHelpItems.map((item) => (
            <article
              key={item.number}
              data-about-help-card
              className="rounded-[1.7rem] bg-white p-6 shadow-[var(--shadow-card)] md:p-7"
            >
              <div className="mb-9 flex h-12 w-12 items-center justify-center rounded-full border border-black/10 text-[0.84rem] tracking-[0.16em] text-muted">
                {item.number}
              </div>
              <h3 className="max-w-[13ch] text-[1.45rem] leading-[1.08] tracking-[-0.05em] text-ink">
                {item.title}
              </h3>
              <p className="mt-4 text-[0.97rem] leading-[1.72] tracking-[-0.03em] text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
