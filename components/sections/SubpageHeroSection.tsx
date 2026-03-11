"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { canAnimate, gsap, registerGsap } from "@/lib/animations";
import type { ImageAsset } from "@/lib/data";

type SubpageHeroSectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  background: ImageAsset;
  backgroundAlt: string;
};

export default function SubpageHeroSection({
  eyebrow,
  title,
  description,
  background,
  backgroundAlt,
}: SubpageHeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backgroundRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-subpage-reveal]",
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.95,
          ease: "power3.out",
          stagger: 0.08,
        },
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
              scrub: 1,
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
      className="relative flex min-h-[35rem] items-end overflow-hidden bg-[#1f0605] pb-[5.5rem] pt-[9.5rem] md:min-h-[40rem] md:pb-[6.5rem]"
    >
      <div ref={backgroundRef} className="absolute inset-0">
        <Image
          src={background}
          alt={backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,11,11,0.58)_0%,rgba(13,11,11,0.18)_50%,rgba(13,11,11,0.38)_100%)]" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-[44rem] text-white">
          {eyebrow ? (
            <p
              data-subpage-reveal
              className="mb-4 text-[0.78rem] uppercase tracking-[0.24em] text-white/60"
            >
              {eyebrow}
            </p>
          ) : null}
          <h1
            data-subpage-reveal
            className="text-[clamp(3rem,2.1rem+4vw,6rem)] leading-[0.95] tracking-[-0.08em]"
          >
            {title}
          </h1>
          <p
            data-subpage-reveal
            className="mt-5 max-w-[34rem] text-[1rem] leading-[1.7] tracking-[-0.03em] text-white/82 md:text-[1.08rem]"
          >
            {description}
          </p>
          <div data-subpage-reveal className="mt-8">
            <Button href="/#contact" className="w-fit">
              Get in touch
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
