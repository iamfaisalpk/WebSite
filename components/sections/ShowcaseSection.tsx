"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import {
  canAnimate,
  gsap,
  premiumEase,
  premiumEaseSoft,
  registerGsap,
} from "@/lib/animations";
import { showcaseSlides } from "@/lib/data";

export default function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-showcase-item]");

      items.forEach((item) => {
        const image = item.querySelector<HTMLElement>("[data-showcase-image]");
        const imageShell = item.querySelector<HTMLElement>("[data-showcase-image-shell]");
        const panel = item.querySelector<HTMLElement>("[data-showcase-panel]");
        const copy = item.querySelectorAll("[data-showcase-copy]");

        if (panel) {
          gsap.fromTo(
            panel,
            { clipPath: "inset(0 0 8% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "top top",
                scrub: 1,
              },
            },
          );
        }

        if (imageShell) {
          gsap.fromTo(
            imageShell,
            { clipPath: "inset(0 0 0 10%)" },
            {
              clipPath: "inset(0 0 0 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "top top",
                scrub: 1,
              },
            },
          );
        }

        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.12, yPercent: -5 },
            {
              scale: 1,
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 70%",
            end: "bottom 35%",
            toggleActions: "play none none reverse",
          },
        });

        tl.fromTo(
          copy,
          { y: 42, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.08,
            ease: premiumEase,
          },
        );

        gsap.to(copy, {
          y: -14,
          autoAlpha: 0.52,
          ease: premiumEaseSoft,
          stagger: 0.04,
          scrollTrigger: {
            trigger: item,
            start: "bottom 38%",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="showcase" ref={sectionRef} className="bg-canvas">
      {showcaseSlides.map((slide, index) => (
        <article
          key={slide.title}
          data-showcase-item
          className="relative h-auto lg:h-[180svh]"
        >
          <div className="lg:sticky lg:top-0 lg:h-[100svh] lg:overflow-hidden">
            <div className="grid min-h-[100svh] grid-cols-1 lg:grid-cols-[0.43fr_0.57fr]">
              <div
                data-showcase-panel
                className={`${slide.accentClassName} flex items-center px-5 py-16 text-white md:px-8 lg:px-10 xl:px-14`}
              >
                <div className="max-w-[30rem]">
                  <p
                    data-showcase-copy
                    className="mb-4 text-[0.78rem] uppercase tracking-[0.22em] text-white/60"
                  >
                    About / {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2
                    data-showcase-copy
                    className="text-[clamp(2.5rem,1.9rem+3vw,5rem)] leading-[0.95] tracking-[-0.07em]"
                  >
                    {slide.title}
                  </h2>
                  <p
                    data-showcase-copy
                    className="mt-5 text-[1.06rem] leading-[1.65] tracking-[-0.03em] text-white/78"
                  >
                    {slide.subtitle}
                  </p>
                  <p
                    data-showcase-copy
                    className="mt-8 text-[0.98rem] leading-[1.75] tracking-[-0.03em] text-white/70"
                  >
                    {slide.description}
                  </p>
                </div>
              </div>

              <div
                data-showcase-image-shell
                className="relative min-h-[28rem] overflow-hidden lg:min-h-full"
              >
                <div data-showcase-image className="absolute inset-0">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
