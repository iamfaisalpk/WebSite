"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { aboutGalleryItems } from "@/lib/data";
import { canAnimate, gsap, premiumEase, registerGsap } from "@/lib/animations";

export default function AboutGallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-about-gallery-item]");

      items.forEach((item) => {
        const image = item.querySelector<HTMLElement>("[data-about-gallery-image]");
        const copy = item.querySelectorAll("[data-about-gallery-copy]");

        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.1, yPercent: -4 },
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

        gsap.fromTo(
          copy,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.08,
            ease: premiumEase,
            scrollTrigger: {
              trigger: item,
              start: "top 74%",
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-canvas">
      {aboutGalleryItems.map((item, index) => (
        <article
          key={item.title}
          data-about-gallery-item
          className="relative h-auto lg:h-[180svh]"
        >
          <div className="lg:sticky lg:top-0 lg:h-[100svh] lg:overflow-hidden">
            <div className="relative h-[32rem] lg:h-full">
              <div data-about-gallery-image className="absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,11,11,0.58)_0%,rgba(13,11,11,0.26)_42%,rgba(13,11,11,0.12)_100%)]" />
              </div>

              <div className="relative z-10 flex h-full items-center px-5 py-12 text-white md:px-8 lg:px-12 xl:px-16">
                <div className="max-w-[32rem]">
                  <p
                    data-about-gallery-copy
                    className="mb-4 text-[0.78rem] uppercase tracking-[0.22em] text-white/60"
                  >
                    About / {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2
                    data-about-gallery-copy
                    className="text-[clamp(2.6rem,2rem+3vw,5rem)] leading-[0.95] tracking-[-0.07em]"
                  >
                    {item.title}
                  </h2>
                  <p
                    data-about-gallery-copy
                    className="mt-5 text-[1.05rem] leading-[1.65] tracking-[-0.03em] text-white/80"
                  >
                    {item.subtitle}
                  </p>
                  <p
                    data-about-gallery-copy
                    className="mt-6 max-w-[29rem] text-[0.98rem] leading-[1.7] tracking-[-0.03em] text-white/72"
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
