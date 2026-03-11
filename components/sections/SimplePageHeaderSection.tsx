"use client";

import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import { canAnimate, premiumEase, registerGsap, revealOnScroll } from "@/lib/animations";

type SimplePageHeaderSectionProps = {
  title: string;
  description?: string;
};

export default function SimplePageHeaderSection({
  title,
  description,
}: SimplePageHeaderSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = revealOnScroll("[data-page-header-reveal]", {
      trigger: sectionRef.current,
      start: "top 88%",
      y: 34,
      stagger: 0.08,
      duration: 1,
      ease: premiumEase,
    });

    return () => {
      ctx?.revert?.();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="bg-canvas pb-10 pt-[9rem] md:pb-12 md:pt-[10.5rem]"
    >
      <Container>
        <div className="max-w-[54rem]">
          <h1
            data-page-header-reveal
            className="text-[clamp(3rem,2.1rem+4vw,6rem)] leading-[0.94] tracking-[-0.08em] text-ink"
          >
            {title}
          </h1>
          {description ? (
            <p
              data-page-header-reveal
              className="mt-5 max-w-[36rem] text-[1rem] leading-[1.7] tracking-[-0.03em] text-muted md:text-[1.08rem]"
            >
              {description}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
