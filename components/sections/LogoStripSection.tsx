"use client";

import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import MarqueeLogos from "@/components/ui/MarqueeLogos";
import { canAnimate, gsap, registerGsap } from "@/lib/animations";
import { partnerLogos } from "@/lib/data";

export default function LogoStripSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-logo-reveal]",
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="partners-heading"
      className="relative bg-canvas py-6 md:py-7"
    >
      <h2 id="partners-heading" className="sr-only">
        Featured partners
      </h2>

      <Container>
        <div data-logo-reveal>
          <MarqueeLogos logos={partnerLogos} />
        </div>
      </Container>
    </section>
  );
}
