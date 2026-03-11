"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { canAnimate, gsap, registerGsap } from "@/lib/animations";
import { heroData } from "@/lib/data";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backgroundRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      if (!canAnimate()) {
        return;
      }

      const tl = gsap.timeline({
        defaults: {
          duration: 1.05,
          ease: "power3.out",
        },
      });

      tl.fromTo(
        "[data-hero-reveal]",
        { y: 48, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.12 },
        0.15,
      );

      if (backgroundRef.current) {
        gsap.fromTo(
          backgroundRef.current,
          { scale: 1.08, yPercent: 0 },
          {
            scale: 1,
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.1,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[44rem] items-end overflow-hidden bg-[#1f0605] pt-[9.55rem] pb-[7.5rem] md:min-h-[52rem]"
    >
      <div ref={backgroundRef} className="absolute inset-0">
        <Image
          src={heroData.background}
          alt={heroData.backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,11,11,0.48)_0%,rgba(13,11,11,0.12)_42%,rgba(13,11,11,0.3)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,11,11,0.22)_0%,rgba(13,11,11,0)_36%,rgba(13,11,11,0.14)_100%)]" />
      </div>

      <Container className="relative z-10 h-full">
        <div className="grid h-full grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex h-full flex-col justify-end gap-10 pb-1 text-white md:gap-[2.5rem]">
            <h1
              data-hero-reveal
              className="max-w-[7ch] text-[clamp(3rem,2.194rem+4.03vw,6.88rem)] leading-[0.95] tracking-[-0.08em]"
            >
              <span className="block">{heroData.title[0]}</span>
              <span className="block">{heroData.title[1]}</span>
            </h1>

            <p
              data-hero-reveal
              className="max-w-[28.687rem] text-[1rem] leading-[1.6] tracking-[-0.03em] text-white/92 md:text-[1.13rem]"
            >
              {heroData.description}
            </p>

            <div data-hero-reveal>
              <Button href={heroData.cta.href} className="w-fit">
                {heroData.cta.label}
              </Button>
            </div>
          </div>

          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </Container>
    </section>
  );
}
