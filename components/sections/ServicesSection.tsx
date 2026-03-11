"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import Container from "@/components/layout/Container";
import ServiceCard from "@/components/ui/ServiceCard";
import {
  canAnimate,
  gsap,
  premiumEase,
  premiumEaseSoft,
  registerGsap,
  revealMask,
  revealOnScroll,
} from "@/lib/animations";
import { services, servicesIntro } from "@/lib/data";

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex] ?? services[0];

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      revealOnScroll("[data-services-copy]", {
        trigger: sectionRef.current,
        start: "top 80%",
        y: 42,
        stagger: 0.08,
        duration: 1,
        ease: premiumEase,
      });

      revealOnScroll("[data-service-row]", {
        trigger: "[data-service-list]",
        start: "top 84%",
        y: 26,
        stagger: 0.08,
        duration: 0.82,
        ease: premiumEaseSoft,
      });

      revealMask("[data-services-preview]", {
        trigger: previewRef.current,
        start: "top 82%",
        y: 24,
        duration: 1.05,
      });

      gsap.fromTo(
        "[data-services-image]",
        { scale: 1.1, yPercent: -2 },
        {
          scale: 1,
          yPercent: 2,
          ease: "none",
          scrollTrigger: {
            trigger: previewRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!previewRef.current || !canAnimate()) {
      return;
    }

    const copy = previewRef.current.querySelectorAll("[data-preview-copy]");
    const imageShell = previewRef.current.querySelector("[data-services-preview-image]");
    const image = previewRef.current.querySelector("[data-services-image]");

    const tl = gsap.timeline({
      defaults: {
        ease: premiumEaseSoft,
      },
    });

    if (imageShell) {
      tl.fromTo(
        imageShell,
        { clipPath: "inset(0 0 14% 0 round 0rem)" },
        { clipPath: "inset(0 0 0% 0 round 0rem)", duration: 0.74 },
        0,
      );
    }

    if (image) {
      tl.fromTo(
        image,
        { scale: 1.08, autoAlpha: 0.72 },
        { scale: 1, autoAlpha: 1, duration: 0.82 },
        0,
      );
    }

    tl.fromTo(
      copy,
      { y: 18, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.56,
        stagger: 0.06,
      },
      0.08,
    );
  }, [activeIndex]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-canvas py-[5.5rem] md:py-[7rem] xl:py-[8.5rem]"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8">
          <div className="lg:sticky lg:top-[7.6rem] lg:self-start">
            <div
              ref={previewRef}
              data-services-preview
              className="overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-card)]"
            >
              <div
                data-services-preview-image
                className="relative aspect-[0.93] overflow-hidden"
              >
                <Image
                  key={activeService.title}
                  src={activeService.image}
                  alt={activeService.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  data-services-image
                  priority={activeIndex === 0}
                />
              </div>

              <div className="flex flex-col gap-4 p-6 md:p-8">
                <p
                  data-preview-copy
                  className="text-[0.78rem] uppercase tracking-[0.22em] text-muted"
                >
                  Service / {String(activeIndex + 1).padStart(2, "0")}
                </p>
                <h3
                  data-preview-copy
                  className="max-w-[14ch] text-[clamp(2rem,1.55rem+1.5vw,2.9rem)] leading-[0.98] tracking-[-0.05em] text-ink"
                >
                  {activeService.title}
                </h3>
                <p
                  data-preview-copy
                  className="max-w-[34rem] text-[1rem] leading-[1.7] tracking-[-0.03em] text-muted"
                >
                  {activeService.description}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-transparent">
            <div className="mb-8 flex max-w-[37rem] flex-col gap-4 md:mb-10">
              <p
                data-services-copy
                className="text-[0.78rem] uppercase tracking-[0.22em] text-muted"
              >
                Services
              </p>
              <h2
                data-services-copy
                className="text-[clamp(2.6rem,1.9rem+3vw,5rem)] leading-[0.95] tracking-[-0.07em] text-ink"
              >
                {servicesIntro.title}
              </h2>
              <p
                data-services-copy
                className="text-[1rem] leading-[1.7] tracking-[-0.03em] text-muted md:text-[1.08rem]"
              >
                Explore refined design services with the same editorial balance,
                spacing rhythm, and premium clarity as the reference homepage.
              </p>
            </div>

            <div
              data-service-list
              className="overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-card)]"
            >
              {services.map((service, index) => (
                <div key={service.title} data-service-row>
                  <ServiceCard
                    title={service.title}
                    isActive={index === activeIndex}
                    onActivate={() => setActiveIndex(index)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
